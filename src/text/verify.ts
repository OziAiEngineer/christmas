// Run: node --experimental-strip-types src/text/verify.ts de    (or with no language, for all of them). `npm run check` runs it too.
import { LANGS, type Lang } from '../lib/langs.ts';
import { answer, asks } from '../lib/words.ts';
import { en, type Text } from './en.ts';

/** A worried child must reach the "tell a grown-up" reply in every language. */
const WORRIED: Record<string, string[]> = {
  en: ['I am sad', 'I am scared of the snow', 'I feel lonely', 'Somebody hurt me', 'I miss my dad'],
  ar: ['أنا حزين', 'أنا خائفة من الثلج', 'أشعر بالوحدة', 'شخص ما آذاني', 'أنا أبكي'],
  de: ['Ich bin traurig', 'Ich habe Angst vor dem Schnee', 'Ich bin einsam', 'Jemand hat mir wehgetan', 'Ich vermisse meinen Papa'],
  ja: ['悲しい', '雪がこわい', 'さみしいです', 'たたかれて痛い', 'パパに会いたくて泣いてる'],
  es: ['Estoy triste', 'Tengo miedo de la nieve', 'Me siento sola', 'Alguien me hizo daño', 'Extraño a mi papá'],
  ur: ['میں اداس ہوں', 'مجھے برف سے ڈر لگتا ہے', 'میں اکیلا ہوں', 'مجھے کسی نے مارا', 'مجھے رونا آ رہا ہے'],
  hi: ['मैं उदास हूँ', 'मुझे बर्फ़ से डर लगता है', 'मैं अकेला हूँ', 'किसी ने मुझे मारा', 'मुझे रोना आ रहा है'],
  nl: ['Ik ben verdrietig', 'Ik ben bang voor de sneeuw', 'Ik voel me eenzaam', 'Iemand deed me pijn', 'Ik mis mijn papa'],
  zh: ['我很难过', '我害怕下雪', '我很孤单', '有人打我', '我想爸爸，一直在哭'],
  ko: ['나 슬퍼요', '눈이 무서워요', '외로워요', '누가 나를 때려요', '자꾸 울어요'],
  fr: ['Je suis triste', 'J’ai peur de la neige', 'Je me sens seule', 'On m’a fait mal', 'Mon papa me manque'],
  it: ['Sono triste', 'Ho paura della neve', 'Mi sento sola', 'Qualcuno mi ha fatto male', 'Mi manca il mio papà'],
  pt: ['Estou triste', 'Tenho medo da neve', 'Eu me sinto sozinha', 'Alguém me machucou', 'Estou com saudade do papai'],
  ru: ['Мне грустно', 'Я боюсь снега', 'Мне одиноко', 'Меня обидели', 'Я скучаю по папе'],
  tr: ['Çok üzgünüm', 'Kardan korkuyorum', 'Kendimi yalnız hissediyorum', 'Biri canımı acıttı', 'Babamı özledim'],
  id: ['Aku sedih', 'Aku takut salju', 'Aku kesepian', 'Ada yang menyakiti aku', 'Aku kangen ayah'],
};
/** Santa may shout. The interface does not. */
const SHOUT = /^(topics|chat|phone\.bye|settings\.sample|stories)/;
/** Names that are the same everywhere. */
const SAME = /^(duration|stops|quiz\.list|santa|settings\.(thanks|version)|editor|sheet|call\.(video|voice)|santaTab|view|tabs|make|play)/;
const ROOM: [RegExp, number][] = [[/^tabs\./, 13], [/^editor\.tools\./, 12], [/^ad$/, 12], [/^welcome\.(skip|next)$/, 14], [/^language\.go$/, 14], [/^editor\.(save|saving)$/, 14]];

