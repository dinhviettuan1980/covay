import { useCallback, useEffect, useState } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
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

function loadLocal(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

let cache: ProgressState = loadLocal();
let syncedUid: string | null = null; // uid mà cache hiện tại đang đại diện (null = khách/local)
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function persistLocal(next: ProgressState) {
  cache = next;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  emit();
}

function remoteDocRef(uid: string) {
  return doc(db, 'users', uid, 'covayProgress', 'state');
}

// Đăng nhập: đọc tiến độ từ Firestore nếu có; nếu chưa có (lần đầu đăng nhập), coi tiến độ
// local (khách) hiện tại là bản gốc và đẩy lên Firestore luôn.
async function syncOnLogin(uid: string) {
  syncedUid = uid;
  try {
    const snap = await getDoc(remoteDocRef(uid));
    if (snap.exists()) {
      cache = { ...DEFAULT_PROGRESS, ...(snap.data() as Partial<ProgressState>) };
      emit();
    } else {
      await setDoc(remoteDocRef(uid), cache);
    }
  } catch {
    // Offline hoặc lỗi mạng — vẫn dùng cache hiện tại, không chặn app.
  }
}

function persistRemote(next: ProgressState, uid: string) {
  cache = next;
  emit();
  setDoc(remoteDocRef(uid), next).catch(() => undefined);
}

export function useProgress() {
  const { user } = useAuth();
  const [state, setState] = useState(cache);

  useEffect(() => {
    const listener = () => setState(cache);
    listeners.add(listener);
    return () => { listeners.delete(listener); };
  }, []);

  useEffect(() => {
    if (user && syncedUid !== user.uid) {
      syncOnLogin(user.uid);
    } else if (!user && syncedUid !== null) {
      syncedUid = null;
      cache = loadLocal();
      emit();
    }
  }, [user]);

  const completeLesson = useCallback((key: string) => {
    if (cache.completedLessons.includes(key)) return;
    const meta = LESSON_META[key];
    const nextLevel = meta ? Math.max(cache.currentLevel, meta.level) : cache.currentLevel;
    const next: ProgressState = {
      ...cache,
      completedLessons: [...cache.completedLessons, key],
      xp: cache.xp + 20,
      currentLevel: nextLevel,
    };
    if (user) persistRemote(next, user.uid);
    else persistLocal(next);
  }, [user]);

  const isCompleted = useCallback((key: string) => state.completedLessons.includes(key), [state]);

  const nextLessonKey = useCallback(() => {
    const firstUnfinished = FLAT.find((k) => !state.completedLessons.includes(k));
    return firstUnfinished || FLAT[0];
  }, [state]);

  return { progress: state, completeLesson, isCompleted, nextLessonKey };
}
