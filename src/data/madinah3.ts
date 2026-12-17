/* ==========================================================================
   Madinah Arabic Book 3 — pages 5–40 (Lesson 1 to Lesson 3, Exercise 25)
   --------------------------------------------------------------------------
   The contents list is grouped into four categories:
     Grammar     — Lesson 1’s naḥw text + grammar summaries for Lessons 2–3
     Dialogue    — the lesson texts (ḥiwār), read line by line
     Exercises   — every exercise up to p. 40, in book order
     Vocabulary  — the new words of each lesson, gathered from the sections
   Entry ids never change (progress is kept); only positions and sections do.
   ========================================================================== */
import type { Entry, ReadingLine } from './schema';
import type { GlossaryGroup, GlossaryTerm } from './glossary';
import { build, L } from './madinah3-build';
import { MADINAH_L1 } from './madinah3-l1';
import { MADINAH_L2 } from './madinah3-l2';
import { MADINAH_L3 } from './madinah3-l3';
import { MADINAH_GRAMMAR } from './madinah3-grammar';

const byN = new Map<number, Entry>(
  [...MADINAH_L1, ...MADINAH_L2, ...MADINAH_L3, ...MADINAH_GRAMMAR].map((e) => [Number(e.id.split('-')[1]), e]),
);
const pick = (ns: number[]) => ns.map((n) => byN.get(n)!).filter(Boolean);

/* ---------- vocabulary: gathered from each lesson’s “vocab” notes ---------- */

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const LESSON_NS: Record<1 | 2 | 3, number[]> = {
  1: range(1, 11),
  2: [...range(12, 24), 41],
  3: [...range(25, 40), 42],
};


/** Key words from the dialogues and exercises that are not already in a “vocab” note. */
const EXTRA: Record<1 | 2 | 3, [string, string][]> = {
  1: [],
  2: [
    ['غَابَ يَغِيبُ', 'to be absent'], ['قَطُّ', 'ever (after a negative past)'], ['شَفَى يَشْفِي', 'to cure'],
    ['عُمْرَةٌ', 'ʿumrah'], ['وَصَلَ يَصِلُ', 'to arrive, reach'], ['خَطَبَ يَخْطُبُ', 'to give a khuṭbah'],
    ['رَكَعَ يَرْكَعُ', 'to bow (in prayer)'], ['جَدٌّ', 'grandfather'], ['عَاشَ يَعِيشُ', 'to live'],
    ['نَائِمٌ', 'asleep'], ['مَرِيضٌ ج مَرْضَى', 'sick'], ['صَحِيحٌ ج أَصِحَّاءُ', 'healthy'],
    ['نَاجِحٌ', 'successful, passing'], ['حَجَّ يَحُجُّ', 'to perform ḥajj'], ['حَجَّةُ الْوَدَاعِ', 'the Farewell Ḥajj'],
    ['عَامٌ ج أَعْوَامٌ', 'year'], ['طِفْلٌ ج أَطْفَالٌ', 'child'], ['إِمَامٌ ج أَئِمَّةٌ', 'imam'],
    ['مُؤَذِّنٌ', 'muʾadhdhin'], ['طَائِرَةٌ', 'aeroplane'], ['مَطَارٌ', 'airport'], ['مَطَرٌ', 'rain'],
    ['مَعْنًى ج مَعَانٍ', 'meaning'], ['جَارِيَةٌ ج جَوَارٍ', 'girl; ship'], ['مَاشِيَةٌ ج مَوَاشٍ', 'livestock'],
    ['دَاعِيَةٌ ج دَوَاعٍ', 'motive, reason'], ['لَيْلَةٌ ج لَيَالٍ', 'night'], ['نَطَقَ يَنْطِقُ', 'to speak, pronounce'],
  ],
  3: [
    ['تَأَخَّرَ يَتَأَخَّرُ', 'to be late'], ['مَكْتَبَةٌ', 'library'], ['صَوْتٌ ج أَصْوَاتٌ', 'sound, voice'],
    ['فَتَحَ يَفْتَحُ', 'to open'], ['سَرَقَ يَسْرِقُ', 'to steal'], ['سَارِقٌ', 'thief'], ['لِصٌّ ج لُصُوصٌ', 'thief'],
    ['عَوَّضَ يُعَوِّضُ', 'to compensate, give in place of'], ['وُلِدَ يُولَدُ', 'to be born'], ['دَرَى يَدْرِي', 'to know'],
    ['نَسِيَ يَنْسَى', 'to forget'], ['الْمِيلَادُ', 'birth; (the year) CE'], ['قَتَلَ يَقْتُلُ', 'to kill'],
    ['خَلَقَ يَخْلُقُ', 'to create'], ['أَلْفٌ ج آلَافٌ', 'thousand'], ['مُسَدَّسٌ', 'pistol'], ['عَصًا', 'stick'],
    ['قُبِضَ', 'passed away (lit. was taken)'], ['عُنْوَانٌ', 'address; title'], ['سَمَكٌ', 'fish'], ['نَهْرٌ ج أَنْهَارٌ', 'river'],
    ['مَنَعَ يَمْنَعُ', 'to prevent'], ['قَهْوَةٌ', 'coffee'], ['خَادِمٌ', 'servant'], ['ذَبَحَ يَذْبَحُ', 'to slaughter'],
    ['كَوَى يَكْوِي', 'to iron'], ['وَزَنَ يَزِنُ', 'to weigh'], ['ذَنْبٌ ج ذُنُوبٌ', 'sin'], ['إِبِلٌ', 'camels'],
    ['شَاحِنَةٌ ج شَاحِنَاتٌ', 'lorry, truck'], ['حِذَاءٌ ج أَحْذِيَةٌ', 'shoe'], ['دَيْنٌ ج دُيُونٌ', 'debt'],
    ['دِينٌ ج أَدْيَانٌ', 'religion'], ['قَاعِدَةٌ ج قَوَاعِدُ', 'rule; base'], ['مَلْبَسٌ ج مَلَابِسُ', 'garment, clothes'],
    ['حَدِيثٌ ج أَحَادِيثُ', 'ḥadīth; talk'], ['حَوَى يَحْوِي', 'to contain'], ['صَلَبَ يَصْلِبُ', 'to crucify'],
    ['سَرَّ يَسُرُّ', 'to please, make happy'], ['نَجَاحٌ', 'success'], ['حَرْبٌ ج حُرُوبٌ', 'war (feminine)'],
    ['مُعَطَّلٌ', 'out of order'], ['وَثَنٌ ج أَوْثَانٌ', 'idol'],
  ],
};

