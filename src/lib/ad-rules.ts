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

/**
 * The native ad under the screens changes for a new one after a minute. Google's advice for apps that reload ads themselves is to
 * keep each ad up for 60 seconds or longer and to ask no sooner; asking more often can cost fill, so a shorter time earns no more.
 */
export const RELOAD = 60 * SEC;
/** How long until the next native ad may be asked for, counted from the last time one was. */
export const reloadIn = (now: number, askedAt: number) => Math.max(0, askedAt + RELOAD - now);

/** High enough for a 728 x 90 picture to reach both sides. */
export const bannerMax = (width: number) => Math.max(100, Math.ceil(width * 90 / 728));
/** The room to keep until Google says how tall the banner is. Most are 320 x 50 in shape, so the room hardly changes when one arrives. */
export const bannerRoom = (width: number) => Math.min(bannerMax(width), Math.round(width * 50 / 320));
