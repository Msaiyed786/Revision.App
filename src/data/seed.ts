import type { Entry } from './schema';
import { hadiths, type Hadith } from './hadiths';
import { QUDURI_ENTRIES } from './quduri';
import { SHASHI_ENTRIES } from './shashi';
import { MANTIQ_ENTRIES } from './mantiq';
import { BALAGHAH_ENTRIES } from './balaghah';
import { MADINAH3_ENTRIES } from './madinah3';
import { SARF_ENTRIES } from './sarf';

/**
 * Bundled content, used in guest/offline mode and as the source for
 * supabase/seed.sql (`npm run seed:sql`). Add a book's notes either here
 * (as Entry objects) or live through the Admin Studio.
 */

/** Convert the original Hadith shape into a generic Entry. */
export function hadithToEntry(h: Hadith, kitabId: string): Entry {
  return {
    id: `${kitabId}-${h.number}`,
    kitabId,
    position: h.number,
    title: h.title,
    titleArabic: h.titleArabic,
    topic: h.topic,
    keywords: h.keywords,
    pageRef: h.pageRef,
    arabic: h.arabic,
    translation: h.translation,
    narratorAndSource: h.narratorAndSource,
    explanation: h.explanation,
    madhhab: { hanafi: h.hanafiRuling, shafii: h.shafiiRuling, others: h.otherMadhhabs },
    examPaper: h.examPaper,
    translationRounds: h.translationRounds,
  };
}

export const SEED_ENTRIES: Entry[] = [
  ...QUDURI_ENTRIES,
  ...SHASHI_ENTRIES,
  ...hadiths.map((h) => hadithToEntry(h, 'arbaun')),
  ...MANTIQ_ENTRIES,
  ...BALAGHAH_ENTRIES,
  ...MADINAH3_ENTRIES,
  ...SARF_ENTRIES,
  // muwatta: no sample entries yet — add through the Admin Studio or here.
];
