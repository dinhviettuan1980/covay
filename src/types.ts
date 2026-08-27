export type Color = 'b' | 'w';
export type Pos = [row: number, col: number];
export type StoneMap = Record<string, Color>;
export type BoardSize = 9 | 13 | 19;

export interface Move {
  color: Color;
  r: number;
  c: number;
  text: string;
  coord: string;
  capture?: string[];
}

export type LessonKind = 'Lý thuyết' | 'Tương tác' | 'Bài tập' | 'Đọc biến' | 'Luyện tập';

export interface Lesson {
  kind: LessonKind;
  title: string;
  paras: string[];
  instruction?: string;
  why: string;
  size?: BoardSize;
  stones: StoneMap;
  marks?: Pos[];
  answer?: Pos[];
  answers?: Pos[][];
  single?: boolean;
  hints?: string[];
  okTitle?: string;
  okText?: string;
  badText?: string;
  boardHint: string;
  moves?: Move[];
  pickStone?: boolean;
}

export interface LevelLesson {
  k: string;
  t: string;
}

export interface Level {
  n: number;
  name: string;
  color: string;
  done: number;
  lessons: LevelLesson[];
}

export interface LessonMeta {
  level: number;
  levelName: string;
  idx: number;
  total: number;
  color: string;
}