function vocabOf(ns: number[], more: [string, string][] = []): [string, string][] {
  const seen = new Set<string>();
  const out: [string, string][] = [];
  for (const e of pick(ns))
    for (const l of e.reading ?? [])
      for (const v of l.vocab ?? []) {
        const [ar, ...rest] = v.split(' — ');
        const en = rest.join(' — ').trim();
        if (!ar || !en || seen.has(ar.trim())) continue;
        seen.add(ar.trim());
        out.push([ar.trim(), en]);
      }
  for (const [ar, en] of more) if (!seen.has(ar)) (seen.add(ar), out.push([ar, en]));
  return out;
}

const VOCAB = ([1, 2, 3] as const).map((lesson) => {
  const words = vocabOf(LESSON_NS[lesson], EXTRA[lesson]);
  const reading: ReadingLine[] = words.map(([ar, en]) => L(ar, en));
  return {
    lesson,
    words,
    entry: build({
      n: 42 + lesson,
      title: `Lesson ${lesson} vocabulary (${words.length} words)`,
      titleArabic: `مُفْرَدَاتُ الدَّرْسِ ${['الْأَوَّلِ', 'الثَّانِي', 'الثَّالِثِ'][lesson - 1]}`,
      topic: `Lesson ${lesson} · Vocabulary`,
      pageRef: ['pp. 5–19', 'pp. 20–27', 'pp. 28–40'][lesson - 1],
      reading,
      rule: [
        {
          heading: 'How to learn these',
          points: [
            'Say each word aloud with its ḥarakāt, then the meaning. Turn on “Test me” to hide the English.',
            'Where a plural is given (ج), learn singular and plural together — the plural pattern tells you if it takes tanwīn.',
          ],
        },
      ],
      examples: [],
    }),
  };
});

/* ---------- order and categories ---------- */

const ORDER: [string, Entry[]][] = [
  ['Grammar', [...pick([1, 2, 3, 7, 8, 9, 10]), ...pick([41, 42])]],
  ['Dialogue', pick([12, 13, 14, 25, 26, 27])],
  ['Exercises', pick([4, 5, 6, 11, ...range(15, 24), ...range(28, 40)])],
  ['Vocabulary', VOCAB.map((v) => v.entry)],
];

export const MADINAH3_ENTRIES: Entry[] = ORDER.flatMap(([section, es]) => es.map((e) => ({ ...e, section }))).map(
  (e, i) => ({ ...e, position: i + 1 }),
);

/* ---------- Exam Prep key terms: grammar terms + every lesson’s words ---------- */

const termsSeen = new Set<string>();
const grammarTerms: GlossaryTerm[] = [];
for (const e of MADINAH3_ENTRIES)
  for (const d of e.rules?.definitions ?? []) {
    if (termsSeen.has(d.term)) continue;
    termsSeen.add(d.term);
    grammarTerms.push({ term: d.term, arabic: d.termArabic ?? '', meaning: d.definition });
  }

export const MADINAH_GLOSSARY: GlossaryGroup[] = [
  { heading: 'Grammar terms', terms: grammarTerms },
  ...VOCAB.map((v) => ({
    heading: `Lesson ${v.lesson} vocabulary`,
    terms: v.words.map(([arabic, en]) => ({ term: en.split(/[;(]/)[0]!.trim(), arabic, meaning: en })),
  })),
];
