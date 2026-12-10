/* ==========================================================================
   al-Arbaʿūn al-Ḥanafiyyah — Hadith data (seed for the `arbaun` kitab)
   --------------------------------------------------------------------------
   All content lives here. UI components only read the `hadiths` array, so
   adding a new batch never touches layout or components:

     1. Copy an existing entry as a template.
     2. Give it the next `id` / `number` and a unique `slug`.
     3. Fill the fields; leave optional ones out rather than empty.
     4. Keep ids unique and stable: exam prompts `h{n}-p{k}`, rounds `h{n}-t{k}`.

   Arabic text keeps full ḥarakāt. The study view can strip them on demand.
   ========================================================================== */

/* ----------------------------- Schema ----------------------------------- */
/* Shared types live in ./schema.ts. This file keeps the original Hadith shape;
   ./seed.ts converts each Hadith into a generic Entry for the app. */

import type {
  ExamPrompt,
  MadhhabRuling,
  NarratorAndSource,
  NoteSection,
  OtherMadhhabRuling,
  TranslationRound,
} from './schema';
import { hadith3, hadith4, hadith5, hadith6, hadith7 } from './hadiths-03-07';
import { hadith8, hadith9, hadith10, hadith11, hadith12 } from './hadiths-08-12';
import { hadith13, hadith14, hadith15, hadith16, hadith17 } from './hadiths-13-17';
import { hadith18, hadith19, hadith20, hadith21, hadith22 } from './hadiths-18-22';
import { hadith23, hadith24, hadith25, hadith26, hadith27 } from './hadiths-23-27';
import { hadith28, hadith29, hadith30, hadith31, hadith32 } from './hadiths-28-32';
import { hadith33, hadith34, hadith35, hadith36, hadith37, hadith38, hadith39, hadith40 } from './hadiths-33-40';

export interface Hadith {
  id: number;
  number: number;
  /** URL-safe key, ASCII only. */
  slug: string;
  title: string;
  titleArabic?: string;
  topic: string;
  pageRef?: string;
  /** Key terms for the keyword filter, e.g. `Niyyah (نية)`. */
  keywords?: string[];
  arabic: string;
  translation: string;
  narratorAndSource: NarratorAndSource;
  /** Explanation with study notes folded in. */
  explanation: NoteSection[];
  hanafiRuling: MadhhabRuling;
  shafiiRuling: MadhhabRuling;
  otherMadhhabs: OtherMadhhabRuling[];
  /** Four prompts, in order: narration, translation, fiqh, comparative. */
  examPaper: ExamPrompt[];
  translationRounds: TranslationRound[];
}

/* ----------------------------- Content ---------------------------------- */

