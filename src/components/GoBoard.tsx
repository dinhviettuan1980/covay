import type { BoardSize, Color, Pos, StoneMap } from '../types';

const JADE = '#2E6B54';

export interface GoBoardProps {
  size: BoardSize;
  stones: StoneMap;
  marks?: Pos[];
  selected?: Pos[];
  correct?: Pos[];
  wrong?: Pos[];
  last?: Pos | null;
  onCell?: (row: number, col: number) => void;
  wood?: string;
}

const K = (r: number, c: number) => `${r},${c}`;

const STAR_IDX: Record<BoardSize, number[]> = {
  9: [2, 4, 6],
  13: [3, 6, 9],
  19: [3, 9, 15],
};

function stoneStyle(color: Color): React.CSSProperties {
  return {
    width: '90%',
    height: '90%',
    borderRadius: '50%',
    background: color === 'b'
      ? 'radial-gradient(circle at 33% 27%, #615C55, #16130F 66%)'
      : 'radial-gradient(circle at 33% 27%, #FFFFFF, #DCD5C5 74%)',
    boxShadow: color === 'b'
      ? '0 2px 3px rgba(40,25,5,.4)'
      : '0 2px 3px rgba(40,25,5,.28), inset 0 0 0 1px rgba(0,0,0,.05)',
    animation: 'stoneIn .18s ease-out',
  };
}

export default function GoBoard({ size, stones, marks, selected, correct, wrong, last, onCell, wood = '#E6C48F' }: GoBoardProps) {
  const pct = (i: number) => ((i + 0.5) * 100) / size;
  const inset = 50 / size;
  const cellPct = 100 / size;

  const lines: React.ReactNode[] = [];
  for (let i = 0; i < size; i++) {
    lines.push(
      <div
        key={`h${i}`}
        style={{ position: 'absolute', left: `${inset}%`, width: `${100 - 2 * inset}%`, top: `${pct(i)}%`, height: '1px', background: 'rgba(70,48,20,.45)' }}
      />
    );
    lines.push(
      <div
        key={`v${i}`}
        style={{ position: 'absolute', top: `${inset}%`, height: `${100 - 2 * inset}%`, left: `${pct(i)}%`, width: '1px', background: 'rgba(70,48,20,.45)' }}
      />
    );
  }

  const idx = STAR_IDX[size];
  const stars: React.ReactNode[] = [];
  idx.forEach((r) => idx.forEach((c) => {
    if (size === 9 && (r === 4) !== (c === 4)) return;
    stars.push(
      <div
        key={`s${r}${c}`}
        style={{ position: 'absolute', left: `${pct(c)}%`, top: `${pct(r)}%`, width: `${cellPct * 0.2}%`, aspectRatio: '1', borderRadius: '50%', background: 'rgba(70,48,20,.7)', transform: 'translate(-50%,-50%)' }}
      />
    );
  }));

  const markType: Record<string, 'target' | 'sel' | 'ok' | 'bad'> = {};
  (marks || []).forEach((p) => { markType[K(p[0], p[1])] = 'target'; });
  (selected || []).forEach((p) => { markType[K(p[0], p[1])] = 'sel'; });
  (correct || []).forEach((p) => { markType[K(p[0], p[1])] = 'ok'; });
  (wrong || []).forEach((p) => { markType[K(p[0], p[1])] = 'bad'; });

  const cells: React.ReactNode[] = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const k = K(r, c);
      const stone = stones[k];
      const mk = markType[k];
      const isLast = !!last && last[0] === r && last[1] === c;

      let markEl: React.ReactNode = null;
      if (mk === 'target') {
        markEl = <div className="absolute rounded-full animate-ringPulse" style={{ width: '62%', aspectRatio: '1', border: `2px dashed ${JADE}` }} />;
      } else if (mk === 'sel') {
        markEl = stone
          ? <div className="absolute rounded-full" style={{ width: '46%', aspectRatio: '1', border: `2px solid ${JADE}`, background: 'rgba(46,107,84,.35)' }} />
          : <div className="absolute rounded-full animate-stoneIn" style={{ width: '48%', aspectRatio: '1', background: 'rgba(46,107,84,.55)', boxShadow: '0 0 0 2px rgba(46,107,84,.28)' }} />;
      } else if (mk === 'ok') {
        markEl = <div className="absolute rounded-full" style={{ width: '52%', aspectRatio: '1', background: JADE, boxShadow: '0 0 0 3px rgba(46,107,84,.22)' }} />;
      } else if (mk === 'bad') {
        markEl = <div className="absolute rounded-full" style={{ width: '52%', aspectRatio: '1', background: '#A9462F', boxShadow: '0 0 0 3px rgba(169,70,47,.2)' }} />;
      } else if (isLast && stone) {
        markEl = <div className="absolute rounded-full" style={{ width: '26%', aspectRatio: '1', background: stone === 'b' ? 'rgba(255,255,255,.85)' : 'rgba(30,25,18,.6)' }} />;
      }

      cells.push(
        <div
          key={k}
          onClick={onCell ? () => onCell(r, c) : undefined}
          style={{
            position: 'absolute', left: `${pct(c)}%`, top: `${pct(r)}%`, width: `${cellPct}%`, height: `${cellPct}%`,
            transform: 'translate(-50%,-50%)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 2, cursor: onCell ? 'pointer' : 'default',
          }}
        >
          {stone && <div style={stoneStyle(stone)} />}
          {markEl}
        </div>
      );
    }
  }

  return (
    <div
      className="relative w-full rounded-[6px]"
      style={{
        aspectRatio: '1',
        background: `linear-gradient(160deg, ${wood}, #DDB679)`,
        boxShadow: '0 10px 26px rgba(70,45,15,.16), inset 0 0 0 1px rgba(90,60,20,.18)',
      }}
    >
      {lines}
      {stars}
      {cells}
    </div>
  );
}
