import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { PrimaryButton } from '../components/ui';
import type { BoardSize } from '../types';

const SIZE_OPTIONS: { n: BoardSize; note: string }[] = [
  { n: 9, note: 'Người mới' },
  { n: 13, note: 'Trung gian' },
  { n: 19, note: 'Bàn chuẩn' },
];

const DIFF_OPTIONS: { label: string; note: string }[] = [
  { label: 'Dễ', note: 'Máy đi ngẫu nhiên có kiểm soát' },
  { label: 'Trung bình', note: 'Biết bắt quân và cứu quân' },
  { label: 'Khó', note: 'Biết khai cuộc cơ bản' },
];

export default function PlaySelect() {
  const navigate = useNavigate();
  const [size, setSize] = useState<BoardSize>(9);
  const [diff, setDiff] = useState('Dễ');

  return (
    <div className="max-w-[560px] animate-fadeUp">
      <Helmet><title>Chơi cờ — Học Cờ Vây</title></Helmet>
      <div className="text-xs tracking-[.18em] text-ink-faint">CHƠI CỜ</div>
      <h1 className="font-serif text-[30px] my-3 mb-2">Bắt đầu một ván</h1>
      <p className="text-ink-muted text-sm leading-[1.7] mb-[30px]">Bàn 9×9 phù hợp cho người mới: ván ngắn, dễ nhìn toàn cục.</p>

      <div className="text-xs tracking-[.12em] text-ink-faint mb-3">KÍCH THƯỚC BÀN</div>
      <div className="flex gap-[10px] flex-wrap mb-[30px]">
        {SIZE_OPTIONS.map((o) => (
          <button
            key={o.n}
            onClick={() => setSize(o.n)}
            className="px-[22px] py-4 rounded-xl cursor-pointer text-left min-w-[120px]"
            style={{ background: size === o.n ? '#EDF2EF' : '#FFFDF8', border: `1px solid ${size === o.n ? 'rgba(46,107,84,.5)' : '#E3DCCC'}` }}
          >
            <div className="font-serif text-xl">{o.n} × {o.n}</div>
            <div className="text-[11px] text-ink-faint mt-1">{o.note}</div>
          </button>
        ))}
      </div>

      <div className="text-xs tracking-[.12em] text-ink-faint mb-3">ĐỘ KHÓ</div>
      <div className="flex flex-col gap-[2px] mb-8">
        {DIFF_OPTIONS.map((d) => (
          <button
            key={d.label}
            onClick={() => setDiff(d.label)}
            className="flex items-center gap-3 px-[14px] py-[13px] rounded-[10px] cursor-pointer text-left min-h-[48px]"
            style={{ border: `1px solid ${diff === d.label ? 'rgba(46,107,84,.4)' : 'transparent'}`, background: diff === d.label ? '#EDF2EF' : 'transparent' }}
          >
            <span
              className="w-[14px] h-[14px] rounded-full flex-none"
              style={{
                border: `1px solid ${diff === d.label ? '#2E6B54' : '#C9C2B2'}`,
                background: diff === d.label ? 'radial-gradient(circle, #2E6B54 45%, transparent 47%)' : 'transparent',
              }}
            />
            <span className="text-sm">{d.label}</span>
            <span className="ml-auto text-xs text-ink-faint">{d.note}</span>
          </button>
        ))}
      </div>

      <PrimaryButton className="w-full py-[15px]" onClick={() => navigate(`/choi/${size}`, { state: { diff } })}>Bắt đầu</PrimaryButton>
    </div>
  );
}
