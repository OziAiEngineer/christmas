import { requireOptionalNativeModule } from 'expo';
import * as Speech from 'expo-speech';
import { LANG, LOCALE } from './lang';

// Every phone ships different voices, so these two numbers are the knobs to turn if Santa sounds off.
const SANTA = { pitch: 0.65, rate: 0.88 };
// Men's voices by engine: Google (rjs, gbd, iol, iom, tpd, and "#male" in other languages), Apple (Daniel, Arthur) and Amazon (the rest).
const MAN = /rjs|gbd|iol|iom|tpd|#male|daniel|arthur|brian|joey|matthew|russell|hans|enrique|miguel|mathieu|giorgio|takumi|ricardo|maxim|ruben/i;
// Chinese, Japanese and Korean say more with each character.
const SLOW = ['zh', 'ja', 'ko'].includes(LANG.id) ? 3 : 1;
// Android only, in modules/local-voice. iPhones speak on the device anyway.
const LocalVoice = requireOptionalNativeModule<{ installed(): Promise<string[]> }>('LocalVoice');

let voice: string | undefined;
let turn = 0;
let fetching = false;

/** A voice for the app's language that is installed on the phone. Any other would send the child's name to a server. */
async function findVoice() {
  for (let tries = 0; tries < 8; tries++) { // the engine throws until it has started
    const all = await Speech.getAvailableVoicesAsync().catch(() => []);
    if (all.length) {
      // The phone's own region first: that voice pack is the one most likely to be installed. Then the usual one, such as British or Brazilian.
      const region = (tag: string) => tag.split('-u-')[0].split('-')[1] ?? '?';
      const score = (v: Speech.Voice) => (MAN.test(v.identifier) ? 4 : 0) + (v.language.includes(region(LOCALE)) ? 2 : 0) + (v.language.includes(region(LANG.locale)) ? 1 : 0);
      const speaks = (v: Speech.Voice) => v.language.toLowerCase().split(/[-_]/)[0].replace(/^in$/, 'id') === LANG.id; // Java still calls Indonesian "in"
      const here = await LocalVoice?.installed();
      // "ar-language" and the like are not voices: they let Google pick one, which may be on its server.
      const found = all.filter((v) => speaks(v) && !/network|-language$/i.test(v.identifier) && (!here || here.includes(v.identifier))).sort((a, b) => score(b) - score(a))[0]?.identifier;
      // Asking for a missing language makes Google's engine download it, so he can speak next time. A full stop gives nothing away.
      if (!found && !fetching && all.some(speaks)) { fetching = true; Speech.speak('.', { language: LANG.id, volume: 0 }); }
      return found;
    }
    await new Promise((r) => setTimeout(r, 250));
  }
}

/** False when this device cannot speak the language. The words still show, so a call works as text. */
export const hasVoice = async () => !!(voice ??= await findVoice());

/** Reads a line in Santa's voice. Resolves when finished or stopped. With no working voice, it resolves once there has been time to read the line. */
export async function say(text: string) {
  const mine = ++turn;
  voice ??= await findVoice();
  if (mine !== turn) return; // hushed, or another line started, while the voice was being found
  // Without this, the engine would read it in the wrong language, or send it to a server.
  if (!voice) { await new Promise((r) => setTimeout(r, 1000 + text.length * 55 * SLOW)); return; }
  await new Promise<void>((done) => {
    // Some voice engines never report back, so a generous reading time is the safety net.
    const timer = setTimeout(done, 3000 + text.length * 110 * SLOW);
    const end = () => { clearTimeout(timer); done(); };
    // Android accepts only a bare code here. Anything longer falls back to the phone's own language.
    Speech.speak(text, { ...SANTA, language: LANG.id, voice, onDone: end, onStopped: end, onError: () => { setTimeout(end, 1000 + text.length * 55 * SLOW); } });
  });
}
export const hush = () => { turn++; void Speech.stop(); };
