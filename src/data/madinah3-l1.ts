/* Madinah Arabic Book 3 — Lesson 1: al-Iʿrāb wa al-Bināʾ (pp. 5–19) */

import type { Entry } from './schema';
import { build, L, round } from './madinah3-build';

const T1 = 'Lesson 1 · Iʿrāb & Bināʾ in nouns';
const T1E = 'Lesson 1 · Exercises on nouns';
const T1V = 'Lesson 1 · Iʿrāb & Bināʾ in verbs';

export const MADINAH_L1: Entry[] = [
  build({
    n: 1,
    title: 'Muʿrab and mabnī nouns',
    titleArabic: 'الْإِعْرَابُ وَالْبِنَاءُ — فِي الْأَسْمَاءِ',
    topic: T1,
    pageRef: 'pp. 5–6',
    keywords: ['Muʿrab (المعرب)', 'Mabnī (المبني)', 'ʿĀmil (العامل)'],
    reading: [
      L('الدَّرْسُ الْأَوَّلُ: الْإِعْرَابُ وَالْبِنَاءُ — (أ) فِي الْأَسْمَاءِ', 'Lesson One: Iʿrāb and Bināʾ — (a) in nouns.', [
        'الدَّرْسُ — ḍammah: it is a heading (khabar of an understood هٰذَا); الْأَوَّلُ follows it as its adjective.',
        'الْأَسْمَاءِ — kasrah: majrūr by فِي.',
      ], ['إِعْرَابٌ — the ending changing with the grammar', 'بِنَاءٌ — the ending staying fixed']),
      L('الِاسْمُ إِمَّا مُعْرَبٌ وَإِمَّا مَبْنِيٌّ.', 'A noun is either muʿrab (its ending changes) or mabnī (its ending is fixed).', [
        'الِاسْمُ — mubtadaʾ, so ḍammah. Say “al-ismu”: the hamzah of اسم is waṣl, so the lām takes a kasrah to carry on.',
        'مُعْرَبٌ / مَبْنِيٌّ — khabar, so ḍammah with tanwīn: muʿrabun, mabniyyun.',
      ], ['إِمَّا … وَإِمَّا — either … or']),
      L('فَالْمُعْرَبُ مَا تَغَيَّرَ آخِرُهُ بِسَبَبِ الْعَامِلِ، نَحْوُ: جَاءَ الْمُدَرِّسُ (مَرْفُوعٌ)، سَأَلْتُ الْمُدَرِّسَ (مَنْصُوبٌ)، سَلَّمْتُ عَلَى الْمُدَرِّسِ (مَجْرُورٌ).', 'The muʿrab is that whose ending changes because of the ʿāmil (the word governing it), e.g. “The teacher came” (marfūʿ), “I asked the teacher” (manṣūb), “I greeted the teacher” (majrūr).', [
        'آخِرُهُ — fāʿil of تَغَيَّرَ, so ḍammah.',
        'الْعَامِلِ — muḍāf ilayh after سَبَبِ, so kasrah.',
        'الْمُدَرِّسُ — fāʿil of جَاءَ → ḍammah; الْمُدَرِّسَ — object of سَأَلْتُ → fatḥah; الْمُدَرِّسِ — after عَلَى → kasrah. Same word, three endings: that is iʿrāb.',
        'سَأَلْتُ / سَلَّمْتُ — the tāʾ has ḍammah: “I”.',
      ], ['عَامِلٌ — the governing word', 'سَلَّمَ عَلَى — to greet']),
      L('وَالْمَبْنِيُّ مَا لَا يَتَغَيَّرُ آخِرُهُ بِسَبَبِ الْعَامِلِ، نَحْوُ: جَاءَ هٰؤُلَاءِ (فِي مَحَلِّ رَفْعٍ)، سَأَلْتُ هٰؤُلَاءِ (فِي مَحَلِّ نَصْبٍ)، سَلَّمْتُ عَلَى هٰؤُلَاءِ (فِي مَحَلِّ جَرٍّ).', 'The mabnī is that whose ending does not change because of the ʿāmil, e.g. “These came” (in the place of rafʿ), “I asked these” (in the place of naṣb), “I greeted these” (in the place of jarr).', [
        'هٰؤُلَاءِ — always kasrah (mabnī ʿalā al-kasr), whatever its job. So we say fī maḥalli rafʿin: it is in the position of a marfūʿ word.',
        'مَحَلِّ — majrūr by فِي; رَفْعٍ / نَصْبٍ / جَرٍّ — muḍāf ilayh, kasrah with tanwīn.',
      ], ['فِي مَحَلِّ — in the position of']),
      L('الْمُعْرَبُ وَالْمَبْنِيُّ مِنَ الْأَسْمَاءِ: الْأَسْمَاءُ كُلُّهَا مُعْرَبَةٌ مَا عَدَا الْفِئَاتِ الْآتِيَةَ:', 'The muʿrab and the mabnī among nouns: all nouns are muʿrab except the following groups:', [
        'مِنَ الْأَسْمَاءِ — مِنْ takes a fatḥah before al-: “mina l-asmāʾi”.',
        'كُلُّهَا — tawkīd of الْأَسْمَاءُ, so it follows it in ḍammah.',
        'الْفِئَاتِ — object of مَا عَدَا, so manṣūb, but a sound feminine plural is manṣūb with a kasrah. الْآتِيَةَ, its adjective, shows the fatḥah.',
      ], ['مَا عَدَا — except', 'فِئَةٌ ج فِئَاتٌ — group, category', 'الْآتِي — the following']),
      L('(١) الضَّمَائِرُ، مِثْلُ: هُوَ، هُمْ، أَنْتَ، أَنْتُمْ، أَنَا، ذَهَبْتُ، قَالُوا (هٰذِهِ ضَمَائِرُ الرَّفْعِ)؛ رَأَيْتُهُ، أَسْأَلُكَ، ضَرَبَنِي (هٰذِهِ ضَمَائِرُ النَّصْبِ)؛ كِتَابُهُ، دَفْتَرُهَا، اسْمُكَ، عَلَيْهَا، لَنَا (هٰذِهِ ضَمَائِرُ الْجَرِّ).', '(1) Pronouns, e.g. he, they, you, you (pl.), I, the -tu of “I went”, the -ū of “they said” (these are rafʿ pronouns); the -hu of “I saw him”, the -ka of “I ask you”, the -nī of “he hit me” (naṣb pronouns); the -hu of “his book”, -hā of “her notebook”, -ka of “your name”, “on her”, “for us” (jarr pronouns).', [
        'Every pronoun is mabnī: the -tu of ذَهَبْتُ never changes; the -hu of رَأَيْتُهُ and كِتَابُهُ is the same whatever the job.',
        'ضَرَبَنِي — the nūn before the yāʾ (nūn al-wiqāyah) protects the verb’s fatḥah.',
      ], ['ضَمِيرٌ ج ضَمَائِرُ — pronoun']),
      L('(٢) أَسْمَاءُ الْإِشَارَةِ، مِثْلُ: هٰذَا، هٰذِهِ، ذٰلِكَ، أُولٰئِكَ. («هٰذَانِ» وَ«هَاتَانِ» مُعْرَبَانِ).', '(2) Demonstratives, e.g. this (m.), this (f.), that, those. (Hādhāni and hātāni are muʿrab.)', [
        'هٰذَانِ (rafʿ) becomes هٰذَيْنِ in naṣb and jarr, like any dual — so it is muʿrab.',
        'Read هٰذَا as “hādhā”: there is a dagger alif after the hāʾ.',
      ]),
      L('(٣) الْأَسْمَاءُ الْمَوْصُولَةُ، مِثْلُ: الَّذِي، الَّتِي، الَّذِينَ. («اللَّذَانِ» وَ«اللَّتَانِ» مُعْرَبَانِ).', '(3) Relative nouns, e.g. alladhī, allatī, alladhīna (who / which). (Alladhāni and allatāni are muʿrab.)', [
        'اللَّذَانِ → اللَّذَيْنِ in naṣb and jarr, so muʿrab. الَّذِينَ looks like a plural but never changes: mabnī.',
      ]),
      L('(٤) أَسْمَاءُ الِاسْتِفْهَامِ، مِثْلُ: مَنْ، أَيْنَ، مَا، مَتَى، كَيْفَ.', '(4) Question words, e.g. who, where, what, when, how.', [
        'أَيْنَ and كَيْفَ always end in fatḥah, مَنْ always in sukūn: mabnī.',
      ]),
      L('(٥) بَعْضُ الظُّرُوفِ، مِثْلُ: إِذَا، الْآنَ، حَيْثُ، أَمْسِ.', '(5) Some adverbs, e.g. idhā (when), al-āna (now), ḥaythu (where), amsi (yesterday).', [
        'الْآنَ — always fatḥah; حَيْثُ — always ḍammah; أَمْسِ — always kasrah. Never “al-ānu” or “amsu”.',
      ], ['ظَرْفٌ ج ظُرُوفٌ — adverb of time or place']),
      L('(٦) أَسْمَاءُ الْأَفْعَالِ، مِثْلُ: آمِينَ، أُفِّ، آهِ.', '(6) Verbal nouns (asmāʾ al-afʿāl), e.g. āmīn (answer [our prayer]), uff (expressing annoyance), āh (expressing pain).', [
        'آمِينَ — fixed on fatḥah (in a pause: āmīn). أُفِّ — fixed on kasrah.',
      ]),
      L('(٧) الْأَعْدَادُ الْمُرَكَّبَةُ، مِثْلُ: أَحَدَ عَشَرَ، تِسْعَةَ عَشَرَ، الثَّالِثَ عَشَرَ.', '(7) Compound numbers, e.g. eleven, nineteen, the thirteenth.', [
        'Both halves stay on fatḥah in every position: aḥada ʿashara, tisʿata ʿashara, al-thālitha ʿashara.',
      ], ['عَدَدٌ مُرَكَّبٌ — compound number (11–19)']),
      L('(الْجُزْءُ الْأَوَّلُ مِنَ «اثْنَا عَشَرَ» مُعْرَبٌ، نَحْوُ: يَدْرُسُ فِي الْفَصْلِ اثْنَا عَشَرَ طَالِبًا. رَأَيْتُ اثْنَيْ عَشَرَ طَالِبًا. هٰذَا الطَّعَامُ لِاثْنَيْ عَشَرَ طَالِبًا).', '(The first part of “twelve” is muʿrab, e.g. “Twelve students study in the class.” “I saw twelve students.” “This food is for twelve students.”)', [
        'اثْنَا — fāʿil, with alif like a dual; اثْنَيْ — object / majrūr, with yāʾ. عَشَرَ stays on fatḥah.',
        'طَالِبًا — tamyīz after 11–99, manṣūb.',
        'Join it: “fi l-faṣli-thnā ʿashara” — the hamzah of اثْنَا is waṣl and drops when joined.',
      ]),
    ],
    rule: [
      { heading: 'Iʿrāb and bināʾ', points: [
        'Muʿrab: a word whose ending changes with the ʿāmil (جَاءَ الْمُدَرِّسُ / سَأَلْتُ الْمُدَرِّسَ / سَلَّمْتُ عَلَى الْمُدَرِّسِ).',
        'Mabnī: a word whose ending never changes; we say it is “in the place of” rafʿ, naṣb or jarr (فِي مَحَلِّ رَفْعٍ).',
        'All nouns are muʿrab except seven groups: pronouns, demonstratives, relative nouns, question words, some adverbs, asmāʾ al-afʿāl and compound numbers.',
        'Exceptions inside those groups: the duals هٰذَانِ، هَاتَانِ، اللَّذَانِ، اللَّتَانِ and the first half of اثْنَا عَشَرَ are muʿrab.',
      ] },
    ],
    notes: [
      { heading: 'How to remember the seven mabnī groups', points: [
        'Pronouns · Pointers (demonstratives) · “Who/which” (relative) · Questions · some Adverbs (إِذَا، الْآنَ، حَيْثُ، أَمْسِ) · Verb-nouns (آمِينَ) · Compound numbers.',
        'Trap: مَسَاجِدُ and أَرْبَعَةَ عَشَرَ both have no tanwīn, but مَسَاجِدُ is muʿrab (only mamnūʿ min al-ṣarf) while أَرْبَعَةَ عَشَرَ is mabnī.',
      ] },
    ],
    defs: [
      { term: 'Muʿrab', termArabic: 'الْمُعْرَبُ', definition: 'مَا تَغَيَّرَ آخِرُهُ بِسَبَبِ الْعَامِلِ — that whose ending changes because of the ʿāmil.' },
      { term: 'Mabnī', termArabic: 'الْمَبْنِيُّ', definition: 'مَا لَا يَتَغَيَّرُ آخِرُهُ بِسَبَبِ الْعَامِلِ — that whose ending does not change because of the ʿāmil.' },
      { term: 'ʿĀmil', termArabic: 'الْعَامِلُ', definition: 'The word that causes the ending: a verb, a particle (فِي، إِنَّ، لَمْ…) or the muḍāf.' },
      { term: 'Fī maḥalli rafʿ', termArabic: 'فِي مَحَلِّ رَفْعٍ', definition: 'Said of a mabnī word standing where a marfūʿ word would stand (likewise naṣb, jarr).' },
    ],
    drill: [1, 2, 3, 12],
    qa: [
      { q: 'مَا الْمُعْرَبُ؟ وَمَا الْمَبْنِيُّ؟', a: ['الْمُعْرَبُ مَا تَغَيَّرَ آخِرُهُ بِسَبَبِ الْعَامِلِ، وَالْمَبْنِيُّ مَا لَا يَتَغَيَّرُ آخِرُهُ بِسَبَبِ الْعَامِلِ.'] },
      { q: 'Name the groups of nouns that are mabnī, with an example of each.', a: ['Pronouns (هُوَ), demonstratives (هٰذَا), relative nouns (الَّذِي), question words (مَنْ), some adverbs (الْآنَ، أَمْسِ), asmāʾ al-afʿāl (آمِينَ), compound numbers (أَحَدَ عَشَرَ).'] },
    ],
    rounds: [
      round('t1', [['يَدْرُسُ', 'study'], ['فِي الْفَصْلِ', 'in the class'], ['اثْنَا عَشَرَ طَالِبًا', 'twelve students']], 'cab', ['twelve classes', 'studied'], 'The verb comes first in Arabic; in English the subject (twelve students) comes first.'),
    ],
  }),

  build({
    n: 2,
    title: 'Signs of iʿrāb: original and secondary',
    titleArabic: 'عَلَامَاتُ الْإِعْرَابِ الْأَصْلِيَّةُ وَالْفَرْعِيَّةُ',
    topic: T1,
    pageRef: 'pp. 7–8, 11',
    keywords: ['ʿAlāmāt al-iʿrāb (علامات الإعراب)', 'al-Asmāʾ al-khamsah (الأسماء الخمسة)', 'Mamnūʿ min al-ṣarf (الممنوع من الصرف)', 'Jamʿ al-muʾannath al-sālim (جمع المؤنث السالم)', 'Jamʿ al-mudhakkar al-sālim (جمع المذكر السالم)', 'Muthannā (المثنى)'],
    reading: [
      L('عَلَامَاتُ الْإِعْرَابِ الْأَصْلِيَّةُ فِي الِاسْمِ: الضَّمَّةُ وَهِيَ عَلَامَةُ الرَّفْعِ، الْفَتْحَةُ وَهِيَ عَلَامَةُ النَّصْبِ، الْكَسْرَةُ وَهِيَ عَلَامَةُ الْجَرِّ.', 'The original signs of iʿrāb in the noun: the ḍammah, the sign of rafʿ; the fatḥah, the sign of naṣb; the kasrah, the sign of jarr.', [
        'الْأَصْلِيَّةُ — adjective of عَلَامَاتُ, so ḍammah, even though الْإِعْرَابِ (kasrah) sits between them. Do not say al-aṣliyyati.',
      ], ['أَصْلِيٌّ — original', 'فَرْعِيٌّ — secondary']),
      L('وَهُنَاكَ عَلَامَاتٌ أُخْرَى فَرْعِيَّةٌ، وَهِيَ فِي الْأَنْوَاعِ الْآتِيَةِ مِنَ الْأَسْمَاءِ:', 'There are other, secondary signs, found in the following kinds of nouns:', [
        'عَلَامَاتٌ — mubtadaʾ (هُنَاكَ is the khabar placed first), so ḍammah.',
        'أُخْرَى — no tanwīn: words on the pattern fuʿlā are mamnūʿ min al-ṣarf.',
      ]),
      L('(١) جَمْعُ الْمُؤَنَّثِ السَّالِمُ: عَلَامَةُ النَّصْبِ فِيهِ الْكَسْرَةُ، نَحْوُ: خَلَقَ اللّٰهُ السَّمَاوَاتِ وَالْأَرْضَ.', '(1) The sound feminine plural: its sign of naṣb is the kasrah, e.g. “Allah created the heavens and the earth.”', [
        'السَّالِمُ — adjective of جَمْعُ (the plural is “sound”), so ḍammah.',
        'السَّمَاوَاتِ — object, so manṣūb, but with a kasrah: as-samāwāti. الْأَرْضَ, joined to it, shows the ordinary fatḥah.',
        'اللّٰهُ — fāʿil, ḍammah.',
      ]),
      L('(٢) الْمَمْنُوعُ مِنَ الصَّرْفِ: عَلَامَةُ الْجَرِّ فِيهِ الْفَتْحَةُ، نَحْوُ: اذْهَبْ إِلَى فِرْعَوْنَ.', '(2) The diptote (mamnūʿ min al-ṣarf): its sign of jarr is the fatḥah, e.g. “Go to Firʿawn.”', [
        'فِرْعَوْنَ — majrūr by إِلَى, but with a fatḥah and no tanwīn (a foreign name).',
        'اذْهَبْ — begin with “idh-”: the hamzah is waṣl.',
      ], ['صَرْفٌ — taking tanwīn']),
      L('(٣) الْأَسْمَاءُ الْخَمْسَةُ، وَهِيَ: أَبُوكَ، أَخُوكَ، حَمُوكَ، فُوكَ، ذُو. كُلُّ الْعَلَامَاتِ فِيهَا فَرْعِيَّةٌ:', '(3) The five nouns: your father, your brother, your father-in-law, your mouth, possessor of. All their signs are secondary:', undefined, ['حَمٌ — father-in-law', 'فَمٌ / فُو — mouth', 'ذُو — owner of, possessor of']),
      L('عَلَامَةُ الرَّفْعِ الْوَاوُ، نَحْوُ: أَجَاءَ أَبُوكَ؟ عَلَامَةُ النَّصْبِ الْأَلِفُ، نَحْوُ: أَعْرِفُ أَبَاكَ. عَلَامَةُ الْجَرِّ الْيَاءُ، نَحْوُ: أَيْنَ سَيَّارَةُ أَبِيكَ؟', 'The sign of rafʿ is the wāw, e.g. “Has your father come?” The sign of naṣb is the alif, e.g. “I know your father.” The sign of jarr is the yāʾ, e.g. “Where is your father’s car?”', [
        'أَبُوكَ — fāʿil → wāw. أَبَاكَ — object → alif. أَبِيكَ — muḍāf ilayh → yāʾ.',
        'أَجَاءَ — the أَ at the start is the question hamzah.',
      ]),
      L('تُعْرَبُ الْأَسْمَاءُ الْخَمْسَةُ بِهٰذِهِ الْعَلَامَاتِ إِذَا كَانَتْ مُضَافَةً إِلَى غَيْرِ يَاءِ الْمُتَكَلِّمِ، وَإِلَّا أُعْرِبَتْ بِالْعَلَامَاتِ الْأَصْلِيَّةِ، نَحْوُ: لِي أَخٌ. سَأَلْتُ أَخًا. أَنْتَ كَأَخٍ.', 'The five nouns take these signs when they are muḍāf to something other than the yāʾ of the speaker; otherwise they take the original signs, e.g. “I have a brother.” “I asked a brother.” “You are like a brother.”', [
        'تُعْرَبُ / أُعْرِبَتْ — passive: “are declined / were declined”.',
        'مُضَافَةً — khabar of كَانَتْ, so fatḥah.',
        'أَخٌ (mubtadaʾ) — ḍammah; أَخًا (object) — fatḥah; كَأَخٍ (after kāf) — kasrah: back to the normal signs because it is not muḍāf.',
      ]),
      L('(٤) جَمْعُ الْمُذَكَّرِ السَّالِمُ، كُلُّ الْعَلَامَاتِ فِيهِ فَرْعِيَّةٌ: عَلَامَةُ الرَّفْعِ الْوَاوُ، نَحْوُ: دَخَلَ الْمُدَرِّسُونَ. عَلَامَةُ النَّصْبِ الْيَاءُ، نَحْوُ: سَأَلْتُ الْمُدَرِّسِينَ. عَلَامَةُ الْجَرِّ الْيَاءُ، نَحْوُ: هٰذِهِ غُرْفَةُ الْمُدَرِّسِينَ.', '(4) The sound masculine plural: all its signs are secondary. Rafʿ: wāw — “The teachers came in.” Naṣb: yāʾ — “I asked the teachers.” Jarr: yāʾ — “This is the teachers’ room.”', [
        'The plural nūn always has a fatḥah: al-mudarrisūna, al-mudarrisīna.',
      ]),
      L('(٥) الْمُثَنَّى، كُلُّ الْعَلَامَاتِ فِيهِ فَرْعِيَّةٌ: عَلَامَةُ الرَّفْعِ الْأَلِفُ، نَحْوُ: غَابَ طَالِبَانِ. عَلَامَةُ النَّصْبِ الْيَاءُ، نَحْوُ: طَلَبَ الْمُدِيرُ طَالِبَيْنِ. عَلَامَةُ الْجَرِّ الْيَاءُ، نَحْوُ: هٰذِهِ الْغُرْفَةُ لِطَالِبَيْنِ.', '(5) The dual: all its signs are secondary. Rafʿ: alif — “Two students were absent.” Naṣb: yāʾ — “The director asked for two students.” Jarr: yāʾ — “This room is for two students.”', [
        'The dual nūn always has a kasrah: ṭālibāni, ṭālibayni.',
        'Do not mix them up: ṭālibayni (-ayni, two) vs ṭālibīna (-īna, many).',
      ]),
    ],
    rule: [
      { heading: 'Original signs', points: ['Rafʿ — ḍammah; naṣb — fatḥah; jarr — kasrah.'] },
      { heading: 'Secondary signs (five kinds of noun)', points: [
        'Sound feminine plural: naṣb with kasrah (السَّمَاوَاتِ).',
        'Mamnūʿ min al-ṣarf: jarr with fatḥah, and no tanwīn (إِلَى فِرْعَوْنَ).',
        'Five nouns (when muḍāf, not to “my”): wāw / alif / yāʾ (أَبُوكَ / أَبَاكَ / أَبِيكَ).',
        'Sound masculine plural: wāw / yāʾ / yāʾ (-ūna / -īna / -īna).',
        'Dual: alif / yāʾ / yāʾ (-āni / -ayni / -ayni).',
      ] },
    ],
    notes: [
      { heading: 'The chart on p. 11 in one line each', points: [
        'Rafʿ: الْأَبْنَاءُ · وَالْبَنَاتُ · وَالْوَالِدَانِ · وَالْأَقْرَبُونَ · وَإِبْرَاهِيمُ · وَأَخُوهُ',
        'Naṣb: الْأَبْنَاءَ · وَالْبَنَاتِ · وَالْوَالِدَيْنِ · وَالْأَقْرَبِينَ · وَإِبْرَاهِيمَ · وَأَخَاهُ',
        'Jarr: الْأَبْنَاءِ · وَالْبَنَاتِ · وَالْوَالِدَيْنِ · وَالْأَقْرَبِينَ · وَإِبْرَاهِيمَ · وَأَخِيهِ',
      ] },
    ],
    defs: [
      { term: 'Mamnūʿ min al-ṣarf', termArabic: 'الْمَمْنُوعُ مِنَ الصَّرْفِ', definition: 'A diptote: takes no tanwīn, and its jarr is with fatḥah (unless it has al- or is muḍāf).' },
      { term: 'al-Asmāʾ al-khamsah', termArabic: 'الْأَسْمَاءُ الْخَمْسَةُ', definition: 'أَبٌ، أَخٌ، حَمٌ، فُو، ذُو — declined with wāw / alif / yāʾ when muḍāf to other than the yāʾ of the speaker.' },
    ],
    drill: [2, 3, 5, 8],
    qa: [
      { q: 'مَا عَلَامَاتُ الْإِعْرَابِ الْفَرْعِيَّةُ فِي الْمُثَنَّى؟', a: ['عَلَامَةُ الرَّفْعِ الْأَلِفُ، وَعَلَامَةُ النَّصْبِ وَالْجَرِّ الْيَاءُ.'] },
      { q: 'When do the five nouns take the original signs?', a: ['When they are not muḍāf (لِي أَخٌ) or are muḍāf to the yāʾ of the speaker (أَخِي).'] },
    ],
    rounds: [
      round('t1', [['أَيْنَ', 'where is'], ['سَيَّارَةُ', 'the car'], ['أَبِيكَ', 'of your father']], 'abc', ['your father', 'the cars'], 'Straight order — but say “your father’s car” in good English.'),
    ],
  }),

  build({
    n: 3,
    title: 'Implied iʿrāb: maqṣūr, manqūṣ, and the noun with “my”',
    titleArabic: 'الْإِعْرَابُ التَّقْدِيرِيُّ',
    topic: T1,
    pageRef: 'pp. 8–10, 12',
    keywords: ['Iʿrāb taqdīrī (الإعراب التقديري)', 'Maqṣūr (المقصور)', 'Manqūṣ (المنقوص)', 'Muḍāf ilā yāʾ al-mutakallim (المضاف إلى ياء المتكلم)'],
    reading: [
      L('لَا تَظْهَرُ عَلَامَاتُ الْإِعْرَابِ فِي ثَلَاثَةِ أَنْوَاعٍ مِنَ الْأَسْمَاءِ، فَتُقَدَّرُ فِيهَا الْعَلَامَاتُ. وَهٰذِهِ الْأَنْوَاعُ هِيَ: الْمَقْصُورُ، وَالْمَنْقُوصُ، وَالْمُضَافُ إِلَى يَاءِ الْمُتَكَلِّمِ.', 'The signs of iʿrāb do not show in three kinds of noun, so the signs are implied (understood) in them. These kinds are: the maqṣūr, the manqūṣ, and the noun muḍāf to the yāʾ of the speaker.', [
        'عَلَامَاتُ — fāʿil of تَظْهَرُ; الْعَلَامَاتُ — nāʾib fāʿil of the passive تُقَدَّرُ: both ḍammah.',
        'ثَلَاثَةِ — majrūr by فِي; أَنْوَاعٍ — muḍāf ilayh.',
      ], ['قُدِّرَ — to be implied, understood', 'الْمُتَكَلِّمُ — the speaker (“I”)']),
      L('(١) الْمَقْصُورُ: هُوَ الِاسْمُ الْمُعْرَبُ الَّذِي آخِرُهُ أَلِفٌ لَازِمَةٌ، نَحْوُ: الْمُسْتَشْفَى، الْفَتَى، الْعَصَا.', '(1) The maqṣūr is the muʿrab noun whose last letter is a fixed alif, e.g. the hospital, the young man, the stick.', undefined, ['مُسْتَشْفًى — hospital', 'فَتًى — young man', 'عَصًا — stick']),
      L('تُقَدَّرُ فِيهِ الْعَلَامَاتُ الثَّلَاثُ، نَحْوُ: قَتَلَ الْفَتَى الْأَفْعَى بِالْعَصَا.', 'All three signs are implied in it, e.g. “The young man killed the snake with the stick.”', [
        'الْفَتَى — fāʿil: implied ḍammah. الْأَفْعَى — object: implied fatḥah. الْعَصَا — after bāʾ: implied kasrah.',
        'You read them all the same (al-fatā, al-afʿā, al-ʿaṣā). Because nothing shows, the word order tells you who did it: the first noun is the doer.',
      ], ['أَفْعًى — snake']),
      L('تَقُولُ فِي إِعْرَابِ هٰذِهِ الْكَلِمَاتِ: (الْفَتَى): فَاعِلٌ مَرْفُوعٌ، عَلَامَةُ رَفْعِهِ ضَمَّةٌ مُقَدَّرَةٌ. (الْأَفْعَى): مَفْعُولٌ بِهِ مَنْصُوبٌ، عَلَامَةُ نَصْبِهِ فَتْحَةٌ مُقَدَّرَةٌ. (الْعَصَا): مَجْرُورٌ بِالْبَاءِ، عَلَامَةُ جَرِّهِ كَسْرَةٌ مُقَدَّرَةٌ.', 'In the iʿrāb of these words you say: al-fatā: fāʿil, marfūʿ; the sign of its rafʿ is an implied ḍammah. Al-afʿā: object, manṣūb; the sign of its naṣb is an implied fatḥah. Al-ʿaṣā: majrūr by the bāʾ; the sign of its jarr is an implied kasrah.', [
        'This is the formula to say in the oral: فَاعِلٌ مَرْفُوعٌ، عَلَامَةُ رَفْعِهِ ضَمَّةٌ مُقَدَّرَةٌ.',
      ]),
      L('إِذَا نُوِّنَ الْمَقْصُورُ حُذِفَتِ الْأَلِفُ فِي النُّطْقِ لِالْتِقَاءِ السَّاكِنَيْنِ، نَحْوُ: «الْفَتَى» ← «فَتًى»، وَحِينَئِذٍ تُقَدَّرُ الْعَلَامَاتُ عَلَى الْأَلِفِ الْمَحْذُوفَةِ، نَحْوُ: «اتَّصَلَ مُصْطَفًى بِفَتًى ضُحًى».', '(Footnote) When the maqṣūr takes tanwīn, the alif drops in pronunciation because two sukūns meet, e.g. al-fatā → fatan; the signs are then implied on the dropped alif, e.g. “Muṣṭafā contacted a young man in the late morning.”', [
        'Say “fatan, muṣṭafan, ḍuḥan” — not “fatā-n”.',
        'حُذِفَتِ — kasrah on the tāʾ to join with al-: “ḥudhifati l-alifu”.',
      ], ['ضُحًى — late morning']),
      L('(٢) الْمَنْقُوصُ: هُوَ الِاسْمُ الْمُعْرَبُ الَّذِي آخِرُهُ يَاءٌ لَازِمَةٌ مَكْسُورٌ مَا قَبْلَهَا، نَحْوُ: الْقَاضِي، الْمُحَامِي، الثَّانِي، الْمَاضِي، الْوَادِي، الْمَعَانِي.', '(2) The manqūṣ is the muʿrab noun whose last letter is a fixed yāʾ with a kasrah before it, e.g. the judge, the lawyer, the second, the past, the valley, the meanings.', [
        'مَكْسُورٌ مَا قَبْلَهَا — “whose preceding letter is kasrah-ed”: مَكْسُورٌ describes يَاءٌ (so ḍammah), and مَا is its nāʾib fāʿil.',
      ], ['قَاضٍ — judge', 'مُحَامٍ — lawyer', 'وَادٍ — valley']),
      L('تُقَدَّرُ فِيهِ الضَّمَّةُ وَالْكَسْرَةُ، وَتَظْهَرُ فِيهِ الْفَتْحَةُ، نَحْوُ: سَأَلَ الْقَاضِي الْمُحَامِيَ عَنِ الْجَانِي.', 'The ḍammah and kasrah are implied in it, and the fatḥah shows, e.g. “The judge asked the lawyer about the criminal.”', [
        'الْقَاضِي — fāʿil, implied ḍammah (too heavy on the yāʾ).',
        'الْمُحَامِيَ — object: the fatḥah SHOWS — say “al-muḥāmiya”. This is the classic oral trap.',
        'الْجَانِي — after عَنْ, implied kasrah. عَنِ takes a kasrah to join: “ʿani l-jānī”.',
      ], ['جَانٍ — offender, criminal']),
      L('تَقُولُ فِي إِعْرَابِ هٰذِهِ الْكَلِمَاتِ: (الْقَاضِي): فَاعِلٌ مَرْفُوعٌ، عَلَامَةُ رَفْعِهِ ضَمَّةٌ مُقَدَّرَةٌ. (الْمُحَامِيَ): مَفْعُولٌ بِهِ مَنْصُوبٌ، عَلَامَةُ نَصْبِهِ فَتْحَةٌ ظَاهِرَةٌ. (الْجَانِي): مَجْرُورٌ بِـ(عَنْ)، عَلَامَةُ جَرِّهِ كَسْرَةٌ مُقَدَّرَةٌ.', 'In their iʿrāb you say: al-qāḍī: fāʿil, marfūʿ, sign an implied ḍammah. Al-muḥāmiya: object, manṣūb, sign a visible fatḥah. Al-jānī: majrūr by ʿan, sign an implied kasrah.'),
      L('وَقَدْ يَكُونُ الْمَنْقُوصُ مَحْذُوفَ الْيَاءِ، نَحْوُ: ذَهَبَ قَاضٍ إِلَى مُحَامٍ.', 'The manqūṣ may have its yāʾ dropped, e.g. “A judge went to a lawyer.”', [
        'Without al-, in rafʿ and jarr the yāʾ drops and you say “qāḍin”, “muḥāmin” (tanwīn of kasr). Never “qāḍī-un”.',
        'مَحْذُوفَ — khabar of يَكُونُ, so fatḥah.',
      ]),
      L('تَقُولُ فِي إِعْرَابِ هَاتَيْنِ الْكَلِمَتَيْنِ: (قَاضٍ): فَاعِلٌ مَرْفُوعٌ، عَلَامَةُ رَفْعِهِ ضَمَّةٌ مُقَدَّرَةٌ عَلَى الْيَاءِ الْمَحْذُوفَةِ. (مُحَامٍ): مَجْرُورٌ بِـ(إِلَى)، عَلَامَةُ جَرِّهِ كَسْرَةٌ مُقَدَّرَةٌ عَلَى الْيَاءِ الْمَحْذُوفَةِ.', 'In the iʿrāb of these two words you say: qāḍin: fāʿil, marfūʿ, sign an implied ḍammah on the dropped yāʾ. Muḥāmin: majrūr by ilā, sign an implied kasrah on the dropped yāʾ.', [
        'هَاتَيْنِ الْكَلِمَتَيْنِ — a dual majrūr by فِي, with yāʾ: “hātayni l-kalimatayni”.',
      ]),
      L('تَثْبُتُ يَاءُ الْمَنْقُوصِ فِي ثَلَاثِ حَالَاتٍ: (أ) أَنْ يَكُونَ مُحَلًّى بِالْأَلِفِ وَاللَّامِ، نَحْوُ: الْقَاضِي. (ب) أَنْ يَكُونَ مُضَافًا، نَحْوُ: قَاضِي مَكَّةَ. (ج) أَنْ يَكُونَ مَنْصُوبًا، نَحْوُ: سَأَلْتُ قَاضِيًا.', '(Footnote) The yāʾ of the manqūṣ stays in three cases: (a) when it has al-, e.g. al-qāḍī; (b) when it is muḍāf, e.g. the judge of Makkah; (c) when it is manṣūb, e.g. “I asked a judge.”', [
        'مَكَّةَ — muḍāf ilayh, majrūr with fatḥah: a feminine proper name is mamnūʿ.',
        'قَاضِيًا — “qāḍiyan”: in naṣb the yāʾ comes back with fatḥah tanwīn.',
      ]),
      L('(٣) الْمُضَافُ إِلَى يَاءِ الْمُتَكَلِّمِ، نَحْوُ: زَمِيلِي. تُقَدَّرُ فِيهِ الْعَلَامَاتُ الثَّلَاثُ، نَحْوُ: دَعَا جَدِّي أُسْتَاذِي مَعَ زُمَلَائِي.', '(3) The noun muḍāf to the yāʾ of the speaker, e.g. “my colleague”. All three signs are implied in it, e.g. “My grandfather invited my teacher together with my colleagues.”', [
        'The letter before “-ī” must carry a kasrah to suit the yāʾ, so there is no room for ḍammah or fatḥah: jaddī (fāʿil), ustādhī (object), zumalāʾī (majrūr) all sound alike.',
        'دَعَا — maqṣūr verb: the alif of دَعَا is not a sign.',
      ], ['زَمِيلٌ ج زُمَلَاءُ — colleague, classmate', 'جَدٌّ — grandfather']),
      L('تَقُولُ: (جَدِّ): فَاعِلٌ مَرْفُوعٌ، عَلَامَةُ رَفْعِهِ ضَمَّةٌ مُقَدَّرَةٌ، وَالْيَاءُ مُضَافٌ إِلَيْهِ. (أُسْتَاذِ): مَفْعُولٌ بِهِ مَنْصُوبٌ، عَلَامَةُ نَصْبِهِ فَتْحَةٌ مُقَدَّرَةٌ، وَالْيَاءُ مُضَافٌ إِلَيْهِ. (زُمَلَاءِ): مُضَافٌ إِلَيْهِ مَجْرُورٌ، عَلَامَةُ جَرِّهِ كَسْرَةٌ مُقَدَّرَةٌ، وَالْيَاءُ مُضَافٌ إِلَيْهِ.', 'You say: jadd: fāʿil, marfūʿ, sign an implied ḍammah, and the yāʾ is muḍāf ilayh. Ustādh: object, manṣūb, sign an implied fatḥah, and the yāʾ is muḍāf ilayh. Zumalāʾ: muḍāf ilayh, majrūr, sign an implied kasrah, and the yāʾ is muḍāf ilayh.', [
        'Book footnote: some grammarians hold that the kasrah in زُمَلَائِي is a visible kasrah.',
      ]),
      L('الْمَرْفُوعُ: حَضَرَ الْأَبْنَاءُ / وَالْبَنَاتُ، وَالْوَالِدَانِ، وَالْأَقْرَبُونَ، وَإِبْرَاهِيمُ وَأَخُوهُ / وَصَدِيقِي الْمُحَامِي الْمُرْتَضَى.', 'Marfūʿ: The sons / the daughters, the parents, the near relatives, Ibrāhīm and his brother / and my friend the lawyer al-Murtaḍā came.', [
        'الْأَبْنَاءُ ḍammah · الْبَنَاتُ ḍammah · الْوَالِدَانِ alif · الْأَقْرَبُونَ wāw · إِبْرَاهِيمُ ḍammah (no tanwīn) · أَخُوهُ wāw · صَدِيقِي، الْمُحَامِي، الْمُرْتَضَى implied ḍammah.',
      ]),
      L('الْمَنْصُوبُ: دَعَوْتُ الْأَبْنَاءَ / وَالْبَنَاتِ، وَالْوَالِدَيْنِ، وَالْأَقْرَبِينَ، وَإِبْرَاهِيمَ، وَأَخَاهُ / وَصَدِيقِي الْمُحَامِيَ الْمُرْتَضَى.', 'Manṣūb: I invited the sons / the daughters, the parents, the near relatives, Ibrāhīm and his brother / and my friend the lawyer al-Murtaḍā.', [
        'الْأَبْنَاءَ fatḥah · الْبَنَاتِ kasrah (fem. plural) · الْوَالِدَيْنِ yāʾ · الْأَقْرَبِينَ yāʾ · إِبْرَاهِيمَ fatḥah · أَخَاهُ alif · الْمُحَامِيَ visible fatḥah · صَدِيقِي، الْمُرْتَضَى implied.',
      ]),
      L('الْمَجْرُورُ: اتَّصَلْتُ بِالْأَبْنَاءِ / وَالْبَنَاتِ، وَالْوَالِدَيْنِ، وَالْأَقْرَبِينَ، وَإِبْرَاهِيمَ، وَأَخِيهِ / وَصَدِيقِي الْمُحَامِي الْمُرْتَضَى.', 'Majrūr: I contacted the sons / the daughters, the parents, the near relatives, Ibrāhīm and his brother / and my friend the lawyer al-Murtaḍā.', [
        'الْأَبْنَاءِ kasrah · الْبَنَاتِ kasrah · الْوَالِدَيْنِ yāʾ · الْأَقْرَبِينَ yāʾ · إِبْرَاهِيمَ fatḥah (mamnūʿ) · أَخِيهِ yāʾ · the last three implied kasrah.',
      ], ['اتَّصَلَ بِـ — to contact']),
    ],
    rule: [
      { heading: 'Implied iʿrāb (al-iʿrāb al-taqdīrī)', points: [
        'Maqṣūr (ends in a fixed alif: الْفَتَى): all three signs implied.',
        'Manqūṣ (ends in a fixed yāʾ after kasrah: الْقَاضِي): ḍammah and kasrah implied; fatḥah visible (رَأَيْتُ الْقَاضِيَ).',
        'Indefinite manqūṣ in rafʿ / jarr loses its yāʾ: قَاضٍ، مُحَامٍ. The yāʾ stays with al-, when muḍāf, and in naṣb (قَاضِيًا).',
        'Muḍāf to the yāʾ of the speaker (جَدِّي): all three signs implied.',
      ] },
    ],
    defs: [
      { term: 'Maqṣūr', termArabic: 'الْمَقْصُورُ', definition: 'الِاسْمُ الْمُعْرَبُ الَّذِي آخِرُهُ أَلِفٌ لَازِمَةٌ.' },
      { term: 'Manqūṣ', termArabic: 'الْمَنْقُوصُ', definition: 'الِاسْمُ الْمُعْرَبُ الَّذِي آخِرُهُ يَاءٌ لَازِمَةٌ مَكْسُورٌ مَا قَبْلَهَا.' },
      { term: 'Iʿrāb taqdīrī', termArabic: 'الْإِعْرَابُ التَّقْدِيرِيُّ', definition: 'The signs are understood, not pronounced, because the last letter cannot carry them.' },
    ],
    drill: [2, 6, 8, 11],
    qa: [
      { q: 'أَعْرِبْ «الْمُحَامِيَ» فِي: سَأَلَ الْقَاضِي الْمُحَامِيَ عَنِ الْجَانِي.', a: ['مَفْعُولٌ بِهِ مَنْصُوبٌ، عَلَامَةُ نَصْبِهِ فَتْحَةٌ ظَاهِرَةٌ.'] },
      { q: 'In which three cases does the yāʾ of the manqūṣ stay?', a: ['With al- (الْقَاضِي), when muḍāf (قَاضِي مَكَّةَ), and when manṣūb (سَأَلْتُ قَاضِيًا).'] },
    ],
    rounds: [
      round('t1', [['قَتَلَ', 'killed'], ['الْفَتَى', 'the young man'], ['الْأَفْعَى', 'the snake'], ['بِالْعَصَا', 'with the stick']], 'bacd', ['the snake killed', 'the sticks'], 'Verb first in Arabic; in English the doer (al-fatā) comes first. With maqṣūr nouns only the order tells you who is the doer.'),
      round('t2', [['سَأَلَ', 'asked'], ['الْقَاضِي', 'the judge'], ['الْمُحَامِيَ', 'the lawyer'], ['عَنِ الْجَانِي', 'about the criminal']], 'bacd', ['the lawyer asked', 'the judges'], 'Verb–subject–object becomes subject–verb–object in English.'),
    ],
  }),

  build({
    n: 4,
    title: 'Exercises 1–5: muʿrab or mabnī, and the signs',
    titleArabic: 'تَمَارِينُ (١–٥)',
    topic: T1E,
    pageRef: 'p. 13',
    keywords: ['Muʿrab (المعرب)', 'Mabnī (المبني)', 'ʿAlāmāt al-iʿrāb (علامات الإعراب)'],
    reading: [
      L('(١) عَيِّنِ الْمُعْرَبَ وَالْمَبْنِيَّ فِيمَا يَأْتِي:', '(1) Identify the muʿrab and the mabnī in the following:', [
        'عَيِّنِ — imperative (sukūn) given a kasrah to join with al-: “ʿayyini l-muʿraba”.',
        'الْمُعْرَبَ وَالْمَبْنِيَّ — objects, so fatḥah.',
      ], ['عَيَّنَ — to identify, point out']),
      L('كِتَابٌ، هٰذَا، حَامِدٌ، مَسَاجِدُ، هُوَ، أَنَا، سَيَّارَةٌ، الَّذِي، أَمْسِ، الْجَامِعَةُ، مُسْلِمَانِ، مُسْلِمَاتٌ، هٰذَانِ، الْآنَ، اللَّتَانِ، مَنْ، اللّٰهُ، أَرْبَعَةَ عَشَرَ، أَرْبَعَةٌ، آمِينَ.', 'A book, this, Ḥāmid, mosques, he, I, a car, who, yesterday, the university, two Muslims, Muslim women, these two, now, the two (f.) who, who?, Allah, fourteen, four, āmīn.', [
        'Muʿrab: كِتَابٌ، حَامِدٌ، مَسَاجِدُ (a diptote is still muʿrab)، سَيَّارَةٌ، الْجَامِعَةُ، مُسْلِمَانِ، مُسْلِمَاتٌ، هٰذَانِ، اللَّتَانِ، اللّٰهُ، أَرْبَعَةٌ.',
        'Mabnī: هٰذَا (demonstrative)، هُوَ، أَنَا (pronouns)، الَّذِي (relative)، أَمْسِ، الْآنَ (adverbs)، مَنْ (question)، أَرْبَعَةَ عَشَرَ (compound number)، آمِينَ (ism fiʿl).',
      ]),
      L('(٢) مَا عَلَامَاتُ الْإِعْرَابِ الْأَصْلِيَّةُ فِي الِاسْمِ؟', '(2) What are the original signs of iʿrāb in the noun?', [
        'الْأَصْلِيَّةُ — adjective of عَلَامَاتُ (khabar of مَا), so ḍammah.',
        'Answer: الضَّمَّةُ لِلرَّفْعِ، وَالْفَتْحَةُ لِلنَّصْبِ، وَالْكَسْرَةُ لِلْجَرِّ.',
      ]),
      L('(٣) مَا عَلَامَاتُ الْإِعْرَابِ الْفَرْعِيَّةُ فِي: الْأَسْمَاءِ الْخَمْسَةِ، وَجَمْعِ الْمُذَكَّرِ السَّالِمِ، وَالْمُثَنَّى؟', '(3) What are the secondary signs of iʿrāb in: the five nouns, the sound masculine plural, and the dual?', [
        'Answer — five nouns: wāw / alif / yāʾ; sound masc. plural: wāw / yāʾ / yāʾ; dual: alif / yāʾ / yāʾ.',
        'السَّالِمِ — here kasrah, because جَمْعِ is majrūr (after فِي … and joined by wāw).',
      ]),
      L('(٤) مَا عَلَامَةُ الْجَرِّ فِي الْمَمْنُوعِ مِنَ الصَّرْفِ؟', '(4) What is the sign of jarr in the diptote?', ['Answer: الْفَتْحَةُ، نَحْوُ: مَرَرْتُ بِمَسَاجِدَ كَثِيرَةٍ.']),
      L('(٥) مَا عَلَامَةُ النَّصْبِ فِي جَمْعِ الْمُؤَنَّثِ السَّالِمِ؟', '(5) What is the sign of naṣb in the sound feminine plural?', ['Answer: الْكَسْرَةُ، نَحْوُ: رَأَيْتُ الْمُسْلِمَاتِ.']),
    ],
    rule: [
      { heading: 'Quick test for muʿrab / mabnī', points: [
        'Put the word in three sentences (جَاءَ… / رَأَيْتُ… / مَرَرْتُ بِـ…). If the ending changes, it is muʿrab; if it never changes, it is mabnī.',
      ] },
    ],
    drill: [1, 2],
    qa: [
      { q: 'هَلْ «مَسَاجِدُ» مُعْرَبٌ أَمْ مَبْنِيٌّ؟', a: ['مُعْرَبٌ مَمْنُوعٌ مِنَ الصَّرْفِ: جَاءَتْ مَسَاجِدُ، رَأَيْتُ مَسَاجِدَ، مَرَرْتُ بِمَسَاجِدَ.'] },
      { q: 'هَلْ «أَرْبَعَةَ عَشَرَ» مُعْرَبٌ أَمْ مَبْنِيٌّ؟', a: ['مَبْنِيٌّ عَلَى فَتْحِ الْجُزْأَيْنِ لِأَنَّهُ عَدَدٌ مُرَكَّبٌ.'] },
      { q: 'مَا عَلَامَاتُ الْإِعْرَابِ الْفَرْعِيَّةُ فِي الْأَسْمَاءِ الْخَمْسَةِ؟', a: ['الْوَاوُ فِي الرَّفْعِ، وَالْأَلِفُ فِي النَّصْبِ، وَالْيَاءُ فِي الْجَرِّ.'] },
    ],
  }),

  build({
    n: 5,
    title: 'Exercises 6–9: put each kind in three sentences',
    titleArabic: 'تَمَارِينُ (٦–٩)',
    topic: T1E,
    pageRef: 'pp. 13–14',
    keywords: ['Maqṣūr (المقصور)', 'Manqūṣ (المنقوص)', 'Muḍāf ilā yāʾ al-mutakallim (المضاف إلى ياء المتكلم)'],
    reading: [
      L('(٦) هَاتِ مِثَالًا لِلْمَقْصُورِ، وَاجْعَلْهُ فِي ثَلَاثِ جُمَلٍ عَلَى أَنْ يَكُونَ مَرْفُوعًا فِي الْأُولَى، وَمَنْصُوبًا فِي الثَّانِيَةِ، وَمَجْرُورًا فِي الثَّالِثَةِ.', '(6) Give an example of the maqṣūr and put it in three sentences, so that it is marfūʿ in the first, manṣūb in the second and majrūr in the third.', [
        'هَاتِ — “give!” (imperative); مِثَالًا — its object, fatḥah tanwīn.',
        'مَرْفُوعًا / مَنْصُوبًا / مَجْرُورًا — khabar of يَكُونَ, so all fatḥah.',
      ], ['هَاتِ — give, bring', 'جُمْلَةٌ ج جُمَلٌ — sentence']),
      L('نَجَحَ الْفَتَى. رَأَيْتُ الْفَتَى. سَلَّمْتُ عَلَى الْفَتَى.', 'Model answer: The young man passed. I saw the young man. I greeted the young man.', ['All three read “al-fatā”: implied ḍammah, fatḥah, kasrah.']),
      L('(٧) هَاتِ مِثَالًا لِلْمَنْقُوصِ الثَّابِتِ الْيَاءِ، وَأَدْخِلْهُ فِي ثَلَاثِ جُمَلٍ…', '(7) Give an example of the manqūṣ that keeps its yāʾ, and use it in three sentences (marfūʿ, manṣūb, majrūr).', undefined, ['الثَّابِتُ الْيَاءِ — whose yāʾ stays']),
      L('جَلَسَ الْقَاضِي. رَأَيْتُ الْقَاضِيَ. سَلَّمْتُ عَلَى الْقَاضِي.', 'Model answer: The judge sat. I saw the judge. I greeted the judge.', ['Only the middle one changes in sound: al-qāḍiya (visible fatḥah).']),
      L('(٨) هَاتِ مِثَالًا لِلْمَنْقُوصِ الْمَحْذُوفِ الْيَاءِ، وَأَدْخِلْهُ فِي ثَلَاثِ جُمَلٍ…', '(8) Give an example of the manqūṣ with its yāʾ dropped, and use it in three sentences.'),
      L('جَاءَ قَاضٍ. رَأَيْتُ قَاضِيًا. ذَهَبْتُ إِلَى قَاضٍ.', 'Model answer: A judge came. I saw a judge. I went to a judge.', [
        'qāḍin / qāḍiyan / qāḍin — the yāʾ comes back in naṣb. Strictly, the yāʾ is only dropped in rafʿ and jarr.',
      ]),
      L('(٩) هَاتِ مِثَالًا لِلْمُضَافِ إِلَى يَاءِ الْمُتَكَلِّمِ، وَأَدْخِلْهُ فِي ثَلَاثِ جُمَلٍ…', '(9) Give an example of the noun muḍāf to the yāʾ of the speaker, and use it in three sentences.'),
      L('حَضَرَ صَدِيقِي. زُرْتُ صَدِيقِي. ذَهَبْتُ مَعَ صَدِيقِي.', 'Model answer: My friend came. I visited my friend. I went with my friend.', ['All three read “ṣadīqī”: all signs implied.']),
    ],
    rule: [
      { heading: 'What the examiner listens for', points: [
        'Maqṣūr: no change at all (al-fatā ×3).',
        'Manqūṣ with al-: change only in naṣb (al-qāḍiya).',
        'Manqūṣ without al-: qāḍin / qāḍiyan / qāḍin.',
        'Noun + “my”: no change (ṣadīqī ×3).',
      ] },
    ],
    drill: [1, 3, 5, 7],
  }),

  build({
    n: 6,
    title: 'Exercise 10: give the iʿrāb of the underlined words',
    titleArabic: 'تَمْرِينٌ (١٠): أَعْرِبْ مَا تَحْتَهُ خَطٌّ',
    topic: T1E,
    pageRef: 'p. 14',
    keywords: ['ʿAlāmāt al-iʿrāb (علامات الإعراب)', 'Iʿrāb taqdīrī (الإعراب التقديري)'],
    reading: [
      L('(١) يُحِبُّ اللّٰهُ الْمُتَّقِينَ.', 'Allah loves the God-fearing.', ['الْمُتَّقِينَ — مَفْعُولٌ بِهِ مَنْصُوبٌ، عَلَامَةُ نَصْبِهِ الْيَاءُ لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ.', 'Verb–subject–object: “Allah” is the doer.']),
      L('(٢) خَلَقَ اللّٰهُ السَّمَاوَاتِ وَالْأَرْضَ.', 'Allah created the heavens and the earth.', ['السَّمَاوَاتِ — مَفْعُولٌ بِهِ مَنْصُوبٌ، عَلَامَةُ نَصْبِهِ الْكَسْرَةُ لِأَنَّهُ جَمْعُ مُؤَنَّثٍ سَالِمٌ.', 'الْأَرْضَ — مَعْطُوفٌ مَنْصُوبٌ، عَلَامَةُ نَصْبِهِ الْفَتْحَةُ.']),
      L('(٣) افْتَحْ فَاكَ.', 'Open your mouth.', ['فَا — مَفْعُولٌ بِهِ مَنْصُوبٌ، عَلَامَةُ نَصْبِهِ الْأَلِفُ لِأَنَّهُ مِنَ الْأَسْمَاءِ الْخَمْسَةِ، وَالْكَافُ مُضَافٌ إِلَيْهِ.']),
      L('(٤) أَيْنَ سَيَّارَةُ أَبِيكَ؟', 'Where is your father’s car?', ['أَبِي — مُضَافٌ إِلَيْهِ مَجْرُورٌ، عَلَامَةُ جَرِّهِ الْيَاءُ لِأَنَّهُ مِنَ الْأَسْمَاءِ الْخَمْسَةِ، وَالْكَافُ مُضَافٌ إِلَيْهِ.']),
      L('(٥) حَفِظْتُ سُورَتَيْنِ.', 'I memorised two sūrahs.', ['سُورَتَيْنِ — مَفْعُولٌ بِهِ مَنْصُوبٌ، عَلَامَةُ نَصْبِهِ الْيَاءُ لِأَنَّهُ مُثَنًّى. Say “sūratayni”.']),
      L('(٦) أَعْرِفُ قَاضِيَ مَكَّةَ.', 'I know the judge of Makkah.', ['قَاضِيَ — مَفْعُولٌ بِهِ مَنْصُوبٌ، عَلَامَةُ نَصْبِهِ الْفَتْحَةُ الظَّاهِرَةُ. Say “qāḍiya makkata”.', 'مَكَّةَ — muḍāf ilayh majrūr with fatḥah (mamnūʿ).']),
      L('(٧) خَرَجَ الْجَرْحَى مِنَ الْمُسْتَشْفَى.', 'The wounded came out of the hospital.', ['الْجَرْحَى — فَاعِلٌ مَرْفُوعٌ، عَلَامَةُ رَفْعِهِ ضَمَّةٌ مُقَدَّرَةٌ (مَقْصُورٌ).', 'الْمُسْتَشْفَى — مَجْرُورٌ بِـ«مِنْ»، عَلَامَةُ جَرِّهِ كَسْرَةٌ مُقَدَّرَةٌ.'], ['جَرِيحٌ ج جَرْحَى — wounded']),
      L('(٨) أَخَذَ صَدِيقِي كِتَابِي مِنْ حَقِيبَتِي.', 'My friend took my book from my bag.', ['صَدِيقِ — فَاعِلٌ، ضَمَّةٌ مُقَدَّرَةٌ · كِتَابِ — مَفْعُولٌ بِهِ، فَتْحَةٌ مُقَدَّرَةٌ · حَقِيبَةِ — مَجْرُورٌ بِـ«مِنْ»، كَسْرَةٌ مُقَدَّرَةٌ · وَالْيَاءُ فِي كُلٍّ مُضَافٌ إِلَيْهِ.']),
      L('(٩) اشْتَرَيْتُ هٰذَا بِخَمْسَةَ عَشَرَ رِيَالًا.', 'I bought this for fifteen riyals.', ['خَمْسَةَ عَشَرَ — مَبْنِيٌّ عَلَى فَتْحِ الْجُزْأَيْنِ فِي مَحَلِّ جَرٍّ بِالْبَاءِ.', 'رِيَالًا — tamyīz, manṣūb.']),
      L('(١٠) أَنَا مُحَامٍ.', 'I am a lawyer.', ['مُحَامٍ — خَبَرٌ مَرْفُوعٌ، عَلَامَةُ رَفْعِهِ ضَمَّةٌ مُقَدَّرَةٌ عَلَى الْيَاءِ الْمَحْذُوفَةِ. Say “muḥāmin”.']),
    ],
    rule: [
      { heading: 'The iʿrāb formula', points: [
        '[Job] + [state] + عَلَامَةُ [state]ـهِ + [sign]: e.g. فَاعِلٌ مَرْفُوعٌ، عَلَامَةُ رَفْعِهِ الضَّمَّةُ.',
        'Add the reason for a secondary sign: لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ / مُثَنًّى / مِنَ الْأَسْمَاءِ الْخَمْسَةِ.',
        'For a mabnī word: مَبْنِيٌّ عَلَى … فِي مَحَلِّ …',
      ] },
    ],
    drill: [0, 2, 5, 7, 9],
    rounds: [
      round('t1', [['أَخَذَ', 'took'], ['صَدِيقِي', 'my friend'], ['كِتَابِي', 'my book'], ['مِنْ حَقِيبَتِي', 'from my bag']], 'bacd', ['my friends', 'took me'], 'Verb–subject–object → subject–verb–object.'),
    ],
  }),

  build({
    n: 7,
    title: 'Marfūʿ and majrūr nouns',
    titleArabic: 'الْمَرْفُوعَاتُ وَالْمَجْرُورَاتُ مِنَ الْأَسْمَاءِ',
    topic: T1,
    pageRef: 'pp. 15–16',
    keywords: ['Marfūʿāt (المرفوعات)', 'Majrūrāt (المجرورات)', 'Nāʾib al-fāʿil (نائب الفاعل)'],
    reading: [
      L('(١) وَ(٢) الْمُبْتَدَأُ وَالْخَبَرُ: اللّٰهُ أَكْبَرُ.', '(1–2) The subject and predicate: Allah is the Greatest.', ['اللّٰهُ — mubtadaʾ, ḍammah. أَكْبَرُ — khabar, ḍammah without tanwīn (afʿal pattern: mamnūʿ).']),
      L('(٣) اسْمُ كَانَ: كَانَ الْبَابُ مَفْتُوحًا.', '(3) The ism of kāna: The door was open.', ['الْبَابُ — ism kāna, ḍammah. مَفْتُوحًا — khabar kāna, fatḥah.']),
      L('(٤) خَبَرُ إِنَّ: إِنَّ اللّٰهَ غَفُورٌ.', '(4) The khabar of inna: Indeed Allah is Most Forgiving.', ['اللّٰهَ — ism inna, fatḥah. غَفُورٌ — khabar inna, ḍammah. Kāna and inna work in opposite ways.']),
      L('(٥) الْفَاعِلُ: خَلَقَنَا اللّٰهُ.', '(5) The fāʿil (doer): Allah created us.', ['اللّٰهُ — fāʿil, ḍammah, even though it comes after the pronoun “nā”. Translate: “Allah created us”, not “we created Allah”.']),
      L('(٦) نَائِبُ الْفَاعِلِ: خُلِقَ الْإِنْسَانُ مِنْ طِينٍ.', '(6) The deputy of the doer (nāʾib al-fāʿil): Man was created from clay.', ['خُلِقَ — passive verb (ḍammah, then kasrah). الْإِنْسَانُ — nāʾib fāʿil, ḍammah.'], ['طِينٌ — clay']),
      L('الْمَجْرُورَاتُ: (١) الْمُضَافُ إِلَيْهِ: الْقُرْآنُ كِتَابُ اللّٰهِ.', 'Majrūr nouns: (1) The muḍāf ilayh: The Qurʾān is the Book of Allah.', ['اللّٰهِ — muḍāf ilayh, kasrah. كِتَابُ — khabar, ḍammah, no tanwīn and no al- because it is muḍāf.']),
      L('(٢) الْمَسْبُوقُ بِحَرْفِ جَرٍّ: الطُّلَّابُ فِي الْفَصْلِ.', '(2) The noun preceded by a preposition: The students are in the class.', ['الْفَصْلِ — majrūr by فِي, kasrah.']),
    ],
    rule: [
      { heading: 'Marfūʿāt (6)', points: ['Mubtadaʾ, khabar, ism kāna, khabar inna, fāʿil, nāʾib al-fāʿil.'] },
      { heading: 'Majrūrāt (2)', points: ['The muḍāf ilayh, and the noun after a ḥarf jarr.'] },
      { heading: 'Remember', points: ['Kāna: ism marfūʿ + khabar manṣūb. Inna: ism manṣūb + khabar marfūʿ.'] },
    ],
    defs: [
      { term: 'Nāʾib al-fāʿil', termArabic: 'نَائِبُ الْفَاعِلِ', definition: 'The noun that takes the doer’s place after a passive verb; it is marfūʿ (Lesson 3).' },
    ],
    drill: [0, 2, 3, 4],
    qa: [
      { q: 'عُدَّ الْمَرْفُوعَاتِ مِنَ الْأَسْمَاءِ.', a: ['الْمُبْتَدَأُ، وَالْخَبَرُ، وَاسْمُ كَانَ، وَخَبَرُ إِنَّ، وَالْفَاعِلُ، وَنَائِبُ الْفَاعِلِ.'] },
    ],
    rounds: [
      round('t1', [['خَلَقَنَا', 'created us'], ['اللّٰهُ', 'Allah']], 'ba', ['we created', 'Allah’s'], 'The fāʿil comes after the object pronoun in Arabic, but first in English.'),
    ],
  }),

  build({
    n: 8,
    title: 'Manṣūb nouns',
    titleArabic: 'الْمَنْصُوبَاتُ مِنَ الْأَسْمَاءِ',
    topic: T1,
    pageRef: 'p. 15',
    keywords: ['Manṣūbāt (المنصوبات)', 'Ḥāl (الحال)', 'Tamyīz (التمييز)'],
    reading: [
      L('(١) اسْمُ إِنَّ: إِنَّ اللّٰهَ غَفُورٌ.', '(1) The ism of inna: Indeed Allah is Most Forgiving.', ['اللّٰهَ — fatḥah after إِنَّ.']),
      L('(٢) خَبَرُ كَانَ: كَانَ الطَّعَامُ لَذِيذًا.', '(2) The khabar of kāna: The food was delicious.', ['لَذِيذًا — khabar kāna, fatḥah tanwīn.']),
      L('(٣) الْمَفْعُولُ بِهِ: فَهِمْتُ الدَّرْسَ.', '(3) The direct object: I understood the lesson.', ['الدَّرْسَ — object, fatḥah.']),
      L('(٤) الْمَفْعُولُ فِيهِ: سَافَرَ أَبِي لَيْلًا. جَلَسَ الْمُدَرِّسُ عِنْدَ الْمُدِيرِ.', '(4) The adverb of time/place: My father travelled by night. The teacher sat with the director.', ['لَيْلًا — ẓarf of time, fatḥah. عِنْدَ — ẓarf of place, always fatḥah; الْمُدِيرِ after it is muḍāf ilayh.']),
      L('(٥) الْمَفْعُولُ لِأَجْلِهِ: مَا خَرَجْتُ مِنَ الْبَيْتِ خَوْفًا مِنَ الْحَرِّ.', '(5) The object of reason: I did not go out of the house for fear of the heat.', ['خَوْفًا — tells you why, so manṣūb: “out of fear”.']),
      L('(٦) الْمَفْعُولُ مَعَهُ: سَافَرْتُ وَبِلَالًا.', '(6) The object of accompaniment: I travelled with Bilāl.', ['بِلَالًا — after the wāw meaning “with”, so fatḥah. Translate “with Bilāl”, not “and Bilāl travelled”.']),
      L('(٧) الْمَفْعُولُ الْمُطْلَقُ: يَقْرَأُ حَامِدٌ قِرَاءَةً جَيِّدَةً.', '(7) The absolute object: Ḥāmid reads well (literally: reads a good reading).', ['قِرَاءَةً — maṣdar of the same verb, manṣūb; جَيِّدَةً — its adjective.']),
      L('(٨) الْحَالُ: جَدِّي يُصَلِّي قَاعِدًا.', '(8) The ḥāl (state): My grandfather prays sitting.', ['قَاعِدًا — describes his state while praying, so manṣūb.']),
      L('(٩) التَّمْيِيزُ: أَنَا أَكْبَرُ مِنْكَ سِنًّا.', '(9) The tamyīz (specification): I am older than you (literally: bigger than you in age).', ['سِنًّا — explains “bigger in what?”, so manṣūb. أَكْبَرُ — no tanwīn.']),
      L('(١٠) الْمُسْتَثْنَى: حَضَرَ الطُّلَّابُ كُلُّهُمْ إِلَّا حَامِدًا.', '(10) The exception: All the students came except Ḥāmid.', ['حَامِدًا — after إِلَّا in a complete positive sentence, so manṣūb. كُلُّهُمْ — tawkīd, follows الطُّلَّابُ in ḍammah.']),
      L('(١١) الْمُنَادَى: يَا عَبْدَ اللّٰهِ.', '(11) The one called (munādā): O ʿAbdullāh!', ['عَبْدَ — munādā that is muḍāf, so fatḥah. (A single name is “yā Ḥāmidu”, with ḍammah.)']),
    ],
    rule: [
      { heading: 'Manṣūbāt (11)', points: [
        'Ism inna, khabar kāna, mafʿūl bihi, mafʿūl fīhi (ẓarf), mafʿūl li-ajlihi, mafʿūl maʿahu, mafʿūl muṭlaq, ḥāl, tamyīz, mustathnā, munādā.',
        'Tip for translating: mafʿūl li-ajlihi = “out of / for”; mafʿūl maʿahu = “with”; ḥāl = “-ing / while”; tamyīz = “in terms of”.',
      ] },
    ],
    defs: [
      { term: 'Ḥāl', termArabic: 'الْحَالُ', definition: 'Describes the state of the doer or object at the time of the action: يُصَلِّي قَاعِدًا.' },
      { term: 'Tamyīz', termArabic: 'التَّمْيِيزُ', definition: 'Removes vagueness: أَكْبَرُ مِنْكَ سِنًّا — older in age.' },
      { term: 'Mafʿūl li-ajlihi', termArabic: 'الْمَفْعُولُ لِأَجْلِهِ', definition: 'The reason for the action: خَوْفًا مِنَ الْحَرِّ.' },
      { term: 'Mafʿūl maʿahu', termArabic: 'الْمَفْعُولُ مَعَهُ', definition: 'The noun after a wāw meaning “with”: سَافَرْتُ وَبِلَالًا.' },
      { term: 'Mafʿūl muṭlaq', termArabic: 'الْمَفْعُولُ الْمُطْلَقُ', definition: 'The verb’s own maṣdar, for emphasis or to describe it: قِرَاءَةً جَيِّدَةً.' },
    ],
    drill: [4, 5, 7, 8],
    qa: [
      { q: 'مَا إِعْرَابُ «قَاعِدًا» فِي: جَدِّي يُصَلِّي قَاعِدًا؟', a: ['حَالٌ مَنْصُوبٌ، عَلَامَةُ نَصْبِهِ الْفَتْحَةُ.'] },
      { q: 'مَا إِعْرَابُ «سِنًّا» فِي: أَنَا أَكْبَرُ مِنْكَ سِنًّا؟', a: ['تَمْيِيزٌ مَنْصُوبٌ، عَلَامَةُ نَصْبِهِ الْفَتْحَةُ.'] },
    ],
  }),

  build({
    n: 9,
    title: 'The followers (tawābiʿ)',
    titleArabic: 'التَّوَابِعُ',
    topic: T1,
    pageRef: 'pp. 16–17',
    keywords: ['Tawābiʿ (التوابع)', 'Naʿt (النعت)', 'Tawkīd (التوكيد)', 'ʿAṭf (العطف)', 'Badal (البدل)'],
    reading: [
      L('التَّابِعُ هُوَ الِاسْمُ الْمُشَارِكُ لِمَا قَبْلَهُ فِي إِعْرَابِهِ مُطْلَقًا. وَهُوَ عَلَى أَرْبَعَةِ أَنْوَاعٍ: النَّعْتُ، وَالتَّوْكِيدُ، وَالْعَطْفُ، وَالْبَدَلُ.', 'The follower (tābiʿ) is the noun that shares the iʿrāb of the word before it in every case. It is of four kinds: the adjective, the emphasis, the conjunction and the substitute.', [
        'الْمُشَارِكُ — khabar, ḍammah; مُطْلَقًا — “absolutely, in all cases”, manṣūb.',
      ], ['شَارَكَ — to share', 'مُطْلَقًا — in every case']),
      L('(١) النَّعْتُ: أَحَضَرَ الطَّالِبُ الْجَدِيدُ؟ يَطْلُبُ الْمُدِيرُ الطَّالِبَ الْجَدِيدَ. هٰذَا دَفْتَرُ الطَّالِبِ الْجَدِيدِ.', '(1) The adjective: Has the new student come? The director is asking for the new student. This is the new student’s notebook.', ['الْجَدِيدُ / الْجَدِيدَ / الْجَدِيدِ — copies الطَّالِبُ / الطَّالِبَ / الطَّالِبِ each time.']),
      L('(٢) التَّوْكِيدُ: حَضَرَ الطُّلَّابُ كُلُّهُمْ. قَالَ لِي هٰذَا الْمُدِيرُ نَفْسُهُ. سَأَلْتُ الطُّلَّابَ كُلَّهُمْ. سَأَلْتُ الْمُدِيرَ نَفْسَهُ. سَلَّمْتُ عَلَى الطُّلَّابِ كُلِّهِمْ. سَلَّمْتُ عَلَى الْمُدِيرِ نَفْسِهِ.', '(2) Emphasis: All the students came. The director himself told me this. I asked all the students. I asked the director himself. I greeted all the students. I greeted the director himself.', [
        'كُلُّهُمْ / كُلَّهُمْ / كُلِّهِمْ and نَفْسُهُ / نَفْسَهُ / نَفْسِهِ follow the word before them.',
        'After a kasrah the pronoun becomes -him / -hi: kullihim, nafsihi.',
        'قَالَ لِي هٰذَا الْمُدِيرُ — هٰذَا is the object here (“said this to me”), الْمُدِيرُ is the doer.',
      ]),
      L('(٣) الْعَطْفُ: خَرَجَ حَامِدٌ وَصَدِيقُهُ. طَلَبَ الْمُدِيرُ حَامِدًا وَصَدِيقَهُ. أَيْنَ كُتُبُ حَامِدٍ وَصَدِيقِهِ؟', '(3) The conjunction: Ḥāmid and his friend went out. The director asked for Ḥāmid and his friend. Where are the books of Ḥāmid and his friend?', ['صَدِيقُهُ / صَدِيقَهُ / صَدِيقِهِ — follows حَامِدٌ / حَامِدًا / حَامِدٍ.']),
      L('الْعَطْفُ نَوْعَانِ: عَطْفُ النَّسَقِ وَعَطْفُ الْبَيَانِ. عَطْفُ النَّسَقِ نَحْوُ: أُحِبُّ اللّٰهَ وَرَسُولَهُ. أَمَّا عَطْفُ الْبَيَانِ فَيُشْبِهُ الْبَدَلَ، وَسَتَدْرُسُهُ فِي الْمُسْتَقْبَلِ إِنْ شَاءَ اللّٰهُ.', '(Footnote) ʿAṭf is of two kinds: ʿaṭf al-nasaq and ʿaṭf al-bayān. ʿAṭf al-nasaq is like “I love Allah and His Messenger.” ʿAṭf al-bayān resembles the badal, and you will study it later, in shāʾ Allāh.', ['رَسُولَهُ — joined to اللّٰهَ (object), so fatḥah.']),
      L('(٤) الْبَدَلُ: أَنَجَحَ أَخُوكَ هَاشِمٌ؟ أَنَجَحَ هٰذَا الطَّالِبُ؟ أَعْرِفُ أَخَاكَ هَاشِمًا. أَعْرِفُ هٰذَا الطَّالِبَ. أَيْنَ غُرْفَةُ أَخِيكَ هَاشِمٍ؟ أَيْنَ غُرْفَةُ هٰذَا الطَّالِبِ؟', '(4) The substitute: Did your brother Hāshim pass? Did this student pass? I know your brother Hāshim. I know this student. Where is the room of your brother Hāshim? Where is this student’s room?', [
        'هَاشِمٌ / هَاشِمًا / هَاشِمٍ — badal of أَخُوكَ / أَخَاكَ / أَخِيكَ.',
        'After هٰذَا, the noun with al- (الطَّالِبُ / الطَّالِبَ / الطَّالِبِ) is a badal: it shows the iʿrāb that هٰذَا (mabnī) cannot.',
      ]),
    ],
    rule: [
      { heading: 'The four followers', points: [
        'Naʿt (adjective), tawkīd (كُلّ، نَفْس), ʿaṭf (after وَ etc.), badal (هٰذَا الطَّالِبُ، أَخُوكَ هَاشِمٌ).',
        'A follower always takes the same state as the word it follows: rafʿ with rafʿ, naṣb with naṣb, jarr with jarr.',
      ] },
    ],
    defs: [
      { term: 'Tābiʿ', termArabic: 'التَّابِعُ', definition: 'الِاسْمُ الْمُشَارِكُ لِمَا قَبْلَهُ فِي إِعْرَابِهِ مُطْلَقًا.' },
      { term: 'Badal', termArabic: 'الْبَدَلُ', definition: 'A noun standing for the one before it: أَخُوكَ هَاشِمٌ، هٰذَا الطَّالِبُ.' },
    ],
    drill: [1, 2, 5],
    qa: [
      { q: 'مَا التَّابِعُ؟ وَمَا أَنْوَاعُهُ؟', a: ['التَّابِعُ هُوَ الِاسْمُ الْمُشَارِكُ لِمَا قَبْلَهُ فِي إِعْرَابِهِ مُطْلَقًا. وَأَنْوَاعُهُ: النَّعْتُ، وَالتَّوْكِيدُ، وَالْعَطْفُ، وَالْبَدَلُ.'] },
    ],
    rounds: [
      round('t1', [['قَالَ', 'said'], ['لِي', 'to me'], ['هٰذَا', 'this'], ['الْمُدِيرُ نَفْسُهُ', 'the director himself']], 'dacb', ['I said', 'the directors'], 'Verb–object–doer in Arabic; English puts the doer first.'),
    ],
  }),

  build({
    n: 10,
    title: 'Iʿrāb and bināʾ in verbs',
    titleArabic: 'الْإِعْرَابُ وَالْبِنَاءُ — فِي الْأَفْعَالِ',
    topic: T1V,
    pageRef: 'pp. 17–19',
    keywords: ['Muʿrab (المعرب)', 'Mabnī (المبني)', 'al-Afʿāl al-khamsah (الأفعال الخمسة)', 'Fiʿl nāqiṣ (الفعل الناقص)', 'Iʿrāb taqdīrī (الإعراب التقديري)'],
    reading: [
      L('الْفِعْلُ الْمَاضِي وَفِعْلُ الْأَمْرِ مَبْنِيَّانِ. وَالْفِعْلُ الْمُضَارِعُ مُعْرَبٌ (إِلَّا إِذَا اتَّصَلَتْ بِهِ نُونُ النِّسْوَةِ فَيَكُونُ مَبْنِيًّا).', 'The past verb and the imperative are mabnī. The present verb is muʿrab (except when the nūn of the feminine plural is attached to it; then it is mabnī).', [
        'مَبْنِيَّانِ — dual khabar (two things: past and imperative), alif.',
        'مَبْنِيًّا — khabar of يَكُونُ, fatḥah tanwīn.',
      ], ['نُونُ النِّسْوَةِ — the -na of يَكْتُبْنَ']),
      L('أَفْهَمُ هٰذَا الدَّرْسَ (مَرْفُوعٌ). أُرِيدُ أَنْ أَفْهَمَ هٰذَا الدَّرْسَ (مَنْصُوبٌ). لَمْ أَفْهَمْ هٰذَا الدَّرْسَ (مَجْزُومٌ).', 'I understand this lesson (marfūʿ). I want to understand this lesson (manṣūb). I did not understand this lesson (majzūm).', [
        'أَفْهَمُ — no particle, ḍammah. أَنْ → أَفْهَمَ, fatḥah. لَمْ → أَفْهَمْ, sukūn.',
        'لَمْ + present = a past meaning: “I did not understand”.',
      ]),
      L('وَكَذٰلِكَ يُبْنَى الْمُضَارِعُ إِذَا بَاشَرَتْهُ نُونُ التَّوْكِيدِ، نَحْوُ: لَأَشْرَبَنَّ، لَنَشْرَبَنَّ، لَتَشْرَبَنَّ، لَيَشْرَبَنَّ.', '(Footnote) Likewise the present verb is mabnī when the nūn of emphasis is directly attached to it, e.g. “I will surely drink, we will surely drink, you will surely drink, he will surely drink.”', ['The bāʾ stays on fatḥah before -anna: mabnī ʿalā al-fatḥ.']),
      L('عَلَامَاتُ الْإِعْرَابِ فِي الْمُضَارِعِ ثَلَاثٌ: الضَّمَّةُ وَهِيَ عَلَامَةُ الرَّفْعِ، الْفَتْحَةُ وَهِيَ عَلَامَةُ النَّصْبِ، السُّكُونُ وَهِيَ عَلَامَةُ الْجَزْمِ.', 'The signs of iʿrāb in the present verb are three: the ḍammah, the sign of rafʿ; the fatḥah, the sign of naṣb; the sukūn, the sign of jazm.', ['Verbs have jazm instead of jarr; nouns have jarr instead of jazm.']),
      L('١- الْأَفْعَالُ الْخَمْسَةُ: عَلَامَةُ الرَّفْعِ فِيهَا ثُبُوتُ النُّونِ، وَعَلَامَةُ النَّصْبِ وَالْجَزْمِ حَذْفُ النُّونِ، نَحْوُ: أَتُرِيدُونَ أَنْ تَذْهَبُوا؟ أَلَمْ تَذْهَبِي إِلَى الْمَدْرَسَةِ يَا مَرْيَمُ؟', '1. The five verbs: their sign of rafʿ is keeping the nūn; their sign of naṣb and jazm is dropping the nūn, e.g. “Do you want to go?” “Didn’t you go to school, Maryam?”', [
        'تُرِيدُونَ — nūn kept: marfūʿ. تَذْهَبُوا — after أَنْ: nūn dropped (the alif after the wāw is only written, not read). تَذْهَبِي — after لَمْ: nūn dropped.',
        'يَا مَرْيَمُ — a single name called: ḍammah, no tanwīn.',
      ], ['الْأَفْعَالُ الْخَمْسَةُ — يَفْعَلَانِ، تَفْعَلَانِ، يَفْعَلُونَ، تَفْعَلُونَ، تَفْعَلِينَ']),
      L('٢- الْفِعْلُ النَّاقِصُ: عَلَامَةُ الْجَزْمِ فِيهِ حَذْفُ آخِرِهِ، نَحْوُ: لَمْ يَمْشِ، لَمْ يَدْعُ، لَمْ يَنْسَ.', '2. The defective verb: its sign of jazm is dropping its last letter, e.g. “he did not walk, did not call, did not forget”.', [
        'يَمْشِي → لَمْ يَمْشِ (keep the kasrah); يَدْعُو → لَمْ يَدْعُ (keep the ḍammah); يَنْسَى → لَمْ يَنْسَ (keep the fatḥah).',
      ], ['فِعْلٌ نَاقِصٌ — a verb ending in a weak letter (و، ي، ى)']),
      L('الْإِعْرَابُ التَّقْدِيرِيُّ: تُقَدَّرُ: ١- عَلَامَةُ الرَّفْعِ فِي الْفِعْلِ النَّاقِصِ، نَحْوُ: يَمْشِي، يَدْعُو، يَنْسَى.', 'Implied iʿrāb: these are implied: 1. the sign of rafʿ in the defective verb, e.g. yamshī, yadʿū, yansā.', ['The ḍammah is too heavy on the long vowel, so it is implied.']),
      L('٢- عَلَامَةُ النَّصْبِ فِي الْفِعْلِ النَّاقِصِ الْمَفْتُوحِ الْعَيْنِ، نَحْوُ: لَنْ أَنْسَى.', '2. The sign of naṣb in the defective verb whose middle letter has fatḥah, e.g. “I will not forget.”', ['لَنْ أَنْسَى — the fatḥah cannot show on the alif. But it does show on yāʾ and wāw: لَنْ يَمْشِيَ، لَنْ يَدْعُوَ.']),
      L('٣- عَلَامَةُ الْجَزْمِ فِي الْفِعْلِ الْمُضَعَّفِ، نَحْوُ: لَمْ أَحُجَّ، فَعَلَامَةُ جَزْمِهِ سُكُونٌ مُقَدَّرٌ.', '3. The sign of jazm in the doubled verb, e.g. “I did not perform ḥajj”: its sign of jazm is an implied sukūn.', ['أَحُجَّ — it should be sukūn, but two sukūns would meet (أَحْجُجْ), so the doubled letter takes a fatḥah and the sukūn is implied.'], ['فِعْلٌ مُضَعَّفٌ — a verb whose last two root letters are the same (حَجَّ)']),
    ],
    rule: [
      { heading: 'Verbs', points: [
        'Māḍī and amr: mabnī. Muḍāriʿ: muʿrab, unless it has nūn al-niswah (mabnī ʿalā al-sukūn) or a directly attached nūn al-tawkīd (mabnī ʿalā al-fatḥ).',
        'Original signs: ḍammah (rafʿ), fatḥah (naṣb), sukūn (jazm).',
        'Five verbs: rafʿ = nūn kept; naṣb and jazm = nūn dropped.',
        'Defective verb: jazm = last letter dropped.',
        'Implied: rafʿ of every defective verb; naṣb of a defective verb ending in alif (لَنْ أَنْسَى); jazm of a doubled verb (لَمْ أَحُجَّ).',
      ] },
    ],
    defs: [
      { term: 'al-Afʿāl al-khamsah', termArabic: 'الْأَفْعَالُ الْخَمْسَةُ', definition: 'Present verbs ending in -āni, -ūna, -īna: rafʿ by keeping the nūn, naṣb and jazm by dropping it.' },
      { term: 'Fiʿl nāqiṣ', termArabic: 'الْفِعْلُ النَّاقِصُ', definition: 'A verb ending in a weak letter: يَمْشِي، يَدْعُو، يَنْسَى.' },
      { term: 'Fiʿl muḍaʿʿaf', termArabic: 'الْفِعْلُ الْمُضَعَّفُ', definition: 'A doubled verb: حَجَّ، مَدَّ، رَدَّ.' },
    ],
    drill: [1, 4, 5, 8],
    qa: [
      { q: 'مَا عَلَامَةُ الْجَزْمِ فِي «لَمْ يَدْعُ»؟', a: ['حَذْفُ حَرْفِ الْعِلَّةِ (الْوَاوِ) لِأَنَّهُ فِعْلٌ نَاقِصٌ.'] },
      { q: 'لِمَاذَا تُقَدَّرُ عَلَامَةُ الْجَزْمِ فِي «لَمْ أَحُجَّ»؟', a: ['لِأَنَّهُ فِعْلٌ مُضَعَّفٌ؛ حُرِّكَ آخِرُهُ بِالْفَتْحِ لِلتَّخَلُّصِ مِنَ الْتِقَاءِ السَّاكِنَيْنِ، فَعَلَامَةُ جَزْمِهِ سُكُونٌ مُقَدَّرٌ.'] },
    ],
  }),

  build({
    n: 11,
    title: 'Exercises 1–7 on verbs',
    titleArabic: 'تَمَارِينُ عَلَى الْأَفْعَالِ (١–٧)',
    topic: T1V,
    pageRef: 'p. 19',
    keywords: ['al-Afʿāl al-khamsah (الأفعال الخمسة)', 'Fiʿl nāqiṣ (الفعل الناقص)'],
    reading: [
      L('(١) عَيِّنِ الْمُعْرَبَ مِنَ الْمَبْنِيِّ فِيمَا يَأْتِي: دَخَلَ، اجْلِسْ، يَذْهَبُ، تَفْهَمْنَ، يَخْرُجُونَ، تَشْرَبِينَ، يَكْتُبْنَ.', '(1) Pick out the muʿrab from the mabnī in the following: he entered, sit!, he goes, you (f. pl.) understand, they go out, you (f.) drink, they (f.) write.', [
        'Mabnī: دَخَلَ (past)، اجْلِسْ (imperative)، تَفْهَمْنَ، يَكْتُبْنَ (nūn al-niswah).',
        'Muʿrab: يَذْهَبُ، يَخْرُجُونَ، تَشْرَبِينَ.',
        'Do not confuse تَفْهَمْنَ (-na, fem. plural, mabnī) with تَشْرَبِينَ (-īna, one woman, muʿrab).',
      ]),
      L('(٢) مَا عَلَامَاتُ الْإِعْرَابِ الْأَصْلِيَّةُ فِي الْمُضَارِعِ؟', '(2) What are the original signs of iʿrāb in the present verb?', ['Answer: الضَّمَّةُ لِلرَّفْعِ، وَالْفَتْحَةُ لِلنَّصْبِ، وَالسُّكُونُ لِلْجَزْمِ.']),
      L('(٣) مَا عَلَامَاتُ الْإِعْرَابِ الْفَرْعِيَّةُ فِي الْأَفْعَالِ الْخَمْسَةِ؟', '(3) What are the secondary signs in the five verbs?', ['Answer: ثُبُوتُ النُّونِ فِي الرَّفْعِ، وَحَذْفُهَا فِي النَّصْبِ وَالْجَزْمِ.']),
      L('(٤) مَا عَلَامَةُ الْجَزْمِ الْفَرْعِيَّةُ فِي الْفِعْلِ النَّاقِصِ؟', '(4) What is the secondary sign of jazm in the defective verb?', ['Answer: حَذْفُ آخِرِهِ، نَحْوُ: لَمْ يَمْشِ.']),
      L('(٥) مَا عَلَامَةُ الرَّفْعِ فِي الْفِعْلِ النَّاقِصِ؟', '(5) What is the sign of rafʿ in the defective verb?', ['Answer: ضَمَّةٌ مُقَدَّرَةٌ، نَحْوُ: يَدْعُو.']),
      L('(٦) مَا عَلَامَةُ النَّصْبِ فِي الْفِعْلِ النَّاقِصِ الْمَفْتُوحِ الْعَيْنِ؟', '(6) What is the sign of naṣb in the defective verb with fatḥah on its middle letter?', ['Answer: فَتْحَةٌ مُقَدَّرَةٌ، نَحْوُ: لَنْ أَنْسَى.']),
      L('(٧) مَا عَلَامَةُ الْجَزْمِ فِي الْفِعْلِ الْمُضَعَّفِ؟', '(7) What is the sign of jazm in the doubled verb?', ['Answer: سُكُونٌ مُقَدَّرٌ، نَحْوُ: لَمْ أَحُجَّ.']),
    ],
    rule: [
      { heading: 'Spot the nūn', points: [
        '-na after sukūn (يَكْتُبْنَ) = nūn al-niswah → mabnī.',
        '-ūna / -īna / -āni = five verbs → muʿrab, nūn drops after أَنْ، لَنْ، لَمْ، لَا (prohibition).',
      ] },
    ],
    drill: [0],
    qa: [
      { q: 'لِمَاذَا «يَكْتُبْنَ» مَبْنِيٌّ وَ«تَشْرَبِينَ» مُعْرَبٌ؟', a: ['«يَكْتُبْنَ» اتَّصَلَتْ بِهِ نُونُ النِّسْوَةِ فَهُوَ مَبْنِيٌّ عَلَى السُّكُونِ، وَ«تَشْرَبِينَ» مِنَ الْأَفْعَالِ الْخَمْسَةِ، مَرْفُوعٌ بِثُبُوتِ النُّونِ.'] },
      { q: 'مَا عَلَامَاتُ الْإِعْرَابِ الْفَرْعِيَّةُ فِي الْأَفْعَالِ الْخَمْسَةِ؟', a: ['ثُبُوتُ النُّونِ فِي الرَّفْعِ، وَحَذْفُ النُّونِ فِي النَّصْبِ وَالْجَزْمِ.'] },
      { q: 'مَا عَلَامَةُ الْجَزْمِ فِي الْفِعْلِ الْمُضَعَّفِ؟', a: ['سُكُونٌ مُقَدَّرٌ، نَحْوُ: لَمْ أَحُجَّ.'] },
    ],
  }),
];
