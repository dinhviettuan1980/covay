import { Helmet } from 'react-helmet-async';
import { FLAT, LESSONS, LEVELS } from '../data/goLessons';
import { useProgress } from '../hooks/useProgress';

const EXERCISE_KEYS = Object.entries(LESSONS).filter(([, l]) => l.answer || l.answers).map(([k]) => k);

export default function Progress() {
  const { progress, isCompleted } = useProgress();

  const currentLevel = LEVELS.find((lv) => lv.n === progress.currentLevel) || LEVELS[0];
  const levelDone = currentLevel.lessons.filter((l) => isCompleted(l.k)).length;
  const levelPct = Math.round((levelDone / currentLevel.lessons.length) * 100);

  const exerciseDone = EXERCISE_KEYS.filter((k) => isCompleted(k)).length;

  const levelAllDone = (n: number) => {
    const lv = LEVELS.find((l) => l.n === n);
    return !!lv && lv.lessons.every((l) => isCompleted(l.k));
  };

  const achievements: { icon: string; title: string; note: string; on: boolean }[] = [
    { icon: '🏅', title: 'Biết luật', note: 'Hoàn thành Cấp 2', on: levelAllDone(2) },
    { icon: '🏅', title: 'Bắt quân đầu tiên', note: 'Giải bài atari đầu tiên', on: isCompleted('atari') },
    { icon: '🔒', title: 'Chiến thuật gia', note: 'Hoàn thành Cấp 4', on: levelAllDone(4) },
    { icon: '🔒', title: 'Người chơi 9×9', note: 'Kết thúc một ván 9×9', on: false },
    { icon: '🔒', title: 'Hoàn thành khóa học', note: 'Xong cả 7 cấp', on: LEVELS.every((lv) => levelAllDone(lv.n)) },
  ];

  return (
    <div className="animate-fadeUp">
      <Helmet><title>Tiến độ — Học Cờ Vây</title></Helmet>
      <div className="text-xs tracking-[.18em] text-ink-faint">TIẾN ĐỘ HỌC</div>
      <div className="flex items-end gap-4 my-[14px] mb-[30px] flex-wrap">
        <h1 className="font-serif text-[34px] text-gold m-0">{progress.xp} XP</h1>
        <div className="text-[13px] text-ink-muted pb-[6px]">Cấp hiện tại: Cấp {currentLevel.n} — {currentLevel.name}</div>
      </div>

      <div className="border border-line rounded-2xl bg-surface p-[22px]">
        <div className="flex items-center gap-3">
          <div className="flex-1 h-2 rounded bg-line-soft overflow-hidden">
            <div className="h-full animate-barGrow" style={{ width: `${levelPct}%`, background: '#F2C244' }} />
          </div>
          <div className="text-[13px] text-ink-muted">{levelPct}%</div>
        </div>
        <div className="text-xs text-ink-faint mt-[10px]">{levelDone} / {currentLevel.lessons.length} bài đã hoàn thành ở cấp này</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-[14px] mt-[14px]">
        <div className="border border-line rounded-2xl bg-surface p-5">
          <div className="font-serif text-2xl">{progress.completedLessons.length} / {FLAT.length}</div>
          <div className="text-xs text-ink-faint mt-[6px]">Bài học hoàn thành</div>
        </div>
        <div className="border border-line rounded-2xl bg-surface p-5">
          <div className="font-serif text-2xl">{exerciseDone} / {EXERCISE_KEYS.length}</div>
          <div className="text-xs text-ink-faint mt-[6px]">Bài tập hoàn thành</div>
        </div>
        <div className="border border-line rounded-2xl bg-surface p-5">
          <div className="font-serif text-2xl">🔥 {progress.streakDays} ngày</div>
          <div className="text-xs text-ink-faint mt-[6px]">Chuỗi học liên tiếp</div>
        </div>
      </div>

      <h2 className="font-serif text-[22px] mt-10 mb-4">Thành tích</h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-[14px]">
        {achievements.map((a) => (
          <div key={a.title} className="border border-line rounded-2xl p-[18px]" style={{ background: a.on ? '#FFFDF8' : '#FBF8F1', opacity: a.on ? 1 : 0.68 }}>
            <div className="text-xl">{a.on ? '🏅' : a.icon}</div>
            <div className="text-sm mt-[10px]">{a.title}</div>
            <div className="text-xs text-ink-faint mt-1 leading-[1.6]">{a.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
