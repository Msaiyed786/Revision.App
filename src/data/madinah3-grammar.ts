/* Madinah Arabic Book 3 — grammar summaries for Lessons 2 and 3.
   Lesson 1 is itself grammar text; Lessons 2–3 teach their grammar inside the
   dialogue and exercises, so these two sections gather it in one place. */

import type { Entry } from './schema';
import { build, L, round } from './madinah3-build';

export const MADINAH_GRAMMAR: Entry[] = [
  build({
    n: 41,
    title: 'Lesson 2 grammar: the wāw, laʿalla, ilayka, min, ladā, maʿānin',
    titleArabic: 'قَوَاعِدُ الدَّرْسِ الثَّانِي',
    topic: 'Lesson 2 · Grammar summary',
    pageRef: 'pp. 20–27',
    keywords: ['Wāw al-ḥāl (واو الحال)', 'Wāw al-ʿaṭf (واو العطف)', 'Wāw al-qasam (واو القسم)', 'Laʿalla (لعل)', 'Ism fiʿl (اسم الفعل)', 'Min zāʾidah (من الزائدة)', 'Ladā (لدى)'],
    reading: [
      L('تَأْتِي الْوَاوُ لِمَعَانٍ كَثِيرَةٍ، مِنْهَا: الْعَطْفُ، وَالْقَسَمُ، وَالْحَالُ.', 'The wāw comes with many meanings, among them: conjunction, oath and ḥāl.', ['لِمَعَانٍ — majrūr, tanwīn of kasr on the nūn (the yāʾ is dropped).']),
      L('وَاوُ الْعَطْفِ: خَرَجَ الزُّبَيْرُ وَحَامِدٌ.', 'Wāw of conjunction: al-Zubayr and Ḥāmid went out.', ['حَامِدٌ copies the ḍammah of الزُّبَيْرُ (maʿṭūf follows maʿṭūf ʿalayh).']),
      L('وَاوُ الْقَسَمِ — وَهِيَ حَرْفُ جَرٍّ: وَاللّٰهِ مَا رَأَيْتُهُ.', 'Wāw of oath — a preposition: By Allah, I did not see him.', ['اللّٰهِ — majrūr: “wallāhi”.']),
      L('وَاوُ الْحَالِ — وَبَعْدَهَا جُمْلَةٌ اسْمِيَّةٌ: دَخَلْتُ الْمَسْجِدَ وَالْإِمَامُ يَرْكَعُ.', 'Wāw of ḥāl — followed by a nominal sentence: I entered the mosque while the imam was bowing.', ['الْإِمَامُ — mubtadaʾ (ḍammah); يَرْكَعُ — its khabar. Translate the wāw as “while / as / when”.']),
      L('«لَعَلَّ» لِلتَّرَجِّي: لَعَلَّكَ نَاجِحٌ. وَلِلْإِشْفَاقِ: لَعَلَّكَ رَاسِبٌ.', 'Laʿalla for hope: hopefully you have passed. For fear: I fear you may have failed.', ['لَعَلَّ is a sister of إِنَّ: the ism manṣūb (كَ / الِامْتِحَانَ), the khabar marfūʿ (نَاجِحٌ).']),
      L('«إِلَيْكَ» اسْمُ فِعْلٍ بِمَعْنَى «خُذْ»: إِلَيْكَ الْكِتَابَ. وَ«آمِينَ» بِمَعْنَى «اسْتَجِبْ».', 'Ilayka is an ism fiʿl meaning “take”: here, take the book. And āmīn means “answer (our prayer)”.', ['الْكِتَابَ — manṣūb, because it is the object of “take”.']),
      L('الْمَاضِي لِلدُّعَاءِ: شَفَاهُ اللّٰهُ، تَقَبَّلَ اللّٰهُ، جَزَاكَ اللّٰهُ خَيْرًا. وَيُنْفَى بِـ«لَا»: لَا فَضَّ اللّٰهُ فَاكَ.', 'A past verb as a prayer: may Allah cure him, may Allah accept, may Allah reward you with good. It is negated with lā: may Allah not break your mouth.', ['Translate with “may Allah…”, not the past tense.']),
      L('«مِنْ» الزَّائِدَةُ: هَلْ مِنْ سُؤَالٍ؟ = هَلْ سُؤَالٌ عِنْدَكَ؟', 'The extra min: Is there any question? = Do you have a question?', ['Conditions: preceded by negation, prohibition or هَلْ, and the noun after it is indefinite. سُؤَالٍ is majrūr in sound, mubtadaʾ in meaning.']),
      L('«لَدَى» بِمَعْنَى «عِنْدَ»، وَتُقْلَبُ أَلِفُهُ يَاءً مَعَ الضَّمِيرِ: لَدَيْهِ، لَدَيْكَ، لَدَيَّ.', 'Ladā means ʿinda (with / at), and its alif turns into yāʾ with a pronoun: ladayhi, ladayka, ladayya.', ['Like إِلَى ← إِلَيْهِ and عَلَى ← عَلَيْهِ.']),
      L('الْمُنَادَى الْمُضَافُ مَنْصُوبٌ: يَا عُبَيْدَ اللّٰهِ. وَالْمُنَادَى الْعَلَمُ مَبْنِيٌّ عَلَى الضَّمِّ: يَا فَيْصَلُ، يَا مُعَاوِيَةُ.', 'A called name that is muḍāf is manṣūb: yā ʿUbayda llāh. A single called name is fixed on ḍammah: yā Fayṣalu, yā Muʿāwiyatu.'),
      L('مَعَانٍ، جَوَارٍ، لَيَالٍ: لِلْوَاوِ مَعَانٍ كَثِيرَةٌ — لِمَعَانٍ كَثِيرَةٍ — أَعْرِفُ مَعَانِيَ كَثِيرَةً.', 'Maʿānin, jawārin, layālin: the wāw has many meanings — for many meanings — I know many meanings.', ['Rafʿ and jarr: maʿānin (tanwīn, no yāʾ). Naṣb: maʿāniya (yāʾ with fatḥah, no tanwīn).']),
      L('«أَشْيَاءُ» مَمْنُوعٌ مِنَ الصَّرْفِ: اشْتَرَيْتُ أَشْيَاءَ.', 'Ashyāʾ is a diptote: I bought (some) things.', ['Originally أَشْيِئَاءُ on the pattern أَفْعِلَاءُ, so never “ashyāʾan”.']),
      L('التَّصْغِيرُ عَلَى وَزْنِ «فُعَيْلٍ»: عَبْدٌ ← عُبَيْدٌ، حَسَنٌ ← حُسَيْنٌ.', 'The diminutive is on the pattern fuʿayl: ʿabd → ʿubayd, ḥasan → ḥusayn.'),
    ],
    rule: [
      { heading: 'Lesson 2 in one look', points: [
        'Wāw: ʿaṭf (and) · qasam (by…, majrūr after it) · ḥāl (while + nominal sentence).',
        'لَعَلَّ: tarajjī (hope) / ishfāq (fear) — ism manṣūb, khabar marfūʿ.',
        'إِلَيْكَ = خُذْ (object manṣūb) · آمِينَ = اسْتَجِبْ.',
        'Past verb as a prayer; negated with لَا.',
        'Extra مِنْ after negation / prohibition / هَلْ, before an indefinite noun.',
        'لَدَى = عِنْدَ → لَدَيَّ.',
        'مَعَانٍ / مَعَانِيَ · أَشْيَاءُ mamnūʿ · taṣghīr fuʿayl.',
      ] },
    ],
    defs: [
      { term: 'Wāw al-ḥāl', termArabic: 'وَاوُ الْحَالِ', definition: 'The wāw meaning “while”, followed by a nominal sentence describing the state.' },
      { term: 'Ism fiʿl', termArabic: 'اسْمُ الْفِعْلِ', definition: 'كَلِمَةٌ تَدُلُّ عَلَى مَا يَدُلُّ عَلَيْهِ الْفِعْلُ غَيْرَ أَنَّهَا لَا تَقْبَلُ عَلَامَتَهُ: إِلَيْكَ، آمِينَ.' },
      { term: 'Min zāʾidah', termArabic: 'مِنْ الزَّائِدَةُ', definition: 'An extra min before an indefinite noun after negation, prohibition or هَلْ: هَلْ مِنْ سُؤَالٍ؟' },
      { term: 'Tarajjī / Ishfāq', termArabic: 'التَّرَجِّي / الْإِشْفَاقُ', definition: 'Hoping for something good / fearing something bad — the two meanings of لَعَلَّ.' },
      { term: 'Taṣghīr', termArabic: 'التَّصْغِيرُ', definition: 'The diminutive form fuʿayl: عُبَيْدٌ.' },
    ],
    drill: [3, 4, 7, 10],
    qa: [
      { q: 'مَا مَعَانِي الْوَاوِ الَّتِي دَرَسْتَهَا؟ مَثِّلْ لِكُلٍّ.', a: ['الْعَطْفُ: خَرَجَ الزُّبَيْرُ وَحَامِدٌ. الْقَسَمُ: وَاللّٰهِ مَا رَأَيْتُهُ. الْحَالُ: دَخَلْتُ الْمَسْجِدَ وَالْإِمَامُ يَرْكَعُ.'] },
      { q: 'كَيْفَ تَقْرَأُ «مَعَانٍ» فِي الرَّفْعِ وَالنَّصْبِ وَالْجَرِّ؟', a: ['الرَّفْعُ وَالْجَرُّ: مَعَانٍ. النَّصْبُ: مَعَانِيَ.'] },
    ],
    rounds: [
      round('t1', [['هَلْ', 'is there'], ['مِنْ سُؤَالٍ', 'any question']], 'ab', ['from a question', 'a questioner'], 'The extra min means “any”, not “from”.'),
    ],
  }),

  build({
    n: 42,
    title: 'Lesson 3 grammar: the passive verb and nāʾib al-fāʿil',
    titleArabic: 'قَوَاعِدُ الدَّرْسِ الثَّالِثِ: الْمَبْنِيُّ لِلْمَجْهُولِ',
    topic: 'Lesson 3 · Grammar summary',
    pageRef: 'pp. 28–40',
    keywords: ['al-Majhūl (المبني للمجهول)', 'Nāʾib al-fāʿil (نائب الفاعل)', 'Nisbah (النسبة)', 'Ism al-jins al-jamʿī (اسم الجنس الجمعي)'],
    reading: [
      L('الْفِعْلُ نَوْعَانِ: مَبْنِيٌّ لِلْمَعْلُومِ، نَحْوُ: قَتَلَ الْجُنْدِيُّ الْجَاسُوسَ، وَمَبْنِيٌّ لِلْمَجْهُولِ، نَحْوُ: قُتِلَ الْجَاسُوسُ.', 'Verbs are of two kinds: active, e.g. “the soldier killed the spy”, and passive, e.g. “the spy was killed”.', ['Active: الْجُنْدِيُّ fāʿil (ḍammah), الْجَاسُوسَ object (fatḥah).', 'Passive: the doer goes; الْجَاسُوسُ becomes nāʾib al-fāʿil and takes ḍammah.']),
      L('نَائِبُ الْفَاعِلِ مَرْفُوعٌ: سُرِقَ الْكِتَابُ، يُسْمَعُ الْأَذَانُ.', 'Nāʾib al-fāʿil is marfūʿ: the book was stolen; the adhān is heard.'),
      L('الْمَاضِي: يُضَمُّ أَوَّلُهُ وَيُكْسَرُ مَا قَبْلَ آخِرِهِ: كَتَبَ ← كُتِبَ، فَتَحَ ← فُتِحَ، سَأَلَ ← سُئِلَ.', 'Past: the first letter takes ḍammah and the one before the last takes kasrah: kutiba, futiḥa, suʾila.', ['Pattern فُعِلَ.']),
      L('الْمُضَارِعُ: يُضَمُّ أَوَّلُهُ وَيُفْتَحُ مَا قَبْلَ آخِرِهِ: يَكْتُبُ ← يُكْتَبُ، يَفْتَحُ ← يُفْتَحُ، يَسْأَلُ ← يُسْأَلُ.', 'Present: the prefix takes ḍammah and the letter before the last takes fatḥah: yuktabu, yuftaḥu, yusʾalu.', ['Pattern يُفْعَلُ.']),
      L('الْمُعْتَلُّ الْآخِرِ: بَنَى ← بُنِيَ، يَبْنِي ← يُبْنَى، يَدْعُو ← يُدْعَى.', 'Verbs with a weak last letter: built → was built (buniya); builds → is built (yubnā); calls → is called (yudʿā).'),
      L('الْمِثَالُ تَعُودُ وَاوُهُ: وَلَدَ ← وُلِدَ، يَلِدُ ← يُولَدُ، يَجِدُ ← يُوجَدُ.', 'A verb starting with wāw gets its wāw back in the present passive: wulida, yūladu, yūjadu.'),
      L('الْمَهْمُوزُ وَالْمُضَعَّفُ: أَخَذَ ← أُخِذَ، يَأْخُذُ ← يُؤْخَذُ، صَبَّ ← صُبَّ، سَرَّ ← سُرِرْتُ.', 'Hamzated and doubled verbs: ukhidha, yuʾkhadhu; ṣubba; surirtu (I was pleased).'),
      L('يُؤَنَّثُ الْفِعْلُ إِذَا كَانَ نَائِبُ الْفَاعِلِ مُؤَنَّثًا: تُقْرَأُ الْفَاتِحَةُ، تُقْطَعُ يَدُ السَّارِقِ، تُعْبَدُ الْأَوْثَانُ.', 'The verb is feminine if the nāʾib al-fāʿil is feminine: al-Fātiḥah is recited; the thief’s hand is cut off; idols are worshipped.', ['يَدٌ is feminine; a non-human plural (الْأَوْثَانُ) takes a feminine singular verb.']),
      L('قَدْ يَكُونُ نَائِبُ الْفَاعِلِ ضَمِيرًا: سُئِلْتُ، سُئِلُوا، تُسْأَلُونَ، أُسْأَلُ.', 'The nāʾib al-fāʿil can be a pronoun: I was asked, they were asked, you are asked, I am asked.'),
      L('النِّسْبَةُ بِزِيَادَةِ يَاءٍ مُشَدَّدَةٍ: نَحْوٌ ← نَحْوِيٌّ، نَبِيٌّ ← نَبَوِيٌّ، أَخٌ ← أَخَوِيٌّ.', 'The nisbah adds a doubled yāʾ: grammatical, prophetic, brotherly.'),
      L('اسْمُ الْجِنْسِ الْجَمْعِيُّ: عَرَبٌ ← عَرَبِيٌّ، شَجَرٌ ← شَجَرَةٌ.', 'Collective nouns: Arabs → an Arab; trees → a tree.'),
      L('«أُخَرُ» جَمْعُ «أُخْرَى» مَمْنُوعٌ مِنَ الصَّرْفِ: مِنْ أَيَّامٍ أُخَرَ.', 'Ukhar, plural of ukhrā, is a diptote: from other days.', ['Majrūr with fatḥah.']),
      L('فِي «ثَلَاثُمِائَةٍ» يَتَغَيَّرُ «ثَلَاثُ» وَ«مِائَةٍ» مَجْرُورٌ دَائِمًا وَتُقْرَأُ «مِئَةٍ». وَفِي السِّنِينَ نَبْدَأُ بِالْآحَادِ: عَامَ خَمْسَةٍ وَثَمَانِينَ وَثَلَاثِمِائَةٍ وَأَلْفٍ.', 'In thalāthumiʾah only thalāth changes; miʾah is always majrūr and read “miʾah”. With years we start with the units: the year 1385.'),
    ],
    rule: [
      { heading: 'The passive in one look', points: [
        'Past فُعِلَ · present يُفْعَلُ.',
        'Doer dropped → object becomes nāʾib al-fāʿil → marfūʿ.',
        'Weak last letter: بُنِيَ / يُبْنَى. Initial wāw returns: يُولَدُ. Hamzah: يُؤْخَذُ.',
        'Verb agrees in gender with the nāʾib al-fāʿil.',
      ] },
    ],
    defs: [
      { term: 'Mabnī lil-majhūl', termArabic: 'الْمَبْنِيُّ لِلْمَجْهُولِ', definition: 'A verb whose doer is not mentioned: قُتِلَ الْجَاسُوسُ.' },
      { term: 'Nāʾib al-fāʿil', termArabic: 'نَائِبُ الْفَاعِلِ', definition: 'The noun (or pronoun) that takes the doer’s place after a passive verb; marfūʿ.' },
      { term: 'Nisbah', termArabic: 'النِّسْبَةُ', definition: 'Adding ـِيٌّ to make an adjective of relation.' },
      { term: 'Ism al-jins al-jamʿī', termArabic: 'اسْمُ الْجِنْسِ الْجَمْعِيُّ', definition: 'A collective noun whose singular takes ـِيٌّ or ـَةٌ.' },
    ],
    drill: [0, 3, 5, 7],
    qa: [
      { q: 'ابْنِ لِلْمَجْهُولِ: يَعْبُدُ الْمُشْرِكُونَ الْأَوْثَانَ.', a: ['تُعْبَدُ الْأَوْثَانُ.'] },
      { q: 'مَا الْفَرْقُ بَيْنَ الْفَاعِلِ وَنَائِبِ الْفَاعِلِ؟', a: ['الْفَاعِلُ مَنْ فَعَلَ الْفِعْلَ (جَلَسَ الطَّالِبُ)، وَنَائِبُ الْفَاعِلِ مَنْ وَقَعَ عَلَيْهِ الْفِعْلُ بَعْدَ حَذْفِ الْفَاعِلِ (سُئِلَ الطَّالِبُ)، وَكِلَاهُمَا مَرْفُوعٌ.'] },
    ],
    rounds: [
      round('t1', [['يُسْمَعُ', 'is heard'], ['الْأَذَانُ', 'the adhān'], ['بِوُضُوحٍ', 'clearly']], 'bac', ['hears', 'the adhāns'], 'Passive present: “is heard”.'),
    ],
  }),
];
