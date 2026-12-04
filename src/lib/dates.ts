const DAY = 86_400_000;

/** Local-midnight Date for an ISO yyyy-mm-dd string. */
export function parseDay(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function todayISO(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Whole days from today to the date (0 = today, negative = past). */
export function daysUntil(iso: string, now = new Date()): number {
  const t = parseDay(todayISO(now)).getTime();
  return Math.round((parseDay(iso).getTime() - t) / DAY);
}

export function countdownLabel(iso: string, now = new Date()): string {
  const n = daysUntil(iso, now);
  if (n < 0) return 'Done';
  if (n === 0) return 'Today';
  if (n === 1) return 'Tomorrow';
  return `in ${n} days`;
}

/** "Wed 9 Dec" */
export function shortDate(iso: string): string {
  return parseDay(iso).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
}

/** Consecutive active days ending today or yesterday. */
export function dayStreak(days: string[], now = new Date()): number {
  const set = new Set(days);
  let d = parseDay(todayISO(now));
  if (!set.has(todayISO(d))) d = new Date(d.getTime() - DAY);
  let n = 0;
  while (set.has(todayISO(d))) {
    n++;
    d = new Date(d.getTime() - DAY);
  }
  return n;
}
