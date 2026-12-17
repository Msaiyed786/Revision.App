/* Madinah Arabic Book 3 — Lesson 2: the wāw and its meanings (pp. 20–27) */

import type { Entry } from './schema';
import { build, D, L, round } from './madinah3-build';

const T2 = 'Lesson 2 · Dialogue';
const T2E = 'Lesson 2 · Exercises';
const M = 'الْمُدَرِّسُ';
const F = 'فَيْصَلٌ';
const MU = 'مُعَاوِيَةُ';

export const MADINAH_L2: Entry[] = [
  build({
    n: 12,
    title: 'Dialogue (1): where are Ḥāmid and Ḥamzah?',
    titleArabic: 'الدَّرْسُ الثَّانِي — الْحِوَارُ (١)',
    topic: T2,
    pageRef: 'p. 20',
    keywords: ['Wāw al-ḥāl (واو الحال)', 'Laʿalla (لعل)'],
    reading: [
      D(M, 'أَيْنَ حَامِدٌ؟', 'Where is Ḥāmid?', ['حَامِدٌ — mubtadaʾ (أَيْنَ is the khabar placed first), ḍammah with tanwīn.']),
      D(F, 'سَيَأْتِي بَعْدَ قَلِيلٍ إِنْ شَاءَ اللّٰهُ. رَأَيْتُهُ وَهُوَ يَدْخُلُ الْحَمَّامَ.', 'He will come shortly, in shāʾ Allāh. I saw him going into the toilet.', [
        'بَعْدَ — ẓarf, fatḥah; قَلِيلٍ — muḍāf ilayh, kasrah.',
        'وَهُوَ يَدْخُلُ — wāw al-ḥāl: “as he was entering”. الْحَمَّامَ — object of يَدْخُلُ.',
      ], ['بَعْدَ قَلِيلٍ — shortly', 'حَمَّامٌ — toilet, bathroom']),
      D(M, 'وَأَيْنَ حَمْزَةُ؟', 'And where is Ḥamzah?', ['حَمْزَةُ — no tanwīn: a proper name ending in tāʾ marbūṭah is mamnūʿ min al-ṣarf.']),
      D(F, 'خَرَجَ مِنَ الْفَصْلِ وَهُوَ يَحْمِلُ كُتُبَهُ. أَظُنُّ أَنَّهُ رَجَعَ إِلَى الْمَهْجَعِ.', 'He left the class carrying his books. I think he has gone back to the dormitory.', [
        'وَهُوَ يَحْمِلُ — wāw al-ḥāl: “carrying”.',
        'كُتُبَهُ — object, fatḥah. أَنَّهُ — the hāʾ is the ism of أَنَّ.',
      ], ['مَهْجَعٌ — dormitory', 'ظَنَّ يَظُنُّ — to think']),
      D(MU, 'رَأَيْتُهُ وَهُوَ يَدْخُلُ الْمُسْتَوْصَفَ. لَعَلَّهُ مَرِيضٌ.', 'I saw him going into the clinic. Perhaps he is ill.', [
        'لَعَلَّهُ مَرِيضٌ — the hāʾ is the ism of لَعَلَّ; مَرِيضٌ its khabar, ḍammah. Here لَعَلَّ shows fear (ishfāq).',
      ], ['مُسْتَوْصَفٌ — clinic']),
      D(M, 'شَفَاهُ اللّٰهُ… مَتَى رَجَعْتُمْ مِنْ مَكَّةَ يَا إِخْوَانُ؟', 'May Allah cure him… When did you come back from Makkah, brothers?', [
        'شَفَاهُ اللّٰهُ — a past verb used as a prayer: “may Allah cure him”. اللّٰهُ is the doer.',
        'مَكَّةَ — majrūr by مِنْ with fatḥah (mamnūʿ). يَا إِخْوَانُ — the one called, ḍammah.',
      ]),
      D(F, 'رَجَعْنَا مَسَاءَ أَمْسِ. خَرَجْنَا مِنْ مَكَّةَ وَالشَّمْسُ تَطْلُعُ، وَوَصَلْنَا طَيْبَةَ الطَّيِّبَةَ وَالنَّاسُ يَخْرُجُونَ مِنَ الْمَسْجِدِ النَّبَوِيِّ بَعْدَ صَلَاةِ الظُّهْرِ.', 'We came back yesterday evening. We left Makkah as the sun was rising, and we reached blessed Ṭaybah as the people were coming out of the Prophet’s Mosque after the Ẓuhr prayer.', [
        'مَسَاءَ — ẓarf, fatḥah; أَمْسِ — mabnī on kasrah.',
        'وَالشَّمْسُ تَطْلُعُ / وَالنَّاسُ يَخْرُجُونَ — two wāw al-ḥāl clauses: “as the sun was rising”, “as people were coming out”.',
        'طَيْبَةَ — object of وَصَلْنَا, no tanwīn (feminine proper name); الطَّيِّبَةَ — its adjective.',
      ], ['طَيْبَةُ — a name of Madinah', 'طَلَعَ يَطْلُعُ — to rise']),
      D(M, 'تَقَبَّلَ اللّٰهُ عُمْرَتَكُمْ!', 'May Allah accept your ʿumrah!', ['Another past verb used as a prayer. عُمْرَتَكُمْ — object, fatḥah.']),
      D('الطُّلَّابُ', 'آمِينَ.', 'Āmīn.'),
      D(M, 'اقْرَأِ الْحَدِيثَ الْمَكْتُوبَ عَلَى السَّبُّورَةِ يَا مُعَاوِيَةُ.', 'Read the ḥadīth written on the board, Muʿāwiyah.', [
        'اقْرَأِ — imperative (sukūn) given a kasrah to join with al-: “iqraʾi l-ḥadītha”.',
        'الْمَكْتُوبَ — adjective of الْحَدِيثَ (object), fatḥah. يَا مُعَاوِيَةُ — ḍammah.',
      ], ['سَبُّورَةٌ — blackboard']),
      D(MU, '(يَقِفُ وَيَقْرَأُ) بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ.', '(He stands and reads) In the name of Allah, the Most Merciful, the Most Kind.'),
      D(M, 'اقْرَأْ وَأَنْتَ جَالِسٌ.', 'Read sitting down (lit. while you are seated).', ['وَأَنْتَ جَالِسٌ — wāw al-ḥāl; جَالِسٌ — khabar of أَنْتَ, ḍammah.']),
      D(MU, 'أُرِيدُ أَنْ أَقْرَأَ وَأَنَا وَاقِفٌ.', 'I want to read standing.', ['أَقْرَأَ — after أَنْ, fatḥah. وَأَنَا وَاقِفٌ — wāw al-ḥāl.']),
      D(M, 'كَمَا تَشَاءُ.', 'As you wish.'),
    ],
    rule: [
      { heading: 'What to notice in this part', points: [
        'Wāw al-ḥāl + a nominal sentence describes the state at that moment: رَأَيْتُهُ وَهُوَ يَدْخُلُ — “I saw him as he was going in”.',
        'A past verb can be a prayer: شَفَاهُ اللّٰهُ، تَقَبَّلَ اللّٰهُ.',
        'Proper names with tāʾ marbūṭah (حَمْزَةُ، مَكَّةُ، طَيْبَةُ، مُعَاوِيَةُ) take no tanwīn.',
      ] },
    ],
    drill: [1, 3, 6, 9],
    rounds: [
      round('t1', [['خَرَجْنَا', 'we left'], ['مِنْ مَكَّةَ', 'Makkah'], ['وَالشَّمْسُ', 'as the sun'], ['تَطْلُعُ', 'was rising']], 'abcd', ['and the sun', 'rose'], 'Wāw al-ḥāl is “as / while”, not “and”.'),
      round('t2', [['تَقَبَّلَ', 'accept'], ['اللّٰهُ', 'may Allah'], ['عُمْرَتَكُمْ', 'your ʿumrah']], 'bac', ['Allah accepted', 'our ʿumrah'], 'A past verb used as a prayer becomes “may Allah…” in English.'),
    ],
  }),

  build({
    n: 13,
    title: 'Dialogue (2): the meanings of the wāw',
    titleArabic: 'الْحِوَارُ (٢): مَعَانِي الْوَاوِ',
    topic: T2,
    pageRef: 'p. 21',
    keywords: ['Wāw al-ḥāl (واو الحال)', 'Wāw al-ʿaṭf (واو العطف)', 'Wāw al-qasam (واو القسم)'],
    reading: [
      D(MU, 'عَنْ جَابِرٍ رَضِيَ اللّٰهُ عَنْهُ قَالَ: أَتَيْتُ النَّبِيَّ ﷺ وَهُوَ فِي الْمَسْجِدِ، فَقَالَ: «صَلِّ رَكْعَتَيْنِ». مُتَّفَقٌ عَلَيْهِ.', 'From Jābir (may Allah be pleased with him), who said: I came to the Prophet ﷺ while he was in the mosque, and he said: “Pray two rakʿahs.” (Agreed upon.)', [
        'النَّبِيَّ — object of أَتَيْتُ, fatḥah.',
        'صَلِّ — imperative of صَلَّى: the final letter drops (ṣalli). رَكْعَتَيْنِ — dual object, yāʾ.',
      ]),
      D(M, 'أَشْرَحُ لَكُمُ الدَّرْسَ الْآنَ، فَاسْمَعُوا، وَلَا تَكْتُبُوا شَيْئًا وَأَنَا أَشْرَحُ.', 'I am going to explain the lesson to you now, so listen, and do not write anything while I am explaining.', [
        'لَكُمُ — the mīm takes ḍammah to join with al-: “lakumu d-darsa”.',
        'لَا تَكْتُبُوا — lā of prohibition: the nūn of تَكْتُبُونَ drops.',
        'وَأَنَا أَشْرَحُ — wāw al-ḥāl.',
      ]),
      D(M, 'تَأْتِي الْوَاوُ لِمَعَانٍ كَثِيرَةٍ، مِنْهَا الْعَطْفُ، نَحْوُ: خَرَجَ الزُّبَيْرُ وَحَامِدٌ. دَرَسْنَا الْيَوْمَ السِّيرَةَ وَالْفِقْهَ. أَكَلْتُ وَشَرِبْتُ.', 'The wāw comes with many meanings. Among them is conjunction, e.g. “al-Zubayr and Ḥāmid went out.” “Today we studied the Sīrah and Fiqh.” “I ate and drank.”', [
        'لِمَعَانٍ — indefinite manqūṣ after لِ: yāʾ dropped, “li-maʿānin”. كَثِيرَةٍ — its adjective.',
        'حَامِدٌ — joined to الزُّبَيْرُ (fāʿil), ḍammah. الْفِقْهَ — joined to السِّيرَةَ (object), fatḥah. الْيَوْمَ — ẓarf.',
      ]),
      D(M, 'وَمِنْهَا الْقَسَمُ، نَحْوُ: وَاللّٰهِ مَا رَأَيْتُهُ. وَوَاوُ الْقَسَمِ مِنْ حُرُوفِ الْجَرِّ.', 'Among them is the oath, e.g. “By Allah, I did not see him.” The wāw of oath is one of the prepositions.', ['وَاللّٰهِ — majrūr by the wāw of oath, kasrah: “wallāhi”.']),
      D(M, 'وَمِنْهَا الْحَالُ، نَحْوُ: أَتَيْتُ النَّبِيَّ ﷺ وَهُوَ فِي الْمَسْجِدِ، أَيْ حَالَ كَوْنِهِ فِي الْمَسْجِدِ. رَأَيْتُ الْحَسَنَ وَهُوَ يَخْرُجُ مِنَ الْمَقْصِفِ، أَيْ حَالَ خُرُوجِهِ مِنْهُ.', 'Among them is the ḥāl, e.g. “I came to the Prophet ﷺ while he was in the mosque”, i.e. in the state of his being in the mosque. “I saw al-Ḥasan as he was coming out of the canteen”, i.e. at the time of his coming out of it.', [
        'حَالَ — manṣūb (it acts as an adverb: “at the time of”). كَوْنِهِ / خُرُوجِهِ — muḍāf ilayh.',
      ], ['مَقْصِفٌ — canteen, snack bar']),
      D(M, 'وَإِلَيْكُمْ أَمْثِلَةً أُخْرَى لِوَاوِ الْحَالِ: (١) مَاتَ أَبِي وَأَنَا صَغِيرٌ. (٢) دَخَلْتُ الْمَسْجِدَ وَالْإِمَامُ يَرْكَعُ. (٣) لَا تَأْكُلْ وَأَنْتَ شَبْعَانُ.', 'Here are more examples of the wāw of ḥāl: (1) My father died when I was small. (2) I entered the mosque while the imam was bowing. (3) Do not eat when you are full.', [
        'إِلَيْكُمْ — an ism fiʿl meaning “take”, so أَمْثِلَةً is its object (fatḥah). See Exercise 9.',
        'أَبِي — fāʿil, implied ḍammah. شَبْعَانُ — faʿlān pattern: no tanwīn.',
      ], ['شَبْعَانُ — full (not hungry)']),
      D(M, 'لَعَلَّكُمْ فَهِمْتُمْ. هَاتِ الْآنَ مِثَالًا لِوَاوِ الْعَطْفِ يَا أَيُّوبُ.', 'I hope you have understood. Now give an example of the wāw of conjunction, Ayyūb.', ['لَعَلَّكُمْ — hope (tarajjī). يَا أَيُّوبُ — ḍammah.']),
      D('أَيُّوبُ', 'ذَهَبْتُ إِلَى السُّوقِ وَاشْتَرَيْتُ أَشْيَاءَ.', 'I went to the market and bought some things.', ['أَشْيَاءَ — object, fatḥah without tanwīn (mamnūʿ — Exercise 10).']),
      D(M, 'أَحْسَنْتَ. هَاتِ مِثَالًا لِوَاوِ الْقَسَمِ يَا مُعَاوِيَةُ.', 'Well done. Give an example of the wāw of oath, Muʿāwiyah.'),
      D(MU, 'وَاللّٰهِ مَا غِبْتُ قَطُّ.', 'By Allah, I have never been absent.', ['قَطُّ — “ever” (with a negative past), mabnī on ḍammah.']),
      D(M, 'أَحْسَنْتَ. هَاتِ مِثَالًا لِوَاوِ الْحَالِ يَا فَيْصَلُ.', 'Well done. Give an example of the wāw of ḥāl, Fayṣal.', ['يَا فَيْصَلُ — called by name: ḍammah, no tanwīn.']),
      D(F, 'دَخَلْتُ الْمَسْجِدَ وَالْإِمَامُ يَخْطُبُ.', 'I entered the mosque while the imam was giving the khuṭbah.'),
    ],
    rule: [
      { heading: 'Three wāws', points: [
        'Wāw al-ʿaṭf (and): joins words or sentences; the second word copies the first’s ending.',
        'Wāw al-qasam (by…): a preposition — the noun after it is majrūr (وَاللّٰهِ).',
        'Wāw al-ḥāl (while / as): followed by a nominal sentence (وَأَنَا صَغِيرٌ، وَالْإِمَامُ يَرْكَعُ) describing the state at the time.',
      ] },
    ],
    defs: [
      { term: 'Wāw al-ḥāl', termArabic: 'وَاوُ الْحَالِ', definition: 'The wāw meaning “while / as”, followed by a nominal sentence that describes the state: دَخَلْتُ الْمَسْجِدَ وَالْإِمَامُ يَرْكَعُ.' },
      { term: 'Wāw al-qasam', termArabic: 'وَاوُ الْقَسَمِ', definition: 'The wāw of oath; a ḥarf jarr: وَاللّٰهِ.' },
      { term: 'Wāw al-ʿaṭf', termArabic: 'وَاوُ الْعَطْفِ', definition: 'The wāw of conjunction, “and”.' },
    ],
    drill: [0, 2, 4, 5],
    qa: [
      { q: 'اذْكُرْ ثَلَاثَةً مِنْ مَعَانِي الْوَاوِ مَعَ الْأَمْثِلَةِ.', a: ['الْعَطْفُ: خَرَجَ الزُّبَيْرُ وَحَامِدٌ. الْقَسَمُ: وَاللّٰهِ مَا رَأَيْتُهُ. الْحَالُ: دَخَلْتُ الْمَسْجِدَ وَالْإِمَامُ يَرْكَعُ.'] },
    ],
    rounds: [
      round('t1', [['مَاتَ', 'died'], ['أَبِي', 'my father'], ['وَأَنَا', 'when I'], ['صَغِيرٌ', 'was small']], 'bacd', ['and I', 'my fathers'], 'Doer first in English; wāw al-ḥāl is “when”.'),
      round('t2', [['دَخَلْتُ', 'I entered'], ['الْمَسْجِدَ', 'the mosque'], ['وَالْإِمَامُ', 'while the imam'], ['يَرْكَعُ', 'was bowing']], 'abcd', ['and the imam', 'bowed'], 'Straight order, but the wāw is “while”, and the present يَرْكَعُ becomes “was bowing” in a past story.'),
    ],
  }),

  build({
    n: 14,
    title: 'Dialogue (3): a verse with wāw al-ḥāl, and al-ḥurum',
    titleArabic: 'الْحِوَارُ (٣)',
    topic: T2,
    pageRef: 'p. 22',
    keywords: ['Wāw al-ḥāl (واو الحال)', 'Min zāʾidah (من الزائدة)', 'Ladā (لدى)'],
    reading: [
      D(M, 'أَحْسَنْتَ. هَاتِ مِثَالًا آخَرَ يَا يُونُسُ.', 'Well done. Give another example, Yūnus.', ['آخَرَ — adjective of مِثَالًا, fatḥah without tanwīn (afʿal pattern: mamnūʿ).']),
      D('يُونُسُ', 'طَلَبْتُ الْعِلْمَ وَأَنَا كَبِيرٌ.', 'I sought knowledge when I was grown up.'),
      D(M, 'أَحْسَنْتَ. يَا عُبَيْدَ اللّٰهِ، اذْكُرْ آيَةً فِيهَا وَاوٌ لِلْحَالِ.', 'Well done. ʿUbaydullāh, mention a verse that has a wāw of ḥāl.', ['يَا عُبَيْدَ اللّٰهِ — a called name that is muḍāf takes fatḥah.']),
      D('عُبَيْدُ اللّٰهِ', 'أَعُوذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيمِ. بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ. ﴿إِنَّ الَّذِينَ كَفَرُوا وَمَاتُوا وَهُمْ كُفَّارٌ أُولٰئِكَ عَلَيْهِمْ لَعْنَةُ اللّٰهِ وَالْمَلَائِكَةِ وَالنَّاسِ أَجْمَعِينَ﴾ [البقرة: ١٦١].', '“Those who disbelieve and die while they are disbelievers — upon them is the curse of Allah, the angels and all people.” (al-Baqarah 161)', [
        'وَمَاتُوا — wāw al-ʿaṭf; وَهُمْ كُفَّارٌ — wāw al-ḥāl.',
        'لَعْنَةُ — mubtadaʾ placed after عَلَيْهِمْ; الْمَلَائِكَةِ وَالنَّاسِ — joined to اللّٰهِ, kasrah. أَجْمَعِينَ — tawkīd, majrūr with yāʾ.',
      ], ['لَعْنَةٌ — curse']),
      D(M, 'أَيْنَ وَاوُ الْحَالِ فِي هٰذِهِ الْآيَةِ؟', 'Where is the wāw of ḥāl in this verse?'),
      D('عُبَيْدُ اللّٰهِ', 'فِي قَوْلِهِ تَعَالَى: ﴿وَهُمْ كُفَّارٌ﴾.', 'In His saying (exalted is He): “while they are disbelievers”.'),
      D(M, 'أَحْسَنْتَ… بَقِيَ ثَلَاثُ دَقَائِقَ. فَهَلْ مِنْ سُؤَالٍ؟', 'Well done… Three minutes are left. Is there any question?', [
        'ثَلَاثُ — fāʿil of بَقِيَ, ḍammah. دَقَائِقَ — muḍāf ilayh, majrūr with fatḥah (mafāʿil pattern: mamnūʿ).',
        'هَلْ مِنْ سُؤَالٍ — min is extra (zāʾidah): سُؤَالٍ is majrūr in sound but is really the mubtadaʾ (Exercise 12).',
      ], ['دَقِيقَةٌ ج دَقَائِقُ — minute']),
      D(MU, 'نَعَمْ. لَدَيَّ سُؤَالٌ. مَا مَعْنَى (الْحُرُمِ) فِي قَوْلِهِ تَعَالَى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَقْتُلُوا الصَّيْدَ وَأَنْتُمْ حُرُمٌ﴾ [المائدة: ٩٥]؟', 'Yes, I have a question. What is the meaning of al-ḥurum in His saying: “O you who believe, do not kill game while you are in iḥrām” (al-Māʾidah 95)?', [
        'لَدَيَّ — “with me / I have”: the alif of لَدَى becomes yāʾ before a pronoun (Exercise 13).',
        'لَا تَقْتُلُوا — prohibition, nūn dropped. وَأَنْتُمْ حُرُمٌ — wāw al-ḥāl.',
      ], ['صَيْدٌ — game (hunted animals)']),
      D(M, 'مَعْنَاهَا «مُحْرِمُونَ». مُفْرَدُهَا «حَرَامٌ»، أَيْ «مُحْرِمٌ».', 'It means muḥrimūn (people in iḥrām). Its singular is ḥarām, i.e. muḥrim.'),
      D(MU, 'جَزَاكَ اللّٰهُ خَيْرًا.', 'May Allah reward you with good.', ['A past verb used as a prayer; خَيْرًا — second object.']),
      L('(يَرِنُّ الْجَرَسُ، وَيَخْرُجُ الْمُدَرِّسُ وَهُوَ يَقُولُ: السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ…)', '(The bell rings, and the teacher goes out saying: Peace be upon you, and the mercy of Allah and His blessings…)', ['الْجَرَسُ — fāʿil of يَرِنُّ. وَهُوَ يَقُولُ — wāw al-ḥāl: “saying”.'], ['رَنَّ يَرِنُّ — to ring', 'جَرَسٌ — bell']),
    ],
    rule: [
      { heading: 'From this part', points: [
        'A called name that is muḍāf takes fatḥah: يَا عُبَيْدَ اللّٰهِ، يَا عَبْدَ اللّٰهِ.',
        'حُرُمٌ is the plural of حَرَامٌ = مُحْرِمٌ.',
      ] },
    ],
    drill: [3, 6, 7, 10],
    rounds: [
      round('t1', [['لَا تَقْتُلُوا', 'do not kill'], ['الصَّيْدَ', 'game'], ['وَأَنْتُمْ', 'while you are'], ['حُرُمٌ', 'in iḥrām']], 'abcd', ['and you are', 'you killed'], 'وَأَنْتُمْ is wāw al-ḥāl: “while you are”.'),
    ],
  }),

  build({
    n: 15,
    title: 'Exercise 1: answer the questions',
    titleArabic: 'تَمْرِينٌ (١): أَجِبْ عَنِ الْأَسْئِلَةِ الْآتِيَةِ',
    topic: T2E,
    pageRef: 'p. 23',
    reading: [
      D('سُؤَالٌ', '(١) أَيْنَ رَأَى فَيْصَلٌ حَامِدًا؟', '(1) Where did Fayṣal see Ḥāmid?', ['فَيْصَلٌ — fāʿil, ḍammah; حَامِدًا — object, fatḥah. رَأَى — maqṣūr verb.']),
      D('جَوَابٌ', 'رَآهُ وَهُوَ يَدْخُلُ الْحَمَّامَ.', 'He saw him going into the toilet.', ['رَآهُ — رَأَى + هُ: the alif is written as madd.']),
      D('سُؤَالٌ', '(٢) أَيْنَ ذَهَبَ حَمْزَةُ؟', '(2) Where did Ḥamzah go?'),
      D('جَوَابٌ', 'خَرَجَ مِنَ الْفَصْلِ، وَدَخَلَ الْمُسْتَوْصَفَ لِأَنَّهُ مَرِيضٌ.', 'He left the class and went into the clinic, because he is ill (Fayṣal thought he went back to the dormitory).'),
      D('سُؤَالٌ', '(٣) مَتَى خَرَجَ الطُّلَّابُ مِنْ مَكَّةَ، وَمَتَى وَصَلُوا الْمَدِينَةَ الْمُنَوَّرَةَ؟', '(3) When did the students leave Makkah, and when did they reach al-Madīnah al-Munawwarah?', ['الْمَدِينَةَ — object of وَصَلُوا; الْمُنَوَّرَةَ — its adjective.']),
      D('جَوَابٌ', 'خَرَجُوا مِنْ مَكَّةَ وَالشَّمْسُ تَطْلُعُ، وَوَصَلُوا الْمَدِينَةَ وَالنَّاسُ يَخْرُجُونَ مِنَ الْمَسْجِدِ النَّبَوِيِّ بَعْدَ صَلَاةِ الظُّهْرِ.', 'They left Makkah as the sun was rising, and reached Madinah as the people were coming out of the Prophet’s Mosque after the Ẓuhr prayer.'),
      D('سُؤَالٌ', '(٤) مَنِ الَّذِي قَرَأَ الْحَدِيثَ؟', '(4) Who read the ḥadīth?', ['مَنِ — kasrah on the nūn to join with al-: “mani lladhī”.']),
      D('جَوَابٌ', 'قَرَأَهُ مُعَاوِيَةُ.', 'Muʿāwiyah read it.', ['مُعَاوِيَةُ — fāʿil after the object pronoun: say “Muʿāwiyah read it”.']),
      D('سُؤَالٌ', '(٥) مَا مَعْنَى «الْحُرُمِ» فِي الْآيَةِ الْوَارِدَةِ فِي الدَّرْسِ؟ وَمَا مُفْرَدُهَا؟', '(5) What is the meaning of al-ḥurum in the verse that came in the lesson? And what is its singular?', ['الْوَارِدَةِ — adjective of الْآيَةِ, kasrah.']),
      D('جَوَابٌ', 'مَعْنَاهَا مُحْرِمُونَ، وَمُفْرَدُهَا حَرَامٌ.', 'It means people in iḥrām, and its singular is ḥarām.'),
    ],
    rule: [{ heading: 'Answering orally', points: ['Answer in a full sentence and reuse the question’s words: مَتَى خَرَجُوا؟ → خَرَجُوا …'] }],
    drill: [1, 5, 7, 9],
  }),

  build({
    n: 16,
    title: 'Exercise 2: examples of wāw al-ḥāl',
    titleArabic: 'تَمْرِينٌ (٢): تَأَمَّلِ الْأَمْثِلَةَ الْآتِيَةَ لِوَاوِ الْحَالِ',
    topic: T2E,
    pageRef: 'p. 23',
    keywords: ['Wāw al-ḥāl (واو الحال)'],
    reading: [
      L('(١) حَجَجْتُ وَأَنَا صَغِيرٌ.', 'I performed ḥajj when I was young.'),
      L('(٢) دَخَلْتُ الْمَسْجِدَ وَالنَّاسُ يَخْرُجُونَ مِنْهُ.', 'I entered the mosque as the people were coming out of it.', ['الْمَسْجِدَ — object, fatḥah. النَّاسُ — mubtadaʾ of the ḥāl sentence, ḍammah.']),
      L('(٣) مَاتَ الرَّجُلُ وَهُوَ نَائِمٌ.', 'The man died in his sleep (lit. while he was asleep).'),
      L('(٤) عَاشَ جَدِّي أَكْثَرَ مِنْ مِائَةِ عَامٍ، وَمَاتَ وَأَنَا صَغِيرٌ.', 'My grandfather lived more than a hundred years, and died when I was small.', [
        'أَكْثَرَ — manṣūb (standing for the time), no tanwīn.',
        'مِائَةِ — read “miʾati”: the alif in مِائَة is written but not pronounced.',
      ]),
      L('(٥) طَلَبْتُ الْعِلْمَ وَأَنَا مُتَزَوِّجٌ.', 'I sought knowledge when I was married.', undefined, ['مُتَزَوِّجٌ — married']),
      L('(٦) لَا تَقْرَأِ الصَّحِيفَةَ وَأَنْتَ تَمْشِي فِي الشَّارِعِ.', 'Do not read the newspaper while you are walking in the street.', ['تَقْرَأِ — majzūm by lā of prohibition (sukūn), given a kasrah to join with al-.'], ['صَحِيفَةٌ — newspaper']),
      L('(٧) قَالَ تَعَالَى: ﴿لَا تَقْرَبُوا الصَّلَاةَ وَأَنْتُمْ سُكَارَى﴾ [النساء: ٤٣].', 'Allah the Exalted said: “Do not go near the prayer while you are intoxicated.” (al-Nisāʾ 43)', ['لَا تَقْرَبُوا — nūn dropped (prohibition). سُكَارَى — khabar, implied ḍammah (maqṣūr).'], ['سَكْرَانُ ج سُكَارَى — intoxicated']),
    ],
    rule: [{ heading: 'Pattern', points: ['Sentence + وَ + (pronoun or noun) + description = “while / when …”.', 'The ḥāl sentence describes the doer’s (or the situation’s) state at the time of the action.'] }],
    drill: [1, 3, 5, 6],
    rounds: [
      round('t1', [['لَا تَقْرَأِ', 'do not read'], ['الصَّحِيفَةَ', 'the newspaper'], ['وَأَنْتَ تَمْشِي', 'while you are walking'], ['فِي الشَّارِعِ', 'in the street']], 'abcd', ['and you walk', 'the newspapers'], 'Wāw al-ḥāl = “while”.'),
    ],
  }),

  build({
    n: 17,
    title: 'Exercises 3–4: wāw al-ʿaṭf or wāw al-ḥāl?',
    titleArabic: 'تَمْرِينٌ (٣–٤): مَيِّزْ وَاوَ الْعَطْفِ مِنْ وَاوِ الْحَالِ',
    topic: T2E,
    pageRef: 'pp. 23–24',
    keywords: ['Wāw al-ḥāl (واو الحال)', 'Wāw al-ʿaṭf (واو العطف)', 'Wāw al-qasam (واو القسم)'],
    reading: [
      L('(٣) مَيِّزْ (وَاوَ الْعَطْفِ) مِنْ (وَاوِ الْحَالِ) فِي الْجُمَلِ الْآتِيَةِ. ضَعْ خَطًّا وَاحِدًا تَحْتَ وَاوِ الْعَطْفِ، وَخَطَّيْنِ تَحْتَ وَاوِ الْحَالِ.', '(3) Distinguish the wāw of conjunction from the wāw of ḥāl in the following sentences. Put one line under the wāw of conjunction and two lines under the wāw of ḥāl.', ['خَطَّيْنِ — dual object, yāʾ.']),
      L('(١) خَرَجَ الْمُدَرِّسُ مِنَ الْفَصْلِ، وَذَهَبَ إِلَى مَكْتَبِ الْمُدِيرِ.', 'The teacher left the class and went to the director’s office.', ['ʿAṭf: it joins two verbs (two actions one after another).']),
      L('(٢) دَخَلْتُ عَلَى الْمُدِيرِ وَهُوَ يَكْتُبُ.', 'I went in to the director while he was writing.', ['Ḥāl: وَ + هُوَ + description.']),
      L('(٣) دَخَلَ حَامِدٌ وَمُعَاوِيَةُ وَالْحَسَنُ الْفَصْلَ وَالْمُدَرِّسُ يَشْرَحُ الدَّرْسَ.', 'Ḥāmid, Muʿāwiyah and al-Ḥasan entered the class while the teacher was explaining the lesson.', ['First two wāws: ʿaṭf (مُعَاوِيَةُ، الْحَسَنُ follow حَامِدٌ in ḍammah). Last wāw: ḥāl.', 'الْفَصْلَ — object of دَخَلَ.']),
      L('(٤) أَعْرِفُ اللُّغَتَيْنِ الْإِنْكِلِيزِيَّةَ وَالْفَرَنْسِيَّةَ.', 'I know the two languages, English and French.', ['ʿAṭf. اللُّغَتَيْنِ — dual object, yāʾ; الْإِنْكِلِيزِيَّةَ — badal, fatḥah; الْفَرَنْسِيَّةَ — joined to it.']),
      L('(٥) جَاءَنِي الْوَلَدُ وَهُوَ يَبْكِي، وَرَجَعَ وَهُوَ يَضْحَكُ.', 'The boy came to me crying, and went back laughing.', ['Ḥāl, ʿaṭf, ḥāl.']),
      L('(٦) دَخَلَ إِسْمَاعِيلُ الْمَسْجِدَ وَالْإِمَامُ يَقْرَأُ الْفَاتِحَةَ.', 'Ismāʿīl entered the mosque while the imam was reciting al-Fātiḥah.', ['Ḥāl. إِسْمَاعِيلُ — no tanwīn (foreign name).']),
      L('(٤) عَيِّنْ نَوْعَ كُلِّ وَاوٍ مِمَّا وَرَدَ فِي الْجُمْلَةِ الْآتِيَةِ: وَاللّٰهِ مَا غِبْتُ يَوْمًا وَأَنَا صَحِيحٌ، لَا هٰذِهِ السَّنَةَ وَلَا السَّنَةَ الْمَاضِيَةَ.', '(4) State the type of each wāw in the following sentence: By Allah, I have not missed a single day while healthy, neither this year nor last year.', [
        'وَاللّٰهِ — wāw al-qasam. وَأَنَا صَحِيحٌ — wāw al-ḥāl. وَلَا — wāw al-ʿaṭf.',
        'يَوْمًا / السَّنَةَ — adverbs of time, manṣūb. الْمَاضِيَةَ — adjective, fatḥah.',
      ]),
    ],
    rule: [{ heading: 'How to tell them apart', points: ['Wāw al-ḥāl: usually followed by a pronoun or noun + description, and you can say “while”.', 'Wāw al-ʿaṭf: you can say “and”, and the word after copies the ending of the word before.', 'Wāw al-qasam: “by…”, followed by a majrūr noun.'] }],
    drill: [3, 5, 7],
    qa: [{ q: 'مَا نَوْعُ الْوَاوِ فِي: دَخَلْتُ عَلَى الْمُدِيرِ وَهُوَ يَكْتُبُ؟', a: ['وَاوُ الْحَالِ.'] }],
  }),

  build({
    n: 18,
    title: 'Exercise 5: complete with a ḥāl sentence',
    titleArabic: 'تَمْرِينٌ (٥): أَكْمِلْ بِجُمْلَةٍ حَالِيَّةٍ',
    topic: T2E,
    pageRef: 'p. 24',
    keywords: ['Wāw al-ḥāl (واو الحال)'],
    reading: [
      L('أَكْمِلْ كُلَّ جُمْلَةٍ مِمَّا يَأْتِي بِجُمْلَةٍ حَالِيَّةٍ مُنَاسِبَةٍ (وَ + جُمْلَةٌ اسْمِيَّةٌ):', 'Complete each of the following sentences with a suitable ḥāl clause (wa + a nominal sentence). Model answers:', ['كُلَّ — object of أَكْمِلْ, fatḥah. مُنَاسِبَةٍ — adjective of جُمْلَةٍ, kasrah.']),
      L('(١) دَخَلْتُ الْمَسْجِدَ وَالْإِمَامُ يُصَلِّي.', 'I entered the mosque while the imam was praying.'),
      L('(٢) وَصَلَتِ الطَّائِرَةُ مَطَارَ جُدَّةَ وَالشَّمْسُ تَغْرُبُ.', 'The plane reached Jeddah airport as the sun was setting.', ['وَصَلَتِ — kasrah on the tāʾ to join. جُدَّةَ — muḍāf ilayh, fatḥah (mamnūʿ).']),
      L('(٣) حَجَجْتُ وَأَنَا طَالِبٌ.', 'I performed ḥajj when I was a student.'),
      L('(٤) رَأَيْتُ الْمُدَرِّسَ وَهُوَ يَخْرُجُ مِنَ الْفَصْلِ.', 'I saw the teacher coming out of the class.'),
      L('(٥) مَاتَ عَمِّي وَأَنَا فِي الْمَدِينَةِ.', 'My uncle died while I was in Madinah.', ['عَمِّي — fāʿil, implied ḍammah.']),
      L('(٦) خَرَجْتُ مِنَ الْمَدِينَةِ وَالنَّاسُ نَائِمُونَ.', 'I left the city while the people were asleep.'),
      L('(٧) وَصَلْتُ الرِّيَاضَ وَالْمَطَرُ يَنْزِلُ.', 'I reached Riyadh as the rain was falling.'),
    ],
    rule: [{ heading: 'Formula', points: ['وَ + مُبْتَدَأٌ (أَنَا / هُوَ / الْإِمَامُ …) + خَبَرٌ (اسْمٌ أَوْ فِعْلٌ مُضَارِعٌ).'] }],
    drill: [2, 4, 5, 7],
  }),

  build({
    n: 19,
    title: 'Exercises 6–7: make a sentence for each ḥāl clause',
    titleArabic: 'تَمْرِينٌ (٦–٧)',
    topic: T2E,
    pageRef: 'pp. 24–25',
    keywords: ['Wāw al-ḥāl (واو الحال)'],
    reading: [
      L('(٦) اجْعَلْ كُلَّ جُمْلَةٍ مِمَّا يَأْتِي جُمْلَةً حَالِيَّةً لِجُمْلَةٍ مِنْ إِنْشَائِكَ:', '(6) Make each of the following a ḥāl clause for a sentence of your own. Model answers:', ['جُمْلَةً حَالِيَّةً — second object of اجْعَلْ, fatḥah.']),
      L('(١) لَا تَقْرَأْ وَأَنْتَ تَمْشِي فِي الشَّارِعِ.', 'Do not read while you are walking in the street.'),
      L('(٢) حَفِظْتُ الْقُرْآنَ وَأَنَا طِفْلٌ.', 'I memorised the Qurʾān when I was a child.'),
      L('(٣) دَخَلْتُ الْفَصْلَ وَالْمُدَرِّسُ يَكْتُبُ الدَّرْسَ عَلَى السَّبُّورَةِ.', 'I entered the class while the teacher was writing the lesson on the board.'),
      L('(٤) خَرَجْتُ مِنَ الْبَيْتِ وَالْمَطَرُ يَنْزِلُ.', 'I went out of the house while the rain was falling.'),
      L('(٥) رَجَعْنَا إِلَى الْبَيْتِ وَالشَّمْسُ تَغْرُبُ.', 'We returned home as the sun was setting.'),
      L('(٦) دَخَلْتُ الْمَسْجِدَ وَالْمُؤَذِّنُ يُقِيمُ.', 'I entered the mosque as the muʾadhdhin was calling the iqāmah.', undefined, ['أَقَامَ يُقِيمُ — to call the iqāmah']),
      L('(٧) مَاتَتْ جَدَّتِي وَأَنَا صَغِيرٌ.', 'My grandmother died when I was small.'),
      L('(٧) يَطْلُبُ الْمُدَرِّسُ إِلَى كُلِّ طَالِبٍ أَنْ يَقْرَأَ الدَّرْسَ وَهُوَ جَالِسٌ / وَهُوَ وَاقِفٌ لِلتَّأَكُّدِ مِنْ فَهْمِهِ لِلْجُمْلَةِ.', '(7) The teacher asks each student to read the lesson sitting / standing, to make sure he has understood the sentence.', ['يَقْرَأَ — after أَنْ, fatḥah.']),
    ],
    drill: [1, 3, 6, 8],
  }),

  build({
    n: 20,
    title: 'Exercise 8: laʿalla — hope or fear',
    titleArabic: 'تَمْرِينٌ (٨): «لَعَلَّ» لِلتَّرَجِّي وَالْإِشْفَاقِ',
    topic: T2E,
    pageRef: 'p. 25',
    keywords: ['Laʿalla (لعل)'],
    reading: [
      L('تُفِيدُ «لَعَلَّ» التَّرَجِّيَ وَالْإِشْفَاقَ، وَيَتَّضِحُ الْفَرْقُ بَيْنَهُمَا مِنَ الْمِثَالَيْنِ الْآتِيَيْنِ:', 'Laʿalla expresses hope (tarajjī) and fear (ishfāq); the difference between them is clear from the two following examples:', [
        'التَّرَجِّيَ — object of تُفِيدُ: the fatḥah shows on this yāʾ (“at-tarajjiya”). الْإِشْفَاقَ — joined, fatḥah.',
        'الْمِثَالَيْنِ الْآتِيَيْنِ — dual majrūr: “al-mithālayni l-ātiyayni”.',
      ]),
      L('(١) لَعَلَّهُ بِخَيْرٍ، أَيْ أَرْجُو أَنْ يَكُونَ بِخَيْرٍ. (هٰذَا التَّرَجِّي)', '(1) Hopefully he is well, i.e. I hope he is well. (This is tarajjī.)'),
      L('(٢) لَعَلَّهُ مَرِيضٌ، أَيْ أَخْشَى أَنْ يَكُونَ مَرِيضًا. (هٰذَا الْإِشْفَاقُ)', '(2) Perhaps he is ill, i.e. I fear he may be ill. (This is ishfāq.)', ['مَرِيضٌ — khabar of لَعَلَّ, ḍammah. مَرِيضًا — khabar of يَكُونَ, fatḥah.']),
      L('(١) لَعَلَّكَ نَاجِحٌ.', 'I hope you have passed. — tarajjī (something good).'),
      L('(٢) لَعَلَّكَ رَاسِبٌ.', 'I fear you may have failed. — ishfāq (something bad).', undefined, ['رَاسِبٌ — failing (an exam)']),
      L('(٣) لَعَلَّ الِامْتِحَانَ سَهْلٌ.', 'Hopefully the exam is easy. — tarajjī.', ['الِامْتِحَانَ — ism of لَعَلَّ, fatḥah; سَهْلٌ — its khabar, ḍammah.']),
      L('(٤) لَعَلَّ الِامْتِحَانَ صَعْبٌ.', 'I fear the exam may be hard. — ishfāq.'),
      L('(٥) قَالَ ﷺ فِي حَجَّةِ الْوَدَاعِ: «لَعَلِّي لَا أَحُجُّ بَعْدَ عَامِي هٰذَا».', 'He ﷺ said in the Farewell Ḥajj: “Perhaps I will not perform ḥajj after this year of mine.” — ishfāq.', ['لَعَلِّي — the yāʾ is the ism of لَعَلَّ. أَحُجُّ — marfūʿ (لَا here only negates).']),
    ],
    rule: [{ heading: 'لَعَلَّ', points: ['One of the sisters of inna: ism manṣūb, khabar marfūʿ.', 'Tarajjī — hoping for something good; ishfāq — fearing something bad.'] }],
    defs: [
      { term: 'Tarajjī', termArabic: 'التَّرَجِّي', definition: 'Hoping for something liked: لَعَلَّهُ بِخَيْرٍ.' },
      { term: 'Ishfāq', termArabic: 'الْإِشْفَاقُ', definition: 'Fearing something disliked: لَعَلَّهُ مَرِيضٌ.' },
    ],
    drill: [2, 5, 7],
    qa: [{ q: 'مَاذَا تُفِيدُ «لَعَلَّ» فِي: لَعَلَّكَ رَاسِبٌ؟', a: ['تُفِيدُ الْإِشْفَاقَ.'] }],
  }),

  build({
    n: 21,
    title: 'Exercises 9–10: ilayka (ism fiʿl) and ashyāʾ',
    titleArabic: 'تَمْرِينٌ (٩–١٠): «إِلَيْكَ» اسْمُ فِعْلٍ، وَ«أَشْيَاءُ»',
    topic: T2E,
    pageRef: 'p. 25',
    keywords: ['Ism fiʿl (اسم الفعل)', 'Mamnūʿ min al-ṣarf (الممنوع من الصرف)'],
    reading: [
      L('«إِلَيْكُمْ أَمْثِلَةً أُخْرَى». هُنَا «إِلَيْكُمْ» اسْمُ فِعْلٍ. وَاسْمُ الْفِعْلِ كَلِمَةٌ تَدُلُّ عَلَى مَا يَدُلُّ عَلَيْهِ الْفِعْلُ غَيْرَ أَنَّهَا لَا تَقْبَلُ عَلَامَتَهُ.', '“Here are some more examples.” Here ilaykum is an ism fiʿl. An ism fiʿl is a word that means what a verb means, except that it does not take the verb’s signs.', ['غَيْرَ — manṣūb (“except”). عَلَامَتَهُ — object of تَقْبَلُ.']),
      L('وَ«إِلَيْكَ» مَعْنَاهُ «خُذْ». تَقُولُ: (١) إِلَيْكَ هٰذَا الْكِتَابَ. (٢) يَا أُخْتِي، إِلَيْكِ الْمَلَاعِقَ. (٣) يَقُولُ الْمُذِيعُ: إِلَيْكُمْ نَشْرَةَ الْأَخْبَارِ.', 'Ilayka means “take”. You say: (1) Here, take this book. (2) Sister, here are the spoons. (3) The newsreader says: Here is the news bulletin.', [
        'الْكِتَابَ / الْمَلَاعِقَ / نَشْرَةَ — all objects of إِلَيْكَ (“take”), so fatḥah.',
        'إِلَيْكِ — kasrah on the kāf for a woman.',
      ], ['مِلْعَقَةٌ ج مَلَاعِقُ — spoon', 'مُذِيعٌ — newsreader', 'نَشْرَةُ الْأَخْبَارِ — news bulletin']),
      L('وَكَذٰلِكَ «آمِينَ» اسْمُ فِعْلٍ بِمَعْنَى «اسْتَجِبْ».', 'Likewise āmīn is an ism fiʿl meaning “answer (our prayer)”.'),
      L('(١٠) «أَشْيَاءُ» مَمْنُوعٌ مِنَ الصَّرْفِ لِأَنَّ أَصْلَهُ (أَشْيِئَاءُ) عَلَى وَزْنِ (أَفْعِلَاءَ)، نَحْوُ: أَغْنِيَاءُ، وَأَصْدِقَاءُ.', '(10) Ashyāʾ is a diptote because its original form is ashyiʾāʾ, on the pattern afʿilāʾ, like aghniyāʾ (rich people) and aṣdiqāʾ (friends).', ['So: اشْتَرَيْتُ أَشْيَاءَ — fatḥah, never “ashyāʾan”.']),
    ],
    defs: [{ term: 'Ism fiʿl', termArabic: 'اسْمُ الْفِعْلِ', definition: 'كَلِمَةٌ تَدُلُّ عَلَى مَا يَدُلُّ عَلَيْهِ الْفِعْلُ غَيْرَ أَنَّهَا لَا تَقْبَلُ عَلَامَتَهُ: إِلَيْكَ (خُذْ)، آمِينَ (اسْتَجِبْ).' }],
    drill: [0, 1, 3],
    qa: [{ q: 'لِمَاذَا نَصَبْنَا «نَشْرَةَ» فِي: إِلَيْكُمْ نَشْرَةَ الْأَخْبَارِ؟', a: ['لِأَنَّهَا مَفْعُولٌ بِهِ لِاسْمِ الْفِعْلِ «إِلَيْكُمْ» بِمَعْنَى «خُذُوا».'] }],
  }),

  build({
    n: 22,
    title: 'Exercises 11–13: the prayer verb, extra min, and ladā',
    titleArabic: 'تَمْرِينٌ (١١–١٣)',
    topic: T2E,
    pageRef: 'p. 26',
    keywords: ['Min zāʾidah (من الزائدة)', 'Ladā (لدى)'],
    reading: [
      L('(١١) «شَفَاهُ اللّٰهُ». هٰذَا دُعَاءٌ. وَالْفِعْلُ الْمَاضِي هُنَا مُسْتَقْبَلٌ فِي الْمَعْنَى. هَاتِ مِثَالًا آخَرَ مِنَ الدَّرْسِ لِلْفِعْلِ الْمَاضِي الَّذِي يُفِيدُ الدُّعَاءَ.', '(11) “May Allah cure him.” This is a prayer; the past verb here is future in meaning. Give another example from the lesson of a past verb that expresses a prayer.', ['Answer: تَقَبَّلَ اللّٰهُ عُمْرَتَكُمْ / جَزَاكَ اللّٰهُ خَيْرًا.']),
      L('يُنْفَى الْفِعْلُ الْمَاضِي الَّذِي يُفِيدُ الدُّعَاءَ بِـ«لَا»، نَحْوُ: «لَا فَضَّ اللّٰهُ فَاكَ!»', '(Footnote) A past verb of prayer is negated with lā, e.g. “May Allah not break your mouth!” (i.e. well said!)', ['فَاكَ — object, alif (five nouns).']),
      L('(١٢) «هَلْ مِنْ سُؤَالٍ؟». أَصْلُ هٰذِهِ الْجُمْلَةِ «هَلْ سُؤَالٌ عِنْدَكَ؟». هٰذِهِ «مِنْ» الزَّائِدَةُ.', '(12) “Is there any question?” The original of this sentence is “Is there a question with you?” This min is extra (zāʾidah).', ['سُؤَالٍ — kasrah because of min, but it is really the mubtadaʾ (سُؤَالٌ).']),
      L('وَمِنْ شُرُوطِ دُخُولِهَا: (١) أَنْ يَسْبِقَهَا نَفْيٌ، أَوْ نَهْيٌ، أَوِ اسْتِفْهَامٌ بِـ«هَلْ». (٢) أَنْ يَكُونَ مَجْرُورُهَا نَكِرَةً.', 'Among the conditions for using it: (1) that it is preceded by a negation, a prohibition, or a question with hal; (2) that the noun after it is indefinite.', ['أَوِ — kasrah to join. مَجْرُورُهَا — ism of يَكُونَ; نَكِرَةً — its khabar.']),
      L('كَوِّنْ جُمَلًا عَلَى غِرَارِهِ: هَلْ مِنْ خَبَرٍ؟ هَلْ مِنْ جَدِيدٍ؟ هَلْ مِنْ مَزِيدٍ؟', 'Form sentences on its pattern (model answers): Is there any news? Is there anything new? Is there any more?', undefined, ['عَلَى غِرَارِهِ — on its pattern']),
      L('(١٣) «لَدَيَّ سُؤَالٌ». «لَدَى» ظَرْفُ مَكَانٍ بِمَعْنَى «عِنْدَ». وَتُقْلَبُ أَلِفُهُ يَاءً مَعَ الضَّمِيرِ كَمَا تُقْلَبُ أَلِفُ «إِلَى» وَ«عَلَى»، فَتَقُولُ: لَدَيْهِ، لَدَيْكَ، لَدَيَّ.', '(13) “I have a question.” Ladā is an adverb of place meaning ʿinda. Its alif turns into yāʾ with a pronoun, just as the alif of ilā and ʿalā does: ladayhi, ladayka, ladayya.', ['يَاءً — second object of تُقْلَبُ (“is turned into a yāʾ”).']),
      L('وَإِلَيْكَ الْأَمْثِلَةَ: (١) وَجَدْتُهُ لَدَى الْبَابِ. (٢) مَاذَا لَدَيْكَ؟ (٣) ﴿وَلَدَيْنَا كِتَابٌ يَنْطِقُ بِالْحَقِّ﴾ [المؤمنون: ٦٢]. ﴿كُلُّ حِزْبٍ بِمَا لَدَيْهِمْ فَرِحُونَ﴾ [الروم: ٣٢].', 'Here are the examples: (1) I found him at the door. (2) What do you have? (3) “And with Us is a book which speaks the truth.” “Each party rejoicing in what it has.”', ['الْأَمْثِلَةَ — object of إِلَيْكَ (“take”). كِتَابٌ — mubtadaʾ after the adverb.'], ['حِزْبٌ — party, group', 'فَرِحٌ ج فَرِحُونَ — rejoicing']),
    ],
    defs: [
      { term: 'Min zāʾidah', termArabic: 'مِنْ الزَّائِدَةُ', definition: 'An extra min after a negation, prohibition or hal, before an indefinite noun: هَلْ مِنْ سُؤَالٍ؟' },
      { term: 'Ladā', termArabic: 'لَدَى', definition: 'ظَرْفُ مَكَانٍ بِمَعْنَى «عِنْدَ»; with a pronoun: لَدَيْهِ، لَدَيْكَ، لَدَيَّ.' },
    ],
    drill: [0, 2, 5, 6],
    qa: [{ q: 'مَا شُرُوطُ دُخُولِ «مِنْ» الزَّائِدَةِ؟', a: ['أَنْ يَسْبِقَهَا نَفْيٌ أَوْ نَهْيٌ أَوِ اسْتِفْهَامٌ بِـ«هَلْ»، وَأَنْ يَكُونَ مَجْرُورُهَا نَكِرَةً.'] }],
  }),

  build({
    n: 23,
    title: 'Exercises 14–21: vocabulary and ṣarf drills',
    titleArabic: 'تَمْرِينٌ (١٤–٢١)',
    topic: T2E,
    pageRef: 'p. 27',
    keywords: ['Taṣghīr (التصغير)'],
    reading: [
      L('(١٤) مَا ضِدُّ «الْمَرِيضِ»؟ — الصَّحِيحُ.', '(14) What is the opposite of “the sick”? — The healthy.'),
      L('(١٥) هَاتِ مَاضِيَ الْأَفْعَالِ الْآتِيَةِ: يَحْمِلُ ← حَمَلَ، يَطْلُعُ ← طَلَعَ، يَخْطُبُ ← خَطَبَ، يَغْرُبُ ← غَرَبَ، يَقْرَبُ ← قَرِبَ، يَنْطِقُ ← نَطَقَ.', '(15) Give the past of the following verbs: carries → carried; rises → rose; gives a speech → gave a speech; sets → set; comes near → came near; speaks → spoke.', ['مَاضِيَ — manqūṣ that is muḍāf, object of هَاتِ: the fatḥah shows (“māḍiya”).', 'قَرِبَ — kasrah on the rāʾ (yaqrabu comes from qariba).']),
      L('(١٦) هَاتِ مُفْرَدَ الْأَسْمَاءِ الْآتِيَةِ: حُرُمٌ ← حَرَامٌ، سُكَارَى ← سَكْرَانُ، مَلَائِكَةٌ ← مَلَكٌ، مَعَانٍ ← مَعْنًى.', '(16) Give the singular of: people in iḥrām → ḥarām; intoxicated people → sakrān; angels → malak; meanings → maʿnā.'),
      L('(١٧) هَاتِ جَمْعَ الْأَسْمَاءِ الْآتِيَةِ: عَامٌ ← أَعْوَامٌ، طِفْلٌ ← أَطْفَالٌ، صَحِيحٌ ← أَصِحَّاءُ، مُتَزَوِّجٌ ← مُتَزَوِّجُونَ، حِزْبٌ ← أَحْزَابٌ، إِمَامٌ ← أَئِمَّةٌ.', '(17) Give the plural of: year, child, healthy, married, party, imam.', ['أَصِحَّاءُ — afʿilāʾ: no tanwīn.']),
      L('(١٨) «دَخَلْتُ عَلَى الْمُدِيرِ»، أَيْ: دَخَلْتُ مَكْتَبَ الْمُدِيرِ وَهُوَ فِيهِ.', '(18) “Dakhaltu ʿalā l-mudīr” means: I entered the director’s office while he was in it.'),
      L('(١٩) «أَقَامَ الصَّلَاةَ»، الْمُضَارِعُ: «يُقِيمُ»، وَالْأَمْرُ: «أَقِمْ».', '(19) Aqāma l-ṣalāh (he established the prayer): present yuqīmu, imperative aqim.', ['أَقِمْ — the long ī drops to avoid two sukūns.']),
      L('(٢٠) مَا الْفَرْقُ بَيْنَ «الْعَبْدِ» وَ«الْعُبَيْدِ»؟ مَاذَا تُسَمَّى صِيغَةُ «الْعُبَيْدِ» فِي الصَّرْفِ؟', '(20) What is the difference between al-ʿabd and al-ʿubayd? What is the form al-ʿubayd called in ṣarf?', ['Answer: الْعُبَيْدُ تَصْغِيرُ الْعَبْدِ (“little servant”), and the form is called taṣghīr (the diminutive).']),
      L('(٢١) «وَصَلْتُ الْمَدِينَةَ»، وَ«وَصَلْتُ إِلَى الْمَدِينَةِ» كِلَاهُمَا صَحِيحٌ.', '(21) “I reached the city” can be said both with and without ilā; both are correct.', ['الْمَدِينَةَ — object, fatḥah; إِلَى الْمَدِينَةِ — majrūr, kasrah.']),
    ],
    defs: [{ term: 'Taṣghīr', termArabic: 'التَّصْغِيرُ', definition: 'The diminutive form fuʿayl: عَبْدٌ ← عُبَيْدٌ، حَسَنٌ ← حُسَيْنٌ.' }],
    drill: [1, 2, 3, 6],
  }),

  build({
    n: 24,
    title: 'Exercise 22: plurals like maʿānin',
    titleArabic: 'تَمْرِينٌ (٢٢): «مَعْنًى» ← «مَعَانٍ»',
    topic: T2E,
    pageRef: 'p. 27',
    keywords: ['Manqūṣ (المنقوص)', 'Mamnūʿ min al-ṣarf (الممنوع من الصرف)'],
    reading: [
      L('يُجْمَعُ «مَعْنًى» عَلَى «مَعَانٍ». هَاكَ أَمْثِلَةً أُخْرَى لِمِثْلِ هٰذَا الْجَمْعِ: جَارِيَةٌ: جَوَارٍ، مَاشِيَةٌ: مَوَاشٍ، دَاعِيَةٌ: دَوَاعٍ، نَادٍ: نَوَادٍ، لَيْلَةٌ: لَيَالٍ.', 'Maʿnan has the plural maʿānin. Here are more examples of this kind of plural: jāriyah (girl / ship): jawārin; māshiyah (livestock): mawāshin; dāʿiyah (motive): dawāʿin; nādin (club): nawādin; laylah (night): layālin.', ['هَاكَ — ism fiʿl, “take”, so أَمْثِلَةً is manṣūb.', 'Read every plural with tanwīn of kasr: jawārin, mawāshin, dawāʿin, nawādin, layālin.'], ['نَادٍ ج نَوَادٍ — club']),
      L('هٰذِهِ الْأَسْمَاءُ عَلَى وَزْنِ «مَفَاعِلَ»، غَيْرَ أَنَّهَا تُنَوَّنُ فِي الرَّفْعِ وَالْجَرِّ، وَتُجَرُّ بِالْفَتْحَةِ الْمُقَدَّرَةِ.', 'These nouns are on the pattern mafāʿil, except that they take tanwīn in rafʿ and jarr, and their jarr is with an implied fatḥah.'),
      L('(١) لِلْوَاوِ مَعَانٍ كَثِيرَةٌ.', '(1) The wāw has many meanings.', ['مَعَانٍ — mubtadaʾ placed after لِلْوَاوِ, rafʿ: “maʿānin”. كَثِيرَةٌ — its adjective, ḍammah.']),
      L('(٢) تَأْتِي الْوَاوُ لِمَعَانٍ كَثِيرَةٍ.', '(2) The wāw comes with many meanings.', ['لِمَعَانٍ — jarr: “li-maʿānin”. كَثِيرَةٍ — kasrah.']),
      L('(٣) أَعْرِفُ لِلْوَاوِ مَعَانِيَ كَثِيرَةً.', '(3) I know many meanings of the wāw.', ['مَعَانِيَ — object: the yāʾ comes back with a fatḥah and NO tanwīn (it is mamnūʿ): “maʿāniya”. كَثِيرَةً — fatḥah tanwīn.']),
    ],
    rule: [{ heading: 'Plurals like مَعَانٍ', points: ['Rafʿ: مَعَانٍ (maʿānin) · Naṣb: مَعَانِيَ (maʿāniya) · Jarr: مَعَانٍ (maʿānin).', 'The same for جَوَارٍ، مَوَاشٍ، دَوَاعٍ، نَوَادٍ، لَيَالٍ.'] }],
    drill: [0, 2, 3, 4],
    qa: [{ q: 'اقْرَأْ: أَعْرِفُ لِلْوَاوِ مَعَانِيَ كَثِيرَةً. لِمَاذَا ظَهَرَتِ الْيَاءُ؟', a: ['لِأَنَّ «مَعَانِيَ» مَنْصُوبٌ، وَالْفَتْحَةُ تَظْهَرُ عَلَى الْيَاءِ، وَلَا يُنَوَّنُ لِأَنَّهُ عَلَى وَزْنِ مَفَاعِلَ.'] }],
  }),
];
