/* ==========================================================================
   Madinah Arabic Book 3 — entry builder
   --------------------------------------------------------------------------
   The exam is oral: read with correct ḥarakāt, translate, and say why an
   ending is what it is. Each entry is written as reading lines (fully voweled
   Arabic + English + the reason for the endings); this builder turns them
   into the matn, the translation, the examples tab and the oral exam paper.
   Ids are stable: entries `madinah3-{n}`, prompts `md{n}-p{k}`.
   ========================================================================== */

import type { Entry, ExamPrompt, KeyDefinition, NoteSection, ReadingLine, TranslationRound, WorkedExample } from './schema';
import { stripHarakat } from '../lib/arabic';

export interface QA {
  /** The question as the teacher would ask it (Arabic or English). */
  q: string;
  a: string[];
}

export interface Spec {
  n: number;
  title: string;
  titleArabic: string;
  topic: string;
  pageRef: string;
  keywords?: string[];
  reading: ReadingLine[];
  /** Study notes: how to read this part, traps, pronunciation. */
  notes?: NoteSection[];
  rule?: NoteSection[];
  /** Extra worked examples; by default the reading lines that carry a “why” are used. */
  examples?: WorkedExample[];
  defs?: KeyDefinition[];
  /** Reading lines (0-based) to set as “read and translate” questions; default: up to four spread out. */
  drill?: number[];
  /** Extra oral questions (exercise answers, rule questions). */
  qa?: QA[];
  rounds?: TranslationRound[];
  /** Book id and prompt-id prefix (default Madinah Book 3: 'madinah3', 'md'). */
  kitab?: string;
  idp?: string;
  /** Category heading in the contents list. */
  section?: string;
}

const pick = (len: number, max = 4): number[] => {
  if (len <= max) return Array.from({ length: len }, (_, i) => i);
  const step = (len - 1) / (max - 1);
  return Array.from({ length: max }, (_, i) => Math.round(i * step));
};

const line = (l: ReadingLine) => (l.speaker ? `${l.speaker}: ${l.arabic}` : l.arabic);

export function build(s: Spec): Entry {
  const exam: ExamPrompt[] = [];
  let k = 0;
  for (const i of s.drill ?? pick(s.reading.length)) {
    const l = s.reading[i];
    if (!l) continue;
    exam.push({
      id: `${s.idp ?? 'md'}${s.n}-p${++k}`,
      kind: 'oral',
      label: 'Read & translate',
      prompt: `Read aloud with full ḥarakāt, then translate: ${stripHarakat(line(l))}`,
      modelAnswer: [line(l), l.english, ...(l.why ?? [])],
      criteria: [
        { id: 'c1', text: 'Every ending read correctly (no missing or wrong ḥarakah).', marks: 2 },
        { id: 'c2', text: 'Translation correct and in natural English.', marks: 2 },
        { id: 'c3', text: 'Could say why the key endings are what they are.', marks: 1 },
      ],
    });
  }
  for (const x of s.qa ?? []) {
    exam.push({
      id: `${s.idp ?? 'md'}${s.n}-p${++k}`,
      kind: 'oral',
      label: 'Oral question',
      prompt: x.q,
      modelAnswer: x.a,
      criteria: [
        { id: 'c1', text: 'Answer correct.', marks: 2 },
        { id: 'c2', text: 'Said with correct ḥarakāt.', marks: 1 },
      ],
    });
  }
  const examples: WorkedExample[] =
    s.examples ??
    s.reading
      .filter((l) => l.why?.length)
      .slice(0, 8)
      .map((l) => ({ arabic: l.arabic, english: l.english, note: l.why!.join(' · ') }));
  return {
    id: `${s.kitab ?? 'madinah3'}-${s.n}`,
    kitabId: s.kitab ?? 'madinah3',
    ...(s.section ? { section: s.section } : {}),
    position: s.n,
    title: s.title,
    titleArabic: s.titleArabic,
    topic: s.topic,
    pageRef: s.pageRef,
    keywords: s.keywords ?? [],
    arabic: s.reading.map(line).join(' '),
    translation: s.reading.map((l) => l.english).join(' '),
    reading: s.reading,
    explanation: s.notes ?? [],
    rules: { coreRule: s.rule ?? [], examples, definitions: s.defs ?? [] },
    examPaper: exam,
    translationRounds: s.rounds ?? [],
  };
}

/** A translate-game round: chunks as [arabic, english] in Arabic order, english order as a string of letters. */
export function round(id: string, chunks: [string, string][], order: string, decoys: [string, string], note?: string): TranslationRound {
  const ids = 'abcdefgh';
  return {
    id,
    chunks: chunks.map(([arabic, english], i) => ({ id: ids[i], arabic, english })),
    englishOrder: order.split(''),
    decoys,
    note,
  };
}

/** Shorthand for a reading line. */
export const L = (arabic: string, english: string, why?: string[], vocab?: string[], speaker?: string): ReadingLine => ({
  arabic,
  english,
  ...(why ? { why } : {}),
  ...(vocab ? { vocab } : {}),
  ...(speaker ? { speaker } : {}),
});

/** Shorthand for a dialogue line. */
export const D = (speaker: string, arabic: string, english: string, why?: string[], vocab?: string[]): ReadingLine =>
  L(arabic, english, why, vocab, speaker);
