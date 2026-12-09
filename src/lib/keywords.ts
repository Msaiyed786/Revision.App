import type { Entry } from '../data/schema';

/** Every keyword in these entries, most-used first, then alphabetical (Admin Studio suggestions). */
export function collectKeywords(entries: Entry[]): { keyword: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const e of entries) for (const k of new Set(e.keywords ?? [])) counts.set(k, (counts.get(k) ?? 0) + 1);
  return [...counts.entries()]
    .map(([keyword, count]) => ({ keyword, count }))
    .sort((a, b) => b.count - a.count || a.keyword.localeCompare(b.keyword));
}
