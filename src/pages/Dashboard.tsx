import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import GoBoard from '../components/GoBoard';
import { PrimaryButton, GhostButton } from '../components/ui';
import { FLAT, LESSONS, LEVELS, LESSON_META } from '../data/goLessons';
import { useProgress } from '../hooks/useProgress';
import type { StoneMap } from '../types';

const MINI_BOARD: StoneMap = { '2,2': 'b', '2,6': 'w', '6,2': 'w', '4,4': 'b', '3,4': 'b', '5,5': 'w', '6,5': 'b', '2,4': 'w' };

export default function Dashboard() {
  const navigate = useNavigate();
  const { progress, nextLessonKey } = useProgress();

  const currentLevel = LEVELS.find((lv) => lv.n === progress.currentLevel) || LEVELS[0];
  const nextKey = nextLessonKey();
  const nextMeta = LESSON_META[nextKey];
  const nextLesson = LESSONS[nextKey];

  const reviewKey = FLAT.find((k) => progress.completedLessons.includes(k)) || FLAT[0];
  const reviewMeta = LESSON_META[reviewKey];
  const reviewLesson = LESSONS[reviewKey];

  const cards = [
    {
      key: 'continue',
      kicker: `CẤP ${nextMeta?.level ?? 1} · ĐANG HỌC`,
      dot: nextMeta?.color ?? LEVELS[0].color,
      title: nextLesson?.title ?? 'Bắt đầu học',
      desc: nextLesson?.paras?.[0]?.slice(0, 90) + '…' || 'Bắt đầu hành trình học cờ vây.',
      cta: 'Tiếp tục →',
      onClick: () => navigate(`/bai/${nextKey}`),
    },
    {
      key: 'review',
      kicker: `CẤP ${reviewMeta?.level ?? 1} · ÔN LẠI`,
      dot: reviewMeta?.color ?? LEVELS[0].color,
      title: reviewLesson?.title ?? 'Cờ vây là gì?',
      desc: reviewLesson?.paras?.[0]?.slice(0, 90) + '…' || '',
      cta: 'Ôn lại →',
      onClick: () => navigate(`/bai/${reviewKey}`),
    },
    {
      key: 'play',
      kicker: 'CHƠI CỜ',
      dot: '#2E6B54',
      title: 'Một ván 9×9',
      desc: 'Luật bắt quân đã hoạt động. Bạn đi cả hai bên.',
      cta: 'Vào bàn →',
      onClick: () => navigate('/choi'),
    },
  ];

  return (
    <div className="animate-fadeUp">
      <Helmet>
        <title>Học Cờ Vây</title>
        <meta name="description" content="Học cờ vây từ cơ bản đến nâng cao qua 48 bài học tương tác." />
      </Helmet>

      <div className="flex gap-7 md:gap-[60px] flex-col md:flex-row md:items-center">
        <div className="flex-1 min-w-[260px]">
          <div className="text-xs tracking-[.18em] text-ink-faint mb-[14px]">HỌC CỜ VÂY</div>
          <h1 className="font-serif text-[40px] leading-[1.2] mb-4" style={{ textWrap: 'pretty' }}>
            Từ người chưa biết gì đến có thể tự tin chơi một ván cờ.
          </h1>
          <p className="text-ink-muted text-[15px] leading-[1.7] max-w-[46ch] mb-[26px]">
            48 bài học qua bảy cấp độ, từ cách đặt quân đến đọc biến. Mọi cấp đều mở, mỗi bài đều có bàn cờ để bạn tự thao tác.
          </p>
          <div className="flex gap-3 flex-wrap">
            <PrimaryButton onClick={() => navigate(`/bai/${nextKey}`)}>Học tiếp →</PrimaryButton>
            <GhostButton onClick={() => navigate('/hoc')}>Xem lộ trình</GhostButton>
          </div>
          <div className="mt-[34px] pt-[22px] border-t border-line flex gap-[34px] flex-wrap">
            <div>
              <div className="font-serif text-[22px]">Cấp {currentLevel.n}</div>
              <div className="text-xs text-ink-faint mt-1">Đang học — {currentLevel.name}</div>
            </div>
            <div>
              <div className="font-serif text-[22px]">{progress.completedLessons.length} / {FLAT.length}</div>
              <div className="text-xs text-ink-faint mt-1">Bài học hoàn thành</div>
            </div>
            <div>
              <div className="font-serif text-[22px] text-gold">{progress.xp} XP</div>
              <div className="text-xs text-ink-faint mt-1">Chuỗi học {progress.streakDays} ngày</div>
            </div>
          </div>
        </div>
        <div className="w-full md:w-[380px] md:flex-none">
          <GoBoard size={9} stones={MINI_BOARD} last={[4, 4]} />
        </div>
      </div>

      <div className="mt-[46px]">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="font-serif text-[22px]">Tiếp tục từ đây</h2>
          <button onClick={() => navigate('/hoc')} className="bg-transparent border-none text-jade cursor-pointer text-sm">
            Tất cả {FLAT.length} bài →
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[14px]">
          {cards.map((card) => (
            <div key={card.key} onClick={card.onClick} className="border border-line rounded-[14px] bg-surface p-5 cursor-pointer">
              <div className="flex items-center gap-2 text-[11px] tracking-[.12em] text-ink-faint">
                <div className="w-2 h-2 rounded-full" style={{ background: card.dot }} />
                {card.kicker}
              </div>
              <div className="font-serif text-[19px] my-[10px_0_8px] mt-[10px] mb-2">{card.title}</div>
              <div className="text-[13px] text-ink-muted leading-[1.6]">{card.desc}</div>
              <div className="mt-4 text-[13px] text-jade">{card.cta}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
