export type Mark = 'child' | 'santa';
export type Board = (Mark | null)[];
export type Level = 'easy' | 'medium' | 'hard';

const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

export const put = (b: Board, i: number, m: Mark): Board => b.map((v, k) => (k === i ? m : v));
export const winLine = (b: Board) => LINES.find(([x, y, z]) => b[x] && b[x] === b[y] && b[x] === b[z]) ?? null;
export const isFull = (b: Board) => b.every(Boolean);
const open = (b: Board) => b.flatMap((m, i) => (m ? [] : [i]));

function score(b: Board, turn: Mark, depth: number): number {
  const line = winLine(b);
  if (line) return b[line[0]] === 'santa' ? 10 - depth : depth - 10;
  if (isFull(b)) return 0;
  const s = open(b).map((i) => score(put(b, i, turn), turn === 'santa' ? 'child' : 'santa', depth + 1));
  return turn === 'santa' ? Math.max(...s) : Math.min(...s);
}

/** Easy mostly guesses, medium guesses one move in three, hard never loses. */
export function santaMove(b: Board, level: Level, random = Math.random): number {
  const free = open(b);
  const guess = { easy: 0.8, medium: 0.33, hard: 0 }[level];
  if (random() < guess) return free[Math.floor(random() * free.length)];
  const rated = free.map((i) => ({ i, s: score(put(b, i, 'santa'), 'child', 0) }));
  return rated.reduce((best, m) => (m.s > best.s ? m : best)).i;
}