const hadith1: Hadith = {
  id: 1,
  number: 1,
  slug: 'h1',
  title: 'Deeds are by intentions',
  titleArabic: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ',
  topic: 'Intention (niyyah)',
  keywords: ['Niyyah (نية)', 'Hijrah (هجرة)', 'Ikhlāṣ (إخلاص)'],
  arabic:
    'عَنْ عُمَرَ بْنِ الْخَطَّابِ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ، وَمَنْ كَانَتْ هِجْرَتُهُ إِلَى دُنْيَا يُصِيبُهَا أَوِ امْرَأَةٍ يَتَزَوَّجُهَا فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ»',
  translation:
    'ʿUmar ibn al-Khaṭṭāb (may Allah be pleased with him) said: the Messenger of Allah ﷺ said, “Deeds are only by intentions, and every person shall have only what he intended. So whoever’s emigration was to Allah and His Messenger, his emigration is to Allah and His Messenger; and whoever’s emigration was for some worldly gain he would attain, or a woman he would marry, his emigration is to that for which he emigrated.”',
  narratorAndSource: {
    narratorArabic: 'عُمَرُ بْنُ الْخَطَّابِ',
    narratorEnglish: 'ʿUmar ibn al-Khaṭṭāb',
    sourceArabic: 'مُتَّفَقٌ عَلَيْهِ',
    sourceEnglish: 'Agreed upon — al-Bukhārī and Muslim',
    grading:
      'Ṣaḥīḥ. Gharīb (singular) in its first links: only ʿUmar → ʿAlqamah ibn Waqqāṣ → Muḥammad ibn Ibrāhīm al-Taymī → Yaḥyā ibn Saʿīd al-Anṣārī, after whom it spread widely.',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'The value of any act before Allah depends on the intention behind it. Two people can do the same outward act — emigrating, praying, giving — and receive different outcomes because their aims differ.',
        'The second sentence (وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى) is not a repetition: the first states that deeds are tied to intentions; the second states that the doer receives exactly what he intended — reward, worldly gain, or nothing.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'إِنَّمَا is a particle of restriction (ḥaṣr): “deeds are only by intentions”.',
        'The khabar of الْأَعْمَالُ is elided: بِالنِّيَّاتِ attaches to an omitted word. What that word is — “reward” or “validity” — is exactly where the Ḥanafī and Shāfiʿī readings part (see the rulings tabs).',
        'دُنْيَا is mamnūʿ min al-ṣarf (alif maqṣūrah), so it takes no tanwīn and its kasrah is muqaddarah.',
        'The woman is singled out after “worldly gain” — a specific after a general — to stress how a pure-seeming act can be spoiled by a personal motive.',
      ],
    },
    {
      heading: 'Study notes',
      points: [
        'Al-Bukhārī opens his Ṣaḥīḥ with this hadith, reminding the student to correct his intention before seeking knowledge.',
        'Al-Shāfiʿī and Aḥmad are reported to have called it a third of knowledge; al-Shāfiʿī is reported to have said it enters into some seventy chapters of fiqh.',
        'A report that a man emigrated to marry a woman called Umm Qays is often linked to this hadith, but Ibn Rajab and others note there is no firm evidence it was the occasion (sabab al-wurūd).',
        'Uṣūl link (Uṣūl al-Shāshī): the omitted khabar is a muqtaḍā — a word supplied so the speech is sound. Ḥanafī principle: لَا عُمُومَ لِلْمُقْتَضَى — once one meaning is supplied, it cannot be made general to cover the other as well.',
      ],
    },
  ],
  hanafiRuling: {
    summary:
      'The hadith concerns reward (thawāb). Intention is a condition of validity for acts of worship intended in themselves, but not for wuḍūʾ or ghusl.',
    reading:
      'Taqdīr: ثَوَابُ الْأَعْمَالِ بِالنِّيَّاتِ — “the reward of deeds is by intentions”. Deeds plainly exist without intention, so something must be supplied. Reward (a ruling of the hereafter) is agreed upon, and since a muqtaḍā has no generality, “validity” cannot be added on top of it.',
    rulings: [
      'Niyyah is a condition (sharṭ) for ṣalāh, fasting, zakāh, ḥajj and other ʿibādāt maqṣūdah.',
      'Wuḍūʾ and ghusl are valid without niyyah, because water purifies by its nature and wuḍūʾ is a means (wasīlah) to ṣalāh, not an end in itself. Niyyah in wuḍūʾ is sunnah, and reward depends on it.',
      'Tayammum does require niyyah: earth does not purify in itself, and tayammum linguistically means “to aim for”.',
      'A Ramaḍān or specified-day fast may be intended the night before or during the day up to before al-ḍaḥwah al-kubrā (midday by the Sharīʿah reckoning).',
      'The place of niyyah is the heart. Many later Ḥanafī texts call verbal intention recommended to unite heart and tongue; others note it was not reported from the Prophet ﷺ.',
    ],
    references: ['al-Hidāyah, Kitāb al-Ṭahārah', 'Nūr al-Īḍāḥ with Marāqī al-Falāḥ — sunan of wuḍūʾ', 'Uṣūl al-Shāshī — al-muqtaḍā'],
  },
  shafiiRuling: {
    summary:
      'The hadith concerns validity (ṣiḥḥah). Intention is an obligatory integral of wuḍūʾ, ghusl and tayammum, as of every act of worship.',
    reading:
      'Taqdīr: صِحَّةُ الْأَعْمَالِ بِالنِّيَّاتِ — “the validity of deeds is by intentions”. Since the literal reading (no deed exists without intention) is not meant, the closest meaning to negating the deed itself is negating its validity.',
    rulings: [
      'Niyyah is the first farḍ of wuḍūʾ, made at the washing of the face; wuḍūʾ without it is invalid. The same applies to ghusl and tayammum.',
      'An obligatory fast needs the intention made at night (tabyīt), renewed for each day of Ramaḍān. A voluntary fast may be intended before midday if nothing breaking the fast has been done.',
      'The niyyah is in the heart; pronouncing it is recommended so the tongue aids the heart (al-Nawawī).',
    ],
    references: ['al-Nawawī, al-Majmūʿ', 'al-Nawawī, Sharḥ al-Arbaʿīn'],
  },
  otherMadhhabs: [
    {
      school: 'Mālikī',
      summary: 'Like the Shāfiʿīs, niyyah is obligatory in wuḍūʾ on the well-known (mashhūr) view.',
      rulings: [
        'One intention at the start of Ramaḍān suffices for the whole month, as it is one continuous act of worship, unless the sequence is broken (e.g. by travel or illness).',
      ],
    },
    {
      school: 'Ḥanbalī',
      summary: 'Niyyah is a condition for all purification from ḥadath, including wuḍūʾ and ghusl.',
      rulings: [
        'An obligatory fast needs the intention at night for each day, as with the Shāfiʿīs.',
        'Imām Aḥmad is reported to have counted this hadith among the foundations of Islam.',
      ],
    },
    {
      school: 'Salafī / Ahl al-Ḥadīth',
      summary: 'Follow the majority view that niyyah is required for wuḍūʾ, reading the hadith as about validity.',
      rulings: [
        'Stress that niyyah is purely in the heart. Following Ibn Taymiyyah and Ibn al-Qayyim, pronouncing it aloud is regarded as not established from the Prophet ﷺ, and many call it an innovation.',
      ],
    },
  ],
  examPaper: [
    {
      id: 'h1-p1',
      kind: 'narration',
      prompt: 'Name the narrator of this ḥadīth and its source, and state its grading.',
      modelAnswer: [
        'Narrator: ʿUmar ibn al-Khaṭṭāb.',
        'Source: مُتَّفَقٌ عَلَيْهِ — al-Bukhārī and Muslim. Al-Bukhārī opens his Ṣaḥīḥ with it.',
        'Grading: ṣaḥīḥ, though gharīb in its first links (ʿUmar → ʿAlqamah → Muḥammad ibn Ibrāhīm al-Taymī → Yaḥyā ibn Saʿīd).',
      ],
      criteria: [
        { id: 'c1', text: 'Narrator: ʿUmar ibn al-Khaṭṭāb.', marks: 1 },
        { id: 'c2', text: 'Muttafaq ʿalayh — al-Bukhārī and Muslim.', marks: 1 },
        { id: 'c3', text: 'Ṣaḥīḥ, but gharīb in its first links.', marks: 1 },
        { id: 'c4', text: 'Opening ḥadīth of Ṣaḥīḥ al-Bukhārī.', marks: 1 },
      ],
    },
    {
      id: 'h1-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: [
        '“Deeds are only by intentions, and every person shall have only what he intended. So whoever’s emigration was to Allah and His Messenger, his emigration is to Allah and His Messenger; and whoever’s emigration was for some worldly gain he would attain, or a woman he would marry, his emigration is to that for which he emigrated.”',
      ],
      criteria: [
        { id: 'c1', text: 'Restriction of إِنَّمَا carried in both opening sentences (“only”).', marks: 2 },
        { id: 'c2', text: 'مَا نَوَى rendered as “what he intended”, keeping the link to النِّيَّات.', marks: 2 },
        { id: 'c3', text: 'Conditional structure kept: “whoever’s emigration was … his emigration is …”.', marks: 3 },
        { id: 'c4', text: 'دُنْيَا يُصِيبُهَا and امْرَأَةٍ يَتَزَوَّجُهَا rendered as purpose: worldly gain he would attain / a woman he would marry.', marks: 3 },
      ],
    },
    {
      id: 'h1-p3',
      kind: 'fiqh',
      prompt: 'Extract the rulings related to wuḍūʾ, tayammum and ṣalāh that the jurists derive from this ḥadīth.',
      modelAnswer: [
        'Niyyah is a condition for the validity of ṣalāh and every act of worship intended in itself (ʿibādah maqṣūdah).',
        'Ḥanafī: wuḍūʾ and ghusl are valid without niyyah, because water purifies by nature and wuḍūʾ is only a means (wasīlah). Niyyah in wuḍūʾ is sunnah, and reward depends on it.',
        'Tayammum requires niyyah: earth does not purify in itself, and tayammum literally means “to aim for” (al-qaṣd).',
        'The place of niyyah is the heart; the tongue is secondary.',
      ],
      criteria: [
        { id: 'c1', text: 'Niyyah is a condition for ṣalāh and other ʿibādāt maqṣūdah.', marks: 3 },
        { id: 'c2', text: 'Wuḍūʾ is valid without niyyah (Ḥanafī), but reward needs it.', marks: 3 },
        { id: 'c3', text: 'Tayammum needs niyyah, with the reason (earth not purifying in itself / meaning of qaṣd).', marks: 2 },
        { id: 'c4', text: 'Niyyah is in the heart.', marks: 2 },
      ],
    },
    {
      id: 'h1-p4',
      kind: 'comparative',
      prompt: 'State the Ḥanafī ruling on niyyah in wuḍūʾ derived from this ḥadīth and compare it with the Shāfiʿī madhhab, giving the reasoning of each.',
      modelAnswer: [
        'Ḥanafī: the implied word is ثَوَاب — “the reward of deeds is by intentions”. Wuḍūʾ without niyyah is valid but unrewarded; niyyah is sunnah.',
        'Shāfiʿī: the implied word is صِحَّة — “the validity of deeds is by intentions”. Niyyah is the first farḍ of wuḍūʾ, made at washing the face; without it wuḍūʾ is invalid.',
        'Ḥanafī reasoning: water purifies by its nature (طَهُورًا, al-Furqān 25:48), and wuḍūʾ is a means to ṣalāh, not an end — unlike tayammum.',
        'Uṣūl: the implied word is a muqtaḍā, and لَا عُمُومَ لِلْمُقْتَضَى — once “reward” (agreed by all) is supplied, “validity” cannot also be read in.',
      ],
      criteria: [
        { id: 'c1', text: 'Both taqdīrs named: Ḥanafī ثَوَاب vs Shāfiʿī صِحَّة.', marks: 4 },
        { id: 'c2', text: 'Both rulings stated: Ḥanafī valid with niyyah sunnah; Shāfiʿī niyyah farḍ.', marks: 4 },
        { id: 'c3', text: 'Ḥanafī rational proof: water purifies by nature / wuḍūʾ is a wasīlah.', marks: 3 },
        { id: 'c4', text: 'Uṣūl principle لَا عُمُومَ لِلْمُقْتَضَى applied.', marks: 4 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h1-t1',
      chunks: [
        { id: 'a', arabic: 'إِنَّمَا', english: 'are only' },
        { id: 'b', arabic: 'الْأَعْمَالُ', english: 'Deeds' },
        { id: 'c', arabic: 'بِالنِّيَّاتِ', english: 'by intentions' },
      ],
      englishOrder: ['b', 'a', 'c'],
      decoys: ['are rewarded', 'by actions'],
      note: 'English needs the subject first, so الْأَعْمَالُ comes before the restriction إِنَّمَا.',
    },
    {
      id: 'h1-t2',
      chunks: [
        { id: 'a', arabic: 'قَالَ', english: 'said' },
        { id: 'b', arabic: 'رَسُولُ اللَّهِ', english: 'The Messenger of Allah' },
        { id: 'c', arabic: 'صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ', english: 'ﷺ' },
      ],
      englishOrder: ['b', 'c', 'a'],
      decoys: ['The Prophet of Allah', 'said to him'],
      note: 'Arabic verbal sentences put the verb first; English puts the subject, with its ṣalawāt, before “said”.',
    },
    {
      id: 'h1-t3',
      chunks: [
        { id: 'a', arabic: 'فَمَنْ', english: 'So whoever’s' },
        { id: 'b', arabic: 'كَانَتْ', english: 'was' },
        { id: 'c', arabic: 'هِجْرَتُهُ', english: 'emigration' },
        { id: 'd', arabic: 'إِلَى اللَّهِ وَرَسُولِهِ', english: 'to Allah and His Messenger' },
      ],
      englishOrder: ['a', 'c', 'b', 'd'],
      decoys: ['intention', 'is'],
      note: 'كَانَ comes before its ism in Arabic; English puts the subject “emigration” before “was”.',
    },
    {
      id: 'h1-t4',
      chunks: [
        { id: 'a', arabic: 'فَهِجْرَتُهُ', english: 'his emigration is' },
        { id: 'b', arabic: 'إِلَى مَا', english: 'to that' },
        { id: 'c', arabic: 'هَاجَرَ', english: 'he emigrated' },
        { id: 'd', arabic: 'إِلَيْهِ', english: 'for which' },
      ],
      englishOrder: ['a', 'b', 'd', 'c'],
      decoys: ['to what he intended', 'from which'],
      note: 'The returning pronoun in إِلَيْهِ follows the verb in Arabic, but English fronts it as “for which”.',
    },
  ],
};

