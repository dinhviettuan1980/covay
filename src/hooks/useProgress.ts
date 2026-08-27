import { useCallback, useEffect, useState } from 'react';
import { FLAT, LESSON_META } from '../data/goLessons';

export interface ProgressState {
  completedLessons: string[];
  xp: number;
  streakDays: number;
  currentLevel: number;
}

const STORAGE_KEY = 'covay:progress';

const DEFAULT_PROGRESS: ProgressState = {
  completedLessons: [],
  xp: 0,
  streakDays: 1,
  currentLevel: 1,
};

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

let cache: ProgressState = load();
const listeners = new Set<() => void>();

function persist(next: ProgressState) {
  cache = next;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  listeners.forEach((l) => l());
}

export function useProgress() {
  const [state, setState] = useState(cache);

  useEffect(() => {
    const listener = () => setState(cache);
    listeners.add(listener);
    return () => { listeners.delete(listener); };
  }, []);

  const completeLesson = useCallback((key: string) => {
    if (cache.completedLessons.includes(key)) return;
    const meta = LESSON_META[key];
    const nextCompleted = [...cache.completedLessons, key];
    const nextLevel = meta ? Math.max(cache.currentLevel, meta.level) : cache.currentLevel;
    persist({ ...cache, completedLessons: nextCompleted, xp: cache.xp + 20, currentLevel: nextLevel });
  }, []);

  const isCompleted = useCallback((key: string) => state.completedLessons.includes(key), [state]);

  const nextLessonKey = useCallback(() => {
    const firstUnfinished = FLAT.find((k) => !state.completedLessons.includes(k));
    return firstUnfinished || FLAT[0];
  }, [state]);

  return { progress: state, completeLesson, isCompleted, nextLessonKey };
}
