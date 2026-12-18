import { reloadAppAsync } from 'expo';
import { File, Paths } from 'expo-file-system';
import { I18nManager, Platform } from 'react-native';
import type { Text } from '../text/en';
import { dhm } from './christmas';
import { langFor, type LangId } from './langs';
import { STOPS, type Stop } from './sleigh';

const web = Platform.OS === 'web';
const file = () => new File(Paths.document, 'language');

// Read at once, before any screen loads, so nothing ever shows in the wrong language first.
const saved = (() => {
  try { return web ? localStorage.getItem('language') : file().textSync(); } catch { return null; } // nobody has chosen yet
})();
const device = Intl.DateTimeFormat().resolvedOptions().locale;

/* eslint-disable @typescript-eslint/no-require-imports -- only the chosen language is loaded, not all sixteen */
const LOAD: Record<LangId, () => Text> = {
  en: () => require('../text/en').en, ar: () => require('../text/ar').ar, de: () => require('../text/de').de, ja: () => require('../text/ja').ja,
  es: () => require('../text/es').es, ur: () => require('../text/ur').ur, hi: () => require('../text/hi').hi, nl: () => require('../text/nl').nl,
  zh: () => require('../text/zh').zh, ko: () => require('../text/ko').ko, fr: () => require('../text/fr').fr, it: () => require('../text/it').it,
  pt: () => require('../text/pt').pt, ru: () => require('../text/ru').ru, tr: () => require('../text/tr').tr, id: () => require('../text/id').id,
};
/* eslint-enable */
export const textOf = (id: LangId) => LOAD[id]();

/** The language of this run. Changing it restarts the app, so any file may read T once and keep it. */
export const LANG = langFor(saved ?? device);
export const T = textOf(LANG.id);
export const hasChosen = !!saved;

/** Returns when nothing had to change. Otherwise the app restarts, because Android turns the layout round only then. */
export async function setLanguage(id: LangId) {
  const rtl = !!langFor(id).rtl;
  if (web) localStorage.setItem('language', id);
  else file().write(id);
  I18nManager.allowRTL(rtl); // saved even if nothing changes now, so that the device's own language cannot turn the app round later
  I18nManager.forceRTL(rtl);
  if (id === LANG.id && I18nManager.isRTL === rtl) return;
  if (web) location.reload();
  else await reloadAppAsync('language');
  await new Promise(() => {}); // the restart is on its way, so nothing after this may run
}

// The device's own flavour of the language if it has one ("en-US" has another clock than "en-GB"), and ordinary digits in all of them.
export const LOCALE = `${device.toLowerCase().startsWith(LANG.id) ? device.split('-u-')[0] : LANG.locale}-u-nu-latn`;
export const clock = (ms: number) => new Date(ms).toLocaleTimeString(LOCALE, { hour: 'numeric', minute: '2-digit' });
export const dayOf = (date: Date, month: 'long' | 'short' = 'long') => date.toLocaleDateString(LOCALE, { day: 'numeric', month });
export const duration = (ms: number) => T.duration(...dhm(ms));
export const stopName = (s: Stop) => T.stops[STOPS.indexOf(s)];
