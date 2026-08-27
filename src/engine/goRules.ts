// Luật cờ vây, port từ logic Component.tryPlay/groupInfo trong design handoff (StoneMap thay vì
// mảng 2D), cộng thêm 3 phần README liệt kê "còn thiếu": luật Ko, tính điểm cuối ván, AI đi máy.
import type { BoardSize, Color, Pos, StoneMap } from '../types';

export const K = (r: number, c: number): string => `${r},${c}`;

export function neighbors(r: number, c: number, size: BoardSize): Pos[] {
  const out: Pos[] = [];
  if (r > 0) out.push([r - 1, c]);
  if (r < size - 1) out.push([r + 1, c]);
  if (c > 0) out.push([r, c - 1]);
  if (c < size - 1) out.push([r, c + 1]);
  return out;
}

export interface GroupInfo {
  stones: string[];
  libs: number;
}

export function groupInfo(map: StoneMap, size: BoardSize, r: number, c: number): GroupInfo {
  const color = map[K(r, c)];
  const seen: Record<string, 1> = {};
  const libSeen: Record<string, 1> = {};
  const stack: Pos[] = [[r, c]];
  const stones: string[] = [];
  let libs = 0;
  while (stack.length) {
    const p = stack.pop() as Pos;
    const k = K(p[0], p[1]);
    if (seen[k]) continue;
    seen[k] = 1;
    stones.push(k);
    neighbors(p[0], p[1], size).forEach((n) => {
      const nk = K(n[0], n[1]);
      if (!map[nk]) {
        if (!libSeen[nk]) {
          libSeen[nk] = 1;
          libs++;
        }
      } else if (map[nk] === color && !seen[nk]) {
        stack.push(n);
      }
    });
  }
  return { stones, libs };
}

export interface PlayResult {
  map: StoneMap;
  captured: string[];
}

export function tryPlay(map: StoneMap, size: BoardSize, r: number, c: number, color: Color): PlayResult | null {
  if (map[K(r, c)]) return null;
  const m: StoneMap = { ...map };
  m[K(r, c)] = color;
  const opp: Color = color === 'b' ? 'w' : 'b';
  const captured: string[] = [];
  neighbors(r, c, size).forEach((n) => {
    if (m[K(n[0], n[1])] === opp) {
      const g = groupInfo(m, size, n[0], n[1]);
      if (g.libs === 0) g.stones.forEach((k) => { if (captured.indexOf(k) < 0) captured.push(k); });
    }
  });
  captured.forEach((k) => { delete m[k]; });
  if (!captured.length && groupInfo(m, size, r, c).libs === 0) return null; // cấm tự sát
  return { map: m, captured };
}

// Luật Ko rút gọn: nếu nước vừa đánh bắt đúng 1 quân và quân mình vừa đặt là 1 quân lẻ chỉ còn
// 1 khí (hình Ko kinh điển), cấm đối phương đánh ngay lại vào đúng ô vừa bị bắt.
export function computeKoPoint(size: BoardSize, resultMap: StoneMap, r: number, c: number, captured: string[]): Pos | null {
  if (captured.length !== 1) return null;
  const group = groupInfo(resultMap, size, r, c);
  if (group.stones.length === 1 && group.libs === 1) {
    const [kr, kc] = captured[0].split(',').map(Number);
    return [kr, kc];
  }
  return null;
}

export interface ScoreResult {
  blackStones: number;
  whiteStones: number;
  blackTerritory: number;
  whiteTerritory: number;
  blackScore: number;
  whiteScore: number;
  komi: number;
  winner: Color;
  diff: number;
}

