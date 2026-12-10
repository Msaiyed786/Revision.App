/* ==========================================================================
   al-Arbaʿūn al-Ḥanafiyyah — Ḥadīths 13–17 (wuḍūʾ, tayammum, adhān,
   opening the prayer, placing the hands)
   Same shape as Ḥadīths 1–2 in ./hadiths.ts; listed there in the export.
   Source: Arbaʿūn Ḥanafiyyah (Koṭalwī), English translation, with notes.
   ========================================================================== */

import type { Hadith } from './hadiths';

const SAW = 'صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ';

export const hadith13: Hadith = {
  id: 13,
  number: 13,
  slug: 'h13',
  title: 'Touching the private part does not break wuḍūʾ',
  titleArabic: 'وَهَلْ هُوَ إِلَّا بَضْعَةٌ مِنْهُ',
  topic: 'Nullifiers of wuḍūʾ — touching the private part',
  keywords: ['Nawāqiḍ al-Wuḍūʾ (نواقض الوضوء)', 'Mass al-Dhakar (مس الذكر)', 'Wuḍūʾ (وضوء)'],
  arabic: `عَنْ طَلْقِ بْنِ عَلِيٍّ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: سُئِلَ رَسُولُ اللَّهِ ${SAW} عَنْ مَسِّ الرَّجُلِ ذَكَرَهُ بَعْدَ مَا يَتَوَضَّأُ، فَقَالَ: «وَهَلْ هُوَ إِلَّا بَضْعَةٌ مِنْهُ»`,
  translation:
    'Ṭalq ibn ʿAlī (may Allah be pleased with him) said: The Messenger of Allah ﷺ was asked about a man touching his private part after he has made wuḍūʾ. He said, “Is it anything but a piece of him?”',
  narratorAndSource: {
    narratorArabic: 'طَلْقُ بْنُ عَلِيٍّ',
    narratorEnglish: 'Ṭalq ibn ʿAlī',
    sourceArabic: 'رَوَاهُ أَبُو دَاوُدَ وَالتِّرْمِذِيُّ وَالنَّسَائِيُّ',
    sourceEnglish: 'Abū Dāwūd, al-Tirmidhī and al-Nasāʾī',
    grading:
      'al-Tirmidhī: «أَحْسَنُ شَيْءٍ رُوِيَ فِي هَذَا الْبَابِ» — the best narrated on this topic. Ibn Ḥibbān called it ṣaḥīḥ; Ibn al-Madīnī said it is better than the ḥadīth of Busrah (Bulūgh al-Marām).',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'The private part is a part of the body like any other. Just as touching a hand or an arm does not break wuḍūʾ, touching it does not either.',
        'The question is rhetorical (istifhām inkārī): «وَهَلْ هُوَ إِلَّا …» — “it is nothing but …”.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'بَضْعَةٌ — a piece of flesh.',
        'هَلْ … إِلَّا — a question carrying negation and restriction: “is it anything except …?” = “it is only …”.',
        'بَعْدَ مَا يَتَوَضَّأُ — “after he has made wuḍūʾ”, i.e. while in a state of purity.',
      ],
    },
    {
      heading: 'The ḥadīth of Busrah',
      points: [
        'Busrah bint Ṣafwān narrates: «مَنْ مَسَّ ذَكَرَهُ فَلْيَتَوَضَّأْ» — “whoever touches his private part, let him make wuḍūʾ.”',
        'Ḥanafī answer (from the notes): the command there is not one of obligation (wujūb) but of recommendation (istiḥbāb).',
        'Ṭalq’s ḥadīth is stronger: al-Tirmidhī called it the best on the topic and Ibn al-Madīnī preferred it to Busrah’s.',
        'So wuḍūʾ is not broken, but to stay clear of the difference of opinion, renewing it is better.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Touching one’s private part — with or without a barrier, with desire or without — does not break wuḍūʾ.',
    reading: 'The Prophet ﷺ equated it with any other part of the body. Busrah’s ḥadīth is read as recommendation.',
    rulings: [
      'Wuḍūʾ is not broken by touching the private part, nor by a man touching a woman.',
      'Renewing wuḍūʾ is recommended (mustaḥabb), to be clear of the difference.',
      'If madhy comes out on touching, wuḍūʾ is broken by the madhy (Ḥadīth 12), not the touch.',
    ],
    references: ['al-Hidāyah, Kitāb al-Ṭahārah', 'Bulūgh al-Marām', 'Sharḥ Maʿānī al-Āthār (al-Ṭaḥāwī)'],
  },
  shafiiRuling: {
    summary: 'Touching the private part with the inside of the hand (palm or inner fingers), without a barrier, breaks wuḍūʾ.',
    reading:
      'Busrah’s ḥadīth is a command, and a command means obligation. Ṭalq’s ḥadīth is abrogated: Ṭalq came while the Prophet’s ﷺ masjid was being built (early), whereas Abū Hurayrah, who embraced Islam later, also narrated the order to make wuḍūʾ.',
    rulings: ['The same applies to touching another person’s private part, and a woman touching hers.'],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'The well-known view: touching with the palm or inside of the fingers breaks wuḍūʾ.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'The well-known view: touching with the hand breaks wuḍūʾ.', rulings: ['A report from Aḥmad that it does not.'] },
  ],
  examPaper: [
    {
      id: 'h13-p1',
      kind: 'narration',
      prompt: 'Name the narrator of this ḥadīth and its sources, and mention what the scholars of ḥadīth said about it.',
      modelAnswer: [
        'Narrator: Ṭalq ibn ʿAlī.',
        'Sources: Abū Dāwūd, al-Tirmidhī and al-Nasāʾī.',
        'al-Tirmidhī: the best narration on the topic; Ibn Ḥibbān: ṣaḥīḥ.',
        'Ibn al-Madīnī: better than the ḥadīth of Busrah.',
      ],
      criteria: [
        { id: 'c1', text: 'Narrator: Ṭalq ibn ʿAlī.', marks: 1 },
        { id: 'c2', text: 'Abū Dāwūd, al-Tirmidhī, al-Nasāʾī.', marks: 1 },
        { id: 'c3', text: 'al-Tirmidhī / Ibn Ḥibbān’s grading.', marks: 1 },
        { id: 'c4', text: 'Ibn al-Madīnī’s preference over Busrah.', marks: 1 },
      ],
    },
    {
      id: 'h13-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: ['“The Messenger of Allah ﷺ was asked about a man touching his private part after he has made wuḍūʾ. He said, ‘Is it anything but a piece of him?’”'],
      criteria: [
        { id: 'c1', text: 'سُئِلَ passive: “was asked”.', marks: 2 },
        { id: 'c2', text: 'مَسِّ الرَّجُلِ ذَكَرَهُ: “a man touching his private part”.', marks: 2 },
        { id: 'c3', text: 'بَعْدَ مَا يَتَوَضَّأُ: “after he has made wuḍūʾ”.', marks: 3 },
        { id: 'c4', text: 'هَلْ … إِلَّا بَضْعَةٌ: “is it anything but a piece of him?”', marks: 3 },
      ],
    },
    {
      id: 'h13-p3',
      kind: 'fiqh',
      prompt: 'State the Ḥanafī ruling on touching the private part after wuḍūʾ, with its reasoning, and how the Ḥanafīs answer the ḥadīth of Busrah.',
      modelAnswer: [
        'Wuḍūʾ is not broken.',
        'Reason: it is a part of the body like any other — «بَضْعَةٌ مِنْهُ».',
        'Busrah’s command is for istiḥbāb; Ṭalq’s ḥadīth is stronger (al-Tirmidhī, Ibn al-Madīnī).',
        'Renewing wuḍūʾ is better to stay clear of the difference.',
      ],
      criteria: [
        { id: 'c1', text: 'Not broken.', marks: 3 },
        { id: 'c2', text: 'Reasoning from the ḥadīth.', marks: 2 },
        { id: 'c3', text: 'Answer to Busrah.', marks: 3 },
        { id: 'c4', text: 'Renewal recommended.', marks: 2 },
      ],
    },
    {
      id: 'h13-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī and Shāfiʿī positions on whether touching the private part breaks wuḍūʾ, giving each side’s evidence and answer to the other.',
      modelAnswer: [
        'Ḥanafī: not broken — Ṭalq ibn ʿAlī; Busrah’s command is for recommendation.',
        'Shāfiʿī: broken if touched with the inside of the hand without a barrier — Busrah: «مَنْ مَسَّ ذَكَرَهُ فَلْيَتَوَضَّأْ».',
        'Shāfiʿī answer: Ṭalq’s ḥadīth is early (the masjid being built) and abrogated by later narrations such as Abū Hurayrah’s.',
        'Ḥanafī answer: Ṭalq’s is the stronger narration by the critics’ own statements, and the two are reconciled by reading the command as istiḥbāb.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī position and evidence.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī position and evidence.', marks: 4 },
        { id: 'c3', text: 'Shāfiʿī claim of naskh.', marks: 3 },
        { id: 'c4', text: 'Ḥanafī reconciliation / preference.', marks: 4 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h13-t1',
      chunks: [
        { id: 'a', arabic: 'سُئِلَ', english: 'was asked' },
        { id: 'b', arabic: 'رَسُولُ اللَّهِ ﷺ', english: 'The Messenger of Allah ﷺ' },
        { id: 'c', arabic: 'عَنْ مَسِّ الرَّجُلِ', english: 'about a man touching' },
        { id: 'd', arabic: 'ذَكَرَهُ', english: 'his private part' },
      ],
      englishOrder: ['b', 'a', 'c', 'd'],
      decoys: ['asked', 'his wife'],
      note: 'Passive verb first in Arabic, its nāʾib al-fāʿil after it.',
    },
    {
      id: 'h13-t2',
      chunks: [
        { id: 'a', arabic: 'وَهَلْ هُوَ', english: 'Is it' },
        { id: 'b', arabic: 'إِلَّا', english: 'anything but' },
        { id: 'c', arabic: 'بَضْعَةٌ', english: 'a piece' },
        { id: 'd', arabic: 'مِنْهُ', english: 'of him' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['impure', 'of his body only'],
      note: 'A rhetorical question: هَلْ … إِلَّا = “it is nothing but”.',
    },
    {
      id: 'h13-t3',
      chunks: [
        { id: 'a', arabic: 'مَنْ مَسَّ', english: 'Whoever touches' },
        { id: 'b', arabic: 'ذَكَرَهُ', english: 'his private part' },
        { id: 'c', arabic: 'فَلْيَتَوَضَّأْ', english: 'let him make wuḍūʾ' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['let him wash it', 'must bathe'],
      note: 'The ḥadīth of Busrah. Ḥanafī reading: the command is for istiḥbāb.',
    },
    {
      id: 'h13-t4',
      chunks: [
        { id: 'a', arabic: 'هَذَا', english: 'This is' },
        { id: 'b', arabic: 'أَحْسَنُ شَيْءٍ', english: 'the best thing' },
        { id: 'c', arabic: 'رُوِيَ', english: 'narrated' },
        { id: 'd', arabic: 'فِي هَذَا الْبَابِ', english: 'on this topic' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['the weakest', 'in this book'],
      note: 'al-Tirmidhī’s grading. بَاب here = topic / chapter.',
    },
  ],
};

export const hadith14: Hadith = {
  id: 14,
  number: 14,
  slug: 'h14',
  title: 'Tayammum is two strikes',
  titleArabic: 'التَّيَمُّمُ ضَرْبَةٌ لِلْوَجْهِ وَضَرْبَةٌ لِلذِّرَاعَيْنِ',
  topic: 'Tayammum',
  keywords: ['Tayammum (تيمم)', 'Ḍarbatān (ضربتان)', 'Mirfaq (مرفق)'],
  arabic: `عَنْ جَابِرٍ رَضِيَ اللَّهُ تَعَالَى عَنْهُ عَنِ النَّبِيِّ ${SAW} قَالَ: «التَّيَمُّمُ ضَرْبَةٌ لِلْوَجْهِ، وَضَرْبَةٌ لِلذِّرَاعَيْنِ إِلَى الْمِرْفَقَيْنِ»`,
  translation:
    'Jābir (may Allah be pleased with him) reported that the Prophet ﷺ said, “Tayammum is one strike for the face and one strike for the forearms up to the elbows.”',
  narratorAndSource: {
    narratorArabic: 'جَابِرُ بْنُ عَبْدِ اللَّهِ',
    narratorEnglish: 'Jābir ibn ʿAbd Allāh',
    sourceArabic: 'رَوَاهُ الْحَاكِمُ وَصَحَّحَهُ، وَقَالَ الدَّارَقُطْنِيُّ: رِجَالُهُ كُلُّهُمْ ثِقَاتٌ',
    sourceEnglish: 'al-Ḥākim, who authenticated it; al-Dāraquṭnī said all its narrators are reliable',
    grading: 'Ṣaḥīḥ per al-Ḥākim; al-Bayhaqī called its chain ṣaḥīḥ. Supported by Ibn ʿUmar (al-Dāraquṭnī) with the same wording.',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'Tayammum is made with two strikes on clean earth: the first wiped over the face, the second over both forearms up to and including the elbows.',
        'The forearms are wiped to the elbows, like the washing of the arms in wuḍūʾ, because tayammum stands in for wuḍūʾ.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'التَّيَمُّمُ — literally “to aim for” (al-qaṣd): «فَتَيَمَّمُوا صَعِيدًا طَيِّبًا» (al-Māʾidah 5:6) — “aim for clean earth”.',
        'ضَرْبَةٌ — one strike (of the hands on the earth); the tanwīn shows a single one.',
        'الذِّرَاعَانِ — the two forearms; الْمِرْفَقَانِ — the two elbows. إِلَى here includes the elbows, as in wuḍūʾ.',
      ],
    },
    {
      heading: 'Answering the one-strike narration',
      points: [
        'In ʿAmmār’s ḥadīth (al-Bukhārī and Muslim) the Prophet ﷺ struck the ground once and wiped his face and hands.',
        'al-Nawawī (Sharḥ Ṣaḥīḥ Muslim): that strike was a demonstration for teaching (taʿlīm) — to show the action — not a statement that tayammum is complete with one strike.',
        'Ibn ʿUmar’s narration (al-Dāraquṭnī) confirms two strikes, the second to the elbows.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Tayammum is two strikes: one for the face, one for both arms including the elbows. Both strikes and the wiping to the elbows are part of it.',
    reading: 'The ḥadīth states the form directly; tayammum replaces wuḍūʾ, so it follows the limits of the face and arms in wuḍūʾ.',
    rulings: [
      'Farāʾiḍ of tayammum: intention, wiping the whole face, wiping both arms with the elbows.',
      'It may be made on anything of the genus of earth (Abū Ḥanīfah and Muḥammad), even without dust.',
      'Rings are removed or moved, and the fingers combed through.',
      'Intention is required in tayammum (see Ḥadīth 1).',
    ],
    references: ['al-Hidāyah, Bāb al-Tayammum', 'Mukhtaṣar al-Qudūrī, Bāb al-Tayammum'],
  },
  shafiiRuling: {
    summary: 'Like the Ḥanafīs: two strikes, the second for the arms up to the elbows (the new view).',
    reading: 'Tayammum takes the place of wuḍūʾ, so the arms are wiped to the elbows; ʿAmmār’s single strike was to show the method.',
    rulings: ['Only pure earth with dust (turāb) may be used.'],
    references: ['al-Nawawī, al-Majmūʿ', 'al-Nawawī, Sharḥ Ṣaḥīḥ Muslim'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'One strike to the wrists is obligatory; a second strike and wiping to the elbows are sunnah.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'One strike for the face and the hands up to the wrists, following ʿAmmār’s ḥadīth.', rulings: [] },
    { school: 'Salafī / Ahl al-Ḥadīth', summary: 'One strike, face and hands to the wrists, as in ʿAmmār’s ḥadīth in the Ṣaḥīḥayn.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h14-p1',
      kind: 'narration',
      prompt: 'Name the narrator of this ḥadīth and its sources, and state what the scholars said about its chain.',
      modelAnswer: [
        'Narrator: Jābir ibn ʿAbd Allāh.',
        'Source: al-Ḥākim, who authenticated it.',
        'al-Dāraquṭnī: all its narrators are reliable; al-Bayhaqī: its chain is ṣaḥīḥ.',
        'Supported by Ibn ʿUmar in al-Dāraquṭnī.',
      ],
      criteria: [
        { id: 'c1', text: 'Narrator: Jābir.', marks: 1 },
        { id: 'c2', text: 'al-Ḥākim.', marks: 1 },
        { id: 'c3', text: 'al-Dāraquṭnī / al-Bayhaqī grading.', marks: 1 },
        { id: 'c4', text: 'Ibn ʿUmar’s supporting narration.', marks: 1 },
      ],
    },
    {
      id: 'h14-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: ['“Tayammum is one strike for the face and one strike for the forearms up to the elbows.”'],
      criteria: [
        { id: 'c1', text: 'ضَرْبَةٌ as “one strike”.', marks: 3 },
        { id: 'c2', text: 'لِلْوَجْهِ: “for the face”.', marks: 2 },
        { id: 'c3', text: 'لِلذِّرَاعَيْنِ: “for the (two) forearms”.', marks: 2 },
        { id: 'c4', text: 'إِلَى الْمِرْفَقَيْنِ: “up to the elbows”.', marks: 3 },
      ],
    },
    {
      id: 'h14-p3',
      kind: 'fiqh',
      prompt: 'Describe the Ḥanafī method of tayammum as derived from this ḥadīth and list its farāʾiḍ.',
      modelAnswer: [
        'Strike the hands on clean earth once and wipe the whole face.',
        'Strike again and wipe both arms including the elbows.',
        'Farāʾiḍ: intention, wiping the face, wiping both arms with the elbows.',
        'Earth of any kind may be used (Abū Ḥanīfah and Muḥammad).',
      ],
      criteria: [
        { id: 'c1', text: 'First strike for the face.', marks: 3 },
        { id: 'c2', text: 'Second strike to the elbows.', marks: 3 },
        { id: 'c3', text: 'Farāʾiḍ listed.', marks: 2 },
        { id: 'c4', text: 'What may be used.', marks: 2 },
      ],
    },
    {
      id: 'h14-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī and Ḥanbalī positions on the number of strikes in tayammum and how far the arms are wiped, and answer the ḥadīth of ʿAmmār.',
      modelAnswer: [
        'Ḥanafī (and Shāfiʿī): two strikes; arms to the elbows — Jābir and Ibn ʿUmar.',
        'Ḥanbalī: one strike; face and hands to the wrists — ʿAmmār’s ḥadīth.',
        'Answer (al-Nawawī): ʿAmmār’s strike was a demonstration for teaching, not the full description.',
        'Reasoning: tayammum replaces wuḍūʾ, so its limits follow wuḍūʾ’s.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī position and evidence.', marks: 4 },
        { id: 'c2', text: 'Ḥanbalī position and evidence.', marks: 4 },
        { id: 'c3', text: 'Answer to ʿAmmār’s ḥadīth.', marks: 4 },
        { id: 'c4', text: 'Analogy with wuḍūʾ.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h14-t1',
      chunks: [
        { id: 'a', arabic: 'التَّيَمُّمُ', english: 'Tayammum is' },
        { id: 'b', arabic: 'ضَرْبَةٌ', english: 'one strike' },
        { id: 'c', arabic: 'لِلْوَجْهِ', english: 'for the face' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['two strikes', 'for the head'],
      note: 'A nominal sentence: التَّيَمُّمُ the mubtadaʾ, ضَرْبَةٌ the khabar.',
    },
    {
      id: 'h14-t2',
      chunks: [
        { id: 'a', arabic: 'وَضَرْبَةٌ', english: 'and one strike' },
        { id: 'b', arabic: 'لِلذِّرَاعَيْنِ', english: 'for the forearms' },
        { id: 'c', arabic: 'إِلَى الْمِرْفَقَيْنِ', english: 'up to the elbows' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['up to the wrists', 'for the feet'],
      note: 'إِلَى includes the elbows here, as in the āyah of wuḍūʾ.',
    },
    {
      id: 'h14-t3',
      chunks: [
        { id: 'a', arabic: 'فَتَيَمَّمُوا', english: 'then aim for' },
        { id: 'b', arabic: 'صَعِيدًا', english: 'earth' },
        { id: 'c', arabic: 'طَيِّبًا', english: 'clean' },
      ],
      englishOrder: ['a', 'c', 'b'],
      decoys: ['water', 'dry'],
      note: 'al-Māʾidah 5:6. The adjective follows its noun in Arabic, precedes it in English.',
    },
    {
      id: 'h14-t4',
      chunks: [
        { id: 'a', arabic: 'فَامْسَحُوا', english: 'and wipe' },
        { id: 'b', arabic: 'بِوُجُوهِكُمْ', english: 'your faces' },
        { id: 'c', arabic: 'وَأَيْدِيكُمْ', english: 'and your hands' },
        { id: 'd', arabic: 'مِنْهُ', english: 'with it' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['wash', 'your feet'],
      note: 'al-Māʾidah 5:6 continued.',
    },
  ],
};

export const hadith15: Hadith = {
  id: 15,
  number: 15,
  slug: 'h15',
  title: 'The dream of the adhān — no tarjīʿ',
  titleArabic: 'فَأَذَّنَ مَثْنَى مَثْنَى وَأَقَامَ مَثْنَى مَثْنَى',
  topic: 'Adhān and iqāmah',
  keywords: ['Adhān (أذان)', 'Iqāmah (إقامة)', 'Tarjīʿ (ترجيع)'],
  arabic: `عَنْ عَبْدِ الرَّحْمَنِ بْنِ أَبِي لَيْلَى قَالَ: حَدَّثَنَا أَصْحَابُ مُحَمَّدٍ ${SAW} أَنَّ عَبْدَ اللَّهِ بْنَ زَيْدٍ الْأَنْصَارِيَّ جَاءَ إِلَى النَّبِيِّ ${SAW} فَقَالَ: يَا رَسُولَ اللَّهِ، رَأَيْتُ فِي الْمَنَامِ كَأَنَّ رَجُلًا قَامَ وَعَلَيْهِ بُرْدَانِ أَخْضَرَانِ، فَقَامَ عَلَى حَائِطٍ فَأَذَّنَ مَثْنَى مَثْنَى، وَأَقَامَ مَثْنَى مَثْنَى`,
  translation:
    'ʿAbd al-Raḥmān ibn Abī Laylā said: The Companions of Muḥammad ﷺ told us that ʿAbd Allāh ibn Zayd al-Anṣārī came to the Prophet ﷺ and said, “O Messenger of Allah, I saw in a dream as if a man stood up wearing two green cloaks. He stood on a wall and called the adhān in pairs, and gave the iqāmah in pairs.”',
  narratorAndSource: {
    narratorArabic: 'عَبْدُ الرَّحْمَنِ بْنُ أَبِي لَيْلَى عَنْ أَصْحَابِ مُحَمَّدٍ ﷺ',
    narratorEnglish: 'ʿAbd al-Raḥmān ibn Abī Laylā, from the Companions of Muḥammad ﷺ',
    sourceArabic: 'رَوَاهُ ابْنُ أَبِي شَيْبَةَ فِي الْمُصَنَّفِ وَالْبَيْهَقِيُّ فِي سُنَنِهِ',
    sourceEnglish: 'Ibn Abī Shaybah in al-Muṣannaf and al-Bayhaqī in his Sunan',
    grading: 'al-Jawhar al-Naqī reports that Ibn Ḥazm called its chain extremely sound. The unnamed Companions do not harm it, since all Companions are trustworthy.',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'The adhān was first shown to ʿAbd Allāh ibn Zayd in a dream, and the Prophet ﷺ approved it. This ḥadīth is the origin (aṣl) of the adhān.',
        'In it the adhān has no tarjīʿ, and the iqāmah is in pairs (mathnā), like the adhān.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'مَثْنَى مَثْنَى — “two by two”, i.e. each phrase said twice (the takbīr at the start being twice two).',
        'بُرْدَانِ أَخْضَرَانِ — two green cloaks; the adjective agrees in the dual.',
        'التَّرْجِيعُ — saying the two shahādahs quietly first, then repeating them aloud.',
      ],
    },
    {
      heading: 'Why tarjīʿ is not sunnah (from the notes)',
      points: [
        'Ibn al-Jawzī: this ḥadīth is the origin of the adhān and has no tarjīʿ, so tarjīʿ is not sunnah.',
        'Bilāl, the muʾadhdhin of the Prophet’s ﷺ masjid, called the adhān in his presence for years and never once with tarjīʿ. Had it been sunnah, he would have been told to do it at least once.',
        'Abū Maḥdhūrah’s tarjīʿ was for teaching: he did not draw out his voice as the Prophet ﷺ wanted, so he told him «ارْجِعْ وَامْدُدْ مِنْ صَوْتِكَ» — “go back and draw out your voice”.',
        'Abū Maḥdhūrah himself called the adhān without tarjīʿ: ʿAbd al-ʿAzīz ibn Rufayʿ heard him say the adhān in pairs and the iqāmah in pairs (al-Ṭaḥāwī; authenticated in al-Jawhar al-Naqī).',
        'The narrations «تَخْفِضُ بِهَا صَوْتَكَ ثُمَّ تَرْفَعُ صَوْتَكَ» are weak: they contain al-Ḥārith ibn ʿUbayd Abū Qudāmah — Aḥmad called him muḍṭarib al-ḥadīth, Ibn Maʿīn ḍaʿīf, al-Nasāʾī “not strong”.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'The adhān has no tarjīʿ, and the iqāmah is like the adhān — every phrase in pairs, adding «قَدْ قَامَتِ الصَّلَاةُ» twice.',
    reading: 'The ḥadīth of the dream, the origin of the adhān, gives the adhān and iqāmah in pairs without tarjīʿ; Bilāl’s practice confirms it.',
    rulings: [
      'Adhān: 15 phrases — takbīr four times, each shahādah twice, each ḥayʿalah twice, takbīr twice, tahlīl once.',
      'In Fajr add «الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ» twice after «حَيَّ عَلَى الْفَلَاحِ».',
      'Iqāmah: 17 phrases — as the adhān, with «قَدْ قَامَتِ الصَّلَاةُ» twice.',
      'Tarjīʿ is not sunnah.',
    ],
    references: ['al-Hidāyah, Bāb al-Adhān', 'Sharḥ Maʿānī al-Āthār (al-Ṭaḥāwī)', 'al-Jawhar al-Naqī'],
  },
  shafiiRuling: {
    summary: 'Tarjīʿ is sunnah in the adhān; the iqāmah is single (furādā), except «قَدْ قَامَتِ الصَّلَاةُ» and the takbīrs, said twice.',
    reading:
      'Tarjīʿ: Abū Maḥdhūrah, whom the Prophet ﷺ taught the adhān (Muslim). Single iqāmah: Anas — «أُمِرَ بِلَالٌ أَنْ يَشْفَعَ الْأَذَانَ وَيُوتِرَ الْإِقَامَةَ» (al-Bukhārī and Muslim).',
    rulings: ['The adhān with tarjīʿ is 19 phrases; the iqāmah 11.'],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'Tarjīʿ is sunnah; the opening takbīr is said twice; the iqāmah is single, including «قَدْ قَامَتِ الصَّلَاةُ» once.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'No tarjīʿ, following Bilāl’s adhān; the iqāmah is single (11 phrases). Both forms are allowed.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h15-p1',
      kind: 'narration',
      prompt: 'Name the narrator and sources of this ḥadīth, and comment on its chain.',
      modelAnswer: [
        'ʿAbd al-Raḥmān ibn Abī Laylā, from the Companions of Muḥammad ﷺ.',
        'Sources: Ibn Abī Shaybah (al-Muṣannaf) and al-Bayhaqī (al-Sunan).',
        'Ibn Ḥazm called its chain extremely sound (al-Jawhar al-Naqī).',
        'The unnamed Companions are all trustworthy.',
      ],
      criteria: [
        { id: 'c1', text: 'ʿAbd al-Raḥmān ibn Abī Laylā.', marks: 1 },
        { id: 'c2', text: 'Ibn Abī Shaybah and al-Bayhaqī.', marks: 1 },
        { id: 'c3', text: 'Ibn Ḥazm’s grading.', marks: 1 },
        { id: 'c4', text: 'Unnamed Companions do not harm it.', marks: 1 },
      ],
    },
    {
      id: 'h15-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: [
        '“The Companions of Muḥammad ﷺ told us that ʿAbd Allāh ibn Zayd al-Anṣārī came to the Prophet ﷺ and said, ‘O Messenger of Allah, I saw in a dream as if a man stood wearing two green cloaks. He stood on a wall and called the adhān in pairs and gave the iqāmah in pairs.’”',
      ],
      criteria: [
        { id: 'c1', text: 'حَدَّثَنَا أَصْحَابُ مُحَمَّدٍ: “the Companions … told us”.', marks: 2 },
        { id: 'c2', text: 'كَأَنَّ رَجُلًا قَامَ: “as if a man stood”.', marks: 2 },
        { id: 'c3', text: 'بُرْدَانِ أَخْضَرَانِ: “two green cloaks”.', marks: 3 },
        { id: 'c4', text: 'مَثْنَى مَثْنَى: “in pairs”, for both adhān and iqāmah.', marks: 3 },
      ],
    },
    {
      id: 'h15-p3',
      kind: 'fiqh',
      prompt: 'Using this ḥadīth, set out the Ḥanafī wording of the adhān and iqāmah, and explain why tarjīʿ is not sunnah.',
      modelAnswer: [
        'Adhān: 15 phrases in pairs (takbīr four times; tahlīl once at the end); in Fajr add «الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ» twice.',
        'Iqāmah: like the adhān, with «قَدْ قَامَتِ الصَّلَاةُ» twice — 17 phrases.',
        'No tarjīʿ: the origin ḥadīth has none, and Bilāl never did it.',
        'Abū Maḥdhūrah’s tarjīʿ was for teaching («ارْجِعْ وَامْدُدْ مِنْ صَوْتِكَ»), and he himself later gave the adhān without it.',
      ],
      criteria: [
        { id: 'c1', text: 'Wording of the adhān.', marks: 3 },
        { id: 'c2', text: 'Iqāmah in pairs.', marks: 2 },
        { id: 'c3', text: 'Bilāl’s practice / origin ḥadīth.', marks: 3 },
        { id: 'c4', text: 'Abū Maḥdhūrah’s tarjīʿ explained.', marks: 2 },
      ],
    },
    {
      id: 'h15-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī and Shāfiʿī positions on tarjīʿ in the adhān and on the iqāmah, with evidence.',
      modelAnswer: [
        'Ḥanafī: no tarjīʿ; iqāmah in pairs — ʿAbd Allāh ibn Zayd’s dream; Bilāl’s practice; Abū Maḥdhūrah in al-Ṭaḥāwī.',
        'Shāfiʿī: tarjīʿ sunnah — Abū Maḥdhūrah (Muslim); iqāmah single — Anas: «أُمِرَ بِلَالٌ أَنْ يَشْفَعَ الْأَذَانَ وَيُوتِرَ الْإِقَامَةَ».',
        'Ḥanafī answer on tarjīʿ: it was for teaching Abū Maḥdhūrah to raise his voice.',
        'The “lower then raise your voice” narrations are weak (al-Ḥārith ibn ʿUbayd).',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī position with evidence.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī position with evidence.', marks: 4 },
        { id: 'c3', text: 'Answer on Abū Maḥdhūrah.', marks: 4 },
        { id: 'c4', text: 'Weakness of the opposing narration.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h15-t1',
      chunks: [
        { id: 'a', arabic: 'رَأَيْتُ', english: 'I saw' },
        { id: 'b', arabic: 'فِي الْمَنَامِ', english: 'in a dream' },
        { id: 'c', arabic: 'كَأَنَّ رَجُلًا قَامَ', english: 'as if a man stood up' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['I heard', 'an angel'],
      note: 'كَأَنَّ = “as if”; رَجُلًا is its ism, قَامَ its khabar.',
    },
    {
      id: 'h15-t2',
      chunks: [
        { id: 'a', arabic: 'وَعَلَيْهِ', english: 'wearing' },
        { id: 'b', arabic: 'بُرْدَانِ', english: 'cloaks' },
        { id: 'c', arabic: 'أَخْضَرَانِ', english: 'two green' },
      ],
      englishOrder: ['a', 'c', 'b'],
      decoys: ['white', 'turbans'],
      note: 'وَعَلَيْهِ — “and on him (were)”. The dual adjective follows its noun.',
    },
    {
      id: 'h15-t3',
      chunks: [
        { id: 'a', arabic: 'فَأَذَّنَ', english: 'and he called the adhān' },
        { id: 'b', arabic: 'مَثْنَى مَثْنَى', english: 'in pairs' },
        { id: 'c', arabic: 'وَأَقَامَ', english: 'and gave the iqāmah' },
        { id: 'd', arabic: 'مَثْنَى مَثْنَى', english: 'in pairs too' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['once each', 'with tarjīʿ'],
      note: 'The Ḥanafī proof that the iqāmah is in pairs like the adhān.',
    },
    {
      id: 'h15-t4',
      chunks: [
        { id: 'a', arabic: 'ارْجِعْ', english: 'Go back' },
        { id: 'b', arabic: 'وَامْدُدْ', english: 'and draw out' },
        { id: 'c', arabic: 'مِنْ صَوْتِكَ', english: 'your voice' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['lower', 'your hands'],
      note: 'Said to Abū Maḥdhūrah — the Ḥanafī explanation of his tarjīʿ.',
    },
  ],
};

export const hadith16: Hadith = {
  id: 16,
  number: 16,
  slug: 'h16',
  title: 'Raising the hands to the ears for the opening takbīr',
  titleArabic: 'حَتَّى يُحَاذِيَ إِبْهَامَاهُ أُذُنَيْهِ',
  topic: 'Opening the prayer — raising the hands',
  keywords: ['Takbīr al-Taḥrīmah (تكبيرة التحريمة)', 'Rafʿ al-Yadayn (رفع اليدين)', 'Thanāʾ (ثناء)'],
  arabic: `عَنْ أَنَسٍ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: كَانَ رَسُولُ اللَّهِ ${SAW} إِذَا افْتَتَحَ الصَّلَاةَ كَبَّرَ، ثُمَّ رَفَعَ يَدَيْهِ حَتَّى يُحَاذِيَ إِبْهَامَاهُ أُذُنَيْهِ، ثُمَّ يَقُولُ: «سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ»`,
  translation:
    'Anas (may Allah be pleased with him) said: When the Messenger of Allah ﷺ began the prayer he said the takbīr, then raised his hands until his thumbs were level with his ears, then said, “Glory be to You, O Allah, and with Your praise; blessed is Your name, exalted is Your majesty, and there is no god besides You.”',
  narratorAndSource: {
    narratorArabic: 'أَنَسُ بْنُ مَالِكٍ',
    narratorEnglish: 'Anas ibn Mālik',
    sourceArabic: 'رَوَاهُ الدَّارَقُطْنِيُّ وَقَالَ: إِسْنَادُهُ كُلُّهُمْ ثِقَاتٌ (كَذَا فِي الزَّيْلَعِيِّ)',
    sourceEnglish: 'al-Dāraquṭnī, who said all its narrators are reliable (as cited by al-Zaylaʿī)',
    grading: 'All narrators reliable (al-Dāraquṭnī, via al-Zaylaʿī, Naṣb al-Rāyah).',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'For the opening takbīr (takbīr al-taḥrīmah) the hands are raised so that the thumbs come level with the ears, and then the thanāʾ «سُبْحَانَكَ اللَّهُمَّ …» is said.',
        'The ḥadīth joins two Ḥanafī points: the height of the hands, and the wording of the opening supplication (see Ḥadīth 18).',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'افْتَتَحَ الصَّلَاةَ — “began / opened the prayer”.',
        'يُحَاذِيَ — “to be level with”; إِبْهَامَاهُ (dual, the fāʿil) — “his two thumbs”; أُذُنَيْهِ (dual, mafʿūl) — “his two ears”.',
        'جَدُّكَ — “Your majesty / greatness”, not “grandfather”.',
      ],
    },
    {
      heading: 'Supporting evidence and reconciliation (from the notes)',
      points: [
        'Wāʾil ibn Ḥujr (Abū Dāwūd): he saw the Prophet ﷺ raise his hands level with his ears when he began the prayer.',
        'Wāʾil also said that when he came again he saw them raise their hands only to the chest, with cloaks and blankets on them — because of the cold they did not bring their hands out.',
        'So narrations of raising to the shoulders were either due to the cold, or mean the palms at the shoulders with the thumbs level with the ears.',
        'Wāʾil in Abū Dāwūd: he raised his hands until they were level with his shoulders and brought his thumbs level with his ears — which joins both descriptions.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'A man raises his hands for the opening takbīr until his thumbs touch or are level with his earlobes; a woman raises hers to her shoulders.',
    reading: 'Anas and Wāʾil give the ears; the shoulder narrations are explained by the cold or by palms at the shoulders and thumbs at the ears.',
    rulings: [
      'Takbīr al-taḥrīmah is a condition (sharṭ) of the prayer; raising the hands with it is sunnah.',
      'Palms face the qiblah, fingers left naturally (neither spread nor closed).',
      'The hands are raised only for the opening takbīr (and in witr and the ʿĪd takbīrs), not at rukūʿ — see later ḥadīths.',
      'After the takbīr the thanāʾ is said quietly.',
    ],
    references: ['al-Hidāyah, Bāb Ṣifat al-Ṣalāh', 'Naṣb al-Rāyah (al-Zaylaʿī)'],
  },
  shafiiRuling: {
    summary: 'Raise the hands to the shoulders (ḥadhwa al-mankibayn).',
    reading:
      'Ibn ʿUmar (al-Bukhārī and Muslim): «كَانَ يَرْفَعُ يَدَيْهِ حَذْوَ مَنْكِبَيْهِ». al-Shāfiʿī reconciled the reports: fingertips level with the top of the ears, thumbs with the earlobes, and palms with the shoulders.',
    rulings: ['A woman raises her hands to the same height as a man.'],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'To the shoulders (some say the chest).', rulings: [] },
    { school: 'Ḥanbalī', summary: 'A choice between the shoulders and the ears; the shoulders are preferred.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h16-p1',
      kind: 'narration',
      prompt: 'Name the narrator and source of this ḥadīth and comment on its chain.',
      modelAnswer: ['Narrator: Anas ibn Mālik.', 'Source: al-Dāraquṭnī.', 'All its narrators are reliable.', 'Cited by al-Zaylaʿī (Naṣb al-Rāyah).'],
      criteria: [
        { id: 'c1', text: 'Narrator: Anas.', marks: 1 },
        { id: 'c2', text: 'al-Dāraquṭnī.', marks: 1 },
        { id: 'c3', text: 'Narrators reliable.', marks: 1 },
        { id: 'c4', text: 'al-Zaylaʿī.', marks: 1 },
      ],
    },
    {
      id: 'h16-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: [
        '“When the Messenger of Allah ﷺ began the prayer he said the takbīr, then raised his hands until his thumbs were level with his ears, then said: Glory be to You, O Allah, and with Your praise; blessed is Your name, exalted is Your majesty, and there is no god besides You.”',
      ],
      criteria: [
        { id: 'c1', text: 'كَانَ … إِذَا: habitual “when he began”.', marks: 2 },
        { id: 'c2', text: 'حَتَّى يُحَاذِيَ إِبْهَامَاهُ أُذُنَيْهِ: “until his thumbs were level with his ears”.', marks: 3 },
        { id: 'c3', text: 'Thanāʾ translated accurately.', marks: 3 },
        { id: 'c4', text: 'جَدُّكَ as “majesty”, not “grandfather”.', marks: 2 },
      ],
    },
    {
      id: 'h16-p3',
      kind: 'fiqh',
      prompt: 'Extract the rulings on raising the hands for the opening takbīr from this ḥadīth according to the Ḥanafīs, and reconcile the narrations that mention the shoulders.',
      modelAnswer: [
        'Men raise the hands until the thumbs are level with the ears; women to the shoulders.',
        'Raising the hands is sunnah; the takbīr itself is a condition.',
        'Wāʾil: they raised to the chest under their cloaks because of the cold.',
        'Or: palms at the shoulders and thumbs at the ears (Wāʾil in Abū Dāwūd).',
      ],
      criteria: [
        { id: 'c1', text: 'Height for men (and women).', marks: 3 },
        { id: 'c2', text: 'Sunnah / sharṭ distinction.', marks: 2 },
        { id: 'c3', text: 'Cold explanation.', marks: 3 },
        { id: 'c4', text: 'Palms–thumbs reconciliation.', marks: 2 },
      ],
    },
    {
      id: 'h16-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī and Shāfiʿī positions on how high the hands are raised for the opening takbīr, with evidence.',
      modelAnswer: [
        'Ḥanafī: thumbs level with the ears — Anas (al-Dāraquṭnī), Wāʾil (Abū Dāwūd).',
        'Shāfiʿī: to the shoulders — Ibn ʿUmar (al-Bukhārī and Muslim).',
        'Reconciliation: the shoulder reports were in the cold, or palms at shoulders with thumbs at ears.',
        'al-Shāfiʿī’s own reconciliation comes close: thumbs at the earlobes, palms at the shoulders.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī position and evidence.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī position and evidence.', marks: 4 },
        { id: 'c3', text: 'Ḥanafī reconciliation.', marks: 4 },
        { id: 'c4', text: 'Note on al-Shāfiʿī’s reconciliation.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h16-t1',
      chunks: [
        { id: 'a', arabic: 'إِذَا افْتَتَحَ', english: 'When he began' },
        { id: 'b', arabic: 'الصَّلَاةَ', english: 'the prayer' },
        { id: 'c', arabic: 'كَبَّرَ', english: 'he said the takbīr' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['he bowed', 'When he finished'],
      note: 'كَبَّرَ — to say «اللَّهُ أَكْبَرُ».',
    },
    {
      id: 'h16-t2',
      chunks: [
        { id: 'a', arabic: 'ثُمَّ رَفَعَ', english: 'then raised' },
        { id: 'b', arabic: 'يَدَيْهِ', english: 'his hands' },
        { id: 'c', arabic: 'حَتَّى', english: 'until' },
        { id: 'd', arabic: 'يُحَاذِيَ', english: 'were level with' },
        { id: 'e', arabic: 'إِبْهَامَاهُ', english: 'his thumbs' },
        { id: 'f', arabic: 'أُذُنَيْهِ', english: 'his ears' },
      ],
      englishOrder: ['a', 'b', 'c', 'e', 'd', 'f'],
      decoys: ['his shoulders', 'his fingers'],
      note: 'إِبْهَامَاهُ is the fāʿil (dual, raised with alif); أُذُنَيْهِ the mafʿūl (dual with yāʾ).',
    },
    {
      id: 'h16-t3',
      chunks: [
        { id: 'a', arabic: 'سُبْحَانَكَ اللَّهُمَّ', english: 'Glory be to You, O Allah' },
        { id: 'b', arabic: 'وَبِحَمْدِكَ', english: 'and with Your praise' },
        { id: 'c', arabic: 'وَتَبَارَكَ اسْمُكَ', english: 'blessed is Your name' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['forgive me', 'great is Your name'],
      note: 'The thanāʾ — the Ḥanafī opening supplication.',
    },
    {
      id: 'h16-t4',
      chunks: [
        { id: 'a', arabic: 'وَتَعَالَى', english: 'exalted is' },
        { id: 'b', arabic: 'جَدُّكَ', english: 'Your majesty' },
        { id: 'c', arabic: 'وَلَا إِلَهَ', english: 'and there is no god' },
        { id: 'd', arabic: 'غَيْرُكَ', english: 'besides You' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['Your grandfather', 'but Allah'],
      note: 'جَدّ here is majesty / greatness.',
    },
  ],
};

export const hadith17: Hadith = {
  id: 17,
  number: 17,
  slug: 'h17',
  title: 'Placing the right hand on the left below the navel',
  titleArabic: 'وَضَعَ يَمِينَهُ عَلَى شِمَالِهِ فِي الصَّلَاةِ تَحْتَ السُّرَّةِ',
  topic: 'Placing the hands in prayer',
  keywords: ['Waḍʿ al-Yadayn (وضع اليدين)', 'Taḥt al-Surrah (تحت السرة)', 'Jarḥ Mubham (جرح مبهم)'],
  arabic: `عَنْ وَائِلِ بْنِ حُجْرٍ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: رَأَيْتُ النَّبِيَّ ${SAW} وَضَعَ يَمِينَهُ عَلَى شِمَالِهِ فِي الصَّلَاةِ تَحْتَ السُّرَّةِ`,
  translation:
    'Wāʾil ibn Ḥujr (may Allah be pleased with him) said: I saw the Prophet ﷺ place his right hand on his left in prayer, below the navel.',
  narratorAndSource: {
    narratorArabic: 'وَائِلُ بْنُ حُجْرٍ',
    narratorEnglish: 'Wāʾil ibn Ḥujr',
    sourceArabic: 'أَخْرَجَهُ ابْنُ أَبِي شَيْبَةَ',
    sourceEnglish: 'Ibn Abī Shaybah (al-Muṣannaf)',
    grading:
      'Qāsim ibn Quṭlūbughā: «هَذَا سَنَدٌ جَيِّدٌ»; Abū al-Ṭayyib al-Madanī (Sharḥ al-Tirmidhī): strong in its chain; ʿĀbid al-Sindī (Ṭawāliʿ al-Anwār): its narrators are reliable.',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'In the standing (qiyām), the right hand is placed over the left, and the hands are placed below the navel.',
        'Supported by ʿAlī: «السُّنَّةُ وَضْعُ الْكَفِّ عَلَى الْكَفِّ تَحْتَ السُّرَّةِ» (Abū Dāwūd, Ibn Abī Shaybah, Aḥmad, al-Dāraquṭnī, al-Bayhaqī). When a Companion calls something sunnah, the Prophet’s ﷺ sunnah is meant.',
      ],
    },
    {
      heading: 'Objection 1: “below the navel” is not in the Muṣannaf',
      points: [
        'Objection: Muḥammad Ḥayāt al-Sindī said he saw a copy of the Muṣannaf with the ḥadīth but without “below the navel”.',
        'Answer: not finding something is not proof it is absent; affirmation takes precedence over negation (al-ithbāt muqaddam ʿalā al-nafy). The words may have been dropped by a scribe in his copy.',
        'Qāsim ibn Quṭlūbughā — a leading student of Ibn al-Humām — cited it from the Muṣannaf with the words and called the chain jayyid.',
        'Muḥammad Qāʾim al-Sindī (Fawz al-Kirām) saw it with his own eyes in a sound, marked copy (in the library of Shaykh ʿAbd al-Qādir, the muftī) and said it is in most sound copies; al-Nīmawī saw it in the copy at the Qubbah Maḥmūdiyyah library in Madinah.',
        'The claim that a scribe copied al-Nakhaʿī’s words under the marfūʿ ḥadīth fails: all the scribes of many copies cannot have made the same slip.',
      ],
    },
    {
      heading: 'Objection 2: ʿAlqamah did not hear from his father',
      points: [
        'Answer: it was his brother ʿAbd al-Jabbār who did not hear from Wāʾil — he was born after his father died. ʿAlqamah did hear from him.',
        'al-Tirmidhī (Abwāb al-Ḥudūd) quotes al-Bukhārī: «عَلْقَمَةُ بْنُ وَائِلِ بْنِ حُجْرٍ سَمِعَ مِنْ أَبِيهِ، وَهُوَ أَكْبَرُ مِنْ عَبْدِ الْجَبَّارِ».',
        'ʿAlqamah says «حَدَّثَنِي أَبِي» in al-Nasāʾī and al-Bukhārī’s Juzʾ Rafʿ al-Yadayn, and Muslim narrates ʿAlqamah from his father in the Ṣaḥīḥ.',
        'Ibn ʿAbd al-Barr (al-Istīʿāb) and al-Samʿānī (al-Ansāb) say the same; Ibn Ḥajar himself called a ḥadīth of ʿAlqamah from his father ṣaḥīḥ in Bulūgh al-Marām.',
      ],
    },
    {
      heading: 'The narrations “on the chest”',
      points: [
        'Wāʾil via Ibn Khuzaymah: Ibn al-Qayyim — «لَمْ يَقُلْ عَلَى صَدْرِهِ غَيْرُ مُؤَمَّلِ بْنِ إِسْمَاعِيلَ». Muʾammal is weak: Abū Ḥātim — many errors; al-Bukhārī — munkar al-ḥadīth; his books were buried and he narrated from memory; Ibn Ḥajar — weak in what he narrates from al-Thawrī, and this is from al-Thawrī.',
        'Qabīṣah ibn Hulb (Musnad Aḥmad): contains Simāk ibn Ḥarb, weakened by Shuʿbah, Ibn al-Mubārak and others; Aḥmad called him muḍṭarib al-ḥadīth.',
        'Conclusion of the notes: there is no authentic ḥadīth for tying the hands on the chest.',
        'On ʿAlī’s narration: Abū Dāwūd was silent on it; al-Nawawī (al-Adhkār): what Abū Dāwūd narrates without weakening is ṣaḥīḥ or ḥasan for him. The criticism of its narrator ʿAbd al-Raḥmān ibn Isḥāq is vague (mubham), and vague criticism is not accepted.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'A man places his right hand over his left below the navel; a woman places hers on her chest.',
    reading: 'Wāʾil’s ḥadīth in Ibn Abī Shaybah and ʿAlī’s statement that it is the sunnah; the chest narrations are weak.',
    rulings: [
      'Placing the hands (waḍʿ) is sunnah in a standing that has a prescribed dhikr (e.g. qiyām, funeral prayer).',
      'Method: the right palm on the back of the left hand, the little finger and thumb encircling the wrist.',
      'The hands are left at the sides in the standing after rukūʿ and between the takbīrs of ʿĪd.',
    ],
    references: ['al-Hidāyah, Bāb Ṣifat al-Ṣalāh', 'Āthār al-Sunan', 'al-Qawl al-Jāzim (ʿAbd al-Ḥayy al-Lakhnawī)'],
  },
  shafiiRuling: {
    summary: 'The hands are placed below the chest and above the navel.',
    reading: 'Relying on Wāʾil’s narration via Ibn Khuzaymah («عَلَى صَدْرِهِ»), read as just below the chest.',
    rulings: [],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'The well-known view: the hands are left at the sides (sadl) in obligatory prayers; holding them is allowed in voluntary prayers.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'Below the navel is the well-known view from Aḥmad.', rulings: [] },
    { school: 'Salafī / Ahl al-Ḥadīth', summary: 'On the chest, relying on Wāʾil via Ibn Khuzaymah and Qabīṣah ibn Hulb.', rulings: ['The Ḥanafī reply: both rest on weak narrators (Muʾammal ibn Ismāʿīl; Simāk ibn Ḥarb).'] },
  ],
  examPaper: [
    {
      id: 'h17-p1',
      kind: 'narration',
      prompt: 'Name the narrator and source of this ḥadīth, and give the grading of three scholars.',
      modelAnswer: [
        'Narrator: Wāʾil ibn Ḥujr.',
        'Source: Ibn Abī Shaybah, al-Muṣannaf.',
        'Qāsim ibn Quṭlūbughā: chain jayyid; Abū al-Ṭayyib al-Madanī: strong.',
        'ʿĀbid al-Sindī: its narrators are reliable.',
      ],
      criteria: [
        { id: 'c1', text: 'Narrator: Wāʾil ibn Ḥujr.', marks: 1 },
        { id: 'c2', text: 'Ibn Abī Shaybah.', marks: 1 },
        { id: 'c3', text: 'Qāsim ibn Quṭlūbughā.', marks: 1 },
        { id: 'c4', text: 'One further grading.', marks: 1 },
      ],
    },
    {
      id: 'h17-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: ['“I saw the Prophet ﷺ place his right hand on his left in prayer, below the navel.”'],
      criteria: [
        { id: 'c1', text: 'رَأَيْتُ … وَضَعَ: “I saw … place”.', marks: 2 },
        { id: 'c2', text: 'يَمِينَهُ عَلَى شِمَالِهِ: “his right hand on his left”.', marks: 3 },
        { id: 'c3', text: 'فِي الصَّلَاةِ: “in prayer”.', marks: 2 },
        { id: 'c4', text: 'تَحْتَ السُّرَّةِ: “below the navel”.', marks: 3 },
      ],
    },
    {
      id: 'h17-p3',
      kind: 'fiqh',
      prompt: 'Set out the two objections raised against this ḥadīth and the Ḥanafī answers to them.',
      modelAnswer: [
        'Objection 1: Ḥayāt al-Sindī did not find “below the navel” in his copy of the Muṣannaf.',
        'Answer: affirmation precedes negation; Qāsim ibn Quṭlūbughā, Qāʾim al-Sindī and al-Nīmawī saw it in several copies; a scribe may have dropped it in his.',
        'Objection 2: ʿAlqamah did not hear from his father.',
        'Answer: it was ʿAbd al-Jabbār who did not; al-Bukhārī (via al-Tirmidhī) says ʿAlqamah heard; he says «حَدَّثَنِي أَبِي» in al-Nasāʾī; Muslim narrates it.',
      ],
      criteria: [
        { id: 'c1', text: 'Objection 1 stated.', marks: 2 },
        { id: 'c2', text: 'Answer to objection 1.', marks: 3 },
        { id: 'c3', text: 'Objection 2 stated.', marks: 2 },
        { id: 'c4', text: 'Answer to objection 2.', marks: 3 },
      ],
    },
    {
      id: 'h17-p4',
      kind: 'comparative',
      prompt: 'Compare the positions of the madhāhib on where the hands are placed in qiyām, and assess the narrations of placing them on the chest.',
      modelAnswer: [
        'Ḥanafī (and Ḥanbalī): below the navel — Wāʾil (Ibn Abī Shaybah), ʿAlī: «السُّنَّةُ … تَحْتَ السُّرَّةِ».',
        'Shāfiʿī: below the chest, above the navel. Mālikī: hands at the sides (sadl) in farḍ.',
        'Wāʾil via Ibn Khuzaymah: only Muʾammal ibn Ismāʿīl says “on the chest” — weak, especially from al-Thawrī.',
        'Qabīṣah ibn Hulb: Simāk ibn Ḥarb is weak. So no authentic ḥadīth for the chest.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī position with two proofs.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī and Mālikī positions.', marks: 3 },
        { id: 'c3', text: 'Muʾammal ibn Ismāʿīl critique.', marks: 4 },
        { id: 'c4', text: 'Simāk ibn Ḥarb critique.', marks: 4 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h17-t1',
      chunks: [
        { id: 'a', arabic: 'رَأَيْتُ النَّبِيَّ ﷺ', english: 'I saw the Prophet ﷺ' },
        { id: 'b', arabic: 'وَضَعَ', english: 'place' },
        { id: 'c', arabic: 'يَمِينَهُ', english: 'his right hand' },
        { id: 'd', arabic: 'عَلَى شِمَالِهِ', english: 'on his left' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['raise', 'on his chest'],
      note: 'وَضَعَ describes what was seen; English uses the bare infinitive “place”.',
    },
    {
      id: 'h17-t2',
      chunks: [
        { id: 'a', arabic: 'السُّنَّةُ', english: 'The sunnah is' },
        { id: 'b', arabic: 'وَضْعُ الْكَفِّ', english: 'placing the palm' },
        { id: 'c', arabic: 'عَلَى الْكَفِّ', english: 'on the palm' },
        { id: 'd', arabic: 'تَحْتَ السُّرَّةِ', english: 'below the navel' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['on the chest', 'raising'],
      note: 'ʿAlī’s statement. A Companion’s “sunnah” means the Prophet’s ﷺ sunnah.',
    },
    {
      id: 'h17-t3',
      chunks: [
        { id: 'a', arabic: 'لَمْ يَقُلْ', english: 'No one said' },
        { id: 'b', arabic: 'عَلَى صَدْرِهِ', english: '“on his chest”' },
        { id: 'c', arabic: 'غَيْرُ مُؤَمَّلِ بْنِ إِسْمَاعِيلَ', english: 'except Muʾammal ibn Ismāʿīl' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['below the navel', 'except al-Thawrī'],
      note: 'Ibn al-Qayyim. لَمْ يَقُلْ … غَيْرُ = “none said … except”.',
    },
    {
      id: 'h17-t4',
      chunks: [
        { id: 'a', arabic: 'عَلْقَمَةُ بْنُ وَائِلٍ', english: 'ʿAlqamah ibn Wāʾil' },
        { id: 'b', arabic: 'سَمِعَ مِنْ أَبِيهِ', english: 'heard from his father' },
        { id: 'c', arabic: 'وَهُوَ أَكْبَرُ', english: 'and he is older' },
        { id: 'd', arabic: 'مِنْ عَبْدِ الْجَبَّارِ', english: 'than ʿAbd al-Jabbār' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['did not hear', 'younger'],
      note: 'al-Bukhārī, quoted by al-Tirmidhī — the answer to the second objection.',
    },
  ],
};
