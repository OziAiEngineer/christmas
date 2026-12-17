import * as Speech from 'expo-speech';

// Every phone ships different voices, so these two numbers are the knobs to turn if Santa sounds off.
const SANTA = { pitch: 0.65, rate: 0.88 };
// Men's voices by engine: Google (rjs, gbd, iol, iom, tpd) and Apple (Daniel, Arthur).
const MAN = /rjs|gbd|iol|iom|tpd|daniel|arthur/i;

let voice: string | undefined;
let turn = 0;

/** An English voice that runs on the phone. "Network" voices would send the child's name to a server. */
async function findVoice() {
  for (let tries = 0; tries < 8; tries++) { // the engine throws until it has started
    const all = await Speech.getAvailableVoicesAsync().catch(() => []);
    if (all.length) {
      // The phone's own region first: that voice pack is the one most likely to be installed. Then British.
      const region = Intl.DateTimeFormat().resolvedOptions().locale.split('-').pop()!;
      const score = (v: Speech.Voice) => (MAN.test(v.identifier) ? 4 : 0) + (v.language.includes(region) ? 2 : 0) + (v.language.includes('GB') ? 1 : 0);
      return all.filter((v) => /^en/i.test(v.language) && !/network/i.test(v.identifier)).sort((a, b) => score(b) - score(a))[0]?.identifier;
    }
    await new Promise((r) => setTimeout(r, 250));
  }
}

/** Reads a line in Santa's voice. Resolves when finished, stopped, or if the phone has no voice installed. */
export async function say(text: string) {
  const mine = ++turn;
  voice ??= await findVoice();
  if (mine !== turn) return; // hushed, or another line started, while the voice was being found
  await new Promise<void>((done) => {
    // Some voice engines never report back, so a generous reading time is the safety net.
    const timer = setTimeout(done, 3000 + text.length * 110);
    const end = () => { clearTimeout(timer); done(); };
    // Android accepts only a bare "en" here. Anything longer falls back to the phone's own language.
    Speech.speak(text, { ...SANTA, language: 'en', voice, onDone: end, onStopped: end, onError: end });
  });
}
export const hush = () => { turn++; void Speech.stop(); };
