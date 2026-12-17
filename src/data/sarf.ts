/* ==========================================================================
   Imdād al-Ṣarf — Lessons 7–9 (pp. 203–209), oral exam
   --------------------------------------------------------------------------
   One section per lesson. Each opens with “Understand it first” — the
   book’s notes rewritten in plain English — then every example from the
   book, fully voweled, with the reason in a line.
   Ids are stable: entries `sarf-{n}`, prompts `s{n}-p{k}`.
   ========================================================================== */

import type { Entry } from './schema';
import type { GlossaryGroup } from './glossary';
import { build, L, round } from './madinah3-build';

const K = { kitab: 'sarf', idp: 's' } as const;

export const SARF_ENTRIES: Entry[] = [
  /* ======================= Lesson 7 ======================= */
  build({
    ...K, n: 1,
    title: 'Lesson 7: Khawāṣṣ al-abwāb — the 6 special meanings',
    titleArabic: 'الدَّرْسُ السَّابِعُ: خَوَاصُّ الْأَبْوَابِ',
    topic: 'Lesson 7 · Khawāṣṣ al-abwāb',
    pageRef: 'pp. 203–205',
    keywords: ['Khawāṣṣ al-abwāb (خواص الأبواب)', 'Taʿdiyah (التعدية)', 'Mushārakah (المشاركة)', 'Muṭāwaʿah (المطاوعة)', 'Mubālaghah (المبالغة)', 'Ṭalab (الطلب)', 'Luzūm (اللزوم)'],
    notes: [
      { heading: 'The big idea (read this first)', points: [
        'Arabic words come from a 3-letter root, e.g. ك ر م (nobility).',
        'You can put that root into different “moulds” by adding letters: كَرُمَ، أَكْرَمَ، كَرَّمَ… Each mould is called a bāb (plural abwāb).',
        'Each mould changes the meaning in a typical way. That typical change is its khāṣṣah (special meaning, plural khawāṣṣ).',
        'Simple rule: extra letters = extra meaning.',
        'This lesson = the 6 most common khawāṣṣ. Remember them with: “To Make Many Men Talk Loudly” → Taʿdiyah, Mushārakah, Muṭāwaʿah, Mubālaghah, Ṭalab, Luzūm.',
      ] },
      { heading: '1. Taʿdiyah (التَّعْدِيَةُ) = make it DO something TO someone', points: [
        'Some verbs have no object: كَرُمَ “he was noble” — it is just about him. That is lāzim (intransitive).',
        'Put it in the mould أَفْعَلَ or فَعَّلَ and now it acts on someone: أَكْرَمَهُ / كَرَّمَهُ “he honoured HIM”. That is mutaʿaddī (transitive).',
        'If the verb already had one object, taʿdiyah gives it a second one.',
        'Test: can you ask “whom / what?” after it? If yes, it is transitive.',
        'Bāb: ifʿāl (أَفْعَلَ) and tafʿīl (فَعَّلَ).',
      ] },
      { heading: '2. Mushārakah (الْمُشَارَكَةُ) = WITH each other', points: [
        'Two people do the action to each other — like “fight”, “argue”, “meet”.',
        'فَاعَلَ (mufāʿalah): خَاصَمَ زَيْدٌ عَمْرًا — Zayd argued with ʿAmr. In the grammar one is the doer and one is the object, but both are really doing it.',
        'تَفَاعَلَ (tafāʿul): تَخَاصَمَ زَيْدٌ وَعَمْرٌو — Zayd and ʿAmr argued with each other. Both are doers.',
        'Clue: a long ā after the first root letter (خَا…).',
      ] },
      { heading: '3. Muṭāwaʿah (الْمُطَاوَعَةُ) = it LET it happen (“so it got …”)', points: [
        'Always two steps: someone does something to a thing → the thing accepts it.',
        '“I broke the wood, so it broke” — كَسَرْتُ الْخَشَبَ فَانْكَسَرَ.',
        'The second verb has no object: its doer is the thing that was affected.',
        'Clue: the sentence has فَـ “so” in the middle.',
        'Bāb: infiʿāl اِنْفَعَلَ، iftiʿāl اِفْتَعَلَ، tafaʿʿul تَفَعَّلَ, and the four-letter ones tafaʿlul تَفَعْلَلَ، ifʿinlāl اِفْعَنْلَلَ، ifʿillāl اِفْعَلَلَّ.',
      ] },
      { heading: '4. Mubālaghah (الْمُبَالَغَةُ) = VERY / a LOT', points: [
        'The mould makes the meaning stronger, in amount or in quality.',
        'حَمِدَ “he praised” → حَمَّدَ “he praised again and again”.',
        'خَشُنَ “he was rough” → اِخْشَوْشَنَ “he became VERY rough” — the more letters, the stronger.',
        'Bāb: ifʿāl, tafʿīl, ifʿīʿāl اِفْعَوْعَلَ، ifʿiwwāl اِفْعَوَّلَ.',
      ] },
      { heading: '5. Ṭalab (الطَّلَبُ) = ASKING FOR it', points: [
        'The verb means “to ask for / want” the root meaning.',
        'غَفَرَ “he forgave” → اِسْتَغْفَرَ “he ASKED for forgiveness”.',
        'Clue: اِسْتَـ at the start usually means “asked for”.',
        'Bāb: istifʿāl اِسْتَفْعَلَ and tafaʿʿul تَفَعَّلَ (تَعَجَّلَ “wanted it quickly”).',
      ] },
      { heading: '6. Luzūm (اللُّزُومُ) = NEVER takes an object', points: [
        'Some moulds are intransitive — they describe a state or a change in yourself: “became red”, “shivered”, “split”.',
        'ALWAYS lāzim: infiʿāl (اِنْفَطَرَ)، ifʿilāl (اِحْمَرَّ)، ifʿīlāl (اِدْهَامَّ)، ifʿinlāl (اِحْرَنْجَمَ)، ifʿillāl (اِقْشَعَرَّ)، and كَرُمَ يَكْرُمُ.',
        'MOSTLY lāzim: ifʿīʿāl (اِخْشَوْشَنَ)، ifʿiwwāl (اِجْلَوَّذَ)، and سَمِعَ يَسْمَعُ (فَرِحَ).',
        'Colours and body states (red, black, shivering) are always luzūm.',
      ] },
      { heading: 'Reading tip (for the oral)', points: [
        'أَفْعَلَ starts with hamzat qaṭʿ (أَ) — always pronounced: “akrama”.',
        'اِنْفَعَلَ، اِفْتَعَلَ، اِسْتَفْعَلَ… start with hamzat waṣl (اِ) — said only at the very start. After فَـ it disappears: فَانْكَسَرَ = “fankasara”, فَاجْتَمَعُوا = “fajtamaʿū”.',
        'How to answer: name the khāṣṣah → say what it means in one line → name the bāb → give the book’s example.',
      ] },
    ],
    reading: [
      L('(١) التَّعْدِيَةُ: كَرُمَ ← أَكْرَمَ، كَرَّمَ', '(1) Taʿdiyah: karuma (he was noble) → akrama, karrama (he honoured someone).', ['أَكْرَمَ — bāb ifʿāl; كَرَّمَ — bāb tafʿīl. Now it needs an object.']),
      L('كَرُمَ زَيْدٌ ← أَكْرَمْتُ زَيْدًا', 'Zayd was noble → I honoured Zayd. (extra example)', ['زَيْدٌ doer (ḍammah) → زَيْدًا object (fatḥah).']),
      L('(٢) الْمُشَارَكَةُ: خَاصَمَ، تَخَاصَمَ', '(2) Mushārakah: khāṣama, takhāṣama — to fight / argue with each other.', ['خَاصَمَ — bāb mufāʿalah; تَخَاصَمَ — bāb tafāʿul.']),
      L('خَاصَمَ زَيْدٌ عَمْرًا — تَخَاصَمَ زَيْدٌ وَعَمْرٌو', 'Zayd argued with ʿAmr — Zayd and ʿAmr argued with each other. (extra example)', ['First: one doer + one object. Second: two doers. عَمْرٌو — the wāw is silent.']),
      L('(٣) الْمُطَاوَعَةُ: قَطَّعَ الْخَشَبَ فَتَقَطَّعَ.', '(3) Muṭāwaʿah: He cut the wood, so it got cut into pieces.', ['تَقَطَّعَ — bāb tafaʿʿul.'], ['خَشَبٌ — wood']),
      L('جَمَعْتُ الْقَوْمَ فَاجْتَمَعُوا.', 'I gathered the people, so they gathered.', ['اجْتَمَعُوا — bāb iftiʿāl; say “fajtamaʿū”.'], ['قَوْمٌ — people']),
      L('كَسَرْتُ الْخَشَبَ فَانْكَسَرَ.', 'I broke the wood, so it broke.', ['انْكَسَرَ — bāb infiʿāl; say “fankasara”.']),
      L('سَرْوَلْتُهُ فَتَسَرْوَلَ.', 'I dressed him in trousers, so he got dressed in them.', ['تَسَرْوَلَ — bāb tafaʿlul (from سِرْوَالٌ, trousers).']),
      L('حَرْجَمْتُ الْقَوْمَ فَاحْرَنْجَمُوا.', 'I gathered the people, so they gathered.', ['احْرَنْجَمُوا — bāb ifʿinlāl (extra nūn); say “faḥranjamū”.']),
      L('طَمْأَنْتُهُ فَاطْمَأَنَّ.', 'I reassured him, so he was satisfied (at ease).', ['اطْمَأَنَّ — bāb ifʿillāl (doubled last letter): “faṭmaʾanna”.']),
      L('(٤) الْمُبَالَغَةُ: أَسْفَرَ الْوَجْهُ.', '(4) Mubālaghah: The face shone very brightly.', ['أَسْفَرَ — bāb ifʿāl. الْوَجْهُ — doer, ḍammah.']),
      L('حَمَّدَ', 'He praised again and again.', ['bāb tafʿīl — the shaddah = “a lot”.']),
      L('اِجْلَوَّذَ', 'He ran / walked very fast.', ['bāb ifʿiwwāl: “ijlawwadha”.']),
      L('اِخْشَوْشَنَ', 'He became very hard / rough.', ['bāb ifʿīʿāl: “ikhshawshana”.']),
      L('(٥) الطَّلَبُ: اِسْتَغْفَرَ', '(5) Ṭalab: He asked for forgiveness.', ['bāb istifʿāl: اسْتَـ = “asked for”.']),
      L('تَعَجَّلَ الشَّيْءَ', 'He wanted the thing quickly (demanded it speedily).', ['bāb tafaʿʿul. الشَّيْءَ — object: “ash-shayʾa”.']),
      L('(٦) اللُّزُومُ: كَرُمَ — اِنْفَطَرَ — اِحْمَرَّ', '(6) Luzūm: He became noble — it split — it became red.', ['كَرُمَ (karuma, ḍammah on the rāʾ); انْفَطَرَ — infiʿāl; احْمَرَّ — ifʿilāl.']),
      L('اِدْهَامَّ — اِحْرَنْجَمَ — اِقْشَعَرَّ', 'It became (very) black — he gathered — he trembled.', ['ادْهَامَّ — ifʿīlāl; احْرَنْجَمَ — ifʿinlāl; اقْشَعَرَّ — ifʿillāl.']),
      L('فَرِحَ — اِخْشَوْشَنَ — اِجْلَوَّذَ', 'He became happy — he became rough — he walked fast.', ['فَرِحَ — bāb samiʿa (kasrah on the middle letter). The other two are “mostly” lāzim.']),
    ],
    rule: [
      { heading: 'One-line summary', points: [
        'Taʿdiyah — makes it take an object — أَفْعَلَ، فَعَّلَ.',
        'Mushārakah — with each other — فَاعَلَ، تَفَاعَلَ.',
        'Muṭāwaʿah — “so it got…” — اِنْفَعَلَ، اِفْتَعَلَ، تَفَعَّلَ (+ 4-letter: تَفَعْلَلَ، اِفْعَنْلَلَ، اِفْعَلَلَّ).',
        'Mubālaghah — very / a lot — أَفْعَلَ، فَعَّلَ، اِفْعَوْعَلَ، اِفْعَوَّلَ.',
        'Ṭalab — asking for — اِسْتَفْعَلَ، تَفَعَّلَ.',
        'Luzūm — never an object — always: انفعال، افعلال، افعيلال، افعنلال، افعلّال، كَرُمَ؛ mostly: افعيعال، افعوّال، سَمِعَ.',
      ] },
    ],
    defs: [
      { term: 'Bāb', termArabic: 'الْبَابُ ج الْأَبْوَابُ', definition: 'A verb “mould”: a pattern you put the root into, e.g. أَفْعَلَ، فَعَّلَ، اِسْتَفْعَلَ.' },
      { term: 'Khāṣṣah', termArabic: 'الْخَاصَّةُ ج الْخَوَاصُّ', definition: 'The typical meaning a bāb adds to the root, understood from context.' },
      { term: 'Taʿdiyah', termArabic: 'التَّعْدِيَةُ', definition: 'Making an intransitive verb transitive (or adding a second object). Ifʿāl, tafʿīl: كَرُمَ → أَكْرَمَ، كَرَّمَ.' },
      { term: 'Mushārakah', termArabic: 'الْمُشَارَكَةُ', definition: 'Two people doing the action with each other. Mufāʿalah, tafāʿul: خَاصَمَ، تَخَاصَمَ.' },
      { term: 'Muṭāwaʿah', termArabic: 'الْمُطَاوَعَةُ', definition: 'The thing accepting the effect of the action: كَسَرْتُ الْخَشَبَ فَانْكَسَرَ.' },
      { term: 'Mubālaghah', termArabic: 'الْمُبَالَغَةُ', definition: 'Making the meaning stronger (very / a lot): حَمَّدَ، اِخْشَوْشَنَ.' },
      { term: 'Ṭalab', termArabic: 'الطَّلَبُ', definition: 'Asking for the meaning of the root: اِسْتَغْفَرَ، تَعَجَّلَ.' },
      { term: 'Luzūm', termArabic: 'اللُّزُومُ', definition: 'The bāb being intransitive — never / hardly ever takes an object: اِحْمَرَّ، اِنْفَطَرَ.' },
      { term: 'Lāzim / Mutaʿaddī', termArabic: 'اللَّازِمُ / الْمُتَعَدِّي', definition: 'Intransitive (no object) / transitive (takes an object).' },
    ],
    drill: [0, 3, 6, 9, 13, 14, 16],
    qa: [
      { q: 'What are the six khawāṣṣ of the abwāb?', a: ['Taʿdiyah, mushārakah, muṭāwaʿah, mubālaghah, ṭalab, luzūm.'] },
      { q: 'What is taʿdiyah? Which abwāb? Example?', a: ['Making a lāzim verb mutaʿaddī (or adding a second object).', 'Ifʿāl and tafʿīl: كَرُمَ → أَكْرَمَ / كَرَّمَ “he honoured”.'] },
      { q: 'What is mushārakah? What is the difference between its two abwāb?', a: ['Two people doing the action with each other.', 'Mufāʿalah (خَاصَمَ): one doer, one object in the wording. Tafāʿul (تَخَاصَمَ): both are doers.'] },
      { q: 'What is muṭāwaʿah? Give two of the book’s sentences.', a: ['The object accepting the effect of the action (“so it got…”).', 'كَسَرْتُ الْخَشَبَ فَانْكَسَرَ · جَمَعْتُ الْقَوْمَ فَاجْتَمَعُوا.'] },
      { q: 'Which khāṣṣah is in اِسْتَغْفَرَ, and which in اِخْشَوْشَنَ?', a: ['اِسْتَغْفَرَ — ṭalab (asked for forgiveness), bāb istifʿāl.', 'اِخْشَوْشَنَ — mubālaghah (became very rough), bāb ifʿīʿāl.'] },
      { q: 'Which abwāb are always lāzim, and which are mostly lāzim?', a: ['Always: infiʿāl, ifʿilāl, ifʿīlāl, ifʿinlāl, ifʿillāl, and karuma yakrumu.', 'Mostly: ifʿīʿāl, ifʿiwwāl, and samiʿa yasmaʿu.'] },
    ],
    rounds: [
      round('t1', [['كَسَرْتُ', 'I broke'], ['الْخَشَبَ', 'the wood'], ['فَانْكَسَرَ', 'so it broke']], 'abc', ['and I broke it', 'the woods'], 'Muṭāwaʿah: فَـ joins the action and its result.'),
      round('t2', [['جَمَعْتُ', 'I gathered'], ['الْقَوْمَ', 'the people'], ['فَاجْتَمَعُوا', 'so they gathered']], 'abc', ['they gathered me', 'the nation'], 'Say “fajtamaʿū” — the hamzat waṣl drops.'),
    ],
  }),

  /* ======================= Lesson 8 ======================= */
  build({
    ...K, n: 2,
    title: 'Lesson 8: Awzān al-maṣdar — the shapes of the maṣdar',
    titleArabic: 'الدَّرْسُ الثَّامِنُ: أَوْزَانُ الْمَصْدَرِ',
    topic: 'Lesson 8 · Awzān al-maṣdar',
    pageRef: 'p. 207',
    keywords: ['Maṣdar (المصدر)', 'Maṣdar mīmī (المصدر الميمي)'],
    notes: [
      { heading: 'What is a maṣdar? (read this first)', points: [
        'A maṣdar is the ACTION as a noun — in English “-ing” or “the act of”: قَتَلَ “he killed” → قَتْلٌ “killing”; شَرِبَ “he drank” → شُرْبٌ “drinking”.',
        'It is called maṣdar (“source”) because the verbs and the other words (فَاعِلٌ، مَفْعُولٌ…) all come out of it.',
      ] },
      { heading: 'Simple 3-letter verbs: no rule, so learn the shapes', points: [
        'For a plain 3-letter verb (thulāthī mujarrad) you cannot work out the maṣdar — you just have to know it (samāʿī).',
        'The book gives the 7 most common shapes. Each shape comes in 3 flavours: the first letter with fatḥah, kasrah or ḍammah. 7 × 3 = 21.',
        'Easy way to remember the 7 shapes — they grow step by step:',
        '① short: فَعْلٌ (قَتْلٌ) / فِعْلٌ (عِلْمٌ) / فُعْلٌ (شُرْبٌ)',
        '② short + ة: فَعْلَةٌ (رَحْمَةٌ) / فِعْلَةٌ (خِدْمَةٌ) / فُعْلَةٌ (قُدْرَةٌ)',
        '③ short + ى: فَعْلَى (دَعْوَى) / فِعْلَى (ذِكْرَى) / فُعْلَى (بُشْرَى)',
        '④ + ان: فَعَلَانٌ (طَيَرَانٌ) / فِعْلَانٌ (حِرْمَانٌ) / فُعْلَانٌ (غُفْرَانٌ)',
        '⑤ two short vowels: فَعَلٌ (طَلَبٌ) / فِعَلٌ (صِغَرٌ) / فُعَلٌ (هُدًى)',
        '⑥ long ā: فَعَالٌ (ذَهَابٌ) / فِعَالٌ (إِبَاءٌ) / فُعَالٌ (سُؤَالٌ)',
        '⑦ long ā + ة: فَعَالَةٌ (زَهَادَةٌ) / فِعَالَةٌ (دِرَايَةٌ) / فُعَالَةٌ (بُغَايَةٌ)',
      ] },
      { heading: 'Bigger verbs: fixed maṣdar, but some have extra ones', points: [
        'Verbs with extra letters (mazīd) DO have a fixed maṣdar: فَعَّلَ → تَفْعِيلٌ، فَاعَلَ → مُفَاعَلَةٌ، فَعْلَلَ → فَعْلَلَةٌ.',
        'But three of them can also use other shapes:',
        'Tafʿīl (normally تَفْعِيلٌ) also: كِذَابٌ (فِعَالٌ)، كَلَامٌ (فَعَالٌ)، تَسْمِيَةٌ (تَفْعِلَةٌ)، تَكْرَارٌ (تَفْعَالٌ)، كِذَّابٌ (فِعَّالٌ).',
        'Mufāʿalah (normally مُفَاعَلَةٌ) also: قِتَالٌ (فِعَالٌ) — e.g. قَاتَلَ → مُقَاتَلَةٌ or قِتَالٌ.',
        'Faʿlalah (normally فَعْلَلَةٌ) also: قَهْقَرَى (فَعْلَلَى)، زِلْزَالٌ (فِعْلَالٌ).',
      ] },
      { heading: 'Maṣdar mīmī = a maṣdar that starts with مَـ', points: [
        'Same meaning as a normal maṣdar, but with an extra mīm at the front: رَجَعَ → رُجُوعٌ or مَرْجِعٌ (returning); دَخَلَ → مَدْخَلٌ (entering).',
        'Sometimes it ends in ة: مَحَبَّةٌ (love), مَسَرَّةٌ (joy).',
        'Exception: bāb mufāʿalah. Its maṣdar مُفَاعَلَةٌ already starts with مُ, but that mīm is part of its normal pattern, so it is NOT called maṣdar mīmī.',
      ] },
    ],
    reading: [
      L('الْمَصْدَرُ اسْمٌ هُوَ أَصْلُ الْأَفْعَالِ وَالْمُشْتَقَّاتِ.', 'The maṣdar is a noun that is the root of the verbs and the derived words.', ['أَصْلُ — khabar of هُوَ, ḍammah.']),
      L('قَتْلٌ — عِلْمٌ — شُرْبٌ', 'killing — knowledge — drinking (فَعْلٌ / فِعْلٌ / فُعْلٌ)', ['Only the first vowel changes; the second letter has sukūn.']),
      L('رَحْمَةٌ — خِدْمَةٌ — قُدْرَةٌ', 'mercy — service — power (فَعْلَةٌ / فِعْلَةٌ / فُعْلَةٌ)'),
      L('دَعْوَى — ذِكْرَى — بُشْرَى', 'claim — reminder — good news (فَعْلَى / فِعْلَى / فُعْلَى)', ['Ends in alif maqṣūrah: no tanwīn.']),
      L('طَيَرَانٌ — حِرْمَانٌ — غُفْرَانٌ', 'flying — deprivation — forgiveness (فَعَلَانٌ / فِعْلَانٌ / فُعْلَانٌ)', ['طَيَرَانٌ has fatḥah on the yāʾ: “ṭayarān”.']),
      L('طَلَبٌ — صِغَرٌ — هُدًى', 'seeking — smallness — guidance (فَعَلٌ / فِعَلٌ / فُعَلٌ)', ['هُدًى is read “hudan”.']),
      L('ذَهَابٌ — إِبَاءٌ — سُؤَالٌ', 'going — refusing — asking (فَعَالٌ / فِعَالٌ / فُعَالٌ)'),
      L('زَهَادَةٌ — دِرَايَةٌ — بُغَايَةٌ', 'abstinence — knowing — seeking (فَعَالَةٌ / فِعَالَةٌ / فُعَالَةٌ)'),
      L('بَابُ التَّفْعِيلِ: كِذَابٌ، كَلَامٌ، تَسْمِيَةٌ، تَكْرَارٌ، كِذَّابٌ', 'Bāb tafʿīl also has: kidhāb, kalām, tasmiyah, takrār, kidhdhāb.', ['كِذَابٌ (no shaddah) and كِذَّابٌ (shaddah) — both from كَذَّبَ.']),
      L('بَابُ الْمُفَاعَلَةِ: قِتَالٌ', 'Bāb mufāʿalah also has: qitāl (fighting).'),
      L('بَابُ الْفَعْلَلَةِ: قَهْقَرَى، زِلْزَالٌ', 'Bāb faʿlalah also has: qahqarā (walking backwards), zilzāl (earthquake).'),
      L('الْمَصْدَرُ الْمِيمِيُّ: مَرْجِعٌ، مَدْخَلٌ، مَحَبَّةٌ، مَسَرَّةٌ', 'Maṣdar mīmī: returning, entering, love, joy.', ['All start with an extra مَـ.']),
    ],
    rule: [{ heading: 'One-line summary', points: [
      'Maṣdar = the action as a noun (“-ing”).',
      'Simple verbs: no rule → 7 shapes × 3 vowels = 21 to learn.',
      'Tafʿīl, mufāʿalah, faʿlalah have extra maṣdars (كَلَامٌ، قِتَالٌ، زِلْزَالٌ…).',
      'Maṣdar mīmī = starts with مَـ (not bāb mufāʿalah).',
    ] }],
    defs: [
      { term: 'Maṣdar', termArabic: 'الْمَصْدَرُ', definition: 'The action as a noun (“-ing”); the root that verbs and derived words come from.' },
      { term: 'Thulāthī mujarrad', termArabic: 'الثُّلَاثِيُّ الْمُجَرَّدُ', definition: 'A plain 3-letter verb with no extra letters; its maṣdar has no fixed rule.' },
      { term: 'Maṣdar mīmī', termArabic: 'الْمَصْدَرُ الْمِيمِيُّ', definition: 'A maṣdar starting with an extra mīm: مَرْجِعٌ، مَدْخَلٌ، مَحَبَّةٌ — except bāb mufāʿalah.' },
    ],
    drill: [0, 1, 3, 6, 8, 11],
    qa: [
      { q: 'What is a maṣdar?', a: ['A noun that is the root of the verbs and derived words — the action itself, like قَتْلٌ “killing”.'] },
      { q: 'Does the maṣdar of a simple three-letter verb have a rule?', a: ['No — it is learned by hearing (samāʿī). The book gives the common shapes, e.g. قَتْلٌ، رَحْمَةٌ، بُشْرَى، غُفْرَانٌ، طَلَبٌ، ذَهَابٌ، زَهَادَةٌ.'] },
      { q: 'Give the shape (wazn) of: عِلْمٌ، قُدْرَةٌ، ذِكْرَى، حِرْمَانٌ، سُؤَالٌ.', a: ['فِعْلٌ، فُعْلَةٌ، فِعْلَى، فِعْلَانٌ، فُعَالٌ.'] },
      { q: 'What other maṣdars do tafʿīl, mufāʿalah and faʿlalah have?', a: ['Tafʿīl: كِذَابٌ، كَلَامٌ، تَسْمِيَةٌ، تَكْرَارٌ، كِذَّابٌ. Mufāʿalah: قِتَالٌ. Faʿlalah: قَهْقَرَى، زِلْزَالٌ.'] },
      { q: 'What is a maṣdar mīmī? Which bāb is excluded and why?', a: ['A maṣdar with an extra mīm at the start: مَرْجِعٌ، مَدْخَلٌ، مَحَبَّةٌ، مَسَرَّةٌ.', 'Bāb mufāʿalah — its mīm is part of its normal maṣdar مُفَاعَلَةٌ.'] },
    ],
  }),

  /* ======================= Lesson 9 ======================= */
  build({
    ...K, n: 3,
    title: 'Lesson 9: Ism al-taṣghīr — making a word “little”',
    titleArabic: 'الدَّرْسُ التَّاسِعُ: اسْمُ التَّصْغِيرِ',
    topic: 'Lesson 9 · Ism al-taṣghīr',
    pageRef: 'p. 209',
    keywords: ['Taṣghīr (التصغير)'],
    notes: [
      { heading: 'What is taṣghīr? (read this first)', points: [
        'Taṣghīr = making a noun “little”, like English book → booklet, dog → doggie.',
        'It shows something is small, few, or near: أَصْحَابٌ “friends” → أُصَيْحَابٌ “a few friends”; قَبْلَ “before” → قُبَيْلَ “just before”.',
        'Names often use it for love: حَسَنٌ → حُسَيْنٌ “little Ḥasan”.',
        'Only a declinable (muʿrab) noun can be made diminutive.',
      ] },
      { heading: 'The recipe: فُعَيْلٌ (fuʿayl)', points: [
        'Step 1: put a ḍammah on the 1st letter.',
        'Step 2: put a fatḥah on the 2nd letter.',
        'Step 3: add a sākin yāʾ (يْ) after the 2nd letter.',
        'Example: حَسَنٌ → حُ + سَ + يْ + نٌ = حُسَيْنٌ.',
      ] },
      { heading: 'When do we use fuʿayl? (5 cases)', points: [
        '1. A 3-letter noun: حَسَنٌ → حُسَيْنٌ، قَبْلَ → قُبَيْلَ.',
        '2. Ends in a feminine sign (ة، ـاء، ـى): زَهْرَةٌ → زُهَيْرَةٌ، حَمْرَاءُ → حُمَيْرَاءُ، حُسْنَى → حُسَيْنَى.',
        '3. A dual: قَلَمَانِ → قُلَيْمَانِ.',
        '4. A broken plural on أَفْعَالٌ: أَصْحَابٌ → أُصَيْحَابٌ.',
        '5. Ends in extra ـان: عَطْشَانُ → عُطَيْشَانُ.',
        'The trick for cases 2–5: do the recipe on the first three letters, then stick the ending back on unchanged (ـة، ـاء، ـى، ـانِ، ـان).',
      ] },
    ],
    reading: [
      L('التَّصْغِيرُ: تَقْلِيلُ الشَّيْءِ فِي الْكَيْفِيَّةِ أَوِ الْكَمِّيَّةِ.', 'Taṣghīr: making something less in quality or quantity.', ['أَوِ — kasrah to join: “awi l-kammiyyah”.']),
      L('فُعَيْلٌ: يُضَمُّ الْأَوَّلُ، وَيُفْتَحُ الثَّانِي، وَتُزَادُ يَاءٌ سَاكِنَةٌ ثَالِثَةً.', 'Fuʿayl: the first letter gets ḍammah, the second fatḥah, and a sākin yāʾ is added third.'),
      L('زَهْرَةٌ ← زُهَيْرَةٌ', 'a flower → a small flower', ['Case 2: ة stays.']),
      L('حَمْرَاءُ ← حُمَيْرَاءُ', 'Ḥamrāʾ (name) → little Ḥamrāʾ', ['Case 2: ـاءُ stays; no tanwīn.']),
      L('حُسْنَى ← حُسَيْنَى', 'Ḥusnā (name) → little Ḥusnā', ['Case 2: ـى stays.']),
      L('قَلَمَانِ ← قُلَيْمَانِ', 'two pens → two small pens', ['Case 3: dual ـَانِ stays.']),
      L('أَصْحَابٌ ← أُصَيْحَابٌ', 'friends → a few friends', ['Case 4: afʿāl plural.']),
      L('قَبْلَ ← قُبَيْلَ', 'before → a little before', ['Case 1: e.g. قُبَيْلَ الْمَغْرِبِ “just before Maghrib”.']),
      L('عَطْشَانُ ← عُطَيْشَانُ', 'thirsty → a little thirsty', ['Case 5: extra ـان stays; no tanwīn.']),
      L('حَسَنٌ ← حُسَيْنٌ', 'Ḥasan → little Ḥasan', ['Case 1: plain 3-letter noun.']),
    ],
    rule: [{ heading: 'One-line summary', points: [
      'Taṣghīr = “little”. Recipe fuʿayl: ḍammah · fatḥah · يْ.',
      'Used for: 3-letter nouns, feminine endings, duals, afʿāl plurals, extra ـان — the ending is kept.',
    ] }],
    defs: [{ term: 'Taṣghīr', termArabic: 'التَّصْغِيرُ', definition: 'Making a noun “little” (less in quality or quantity) by the pattern fuʿayl: حَسَنٌ → حُسَيْنٌ.' }],
    drill: [1, 3, 5, 6, 8],
    qa: [
      { q: 'What is taṣghīr?', a: ['Making something less in quality or quantity by a special change in a declinable noun.'] },
      { q: 'How is fuʿayl formed?', a: ['First letter ḍammah, second letter fatḥah, and a sākin yāʾ added as the third letter.'] },
      { q: 'In which five cases is fuʿayl used?', a: ['A three-letter noun; a feminine sign at the end; a dual; a broken plural on afʿāl; an extra alif-nūn at the end.'] },
      { q: 'Make diminutive: زَهْرَةٌ، قَلَمَانِ، أَصْحَابٌ، عَطْشَانُ، حَسَنٌ.', a: ['زُهَيْرَةٌ، قُلَيْمَانِ، أُصَيْحَابٌ، عُطَيْشَانُ، حُسَيْنٌ.'] },
    ],
    rounds: [round('t1', [['قُبَيْلَ', 'just before'], ['الْمَغْرِبِ', 'Maghrib']], 'ab', ['after', 'the west'], 'Diminutive of قَبْلَ: “just before”.')],
  }),
];

/* Exam Prep → Key terms */
export const SARF_GLOSSARY: GlossaryGroup[] = SARF_ENTRIES.map((e) => ({
  heading: e.topic,
  terms: (e.rules?.definitions ?? []).map((d) => ({ term: d.term, arabic: d.termArabic ?? '', meaning: d.definition })),
}));
