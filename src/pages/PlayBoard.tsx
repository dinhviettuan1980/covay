import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams } from 'react-router-dom';
import GoBoard from '../components/GoBoard';
import { GhostButton } from '../components/ui';
import { useToast } from '../context/ToastContext';
import { tryPlay } from '../engine/goRules';
import type { BoardSize, Color, Pos, StoneMap } from '../types';

interface Snapshot {
  map: StoneMap;
  turn: Color;
  capB: number;
  capW: number;
  last: Pos | null;
}

function stoneDot(color: Color, size: number) {
  return {
    width: size,
    height: size,
    borderRadius: '50%',
    background: color === 'b' ? 'radial-gradient(circle at 33% 27%, #615C55, #16130F 66%)' : 'radial-gradient(circle at 33% 27%, #FFF, #DCD5C5 74%)',
    boxShadow: '0 2px 3px rgba(40,25,5,.3)',
  } as const;
}

export default function PlayBoard() {
  const { size: sizeParam = '9' } = useParams();
  const size = (Number(sizeParam) as BoardSize) || 9;
  const { notify } = useToast();

  const [map, setMap] = useState<StoneMap>({});
  const [turn, setTurn] = useState<Color>('b');
  const [capB, setCapB] = useState(0);
  const [capW, setCapW] = useState(0);
  const [lastMove, setLastMove] = useState<Pos | null>(null);
  const [history, setHistory] = useState<Snapshot[]>([]);

  const playCell = (r: number, c: number) => {
    const res = tryPlay(map, size, r, c, turn);
    if (!res) { notify('Nước này không hợp lệ.'); return; }
    setHistory((h) => [...h, { map, turn, capB, capW, last: lastMove }]);
    setMap(res.map);
    if (turn === 'b') setCapB((v) => v + res.captured.length);
    else setCapW((v) => v + res.captured.length);
    setLastMove([r, c]);
    setTurn(turn === 'b' ? 'w' : 'b');
  };

  const passMove = () => {
    notify((turn === 'b' ? 'Đen' : 'Trắng') + ' bỏ lượt.');
    setTurn(turn === 'b' ? 'w' : 'b');
  };

  const undoMove = () => {
    if (!history.length) { notify('Chưa có nước nào để hoàn.'); return; }
    const h = history[history.length - 1];
    setMap(h.map);
    setTurn(h.turn);
    setCapB(h.capB);
    setCapW(h.capW);
    setLastMove(h.last);
    setHistory(history.slice(0, -1));
  };

  const resetGame = () => {
    setMap({});
    setTurn('b');
    setCapB(0);
    setCapW(0);
    setLastMove(null);
    setHistory([]);
  };

  return (
    <div className="flex gap-5 md:gap-10 flex-col md:flex-row md:items-start">
      <Helmet><title>Chơi cờ {size}×{size} — Học Cờ Vây</title></Helmet>
      <div className="flex-1 min-w-0">
        <GoBoard size={size} stones={map} last={lastMove} onCell={playCell} />
      </div>
      <div className="w-full md:w-[280px] md:flex-none">
        <div className="border border-line rounded-xl bg-surface p-[18px]">
          <div className="text-[11px] tracking-[.14em] text-ink-faint">LƯỢT ĐI</div>
          <div className="flex items-center gap-[10px] mt-3">
            <div style={stoneDot(turn, 22)} />
            <div className="font-serif text-xl">{turn === 'b' ? 'Đen đi' : 'Trắng đi'}</div>
          </div>
          <div className="flex gap-[22px] mt-5 pt-4 border-t border-line-soft">
            <div>
              <div className="font-serif text-[18px]">{capB}</div>
              <div className="text-[11px] text-ink-faint mt-[2px]">Đen bắt được</div>
            </div>
            <div>
              <div className="font-serif text-[18px]">{capW}</div>
              <div className="text-[11px] text-ink-faint mt-[2px]">Trắng bắt được</div>
            </div>
            <div>
              <div className="font-serif text-[18px]">{history.length}</div>
              <div className="text-[11px] text-ink-faint mt-[2px]">Nước đã đi</div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 mt-[14px]">
          <GhostButton className="w-full text-center" onClick={passMove}>Bỏ lượt</GhostButton>
          <GhostButton className="w-full text-center" onClick={undoMove}>Hoàn nước</GhostButton>
          <GhostButton className="w-full text-center" onClick={resetGame}>Ván mới</GhostButton>
        </div>
        <div className="mt-4 text-xs text-ink-faint leading-[1.7]">
          Bạn đi cả hai bên. Luật bắt quân và cấm tự sát đã hoạt động; máy đi tự động sẽ thêm sau.
        </div>
      </div>
    </div>
  );
}
