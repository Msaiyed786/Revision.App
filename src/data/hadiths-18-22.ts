/* ==========================================================================
   al-Arbaʿūn al-Ḥanafiyyah — Ḥadīths 18–22 (thanāʾ, basmalah, reciting
   behind the imām, āmīn)
   Same shape as Ḥadīths 1–2 in ./hadiths.ts; listed there in the export.
   Source: Arbaʿūn Ḥanafiyyah (Koṭalwī), English translation, with notes.
   ========================================================================== */

import type { Hadith } from './hadiths';

const SAW = 'صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ';

export const hadith18: Hadith = {
  id: 18,
  number: 18,
  slug: 'h18',
  title: 'The opening supplication — Subḥānaka Allāhumma',
  titleArabic: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ',
  topic: 'Opening the prayer — the thanāʾ',
  keywords: ['Thanāʾ (ثناء)', 'Duʿāʾ al-Istiftāḥ (دعاء الاستفتاح)'],
  arabic: `عَنْ حُمَيْدٍ الطَّوِيلِ عَنْ أَنَسِ بْنِ مَالِكٍ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: كَانَ رَسُولُ اللَّهِ ${SAW} إِذَا اسْتَفْتَحَ الصَّلَاةَ قَالَ: «سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ»`,
  translation:
    'Ḥumayd al-Ṭawīl reports from Anas ibn Mālik (may Allah be pleased with him): When the Messenger of Allah ﷺ opened the prayer he would say, “Glory be to You, O Allah, and with Your praise; blessed is Your name, exalted is Your majesty, and there is no god besides You.”',
  narratorAndSource: {
    narratorArabic: 'أَنَسُ بْنُ مَالِكٍ',
    narratorEnglish: 'Anas ibn Mālik (via Ḥumayd al-Ṭawīl)',
    sourceArabic: 'رَوَاهُ الطَّبَرَانِيُّ فِي كِتَابِهِ الْمُفْرَدِ فِي الدُّعَاءِ، وَإِسْنَادُهُ جَيِّدٌ',
    sourceEnglish: 'al-Ṭabarānī in his separate book on supplication (Kitāb al-Duʿāʾ)',
    grading: 'Its chain is jayyid (Āthār al-Sunan).',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'The Prophet’s ﷺ regular opening supplication after the takbīr was the thanāʾ: «سُبْحَانَكَ اللَّهُمَّ …».',
        'It is praise of Allah: declaring Him free of every flaw (tasbīḥ), praising Him, blessing His name, exalting His majesty and affirming His oneness.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'اسْتَفْتَحَ — “opened / began” (the istiftāḥ, opening).',
        'سُبْحَانَكَ — a maṣdar in the accusative: “I declare You free (of every flaw)”.',
        'وَبِحَمْدِكَ — “and (I do so) with Your praise”.',
        'تَعَالَى جَدُّكَ — “exalted is Your majesty”; جَدّ = greatness.',
      ],
    },
    {
      heading: 'Supporting evidence (from the notes)',
      points: [
        'ʿĀʾishah narrates the same in al-Tirmidhī, who says most of the people of knowledge among the Tābiʿūn and others act on it.',
        'The same is narrated from ʿUmar and ʿAbd Allāh ibn Masʿūd, and from Abū Saʿīd al-Khudrī (al-Tirmidhī, Abū Dāwūd, Ibn Mājah, al-Ṭaḥāwī).',
        'Ṣaḥīḥ Muslim: ʿUmar used to say «سُبْحَانَكَ اللَّهُمَّ» aloud — to teach people.',
        'Other opening supplications («وَجَّهْتُ وَجْهِيَ …», «اللَّهُمَّ بَاعِدْ …») are, for the Ḥanafīs, for tahajjud — stated explicitly in Ṣaḥīḥ Abī ʿAwānah and al-Nasāʾī — or for the beginning of other affairs (Ibn Amīr Ḥājj, Sharḥ al-Munyah).',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'The thanāʾ «سُبْحَانَكَ اللَّهُمَّ …» is sunnah after the opening takbīr, said quietly by the imām, the follower and one praying alone.',
    reading: 'It was the Prophet’s ﷺ regular practice (Anas, ʿĀʾishah, Abū Saʿīd), the practice of ʿUmar and Ibn Masʿūd, and of most scholars.',
    rulings: [
      'Order: takbīr → thanāʾ → taʿawwudh → basmalah (all quietly) → Fātiḥah.',
      'The follower says the thanāʾ if he joins before the imām begins reciting aloud; once the imām is reciting, he listens.',
      'In farḍ prayers nothing is added to it; other opening supplications are for tahajjud / nafl.',
      'ʿUmar saying it aloud was to teach, not the sunnah method.',
    ],
    references: ['al-Hidāyah, Bāb Ṣifat al-Ṣalāh', 'Āthār al-Sunan', 'Sharḥ Munyat al-Muṣallī (Ibn Amīr Ḥājj)'],
  },
  shafiiRuling: {
    summary: 'An opening supplication is sunnah; the preferred one is «وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ …».',
    reading: 'Relying on ʿAlī’s ḥadīth in Muslim; «اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ …» (Abū Hurayrah, al-Bukhārī and Muslim) is also sunnah.',
    rulings: ['Said quietly, after the takbīr and before the taʿawwudh.'],
    references: ['al-Nawawī, al-Majmūʿ', 'al-Nawawī, al-Adhkār'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'No opening supplication in obligatory prayers; the Fātiḥah follows the takbīr directly.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'Like the Ḥanafīs: «سُبْحَانَكَ اللَّهُمَّ …» is the preferred opening.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h18-p1',
      kind: 'narration',
      prompt: 'Name the narrator and source of this ḥadīth and mention two Companions from whom the same is reported.',
      modelAnswer: [
        'Anas ibn Mālik, via Ḥumayd al-Ṭawīl.',
        'al-Ṭabarānī, Kitāb al-Duʿāʾ — chain jayyid.',
        'ʿĀʾishah (al-Tirmidhī).',
        'Abū Saʿīd al-Khudrī; and from ʿUmar and Ibn Masʿūd.',
      ],
      criteria: [
        { id: 'c1', text: 'Anas, via Ḥumayd al-Ṭawīl.', marks: 1 },
        { id: 'c2', text: 'al-Ṭabarānī, Kitāb al-Duʿāʾ.', marks: 1 },
        { id: 'c3', text: 'Chain jayyid.', marks: 1 },
        { id: 'c4', text: 'Two other Companions.', marks: 1 },
      ],
    },
    {
      id: 'h18-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: ['“When the Messenger of Allah ﷺ opened the prayer he would say: Glory be to You, O Allah, and with Your praise; blessed is Your name, exalted is Your majesty, and there is no god besides You.”'],
      criteria: [
        { id: 'c1', text: 'كَانَ … إِذَا … قَالَ as habitual “would say”.', marks: 2 },
        { id: 'c2', text: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ.', marks: 3 },
        { id: 'c3', text: 'تَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ.', marks: 3 },
        { id: 'c4', text: 'وَلَا إِلَهَ غَيْرُكَ.', marks: 2 },
      ],
    },
    {
      id: 'h18-p3',
      kind: 'fiqh',
      prompt: 'State the Ḥanafī rulings on the opening supplication and the order of what is said before the Fātiḥah.',
      modelAnswer: [
        'The thanāʾ is sunnah after the opening takbīr, for imām, follower and one alone.',
        'Order: thanāʾ, taʿawwudh, basmalah — all quietly — then the Fātiḥah.',
        'The follower says it before the imām starts reciting aloud.',
        'Other supplications are for tahajjud; ʿUmar’s loud recitation was to teach.',
      ],
      criteria: [
        { id: 'c1', text: 'Thanāʾ sunnah.', marks: 3 },
        { id: 'c2', text: 'Order and quietness.', marks: 3 },
        { id: 'c3', text: 'Follower’s case.', marks: 2 },
        { id: 'c4', text: 'Other supplications / ʿUmar.', marks: 2 },
      ],
    },
    {
      id: 'h18-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī, Shāfiʿī and Mālikī positions on the opening supplication in the obligatory prayer, and give the Ḥanafī answer to the other supplications narrated.',
      modelAnswer: [
        'Ḥanafī (and Ḥanbalī): «سُبْحَانَكَ اللَّهُمَّ …» — Anas, ʿĀʾishah, Abū Saʿīd; ʿUmar taught it aloud.',
        'Shāfiʿī: «وَجَّهْتُ وَجْهِيَ …» preferred (ʿAlī, Muslim), or «اللَّهُمَّ بَاعِدْ …».',
        'Mālikī: no opening supplication in the farḍ.',
        'Ḥanafī answer: the other supplications are for tahajjud (Abū ʿAwānah, al-Nasāʾī) or the start of other affairs.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī position and evidence.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī position and evidence.', marks: 4 },
        { id: 'c3', text: 'Mālikī position.', marks: 3 },
        { id: 'c4', text: 'Ḥanafī answer.', marks: 4 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h18-t1',
      chunks: [
        { id: 'a', arabic: 'كَانَ', english: 'would' },
        { id: 'b', arabic: 'رَسُولُ اللَّهِ ﷺ', english: 'the Messenger of Allah ﷺ' },
        { id: 'c', arabic: 'إِذَا اسْتَفْتَحَ الصَّلَاةَ', english: 'When he opened the prayer' },
        { id: 'd', arabic: 'قَالَ', english: 'say' },
      ],
      englishOrder: ['c', 'b', 'a', 'd'],
      decoys: ['finished', 'recite aloud'],
      note: 'كَانَ … إِذَا … قَالَ = a habit; English fronts the “when” clause.',
    },
    {
      id: 'h18-t2',
      chunks: [
        { id: 'a', arabic: 'وَتَعَالَى', english: 'and exalted is' },
        { id: 'b', arabic: 'جَدُّكَ', english: 'Your majesty' },
        { id: 'c', arabic: 'وَلَا إِلَهَ غَيْرُكَ', english: 'and there is no god besides You' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['Your grandfather', 'and You have no partner'],
      note: 'جَدّ — greatness, not grandfather.',
    },
    {
      id: 'h18-t3',
      chunks: [
        { id: 'a', arabic: 'أَنَّ عُمَرَ', english: 'that ʿUmar' },
        { id: 'b', arabic: 'كَانَ يَجْهَرُ', english: 'used to say aloud' },
        { id: 'c', arabic: 'بِهَؤُلَاءِ الْكَلِمَاتِ', english: 'these words' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['said quietly', 'this verse'],
      note: 'Ṣaḥīḥ Muslim. The Ḥanafī reading: aloud to teach people.',
    },
    {
      id: 'h18-t4',
      chunks: [
        { id: 'a', arabic: 'وَالْعَمَلُ', english: 'Practice is' },
        { id: 'b', arabic: 'عَلَى هَذَا', english: 'on this' },
        { id: 'c', arabic: 'عِنْدَ أَكْثَرِ', english: 'according to most' },
        { id: 'd', arabic: 'أَهْلِ الْعِلْمِ', english: 'of the people of knowledge' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['some', 'the people of Madinah'],
      note: 'al-Tirmidhī’s statement after ʿĀʾishah’s narration.',
    },
  ],
};

export const hadith19: Hadith = {
  id: 19,
  number: 19,
  slug: 'h19',
  title: 'Opening with al-ḥamdu lillāh — the basmalah said quietly',
  titleArabic: 'كَانُوا يَفْتَتِحُونَ الصَّلَاةَ بِالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
  topic: 'The basmalah — quiet, not aloud',
  keywords: ['Basmalah (بسملة)', 'Jahr (جهر)', 'Sūrat al-Fātiḥah (سورة الفاتحة)'],
  arabic: `عَنْ أَنَسٍ رَضِيَ اللَّهُ تَعَالَى عَنْهُ أَنَّ النَّبِيَّ ${SAW} وَأَبَا بَكْرٍ وَعُمَرَ رَضِيَ اللَّهُ تَعَالَى عَنْهُمَا كَانُوا يَفْتَتِحُونَ الصَّلَاةَ بِـ﴿الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ﴾`,
  translation:
    'Anas (may Allah be pleased with him) reported that the Prophet ﷺ, Abū Bakr and ʿUmar (may Allah be pleased with them) used to open the prayer [recitation] with “al-ḥamdu lillāhi rabbi l-ʿālamīn”.',
  narratorAndSource: {
    narratorArabic: 'أَنَسُ بْنُ مَالِكٍ',
    narratorEnglish: 'Anas ibn Mālik',
    sourceArabic: 'رَوَاهُ الشَّيْخَانِ',
    sourceEnglish: 'al-Bukhārī and Muslim (al-Shaykhān)',
    grading: 'Ṣaḥīḥ — agreed upon.',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'The Prophet ﷺ and the first two caliphs began the audible recitation with «الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ».',
        'This does not mean they left out the basmalah; it means they did not say it aloud.',
      ],
    },
    {
      heading: 'The other wordings explain it (from the notes)',
      points: [
        'Muslim: «فَلَمْ أَسْمَعْ أَحَدًا مِنْهُمْ يَقْرَأُ بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ» — “I did not hear any of them recite Bismillāh …”.',
        'al-Nasāʾī, explicitly: «فَلَمْ أَسْمَعْ أَحَدًا مِنْهُمْ يَجْهَرُ بِبِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ» — “I did not hear any of them say Bismillāh … aloud.”',
        'So what is negated is saying it aloud, not reciting it.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'يَفْتَتِحُونَ الصَّلَاةَ — here “open the recitation of the prayer”, since the prayer itself opens with the takbīr.',
        'بِـ﴿الْحَمْدُ لِلَّهِ﴾ — the sūrah is cited by its opening words, so الْحَمْدُ keeps its ḍammah as a quotation (ḥikāyah).',
        'Study link: the ḥadīth qudsī «قَسَمْتُ الصَّلَاةَ بَيْنِي وَبَيْنَ عَبْدِي نِصْفَيْنِ» (Muslim) begins the division with «الْحَمْدُ لِلَّهِ», supporting the Ḥanafī view that the basmalah is not a verse of the Fātiḥah.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'The basmalah is recited quietly before the Fātiḥah in every rakʿah, by the imām and one praying alone, even in the loud prayers. It is a verse of the Qurʾān revealed to separate the sūrahs, not a verse of the Fātiḥah.',
    reading: 'Anas negates hearing it, and al-Nasāʾī’s wording negates saying it aloud — so it was recited quietly.',
    rulings: [
      'Say the basmalah quietly at the start of the Fātiḥah in each rakʿah.',
      'Between the Fātiḥah and the sūrah it is not sunnah (though good in the quiet prayers according to some).',
      'The follower does not say it, as he does not recite (Ḥadīths 20–21).',
    ],
    references: ['al-Hidāyah, Bāb Ṣifat al-Ṣalāh', 'Sharḥ Maʿānī al-Āthār (al-Ṭaḥāwī)'],
  },
  shafiiRuling: {
    summary: 'The basmalah is a verse of the Fātiḥah; it is obligatory, and said aloud in the loud prayers.',
    reading:
      'Relying on Nuʿaym al-Mujmir: he prayed behind Abū Hurayrah, who recited the basmalah then the Fātiḥah and said, “I am the most like of you to the prayer of the Messenger of Allah ﷺ” (al-Nasāʾī). Anas’s ḥadīth means they opened with the sūrah called «الْحَمْدُ لِلَّهِ».',
    rulings: ['A prayer in which the basmalah is left out of the Fātiḥah is not valid.'],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'The basmalah is not recited in the obligatory prayers, aloud or quietly (the well-known view).', rulings: [] },
    { school: 'Ḥanbalī', summary: 'Said quietly, like the Ḥanafīs.', rulings: ['A report from Aḥmad that it is a verse of the Fātiḥah.'] },
  ],
  examPaper: [
    {
      id: 'h19-p1',
      kind: 'narration',
      prompt: 'Name the narrator and source of this ḥadīth, and mention the two other wordings that explain it.',
      modelAnswer: [
        'Narrator: Anas ibn Mālik.',
        'Source: al-Bukhārī and Muslim.',
        'Muslim: «فَلَمْ أَسْمَعْ أَحَدًا مِنْهُمْ يَقْرَأُ بِسْمِ اللَّهِ …».',
        'al-Nasāʾī: «… يَجْهَرُ بِبِسْمِ اللَّهِ …».',
      ],
      criteria: [
        { id: 'c1', text: 'Narrator: Anas.', marks: 1 },
        { id: 'c2', text: 'al-Bukhārī and Muslim.', marks: 1 },
        { id: 'c3', text: 'Muslim’s wording.', marks: 1 },
        { id: 'c4', text: 'al-Nasāʾī’s wording.', marks: 1 },
      ],
    },
    {
      id: 'h19-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: ['“The Prophet ﷺ, Abū Bakr and ʿUmar used to open the prayer with al-ḥamdu lillāhi rabbi l-ʿālamīn.”'],
      criteria: [
        { id: 'c1', text: 'All three named.', marks: 2 },
        { id: 'c2', text: 'كَانُوا يَفْتَتِحُونَ: “used to open”.', marks: 3 },
        { id: 'c3', text: 'الصَّلَاةَ: “the prayer”.', marks: 2 },
        { id: 'c4', text: 'Quotation kept as the opening words.', marks: 3 },
      ],
    },
    {
      id: 'h19-p3',
      kind: 'fiqh',
      prompt: 'State the Ḥanafī ruling on the basmalah in prayer and how it is derived from this ḥadīth and its other wordings.',
      modelAnswer: [
        'The basmalah is said quietly before the Fātiḥah in every rakʿah.',
        'The ḥadīth does not negate reciting it, only saying it aloud — al-Nasāʾī: «يَجْهَرُ».',
        'It is a separate verse revealed to divide the sūrahs, not part of the Fātiḥah.',
        'Not said by the follower.',
      ],
      criteria: [
        { id: 'c1', text: 'Quiet basmalah each rakʿah.', marks: 3 },
        { id: 'c2', text: 'Negation of jahr, not recitation.', marks: 3 },
        { id: 'c3', text: 'Not a verse of the Fātiḥah.', marks: 2 },
        { id: 'c4', text: 'Follower does not say it.', marks: 2 },
      ],
    },
    {
      id: 'h19-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī, Shāfiʿī and Mālikī positions on the basmalah in the obligatory prayer.',
      modelAnswer: [
        'Ḥanafī: quietly before the Fātiḥah; not part of it — Anas, with Muslim’s and al-Nasāʾī’s wordings.',
        'Shāfiʿī: a verse of the Fātiḥah, obligatory and aloud in loud prayers — Nuʿaym al-Mujmir behind Abū Hurayrah.',
        'Mālikī: not recited in the farḍ at all.',
        'Ḥanafī support: «قَسَمْتُ الصَّلَاةَ …» begins with «الْحَمْدُ لِلَّهِ».',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī position and evidence.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī position and evidence.', marks: 4 },
        { id: 'c3', text: 'Mālikī position.', marks: 3 },
        { id: 'c4', text: 'Supporting ḥadīth qudsī.', marks: 4 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h19-t1',
      chunks: [
        { id: 'a', arabic: 'أَنَّ النَّبِيَّ ﷺ', english: 'that the Prophet ﷺ' },
        { id: 'b', arabic: 'وَأَبَا بَكْرٍ وَعُمَرَ', english: 'Abū Bakr and ʿUmar' },
        { id: 'c', arabic: 'كَانُوا يَفْتَتِحُونَ', english: 'used to open' },
        { id: 'd', arabic: 'الصَّلَاةَ', english: 'the prayer' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['ʿUthmān', 'used to end'],
      note: 'كَانُوا + present verb = habitual past.',
    },
    {
      id: 'h19-t2',
      chunks: [
        { id: 'a', arabic: 'فَلَمْ أَسْمَعْ', english: 'I did not hear' },
        { id: 'b', arabic: 'أَحَدًا مِنْهُمْ', english: 'any of them' },
        { id: 'c', arabic: 'يَقْرَأُ', english: 'recite' },
        { id: 'd', arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ', english: 'Bismillāh al-Raḥmān al-Raḥīm' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['I did not see', 'leave out'],
      note: 'Muslim. Negates hearing, not reciting.',
    },
    {
      id: 'h19-t3',
      chunks: [
        { id: 'a', arabic: 'فَلَمْ أَسْمَعْ', english: 'I did not hear' },
        { id: 'b', arabic: 'أَحَدًا مِنْهُمْ', english: 'any of them' },
        { id: 'c', arabic: 'يَجْهَرُ', english: 'say aloud' },
        { id: 'd', arabic: 'بِبِسْمِ اللَّهِ', english: 'Bismillāh' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['say quietly', 'the Fātiḥah'],
      note: 'al-Nasāʾī — the explicit wording: jahr is negated.',
    },
    {
      id: 'h19-t4',
      chunks: [
        { id: 'a', arabic: 'قَسَمْتُ', english: 'I have divided' },
        { id: 'b', arabic: 'الصَّلَاةَ', english: 'the prayer' },
        { id: 'c', arabic: 'بَيْنِي وَبَيْنَ عَبْدِي', english: 'between Myself and My servant' },
        { id: 'd', arabic: 'نِصْفَيْنِ', english: 'into two halves' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['three parts', 'My angels'],
      note: 'Ḥadīth qudsī (Muslim). “The prayer” = the Fātiḥah; the division starts at «الْحَمْدُ لِلَّهِ».',
    },
  ],
};

export const hadith20: Hadith = {
  id: 20,
  number: 20,
  slug: 'h20',
  title: 'When the imām recites, be silent',
  titleArabic: 'وَإِذَا قَرَأَ الْإِمَامُ فَأَنْصِتُوا',
  topic: 'Reciting behind the imām',
  keywords: ['Qirāʾah Khalf al-Imām (القراءة خلف الإمام)', 'Inṣāt (إنصات)', 'Muqtadī (مقتدي)'],
  arabic: `عَنْ أَبِي مُوسَى الْأَشْعَرِيِّ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: عَلَّمَنَا رَسُولُ اللَّهِ ${SAW} قَالَ: «إِذَا قُمْتُمْ إِلَى الصَّلَاةِ فَلْيَؤُمَّكُمْ أَحَدُكُمْ، وَإِذَا قَرَأَ الْإِمَامُ فَأَنْصِتُوا»`,
  translation:
    'Abū Mūsā al-Ashʿarī (may Allah be pleased with him) said: The Messenger of Allah ﷺ taught us. He said, “When you stand for prayer, let one of you lead you, and when the imām recites, be silent.”',
  narratorAndSource: {
    narratorArabic: 'أَبُو مُوسَى الْأَشْعَرِيُّ',
    narratorEnglish: 'Abū Mūsā al-Ashʿarī',
    sourceArabic: 'رَوَاهُ أَحْمَدُ وَمُسْلِمٌ',
    sourceEnglish: 'Aḥmad and Muslim',
    grading: 'Ṣaḥīḥ (Muslim). Abū Hurayrah’s parallel narration is also authenticated by Muslim.',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'In congregation the right to recite belongs to the imām; the follower (muqtadī) is commanded to be silent.',
        'The ḥadīth explains the āyah «وَإِذَا قُرِئَ الْقُرْآنُ فَاسْتَمِعُوا لَهُ وَأَنْصِتُوا لَعَلَّكُمْ تُرْحَمُونَ» (al-Aʿrāf 7:204): the āyah does not say who the reciter is; the ḥadīth shows it is the imām.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'فَلْيَؤُمَّكُمْ — “let him lead you”; لَامُ الْأَمْرِ with the jussive.',
        'أَنْصِتُوا — from الْإِنْصَاتُ: to be silent in order to listen.',
        'الِاسْتِمَاعُ (in the āyah) is attentive listening — possible in loud prayers; الْإِنْصَاتُ (silence) applies in every prayer.',
      ],
    },
    {
      heading: 'Supporting evidence (from the notes)',
      points: [
        'Abū Hurayrah: «إِنَّمَا جُعِلَ الْإِمَامُ لِيُؤْتَمَّ بِهِ، فَإِذَا كَبَّرَ فَكَبِّرُوا، وَإِذَا قَرَأَ فَأَنْصِتُوا» — Abū Dāwūd, Ibn Mājah and others; Muslim deemed it authentic.',
        'The takbīr is shared (the follower says it too), but the recitation is not: “when he recites, be silent”.',
        'The H2 notes add: making the Qurʾān the root — al-Aʿrāf 7:204 commands silence, so the ḥadīths are read in harmony with it.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'The follower does not recite the Fātiḥah or anything else behind the imām, in loud or quiet prayers; the imām’s recitation counts for him.',
    reading: 'The command «فَأَنْصِتُوا», the āyah 7:204, and Ḥadīth 21 «فَقِرَاءَةُ الْإِمَامِ لَهُ قِرَاءَةٌ».',
    rulings: [
      'Reciting behind the imām is makrūh taḥrīman.',
      'In loud prayers the follower listens; in quiet prayers he stays silent.',
      'The follower still says the takbīrs and the tasbīḥāt of rukūʿ and sujūd, and the tashahhud.',
    ],
    references: ['al-Hidāyah, Bāb Ṣifat al-Ṣalāh', 'Muwaṭṭaʾ Imām Muḥammad', 'al-Dalīl al-Mubīn fī Tark al-Qirāʾah li-l-Muqtadīn'],
  },
  shafiiRuling: {
    summary: 'The Fātiḥah is obligatory on the follower in every rakʿah of every prayer, loud or quiet.',
    reading: 'Relying on «لَا صَلَاةَ لِمَنْ لَمْ يَقْرَأْ بِفَاتِحَةِ الْكِتَابِ» (al-Bukhārī and Muslim) and ʿUbādah’s Fajr ḥadīth. «فَأَنْصِتُوا» is read as being silent from anything beyond the Fātiḥah, or reciting it in the imām’s pauses.',
    rulings: ['In loud prayers the follower recites the Fātiḥah in the imām’s pauses (saktāt) if possible.'],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'The follower is silent in loud prayers; reciting in quiet prayers is recommended.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'The Fātiḥah is not obligatory on the follower; recommended in quiet prayers and in the imām’s pauses.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h20-p1',
      kind: 'narration',
      prompt: 'Name the narrator and sources of this ḥadīth and the parallel narration from Abū Hurayrah.',
      modelAnswer: [
        'Narrator: Abū Mūsā al-Ashʿarī.',
        'Sources: Aḥmad and Muslim.',
        'Abū Hurayrah: «إِنَّمَا جُعِلَ الْإِمَامُ لِيُؤْتَمَّ بِهِ … وَإِذَا قَرَأَ فَأَنْصِتُوا».',
        'Narrated by Abū Dāwūd and Ibn Mājah; Muslim deemed it authentic.',
      ],
      criteria: [
        { id: 'c1', text: 'Abū Mūsā al-Ashʿarī.', marks: 1 },
        { id: 'c2', text: 'Aḥmad and Muslim.', marks: 1 },
        { id: 'c3', text: 'Abū Hurayrah’s wording.', marks: 1 },
        { id: 'c4', text: 'Its sources / Muslim’s authentication.', marks: 1 },
      ],
    },
    {
      id: 'h20-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: ['“The Messenger of Allah ﷺ taught us. He said: When you stand for prayer, let one of you lead you, and when the imām recites, be silent.”'],
      criteria: [
        { id: 'c1', text: 'عَلَّمَنَا: “taught us”.', marks: 2 },
        { id: 'c2', text: 'إِذَا قُمْتُمْ إِلَى الصَّلَاةِ: “when you stand for prayer”.', marks: 2 },
        { id: 'c3', text: 'فَلْيَؤُمَّكُمْ أَحَدُكُمْ: “let one of you lead you”.', marks: 3 },
        { id: 'c4', text: 'فَأَنْصِتُوا: “be silent”.', marks: 3 },
      ],
    },
    {
      id: 'h20-p3',
      kind: 'fiqh',
      prompt: 'Explain how the Ḥanafīs derive from this ḥadīth and al-Aʿrāf 7:204 that the follower does not recite behind the imām.',
      modelAnswer: [
        'The ḥadīth gives recitation to the imām and silence to the follower.',
        'The āyah commands listening and silence when the Qurʾān is recited; the ḥadīth identifies the reciter as the imām.',
        'Abū Hurayrah: the takbīr is shared, but for recitation “be silent”.',
        'So reciting behind the imām is makrūh taḥrīman, in loud and quiet prayers.',
      ],
      criteria: [
        { id: 'c1', text: 'Recitation for the imām, silence for the follower.', marks: 3 },
        { id: 'c2', text: 'The āyah and its explanation by the ḥadīth.', marks: 3 },
        { id: 'c3', text: 'Abū Hurayrah’s narration.', marks: 2 },
        { id: 'c4', text: 'The ruling.', marks: 2 },
      ],
    },
    {
      id: 'h20-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī, Shāfiʿī and Mālikī positions on the follower reciting the Fātiḥah.',
      modelAnswer: [
        'Ḥanafī: no recitation in any prayer — «فَأَنْصِتُوا», 7:204, «قِرَاءَةُ الْإِمَامِ لَهُ قِرَاءَةٌ».',
        'Shāfiʿī: the Fātiḥah obligatory on the follower in every rakʿah — «لَا صَلَاةَ لِمَنْ لَمْ يَقْرَأْ …».',
        'Mālikī (and Ḥanbalī): silent in loud prayers; recommended in quiet prayers.',
        'Ḥanafī answer to «لَا صَلَاةَ»: it is for the imām and one alone (Ḥadīth 21).',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī position and evidence.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī position and evidence.', marks: 4 },
        { id: 'c3', text: 'Mālikī / Ḥanbalī middle view.', marks: 3 },
        { id: 'c4', text: 'Answer to «لَا صَلَاةَ».', marks: 4 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h20-t1',
      chunks: [
        { id: 'a', arabic: 'إِذَا قُمْتُمْ', english: 'When you stand' },
        { id: 'b', arabic: 'إِلَى الصَّلَاةِ', english: 'for prayer' },
        { id: 'c', arabic: 'فَلْيَؤُمَّكُمْ', english: 'lead you' },
        { id: 'd', arabic: 'أَحَدُكُمْ', english: 'let one of you' },
      ],
      englishOrder: ['a', 'b', 'd', 'c'],
      decoys: ['the eldest', 'follow you'],
      note: 'أَحَدُكُمْ is the fāʿil, after the verb and its object pronoun.',
    },
    {
      id: 'h20-t2',
      chunks: [
        { id: 'a', arabic: 'وَإِذَا', english: 'and when' },
        { id: 'b', arabic: 'قَرَأَ', english: 'recites' },
        { id: 'c', arabic: 'الْإِمَامُ', english: 'the imām' },
        { id: 'd', arabic: 'فَأَنْصِتُوا', english: 'be silent' },
      ],
      englishOrder: ['a', 'c', 'b', 'd'],
      decoys: ['recite with him', 'bows'],
      note: 'Verb–subject in Arabic, subject–verb in English.',
    },
    {
      id: 'h20-t3',
      chunks: [
        { id: 'a', arabic: 'وَإِذَا', english: 'And when' },
        { id: 'b', arabic: 'قُرِئَ', english: 'is recited' },
        { id: 'c', arabic: 'الْقُرْآنُ', english: 'the Qurʾān' },
        { id: 'd', arabic: 'فَاسْتَمِعُوا لَهُ', english: 'listen to it' },
        { id: 'e', arabic: 'وَأَنْصِتُوا', english: 'and be silent' },
      ],
      englishOrder: ['a', 'c', 'b', 'd', 'e'],
      decoys: ['recite it', 'and repeat'],
      note: 'al-Aʿrāf 7:204. قُرِئَ is passive; الْقُرْآنُ its nāʾib al-fāʿil.',
    },
    {
      id: 'h20-t4',
      chunks: [
        { id: 'a', arabic: 'إِنَّمَا جُعِلَ الْإِمَامُ', english: 'The imām has only been appointed' },
        { id: 'b', arabic: 'لِيُؤْتَمَّ بِهِ', english: 'to be followed' },
        { id: 'c', arabic: 'فَإِذَا كَبَّرَ فَكَبِّرُوا', english: 'so when he says the takbīr, say the takbīr' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['to be obeyed in all things', 'so when he recites, recite'],
      note: 'Abū Hurayrah. The narration continues: «وَإِذَا قَرَأَ فَأَنْصِتُوا».',
    },
  ],
};

export const hadith21: Hadith = {
  id: 21,
  number: 21,
  slug: 'h21',
  title: 'The imām’s recitation is the follower’s recitation',
  titleArabic: 'فَقِرَاءَةُ الْإِمَامِ لَهُ قِرَاءَةٌ',
  topic: 'Reciting behind the imām',
  keywords: ['Qirāʾah Khalf al-Imām (القراءة خلف الإمام)', 'Muqtadī (مقتدي)', 'Tadlīs (تدليس)'],
  arabic: `عَنْ جَابِرٍ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ ${SAW}: «مَنْ كَانَ لَهُ إِمَامٌ فَقِرَاءَةُ الْإِمَامِ لَهُ قِرَاءَةٌ»`,
  translation:
    'Jābir (may Allah be pleased with him) said: the Messenger of Allah ﷺ said, “Whoever has an imām, the imām’s recitation is recitation for him.”',
  narratorAndSource: {
    narratorArabic: 'جَابِرُ بْنُ عَبْدِ اللَّهِ',
    narratorEnglish: 'Jābir ibn ʿAbd Allāh',
    sourceArabic: 'رَوَاهُ الْحَافِظُ أَحْمَدُ بْنُ مَنِيعٍ فِي مُسْنَدِهِ، وَمُحَمَّدٌ فِي الْمُوَطَّأِ، وَالطَّحَاوِيُّ وَالدَّارَقُطْنِيُّ',
    sourceEnglish: 'al-Ḥāfiẓ Aḥmad ibn Manīʿ in his Musnad, Imām Muḥammad in the Muwaṭṭaʾ, al-Ṭaḥāwī and al-Dāraquṭnī',
    grading: 'The notes: authentic, all its narrators reliable. Some critics weakened particular chains; the Ḥanafīs rely on the sound chain of Aḥmad ibn Manīʿ and Imām Muḥammad’s.',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'The imām’s recitation stands in for the follower’s; the follower should not recite anything of the Qurʾān himself.',
        'With Ḥadīth 20 this completes the Ḥanafī proof: the follower is silent, and he loses nothing, because the imām’s recitation is counted for him.',
      ],
    },
    {
      heading: 'Answering «لَا صَلَاةَ لِمَنْ لَمْ يَقْرَأْ بِفَاتِحَةِ الْكِتَابِ» (from the notes)',
      points: [
        'This ḥadīth (al-Bukhārī and Muslim) is for the imām and the one praying alone.',
        'One wording adds «فَصَاعِدًا» — “and more”. If it covered the follower, an extra sūrah would be obligatory on him too, and no one holds that.',
        'Sufyān, a narrator of it, said in Abū Dāwūd: «لِمَنْ يُصَلِّي وَحْدَهُ» — “for one who prays alone”.',
      ],
    },
    {
      heading: 'ʿUbādah’s Fajr ḥadīth is weak (from the notes)',
      points: [
        'In some chains is Makḥūl, a mudallis, narrating with ʿan (muʿanʿan) — the muʿanʿan of a mudallis is not a proof.',
        'Even where he says “ḥaddathanā” from his shaykh, he narrates from his shaykh’s shaykh with ʿan, and a mudallis often drops the shaykh’s shaykh.',
        'In some chains is Nāfiʿ ibn Maḥmūd, who is mastūr al-ḥāl (his condition unknown); in others Makḥūl narrates directly from ʿUbādah, which is mursal.',
        'Conclusion of the notes: none of its narrations is authentic. (Further detail: al-Dalīl al-Mubīn fī Tark al-Qirāʾah li-l-Muqtadīn.)',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'The follower does not recite; the imām’s recitation is his recitation. Reciting behind the imām is makrūh taḥrīman.',
    reading: '«مَنْ كَانَ لَهُ إِمَامٌ» is general to every prayer, loud or quiet; «لَا صَلَاةَ …» is particular to the imām and one alone.',
    rulings: [
      'The follower’s prayer is complete without his own recitation.',
      'A latecomer (masbūq) recites in the rakʿahs he makes up after the imām’s salām, as he is then praying alone.',
      'Uṣūl link: a definitive text of the Qurʾān (7:204) is not set aside by a solitary report that is open to interpretation.',
    ],
    references: ['Muwaṭṭaʾ Imām Muḥammad', 'Sharḥ Maʿānī al-Āthār (al-Ṭaḥāwī)', 'al-Hidāyah, Bāb Ṣifat al-Ṣalāh'],
  },
  shafiiRuling: {
    summary: 'The Fātiḥah is obligatory on the follower; this ḥadīth is weak.',
    reading: 'They hold the chains of «مَنْ كَانَ لَهُ إِمَامٌ» are weak or the connected version is an error, and rely on the general «لَا صَلَاةَ …» and ʿUbādah: «لَا تَفْعَلُوا إِلَّا بِأُمِّ الْقُرْآنِ».',
    rulings: [],
    references: ['al-Bayhaqī, Kitāb al-Qirāʾah Khalf al-Imām', 'al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'Take this ḥadīth for loud prayers; recommend reciting in quiet ones.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'Use this ḥadīth to show the Fātiḥah is not obligatory on the follower.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h21-p1',
      kind: 'narration',
      prompt: 'Name the narrator and sources of this ḥadīth.',
      modelAnswer: [
        'Narrator: Jābir ibn ʿAbd Allāh.',
        'Aḥmad ibn Manīʿ, Musnad.',
        'Imām Muḥammad, Muwaṭṭaʾ; al-Ṭaḥāwī.',
        'al-Dāraquṭnī.',
      ],
      criteria: [
        { id: 'c1', text: 'Narrator: Jābir.', marks: 1 },
        { id: 'c2', text: 'Aḥmad ibn Manīʿ.', marks: 1 },
        { id: 'c3', text: 'Muwaṭṭaʾ Muḥammad / al-Ṭaḥāwī.', marks: 1 },
        { id: 'c4', text: 'al-Dāraquṭnī.', marks: 1 },
      ],
    },
    {
      id: 'h21-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: ['“Whoever has an imām, the imām’s recitation is recitation for him.”'],
      criteria: [
        { id: 'c1', text: 'مَنْ كَانَ لَهُ إِمَامٌ: “whoever has an imām”.', marks: 3 },
        { id: 'c2', text: 'فَقِرَاءَةُ الْإِمَامِ: “the imām’s recitation”.', marks: 2 },
        { id: 'c3', text: 'لَهُ: “for him”.', marks: 2 },
        { id: 'c4', text: 'قِرَاءَةٌ as the khabar: “is recitation”.', marks: 3 },
      ],
    },
    {
      id: 'h21-p3',
      kind: 'fiqh',
      prompt: 'How do the Ḥanafīs answer the ḥadīth «لَا صَلَاةَ لِمَنْ لَمْ يَقْرَأْ بِفَاتِحَةِ الْكِتَابِ»?',
      modelAnswer: [
        'It is for the imām and the one praying alone.',
        'The addition «فَصَاعِدًا» would make an extra sūrah obligatory on the follower, which no one holds.',
        'Sufyān (Abū Dāwūd): «لِمَنْ يُصَلِّي وَحْدَهُ».',
        '«مَنْ كَانَ لَهُ إِمَامٌ …» shows the imām’s recitation counts for the follower.',
      ],
      criteria: [
        { id: 'c1', text: 'For the imām and munfarid.', marks: 3 },
        { id: 'c2', text: 'The «فَصَاعِدًا» argument.', marks: 3 },
        { id: 'c3', text: 'Sufyān’s statement.', marks: 2 },
        { id: 'c4', text: 'Link to this ḥadīth.', marks: 2 },
      ],
    },
    {
      id: 'h21-p4',
      kind: 'comparative',
      prompt: 'Assess ʿUbādah ibn al-Ṣāmit’s Fajr ḥadīth used by the Shāfiʿīs, as the Ḥanafīs do, and compare the two positions on reciting behind the imām.',
      modelAnswer: [
        'Makḥūl is a mudallis narrating with ʿan — not a proof; he also drops the shaykh’s shaykh.',
        'Nāfiʿ ibn Maḥmūd is mastūr al-ḥāl; Makḥūl from ʿUbādah directly is mursal.',
        'Shāfiʿī: the Fātiḥah obligatory on the follower — «لَا صَلَاةَ …», ʿUbādah.',
        'Ḥanafī: no recitation — «فَقِرَاءَةُ الْإِمَامِ لَهُ قِرَاءَةٌ», «فَأَنْصِتُوا», al-Aʿrāf 7:204.',
      ],
      criteria: [
        { id: 'c1', text: 'Makḥūl’s tadlīs.', marks: 4 },
        { id: 'c2', text: 'Nāfiʿ ibn Maḥmūd / irsāl.', marks: 3 },
        { id: 'c3', text: 'Shāfiʿī position.', marks: 4 },
        { id: 'c4', text: 'Ḥanafī position.', marks: 4 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h21-t1',
      chunks: [
        { id: 'a', arabic: 'مَنْ', english: 'Whoever' },
        { id: 'b', arabic: 'كَانَ لَهُ', english: 'has' },
        { id: 'c', arabic: 'إِمَامٌ', english: 'an imām' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['is an imām', 'prays alone'],
      note: 'كَانَ لَهُ = “has” (lit. “there is for him”).',
    },
    {
      id: 'h21-t2',
      chunks: [
        { id: 'a', arabic: 'فَقِرَاءَةُ الْإِمَامِ', english: 'the imām’s recitation' },
        { id: 'b', arabic: 'لَهُ', english: 'for him' },
        { id: 'c', arabic: 'قِرَاءَةٌ', english: 'is recitation' },
      ],
      englishOrder: ['a', 'c', 'b'],
      decoys: ['is not enough', 'for the imām'],
      note: 'The khabar قِرَاءَةٌ comes last; لَهُ is fronted for emphasis.',
    },
    {
      id: 'h21-t3',
      chunks: [
        { id: 'a', arabic: 'لَا صَلَاةَ', english: 'There is no prayer' },
        { id: 'b', arabic: 'لِمَنْ', english: 'for one who' },
        { id: 'c', arabic: 'لَمْ يَقْرَأْ', english: 'does not recite' },
        { id: 'd', arabic: 'بِفَاتِحَةِ الْكِتَابِ', english: 'the Opening of the Book' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['complete prayer', 'a long sūrah'],
      note: 'al-Bukhārī and Muslim — for the Ḥanafīs, about the imām and one alone.',
    },
    {
      id: 'h21-t4',
      chunks: [
        { id: 'a', arabic: 'قَالَ سُفْيَانُ', english: 'Sufyān said' },
        { id: 'b', arabic: 'لِمَنْ يُصَلِّي', english: '(It is) for one who prays' },
        { id: 'c', arabic: 'وَحْدَهُ', english: 'alone' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['behind the imām', 'in congregation'],
      note: 'Abū Dāwūd — a narrator of «لَا صَلَاةَ» explaining whom it covers.',
    },
  ],
};

export const hadith22: Hadith = {
  id: 22,
  number: 22,
  slug: 'h22',
  title: 'Saying āmīn — quietly',
  titleArabic: 'فَقُولُوا آمِينَ',
  topic: 'Āmīn after the Fātiḥah',
  keywords: ['Āmīn (آمين)', 'Jahr (جهر)', 'Ikhfāʾ (إخفاء)'],
  arabic: `عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ تَعَالَى عَنْهُ أَنَّ رَسُولَ اللَّهِ ${SAW} قَالَ: «إِذَا قَالَ الْإِمَامُ: ﴿غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ﴾ فَقُولُوا: آمِينَ، فَإِنَّهُ مَنْ وَافَقَ قَوْلُهُ قَوْلَ الْمَلَائِكَةِ غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ»`,
  translation:
    'Abū Hurayrah (may Allah be pleased with him) reported that the Messenger of Allah ﷺ said, “When the imām says, ‘not of those who have earned anger, nor of those who are astray’, say ‘Āmīn’, for whoever’s saying coincides with the saying of the angels, his past sins are forgiven.”',
  narratorAndSource: {
    narratorArabic: 'أَبُو هُرَيْرَةَ',
    narratorEnglish: 'Abū Hurayrah',
    sourceArabic: 'رَوَاهُ الْبُخَارِيُّ',
    sourceEnglish: 'al-Bukhārī',
    grading: 'Ṣaḥīḥ (al-Bukhārī).',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'The followers say āmīn at the end of the imām’s Fātiḥah; whoever’s āmīn coincides with the angels’ is forgiven his past sins.',
        'Ḥanafī inference: āmīn is said quietly. Had the imām’s āmīn been audible, the Prophet ﷺ would have tied the followers’ āmīn to the imām’s āmīn, not to «وَلَا الضَّالِّينَ».',
      ],
    },
    {
      heading: 'Answering «إِذَا أَمَّنَ الْإِمَامُ فَأَمِّنُوا» (from the notes)',
      points: [
        'The majority of muḥaddithūn explain «إِذَا أَمَّنَ» as «إِذَا أَرَادَ التَّأْمِينَ» — “when he intends to say āmīn”, which is when he finishes «وَلَا الضَّالِّينَ» — to reconcile the two narrations. On that reading, it does not prove āmīn is aloud.',
        'Aḥmad, al-Nasāʾī and al-Dārimī add: «فَإِنَّ الْإِمَامَ يَقُولُ آمِينَ» — “for the imām says āmīn”. Had it been audible there would be no need to tell them the imām says it.',
        'Qurʾān: «ادْعُوا رَبَّكُمْ تَضَرُّعًا وَخُفْيَةً» (al-Aʿrāf 7:55) — āmīn is a supplication, and the root rule in supplication is quietness (ikhfāʾ).',
      ],
    },
    {
      heading: 'Link to reciting behind the imām',
      points: [
        'Had the Fātiḥah been obligatory on the follower, the Prophet ﷺ would have said “when you have recited «وَلَا الضَّالِّينَ», say āmīn”; instead he tied it to the imām’s recitation.',
        'Another ḥadīth: «إِذَا أَمَّنَ الْقَارِئُ فَأَمِّنُوا» — only the imām is called “the reciter”, so the follower is not a reciter.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Āmīn is sunnah for the imām, the follower and one praying alone, and is said quietly in every prayer.',
    reading: 'The followers’ āmīn is tied to the imām’s «وَلَا الضَّالِّينَ»; «فَإِنَّ الْإِمَامَ يَقُولُ آمِينَ» would be needless if it were heard; āmīn is a duʿāʾ, and duʿāʾ is quiet (7:55).',
    rulings: [
      'Say «آمِينَ» quietly after «وَلَا الضَّالِّينَ», in loud and quiet prayers.',
      'Both āmīn (long alif) and amīn (short) are correct; do not stress the mīm (āmmīn).',
      'The follower says it when the imām finishes the Fātiḥah, even though he does not recite himself.',
    ],
    references: ['al-Hidāyah, Bāb Ṣifat al-Ṣalāh', 'Sharḥ Maʿānī al-Āthār (al-Ṭaḥāwī)', 'Ḥadīth 23 (Wāʾil: «أَخْفَى بِهَا صَوْتَهُ»)'],
  },
  shafiiRuling: {
    summary: 'In the loud prayers the imām and the followers say āmīn aloud.',
    reading:
      'Relying on «إِذَا أَمَّنَ الْإِمَامُ فَأَمِّنُوا» (al-Bukhārī and Muslim) — which implies they hear him — and Wāʾil: «وَرَفَعَ بِهَا صَوْتَهُ» (Abū Dāwūd, al-Tirmidhī).',
    rulings: ['The follower’s āmīn should coincide with the imām’s, not precede or follow it.'],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'The followers say āmīn quietly; in a report the imām does not say it in loud prayers.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'Aloud in the loud prayers, as with the Shāfiʿīs.', rulings: [] },
    { school: 'Salafī / Ahl al-Ḥadīth', summary: 'Aloud, relying on Wāʾil’s «رَفَعَ بِهَا صَوْتَهُ».', rulings: ['The Ḥanafīs reply with Wāʾil’s other wording «أَخْفَى بِهَا صَوْتَهُ» — Ḥadīth 23.'] },
  ],
  examPaper: [
    {
      id: 'h22-p1',
      kind: 'narration',
      prompt: 'Name the narrator and source of this ḥadīth, and the added wording in Aḥmad, al-Nasāʾī and al-Dārimī.',
      modelAnswer: [
        'Narrator: Abū Hurayrah.',
        'Source: al-Bukhārī.',
        'Ṣaḥīḥ.',
        'Added wording: «فَإِنَّ الْإِمَامَ يَقُولُ آمِينَ».',
      ],
      criteria: [
        { id: 'c1', text: 'Abū Hurayrah.', marks: 1 },
        { id: 'c2', text: 'al-Bukhārī.', marks: 1 },
        { id: 'c3', text: 'Ṣaḥīḥ.', marks: 1 },
        { id: 'c4', text: 'The added wording.', marks: 1 },
      ],
    },
    {
      id: 'h22-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: [
        '“When the imām says, ‘not of those who have earned anger, nor of those who are astray’, say ‘Āmīn’, for whoever’s saying coincides with the saying of the angels, his past sins are forgiven.”',
      ],
      criteria: [
        { id: 'c1', text: 'The āyah rendered accurately.', marks: 2 },
        { id: 'c2', text: 'فَقُولُوا آمِينَ: “say Āmīn”.', marks: 2 },
        { id: 'c3', text: 'مَنْ وَافَقَ قَوْلُهُ قَوْلَ الْمَلَائِكَةِ: “whoever’s saying coincides with the angels’”.', marks: 3 },
        { id: 'c4', text: 'غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ: “his past sins are forgiven”.', marks: 3 },
      ],
    },
    {
      id: 'h22-p3',
      kind: 'fiqh',
      prompt: 'Explain how the Ḥanafīs derive from this ḥadīth that āmīn is said quietly and that the follower does not recite the Fātiḥah.',
      modelAnswer: [
        'The followers’ āmīn is tied to the imām’s «وَلَا الضَّالِّينَ», not to his āmīn — so his āmīn is not heard.',
        '«فَإِنَّ الْإِمَامَ يَقُولُ آمِينَ» would be needless if it were audible.',
        'Āmīn is duʿāʾ; duʿāʾ is quiet (7:55).',
        'The follower’s āmīn depends on the imām’s recitation, not his own — he does not recite (cf. «إِذَا أَمَّنَ الْقَارِئُ»).',
      ],
      criteria: [
        { id: 'c1', text: 'Tied to «وَلَا الضَّالِّينَ».', marks: 3 },
        { id: 'c2', text: '«فَإِنَّ الْإِمَامَ يَقُولُ آمِينَ».', marks: 3 },
        { id: 'c3', text: 'Āyah 7:55.', marks: 2 },
        { id: 'c4', text: 'Follower does not recite.', marks: 2 },
      ],
    },
    {
      id: 'h22-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī and Shāfiʿī positions on saying āmīn aloud, and give the Ḥanafī answer to «إِذَا أَمَّنَ الْإِمَامُ فَأَمِّنُوا».',
      modelAnswer: [
        'Ḥanafī: quietly — this ḥadīth, «فَإِنَّ الْإِمَامَ يَقُولُ آمِينَ», 7:55, Wāʾil «أَخْفَى بِهَا صَوْتَهُ».',
        'Shāfiʿī: aloud in loud prayers — «إِذَا أَمَّنَ الْإِمَامُ فَأَمِّنُوا», Wāʾil «رَفَعَ بِهَا صَوْتَهُ».',
        'Answer: «إِذَا أَمَّنَ» means «إِذَا أَرَادَ التَّأْمِينَ» (majority of muḥaddithūn), reconciling the two narrations.',
        'So the narration does not establish jahr.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī position and evidence.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī position and evidence.', marks: 4 },
        { id: 'c3', text: '«إِذَا أَرَادَ التَّأْمِينَ».', marks: 4 },
        { id: 'c4', text: 'Conclusion.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h22-t1',
      chunks: [
        { id: 'a', arabic: 'إِذَا', english: 'When' },
        { id: 'b', arabic: 'قَالَ', english: 'says' },
        { id: 'c', arabic: 'الْإِمَامُ', english: 'the imām' },
        { id: 'd', arabic: 'وَلَا الضَّالِّينَ', english: '“nor of those astray”' },
        { id: 'e', arabic: 'فَقُولُوا آمِينَ', english: 'say “Āmīn”' },
      ],
      englishOrder: ['a', 'c', 'b', 'd', 'e'],
      decoys: ['says “Āmīn”', 'be silent'],
      note: 'The followers’ āmīn is tied to the end of the Fātiḥah, not the imām’s āmīn.',
    },
    {
      id: 'h22-t2',
      chunks: [
        { id: 'a', arabic: 'فَإِنَّهُ مَنْ', english: 'for whoever' },
        { id: 'b', arabic: 'وَافَقَ قَوْلُهُ', english: 'whose saying coincides with' },
        { id: 'c', arabic: 'قَوْلَ الْمَلَائِكَةِ', english: 'the saying of the angels' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['precedes', 'the saying of the imām'],
      note: 'قَوْلُهُ is the fāʿil of وَافَقَ; قَوْلَ الْمَلَائِكَةِ its mafʿūl.',
    },
    {
      id: 'h22-t3',
      chunks: [
        { id: 'a', arabic: 'غُفِرَ لَهُ', english: 'are forgiven' },
        { id: 'b', arabic: 'مَا تَقَدَّمَ', english: 'what came before' },
        { id: 'c', arabic: 'مِنْ ذَنْبِهِ', english: 'of his sins' },
      ],
      englishOrder: ['b', 'c', 'a'],
      decoys: ['what comes after', 'are recorded'],
      note: 'Passive verb first; English puts the subject (“his past sins”) first.',
    },
    {
      id: 'h22-t4',
      chunks: [
        { id: 'a', arabic: 'فَإِنَّ الْإِمَامَ', english: 'for the imām' },
        { id: 'b', arabic: 'يَقُولُ', english: 'says' },
        { id: 'c', arabic: 'آمِينَ', english: '“Āmīn”' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['loudly', 'recites'],
      note: 'Aḥmad, al-Nasāʾī, al-Dārimī — no need to tell them if it were heard.',
    },
  ],
};
