// Run: npm run check. The parts that can go wrong quietly: dates, the route, the game, the chat matcher and the translations.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { bannerRoom, isComeback, mayInterrupt, opensRoom, RELOAD, reloadIn } from './lib/ad-rules.ts';
import { dhm, untilChristmas } from './lib/christmas.ts';
import { LANGS, langFor } from './lib/langs.ts';
import { flight, sleighAt, STOPS } from './lib/sleigh.ts';
import { isFull, put, santaMove, winLine, type Board } from './lib/ttt.ts';
import { answer, asks, fill, fillLetter, isRtl } from './lib/words.ts';
import { en } from './text/en.ts';
import { verify } from './text/verify.ts';

assert.equal(untilChristmas(new Date(2026, 11, 17, 14, 0)).days, 7);
assert.equal(untilChristmas(new Date(2026, 11, 25, 9, 0)).isDay, true);
assert.equal(untilChristmas(new Date(2026, 11, 26)).days, 364);
assert.equal(untilChristmas(new Date(2026, 11, 24, 23, 59)).minutes, 1);
assert.equal(en.duration(...dhm(90 * 60_000)), '1 h 30 min');
assert.equal(en.duration(...dhm(25 * 3_600_000)), '1 day 1 h');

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

const ask = (q: string) => answer(q, en.chat, LANGS[0]);
assert.match(ask('what does RUDOLPH eat'), /carrots/);
assert.match(ask('I am scared of the snow'), /grown-up/);
assert.match(ask('Is Rudolph real?'), /kindness is real/);
assert.match(ask('xyzzy'), /steamed up/);
assert.ok(!/\{/.test(fillLetter(en.letters.fromSanta, { name: '', town: '' })) && fill('Hi {name}', ' ', en.friend) === 'Hi my friend');
assert.ok(asks('ما اسمك؟') && asks('お名前は？') && !asks('Ho ho ho!'));
assert.ok(isRtl('«سانتا» Emma') && isRtl('12 اردو') && !isRtl('Emma سانتا') && !isRtl('...'));
assert.ok(langFor('de-AT').id === 'de' && langFor('in-ID').id === 'id' && langFor('zh-Hant-TW').id === 'zh' && langFor('sv-SE').id === 'en');
assert.deepEqual(en.stops, STOPS.map((s) => s.name));
for (const lang of LANGS) assert.deepEqual(verify(lang, (await import(`./text/${lang.id}.ts`))[lang.id]), []);
const now = Date.UTC(2026, 11, 18), min = 60_000;
assert.ok(mayInterrupt(now, now - 35_000) && !mayInterrupt(now, now - 34_999), 'full-screen ads too close together');
assert.ok(!mayInterrupt(now, 0, now + min) && !mayInterrupt(now, 0, now - min) && mayInterrupt(now, 0, now + 10 * min), 'an ad could cover Santa’s call');
assert.ok(isComeback(5 * min, '/make') && !isComeback(5 * min, '/talk') && !isComeback(5 * min, '/editor') && !isComeback(min, '/'));
assert.ok(!isComeback(now - Infinity, '/'));
// Google's own banners were 61, 91 and 99 tall at the first three widths
assert.deepEqual([392, 600, 800, 900].map(bannerRoom), [61, 94, 100, 112], 'room for the banner');
assert.ok(opensRoom('/play', '/quiz') && !opensRoom('/quiz', '/play') && !opensRoom('/', '/make') && !opensRoom('/santa', '/ring') && !opensRoom('/', '/settings') && !opensRoom('/', '/language') && !opensRoom('/', '/welcome'));
assert.ok(RELOAD >= min && reloadIn(now, now) === RELOAD && reloadIn(now, now - min + 1) === 1 && reloadIn(now, now - 2 * min) === 0 && reloadIn(now, 0) === 0, 'native ads reload sooner than Google advises');
const account = /ACCOUNT = '(.+?)'/.exec(readFileSync('src/components/ads.tsx', 'utf8'))![1];
assert.ok(readFileSync('app.json', 'utf8').includes(`${account}~`), 'the App ID and the ad units belong to different AdMob accounts');
console.log('all checks passed');
