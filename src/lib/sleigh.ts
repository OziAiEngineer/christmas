/**
 * The sleigh's route. Santa reaches every stop between midnight and 1 AM local time on 25 December,
 * so he flies west with the night: first Kiritimati (UTC+14), last Honolulu (UTC-10).
 */
export type Stop = { name: string; place: string; lat: number; lon: number; utc: number };

export const NORTH_POLE = { lat: 84, lon: -30 };

// Offsets as they are in late December, so the southern cities are on summer time.
const RAW: [string, string, number, number, number][] = [
  ['Kiritimati', 'Kiribati', 1.9, -157.4, 14], ['Auckland', 'New Zealand', -36.8, 174.8, 13], ['Suva', 'Fiji', -18.1, 178.4, 12],
  ['Sydney', 'Australia', -33.9, 151.2, 11], ['Melbourne', 'Australia', -37.8, 145, 11], ['Brisbane', 'Australia', -27.5, 153, 10],
  ['Tokyo', 'Japan', 35.7, 139.7, 9], ['Seoul', 'South Korea', 37.6, 127, 9], ['Manila', 'Philippines', 14.6, 121, 8],
  ['Perth', 'Australia', -31.9, 115.9, 8], ['Singapore', 'Singapore', 1.35, 103.8, 8], ['Jakarta', 'Indonesia', -6.2, 106.8, 7],
  ['Bangkok', 'Thailand', 13.8, 100.5, 7], ['Dhaka', 'Bangladesh', 23.8, 90.4, 6], ['Kolkata', 'India', 22.6, 88.4, 5.5],
  ['Delhi', 'India', 28.6, 77.2, 5.5], ['Lahore', 'Pakistan', 31.5, 74.3, 5], ['Karachi', 'Pakistan', 24.9, 67, 5],
  ['Dubai', 'United Arab Emirates', 25.2, 55.3, 4], ['Riyadh', 'Saudi Arabia', 24.7, 46.7, 3], ['Nairobi', 'Kenya', -1.3, 36.8, 3],
  ['Istanbul', 'Türkiye', 41, 29, 3], ['Rovaniemi', 'Finland', 66.5, 25.7, 2], ['Athens', 'Greece', 38, 23.7, 2],
  ['Cairo', 'Egypt', 30, 31.2, 2], ['Cape Town', 'South Africa', -33.9, 18.4, 2], ['Lagos', 'Nigeria', 6.5, 3.4, 1],
  ['Rome', 'Italy', 41.9, 12.5, 1], ['Berlin', 'Germany', 52.5, 13.4, 1], ['Paris', 'France', 48.9, 2.4, 1],
  ['Madrid', 'Spain', 40.4, -3.7, 1], ['London', 'United Kingdom', 51.5, -0.1, 0], ['Dublin', 'Ireland', 53.3, -6.3, 0],
  ['Reykjavik', 'Iceland', 64.1, -21.9, 0], ['Accra', 'Ghana', 5.6, -0.2, 0], ['Praia', 'Cabo Verde', 14.9, -23.5, -1],
  ['Nuuk', 'Greenland', 64.2, -51.7, -2], ['Rio de Janeiro', 'Brazil', -22.9, -43.2, -3], ['Buenos Aires', 'Argentina', -34.6, -58.4, -3],
  ['Caracas', 'Venezuela', 10.5, -66.9, -4], ['Halifax', 'Canada', 44.6, -63.6, -4], ['New York', 'United States', 40.7, -74, -5],
  ['Toronto', 'Canada', 43.7, -79.4, -5], ['Miami', 'United States', 25.8, -80.2, -5], ['Lima', 'Peru', -12, -77, -5],
  ['Guatemala City', 'Guatemala', 14.6, -90.5, -6], ['Mexico City', 'Mexico', 19.4, -99.1, -6], ['Chicago', 'United States', 41.9, -87.6, -6],
  ['Denver', 'United States', 39.7, -105, -7], ['Vancouver', 'Canada', 49.3, -123.1, -8], ['Los Angeles', 'United States', 34, -118.2, -8],
  ['Anchorage', 'United States', 61.2, -149.9, -9], ['Honolulu', 'United States', 21.3, -157.9, -10],
];
export const STOPS: Stop[] = RAW.map(([name, place, lat, lon, utc]) => ({ name, place, lat, lon, utc }));

const HOUR = 3_600_000;

/** When Santa lands at each stop of that year's flight, in ms. Stops sharing a time zone split the hour. */
export function schedule(year: number): number[] {
  const midnight = Date.UTC(year, 11, 25);
  return STOPS.map((s, i) => {
    const first = STOPS.findIndex((o) => o.utc === s.utc);
    const mates = STOPS.filter((o) => o.utc === s.utc).length;
    // Half-hour zones squeeze into half an hour, so they never overlap the next whole-hour zone.
    const room = Number.isInteger(s.utc) ? HOUR : HOUR / 2;
    return midnight - s.utc * HOUR + ((i - first) / mates) * room;
  });
}

export type Sleigh =
  | { phase: 'home'; leavesAt: number }
  | { phase: 'flying'; from: Stop | null; next: Stop | null; nextAt: number; progress: number; index: number; lat: number; lon: number };

const lonDelta = (a: number, b: number) => ((b - a + 540) % 360) - 180;
const wrapLon = (lon: number) => ((((lon + 180) % 360) + 360) % 360) - 180;

/** The whole flight: take-off is an hour before the first stop, home an hour after the last one. */
export function flight(year: number) {
  const times = schedule(year);
  return { times, start: times[0] - HOUR, end: times[times.length - 1] + HOUR };
}

export function sleighAt(now: number): Sleigh {
  const year = new Date(now).getUTCFullYear();
  const { times, start, end } = flight(year);
  if (now < start) return { phase: 'home', leavesAt: start };
  if (now >= end) return { phase: 'home', leavesAt: flight(year + 1).start };
  const found = times.findIndex((t) => t > now);
  const index = found === -1 ? STOPS.length : found;
  const from = index ? STOPS[index - 1] : null;
  const next = STOPS[index] ?? null;
  const a = from ?? NORTH_POLE;
  const b = next ?? NORTH_POLE;
  const t0 = index ? times[index - 1] : start;
  const nextAt = next ? times[index] : end;
  const p = (now - t0) / (nextAt - t0);
  return { phase: 'flying', from, next, nextAt, progress: p, index, lat: a.lat + (b.lat - a.lat) * p, lon: wrapLon(a.lon + lonDelta(a.lon, b.lon) * p) };
}

/** Closest stop by clock offset, so no location permission is needed. */
export const nearestStop = (now: Date) => {
  const utc = -now.getTimezoneOffset() / 60;
  return STOPS.reduce((best, s) => (Math.abs(s.utc - utc) < Math.abs(best.utc - utc) ? s : best));
};
