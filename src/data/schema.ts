/* ==========================================================================
   Content schema — shared by every kitab.
   --------------------------------------------------------------------------
   A Kitab is one exam book. An Entry is one unit of study inside it
   (a ḥadīth, a masʾalah, a section, a lesson). Every mode — Study, Exam Prep,
   Translate Game — reads Entries only, so content can come from the bundled
   seed (src/data/seed.ts) or live from Supabase without touching components.

   In Supabase an Entry is stored as `entries.content` (jsonb) = EntryContent,
   with `id`, `kitab_id` and `position` as columns.
   ========================================================================== */

/* ---------------- Shared blocks ---------------- */

/** A titled block of prose, used for explanations and rule sections. */
export interface NoteSection {
  heading: string;
  /** Each string is one paragraph or bullet. */
  points: string[];
}

export interface NarratorAndSource {
  narratorArabic: string;
  narratorEnglish: string;
  /** e.g. مُتَّفَقٌ عَلَيْهِ */
  sourceArabic: string;
  sourceEnglish: string;
  /** Short grading / chain remark, if useful for exams. */
  grading?: string;
}

/* ---------------- Comparative tabs: Fiqh, Uṣūl & Ḥadīth books ---------------- */

export interface MadhhabRuling {
  /** One-line position, shown first. */
  summary: string;
  /** How the school reads the text (taqdīr, uṣūl principle, etc.). */
  reading?: string;
  /** Concrete rulings that follow. */
  rulings: string[];
  /** Authorities / texts to cite in an exam answer. */
  references?: string[];
}

export type OtherSchool = 'Mālikī' | 'Ḥanbalī' | 'Salafī / Ahl al-Ḥadīth' | 'Ẓāhirī' | string;

export interface OtherMadhhabRuling extends MadhhabRuling {
  school: OtherSchool;
}

export interface MadhhabTabs {
  hanafi: MadhhabRuling;
  shafii: MadhhabRuling;
  others: OtherMadhhabRuling[];
}

/* ---------------- Rule tabs: Balāghah, Manṭiq, Arabic & Ṣarf books ---------------- */

export interface WorkedExample {
  arabic: string;
  english?: string;
  /** What the example shows — the rule at work. */
  note?: string;
}

export interface KeyDefinition {
  term: string;
  termArabic?: string;
  definition: string;
}

export interface RuleTabs {
  coreRule: NoteSection[];
  examples: WorkedExample[];
  definitions: KeyDefinition[];
}

/* ---------------- Exam paper ---------------- */

export type ExamPromptKind =
  | 'narration'
  | 'translation'
  | 'fiqh'
  | 'comparative'
  | 'rule'
  | 'examples'
  | 'definitions'
  | 'oral'
  | 'custom';

export const PROMPT_LABELS: Record<ExamPromptKind, string> = {
  narration: 'Narrator & source',
  translation: 'Translation',
  fiqh: 'Fiqh extraction',
  comparative: 'Ḥanafī vs Shāfiʿī',
  rule: 'State the rule',
  examples: 'Examples',
  definitions: 'Definitions',
  oral: 'Oral',
  custom: 'Question',
};

/** One point on the marking scheme, ticked by the student when self-grading. */
export interface MarkingCriterion {
  id: string;
  text: string;
  marks: number;
}

export interface ExamPrompt {
  /** Unique within the entry, e.g. `p1`. Progress is stored as `${entryId}:${promptId}`. */
  id: string;
  kind: ExamPromptKind;
  /** Overrides the kind's label, e.g. for `custom`. */
  label?: string;
  /** The question as it would appear on the paper. */
  prompt: string;
  /** Model answer shown when the marking scheme is revealed. */
  modelAnswer: string[];
  criteria: MarkingCriterion[];
}

/* ---------------- Translate game ---------------- */

export interface PhraseChunk {
  /** `a`, `b`, `c`… — unique within the round. */
  id: string;
  arabic: string;
  english: string;
}

