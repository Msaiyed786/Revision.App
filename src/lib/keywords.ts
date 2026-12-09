import type { Entry } from '../data/schema';

/** "Kafāʾah (كفاءة)" → { label: "Kafāʾah", arabic: "كفاءة" }. */
export function splitKeyword(k: string): { label: string; arabic?: string } {
  const m = k.match(/^(.*?)\s*\(([^()]*[؀-ۿ][^()]*)\)\s*$/);
  return m ? { label: m[1]!.trim(), arabic: m[2]!.trim() } : { label: k.trim() };
}

/** Normalises a typed keyword: trims and collapses spaces. */
export const cleanKeyword = (k: string) => k.replace(/\s+/g, ' ').trim();

/** Every keyword in these entries, most-used first, then alphabetical. */
export function collectKeywords(entries: Entry[]): { keyword: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const e of entries) for (const k of new Set(e.keywords ?? [])) counts.set(k, (counts.get(k) ?? 0) + 1);
  return [...counts.entries()]
    .map(([keyword, count]) => ({ keyword, count }))
    .sort((a, b) => b.count - a.count || splitKeyword(a.keyword).label.localeCompare(splitKeyword(b.keyword).label));
}

/** An entry matches when it carries ANY of the selected keywords (no selection = everything). */
export function matchesKeywords(e: Entry, selected: string[]): boolean {
  if (!selected.length) return true;
  const own = e.keywords ?? [];
  return selected.some((k) => own.includes(k));
}
