import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { LEVELS } from '../data/goLessons';
import { useProgress } from '../hooks/useProgress';

export default function LearningPath() {
  const navigate = useNavigate();
  const { isCompleted } = useProgress();

  return (
    <div className="animate-fadeUp">
      <Helmet><title>Lộ trình — Học Cờ Vây</title></Helmet>
      <div className="text-xs tracking-[.18em] text-ink-faint">LỘ TRÌNH</div>
      <h1 className="font-serif text-[32px] my-3 mb-2">Bảy cấp độ, 48 bài</h1>
      <p className="text-ink-muted text-sm mb-8">Tất cả bài học đều đã mở. Thứ tự dưới đây là thứ tự nên học, không phải điều kiện bắt buộc.</p>

      <div className="flex flex-col gap-[14px]">
        {LEVELS.map((lv) => {
          const doneCount = lv.lessons.filter((l) => isCompleted(l.k)).length;
          const total = lv.lessons.length;
          const pct = Math.round((doneCount / total) * 100);
          const status = doneCount === total ? 'done' : doneCount > 0 ? 'current' : 'open';
          return (
            <div
              key={lv.n}
              className="border border-line rounded-[14px] bg-surface p-4 md:px-[22px] md:py-5"
              style={status === 'current' ? { boxShadow: '0 0 0 1px rgba(46,107,84,.28)' } : undefined}
            >
              <div className="flex items-center gap-[14px] flex-wrap">
                <div className="w-[11px] h-[11px] rounded-full" style={{ background: lv.color }} />
                <div className="font-serif text-[19px]">Cấp {lv.n} — {lv.name}</div>
                <div
                  className="text-[11px] tracking-[.08em] px-[9px] py-[3px] rounded-full"
                  style={{ background: status === 'current' ? '#EDF2EF' : '#F1ECE1', color: status === 'current' ? '#2E6B54' : '#8A8172' }}
                >
                  {status === 'done' ? 'Hoàn thành' : status === 'current' ? 'Đang học' : 'Đã mở'}
                </div>
                <div className="ml-auto text-xs text-ink-faint">{doneCount} / {total} bài</div>
              </div>
              <div className="my-4 mt-4 mb-1 flex items-center gap-3">
                <div className="flex-1 h-[6px] rounded-full bg-line-soft overflow-hidden">
                  <div className="h-full animate-barGrow" style={{ width: `${pct}%`, background: status === 'current' ? '#F2C244' : lv.color }} />
                </div>
                <div className="text-xs text-ink-muted w-[34px] text-right">{pct}%</div>
              </div>
              <div className="flex flex-wrap gap-2 mt-[14px]">
                {lv.lessons.map((ls, i) => {
                  const done = isCompleted(ls.k);
                  const isCurrent = !done && i === doneCount;
                  const icon = done ? '✓' : isCurrent ? '▶' : '○';
                  return (
                    <button
                      key={ls.k}
                      onClick={() => navigate(`/bai/${ls.k}`)}
                      className="inline-flex items-center px-[13px] py-2 rounded-full text-[13px] cursor-pointer min-h-[44px] md:min-h-0"
                      style={{
                        border: `1px solid ${isCurrent ? 'rgba(46,107,84,.45)' : '#E3DCCC'}`,
                        background: isCurrent ? '#EDF2EF' : '#FFFDF8',
                        color: '#1F1D1A',
                      }}
                    >
                      <span className="text-[11px] mr-[7px]" style={{ color: done ? '#2E6B54' : isCurrent ? '#B48A3C' : '#8A8172' }}>{icon}</span>
                      {ls.t}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
