import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate, useParams } from 'react-router-dom';
import GoBoard from '../components/GoBoard';
import { PrimaryButton, GhostButton, LinkButton } from '../components/ui';
import { LESSONS, LEVELS, FLAT, LESSON_META } from '../data/goLessons';
import { useProgress } from '../hooks/useProgress';
import { useToast } from '../context/ToastContext';
import { tryPlay } from '../engine/goRules';
import type { BoardSize, Pos, StoneMap } from '../types';

const posKey = (r: number, c: number) => `${r},${c}`;

export default function LessonDetail() {
  const { key = '' } = useParams();
  const navigate = useNavigate();
  const { completeLesson } = useProgress();
  const { notify } = useToast();

  const L = LESSONS[key];
  const meta = LESSON_META[key];

  const [selected, setSelected] = useState<Pos[]>([]);
  const [check, setCheck] = useState<'ok' | 'bad' | null>(null);
  const [hintLevel, setHintLevel] = useState(0);
  const [whyOpen, setWhyOpen] = useState(false);
  const [varStep, setVarStep] = useState(0);
  const [showComplete, setShowComplete] = useState(false);

  useEffect(() => {
    setSelected([]);
    setCheck(null);
    setHintLevel(0);
    setWhyOpen(false);
    setVarStep(0);
    setShowComplete(false);
    window.scrollTo(0, 0);
  }, [key]);

  if (!L || !meta) {
    return <div className="text-ink-muted">Không tìm thấy bài học.</div>;
  }

  const size: BoardSize = L.size || 9;
  const isVariation = !!L.moves;
  const hasCheck = !!(L.answer || L.answers);
  const single = !!L.single;

  const flatIdx = FLAT.indexOf(key);
  const isLastOfLevel = meta.idx === meta.total - 1;
  const nextKey = flatIdx >= 0 && flatIdx < FLAT.length - 1 ? FLAT[flatIdx + 1] : null;
  const prevKey = flatIdx > 0 ? FLAT[flatIdx - 1] : null;
  const lvPct = Math.round(((meta.idx + 1) / meta.total) * 100);

  const toggleSelect = (r: number, c: number) => {
    const key2 = posKey(r, c);
    const next = selected.filter((p) => posKey(p[0], p[1]) !== key2);
    if (next.length === selected.length) next.push([r, c]);
    setSelected(next);
    setCheck(null);
  };

  const pickOne = (r: number, c: number) => {
    if (L.stones[posKey(r, c)] && !L.pickStone) return;
    setSelected([[r, c]]);
    setCheck(null);
  };

  const doCheck = () => {
    const sets = L.answers || [L.answer || []];
    const got = selected.map((p) => posKey(p[0], p[1])).sort().join('|');
    const ok = sets.some((set) => set.map((p) => posKey(p[0], p[1])).sort().join('|') === got);
    setCheck(ok ? 'ok' : 'bad');
  };

  // ---- bàn cờ ----
  let boardMap: StoneMap = { ...L.stones };
  const boardExtra: { marks?: Pos[]; selected?: Pos[]; correct?: Pos[]; wrong?: Pos[]; last?: Pos | null; onCell?: (r: number, c: number) => void } = {};

  if (isVariation && L.moves) {
    L.moves.forEach((m, i) => {
      if (i < varStep) {
        boardMap[posKey(m.r, m.c)] = m.color;
        (m.capture || []).forEach((k) => { delete boardMap[k]; });
      }
    });
    const cur = L.moves[varStep - 1];
    if (cur) boardExtra.last = [cur.r, cur.c];
  } else if (hasCheck) {
    boardExtra.onCell = single ? pickOne : toggleSelect;
    if (check === 'ok') {
      if (single && selected.length) {
        const p = selected[0];
        const res = tryPlay(L.stones, size, p[0], p[1], 'b');
        boardMap = res ? res.map : { ...L.stones, [posKey(p[0], p[1])]: 'b' };
        boardExtra.last = p;
      } else {
        boardExtra.correct = selected;
      }
    } else if (check === 'bad') {
      boardExtra.wrong = selected;
    } else {
      boardExtra.selected = selected;
    }
  } else if (L.marks) {
    boardExtra.marks = L.marks;
  }

  const hints = (L.hints || []).slice(0, hintLevel);
  const showHintBtn = (L.hints || []).length > hintLevel;

  const markDone = () => completeLesson(key);

  const goNext = () => {
    markDone();
    if (isLastOfLevel) {
      setShowComplete(true);
      window.scrollTo(0, 0);
      return;
    }
    if (nextKey) navigate(`/bai/${nextKey}`);
  };

  const goPrev = () => {
    if (prevKey) navigate(`/bai/${prevKey}`);
    else navigate('/hoc');
  };

  const varNext = () => {
    if (!L.moves) return;
    if (varStep >= L.moves.length) {
      notify('Đã xem hết chuỗi nước đi.');
      return;
    }
    setVarStep(varStep + 1);
  };

  if (showComplete) {
    const completedLv = LEVELS[meta.level - 1] || LEVELS[0];
    const nextLv = LEVELS[meta.level] || null;
    return (
      <LevelComplete
        levelN={completedLv.n}
        levelName={completedLv.name}
        lessonCount={completedLv.lessons.length}
        nextLevel={nextLv}
        onNext={() => {
          if (nextLv) navigate(`/bai/${nextLv.lessons[0].k}`);
          else navigate('/choi');
        }}
      />
    );
  }

  const boardEl = <GoBoard size={size} stones={boardMap} {...boardExtra} />;

  return (
    <div className="animate-fadeUp">
      <Helmet><title>{L.title} — Học Cờ Vây</title></Helmet>

      <div className="flex items-center gap-4 pb-[14px] border-b border-line flex-wrap">
        <LinkButton onClick={() => navigate('/hoc')}>← Cấp {meta.level}{meta.levelName ? ` — ${meta.levelName}` : ''}</LinkButton>
        <div className="text-[13px] text-ink-faint">Bài {meta.idx + 1} / {meta.total}</div>
        <div className="ml-auto flex items-center gap-[10px]">
          <div className="w-[120px] h-[5px] rounded-full bg-line-soft overflow-hidden">
            <div className="h-full bg-jade" style={{ width: `${lvPct}%` }} />
          </div>
          <div className="text-xs text-ink-muted">Cấp {lvPct}%</div>
        </div>
      </div>

      <div className="flex gap-0 md:gap-12 mt-7 flex-col md:flex-row md:items-start">
        <div className="flex-1 min-w-0">
          <div className="inline-block text-[11px] tracking-[.14em] px-[10px] py-1 rounded-full bg-[#F1ECE1] text-ink-faint">{L.kind}</div>
          <h1 className="font-serif text-[30px] leading-[1.25] my-[14px] mb-4" style={{ textWrap: 'pretty' }}>{L.title}</h1>

          <div className="flex flex-col gap-[14px] mb-5">
            {L.paras.map((p, i) => (
              <p key={i} className="text-[16px] leading-[1.75] text-ink-body max-w-[56ch]" style={{ textWrap: 'pretty' }}>{p}</p>
            ))}
          </div>

          {L.instruction && (
            <div className="px-4 py-[14px] border-l-2 border-jade bg-jade-tint rounded-r-lg text-[15px] text-jade-text mb-5">
              {L.instruction}
            </div>
          )}

          <div className="md:hidden w-full my-1 mb-[22px]">
            {boardEl}
            <div className="mt-[10px] flex gap-3 text-xs text-ink-faint">
              <span>Bàn {size} × {size}</span>
              <span className="ml-auto">{L.boardHint}</span>
            </div>
          </div>

          {isVariation && L.moves && (
            <div className="border border-line rounded-xl bg-surface p-4 mb-5">
              <div className="text-[11px] tracking-[.14em] text-ink-faint mb-3">CHUỖI NƯỚC ĐI</div>
              <div className="flex flex-col gap-[6px]">
                {L.moves.map((mv, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-[10px] px-3 py-[9px] rounded-lg"
                    style={{ background: i === varStep - 1 ? '#EDF2EF' : 'transparent', color: i < varStep ? '#1F1D1A' : '#B5AE9F' }}
                  >
                    <span
                      className="w-[14px] h-[14px] rounded-full flex-none"
                      style={{
                        background: mv.color === 'b' ? 'radial-gradient(circle at 33% 27%, #615C55, #16130F 66%)' : 'radial-gradient(circle at 33% 27%, #FFF, #DCD5C5 74%)',
                        boxShadow: mv.color === 'w' ? 'inset 0 0 0 1px rgba(0,0,0,.1)' : 'none',
                      }}
                    />
                    <span className="text-[13px]">{mv.text}</span>
                    <span className="ml-auto text-xs text-ink-faint">{mv.coord}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-[10px] mt-4">
                <GhostButton onClick={() => setVarStep(Math.max(0, varStep - 1))}>← Lùi</GhostButton>
                <PrimaryButton onClick={varNext}>Tiến →</PrimaryButton>
              </div>
            </div>
          )}

          {hasCheck && (
            <div className="flex gap-3 flex-wrap items-center">
              <PrimaryButton disabled={selected.length === 0} onClick={doCheck}>Kiểm tra</PrimaryButton>
              <GhostButton onClick={() => { setSelected([]); setCheck(null); }}>Làm lại</GhostButton>
              {showHintBtn && <LinkButton onClick={() => setHintLevel(Math.min(hintLevel + 1, (L.hints || []).length))}>💡 Gợi ý</LinkButton>}
            </div>
          )}

          {check === 'ok' && (
            <div className="mt-[18px] px-[18px] py-4 rounded-xl bg-jade-tint border border-jade-border text-jade-text animate-fadeUp">
              <div className="text-[15px] font-medium mb-[6px]">{L.okTitle || '✓ Chính xác!'}</div>
              <div className="text-sm leading-[1.65] opacity-90">{L.okText || ''}</div>
              <div className="flex gap-[10px] mt-[14px] flex-wrap">
                <PrimaryButton onClick={goNext}>Bài tiếp theo →</PrimaryButton>
                <GhostButton onClick={() => setWhyOpen(true)}>Xem lời giải</GhostButton>
              </div>
            </div>
          )}
          {check === 'bad' && (
            <div className="mt-[18px] px-[18px] py-4 rounded-xl bg-err-bg border border-err-border text-err-text animate-fadeUp">
              <div className="text-[15px] font-medium mb-[6px]">Chưa đúng.</div>
              <div className="text-sm leading-[1.65] opacity-90">{L.badText || 'Hãy thử lại.'}</div>
            </div>
          )}

          {hints.length > 0 && (
            <div className="mt-[18px] flex flex-col gap-2">
              {hints.map((h, i) => (
                <div key={i} className="px-[14px] py-3 border border-dashed border-hint-border rounded-[10px] bg-hint-bg text-sm text-hint-text animate-fadeUp">{h}</div>
              ))}
            </div>
          )}

          <div className="mt-[26px] border-t border-line pt-[18px]">
            <button onClick={() => setWhyOpen(!whyOpen)} className="bg-transparent border-none p-0 cursor-pointer text-sm text-jade">📖 Tại sao?</button>
            {whyOpen && (
              <div className="mt-3 text-[15px] leading-[1.75] text-ink-body max-w-[58ch] animate-fadeUp" style={{ textWrap: 'pretty' }}>{L.why}</div>
            )}
          </div>
        </div>

        <div className="hidden md:block w-[460px] flex-none sticky top-[90px] self-start">
          {boardEl}
          <div className="mt-3 flex items-center gap-[14px] text-xs text-ink-faint">
            <span>Bàn {size} × {size}</span>
            <span className="ml-auto">{L.boardHint}</span>
          </div>
        </div>
      </div>

      <div className="mt-10 pt-[18px] border-t border-line flex gap-3 justify-between">
        <GhostButton onClick={goPrev}>← {prevKey ? 'Bài trước' : 'Lộ trình'}</GhostButton>
        <PrimaryButton onClick={goNext}>{isLastOfLevel ? 'Hoàn thành cấp' : 'Bài tiếp'} →</PrimaryButton>
      </div>
    </div>
  );
}

function LevelComplete({ levelN, levelName, lessonCount, nextLevel, onNext }: {
  levelN: number;
  levelName: string;
  lessonCount: number;
  nextLevel: { n: number; name: string } | null;
  onNext: () => void;
}) {
  const navigate = useNavigate();
  return (
    <div className="max-w-[460px] mx-auto text-center animate-fadeUp mt-[50px]">
      <div className="flex justify-center gap-[6px] mb-[22px]">
        <div className="w-[26px] h-[26px] rounded-full animate-stoneIn" style={{ background: 'radial-gradient(circle at 33% 28%, #5A554E, #16130F 62%)' }} />
        <div className="w-[26px] h-[26px] rounded-full animate-stoneIn" style={{ background: 'radial-gradient(circle at 33% 28%, #FFFFFF, #DED7C7 70%)', boxShadow: '0 0 0 1px rgba(0,0,0,.08)', animationDelay: '.1s' }} />
        <div className="w-[26px] h-[26px] rounded-full animate-stoneIn" style={{ background: 'radial-gradient(circle at 33% 28%, #5A554E, #16130F 62%)', animationDelay: '.2s' }} />
      </div>
      <div className="text-xs tracking-[.18em] text-gold">HOÀN THÀNH CẤP {levelN}</div>
      <h1 className="font-serif text-[28px] my-3">Bạn đã học xong {levelName.toLowerCase()}</h1>
      <p className="text-ink-muted text-[15px] leading-[1.7] mb-[22px]">
        {nextLevel ? `Cấp ${nextLevel.n} — ${nextLevel.name} đang chờ bạn.` : 'Bạn đã đi hết lộ trình. Giờ là lúc chơi thật nhiều ván.'}
      </p>
      <div className="inline-flex gap-6 px-[22px] py-4 border border-line rounded-xl bg-surface mb-6">
        <div>
          <div className="font-serif text-xl text-gold">+{lessonCount * 20} XP</div>
          <div className="text-[11px] text-ink-faint mt-[2px]">Nhận được</div>
        </div>
        <div>
          <div className="font-serif text-xl">{lessonCount} / {lessonCount}</div>
          <div className="text-[11px] text-ink-faint mt-[2px]">Bài học</div>
        </div>
        <div>
          <div className="font-serif text-xl">🏅</div>
          <div className="text-[11px] text-ink-faint mt-[2px]">{levelName}</div>
        </div>
      </div>
      <div className="flex gap-[10px] justify-center flex-wrap">
        <PrimaryButton onClick={onNext}>{nextLevel ? `Sang Cấp ${nextLevel.n} →` : 'Vào bàn chơi →'}</PrimaryButton>
        <GhostButton onClick={() => navigate('/tien-do')}>Xem tiến độ</GhostButton>
      </div>
    </div>
  );
}
