/**
 * The languages, the most asked for first. `rtl` reads from right to left. `system` uses the device's own font, because the brand
 * fonts lack those letters. `tall` gives scripts with marks above and below more room between lines. `loose` finds chat words
 * inside longer ones, for languages that glue words together.
 */
export type Lang = { id: LangId; name: string; english: string; wish: string; locale: string; rtl?: true; system?: true; tall?: number; loose?: true };
export type LangId = 'en' | 'ar' | 'de' | 'ja' | 'es' | 'ur' | 'hi' | 'nl' | 'zh' | 'ko' | 'fr' | 'it' | 'pt' | 'ru' | 'tr' | 'id';

export const LANGS: Lang[] = [
  { id: 'en', name: 'English', english: 'English', wish: 'Merry Christmas', locale: 'en-GB' },
  { id: 'ar', name: 'العربية', english: 'Arabic', wish: 'عيد ميلاد مجيد', locale: 'ar', rtl: true, system: true, tall: 1.15, loose: true },
  { id: 'de', name: 'Deutsch', english: 'German', wish: 'Frohe Weihnachten', locale: 'de-DE' },
  { id: 'ja', name: '日本語', english: 'Japanese', wish: 'メリークリスマス', locale: 'ja-JP', system: true, tall: 1.1, loose: true },
  { id: 'es', name: 'Español', english: 'Spanish', wish: 'Feliz Navidad', locale: 'es-ES' },
  { id: 'ur', name: 'اردو', english: 'Urdu', wish: 'کرسمس مبارک', locale: 'ur-PK', rtl: true, system: true, tall: 1.25 },
  { id: 'hi', name: 'हिन्दी', english: 'Hindi', wish: 'क्रिसमस मुबारक', locale: 'hi-IN', system: true, tall: 1.15 },
  { id: 'nl', name: 'Nederlands', english: 'Dutch', wish: 'Vrolijk kerstfeest', locale: 'nl-NL' },
  { id: 'zh', name: '简体中文', english: 'Chinese', wish: '圣诞快乐', locale: 'zh-CN', system: true, tall: 1.1, loose: true },
  { id: 'ko', name: '한국어', english: 'Korean', wish: '메리 크리스마스', locale: 'ko-KR', system: true, tall: 1.1, loose: true },
  { id: 'fr', name: 'Français', english: 'French', wish: 'Joyeux Noël', locale: 'fr-FR' },
  { id: 'it', name: 'Italiano', english: 'Italian', wish: 'Buon Natale', locale: 'it-IT' },
  { id: 'pt', name: 'Português', english: 'Portuguese', wish: 'Feliz Natal', locale: 'pt-BR' },
  { id: 'ru', name: 'Русский', english: 'Russian', wish: 'С Рождеством', locale: 'ru-RU', system: true },
  { id: 'tr', name: 'Türkçe', english: 'Turkish', wish: 'Mutlu Noeller', locale: 'tr-TR' },
  { id: 'id', name: 'Bahasa Indonesia', english: 'Indonesian', wish: 'Selamat Natal', locale: 'id-ID' },
];

/** "de-AT" → German. Java still calls Indonesian "in". Anything we do not have becomes English. */
export const langFor = (tag: string): Lang => {
  const code = tag.toLowerCase().split(/[-_]/)[0].replace(/^in$/, 'id');
  return LANGS.find((l) => l.id === code) ?? LANGS[0];
};
