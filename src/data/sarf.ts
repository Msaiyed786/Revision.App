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
import type { ReadingLine } from './schema';
import { build, round } from './madinah3-build';

/** Ṣarf lines carry no “why these ḥarakāt” notes — the oral is gardāns and rules. */
const L = (arabic: string, english: string, ..._ignored: unknown[]): ReadingLine => ({ arabic, english });

const K = { kitab: 'sarf', idp: 's' } as const;

const SARF_LIST: Entry[] = [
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
      { heading: 'How to answer in the oral', points: [
        'Name the khāṣṣah → say what it means in one line → name the bāb → give the book’s example → recite that bāb’s gardān (see the Gardāns section).',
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
    drill: [],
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

  /* ======================= Lesson 7 · Gardāns ======================= */
  build({
    ...K, n: 4,
    title: 'Lesson 7: Gardāns of the abwāb (taṣrīf ṣaghīr)',
    titleArabic: 'تَصْرِيفُ الْأَبْوَابِ',
    topic: 'Lesson 7 · Gardāns',
    pageRef: 'pp. 203–205',
    keywords: ['Khawāṣṣ al-abwāb (خواص الأبواب)'],
    notes: [
      { heading: 'What a gardān is', points: [
        'A gardān (taṣrīf ṣaghīr) runs one verb through all its main forms in a fixed order. Each one here uses the example verb from Lesson 7 for that bāb.',
        'Order: māḍī → muḍāriʿ → maṣdar → فَهُوَ ism fāʿil → (passive: وَ + māḍī majhūl → muḍāriʿ majhūl → maṣdar → فَهُوَ ism mafʿūl) → الْأَمْرُ مِنْهُ → وَالنَّهْيُ عَنْهُ → الظَّرْفُ مِنْهُ.',
        'If your teacher recites the parts in a slightly different order, follow your teacher.',
      ] },
      { heading: 'Rules that build every gardān', points: [
        'Lāzim abwāb (tafāʿul, tafaʿʿul, infiʿāl, iftiʿāl here, ifʿilāl, ifʿīlāl, ifʿīʿāl, ifʿiwwāl, tafaʿlul, ifʿinlāl, ifʿillāl, karuma) have NO passive line — there is no object to become nāʾib al-fāʿil.',
        'Muḍāriʿ prefix: ḍammah (يُـ) when the māḍī has 4 letters — ifʿāl يُكْرِمُ، tafʿīl يُكَرِّمُ، mufāʿalah يُخَاصِمُ، faʿlalah يُسَرْوِلُ. Every other bāb: fatḥah (يَـ).',
        'Ism fāʿil (mazīd): take the muḍāriʿ, change يـ to مُـ, kasrah before the last letter: يُكْرِمُ → مُكْرِمٌ.',
        'Ism mafʿūl and ẓarf (mazīd): the same but with fatḥah before the last letter: مُكْرَمٌ. So in mazīd the ẓarf looks exactly like the ism mafʿūl.',
        'Passive (majhūl): māḍī — ḍammah on the first letter, kasrah before the last (أُكْرِمَ، اُسْتُغْفِرَ); muḍāriʿ — ḍammah on the prefix, fatḥah before the last (يُكْرَمُ).',
        'Amr: take the muḍāriʿ, drop the prefix, put sukūn on the end (تُكْرِمُ → أَكْرِمْ). If it then starts with a sukūn, add hamzat waṣl: تَنْكَسِرُ → اِنْكَسِرْ.',
        'Nahy: لَا + muḍāriʿ with sukūn on the end: لَا تُكْرِمْ، لَا تَنْكَسِرْ.',
        'Doubled endings (اِحْمَرَّ، اِقْشَعَرَّ، اِدْهَامَّ) keep the shaddah: amr and nahy end in fatḥah — اِحْمَرَّ، لَا تَحْمَرَّ.',
        'Thulāthī (كَرُمَ، سَمِعَ) is different: ism fāʿil on فَاعِلٌ (سَامِعٌ), ism mafʿūl on مَفْعُولٌ (مَسْمُوعٌ), ẓarf on مَفْعَلٌ (مَسْمَعٌ), ālah on مِفْعَلٌ (مِسْمَعٌ), tafḍīl on أَفْعَلُ (أَسْمَعُ).',
      ] },
    ],
    reading: [
      L('بَابُ الْإِفْعَالِ' + ': ' + 'أَكْرَمَ يُكْرِمُ إِكْرَامًا فَهُوَ مُكْرِمٌ، وَأُكْرِمَ يُكْرَمُ إِكْرَامًا فَهُوَ مُكْرَمٌ، الْأَمْرُ مِنْهُ أَكْرِمْ، وَالنَّهْيُ عَنْهُ لَا تُكْرِمْ، الظَّرْفُ مِنْهُ مُكْرَمٌ', 'Bāb ifʿāl — أَكْرَمَ to honour (mutaʿaddī)'),
      L('بَابُ التَّفْعِيلِ' + ': ' + 'كَرَّمَ يُكَرِّمُ تَكْرِيمًا فَهُوَ مُكَرِّمٌ، وَكُرِّمَ يُكَرَّمُ تَكْرِيمًا فَهُوَ مُكَرَّمٌ، الْأَمْرُ مِنْهُ كَرِّمْ، وَالنَّهْيُ عَنْهُ لَا تُكَرِّمْ، الظَّرْفُ مِنْهُ مُكَرَّمٌ', 'Bāb tafʿīl — كَرَّمَ to honour (mutaʿaddī)'),
      L('بَابُ الْمُفَاعَلَةِ' + ': ' + 'خَاصَمَ يُخَاصِمُ مُخَاصَمَةً وَخِصَامًا فَهُوَ مُخَاصِمٌ، وَخُوصِمَ يُخَاصَمُ مُخَاصَمَةً وَخِصَامًا فَهُوَ مُخَاصَمٌ، الْأَمْرُ مِنْهُ خَاصِمْ، وَالنَّهْيُ عَنْهُ لَا تُخَاصِمْ، الظَّرْفُ مِنْهُ مُخَاصَمٌ', 'Bāb mufāʿalah — خَاصَمَ to argue with (mutaʿaddī)'),
      L('بَابُ التَّفَاعُلِ' + ': ' + 'تَخَاصَمَ يَتَخَاصَمُ تَخَاصُمًا فَهُوَ مُتَخَاصِمٌ، الْأَمْرُ مِنْهُ تَخَاصَمْ، وَالنَّهْيُ عَنْهُ لَا تَتَخَاصَمْ، الظَّرْفُ مِنْهُ مُتَخَاصَمٌ', 'Bāb tafāʿul — تَخَاصَمَ to argue with each other (lāzim)'),
      L('بَابُ التَّفَعُّلِ' + ': ' + 'تَقَطَّعَ يَتَقَطَّعُ تَقَطُّعًا فَهُوَ مُتَقَطِّعٌ، الْأَمْرُ مِنْهُ تَقَطَّعْ، وَالنَّهْيُ عَنْهُ لَا تَتَقَطَّعْ، الظَّرْفُ مِنْهُ مُتَقَطَّعٌ', 'Bāb tafaʿʿul — تَقَطَّعَ to be cut into pieces (lāzim)'),
      L('بَابُ الِانْفِعَالِ' + ': ' + 'اِنْكَسَرَ يَنْكَسِرُ اِنْكِسَارًا فَهُوَ مُنْكَسِرٌ، الْأَمْرُ مِنْهُ اِنْكَسِرْ، وَالنَّهْيُ عَنْهُ لَا تَنْكَسِرْ، الظَّرْفُ مِنْهُ مُنْكَسَرٌ', 'Bāb infiʿāl — اِنْكَسَرَ to break, get broken (lāzim)'),
      L('بَابُ الِافْتِعَالِ' + ': ' + 'اِجْتَمَعَ يَجْتَمِعُ اِجْتِمَاعًا فَهُوَ مُجْتَمِعٌ، الْأَمْرُ مِنْهُ اِجْتَمِعْ، وَالنَّهْيُ عَنْهُ لَا تَجْتَمِعْ، الظَّرْفُ مِنْهُ مُجْتَمَعٌ', 'Bāb iftiʿāl — اِجْتَمَعَ to gather (lāzim)'),
      L('بَابُ الِاسْتِفْعَالِ' + ': ' + 'اِسْتَغْفَرَ يَسْتَغْفِرُ اِسْتِغْفَارًا فَهُوَ مُسْتَغْفِرٌ، وَاسْتُغْفِرَ يُسْتَغْفَرُ اِسْتِغْفَارًا فَهُوَ مُسْتَغْفَرٌ، الْأَمْرُ مِنْهُ اِسْتَغْفِرْ، وَالنَّهْيُ عَنْهُ لَا تَسْتَغْفِرْ، الظَّرْفُ مِنْهُ مُسْتَغْفَرٌ', 'Bāb istifʿāl — اِسْتَغْفَرَ to ask forgiveness (mutaʿaddī)'),
      L('بَابُ الِافْعِلَالِ' + ': ' + 'اِحْمَرَّ يَحْمَرُّ اِحْمِرَارًا فَهُوَ مُحْمَرٌّ، الْأَمْرُ مِنْهُ اِحْمَرَّ، وَالنَّهْيُ عَنْهُ لَا تَحْمَرَّ، الظَّرْفُ مِنْهُ مُحْمَرٌّ', 'Bāb ifʿilāl — اِحْمَرَّ to become red (lāzim)'),
      L('بَابُ الِافْعِيلَالِ' + ': ' + 'اِدْهَامَّ يَدْهَامُّ اِدْهِيمَامًا فَهُوَ مُدْهَامٌّ، الْأَمْرُ مِنْهُ اِدْهَامَّ، وَالنَّهْيُ عَنْهُ لَا تَدْهَامَّ، الظَّرْفُ مِنْهُ مُدْهَامٌّ', 'Bāb ifʿīlāl — اِدْهَامَّ to become very black (lāzim)'),
      L('بَابُ الِافْعِيعَالِ' + ': ' + 'اِخْشَوْشَنَ يَخْشَوْشِنُ اِخْشِيشَانًا فَهُوَ مُخْشَوْشِنٌ، الْأَمْرُ مِنْهُ اِخْشَوْشِنْ، وَالنَّهْيُ عَنْهُ لَا تَخْشَوْشِنْ، الظَّرْفُ مِنْهُ مُخْشَوْشَنٌ', 'Bāb ifʿīʿāl — اِخْشَوْشَنَ to become very rough (lāzim)'),
      L('بَابُ الِافْعِوَّالِ' + ': ' + 'اِجْلَوَّذَ يَجْلَوِّذُ اِجْلِوَّاذًا فَهُوَ مُجْلَوِّذٌ، الْأَمْرُ مِنْهُ اِجْلَوِّذْ، وَالنَّهْيُ عَنْهُ لَا تَجْلَوِّذْ، الظَّرْفُ مِنْهُ مُجْلَوَّذٌ', 'Bāb ifʿiwwāl — اِجْلَوَّذَ to walk fast (lāzim)'),
      L('بَابُ الْفَعْلَلَةِ' + ': ' + 'سَرْوَلَ يُسَرْوِلُ سَرْوَلَةً فَهُوَ مُسَرْوِلٌ، وَسُرْوِلَ يُسَرْوَلُ سَرْوَلَةً فَهُوَ مُسَرْوَلٌ، الْأَمْرُ مِنْهُ سَرْوِلْ، وَالنَّهْيُ عَنْهُ لَا تُسَرْوِلْ، الظَّرْفُ مِنْهُ مُسَرْوَلٌ', 'Bāb faʿlalah (4-letter) — سَرْوَلَ to dress in trousers (mutaʿaddī)'),
      L('بَابُ التَّفَعْلُلِ' + ': ' + 'تَسَرْوَلَ يَتَسَرْوَلُ تَسَرْوُلًا فَهُوَ مُتَسَرْوِلٌ، الْأَمْرُ مِنْهُ تَسَرْوَلْ، وَالنَّهْيُ عَنْهُ لَا تَتَسَرْوَلْ، الظَّرْفُ مِنْهُ مُتَسَرْوَلٌ', 'Bāb tafaʿlul (4-letter) — تَسَرْوَلَ to put on trousers (lāzim)'),
      L('بَابُ الِافْعِنْلَالِ' + ': ' + 'اِحْرَنْجَمَ يَحْرَنْجِمُ اِحْرِنْجَامًا فَهُوَ مُحْرَنْجِمٌ، الْأَمْرُ مِنْهُ اِحْرَنْجِمْ، وَالنَّهْيُ عَنْهُ لَا تَحْرَنْجِمْ، الظَّرْفُ مِنْهُ مُحْرَنْجَمٌ', 'Bāb ifʿinlāl (4-letter) — اِحْرَنْجَمَ to gather (lāzim)'),
      L('بَابُ الِافْعِلَّالِ' + ': ' + 'اِقْشَعَرَّ يَقْشَعِرُّ اِقْشِعْرَارًا فَهُوَ مُقْشَعِرٌّ، الْأَمْرُ مِنْهُ اِقْشَعِرَّ، وَالنَّهْيُ عَنْهُ لَا تَقْشَعِرَّ، الظَّرْفُ مِنْهُ مُقْشَعَرٌّ', 'Bāb ifʿillāl (4-letter) — اِقْشَعَرَّ to shiver (lāzim)'),
      L('كَرُمَ يَكْرُمُ' + ': ' + 'كَرُمَ يَكْرُمُ كَرَامَةً فَهُوَ كَرِيمٌ، الْأَمْرُ مِنْهُ اُكْرُمْ، وَالنَّهْيُ عَنْهُ لَا تَكْرُمْ، الظَّرْفُ مِنْهُ مَكْرَمٌ، وَأَفْعَلُ التَّفْضِيلِ مِنْهُ أَكْرَمُ', 'Thulāthī karuma yakrumu — to be noble (always lāzim)'),
      L('سَمِعَ يَسْمَعُ' + ': ' + 'سَمِعَ يَسْمَعُ سَمْعًا فَهُوَ سَامِعٌ، وَسُمِعَ يُسْمَعُ سَمْعًا فَهُوَ مَسْمُوعٌ، الْأَمْرُ مِنْهُ اِسْمَعْ، وَالنَّهْيُ عَنْهُ لَا تَسْمَعْ، الظَّرْفُ مِنْهُ مَسْمَعٌ، وَالْآلَةُ مِنْهُ مِسْمَعٌ، وَأَفْعَلُ التَّفْضِيلِ مِنْهُ أَسْمَعُ', 'Thulāthī samiʿa yasmaʿu — to hear (this verb is mutaʿaddī; the bāb is mostly lāzim, e.g. فَرِحَ)'),
    ],
    rule: [{ heading: 'Quick check before you recite', points: [
      'Is it lāzim? → no passive line.',
      'Is the māḍī 4 letters (أَفْعَلَ، فَعَّلَ، فَاعَلَ، فَعْلَلَ)? → muḍāriʿ starts with يُـ.',
      'مُـ + kasrah = doer; مُـ + fatḥah = done-to and place.',
    ] }],
    drill: [],
    qa: [
      { q: 'Recite the gardān of بَابُ الْإِفْعَالِ (Bāb ifʿāl).', a: ['أَكْرَمَ يُكْرِمُ إِكْرَامًا فَهُوَ مُكْرِمٌ، وَأُكْرِمَ يُكْرَمُ إِكْرَامًا فَهُوَ مُكْرَمٌ، الْأَمْرُ مِنْهُ أَكْرِمْ، وَالنَّهْيُ عَنْهُ لَا تُكْرِمْ، الظَّرْفُ مِنْهُ مُكْرَمٌ'] },
      { q: 'Recite the gardān of بَابُ التَّفْعِيلِ (Bāb tafʿīl).', a: ['كَرَّمَ يُكَرِّمُ تَكْرِيمًا فَهُوَ مُكَرِّمٌ، وَكُرِّمَ يُكَرَّمُ تَكْرِيمًا فَهُوَ مُكَرَّمٌ، الْأَمْرُ مِنْهُ كَرِّمْ، وَالنَّهْيُ عَنْهُ لَا تُكَرِّمْ، الظَّرْفُ مِنْهُ مُكَرَّمٌ'] },
      { q: 'Recite the gardān of بَابُ الْمُفَاعَلَةِ (Bāb mufāʿalah).', a: ['خَاصَمَ يُخَاصِمُ مُخَاصَمَةً وَخِصَامًا فَهُوَ مُخَاصِمٌ، وَخُوصِمَ يُخَاصَمُ مُخَاصَمَةً وَخِصَامًا فَهُوَ مُخَاصَمٌ، الْأَمْرُ مِنْهُ خَاصِمْ، وَالنَّهْيُ عَنْهُ لَا تُخَاصِمْ، الظَّرْفُ مِنْهُ مُخَاصَمٌ'] },
      { q: 'Recite the gardān of بَابُ التَّفَاعُلِ (Bāb tafāʿul).', a: ['تَخَاصَمَ يَتَخَاصَمُ تَخَاصُمًا فَهُوَ مُتَخَاصِمٌ، الْأَمْرُ مِنْهُ تَخَاصَمْ، وَالنَّهْيُ عَنْهُ لَا تَتَخَاصَمْ، الظَّرْفُ مِنْهُ مُتَخَاصَمٌ'] },
      { q: 'Recite the gardān of بَابُ التَّفَعُّلِ (Bāb tafaʿʿul).', a: ['تَقَطَّعَ يَتَقَطَّعُ تَقَطُّعًا فَهُوَ مُتَقَطِّعٌ، الْأَمْرُ مِنْهُ تَقَطَّعْ، وَالنَّهْيُ عَنْهُ لَا تَتَقَطَّعْ، الظَّرْفُ مِنْهُ مُتَقَطَّعٌ'] },
      { q: 'Recite the gardān of بَابُ الِانْفِعَالِ (Bāb infiʿāl).', a: ['اِنْكَسَرَ يَنْكَسِرُ اِنْكِسَارًا فَهُوَ مُنْكَسِرٌ، الْأَمْرُ مِنْهُ اِنْكَسِرْ، وَالنَّهْيُ عَنْهُ لَا تَنْكَسِرْ، الظَّرْفُ مِنْهُ مُنْكَسَرٌ'] },
      { q: 'Recite the gardān of بَابُ الِافْتِعَالِ (Bāb iftiʿāl).', a: ['اِجْتَمَعَ يَجْتَمِعُ اِجْتِمَاعًا فَهُوَ مُجْتَمِعٌ، الْأَمْرُ مِنْهُ اِجْتَمِعْ، وَالنَّهْيُ عَنْهُ لَا تَجْتَمِعْ، الظَّرْفُ مِنْهُ مُجْتَمَعٌ'] },
      { q: 'Recite the gardān of بَابُ الِاسْتِفْعَالِ (Bāb istifʿāl).', a: ['اِسْتَغْفَرَ يَسْتَغْفِرُ اِسْتِغْفَارًا فَهُوَ مُسْتَغْفِرٌ، وَاسْتُغْفِرَ يُسْتَغْفَرُ اِسْتِغْفَارًا فَهُوَ مُسْتَغْفَرٌ، الْأَمْرُ مِنْهُ اِسْتَغْفِرْ، وَالنَّهْيُ عَنْهُ لَا تَسْتَغْفِرْ، الظَّرْفُ مِنْهُ مُسْتَغْفَرٌ'] },
      { q: 'Recite the gardān of بَابُ الِافْعِلَالِ (Bāb ifʿilāl).', a: ['اِحْمَرَّ يَحْمَرُّ اِحْمِرَارًا فَهُوَ مُحْمَرٌّ، الْأَمْرُ مِنْهُ اِحْمَرَّ، وَالنَّهْيُ عَنْهُ لَا تَحْمَرَّ، الظَّرْفُ مِنْهُ مُحْمَرٌّ'] },
      { q: 'Recite the gardān of بَابُ الِافْعِيلَالِ (Bāb ifʿīlāl).', a: ['اِدْهَامَّ يَدْهَامُّ اِدْهِيمَامًا فَهُوَ مُدْهَامٌّ، الْأَمْرُ مِنْهُ اِدْهَامَّ، وَالنَّهْيُ عَنْهُ لَا تَدْهَامَّ، الظَّرْفُ مِنْهُ مُدْهَامٌّ'] },
      { q: 'Recite the gardān of بَابُ الِافْعِيعَالِ (Bāb ifʿīʿāl).', a: ['اِخْشَوْشَنَ يَخْشَوْشِنُ اِخْشِيشَانًا فَهُوَ مُخْشَوْشِنٌ، الْأَمْرُ مِنْهُ اِخْشَوْشِنْ، وَالنَّهْيُ عَنْهُ لَا تَخْشَوْشِنْ، الظَّرْفُ مِنْهُ مُخْشَوْشَنٌ'] },
      { q: 'Recite the gardān of بَابُ الِافْعِوَّالِ (Bāb ifʿiwwāl).', a: ['اِجْلَوَّذَ يَجْلَوِّذُ اِجْلِوَّاذًا فَهُوَ مُجْلَوِّذٌ، الْأَمْرُ مِنْهُ اِجْلَوِّذْ، وَالنَّهْيُ عَنْهُ لَا تَجْلَوِّذْ، الظَّرْفُ مِنْهُ مُجْلَوَّذٌ'] },
      { q: 'Recite the gardān of بَابُ الْفَعْلَلَةِ (Bāb faʿlalah (4-letter)).', a: ['سَرْوَلَ يُسَرْوِلُ سَرْوَلَةً فَهُوَ مُسَرْوِلٌ، وَسُرْوِلَ يُسَرْوَلُ سَرْوَلَةً فَهُوَ مُسَرْوَلٌ، الْأَمْرُ مِنْهُ سَرْوِلْ، وَالنَّهْيُ عَنْهُ لَا تُسَرْوِلْ، الظَّرْفُ مِنْهُ مُسَرْوَلٌ'] },
      { q: 'Recite the gardān of بَابُ التَّفَعْلُلِ (Bāb tafaʿlul (4-letter)).', a: ['تَسَرْوَلَ يَتَسَرْوَلُ تَسَرْوُلًا فَهُوَ مُتَسَرْوِلٌ، الْأَمْرُ مِنْهُ تَسَرْوَلْ، وَالنَّهْيُ عَنْهُ لَا تَتَسَرْوَلْ، الظَّرْفُ مِنْهُ مُتَسَرْوَلٌ'] },
      { q: 'Recite the gardān of بَابُ الِافْعِنْلَالِ (Bāb ifʿinlāl (4-letter)).', a: ['اِحْرَنْجَمَ يَحْرَنْجِمُ اِحْرِنْجَامًا فَهُوَ مُحْرَنْجِمٌ، الْأَمْرُ مِنْهُ اِحْرَنْجِمْ، وَالنَّهْيُ عَنْهُ لَا تَحْرَنْجِمْ، الظَّرْفُ مِنْهُ مُحْرَنْجَمٌ'] },
      { q: 'Recite the gardān of بَابُ الِافْعِلَّالِ (Bāb ifʿillāl (4-letter)).', a: ['اِقْشَعَرَّ يَقْشَعِرُّ اِقْشِعْرَارًا فَهُوَ مُقْشَعِرٌّ، الْأَمْرُ مِنْهُ اِقْشَعِرَّ، وَالنَّهْيُ عَنْهُ لَا تَقْشَعِرَّ، الظَّرْفُ مِنْهُ مُقْشَعَرٌّ'] },
      { q: 'Recite the gardān of كَرُمَ يَكْرُمُ (Thulāthī karuma yakrumu).', a: ['كَرُمَ يَكْرُمُ كَرَامَةً فَهُوَ كَرِيمٌ، الْأَمْرُ مِنْهُ اُكْرُمْ، وَالنَّهْيُ عَنْهُ لَا تَكْرُمْ، الظَّرْفُ مِنْهُ مَكْرَمٌ، وَأَفْعَلُ التَّفْضِيلِ مِنْهُ أَكْرَمُ'] },
      { q: 'Recite the gardān of سَمِعَ يَسْمَعُ (Thulāthī samiʿa yasmaʿu).', a: ['سَمِعَ يَسْمَعُ سَمْعًا فَهُوَ سَامِعٌ، وَسُمِعَ يُسْمَعُ سَمْعًا فَهُوَ مَسْمُوعٌ، الْأَمْرُ مِنْهُ اِسْمَعْ، وَالنَّهْيُ عَنْهُ لَا تَسْمَعْ، الظَّرْفُ مِنْهُ مَسْمَعٌ، وَالْآلَةُ مِنْهُ مِسْمَعٌ، وَأَفْعَلُ التَّفْضِيلِ مِنْهُ أَسْمَعُ'] },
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
    drill: [],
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
    drill: [],
    qa: [
      { q: 'What is taṣghīr?', a: ['Making something less in quality or quantity by a special change in a declinable noun.'] },
      { q: 'How is fuʿayl formed?', a: ['First letter ḍammah, second letter fatḥah, and a sākin yāʾ added as the third letter.'] },
      { q: 'In which five cases is fuʿayl used?', a: ['A three-letter noun; a feminine sign at the end; a dual; a broken plural on afʿāl; an extra alif-nūn at the end.'] },
      { q: 'Make diminutive: زَهْرَةٌ، قَلَمَانِ، أَصْحَابٌ، عَطْشَانُ، حَسَنٌ.', a: ['زُهَيْرَةٌ، قُلَيْمَانِ، أُصَيْحَابٌ، عُطَيْشَانُ، حُسَيْنٌ.'] },
    ],
    rounds: [round('t1', [['قُبَيْلَ', 'just before'], ['الْمَغْرِبِ', 'Maghrib']], 'ab', ['after', 'the west'], 'Diminutive of قَبْلَ: “just before”.')],
  }),
];

/** Lesson 7, its gardāns, Lesson 8, Lesson 9 — numbered in that order. */
export const SARF_ENTRIES: Entry[] = SARF_LIST.map((e, i) => ({
  ...e,
  position: i + 1,
  // Ṣarf has no Arabic text to read: lessons are explanation + rules; only the gardāns section keeps its cards.
  arabic: '',
  translation: '',
  translationRounds: [],
  reading: e.id === 'sarf-4' ? e.reading : [],
  rules: e.rules && { ...e.rules, examples: [] },
}));

/* Exam Prep → Key terms */
export const SARF_GLOSSARY: GlossaryGroup[] = SARF_ENTRIES.filter((e) => e.rules?.definitions.length).map((e) => ({
  heading: e.topic,
  terms: (e.rules?.definitions ?? []).map((d) => ({ term: d.term, arabic: d.termArabic ?? '', meaning: d.definition })),
}));
