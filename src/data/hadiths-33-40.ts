/* ==========================================================================
   al-Arbaʿūn al-Ḥanafiyyah — Ḥadīths 33–40 (sajdat al-sahw, duʿāʾ after the
   prayer, the imām, dhikr after the prayer, ishrāq, understanding the dīn)
   Same shape as Ḥadīths 1–2 in ./hadiths.ts; listed there in the export.
   Source: Arbaʿūn Ḥanafiyyah (Koṭalwī), English translation, with notes.
   Ḥarakāt added; other-madhhab positions from the standard works.
   ========================================================================== */
import type { Hadith } from './hadiths';

const SAW = 'صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ';

export const hadith33: Hadith = {
  id: 33,
  number: 33,
  slug: 'h33',
  title: 'Sajdat al-sahw after the salām',
  titleArabic: 'ثُمَّ لِيُسَلِّمْ ثُمَّ يَسْجُدُ سَجْدَتَيْنِ',
  topic: 'The prostration of forgetfulness',
  keywords: ['Sajdat al-Sahw (سجدة السهو)', 'Taḥarrī (تحري)', 'Shakk (شك)'],
  arabic: `عَنْ عَبْدِ اللَّهِ بْنِ مَسْعُودٍ رَضِيَ اللَّهُ تَعَالَى عَنْهُ أَنَّ رَسُولَ اللَّهِ ${SAW} قَالَ: «إِذَا شَكَّ أَحَدُكُمْ فِي صَلَاتِهِ فَلْيَتَحَرَّ الصَّوَابَ فَلْيُتِمَّ عَلَيْهِ، ثُمَّ لِيُسَلِّمْ، ثُمَّ يَسْجُدُ سَجْدَتَيْنِ»`,
  translation:
    'ʿAbd Allāh ibn Masʿūd (may Allah be pleased with him) reported that the Messenger of Allah ﷺ said, “When one of you is in doubt in his prayer, let him aim for what is correct and complete his prayer on that basis; then let him say the salām, then make two prostrations.”',
  narratorAndSource: {
    narratorArabic: 'عَبْدُ اللَّهِ بْنُ مَسْعُودٍ',
    narratorEnglish: 'ʿAbd Allāh ibn Masʿūd',
    sourceArabic: 'مُتَّفَقٌ عَلَيْهِ',
    sourceEnglish: 'al-Bukhārī and Muslim',
    grading: 'Ṣaḥīḥ (agreed upon).',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'One in doubt about how much he has prayed uses his best judgment (taḥarrī), completes the prayer on it, says the salām, and then makes the two prostrations of forgetfulness.',
        'So sajdat al-sahw comes after the salām.',
      ],
    },
    {
      heading: 'Supporting ḥadīth (from the notes)',
      points: [
        'Abū Dāwūd (from Thawbān): «لِكُلِّ سَهْوٍ سَجْدَتَانِ بَعْدَ مَا يُسَلِّمُ» — “for every forgetfulness there are two prostrations after the salām.”',
        'This is exactly the position of Imām Abū Ḥanīfah.',
      ],
    },
    {
      heading: 'How it is done (beyond the notes)',
      points: [
        'After the tashahhud, say one salām to the right, make two sajdahs, sit, recite the tashahhud again, the ṣalawāt and duʿāʾ, then end with the salām.',
        'Doubt: if it is his first time doubting, he starts again; if it happens to him often, he acts on taḥarrī; if he has no preponderant view, he builds on the lesser number.',
        'Reports of the Prophet ﷺ prostrating before the salām show that it is also permissible; the dispute is over which is better.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Sajdat al-sahw is wājib for leaving a wājib or delaying a farḍ by mistake, and is done after the salām.',
    reading: '«ثُمَّ لِيُسَلِّمْ ثُمَّ يَسْجُدُ سَجْدَتَيْنِ» and «لِكُلِّ سَهْوٍ سَجْدَتَانِ بَعْدَ مَا يُسَلِّمُ» — the order is given in words (qawlī).',
    rulings: [
      'One salām to the right, two sajdahs, tashahhud, ṣalawāt, salām.',
      'Prostrating before the salām is still valid.',
      'Several mistakes in one prayer: one sajdat al-sahw covers them all.',
    ],
    references: ['al-Hidāyah, Bāb Sujūd al-Sahw', 'Sunan Abī Dāwūd'],
  },
  shafiiRuling: {
    summary: 'Sajdat al-sahw is sunnah and done before the salām.',
    reading: 'Abū Saʿīd al-Khudrī (Muslim): «فَلْيَطْرَحِ الشَّكَّ وَلْيَبْنِ عَلَى مَا اسْتَيْقَنَ، ثُمَّ يَسْجُدُ سَجْدَتَيْنِ قَبْلَ أَنْ يُسَلِّمَ»; and Ibn Buḥaynah — he ﷺ prostrated before the salām.',
    rulings: ['On doubt, build on certainty (the lesser number).'],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'Before the salām for something missing; after it for something added.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'Before the salām, except in the cases where the ḥadīth places it after.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h33-p1',
      kind: 'narration',
      prompt: 'Name the narrator and source of this ḥadīth, and the supporting ḥadīth in Abū Dāwūd.',
      modelAnswer: ['Narrator: ʿAbd Allāh ibn Masʿūd.', 'Source: al-Bukhārī and Muslim.', 'Ṣaḥīḥ.', 'Abū Dāwūd: «لِكُلِّ سَهْوٍ سَجْدَتَانِ بَعْدَ مَا يُسَلِّمُ».'],
      criteria: [
        { id: 'c1', text: 'Ibn Masʿūd.', marks: 1 },
        { id: 'c2', text: 'Muttafaq ʿalayh.', marks: 1 },
        { id: 'c3', text: 'Ṣaḥīḥ.', marks: 1 },
        { id: 'c4', text: 'Abū Dāwūd’s ḥadīth.', marks: 1 },
      ],
    },
    {
      id: 'h33-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: [
        '“When one of you is in doubt in his prayer, let him aim for what is correct and complete his prayer on that basis; then let him say the salām, then make two prostrations.”',
      ],
      criteria: [
        { id: 'c1', text: 'إِذَا شَكَّ أَحَدُكُمْ فِي صَلَاتِهِ rendered.', marks: 2 },
        { id: 'c2', text: 'فَلْيَتَحَرَّ الصَّوَابَ: “aim for what is correct”.', marks: 2 },
        { id: 'c3', text: 'فَلْيُتِمَّ عَلَيْهِ: “complete on that basis”.', marks: 3 },
        { id: 'c4', text: 'ثُمَّ لِيُسَلِّمْ ثُمَّ يَسْجُدُ سَجْدَتَيْنِ rendered in order.', marks: 3 },
      ],
    },
    {
      id: 'h33-p3',
      kind: 'fiqh',
      prompt: 'Explain the Ḥanafī method of sajdat al-sahw and what one does when in doubt about the number of rakʿahs.',
      modelAnswer: [
        'After the tashahhud: one salām to the right, two sajdahs, tashahhud, ṣalawāt, duʿāʾ, salām.',
        'Evidence: this ḥadīth and «لِكُلِّ سَهْوٍ سَجْدَتَانِ بَعْدَ مَا يُسَلِّمُ».',
        'First-time doubt: restart; frequent doubt: taḥarrī.',
        'No preponderant view: build on the lesser number.',
      ],
      criteria: [
        { id: 'c1', text: 'Method.', marks: 3 },
        { id: 'c2', text: 'Evidence.', marks: 3 },
        { id: 'c3', text: 'Restart / taḥarrī.', marks: 2 },
        { id: 'c4', text: 'Lesser number.', marks: 2 },
      ],
    },
    {
      id: 'h33-p4',
      kind: 'comparative',
      prompt: 'Compare the schools on whether sajdat al-sahw is before or after the salām, with their evidence.',
      modelAnswer: [
        'Ḥanafī: after — Ibn Masʿūd, Thawbān.',
        'Shāfiʿī: before — Abū Saʿīd, Ibn Buḥaynah.',
        'Mālikī: before for a deficiency, after for an addition.',
        'Ḥanbalī: before, except where the text says after. All agree either is valid; the dispute is the better way.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī.', marks: 4 },
        { id: 'c3', text: 'Mālikī.', marks: 3 },
        { id: 'c4', text: 'Ḥanbalī / validity.', marks: 4 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h33-t1',
      chunks: [
        { id: 'a', arabic: 'إِذَا شَكَّ', english: 'When … is in doubt' },
        { id: 'b', arabic: 'أَحَدُكُمْ', english: 'one of you' },
        { id: 'c', arabic: 'فِي صَلَاتِهِ', english: 'in his prayer' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['forgets', 'after his prayer'],
      note: 'شَكٌّ: equal doubt between two possibilities.',
    },
    {
      id: 'h33-t2',
      chunks: [
        { id: 'a', arabic: 'فَلْيَتَحَرَّ', english: 'let him aim for' },
        { id: 'b', arabic: 'الصَّوَابَ', english: 'what is correct' },
        { id: 'c', arabic: 'فَلْيُتِمَّ عَلَيْهِ', english: 'and complete on that basis' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['let him restart', 'the lesser number'],
      note: 'تَحَرٍّ: seeking the most likely answer.',
    },
    {
      id: 'h33-t3',
      chunks: [
        { id: 'a', arabic: 'ثُمَّ لِيُسَلِّمْ', english: 'then let him say the salām' },
        { id: 'b', arabic: 'ثُمَّ يَسْجُدُ', english: 'then make' },
        { id: 'c', arabic: 'سَجْدَتَيْنِ', english: 'two prostrations' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['before the salām', 'one prostration'],
      note: 'ثُمَّ shows the order: salām first.',
    },
    {
      id: 'h33-t4',
      chunks: [
        { id: 'a', arabic: 'لِكُلِّ سَهْوٍ', english: 'For every forgetfulness' },
        { id: 'b', arabic: 'سَجْدَتَانِ', english: 'there are two prostrations' },
        { id: 'c', arabic: 'بَعْدَ مَا يُسَلِّمُ', english: 'after he says the salām' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['before he says the salām', 'one prostration'],
      note: 'Thawbān (Abū Dāwūd).',
    },
  ],
};

export const hadith34: Hadith = {
  id: 34,
  number: 34,
  slug: 'h34',
  title: 'The duʿāʾ most heard — after the obligatory prayers',
  titleArabic: 'وَدُبُرَ الصَّلَوَاتِ الْمَكْتُوبَاتِ',
  topic: 'Duʿāʾ after the prayer',
  keywords: ['Duʿāʾ baʿd al-Ṣalāh (دعاء بعد الصلاة)', 'Dubur al-Ṣalāh (دبر الصلاة)'],
  arabic: `عَنْ أَبِي أُمَامَةَ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: قِيلَ: يَا رَسُولَ اللَّهِ، أَيُّ الدُّعَاءِ أَسْمَعُ؟ قَالَ: «جَوْفَ اللَّيْلِ الْآخِرِ، وَدُبُرَ الصَّلَوَاتِ الْمَكْتُوبَاتِ»`,
  translation:
    'Abū Umāmah (may Allah be pleased with him) said: It was asked, “O Messenger of Allah, which duʿāʾ is most heard?” He said, “In the depth of the last part of the night, and after the obligatory prayers.”',
  narratorAndSource: {
    narratorArabic: 'أَبُو أُمَامَةَ',
    narratorEnglish: 'Abū Umāmah',
    sourceArabic: 'رَوَاهُ التِّرْمِذِيُّ',
    sourceEnglish: 'al-Tirmidhī',
    grading: 'Ḥasan (al-Tirmidhī).',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        '«أَسْمَعُ» — most heard, i.e. most likely to be answered.',
        'Two times are named: the depth of the last third of the night, and after the farḍ prayers.',
        'From the notes: so it is fitting to make duʿāʾ after the prayer.',
      ],
    },
    {
      heading: 'The meaning of «دُبُرَ» (beyond the notes)',
      points: [
        'دُبُرٌ means “the end / after”. The Ḥanafīs and most scholars take it as after the salām.',
        'Some, such as Ibn Taymiyyah, held that duʿāʾ “at the end of the prayer” is best before the salām, and dhikr after it. The ḥadīth’s «الصَّلَوَاتِ الْمَكْتُوبَاتِ» covers both.',
        'In the prayers followed by sunnah (Ẓuhr, Maghrib, ʿIshāʾ), the Ḥanafīs prefer keeping the duʿāʾ short — «اللَّهُمَّ أَنْتَ السَّلَامُ…» — and then praying the sunnah.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Duʿāʾ after the farḍ prayers is recommended (mustaḥabb); it is a time when duʿāʾ is answered.',
    reading: '«وَدُبُرَ الصَّلَوَاتِ الْمَكْتُوبَاتِ» — after the salām.',
    rulings: [
      'Short after prayers followed by a sunnah; longer after Fajr and ʿAṣr.',
      'Raising the hands in duʿāʾ is sunnah (Ḥadīth 35).',
    ],
    references: ['Sunan al-Tirmidhī, Kitāb al-Daʿawāt', 'Radd al-Muḥtār'],
  },
  shafiiRuling: {
    summary: 'Duʿāʾ and dhikr after the prayer are recommended for the imām, the follower and one praying alone.',
    reading: 'This ḥadīth and the adhkār narrated after the salām.',
    rulings: ['The imām keeps them quiet unless teaching.'],
    references: ['al-Nawawī, al-Adhkār'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'Recommended; Mālik disliked the imām staying in his place long after the salām.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'Recommended, especially after Fajr and ʿAṣr.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h34-p1',
      kind: 'narration',
      prompt: 'Name the narrator, source and grading of this ḥadīth, and the two times it names.',
      modelAnswer: ['Narrator: Abū Umāmah.', 'Source: al-Tirmidhī.', 'Ḥasan.', 'The last part of the night; after the farḍ prayers.'],
      criteria: [
        { id: 'c1', text: 'Abū Umāmah.', marks: 1 },
        { id: 'c2', text: 'al-Tirmidhī.', marks: 1 },
        { id: 'c3', text: 'Ḥasan.', marks: 1 },
        { id: 'c4', text: 'Two times.', marks: 1 },
      ],
    },
    {
      id: 'h34-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: [
        'It was asked, “O Messenger of Allah, which duʿāʾ is most heard?” He said, “In the depth of the last part of the night, and after the obligatory prayers.”',
      ],
      criteria: [
        { id: 'c1', text: 'قِيلَ: passive “it was asked”.', marks: 2 },
        { id: 'c2', text: 'أَيُّ الدُّعَاءِ أَسْمَعُ: “which duʿāʾ is most heard”.', marks: 2 },
        { id: 'c3', text: 'جَوْفَ اللَّيْلِ الْآخِرِ rendered.', marks: 3 },
        { id: 'c4', text: 'دُبُرَ الصَّلَوَاتِ الْمَكْتُوبَاتِ rendered.', marks: 3 },
      ],
    },
    {
      id: 'h34-p3',
      kind: 'fiqh',
      prompt: 'What does this ḥadīth prove about duʿāʾ after the prayer, and how do the Ḥanafīs apply it to prayers followed by a sunnah?',
      modelAnswer: [
        'Duʿāʾ after the farḍ prayers is more likely to be answered — so it is mustaḥabb.',
        '«دُبُرَ» = after the salām.',
        'Before a sunnah prayer: keep it short («اللَّهُمَّ أَنْتَ السَّلَامُ…»).',
        'After Fajr and ʿAṣr it may be longer.',
      ],
      criteria: [
        { id: 'c1', text: 'Mustaḥabb.', marks: 3 },
        { id: 'c2', text: 'Meaning of دُبُر.', marks: 3 },
        { id: 'c3', text: 'Short before sunnah.', marks: 2 },
        { id: 'c4', text: 'Longer after Fajr/ʿAṣr.', marks: 2 },
      ],
    },
    {
      id: 'h34-p4',
      kind: 'comparative',
      prompt: 'Discuss the two readings of «دُبُرَ الصَّلَوَاتِ» and the positions on duʿāʾ after the prayer.',
      modelAnswer: [
        'Majority (Ḥanafī included): after the salām.',
        'Ibn Taymiyyah and some others: duʿāʾ at the end of the prayer before the salām is best; dhikr after.',
        'All four schools recommend duʿāʾ and dhikr after the prayer.',
        'The word covers the end of the prayer and what follows it.',
      ],
      criteria: [
        { id: 'c1', text: 'After salām.', marks: 4 },
        { id: 'c2', text: 'Before salām view.', marks: 4 },
        { id: 'c3', text: 'Agreement of the schools.', marks: 4 },
        { id: 'c4', text: 'Linguistic point.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h34-t1',
      chunks: [
        { id: 'a', arabic: 'قِيلَ', english: 'It was asked' },
        { id: 'b', arabic: 'يَا رَسُولَ اللَّهِ', english: 'O Messenger of Allah' },
      ],
      englishOrder: ['a', 'b'],
      decoys: ['He asked', 'O Prophet'],
      note: 'قِيلَ — passive of قَالَ.',
    },
    {
      id: 'h34-t2',
      chunks: [
        { id: 'a', arabic: 'أَيُّ', english: 'which' },
        { id: 'b', arabic: 'الدُّعَاءِ', english: 'duʿāʾ' },
        { id: 'c', arabic: 'أَسْمَعُ', english: 'is most heard' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['is longest', 'is loudest'],
      note: 'أَسْمَعُ — ism tafḍīl: most likely to be answered.',
    },
    {
      id: 'h34-t3',
      chunks: [
        { id: 'a', arabic: 'جَوْفَ', english: 'In the depth of' },
        { id: 'b', arabic: 'اللَّيْلِ', english: 'the night' },
        { id: 'c', arabic: 'الْآخِرِ', english: 'the last part of' },
      ],
      englishOrder: ['a', 'c', 'b'],
      decoys: ['the first part of', 'the day'],
      note: 'الْآخِرِ describes the (part of the) night.',
    },
    {
      id: 'h34-t4',
      chunks: [
        { id: 'a', arabic: 'وَدُبُرَ', english: 'and after' },
        { id: 'b', arabic: 'الصَّلَوَاتِ', english: 'the prayers' },
        { id: 'c', arabic: 'الْمَكْتُوبَاتِ', english: 'obligatory' },
      ],
      englishOrder: ['a', 'c', 'b'],
      decoys: ['voluntary', 'before'],
      note: 'English puts the adjective first.',
    },
  ],
};

export const hadith35: Hadith = {
  id: 35,
  number: 35,
  slug: 'h35',
  title: 'Spreading the palms in duʿāʾ after every prayer',
  titleArabic: 'بَسَطَ كَفَّيْهِ فِي دُبُرِ كُلِّ صَلَاةٍ',
  topic: 'Raising the hands in duʿāʾ after the prayer',
  keywords: ['Rafʿ al-Yadayn fī al-Duʿāʾ (رفع اليدين في الدعاء)', 'Duʿāʾ baʿd al-Ṣalāh (دعاء بعد الصلاة)', 'Faḍāʾil al-Aʿmāl (فضائل الأعمال)'],
  arabic: `عَنْ أَنَسِ بْنِ مَالِكٍ رَضِيَ اللَّهُ تَعَالَى عَنْهُ عَنِ النَّبِيِّ ${SAW} قَالَ: «مَا مِنْ عَبْدٍ يَبْسُطُ كَفَّيْهِ فِي دُبُرِ كُلِّ صَلَاةٍ ثُمَّ يَقُولُ: اللَّهُمَّ إِلَهِي وَإِلَهَ إِبْرَاهِيمَ وَإِسْحَاقَ وَيَعْقُوبَ، وَإِلَهَ جِبْرِيلَ وَمِيكَائِيلَ وَإِسْرَافِيلَ، أَسْأَلُكَ أَنْ تَسْتَجِيبَ دَعْوَتِي فَإِنِّي مُضْطَرٌّ، وَتَعْصِمَنِي فِي دِينِي فَإِنِّي مُبْتَلًى، وَتَنَالَنِي بِرَحْمَتِكَ فَإِنِّي مُذْنِبٌ، وَتَنْفِيَ عَنِّي الْفَقْرَ فَإِنِّي مُتَمَسْكِنٌ — إِلَّا كَانَ حَقًّا عَلَى اللَّهِ عَزَّ وَجَلَّ أَنْ لَا يَرُدَّ يَدَيْهِ خَائِبَتَيْنِ»`,
  translation:
    'Anas ibn Mālik (may Allah be pleased with him) reported that the Prophet ﷺ said, “There is no servant who spreads his palms after every prayer and then says: ‘O Allah, my God and the God of Ibrāhīm, Isḥāq and Yaʿqūb, and the God of Jibrīl, Mīkāʾīl and Isrāfīl, I ask You to answer my supplication, for I am in dire need; to protect me in my religion, for I am being tested; to reach me with Your mercy, for I am a sinner; and to remove poverty from me, for I am destitute’ — except that it is a right upon Allah, Mighty and Majestic, not to turn his hands back empty.”',
  narratorAndSource: {
    narratorArabic: 'أَنَسُ بْنُ مَالِكٍ',
    narratorEnglish: 'Anas ibn Mālik',
    sourceArabic: 'رَوَاهُ ابْنُ السُّنِّيِّ فِي عَمَلِ الْيَوْمِ وَاللَّيْلَةِ',
    sourceEnglish: 'Ibn al-Sunnī, ʿAmal al-Yawm wa-l-Laylah',
    grading: 'The muḥaddithūn grade its chain weak; it is cited for virtues (faḍāʾil), and raising the hands in duʿāʾ is established by other ḥadīths.',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'Whoever spreads his hands after every prayer and says this duʿāʾ — Allah has taken it upon Himself not to send his hands back empty.',
        'From the notes: one should make duʿāʾ after the prayer with raised hands; those who do not make duʿāʾ after the prayer remain deprived.',
      ],
    },
    {
      heading: 'The janāzah prayer (from the notes)',
      points: [
        'The author argues that the janāzah prayer is, in one respect, a prayer, so «كُلِّ صَلَاةٍ» includes it — and duʿāʾ with raised hands should be made after it too.',
        'Beyond the notes: many Ḥanafī texts (e.g. al-Bazzāziyyah, al-Khulāṣah) say not to stand for a further duʿāʾ after the janāzah salām, since the janāzah prayer is itself a duʿāʾ. This is a known dispute among later Ḥanafīs of the subcontinent; know both positions for the exam.',
      ],
    },
    {
      heading: 'Raising the hands in duʿāʾ (beyond the notes)',
      points: [
        'Salmān (Abū Dāwūd, al-Tirmidhī): «إِنَّ رَبَّكُمْ حَيِيٌّ كَرِيمٌ يَسْتَحْيِي مِنْ عَبْدِهِ إِذَا رَفَعَ يَدَيْهِ إِلَيْهِ أَنْ يَرُدَّهُمَا صِفْرًا» — the general sunnah of raising the hands in duʿāʾ.',
        'The notes’ text reads «خَائِبِينَ»; the common wording is «خَائِبَتَيْنِ» (dual, agreeing with يَدَيْهِ), used here.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Making duʿāʾ after the farḍ prayers with raised hands is mustaḥabb.',
    reading: 'This ḥadīth for virtue, and the general ḥadīths on raising the hands in duʿāʾ.',
    rulings: [
      'Raise the hands to the chest, palms open towards the sky, then wipe the face after.',
      'After the janāzah prayer: the notes’ author says raise the hands in duʿāʾ; many classical Ḥanafī texts say do not stand for a separate duʿāʾ.',
    ],
    references: ['ʿAmal al-Yawm wa-l-Laylah (Ibn al-Sunnī)', 'Sunan Abī Dāwūd, Bāb al-Duʿāʾ', 'Radd al-Muḥtār'],
  },
  shafiiRuling: {
    summary: 'Duʿāʾ after the prayer is recommended, and raising the hands in duʿāʾ is sunnah in general.',
    reading: 'The general ḥadīths on raising the hands.',
    rulings: [],
    references: ['al-Nawawī, al-Adhkār'],
  },
  otherMadhhabs: [
    { school: 'Ḥanbalī', summary: 'Raising the hands in duʿāʾ is recommended.', rulings: [] },
    { school: 'Salafī / Ahl al-Ḥadīth', summary: 'Some hold that a regular collective duʿāʾ with raised hands after every farḍ is not established, since this ḥadīth is weak.', rulings: ['Reply: a weak ḥadīth is acted on in virtues, and raising the hands in duʿāʾ is proven generally.'] },
  ],
  examPaper: [
    {
      id: 'h35-p1',
      kind: 'narration',
      prompt: 'Give the narrator and source of this ḥadīth, its strength, and why it may still be acted on.',
      modelAnswer: ['Narrator: Anas ibn Mālik.', 'Source: Ibn al-Sunnī, ʿAmal al-Yawm wa-l-Laylah.', 'Its chain is weak.', 'Acted on in faḍāʾil; raising the hands is proven elsewhere.'],
      criteria: [
        { id: 'c1', text: 'Anas.', marks: 1 },
        { id: 'c2', text: 'Ibn al-Sunnī.', marks: 1 },
        { id: 'c3', text: 'Weak.', marks: 1 },
        { id: 'c4', text: 'Faḍāʾil / support.', marks: 1 },
      ],
    },
    {
      id: 'h35-p2',
      kind: 'translation',
      prompt: 'Translate the duʿāʾ and the promise at the end of the ḥadīth.',
      modelAnswer: [
        '“I ask You to answer my supplication, for I am in dire need; to protect me in my religion, for I am being tested; to reach me with Your mercy, for I am a sinner; and to remove poverty from me, for I am destitute” — it is a right upon Allah not to turn his hands back empty.',
      ],
      criteria: [
        { id: 'c1', text: 'تَسْتَجِيبَ دَعْوَتِي فَإِنِّي مُضْطَرٌّ rendered.', marks: 2 },
        { id: 'c2', text: 'تَعْصِمَنِي فِي دِينِي فَإِنِّي مُبْتَلًى rendered.', marks: 2 },
        { id: 'c3', text: 'The last two requests with reasons.', marks: 3 },
        { id: 'c4', text: 'حَقًّا عَلَى اللَّهِ … خَائِبَتَيْنِ rendered.', marks: 3 },
      ],
    },
    {
      id: 'h35-p3',
      kind: 'fiqh',
      prompt: 'What do the notes derive from this ḥadīth, and how do they apply it to the janāzah prayer?',
      modelAnswer: [
        'Duʿāʾ after the prayer with raised hands; those who leave it are deprived.',
        'The janāzah is in one respect a prayer, so «كُلِّ صَلَاةٍ» includes it.',
        'So, per the notes, raise the hands in duʿāʾ after the janāzah.',
        'Other Ḥanafī texts: no separate duʿāʾ standing after the janāzah salām.',
      ],
      criteria: [
        { id: 'c1', text: 'Duʿāʾ with raised hands.', marks: 3 },
        { id: 'c2', text: '«كُلِّ صَلَاةٍ» argument.', marks: 3 },
        { id: 'c3', text: 'Notes’ conclusion.', marks: 2 },
        { id: 'c4', text: 'Other Ḥanafī view.', marks: 2 },
      ],
    },
    {
      id: 'h35-p4',
      kind: 'comparative',
      prompt: 'Discuss the positions on raising the hands in duʿāʾ after the farḍ prayers, and the use of a weak ḥadīth here.',
      modelAnswer: [
        'Ḥanafī and the schools generally: duʿāʾ after the prayer is recommended; raising the hands is a general sunnah (Salmān’s ḥadīth).',
        'Some Ahl al-Ḥadīth: the regular raised-hands duʿāʾ after every farḍ is not established; this ḥadīth is weak.',
        'Reply: weak ḥadīths are accepted in faḍāʾil when not severely weak and under a proven general principle.',
        'The principle (raising the hands in duʿāʾ, duʿāʾ after the prayer) is proven by sound ḥadīths.',
      ],
      criteria: [
        { id: 'c1', text: 'Majority view.', marks: 4 },
        { id: 'c2', text: 'Objection.', marks: 4 },
        { id: 'c3', text: 'Faḍāʾil principle.', marks: 4 },
        { id: 'c4', text: 'Sound general proofs.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h35-t1',
      chunks: [
        { id: 'a', arabic: 'مَا مِنْ عَبْدٍ', english: 'There is no servant' },
        { id: 'b', arabic: 'يَبْسُطُ كَفَّيْهِ', english: 'who spreads his palms' },
        { id: 'c', arabic: 'فِي دُبُرِ كُلِّ صَلَاةٍ', english: 'after every prayer' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['before every prayer', 'folds his hands'],
      note: 'مَا مِنْ … إِلَّا — a strong “every … will”.',
    },
    {
      id: 'h35-t2',
      chunks: [
        { id: 'a', arabic: 'أَسْأَلُكَ', english: 'I ask You' },
        { id: 'b', arabic: 'أَنْ تَسْتَجِيبَ دَعْوَتِي', english: 'to answer my supplication' },
        { id: 'c', arabic: 'فَإِنِّي مُضْطَرٌّ', english: 'for I am in dire need' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['for I am rich', 'to forgive me'],
      note: 'Each request is followed by its reason (فَإِنِّي…).',
    },
    {
      id: 'h35-t3',
      chunks: [
        { id: 'a', arabic: 'وَتَعْصِمَنِي فِي دِينِي', english: 'and to protect me in my religion' },
        { id: 'b', arabic: 'فَإِنِّي مُبْتَلًى', english: 'for I am being tested' },
        { id: 'c', arabic: 'وَتَنَالَنِي بِرَحْمَتِكَ', english: 'and to reach me with Your mercy' },
        { id: 'd', arabic: 'فَإِنِّي مُذْنِبٌ', english: 'for I am a sinner' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['for I am pious', 'Your anger'],
      note: 'The verbs are manṣūb, joined to أَنْ تَسْتَجِيبَ.',
    },
    {
      id: 'h35-t4',
      chunks: [
        { id: 'a', arabic: 'إِلَّا كَانَ حَقًّا', english: 'except that it is a right' },
        { id: 'b', arabic: 'عَلَى اللَّهِ', english: 'upon Allah' },
        { id: 'c', arabic: 'أَنْ لَا يَرُدَّ يَدَيْهِ', english: 'not to turn his hands back' },
        { id: 'd', arabic: 'خَائِبَتَيْنِ', english: 'empty' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['full', 'his face'],
      note: 'A right Allah has placed on Himself by His promise.',
    },
  ],
};

export const hadith36: Hadith = {
  id: 36,
  number: 36,
  slug: 'h36',
  title: 'Make the best of you your imāms',
  titleArabic: 'اجْعَلُوا أَئِمَّتَكُمْ خِيَارَكُمْ',
  topic: 'Who should lead the prayer',
  keywords: ['Imāmah (إمامة)', 'Iqtidāʾ (اقتداء)'],
  arabic: `عَنِ ابْنِ عَبَّاسٍ رَضِيَ اللَّهُ تَعَالَى عَنْهُمَا قَالَ: قَالَ رَسُولُ اللَّهِ ${SAW}: «اجْعَلُوا أَئِمَّتَكُمْ خِيَارَكُمْ، فَإِنَّهُمْ وَفْدُكُمْ فِيمَا بَيْنَكُمْ وَبَيْنَ رَبِّكُمْ»`,
  translation:
    'Ibn ʿAbbās (may Allah be pleased with them both) said: The Messenger of Allah ﷺ said, “Make the best of you your imāms, for they are your delegation between you and your Lord.”',
  narratorAndSource: {
    narratorArabic: 'عَبْدُ اللَّهِ بْنُ عَبَّاسٍ',
    narratorEnglish: 'ʿAbd Allāh ibn ʿAbbās',
    sourceArabic: 'رَوَاهُ الدَّارَقُطْنِيُّ',
    sourceEnglish: 'al-Dāraquṭnī',
    grading: 'Its chain is weak (al-Dāraquṭnī, al-Bayhaqī); its meaning is supported by «يَؤُمُّ الْقَوْمَ أَقْرَؤُهُمْ لِكِتَابِ اللَّهِ» (Muslim).',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'The imām represents the people before Allah — a delegation (wafd) is sent with the best — so the most excellent should lead.',
        'The notes’ copy reads «إِجْمَعُوا»; the narration is «اجْعَلُوا», used here.',
      ],
    },
    {
      heading: 'The author’s application (from the notes)',
      points: [
        'The author argues that one whose creed (ʿaqīdah) is not sound cannot be “the best”, and names groups he holds to be such — Wahhābīs, Mirzāʾīs (Qādiyānīs), Shīʿah and Ahl al-Qurʾān — saying prayer should not be prayed behind them.',
        'This is the author’s own application within the debates of his time and place; learn it as his position.',
      ],
    },
    {
      heading: 'The classical Ḥanafī rule (beyond the notes)',
      points: [
        'Most entitled to lead: the most knowledgeable in the rulings of prayer, then the best reciter, then the most pious, then the oldest (al-Hidāyah).',
        'Praying behind a fāsiq or a mubtadiʿ is valid but makrūh taḥrīman; one should look for another imām. If his belief amounts to kufr (e.g. denying the finality of prophethood), the prayer behind him is not valid.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'The most excellent in knowledge, recitation and piety should be made imām; praying behind a fāsiq or innovator is valid but makrūh; behind one whose belief is kufr it is invalid.',
    reading: 'The imām is the people’s representative (wafd) before Allah, so the best should be chosen.',
    rulings: [
      'Order: most knowledgeable in fiqh of the prayer, best reciter, most pious, oldest.',
      'Behind a fāsiq / mubtadiʿ: valid, makrūh taḥrīman.',
      'Behind one whose belief reaches kufr: not valid.',
    ],
    references: ['al-Hidāyah, Bāb al-Imāmah', 'Radd al-Muḥtār', 'Sunan al-Dāraquṭnī'],
  },
  shafiiRuling: {
    summary: 'The best is preferred; praying behind a fāsiq is valid but disliked.',
    reading: 'Ibn ʿUmar prayed behind al-Ḥajjāj (al-Bukhārī).',
    rulings: ['Order: most knowledgeable in fiqh, then best reciter, then most pious.'],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'Prayer behind an open fāsiq is, in one view, to be repeated.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'The best reciter is put first («يَؤُمُّ الْقَوْمَ أَقْرَؤُهُمْ»); prayer behind an open fāsiq is not valid in one well-known narration.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h36-p1',
      kind: 'narration',
      prompt: 'Name the narrator and source of this ḥadīth, its strength, and a sound ḥadīth in the same meaning.',
      modelAnswer: ['Narrator: Ibn ʿAbbās.', 'Source: al-Dāraquṭnī.', 'Weak chain.', '«يَؤُمُّ الْقَوْمَ أَقْرَؤُهُمْ لِكِتَابِ اللَّهِ» (Muslim).'],
      criteria: [
        { id: 'c1', text: 'Ibn ʿAbbās.', marks: 1 },
        { id: 'c2', text: 'al-Dāraquṭnī.', marks: 1 },
        { id: 'c3', text: 'Weak.', marks: 1 },
        { id: 'c4', text: 'Supporting ḥadīth.', marks: 1 },
      ],
    },
    {
      id: 'h36-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: ['“Make the best of you your imāms, for they are your delegation between you and your Lord.”'],
      criteria: [
        { id: 'c1', text: 'اجْعَلُوا: “make”.', marks: 2 },
        { id: 'c2', text: 'أَئِمَّتَكُمْ خِيَارَكُمْ — two objects rendered.', marks: 2 },
        { id: 'c3', text: 'وَفْدُكُمْ: “your delegation”.', marks: 3 },
        { id: 'c4', text: 'فِيمَا بَيْنَكُمْ وَبَيْنَ رَبِّكُمْ rendered.', marks: 3 },
      ],
    },
    {
      id: 'h36-p3',
      kind: 'fiqh',
      prompt: 'Who is most entitled to lead the prayer according to the Ḥanafīs, and what is the ruling on praying behind a fāsiq or an innovator?',
      modelAnswer: [
        'Most knowledgeable in the rulings of prayer, then best reciter, then most pious, then oldest.',
        'Behind a fāsiq / mubtadiʿ: valid but makrūh taḥrīman.',
        'Behind one whose belief reaches kufr: invalid.',
        'The notes’ author applies this to groups whose creed he holds unsound.',
      ],
      criteria: [
        { id: 'c1', text: 'Order of precedence.', marks: 3 },
        { id: 'c2', text: 'Fāsiq / mubtadiʿ.', marks: 3 },
        { id: 'c3', text: 'Kufr.', marks: 2 },
        { id: 'c4', text: 'Author’s application.', marks: 2 },
      ],
    },
    {
      id: 'h36-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī and Ḥanbalī orders of precedence for the imām, and the schools’ positions on praying behind a fāsiq.',
      modelAnswer: [
        'Ḥanafī (and Shāfiʿī): the most knowledgeable in fiqh first — the prayer needs fiqh more than extra recitation.',
        'Ḥanbalī: the best reciter first — «يَؤُمُّ الْقَوْمَ أَقْرَؤُهُمْ».',
        'Fāsiq: Ḥanafī and Shāfiʿī valid but disliked (Ibn ʿUmar behind al-Ḥajjāj).',
        'Ḥanbalī (one narration) and some Mālikīs: not valid / repeat.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī order and reason.', marks: 4 },
        { id: 'c2', text: 'Ḥanbalī order and proof.', marks: 4 },
        { id: 'c3', text: 'Valid but disliked.', marks: 4 },
        { id: 'c4', text: 'Stricter view.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h36-t1',
      chunks: [
        { id: 'a', arabic: 'اجْعَلُوا', english: 'Make' },
        { id: 'b', arabic: 'أَئِمَّتَكُمْ', english: 'your imāms' },
        { id: 'c', arabic: 'خِيَارَكُمْ', english: 'the best of you' },
      ],
      englishOrder: ['a', 'c', 'b'],
      decoys: ['the eldest of you', 'follow'],
      note: 'جَعَلَ takes two objects; English reorders them.',
    },
    {
      id: 'h36-t2',
      chunks: [
        { id: 'a', arabic: 'فَإِنَّهُمْ', english: 'for they are' },
        { id: 'b', arabic: 'وَفْدُكُمْ', english: 'your delegation' },
      ],
      englishOrder: ['a', 'b'],
      decoys: ['your leaders', 'your guests'],
      note: 'وَفْدٌ: a delegation sent to a ruler.',
    },
    {
      id: 'h36-t3',
      chunks: [
        { id: 'a', arabic: 'فِيمَا بَيْنَكُمْ', english: 'between you' },
        { id: 'b', arabic: 'وَبَيْنَ رَبِّكُمْ', english: 'and your Lord' },
      ],
      englishOrder: ['a', 'b'],
      decoys: ['and your people', 'above you'],
      note: 'فِيمَا = فِي + مَا.',
    },
    {
      id: 'h36-t4',
      chunks: [
        { id: 'a', arabic: 'يَؤُمُّ', english: 'leads' },
        { id: 'b', arabic: 'الْقَوْمَ', english: 'the people' },
        { id: 'c', arabic: 'أَقْرَؤُهُمْ', english: 'The best reciter among them' },
        { id: 'd', arabic: 'لِكِتَابِ اللَّهِ', english: 'of the Book of Allah' },
      ],
      englishOrder: ['c', 'd', 'a', 'b'],
      decoys: ['the eldest', 'follows'],
      note: 'Muslim — the subject comes after the verb and object.',
    },
  ],
};

export const hadith37: Hadith = {
  id: 37,
  number: 37,
  slug: 'h37',
  title: 'The imām who spat towards the qiblah',
  titleArabic: 'لَا يُصَلِّي لَكُمْ',
  topic: 'An imām removed for disrespect',
  keywords: ['Imāmah (إمامة)', 'Adab al-Qiblah (أدب القبلة)'],
  arabic: `عَنِ السَّائِبِ بْنِ خَلَّادٍ رَضِيَ اللَّهُ تَعَالَى عَنْهُ أَنَّ رَجُلًا أَمَّ قَوْمًا فَبَصَقَ فِي الْقِبْلَةِ وَرَسُولُ اللَّهِ ${SAW} يَنْظُرُ، فَقَالَ رَسُولُ اللَّهِ ${SAW} لِقَوْمِهِ حِينَ فَرَغَ: «لَا يُصَلِّي لَكُمْ»، فَأَرَادَ بَعْدَ ذَلِكَ أَنْ يُصَلِّيَ لَهُمْ فَمَنَعُوهُ وَأَخْبَرُوهُ بِقَوْلِ رَسُولِ اللَّهِ ${SAW}، فَذَكَرَ ذَلِكَ لِرَسُولِ اللَّهِ ${SAW} فَقَالَ: «نَعَمْ» — وَحَسِبْتُ أَنَّهُ قَالَ: «إِنَّكَ آذَيْتَ اللَّهَ وَرَسُولَهُ»`,
  translation:
    'al-Sāʾib ibn Khallād (may Allah be pleased with him) said: A man led a people in prayer and spat towards the qiblah while the Messenger of Allah ﷺ was watching. When he finished, the Messenger of Allah ﷺ said to his people, “He is not to lead you in prayer.” Later he wanted to lead them, but they stopped him and told him what the Messenger of Allah ﷺ had said. He mentioned it to the Messenger of Allah ﷺ, who said, “Yes.” — and I think he said, “You have offended Allah and His Messenger.”',
  narratorAndSource: {
    narratorArabic: 'السَّائِبُ بْنُ خَلَّادٍ',
    narratorEnglish: 'al-Sāʾib ibn Khallād',
    sourceArabic: 'رَوَاهُ أَبُو دَاوُدَ وَابْنُ حِبَّانَ',
    sourceEnglish: 'Abū Dāwūd and Ibn Ḥibbān',
    grading: 'Ḥasan. (The notes give no source; Abū Dāwūd and Ibn Ḥibbān narrate it.)',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'For spitting towards the qiblah, the Prophet ﷺ barred the man from leading the prayer.',
        'Disrespect to the sacred (the qiblah, and through it Allah and His Messenger) can disqualify a person from being imām.',
      ],
    },
    {
      heading: 'The author’s application (from the notes)',
      points: [
        'If one act of disrespect barred a man from leading, the author argues, then those he considers wholly disrespectful in belief should not be prayed behind, and again names Wahhābīs, Mirzāʾīs, Rāfiḍīs, Khārijīs and Ahl al-Qurʾān.',
        'As with Ḥadīth 36, this is the author’s application; the classical rule is that prayer behind a fāsiq or innovator is valid but makrūh, and invalid where the belief is kufr.',
      ],
    },
    {
      heading: 'Further rulings (beyond the notes)',
      points: [
        'Spitting towards the qiblah is makrūh, in prayer and outside it.',
        'The people may remove an imām who disrespects the sacred; appointing a fāsiq as imām is makrūh.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Spitting towards the qiblah is makrūh; one who disrespects the sacred should not be appointed imām.',
    reading: '«لَا يُصَلِّي لَكُمْ» and «إِنَّكَ آذَيْتَ اللَّهَ وَرَسُولَهُ».',
    rulings: [
      'Do not spit towards the qiblah, in or out of the prayer.',
      'The congregation may stop such a person from leading.',
      'Appointing a fāsiq as imām is makrūh taḥrīman.',
    ],
    references: ['Sunan Abī Dāwūd, Kitāb al-Ṣalāh', 'Radd al-Muḥtār, Bāb al-Imāmah'],
  },
  shafiiRuling: {
    summary: 'Spitting towards the qiblah is forbidden/disliked; it is disliked to appoint a fāsiq as imām, though prayer behind him is valid.',
    reading: 'This ḥadīth and «إِذَا قَامَ أَحَدُكُمْ إِلَى الصَّلَاةِ فَلَا يَبْصُقْ أَمَامَهُ» (al-Bukhārī).',
    rulings: [],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Ḥanbalī', summary: 'Prayer behind an open fāsiq is not valid in one well-known narration.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h37-p1',
      kind: 'narration',
      prompt: 'Name the narrator and source of this ḥadīth, and the words the narrator was unsure of.',
      modelAnswer: ['Narrator: al-Sāʾib ibn Khallād.', 'Source: Abū Dāwūd (and Ibn Ḥibbān).', 'Ḥasan.', '«وَحَسِبْتُ أَنَّهُ قَالَ: إِنَّكَ آذَيْتَ اللَّهَ وَرَسُولَهُ».'],
      criteria: [
        { id: 'c1', text: 'al-Sāʾib.', marks: 1 },
        { id: 'c2', text: 'Abū Dāwūd.', marks: 1 },
        { id: 'c3', text: 'Grading.', marks: 1 },
        { id: 'c4', text: 'The doubted words.', marks: 1 },
      ],
    },
    {
      id: 'h37-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: [
        'A man led a people in prayer and spat towards the qiblah while the Messenger of Allah ﷺ was watching. When he finished, he said to his people, “He is not to lead you in prayer.” … He said, “Yes.” — and I think he said, “You have offended Allah and His Messenger.”',
      ],
      criteria: [
        { id: 'c1', text: 'أَمَّ قَوْمًا فَبَصَقَ فِي الْقِبْلَةِ rendered.', marks: 2 },
        { id: 'c2', text: 'وَرَسُولُ اللَّهِ يَنْظُرُ — ḥāl clause.', marks: 2 },
        { id: 'c3', text: 'لَا يُصَلِّي لَكُمْ and the people stopping him.', marks: 3 },
        { id: 'c4', text: 'إِنَّكَ آذَيْتَ اللَّهَ وَرَسُولَهُ rendered.', marks: 3 },
      ],
    },
    {
      id: 'h37-p3',
      kind: 'fiqh',
      prompt: 'What rulings are derived from this ḥadīth about the imām and respect for the qiblah?',
      modelAnswer: [
        'Spitting towards the qiblah is makrūh — it offends Allah and His Messenger.',
        'Disrespect to the sacred can bar a person from leading.',
        'The congregation may stop such a person; appointing a fāsiq is makrūh.',
        'The notes extend this to those whose beliefs the author considers disrespectful.',
      ],
      criteria: [
        { id: 'c1', text: 'Spitting ruling.', marks: 3 },
        { id: 'c2', text: 'Barred from leading.', marks: 3 },
        { id: 'c3', text: 'Congregation / fāsiq.', marks: 2 },
        { id: 'c4', text: 'Author’s application.', marks: 2 },
      ],
    },
    {
      id: 'h37-p4',
      kind: 'comparative',
      prompt: 'Using Ḥadīths 36 and 37, compare “should he be appointed?” with “is the prayer behind him valid?” across the schools.',
      modelAnswer: [
        'Appointment: all agree the best should be chosen and a fāsiq should not be appointed (36, 37).',
        'Validity — Ḥanafī and Shāfiʿī: valid but makrūh behind a fāsiq / innovator; invalid if his belief is kufr.',
        'Ḥanbalī (one narration) and some Mālikīs: not valid behind an open fāsiq.',
        'The notes’ author: do not pray behind the groups he names.',
      ],
      criteria: [
        { id: 'c1', text: 'Appointment.', marks: 4 },
        { id: 'c2', text: 'Ḥanafī / Shāfiʿī validity.', marks: 4 },
        { id: 'c3', text: 'Stricter view.', marks: 4 },
        { id: 'c4', text: 'Author’s view.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h37-t1',
      chunks: [
        { id: 'a', arabic: 'أَنَّ رَجُلًا', english: 'A man' },
        { id: 'b', arabic: 'أَمَّ قَوْمًا', english: 'led a people in prayer' },
        { id: 'c', arabic: 'فَبَصَقَ فِي الْقِبْلَةِ', english: 'and spat towards the qiblah' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['followed a people', 'turned from the qiblah'],
      note: 'أَمَّ: to lead (as imām).',
    },
    {
      id: 'h37-t2',
      chunks: [
        { id: 'a', arabic: 'وَرَسُولُ اللَّهِ', english: 'while the Messenger of Allah' },
        { id: 'b', arabic: 'يَنْظُرُ', english: 'was watching' },
      ],
      englishOrder: ['a', 'b'],
      decoys: ['was praying', 'was absent'],
      note: 'وَاوُ الْحَالِ — “while”.',
    },
    {
      id: 'h37-t3',
      chunks: [
        { id: 'a', arabic: 'لَا يُصَلِّي', english: 'He is not to lead … in prayer' },
        { id: 'b', arabic: 'لَكُمْ', english: 'you' },
      ],
      englishOrder: ['a', 'b'],
      decoys: ['he may pray', 'with them'],
      note: 'A negative statement with the force of a prohibition.',
    },
    {
      id: 'h37-t4',
      chunks: [
        { id: 'a', arabic: 'إِنَّكَ', english: 'You have' },
        { id: 'b', arabic: 'آذَيْتَ', english: 'offended' },
        { id: 'c', arabic: 'اللَّهَ وَرَسُولَهُ', english: 'Allah and His Messenger' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['the people', 'pleased'],
      note: 'The narrator was unsure of these words: «وَحَسِبْتُ أَنَّهُ قَالَ».',
    },
  ],
};

export const hadith38: Hadith = {
  id: 38,
  number: 38,
  slug: 'h38',
  title: 'Knowing the prayer had ended by the takbīr',
  titleArabic: 'كُنْتُ أَعْرِفُ انْقِضَاءَ صَلَاةِ رَسُولِ اللَّهِ بِالتَّكْبِيرِ',
  topic: 'Dhikr aloud after the prayer',
  keywords: ['Dhikr Jahrī (ذكر جهري)', 'Dhikr (ذكر)'],
  arabic: `عَنِ ابْنِ عَبَّاسٍ رَضِيَ اللَّهُ تَعَالَى عَنْهُمَا قَالَ: كُنْتُ أَعْرِفُ انْقِضَاءَ صَلَاةِ رَسُولِ اللَّهِ ${SAW} بِالتَّكْبِيرِ`,
  translation:
    'Ibn ʿAbbās (may Allah be pleased with them both) said: I used to know that the prayer of the Messenger of Allah ﷺ had ended by the takbīr.',
  narratorAndSource: {
    narratorArabic: 'عَبْدُ اللَّهِ بْنُ عَبَّاسٍ',
    narratorEnglish: 'ʿAbd Allāh ibn ʿAbbās',
    sourceArabic: 'مُتَّفَقٌ عَلَيْهِ',
    sourceEnglish: 'al-Bukhārī and Muslim',
    grading: 'Ṣaḥīḥ (agreed upon).',
  },
  explanation: [
    {
      heading: 'Core meaning (from the notes)',
      points: [
        'After the prayer, the takbīr or dhikr was said aloud, so that hearing it told Ibn ʿAbbās the prayer had finished.',
        'From here permission is taken for dhikr aloud (dhikr jahrī).',
      ],
    },
    {
      heading: 'Related reports (beyond the notes)',
      points: [
        'al-Bukhārī, Ibn ʿAbbās: «أَنَّ رَفْعَ الصَّوْتِ بِالذِّكْرِ حِينَ يَنْصَرِفُ النَّاسُ مِنَ الْمَكْتُوبَةِ كَانَ عَلَى عَهْدِ النَّبِيِّ ﷺ».',
        'Ibn ʿAbbās was a boy at the time and may not always have been in the rows — so he knew it was over by hearing it.',
        'Abū Mūsā (al-Bukhārī): «ارْبَعُوا عَلَى أَنْفُسِكُمْ، فَإِنَّكُمْ لَا تَدْعُونَ أَصَمَّ وَلَا غَائِبًا» — do not strain your voices.',
      ],
    },
    {
      heading: 'The Ḥanafī discussion (beyond the notes)',
      points: [
        'Abū Ḥanīfah held that quiet dhikr is the root rule (7:55, 7:205), with loudness in the places the Sharīʿah set (the talbiyah, the takbīrs of tashrīq, the adhān).',
        'Later Ḥanafīs (e.g. Ibn ʿĀbidīn) allow dhikr aloud when it does not disturb someone praying, sleeping or reciting, and when it is not for show; some prefer it for its effect on the heart.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Dhikr aloud after the prayer is permissible, provided it disturbs no one praying, reciting or sleeping and is free of showing off; quiet dhikr is the root rule.',
    reading: 'Ibn ʿAbbās knew the prayer had ended by hearing the takbīr.',
    rulings: [
      'Loud dhikr: permissible, with the conditions above.',
      'Do not shout or strain the voice (Abū Mūsā).',
    ],
    references: ['Ṣaḥīḥ al-Bukhārī, Bāb al-Dhikr baʿd al-Ṣalāh', 'Radd al-Muḥtār'],
  },
  shafiiRuling: {
    summary: 'The imām and the follower say the dhikr quietly, unless the imām needs to teach it, then he raises his voice until they have learned.',
    reading: 'al-Shāfiʿī (al-Umm) reads Ibn ʿAbbās’s report as raising the voice for a time, to teach.',
    rulings: [],
    references: ['al-Shāfiʿī, al-Umm', 'al-Nawawī, Sharḥ Ṣaḥīḥ Muslim'],
  },
  otherMadhhabs: [
    { school: 'Ḥanbalī', summary: 'Some Ḥanbalīs recommend raising the voice with the dhikr after the prayer, following the outward meaning of this report.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h38-p1',
      kind: 'narration',
      prompt: 'Name the narrator, source and grading of this ḥadīth, and what is derived from it.',
      modelAnswer: ['Narrator: Ibn ʿAbbās.', 'Source: al-Bukhārī and Muslim.', 'Ṣaḥīḥ.', 'Permission for dhikr aloud.'],
      criteria: [
        { id: 'c1', text: 'Ibn ʿAbbās.', marks: 1 },
        { id: 'c2', text: 'Muttafaq ʿalayh.', marks: 1 },
        { id: 'c3', text: 'Ṣaḥīḥ.', marks: 1 },
        { id: 'c4', text: 'Dhikr jahrī.', marks: 1 },
      ],
    },
    {
      id: 'h38-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: ['I used to know that the prayer of the Messenger of Allah ﷺ had ended by the takbīr.'],
      criteria: [
        { id: 'c1', text: 'كُنْتُ أَعْرِفُ: “I used to know”.', marks: 2 },
        { id: 'c2', text: 'انْقِضَاءَ: “the end / completion”.', marks: 2 },
        { id: 'c3', text: 'صَلَاةِ رَسُولِ اللَّهِ.', marks: 3 },
        { id: 'c4', text: 'بِالتَّكْبِيرِ: “by the takbīr”.', marks: 3 },
      ],
    },
    {
      id: 'h38-p3',
      kind: 'fiqh',
      prompt: 'Explain how dhikr aloud is derived from this ḥadīth and the conditions the Ḥanafīs set for it.',
      modelAnswer: [
        'He knew the prayer had ended by hearing the takbīr — so it was said aloud.',
        'Supported by «رَفْعَ الصَّوْتِ بِالذِّكْرِ … كَانَ عَلَى عَهْدِ النَّبِيِّ» (al-Bukhārī).',
        'Conditions: not disturbing those praying, reciting or sleeping; no showing off.',
        'Not straining the voice (Abū Mūsā); quiet is the root rule.',
      ],
      criteria: [
        { id: 'c1', text: 'Derivation.', marks: 3 },
        { id: 'c2', text: 'Supporting report.', marks: 3 },
        { id: 'c3', text: 'Conditions.', marks: 2 },
        { id: 'c4', text: 'Moderation.', marks: 2 },
      ],
    },
    {
      id: 'h38-p4',
      kind: 'comparative',
      prompt: 'Compare the readings of Ibn ʿAbbās’s report on dhikr aloud after the prayer.',
      modelAnswer: [
        'The notes: proof that dhikr aloud is permitted.',
        'al-Shāfiʿī: it was for a time, to teach; normally quiet.',
        'Later Ḥanafīs: permissible with conditions; quiet the root rule.',
        'Some Ḥanbalīs: recommended aloud, on the outward meaning.',
      ],
      criteria: [
        { id: 'c1', text: 'Notes’ reading.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī reading.', marks: 4 },
        { id: 'c3', text: 'Ḥanafī conditions.', marks: 4 },
        { id: 'c4', text: 'Ḥanbalī.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h38-t1',
      chunks: [
        { id: 'a', arabic: 'كُنْتُ', english: 'I used to' },
        { id: 'b', arabic: 'أَعْرِفُ', english: 'know' },
      ],
      englishOrder: ['a', 'b'],
      decoys: ['hear', 'I will'],
      note: 'كَانَ + present: habitual past.',
    },
    {
      id: 'h38-t2',
      chunks: [
        { id: 'a', arabic: 'انْقِضَاءَ', english: 'the end of' },
        { id: 'b', arabic: 'صَلَاةِ', english: 'the prayer of' },
        { id: 'c', arabic: 'رَسُولِ اللَّهِ', english: 'the Messenger of Allah' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['the beginning of', 'the sermon of'],
      note: 'A chain of iḍāfahs.',
    },
    {
      id: 'h38-t3',
      chunks: [
        { id: 'a', arabic: 'بِ', english: 'by' },
        { id: 'b', arabic: 'التَّكْبِيرِ', english: 'the takbīr' },
      ],
      englishOrder: ['a', 'b'],
      decoys: ['by the salām', 'by the adhān'],
      note: 'The بِ of means: he knew by hearing it.',
    },
    {
      id: 'h38-t4',
      chunks: [
        { id: 'a', arabic: 'أَنَّ رَفْعَ الصَّوْتِ', english: 'Raising the voice' },
        { id: 'b', arabic: 'بِالذِّكْرِ', english: 'with dhikr' },
        { id: 'c', arabic: 'حِينَ يَنْصَرِفُ النَّاسُ', english: 'when the people finished' },
        { id: 'd', arabic: 'مِنَ الْمَكْتُوبَةِ', english: 'the obligatory prayer' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['lowering the voice', 'the voluntary prayer'],
      note: 'Ibn ʿAbbās in al-Bukhārī — «كَانَ عَلَى عَهْدِ النَّبِيِّ».',
    },
  ],
};

export const hadith39: Hadith = {
  id: 39,
  number: 39,
  slug: 'h39',
  title: 'Sitting in dhikr after Fajr until sunrise',
  titleArabic: 'كَأَجْرِ حَجَّةٍ وَعُمْرَةٍ تَامَّةٍ',
  topic: 'The ishrāq prayer',
  keywords: ['Ishrāq (إشراق)', 'Dhikr (ذكر)', 'Fajr (فجر)'],
  arabic: `عَنْ أَنَسٍ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ ${SAW}: «مَنْ صَلَّى الْفَجْرَ فِي جَمَاعَةٍ ثُمَّ قَعَدَ يَذْكُرُ اللَّهَ حَتَّى تَطْلُعَ الشَّمْسُ، ثُمَّ صَلَّى رَكْعَتَيْنِ، كَانَتْ لَهُ كَأَجْرِ حَجَّةٍ وَعُمْرَةٍ». قَالَ: قَالَ رَسُولُ اللَّهِ ${SAW}: «تَامَّةٍ، تَامَّةٍ، تَامَّةٍ»`,
  translation:
    'Anas (may Allah be pleased with him) said: The Messenger of Allah ﷺ said, “Whoever prays Fajr in congregation, then sits remembering Allah until the sun rises, then prays two rakʿahs, will have the like of the reward of a ḥajj and an ʿumrah.” He said: The Messenger of Allah ﷺ said, “Complete, complete, complete.”',
  narratorAndSource: {
    narratorArabic: 'أَنَسُ بْنُ مَالِكٍ',
    narratorEnglish: 'Anas ibn Mālik',
    sourceArabic: 'رَوَاهُ التِّرْمِذِيُّ',
    sourceEnglish: 'al-Tirmidhī',
    grading: 'Ḥasan gharīb (al-Tirmidhī), with supporting narrations.',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'Three conditions: Fajr in congregation; staying seated in dhikr until sunrise; then two rakʿahs. The reward: like a complete ḥajj and ʿumrah.',
        '«تَامَّةٍ» three times — emphasis that the reward is complete.',
        'From the notes: staying in dhikr after Fajr until after sunrise carries great reward; it is the practice of the noble Ṣūfiyyah.',
      ],
    },
    {
      heading: 'Timing (beyond the notes)',
      points: [
        'The two rakʿahs (ṣalāt al-ishrāq) are prayed once the sun has risen about a spear’s length (roughly 15–20 minutes after sunrise) — prayer at the moment of sunrise is forbidden.',
        '“Like the reward” (كَأَجْرِ) is a likeness in reward; it does not remove the obligation of the farḍ ḥajj.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Sitting in dhikr after Fajr and praying two rakʿahs of ishrāq after sunrise is mustaḥabb, with great reward.',
    reading: 'The promise of a complete ḥajj and ʿumrah’s reward.',
    rulings: [
      'Pray the two rakʿahs once the sun has risen a spear’s length — not at sunrise itself (makrūh taḥrīman).',
      'It does not stand in for the farḍ ḥajj.',
    ],
    references: ['Sunan al-Tirmidhī, Bāb mā dhukira mimmā yustaḥabbu min al-julūs fī al-masjid', 'Radd al-Muḥtār'],
  },
  shafiiRuling: {
    summary: 'Also recommended; prayer at sunrise is forbidden except prayers with a cause (e.g. a missed prayer, taḥiyyat al-masjid).',
    reading: 'The ishrāq is counted as the start of the ḍuḥā time.',
    rulings: [],
    references: ['al-Nawawī, al-Adhkār'],
  },
  otherMadhhabs: [
    { school: 'Mālikī / Ḥanbalī', summary: 'Recommended; no voluntary prayer while the sun is rising.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h39-p1',
      kind: 'narration',
      prompt: 'Name the narrator, source and grading, and the three conditions for the reward.',
      modelAnswer: ['Narrator: Anas.', 'Source: al-Tirmidhī.', 'Ḥasan gharīb.', 'Fajr in congregation; sitting in dhikr until sunrise; two rakʿahs.'],
      criteria: [
        { id: 'c1', text: 'Anas.', marks: 1 },
        { id: 'c2', text: 'al-Tirmidhī.', marks: 1 },
        { id: 'c3', text: 'Grading.', marks: 1 },
        { id: 'c4', text: 'Three conditions.', marks: 1 },
      ],
    },
    {
      id: 'h39-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: [
        '“Whoever prays Fajr in congregation, then sits remembering Allah until the sun rises, then prays two rakʿahs, will have the like of the reward of a ḥajj and an ʿumrah — complete, complete, complete.”',
      ],
      criteria: [
        { id: 'c1', text: 'مَنْ صَلَّى الْفَجْرَ فِي جَمَاعَةٍ.', marks: 2 },
        { id: 'c2', text: 'ثُمَّ قَعَدَ يَذْكُرُ اللَّهَ حَتَّى تَطْلُعَ الشَّمْسُ.', marks: 2 },
        { id: 'c3', text: 'كَانَتْ لَهُ كَأَجْرِ حَجَّةٍ وَعُمْرَةٍ.', marks: 3 },
        { id: 'c4', text: 'تَامَّةٍ ×3.', marks: 3 },
      ],
    },
    {
      id: 'h39-p3',
      kind: 'fiqh',
      prompt: 'Explain the ruling and timing of the ishrāq prayer according to the Ḥanafīs.',
      modelAnswer: [
        'Mustaḥabb, with great reward.',
        'After the sun has risen a spear’s length.',
        'Prayer at sunrise itself is makrūh taḥrīman.',
        'It does not replace the farḍ ḥajj.',
      ],
      criteria: [
        { id: 'c1', text: 'Ruling.', marks: 3 },
        { id: 'c2', text: 'Time.', marks: 3 },
        { id: 'c3', text: 'Forbidden time.', marks: 2 },
        { id: 'c4', text: 'Not the farḍ ḥajj.', marks: 2 },
      ],
    },
    {
      id: 'h39-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī and Shāfiʿī positions on praying at sunrise, and how this affects the ishrāq prayer.',
      modelAnswer: [
        'Ḥanafī: no prayer at all at sunrise — not even a missed farḍ (except that day’s ʿAṣr at sunset).',
        'Shāfiʿī: prayers with a cause (qaḍāʾ, taḥiyyat al-masjid) are allowed; plain nafl is not.',
        'Both: ishrāq is after the sun has risen.',
        'So the sitting in dhikr continues until the forbidden time passes.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī.', marks: 4 },
        { id: 'c3', text: 'Agreement on ishrāq.', marks: 4 },
        { id: 'c4', text: 'Application.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h39-t1',
      chunks: [
        { id: 'a', arabic: 'مَنْ صَلَّى', english: 'Whoever prays' },
        { id: 'b', arabic: 'الْفَجْرَ', english: 'Fajr' },
        { id: 'c', arabic: 'فِي جَمَاعَةٍ', english: 'in congregation' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['alone', 'ʿIshāʾ'],
      note: 'The first condition.',
    },
    {
      id: 'h39-t2',
      chunks: [
        { id: 'a', arabic: 'ثُمَّ قَعَدَ', english: 'then sits' },
        { id: 'b', arabic: 'يَذْكُرُ اللَّهَ', english: 'remembering Allah' },
        { id: 'c', arabic: 'حَتَّى تَطْلُعَ الشَّمْسُ', english: 'until the sun rises' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['until midday', 'sleeping'],
      note: 'يَذْكُرُ — a ḥāl: “while remembering”.',
    },
    {
      id: 'h39-t3',
      chunks: [
        { id: 'a', arabic: 'ثُمَّ صَلَّى رَكْعَتَيْنِ', english: 'then prays two rakʿahs' },
        { id: 'b', arabic: 'كَانَتْ لَهُ', english: 'will have' },
        { id: 'c', arabic: 'كَأَجْرِ', english: 'the like of the reward of' },
        { id: 'd', arabic: 'حَجَّةٍ وَعُمْرَةٍ', english: 'a ḥajj and an ʿumrah' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['four rakʿahs', 'instead of'],
      note: 'كَ — a likeness in reward.',
    },
    {
      id: 'h39-t4',
      chunks: [
        { id: 'a', arabic: 'تَامَّةٍ', english: 'Complete' },
        { id: 'b', arabic: 'تَامَّةٍ تَامَّةٍ', english: 'complete, complete' },
      ],
      englishOrder: ['a', 'b'],
      decoys: ['half', 'accepted'],
      note: 'Majrūr as a ṣifah of حَجَّةٍ وَعُمْرَةٍ; repeated for emphasis.',
    },
  ],
};

export const hadith40: Hadith = {
  id: 40,
  number: 40,
  slug: 'h40',
  title: 'Understanding of the dīn — “I am only the distributor”',
  titleArabic: 'مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ',
  topic: 'The virtue of fiqh',
  keywords: ['Fiqh (فقه)', 'Tafaqquh (تفقه)', 'Qāsim (قاسم)'],
  arabic: `عَنْ مُعَاوِيَةَ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ ${SAW}: «مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ، وَإِنَّمَا أَنَا قَاسِمٌ وَاللَّهُ يُعْطِي»`,
  translation:
    'Muʿāwiyah (may Allah be pleased with him) said: The Messenger of Allah ﷺ said, “Whomever Allah wills good for, He gives him understanding of the religion. I am only the distributor, and Allah is the One who gives.”',
  narratorAndSource: {
    narratorArabic: 'مُعَاوِيَةُ بْنُ أَبِي سُفْيَانَ',
    narratorEnglish: 'Muʿāwiyah ibn Abī Sufyān',
    sourceArabic: 'مُتَّفَقٌ عَلَيْهِ',
    sourceEnglish: 'al-Bukhārī and Muslim',
    grading: 'Ṣaḥīḥ (agreed upon).',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        '«يُفَقِّهْهُ فِي الدِّينِ» — He makes him a faqīh, a scholar who understands the religion (from the notes). Understanding the dīn is a sign that Allah wants good for a person.',
        'al-Bukhārī places it in Kitāb al-ʿIlm; it is a fitting close to a book of Ḥanafī fiqh evidences.',
      ],
    },
    {
      heading: '«إِنَّمَا أَنَا قَاسِمٌ وَاللَّهُ يُعْطِي»',
      points: [
        'The notes: everything Allah grants, the Prophet ﷺ is its distributor — everything attained comes by his hands, and he gives to each by his rank, knowing who is worthy of what.',
        'Beyond the notes: Ibn Ḥajar (Fatḥ al-Bārī) explains it as the Prophet ﷺ distributing knowledge (and wealth such as booty) as he was commanded, while the true Giver is Allah — so no one should think his share depends on the Prophet’s ﷺ preference.',
        'Both readings agree that Allah alone is the Giver (al-Muʿṭī) and the Prophet ﷺ is the means of what reaches the ummah, above all guidance and knowledge.',
      ],
    },
    {
      heading: 'Closing of the book (from the notes)',
      points: [
        '«وَاللَّهُ أَعْلَمُ» — this is the last of what the author intended in this chapter; all praise is for Allah, by whose favour righteous deeds are completed.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Seeking understanding of the dīn (tafaqquh) is among the best deeds; learning the fiqh one needs is farḍ ʿayn, and deeper study farḍ kifāyah.',
    reading: '«مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ».',
    rulings: [
      'Learn the rulings of what you are doing (prayer, fasting, trade) — farḍ ʿayn.',
      'Becoming a faqīh for the community — farḍ kifāyah.',
    ],
    references: ['Ṣaḥīḥ al-Bukhārī, Kitāb al-ʿIlm', 'Fatḥ al-Bārī (Ibn Ḥajar)', 'Radd al-Muḥtār, Muqaddimah'],
  },
  shafiiRuling: {
    summary: 'The same virtue of fiqh; the same division into farḍ ʿayn and farḍ kifāyah.',
    reading: 'al-Nawawī opens al-Majmūʿ with the virtue of knowledge, citing this ḥadīth.',
    rulings: [],
    references: ['al-Nawawī, al-Majmūʿ, Muqaddimah'],
  },
  otherMadhhabs: [],
  examPaper: [
    {
      id: 'h40-p1',
      kind: 'narration',
      prompt: 'Name the narrator, source and grading of this ḥadīth, and the book of al-Bukhārī it is in.',
      modelAnswer: ['Narrator: Muʿāwiyah.', 'Source: al-Bukhārī and Muslim.', 'Ṣaḥīḥ.', 'Kitāb al-ʿIlm.'],
      criteria: [
        { id: 'c1', text: 'Muʿāwiyah.', marks: 1 },
        { id: 'c2', text: 'Muttafaq ʿalayh.', marks: 1 },
        { id: 'c3', text: 'Ṣaḥīḥ.', marks: 1 },
        { id: 'c4', text: 'Kitāb al-ʿIlm.', marks: 1 },
      ],
    },
    {
      id: 'h40-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: ['“Whomever Allah wills good for, He gives him understanding of the religion. I am only the distributor, and Allah is the One who gives.”'],
      criteria: [
        { id: 'c1', text: 'مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا rendered.', marks: 2 },
        { id: 'c2', text: 'يُفَقِّهْهُ فِي الدِّينِ rendered.', marks: 2 },
        { id: 'c3', text: 'إِنَّمَا أَنَا قَاسِمٌ: “I am only the distributor”.', marks: 3 },
        { id: 'c4', text: 'وَاللَّهُ يُعْطِي: “Allah is the One who gives”.', marks: 3 },
      ],
    },
    {
      id: 'h40-p3',
      kind: 'fiqh',
      prompt: 'What is the ruling on learning fiqh, as shown by this ḥadīth?',
      modelAnswer: [
        'Understanding the dīn is a sign of Allah wanting good for a person.',
        'The fiqh of what one is doing is farḍ ʿayn.',
        'Deeper scholarship is farḍ kifāyah.',
        'يُفَقِّهْهُ: makes him a faqīh ʿālim.',
      ],
      criteria: [
        { id: 'c1', text: 'Virtue.', marks: 3 },
        { id: 'c2', text: 'Farḍ ʿayn.', marks: 3 },
        { id: 'c3', text: 'Farḍ kifāyah.', marks: 2 },
        { id: 'c4', text: 'Meaning of يُفَقِّهْهُ.', marks: 2 },
      ],
    },
    {
      id: 'h40-p4',
      kind: 'comparative',
      prompt: 'Explain the two readings of «إِنَّمَا أَنَا قَاسِمٌ وَاللَّهُ يُعْطِي» and what they agree on.',
      modelAnswer: [
        'The notes: everything Allah grants is distributed by the Prophet ﷺ, by each person’s rank.',
        'Ibn Ḥajar: he distributes knowledge and wealth as commanded; Allah is the true Giver, so no one should think his share is the Prophet’s ﷺ preference.',
        'Agreement: Allah alone is al-Muʿṭī.',
        'The Prophet ﷺ is the means by which guidance and knowledge reach the ummah.',
      ],
      criteria: [
        { id: 'c1', text: 'Notes’ reading.', marks: 4 },
        { id: 'c2', text: 'Ibn Ḥajar’s reading.', marks: 4 },
        { id: 'c3', text: 'Allah the Giver.', marks: 4 },
        { id: 'c4', text: 'The Prophet ﷺ as means.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h40-t1',
      chunks: [
        { id: 'a', arabic: 'مَنْ', english: 'Whomever' },
        { id: 'b', arabic: 'يُرِدِ اللَّهُ', english: 'Allah wills' },
        { id: 'c', arabic: 'بِهِ خَيْرًا', english: 'good for' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['wealth for', 'Allah tests'],
      note: 'يُرِدِ — majzūm (condition), kasrah to join the next word.',
    },
    {
      id: 'h40-t2',
      chunks: [
        { id: 'a', arabic: 'يُفَقِّهْهُ', english: 'He gives him understanding' },
        { id: 'b', arabic: 'فِي الدِّينِ', english: 'of the religion' },
      ],
      englishOrder: ['a', 'b'],
      decoys: ['of the world', 'He makes him rich'],
      note: 'Jawāb al-sharṭ, majzūm: يُفَقِّهْ + هُ.',
    },
    {
      id: 'h40-t3',
      chunks: [
        { id: 'a', arabic: 'وَإِنَّمَا', english: 'and only' },
        { id: 'b', arabic: 'أَنَا', english: 'I am' },
        { id: 'c', arabic: 'قَاسِمٌ', english: 'the distributor' },
      ],
      englishOrder: ['b', 'a', 'c'],
      decoys: ['the giver', 'the judge'],
      note: 'إِنَّمَا — restriction (ḥaṣr), as in Ḥadīth 1.',
    },
    {
      id: 'h40-t4',
      chunks: [
        { id: 'a', arabic: 'وَاللَّهُ', english: 'and Allah' },
        { id: 'b', arabic: 'يُعْطِي', english: 'is the One who gives' },
      ],
      englishOrder: ['a', 'b'],
      decoys: ['withholds', 'takes'],
      note: 'Allah alone is the Giver (al-Muʿṭī).',
    },
  ],
};
