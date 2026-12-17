/* ==========================================================================
   Imdād al-Ṣarf — Lessons 7–9 (pp. 203–213), oral exam
   --------------------------------------------------------------------------
   Lesson 7: Khawāṣṣ al-abwāb (what each bāb adds to the meaning)
   Lesson 8: Awzān al-maṣdar (measures of the maṣdar)
   Lesson 9: Ism al-taṣghīr (the diminutive)
   Every example is fully voweled, with the bāb it belongs to and how to
   pronounce it. Ids are stable: entries `sarf-{n}`, prompts `s{n}-p{k}`.
   ========================================================================== */

import type { Entry } from './schema';
import type { GlossaryGroup } from './glossary';
import { build, L, round } from './madinah3-build';

const K = { kitab: 'sarf', idp: 's' } as const;
const S7 = 'Lesson 7 · Khawāṣṣ';
const S8 = 'Lesson 8 · Maṣdar';
const S9 = 'Lesson 9 · Taṣghīr';
const T7 = 'Lesson 7 · Khawāṣṣ al-abwāb';
const T8 = 'Lesson 8 · Awzān al-maṣdar';
const T9 = 'Lesson 9 · Ism al-taṣghīr';

const WASL = 'Hamzat waṣl: said “i-” only at the very start; after فَ / وَ it drops — join straight on.';

