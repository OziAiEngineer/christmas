const DAY = 86_400_000;

/** Time left until Christmas morning, in the phone's own time zone. */
export function untilChristmas(now: Date) {
  const isDay = now.getMonth() === 11 && now.getDate() === 25;
  let target = new Date(now.getFullYear(), 11, 25);
  if (!isDay && now >= target) target = new Date(now.getFullYear() + 1, 11, 25);
  const ms = isDay ? 0 : target.getTime() - now.getTime();
  return { isDay, days: Math.floor(ms / DAY), hours: Math.floor((ms % DAY) / 3_600_000), minutes: Math.floor((ms % 3_600_000) / 60_000) };
}

/** Whole days, hours and minutes in a stretch of time. */
export function dhm(ms: number): [number, number, number] {
  const m = Math.max(0, Math.floor(ms / 60_000));
  return [Math.floor(m / 1440), Math.floor((m % 1440) / 60), m % 60];
}

/** Same pick all day, a new one tomorrow. */
export const pickOfDay = <T,>(list: readonly T[], now: Date) => list[Math.floor(now.getTime() / DAY) % list.length];
