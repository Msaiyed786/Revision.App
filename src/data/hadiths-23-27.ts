/* ==========================================================================
   al-Arbaʿūn al-Ḥanafiyyah — Ḥadīths 23–27 (āmīn in a lowered voice, raising
   the hands, the follower's words after rukūʿ, going down into sajdah)
   Same shape as Ḥadīths 1–2 in ./hadiths.ts; listed there in the export.
   Source: Arbaʿūn Ḥanafiyyah (Koṭalwī), English translation, with notes.
   Ḥarakāt added; other-madhhab positions from the standard works.
   ========================================================================== */
import type { Hadith } from './hadiths';

const SAW = 'صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ';

export const hadith23: Hadith = {
  id: 23,
  number: 23,
  slug: 'h23',
  title: 'Āmīn in a lowered voice — Wāʾil ibn Ḥujr',
  titleArabic: 'وَأَخْفَى بِهَا صَوْتَهُ',
  topic: 'Saying āmīn quietly',
  keywords: ['Āmīn (آمين)', 'Ikhfāʾ (إخفاء)', 'Saktatān (سكتتان)', 'Tadlīs (تدليس)'],
  arabic: `عَنْ وَائِلِ بْنِ حُجْرٍ رَضِيَ اللَّهُ تَعَالَى عَنْهُ أَنَّهُ صَلَّى مَعَ رَسُولِ اللَّهِ ${SAW}، فَلَمَّا بَلَغَ ﴿غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ﴾ قَالَ: «آمِينَ»، وَأَخْفَى بِهَا صَوْتَهُ`,
  translation:
    'Wāʾil ibn Ḥujr (may Allah be pleased with him) prayed with the Messenger of Allah ﷺ. When he reached “not of those who have earned anger, nor of those who are astray”, he said “Āmīn”, and lowered his voice with it.',
  narratorAndSource: {
    narratorArabic: 'وَائِلُ بْنُ حُجْرٍ',
    narratorEnglish: 'Wāʾil ibn Ḥujr',
    sourceArabic: 'رَوَاهُ الْحَاكِمُ وَالطَّبَرَانِيُّ وَالدَّارَقُطْنِيُّ وَأَبُو يَعْلَى وَأَحْمَدُ',
    sourceEnglish: 'al-Ḥākim, al-Ṭabarānī, al-Dāraquṭnī, Abū Yaʿlā and Aḥmad',
    grading: 'Its chain is ṣaḥīḥ (per the notes). It is Shuʿbah’s wording; Sufyān narrates «وَمَدَّ بِهَا صَوْتَهُ».',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'This ḥadīth is the source for saying āmīn quietly: the Prophet ﷺ said āmīn after «وَلَا الضَّالِّينَ» and lowered his voice with it.',
        'It is the Ḥanafī evidence behind Ḥadīth 22, where the followers are told to say āmīn when the imām reaches «وَلَا الضَّالِّينَ».',
      ],
    },
    {
      heading: 'Supporting reports (from the notes)',
      points: [
        'Samurah ibn Jundub would pause twice when leading the prayer: at the opening and after «وَلَا الضَّالِّينَ». When people objected they wrote to Ubayy ibn Kaʿb, who said Samurah was right (al-Dāraquṭnī, Aḥmad — ṣaḥīḥ chain).',
        'In Abū Dāwūd, Samurah traces both pauses (saktatān) to the Prophet ﷺ. The first pause is for the thanāʾ; so the second is for āmīn — said silently. Āthār al-Sunan calls the chain ṣāliḥ.',
        'al-Ṭaḥāwī from Abū Wāʾil: ʿUmar and ʿAlī did not say the basmalah, the taʿawwudh or āmīn aloud. al-Ṭabarānī (al-Kabīr): the same from ʿAlī and Ibn Masʿūd. al-Jawhar al-Naqī cites it from Ibn Jarīr for ʿUmar and ʿAlī.',
      ],
    },
    {
      heading: 'The objection: “Shuʿbah made three mistakes”',
      points: [
        '(1) He called the narrator “Ḥujr Abū al-ʿAnbas”, but he is “Ḥujr ibn ʿAnbas, Abū al-Sakan”. (2) He added ʿAlqamah ibn Wāʾil to the chain. (3) He said «خَفَضَ بِهَا صَوْتَهُ» where it should be «مَدَّ بِهَا صَوْتَهُ».',
        'Also objected: ʿAlqamah did not hear from his father; he was born after his father died.',
      ],
    },
    {
      heading: 'The answers',
      points: [
        '(1) One man may have two kunyahs. Ibn Ḥibbān (al-Thiqāt): «حُجْرُ بْنُ عَنْبَسٍ أَبُو السَّكَنِ الْكُوفِيُّ، وَهُوَ الَّذِي يُقَالُ لَهُ حُجْرٌ أَبُو الْعَنْبَسِ». Abū Dāwūd, al-Bayhaqī and al-Dāraquṭnī (from Wakīʿ and al-Muḥāribī, from al-Thawrī) give the same kunyah. Shuʿbah is not alone in it.',
        '(2) Aḥmad narrates: «عَنْ حُجْرٍ أَبِي الْعَنْبَسِ قَالَ: سَمِعْتُ عَلْقَمَةَ بْنَ وَائِلٍ يُحَدِّثُ عَنْ وَائِلٍ، وَسَمِعْتُ مِنْ وَائِلٍ» — Ḥujr heard it from both, so he sometimes named ʿAlqamah and sometimes left him out. ʿAlqamah hearing from his father was shown in Ḥadīth 17.',
        '(3) Shuʿbah’s wording is preferred: he detested tadlīs («لَأَنْ أَخِرَّ مِنَ السَّمَاءِ فَأَتَقَطَّعَ أَحَبُّ إِلَيَّ مِنْ أَنْ أُدَلِّسَ» — Tadhkirat al-Ḥuffāẓ), while there is suspicion of tadlīs in Sufyān’s narration.',
        'Āmīn is a duʿāʾ, and the root rule in duʿāʾ is quietness: «ادْعُوا رَبَّكُمْ تَضَرُّعًا وَخُفْيَةً» (al-Aʿrāf 7:55). Most of the Ṣaḥābah and Tābiʿūn said it quietly (al-Jawhar al-Naqī).',
        '«مَدَّ بِهَا صَوْتَهُ» can mean he lengthened the word (āmīn, not amin). Where it was audible — «حَتَّى سَمِعَ مَنْ يَلِيهِ مِنَ الصَّفِّ الْأَوَّلِ» — it reached only the first row, for teaching.',
        'No report establishes that the followers behind the Prophet ﷺ said āmīn aloud.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Āmīn is sunnah and is said quietly by the imām, the follower and one praying alone.',
    reading: 'Wāʾil: «وَأَخْفَى بِهَا صَوْتَهُ»; Samurah’s two pauses; the practice of ʿUmar, ʿAlī and Ibn Masʿūd; duʿāʾ is quiet (7:55).',
    rulings: [
      'Say āmīn quietly after «وَلَا الضَّالِّينَ» in every prayer.',
      'Where the Prophet ﷺ was heard, it was to teach, and only the first row heard it.',
    ],
    references: ['al-Hidāyah, Bāb Ṣifat al-Ṣalāh', 'Sharḥ Maʿānī al-Āthār (al-Ṭaḥāwī)', 'Āthār al-Sunan (al-Nīmawī)', 'al-Jawhar al-Naqī'],
  },
  shafiiRuling: {
    summary: 'In the loud prayers the imām and the followers say āmīn aloud.',
    reading:
      'They prefer Sufyān’s wording «وَرَفَعَ بِهَا صَوْتَهُ» (Abū Dāwūd, al-Tirmidhī). Al-Bukhārī and others judged Shuʿbah to have erred in this narration, and al-Tirmidhī preferred Sufyān’s.',
    rulings: ['In quiet prayers it is said quietly.'],
    references: ['Sunan al-Tirmidhī, Bāb mā jāʾa fī al-taʾmīn', 'al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'Āmīn is said quietly.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'Aloud in the loud prayers.', rulings: [] },
    { school: 'Salafī / Ahl al-Ḥadīth', summary: 'Aloud, including the followers.', rulings: ['The notes reply: no report shows the followers behind the Prophet ﷺ saying it aloud.'] },
  ],
  examPaper: [
    {
      id: 'h23-p1',
      kind: 'narration',
      prompt: 'Name the narrator of this ḥadīth, two of its sources, the narrator who transmits «أَخْفَى» and the one who transmits «مَدَّ».',
      modelAnswer: [
        'Narrator: Wāʾil ibn Ḥujr.',
        'Sources: al-Ḥākim, al-Ṭabarānī, al-Dāraquṭnī, Abū Yaʿlā, Aḥmad.',
        '«خَفَضَ / أَخْفَى بِهَا صَوْتَهُ»: Shuʿbah.',
        '«مَدَّ بِهَا صَوْتَهُ»: Sufyān al-Thawrī.',
      ],
      criteria: [
        { id: 'c1', text: 'Wāʾil ibn Ḥujr.', marks: 1 },
        { id: 'c2', text: 'Two sources.', marks: 1 },
        { id: 'c3', text: 'Shuʿbah.', marks: 1 },
        { id: 'c4', text: 'Sufyān.', marks: 1 },
      ],
    },
    {
      id: 'h23-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: [
        'Wāʾil ibn Ḥujr prayed with the Messenger of Allah ﷺ. When he reached “not of those who have earned anger, nor of those who are astray”, he said “Āmīn”, and lowered his voice with it.',
      ],
      criteria: [
        { id: 'c1', text: 'صَلَّى مَعَ: “prayed with”.', marks: 2 },
        { id: 'c2', text: 'فَلَمَّا بَلَغَ: “when he reached”.', marks: 2 },
        { id: 'c3', text: 'The āyah rendered accurately.', marks: 3 },
        { id: 'c4', text: 'أَخْفَى بِهَا صَوْتَهُ: “lowered his voice with it”.', marks: 3 },
      ],
    },
    {
      id: 'h23-p3',
      kind: 'fiqh',
      prompt: 'Give the objections against Shuʿbah’s narration of this ḥadīth and the Ḥanafī answers.',
      modelAnswer: [
        'Kunyah: Ḥujr has two kunyahs (Abū al-ʿAnbas and Abū al-Sakan) — Ibn Ḥibbān; others agree with Shuʿbah.',
        'ʿAlqamah: Ḥujr heard it from ʿAlqamah and from Wāʾil (Aḥmad’s Musnad); ʿAlqamah heard from his father.',
        '«خَفَضَ» vs «مَدَّ»: Shuʿbah is preferred — he detested tadlīs; Sufyān is suspected of it.',
        'Āmīn is duʿāʾ, which is quiet (7:55); «مَدَّ» can mean lengthening the word.',
      ],
      criteria: [
        { id: 'c1', text: 'Kunyah answered.', marks: 3 },
        { id: 'c2', text: 'ʿAlqamah answered.', marks: 3 },
        { id: 'c3', text: 'Tarjīḥ of Shuʿbah.', marks: 2 },
        { id: 'c4', text: '7:55 / meaning of «مَدَّ».', marks: 2 },
      ],
    },
    {
      id: 'h23-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī and Shāfiʿī positions on saying āmīn aloud, using the two wordings of Wāʾil’s ḥadīth and Samurah’s two pauses.',
      modelAnswer: [
        'Ḥanafī: quietly — Shuʿbah’s «أَخْفَى بِهَا صَوْتَهُ», Samurah’s second pause after «وَلَا الضَّالِّينَ», ʿUmar, ʿAlī, Ibn Masʿūd.',
        'Shāfiʿī: aloud in loud prayers — Sufyān’s «رَفَعَ / مَدَّ بِهَا صَوْتَهُ».',
        'Samurah: two pauses — the first for the thanāʾ, so the second is for a silent āmīn.',
        'Where heard, only the first row heard it, for teaching; the followers’ jahr is not proven.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī position and evidence.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī position and evidence.', marks: 4 },
        { id: 'c3', text: 'Samurah’s pauses explained.', marks: 4 },
        { id: 'c4', text: 'Teaching / first row.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h23-t1',
      chunks: [
        { id: 'a', arabic: 'أَنَّهُ صَلَّى', english: 'that he prayed' },
        { id: 'b', arabic: 'مَعَ رَسُولِ اللَّهِ', english: 'with the Messenger of Allah' },
      ],
      englishOrder: ['a', 'b'],
      decoys: ['behind', 'led'],
      note: 'مَعَ — he prayed in congregation with him.',
    },
    {
      id: 'h23-t2',
      chunks: [
        { id: 'a', arabic: 'فَلَمَّا', english: 'When' },
        { id: 'b', arabic: 'بَلَغَ', english: 'he reached' },
        { id: 'c', arabic: 'وَلَا الضَّالِّينَ', english: '“nor of those astray”' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['he began', 'he recited'],
      note: 'لَمَّا + past tense = “when”.',
    },
    {
      id: 'h23-t3',
      chunks: [
        { id: 'a', arabic: 'قَالَ', english: 'he said' },
        { id: 'b', arabic: 'آمِينَ', english: '“Āmīn”' },
        { id: 'c', arabic: 'وَأَخْفَى', english: 'and lowered' },
        { id: 'd', arabic: 'بِهَا', english: 'with it' },
        { id: 'e', arabic: 'صَوْتَهُ', english: 'his voice' },
      ],
      englishOrder: ['a', 'b', 'c', 'e', 'd'],
      decoys: ['raised', 'extended'],
      note: 'Arabic: verb, bi-phrase, object; English: verb, object, phrase.',
    },
    {
      id: 'h23-t4',
      chunks: [
        { id: 'a', arabic: 'ادْعُوا', english: 'Call upon' },
        { id: 'b', arabic: 'رَبَّكُمْ', english: 'your Lord' },
        { id: 'c', arabic: 'تَضَرُّعًا', english: 'humbly' },
        { id: 'd', arabic: 'وَخُفْيَةً', english: 'and secretly' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['loudly', 'together'],
      note: 'al-Aʿrāf 7:55 — the root rule in duʿāʾ is quietness.',
    },
  ],
};

export const hadith24: Hadith = {
  id: 24,
  number: 24,
  slug: 'h24',
  title: 'Like the tails of restive horses — be calm in prayer',
  titleArabic: 'اسْكُنُوا فِي الصَّلَاةِ',
  topic: 'Raising the hands at rukūʿ',
  keywords: ['Rafʿ al-Yadayn (رفع اليدين)', 'Sukūn fī al-Ṣalāh (سكون في الصلاة)', 'Naskh (نسخ)'],
  arabic: `عَنْ جَابِرِ بْنِ سَمُرَةَ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: خَرَجَ عَلَيْنَا رَسُولُ اللَّهِ ${SAW} فَقَالَ: «مَا لِي أَرَاكُمْ رَافِعِي أَيْدِيكُمْ كَأَنَّهَا أَذْنَابُ خَيْلٍ شُمْسٍ؟ اسْكُنُوا فِي الصَّلَاةِ»`,
  translation:
    'Jābir ibn Samurah (may Allah be pleased with him) said: The Messenger of Allah ﷺ came out to us and said, “Why do I see you raising your hands as though they were the tails of restive horses? Be calm in the prayer.”',
  narratorAndSource: {
    narratorArabic: 'جَابِرُ بْنُ سَمُرَةَ',
    narratorEnglish: 'Jābir ibn Samurah',
    sourceArabic: 'رَوَاهُ مُسْلِمٌ',
    sourceEnglish: 'Muslim',
    grading: 'Ṣaḥīḥ (Muslim).',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'The Prophet ﷺ saw the Companions raising their hands in prayer, disapproved of it and ordered calm. So raising the hands (at rukūʿ and rising from it) is not sunnah; it was abrogated (mansūkh).',
        'خَيْلٌ شُمْسٌ: restive horses that will not stay still and keep flicking their tails.',
      ],
    },
    {
      heading: '“It was about gesturing at the salām” — the reply',
      points: [
        'The prohibition of gesturing with the hands at the salām is a different ḥadīth. Its words are «إِيمَاءٌ بِالْيَدَيْنِ» — «تُومِئُونَ» or «تُشِيرُونَ» (you gesture / point) — and this ḥadīth says «رَافِعِي أَيْدِيكُمْ».',
        'This ḥadīth says «اسْكُنُوا فِي الصَّلَاةِ»: the raising was inside the prayer. The salām is not inside the prayer, and those words are not in the other ḥadīth.',
        'Here there is no mention of praying with the Prophet ﷺ — “he came out to us”; in the other ḥadīth they were praying behind him.',
        'Treating two different narrations as one, despite these differences, is wishful thinking.',
      ],
    },
    {
      heading: 'Objection: then the raising in ʿĪd and Witr must go too',
      points: [
        'ʿĪd and Witr have their own particulars: ʿĪd needs a town and is prayed outside it; Witr is odd and has the qunūt. Their raising of the hands is one of those particulars.',
        'The prayer in this ḥadīth was not ʿĪd — he ﷺ would have been leading it. Nor Witr — it was not his habit or theirs to pray Witr in congregation in the masjid; they prayed it alone at home.',
        'So what was abrogated was «رَفْعُ الْيَدَيْنِ عِنْدَ الرُّكُوعِ وَالرَّفْعِ مِنْهُ».',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'The hands are raised only for the opening takbīr; raising them at rukūʿ and on rising from it is not sunnah.',
    reading: '«اسْكُنُوا فِي الصَّلَاةِ» forbids movement of the hands inside the prayer; the raising at rukūʿ is abrogated. ʿĪd and Witr takbīrs are exceptions with their own evidence.',
    rulings: [
      'Raise the hands for the takbīr al-taḥrīmah only (Ḥadīth 16).',
      'Also raised: the extra ʿĪd takbīrs and the takbīr before the Witr qunūt.',
    ],
    references: ['al-Hidāyah, Bāb Ṣifat al-Ṣalāh', 'Sharḥ Maʿānī al-Āthār (al-Ṭaḥāwī)', 'Ḥadīth 25 (Ibn Masʿūd)'],
  },
  shafiiRuling: {
    summary: 'Raise the hands at the opening takbīr, on going into rukūʿ, on rising from it, and on standing from the first tashahhud.',
    reading:
      'Ibn ʿUmar: the Prophet ﷺ raised his hands at the opening, at rukūʿ and on rising from it (al-Bukhārī, Muslim). They read Jābir’s ḥadīth as being about gesturing at the salām, since Muslim narrates from Jābir: «عَلَامَ تُومِئُونَ بِأَيْدِيكُمْ كَأَنَّهَا أَذْنَابُ خَيْلٍ شُمْسٍ».',
    rulings: [],
    references: ['al-Nawawī, Sharḥ Ṣaḥīḥ Muslim', 'al-Bukhārī, Juzʾ Rafʿ al-Yadayn'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'The well-known position (Ibn al-Qāsim’s narration from Mālik) is raising only at the opening, as with the Ḥanafīs.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'Raise at the opening, at rukūʿ and on rising from it.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h24-p1',
      kind: 'narration',
      prompt: 'Name the narrator and source of this ḥadīth, its grading, and the meaning of «خَيْلٌ شُمْسٌ».',
      modelAnswer: ['Narrator: Jābir ibn Samurah.', 'Source: Muslim.', 'Ṣaḥīḥ.', 'Restive horses that do not keep still.'],
      criteria: [
        { id: 'c1', text: 'Jābir ibn Samurah.', marks: 1 },
        { id: 'c2', text: 'Muslim.', marks: 1 },
        { id: 'c3', text: 'Ṣaḥīḥ.', marks: 1 },
        { id: 'c4', text: 'Meaning of شُمْسٌ.', marks: 1 },
      ],
    },
    {
      id: 'h24-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: [
        'The Messenger of Allah ﷺ came out to us and said, “Why do I see you raising your hands as though they were the tails of restive horses? Be calm in the prayer.”',
      ],
      criteria: [
        { id: 'c1', text: 'خَرَجَ عَلَيْنَا: “came out to us”.', marks: 2 },
        { id: 'c2', text: 'مَا لِي أَرَاكُمْ: “why do I see you”.', marks: 2 },
        { id: 'c3', text: 'رَافِعِي أَيْدِيكُمْ كَأَنَّهَا أَذْنَابُ خَيْلٍ شُمْسٍ rendered.', marks: 3 },
        { id: 'c4', text: 'اسْكُنُوا فِي الصَّلَاةِ: “be calm in the prayer”.', marks: 3 },
      ],
    },
    {
      id: 'h24-p3',
      kind: 'fiqh',
      prompt: 'Show that this ḥadīth is not about gesturing at the salām, and answer the objection from the ʿĪd and Witr prayers.',
      modelAnswer: [
        'Different wording: «رَافِعِي أَيْدِيكُمْ» here; «تُومِئُونَ / تُشِيرُونَ» there.',
        '«اسْكُنُوا فِي الصَّلَاةِ»: inside the prayer — the salām is not; there was no praying with him here, unlike the other ḥadīth.',
        'ʿĪd and Witr have particulars of their own; the raising there is one of them.',
        'This prayer was neither ʿĪd (he would have led it) nor Witr (prayed alone at home).',
      ],
      criteria: [
        { id: 'c1', text: 'Difference in wording.', marks: 3 },
        { id: 'c2', text: 'Inside the prayer / not with him.', marks: 3 },
        { id: 'c3', text: 'ʿĪd and Witr particulars.', marks: 2 },
        { id: 'c4', text: 'Not ʿĪd, not Witr.', marks: 2 },
      ],
    },
    {
      id: 'h24-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī and Shāfiʿī positions on raising the hands at rukūʿ, with each side’s reading of Jābir’s ḥadīth.',
      modelAnswer: [
        'Ḥanafī (and Mālik in the famous narration): only at the opening; the rest abrogated — «اسْكُنُوا فِي الصَّلَاةِ».',
        'Shāfiʿī / Ḥanbalī: also at rukūʿ and rising — Ibn ʿUmar (al-Bukhārī, Muslim).',
        'Shāfiʿī reading: Jābir’s ḥadīth is the salām-gesture ḥadīth («تُومِئُونَ»).',
        'Ḥanafī reply: two separate ḥadīths — different words, «فِي الصَّلَاةِ», and different setting.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī position and proof.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī position and proof.', marks: 4 },
        { id: 'c3', text: 'Shāfiʿī reading.', marks: 3 },
        { id: 'c4', text: 'Ḥanafī reply.', marks: 4 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h24-t1',
      chunks: [
        { id: 'a', arabic: 'خَرَجَ', english: 'came out' },
        { id: 'b', arabic: 'عَلَيْنَا', english: 'to us' },
        { id: 'c', arabic: 'رَسُولُ اللَّهِ', english: 'The Messenger of Allah' },
      ],
      englishOrder: ['c', 'a', 'b'],
      decoys: ['prayed with us', 'from us'],
      note: 'Verb before subject in Arabic.',
    },
    {
      id: 'h24-t2',
      chunks: [
        { id: 'a', arabic: 'مَا لِي', english: 'Why do I' },
        { id: 'b', arabic: 'أَرَاكُمْ', english: 'see you' },
        { id: 'c', arabic: 'رَافِعِي أَيْدِيكُمْ', english: 'raising your hands' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['pointing', 'folding your hands'],
      note: 'رَافِعِي: the nūn of رَافِعِينَ drops in iḍāfah.',
    },
    {
      id: 'h24-t3',
      chunks: [
        { id: 'a', arabic: 'كَأَنَّهَا', english: 'as though they were' },
        { id: 'b', arabic: 'أَذْنَابُ', english: 'the tails of' },
        { id: 'c', arabic: 'خَيْلٍ شُمْسٍ', english: 'restive horses' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['the manes of', 'tame camels'],
      note: 'شُمْسٌ, plural of شَمُوسٌ: a horse that will not stay still.',
    },
    {
      id: 'h24-t4',
      chunks: [
        { id: 'a', arabic: 'اسْكُنُوا', english: 'Be calm' },
        { id: 'b', arabic: 'فِي الصَّلَاةِ', english: 'in the prayer' },
      ],
      englishOrder: ['a', 'b'],
      decoys: ['after the salām', 'be silent'],
      note: '«فِي الصَّلَاةِ» — the raising was inside the prayer, not at the salām.',
    },
  ],
};

export const hadith25: Hadith = {
  id: 25,
  number: 25,
  slug: 'h25',
  title: 'Ibn Masʿūd raised his hands only once',
  titleArabic: 'فَلَمْ يَرْفَعْ يَدَيْهِ إِلَّا مَرَّةً',
  topic: 'Leaving rafʿ al-yadayn after the opening',
  keywords: ['Rafʿ al-Yadayn (رفع اليدين)', 'Tark Rafʿ al-Yadayn (ترك رفع اليدين)', 'Thiqah (ثقة)'],
  arabic: `عَنْ عَلْقَمَةَ قَالَ: قَالَ عَبْدُ اللَّهِ بْنُ مَسْعُودٍ رَضِيَ اللَّهُ تَعَالَى عَنْهُ: «أَلَا أُصَلِّي بِكُمْ صَلَاةَ رَسُولِ اللَّهِ ${SAW}؟» فَصَلَّى فَلَمْ يَرْفَعْ يَدَيْهِ إِلَّا مَرَّةً`,
  translation:
    'ʿAlqamah said: ʿAbd Allāh ibn Masʿūd (may Allah be pleased with him) said, “Shall I not pray for you the prayer of the Messenger of Allah ﷺ?” Then he prayed, and did not raise his hands except once.',
  narratorAndSource: {
    narratorArabic: 'عَبْدُ اللَّهِ بْنُ مَسْعُودٍ (عَنْ عَلْقَمَةَ)',
    narratorEnglish: 'ʿAbd Allāh ibn Masʿūd, from ʿAlqamah',
    sourceArabic: 'رَوَاهُ أَبُو دَاوُدَ وَالتِّرْمِذِيُّ وَالنَّسَائِيُّ',
    sourceEnglish: 'Abū Dāwūd, al-Tirmidhī and al-Nasāʾī',
    grading: 'Ḥasan (al-Tirmidhī); Ibn Ḥazm called it ṣaḥīḥ. All its narrators are reliable.',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'Ibn Masʿūd, demonstrating the Prophet’s ﷺ prayer, raised his hands once only — at the takbīr al-taḥrīmah.',
        'al-Tirmidhī: many of the Ṣaḥābah and Tābiʿūn act on it; it is the position of Sufyān al-Thawrī and the people of Kūfah.',
      ],
    },
    {
      heading: 'The chain',
      points: [
        'Some discussed ʿĀṣim ibn Kulayb, but he is reliable (thiqah): al-Nasāʾī and Yaḥyā ibn Maʿīn called him thiqah, Muslim narrates from him in the Ṣaḥīḥ, Ibn Ḥibbān lists him among the reliable, Abū Ḥātim called him ṣāliḥ.',
        'Details: Tarwīḥ al-ʿAynayn (ʿAllāmah Fayḍpūrī).',
      ],
    },
    {
      heading: 'The four caliphs and the Companions',
      points: [
        'al-Ṭaḥāwī (ṣaḥīḥ chain): ʿUmar raised his hands only at the takbīr al-taḥrīmah.',
        'al-Ṭaḥāwī and Ibn Abī Shaybah (ṣaḥīḥ chain): ʿAlī raised at the first takbīr and not again. Ibn Masʿūd likewise did not raise.',
        'Rafʿ al-yadayn at rukūʿ is not proven from the four caliphs with a ṣaḥīḥ chain. Had it been sunnah, they would surely have done it.',
      ],
    },
    {
      heading: '“He used to pray…” — the Umāmah argument',
      points: [
        'al-Bukhārī: «كَانَ رَسُولُ اللَّهِ ﷺ يُصَلِّي وَهُوَ حَامِلٌ أُمَامَةَ» — he used to pray carrying his granddaughter Umāmah. The rafʿ ḥadīth also says «كَانَ يُصَلِّي».',
        'If «كَانَ» makes rafʿ sunnah in every prayer, carrying a girl should be sunnah in every prayer too.',
        'Yet for rafʿ a report of leaving it exists; for carrying a girl, no report says he did not carry one in a certain prayer. “Whatever your answer is, that is our answer.”',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Raise the hands only for the opening takbīr; leaving rafʿ at rukūʿ is the sunnah followed by Ibn Masʿūd, ʿUmar, ʿAlī and the people of Kūfah.',
    reading: 'Ibn Masʿūd’s demonstration «فَلَمْ يَرْفَعْ يَدَيْهِ إِلَّا مَرَّةً», the practice of the caliphs, and Jābir’s ḥadīth (24).',
    rulings: [
      'Rafʿ at rukūʿ, on rising and at the third rakʿah is not sunnah.',
      'It does not invalidate the prayer; the difference is over what is better.',
    ],
    references: ['al-Hidāyah, Bāb Ṣifat al-Ṣalāh', 'Sharḥ Maʿānī al-Āthār (al-Ṭaḥāwī)', 'Muṣannaf Ibn Abī Shaybah'],
  },
  shafiiRuling: {
    summary: 'Rafʿ at rukūʿ and on rising is sunnah.',
    reading:
      'Ibn ʿUmar’s ḥadīth (al-Bukhārī, Muslim) and many Companions’ reports. Some critics (Ibn al-Mubārak: «لَمْ يَثْبُتْ حَدِيثُ ابْنِ مَسْعُودٍ», and Abū Dāwūd) questioned the wording of Ibn Masʿūd’s ḥadīth; others reply that a report affirming an act is preferred over one denying it.',
    rulings: [],
    references: ['Sunan al-Tirmidhī, Bāb rafʿ al-yadayn', 'al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'The famous view: only at the opening.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'At the opening, at rukūʿ and on rising.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h25-p1',
      kind: 'narration',
      prompt: 'Name the narrator, who reports from him, the sources and al-Tirmidhī’s grading.',
      modelAnswer: ['Narrator: ʿAbd Allāh ibn Masʿūd.', 'From him: ʿAlqamah.', 'Sources: Abū Dāwūd, al-Tirmidhī, al-Nasāʾī.', 'al-Tirmidhī: ḥasan.'],
      criteria: [
        { id: 'c1', text: 'Ibn Masʿūd.', marks: 1 },
        { id: 'c2', text: 'ʿAlqamah.', marks: 1 },
        { id: 'c3', text: 'Sources.', marks: 1 },
        { id: 'c4', text: 'Ḥasan.', marks: 1 },
      ],
    },
    {
      id: 'h25-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: [
        '“Shall I not pray for you the prayer of the Messenger of Allah ﷺ?” Then he prayed, and did not raise his hands except once.',
      ],
      criteria: [
        { id: 'c1', text: 'أَلَا أُصَلِّي بِكُمْ: “shall I not pray for you / lead you in”.', marks: 2 },
        { id: 'c2', text: 'صَلَاةَ رَسُولِ اللَّهِ: “the prayer of the Messenger”.', marks: 2 },
        { id: 'c3', text: 'فَلَمْ يَرْفَعْ يَدَيْهِ: “did not raise his hands”.', marks: 3 },
        { id: 'c4', text: 'إِلَّا مَرَّةً: “except once”.', marks: 3 },
      ],
    },
    {
      id: 'h25-p3',
      kind: 'fiqh',
      prompt: 'Defend the chain of this ḥadīth and give the supporting reports from the caliphs.',
      modelAnswer: [
        'ʿĀṣim ibn Kulayb is thiqah: al-Nasāʾī, Ibn Maʿīn, Muslim, Ibn Ḥibbān, Abū Ḥātim.',
        'al-Tirmidhī: ḥasan; Ibn Ḥazm: ṣaḥīḥ.',
        'ʿUmar and ʿAlī raised only at the first takbīr (al-Ṭaḥāwī, Ibn Abī Shaybah).',
        'Not proven from the four caliphs; had it been sunnah they would have done it.',
      ],
      criteria: [
        { id: 'c1', text: 'ʿĀṣim defended.', marks: 3 },
        { id: 'c2', text: 'Gradings.', marks: 3 },
        { id: 'c3', text: 'ʿUmar and ʿAlī.', marks: 2 },
        { id: 'c4', text: 'Conclusion.', marks: 2 },
      ],
    },
    {
      id: 'h25-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī and Shāfiʿī positions on rafʿ al-yadayn, and explain the Umāmah argument.',
      modelAnswer: [
        'Ḥanafī: once only — Ibn Masʿūd, ʿUmar, ʿAlī, Jābir ibn Samurah (24).',
        'Shāfiʿī: also at rukūʿ and rising — Ibn ʿUmar; critics of Ibn Masʿūd’s wording.',
        'Umāmah: «كَانَ يُصَلِّي وَهُوَ حَامِلٌ أُمَامَةَ» uses the same «كَانَ»; it does not make carrying her sunnah in every prayer.',
        'So «كَانَ يَرْفَعُ» does not prove permanence — and leaving rafʿ is also reported.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī position and proofs.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī position and proofs.', marks: 4 },
        { id: 'c3', text: 'Umāmah argument.', marks: 4 },
        { id: 'c4', text: 'Conclusion.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h25-t1',
      chunks: [
        { id: 'a', arabic: 'أَلَا', english: 'Shall I not' },
        { id: 'b', arabic: 'أُصَلِّي بِكُمْ', english: 'pray for you' },
        { id: 'c', arabic: 'صَلَاةَ رَسُولِ اللَّهِ', english: 'the prayer of the Messenger of Allah' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['teach you', 'behind you'],
      note: 'أَلَا: an inviting question; صَلَّى بِـ: lead in prayer.',
    },
    {
      id: 'h25-t2',
      chunks: [
        { id: 'a', arabic: 'فَصَلَّى', english: 'Then he prayed' },
        { id: 'b', arabic: 'فَلَمْ يَرْفَعْ', english: 'and did not raise' },
        { id: 'c', arabic: 'يَدَيْهِ', english: 'his hands' },
        { id: 'd', arabic: 'إِلَّا مَرَّةً', english: 'except once' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['three times', 'at every takbīr'],
      note: 'The “once” is the takbīr al-taḥrīmah.',
    },
    {
      id: 'h25-t3',
      chunks: [
        { id: 'a', arabic: 'كَانَ', english: 'used to' },
        { id: 'b', arabic: 'يُصَلِّي', english: 'pray' },
        { id: 'c', arabic: 'وَهُوَ حَامِلٌ', english: 'while carrying' },
        { id: 'd', arabic: 'أُمَامَةَ', english: 'Umāmah' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['always', 'leading'],
      note: 'وَهُوَ — a ḥāl clause: “while he was…”.',
    },
    {
      id: 'h25-t4',
      chunks: [
        { id: 'a', arabic: 'لَا يَرْفَعُ', english: 'he would not raise (his hands)' },
        { id: 'b', arabic: 'إِلَّا', english: 'except' },
        { id: 'c', arabic: 'فِي التَّكْبِيرَةِ الْأُولَى', english: 'at the first takbīr' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['at rukūʿ', 'at the last takbīr'],
      note: 'The report of ʿAlī (al-Ṭaḥāwī, Ibn Abī Shaybah).',
    },
  ],
};

export const hadith26: Hadith = {
  id: 26,
  number: 26,
  slug: 'h26',
  title: 'The imām says “Samiʿa Allāhu…”, the follower “Rabbanā laka al-ḥamd”',
  titleArabic: 'فَقُولُوا: اللَّهُمَّ رَبَّنَا لَكَ الْحَمْدُ',
  topic: 'The words on rising from rukūʿ',
  keywords: ['Tasmīʿ (تسميع)', 'Taḥmīd (تحميد)', 'Qawmah (قومة)', 'Muqtadī (مقتدي)'],
  arabic: `عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ ${SAW}: «إِذَا قَالَ الْإِمَامُ: سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ، فَقُولُوا: اللَّهُمَّ رَبَّنَا لَكَ الْحَمْدُ، فَإِنَّهُ مَنْ وَافَقَ قَوْلُهُ قَوْلَ الْمَلَائِكَةِ غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ»`,
  translation:
    'Abū Hurayrah (may Allah be pleased with him) said: The Messenger of Allah ﷺ said, “When the imām says, ‘Allah hears the one who praises Him’, say, ‘O Allah, our Lord, to You belongs all praise’, for whoever’s saying coincides with the saying of the angels, his past sins are forgiven.”',
  narratorAndSource: {
    narratorArabic: 'أَبُو هُرَيْرَةَ',
    narratorEnglish: 'Abū Hurayrah',
    sourceArabic: 'مُتَّفَقٌ عَلَيْهِ',
    sourceEnglish: 'al-Bukhārī and Muslim',
    grading: 'Ṣaḥīḥ (agreed upon).',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'The words are divided: the imām says the tasmīʿ («سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ»); the follower says the taḥmīd («رَبَّنَا لَكَ الْحَمْدُ»).',
        'So the follower does not need to say «سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ» — it is the imām’s dhikr. Division (qismah) means each has his own part.',
      ],
    },
    {
      heading: 'Support from al-Shaʿbī',
      points: [
        'ʿĀmir al-Shaʿbī, who met 500 Companions: «لَا يَقُولُ الْقَوْمُ خَلْفَ الْإِمَامِ: سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ، وَلَكِنْ يَقُولُونَ: رَبَّنَا لَكَ الْحَمْدُ» (Abū Dāwūd).',
      ],
    },
    {
      heading: 'The longer supplications',
      points: [
        'The narrations with more than «رَبَّنَا لَكَ الْحَمْدُ» (e.g. «مِلْءَ السَّمَاوَاتِ وَمِلْءَ الْأَرْضِ…») apply either to a time before this ḥadīth, to one praying alone, or to voluntary prayers (taṭawwuʿ).',
      ],
    },
    {
      heading: 'Wordings of the taḥmīd',
      points: [
        'Four wordings are narrated: «رَبَّنَا لَكَ الْحَمْدُ», «رَبَّنَا وَلَكَ الْحَمْدُ», «اللَّهُمَّ رَبَّنَا لَكَ الْحَمْدُ», «اللَّهُمَّ رَبَّنَا وَلَكَ الْحَمْدُ». All are correct.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Abū Ḥanīfah: the imām says only the tasmīʿ and the follower only the taḥmīd; one praying alone says both.',
    reading: 'The ḥadīth divides the two between imām and follower, and division excludes sharing; al-Shaʿbī’s report confirms the follower’s part.',
    rulings: [
      'Follower: «رَبَّنَا لَكَ الْحَمْدُ» only.',
      'Imām: «سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ» — Abū Yūsuf and Muḥammad: he adds the taḥmīd quietly.',
      'One praying alone: both.',
    ],
    references: ['al-Hidāyah, Bāb Ṣifat al-Ṣalāh', 'Sunan Abī Dāwūd (al-Shaʿbī)'],
  },
  shafiiRuling: {
    summary: 'Imām, follower and one praying alone all say both the tasmīʿ and the taḥmīd.',
    reading: 'The Prophet ﷺ said both when leading (al-Bukhārī), and «صَلُّوا كَمَا رَأَيْتُمُونِي أُصَلِّي».',
    rulings: ['Recommended to add «مِلْءَ السَّمَاوَاتِ وَمِلْءَ الْأَرْضِ…».'],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'As Abū Ḥanīfah: the imām says the tasmīʿ, the follower the taḥmīd, the one alone both.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'The imām and one alone say both; the follower says the taḥmīd only.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h26-p1',
      kind: 'narration',
      prompt: 'Name the narrator and source of this ḥadīth, its grading, and the Tābiʿī whose words support the Ḥanafī reading.',
      modelAnswer: ['Narrator: Abū Hurayrah.', 'Source: al-Bukhārī and Muslim.', 'Ṣaḥīḥ.', 'ʿĀmir al-Shaʿbī (Abū Dāwūd).'],
      criteria: [
        { id: 'c1', text: 'Abū Hurayrah.', marks: 1 },
        { id: 'c2', text: 'Muttafaq ʿalayh.', marks: 1 },
        { id: 'c3', text: 'Ṣaḥīḥ.', marks: 1 },
        { id: 'c4', text: 'al-Shaʿbī.', marks: 1 },
      ],
    },
    {
      id: 'h26-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: [
        '“When the imām says, ‘Allah hears the one who praises Him’, say, ‘O Allah, our Lord, to You belongs all praise’, for whoever’s saying coincides with the saying of the angels, his past sins are forgiven.”',
      ],
      criteria: [
        { id: 'c1', text: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ: “Allah hears the one who praises Him”.', marks: 2 },
        { id: 'c2', text: 'اللَّهُمَّ رَبَّنَا لَكَ الْحَمْدُ rendered.', marks: 2 },
        { id: 'c3', text: 'مَنْ وَافَقَ قَوْلُهُ قَوْلَ الْمَلَائِكَةِ rendered.', marks: 3 },
        { id: 'c4', text: 'غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ rendered.', marks: 3 },
      ],
    },
    {
      id: 'h26-p3',
      kind: 'fiqh',
      prompt: 'What does the follower say on rising from rukūʿ according to the Ḥanafīs? Give the evidence and explain the longer supplications.',
      modelAnswer: [
        'Only «رَبَّنَا لَكَ الْحَمْدُ»; the tasmīʿ is the imām’s.',
        'The ḥadīth divides the words; division means each has his own part.',
        'al-Shaʿbī: the people behind the imām do not say the tasmīʿ.',
        'Longer supplications: before this ḥadīth, praying alone, or voluntary prayers.',
      ],
      criteria: [
        { id: 'c1', text: 'Ruling.', marks: 3 },
        { id: 'c2', text: 'Division argument.', marks: 3 },
        { id: 'c3', text: 'al-Shaʿbī.', marks: 2 },
        { id: 'c4', text: 'Longer supplications.', marks: 2 },
      ],
    },
    {
      id: 'h26-p4',
      kind: 'comparative',
      prompt: 'Compare what the imām and the follower say on rising from rukūʿ according to Abū Ḥanīfah, the Ṣāḥibayn and al-Shāfiʿī.',
      modelAnswer: [
        'Abū Ḥanīfah: imām tasmīʿ only; follower taḥmīd only; alone both.',
        'Ṣāḥibayn: the imām says both; the follower taḥmīd only.',
        'al-Shāfiʿī: everyone says both — he ﷺ said both, and «صَلُّوا كَمَا رَأَيْتُمُونِي أُصَلِّي».',
        'Ḥanafī reply: the ḥadīth assigns each his part; al-Shaʿbī’s report.',
      ],
      criteria: [
        { id: 'c1', text: 'Abū Ḥanīfah.', marks: 4 },
        { id: 'c2', text: 'Ṣāḥibayn.', marks: 3 },
        { id: 'c3', text: 'al-Shāfiʿī with proof.', marks: 4 },
        { id: 'c4', text: 'Ḥanafī reply.', marks: 4 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h26-t1',
      chunks: [
        { id: 'a', arabic: 'إِذَا قَالَ', english: 'When … says' },
        { id: 'b', arabic: 'الْإِمَامُ', english: 'the imām' },
        { id: 'c', arabic: 'سَمِعَ اللَّهُ', english: '“Allah hears' },
        { id: 'd', arabic: 'لِمَنْ حَمِدَهُ', english: 'the one who praises Him”' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['Allah is Greatest', 'who praised you'],
      note: 'سَمِعَ here means “accepts / answers”.',
    },
    {
      id: 'h26-t2',
      chunks: [
        { id: 'a', arabic: 'فَقُولُوا', english: 'say' },
        { id: 'b', arabic: 'اللَّهُمَّ رَبَّنَا', english: '“O Allah, our Lord,' },
        { id: 'c', arabic: 'لَكَ الْحَمْدُ', english: 'to You belongs all praise”' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['repeat after him', 'Allah hears'],
      note: 'The follower’s part of the dhikr.',
    },
    {
      id: 'h26-t3',
      chunks: [
        { id: 'a', arabic: 'فَإِنَّهُ مَنْ', english: 'for whoever' },
        { id: 'b', arabic: 'وَافَقَ قَوْلُهُ', english: 'whose saying coincides with' },
        { id: 'c', arabic: 'قَوْلَ الْمَلَائِكَةِ', english: 'the saying of the angels' },
        { id: 'd', arabic: 'غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ', english: 'his past sins are forgiven' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['his future sins', 'the saying of the imām'],
      note: 'Same ending as Ḥadīth 22.',
    },
    {
      id: 'h26-t4',
      chunks: [
        { id: 'a', arabic: 'لَا يَقُولُ', english: 'do not say' },
        { id: 'b', arabic: 'الْقَوْمُ', english: 'The people' },
        { id: 'c', arabic: 'خَلْفَ الْإِمَامِ', english: 'behind the imām' },
        { id: 'd', arabic: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ', english: '“Samiʿa Allāhu li-man ḥamidah”' },
      ],
      englishOrder: ['b', 'c', 'a', 'd'],
      decoys: ['the imām does not say', 'in front of'],
      note: 'al-Shaʿbī (Abū Dāwūd).',
    },
  ],
};

export const hadith27: Hadith = {
  id: 27,
  number: 27,
  slug: 'h27',
  title: 'Knees before hands when going into sajdah',
  titleArabic: 'وَضَعَ رُكْبَتَيْهِ قَبْلَ يَدَيْهِ',
  topic: 'Going down into sajdah and rising',
  keywords: ['Hawiyy li-l-Sujūd (الهوي للسجود)', 'Nuhūḍ (نهوض)', 'Sajdah (سجدة)'],
  arabic: `عَنْ وَائِلِ بْنِ حُجْرٍ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: رَأَيْتُ رَسُولَ اللَّهِ ${SAW} إِذَا سَجَدَ وَضَعَ رُكْبَتَيْهِ قَبْلَ يَدَيْهِ، وَإِذَا نَهَضَ رَفَعَ يَدَيْهِ قَبْلَ رُكْبَتَيْهِ`,
  translation:
    'Wāʾil ibn Ḥujr (may Allah be pleased with him) said: I saw the Messenger of Allah ﷺ: when he went into sajdah he put his knees down before his hands, and when he rose he lifted his hands before his knees.',
  narratorAndSource: {
    narratorArabic: 'وَائِلُ بْنُ حُجْرٍ',
    narratorEnglish: 'Wāʾil ibn Ḥujr',
    sourceArabic: 'رَوَاهُ الْأَرْبَعَةُ وَابْنُ خُزَيْمَةَ وَابْنُ حِبَّانَ',
    sourceEnglish: 'Abū Dāwūd, al-Tirmidhī, al-Nasāʾī, Ibn Mājah, Ibn Khuzaymah and Ibn Ḥibbān',
    grading: 'Ḥasan (al-Tirmidhī). ʿAbd al-Ḥayy (Ḥāshiyat Sharḥ al-Wiqāyah): strong chain; Ibn Ḥibbān: ṣaḥīḥ.',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'Going down: knees first, then hands, then the face. Rising: the reverse — face, hands, then knees.',
        'The majority of the people of knowledge act on this ḥadīth (al-Tirmidhī).',
        'The notes’ copy reads «وَإِذَا رَفَعَ»; al-Tirmidhī’s wording is «وَإِذَا نَهَضَ», used here.',
      ],
    },
    {
      heading: 'Why knees first (beyond the notes)',
      points: [
        'It is the natural order: the limb nearest the ground goes down first, and the nearest to the sky rises first.',
        'Abū Hurayrah’s ḥadīth «إِذَا سَجَدَ أَحَدُكُمْ فَلَا يَبْرُكْ كَمَا يَبْرُكُ الْبَعِيرُ، وَلْيَضَعْ يَدَيْهِ قَبْلَ رُكْبَتَيْهِ» (Abū Dāwūd) is the counter-evidence. A camel puts its front legs (its “knees” are in them) down first; so some, like Ibn al-Qayyim, held that its last part is reversed by a narrator, and the end should be «رُكْبَتَيْهِ قَبْلَ يَدَيْهِ».',
        'al-Tirmidhī and others noted that Wāʾil’s ḥadīth is acted on by most scholars.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Sunnah: knees down first, then the hands, then the nose and forehead; rising in the reverse order.',
    reading: 'Wāʾil’s description of what he saw, acted on by most scholars.',
    rulings: [
      'Without an excuse, put the knees down first.',
      'An old, heavy or ill person may put the hands down first.',
    ],
    references: ['al-Hidāyah, Bāb Ṣifat al-Ṣalāh', 'Sunan al-Tirmidhī'],
  },
  shafiiRuling: {
    summary: 'The same: knees before hands.',
    reading: 'Wāʾil’s ḥadīth; al-Khaṭṭābī and al-Nawawī preferred it.',
    rulings: ['Rising: hands lift last — he leans on his hands to stand (see Ḥadīth 30).'],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'Hands before knees — Abū Hurayrah’s «وَلْيَضَعْ يَدَيْهِ قَبْلَ رُكْبَتَيْهِ» and Ibn ʿUmar’s practice.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'Knees first in the well-known view; a narration from Aḥmad has hands first.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h27-p1',
      kind: 'narration',
      prompt: 'Name the narrator, two sources and two gradings of this ḥadīth.',
      modelAnswer: ['Narrator: Wāʾil ibn Ḥujr.', 'Sources: the four Sunan, Ibn Khuzaymah, Ibn Ḥibbān.', 'al-Tirmidhī: ḥasan.', 'Ibn Ḥibbān: ṣaḥīḥ; ʿAbd al-Ḥayy: strong chain.'],
      criteria: [
        { id: 'c1', text: 'Wāʾil ibn Ḥujr.', marks: 1 },
        { id: 'c2', text: 'Two sources.', marks: 1 },
        { id: 'c3', text: 'al-Tirmidhī’s grading.', marks: 1 },
        { id: 'c4', text: 'Another grading.', marks: 1 },
      ],
    },
    {
      id: 'h27-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: [
        'I saw the Messenger of Allah ﷺ: when he went into sajdah he put his knees down before his hands, and when he rose he lifted his hands before his knees.',
      ],
      criteria: [
        { id: 'c1', text: 'رَأَيْتُ … إِذَا سَجَدَ: “I saw … when he went into sajdah”.', marks: 2 },
        { id: 'c2', text: 'وَضَعَ رُكْبَتَيْهِ قَبْلَ يَدَيْهِ rendered.', marks: 2 },
        { id: 'c3', text: 'وَإِذَا نَهَضَ: “and when he rose”.', marks: 3 },
        { id: 'c4', text: 'رَفَعَ يَدَيْهِ قَبْلَ رُكْبَتَيْهِ rendered.', marks: 3 },
      ],
    },
    {
      id: 'h27-p3',
      kind: 'fiqh',
      prompt: 'State the Ḥanafī sunnah for going into sajdah and rising from it, with the evidence and the exception.',
      modelAnswer: [
        'Down: knees, hands, nose, forehead.',
        'Up: forehead, nose, hands, knees.',
        'Wāʾil’s ḥadīth — ḥasan; most scholars act on it.',
        'Exception: someone old, heavy or ill may put the hands first.',
      ],
      criteria: [
        { id: 'c1', text: 'Going down.', marks: 3 },
        { id: 'c2', text: 'Rising.', marks: 3 },
        { id: 'c3', text: 'Evidence.', marks: 2 },
        { id: 'c4', text: 'Exception.', marks: 2 },
      ],
    },
    {
      id: 'h27-p4',
      kind: 'comparative',
      prompt: 'Compare the positions on knees or hands first, and discuss Abū Hurayrah’s ḥadīth about the camel.',
      modelAnswer: [
        'Ḥanafī, Shāfiʿī, Ḥanbalī (well-known): knees first — Wāʾil.',
        'Mālikī: hands first — Abū Hurayrah «وَلْيَضَعْ يَدَيْهِ قَبْلَ رُكْبَتَيْهِ».',
        'A camel goes down on its front legs first, so the end of Abū Hurayrah’s wording is said by some (Ibn al-Qayyim) to be reversed.',
        'Wāʾil’s ḥadīth is acted on by most scholars (al-Tirmidhī).',
      ],
      criteria: [
        { id: 'c1', text: 'Knees-first schools and proof.', marks: 4 },
        { id: 'c2', text: 'Mālikī and proof.', marks: 4 },
        { id: 'c3', text: 'Camel discussion.', marks: 4 },
        { id: 'c4', text: 'Conclusion.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h27-t1',
      chunks: [
        { id: 'a', arabic: 'رَأَيْتُ', english: 'I saw' },
        { id: 'b', arabic: 'رَسُولَ اللَّهِ', english: 'the Messenger of Allah' },
        { id: 'c', arabic: 'إِذَا سَجَدَ', english: 'when he went into sajdah' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['I heard', 'when he bowed'],
      note: 'An eyewitness description (fiʿlī).',
    },
    {
      id: 'h27-t2',
      chunks: [
        { id: 'a', arabic: 'وَضَعَ', english: 'he put down' },
        { id: 'b', arabic: 'رُكْبَتَيْهِ', english: 'his knees' },
        { id: 'c', arabic: 'قَبْلَ يَدَيْهِ', english: 'before his hands' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['after his hands', 'his forehead'],
      note: 'رُكْبَتَيْهِ / يَدَيْهِ — dual, the nūn dropped in iḍāfah.',
    },
    {
      id: 'h27-t3',
      chunks: [
        { id: 'a', arabic: 'وَإِذَا نَهَضَ', english: 'and when he rose' },
        { id: 'b', arabic: 'رَفَعَ يَدَيْهِ', english: 'he lifted his hands' },
        { id: 'c', arabic: 'قَبْلَ رُكْبَتَيْهِ', english: 'before his knees' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['when he sat', 'after his knees'],
      note: 'نَهَضَ: to rise / get up.',
    },
    {
      id: 'h27-t4',
      chunks: [
        { id: 'a', arabic: 'فَلَا يَبْرُكْ', english: 'let him not kneel down' },
        { id: 'b', arabic: 'كَمَا يَبْرُكُ', english: 'as … kneels down' },
        { id: 'c', arabic: 'الْبَعِيرُ', english: 'the camel' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['the horse', 'let him sit'],
      note: 'Abū Hurayrah’s ḥadīth — the Mālikī evidence.',
    },
  ],
};