/**
 * Writing rounds: prefer sentences whose order CHANGES in natural English —
 * verb–subject inversion (قَالَ رَسُولُ اللَّهِ), kāna before its ism, a fāʿil after
 * a prepositional phrase, a returning pronoun (إِلَيْهِ, بِهِ) fronted as
 * “for which / with”. At most one straight-order round per entry. 3–4 chunks.
 */
export interface TranslationRound {
  /** Unique within the entry, e.g. `t1`. */
  id: string;
  /** Chunks in Arabic (reading) order. */
  chunks: PhraseChunk[];
  /** Chunk ids in the order they come in natural English. */
  englishOrder: string[];
  /** Two plausible but wrong English tiles. */
  decoys: [string, string];
  /** Shown after checking: why the order changes. */
  note?: string;
}

/* ---------------- Reading drill (Arabic language books) ---------------- */

/**
 * One line to read aloud with full ḥarakāt, for oral exams. Shown as a card:
 * the voweled Arabic, its translation, and why each ending is what it is.
 */
export interface ReadingLine {
  arabic: string;
  english: string;
  /** Who says it, in a dialogue lesson, e.g. الْمُدَرِّسُ. */
  speaker?: string;
  /** Why the ḥarakāt are as they are: word — its iʿrāb and sign. */
  why?: string[];
  /** Words worth learning: word — meaning. */
  vocab?: string[];
}

/* ---------------- Entry & Kitab ---------------- */

/** Everything about an entry except its identity — stored as jsonb in Supabase. */
export interface EntryContent {
  title: string;
  titleArabic?: string;
  topic: string;
  /** Optional category heading in the contents list (e.g. Grammar, Dialogue, Exercises, Vocabulary). */
  section?: string;
  /** e.g. "p. 267" or "pp. 267–268". */
  pageRef?: string;
  /**
   * Exam key terms for the keyword filter, e.g. `Kafāʾah (كفاءة)`.
   * Written as "Transliteration (Arabic)"; the Arabic part is optional.
   * Entries that share a term are matched exactly, so reuse the same spelling.
   */
  keywords?: string[];
  arabic: string;
  translation: string;
  /** Ḥadīth books only. */
  narratorAndSource?: NarratorAndSource;
  /** Explanation with study notes folded in. */
  explanation: NoteSection[];
  /** Fiqh, Uṣūl and Ḥadīth books. */
  madhhab?: MadhhabTabs;
  /** Balāghah, Arabic and Ṣarf books. */
  rules?: RuleTabs;
  /** Line-by-line reading drill with ḥarakāt explained (Arabic books). */
  reading?: ReadingLine[];
  examPaper: ExamPrompt[];
  translationRounds: TranslationRound[];
}

export interface Entry extends EntryContent {
  /** Stable id — a uuid from Supabase, or a readable seed id like `arbaun-1`. */
  id: string;
  kitabId: string;
  /** Sort order within the kitab, 1-based. Shown as the entry number. */
  position: number;
}

export type Subject = 'Fiqh' | 'Uṣūl al-Fiqh' | 'Ḥadīth' | 'Balāghah' | 'Manṭiq' | 'Arabic' | 'Ṣarf';

/** Which comparative tabs Study View shows. */
export type TabStyle = 'madhhab' | 'rules';

export interface Kitab {
  /** ASCII slug, e.g. `quduri`. */
  id: string;
  title: string;
  titleArabic: string;
  subject: Subject;
  tabStyle: TabStyle;
  /** What one entry is called: Ḥadīth, Masʾalah, Section, Lesson. */
  entryLabel: string;
  /** ISO date, e.g. 2026-12-09. */
  examDate: string;
  /** e.g. "Pages 267–273". */
  pages: string;
  /** e.g. "Kitāb al-Nikāḥ". */
  syllabus: string;
  /** e.g. ["Written"] or ["Oral", "Combined"]. */
  examFormat: string[];
  position: number;
}

export const EMPTY_ENTRY_CONTENT: EntryContent = {
  title: '',
  topic: '',
  arabic: '',
  translation: '',
  explanation: [],
  examPaper: [],
  translationRounds: [],
};
