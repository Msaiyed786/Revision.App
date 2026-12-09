/* ==========================================================================
   Uṣūl al-Shāshī — al-Istiʿārah, al-Ṣarīḥ wa al-Kināyah, al-Mutaqābilāt
   (seed for the `shashi` kitab)
   --------------------------------------------------------------------------
   Syllabus: from «فَصْلٌ فِي تَعْرِيفِ طَرِيقِ الِاسْتِعَارَةِ» through
   «فَصْلٌ فِي الصَّرِيحِ وَالْكِنَايَةِ» and «فَصْلٌ فِي الْمُتَقَابِلَاتِ», to
   «حَتَّى يَأْتِيَ الْبَيَانُ».

   Matn: the first two faṣls follow the class book (Uṣūl al-Shāshī maʿa Aḥsan
   al-Ḥawāshī, screenshots); the glosses (ḥawāshī) feed the notes. Faṣl
   al-Mutaqābilāt follows the Shamela text (no. 6302, via OpenITI), with its
   typos corrected. Page numbers were not visible, so entries carry no pageRef.

   Ids are stable: entries `shashi-{n}`, prompts `s{n}-p{k}`, rounds `s{n}-t{k}`.
   ========================================================================== */

import type { Entry } from './schema';

const entry1: Entry = {
  id: 'shashi-1',
  kitabId: 'shashi',
  position: 1,
  title: 'Istiʿārah: the two ways · ʿillah and ḥukm',
  titleArabic: 'فَصْلٌ فِي تَعْرِيفِ طَرِيقِ الِاسْتِعَارَةِ',
  topic: 'al-Istiʿārah (1) — two-sided borrowing',
  keywords: ['Istiʿārah (استعارة)', 'Majāz (مجاز)', 'ʿIllah (علة)', 'Ḥukm (حكم)', 'Diyānah & Qaḍāʾ (ديانة وقضاء)'],
  arabic:
    'فَصْلٌ فِي تَعْرِيفِ طَرِيقِ الِاسْتِعَارَةِ: اعْلَمْ أَنَّ الِاسْتِعَارَةَ فِي أَحْكَامِ الشَّرْعِ مُطَّرِدَةٌ بِطَرِيقَيْنِ: أَحَدُهُمَا لِوُجُودِ الِاتِّصَالِ بَيْنَ الْعِلَّةِ وَالْحُكْمِ، وَالثَّانِي لِوُجُودِ الِاتِّصَالِ بَيْنَ السَّبَبِ الْمَحْضِ وَالْحُكْمِ. فَالْأَوَّلُ مِنْهُمَا يُوجِبُ صِحَّةَ الِاسْتِعَارَةِ مِنَ الطَّرَفَيْنِ، وَالثَّانِي يُوجِبُ صِحَّتَهَا مِنْ أَحَدِ الطَّرَفَيْنِ، وَهُوَ اسْتِعَارَةُ الْأَصْلِ لِلْفَرْعِ. مِثَالُ الْأَوَّلِ فِيمَا إِذَا قَالَ: إِنْ مَلَكْتُ عَبْدًا فَهُوَ حُرٌّ، فَمَلَكَ نِصْفَ الْعَبْدِ فَبَاعَهُ ثُمَّ مَلَكَ النِّصْفَ الْآخَرَ لَمْ يَعْتِقْ؛ إِذْ لَمْ يَجْتَمِعْ فِي مِلْكِهِ كُلُّ الْعَبْدِ. وَلَوْ قَالَ: إِنِ اشْتَرَيْتُ عَبْدًا فَهُوَ حُرٌّ، فَاشْتَرَى نِصْفَ الْعَبْدِ فَبَاعَهُ ثُمَّ اشْتَرَى النِّصْفَ الْآخَرَ عَتَقَ النِّصْفُ الثَّانِي. وَلَوْ عَنَى بِالْمِلْكِ الشِّرَاءَ أَوْ بِالشِّرَاءِ الْمِلْكَ صَحَّتْ نِيَّتُهُ بِطَرِيقِ الْمَجَازِ؛ لِأَنَّ الشِّرَاءَ عِلَّةُ الْمِلْكِ وَالْمِلْكَ حُكْمُهُ، فَعَمَّتِ الِاسْتِعَارَةُ بَيْنَ الْعِلَّةِ وَالْمَعْلُولِ مِنَ الطَّرَفَيْنِ، إِلَّا أَنَّهُ فِيمَا يَكُونُ تَخْفِيفًا فِي حَقِّهِ لَا يُصَدَّقُ فِي حَقِّ الْقَضَاءِ خَاصَّةً لِمَعْنَى التُّهْمَةِ، لَا لِعَدَمِ صِحَّةِ الِاسْتِعَارَةِ.',
  translation:
    'Section on how istiʿārah works. Know that istiʿārah (borrowing a word for another meaning) in the rulings of the Sharīʿah runs consistently in two ways: the first, because of a connection between a cause (ʿillah) and its ruling (ḥukm); the second, because of a connection between a pure cause (sabab maḥḍ) and the ruling. The first makes borrowing valid from both sides; the second makes it valid from one side only, namely borrowing the root for the branch. An example of the first: if he says, “If I own a slave, he is free,” then owns half a slave, sells it, and then owns the other half, he is not freed, since the whole slave never came together in his ownership. But if he says, “If I buy a slave, he is free,” then buys half a slave, sells it, and then buys the other half, the second half is freed. If by “owning” he meant buying, or by “buying” owning, his intention is valid by way of majāz, because buying is the cause of ownership and ownership is its ruling, so borrowing runs between cause and effect from both sides — except that where it lightens matters for himself he is not believed in court specifically, because of suspicion (tuhmah), not because the borrowing is invalid.',
  explanation: [
    {
      heading: 'Definition',
      points: [
        'Istiʿārah: using a word in a figurative (majāzī) meaning on the basis of a legal/logical connection (ittiṣāl) between its literal meaning (ḥaqīqah) and the figurative one.',
        'Gloss: طَرِيقُ الِاسْتِعَارَةِ = “the route that leads to a valid istiʿārah”.',
        'مُطَّرِدَةٌ — “runs consistently”: wherever one of these two connections exists, borrowing is valid.',
      ],
    },
    {
      heading: 'The two ways istiʿārah operates in fiqh',
      points: [
        '1. Connection between the ʿillah (effective cause) and the ḥukm (ruling) → valid BOTH ways: the cause may be borrowed for the ruling and the ruling for the cause.',
        '2. Connection between a sabab maḥḍ (pure cause) and the ḥukm → valid ONE way only: the root (aṣl = the cause) may be borrowed for the branch (farʿ = the ruling), never the branch for the root.',
        'Why the difference: an ʿillah and its ruling are bound together — each needs the other (buying exists for ownership; ownership comes from buying) — so each can stand for the other. A sabab maḥḍ only leads to the ruling; the ruling does not need it, so the bond runs one way.',
      ],
    },
    {
      heading: 'Example of the first way: “owning” and “buying”',
      points: [
        'Shirāʾ (buying) is the ʿillah of milk (ownership); milk is its ḥukm.',
        '“If I own (malaktu) a slave, he is free”: he owns half, sells it, then owns the other half → NOT freed, because full ownership never gathered at one time (fī waqtin wāḥid).',
        '“If I buy (ishtaraytu) a slave, he is free”: he buys half, sells it, then buys the other half → the second half IS freed, because buying is complete with each purchase, whether or not ownership gathers.',
      ],
    },
    {
      heading: 'Intention and the judicial exception',
      points: [
        'If he meant “buying” by “owning”, or “owning” by “buying”, his intention is valid as majāz — before Allah (diyānatan).',
        'But where his claimed meaning reduces his own obligation (e.g. he said “If I buy…” and claims he meant “own”, so the second half would not be freed), the judge does not accept it (lā yuṣaddaqu qaḍāʾan) — because of suspicion of evasion (tuhmah), NOT because the metaphor is invalid.',
        'Where his intention makes things harder for him (he said “If I own…” and meant “buy”), he is believed even in court.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'لَمْ يَعْتِقْ — from عَتَقَ يَعْتِقُ: “he did not become free”.',
        'وَالْمِلْكَ حُكْمُهُ — الْمِلْكَ is accusative, joined to اسم أَنَّ (الشِّرَاءَ): “and that ownership is its ruling”.',
        'لَا يُصَدَّقُ فِي حَقِّ الْقَضَاءِ — “he is not believed as far as the court is concerned”; gloss: فيُصدَّق ديانةً لا قضاءً.',
      ],
    },
  ],
  madhhab: {
    hanafi: {
      summary:
        'Borrowing between an ʿillah and its ḥukm works both ways; between a sabab maḥḍ and its ḥukm only the cause may stand for the ruling.',
      reading:
        'Majāz needs a connection (ittiṣāl) of meaning or of cause. In the Sharīʿah, the strongest connection is causal: an ʿillah and its effect are inseparable, so the word for either may be used for the other.',
      rulings: [
        '“If I own a slave…”: ownership must gather in one time — half then half does not free him.',
        '“If I buy a slave…”: each purchase counts — the second half is freed.',
        'Intending one by the other is valid diyānatan; in court he is not believed where it lightens his liability.',
      ],
      references: ['Uṣūl al-Shāshī with Aḥsan al-Ḥawāshī — Faṣl fī taʿrīf ṭarīq al-istiʿārah', 'Nūr al-Anwār — Bāb al-ḥaqīqah wa al-majāz'],
    },
    shafii: {
      summary:
        'Majāz is valid whenever there is a recognised relation (ʿalāqah) and an indicator (qarīnah); the Shāfiʿīs do not build the two-way / one-way scheme on ʿillah and sabab.',
      reading:
        'Their uṣūl lists relations such as cause–effect, part–whole and what something will become; any of them, with a qarīnah, allows majāz in either direction.',
      rulings: [
        'Intending one meaning of a word by another is accepted between him and Allah; in court the apparent meaning is applied where he claims a lighter meaning.',
      ],
      references: ['al-Isnawī, Nihāyat al-Sūl', 'al-Zarkashī, al-Baḥr al-Muḥīṭ'],
    },
    others: [
      {
        school: 'Mālikī',
        summary: 'Majāz needs a relation and a qarīnah; intention is accepted diyānatan, and in court where it is plausible.',
        rulings: [],
      },
      {
        school: 'Ḥanbalī',
        summary: 'Like the majority: majāz by relation and qarīnah; intention in oaths and conditional freeing is followed where the wording can bear it.',
        rulings: [],
      },
    ],
  },
  examPaper: [
    {
      id: 's1-p1',
      kind: 'translation',
      prompt:
        'Translate: اعْلَمْ أَنَّ الِاسْتِعَارَةَ فِي أَحْكَامِ الشَّرْعِ مُطَّرِدَةٌ بِطَرِيقَيْنِ: أَحَدُهُمَا لِوُجُودِ الِاتِّصَالِ بَيْنَ الْعِلَّةِ وَالْحُكْمِ، وَالثَّانِي لِوُجُودِ الِاتِّصَالِ بَيْنَ السَّبَبِ الْمَحْضِ وَالْحُكْمِ.',
      modelAnswer: [
        'Know that istiʿārah in the rulings of the Sharīʿah runs consistently in two ways: the first because of a connection between a cause (ʿillah) and the ruling, and the second because of a connection between a pure cause (sabab maḥḍ) and the ruling.',
      ],
      criteria: [
        { id: 'c1', text: 'مُطَّرِدَةٌ: runs consistently / applies regularly.', marks: 2 },
        { id: 'c2', text: 'الِاتِّصَال: connection; الْعِلَّة: effective cause.', marks: 2 },
        { id: 'c3', text: 'السَّبَبُ الْمَحْضُ: pure cause.', marks: 2 },
      ],
    },
    {
      id: 's1-p2',
      kind: 'rule',
      prompt: 'State the two ways istiʿārah operates in the rulings of the Sharīʿah, and how they differ in reversibility. Give the reason for the difference.',
      modelAnswer: [
        '1. ʿIllah and ḥukm: valid from both sides — the cause for the ruling and the ruling for the cause.',
        '2. Sabab maḥḍ and ḥukm: valid from one side only — the root (aṣl) for the branch (farʿ), never the branch for the root.',
        'Reason: an ʿillah and its ruling are mutually bound; a sabab maḥḍ only leads to the ruling without the ruling depending on it.',
      ],
      criteria: [
        { id: 'c1', text: 'ʿIllah–ḥukm: both ways.', marks: 2 },
        { id: 'c2', text: 'Sabab maḥḍ–ḥukm: one way, aṣl for farʿ.', marks: 2 },
        { id: 'c3', text: 'Reason for the difference.', marks: 2 },
      ],
    },
    {
      id: 's1-p3',
      kind: 'examples',
      prompt: 'Explain al-Shāshī’s example of the first way: “If I own a slave he is free” and “If I buy a slave he is free”, including the role of intention and the court.',
      modelAnswer: [
        'Buying is the ʿillah of ownership; ownership is its ḥukm.',
        '“If I own…”: owns half, sells, owns the other half → not freed: the whole slave never gathered in his ownership.',
        '“If I buy…”: buys half, sells, buys the other half → the second half is freed.',
        'Meaning one by the other is valid as majāz (both ways). Where it lightens his liability he is not believed qaḍāʾan, because of tuhmah — not because the istiʿārah is invalid.',
      ],
      criteria: [
        { id: 'c1', text: 'Shirāʾ = ʿillah, milk = ḥukm.', marks: 2 },
        { id: 'c2', text: 'Both outcomes correct, with reasons.', marks: 3 },
        { id: 'c3', text: 'Intention valid both ways.', marks: 1 },
        { id: 'c4', text: 'Court exception: tuhmah, not invalid majāz.', marks: 2 },
      ],
    },
    {
      id: 's1-p4',
      kind: 'custom',
      label: 'Multiple choice',
      prompt:
        'Zayd says, “If I buy a slave, he is free,” buys half a slave, sells it, then buys the other half. He claims he meant “own”. The result in court is: (a) the second half is freed (b) nothing is freed (c) the whole slave is freed (d) the oath is void',
      modelAnswer: [
        '(a) — his claim would lighten his liability, so the judge does not accept it (tuhmah). Before Allah, his intention is valid and the half is not freed.',
      ],
      criteria: [
        { id: 'c1', text: 'Chose (a).', marks: 1 },
        { id: 'c2', text: 'Reason: not believed qaḍāʾan due to tuhmah; valid diyānatan.', marks: 2 },
      ],
    },
    {
      id: 's1-p5',
      kind: 'custom',
      label: 'Scenario',
      prompt:
        'Bakr says, “If I own a slave, he is free,” and adds, “I meant: if I buy one.” He buys half a slave, sells it, then buys the other half. Is the second half freed?',
      modelAnswer: [
        'Yes. Borrowing “owning” for “buying” is valid (ʿillah–ḥukm works both ways), and here his intention is against his own interest, so he is believed even in court: the second half is freed upon purchase.',
      ],
      criteria: [
        { id: 'c1', text: 'Second half freed.', marks: 1 },
        { id: 'c2', text: 'Borrowing valid both ways.', marks: 2 },
        { id: 'c3', text: 'Believed in court because it is against him.', marks: 2 },
      ],
    },
    {
      id: 's1-p6',
      kind: 'oral',
      label: 'Flashcard',
      prompt: 'Q: What are the two ways istiʿārah operates in fiqh, and how do they differ in reversibility?',
      modelAnswer: ['(1) ʿIllah and ḥukm — valid both ways; (2) sabab maḥḍ and ḥukm — valid one way only: root for branch, never branch for root.'],
      criteria: [
        { id: 'c1', text: 'ʿIllah–ḥukm both ways.', marks: 1 },
        { id: 'c2', text: 'Sabab maḥḍ one way.', marks: 1 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 's1-t1',
      chunks: [
        { id: 'a', arabic: 'فَالْأَوَّلُ مِنْهُمَا', english: 'The first of them' },
        { id: 'b', arabic: 'يُوجِبُ', english: 'makes' },
        { id: 'c', arabic: 'صِحَّةَ الِاسْتِعَارَةِ', english: 'borrowing valid' },
        { id: 'd', arabic: 'مِنَ الطَّرَفَيْنِ', english: 'from both sides' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['from one side', 'forbids'],
      note: 'Straight order — يُوجِبُ صِحَّةَ is best rendered “makes … valid”.',
    },
    {
      id: 's1-t2',
      chunks: [
        { id: 'a', arabic: 'إِذْ', english: 'since' },
        { id: 'b', arabic: 'لَمْ يَجْتَمِعْ', english: 'never came together' },
        { id: 'c', arabic: 'فِي مِلْكِهِ', english: 'in his ownership' },
        { id: 'd', arabic: 'كُلُّ الْعَبْدِ', english: 'the whole slave' },
      ],
      englishOrder: ['a', 'd', 'b', 'c'],
      decoys: ['half the slave', 'in his hand'],
      note: 'The fāʿil كُلُّ الْعَبْدِ comes last in Arabic; English puts it before the verb.',
    },
    {
      id: 's1-t3',
      chunks: [
        { id: 'a', arabic: 'ثُمَّ اشْتَرَى النِّصْفَ الْآخَرَ', english: 'then he bought the other half' },
        { id: 'b', arabic: 'عَتَقَ', english: 'was freed' },
        { id: 'c', arabic: 'النِّصْفُ الثَّانِي', english: 'the second half' },
      ],
      englishOrder: ['a', 'c', 'b'],
      decoys: ['was sold', 'the first half'],
      note: 'Verb–subject (عَتَقَ النِّصْفُ) becomes “the second half was freed”.',
    },
  ],
};

const entry2: Entry = {
  id: 'shashi-2',
  kitabId: 'shashi',
  position: 2,
  title: 'Istiʿārah: the sabab maḥḍ · freeing and divorce',
  titleArabic: 'حَرَّرْتُكِ وَطَلَّقْتُكِ',
  topic: 'al-Istiʿārah (2) — one-sided borrowing',
  keywords: ['Istiʿārah (استعارة)', 'Sabab Maḥḍ (سبب محض)', 'Taḥrīr (تحرير)', 'Ṭalāq Bāʾin (طلاق بائن)', 'Rajʿī (رجعي)'],
  arabic:
    'وَمِثَالُ الثَّانِي إِذَا قَالَ لِامْرَأَتِهِ: «حَرَّرْتُكِ» وَنَوَى بِهِ الطَّلَاقَ يَصِحُّ؛ لِأَنَّ التَّحْرِيرَ بِحَقِيقَتِهِ يُوجِبُ زَوَالَ مِلْكِ الْبُضْعِ بِوَاسِطَةِ زَوَالِ مِلْكِ الرَّقَبَةِ، فَكَانَ سَبَبًا مَحْضًا لِزَوَالِ مِلْكِ الْمُتْعَةِ، فَجَازَ أَنْ يُسْتَعَارَ عَنِ الطَّلَاقِ الَّذِي هُوَ مُزِيلٌ لِمِلْكِ الْمُتْعَةِ. وَلَا يُقَالُ: لَوْ جُعِلَ مَجَازًا عَنِ الطَّلَاقِ لَوَجَبَ أَنْ يَكُونَ الطَّلَاقُ الْوَاقِعُ بِهِ رَجْعِيًّا كَصَرِيحِ الطَّلَاقِ؛ لِأَنَّا نَقُولُ: لَا نَجْعَلُهُ مَجَازًا عَنِ الطَّلَاقِ، بَلْ عَنِ الْمُزِيلِ لِمِلْكِ الْمُتْعَةِ، وَذَلِكَ فِي الْبَائِنِ؛ إِذِ الرَّجْعِيُّ لَا يُزِيلُ مِلْكَ الْمُتْعَةِ عِنْدَنَا. وَلَوْ قَالَ لِأَمَتِهِ: «طَلَّقْتُكِ» وَنَوَى بِهِ التَّحْرِيرَ لَا يَصِحُّ؛ لِأَنَّ الْأَصْلَ جَازَ أَنْ يَثْبُتَ بِهِ الْفَرْعُ، وَأَمَّا الْفَرْعُ فَلَا يَجُوزُ أَنْ يَثْبُتَ بِهِ الْأَصْلُ.',
  translation:
    'An example of the second: if he says to his wife, “I have freed you,” intending divorce by it, it is valid — because freeing, in its literal sense, removes ownership of intimacy (milk al-buḍʿ) by way of removing ownership of the person (milk al-raqabah), so it is a pure cause for the removal of the right of enjoyment, and it may therefore be borrowed for divorce, which removes the right of enjoyment. It should not be said: “If it were made a figure for divorce, the divorce occurring by it would have to be revocable, like the explicit word of divorce” — because we say: we do not make it a figure for divorce, but for that which removes the right of enjoyment, and that is the irrevocable divorce, since for us a revocable divorce does not remove the right of enjoyment. But if he says to his bondwoman, “I have divorced you,” intending freedom by it, it is not valid — because the branch may be established by the root, but the root may not be established by the branch.',
  explanation: [
    {
      heading: 'Rule of the second way (sabab maḥḍ → ḥukm)',
      points: [
        'Valid ONE way only (non-reversible): the aṣl (root = the cause) may be borrowed for the farʿ (branch = the ruling), never the branch for the root.',
        'Gloss: the aṣl here is the sabab (cause), the farʿ is the ḥukm (ruling).',
      ],
    },
    {
      heading: 'Divorce by the word of freeing: «حَرَّرْتُكِ»',
      points: [
        'Saying “I have freed you” (ḥarrartuki) to a wife, intending divorce → VALID.',
        'Chain of causes: freeing (taḥrīr) removes ownership of the person (milk al-raqabah) → which removes ownership of intimacy (milk al-buḍʿ / milk al-mutʿah). So freeing is a pure cause (sabab maḥḍ) of removing the right of enjoyment.',
        'Divorce also removes the right of enjoyment — so the cause (freeing) may be borrowed for it (majāz by mentioning the cause and meaning what it causes).',
      ],
    },
    {
      heading: 'Why it is bāʾin (irrevocable), not rajʿī',
      points: [
        'Objection: if ḥarrartuki is majāz for ṭalāq, it should give a rajʿī divorce like the explicit word.',
        'Answer: it is not borrowed for “ṭalāq” as such but for “what removes the right of enjoyment” — and that is only the bāʾin divorce.',
        'For the Ḥanafīs, a rajʿī divorce does NOT remove milk al-mutʿah: he can take her back during the ʿiddah without a new nikāḥ (gloss: خِلَافًا لِلشَّافِعِيِّ).',
      ],
    },
    {
      heading: 'Non-reversibility: «طَلَّقْتُكِ» to a bondwoman',
      points: [
        'Saying “I have divorced you” (ṭallaqtuki) to his bondwoman, intending freedom → INVALID: she is not freed.',
        'Divorce is the farʿ (it only removes enjoyment); freeing is the aṣl (it removes ownership of the person). The branch cannot establish the root.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'الْبُضْع — intimacy / the private part; مِلْكُ الْبُضْعِ = the husband’s right of intimacy.',
        'بِوَاسِطَةِ — “by means of / through the medium of”.',
        'وَلَا يُقَالُ … لِأَنَّا نَقُولُ — the standard objection-and-answer pattern (iʿtirāḍ and jawāb).',
      ],
    },
  ],
  madhhab: {
    hanafi: {
      summary:
        '“I have freed you” intending divorce gives an irrevocable divorce; “I have divorced you” to a bondwoman intending freedom has no effect.',
      reading:
        'Taḥrīr is a pure cause of removing milk al-mutʿah; the cause may stand for its effect, not the reverse. What the word is borrowed for is the removal of enjoyment, which only a bāʾin divorce achieves.',
      rulings: [
        'Ḥarrartuki + intention of divorce → one bāʾin divorce.',
        'Ṭallaqtuki to a bondwoman + intention of freeing → she is not freed.',
        'A rajʿī divorce does not remove milk al-mutʿah: intercourse during its ʿiddah is permitted and counts as taking her back.',
      ],
      references: ['Uṣūl al-Shāshī with Aḥsan al-Ḥawāshī', 'al-Hidāyah, Bāb al-Rajʿah'],
    },
    shafii: {
      summary:
        'The words of divorce and of freeing are each a kināyah for the other: “I have divorced you” to a bondwoman, intending freedom, frees her.',
      reading:
        'Both words convey removal of a kind of ownership, so each can carry the other with intention; they do not require one to be the root of the other.',
      rulings: [
        'Ḥarrartuki to a wife with intention of divorce is a kināyah — a rajʿī divorce unless he intends more, or it is before consummation.',
        'A rajʿī divorce does remove the right of enjoyment: intercourse in its ʿiddah is not allowed, and taking her back must be by words.',
      ],
      references: ['al-Nawawī, Minhāj al-Ṭālibīn — Kitāb al-ʿItq and Kitāb al-Ṭalāq'],
    },
    others: [
      {
        school: 'Mālikī',
        summary: 'Freeing words used to a wife with intention of divorce are a kināyah of divorce.',
        rulings: [],
      },
      {
        school: 'Ḥanbalī',
        summary: 'Freeing words are a kināyah of divorce; whether divorce words free a bondwoman is disputed in the madhhab.',
        rulings: [],
      },
    ],
  },
  examPaper: [
    {
      id: 's2-p1',
      kind: 'translation',
      prompt:
        'Translate: لِأَنَّ التَّحْرِيرَ بِحَقِيقَتِهِ يُوجِبُ زَوَالَ مِلْكِ الْبُضْعِ بِوَاسِطَةِ زَوَالِ مِلْكِ الرَّقَبَةِ، فَكَانَ سَبَبًا مَحْضًا لِزَوَالِ مِلْكِ الْمُتْعَةِ، فَجَازَ أَنْ يُسْتَعَارَ عَنِ الطَّلَاقِ الَّذِي هُوَ مُزِيلٌ لِمِلْكِ الْمُتْعَةِ.',
      modelAnswer: [
        'Because freeing, in its literal sense, removes ownership of intimacy by way of removing ownership of the person, so it is a pure cause of the removal of the right of enjoyment; it may therefore be borrowed for divorce, which removes the right of enjoyment.',
      ],
      criteria: [
        { id: 'c1', text: 'بِحَقِيقَتِهِ: in its literal sense.', marks: 1 },
        { id: 'c2', text: 'مِلْكُ الْبُضْعِ / مِلْكُ الرَّقَبَةِ correctly distinguished.', marks: 2 },
        { id: 'c3', text: 'بِوَاسِطَةِ: by way of / through.', marks: 1 },
        { id: 'c4', text: 'يُسْتَعَارَ عَنِ الطَّلَاقِ: be borrowed for divorce.', marks: 2 },
      ],
    },
    {
      id: 's2-p2',
      kind: 'rule',
      prompt: 'Why is “ḥarrartuki” valid for divorce but “ṭallaqtuki” not valid for freeing a bondwoman? Why does the first give a bāʾin divorce?',
      modelAnswer: [
        'Freeing removes milk al-raqabah, which removes milk al-mutʿah: it is a sabab maḥḍ (root) of the removal of enjoyment. The root may be borrowed for the branch.',
        'Divorce only removes enjoyment (the branch); the branch may not be borrowed for the root, so ṭallaqtuki cannot free.',
        'It is borrowed for “what removes the right of enjoyment”, which is the bāʾin divorce; for Ḥanafīs a rajʿī divorce does not remove milk al-mutʿah.',
      ],
      criteria: [
        { id: 'c1', text: 'Taḥrīr as sabab maḥḍ with the chain raqabah → mutʿah.', marks: 3 },
        { id: 'c2', text: 'Branch cannot establish the root.', marks: 2 },
        { id: 'c3', text: 'Bāʾin because rajʿī does not remove milk al-mutʿah.', marks: 3 },
      ],
    },
    {
      id: 's2-p3',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī and Shāfiʿī positions on (i) a man telling his bondwoman “ṭallaqtuki” intending freedom, and (ii) whether a rajʿī divorce removes milk al-mutʿah.',
      modelAnswer: [
        '(i) Ḥanafī: invalid — the branch cannot establish the root. Shāfiʿī: valid — words of divorce are a kināyah of freeing.',
        '(ii) Ḥanafī: a rajʿī divorce does not remove milk al-mutʿah (he may return to her without nikāḥ, even by intercourse). Shāfiʿī: it does remove it — intercourse in the ʿiddah is not allowed (gloss: خِلَافًا لِلشَّافِعِيِّ).',
      ],
      criteria: [
        { id: 'c1', text: '(i) both positions with reasons.', marks: 4 },
        { id: 'c2', text: '(ii) both positions.', marks: 4 },
      ],
    },
    {
      id: 's2-p4',
      kind: 'custom',
      label: 'Multiple choice',
      prompt:
        'A husband says to his wife “ḥarrartuki”, intending divorce. According to the Ḥanafīs: (a) nothing happens (b) a rajʿī divorce (c) a bāʾin divorce (d) she becomes free',
      modelAnswer: ['(c) a bāʾin divorce — the word is borrowed for “what removes the right of enjoyment”, which a rajʿī divorce does not do.'],
      criteria: [
        { id: 'c1', text: 'Chose (c).', marks: 1 },
        { id: 'c2', text: 'Gives the reason.', marks: 2 },
      ],
    },
    {
      id: 's2-p5',
      kind: 'custom',
      label: 'Scenario',
      prompt:
        'An objector says: “If ḥarrartuki is a majāz for ṭalāq, then it must give a rajʿī divorce, just like the explicit word.” Answer him as al-Shāshī does.',
      modelAnswer: [
        'We do not make it a majāz for ṭalāq as such, but for what removes milk al-mutʿah — and only a bāʾin divorce does that, since for us a rajʿī divorce does not remove milk al-mutʿah. So the divorce is bāʾin.',
      ],
      criteria: [
        { id: 'c1', text: 'Borrowed for “the remover of milk al-mutʿah”, not ṭalāq.', marks: 2 },
        { id: 'c2', text: 'Only bāʾin removes it.', marks: 1 },
        { id: 'c3', text: 'Rajʿī does not remove it (Ḥanafī).', marks: 2 },
      ],
    },
    {
      id: 's2-p6',
      kind: 'oral',
      label: 'Flashcard',
      prompt: 'Q: Why does “ḥarrartuki” with the intention of divorce result in a bāʾin divorce rather than rajʿī?',
      modelAnswer: ['Because it is borrowed for “removing ownership of enjoyment”, and for the Ḥanafīs a rajʿī divorce does not remove milk al-mutʿah.'],
      criteria: [
        { id: 'c1', text: 'Borrowed for the remover of milk al-mutʿah.', marks: 1 },
        { id: 'c2', text: 'Rajʿī does not remove it.', marks: 1 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 's2-t1',
      chunks: [
        { id: 'a', arabic: 'إِذَا قَالَ لِامْرَأَتِهِ', english: 'If he says to his wife' },
        { id: 'b', arabic: 'حَرَّرْتُكِ', english: '“I have freed you”' },
        { id: 'c', arabic: 'وَنَوَى بِهِ الطَّلَاقَ', english: 'and intends divorce by it' },
        { id: 'd', arabic: 'يَصِحُّ', english: 'it is valid' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['it is void', '“I have divorced you”'],
      note: 'Straight order: condition, quoted words, intention, ruling.',
    },
    {
      id: 's2-t2',
      chunks: [
        { id: 'a', arabic: 'أَنْ يَكُونَ', english: 'would be' },
        { id: 'b', arabic: 'الطَّلَاقُ الْوَاقِعُ بِهِ', english: 'the divorce occurring by it' },
        { id: 'c', arabic: 'رَجْعِيًّا', english: 'revocable' },
      ],
      englishOrder: ['b', 'a', 'c'],
      decoys: ['irrevocable', 'the freeing'],
      note: 'كَانَ comes before its ism in Arabic; English puts the subject first.',
    },
    {
      id: 's2-t3',
      chunks: [
        { id: 'a', arabic: 'فَلَا يَجُوزُ', english: 'may not' },
        { id: 'b', arabic: 'أَنْ يَثْبُتَ', english: 'be established' },
        { id: 'c', arabic: 'بِهِ', english: 'by it' },
        { id: 'd', arabic: 'الْأَصْلُ', english: 'the root' },
      ],
      englishOrder: ['d', 'a', 'b', 'c'],
      decoys: ['the branch', 'must'],
      note: 'The fāʿil الْأَصْلُ ends the Arabic sentence; English starts with it.',
    },
  ],
};

const entry3: Entry = {
  id: 'shashi-3',
  kitabId: 'shashi',
  position: 3,
  title: 'Istiʿārah: nikāḥ by the word of gift · imkān al-ḥaqīqah',
  titleArabic: 'يَنْعَقِدُ النِّكَاحُ بِلَفْظِ الْهِبَةِ',
  topic: 'al-Istiʿārah (3) — conditions',
  keywords: ['Istiʿārah (استعارة)', 'Sabab Maḥḍ (سبب محض)', 'Lafẓ al-Hibah (لفظ الهبة)', 'Niyyah (نية)', 'Imkān al-Ḥaqīqah (إمكان الحقيقة)'],
  arabic:
    'وَعَلَى هَذَا نَقُولُ: يَنْعَقِدُ النِّكَاحُ بِلَفْظِ الْهِبَةِ وَالتَّمْلِيكِ وَالْبَيْعِ؛ لِأَنَّ الْهِبَةَ بِحَقِيقَتِهَا تُوجِبُ مِلْكَ الرَّقَبَةِ، وَمِلْكُ الرَّقَبَةِ يُوجِبُ مِلْكَ الْمُتْعَةِ فِي الْإِمَاءِ، فَكَانَتِ الْهِبَةُ سَبَبًا مَحْضًا لِثُبُوتِ مِلْكِ الْمُتْعَةِ، فَجَازَ أَنْ يُسْتَعَارَ عَنِ النِّكَاحِ، وَكَذَلِكَ لَفْظُ التَّمْلِيكِ وَالْبَيْعِ، وَلَا يَنْعَكِسُ حَتَّى لَا يَنْعَقِدَ الْبَيْعُ وَالْهِبَةُ بِلَفْظِ النِّكَاحِ. ثُمَّ فِي كُلِّ مَوْضِعٍ يَكُونُ الْمَحَلُّ مُتَعَيِّنًا لِنَوْعٍ مِنَ الْمَجَازِ لَا يُحْتَاجُ فِيهِ إِلَى النِّيَّةِ. لَا يُقَالُ: لَمَّا كَانَ إِمْكَانُ الْحَقِيقَةِ شَرْطًا لِصِحَّةِ الْمَجَازِ عِنْدَهُمَا، كَيْفَ يُصَارُ إِلَى الْمَجَازِ فِي صُورَةِ النِّكَاحِ بِلَفْظِ الْهِبَةِ مَعَ أَنَّ تَمْلِيكَ الْحُرَّةِ بِالْبَيْعِ وَالْهِبَةِ مُحَالٌ؟ لِأَنَّا نَقُولُ: ذَلِكَ مُمْكِنٌ فِي الْجُمْلَةِ بِأَنِ ارْتَدَّتْ وَلَحِقَتْ بِدَارِ الْحَرْبِ ثُمَّ سُبِيَتْ، وَصَارَ هَذَا نَظِيرَ مَسِّ السَّمَاءِ وَأَخَوَاتِهِ.',
  translation:
    'On this basis we say: a marriage is contracted with the words gift (hibah), conferring ownership (tamlīk) and sale (bayʿ) — because a gift, in its literal sense, establishes ownership of the person, and ownership of the person establishes the right of enjoyment in the case of bondwomen; so the gift is a pure cause for the right of enjoyment, and it may therefore be borrowed for marriage. Likewise the words tamlīk and sale. It does not work in reverse, so a sale or gift is not contracted with the word nikāḥ. Then, wherever the subject (maḥall) is fixed for one kind of majāz, no intention is needed for it. It should not be said: “Since the possibility of the literal meaning is a condition for a valid majāz according to the two [Abū Yūsuf and Muḥammad], how can majāz be adopted for marriage with the word gift, when transferring ownership of a free woman by sale or gift is impossible?” — because we say: that is possible in principle, if she apostatised, joined the Abode of War and was then captured. This is like touching the sky and its like.',
  explanation: [
    {
      heading: 'Nikāḥ by hibah, tamlīk and bayʿ',
      points: [
        'A nikāḥ is VALID with the words of hibah (e.g. “I gift myself to you” — “I accept”), tamlīk (“I transfer ownership of myself to you”) or bayʿ (“I sell myself to you”).',
        'Reason: gift/sale establish ownership of the person (milk al-raqabah), which — in bondwomen (imāʾ) — establishes the right of enjoyment (milk al-mutʿah). So they are a sabab maḥḍ for milk al-mutʿah, and the cause may be borrowed for the ruling.',
        'Non-reversibility: you CANNOT contract a sale or a gift with the word nikāḥ — that would be borrowing the branch for the root.',
      ],
    },
    {
      heading: 'Role of intention (niyyah)',
      points: [
        'Whenever the context/subject (maḥall) determines that one particular majāz is meant, no intention is needed.',
        'Example: a free woman says “I gift myself to you” before witnesses — a free person cannot be gifted, so the only possible meaning is nikāḥ; no intention is required.',
      ],
    },
    {
      heading: 'Condition of literal possibility (imkān al-ḥaqīqah)',
      points: [
        'According to Abū Yūsuf and Muḥammad (al-Ṣāḥibayn, gloss: أي الصاحبين), majāz is valid only if its literal meaning is conceptually possible.',
        'This is the dispute of «هَذَا ابْنِي» said to an older slave (gloss: ما تقدم في مسألة هذا ابني): for Abū Ḥanīfah majāz is a successor (khalaf) to the ḥaqīqah in the speech, so a sound sentence suffices and the slave is freed; for the Ṣāḥibayn it is a successor in the ruling, so the literal meaning must be possible.',
        'Objection: how can “gift” or “sale” be used for a free woman when owning, buying or gifting a free person is impossible?',
        'Answer: ownership of a free woman is possible in principle (fī al-jumlah) — if she apostatised, joined Dār al-Ḥarb and was captured, she could be owned.',
        'Like “touching the sky”, “flying in the air” or “turning stone into gold” (gloss): impossible in practice, possible in principle — and that is enough for the condition.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'الْإِمَاء — plural of أَمَة, bondwoman.',
        'حَتَّى لَا يَنْعَقِدَ — subjunctive after حَتَّى: “so that … is not contracted”.',
        'تَمْلِيكُ الْحُرَّةِ — gloss: a verbal noun built on the passive (مبني للمفعول): “her being owned”.',
        'فِي الْجُمْلَةِ — “in principle / in some case”, as opposed to in every case.',
      ],
    },
  ],
  madhhab: {
    hanafi: {
      summary:
        'Nikāḥ is contracted with hibah, tamlīk and bayʿ as majāz from the cause to the ruling; no intention is needed where the maḥall fixes the meaning.',
      reading:
        'The literal meaning of these words (owning the person) is a sabab maḥḍ for milk al-mutʿah. The possibility of the literal meaning, required by the Ṣāḥibayn, exists in principle through apostasy and capture.',
      rulings: [
        'Valid: “I gift / sell / give myself to you” with acceptance before witnesses.',
        'Invalid: a sale or gift contracted with the word nikāḥ.',
        'Ijārah and iʿārah do not contract a nikāḥ: they give only a temporary benefit, not ownership of the person.',
      ],
      references: ['Uṣūl al-Shāshī with Aḥsan al-Ḥawāshī', 'Mukhtaṣar al-Qudūrī, Kitāb al-Nikāḥ'],
    },
    shafii: {
      summary: 'Nikāḥ is contracted only with the words nikāḥ or tazwīj; hibah, tamlīk and bayʿ do not contract it.',
      reading:
        'Marriage by “hibah” was particular to the Prophet ﷺ (خَالِصَةً لَكَ مِنْ دُونِ الْمُؤْمِنِينَ, al-Aḥzāb 33:50); a kināyah needs intention, which witnesses cannot witness.',
      rulings: ['“I gift myself to you” does not create a marriage, even with intention and witnesses.'],
      references: ['al-Nawawī, Minhāj al-Ṭālibīn — Kitāb al-Nikāḥ'],
    },
    others: [
      {
        school: 'Mālikī',
        summary: 'Hibah contracts a nikāḥ only when a dower is mentioned with it.',
        rulings: [],
      },
      {
        school: 'Ḥanbalī',
        summary: 'Like the Shāfiʿīs: only nikāḥ and tazwīj.',
        rulings: ['Ibn Taymiyyah held any wording customarily used for marriage suffices.'],
      },
    ],
  },
  examPaper: [
    {
      id: 's3-p1',
      kind: 'translation',
      prompt:
        'Translate: ثُمَّ فِي كُلِّ مَوْضِعٍ يَكُونُ الْمَحَلُّ مُتَعَيِّنًا لِنَوْعٍ مِنَ الْمَجَازِ لَا يُحْتَاجُ فِيهِ إِلَى النِّيَّةِ.',
      modelAnswer: ['Then, wherever the subject (maḥall) is fixed for one kind of majāz, no intention is needed for it.'],
      criteria: [
        { id: 'c1', text: 'الْمَحَلّ: the subject/locus.', marks: 1 },
        { id: 'c2', text: 'مُتَعَيِّنًا لِنَوْعٍ مِنَ الْمَجَازِ: fixed for one kind of majāz.', marks: 2 },
        { id: 'c3', text: 'لَا يُحْتَاجُ فِيهِ إِلَى النِّيَّةِ: intention is not needed.', marks: 2 },
      ],
    },
    {
      id: 's3-p2',
      kind: 'rule',
      prompt: 'Why can a nikāḥ be contracted with the words hibah, tamlīk or bayʿ, and why can it not be reversed?',
      modelAnswer: [
        'These words establish milk al-raqabah, which in bondwomen establishes milk al-mutʿah: they are a sabab maḥḍ for milk al-mutʿah, so they may be borrowed for nikāḥ.',
        'Not reversible: nikāḥ is only the branch (milk al-mutʿah); the branch cannot establish the root, so a sale or gift is not contracted with the word nikāḥ.',
      ],
      criteria: [
        { id: 'c1', text: 'Milk al-raqabah → milk al-mutʿah in imāʾ.', marks: 3 },
        { id: 'c2', text: 'Sabab maḥḍ → one-way borrowing.', marks: 2 },
        { id: 'c3', text: 'Sale/gift not by the word nikāḥ.', marks: 2 },
      ],
    },
    {
      id: 's3-p3',
      kind: 'custom',
      label: 'Objection & answer',
      prompt:
        'State the objection based on imkān al-ḥaqīqah to contracting nikāḥ with the word hibah, whose condition it is, and al-Shāshī’s answer.',
      modelAnswer: [
        'Objection: for the Ṣāḥibayn, majāz requires that the literal meaning be possible; but a free woman cannot be owned by sale or gift, so the literal meaning is impossible.',
        'Answer: it is possible in principle — if she apostatised, joined Dār al-Ḥarb and was captured, she could be owned. Like touching the sky: possible in principle, which is enough.',
        'For Abū Ḥanīfah the condition does not apply: majāz is a successor in speech, not in the ruling.',
      ],
      criteria: [
        { id: 'c1', text: 'Objection stated.', marks: 2 },
        { id: 'c2', text: 'Attributed to the Ṣāḥibayn.', marks: 1 },
        { id: 'c3', text: 'Apostasy–Dār al-Ḥarb–capture answer.', marks: 2 },
        { id: 'c4', text: 'Touching the sky analogy.', marks: 1 },
      ],
    },
    {
      id: 's3-p4',
      kind: 'custom',
      label: 'Multiple choice',
      prompt:
        'Which statement is correct according to the Ḥanafīs? (a) A sale may be contracted with the word nikāḥ (b) A nikāḥ may be contracted with the word bayʿ (c) Both (d) Neither',
      modelAnswer: ['(b) — sale/gift is the root and nikāḥ the branch; the root may be borrowed for the branch only.'],
      criteria: [{ id: 'c1', text: 'Chose (b) with reason.', marks: 2 }],
    },
    {
      id: 's3-p5',
      kind: 'comparative',
      prompt: 'Does a woman’s saying “I gift myself to you” before two witnesses, answered with “I accept”, create a valid nikāḥ? Give the Ḥanafī and Shāfiʿī answers.',
      modelAnswer: [
        'Ḥanafī: yes — hibah is a sabab maḥḍ for milk al-mutʿah and may be borrowed for nikāḥ; the maḥall (a free woman cannot be gifted) fixes the meaning, so no intention is needed.',
        'Shāfiʿī: no — only nikāḥ and tazwīj; the hibah marriage was particular to the Prophet ﷺ (33:50).',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī: valid, with reason.', marks: 3 },
        { id: 'c2', text: 'No intention needed (maḥall).', marks: 1 },
        { id: 'c3', text: 'Shāfiʿī: invalid, with reason.', marks: 3 },
      ],
    },
    {
      id: 's3-p6',
      kind: 'oral',
      label: 'Flashcard',
      prompt: 'Q: Why can nikāḥ be contracted with hibah, tamlīk or bayʿ, and can it be reversed?',
      modelAnswer: ['They are a sabab maḥḍ for ownership of the person, which leads to ownership of enjoyment. It is non-reversible: a sale or gift cannot be contracted with the word nikāḥ.'],
      criteria: [
        { id: 'c1', text: 'Sabab maḥḍ reasoning.', marks: 1 },
        { id: 'c2', text: 'Non-reversible.', marks: 1 },
      ],
    },
    {
      id: 's3-p7',
      kind: 'oral',
      label: 'Flashcard',
      prompt: 'Q: How is the objection resolved that a free woman cannot literally be owned (imkān al-ḥaqīqah)? And when is niyyah not required for a majāz?',
      modelAnswer: ['Ownership of a free woman is possible in principle (apostasy, joining Dār al-Ḥarb, capture). Niyyah is not required whenever the maḥall fixes which majāz is meant.'],
      criteria: [
        { id: 'c1', text: 'Apostasy–capture answer.', marks: 1 },
        { id: 'c2', text: 'Maḥall fixes the majāz.', marks: 1 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 's3-t1',
      chunks: [
        { id: 'a', arabic: 'يَنْعَقِدُ', english: 'is contracted' },
        { id: 'b', arabic: 'النِّكَاحُ', english: 'Marriage' },
        { id: 'c', arabic: 'بِلَفْظِ الْهِبَةِ', english: 'with the word “gift”' },
      ],
      englishOrder: ['b', 'a', 'c'],
      decoys: ['is annulled', 'with the word “hire”'],
      note: 'Verb–subject in Arabic; English puts “Marriage” first.',
    },
    {
      id: 's3-t2',
      chunks: [
        { id: 'a', arabic: 'حَتَّى', english: 'so that' },
        { id: 'b', arabic: 'لَا يَنْعَقِدَ', english: 'are not contracted' },
        { id: 'c', arabic: 'الْبَيْعُ وَالْهِبَةُ', english: 'a sale and a gift' },
        { id: 'd', arabic: 'بِلَفْظِ النِّكَاحِ', english: 'with the word nikāḥ' },
      ],
      englishOrder: ['a', 'c', 'b', 'd'],
      decoys: ['a marriage', 'are contracted'],
      note: 'The subject الْبَيْعُ وَالْهِبَةُ follows the verb in Arabic.',
    },
    {
      id: 's3-t3',
      chunks: [
        { id: 'a', arabic: 'لَا يُحْتَاجُ', english: 'is not needed' },
        { id: 'b', arabic: 'فِيهِ', english: 'in it' },
        { id: 'c', arabic: 'إِلَى النِّيَّةِ', english: 'Intention' },
      ],
      englishOrder: ['c', 'a', 'b'],
      decoys: ['is required', 'A witness'],
      note: 'Impersonal passive “there is no need in it for intention” becomes “Intention is not needed in it”.',
    },
  ],
};

const entry4: Entry = {
  id: 'shashi-4',
  kitabId: 'shashi',
  position: 4,
  title: 'al-Ṣarīḥ (the explicit) · tayammum',
  titleArabic: 'فَصْلٌ فِي الصَّرِيحِ وَالْكِنَايَةِ',
  topic: 'al-Ṣarīḥ wa al-Kināyah (1)',
  keywords: ['Ṣarīḥ (صريح)', 'Niyyah (نية)', 'Tayammum (تيمم)', 'Ṭahārah (طهارة)'],
  arabic:
    'فَصْلٌ فِي الصَّرِيحِ وَالْكِنَايَةِ: الصَّرِيحُ لَفْظٌ يَكُونُ الْمُرَادُ بِهِ ظَاهِرًا، كَقَوْلِهِ: بِعْتُ وَاشْتَرَيْتُ وَأَمْثَالِهِ، وَحُكْمُهُ أَنَّهُ يُوجِبُ ثُبُوتَ مَعْنَاهُ بِأَيِّ طَرِيقٍ كَانَ مِنْ إِخْبَارٍ أَوْ نَعْتٍ أَوْ نِدَاءٍ، وَمِنْ حُكْمِهِ أَنَّهُ يَسْتَغْنِي عَنِ النِّيَّةِ. وَعَلَى هَذَا قُلْنَا: إِذَا قَالَ لِامْرَأَتِهِ: «أَنْتِ طَالِقٌ» أَوْ «طَلَّقْتُكِ» أَوْ «يَا طَالِقُ» يَقَعُ الطَّلَاقُ نَوَى بِهِ الطَّلَاقَ أَوْ لَمْ يَنْوِ، وَكَذَا لَوْ قَالَ لِعَبْدِهِ: «أَنْتَ حُرٌّ» أَوْ «حَرَّرْتُكَ» أَوْ «يَا حُرُّ». وَعَلَى هَذَا قُلْنَا: إِنَّ التَّيَمُّمَ يُفِيدُ الطَّهَارَةَ؛ لِأَنَّ قَوْلَهُ تَعَالَى: ﴿وَلَكِنْ يُرِيدُ لِيُطَهِّرَكُمْ﴾ [الْمَائِدَةُ: ٦] صَرِيحٌ فِي حُصُولِ الطَّهَارَةِ بِهِ. وَلِلشَّافِعِيِّ عَلَيْهِ الرَّحْمَةُ فِيهِ قَوْلَانِ: أَحَدُهُمَا أَنَّهُ طَهَارَةٌ ضَرُورِيَّةٌ، وَالْآخَرُ أَنَّهُ لَيْسَ بِطَهَارَةٍ بَلْ هُوَ سَاتِرٌ لِلْحَدَثِ، وَعَلَى هَذَا يُخَرَّجُ الْمَسَائِلُ عَلَى مَذْهَبَيْنِ مِنْ جَوَازِهِ قَبْلَ الْوَقْتِ، وَأَدَاءِ الْفَرْضَيْنِ بِتَيَمُّمٍ وَاحِدٍ، وَإِمَامَةِ الْمُتَيَمِّمِ لِلْمُتَوَضِّئِينَ، وَجَوَازِهِ بِدُونِ خَوْفِ تَلَفِ النَّفْسِ أَوِ الْعُضْوِ بِالْوُضُوءِ، وَجَوَازِهِ لِلْعِيدِ وَالْجَنَازَةِ، وَجَوَازِهِ بِنِيَّةِ الطَّهَارَةِ.',
  translation:
    'Section on the explicit and the allusive. The explicit (ṣarīḥ) is a word whose intended meaning is manifest, like his saying “I sold” and “I bought” and the like. Its ruling is that it establishes its meaning by whatever route it comes — a statement, a description or a calling — and part of its ruling is that it needs no intention. On this basis we said: if he says to his wife, “You are divorced,” or “I have divorced you,” or “O divorced one,” the divorce occurs whether he intended divorce or not; and likewise if he says to his slave, “You are free,” or “I have freed you,” or “O free one.” And on this basis we said that tayammum gives purity, because His saying — exalted is He — “but He intends to purify you” [al-Māʾidah 5:6] is explicit in purity being attained by it. Al-Shāfiʿī, may mercy be upon him, has two views on it: one, that it is a purity of necessity; the other, that it is not purity at all but a cover for ritual impurity. On this basis the questions are derived on the two schools: its validity before the prayer time; performing two obligatory prayers with one tayammum; one in tayammum leading those with wuḍūʾ; its validity without fear of losing life or limb from wuḍūʾ; its validity for ʿĪd and the funeral prayer; and its validity with the intention of purity.',
  explanation: [
    {
      heading: 'Definition and ruling of al-ṣarīḥ',
      points: [
        'Al-ṣarīḥ: a word whose intended meaning is manifest (ẓāhir) by that word — e.g. “I sold”, “I bought”.',
        'Ruling 1: it establishes its meaning by ANY mode (gloss: without needing interpretation):',
        '• Ikhbār (statement): «طَلَّقْتُكِ» “I divorced you”, «حَرَّرْتُكَ» “I freed you”.',
        '• Naʿt (description): «أَنْتِ طَالِقٌ» “You are divorced”, «أَنْتَ حُرٌّ» “You are free”.',
        '• Nidāʾ (calling): «يَا طَالِقُ», «يَا حُرُّ».',
        'Ruling 2: it needs no intention (yastaghnī ʿan al-niyyah) — the divorce or freedom takes effect whether intended or not.',
        'Ṣarīḥ divorce gives a rajʿī (revocable) divorce.',
      ],
    },
    {
      heading: 'Tayammum: Ḥanafī vs Shāfiʿī (an application of ṣarīḥ)',
      points: [
        'Ḥanafī: tayammum gives real purity (ṭahārah), because ﴿وَلَكِنْ يُرِيدُ لِيُطَهِّرَكُمْ﴾ (5:6), said after mentioning tayammum, is ṣarīḥ in purity being attained by it.',
        'Al-Shāfiʿī: two views — (1) a purity of necessity (ṭahārah ḍarūriyyah), limited to its need, not before the time nor after it (gloss); (2) not purity at all, merely a cover over ritual impurity (sātir lil-ḥadath).',
      ],
    },
    {
      heading: 'Six resulting differences (permitted by the Ḥanafīs, not by al-Shāfiʿī)',
      points: [
        '1. Performing tayammum before the prayer time enters.',
        '2. Praying two farḍ prayers with one tayammum.',
        '3. One in tayammum leading those with wuḍūʾ in prayer.',
        '4. Tayammum without fear of losing life or limb by using water (e.g. fear of illness getting worse).',
        '5. Tayammum for the ʿĪd and funeral prayers — when he fears missing them if he goes for wuḍūʾ, even though water is present.',
        '6. Tayammum made with the intention of purity (niyyat al-ṭahārah) — for al-Shāfiʿī he must intend that prayer become permitted (istibāḥah), not removing ḥadath.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'يَسْتَغْنِي عَنْ — “does without / has no need of”.',
        'يُخَرَّجُ الْمَسَائِلُ — “the questions are derived (takhrīj)”: branch rulings built on a principle.',
        'سَاتِرٌ لِلْحَدَثِ — “a cover for the ḥadath”: the impurity remains but is covered so prayer is allowed.',
      ],
    },
  ],
  madhhab: {
    hanafi: {
      summary:
        'Ṣarīḥ words take effect without intention in any form; tayammum is a full purity, a substitute (khalaf) for water until water is found.',
      reading:
        '﴿وَلَكِنْ يُرِيدُ لِيُطَهِّرَكُمْ﴾ is ṣarīḥ in purity. Since ṣarīḥ establishes its meaning without interpretation, tayammum purifies like wuḍūʾ.',
      rulings: [
        'Tayammum before the time, many farḍ prayers with one tayammum, and leading those with wuḍūʾ are all valid.',
        'Tayammum is allowed for fear of illness, not only of death or loss of a limb.',
        'Tayammum for ʿĪd and janāzah when water would make him miss them.',
        'Intending purity is enough.',
      ],
      references: ['al-Māʾidah 5:6', 'al-Hidāyah, Bāb al-Tayammum'],
    },
    shafii: {
      summary: 'Tayammum permits prayer by necessity without removing ḥadath: one farḍ per tayammum, and only after the time enters.',
      reading:
        'The verse permits tayammum for necessity; since the ḥadath remains (it returns when water is found), its effect is limited to the need.',
      rulings: [
        'Not before the time; one farḍ prayer per tayammum (any number of nafl).',
        'He must intend to make prayer permissible (istibāḥah), not to lift ḥadath.',
        'Later Shāfiʿī texts permit one in tayammum to lead those with wuḍūʾ when he need not repeat the prayer; the matn reports the older dispute.',
      ],
      references: ['al-Nawawī, Minhāj al-Ṭālibīn — Bāb al-Tayammum'],
    },
    others: [
      {
        school: 'Mālikī',
        summary: 'Like the Shāfiʿīs: tayammum does not lift ḥadath; one farḍ per tayammum, after the time.',
        rulings: [],
      },
      {
        school: 'Ḥanbalī',
        summary: 'The well-known view: tayammum permits prayer without lifting ḥadath and ends when the time ends.',
        rulings: ['A narration from Aḥmad, chosen by Ibn Taymiyyah, agrees with the Ḥanafīs that it lifts ḥadath.'],
      },
    ],
  },
  examPaper: [
    {
      id: 's4-p1',
      kind: 'translation',
      prompt:
        'Translate: الصَّرِيحُ لَفْظٌ يَكُونُ الْمُرَادُ بِهِ ظَاهِرًا، كَقَوْلِهِ: بِعْتُ وَاشْتَرَيْتُ وَأَمْثَالِهِ، وَحُكْمُهُ أَنَّهُ يُوجِبُ ثُبُوتَ مَعْنَاهُ بِأَيِّ طَرِيقٍ كَانَ مِنْ إِخْبَارٍ أَوْ نَعْتٍ أَوْ نِدَاءٍ، وَمِنْ حُكْمِهِ أَنَّهُ يَسْتَغْنِي عَنِ النِّيَّةِ.',
      modelAnswer: [
        'The explicit is a word whose intended meaning is manifest, like his saying “I sold” and “I bought” and the like. Its ruling is that it establishes its meaning by whatever route it comes — a statement, a description or a calling — and part of its ruling is that it needs no intention.',
      ],
      criteria: [
        { id: 'c1', text: 'Definition rendered accurately.', marks: 2 },
        { id: 'c2', text: 'إِخْبَار / نَعْت / نِدَاء: statement, description, calling.', marks: 2 },
        { id: 'c3', text: 'يَسْتَغْنِي عَنِ النِّيَّةِ: needs no intention.', marks: 2 },
      ],
    },
    {
      id: 's4-p2',
      kind: 'definitions',
      prompt: 'Define al-ṣarīḥ, state its two rulings, and give an example of each mode (ikhbār, naʿt, nidāʾ) in divorce and in freeing.',
      modelAnswer: [
        'A word whose intended meaning is manifest.',
        'Rulings: it establishes its meaning by any mode; it needs no intention.',
        'Ikhbār: طَلَّقْتُكِ / حَرَّرْتُكَ. Naʿt: أَنْتِ طَالِقٌ / أَنْتَ حُرٌّ. Nidāʾ: يَا طَالِقُ / يَا حُرُّ.',
      ],
      criteria: [
        { id: 'c1', text: 'Definition.', marks: 2 },
        { id: 'c2', text: 'Both rulings.', marks: 2 },
        { id: 'c3', text: 'Three modes with examples.', marks: 3 },
      ],
    },
    {
      id: 's4-p3',
      kind: 'comparative',
      prompt:
        'What is the Ḥanafī view of tayammum and its evidence? State al-Shāfiʿī’s two views and list the six questions derived from this difference.',
      modelAnswer: [
        'Ḥanafī: tayammum gives purity — ﴿وَلَكِنْ يُرِيدُ لِيُطَهِّرَكُمْ﴾ is ṣarīḥ in it.',
        'Al-Shāfiʿī: (1) a purity of necessity; (2) not purity but a cover for the ḥadath.',
        'Six questions (valid for us, not for him): before the time; two farḍs with one tayammum; leading those with wuḍūʾ; without fear of loss of life or limb; for ʿĪd and janāzah; with the intention of purity.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī view with the verse.', marks: 2 },
        { id: 'c2', text: 'Both Shāfiʿī views.', marks: 2 },
        { id: 'c3', text: 'All six questions.', marks: 6 },
      ],
    },
    {
      id: 's4-p4',
      kind: 'custom',
      label: 'Multiple choice',
      prompt:
        'A man jokingly calls his wife “yā ṭāliq” (O divorced one) and says he intended no divorce. The ruling: (a) no divorce, as there is no intention (b) a rajʿī divorce (c) a bāʾin divorce (d) it depends on dalālat al-ḥāl',
      modelAnswer: ['(b) — nidāʾ is one of the modes of ṣarīḥ, and ṣarīḥ needs no intention; ṣarīḥ divorce is rajʿī.'],
      criteria: [
        { id: 'c1', text: 'Chose (b).', marks: 1 },
        { id: 'c2', text: 'Ṣarīḥ in nidāʾ, no intention needed.', marks: 2 },
      ],
    },
    {
      id: 's4-p5',
      kind: 'custom',
      label: 'Scenario',
      prompt:
        'Before Ẓuhr time, Khālid makes tayammum (no water within reach), then prays Ẓuhr and ʿAṣr with it, and leads a man with wuḍūʾ in ʿAṣr. Assess each act for the Ḥanafīs and al-Shāfiʿī.',
      modelAnswer: [
        'Ḥanafī: all valid — tayammum is a full purity: before the time, two farḍs, and leading those with wuḍūʾ.',
        'Al-Shāfiʿī: the tayammum before the time is invalid; even after the time, one tayammum allows only one farḍ; leading those with wuḍūʾ is disputed (the matn says not allowed).',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī: all three valid.', marks: 3 },
        { id: 'c2', text: 'Shāfiʿī: before time invalid.', marks: 1 },
        { id: 'c3', text: 'Shāfiʿī: one farḍ per tayammum.', marks: 1 },
        { id: 'c4', text: 'Imāmah point.', marks: 1 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 's4-t1',
      chunks: [
        { id: 'a', arabic: 'الصَّرِيحُ', english: 'The explicit is' },
        { id: 'b', arabic: 'لَفْظٌ', english: 'a word' },
        { id: 'c', arabic: 'يَكُونُ الْمُرَادُ بِهِ', english: 'whose intended meaning is' },
        { id: 'd', arabic: 'ظَاهِرًا', english: 'manifest' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['hidden', 'a sentence'],
      note: 'Straight order — but بِهِ is folded into “whose”.',
    },
    {
      id: 's4-t2',
      chunks: [
        { id: 'a', arabic: 'يَقَعُ', english: 'occurs' },
        { id: 'b', arabic: 'الطَّلَاقُ', english: 'the divorce' },
        { id: 'c', arabic: 'نَوَى بِهِ الطَّلَاقَ أَوْ لَمْ يَنْوِ', english: 'whether he intended divorce by it or not' },
      ],
      englishOrder: ['b', 'a', 'c'],
      decoys: ['is suspended', 'only if he intended it'],
      note: 'Verb–subject (يَقَعُ الطَّلَاقُ) becomes “the divorce occurs”.',
    },
    {
      id: 's4-t3',
      chunks: [
        { id: 'a', arabic: 'وَلِلشَّافِعِيِّ', english: 'Al-Shāfiʿī' },
        { id: 'b', arabic: 'عَلَيْهِ الرَّحْمَةُ', english: '(may mercy be upon him)' },
        { id: 'c', arabic: 'فِيهِ', english: 'on it' },
        { id: 'd', arabic: 'قَوْلَانِ', english: 'has two views' },
      ],
      englishOrder: ['a', 'b', 'd', 'c'],
      decoys: ['has one view', 'Mālik'],
      note: 'Arabic “to al-Shāfiʿī … two views” becomes “al-Shāfiʿī has two views”, with فِيهِ moved to the end.',
    },
  ],
};

const entry5: Entry = {
  id: 'shashi-5',
  kitabId: 'shashi',
  position: 5,
  title: 'al-Kināyah (the allusive) · ḥudūd',
  titleArabic: 'وَالْكِنَايَةُ هِيَ مَا اسْتَتَرَ مَعْنَاهُ',
  topic: 'al-Ṣarīḥ wa al-Kināyah (2)',
  keywords: ['Kināyah (كناية)', 'Niyyah (نية)', 'Dalālat al-Ḥāl (دلالة الحال)', 'Ṭalāq Bāʾin (طلاق بائن)', 'Ḥudūd (حدود)', 'Shubhah (شبهة)'],
  arabic:
    'وَالْكِنَايَةُ هِيَ مَا اسْتَتَرَ مَعْنَاهُ، وَالْمَجَازُ قَبْلَ أَنْ يَصِيرَ مُتَعَارَفًا بِمَنْزِلَةِ الْكِنَايَةِ، وَحُكْمُ الْكِنَايَةِ ثُبُوتُ الْحُكْمِ بِهَا عِنْدَ وُجُودِ النِّيَّةِ أَوْ بِدَلَالَةِ الْحَالِ؛ إِذْ لَا بُدَّ لَهُ مِنْ دَلِيلٍ يَزُولُ بِهِ التَّرَدُّدُ وَيَتَرَجَّحُ بِهِ بَعْضُ الْوُجُوهِ، وَلِهَذَا الْمَعْنَى سُمِّيَ لَفْظُ الْبَيْنُونَةِ وَالتَّحْرِيمِ كِنَايَةً فِي بَابِ الطَّلَاقِ لِمَعْنَى التَّرَدُّدِ وَاسْتِتَارِ الْمُرَادِ، لَا أَنَّهُ يَعْمَلُ عَمَلَ الطَّلَاقِ، وَيَتَفَرَّعُ مِنْهُ حُكْمُ الْكِنَايَاتِ فِي حَقِّ عَدَمِ وِلَايَةِ الرَّجْعَةِ. وَلِوُجُودِ مَعْنَى التَّرَدُّدِ فِي الْكِنَايَةِ لَا يُقَامُ بِهَا الْعُقُوبَاتُ، حَتَّى لَوْ أَقَرَّ عَلَى نَفْسِهِ فِي بَابِ الزِّنَا وَالسَّرِقَةِ لَا يُقَامُ عَلَيْهِ الْحَدُّ مَا لَمْ يَذْكُرِ اللَّفْظَ الصَّرِيحَ، وَلِهَذَا الْمَعْنَى لَا يُقَامُ الْحَدُّ عَلَى الْأَخْرَسِ بِالْإِشَارَةِ، وَلَوْ قَذَفَ رَجُلًا بِالزِّنَا فَقَالَ الْآخَرُ: «صَدَقْتَ» لَا يَجِبُ الْحَدُّ عَلَيْهِ لِاحْتِمَالِ التَّصْدِيقِ لَهُ فِي غَيْرِهِ.',
  translation:
    'The allusive (kināyah) is that whose meaning is concealed; and majāz, before it becomes customary, is in the position of kināyah. The ruling of kināyah is that the ruling is established by it when there is intention or by the indication of the situation (dalālat al-ḥāl), since it needs some evidence by which the uncertainty is removed and one of its possible meanings is preferred. For this reason the words of separation (baynūnah) and prohibition (taḥrīm) are called kināyah in the chapter of divorce — because of the uncertainty and the concealment of what is meant, not because they operate as the word “divorce” does; and from this branches the ruling of the kināyāt that there is no right to take her back. And because of the uncertainty in kināyah, punishments are not established by it: if someone confesses against himself in matters of zinā or theft, the ḥadd is not applied to him unless he uses the explicit word; for this reason the ḥadd is not applied to a mute person by gesture; and if someone accuses a man of zinā and another says, “You have spoken the truth,” the ḥadd is not due on him, because his confirming may refer to something else.',
  explanation: [
    {
      heading: 'Definition of al-kināyah',
      points: [
        'Al-kināyah: that whose meaning is concealed (mā istatara maʿnāhu) — gloss: hidden because it needs an indicator (qarīnah).',
        'Majāz, before it becomes customary (mutaʿāraf), is in the position of kināyah, because of the uncertainty in it. Once it is customary, it acts like ṣarīḥ.',
      ],
    },
    {
      heading: 'Ruling of al-kināyah',
      points: [
        'The ruling is established only with intention (niyyah) OR with the indication of the situation (dalālat al-ḥāl) — e.g. a discussion of divorce, or anger (gloss: كمذاكرة الطلاق).',
        'Reason: the word is uncertain (taraddud); some evidence must remove the uncertainty and make one meaning preponderant.',
      ],
    },
    {
      heading: 'Kināyāt of divorce',
      points: [
        'Words of separation (baynūnah) — e.g. «أَنْتِ بَائِنٌ» — and of prohibition (taḥrīm) — e.g. «أَنْتِ حَرَامٌ», «أَنْتِ بَتَّةٌ» — are called kināyah because of the uncertainty and concealment of the meaning (separated from what? forbidden in what way?).',
        '“Not because they operate as the word ṭalāq does”: once intended, they act by their own meaning — separation — so the divorce is bāʾin.',
        'Result: no right of return (rajʿah) after the kināyāt — they give a bāʾin divorce, while ṣarīḥ gives a rajʿī one.',
        'Note from al-Hidāyah: three kināyāt — «اعْتَدِّي», «اسْتَبْرِئِي رَحِمَكِ», «أَنْتِ وَاحِدَةٌ» — give a rajʿī divorce, because what they allude to is the explicit ṭalāq.',
      ],
    },
    {
      heading: 'Ḥudūd are not established by kināyah',
      points: [
        'Because of the uncertainty in it (and ḥudūd are averted by doubt — shubhah), punishments are not established by kināyah:',
        '• A non-explicit confession — e.g. “I had intercourse with so-and-so” (jāmaʿtu) or “I took so-and-so’s property” — no ḥadd for zinā or theft until he uses the explicit word.',
        '• A mute person (akhras): no ḥadd on the basis of his gesture (ishārah).',
        '• Someone accuses a man of zinā and a third person says “ṣadaqta” (you spoke the truth) — no ḥadd of qadhf on the third, since he may be confirming him in something else.',
      ],
    },
    {
      heading: 'Summary: ṣarīḥ vs kināyah',
      points: [
        'Definition: ṣarīḥ — meaning manifest | kināyah — meaning concealed.',
        'Intention: ṣarīḥ — not needed | kināyah — needed, or dalālat al-ḥāl.',
        'Divorce: ṣarīḥ — rajʿī | kināyah — bāʾin, no right of rajʿah.',
        'Ḥudūd: ṣarīḥ — established by explicit confession | kināyah — never, because of doubt.',
      ],
    },
  ],
  madhhab: {
    hanafi: {
      summary:
        'A kināyah takes effect with intention or dalālat al-ḥāl; the kināyāt of divorce are bāʾin (with three exceptions), and no ḥadd is established by kināyah or gesture.',
      reading:
        'The kināyah is uncertain, so it needs a preponderating evidence; ḥudūd are averted by doubt («ادْرَءُوا الْحُدُودَ بِالشُّبُهَاتِ»), and uncertainty is a doubt.',
      rulings: [
        'Anti bāʾin / ḥarām / battah with intention or in a divorce discussion → a bāʾin divorce.',
        'Confession of zinā or theft must use the explicit word.',
        'No ḥadd on a mute by gesture; no ḥadd on one who says “ṣadaqta” to a slanderer.',
      ],
      references: ['Uṣūl al-Shāshī with Aḥsan al-Ḥawāshī', 'al-Hidāyah, Faṣl fī al-Kināyāt'],
    },
    shafii: {
      summary:
        'A kināyah needs intention — the situation alone does not suffice — and a divorce by kināyah is rajʿī unless three are intended.',
      reading:
        'The explicit words of divorce are three: ṭalāq, firāq and sarāḥ, all found in the Qurʾān; anything else is a kināyah needing intention.',
      rulings: [
        'Anger or a divorce discussion does not replace intention.',
        'A mute person’s intelligible gesture counts as speech: in qadhf it can make him liable to the ḥadd.',
      ],
      references: ['al-Nawawī, Minhāj al-Ṭālibīn — Kitāb al-Ṭalāq'],
    },
    others: [
      {
        school: 'Mālikī',
        summary: 'Some kināyāt are “apparent” (ẓāhirah) and take effect without intention, like al-battah, which they treat as three.',
        rulings: [],
      },
      {
        school: 'Ḥanbalī',
        summary: 'A kināyah takes effect with intention or with an indication such as anger or a request for divorce.',
        rulings: [],
      },
    ],
  },
  examPaper: [
    {
      id: 's5-p1',
      kind: 'translation',
      prompt:
        'Translate: وَحُكْمُ الْكِنَايَةِ ثُبُوتُ الْحُكْمِ بِهَا عِنْدَ وُجُودِ النِّيَّةِ أَوْ بِدَلَالَةِ الْحَالِ؛ إِذْ لَا بُدَّ لَهُ مِنْ دَلِيلٍ يَزُولُ بِهِ التَّرَدُّدُ وَيَتَرَجَّحُ بِهِ بَعْضُ الْوُجُوهِ',
      modelAnswer: [
        'The ruling of kināyah is that the ruling is established by it when there is intention or by the indication of the situation, since it needs some evidence by which the uncertainty is removed and one of its possible meanings is preferred.',
      ],
      criteria: [
        { id: 'c1', text: 'عِنْدَ وُجُودِ النِّيَّةِ أَوْ بِدَلَالَةِ الْحَالِ.', marks: 2 },
        { id: 'c2', text: 'لَا بُدَّ لَهُ مِنْ دَلِيلٍ: it needs evidence.', marks: 1 },
        { id: 'c3', text: 'يَزُولُ بِهِ التَّرَدُّدُ / يَتَرَجَّحُ بِهِ بَعْضُ الْوُجُوهِ.', marks: 3 },
      ],
    },
    {
      id: 's5-p2',
      kind: 'definitions',
      prompt: 'Define al-kināyah and state its ruling. Why are the words of baynūnah and taḥrīm called kināyah, and what follows from this?',
      modelAnswer: [
        'That whose meaning is concealed; majāz before it becomes customary is like it.',
        'Ruling: established with intention or dalālat al-ḥāl.',
        'Baynūnah/taḥrīm are kināyah because of uncertainty and concealment of the meaning — not because they work as the word ṭalāq.',
        'So they act by their own meaning (separation): no right of rajʿah — the divorce is bāʾin.',
      ],
      criteria: [
        { id: 'c1', text: 'Definition (+ majāz before customary).', marks: 2 },
        { id: 'c2', text: 'Ruling: niyyah or dalālat al-ḥāl.', marks: 2 },
        { id: 'c3', text: 'Reason for the name.', marks: 2 },
        { id: 'c4', text: 'No right of rajʿah.', marks: 2 },
      ],
    },
    {
      id: 's5-p3',
      kind: 'custom',
      label: 'Ṣarīḥ vs kināyah',
      prompt: 'Compare ṣarīḥ and kināyah in (i) intention, (ii) the type of divorce, and (iii) ḥudūd, with examples.',
      modelAnswer: [
        '(i) Ṣarīḥ needs no intention; kināyah needs intention or dalālat al-ḥāl.',
        '(ii) Ṣarīḥ (anti ṭāliq) gives a rajʿī divorce; kināyah (anti bāʾin, ḥarām) gives a bāʾin divorce.',
        '(iii) Ḥadd is established by an explicit confession; never by kināyah — a vague confession, a mute’s gesture, or “ṣadaqta” to a slanderer.',
      ],
      criteria: [
        { id: 'c1', text: 'Intention.', marks: 2 },
        { id: 'c2', text: 'Rajʿī vs bāʾin with examples.', marks: 3 },
        { id: 'c3', text: 'Ḥudūd with examples.', marks: 3 },
      ],
    },
    {
      id: 's5-p4',
      kind: 'custom',
      label: 'Multiple choice',
      prompt:
        'Zayd accuses ʿAmr of zinā. Bakr, standing by, says to Zayd: “ṣadaqta” (you spoke the truth). Is Bakr liable to the ḥadd of qadhf? (a) Yes, like Zayd (b) Yes, half the ḥadd (c) No, his words may confirm something else (d) Only if he intended it',
      modelAnswer: ['(c) — “ṣadaqta” is not explicit; it may be confirming him in something else, and ḥudūd are not established with uncertainty.'],
      criteria: [
        { id: 'c1', text: 'Chose (c).', marks: 1 },
        { id: 'c2', text: 'Reason: iḥtimāl / shubhah.', marks: 2 },
      ],
    },
    {
      id: 's5-p5',
      kind: 'custom',
      label: 'Scenario',
      prompt:
        'During an argument about divorce, a husband tells his wife “anti bāʾin” (you are separated). He later says he did not intend divorce. A week later he wants to take her back without a new nikāḥ. Rule on both points.',
      modelAnswer: [
        'Divorce occurs: anti bāʾin is a kināyah, and dalālat al-ḥāl (the divorce discussion) takes the place of intention — he is not believed that he meant something else.',
        'He cannot take her back: a kināyah of baynūnah acts by its own meaning, so the divorce is bāʾin — a new nikāḥ is required.',
      ],
      criteria: [
        { id: 'c1', text: 'Divorce occurs by dalālat al-ḥāl.', marks: 2 },
        { id: 'c2', text: 'Bāʾin — no rajʿah.', marks: 2 },
        { id: 'c3', text: 'New nikāḥ needed.', marks: 1 },
      ],
    },
    {
      id: 's5-p6',
      kind: 'oral',
      label: 'Flashcard',
      prompt: 'Q: Compare ṣarīḥ and kināyah in divorce and ḥudūd.',
      modelAnswer: ['Ṣarīḥ needs no niyyah, gives a rajʿī divorce and establishes ḥudūd. Kināyah needs niyyah or dalālat al-ḥāl, gives a bāʾin divorce and never establishes ḥudūd because of doubt (shubhah).'],
      criteria: [
        { id: 'c1', text: 'Ṣarīḥ: no niyyah, rajʿī, ḥudūd.', marks: 1 },
        { id: 'c2', text: 'Kināyah: niyyah/dalālah, bāʾin, no ḥudūd.', marks: 1 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 's5-t1',
      chunks: [
        { id: 'a', arabic: 'وَالْكِنَايَةُ هِيَ', english: 'The allusive is' },
        { id: 'b', arabic: 'مَا', english: 'that' },
        { id: 'c', arabic: 'اسْتَتَرَ', english: 'is concealed' },
        { id: 'd', arabic: 'مَعْنَاهُ', english: 'whose meaning' },
      ],
      englishOrder: ['a', 'b', 'd', 'c'],
      decoys: ['is manifest', 'whose word'],
      note: 'The verb اسْتَتَرَ precedes its fāʿil مَعْنَاهُ; English: “that whose meaning is concealed”.',
    },
    {
      id: 's5-t2',
      chunks: [
        { id: 'a', arabic: 'لَا يُقَامُ', english: 'are not established' },
        { id: 'b', arabic: 'بِهَا', english: 'by it' },
        { id: 'c', arabic: 'الْعُقُوبَاتُ', english: 'punishments' },
      ],
      englishOrder: ['c', 'a', 'b'],
      decoys: ['are doubled', 'rewards'],
      note: 'The passive verb comes first and its subject last; English: “punishments are not established by it”.',
    },
    {
      id: 's5-t3',
      chunks: [
        { id: 'a', arabic: 'لَا يُقَامُ', english: 'is not applied' },
        { id: 'b', arabic: 'الْحَدُّ', english: 'the ḥadd' },
        { id: 'c', arabic: 'عَلَى الْأَخْرَسِ', english: 'to a mute person' },
        { id: 'd', arabic: 'بِالْإِشَارَةِ', english: 'by gesture' },
      ],
      englishOrder: ['b', 'a', 'c', 'd'],
      decoys: ['to a blind person', 'by writing'],
      note: 'Verb–subject (لَا يُقَامُ الْحَدُّ) becomes “the ḥadd is not applied”.',
    },
  ],
};

const entry6: Entry = {
  id: 'shashi-6',
  kitabId: 'shashi',
  position: 6,
  title: 'al-Ẓāhir and al-Naṣṣ · conflict between them',
  titleArabic: 'فَصْلٌ فِي الْمُتَقَابِلَاتِ',
  topic: 'al-Mutaqābilāt (1) — ẓāhir and naṣṣ',
  keywords: ['Mutaqābilāt (متقابلات)', 'Ẓāhir (ظاهر)', 'Naṣṣ (نص)', 'Khāṣṣ & ʿĀmm (خاص وعام)', 'Ishārah (إشارة)', 'Ribā (ربا)', 'ʿUshr (عشر)', 'Rajʿī (رجعي)'],
  arabic:
    'فَصْلٌ فِي الْمُتَقَابِلَاتِ: فَالظَّاهِرُ اسْمٌ لِكُلِّ كَلَامٍ ظَهَرَ الْمُرَادُ بِهِ لِلسَّامِعِ بِنَفْسِ السَّمَاعِ مِنْ غَيْرِ تَأَمُّلٍ، وَالنَّصُّ مَا سِيقَ الْكَلَامُ لِأَجْلِهِ. وَمِثَالُهُ فِي قَوْلِهِ تَعَالَى: ﴿وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا﴾، فَالْآيَةُ سِيقَتْ لِبَيَانِ التَّفْرِقَةِ بَيْنَ الْبَيْعِ وَالرِّبَا رَدًّا لِمَا ادَّعَاهُ الْكُفَّارُ مِنَ التَّسْوِيَةِ بَيْنَهُمَا حَيْثُ قَالُوا: ﴿إِنَّمَا الْبَيْعُ مِثْلُ الرِّبَا﴾، وَقَدْ عُلِمَ حِلُّ الْبَيْعِ وَحُرْمَةُ الرِّبَا بِنَفْسِ السَّمَاعِ، فَصَارَ ذَلِكَ نَصًّا فِي التَّفْرِقَةِ ظَاهِرًا فِي حِلِّ الْبَيْعِ وَحُرْمَةِ الرِّبَا. وَكَذَلِكَ قَوْلُهُ تَعَالَى: ﴿فَانْكِحُوا مَا طَابَ لَكُمْ مِنَ النِّسَاءِ مَثْنَى وَثُلَاثَ وَرُبَاعَ﴾ سِيقَ الْكَلَامُ لِبَيَانِ الْعَدَدِ، وَقَدْ عُلِمَ الْإِطْلَاقُ وَالْإِجَازَةُ بِنَفْسِ السَّمَاعِ، فَصَارَ ذَلِكَ ظَاهِرًا فِي حَقِّ الْإِطْلَاقِ نَصًّا فِي بَيَانِ الْعَدَدِ. وَكَذَلِكَ قَوْلُهُ تَعَالَى: ﴿لَا جُنَاحَ عَلَيْكُمْ إِنْ طَلَّقْتُمُ النِّسَاءَ مَا لَمْ تَمَسُّوهُنَّ أَوْ تَفْرِضُوا لَهُنَّ فَرِيضَةً﴾ نَصٌّ فِي حُكْمِ مَنْ لَمْ يُسَمِّ لَهَا الْمَهْرَ، وَظَاهِرٌ فِي اسْتِبْدَادِ الزَّوْجِ بِالطَّلَاقِ، وَإِشَارَةٌ إِلَى أَنَّ النِّكَاحَ بِدُونِ ذِكْرِ الْمَهْرِ يَصِحُّ. وَكَذَلِكَ قَوْلُهُ عَلَيْهِ السَّلَامُ: «مَنْ مَلَكَ ذَا رَحِمٍ مَحْرَمٍ مِنْهُ عَتَقَ عَلَيْهِ» نَصٌّ فِي اسْتِحْقَاقِ الْعِتْقِ لِلْقَرِيبِ، وَظَاهِرٌ فِي ثُبُوتِ الْمِلْكِ لَهُ. وَحُكْمُ الظَّاهِرِ وَالنَّصِّ وُجُوبُ الْعَمَلِ بِهِمَا عَامَّيْنِ كَانَا أَوْ خَاصَّيْنِ مَعَ احْتِمَالِ إِرَادَةِ الْغَيْرِ، وَذَلِكَ بِمَنْزِلَةِ الْمَجَازِ مَعَ الْحَقِيقَةِ. وَعَلَى هَذَا قُلْنَا: إِذَا اشْتَرَى قَرِيبَهُ حَتَّى عَتَقَ عَلَيْهِ يَكُونُ هُوَ مُعْتِقًا وَيَكُونُ الْوَلَاءُ لَهُ. وَإِنَّمَا يَظْهَرُ التَّفَاوُتُ بَيْنَهُمَا عِنْدَ الْمُقَابَلَةِ، وَلِهَذَا لَوْ قَالَ لَهَا: «طَلِّقِي نَفْسَكِ» فَقَالَتْ: «أَبَنْتُ نَفْسِي» يَقَعُ الطَّلَاقُ رَجْعِيًّا؛ لِأَنَّ هَذَا نَصٌّ فِي الطَّلَاقِ وَظَاهِرٌ فِي الْبَيْنُونَةِ، فَيَتَرَجَّحُ الْعَمَلُ بِالنَّصِّ. وَكَذَلِكَ قَوْلُهُ عَلَيْهِ السَّلَامُ لِأَهْلِ عُرَيْنَةَ: «اشْرَبُوا مِنْ أَبْوَالِهَا وَأَلْبَانِهَا» نَصٌّ فِي بَيَانِ سَبَبِ الشِّفَاءِ وَظَاهِرٌ فِي إِجَازَةِ شُرْبِ الْبَوْلِ، وَقَوْلُهُ عَلَيْهِ السَّلَامُ: «اسْتَنْزِهُوا مِنَ الْبَوْلِ فَإِنَّ عَامَّةَ عَذَابِ الْقَبْرِ مِنْهُ» نَصٌّ فِي وُجُوبِ الِاحْتِرَازِ عَنِ الْبَوْلِ، فَيَتَرَجَّحُ النَّصُّ عَلَى الظَّاهِرِ فَلَا يَحِلُّ شُرْبُ الْبَوْلِ أَصْلًا. وَقَوْلُهُ عَلَيْهِ السَّلَامُ: «مَا سَقَتْهُ السَّمَاءُ فَفِيهِ الْعُشْرُ» نَصٌّ فِي بَيَانِ الْعُشْرِ، وَقَوْلُهُ عَلَيْهِ السَّلَامُ: «لَيْسَ فِي الْخَضْرَوَاتِ صَدَقَةٌ» مُؤَوَّلٌ فِي نَفْيِ الْعُشْرِ؛ لِأَنَّ الصَّدَقَةَ تَحْتَمِلُ وُجُوهًا، فَيَتَرَجَّحُ الْأَوَّلُ عَلَى الثَّانِي.',
  translation:
    'Section on the opposing categories. The manifest (ẓāhir) is the name for any speech whose intended meaning is clear to the listener by the very hearing, without reflection; and the text (naṣṣ) is that for which the speech was brought. Its example is His saying — exalted is He — “Allah has permitted trade and forbidden usury” [2:275]: the verse was brought to set out the difference between trade and usury, refuting the disbelievers’ claim that they are equal when they said, “Trade is only like usury”; yet the lawfulness of trade and the unlawfulness of usury are known by the very hearing. So it is naṣṣ in the distinction and ẓāhir in the lawfulness of trade and the unlawfulness of usury. Likewise His saying, “Marry those that please you of women, two, three or four” [4:3]: the speech was brought to state the number, while the permission and allowance are known by the very hearing, so it is ẓāhir regarding permission and naṣṣ in stating the number. Likewise His saying, “There is no blame on you if you divorce women while you have not touched them nor fixed for them an obligation” [2:236]: it is naṣṣ in the ruling of one for whom no dower was named, ẓāhir in the husband’s sole right to divorce, and an indication (ishārah) that a marriage is valid without mentioning a dower. Likewise his saying ﷺ, “Whoever comes to own a relative within the forbidden degrees, that relative is freed upon him”: naṣṣ in the relative’s right to be freed, and ẓāhir in ownership being established for him. The ruling of the ẓāhir and the naṣṣ is that acting on them is obligatory, whether they are general or specific, while another meaning remains possible — like majāz alongside ḥaqīqah. On this basis we said: if he buys his relative so that he is freed upon him, he is the freer and the walāʾ is his. The difference between the two appears only when they conflict: so if he says to her, “Divorce yourself,” and she says, “I have separated myself,” the divorce occurs as revocable, because this is naṣṣ in divorce and ẓāhir in separation, so acting on the naṣṣ prevails. Likewise his saying ﷺ to the people of ʿUraynah, “Drink of their urine and their milk,” is naṣṣ in stating the cause of the cure and ẓāhir in allowing drinking urine; while his saying ﷺ, “Keep clean of urine, for most of the punishment of the grave is from it,” is naṣṣ in the obligation to guard against urine — so the naṣṣ prevails over the ẓāhir and drinking urine is not lawful at all. And his saying ﷺ, “What the sky waters, in it is a tenth,” is naṣṣ in stating the tenth, while his saying ﷺ, “There is no ṣadaqah in vegetables,” is interpreted (muʾawwal) as negating the tenth, since “ṣadaqah” bears several meanings; so the first prevails over the second.',
  explanation: [
    {
      heading: 'The two scales of al-mutaqābilāt',
      points: [
        'Degrees of clarity (ẓuhūr), weakest to strongest: Ẓāhir → Naṣṣ → Mufassar → Muḥkam.',
        'Degrees of obscurity (khafāʾ), lightest to deepest: Khafī → Mushkil → Mujmal → Mutashābih.',
        'Each clear category has an opposite: ẓāhir ↔ khafī, naṣṣ ↔ mushkil, mufassar ↔ mujmal, muḥkam ↔ mutashābih.',
      ],
    },
    {
      heading: 'Definitions',
      points: [
        'Al-Ẓāhir: speech whose meaning is clear to the listener by the very hearing, without reflection (min ghayr taʾammul). Accepts taʾwīl and takhṣīṣ.',
        'Al-Naṣṣ: what the speech was brought for (mā sīqa al-kalām li-ajlih) — the purpose of the statement. Stronger than ẓāhir, but still accepts taʾwīl and takhṣīṣ.',
        'One sentence can be ẓāhir in one meaning and naṣṣ in another.',
      ],
    },
    {
      heading: 'The four textbook examples',
      points: [
        '2:275 «وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا» — Naṣṣ: the difference between trade and usury (refuting «إِنَّمَا الْبَيْعُ مِثْلُ الرِّبَا»); Ẓāhir: trade lawful, usury unlawful.',
        '4:3 «فَانْكِحُوا مَا طَابَ لَكُمْ…» — Naṣṣ: the number (up to four); Ẓāhir: permission to marry.',
        '2:236 «لَا جُنَاحَ عَلَيْكُمْ إِنْ طَلَّقْتُمُ النِّسَاءَ…» — Naṣṣ: divorce before consummation with no named mahr; Ẓāhir: the husband alone holds divorce; Ishārah: nikāḥ without naming a mahr is valid.',
        'Ḥadīth «مَنْ مَلَكَ ذَا رَحِمٍ مَحْرَمٍ مِنْهُ عَتَقَ عَلَيْهِ» — Naṣṣ: the relative is freed; Ẓāhir: ownership is established for him first.',
      ],
    },
    {
      heading: 'Ruling of ẓāhir and naṣṣ',
      points: [
        'Acting on both is obligatory (wājib), whether general (ʿāmm) or specific (khāṣṣ), even though another meaning remains possible — like ḥaqīqah, which is acted on though majāz is possible.',
        'Application: whoever buys his relative is himself the freer (because ownership — the ẓāhir — is really established first), so the walāʾ is his.',
        'The difference between them shows only in conflict (muqābalah): naṣṣ prevails over ẓāhir.',
      ],
    },
    {
      heading: 'Conflict resolution — naṣṣ prevails',
      points: [
        'Divorce: “ṭalliqī nafsaki” — she answers “abantu nafsī”. Her word is naṣṣ in divorce (answering his ṭalāq) but only ẓāhir in separation → a RAJʿĪ divorce.',
        'Camel urine: ʿUraynah — «اشْرَبُوا مِنْ أَبْوَالِهَا وَأَلْبَانِهَا» is naṣṣ in the cause of the cure, ẓāhir in permitting urine; «اسْتَنْزِهُوا مِنَ الْبَوْلِ…» is naṣṣ in avoiding urine → drinking urine is not lawful at all.',
        'ʿUshr: «مَا سَقَتْهُ السَّمَاءُ فَفِيهِ الْعُشْرُ» is naṣṣ in the tenth; «لَيْسَ فِي الْخَضْرَوَاتِ صَدَقَةٌ» is muʾawwal (ṣadaqah may mean zakāh on value, or a portion the collector takes) → the first prevails: ʿushr on vegetables (Abū Ḥanīfah).',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'سِيقَ — passive of سَاقَ: “was driven/brought”; سِيَاقُ الْكَلَامِ = the thrust of the speech.',
        'اسْتِبْدَادُ الزَّوْجِ بِالطَّلَاقِ — “the husband’s acting alone in divorce”.',
        'عَامَّيْنِ كَانَا أَوْ خَاصَّيْنِ — ḥāl placed before كَانَ: “whether they are general or specific”.',
        'Text note: the Shamela text reads «إشربوا … والبانها» and «هذاقلنا»; corrected to «اشْرَبُوا … وَأَلْبَانِهَا» and «هَذَا قُلْنَا».',
      ],
    },
  ],
  madhhab: {
    hanafi: {
      summary:
        'Ẓāhir and naṣṣ are both binding; in conflict naṣṣ prevails — hence a rajʿī divorce in “abantu nafsī”, no drinking of urine, and ʿushr on vegetables.',
      reading:
        'The purpose of the speech (siyāq) is stronger evidence of the speaker’s will than what is understood incidentally, so naṣṣ outranks ẓāhir.',
      rulings: [
        'Whoever comes to own a maḥram relative — any, not only parents and children — he is freed upon him; the walāʾ is the owner’s.',
        '“Ṭalliqī nafsaki” — “abantu nafsī” → one rajʿī divorce.',
        'Urine of animals is impure and drinking it is unlawful (Abū Ḥanīfah); Abū Yūsuf allows it as medicine; Muḥammad holds the urine of edible animals pure.',
        'Abū Ḥanīfah: ʿushr on everything the earth produces, vegetables included; the Ṣāḥibayn: only on what lasts a year and has five awsuq.',
      ],
      references: ['Uṣūl al-Shāshī, Faṣl fī al-Mutaqābilāt', 'Nūr al-Anwār', 'al-Hidāyah, Bāb Zakāt al-Zurūʿ'],
    },
    shafii: {
      summary:
        'The mutakallimūn use different terms: naṣṣ is what bears only one meaning; ẓāhir is what bears two with one preponderant. They have no separate mufassar/muḥkam scale.',
      reading:
        'The ẓāhir is binding unless an evidence warrants taʾwīl; conflicts are resolved by the strength of the evidence (tarjīḥ).',
      rulings: [
        'Only parents and children are freed upon ownership, not other maḥram relatives.',
        'Urine of all animals is impure; it may be used as medicine only where nothing pure takes its place (ʿUraynah).',
        'No zakāh on vegetables: only on stored staples (qūt muddakhar) — «لَيْسَ فِي الْخَضْرَوَاتِ صَدَقَةٌ».',
      ],
      references: ['al-Juwaynī, al-Burhān', 'al-Nawawī, Minhāj al-Ṭālibīn'],
    },
    others: [
      {
        school: 'Mālikī',
        summary: 'Urine of edible animals is pure (taking ʿUraynah at face value); no zakāh on vegetables.',
        rulings: [],
      },
      {
        school: 'Ḥanbalī',
        summary: 'Urine of edible animals is pure; any maḥram relative is freed upon ownership (as the Ḥanafīs); no zakāh on vegetables.',
        rulings: [],
      },
    ],
  },
  examPaper: [
    {
      id: 's6-p1',
      kind: 'translation',
      prompt:
        'Translate: فَالظَّاهِرُ اسْمٌ لِكُلِّ كَلَامٍ ظَهَرَ الْمُرَادُ بِهِ لِلسَّامِعِ بِنَفْسِ السَّمَاعِ مِنْ غَيْرِ تَأَمُّلٍ، وَالنَّصُّ مَا سِيقَ الْكَلَامُ لِأَجْلِهِ.',
      modelAnswer: [
        'The manifest is the name for any speech whose intended meaning is clear to the listener by the very hearing, without reflection; and the text is that for which the speech was brought.',
      ],
      criteria: [
        { id: 'c1', text: 'بِنَفْسِ السَّمَاعِ: by the very hearing.', marks: 2 },
        { id: 'c2', text: 'مِنْ غَيْرِ تَأَمُّلٍ: without reflection.', marks: 1 },
        { id: 'c3', text: 'مَا سِيقَ الْكَلَامُ لِأَجْلِهِ: what the speech was brought for.', marks: 3 },
      ],
    },
    {
      id: 's6-p2',
      kind: 'examples',
      prompt:
        'For each, state what is ẓāhir and what is naṣṣ: (i) 2:275 trade and usury; (ii) 4:3 marry two, three or four; (iii) 2:236 divorce before touching or fixing a dower (and its ishārah); (iv) the ḥadīth of owning a maḥram relative.',
      modelAnswer: [
        '(i) Naṣṣ: the difference between trade and usury; ẓāhir: trade lawful, usury unlawful.',
        '(ii) Naṣṣ: the number; ẓāhir: permission to marry.',
        '(iii) Naṣṣ: the ruling where no mahr was named; ẓāhir: the husband alone divorces; ishārah: nikāḥ without naming mahr is valid.',
        '(iv) Naṣṣ: the relative is freed; ẓāhir: ownership is established.',
      ],
      criteria: [
        { id: 'c1', text: '(i) correct.', marks: 2 },
        { id: 'c2', text: '(ii) correct.', marks: 2 },
        { id: 'c3', text: '(iii) correct with ishārah.', marks: 3 },
        { id: 'c4', text: '(iv) correct.', marks: 2 },
      ],
    },
    {
      id: 's6-p3',
      kind: 'rule',
      prompt: 'State the ruling of ẓāhir and naṣṣ, its application to buying a relative, and explain the three conflict cases al-Shāshī gives.',
      modelAnswer: [
        'Acting on both is obligatory, general or specific, though another meaning is possible (like ḥaqīqah with majāz). So the buyer of his relative is the freer and the walāʾ is his.',
        'They differ only in conflict, where naṣṣ prevails:',
        '“Ṭalliqī nafsaki” – “abantu nafsī”: naṣṣ in ṭalāq, ẓāhir in baynūnah → rajʿī.',
        'ʿUraynah (ẓāhir in permitting urine) vs «اسْتَنْزِهُوا مِنَ الْبَوْلِ» (naṣṣ) → urine unlawful.',
        '«مَا سَقَتْهُ السَّمَاءُ…» (naṣṣ) vs «لَيْسَ فِي الْخَضْرَوَاتِ صَدَقَةٌ» (muʾawwal) → the first prevails.',
      ],
      criteria: [
        { id: 'c1', text: 'Ruling + walāʾ application.', marks: 3 },
        { id: 'c2', text: 'Divorce case.', marks: 2 },
        { id: 'c3', text: 'Urine case.', marks: 2 },
        { id: 'c4', text: 'ʿUshr case.', marks: 2 },
      ],
    },
    {
      id: 's6-p4',
      kind: 'custom',
      label: 'Multiple choice',
      prompt:
        'A husband tells his wife “ṭalliqī nafsaki” (divorce yourself) and she replies “abantu nafsī” (I have separated myself). The result: (a) nothing (b) a rajʿī divorce (c) a bāʾin divorce (d) three divorces',
      modelAnswer: ['(b) — her reply is naṣṣ in ṭalāq (answering his delegation) and only ẓāhir in baynūnah; naṣṣ prevails.'],
      criteria: [
        { id: 'c1', text: 'Chose (b).', marks: 1 },
        { id: 'c2', text: 'Naṣṣ over ẓāhir explained.', marks: 2 },
      ],
    },
    {
      id: 's6-p5',
      kind: 'custom',
      label: 'Scenario',
      prompt:
        'A student argues: “The Prophet ﷺ told the people of ʿUraynah to drink camel urine, so drinking it is lawful.” Answer him using al-Shāshī’s method.',
      modelAnswer: [
        'The ʿUraynah ḥadīth was brought to state the cause of their cure: it is naṣṣ in that and only ẓāhir in permitting urine.',
        '«اسْتَنْزِهُوا مِنَ الْبَوْلِ فَإِنَّ عَامَّةَ عَذَابِ الْقَبْرِ مِنْهُ» is naṣṣ in avoiding urine.',
        'When naṣṣ and ẓāhir conflict, naṣṣ prevails: drinking urine is not lawful at all (Abū Ḥanīfah).',
      ],
      criteria: [
        { id: 'c1', text: 'ʿUraynah: naṣṣ in cure, ẓāhir in permission.', marks: 2 },
        { id: 'c2', text: 'Istanzihū: naṣṣ.', marks: 1 },
        { id: 'c3', text: 'Naṣṣ prevails → unlawful.', marks: 2 },
      ],
    },
    {
      id: 's6-p6',
      kind: 'oral',
      label: 'Flashcard',
      prompt: 'Q: In “And Allah has permitted trade and forbidden usury”, what is ẓāhir and what is naṣṣ?',
      modelAnswer: ['Ẓāhir = permissibility of trade and prohibition of usury; Naṣṣ = differentiating between trade and usury to refute the disbelievers.'],
      criteria: [
        { id: 'c1', text: 'Ẓāhir correct.', marks: 1 },
        { id: 'c2', text: 'Naṣṣ correct, with the refutation.', marks: 1 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 's6-t1',
      chunks: [
        { id: 'a', arabic: 'وَقَدْ عُلِمَ', english: 'are known' },
        { id: 'b', arabic: 'حِلُّ الْبَيْعِ', english: 'The lawfulness of trade' },
        { id: 'c', arabic: 'وَحُرْمَةُ الرِّبَا', english: 'and the unlawfulness of usury' },
        { id: 'd', arabic: 'بِنَفْسِ السَّمَاعِ', english: 'by the very hearing' },
      ],
      englishOrder: ['b', 'c', 'a', 'd'],
      decoys: ['by reflection', 'are hidden'],
      note: 'The passive verb عُلِمَ comes first in Arabic; English moves it after its compound subject.',
    },
    {
      id: 's6-t2',
      chunks: [
        { id: 'a', arabic: 'وَإِنَّمَا يَظْهَرُ', english: 'only appears' },
        { id: 'b', arabic: 'التَّفَاوُتُ بَيْنَهُمَا', english: 'The difference between them' },
        { id: 'c', arabic: 'عِنْدَ الْمُقَابَلَةِ', english: 'when they conflict' },
      ],
      englishOrder: ['b', 'a', 'c'],
      decoys: ['never appears', 'when they agree'],
      note: 'Verb–subject: the subject التَّفَاوُتُ moves to the front in English.',
    },
    {
      id: 's6-t3',
      chunks: [
        { id: 'a', arabic: 'فَلَا يَحِلُّ', english: 'is not lawful' },
        { id: 'b', arabic: 'شُرْبُ الْبَوْلِ', english: 'so drinking urine' },
        { id: 'c', arabic: 'أَصْلًا', english: 'at all' },
      ],
      englishOrder: ['b', 'a', 'c'],
      decoys: ['as medicine', 'is disliked'],
      note: 'The fāʿil شُرْبُ الْبَوْلِ follows the verb in Arabic.',
    },
  ],
};

const entry7: Entry = {
  id: 'shashi-7',
  kitabId: 'shashi',
  position: 7,
  title: 'al-Mufassar and al-Muḥkam',
  titleArabic: 'وَأَمَّا الْمُفَسَّرُ … وَأَمَّا الْمُحْكَمُ',
  topic: 'al-Mutaqābilāt (2) — mufassar and muḥkam',
  keywords: ['Mutaqābilāt (متقابلات)', 'Mufassar (مفسر)', 'Muḥkam (محكم)', 'Taʾwīl (تأويل)', 'Takhṣīṣ (تخصيص)', 'Naskh (نسخ)', 'Nikāḥ al-Mutʿah (نكاح المتعة)'],
  arabic:
    'وَأَمَّا الْمُفَسَّرُ فَهُوَ مَا ظَهَرَ الْمُرَادُ بِهِ مِنَ اللَّفْظِ بِبَيَانٍ مِنْ قِبَلِ الْمُتَكَلِّمِ بِحَيْثُ لَا يَبْقَى مَعَهُ احْتِمَالُ التَّأْوِيلِ وَالتَّخْصِيصِ، مِثَالُهُ فِي قَوْلِهِ تَعَالَى: ﴿فَسَجَدَ الْمَلَائِكَةُ كُلُّهُمْ أَجْمَعُونَ﴾، فَاسْمُ الْمَلَائِكَةِ ظَاهِرٌ فِي الْعُمُومِ إِلَّا أَنَّ احْتِمَالَ التَّخْصِيصِ قَائِمٌ، فَانْسَدَّ بَابُ التَّخْصِيصِ بِقَوْلِهِ: ﴿كُلُّهُمْ﴾، ثُمَّ بَقِيَ احْتِمَالُ التَّفْرِقَةِ فِي السُّجُودِ، فَانْسَدَّ بَابُ التَّأْوِيلِ بِقَوْلِهِ: ﴿أَجْمَعُونَ﴾. وَفِي الشَّرْعِيَّاتِ إِذَا قَالَ: «تَزَوَّجْتُ فُلَانَةَ شَهْرًا بِكَذَا»، فَقَوْلُهُ «تَزَوَّجْتُ» ظَاهِرٌ فِي النِّكَاحِ إِلَّا أَنَّ احْتِمَالَ الْمُتْعَةِ قَائِمٌ، فَبِقَوْلِهِ «شَهْرًا» فَسَّرَ الْمُرَادَ بِهِ، فَقُلْنَا: هَذَا مُتْعَةٌ وَلَيْسَ بِنِكَاحٍ. وَلَوْ قَالَ: «لِفُلَانٍ عَلَيَّ أَلْفٌ مِنْ ثَمَنِ هَذَا الْعَبْدِ أَوْ مِنْ ثَمَنِ هَذَا الْمَتَاعِ»، فَقَوْلُهُ «عَلَيَّ أَلْفٌ» نَصٌّ فِي لُزُومِ الْأَلْفِ إِلَّا أَنَّ احْتِمَالَ التَّفْسِيرِ بَاقٍ، فَبِقَوْلِهِ «مِنْ ثَمَنِ هَذَا الْعَبْدِ أَوْ مِنْ ثَمَنِ هَذَا الْمَتَاعِ» بَيَّنَ الْمُرَادَ بِهِ، فَيَتَرَجَّحُ الْمُفَسَّرُ عَلَى النَّصِّ، حَتَّى لَا يَلْزَمَهُ الْمَالُ إِلَّا عِنْدَ قَبْضِ الْعَبْدِ أَوِ الْمَتَاعِ. وَقَوْلُهُ «لِفُلَانٍ عَلَيَّ أَلْفٌ» ظَاهِرٌ فِي الْإِقْرَارِ نَصٌّ فِي نَقْدِ الْبَلَدِ، فَإِذَا قَالَ: «مِنْ نَقْدِ بَلَدِ كَذَا» يَتَرَجَّحُ الْمُفَسَّرُ عَلَى النَّصِّ، فَلَا يَلْزَمُهُ نَقْدُ الْبَلَدِ بَلْ نَقْدُ بَلَدِ كَذَا، وَعَلَى هَذَا نَظَائِرُهُ. وَأَمَّا الْمُحْكَمُ فَهُوَ مَا ازْدَادَ قُوَّةً عَلَى الْمُفَسَّرِ بِحَيْثُ لَا يَجُوزُ خِلَافُهُ أَصْلًا، مِثَالُهُ فِي الْكِتَابِ: ﴿إِنَّ اللَّهَ بِكُلِّ شَيْءٍ عَلِيمٌ﴾، ﴿إِنَّ اللَّهَ لَا يَظْلِمُ النَّاسَ شَيْئًا﴾، وَفِي الْحُكْمِيَّاتِ مَا قُلْنَا فِي الْإِقْرَارِ إِنَّهُ «لِفُلَانٍ عَلَيَّ أَلْفٌ مِنْ ثَمَنِ هَذَا الْعَبْدِ»، فَإِنَّ هَذَا اللَّفْظَ مُحْكَمٌ فِي لُزُومِهِ بَدَلًا عَنْهُ، وَعَلَى هَذَا نَظَائِرُهُ. وَحُكْمُ الْمُفَسَّرِ وَالْمُحْكَمِ لُزُومُ الْعَمَلِ بِهِمَا لَا مَحَالَةَ.',
  translation:
    'As for the elaborated (mufassar), it is that whose intended meaning is made clear from the wording by an explanation from the speaker, such that no possibility of interpretation (taʾwīl) or specification (takhṣīṣ) remains with it. Its example is His saying — exalted is He — “So the angels prostrated, all of them, together” [15:30]: the noun “angels” is ẓāhir in generality, but the possibility of specification remained, so the door of specification was closed by “all of them”; then the possibility of their prostrating separately remained, so the door of interpretation was closed by “together”. In legal matters: if he says, “I marry so-and-so for a month for such-and-such,” his saying “I marry” is ẓāhir in marriage, but the possibility of mutʿah remains; by saying “for a month” he explained what he meant, so we said: this is mutʿah, not marriage. And if he says, “I owe so-and-so a thousand from the price of this slave” or “from the price of these goods,” his saying “I owe a thousand” is naṣṣ in the thousand being due, but the possibility of explanation remains; by saying “from the price of this slave or these goods” he made clear what he meant, so the mufassar prevails over the naṣṣ, and the money is not due from him except upon receiving the slave or the goods. And his saying “I owe so-and-so a thousand” is ẓāhir in confession and naṣṣ in the currency of the town; so if he says “in the currency of such-and-such town”, the mufassar prevails over the naṣṣ: he does not owe the local currency but the currency of that town. And so on for similar cases. As for the decisive (muḥkam), it is that which has gained strength over the mufassar, so that going against it is not permitted at all. Its example in the Book: “Allah knows all things” and “Allah does not wrong people at all” [10:44]; and in legal rulings, what we said about the confession “I owe so-and-so a thousand from the price of this slave”: this wording is muḥkam in its being due as the price of it. And so on for similar cases. The ruling of the mufassar and the muḥkam is that acting on them is binding without fail.',
  explanation: [
    {
      heading: 'Definitions',
      points: [
        'Al-Mufassar: its meaning is clarified by the speaker himself so that NO room remains for taʾwīl or takhṣīṣ — though it still accepted naskh (abrogation) in the Prophet’s ﷺ lifetime.',
        'Al-Muḥkam: stronger still — going against it is not allowed at all: no taʾwīl, no takhṣīṣ and no naskh.',
        'The naskh distinction is the standard one (Nūr al-Anwār, Uṣūl al-Bazdawī); al-Shāshī’s own wording is «ازْدَادَ قُوَّةً عَلَى الْمُفَسَّرِ بِحَيْثُ لَا يَجُوزُ خِلَافُهُ أَصْلًا».',
      ],
    },
    {
      heading: 'Examples of mufassar',
      points: [
        '15:30 «فَسَجَدَ الْمَلَائِكَةُ كُلُّهُمْ أَجْمَعُونَ»: “the angels” is ẓāhir (general but open to takhṣīṣ); «كُلُّهُمْ» closed takhṣīṣ; «أَجْمَعُونَ» closed taʾwīl (that they prostrated separately, one after another).',
        '“Tazawwajtu fulānata shahran” — “I married” is ẓāhir in nikāḥ; “for a month” explained it → MUTʿAH, not nikāḥ (void).',
        '“I owe him a thousand from the price of this slave”: “I owe a thousand” is naṣṣ in liability; the explanation makes it mufassar → he pays only when he receives the slave.',
        '“I owe him a thousand” is naṣṣ in the local currency; adding “in the currency of such-and-such town” is mufassar → he owes that town’s currency.',
      ],
    },
    {
      heading: 'Examples of muḥkam',
      points: [
        '«إِنَّ اللَّهَ بِكُلِّ شَيْءٍ عَلِيمٌ» and «إِنَّ اللَّهَ لَا يَظْلِمُ النَّاسَ شَيْئًا» (10:44): attributes of Allah can never be abrogated or interpreted away.',
        'In rulings: “I owe him a thousand from the price of this slave” is muḥkam in its being due as the slave’s price.',
      ],
    },
    {
      heading: 'Ruling and identification flowchart',
      points: [
        'Ruling of mufassar and muḥkam: acting on them is binding without fail (lā maḥālah).',
        'In conflict: muḥkam > mufassar > naṣṣ > ẓāhir.',
        'Flowchart — does it accept taʾwīl or takhṣīṣ? YES → clear from the wording alone = ẒĀHIR; clear from the purpose of the statement = NAṢṢ. NO → accepts naskh = MUFASSAR; does not accept naskh = MUḤKAM.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'مِنْ قِبَلِ الْمُتَكَلِّمِ — “from the side of the speaker”.',
        'فَانْسَدَّ بَابُ … — “so the door of … was closed”.',
        'لَا مَحَالَةَ — “inevitably / without fail”.',
        'Text note: the Shamela text reads «فلا يلزمه نقد البلد بلد نقد بلد كذا»; read as «بَلْ نَقْدُ بَلَدِ كَذَا».',
      ],
    },
  ],
  madhhab: {
    hanafi: {
      summary: 'Mufassar admits no taʾwīl or takhṣīṣ; muḥkam admits not even naskh. A marriage for a fixed term is mutʿah and void.',
      reading: 'The speaker’s own explanation removes the possibilities that remain in ẓāhir and naṣṣ; what can never be changed is muḥkam.',
      rulings: [
        '“I marry her for a month” → mutʿah, void. (Zufar held a temporary nikāḥ valid with the time condition void.)',
        'Confession “a thousand from the price of this slave” → payable on receipt of the slave.',
        '“In the currency of such-and-such town” → that currency, not the local one.',
      ],
      references: ['Uṣūl al-Shāshī', 'Uṣūl al-Bazdawī', 'Nūr al-Anwār'],
    },
    shafii: {
      summary:
        'The Shāfiʿīs call all of this naṣṣ (what admits no other meaning); muḥkam for them is the clear as opposed to the mutashābih.',
      reading: 'There is no fourfold scale of clarity; certainty is judged by whether a second meaning is possible.',
      rulings: ['A marriage for a fixed term (mutʿah) is void.'],
      references: ['al-Ghazālī, al-Mustaṣfā'],
    },
    others: [
      {
        school: 'Mālikī',
        summary: 'Mutʿah is void; usage of naṣṣ and ẓāhir as with the Shāfiʿīs.',
        rulings: [],
      },
      {
        school: 'Ḥanbalī',
        summary: 'Mutʿah is void; usage of naṣṣ and ẓāhir as with the Shāfiʿīs.',
        rulings: [],
      },
    ],
  },
  examPaper: [
    {
      id: 's7-p1',
      kind: 'translation',
      prompt:
        'Translate: وَأَمَّا الْمُفَسَّرُ فَهُوَ مَا ظَهَرَ الْمُرَادُ بِهِ مِنَ اللَّفْظِ بِبَيَانٍ مِنْ قِبَلِ الْمُتَكَلِّمِ بِحَيْثُ لَا يَبْقَى مَعَهُ احْتِمَالُ التَّأْوِيلِ وَالتَّخْصِيصِ',
      modelAnswer: [
        'As for the mufassar, it is that whose intended meaning is made clear from the wording by an explanation from the speaker, such that no possibility of interpretation or specification remains with it.',
      ],
      criteria: [
        { id: 'c1', text: 'بِبَيَانٍ مِنْ قِبَلِ الْمُتَكَلِّمِ: an explanation from the speaker.', marks: 2 },
        { id: 'c2', text: 'بِحَيْثُ لَا يَبْقَى: such that … does not remain.', marks: 2 },
        { id: 'c3', text: 'التَّأْوِيل / التَّخْصِيص: interpretation / specification.', marks: 2 },
      ],
    },
    {
      id: 's7-p2',
      kind: 'definitions',
      prompt: 'Define mufassar and muḥkam, state their ruling, and explain how 15:30 «فَسَجَدَ الْمَلَائِكَةُ كُلُّهُمْ أَجْمَعُونَ» becomes mufassar.',
      modelAnswer: [
        'Mufassar: clarified by the speaker so no taʾwīl or takhṣīṣ remains (naskh possible in the Prophet’s lifetime).',
        'Muḥkam: stronger than mufassar — going against it is not allowed at all (no naskh either).',
        'Ruling: acting on them is binding without fail.',
        '“The angels” is ẓāhir in generality; «كُلُّهُمْ» closes takhṣīṣ; «أَجْمَعُونَ» closes the taʾwīl that they prostrated separately.',
      ],
      criteria: [
        { id: 'c1', text: 'Both definitions.', marks: 3 },
        { id: 'c2', text: 'Ruling.', marks: 1 },
        { id: 'c3', text: 'Kulluhum → takhṣīṣ; ajmaʿūn → taʾwīl.', marks: 3 },
      ],
    },
    {
      id: 's7-p3',
      kind: 'examples',
      prompt:
        'Explain the three legal examples of mufassar: “I marry so-and-so for a month”, “a thousand from the price of this slave”, and “in the currency of such-and-such town”.',
      modelAnswer: [
        '“Tazawwajtu” is ẓāhir in nikāḥ; “for a month” explains it as mutʿah → not a nikāḥ.',
        '“I owe a thousand” is naṣṣ in liability; “from the price of this slave” is mufassar → mufassar prevails: due only on receiving the slave.',
        '“I owe a thousand” is naṣṣ in the local currency; “in the currency of town X” is mufassar → he owes town X’s currency.',
      ],
      criteria: [
        { id: 'c1', text: 'Mutʿah example.', marks: 2 },
        { id: 'c2', text: 'Price-of-slave example.', marks: 2 },
        { id: 'c3', text: 'Currency example.', marks: 2 },
      ],
    },
    {
      id: 's7-p4',
      kind: 'custom',
      label: 'Multiple choice',
      prompt:
        'A man says before witnesses, “I marry Hind for a month for 100 dirhams,” and she accepts. Under al-Shāshī’s analysis this is: (a) a valid nikāḥ; the month is void (b) mutʿah — not a nikāḥ (c) a valid nikāḥ for one month (d) suspended until he intends',
      modelAnswer: ['(b) — “I marry” is ẓāhir in nikāḥ, but “for a month” is the speaker’s explanation making it mufassar in mutʿah.'],
      criteria: [
        { id: 'c1', text: 'Chose (b).', marks: 1 },
        { id: 'c2', text: 'Ẓāhir overridden by the speaker’s tafsīr.', marks: 2 },
      ],
    },
    {
      id: 's7-p5',
      kind: 'custom',
      label: 'Scenario',
      prompt:
        'Zayd says: “I owe ʿAmr 1,000 from the price of this slave.” ʿAmr demands immediate payment, but the slave has not yet been handed over. Who is right, and why?',
      modelAnswer: [
        'Zayd. “I owe 1,000” alone is naṣṣ in liability, but “from the price of this slave” is mufassar; mufassar prevails over naṣṣ, so the money is due only when he receives the slave.',
      ],
      criteria: [
        { id: 'c1', text: 'Zayd is right.', marks: 1 },
        { id: 'c2', text: 'Naṣṣ vs mufassar identified.', marks: 2 },
        { id: 'c3', text: 'Due on receipt of the slave.', marks: 1 },
      ],
    },
    {
      id: 's7-p6',
      kind: 'oral',
      label: 'Flashcard',
      prompt: 'Q: What is the exact difference between mufassar and muḥkam?',
      modelAnswer: ['Neither accepts taʾwīl or takhṣīṣ, but mufassar accepts naskh (abrogation) while muḥkam does not.'],
      criteria: [
        { id: 'c1', text: 'Both reject taʾwīl/takhṣīṣ.', marks: 1 },
        { id: 'c2', text: 'Naskh is the difference.', marks: 1 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 's7-t1',
      chunks: [
        { id: 'a', arabic: 'فَانْسَدَّ', english: 'was closed' },
        { id: 'b', arabic: 'بَابُ التَّخْصِيصِ', english: 'So the door of specification' },
        { id: 'c', arabic: 'بِقَوْلِهِ', english: 'by His saying' },
        { id: 'd', arabic: 'كُلُّهُمْ', english: '“all of them”' },
      ],
      englishOrder: ['b', 'a', 'c', 'd'],
      decoys: ['the door of interpretation', '“together”'],
      note: 'Verb–subject: بَابُ التَّخْصِيصِ moves before “was closed”.',
    },
    {
      id: 's7-t2',
      chunks: [
        { id: 'a', arabic: 'فَقُلْنَا', english: 'so we said' },
        { id: 'b', arabic: 'هَذَا مُتْعَةٌ', english: 'this is mutʿah' },
        { id: 'c', arabic: 'وَلَيْسَ بِنِكَاحٍ', english: 'and not marriage' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['and also marriage', 'this is a sale'],
      note: 'Straight order.',
    },
    {
      id: 's7-t3',
      chunks: [
        { id: 'a', arabic: 'حَتَّى لَا يَلْزَمَهُ', english: 'is not binding on him' },
        { id: 'b', arabic: 'الْمَالُ', english: 'so that the money' },
        { id: 'c', arabic: 'إِلَّا عِنْدَ', english: 'except upon' },
        { id: 'd', arabic: 'قَبْضِ الْعَبْدِ', english: 'receiving the slave' },
      ],
      englishOrder: ['b', 'a', 'c', 'd'],
      decoys: ['selling the slave', 'is binding on him'],
      note: 'The fāʿil الْمَالُ follows the verb and its pronoun object in Arabic.',
    },
  ],
};

const entry8: Entry = {
  id: 'shashi-8',
  kitabId: 'shashi',
  position: 8,
  title: 'The four obscure categories: khafī, mushkil, mujmal, mutashābih',
  titleArabic: 'ثُمَّ لِهَذِهِ الْأَرْبَعَةِ أَرْبَعَةٌ أُخْرَى تُقَابِلُهَا',
  topic: 'al-Mutaqābilāt (3) — the obscure',
  keywords: ['Mutaqābilāt (متقابلات)', 'Khafī (خفي)', 'Mushkil (مشكل)', 'Mujmal (مجمل)', 'Mutashābih (متشابه)', 'Ribā (ربا)', 'Ḥudūd (حدود)'],
  arabic:
    'ثُمَّ لِهَذِهِ الْأَرْبَعَةِ أَرْبَعَةٌ أُخْرَى تُقَابِلُهَا: فَضِدُّ الظَّاهِرِ الْخَفِيُّ، وَضِدُّ النَّصِّ الْمُشْكِلُ، وَضِدُّ الْمُفَسَّرِ الْمُجْمَلُ، وَضِدُّ الْمُحْكَمِ الْمُتَشَابِهُ. فَالْخَفِيُّ مَا خَفِيَ الْمُرَادُ بِهِ بِعَارِضٍ لَا مِنْ حَيْثُ الصِّيغَةُ، مِثَالُهُ فِي قَوْلِهِ تَعَالَى: ﴿وَالسَّارِقُ وَالسَّارِقَةُ فَاقْطَعُوا أَيْدِيَهُمَا﴾، فَإِنَّهُ ظَاهِرٌ فِي حَقِّ السَّارِقِ خَفِيٌّ فِي حَقِّ الطَّرَّارِ وَالنَّبَّاشِ، وَكَذَلِكَ قَوْلُهُ تَعَالَى: ﴿الزَّانِيَةُ وَالزَّانِي﴾ ظَاهِرٌ فِي حَقِّ الزَّانِي خَفِيٌّ فِي حَقِّ اللُّوطِيِّ، وَلَوْ حَلَفَ لَا يَأْكُلُ فَاكِهَةً كَانَ ظَاهِرًا فِيمَا يُتَفَكَّهُ بِهِ خَفِيًّا فِي حَقِّ الْعِنَبِ وَالرُّمَّانِ. وَحُكْمُ الْخَفِيِّ وُجُوبُ الطَّلَبِ حَتَّى يَزُولَ عَنْهُ الْخَفَاءُ. وَأَمَّا الْمُشْكِلُ فَهُوَ مَا ازْدَادَ خَفَاءً عَلَى الْخَفِيِّ، كَأَنَّهُ بَعْدَمَا خَفِيَ عَلَى السَّامِعِ حَقِيقَةً دَخَلَ فِي أَشْكَالِهِ وَأَمْثَالِهِ حَتَّى لَا يُنَالَ الْمُرَادُ إِلَّا بِالطَّلَبِ ثُمَّ بِالتَّأَمُّلِ حَتَّى يَتَمَيَّزَ عَنْ أَمْثَالِهِ. وَنَظِيرُهُ فِي الْأَحْكَامِ: لَوْ حَلَفَ لَا يَأْتَدِمُ، فَإِنَّهُ ظَاهِرٌ فِي الْخَلِّ وَالدِّبْسِ، وَإِنَّمَا هُوَ مُشْكِلٌ فِي اللَّحْمِ وَالْبَيْضِ وَالْجُبْنِ، حَتَّى يُطْلَبَ فِي مَعْنَى الِائْتِدَامِ ثُمَّ يُتَأَمَّلَ أَنَّ ذَلِكَ الْمَعْنَى هَلْ يُوجَدُ فِي اللَّحْمِ وَالْبَيْضِ وَالْجُبْنِ أَوْ لَا. ثُمَّ فَوْقَ الْمُشْكِلِ الْمُجْمَلُ، وَهُوَ مَا احْتَمَلَ وُجُوهًا فَصَارَ بِحَالٍ لَا يُوقَفُ عَلَى الْمُرَادِ بِهِ إِلَّا بِبَيَانٍ مِنْ قِبَلِ الْمُتَكَلِّمِ. وَنَظِيرُهُ فِي الشَّرْعِيَّاتِ قَوْلُهُ تَعَالَى: ﴿وَحَرَّمَ الرِّبَا﴾، فَإِنَّ الْمَفْهُومَ مِنَ الرِّبَا هُوَ الزِّيَادَةُ الْمُطْلَقَةُ، وَهِيَ غَيْرُ مُرَادَةٍ، بَلِ الْمُرَادُ الزِّيَادَةُ الْخَالِيَةُ عَنِ الْعِوَضِ فِي بَيْعِ الْمُقَدَّرَاتِ الْمُتَجَانِسَةِ، وَاللَّفْظُ لَا دَلَالَةَ لَهُ عَلَى هَذَا فَلَا يُنَالُ الْمُرَادُ بِالتَّأَمُّلِ. ثُمَّ فَوْقَ الْمُجْمَلِ فِي الْخَفَاءِ الْمُتَشَابِهُ، مِثَالُ الْمُتَشَابِهِ الْحُرُوفُ الْمُقَطَّعَاتُ فِي أَوَائِلِ السُّوَرِ. وَحُكْمُ الْمُجْمَلِ وَالْمُتَشَابِهِ اعْتِقَادُ حَقِّيَّةِ الْمُرَادِ بِهِ حَتَّى يَأْتِيَ الْبَيَانُ.',
  translation:
    'Then these four have four others opposite them: the opposite of the ẓāhir is the khafī (hidden); of the naṣṣ, the mushkil (problematic); of the mufassar, the mujmal (unelaborated); and of the muḥkam, the mutashābih (ambiguous). The khafī is that whose intended meaning is hidden because of something extraneous, not because of the wording. Its example is His saying — exalted is He — “As for the thief, male and female, cut off their hands” [5:38]: it is ẓāhir regarding the thief and khafī regarding the pickpocket and the grave-robber. Likewise His saying, “The fornicatress and the fornicator” [24:2] is ẓāhir regarding the fornicator and khafī regarding the sodomite. And if he swears not to eat fruit, it is ẓāhir regarding what is eaten for enjoyment and khafī regarding grapes and pomegranates. The ruling of the khafī is that it must be investigated until the hiddenness is removed. As for the mushkil, it is what has gained in hiddenness over the khafī — as if, after its real meaning was hidden from the listener, it entered among its likes and similars, so that what is meant is reached only by investigation and then reflection, until it is distinguished from its likes. Its parallel in rulings: if he swears not to eat any condiment (lā yaʾtadim), it is ẓāhir in vinegar and date-syrup, but mushkil in meat, eggs and cheese — until the meaning of “condiment” is investigated and then one reflects whether that meaning is found in meat, eggs and cheese or not. Then above the mushkil is the mujmal: that which bears several meanings so that what is meant can be known only by an explanation from the speaker. Its parallel in legal matters is His saying, “and He has forbidden usury” [2:275]: what is understood from “ribā” is unrestricted increase, which is not meant; rather what is meant is increase without counter-value in a sale of measured goods of the same kind, and the word has no indication of this, so the meaning is not reached by reflection. Then above the mujmal in hiddenness is the mutashābih; its example is the disjointed letters at the beginnings of the sūrahs. The ruling of the mujmal and the mutashābih is to believe in the truth of what is meant by it until the explanation comes.',
  explanation: [
    {
      heading: 'The four opposites',
      points: [
        'Ẓāhir ↔ Khafī · Naṣṣ ↔ Mushkil · Mufassar ↔ Mujmal · Muḥkam ↔ Mutashābih.',
        'Obscurity increases down the list: khafī < mushkil < mujmal < mutashābih.',
      ],
    },
    {
      heading: '1. Al-Khafī (opposite of ẓāhir)',
      points: [
        'Definition: its meaning is hidden because of something extraneous (bi-ʿāriḍ), NOT the wording — clear in its core, obscure in edge cases that carry a different name or trait.',
        'Sāriq (5:38): ẓāhir for the thief; khafī for the ṭarrār (pickpocket — has an extra trait: skill) and the nabbāsh (grave-robber — a deficient trait: shrouds are not guarded property).',
        'Zānī (24:2): ẓāhir for the fornicator; khafī for the lūṭī (sodomite).',
        'Oath “not to eat fruit”: ẓāhir in what is eaten for enjoyment; khafī for grapes and pomegranates (they are also food/medicine).',
        'Ruling: investigation (ṭalab) is obligatory until the hiddenness is removed — by ijtihād.',
      ],
    },
    {
      heading: '2. Al-Mushkil (opposite of naṣṣ)',
      points: [
        'Definition: more hidden than khafī — it has entered among similar forms (ashkāl), so the meaning is reached only by investigation THEN reflection (taʾammul).',
        'Matn example: oath “lā yaʾtadim” (not to eat a condiment) — ẓāhir in vinegar and date-syrup (dibs); mushkil in meat, eggs and cheese: one must find the meaning of idām and then reflect whether it exists in them.',
        'Common class example (from the notes, not this matn): qurūʾ (2:228) — menstruation or purity.',
        'Ruling: investigation, then reflection, using external evidence.',
      ],
    },
    {
      heading: '3. Al-Mujmal (opposite of mufassar)',
      points: [
        'Definition: bears several meanings so that the intent can be known ONLY by an explanation (bayān) from the speaker — the Lawgiver; reflection alone cannot reach it.',
        'Example: «وَحَرَّمَ الرِّبَا» — linguistically ribā is any increase, which is not meant; the meaning is increase without counter-value in a sale of like measured goods, which the word does not indicate.',
        'Other examples (notes): ṣalāh, zakāh — words transferred to technical meanings.',
      ],
    },
    {
      heading: '4. Al-Mutashābih (opposite of muḥkam)',
      points: [
        'Definition: the deepest obscurity — above mujmal; its meaning is not known in this world.',
        'Example: the disjointed letters (al-ḥurūf al-muqaṭṭaʿāt) at the beginning of sūrahs — «الم», «حم».',
        'Ruling of mujmal and mutashābih: believe that what is meant is true until the explanation comes. For mujmal the bayān came from the Prophet ﷺ; for mutashābih it will not come in this world — so believe without delving into taʾwīl.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'الطَّرَّار — pickpocket / one who cuts purses; النَّبَّاش — grave-robber who takes shrouds.',
        'يَأْتَدِمُ — from إِدَام: anything eaten with bread.',
        'الْمُقَدَّرَات — goods sold by measure (volume or weight).',
        'Text note: the Shamela text reads «ما أخفى المراد بها», «فإنما هو مشكل», «ثم وفق المشكل» and «المقدورات»; read as «مَا خَفِيَ الْمُرَادُ بِهِ», «وَإِنَّمَا هُوَ», «ثُمَّ فَوْقَ» and «الْمُقَدَّرَات».',
      ],
    },
  ],
  madhhab: {
    hanafi: {
      summary:
        'Khafī needs investigation, mushkil investigation and reflection, mujmal the speaker’s explanation, and mutashābih belief until the explanation comes.',
      reading: 'The khafī cases are resolved by ijtihād on whether the meaning of the word is found in them, stronger or weaker.',
      rulings: [
        'Ṭarrār: hand cut (the meaning of theft is found more strongly). Nabbāsh: no cut (Abū Ḥanīfah, Muḥammad); Abū Yūsuf: cut.',
        'Liwāṭ: Abū Ḥanīfah — taʿzīr, no ḥadd; the Ṣāḥibayn — the ḥadd of zinā.',
        'Oath against fruit: Abū Ḥanīfah — not broken by grapes, pomegranates or fresh dates; the Ṣāḥibayn — broken.',
        'Oath against idām: Abū Ḥanīfah and Abū Yūsuf — only what bread is dipped in (vinegar, oil, salt); Muḥammad — whatever is usually eaten with bread, including meat, eggs and cheese.',
      ],
      references: ['Uṣūl al-Shāshī', 'al-Hidāyah, Kitāb al-Ayman and Kitāb al-Sariqah'],
    },
    shafii: {
      summary:
        'For the Shāfiʿīs the obscure is mainly mujmal (needing bayān) and mutashābih; khafī and mushkil are not separate categories.',
      reading: 'Edge cases like the nabbāsh are treated through the meaning of the word and qiyās.',
      rulings: [
        'Nabbāsh: hand cut (the grave is a guarded place for the shroud).',
        'Liwāṭ: the ḥadd of zinā (preferred view).',
        'Grapes and pomegranates are fruit; meat, eggs and cheese are idām.',
      ],
      references: ['al-Nawawī, Minhāj al-Ṭālibīn'],
    },
    others: [
      {
        school: 'Mālikī',
        summary: 'Nabbāsh: hand cut. Liwāṭ: stoning for both, married or not.',
        rulings: [],
      },
      {
        school: 'Ḥanbalī',
        summary: 'Nabbāsh: hand cut. Liwāṭ: like zinā (one narration: stoning in every case).',
        rulings: [],
      },
    ],
  },
  examPaper: [
    {
      id: 's8-p1',
      kind: 'translation',
      prompt:
        'Translate: فَالْخَفِيُّ مَا خَفِيَ الْمُرَادُ بِهِ بِعَارِضٍ لَا مِنْ حَيْثُ الصِّيغَةُ',
      modelAnswer: ['The khafī is that whose intended meaning is hidden because of something extraneous, not because of the wording.'],
      criteria: [
        { id: 'c1', text: 'بِعَارِضٍ: by something extraneous/incidental.', marks: 2 },
        { id: 'c2', text: 'لَا مِنْ حَيْثُ الصِّيغَةُ: not from the wording.', marks: 2 },
      ],
    },
    {
      id: 's8-p2',
      kind: 'definitions',
      prompt: 'Name the opposite of each clear category, define each obscure category, and give al-Shāshī’s example and ruling for each.',
      modelAnswer: [
        'Khafī (↔ ẓāhir): hidden by something extraneous — sāriq for ṭarrār/nabbāsh; zānī for lūṭī; fruit for grapes/pomegranates. Ruling: investigation.',
        'Mushkil (↔ naṣṣ): more hidden, among its likes — lā yaʾtadim for meat, eggs, cheese. Ruling: investigation then reflection.',
        'Mujmal (↔ mufassar): bears several meanings, known only by the speaker’s explanation — al-ribā.',
        'Mutashābih (↔ muḥkam): deepest — the muqaṭṭaʿāt.',
        'Ruling of mujmal and mutashābih: believe the meant is true until the explanation comes.',
      ],
      criteria: [
        { id: 'c1', text: 'Pairs correct.', marks: 2 },
        { id: 'c2', text: 'Khafī.', marks: 2 },
        { id: 'c3', text: 'Mushkil.', marks: 2 },
        { id: 'c4', text: 'Mujmal.', marks: 2 },
        { id: 'c5', text: 'Mutashābih + ruling.', marks: 2 },
      ],
    },
    {
      id: 's8-p3',
      kind: 'custom',
      label: 'Multiple choice',
      prompt:
        'The word “ribā” in «وَحَرَّمَ الرِّبَا» is classed by al-Shāshī as: (a) khafī (b) mushkil (c) mujmal (d) mutashābih',
      modelAnswer: ['(c) mujmal — its linguistic meaning (any increase) is not meant and reflection cannot reach the meant; only the Lawgiver’s bayān explains it.'],
      criteria: [
        { id: 'c1', text: 'Chose (c).', marks: 1 },
        { id: 'c2', text: 'Reason.', marks: 2 },
      ],
    },
    {
      id: 's8-p4',
      kind: 'custom',
      label: 'Multiple choice',
      prompt:
        'Someone swears “I will not eat any idām” and then eats bread with cheese. For al-Shāshī the word is, regarding cheese: (a) ẓāhir (b) khafī (c) mushkil (d) mutashābih',
      modelAnswer: ['(c) mushkil — idām is ẓāhir in vinegar and date-syrup; for meat, eggs and cheese one must find its meaning and then reflect whether it is present.'],
      criteria: [
        { id: 'c1', text: 'Chose (c).', marks: 1 },
        { id: 'c2', text: 'Ṭalab then taʾammul.', marks: 2 },
      ],
    },
    {
      id: 's8-p5',
      kind: 'custom',
      label: 'Scenario',
      prompt:
        'A judge must rule on a pickpocket (ṭarrār) and a grave-robber (nabbāsh). Using al-Shāshī’s category of khafī, explain why the verse of theft is not simply applied, and what the judge must do.',
      modelAnswer: [
        '«وَالسَّارِقُ وَالسَّارِقَةُ» is ẓāhir in the thief but khafī for both, because each has a different name and trait — extraneous to the wording.',
        'The ruling of khafī: investigate until the hiddenness is removed — does the meaning of theft exist in them more strongly or more weakly?',
        'Ṭarrār: more strongly (skill in taking from an alert owner) → hand cut. Nabbāsh: more weakly (shroud is not guarded, owned property) → no cut (Abū Ḥanīfah, Muḥammad).',
      ],
      criteria: [
        { id: 'c1', text: 'Khafī identified.', marks: 2 },
        { id: 'c2', text: 'Ruling: ṭalab.', marks: 1 },
        { id: 'c3', text: 'Ṭarrār and nabbāsh outcomes.', marks: 2 },
      ],
    },
    {
      id: 's8-p6',
      kind: 'oral',
      label: 'Flashcard',
      prompt: 'Q: List the four clear categories and their opposites, from weakest to strongest.',
      modelAnswer: ['Ẓāhir ↔ Khafī; Naṣṣ ↔ Mushkil; Mufassar ↔ Mujmal; Muḥkam ↔ Mutashābih.'],
      criteria: [
        { id: 'c1', text: 'Order of the clear four.', marks: 1 },
        { id: 'c2', text: 'Opposites correct.', marks: 1 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 's8-t1',
      chunks: [
        { id: 'a', arabic: 'فَإِنَّهُ ظَاهِرٌ', english: 'it is manifest' },
        { id: 'b', arabic: 'فِي حَقِّ السَّارِقِ', english: 'regarding the thief' },
        { id: 'c', arabic: 'خَفِيٌّ', english: 'and hidden' },
        { id: 'd', arabic: 'فِي حَقِّ الطَّرَّارِ وَالنَّبَّاشِ', english: 'regarding the pickpocket and the grave-robber' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['regarding the robber', 'and problematic'],
      note: 'Straight order; the two predicates have no “and” in Arabic.',
    },
    {
      id: 's8-t2',
      chunks: [
        { id: 'a', arabic: 'وَحُكْمُ الْخَفِيِّ', english: 'The ruling of the hidden is' },
        { id: 'b', arabic: 'وُجُوبُ الطَّلَبِ', english: 'that investigation is obligatory' },
        { id: 'c', arabic: 'حَتَّى يَزُولَ', english: 'is removed' },
        { id: 'd', arabic: 'عَنْهُ الْخَفَاءُ', english: 'until its hiddenness' },
      ],
      englishOrder: ['a', 'b', 'd', 'c'],
      decoys: ['belief is obligatory', 'its explanation'],
      note: 'The verb يَزُولَ precedes its fāʿil الْخَفَاءُ; English: “until its hiddenness is removed”.',
    },
    {
      id: 's8-t3',
      chunks: [
        { id: 'a', arabic: 'ثُمَّ فَوْقَ الْمُجْمَلِ', english: 'above the mujmal' },
        { id: 'b', arabic: 'فِي الْخَفَاءِ', english: 'in hiddenness' },
        { id: 'c', arabic: 'الْمُتَشَابِهُ', english: 'Then the mutashābih is' },
      ],
      englishOrder: ['c', 'a', 'b'],
      decoys: ['the mushkil', 'below the mujmal'],
      note: 'The mubtadaʾ الْمُتَشَابِهُ is delayed after the fronted adverb; English restores it to the front.',
    },
  ],
};

export const SHASHI_ENTRIES: Entry[] = [entry1, entry2, entry3, entry4, entry5, entry6, entry7, entry8];