export const SARF_ENTRIES: Entry[] = [
  /* ---------------- Lesson 7: Khawāṣṣ al-abwāb ---------------- */
  build({
    ...K, section: S7, n: 1,
    title: '1. Taʿdiyah — making a verb transitive',
    titleArabic: 'خَوَاصُّ الْأَبْوَابِ — (١) التَّعْدِيَةُ',
    topic: T7, pageRef: 'p. 203',
    keywords: ['Khawāṣṣ al-abwāb (خواص الأبواب)', 'Taʿdiyah (التعدية)'],
    reading: [
      L('خَوَاصُّ الْأَبْوَابِ', 'The characteristics of the abwāb (verb forms).', ['خَوَاصُّ — plural of خَاصَّةٌ: a special meaning a bāb gives. Doubled ṣād: “khawāṣṣu”.', 'الْأَبْوَابِ — plural of بَابٌ, muḍāf ilayh (kasrah).']),
      L('لِكُلِّ بَابٍ خَوَاصُّ كَثِيرَةٌ تُفْهَمُ مِنْ سِيَاقِ الْكَلَامِ، وَهٰذِهِ أَشْهَرُهَا.', 'Each bāb has many special meanings, understood from the context of the sentence; these are the best-known.', ['خَوَاصُّ — mubtadaʾ placed after لِكُلِّ بَابٍ; no tanwīn (mafāʿil pattern).'], ['سِيَاقٌ — context']),
      L('(١) التَّعْدِيَةُ: أَنْ يُجْعَلَ الْفِعْلُ اللَّازِمُ مُتَعَدِّيًا، أَوْ يُزَادَ فِي الْمُتَعَدِّي مَفْعُولٌ آخَرُ.', '(1) Taʿdiyah: making an intransitive verb transitive, or adding another object to a transitive verb.', ['مُتَعَدِّيًا — second object of يُجْعَلَ, fatḥah tanwīn. مَفْعُولٌ — nāʾib fāʿil of يُزَادَ.'], ['لَازِمٌ — intransitive (takes no object)', 'مُتَعَدٍّ — transitive (takes an object)']),
      L('تُوجَدُ كَثِيرًا فِي بَابِ الْإِفْعَالِ وَبَابِ التَّفْعِيلِ.', 'It is found a lot in bāb al-ifʿāl and bāb al-tafʿīl.'),
      L('كَرُمَ ← أَكْرَمَ (إِفْعَالٌ) وَكَرَّمَ (تَفْعِيلٌ)', 'karuma (he was noble) → akrama and karrama (he honoured / respected)', [
        'كَرُمَ — lāzim: “كَرُمَ زَيْدٌ” (Zayd was noble), no object.',
        'أَكْرَمَ — bāb ifʿāl: hamzat qaṭʿ with fatḥah, always pronounced: “akrama”.',
        'كَرَّمَ — bāb tafʿīl: shaddah on the middle letter: “karrama”.',
      ]),
      L('كَرُمَ زَيْدٌ ← أَكْرَمْتُ زَيْدًا', 'Zayd was noble → I honoured Zayd. (extra example)', ['زَيْدٌ — fāʿil (ḍammah) of the lāzim verb; زَيْدًا — mafʿūl bihi (fatḥah) once the verb becomes mutaʿaddī.']),
      L('خَرَجَ الطَّالِبُ ← أَخْرَجْتُ الطَّالِبَ', 'The student went out → I took the student out. (extra example)'),
      L('لَبِسَ الْوَلَدُ الثَّوْبَ ← أَلْبَسْتُ الْوَلَدَ الثَّوْبَ', 'The boy put on the garment → I dressed the boy in the garment — now two objects. (extra example)', ['الْوَلَدَ — first object; الثَّوْبَ — second object.']),
    ],
    rule: [{ heading: 'Taʿdiyah', points: ['Lāzim → mutaʿaddī, or one object → two objects.', 'Mainly bāb ifʿāl (أَفْعَلَ – إِفْعَالٌ) and bāb tafʿīl (فَعَّلَ – تَفْعِيلٌ).', 'Book example: كَرُمَ → أَكْرَمَ / كَرَّمَ “he honoured”.'] }],
    defs: [
      { term: 'Khāṣṣah', termArabic: 'الْخَاصَّةُ ج الْخَوَاصُّ', definition: 'A special meaning a bāb adds to the root, understood from context.' },
      { term: 'Taʿdiyah', termArabic: 'التَّعْدِيَةُ', definition: 'Making a lāzim verb mutaʿaddī, or giving a mutaʿaddī verb another object. Mostly ifʿāl and tafʿīl: كَرُمَ → أَكْرَمَ، كَرَّمَ.' },
      { term: 'Lāzim / Mutaʿaddī', termArabic: 'اللَّازِمُ / الْمُتَعَدِّي', definition: 'Intransitive (no object) / transitive (takes an object).' },
    ],
    drill: [2, 4, 5, 7],
    qa: [{ q: 'What is taʿdiyah, and in which abwāb is it found? Give the book’s example.', a: ['Making an intransitive verb transitive, or adding another object to a transitive verb.', 'Found a lot in bāb al-ifʿāl and bāb al-tafʿīl: كَرُمَ → أَكْرَمَ / كَرَّمَ (he honoured).'] }],
  }),

  build({
    ...K, section: S7, n: 2,
    title: '2. Mushārakah — two doing it together',
    titleArabic: '(٢) الْمُشَارَكَةُ',
    topic: T7, pageRef: 'p. 203',
    keywords: ['Mushārakah (المشاركة)'],
    reading: [
      L('(٢) الْمُشَارَكَةُ: أَنْ يَشْتَرِكَ اثْنَانِ فِي الْفِعْلِ.', '(2) Mushārakah (partnership): two people doing the action together.', ['اثْنَانِ — fāʿil, dual with alif. Hamzat waṣl: “yashtarika-thnāni”.']),
      L('تُوجَدُ كَثِيرًا فِي بَابِ الْمُفَاعَلَةِ وَبَابِ التَّفَاعُلِ.', 'It is often found in bāb al-mufāʿalah and bāb al-tafāʿul.'),
      L('خَاصَمَ (مُفَاعَلَةٌ) — تَخَاصَمَ (تَفَاعُلٌ)', 'khāṣama — takhāṣama: to quarrel / fight with each other', ['خَاصَمَ — long ā after the first letter: “khāṣama”.', 'تَخَاصَمَ — تَ + long ā: “takhāṣama”.']),
      L('خَاصَمَ زَيْدٌ عَمْرًا.', 'Zayd quarrelled with ʿAmr. (extra example)', ['Mufāʿalah: in the wording one is fāʿil (زَيْدٌ) and the other mafʿūl (عَمْرًا), but both take part.']),
      L('تَخَاصَمَ زَيْدٌ وَعَمْرٌو.', 'Zayd and ʿAmr quarrelled with each other. (extra example)', ['Tafāʿul: both are fāʿil (ḍammah) — no object. عَمْرٌو: the wāw is silent (“ʿamrun”).']),
    ],
    rule: [{ heading: 'Mushārakah', points: ['Two (or more) share the action.', 'Bāb mufāʿalah (فَاعَلَ): one is fāʿil, the other mafʿūl in wording.', 'Bāb tafāʿul (تَفَاعَلَ): both are fāʿil, so it is usually lāzim.'] }],
    defs: [{ term: 'Mushārakah', termArabic: 'الْمُشَارَكَةُ', definition: 'Two people doing the action together. Mufāʿalah and tafāʿul: خَاصَمَ، تَخَاصَمَ.' }],
    drill: [0, 2, 3, 4],
    qa: [{ q: 'What is the difference between خَاصَمَ زَيْدٌ عَمْرًا and تَخَاصَمَ زَيْدٌ وَعَمْرٌو?', a: ['Both mean mushārakah. In mufāʿalah one is fāʿil and the other mafʿūl in the wording; in tafāʿul both are fāʿil.'] }],
    rounds: [round('t1', [['تَخَاصَمَ', 'quarrelled with each other'], ['زَيْدٌ وَعَمْرٌو', 'Zayd and ʿAmr']], 'ba', ['quarrelled with him', 'Zayd’s ʿAmr'], 'Tafāʿul: both are doers — “with each other”.')],
  }),

  build({
    ...K, section: S7, n: 3,
    title: '3. Muṭāwaʿah — accepting the effect',
    titleArabic: '(٣) الْمُطَاوَعَةُ',
    topic: T7, pageRef: 'pp. 203–205',
    keywords: ['Muṭāwaʿah (المطاوعة)'],
    reading: [
      L('(٣) الْمُطَاوَعَةُ: قَبُولُ أَثَرِ الْفَاعِلِ.', '(3) Muṭāwaʿah (compliance): taking on the effect of the doer’s action.', ['قَبُولُ — khabar; أَثَرِ — muḍāf ilayh.'], ['أَثَرٌ — effect']),
      L('تُوجَدُ فِي: التَّفَعْلُلِ، وَالِانْفِعَالِ، وَالِافْتِعَالِ، وَالِافْعِنْلَالِ، وَالِافْعِلَّالِ، وَالتَّفَعُّلِ.', 'It is found in tafaʿlul, infiʿāl, iftiʿāl, ifʿinlāl, ifʿillāl and tafaʿʿul.', ['وَالِانْفِعَالِ — read “wa-l-infiʿāli”: the hamzat waṣl drops and the lām takes a kasrah.']),
      L('(١) قَطَّعَ الْخَشَبَ فَتَقَطَّعَ.', '(1) He cut the wood (into pieces), so it got cut into pieces.', ['قَطَّعَ — tafʿīl (doer acts); تَقَطَّعَ — tafaʿʿul (the wood accepts it).', 'الْخَشَبَ — object, fatḥah.'], ['خَشَبٌ — wood']),
      L('(٢) جَمَعْتُ الْقَوْمَ فَاجْتَمَعُوا.', '(2) I gathered the people, so they gathered.', ['اجْتَمَعُوا — iftiʿāl. ' + WASL + ' → “fajtamaʿū”.', 'الْقَوْمَ — object, fatḥah.'], ['قَوْمٌ — people, a people']),
      L('(٣) كَسَرْتُ الْخَشَبَ فَانْكَسَرَ.', '(3) I broke the wood, so it broke.', ['انْكَسَرَ — infiʿāl: “fankasara”.']),
      L('(٤) سَرْوَلْتُهُ فَتَسَرْوَلَ.', '(4) I dressed him in trousers, so he put them on.', ['سَرْوَلَ — four-letter verb (faʿlala); تَسَرْوَلَ — tafaʿlul.'], ['سِرْوَالٌ — trousers, pyjama-trousers']),
      L('(٥) حَرْجَمْتُ الْقَوْمَ فَاحْرَنْجَمُوا.', '(5) I gathered the people, so they gathered.', ['احْرَنْجَمُوا — ifʿinlāl (extra nūn after the rāʾ): “faḥranjamū”.']),
      L('(٦) طَمْأَنْتُهُ فَاطْمَأَنَّ.', '(6) I put him at ease, so he was at ease (satisfied).', ['اطْمَأَنَّ — ifʿillāl: doubled last letter: “faṭmaʾanna”.']),
    ],
    rule: [{ heading: 'Muṭāwaʿah', points: ['Pattern: [doer acts] + فَ + [the object accepts it].', 'The second verb is lāzim: its doer is the first verb’s object.', 'Pairs: قَطَّعَ/تَقَطَّعَ · جَمَعَ/اجْتَمَعَ · كَسَرَ/انْكَسَرَ · سَرْوَلَ/تَسَرْوَلَ · حَرْجَمَ/احْرَنْجَمَ · طَمْأَنَ/اطْمَأَنَّ.'] }],
    defs: [{ term: 'Muṭāwaʿah', termArabic: 'الْمُطَاوَعَةُ', definition: 'The object accepting the effect of the doer’s action: كَسَرْتُهُ فَانْكَسَرَ. Tafaʿʿul, infiʿāl, iftiʿāl, tafaʿlul, ifʿinlāl, ifʿillāl.' }],
    drill: [2, 3, 4, 7],
    qa: [{ q: 'Define muṭāwaʿah and give three examples from the book.', a: ['Taking the effect of the doer’s action.', 'قَطَّعَ الْخَشَبَ فَتَقَطَّعَ · جَمَعْتُ الْقَوْمَ فَاجْتَمَعُوا · كَسَرْتُ الْخَشَبَ فَانْكَسَرَ.'] }],
    rounds: [round('t1', [['كَسَرْتُ', 'I broke'], ['الْخَشَبَ', 'the wood'], ['فَانْكَسَرَ', 'so it broke']], 'abc', ['and I broke it', 'the woods'], 'The فَ joins cause and result: “so it …”.')],
  }),

  build({
    ...K, section: S7, n: 4,
    title: '4. Mubālaghah — intensity',
    titleArabic: '(٤) الْمُبَالَغَةُ',
    topic: T7, pageRef: 'p. 205',
    keywords: ['Mubālaghah (المبالغة)'],
    reading: [
      L('(٤) الْمُبَالَغَةُ: الزِّيَادَةُ فِي الْكَمِّيَّةِ أَوِ الْكَيْفِيَّةِ.', '(4) Mubālaghah (exaggeration / intensity): increase in quantity or quality.', ['أَوِ — kasrah to join with al-: “awi l-kayfiyyati”.'], ['كَمِّيَّةٌ — quantity', 'كَيْفِيَّةٌ — quality']),
      L('تُوجَدُ فِي: الْإِفْعَالِ، وَالتَّفْعِيلِ، وَالِافْعِيعَالِ، وَالِافْعِوَّالِ.', 'It is found in ifʿāl, tafʿīl, ifʿīʿāl and ifʿiwwāl.'),
      L('(١) أَسْفَرَ الْوَجْهُ.', '(1) The face shone brightly.', ['أَسْفَرَ — ifʿāl (hamzat qaṭʿ). الْوَجْهُ — fāʿil, ḍammah.']),
      L('(٢) حَمَّدَ', '(2) He praised again and again.', ['حَمَّدَ — tafʿīl: the shaddah adds “a lot / again and again” (ḥamida = praised).']),
      L('(٣) اِجْلَوَّذَ', '(3) He sprinted / walked very fast.', ['ifʿiwwāl: wāw with shaddah — “ijlawwadha”.']),
      L('(٤) اِخْشَوْشَنَ', '(4) He became very hard / rough.', ['ifʿīʿāl: the middle root letter is repeated around a wāw — “ikhshawshana” (from خَشُنَ).']),
    ],
    rule: [{ heading: 'Mubālaghah', points: ['Extra letters → extra meaning (“very”, “a lot”).', 'ifʿāl أَسْفَرَ · tafʿīl حَمَّدَ · ifʿiwwāl اجْلَوَّذَ · ifʿīʿāl اخْشَوْشَنَ.'] }],
    defs: [{ term: 'Mubālaghah', termArabic: 'الْمُبَالَغَةُ', definition: 'Intensifying the meaning in quantity or quality. Ifʿāl, tafʿīl, ifʿīʿāl, ifʿiwwāl: حَمَّدَ، اخْشَوْشَنَ.' }],
    drill: [0, 2, 3, 5],
    qa: [{ q: 'Which khāṣṣah is in اِخْشَوْشَنَ, and what is its bāb?', a: ['Mubālaghah — “he became very rough”. Bāb ifʿīʿāl (اِفْعَوْعَلَ).'] }],
  }),

  build({
    ...K, section: S7, n: 5,
    title: '5. Ṭalab — asking for something',
    titleArabic: '(٥) الطَّلَبُ',
    topic: T7, pageRef: 'p. 205',
    keywords: ['Ṭalab (الطلب)'],
    reading: [
      L('(٥) الطَّلَبُ: تُوجَدُ هٰذِهِ الْخَاصَّةُ فِي الِاسْتِفْعَالِ وَالتَّفَعُّلِ.', '(5) Ṭalab (asking / demanding): this characteristic is found in istifʿāl and tafaʿʿul.'),
      L('(١) اِسْتَغْفَرَ', '(1) He asked for forgiveness.', ['istifʿāl: اسْتَـ + غَفَرَ = “asked for” forgiveness. Hamzat waṣl: “istaghfara”.']),
      L('(٢) تَعَجَّلَ الشَّيْءَ', '(2) He wanted the thing quickly (demanded it speedily).', ['تَعَجَّلَ — tafaʿʿul. الشَّيْءَ — object, fatḥah: “ash-shayʾa”.']),
      L('اِسْتَخْرَجَ، اِسْتَفْهَمَ، اِسْتَعَانَ', 'He sought to bring out, asked to understand, sought help. (extra examples)'),
    ],
    rule: [{ heading: 'Ṭalab', points: ['Istifʿāl: اسْتَغْفَرَ “asked for forgiveness”. Tafaʿʿul: تَعَجَّلَ “wanted it fast”.'] }],
    defs: [{ term: 'Ṭalab', termArabic: 'الطَّلَبُ', definition: 'Asking for the root meaning. Istifʿāl and tafaʿʿul: اسْتَغْفَرَ، تَعَجَّلَ.' }],
    drill: [0, 1, 2],
    qa: [{ q: 'What does اِسْتَغْفَرَ mean, and which khāṣṣah does it show?', a: ['“He asked for forgiveness” — ṭalab, bāb istifʿāl.'] }],
  }),

  build({
    ...K, section: S7, n: 6,
    title: '6. Luzūm — always or mostly intransitive',
    titleArabic: '(٦) اللُّزُومُ',
    topic: T7, pageRef: 'p. 205',
    keywords: ['Luzūm (اللزوم)'],
    reading: [
      L('(٦) اللُّزُومُ: أَنْ يَكُونَ الْفِعْلُ لَازِمًا.', '(6) Luzūm: the verb being intransitive.', ['لَازِمًا — khabar of يَكُونَ, fatḥah.']),
      L('دَائِمًا لَازِمَةٌ: الِافْعِنْلَالُ، الِافْعِيلَالُ، الِافْعِلَالُ، الِانْفِعَالُ، كَرُمَ يَكْرُمُ، الِافْعِلَّالُ.', 'Always intransitive: ifʿinlāl, ifʿīlāl, ifʿilāl, infiʿāl, karuma yakrumu, and ifʿillāl.'),
      L('غَالِبًا لَازِمَةٌ: الِافْعِيعَالُ، سَمِعَ يَسْمَعُ، الِافْعِوَّالُ.', 'Mostly intransitive: ifʿīʿāl, samiʿa yasmaʿu, and ifʿiwwāl.'),
      L('(١) كَرُمَ (٢) اِنْفَطَرَ (٣) اِحْمَرَّ', '(1) He became noble. (2) It split. (3) He became red.', ['كَرُمَ — ḍammah on the rāʾ (karuma). انْفَطَرَ — infiʿāl. احْمَرَّ — ifʿilāl, colours: doubled last letter.']),
      L('(٤) اِدْهَامَّ (٥) اِحْرَنْجَمَ (٦) اِقْشَعَرَّ', '(4) It became (very) black. (5) He / they gathered. (6) He shivered.', ['ادْهَامَّ — ifʿīlāl: long ā + doubled mīm. احْرَنْجَمَ — ifʿinlāl. اقْشَعَرَّ — ifʿillāl.']),
      L('(٧) فَرِحَ (٨) اِخْشَوْشَنَ (٩) اِجْلَوَّذَ', '(7) He became happy. (8) He became rough. (9) He walked fast.', ['فَرِحَ — bāb samiʿa (kasrah on the middle letter). اخْشَوْشَنَ — ifʿīʿāl. اجْلَوَّذَ — ifʿiwwāl.']),
    ],
    rule: [{ heading: 'Luzūm', points: ['ALWAYS lāzim: ifʿinlāl, ifʿīlāl, ifʿilāl, infiʿāl, كَرُمَ يَكْرُمُ, ifʿillāl.', 'MOSTLY lāzim: ifʿīʿāl, سَمِعَ يَسْمَعُ, ifʿiwwāl.'] }],
    defs: [{ term: 'Luzūm', termArabic: 'اللُّزُومُ', definition: 'The bāb being intransitive. Always: ifʿinlāl, ifʿīlāl, ifʿilāl, infiʿāl, karuma, ifʿillāl. Mostly: ifʿīʿāl, samiʿa, ifʿiwwāl.' }],
    drill: [1, 3, 4, 5],
    qa: [{ q: 'Name the abwāb that are always lāzim.', a: ['Ifʿinlāl, ifʿīlāl, ifʿilāl, infiʿāl, karuma yakrumu and ifʿillāl.'] }],
  }),

  /* ---------------- Lesson 8: Awzān al-maṣdar ---------------- */
  build({
    ...K, section: S8, n: 7,
    title: 'Maṣdar measures of the simple three-letter verb',
    titleArabic: 'أَوْزَانُ الْمَصْدَرِ — الثُّلَاثِيُّ الْمُجَرَّدُ',
    topic: T8, pageRef: 'p. 207',
    keywords: ['Maṣdar (المصدر)'],
    reading: [
      L('الْمَصْدَرُ اسْمٌ هُوَ أَصْلُ الْأَفْعَالِ وَالْمُشْتَقَّاتِ.', 'The maṣdar is a noun that is the root of the verbs and the derived nouns.', undefined, ['مُشْتَقٌّ ج مُشْتَقَّاتٌ — derived word']),
      L('مَصَادِرُ الثُّلَاثِيِّ الْمُجَرَّدِ لَيْسَ لَهَا قَاعِدَةٌ، فَنَذْكُرُ أَشْهَرَ أَوْزَانِهَا:', 'The maṣdars of the simple three-letter verb have no fixed rule, so we mention their most common measures:', ['مَصَادِرُ — mubtadaʾ, no tanwīn (mafāʿil). أَشْهَرَ — object, no tanwīn (afʿal).']),
      L('فَعْلٌ: قَتْلٌ — فِعْلٌ: عِلْمٌ — فُعْلٌ: شُرْبٌ', 'faʿl: qatl (killing) — fiʿl: ʿilm (knowledge) — fuʿl: shurb (drinking)', ['Same letters, the first vowel changes: fatḥah / kasrah / ḍammah, then sukūn.']),
      L('فَعْلَةٌ: رَحْمَةٌ — فِعْلَةٌ: خِدْمَةٌ — فُعْلَةٌ: قُدْرَةٌ', 'faʿlah: raḥmah (mercy) — fiʿlah: khidmah (service) — fuʿlah: qudrah (power)'),
      L('فَعْلَى: دَعْوَى — فِعْلَى: ذِكْرَى — فُعْلَى: بُشْرَى', 'faʿlā: daʿwā (claim) — fiʿlā: dhikrā (reminder) — fuʿlā: bushrā (good news)', ['Ending in alif maqṣūrah: no tanwīn — “daʿwā, dhikrā, bushrā”.']),
      L('فَعَلَانٌ: طَيَرَانٌ — فِعْلَانٌ: حِرْمَانٌ — فُعْلَانٌ: غُفْرَانٌ', 'faʿalān: ṭayarān (flying) — fiʿlān: ḥirmān (deprivation) — fuʿlān: ghufrān (forgiveness)', ['طَيَرَانٌ — fatḥah on the yāʾ too: “ṭayarānun”.']),
      L('فَعَلٌ: طَلَبٌ — فِعَلٌ: صِغَرٌ — فُعَلٌ: هُدًى', 'faʿal: ṭalab (seeking) — fiʿal: ṣighar (smallness) — fuʿal: hudā (guidance)', ['هُدًى — maqṣūr: “hudan”, the alif is not pronounced long with tanwīn.']),
      L('فَعَالٌ: ذَهَابٌ — فِعَالٌ: إِبَاءٌ — فُعَالٌ: سُؤَالٌ', 'faʿāl: dhahāb (going) — fiʿāl: ibāʾ (refusal) — fuʿāl: suʾāl (question)'),
      L('فَعَالَةٌ: زَهَادَةٌ — فِعَالَةٌ: دِرَايَةٌ — فُعَالَةٌ: بُغَايَةٌ', 'faʿālah: zahādah (abstinence) — fiʿālah: dirāyah (knowing) — fuʿālah: bughāyah (seeking)'),
    ],
    rule: [{ heading: 'Remember the sets of three', points: ['Each line is one shape with fatḥah / kasrah / ḍammah on the first letter.', 'فَعْل · فَعْلَة · فَعْلَى · فَعَلَان · فَعَل · فَعَال · فَعَالَة — 21 measures, all samāʿī (learned by hearing).'] }],
    defs: [
      { term: 'Maṣdar', termArabic: 'الْمَصْدَرُ', definition: 'A noun that is the root (origin) of the verbs and derived nouns; the thulāthī mujarrad maṣdar has no fixed rule.' },
      { term: 'Thulāthī mujarrad', termArabic: 'الثُّلَاثِيُّ الْمُجَرَّدُ', definition: 'A three-letter verb with no extra letters: قَتَلَ، عَلِمَ.' },
    ],
    drill: [2, 4, 6, 7],
    qa: [{ q: 'Give the maṣdar measures of: قَتْلٌ، رَحْمَةٌ، بُشْرَى، غُفْرَانٌ، سُؤَالٌ.', a: ['فَعْلٌ، فَعْلَةٌ، فُعْلَى، فُعْلَانٌ، فُعَالٌ.'] }],
  }),

  build({
    ...K, section: S8, n: 8,
    title: 'Extra maṣdar measures: tafʿīl, mufāʿalah, faʿlalah',
    titleArabic: 'أَوْزَانٌ أُخْرَى لِمَصَادِرِ بَعْضِ الْأَبْوَابِ',
    topic: T8, pageRef: 'p. 207',
    keywords: ['Maṣdar (المصدر)'],
    reading: [
      L('(١) مَصْدَرُ بَابِ التَّفْعِيلِ يَأْتِي أَيْضًا عَلَى: فِعَالٍ (كِذَابٌ)، فَعَالٍ (كَلَامٌ)، تَفْعِلَةٍ (تَسْمِيَةٌ)، تَفْعَالٍ (تَكْرَارٌ)، فِعَّالٍ (كِذَّابٌ).', '(1) The maṣdar of bāb tafʿīl (normally تَفْعِيلٌ) also comes on: fiʿāl (kidhāb), faʿāl (kalām), tafʿilah (tasmiyah), tafʿāl (takrār), fiʿʿāl (kidhdhāb).', [
        'كِذَابٌ / كِذَّابٌ — both from كَذَّبَ (to call a liar); the second has a shaddah: “kidhdhāb”.',
        'تَسْمِيَةٌ — from سَمَّى (to name): “tasmiyah”. تَكْرَارٌ — from كَرَّرَ.',
        'فِعَالٍ / تَفْعِلَةٍ — majrūr after عَلَى.',
      ]),
      L('(٢) مَصْدَرُ بَابِ الْمُفَاعَلَةِ يَأْتِي أَيْضًا عَلَى فِعَالٍ: قِتَالٌ.', '(2) The maṣdar of bāb mufāʿalah (normally مُفَاعَلَةٌ) also comes on fiʿāl: qitāl (fighting).', ['قَاتَلَ — مُقَاتَلَةٌ and قِتَالٌ.']),
      L('(٣) مَصْدَرُ بَابِ الْفَعْلَلَةِ يَأْتِي أَيْضًا عَلَى: فَعْلَلَى (قَهْقَرَى)، فِعْلَالٍ (زِلْزَالٌ).', '(3) The maṣdar of bāb faʿlalah also comes on: faʿlalā (qahqarā, walking backwards) and fiʿlāl (zilzāl, earthquake).', ['زَلْزَلَ — زَلْزَلَةٌ and زِلْزَالٌ (kasrah on the first zāy).']),
    ],
    rule: [{ heading: 'Normal maṣdar → extra measures', points: ['تَفْعِيلٌ → also كِذَابٌ، كَلَامٌ، تَسْمِيَةٌ، تَكْرَارٌ، كِذَّابٌ.', 'مُفَاعَلَةٌ → also قِتَالٌ.', 'فَعْلَلَةٌ → also قَهْقَرَى، زِلْزَالٌ.'] }],
    drill: [0, 1, 2],
    qa: [{ q: 'What other maṣdar does bāb mufāʿalah have? Example?', a: ['فِعَالٌ — قِتَالٌ (from قَاتَلَ, beside مُقَاتَلَةٌ).'] }],
  }),

  build({
    ...K, section: S8, n: 9,
    title: 'Maṣdar mīmī',
    titleArabic: 'الْمَصْدَرُ الْمِيمِيُّ',
    topic: T8, pageRef: 'p. 207',
    keywords: ['Maṣdar mīmī (المصدر الميمي)'],
    reading: [
      L('الْمَصْدَرُ الْمِيمِيُّ: مَصْدَرٌ فِي أَوَّلِهِ مِيمٌ زَائِدَةٌ، إِلَّا مَصْدَرَ بَابِ الْمُفَاعَلَةِ.', 'Maṣdar mīmī: a maṣdar with an extra mīm at the start — except the maṣdar of bāb mufāʿalah.', ['مَصْدَرَ — after إِلَّا, fatḥah. The mīm of مُفَاعَلَةٌ does not make it mīmī.']),
      L('مَرْجِعٌ، مَدْخَلٌ', 'marjiʿ (returning), madkhal (entering)', ['مَرْجِعٌ — kasrah on the jīm; مَدْخَلٌ — fatḥah on the khāʾ.']),
      L('وَقَدْ تَكُونُ فِي آخِرِهِ تَاءٌ: مَحَبَّةٌ، مَسَرَّةٌ.', 'Sometimes it has a tāʾ (ة) at the end: maḥabbah (love), masarrah (joy).'),
    ],
    defs: [{ term: 'Maṣdar mīmī', termArabic: 'الْمَصْدَرُ الْمِيمِيُّ', definition: 'A maṣdar beginning with an extra mīm (not bāb mufāʿalah): مَرْجِعٌ، مَدْخَلٌ؛ with ة: مَحَبَّةٌ، مَسَرَّةٌ.' }],
    drill: [0, 1, 2],
    qa: [{ q: 'What is a maṣdar mīmī? Give two examples. Which bāb is excluded?', a: ['A maṣdar with an extra mīm at the beginning: مَرْجِعٌ، مَدْخَلٌ (sometimes with ة: مَحَبَّةٌ). Bāb mufāʿalah is excluded.'] }],
  }),

  /* ---------------- Lesson 9: Ism al-taṣghīr ---------------- */
  build({
    ...K, section: S9, n: 10,
    title: 'The diminutive on fuʿayl',
    titleArabic: 'اسْمُ التَّصْغِيرِ — وَزْنُ فُعَيْلٍ',
    topic: T9, pageRef: 'p. 209',
    keywords: ['Taṣghīr (التصغير)'],
    reading: [
      L('التَّصْغِيرُ: تَقْلِيلُ الشَّيْءِ فِي الْكَيْفِيَّةِ أَوِ الْكَمِّيَّةِ، بِتَغْيِيرٍ مَخْصُوصٍ فِي الِاسْمِ الْمُعْرَبِ.', 'The diminutive: making something less in quality or quantity, by a special change in a declinable noun.', ['Only a muʿrab noun is made diminutive.']),
      L('(١) فُعَيْلٌ: إِذَا كَانَ الِاسْمُ ثُلَاثِيًّا، أَوْ فِي آخِرِهِ عَلَامَةُ التَّأْنِيثِ، أَوْ كَانَ مُثَنًّى، أَوْ جَمْعًا عَلَى أَفْعَالٍ، أَوْ فِي آخِرِهِ أَلِفٌ وَنُونٌ زَائِدَتَانِ.', '(1) Fuʿayl: when the noun is three-letter, or has a feminine sign at the end, or is dual, or a broken plural on afʿāl, or ends in an extra alif and nūn.', ['ثُلَاثِيًّا / مُثَنًّى / جَمْعًا — khabar of كَانَ, fatḥah tanwīn.']),
      L('يُضَمُّ الْأَوَّلُ، وَيُفْتَحُ الثَّانِي، وَتُزَادُ يَاءٌ سَاكِنَةٌ ثَالِثَةً.', 'The first letter takes ḍammah, the second fatḥah, and a sākin yāʾ is added as the third letter.', ['حَسَنٌ ← حُ + سَ + يْ + نٌ = حُسَيْنٌ.']),
      L('(١) زَهْرَةٌ ← زُهَيْرَةٌ', 'a flower → a small flower', ['Feminine ة stays after the yāʾ.']),
      L('(٢) حَمْرَاءُ ← حُمَيْرَاءُ', 'Ḥamrāʾ (name) → little Ḥamrāʾ', ['ـَاءُ (feminine sign) stays; no tanwīn — mamnūʿ: “ḥumayrāʾu”.']),
      L('(٣) حُسْنَى ← حُسَيْنَى', 'Ḥusnā (name) → little Ḥusnā', ['Alif maqṣūrah (feminine sign) stays: “ḥusaynā”.']),
      L('(٤) قَلَمَانِ ← قُلَيْمَانِ', 'two pens → two small pens', ['Dual ending ـَانِ stays: “qulaymāni”.']),
      L('(٥) أَصْحَابٌ ← أُصَيْحَابٌ', 'friends → a few friends', ['Plural on afʿāl: “uṣayḥābun”.']),
      L('(٦) قَبْلَ ← قُبَيْلَ', 'before → a little before', ['A ẓarf: قُبَيْلَ الْمَغْرِبِ “just before Maghrib”.']),
      L('(٧) عَطْشَانُ ← عُطَيْشَانُ', 'thirsty → a little thirsty', ['Extra alif-nūn stays; no tanwīn (faʿlān).']),
      L('(٨) حَسَنٌ ← حُسَيْنٌ', 'Ḥasan → little Ḥasan (Ḥusayn)', ['Three-letter noun: the plain fuʿayl.']),
    ],
    rule: [{ heading: 'Fuʿayl', points: ['ḍammah · fatḥah · sākin yāʾ: فُعَيْل.', 'Used for: three-letter nouns, feminine endings (ة، ـاء، ـى), duals, afʿāl plurals, extra ـان.', 'The ending (ة، اء، ى، انِ، ان) is kept after the fuʿayl part.'] }],
    defs: [{ term: 'Taṣghīr', termArabic: 'التَّصْغِيرُ', definition: 'Making something less in quality or quantity by a special change in a muʿrab noun. Basic measure fuʿayl: حَسَنٌ ← حُسَيْنٌ.' }],
    drill: [2, 4, 6, 9],
    qa: [
      { q: 'How is fuʿayl formed, and when is it used?', a: ['First letter ḍammah, second fatḥah, a sākin yāʾ added third.', 'For three-letter nouns, nouns with a feminine sign at the end, duals, plurals on afʿāl, and nouns ending in extra alif-nūn.'] },
      { q: 'Make diminutive: زَهْرَةٌ، قَلَمَانِ، أَصْحَابٌ، عَطْشَانُ.', a: ['زُهَيْرَةٌ، قُلَيْمَانِ، أُصَيْحَابٌ، عُطَيْشَانُ.'] },
    ],
    rounds: [round('t1', [['قُبَيْلَ', 'a little before'], ['الْمَغْرِبِ', 'Maghrib']], 'ab', ['after', 'the west'], 'Diminutive of a ẓarf: “just before”.')],
  }),

  build({
    ...K, section: S9, n: 11,
    title: 'Fuʿayʿil and fuʿayʿīl (four- and five-letter nouns)',
    titleArabic: 'فُعَيْعِلٌ وَفُعَيْعِيلٌ',
    topic: T9, pageRef: 'pp. 211–213',
    keywords: ['Taṣghīr (التصغير)'],
    notes: [{ heading: 'Check against your book', points: ['These pages (211–213) were not in the photos. This is the standard rule taught in every ṣarf book; compare it with your page and follow the book’s examples if they differ.'] }],
    reading: [
      L('(٢) فُعَيْعِلٌ: لِلِاسْمِ الرُّبَاعِيِّ.', '(2) Fuʿayʿil: for a four-letter noun.', ['ḍammah · fatḥah · sākin yāʾ · then kasrah before the last letter.']),
      L('دِرْهَمٌ ← دُرَيْهِمٌ، جَعْفَرٌ ← جُعَيْفِرٌ، عَقْرَبٌ ← عُقَيْرِبٌ', 'dirham → a small dirham; Jaʿfar → little Jaʿfar; scorpion → a small scorpion', ['Say it: du-ray-hi-mun.']),
      L('(٣) فُعَيْعِيلٌ: إِذَا كَانَ قَبْلَ آخِرِهِ حَرْفُ مَدٍّ.', '(3) Fuʿayʿīl: when there is a long vowel letter before the last letter.', ['The long letter becomes a long ī (يـ).']),
      L('مِصْبَاحٌ ← مُصَيْبِيحٌ، عُصْفُورٌ ← عُصَيْفِيرٌ، قِنْدِيلٌ ← قُنَيْدِيلٌ', 'lamp → a small lamp; sparrow → a small sparrow; candle-lamp → a small one'),
      L('وَتُرَدُّ الْأَلِفُ الثَّانِيَةُ إِلَى أَصْلِهَا: بَابٌ ← بُوَيْبٌ، نَابٌ ← نُيَيْبٌ.', 'A middle alif goes back to its original letter: bāb → buwayb (a small door); nāb → nuyayb (a small tooth).', ['بَابٌ is from ب و ب, so wāw returns; نَابٌ is from ن ي ب, so yāʾ.']),
    ],
    rule: [{ heading: 'Three measures of taṣghīr', points: ['فُعَيْلٌ — 3 letters: حُسَيْنٌ.', 'فُعَيْعِلٌ — 4 letters: دُرَيْهِمٌ.', 'فُعَيْعِيلٌ — long letter before the last: مُصَيْبِيحٌ.'] }],
    drill: [1, 3, 4],
    qa: [{ q: 'What are the three measures of taṣghīr? One example each.', a: ['فُعَيْلٌ (حَسَنٌ ← حُسَيْنٌ)، فُعَيْعِلٌ (دِرْهَمٌ ← دُرَيْهِمٌ)، فُعَيْعِيلٌ (مِصْبَاحٌ ← مُصَيْبِيحٌ).'] }],
  }),

  /* ---------------- Quick revision ---------------- */
  build({
    ...K, section: 'Quick revision', n: 12,
    title: 'Every bāb and its khāṣṣah — one table',
    titleArabic: 'الْأَبْوَابُ وَخَوَاصُّهَا',
    topic: 'Lessons 7–9 · Quick revision',
    pageRef: 'pp. 203–209',
    keywords: ['Khawāṣṣ al-abwāb (خواص الأبواب)'],
    reading: [
      L('أَفْعَلَ – إِفْعَالٌ: التَّعْدِيَةُ، الْمُبَالَغَةُ', 'afʿala – ifʿāl: taʿdiyah, mubālaghah (أَكْرَمَ، أَسْفَرَ)', ['إِفْعَالٌ — hamzat qaṭʿ with kasrah, always pronounced.']),
      L('فَعَّلَ – تَفْعِيلٌ: التَّعْدِيَةُ، الْمُبَالَغَةُ', 'faʿʿala – tafʿīl: taʿdiyah, mubālaghah (كَرَّمَ، حَمَّدَ)'),
      L('فَاعَلَ – مُفَاعَلَةٌ: الْمُشَارَكَةُ', 'fāʿala – mufāʿalah: mushārakah (خَاصَمَ)'),
      L('تَفَاعَلَ – تَفَاعُلٌ: الْمُشَارَكَةُ', 'tafāʿala – tafāʿul: mushārakah (تَخَاصَمَ)'),
      L('تَفَعَّلَ – تَفَعُّلٌ: الْمُطَاوَعَةُ، الطَّلَبُ', 'tafaʿʿala – tafaʿʿul: muṭāwaʿah, ṭalab (تَقَطَّعَ، تَعَجَّلَ)'),
      L('اِنْفَعَلَ – اِنْفِعَالٌ: الْمُطَاوَعَةُ، وَهُوَ لَازِمٌ دَائِمًا', 'infaʿala – infiʿāl: muṭāwaʿah; always lāzim (انْكَسَرَ، انْفَطَرَ)'),
      L('اِفْتَعَلَ – اِفْتِعَالٌ: الْمُطَاوَعَةُ', 'iftaʿala – iftiʿāl: muṭāwaʿah (اجْتَمَعَ)'),
      L('تَفَعْلَلَ – تَفَعْلُلٌ: الْمُطَاوَعَةُ', 'tafaʿlala – tafaʿlul: muṭāwaʿah (تَسَرْوَلَ)'),
      L('اِفْعَنْلَلَ – اِفْعِنْلَالٌ: الْمُطَاوَعَةُ، لَازِمٌ دَائِمًا', 'ifʿanlala – ifʿinlāl: muṭāwaʿah; always lāzim (احْرَنْجَمَ)'),
      L('اِفْعَلَلَّ – اِفْعِلَّالٌ: الْمُطَاوَعَةُ، لَازِمٌ دَائِمًا', 'ifʿalalla – ifʿillāl: muṭāwaʿah; always lāzim (اطْمَأَنَّ، اقْشَعَرَّ)'),
      L('اِسْتَفْعَلَ – اِسْتِفْعَالٌ: الطَّلَبُ', 'istafʿala – istifʿāl: ṭalab (اسْتَغْفَرَ)'),
      L('اِفْعَوْعَلَ – اِفْعِيعَالٌ: الْمُبَالَغَةُ، لَازِمٌ غَالِبًا', 'ifʿawʿala – ifʿīʿāl: mubālaghah; mostly lāzim (اخْشَوْشَنَ)'),
      L('اِفْعَوَّلَ – اِفْعِوَّالٌ: الْمُبَالَغَةُ، لَازِمٌ غَالِبًا', 'ifʿawwala – ifʿiwwāl: mubālaghah; mostly lāzim (اجْلَوَّذَ)'),
      L('اِفْعَلَّ – اِفْعِلَالٌ، اِفْعَالَّ – اِفْعِيلَالٌ: لَازِمَانِ دَائِمًا', 'ifʿalla – ifʿilāl and ifʿālla – ifʿīlāl: always lāzim (احْمَرَّ، ادْهَامَّ)'),
      L('كَرُمَ يَكْرُمُ: لَازِمٌ دَائِمًا — سَمِعَ يَسْمَعُ: لَازِمٌ غَالِبًا', 'karuma yakrumu: always lāzim — samiʿa yasmaʿu: mostly lāzim (كَرُمَ، فَرِحَ)'),
    ],
    rule: [{ heading: 'Six khawāṣṣ', points: ['Taʿdiyah · Mushārakah · Muṭāwaʿah · Mubālaghah · Ṭalab · Luzūm.'] }],
    drill: [0, 4, 5, 10],
    qa: [
      { q: 'List the six khawāṣṣ of the abwāb.', a: ['التَّعْدِيَةُ، الْمُشَارَكَةُ، الْمُطَاوَعَةُ، الْمُبَالَغَةُ، الطَّلَبُ، اللُّزُومُ.'] },
      { q: 'Which khāṣṣah do تَفَعُّلٌ and اِسْتِفْعَالٌ share?', a: ['الطَّلَبُ: تَعَجَّلَ، اسْتَغْفَرَ. (تَفَعُّلٌ also has الْمُطَاوَعَةُ.)'] },
    ],
  }),
];

/* Exam Prep → Key terms */
const seen = new Set<string>();
export const SARF_GLOSSARY: GlossaryGroup[] = [
  {
    heading: 'Imdād al-Ṣarf · Lessons 7–9',
    terms: SARF_ENTRIES.flatMap((e) => e.rules?.definitions ?? [])
      .filter((d) => !seen.has(d.term) && seen.add(d.term))
      .map((d) => ({ term: d.term, arabic: d.termArabic ?? '', meaning: d.definition })),
  },
];
