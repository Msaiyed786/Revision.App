/* ==========================================================================
   al-Arbaʿūn al-Ḥanafiyyah — Ḥadīths 28–32 (the seven limbs of sajdah, a
   woman's sajdah, rising without a sitting, the sitting, the tashahhud)
   Same shape as Ḥadīths 1–2 in ./hadiths.ts; listed there in the export.
   Source: Arbaʿūn Ḥanafiyyah (Koṭalwī), English translation, with notes.
   Ḥarakāt added; other-madhhab positions from the standard works.
   ========================================================================== */
import type { Hadith } from './hadiths';

const SAW = 'صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ';

export const hadith28: Hadith = {
  id: 28,
  number: 28,
  slug: 'h28',
  title: 'Seven limbs prostrate with the servant',
  titleArabic: 'سَجَدَ مَعَهُ سَبْعَةُ آرَابٍ',
  topic: 'The limbs of sajdah',
  keywords: ['Aʿḍāʾ al-Sujūd (أعضاء السجود)', 'Jabhah (جبهة)', 'Sajdah (سجدة)'],
  arabic: `عَنِ الْعَبَّاسِ بْنِ عَبْدِ الْمُطَّلِبِ رَضِيَ اللَّهُ تَعَالَى عَنْهُ أَنَّهُ سَمِعَ رَسُولَ اللَّهِ ${SAW} يَقُولُ: «إِذَا سَجَدَ الْعَبْدُ سَجَدَ مَعَهُ سَبْعَةُ آرَابٍ: وَجْهُهُ، وَكَفَّاهُ، وَرُكْبَتَاهُ، وَقَدَمَاهُ»`,
  translation:
    'al-ʿAbbās ibn ʿAbd al-Muṭṭalib (may Allah be pleased with him) heard the Messenger of Allah ﷺ say, “When the servant prostrates, seven limbs prostrate with him: his face, his two palms, his two knees and his two feet.”',
  narratorAndSource: {
    narratorArabic: 'الْعَبَّاسُ بْنُ عَبْدِ الْمُطَّلِبِ',
    narratorEnglish: 'al-ʿAbbās ibn ʿAbd al-Muṭṭalib',
    sourceArabic: 'رَوَاهُ التِّرْمِذِيُّ',
    sourceEnglish: 'al-Tirmidhī',
    grading: 'Ḥasan ṣaḥīḥ (al-Tirmidhī), who adds that the people of knowledge act on it.',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'Sajdah is on seven limbs: the face, the two hands, the two knees and the two feet.',
        'آرَابٌ, singular إِرْبٌ: a limb.',
      ],
    },
    {
      heading: 'Forehead and nose are one limb (from the notes)',
      points: [
        'Muslim, from Ibn ʿAbbās (marfūʿ): «الْجَبْهَةِ وَالْأَنْفِ وَالْيَدَيْنِ وَالرُّكْبَتَيْنِ وَالْقَدَمَيْنِ». Seven limbs are listed but the forehead and nose are counted together — so they are one limb, the “face” of al-ʿAbbās’s narration.',
        'So placing the forehead alone, or (for Abū Ḥanīfah) the nose alone, gives a valid sajdah. But one should not do this; place both the forehead and the nose.',
      ],
    },
    {
      heading: 'Details of the Ḥanafī position (beyond the notes)',
      points: [
        'Abū Ḥanīfah: the nose alone suffices, with karāhah. Abū Yūsuf and Muḥammad: the nose alone does not suffice without an excuse. Many later Ḥanafīs give fatwā on their view, and Abū Ḥanīfah is reported to have come round to it.',
        'Hands and knees: sunnah. At least part of one foot (a toe) on the ground is needed according to many later Ḥanafīs.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Sajdah is on the seven limbs; the forehead with the nose is one limb. Placing the forehead is essential; placing both forehead and nose is wājib.',
    reading: 'The narrations count the forehead and nose as one of the seven, so either establishes the sajdah’s basis, but both together is the required practice.',
    rulings: [
      'Forehead only: valid, makrūh.',
      'Nose only, without excuse: valid for Abū Ḥanīfah with karāhah; not valid for the Ṣāḥibayn (relied upon).',
      'Hands and knees: sunnah; part of the feet on the ground.',
    ],
    references: ['al-Hidāyah, Bāb Ṣifat al-Ṣalāh', 'Radd al-Muḥtār'],
  },
  shafiiRuling: {
    summary: 'Placing the forehead is obligatory; in the more correct view the hands, knees and feet are obligatory too. The nose is sunnah.',
    reading: '«أُمِرْتُ أَنْ أَسْجُدَ عَلَى سَبْعَةِ أَعْظُمٍ» (al-Bukhārī, Muslim): the command covers all seven, but the forehead is named first.',
    rulings: ['Nose alone does not suffice.'],
    references: ['al-Nawawī, Minhāj al-Ṭālibīn', 'al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'The forehead is obligatory; the nose is recommended (repeat the prayer within its time if left).', rulings: [] },
    { school: 'Ḥanbalī', summary: 'All seven, including the nose, are obligatory.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h28-p1',
      kind: 'narration',
      prompt: 'Name the narrator, source and grading of this ḥadīth, and the parallel narration in Muslim.',
      modelAnswer: ['Narrator: al-ʿAbbās ibn ʿAbd al-Muṭṭalib.', 'Source: al-Tirmidhī.', 'Ḥasan ṣaḥīḥ.', 'Muslim, Ibn ʿAbbās: «الْجَبْهَةِ وَالْأَنْفِ وَالْيَدَيْنِ…».'],
      criteria: [
        { id: 'c1', text: 'al-ʿAbbās.', marks: 1 },
        { id: 'c2', text: 'al-Tirmidhī.', marks: 1 },
        { id: 'c3', text: 'Ḥasan ṣaḥīḥ.', marks: 1 },
        { id: 'c4', text: 'Muslim’s narration.', marks: 1 },
      ],
    },
    {
      id: 'h28-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: [
        '“When the servant prostrates, seven limbs prostrate with him: his face, his two palms, his two knees and his two feet.”',
      ],
      criteria: [
        { id: 'c1', text: 'إِذَا سَجَدَ الْعَبْدُ: “when the servant prostrates”.', marks: 2 },
        { id: 'c2', text: 'سَجَدَ مَعَهُ: “prostrate with him”.', marks: 2 },
        { id: 'c3', text: 'سَبْعَةُ آرَابٍ: “seven limbs”.', marks: 3 },
        { id: 'c4', text: 'The four items with duals.', marks: 3 },
      ],
    },
    {
      id: 'h28-p3',
      kind: 'fiqh',
      prompt: 'Explain how the notes prove that the forehead and nose are one limb, and the ruling on placing only one of them.',
      modelAnswer: [
        'Muslim lists forehead, nose, hands, knees, feet as seven: forehead and nose together count as one.',
        'So either establishes the sajdah’s basis.',
        'Abū Ḥanīfah: nose alone valid with karāhah; Ṣāḥibayn: not without excuse (fatwā).',
        'One should place both.',
      ],
      criteria: [
        { id: 'c1', text: 'Counting argument.', marks: 3 },
        { id: 'c2', text: 'Forehead only valid.', marks: 3 },
        { id: 'c3', text: 'Nose only: the two views.', marks: 2 },
        { id: 'c4', text: 'Both required in practice.', marks: 2 },
      ],
    },
    {
      id: 'h28-p4',
      kind: 'comparative',
      prompt: 'Compare the four schools on which limbs must touch the ground in sajdah.',
      modelAnswer: [
        'Ḥanafī: forehead (with the nose) essential; hands and knees sunnah.',
        'Shāfiʿī: forehead obligatory; other six obligatory (aẓhar); nose sunnah.',
        'Mālikī: forehead obligatory, nose recommended.',
        'Ḥanbalī: all seven including the nose obligatory.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī.', marks: 4 },
        { id: 'c3', text: 'Mālikī.', marks: 3 },
        { id: 'c4', text: 'Ḥanbalī.', marks: 4 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h28-t1',
      chunks: [
        { id: 'a', arabic: 'إِذَا سَجَدَ', english: 'When … prostrates' },
        { id: 'b', arabic: 'الْعَبْدُ', english: 'the servant' },
      ],
      englishOrder: ['a', 'b'],
      decoys: ['bows', 'the imām'],
      note: 'Verb before subject.',
    },
    {
      id: 'h28-t2',
      chunks: [
        { id: 'a', arabic: 'سَجَدَ', english: 'prostrate' },
        { id: 'b', arabic: 'مَعَهُ', english: 'with him' },
        { id: 'c', arabic: 'سَبْعَةُ آرَابٍ', english: 'seven limbs' },
      ],
      englishOrder: ['c', 'a', 'b'],
      decoys: ['seven times', 'bones'],
      note: 'آرَابٌ — singular إِرْبٌ.',
    },
    {
      id: 'h28-t3',
      chunks: [
        { id: 'a', arabic: 'وَجْهُهُ', english: 'his face' },
        { id: 'b', arabic: 'وَكَفَّاهُ', english: 'his two palms' },
        { id: 'c', arabic: 'وَرُكْبَتَاهُ', english: 'his two knees' },
        { id: 'd', arabic: 'وَقَدَمَاهُ', english: 'and his two feet' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['his elbows', 'his forehead only'],
      note: 'Duals in rafʿ: ـَانِ, the nūn dropped before the pronoun.',
    },
    {
      id: 'h28-t4',
      chunks: [
        { id: 'a', arabic: 'الْجَبْهَةِ', english: 'the forehead' },
        { id: 'b', arabic: 'وَالْأَنْفِ', english: 'and the nose' },
        { id: 'c', arabic: 'وَالْيَدَيْنِ', english: 'the two hands' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['the chin', 'the elbows'],
      note: 'Muslim’s narration: forehead and nose counted as one.',
    },
  ],
};

export const hadith29: Hadith = {
  id: 29,
  number: 29,
  slug: 'h29',
  title: 'A woman’s sajdah — drawn together',
  titleArabic: 'فَضُمَّا بَعْضَ اللَّحْمِ إِلَى الْأَرْضِ',
  topic: 'How a woman prostrates',
  keywords: ['Sajdat al-Marʾah (سجدة المرأة)', 'Tajāfī (تجافي)', 'Mursal (مرسل)'],
  arabic: `أَنَّ رَسُولَ اللَّهِ ${SAW} مَرَّ عَلَى امْرَأَتَيْنِ تُصَلِّيَانِ فَقَالَ: «إِذَا سَجَدْتُمَا فَضُمَّا بَعْضَ اللَّحْمِ إِلَى الْأَرْضِ، فَإِنَّ الْمَرْأَةَ لَيْسَتْ فِي ذَلِكَ كَالرَّجُلِ»`,
  translation:
    'The Messenger of Allah ﷺ passed by two women who were praying and said, “When you prostrate, draw part of your body together onto the ground, for a woman is not like a man in that.”',
  narratorAndSource: {
    narratorArabic: 'يَزِيدُ بْنُ أَبِي حَبِيبٍ (مُرْسَلًا)',
    narratorEnglish: 'Yazīd ibn Abī Ḥabīb (mursal)',
    sourceArabic: 'رَوَاهُ أَبُو دَاوُدَ فِي الْمَرَاسِيلِ وَالْبَيْهَقِيُّ فِي السُّنَنِ',
    sourceEnglish: 'Abū Dāwūd (al-Marāsīl) and al-Bayhaqī (al-Sunan)',
    grading: 'Mursal; the majority of the imāms accept the mursal as proof. Supported by a ḍaʿīf marfūʿ narration and reports.',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'A woman’s sajdah is compact: her stomach on her thighs and her arms on the ground — unlike a man, who keeps his limbs apart (tajāfī).',
        'The reason is concealment: al-Bayhaqī narrates marfūʿ, “When the woman prostrates, she joins her stomach to her thighs, which is most concealing for her.”',
      ],
    },
    {
      heading: 'Strength of the evidence (from the notes)',
      points: [
        'The first narration is mursal and the second ḍaʿīf, but there is no authentic narration in which the Prophet ﷺ commanded women to prostrate with raised hips like men.',
        'The mursal is proof for the majority of the imāms, and two marfūʿ connected narrations support it.',
        'ʿAlī: «فَلْتَضُمَّ فَخِذَيْهَا» — “let her join her thighs”.',
        'Ibrāhīm al-Nakhaʿī (al-Bayhaqī): «كَانَتِ الْمَرْأَةُ تُؤْمَرُ إِذَا سَجَدَتْ أَنْ تُلْزِقَ بَطْنَهَا بِفَخِذَيْهَا كَيْلَا تَرْفَعَ عَجِيزَتَهَا، وَلَا تُجَافِي كَمَا يُجَافِي الرَّجُلُ».',
      ],
    },
    {
      heading: 'Narrator (beyond the notes)',
      points: [
        'The notes do not name the narrator. In Abū Dāwūd’s Marāsīl the ḥadīth is from Yazīd ibn Abī Ḥabīb, a Tābiʿī, who omits the Companion.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'A woman draws herself together in sajdah: stomach on the thighs, arms on the ground, as concealed as possible.',
    reading: 'The mursal of Yazīd, the marfūʿ of al-Bayhaqī, ʿAlī’s words and al-Nakhaʿī’s report, all with the reason of concealment (satr).',
    rulings: [
      'Men: arms away from the sides, stomach away from the thighs, elbows raised.',
      'Women: compact, stomach to thighs, forearms on the ground.',
      'Same reasoning for the sitting: a woman sits on her left hip with her feet out to the right (Ḥadīth 31).',
    ],
    references: ['al-Hidāyah, Bāb Ṣifat al-Ṣalāh', 'al-Sunan al-Kubrā (al-Bayhaqī)', 'al-Marāsīl (Abū Dāwūd)'],
  },
  shafiiRuling: {
    summary: 'The same in outline: a woman keeps her limbs together in sajdah.',
    reading: 'al-Shāfiʿī (al-Umm): Allah taught women concealment, so what is most concealing for her is preferred.',
    rulings: [],
    references: ['al-Shāfiʿī, al-Umm', 'al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Ḥanbalī', summary: 'A woman draws herself together, as with the others.', rulings: [] },
    { school: 'Salafī / Ahl al-Ḥadīth', summary: 'Some say a woman prays exactly like a man — «صَلُّوا كَمَا رَأَيْتُمُونِي أُصَلِّي».', rulings: ['The notes reply: no authentic narration orders women to raise their hips like men, and the mursal is proof for the majority.'] },
  ],
  examPaper: [
    {
      id: 'h29-p1',
      kind: 'narration',
      prompt: 'Give the sources of this ḥadīth, its status, and the supporting statements of ʿAlī and Ibrāhīm al-Nakhaʿī.',
      modelAnswer: [
        'Abū Dāwūd (al-Marāsīl) and al-Bayhaqī.',
        'Mursal (from Yazīd ibn Abī Ḥabīb).',
        'ʿAlī: «فَلْتَضُمَّ فَخِذَيْهَا».',
        'al-Nakhaʿī: she was ordered to join her stomach to her thighs.',
      ],
      criteria: [
        { id: 'c1', text: 'Sources.', marks: 1 },
        { id: 'c2', text: 'Mursal.', marks: 1 },
        { id: 'c3', text: 'ʿAlī.', marks: 1 },
        { id: 'c4', text: 'al-Nakhaʿī.', marks: 1 },
      ],
    },
    {
      id: 'h29-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: [
        'The Messenger of Allah ﷺ passed by two women who were praying and said, “When you prostrate, draw part of your body together onto the ground, for a woman is not like a man in that.”',
      ],
      criteria: [
        { id: 'c1', text: 'مَرَّ عَلَى امْرَأَتَيْنِ تُصَلِّيَانِ rendered.', marks: 2 },
        { id: 'c2', text: 'إِذَا سَجَدْتُمَا: dual “when you (two) prostrate”.', marks: 2 },
        { id: 'c3', text: 'فَضُمَّا بَعْضَ اللَّحْمِ إِلَى الْأَرْضِ rendered.', marks: 3 },
        { id: 'c4', text: 'لَيْسَتْ فِي ذَلِكَ كَالرَّجُلِ rendered.', marks: 3 },
      ],
    },
    {
      id: 'h29-p3',
      kind: 'fiqh',
      prompt: 'Describe a woman’s sajdah according to the Ḥanafīs, and defend the evidence for it.',
      modelAnswer: [
        'Compact: stomach on thighs, forearms on the ground, as concealed as possible.',
        'Mursal is proof for the majority; supported by marfūʿ narrations.',
        'No authentic narration commands women to prostrate like men.',
        'ʿAlī and al-Nakhaʿī.',
      ],
      criteria: [
        { id: 'c1', text: 'Description.', marks: 3 },
        { id: 'c2', text: 'Mursal accepted.', marks: 3 },
        { id: 'c3', text: 'No contrary authentic command.', marks: 2 },
        { id: 'c4', text: 'ʿAlī / al-Nakhaʿī.', marks: 2 },
      ],
    },
    {
      id: 'h29-p4',
      kind: 'comparative',
      prompt: 'Compare the view that a woman’s sajdah differs from a man’s with the view that she prays exactly as he does.',
      modelAnswer: [
        'Ḥanafī (with Shāfiʿī and Ḥanbalī): she draws together — this mursal, al-Bayhaqī, ʿAlī, al-Nakhaʿī; concealment.',
        'Other view: no difference — «صَلُّوا كَمَا رَأَيْتُمُونِي أُصَلِّي».',
        'Reply: that general ḥadīth is specified by the narrations on women; «لَيْسَتْ فِي ذَلِكَ كَالرَّجُلِ».',
        'No authentic narration orders women to raise the hips like men.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī view and proofs.', marks: 4 },
        { id: 'c2', text: 'Other view.', marks: 3 },
        { id: 'c3', text: 'Specification reply.', marks: 4 },
        { id: 'c4', text: 'No contrary narration.', marks: 4 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h29-t1',
      chunks: [
        { id: 'a', arabic: 'مَرَّ', english: 'passed by' },
        { id: 'b', arabic: 'عَلَى امْرَأَتَيْنِ', english: 'two women' },
        { id: 'c', arabic: 'تُصَلِّيَانِ', english: 'who were praying' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['led', 'two men'],
      note: 'تُصَلِّيَانِ — dual feminine; a ḥāl/ṣifah clause.',
    },
    {
      id: 'h29-t2',
      chunks: [
        { id: 'a', arabic: 'إِذَا سَجَدْتُمَا', english: 'When you prostrate' },
        { id: 'b', arabic: 'فَضُمَّا', english: 'draw together' },
        { id: 'c', arabic: 'بَعْضَ اللَّحْمِ', english: 'part of your body' },
        { id: 'd', arabic: 'إِلَى الْأَرْضِ', english: 'onto the ground' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['spread apart', 'raise'],
      note: 'ضُمَّا — dual imperative.',
    },
    {
      id: 'h29-t3',
      chunks: [
        { id: 'a', arabic: 'فَإِنَّ الْمَرْأَةَ', english: 'for a woman' },
        { id: 'b', arabic: 'لَيْسَتْ', english: 'is not' },
        { id: 'c', arabic: 'فِي ذَلِكَ', english: 'in that' },
        { id: 'd', arabic: 'كَالرَّجُلِ', english: 'like a man' },
      ],
      englishOrder: ['a', 'b', 'd', 'c'],
      decoys: ['is equal to', 'in everything'],
      note: 'The reason clause (taʿlīl) after فَإِنَّ.',
    },
    {
      id: 'h29-t4',
      chunks: [
        { id: 'a', arabic: 'أَنْ تُلْزِقَ', english: 'to join' },
        { id: 'b', arabic: 'بَطْنَهَا', english: 'her stomach' },
        { id: 'c', arabic: 'بِفَخِذَيْهَا', english: 'to her thighs' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['her knees', 'to lift'],
      note: 'From al-Nakhaʿī’s report.',
    },
  ],
};

export const hadith30: Hadith = {
  id: 30,
  number: 30,
  slug: 'h30',
  title: 'Rising on the front of the feet — no sitting of rest',
  titleArabic: 'يَنْهَضُ عَلَى صُدُورِ قَدَمَيْهِ',
  topic: 'Standing up from the second sajdah',
  keywords: ['Jalsat al-Istirāḥah (جلسة الاستراحة)', 'Nuhūḍ (نهوض)'],
  arabic: `عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: كَانَ النَّبِيُّ ${SAW} يَنْهَضُ فِي الصَّلَاةِ عَلَى صُدُورِ قَدَمَيْهِ`,
  translation:
    'Abū Hurayrah (may Allah be pleased with him) said: The Prophet ﷺ would rise in the prayer on the fronts of his feet.',
  narratorAndSource: {
    narratorArabic: 'أَبُو هُرَيْرَةَ',
    narratorEnglish: 'Abū Hurayrah',
    sourceArabic: 'رَوَاهُ التِّرْمِذِيُّ',
    sourceEnglish: 'al-Tirmidhī',
    grading: 'al-Tirmidhī notes the people of knowledge act on it; its chain has Khālid ibn Ilyās, who is weak — supported by Abū Mālik al-Ashʿarī’s report.',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'After the second sajdah he ﷺ rose straight up on the fronts of his feet (ṣudūr al-qadamayn) — without sitting first (jalsat al-istirāḥah) and without leaning on his hands.',
      ],
    },
    {
      heading: 'Abū Mālik al-Ashʿarī’s demonstration (from the notes)',
      points: [
        'He gathered his people — “gather, men and women, I will teach you the prayer of the Prophet ﷺ” — and prayed: the Fātiḥah and a sūrah, rukūʿ, standing (qawmah), takbīr and sajdah, takbīr and raising the head, takbīr and the second sajdah, then takbīr and he stood up.',
        'He did not sit (no jalsah) before standing. Aḥmad narrates it.',
      ],
    },
    {
      heading: 'Mālik ibn al-Ḥuwayrith (beyond the notes)',
      points: [
        'al-Bukhārī: he saw the Prophet ﷺ sit briefly before standing from an odd rakʿah. Ḥanafīs read it as for need, when he ﷺ had become heavy in later life — Mālik came to him near the end of his life — not as a sunnah of the prayer.',
        'Ibn Masʿūd, Ibn ʿUmar, Ibn ʿAbbās and others are reported to have risen on the fronts of their feet.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'After the second sajdah, rise straight up on the fronts of the feet, without a sitting of rest and without leaning on the hands (unless there is an excuse).',
    reading: 'Abū Hurayrah’s «يَنْهَضُ عَلَى صُدُورِ قَدَمَيْهِ», acted on by the scholars; Abū Mālik’s demonstration; the jalsah in Mālik ibn al-Ḥuwayrith’s ḥadīth was for need.',
    rulings: [
      'Jalsat al-istirāḥah: not sunnah; done without need, it is against the better way (no sajdat al-sahw).',
      'Push on the knees, not the ground, when rising — unless old or ill.',
    ],
    references: ['al-Hidāyah, Bāb Ṣifat al-Ṣalāh', 'Sunan al-Tirmidhī', 'Musnad Aḥmad'],
  },
  shafiiRuling: {
    summary: 'Jalsat al-istirāḥah is sunnah before standing to the second and fourth rakʿahs; he leans on his hands to stand.',
    reading: 'Mālik ibn al-Ḥuwayrith (al-Bukhārī): «فَإِذَا كَانَ فِي وِتْرٍ مِنْ صَلَاتِهِ لَمْ يَنْهَضْ حَتَّى يَسْتَوِيَ قَاعِدًا».',
    rulings: [],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'No jalsat al-istirāḥah.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'No jalsah in the well-known view; another narration from Aḥmad allows it for the weak.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h30-p1',
      kind: 'narration',
      prompt: 'Name the narrator and source of this ḥadīth and the Companion whose demonstration supports it, with its source.',
      modelAnswer: ['Narrator: Abū Hurayrah.', 'Source: al-Tirmidhī.', 'Abū Mālik al-Ashʿarī.', 'Musnad Aḥmad.'],
      criteria: [
        { id: 'c1', text: 'Abū Hurayrah.', marks: 1 },
        { id: 'c2', text: 'al-Tirmidhī.', marks: 1 },
        { id: 'c3', text: 'Abū Mālik.', marks: 1 },
        { id: 'c4', text: 'Aḥmad.', marks: 1 },
      ],
    },
    {
      id: 'h30-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: ['The Prophet ﷺ would rise in the prayer on the fronts of his feet.'],
      criteria: [
        { id: 'c1', text: 'كَانَ … يَنْهَضُ: “would rise”.', marks: 2 },
        { id: 'c2', text: 'فِي الصَّلَاةِ.', marks: 2 },
        { id: 'c3', text: 'صُدُورِ: “fronts”.', marks: 3 },
        { id: 'c4', text: 'قَدَمَيْهِ: “his (two) feet”.', marks: 3 },
      ],
    },
    {
      id: 'h30-p3',
      kind: 'fiqh',
      prompt: 'Explain the Ḥanafī way of rising from the second sajdah and the evidence for it.',
      modelAnswer: [
        'Rise straight up on the fronts of the feet, pushing on the knees.',
        'No jalsat al-istirāḥah.',
        'Abū Hurayrah’s ḥadīth; the scholars act on it.',
        'Abū Mālik al-Ashʿarī stood without sitting (Aḥmad).',
      ],
      criteria: [
        { id: 'c1', text: 'Description.', marks: 3 },
        { id: 'c2', text: 'No jalsah.', marks: 3 },
        { id: 'c3', text: 'Abū Hurayrah.', marks: 2 },
        { id: 'c4', text: 'Abū Mālik.', marks: 2 },
      ],
    },
    {
      id: 'h30-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī and Shāfiʿī positions on jalsat al-istirāḥah, and give the Ḥanafī reading of Mālik ibn al-Ḥuwayrith’s ḥadīth.',
      modelAnswer: [
        'Ḥanafī (with Mālikī and Ḥanbalī): not sunnah — Abū Hurayrah, Abū Mālik.',
        'Shāfiʿī: sunnah — Mālik ibn al-Ḥuwayrith (al-Bukhārī).',
        'Ḥanafī reading: a sitting for need, when he ﷺ had grown heavy late in life.',
        'Other Companions rose on the fronts of their feet.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī position and proof.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī position and proof.', marks: 4 },
        { id: 'c3', text: 'Reading as need.', marks: 4 },
        { id: 'c4', text: 'Companions’ practice.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h30-t1',
      chunks: [
        { id: 'a', arabic: 'كَانَ النَّبِيُّ', english: 'The Prophet' },
        { id: 'b', arabic: 'يَنْهَضُ', english: 'would rise' },
        { id: 'c', arabic: 'فِي الصَّلَاةِ', english: 'in the prayer' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['would sit', 'after the prayer'],
      note: 'كَانَ + present tense: habitual past.',
    },
    {
      id: 'h30-t2',
      chunks: [
        { id: 'a', arabic: 'عَلَى', english: 'on' },
        { id: 'b', arabic: 'صُدُورِ', english: 'the fronts of' },
        { id: 'c', arabic: 'قَدَمَيْهِ', english: 'his feet' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['his hands', 'the heels of'],
      note: 'صُدُورٌ, plural of صَدْرٌ: the front part.',
    },
    {
      id: 'h30-t3',
      chunks: [
        { id: 'a', arabic: 'أُعَلِّمُكُمْ', english: 'I will teach you' },
        { id: 'b', arabic: 'صَلَاةَ', english: 'the prayer of' },
        { id: 'c', arabic: 'رَسُولِ اللَّهِ', english: 'the Messenger of Allah' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['I will show you', 'the call of'],
      note: 'Abū Mālik al-Ashʿarī (Aḥmad).',
    },
    {
      id: 'h30-t4',
      chunks: [
        { id: 'a', arabic: 'ثُمَّ كَبَّرَ', english: 'Then he said the takbīr' },
        { id: 'b', arabic: 'فَقَامَ', english: 'and stood up' },
      ],
      englishOrder: ['a', 'b'],
      decoys: ['and sat', 'then rested'],
      note: 'No sitting between the sajdah and standing.',
    },
  ],
};

export const hadith31: Hadith = {
  id: 31,
  number: 31,
  slug: 'h31',
  title: 'Sitting on the left foot in the tashahhud',
  titleArabic: 'فَرَشَ قَدَمَهُ الْيُسْرَى وَجَلَسَ عَلَيْهَا',
  topic: 'How to sit (iftirāsh)',
  keywords: ['Iftirāsh (افتراش)', 'Tawarruk (تورك)', 'Qaʿdah (قعدة)'],
  arabic: `عَنْ وَائِلِ بْنِ حُجْرٍ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: صَلَّيْتُ خَلْفَ رَسُولِ اللَّهِ ${SAW}، فَلَمَّا قَعَدَ وَتَشَهَّدَ فَرَشَ قَدَمَهُ الْيُسْرَى عَلَى الْأَرْضِ وَجَلَسَ عَلَيْهَا`,
  translation:
    'Wāʾil ibn Ḥujr (may Allah be pleased with him) said: I prayed behind the Messenger of Allah ﷺ. When he sat and recited the tashahhud, he laid his left foot flat on the ground and sat on it.',
  narratorAndSource: {
    narratorArabic: 'وَائِلُ بْنُ حُجْرٍ',
    narratorEnglish: 'Wāʾil ibn Ḥujr',
    sourceArabic: 'رَوَاهُ الطَّحَاوِيُّ',
    sourceEnglish: 'al-Ṭaḥāwī',
    grading: 'Supported by Ibn ʿUmar’s «مِنْ سُنَّةِ الصَّلَاةِ…» (al-Nasāʾī).',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'Iftirāsh: lay the left foot flat and sit on it, with the right foot upright. The ḥadīth does not distinguish the first sitting from the last.',
        'Ibn ʿUmar (al-Nasāʾī): «مِنْ سُنَّةِ الصَّلَاةِ أَنْ تَنْصِبَ الْقَدَمَ الْيُمْنَى، وَاسْتِقْبَالُهُ بِأَصَابِعِهَا الْقِبْلَةَ، وَالْجُلُوسُ عَلَى الْيُسْرَى». “From the sunnah” in a Companion’s words has the force of a marfūʿ.',
      ],
    },
    {
      heading: 'The tawarruk ḥadīth (from the notes)',
      points: [
        'Tawarruk: bringing the left leg out from underneath and sitting on the buttocks (as women sit).',
        'Where it comes in the final sitting, our scholars read it as for old age or an excuse, or to show it is permitted; or he may have sat that way after the salām (ʿAlī al-Qārī, al-Mirqāh).',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Men sit with iftirāsh in both sittings: left foot laid flat and sat on, right foot upright with toes towards the qiblah. Women sit with tawarruk.',
    reading: 'Wāʾil’s ḥadīth makes no distinction between sittings; Ibn ʿUmar calls it the sunnah; the tawarruk reports are for an excuse or permissibility.',
    rulings: [
      'First and final sittings: iftirāsh for men.',
      'Women: sit on the left hip with both feet out to the right (more concealing).',
      'First sitting: wājib; final sitting for the length of the tashahhud: farḍ.',
    ],
    references: ['al-Hidāyah, Bāb Ṣifat al-Ṣalāh', 'Sharḥ Maʿānī al-Āthār (al-Ṭaḥāwī)', 'Mirqāt al-Mafātīḥ (ʿAlī al-Qārī)'],
  },
  shafiiRuling: {
    summary: 'Iftirāsh in the first sitting; tawarruk in the final sitting (the one before the salām).',
    reading: 'Abū Ḥumayd al-Sāʿidī (al-Bukhārī): in the last rakʿah he put his left foot forward, the other upright, and sat on his buttocks.',
    rulings: ['In a two-rakʿah prayer, the single sitting is with tawarruk.'],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'Tawarruk in all sittings.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'Tawarruk only in the final sitting of a prayer with two tashahhuds; otherwise iftirāsh.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h31-p1',
      kind: 'narration',
      prompt: 'Name the narrator and source, and the Companion’s report in al-Nasāʾī that supports it.',
      modelAnswer: ['Narrator: Wāʾil ibn Ḥujr.', 'Source: al-Ṭaḥāwī.', 'Ibn ʿUmar.', '«مِنْ سُنَّةِ الصَّلَاةِ أَنْ تَنْصِبَ الْقَدَمَ الْيُمْنَى… وَالْجُلُوسُ عَلَى الْيُسْرَى».'],
      criteria: [
        { id: 'c1', text: 'Wāʾil.', marks: 1 },
        { id: 'c2', text: 'al-Ṭaḥāwī.', marks: 1 },
        { id: 'c3', text: 'Ibn ʿUmar.', marks: 1 },
        { id: 'c4', text: 'His words.', marks: 1 },
      ],
    },
    {
      id: 'h31-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: [
        'I prayed behind the Messenger of Allah ﷺ. When he sat and recited the tashahhud, he laid his left foot flat on the ground and sat on it.',
      ],
      criteria: [
        { id: 'c1', text: 'صَلَّيْتُ خَلْفَ: “I prayed behind”.', marks: 2 },
        { id: 'c2', text: 'قَعَدَ وَتَشَهَّدَ rendered.', marks: 2 },
        { id: 'c3', text: 'فَرَشَ قَدَمَهُ الْيُسْرَى: “laid his left foot flat”.', marks: 3 },
        { id: 'c4', text: 'وَجَلَسَ عَلَيْهَا: “and sat on it”.', marks: 3 },
      ],
    },
    {
      id: 'h31-p3',
      kind: 'fiqh',
      prompt: 'Describe the Ḥanafī way of sitting for men and women, and the answer to the tawarruk ḥadīth.',
      modelAnswer: [
        'Men: iftirāsh in both sittings, right foot upright, toes to the qiblah.',
        'Women: tawarruk.',
        'Tawarruk in the final sitting: old age / excuse, or to show permissibility.',
        'Or after the salām (al-Qārī).',
      ],
      criteria: [
        { id: 'c1', text: 'Men.', marks: 3 },
        { id: 'c2', text: 'Women.', marks: 3 },
        { id: 'c3', text: 'Excuse / permissibility.', marks: 2 },
        { id: 'c4', text: 'After salām.', marks: 2 },
      ],
    },
    {
      id: 'h31-p4',
      kind: 'comparative',
      prompt: 'Compare the four schools on how a man sits in the first and final tashahhud.',
      modelAnswer: [
        'Ḥanafī: iftirāsh in both — Wāʾil, Ibn ʿUmar.',
        'Shāfiʿī: iftirāsh first, tawarruk last — Abū Ḥumayd.',
        'Mālikī: tawarruk in both.',
        'Ḥanbalī: tawarruk only in the last of two tashahhuds.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī with proof.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī with proof.', marks: 4 },
        { id: 'c3', text: 'Mālikī.', marks: 3 },
        { id: 'c4', text: 'Ḥanbalī.', marks: 4 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h31-t1',
      chunks: [
        { id: 'a', arabic: 'صَلَّيْتُ', english: 'I prayed' },
        { id: 'b', arabic: 'خَلْفَ رَسُولِ اللَّهِ', english: 'behind the Messenger of Allah' },
      ],
      englishOrder: ['a', 'b'],
      decoys: ['beside', 'I saw'],
      note: 'An eyewitness in the congregation.',
    },
    {
      id: 'h31-t2',
      chunks: [
        { id: 'a', arabic: 'فَلَمَّا قَعَدَ', english: 'When he sat' },
        { id: 'b', arabic: 'وَتَشَهَّدَ', english: 'and recited the tashahhud' },
      ],
      englishOrder: ['a', 'b'],
      decoys: ['and said the salām', 'when he stood'],
      note: 'تَشَهَّدَ: to recite the tashahhud.',
    },
    {
      id: 'h31-t3',
      chunks: [
        { id: 'a', arabic: 'فَرَشَ', english: 'he laid flat' },
        { id: 'b', arabic: 'قَدَمَهُ الْيُسْرَى', english: 'his left foot' },
        { id: 'c', arabic: 'عَلَى الْأَرْضِ', english: 'on the ground' },
        { id: 'd', arabic: 'وَجَلَسَ عَلَيْهَا', english: 'and sat on it' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['his right foot', 'and sat beside it'],
      note: 'قَدَمٌ is feminine — عَلَيْهَا.',
    },
    {
      id: 'h31-t4',
      chunks: [
        { id: 'a', arabic: 'أَنْ تَنْصِبَ', english: 'that you keep upright' },
        { id: 'b', arabic: 'الْقَدَمَ الْيُمْنَى', english: 'the right foot' },
        { id: 'c', arabic: 'مِنْ سُنَّةِ الصَّلَاةِ', english: 'From the sunnah of the prayer is' },
      ],
      englishOrder: ['c', 'a', 'b'],
      decoys: ['the left foot', 'lay flat'],
      note: 'Ibn ʿUmar (al-Nasāʾī).',
    },
  ],
};

export const hadith32: Hadith = {
  id: 32,
  number: 32,
  slug: 'h32',
  title: 'The tashahhud of Ibn Masʿūd',
  titleArabic: 'التَّحِيَّاتُ لِلَّهِ',
  topic: 'The words of the tashahhud',
  keywords: ['Tashahhud (تشهد)', 'Inshāʾ (إنشاء)', 'Qaʿdah (قعدة)'],
  arabic: `عَنْ عَبْدِ اللَّهِ بْنِ مَسْعُودٍ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: كُنَّا إِذَا صَلَّيْنَا مَعَ النَّبِيِّ ${SAW} قُلْنَا: السَّلَامُ عَلَى اللَّهِ قَبْلَ عِبَادِهِ، السَّلَامُ عَلَى جِبْرِيلَ، السَّلَامُ عَلَى مِيكَائِيلَ، السَّلَامُ عَلَى فُلَانٍ، فَلَمَّا انْصَرَفَ النَّبِيُّ ${SAW} أَقْبَلَ عَلَيْنَا بِوَجْهِهِ فَقَالَ: «لَا تَقُولُوا: السَّلَامُ عَلَى اللَّهِ، فَإِنَّ اللَّهَ هُوَ السَّلَامُ، فَإِذَا جَلَسَ أَحَدُكُمْ فِي الصَّلَاةِ فَلْيَقُلْ: التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ — فَإِنَّهُ إِذَا قَالَ ذَلِكَ أَصَابَ كُلَّ عَبْدٍ صَالِحٍ فِي السَّمَاءِ وَالْأَرْضِ — أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ»`,
  translation:
    'ʿAbd Allāh ibn Masʿūd (may Allah be pleased with him) said: When we prayed with the Prophet ﷺ we used to say, “Peace be upon Allah before His servants, peace be upon Jibrīl, peace be upon Mīkāʾīl, peace be upon so-and-so.” When the Prophet ﷺ finished, he turned his face to us and said, “Do not say ‘Peace be upon Allah’, for Allah Himself is al-Salām. When one of you sits in the prayer, let him say: All greetings are for Allah, and all prayers and all good things. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous servants of Allah — for when he says that, it reaches every righteous servant in the heaven and the earth — I bear witness that there is no god but Allah, and I bear witness that Muḥammad is His servant and His Messenger.”',
  narratorAndSource: {
    narratorArabic: 'عَبْدُ اللَّهِ بْنُ مَسْعُودٍ',
    narratorEnglish: 'ʿAbd Allāh ibn Masʿūd',
    sourceArabic: 'مُتَّفَقٌ عَلَيْهِ',
    sourceEnglish: 'al-Bukhārī and Muslim',
    grading: 'Ṣaḥīḥ (agreed upon). al-Tirmidhī: the most authentic narration on the tashahhud, and most scholars act on it.',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'The Prophet ﷺ stopped them saying “peace be upon Allah”, since Allah is al-Salām — the source of peace, not one in need of it — and taught them the tashahhud.',
        'This is the Ḥanafī wording of the tashahhud.',
      ],
    },
    {
      heading: 'The address «السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ» (from the notes)',
      points: [
        'He ﷺ taught the salām in the form of address, knowing that people would not always pray with him — at home, on a journey, in the wilderness, anywhere — and would say it in these same words. Had addressing him been impermissible, he would not have allowed it in the tashahhud.',
        'The address is not merely retelling a story (ḥikāyah) but a real greeting (inshāʾ): he said that «السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ» reaches every righteous servant. If it were only a retold story, how could a salām inside a story be from the one praying?',
        'al-Durr al-Mukhtār likewise says the one praying intends the meanings of the tashahhud as his own words (inshāʾ), not as a report.',
      ],
    },
    {
      heading: 'Another report (beyond the notes)',
      points: [
        'In al-Bukhārī (Kitāb al-Istiʾdhān), Ibn Masʿūd says that after the Prophet’s ﷺ passing they said «السَّلَامُ عَلَى النَّبِيِّ». The four schools keep the wording «عَلَيْكَ أَيُّهَا النَّبِيُّ» as taught.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'The tashahhud of Ibn Masʿūd is preferred; reciting the tashahhud is wājib in both sittings.',
    reading: 'It is agreed upon, the most authentic (al-Tirmidhī), and taught with emphasis — he ﷺ took Ibn Masʿūd’s hand and taught it to him as he taught a sūrah of the Qurʾān.',
    rulings: [
      'Tashahhud: wājib in the first and final sittings; leaving it by mistake → sajdat al-sahw.',
      'The final sitting for the length of the tashahhud is farḍ.',
      'Its words are said with the meanings intended (inshāʾ).',
    ],
    references: ['al-Hidāyah, Bāb Ṣifat al-Ṣalāh', 'al-Durr al-Mukhtār / Radd al-Muḥtār', 'Sunan al-Tirmidhī'],
  },
  shafiiRuling: {
    summary: 'Ibn ʿAbbās’s tashahhud is preferred: «التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ…» (Muslim). The final tashahhud is a rukn.',
    reading: 'It matches the Qurʾān’s «تَحِيَّةً مِنْ عِنْدِ اللَّهِ مُبَارَكَةً طَيِّبَةً» (al-Nūr 24:61). Any of the authentic wordings is valid.',
    rulings: ['The first tashahhud is sunnah; leaving it → sujūd al-sahw.'],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'ʿUmar’s tashahhud, which he taught from the minbar: «التَّحِيَّاتُ لِلَّهِ، الزَّاكِيَاتُ لِلَّهِ، الطَّيِّبَاتُ الصَّلَوَاتُ لِلَّهِ…» (al-Muwaṭṭaʾ).', rulings: [] },
    { school: 'Ḥanbalī', summary: 'Ibn Masʿūd’s tashahhud, as with the Ḥanafīs.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h32-p1',
      kind: 'narration',
      prompt: 'Name the narrator and source of this ḥadīth, its grading and al-Tirmidhī’s comment.',
      modelAnswer: ['Narrator: ʿAbd Allāh ibn Masʿūd.', 'Source: al-Bukhārī and Muslim.', 'Ṣaḥīḥ.', 'al-Tirmidhī: the most authentic on the tashahhud; most scholars act on it.'],
      criteria: [
        { id: 'c1', text: 'Ibn Masʿūd.', marks: 1 },
        { id: 'c2', text: 'Muttafaq ʿalayh.', marks: 1 },
        { id: 'c3', text: 'Ṣaḥīḥ.', marks: 1 },
        { id: 'c4', text: 'al-Tirmidhī’s comment.', marks: 1 },
      ],
    },
    {
      id: 'h32-p2',
      kind: 'translation',
      prompt: 'Translate the tashahhud taught in this ḥadīth into clear, accurate English.',
      modelAnswer: [
        'All greetings are for Allah, and all prayers and all good things. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous servants of Allah. I bear witness that there is no god but Allah, and I bear witness that Muḥammad is His servant and His Messenger.',
      ],
      criteria: [
        { id: 'c1', text: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ rendered.', marks: 2 },
        { id: 'c2', text: 'السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ … rendered.', marks: 2 },
        { id: 'c3', text: 'السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ rendered.', marks: 3 },
        { id: 'c4', text: 'The two testimonies rendered.', marks: 3 },
      ],
    },
    {
      id: 'h32-p3',
      kind: 'fiqh',
      prompt: 'Explain the notes’ argument that «السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ» is a real greeting (inshāʾ) and not a retold story (ḥikāyah).',
      modelAnswer: [
        'He ﷺ taught the address knowing it would be said everywhere, not only with him.',
        'Had addressing him been impermissible he would not have allowed it in the tashahhud.',
        '«السَّلَامُ عَلَيْنَا…» reaches every righteous servant — a story could not deliver a greeting from the one praying.',
        'So it is inshāʾ; al-Durr al-Mukhtār: the meanings are intended as one’s own.',
      ],
      criteria: [
        { id: 'c1', text: 'Taught for everywhere.', marks: 3 },
        { id: 'c2', text: 'Allowed in the tashahhud.', marks: 3 },
        { id: 'c3', text: 'Reaches every servant.', marks: 2 },
        { id: 'c4', text: 'Conclusion: inshāʾ.', marks: 2 },
      ],
    },
    {
      id: 'h32-p4',
      kind: 'comparative',
      prompt: 'Compare which tashahhud each school prefers, and the ruling of the tashahhud for Ḥanafīs and Shāfiʿīs.',
      modelAnswer: [
        'Ḥanafī and Ḥanbalī: Ibn Masʿūd’s — the most authentic (al-Tirmidhī).',
        'Shāfiʿī: Ibn ʿAbbās’s («التَّحِيَّاتُ الْمُبَارَكَاتُ…»); Mālikī: ʿUmar’s («الزَّاكِيَاتُ لِلَّهِ…»).',
        'Ḥanafī: tashahhud wājib in both sittings; final sitting farḍ.',
        'Shāfiʿī: final tashahhud a rukn; first one sunnah.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī / Ḥanbalī choice.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī / Mālikī choices.', marks: 4 },
        { id: 'c3', text: 'Ḥanafī ruling.', marks: 4 },
        { id: 'c4', text: 'Shāfiʿī ruling.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h32-t1',
      chunks: [
        { id: 'a', arabic: 'لَا تَقُولُوا', english: 'Do not say' },
        { id: 'b', arabic: 'السَّلَامُ عَلَى اللَّهِ', english: '“Peace be upon Allah”' },
        { id: 'c', arabic: 'فَإِنَّ اللَّهَ', english: 'for Allah' },
        { id: 'd', arabic: 'هُوَ السَّلَامُ', english: 'is Himself al-Salām' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['loves peace', 'Say'],
      note: 'هُوَ — ḍamīr al-faṣl, giving exclusivity.',
    },
    {
      id: 'h32-t2',
      chunks: [
        { id: 'a', arabic: 'التَّحِيَّاتُ لِلَّهِ', english: 'All greetings are for Allah' },
        { id: 'b', arabic: 'وَالصَّلَوَاتُ', english: 'and all prayers' },
        { id: 'c', arabic: 'وَالطَّيِّبَاتُ', english: 'and all good things' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['all blessings', 'from Allah'],
      note: 'Each وَ adds a new item — Ḥanafīs note this gives three praises, not one.',
    },
    {
      id: 'h32-t3',
      chunks: [
        { id: 'a', arabic: 'السَّلَامُ عَلَيْكَ', english: 'Peace be upon you' },
        { id: 'b', arabic: 'أَيُّهَا النَّبِيُّ', english: 'O Prophet' },
        { id: 'c', arabic: 'وَرَحْمَةُ اللَّهِ', english: 'and the mercy of Allah' },
        { id: 'd', arabic: 'وَبَرَكَاتُهُ', english: 'and His blessings' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['upon him', 'and His forgiveness'],
      note: 'The address (khiṭāb) — inshāʾ, not ḥikāyah.',
    },
    {
      id: 'h32-t4',
      chunks: [
        { id: 'a', arabic: 'فَإِنَّهُ إِذَا قَالَ ذَلِكَ', english: 'for when he says that' },
        { id: 'b', arabic: 'أَصَابَ', english: 'it reaches' },
        { id: 'c', arabic: 'كُلَّ عَبْدٍ صَالِحٍ', english: 'every righteous servant' },
        { id: 'd', arabic: 'فِي السَّمَاءِ وَالْأَرْضِ', english: 'in the heaven and the earth' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['every angel', 'it is written for'],
      note: 'The notes’ proof that the salām is a real greeting.',
    },
  ],
};