const hadith2: Hadith = {
  id: 2,
  number: 2,
  slug: 'h2',
  title: 'Muʿādh sent to Yemen',
  titleArabic: 'أَجْتَهِدُ رَأْيِي وَلَا آلُو',
  topic: 'Sources of law & ijtihād',
  keywords: ['Ijtihād (اجتهاد)', 'Qiyās (قياس)', 'Sunnah (سنة)', 'Qaḍāʾ (قضاء)'],
  arabic:
    'عَنْ مُعَاذِ بْنِ جَبَلٍ أَنَّ رَسُولَ اللَّهِ صَلَّى اللَّهُ تَعَالَى عَلَيْهِ وَسَلَّمَ لَمَّا بَعَثَهُ إِلَى الْيَمَنِ قَالَ: «كَيْفَ تَقْضِي إِذَا عَرَضَ لَكَ قَضَاءٌ؟» قَالَ: أَقْضِي بِكِتَابِ اللَّهِ. قَالَ: «فَإِنْ لَمْ تَجِدْ فِي كِتَابِ اللَّهِ؟» قَالَ: فَبِسُنَّةِ رَسُولِ اللَّهِ صَلَّى اللَّهُ تَعَالَى عَلَيْهِ وَسَلَّمَ. قَالَ: «فَإِنْ لَمْ تَجِدْ فِي سُنَّةِ رَسُولِ اللَّهِ صَلَّى اللَّهُ تَعَالَى عَلَيْهِ وَسَلَّمَ؟» قَالَ: أَجْتَهِدُ رَأْيِي وَلَا آلُو. قَالَ: فَضَرَبَ رَسُولُ اللَّهِ صَلَّى اللَّهُ تَعَالَى عَلَيْهِ وَسَلَّمَ فِي صَدْرِهِ، قَالَ: «الْحَمْدُ لِلَّهِ الَّذِي وَفَّقَ رَسُولَ رَسُولِ اللَّهِ لِمَا يَرْضَى بِهِ رَسُولُ اللَّهِ»',
  translation:
    'From Muʿādh ibn Jabal: when the Messenger of Allah ﷺ sent him to Yemen, he asked, “How will you judge when a case comes before you?” He said, “I will judge by the Book of Allah.” He asked, “And if you do not find it in the Book of Allah?” He said, “Then by the Sunnah of the Messenger of Allah ﷺ.” He asked, “And if you do not find it in the Sunnah of the Messenger of Allah ﷺ?” He said, “I will strive to form my own judgement, and I will spare no effort.” The Messenger of Allah ﷺ struck him on the chest and said, “Praise be to Allah, who has guided the messenger of the Messenger of Allah to what pleases the Messenger of Allah.”',
  narratorAndSource: {
    narratorArabic: 'مُعَاذُ بْنُ جَبَلٍ',
    narratorEnglish: 'Muʿādh ibn Jabal',
    sourceArabic: 'رَوَاهُ التِّرْمِذِيُّ وَأَبُو دَاوُدَ وَالدَّارِمِيُّ',
    sourceEnglish: 'al-Tirmidhī, Abū Dāwūd and al-Dārimī',
    grading:
      'Chain disputed: it comes through al-Ḥārith ibn ʿAmr from unnamed “companions of Muʿādh from Ḥimṣ”. Al-Tirmidhī said its chain is not connected in his view; al-Bukhārī judged it unsound. Many jurists accepted it because the ummah received it with acceptance (talaqqī bi-l-qabūl).',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'Before sending Muʿādh as judge and teacher to Yemen, the Prophet ﷺ tested how he would reach rulings. Muʿādh named the order: the Book, then the Sunnah, then his own reasoned judgement.',
        'The Prophet’s ﷺ approval — striking his chest and praising Allah — is taken as endorsement of this order and of ijtihād where no text is found.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'أَجْتَهِدُ رَأْيِي — “I will exert my judgement”. رَأْي here is not whim but reasoning tied to the texts, i.e. qiyās and related methods.',
        'وَلَا آلُو — from أَلَا يَأْلُو, “to fall short”: “I will not be negligent / I will spare no effort.”',
        'رَسُولَ رَسُولِ اللَّهِ — “the messenger of the Messenger of Allah”: the first رَسُول means envoy (Muʿādh), the second the Prophet ﷺ.',
      ],
    },
    {
      heading: 'Study notes',
      points: [
        'This is the classic hadith for the sources of law. Uṣūl al-Shāshī builds on the four sources — Kitāb, Sunnah, Ijmāʿ and Qiyās — and cites this hadith as proof for qiyās.',
        'Ijmāʿ is not mentioned, because there was no ijmāʿ while the Prophet ﷺ was alive; it becomes a proof after him.',
        'Al-Khaṭīb al-Baghdādī and Ibn al-Qayyim (Iʿlām al-Muwaqqiʿīn) defended relying on it: the companions of Muʿādh were known for virtue, and the scholars received it with acceptance. Al-Albānī graded it munkar.',
      ],
    },
  ],
  hanafiRuling: {
    summary:
      'A foundational proof for the order of evidences and for the validity of qiyās and raʾy. Ḥanafīs accept it because the ummah received it with acceptance.',
    reading:
      'The order Kitāb → Sunnah → raʾy shows the Book takes precedence. Ḥanafī uṣūl uses this to hold that a solitary report (khabar wāḥid) cannot override or add to a definitive text of the Book, as addition to the text (al-ziyādah ʿalā al-naṣṣ) amounts to abrogation.',
    rulings: [
      'Qiyās is a binding proof where no text or ijmāʿ exists; istiḥsān is a form of ijtihād under this permission.',
      'For a judge, being a mujtahid is a condition of preference (awlawiyyah), not of validity: a muqallid may be appointed and judges by the fatwā of others (al-Hidāyah).',
      'A report from a narrator not known for fiqh may be set aside if it contradicts qiyās in every respect — a position associated with ʿĪsā ibn Abān and taught in Uṣūl al-Shāshī.',
    ],
    references: ['Uṣūl al-Shāshī — Baḥth al-Qiyās', 'al-Hidāyah, Kitāb Adab al-Qāḍī'],
  },
  shafiiRuling: {
    summary: 'Qiyās is valid; for al-Shāfiʿī, ijtihād and qiyās are two names for one thing. Istiḥsān is rejected.',
    reading:
      'In al-Risālah, al-Shāfiʿī defines ijtihād as qiyās on the texts. Reasoning not anchored in a text — istiḥsān — he rejects: “whoever deems good (istaḥsana) has legislated.”',
    rulings: [
      'A judge must in principle be a mujtahid; later Shāfiʿīs allowed a muqallid out of necessity.',
      'An authentic solitary report takes precedence over qiyās whatever the narrator’s fiqh.',
    ],
    references: ['al-Shāfiʿī, al-Risālah', 'al-Shāfiʿī, Ibṭāl al-Istiḥsān'],
  },
  otherMadhhabs: [
    {
      school: 'Mālikī',
      summary: 'Accept qiyās, and add the practice of the people of Madinah (ʿamal ahl al-Madīnah) and public interest (al-maṣlaḥah al-mursalah) as sources.',
      rulings: ['A judge should be a mujtahid where one can be found.'],
    },
    {
      school: 'Ḥanbalī',
      summary: 'Accept qiyās but use it only when needed.',
      rulings: [
        'Imām Aḥmad preferred a weak (ḍaʿīf) hadith and the statements of the Companions over qiyās, turning to qiyās out of necessity.',
      ],
    },
    {
      school: 'Salafī / Ahl al-Ḥadīth',
      summary: 'Generally grade this hadith weak on its chain, while still accepting qiyās with its conditions.',
      rulings: [
        'Al-Albānī graded it munkar (Silsilat al-Aḥādīth al-Ḍaʿīfah). They warn against giving raʾy precedence over an authentic hadith and against blind taqlīd.',
      ],
    },
    {
      school: 'Ẓāhirī',
      summary: 'Reject qiyās altogether, and reject this hadith as unsound.',
      rulings: ['Ibn Ḥazm argued that the texts cover every case, either explicitly or by their apparent meaning.'],
    },
  ],
  examPaper: [
    {
      id: 'h2-p1',
      kind: 'narration',
      prompt: 'Name the narrator of this ḥadīth and its sources, and comment on its chain.',
      modelAnswer: [
        'Narrator: Muʿādh ibn Jabal.',
        'Sources: al-Tirmidhī, Abū Dāwūd and al-Dārimī.',
        'Chain: via al-Ḥārith ibn ʿAmr from unnamed “companions of Muʿādh from Ḥimṣ”. Al-Tirmidhī said its chain is not connected in his view.',
        'Many jurists accepted it through talaqqī bi-l-qabūl; al-Albānī graded it munkar.',
      ],
      criteria: [
        { id: 'c1', text: 'Narrator: Muʿādh ibn Jabal.', marks: 1 },
        { id: 'c2', text: 'Sources: al-Tirmidhī, Abū Dāwūd, al-Dārimī.', marks: 1 },
        { id: 'c3', text: 'Weakness: unnamed companions of Muʿādh from Ḥimṣ.', marks: 1 },
        { id: 'c4', text: 'Acceptance by the jurists (talaqqī bi-l-qabūl).', marks: 1 },
      ],
    },
    {
      id: 'h2-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: [
        'When the Messenger of Allah ﷺ sent Muʿādh to Yemen he asked, “How will you judge when a case comes before you?” He said, “I will judge by the Book of Allah.” He asked, “And if you do not find it in the Book of Allah?” He said, “Then by the Sunnah of the Messenger of Allah ﷺ.” He asked, “And if you do not find it in the Sunnah of the Messenger of Allah ﷺ?” He said, “I will exert my own judgement and spare no effort.” The Messenger of Allah ﷺ struck him on the chest and said, “Praise be to Allah, who has guided the messenger of the Messenger of Allah to what pleases the Messenger of Allah.”',
      ],
      criteria: [
        { id: 'c1', text: 'عَرَضَ لَكَ قَضَاءٌ as “a case comes before you” (not “a decree”).', marks: 2 },
        { id: 'c2', text: 'أَجْتَهِدُ رَأْيِي وَلَا آلُو: “exert my judgement and spare no effort / not fall short”.', marks: 3 },
        { id: 'c3', text: 'فَضَرَبَ … فِي صَدْرِهِ: “struck him on the chest”.', marks: 2 },
        { id: 'c4', text: 'رَسُولَ رَسُولِ اللَّهِ distinguished: Muʿādh as envoy of the Messenger.', marks: 3 },
      ],
    },
    {
      id: 'h2-p3',
      kind: 'fiqh',
      prompt: 'Extract the rulings related to judgeship (qaḍāʾ) and the sources of law from this ḥadīth.',
      modelAnswer: [
        'A judge rules first by the Book, then the Sunnah, then reasoned ijtihād — a fixed order of evidences.',
        'Ijtihād by raʾy (qiyās) is legitimate where no text is found.',
        'A judge must know the Book and the Sunnah and be capable of ijtihād; the ruler may test a judge before appointing him.',
        'Ijmāʿ is absent because it only becomes a proof after the Prophet’s ﷺ death.',
      ],
      criteria: [
        { id: 'c1', text: 'Order of sources: Kitāb → Sunnah → ijtihād.', marks: 3 },
        { id: 'c2', text: 'Legitimacy of qiyās / raʾy where there is no text.', marks: 3 },
        { id: 'c3', text: 'Qualifications of a judge, and testing him before appointment.', marks: 2 },
        { id: 'c4', text: 'Why ijmāʿ is not mentioned.', marks: 2 },
      ],
    },
    {
      id: 'h2-p4',
      kind: 'comparative',
      prompt: 'State the Ḥanafī position on qiyās, istiḥsān and the appointment of a non-mujtahid judge as derived from this ḥadīth, and compare it with the Shāfiʿī madhhab.',
      modelAnswer: [
        'Ḥanafīs accept the ḥadīth despite the weakness in its chain, because the ummah received it with acceptance (talaqqī bi-l-qabūl), and take it as proof for qiyās.',
        'Ḥanafī: istiḥsān is a valid form of ijtihād. Shāfiʿī: istiḥsān is rejected — “whoever deems good has legislated”.',
        'Al-Shāfiʿī (al-Risālah): ijtihād and qiyās are one thing; reasoning must be anchored in a text.',
        'Judge: Ḥanafī — ijtihād is a condition of preference (awlawiyyah), so a muqallid may be appointed. Shāfiʿī — the judge must in principle be a mujtahid; later scholars allowed a muqallid out of necessity.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī acceptance via talaqqī bi-l-qabūl despite the chain.', marks: 3 },
        { id: 'c2', text: 'Istiḥsān: valid for Ḥanafīs, rejected by al-Shāfiʿī (with his statement).', marks: 4 },
        { id: 'c3', text: 'Shāfiʿī equation of ijtihād with qiyās (al-Risālah).', marks: 4 },
        { id: 'c4', text: 'Non-mujtahid judge: Ḥanafī condition of preference vs Shāfiʿī condition in principle.', marks: 4 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h2-t1',
      chunks: [
        { id: 'a', arabic: 'كَيْفَ تَقْضِي', english: 'How will you judge' },
        { id: 'b', arabic: 'إِذَا', english: 'when' },
        { id: 'c', arabic: 'عَرَضَ لَكَ', english: 'comes before you' },
        { id: 'd', arabic: 'قَضَاءٌ', english: 'a case' },
      ],
      englishOrder: ['a', 'b', 'd', 'c'],
      decoys: ['a decree', 'appears to you'],
      note: 'قَضَاءٌ is the fāʿil of عَرَضَ and follows it in Arabic; English puts the subject first.',
    },
    {
      id: 'h2-t2',
      chunks: [
        { id: 'a', arabic: 'أَجْتَهِدُ', english: 'I will exert' },
        { id: 'b', arabic: 'رَأْيِي', english: 'my own judgement' },
        { id: 'c', arabic: 'وَلَا آلُو', english: 'and spare no effort' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['my own desire', 'and not return'],
      note: 'رَأْي here is reasoned judgement, not personal whim — hence the decoy.',
    },
    {
      id: 'h2-t3',
      chunks: [
        { id: 'a', arabic: 'فَضَرَبَ', english: 'struck' },
        { id: 'b', arabic: 'رَسُولُ اللَّهِ', english: 'So the Messenger of Allah' },
        { id: 'c', arabic: 'صَلَّى اللَّهُ تَعَالَى عَلَيْهِ وَسَلَّمَ', english: 'ﷺ' },
        { id: 'd', arabic: 'فِي صَدْرِهِ', english: 'him on the chest' },
      ],
      englishOrder: ['b', 'c', 'a', 'd'],
      decoys: ['patted', 'on his shoulder'],
      note: 'Verb–subject in Arabic becomes subject–verb in English; فِي صَدْرِهِ supplies both “him” and “on the chest”.',
    },
    {
      id: 'h2-t4',
      chunks: [
        { id: 'a', arabic: 'لِمَا', english: 'to what' },
        { id: 'b', arabic: 'يَرْضَى', english: 'is pleased' },
        { id: 'c', arabic: 'بِهِ', english: 'with' },
        { id: 'd', arabic: 'رَسُولُ اللَّهِ', english: 'the Messenger of Allah' },
      ],
      englishOrder: ['a', 'd', 'b', 'c'],
      decoys: ['is angered', 'the Prophet'],
      note: 'رَسُولُ اللَّهِ is the fāʿil of يَرْضَى, after the verb and its prepositional phrase; English brings the subject forward and leaves “with” at the end.',
    },
  ],
};

/* ----------------------------- Export ----------------------------------- */

/** Add new batches here, in order. Nothing else needs to change. */
export const hadiths: Hadith[] = [
  hadith1,
  hadith2,
  // Batch 2 — prayer times, combining, wuḍūʾ
  hadith3,
  hadith4,
  hadith5,
  hadith6,
  hadith7,
  hadith8,
  hadith9,
  hadith10,
  hadith11,
  hadith12,
  // Batch 3 — wuḍūʾ, tayammum, adhān, opening the prayer, recitation
  hadith13,
  hadith14,
  hadith15,
  hadith16,
  hadith17,
  hadith18,
  hadith19,
  hadith20,
  hadith21,
  hadith22,
  // Batch 4 — āmīn, raising the hands, rukūʿ to sajdah, sitting and tashahhud
  hadith23,
  hadith24,
  hadith25,
  hadith26,
  hadith27,
  hadith28,
  hadith29,
  hadith30,
  hadith31,
  hadith32,
  // Batch 5 — sahw, duʿāʾ and dhikr after the prayer, the imām, ishrāq, fiqh
  hadith33,
  hadith34,
  hadith35,
  hadith36,
  hadith37,
  hadith38,
  hadith39,
  hadith40,
];

export const COLLECTION = {
  titleArabic: 'الْأَرْبَعُونَ الْحَنَفِيَّةُ',
  titleEnglish: 'al-Arbaʿūn al-Ḥanafiyyah',
  plannedTotal: 40,
} as const;