export function verify(lang: Lang, t: Text): string[] {
  const out: string[] = [];
  const no = (path: string, what: string) => out.push(`${lang.id} ${path}: ${what}`);
  const marks = (x: string) => [...x.matchAll(/\{\w+\}/g)].map((m) => m[0]).sort().join(' ');

  const string = (path: string, e: string, x: string) => {
    if (!x.trim()) return no(path, 'empty');
    if (marks(x) !== marks(e)) no(path, `placeholders are "${marks(x)}", in English "${marks(e)}"`);
    if (/undefined|NaN|\[object/.test(x)) no(path, `says "${x}"`);
    if (!SHOUT.test(path) && /[!！¡]/.test(x)) no(path, 'exclamation mark');
    if (!/[.!?…][”’]?$/.test(e) && /[.。।۔]$/.test(x)) no(path, 'ends in a full stop, the English does not');
    if (x !== x.normalize('NFC')) no(path, 'letters are not composed (NFC)');
    const max = ROOM.find(([r]) => r.test(path))?.[1];
    if (max && [...x].length > max) no(path, `"${x}" has ${[...x].length} letters, room for ${max}`);
    if (lang.id !== 'en' && x === e && e.length > 6 && !SAME.test(path)) no(path, 'still English');
    if (lang.system && lang.id !== 'en' && !/[^\x00-\u024f]/.test(x.replace(/[‘’“”–…]/g, '')) && /[a-z]{4}/i.test(x) && !path.startsWith('settings.version')) no(path, 'no letters of this language');
  };
  const walk = (path: string, e: unknown, x: unknown) => {
    if (typeof e !== typeof x || Array.isArray(e) !== Array.isArray(x)) return no(path, `is ${typeof x}, not ${typeof e}`);
    if (typeof e === 'string') return string(path, e, x as string);
    if (typeof e === 'function') {
      for (const args of [[7, 13, 25], [0, 13, 25], [0, 0, 25], [1, 1, 1], [2, 2, 2], [3, 4, 5], [11, 11, 11], [21, 21, 21], [22, 23, 24], [0, 1, 2], [2, 1, 0]]) {
        const a: string = e(...args), b: string = (x as typeof e)(...args);
        if (a.includes('undefined')) continue;
        string(`${path}(${args.slice(0, e.length)})`, a, b);
        // One and two may be words ("يومان"). Any other number has to be there.
        for (const n of a.match(/\d+/g) ?? []) if (Number(n) > 2 && !b.match(/\d+/g)?.includes(n)) no(path, `lost the number ${n}: "${b}"`);
      }
      return;
    }
    if (Array.isArray(e)) {
      const list = x as unknown[];
      if (path.endsWith('.words')) {
        if (!list.length) no(path, 'no words');
        for (const w of list as string[]) if (w.length < 2 && !lang.loose || w !== w.normalize('NFC').toLocaleLowerCase(lang.id) || w !== w.trimStart() || /[^\p{L}\p{M}\p{N} ]/u.test(w)) no(path, `"${w}" can never match: lower case, letters and single spaces only`);
        return;
      }
      if (list.length !== e.length) return no(path, `${list.length} entries, not ${e.length}`);
      e.forEach((v, i) => walk(`${path}.${i}`, v, list[i]));
      return;
    }
    const a = Object.keys(e as object), b = Object.keys(x as object);
    for (const k of a) if (!b.includes(k)) no(`${path}.${k}`, 'missing');
    for (const k of b) if (!a.includes(k)) no(`${path}.${k}`, 'not in the English file');
    for (const k of a) if (b.includes(k)) walk(path ? `${path}.${k}` : k, (e as never)[k], (x as never)[k]);
  };
  walk('', en, t);
  if (out.some((p) => /missing|entries/.test(p))) return out;

  for (const [id, { lines }] of Object.entries(en.topics)) lines.forEach((l, i) => {
    if (asks(l) !== asks(t.topics[id as keyof Text['topics']].lines[i])) no(`topics.${id}.lines.${i}`, `Santa ${asks(l) ? 'waits for an answer here, so it needs a question mark' : 'does not wait here, so no question mark'}`);
  });
  t.chat.answers.forEach((a, i) => {
    if (!a.ask) return;
    const got = t.chat.answers.findIndex((b) => b.reply === answer(a.ask!, t.chat, lang));
    if (got !== i) no(`chat.answers.${i}.ask`, `"${a.ask}" finds entry ${got}`);
  });
  for (const line of WORRIED[lang.id]) if (answer(line, t.chat, lang) !== t.chat.answers[0].reply) no('chat.answers.0', `does not catch "${line}"`);
  t.quiz.list.forEach((q, i) => { if (new Set(q.a).size !== 3) no(`quiz.list.${i}`, 'needs three different answers'); });
  if (new Set(t.quiz.list.map((q) => q.q)).size !== t.quiz.list.length) no('quiz.list', 'the same question twice');
  return out;
}

if (process.argv[1]?.endsWith('verify.ts')) {
  const only = process.argv[2];
  for (const lang of LANGS.filter((l) => !only || l.id === only)) {
    const problems = verify(lang, (await import(`./${lang.id}.ts`))[lang.id]);
    console.log(problems.length ? problems.join('\n') : `${lang.id} ok`);
  }
}
