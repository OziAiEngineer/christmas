// Run: npm run check. The parts that can go wrong quietly: dates, the route, the game and the chat matcher.
import assert from 'node:assert/strict';
import { QUIZ } from './data/quiz.ts';
import { answer, fill, LETTERS } from './data/santa.ts';
import { duration, untilChristmas } from './lib/christmas.ts';
import { flight, sleighAt, STOPS } from './lib/sleigh.ts';
import { isFull, put, santaMove, winLine, type Board } from './lib/ttt.ts';

assert.equal(untilChristmas(new Date(2026, 11, 17, 14, 0)).days, 7);
assert.equal(untilChristmas(new Date(2026, 11, 25, 9, 0)).isDay, true);
assert.equal(untilChristmas(new Date(2026, 11, 26)).days, 364);
assert.equal(untilChristmas(new Date(2026, 11, 24, 23, 59)).minutes, 1);
assert.equal(duration(90 * 60_000), '1 h 30 min');

const { times, start, end } = flight(2026);
times.forEach((t, i) => assert.ok(!i || t > times[i - 1], `${STOPS[i].name} is out of flying order`));
assert.ok(STOPS.every((s) => Math.abs(s.lat) <= 90 && Math.abs(s.lon) <= 180));
assert.equal(sleighAt(Date.UTC(2026, 11, 17)).phase, 'home');
const london = sleighAt(Date.UTC(2026, 11, 25, 0, 0, 1));
assert.ok(london.phase === 'flying' && london.from?.name === 'London');
assert.equal(sleighAt(end).phase, 'home');
for (let t = start; t < end; t += 600_000) {
  const s = sleighAt(t);
  assert.ok(s.phase === 'flying' && Math.abs(s.lon) <= 180 && s.progress >= 0 && s.progress <= 1);
}

// On hard, Santa must never lose, whatever the child plays.
(function play(b: Board) {
  b.forEach((m, i) => {
    if (m) return;
    let n = put(b, i, 'child');
    assert.ok(!winLine(n), 'Santa lost on hard');
    if (isFull(n)) return;
    n = put(n, santaMove(n, 'hard'), 'santa');
    if (!winLine(n) && !isFull(n)) play(n);
  });
})(Array(9).fill(null));

assert.match(answer('what does RUDOLPH eat'), /carrots/);
assert.match(answer('I am scared of the snow'), /grown-up/);
assert.match(answer('Is Rudolph real?'), /kindness is real/);
assert.match(answer('xyzzy'), /steamed up/);
assert.ok(!/\{/.test(fill(LETTERS.fromSanta, { name: '', town: '' })));
assert.equal(new Set(QUIZ.map((q) => q.q)).size, QUIZ.length);
assert.ok(QUIZ.every((q) => new Set(q.a).size === 3));
console.log('all checks passed');
