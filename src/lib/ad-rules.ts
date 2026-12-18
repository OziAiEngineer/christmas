/** When a full-screen ad may appear. No native code in here, so `npm run check` can test it. */
const SEC = 1000, MIN = 60 * SEC;
const TABS = ['/', '/make', '/santa', '/play', '/saved'];
const QUIET = ['/ring', '/talk', '/settings', '/language', '/welcome'];

/** 35 seconds between two, and none while a call from Santa is due. */
export const mayInterrupt = (now: number, lastAd: number, callAt?: number) =>
  now - lastAd >= 35 * SEC && (callAt === undefined || callAt - now > 3 * MIN);

/** Somebody opens a room from a tab. Going back, changing tabs and Santa's calls do not count: stores forbid ads on leaving. */
export const opensRoom = (from: string, to: string) => TABS.includes(from) && !TABS.includes(to) && !QUIET.includes(to);

/** A real break, not a trip to the photo picker or the share sheet, and back on a tab, where nothing is unfinished. */
export const isComeback = (awayMs: number, path: string) => awayMs >= 5 * MIN && TABS.includes(path);

/** The room to keep for a full-width banner until Google says how tall it is. Measured, see `src/check.ts`. */
export const bannerRoom = (width: number, height: number) => Math.round(Math.max(50, Math.min(150, height * 0.2, width / 6)));