// Tính điểm cuối ván theo diện tích (Chinese rules): quân trên bàn + đất bao quanh (vùng trống
// chỉ giáp đúng 1 màu).
export function scoreBoard(map: StoneMap, size: BoardSize, komi = 6.5): ScoreResult {
  let blackStones = 0;
  let whiteStones = 0;
  for (const k in map) {
    if (map[k] === 'b') blackStones++;
    else whiteStones++;
  }

  let blackTerritory = 0;
  let whiteTerritory = 0;
  const visited = new Set<string>();
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const k = K(r, c);
      if (map[k] || visited.has(k)) continue;
      const region: Pos[] = [[r, c]];
      visited.add(k);
      const borders = new Set<Color>();
      let i = 0;
      while (i < region.length) {
        const [cr, cc] = region[i++];
        neighbors(cr, cc, size).forEach(([nr, nc]) => {
          const nk = K(nr, nc);
          const val = map[nk];
          if (!val) {
            if (!visited.has(nk)) {
              visited.add(nk);
              region.push([nr, nc]);
            }
          } else {
            borders.add(val);
          }
        });
      }
      if (borders.size === 1) {
        const owner = [...borders][0];
        if (owner === 'b') blackTerritory += region.length;
        else whiteTerritory += region.length;
      }
    }
  }

  const blackScore = blackStones + blackTerritory;
  const whiteScore = whiteStones + whiteTerritory + komi;
  return {
    blackStones, whiteStones, blackTerritory, whiteTerritory,
    blackScore, whiteScore, komi,
    winner: blackScore > whiteScore ? 'b' : 'w',
    diff: Math.round(Math.abs(blackScore - whiteScore) * 10) / 10,
  };
}

export interface AiMove {
  pass?: boolean;
  r?: number;
  c?: number;
}

function evaluateMove(map: StoneMap, size: BoardSize, r: number, c: number, color: Color, opponent: Color): { r: number; c: number; score: number } | null {
  const result = tryPlay(map, size, r, c, color);
  if (!result) return null;

  const capturedCount = result.captured.length;
  const ownGroup = groupInfo(result.map, size, r, c);
  const ownLiberties = ownGroup.libs;

  let score = capturedCount * 1000;
  if (capturedCount === 0 && ownLiberties === 1) score -= 400; // tự đưa vào atari, trừ trừ khi ăn được bù lại

  neighbors(r, c, size).forEach(([nr, nc]) => {
    if (result.map[K(nr, nc)] === opponent) {
      const g = groupInfo(result.map, size, nr, nc);
      if (g.libs === 1) score += 180; // đẩy đối phương vào atari
    }
  });

  score += Math.min(ownLiberties, 6) * 8;

  let neighborStones = 0;
  neighbors(r, c, size).forEach(([nr, nc]) => { if (map[K(nr, nc)]) neighborStones++; });
  score += neighborStones * 6; // ưu tiên chơi gần quân đã có

  const edgeDist = Math.min(r, c, size - 1 - r, size - 1 - c);
  if (edgeDist === 2) score += 12; // đường thứ 3, ưu tiên khai cuộc
  if (edgeDist === 0) score -= 10;

  score += Math.random() * 6;

  return { r, c, score };
}

// AI heuristic: duyệt toàn bộ điểm trống hợp lệ, ưu tiên ăn quân > tránh tự đưa vào atari > áp
// lực > chơi gần quân đã có. Nếu đối phương vừa bỏ lượt và không còn nước đáng chơi thì cũng bỏ lượt.
export function getBestMove(map: StoneMap, size: BoardSize, aiColor: Color, humanColor: Color, opts: { koPoint?: Pos | null; opponentJustPassed?: boolean } = {}): AiMove {
  const { koPoint = null, opponentJustPassed = false } = opts;
  const candidates: { r: number; c: number; score: number }[] = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (map[K(r, c)]) continue;
      if (koPoint && koPoint[0] === r && koPoint[1] === c) continue;
      const evaluated = evaluateMove(map, size, r, c, aiColor, humanColor);
      if (evaluated) candidates.push(evaluated);
    }
  }
  if (candidates.length === 0) return { pass: true };
  candidates.sort((a, b) => b.score - a.score);
  const best = candidates[0];
  if (opponentJustPassed && best.score < 15) return { pass: true };
  return { r: best.r, c: best.c };
}
