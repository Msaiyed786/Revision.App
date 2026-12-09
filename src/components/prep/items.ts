import { BOOK_QUESTIONS, paperEntryId } from '../../data/examQuestions';
import { GLOSSARY, termId, type GlossaryTerm } from '../../data/glossary';
import type { Entry, ExamPrompt, Kitab } from '../../data/schema';
import { gradeTarget } from './PromptCard';

/* ---------- Key terms ---------- */

export interface TermItem extends GlossaryTerm {
  id: string;
  group: string;
}

export const termItems = (kitabId: string): TermItem[] =>
  (GLOSSARY[kitabId] ?? []).flatMap((g) => g.terms.map((t) => ({ ...t, id: termId(kitabId, t), group: g.heading })));

/* ---------- Translations ---------- */

export interface TranslationItem {
  id: string;
  entry: Entry;
  /** `excerpt` = a graded translation question; `passage` = the section's whole text. */
  type: 'excerpt' | 'passage';
  arabic: string;
  /** Graded excerpts only. */
  prompt?: ExamPrompt;
  english: string;
}

const PASSAGE_PROMPT = (e: Entry): ExamPrompt => ({
  id: 'passage',
  kind: 'translation',
  label: 'Full passage',
  prompt: 'Translate the whole passage.',
  modelAnswer: [e.translation],
  criteria: [
    { id: 'c1', text: 'Every sentence translated, nothing left out.', marks: 2 },
    { id: 'c2', text: 'Technical terms rendered accurately.', marks: 2 },
    { id: 'c3', text: 'Clear, natural English that keeps the meaning.', marks: 2 },
  ],
});

export function translationItems(entries: Entry[]): TranslationItem[] {
  const out: TranslationItem[] = [];
  for (const e of entries) {
    for (const p of e.examPaper.filter((p) => p.kind === 'translation')) {
      const m = p.prompt.match(/^Translate:\s*([\s\S]+)$/);
      out.push({
        id: `${e.id}:${p.id}`,
        entry: e,
        type: m ? 'excerpt' : 'passage',
        arabic: m ? m[1]!.trim() : e.arabic,
        prompt: p,
        english: p.modelAnswer.join(' '),
      });
    }
    // The whole passage too, unless the section's translation question already is the whole passage.
    if (e.arabic && e.translation && !out.some((x) => x.entry.id === e.id && x.type === 'passage')) {
      out.push({ id: `${e.id}:passage`, entry: e, type: 'passage', arabic: e.arabic, prompt: PASSAGE_PROMPT(e), english: e.translation });
    }
  }
  return out;
}

/* ---------- Exam-style questions ---------- */

export type QuestionType = 'long' | 'scenario' | 'mcq' | 'oral';
export const QUESTION_TYPES: { value: QuestionType; label: string }[] = [
  { value: 'long', label: 'Long answer' },
  { value: 'scenario', label: 'Scenarios' },
  { value: 'mcq', label: 'Multiple choice' },
  { value: 'oral', label: 'Quick recall' },
];

export function questionType(p: ExamPrompt): QuestionType {
  if (p.kind === 'oral') return 'oral';
  if (/multiple choice/i.test(p.label ?? '')) return 'mcq';
  if (/scenario/i.test(p.label ?? '')) return 'scenario';
  return 'long';
}

export interface QuestionItem {
  id: string;
  owner: Entry;
  prompt: ExamPrompt;
  /** "Whole syllabus" or "Masʾalah 3 · title". */
  source: string;
  type: QuestionType;
}

export function questionItems(kitab: Kitab, entries: Entry[]): QuestionItem[] {
  const book = (BOOK_QUESTIONS[kitab.id] ?? []).map((p) => ({
    id: `${paperEntryId(kitab.id)}:${p.id}`,
    owner: gradeTarget(paperEntryId(kitab.id), kitab.id),
    prompt: p,
    source: 'Whole syllabus',
    type: questionType(p),
  }));
  const bySection = entries.flatMap((e) =>
    e.examPaper
      .filter((p) => p.kind !== 'translation')
      .map((p) => ({
        id: `${e.id}:${p.id}`,
        owner: e,
        prompt: p,
        source: `${kitab.entryLabel} ${e.position} · ${e.title}`,
        type: questionType(p),
      })),
  );
  return [...book, ...bySection];
}
