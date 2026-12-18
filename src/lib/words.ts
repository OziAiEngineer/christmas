import type { Text } from '../text/en';
import type { Lang } from './langs';

/** Puts the child's name into one of Santa's lines. */
export const fill = (text: string, name: string, friend: string) => text.replaceAll('{name}', name.trim() || friend);

/** Letters leave a line to fill in by hand instead of guessing. */
export const fillLetter = (text: string, p: { name: string; town: string }) =>
  text.replaceAll('{name}', p.name.trim() || '..........').replaceAll('{town}', p.town.trim() || '..........');

/** Santa waits for an answer after these. Arabic, Urdu, Chinese and Japanese have question marks of their own. */
export const asks = (line: string) => /[?؟？]/.test(line);

/** The first entry with a matching word. See the note above `answers` in src/text/en.ts. */
export function answer(question: string, { answers, fallback }: Text['chat'], { id, loose }: Pick<Lang, 'id' | 'loose'>) {
  const q = ` ${question.normalize('NFC').toLocaleLowerCase(id).replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim()} `;
  return answers.find((a) => a.words.some((w) => q.includes(loose ? w : ` ${w}`)))?.reply ?? fallback;
}

/** Right-to-left writing, judged by the first letter, so an English card in the Arabic app still starts on the left. */
export const isRtl = (text: string) => /^[^\p{L}]*[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(text);
