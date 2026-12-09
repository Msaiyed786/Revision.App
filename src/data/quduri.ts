/* ==========================================================================
   Mukhtaṣar al-Qudūrī — Kitāb al-Nikāḥ (seed for the `quduri` kitab)
   --------------------------------------------------------------------------
   Syllabus: from the opening of Kitāb al-Nikāḥ (class edition p. 267) up to
   and including the mutʿah — «وَهِيَ ثَلَاثَةُ أَثْوَابٍ مِنْ كِسْوَةِ مِثْلِهَا»
   (class edition p. 273). The next masʾalah («وَإِنْ تَزَوَّجَ الْمُسْلِمُ عَلَى
   خَمْرٍ أَوْ خِنْزِيرٍ») is outside the syllabus.

   Matn: Mukhtaṣar al-Qudūrī, ed. Kāmil Muḥammad ʿUwayḍah, Dār al-Kutub
   al-ʿIlmiyyah, 1418/1997, pp. 145–147 (Shamela no. 124336, via OpenITI),
   vocalised and checked against the class notes. Page references in
   `pageRef` follow the class edition, as given in the notes.

   Entries follow the class notes’ sections 1–8 (section 6 is split in two).
   Ids are stable: entries `quduri-{n}`, prompts `q{n}-p{k}`, rounds `q{n}-t{k}`.
   ========================================================================== */

import type { Entry } from './schema';

const entry1: Entry = {
  id: 'quduri-1',
  kitabId: 'quduri',
  position: 1,
  title: 'Definition & pillars of the contract',
  titleArabic: 'النِّكَاحُ يَنْعَقِدُ بِالْإِيجَابِ وَالْقَبُولِ',
  topic: 'al-Rukn wa al-Ṣīghah',
  keywords: ['Nikāḥ (نكاح)', 'Ījāb & Qabūl (إيجاب وقبول)', 'Ṣīghah (صيغة)', 'Lafẓ al-Hibah (لفظ الهبة)'],
  pageRef: 'pp. 267, 270',
  arabic:
    'النِّكَاحُ يَنْعَقِدُ بِالْإِيجَابِ وَالْقَبُولِ بِلَفْظَيْنِ يُعَبَّرُ بِهِمَا عَنِ الْمَاضِي، أَوْ يُعَبَّرُ بِأَحَدِهِمَا عَنِ الْمَاضِي وَبِالْآخَرِ عَنِ الْمُسْتَقْبَلِ، مِثْلَ أَنْ يَقُولَ: زَوِّجْنِي، فَيَقُولَ: زَوَّجْتُكَ. … وَيَنْعَقِدُ النِّكَاحُ بِلَفْظِ النِّكَاحِ وَالتَّزْوِيجِ وَالتَّمْلِيكِ وَالْهِبَةِ وَالصَّدَقَةِ، وَلَا يَنْعَقِدُ بِلَفْظِ الْإِجَارَةِ وَالْإِبَاحَةِ.',
  translation:
    'Marriage is contracted by an offer (ījāb) and an acceptance (qabūl), with two expressions that both refer to the past, or one of which refers to the past and the other to the future — for example, one says, “Marry [her] to me,” and the other says, “I have married [her] to you.” … Marriage is contracted with the words nikāḥ (marriage), tazwīj (giving in marriage), tamlīk (conferring ownership), hibah (gift) and ṣadaqah (charity). It is not contracted with the words ijārah (hire) or ibāḥah (making permissible).',
  explanation: [
    {
      heading: 'Definition (footnotes, p. 267)',
      points: [
        'Linguistically (lughatan): joining and uniting — al-ḍamm wa al-jamʿ.',
        'Legally (sharʿan): عَقْدٌ يُفِيدُ مِلْكَ الْمُتْعَةِ قَصْدًا — a contract that purposefully establishes the right of marital enjoyment.',
        'قَصْدًا (“purposefully”) excludes buying a bondwoman: there the right of enjoyment follows only incidentally (ḍimnan) from owning her person, whereas in nikāḥ it is the very aim of the contract.',
      ],
    },
    {
      heading: 'Core pillars (arkān)',
      points: [
        'Offer (ījāb) from one party + acceptance (qabūl) from the other.',
        'Whichever statement is said first is the ījāb, whether it comes from the man’s side or the woman’s; the reply is the qabūl.',
      ],
    },
    {
      heading: 'Valid verb tenses (p. 267)',
      points: [
        'Past + past: both express the past tense — e.g. زَوَّجْتُكَ (“I have married [her] to you”) + قَبِلْتُ (“I accept”).',
        'Command/future + past: one expresses the future or a command and the other the past — e.g. زَوِّجْنِي (“Marry [her] to me”) + زَوَّجْتُكَ (“I have married [her] to you”).',
        'Reason (footnote 5, p. 267): past-tense verbs were legally designated to originate the contract (inshāʾ) out of necessity, even though linguistically they report a past event.',
        'Why the command works (al-Hidāyah): زَوِّجْنِي is a commission (tawkīl), and one person may take both sides of a nikāḥ — so the reply زَوَّجْتُكَ completes the contract without a further “I accept”.',
      ],
    },
    {
      heading: 'Valid expressions (alfāẓ, p. 270)',
      points: [
        'Five valid terms — they imply a permanent transfer of ownership (milk al-ʿayn), which is a cause of the right of enjoyment:',
        '1. Nikāḥ (marriage) — explicit (ṣarīḥ).',
        '2. Tazwīj (giving in marriage) — explicit (ṣarīḥ).',
        '3. Tamlīk (conferring ownership) — figurative (kināyah): needs intention or a contextual indication.',
        '4. Hibah (gift) — figurative (kināyah).',
        '5. Ṣadaqah (charity) — figurative (kināyah).',
        'Three invalid terms — they imply only a temporary use of a benefit (manfaʿah), and nikāḥ is permanent: ijārah (hire), iʿārah (lending), ibāḥah (declaring permissible).',
        'Text note: this edition of the matn names only الْإِجَارَة and الْإِبَاحَة; iʿārah is added in the notes and the commentaries for the same reason.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'يَنْعَقِدُ — form VII of عَقَدَ, “to be tied”: a contract is a tie between two statements.',
        'زَوِّجْنِي is the form II imperative of زَوَّجَ with the object pronoun نِي; in زَوَّجْتُكَ the woman is the second object, understood: “I have married [her] to you”.',
        'يُعَبَّرُ is passive: “[two words] by which the past is expressed”.',
      ],
    },
  ],
  madhhab: {
    hanafi: {
      summary:
        'Nikāḥ stands on ījāb and qabūl in one sitting; any word that conveys permanent ownership can carry it — explicitly (nikāḥ, tazwīj) or by kināyah (tamlīk, hibah, ṣadaqah).',
      reading:
        'Past-tense verbs are used for inshāʾ because the Sharīʿah designated them for contracts. The Prophet’s ﷺ marriage by “hibah” (al-Aḥzāb 33:50) proves the word can carry nikāḥ; what was particular to him (خَالِصَةً لَكَ) was marriage without a dower, not the word.',
      rulings: [
        'Valid with nikāḥ and tazwīj, and with tamlīk, hibah and ṣadaqah when intention or context shows marriage is meant.',
        'Not valid with ijārah, iʿārah or ibāḥah: they give only a temporary use of a benefit.',
        'Both statements must come in one sitting (majlis) and be heard by the witnesses.',
        'زَوِّجْنِي + زَوَّجْتُكَ completes the contract: the first is a tawkīl, and one person may act for both sides.',
      ],
      references: ['al-Hidāyah, Kitāb al-Nikāḥ', 'al-Lubāb fī Sharḥ al-Kitāb'],
    },
    shafii: {
      summary: 'Only the words nikāḥ or tazwīj (or their translation) contract a marriage; hibah, tamlīk and ṣadaqah do not.',
      reading:
        'The Qurʾān names marriage only with nikāḥ and tazwīj; marriage by “hibah” was particular to the Prophet ﷺ (خَالِصَةً لَكَ مِنْ دُونِ الْمُؤْمِنِينَ). Kināyah depends on intention, and the witnesses cannot witness an intention.',
      rulings: [
        '“Zawwijnī” followed by “zawwajtuka” is valid (istījāb), as with the Ḥanafīs.',
        'A gift, sale or lease wording does not contract a marriage even with intention.',
      ],
      references: ['al-Nawawī, Minhāj al-Ṭālibīn', 'al-Shirbīnī, Mughnī al-Muḥtāj'],
    },
    others: [
      {
        school: 'Mālikī',
        summary: 'Nikāḥ and tazwīj contract it; hibah contracts it only when a dower is mentioned with it.',
        rulings: ['Hibah without mention of a dower does not make a valid nikāḥ.'],
      },
      {
        school: 'Ḥanbalī',
        summary: 'Like the Shāfiʿīs: only nikāḥ and tazwīj, for one who can say them in Arabic.',
        rulings: ['Ibn Taymiyyah held that any wording customarily used for marriage suffices.'],
      },
    ],
  },
  examPaper: [
    {
      id: 'q1-p1',
      kind: 'translation',
      prompt:
        'Translate: النِّكَاحُ يَنْعَقِدُ بِالْإِيجَابِ وَالْقَبُولِ بِلَفْظَيْنِ يُعَبَّرُ بِهِمَا عَنِ الْمَاضِي، أَوْ يُعَبَّرُ بِأَحَدِهِمَا عَنِ الْمَاضِي وَبِالْآخَرِ عَنِ الْمُسْتَقْبَلِ، مِثْلَ أَنْ يَقُولَ: زَوِّجْنِي، فَيَقُولَ: زَوَّجْتُكَ.',
      modelAnswer: [
        'Marriage is contracted by an offer and an acceptance, with two expressions that both refer to the past, or one of which refers to the past and the other to the future — for example, one says, “Marry [her] to me,” and the other says, “I have married [her] to you.”',
      ],
      criteria: [
        { id: 'c1', text: 'يَنْعَقِدُ as “is contracted” and الْإِيجَاب وَالْقَبُول as offer and acceptance.', marks: 2 },
        { id: 'c2', text: 'يُعَبَّرُ بِهِمَا عَنِ الْمَاضِي: both expressions refer to the past (passive sense kept).', marks: 2 },
        { id: 'c3', text: 'One to the past and the other to the future/command.', marks: 2 },
        { id: 'c4', text: 'زَوِّجْنِي as a command (“Marry [her] to me”) and زَوَّجْتُكَ as past (“I have married [her] to you”).', marks: 2 },
      ],
    },
    {
      id: 'q1-p2',
      kind: 'fiqh',
      prompt:
        'Define nikāḥ linguistically and legally. State its pillars and the combinations of verb tenses by which it is contracted, with an example and the reason past-tense verbs are used.',
      modelAnswer: [
        'Lughatan: al-ḍamm wa al-jamʿ (joining). Sharʿan: عَقْدٌ يُفِيدُ مِلْكَ الْمُتْعَةِ قَصْدًا — a contract that purposefully establishes the right of marital enjoyment.',
        'Pillars: ījāb from one party and qabūl from the other.',
        'Past + past: زَوَّجْتُكَ + قَبِلْتُ. Command/future + past: زَوِّجْنِي + زَوَّجْتُكَ.',
        'Past verbs are legally designated for inshāʾ out of necessity, although linguistically they report a past event.',
      ],
      criteria: [
        { id: 'c1', text: 'Linguistic definition: al-ḍamm wa al-jamʿ.', marks: 1 },
        { id: 'c2', text: 'Legal definition: ʿaqd yufīd milk al-mutʿah qaṣdan.', marks: 2 },
        { id: 'c3', text: 'Pillars: ījāb + qabūl.', marks: 1 },
        { id: 'c4', text: 'Both tense combinations with examples.', marks: 2 },
        { id: 'c5', text: 'Reason: past tense designated for inshāʾ.', marks: 2 },
      ],
    },
    {
      id: 'q1-p3',
      kind: 'comparative',
      prompt:
        'Can a marriage be contracted with the word hibah (gift)? Give the Ḥanafī position with its reasoning and compare it with the Shāfiʿī madhhab.',
      modelAnswer: [
        'Ḥanafī: yes — hibah, tamlīk and ṣadaqah are kināyah and contract a marriage with intention or context, because they convey permanent ownership, which is a cause of the right of enjoyment.',
        'Ḥanafī reading of al-Aḥzāb 33:50: the Prophet’s ﷺ particular privilege was marriage without a dower, not the word hibah.',
        'Shāfiʿī: no — only nikāḥ and tazwīj; the hibah marriage was particular to the Prophet ﷺ, and kināyah needs intention which witnesses cannot witness.',
        'Both agree ijārah and similar temporary wordings do not contract a marriage.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī: valid as kināyah, with intention/context.', marks: 3 },
        { id: 'c2', text: 'Ḥanafī reason: permanent ownership → milk al-mutʿah; reading of 33:50.', marks: 3 },
        { id: 'c3', text: 'Shāfiʿī: only nikāḥ/tazwīj, with their reason.', marks: 3 },
        { id: 'c4', text: 'Agreement that ijārah wording is invalid.', marks: 1 },
      ],
    },
    {
      id: 'q1-p4',
      kind: 'custom',
      label: 'Multiple choice',
      prompt:
        'According to the Ḥanafīs, which word does NOT contract a nikāḥ? (a) al-hibah (b) al-ṣadaqah (c) al-ijārah (d) al-tamlīk',
      modelAnswer: [
        '(c) al-ijārah — it conveys only a temporary use of a benefit, and nikāḥ is permanent. Hibah, ṣadaqah and tamlīk convey permanent ownership and work as kināyah.',
      ],
      criteria: [
        { id: 'c1', text: 'Chose (c) al-ijārah.', marks: 1 },
        { id: 'c2', text: 'Reason: temporary benefit vs permanent ownership.', marks: 1 },
      ],
    },
    {
      id: 'q1-p5',
      kind: 'custom',
      label: 'Scenario',
      prompt:
        'Before two witnesses, Zayd says to a woman’s father, “Zawwijnī ibnataka” (marry your daughter to me), and the father replies, “Zawwajtukahā” (I have married her to you). Zayd says nothing more. Is the marriage contracted? Explain.',
      modelAnswer: [
        'Yes. A command followed by a past-tense reply is one of the two valid forms in the matn (مِثْلَ أَنْ يَقُولَ: زَوِّجْنِي، فَيَقُولَ: زَوَّجْتُكَ).',
        'Zayd’s command is a commission (tawkīl); the father’s reply completes the contract for both sides, so no further “qabiltu” is needed (al-Hidāyah).',
      ],
      criteria: [
        { id: 'c1', text: 'Contract is valid.', marks: 1 },
        { id: 'c2', text: 'Identifies command + past as a valid form.', marks: 2 },
        { id: 'c3', text: 'Explains tawkīl — one person takes both sides.', marks: 2 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'q1-t1',
      chunks: [
        { id: 'a', arabic: 'النِّكَاحُ', english: 'Marriage' },
        { id: 'b', arabic: 'يَنْعَقِدُ', english: 'is contracted' },
        { id: 'c', arabic: 'بِالْإِيجَابِ وَالْقَبُولِ', english: 'by offer and acceptance' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['is dissolved', 'by the guardian’s order'],
      note: 'A nominal sentence: the subject النِّكَاحُ already comes first, so the English order matches.',
    },
    {
      id: 'q1-t2',
      chunks: [
        { id: 'a', arabic: 'أَوْ يُعَبَّرُ', english: 'or is used to express' },
        { id: 'b', arabic: 'بِأَحَدِهِمَا', english: 'one of them' },
        { id: 'c', arabic: 'عَنِ الْمَاضِي', english: 'the past' },
      ],
      englishOrder: ['b', 'a', 'c'],
      decoys: ['both of them', 'the future'],
      note: 'The passive verb comes first in Arabic; English makes the instrument (بِأَحَدِهِمَا) the subject: “one of them is used to express the past”.',
    },
    {
      id: 'q1-t3',
      chunks: [
        { id: 'a', arabic: 'وَيَنْعَقِدُ', english: 'is contracted' },
        { id: 'b', arabic: 'النِّكَاحُ', english: 'Marriage' },
        { id: 'c', arabic: 'بِلَفْظِ النِّكَاحِ وَالتَّزْوِيجِ', english: 'with the words nikāḥ and tazwīj' },
      ],
      englishOrder: ['b', 'a', 'c'],
      decoys: ['is annulled', 'with the words ijārah and ibāḥah'],
      note: 'Verb–subject in Arabic (يَنْعَقِدُ النِّكَاحُ) becomes subject–verb in English.',
    },
  ],
};

const entry2: Entry = {
  id: 'quduri-2',
  kitabId: 'quduri',
  position: 2,
  title: 'Witnesses',
  titleArabic: 'الشُّهُودُ',
  topic: 'al-Shuhūd',
  keywords: ['Nikāḥ (نكاح)', 'Shahādah (شهادة)', 'ʿAdālah (عدالة)', 'Dhimmī (ذمي)'],
  pageRef: 'p. 267',
  arabic:
    'وَلَا يَنْعَقِدُ نِكَاحُ الْمُسْلِمِينَ إِلَّا بِحُضُورِ شَاهِدَيْنِ حُرَّيْنِ بَالِغَيْنِ عَاقِلَيْنِ مُسْلِمَيْنِ، أَوْ رَجُلٍ وَامْرَأَتَيْنِ، عُدُولًا كَانُوا أَوْ غَيْرَ عُدُولٍ، أَوْ مَحْدُودِينَ فِي قَذْفٍ. فَإِنْ تَزَوَّجَ مُسْلِمٌ ذِمِّيَّةً بِشَهَادَةِ ذِمِّيَّيْنِ جَازَ عِنْدَ أَبِي حَنِيفَةَ وَأَبِي يُوسُفَ، وَقَالَ مُحَمَّدٌ: لَا يَجُوزُ.',
  translation:
    'The marriage of Muslims is not contracted except in the presence of two witnesses who are free, adult, sane and Muslim — or one man and two women — whether they are upright or not upright, or have received the ḥadd punishment for slander (qadhf). If a Muslim man marries a dhimmī woman with the testimony of two dhimmī men, it is valid according to Abū Ḥanīfah and Abū Yūsuf; Muḥammad said: it is not valid.',
  explanation: [
    {
      heading: 'Mandatory presence',
      points: [
        'A Muslim marriage is not contracted without witnesses present who hear both the offer and the acceptance.',
        'They must hear the two statements together and understand that they are a marriage; witnesses who are asleep or deaf do not count.',
      ],
    },
    {
      heading: 'Number & gender',
      points: ['Two men, OR', 'One man and two women.'],
    },
    {
      heading: 'Four required qualifications',
      points: [
        'Free (ḥurr) — not enslaved.',
        'Adult (bāligh) — not a minor.',
        'Sane (ʿāqil) — not insane.',
        'Muslim — when both spouses are Muslim (نِكَاحُ الْمُسْلِمِينَ).',
        'Reason: witnessing a nikāḥ is a form of authority (wilāyah), and these four are the conditions of wilāyah.',
      ],
    },
    {
      heading: 'Moral uprightness (ʿadālah)',
      points: [
        'Not a condition. The marriage is valid even if the witnesses are not upright (ghayr ʿudūl — sinners) or have previously received the ḥadd for slander (maḥdūdīn fī qadhf).',
        'Reason: they remain legally eligible for guardianship (wilāyah) and for bearing testimony (taḥammul) — a maḥdūd fī qadhf may marry off his own daughter.',
        'Distinction: bearing witness at the contract (taḥammul) is different from giving testimony in court (adāʾ). The maḥdūd fī qadhf’s testimony is not accepted at adāʾ, but his presence still makes the contract valid.',
      ],
    },
    {
      heading: 'Scholarly dispute: a Muslim man marrying a dhimmī woman with two dhimmī witnesses (p. 267)',
      points: [
        'Imām Abū Ḥanīfah & Abū Yūsuf: valid (جَازَ). But if he later denies the marriage, it cannot be proven by the dhimmīs’ testimony against him (footnote 13).',
        'Imām Muḥammad: invalid (لَا يَجُوزُ) unless witnessed by two Muslim men.',
        'Reasoning — Abū Ḥanīfah & Abū Yūsuf: witnessing is required to establish ownership (milk) over her, and dhimmīs may testify against a dhimmī woman. Muḥammad: the witnesses must hear both statements, and they cannot testify regarding the Muslim’s statement.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'عُدُولًا — plural of عَدْل, “upright”; the fronted khabar of كَانُوا: “whether they were upright or not”.',
        'مَحْدُودِينَ فِي قَذْفٍ — “those given the ḥadd for qadhf” (false accusation of zinā).',
        'ذِمِّيَّة — a non-Muslim woman living under Muslim rule by covenant (dhimmah); here a Jewish or Christian woman.',
      ],
    },
  ],
  madhhab: {
    hanafi: {
      summary:
        'Two witnesses — two men, or a man and two women — who are free, adult, sane and (for Muslim spouses) Muslim. Uprightness is not required.',
      reading:
        'Witnessing is a matter of wilāyah: whoever may be a guardian in marriage may witness it. The ḥadīth “لَا نِكَاحَ إِلَّا بِشُهُودٍ” establishes the condition; ʿadālah is needed for testimony in court (adāʾ), not for attendance (taḥammul).',
      rulings: [
        'The witnesses must hear both statements together.',
        'Sinful (fāsiq) witnesses and the maḥdūd fī qadhf suffice for validity.',
        'Muslim + kitābiyyah with two dhimmī witnesses: valid (Abū Ḥanīfah, Abū Yūsuf); invalid (Muḥammad).',
        'If the husband later denies such a marriage, the dhimmīs’ testimony cannot prove it against him.',
      ],
      references: ['al-Hidāyah, Kitāb al-Nikāḥ', 'al-Lubāb fī Sharḥ al-Kitāb'],
    },
    shafii: {
      summary: 'Two upright (ʿadl), free, Muslim men are required; women do not witness a nikāḥ.',
      reading:
        'Ḥadīth: «لَا نِكَاحَ إِلَّا بِوَلِيٍّ وَشَاهِدَيْ عَدْلٍ» — the condition is stated with ʿadālah and in the masculine dual.',
      rulings: [
        'A man and two women do not suffice.',
        'Witnesses of apparent (mastūr) uprightness suffice in the sound view.',
        'A Muslim marrying a Christian or Jewish woman still needs Muslim witnesses.',
      ],
      references: ['al-Nawawī, Minhāj al-Ṭālibīn', 'al-Shirbīnī, Mughnī al-Muḥtāj'],
    },
    others: [
      {
        school: 'Mālikī',
        summary: 'Witnessing is required before consummation, not necessarily at the contract itself.',
        rulings: ['A marriage the parties agree to keep secret (nikāḥ al-sirr) is annulled.'],
      },
      {
        school: 'Ḥanbalī',
        summary: 'The well-known narration requires two upright Muslim men, as with the Shāfiʿīs.',
        rulings: ['Another narration from Aḥmad does not make witnesses a condition if the marriage is announced.'],
      },
    ],
  },
  examPaper: [
    {
      id: 'q2-p1',
      kind: 'translation',
      prompt: 'Translate the passage on witnesses into clear, accurate English.',
      modelAnswer: [
        'The marriage of Muslims is not contracted except in the presence of two witnesses who are free, adult, sane and Muslim — or one man and two women — whether they are upright or not, or have received the ḥadd for slander. If a Muslim man marries a dhimmī woman with the testimony of two dhimmī men, it is valid according to Abū Ḥanīfah and Abū Yūsuf; Muḥammad said: it is not valid.',
      ],
      criteria: [
        { id: 'c1', text: 'Restriction لَا … إِلَّا: “not contracted except in the presence of”.', marks: 2 },
        { id: 'c2', text: 'All four qualities: free, adult, sane, Muslim.', marks: 2 },
        { id: 'c3', text: 'عُدُولًا … أَوْ غَيْرَ عُدُولٍ أَوْ مَحْدُودِينَ فِي قَذْفٍ rendered correctly.', marks: 2 },
        { id: 'c4', text: 'Dispute sentence with the right names on each side.', marks: 2 },
      ],
    },
    {
      id: 'q2-p2',
      kind: 'fiqh',
      prompt:
        'State the conditions of the witnesses in a nikāḥ according to the Ḥanafīs. Why is uprightness (ʿadālah) not a condition?',
      modelAnswer: [
        'Two men, or one man and two women.',
        'Each must be free, adult and sane, and Muslim when both spouses are Muslim; they must hear both statements together.',
        'ʿAdālah is not a condition: sinners and the maḥdūd fī qadhf may witness, because they remain eligible for wilāyah and for bearing testimony (taḥammul), even if their testimony would not be accepted in court (adāʾ).',
      ],
      criteria: [
        { id: 'c1', text: 'Number and gender.', marks: 2 },
        { id: 'c2', text: 'Four qualifications.', marks: 2 },
        { id: 'c3', text: 'Hearing both statements together.', marks: 1 },
        { id: 'c4', text: 'ʿAdālah not required, with the wilāyah / taḥammul reasoning.', marks: 3 },
      ],
    },
    {
      id: 'q2-p3',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī and Shāfiʿī positions on (i) women as witnesses and (ii) the uprightness of witnesses in nikāḥ.',
      modelAnswer: [
        'Ḥanafī: one man and two women suffice; uprightness is not required (sinners and the maḥdūd fī qadhf may witness).',
        'Shāfiʿī: only two men; they must be ʿadl, from «لَا نِكَاحَ إِلَّا بِوَلِيٍّ وَشَاهِدَيْ عَدْلٍ». Apparent (mastūr) uprightness suffices.',
        'Ḥanafī reasoning: witnessing is wilāyah; ʿadālah matters at adāʾ, not taḥammul.',
      ],
      criteria: [
        { id: 'c1', text: 'Women: Ḥanafī accept 1 man + 2 women; Shāfiʿī men only.', marks: 3 },
        { id: 'c2', text: 'ʿAdālah: Ḥanafī not required; Shāfiʿī required.', marks: 3 },
        { id: 'c3', text: 'Evidence/reasoning for each side.', marks: 3 },
      ],
    },
    {
      id: 'q2-p4',
      kind: 'custom',
      label: 'Multiple choice',
      prompt:
        'Which of these is NOT a condition for a witness to a Muslim couple’s nikāḥ in the Ḥanafī madhhab? (a) freedom (b) puberty (c) uprightness (ʿadālah) (d) sanity',
      modelAnswer: ['(c) uprightness — the marriage is valid with non-upright witnesses or the maḥdūd fī qadhf.'],
      criteria: [
        { id: 'c1', text: 'Chose (c).', marks: 1 },
        { id: 'c2', text: 'Mentions that fāsiq / maḥdūd fī qadhf witnesses suffice.', marks: 1 },
      ],
    },
    {
      id: 'q2-p5',
      kind: 'custom',
      label: 'Scenario',
      prompt:
        'A Muslim man marries a Christian woman with two Christian men as the only witnesses. A year later he denies the marriage, and she brings the same two witnesses to court. Was the marriage valid, and can she prove it?',
      modelAnswer: [
        'Validity: valid according to Abū Ḥanīfah and Abū Yūsuf; invalid according to Muḥammad, who requires two Muslim witnesses.',
        'Proof: on the view that it is valid, it still cannot be proven against the Muslim husband by dhimmī testimony (footnote 13), so her claim fails in court.',
      ],
      criteria: [
        { id: 'c1', text: 'Abū Ḥanīfah & Abū Yūsuf: valid.', marks: 2 },
        { id: 'c2', text: 'Muḥammad: invalid without two Muslims.', marks: 2 },
        { id: 'c3', text: 'Cannot be proven against him by dhimmī witnesses.', marks: 2 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'q2-t1',
      chunks: [
        { id: 'a', arabic: 'وَلَا يَنْعَقِدُ', english: 'is not contracted' },
        { id: 'b', arabic: 'نِكَاحُ الْمُسْلِمِينَ', english: 'The marriage of Muslims' },
        { id: 'c', arabic: 'إِلَّا بِحُضُورِ شَاهِدَيْنِ', english: 'except in the presence of two witnesses' },
      ],
      englishOrder: ['b', 'a', 'c'],
      decoys: ['is not dissolved', 'except with two guardians'],
      note: 'The verb comes before its subject in Arabic; English puts “The marriage of Muslims” first.',
    },
    {
      id: 'q2-t2',
      chunks: [
        { id: 'a', arabic: 'فَإِنْ', english: 'If' },
        { id: 'b', arabic: 'تَزَوَّجَ', english: 'marries' },
        { id: 'c', arabic: 'مُسْلِمٌ', english: 'a Muslim man' },
        { id: 'd', arabic: 'ذِمِّيَّةً', english: 'a dhimmī woman' },
      ],
      englishOrder: ['a', 'c', 'b', 'd'],
      decoys: ['divorces', 'a dhimmī man'],
      note: 'The fāʿil مُسْلِمٌ follows the verb in Arabic; English brings the subject before “marries”.',
    },
    {
      id: 'q2-t3',
      chunks: [
        { id: 'a', arabic: 'وَقَالَ', english: 'said' },
        { id: 'b', arabic: 'مُحَمَّدٌ', english: 'And Muḥammad' },
        { id: 'c', arabic: 'لَا يَجُوزُ', english: 'it is not valid' },
      ],
      englishOrder: ['b', 'a', 'c'],
      decoys: ['Abū Yūsuf', 'it is disliked'],
      note: 'قَالَ precedes its subject in Arabic; English: “And Muḥammad said …”.',
    },
  ],
};

const entry3: Entry = {
  id: 'quduri-3',
  kitabId: 'quduri',
  position: 3,
  title: 'Permanently prohibited women',
  titleArabic: 'الْمُحَرَّمَاتُ مُؤَبَّدًا',
  topic: 'al-Muḥarramāt Muʾabbadan',
  keywords: ['Muḥarramāt (محرمات)', 'Nasab (نسب)', 'Muṣāharah (مصاهرة)', 'Raḍāʿah (رضاعة)', 'Zinā (زنا)'],
  pageRef: 'pp. 267–268',
  arabic:
    'وَلَا يَحِلُّ لِلرَّجُلِ أَنْ يَتَزَوَّجَ بِأُمِّهِ، وَلَا بِجَدَّاتِهِ مِنْ قِبَلِ الرِّجَالِ وَالنِّسَاءِ، وَلَا بِبِنْتِهِ، وَلَا بِبِنْتِ وَلَدِهِ وَإِنْ سَفَلَتْ، وَلَا بِأُخْتِهِ، وَلَا بِبَنَاتِ أُخْتِهِ، وَلَا بِبَنَاتِ أَخِيهِ، وَلَا بِعَمَّتِهِ، وَلَا بِخَالَتِهِ، وَلَا بِأُمِّ امْرَأَتِهِ دَخَلَ بِابْنَتِهَا أَوْ لَمْ يَدْخُلْ، وَلَا بِبِنْتِ امْرَأَتِهِ الَّتِي دَخَلَ بِهَا، سَوَاءٌ كَانَتْ فِي حِجْرِهِ أَوْ فِي حِجْرِ غَيْرِهِ، وَلَا بِامْرَأَةِ أَبِيهِ وَأَجْدَادِهِ، وَلَا بِامْرَأَةِ ابْنِهِ وَبَنِي أَوْلَادِهِ، وَلَا بِأُمِّهِ مِنَ الرَّضَاعَةِ، وَلَا بِأُخْتِهِ مِنَ الرَّضَاعَةِ. … وَمَنْ زَنَى بِامْرَأَةٍ حَرُمَتْ عَلَيْهِ أُمُّهَا وَابْنَتُهَا.',
  translation:
    'It is not lawful for a man to marry his mother, nor his grandmothers on the side of men and of women, nor his daughter, nor his child’s daughter however low, nor his sister, nor his sister’s daughters, nor his brother’s daughters, nor his paternal aunt, nor his maternal aunt; nor his wife’s mother, whether or not he has consummated the marriage with her daughter; nor the daughter of his wife with whom he has consummated the marriage, whether she is under his care or someone else’s; nor the wife of his father or grandfathers; nor the wife of his son or of his children’s sons; nor his foster mother, nor his foster sister. … Whoever commits zinā with a woman, her mother and her daughter become unlawful for him.',
  explanation: [
    {
      heading: 'A. By blood lineage (nasab) — 7 groups',
      points: [
        'Mother (umm) — however high.',
        'Grandmothers (jaddāt) — from both the men’s side (paternal) and the women’s side (maternal), however high (wa in ʿalawna).',
        'Daughter (bint).',
        'Granddaughters (bint waladihi) — the daughter of his child (son’s daughter and daughter’s daughter), however low (wa in safalat).',
        'Sister (ukht) — absolute: full sister (shaqīqah), paternal half-sister (ʿallātī) and maternal half-sister (akhyāfī).',
        'Nieces (banāt ukhtihi wa banāt akhīhi) — daughters of his sister and of his brother, however low.',
        'Aunts (ʿammah wa khālah) — paternal aunt (father’s sister) and maternal aunt (mother’s sister), including great-aunts.',
        'Note on cousins: daughters of paternal/maternal uncles and aunts are permissible by lineage (unless barred by fosterage or another impediment).',
        'Source: al-Nisāʾ 4:23 — حُرِّمَتْ عَلَيْكُمْ أُمَّهَاتُكُمْ وَبَنَاتُكُمْ وَأَخَوَاتُكُمْ وَعَمَّاتُكُمْ وَخَالَاتُكُمْ وَبَنَاتُ الْأَخِ وَبَنَاتُ الْأُخْتِ.',
      ],
    },
    {
      heading: 'B. By affinity / in-laws (muṣāharah) — 4 groups',
      points: [
        'Wife’s mother (umm imraʾatihi): prohibited immediately upon a valid contract with her daughter — whether or not he consummated the marriage with the daughter (dakhala bi-ibnatihā aw lam yadkhul). The verse وَأُمَّهَاتُ نِسَائِكُمْ is unrestricted.',
        'Wife’s daughter (bint imraʾatihi — stepdaughter): prohibited ONLY if he consummated (dakhala bihā) the marriage with her mother — مِنْ نِسَائِكُمُ اللَّاتِي دَخَلْتُمْ بِهِنَّ.',
        '— Applies equally whether the stepdaughter is under his care (fī ḥijrihi) or someone else’s (fī ḥijri ghayrihi): فِي حُجُورِكُمْ describes the usual case, it is not a condition. It includes her female descendants however low.',
        '— If the marriage to the mother ended (divorce or death) before consummation, marrying the stepdaughter is permissible: فَإِنْ لَمْ تَكُونُوا دَخَلْتُمْ بِهِنَّ فَلَا جُنَاحَ عَلَيْكُمْ.',
        'Wives of father & grandfathers (imraʾat abīhi wa ajdādihi): stepmothers, paternal and maternal lines — prohibited immediately upon the father’s/grandfather’s contract (وَلَا تَنْكِحُوا مَا نَكَحَ آبَاؤُكُمْ, 4:22).',
        'Wives of son & grandsons (imraʾat ibnihi wa banī awlādihi): daughters-in-law — wives of his son, son’s son and daughter’s son — prohibited immediately upon their contract. الَّذِينَ مِنْ أَصْلَابِكُمْ excludes an adopted son’s wife.',
      ],
    },
    {
      heading: 'C. By unlawful intercourse (zinā) — p. 268',
      points: [
        'Rule: whoever commits zinā with a woman (man zanā bi-imraʾatin), two women become permanently unlawful for him:',
        'Her mother (ummuhā) — and grandmothers.',
        'Her daughter (ibnatuhā) — and granddaughters.',
        'Ḥanafī reasoning: intercourse is the cause of the bond of “partness” (juzʾiyyah — the child is part of both), and the prohibition attaches to the act itself, lawful or not. Touching with desire and looking at her private part with desire have the same effect (al-Hidāyah).',
      ],
    },
    {
      heading: 'D. By breastfeeding / fosterage (raḍāʿah) — p. 268',
      points: [
        'Explicitly named: foster mother (ummuhu min al-raḍāʿah) and foster sister (ukhtuhu min al-raḍāʿah).',
        'Applies symmetrically to all mirrored blood categories (foster daughters, foster nieces, foster aunts, etc.): «يَحْرُمُ مِنَ الرَّضَاعِ مَا يَحْرُمُ مِنَ النَّسَبِ» (al-Bukhārī, Muslim).',
        'Its conditions (age, amount) are detailed in Kitāb al-Raḍāʿ, the next chapter of the matn.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'وَإِنْ سَفَلَتْ — “even if she is lower”: covers every generation down.',
        'دَخَلَ بِهَا — “consummated the marriage with her” (lit. “went in to her”).',
        'فِي حِجْرِهِ — “in his care/lap”: the stepdaughter raised in his household.',
        'Text note: this digital copy reads وَلَا بِأُمٍّ دَخَلَ بِابْنَتِهَا and بِأَخِيهِ مِنَ الرَّضَاعَةِ — corrected here to بِأُمِّ امْرَأَتِهِ and بِأُخْتِهِ, as in the class notes and other printings.',
      ],
    },
  ],
  madhhab: {
    hanafi: {
      summary:
        'Prohibition is by nasab (7 groups), muṣāharah (4 groups), raḍāʿah (mirroring nasab) — and muṣāharah is also established by zinā.',
      reading:
        'وَأُمَّهَاتُ نِسَائِكُمْ is general, so the mother-in-law is prohibited by the contract alone; the condition دَخَلْتُمْ بِهِنَّ attaches only to the stepdaughter. Muṣāharah rests on intercourse as such, so zinā also establishes it.',
      rulings: [
        'Mother-in-law: prohibited by the mere contract.',
        'Stepdaughter: prohibited only after consummation with her mother; being in his care is not a condition.',
        'Zinā with a woman prohibits her mother and daughter to him, and prohibits her to his father and son.',
        'Touching with desire or looking at her private part with desire also establishes muṣāharah.',
      ],
      references: ['al-Nisāʾ 4:22–23', 'al-Hidāyah, Faṣl fī al-Muḥarramāt'],
    },
    shafii: {
      summary: 'Agrees on nasab, muṣāharah by contract/consummation and raḍāʿah — but zinā does not establish muṣāharah.',
      reading:
        'Muṣāharah is a blessing (niʿmah) that the verse ties to lawful marriage; a forbidden act does not produce it: «لَا يُحَرِّمُ الْحَرَامُ الْحَلَالَ».',
      rulings: [
        'After zinā with a woman he may marry her mother or her daughter.',
        'Touching or looking with desire does not prohibit.',
        'Fosterage prohibits only with five distinct sucklings within two years (ḥadīth of ʿĀʾishah, Muslim).',
      ],
      references: ['al-Nawawī, Minhāj al-Ṭālibīn', 'al-Shāfiʿī, al-Umm'],
    },
    others: [
      {
        school: 'Mālikī',
        summary: 'The position adopted in the Muwaṭṭaʾ: zinā does not establish muṣāharah.',
        rulings: ['A different report in the Mudawwanah makes it prohibit; the Muwaṭṭaʾ position is the one usually relied on.'],
      },
      {
        school: 'Ḥanbalī',
        summary: 'Like the Ḥanafīs: zinā establishes muṣāharah.',
        rulings: ['Fosterage needs five sucklings, as with the Shāfiʿīs.'],
      },
    ],
  },
  examPaper: [
    {
      id: 'q3-p1',
      kind: 'translation',
      prompt:
        'Translate: وَلَا بِأُمِّ امْرَأَتِهِ دَخَلَ بِابْنَتِهَا أَوْ لَمْ يَدْخُلْ، وَلَا بِبِنْتِ امْرَأَتِهِ الَّتِي دَخَلَ بِهَا، سَوَاءٌ كَانَتْ فِي حِجْرِهِ أَوْ فِي حِجْرِ غَيْرِهِ',
      modelAnswer: [
        '[It is not lawful for him to marry] his wife’s mother, whether or not he has consummated the marriage with her daughter, nor the daughter of his wife with whom he has consummated the marriage, whether she is under his care or someone else’s.',
      ],
      criteria: [
        { id: 'c1', text: 'أُمِّ امْرَأَتِهِ = wife’s mother; دَخَلَ … أَوْ لَمْ يَدْخُلْ = whether or not he consummated.', marks: 2 },
        { id: 'c2', text: 'بِنْتِ امْرَأَتِهِ الَّتِي دَخَلَ بِهَا: the consummation refers to the mother.', marks: 2 },
        { id: 'c3', text: 'فِي حِجْرِهِ: under his care / in his household.', marks: 2 },
      ],
    },
    {
      id: 'q3-p2',
      kind: 'fiqh',
      prompt: 'List the four groups prohibited through muṣāharah and state exactly when each becomes prohibited.',
      modelAnswer: [
        'Wife’s mother: by the valid contract with her daughter, consummated or not.',
        'Wife’s daughter: only after consummation with her mother, whether or not she is in his care; includes her descendants.',
        'Wives of his father and grandfathers: by their contract.',
        'Wives of his son and grandsons (son’s son, daughter’s son): by their contract.',
      ],
      criteria: [
        { id: 'c1', text: 'Mother-in-law — by contract alone.', marks: 2 },
        { id: 'c2', text: 'Stepdaughter — only after consummation with the mother; ḥijr not a condition.', marks: 3 },
        { id: 'c3', text: 'Stepmothers — by the father’s/grandfather’s contract.', marks: 1 },
        { id: 'c4', text: 'Daughters-in-law — by the son’s/grandson’s contract.', marks: 1 },
      ],
    },
    {
      id: 'q3-p3',
      kind: 'comparative',
      prompt: 'Does zinā establish the prohibition of muṣāharah? Give the Ḥanafī and Shāfiʿī positions with their reasoning.',
      modelAnswer: [
        'Ḥanafī: yes — whoever commits zinā with a woman, her mother and daughter become unlawful for him. Intercourse is the cause of juzʾiyyah, whether lawful or not; touching or looking with desire has the same effect.',
        'Shāfiʿī: no — muṣāharah is a blessing tied to lawful marriage; «لَا يُحَرِّمُ الْحَرَامُ الْحَلَالَ».',
        'Ḥanbalīs agree with the Ḥanafīs; the Mālikī position in the Muwaṭṭaʾ agrees with the Shāfiʿīs.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī: prohibits mother and daughter.', marks: 2 },
        { id: 'c2', text: 'Ḥanafī reason: juzʾiyyah / the act itself.', marks: 2 },
        { id: 'c3', text: 'Shāfiʿī: does not prohibit, with reason.', marks: 3 },
      ],
    },
    {
      id: 'q3-p4',
      kind: 'custom',
      label: 'Multiple choice',
      prompt:
        'A man’s stepdaughter becomes unlawful to him when: (a) he contracts with her mother (b) he consummates the marriage with her mother (c) she lives in his household (d) her mother dies',
      modelAnswer: ['(b) — consummation with the mother; whether she lives in his household is irrelevant.'],
      criteria: [
        { id: 'c1', text: 'Chose (b).', marks: 1 },
        { id: 'c2', text: 'Notes that being in his care (ḥijr) is not a condition.', marks: 1 },
      ],
    },
    {
      id: 'q3-p5',
      kind: 'custom',
      label: 'Scenario',
      prompt:
        'Bilāl contracts a valid marriage with Hind and divorces her before consummation or seclusion. May he now marry (i) Hind’s mother, (ii) Hind’s daughter from a previous marriage?',
      modelAnswer: [
        '(i) No — the wife’s mother is permanently prohibited by the contract alone, consummated or not.',
        '(ii) Yes — a stepdaughter is prohibited only after consummation with her mother, which did not happen.',
      ],
      criteria: [
        { id: 'c1', text: 'Mother: prohibited, by contract alone.', marks: 2 },
        { id: 'c2', text: 'Daughter: permissible, no consummation.', marks: 2 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'q3-t1',
      chunks: [
        { id: 'a', arabic: 'حَرُمَتْ', english: 'become unlawful' },
        { id: 'b', arabic: 'عَلَيْهِ', english: 'for him' },
        { id: 'c', arabic: 'أُمُّهَا وَابْنَتُهَا', english: 'her mother and her daughter' },
      ],
      englishOrder: ['c', 'a', 'b'],
      decoys: ['her sister', 'become lawful'],
      note: 'The verb and its prepositional phrase come first in Arabic; English starts with the subject “her mother and her daughter”.',
    },
    {
      id: 'q3-t2',
      chunks: [
        { id: 'a', arabic: 'وَلَا بِبِنْتِ امْرَأَتِهِ', english: 'nor the daughter of his wife' },
        { id: 'b', arabic: 'الَّتِي', english: 'whom' },
        { id: 'c', arabic: 'دَخَلَ', english: 'he has consummated the marriage' },
        { id: 'd', arabic: 'بِهَا', english: 'with' },
      ],
      englishOrder: ['a', 'd', 'b', 'c'],
      decoys: ['whom he divorced', 'his sister'],
      note: 'The returning pronoun in بِهَا follows the verb in Arabic; English fronts it as “with whom”.',
    },
    {
      id: 'q3-t3',
      chunks: [
        { id: 'a', arabic: 'سَوَاءٌ كَانَتْ', english: 'whether she is' },
        { id: 'b', arabic: 'فِي حِجْرِهِ', english: 'under his care' },
        { id: 'c', arabic: 'أَوْ فِي حِجْرِ غَيْرِهِ', english: 'or under someone else’s' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['in his house only', 'or not'],
      note: 'Straight order: سَوَاءٌ … أَوْ = “whether … or”.',
    },
  ],
};

const entry4: Entry = {
  id: 'quduri-4',
  kitabId: 'quduri',
  position: 4,
  title: 'Temporary prohibitions & combining relatives',
  titleArabic: 'الْجَمْعُ وَالْعِدَّةُ',
  topic: 'al-Jamʿ wa al-ʿIddah',
  keywords: ['Muḥarramāt (محرمات)', 'al-Jamʿ (الجمع)', 'ʿIddah (عدة)', 'Ṭalāq Bāʾin (طلاق بائن)'],
  pageRef: 'p. 268',
  arabic:
    'وَلَا يَجْمَعُ بَيْنَ أُخْتَيْنِ بِنِكَاحٍ وَلَا بِمِلْكِ يَمِينٍ وَطْئًا، وَلَا يَجْمَعُ بَيْنَ الْمَرْأَةِ وَبَيْنَ عَمَّتِهَا وَخَالَتِهَا، وَلَا ابْنَةِ أَخِيهَا، وَلَا ابْنَةِ أُخْتِهَا. وَلَا يَجْمَعُ بَيْنَ امْرَأَتَيْنِ لَوْ كَانَتْ كُلُّ وَاحِدَةٍ مِنْهُمَا رَجُلًا لَمْ يَجُزْ لَهُ أَنْ يَتَزَوَّجَ بِالْأُخْرَى. وَلَا بَأْسَ أَنْ يَجْمَعَ بَيْنَ امْرَأَةٍ وَابْنَةِ زَوْجٍ كَانَ لَهَا مِنْ قَبْلُ. … وَإِذَا طَلَّقَ الرَّجُلُ امْرَأَتَهُ طَلَاقًا بَائِنًا لَمْ يَجُزْ لَهُ أَنْ يَتَزَوَّجَ بِأُخْتِهَا حَتَّى تَنْقَضِيَ عِدَّتُهَا.',
  translation:
    'He may not combine two sisters, neither by marriage nor in intercourse by ownership; nor combine a woman with her paternal aunt or her maternal aunt, nor with her brother’s daughter or her sister’s daughter. Nor may he combine two women such that, if either of them were a man, he would not be permitted to marry the other. There is no harm in combining a woman and the daughter of a husband she had before. … If a man divorces his wife with an irrevocable divorce, he may not marry her sister until her waiting period ends.',
  explanation: [
    {
      heading: 'Prohibited simultaneous combinations (al-jamʿ)',
      points: [
        'Two sisters together — neither by marriage (nikāḥ) nor by sexual intercourse through ownership (milk yamīn waṭʾan): وَأَنْ تَجْمَعُوا بَيْنَ الْأُخْتَيْنِ (al-Nisāʾ 4:23).',
        'A woman and her paternal aunt (ʿammah) or maternal aunt (khālah).',
        'A woman and her brother’s daughter (ibnat akhīhā) or sister’s daughter (ibnat ukhtihā): «لَا تُنْكَحُ الْمَرْأَةُ عَلَى عَمَّتِهَا وَلَا عَلَى خَالَتِهَا» (Muslim).',
        'Wisdom: combining close relatives as co-wives breeds rivalry that leads to cutting the ties of kinship (qaṭīʿat al-raḥim).',
        'Owning two sisters is allowed; it is having intercourse with both that is prohibited (وَطْئًا).',
      ],
    },
    {
      heading: 'The universal bilateral rule (qāʿidah)',
      points: [
        'You cannot combine any two women such that, if each one of them were hypothetically a man, it would not be permissible for him to marry the other.',
        'The test is run from both sides; the prohibition applies only when it fails from both sides.',
      ],
    },
    {
      heading: 'Explicit permissible exception (p. 268)',
      points: [
        'Combining a woman and the daughter of her former husband (bayna imraʾatin wa-ibnati zawjin kāna lahā min qablu) is permissible, because there is no blood or foster relationship between the two women.',
        'Run the test: imagine the daughter a man → he would be the son of her husband, and she his father’s wife: prohibited. Imagine the woman a man → he could marry the girl, a stranger to him: permitted. Only one side fails, so combining is allowed.',
        'Zufar disagreed and held it is not allowed (al-Hidāyah).',
      ],
    },
    {
      heading: 'Irrevocable divorce (ṭalāq bāʾin) & wife’s sister (p. 268)',
      points: [
        'If a man divorces his wife with an irrevocable divorce, it is impermissible for him to marry her sister until the ex-wife’s waiting period (ʿiddah) completely expires (ḥattā tanqaḍiya ʿiddatuhā).',
        'Reason: during the ʿiddah some effects of the marriage remain (maintenance, residence, barring her from remarrying), so marrying her sister would be combining them in the ʿiddah.',
        'Same principle later in the chapter: a man with four wives who divorces one irrevocably may not marry a fifth until her ʿiddah ends.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'وَطْئًا — accusative of specification (tamyīz): “by ownership, in respect of intercourse”.',
        'لَوْ كَانَتْ … رَجُلًا لَمْ يَجُزْ — a hypothetical conditional: “if she were a man, it would not be permitted”.',
        'مِنْ قَبْلُ — built on ḍammah (mabnī) because its muḍāf ilayh is dropped and intended: “from before”.',
      ],
    },
  ],
  madhhab: {
    hanafi: {
      summary:
        'Two women may not be combined if, taking either as a man, he could not marry the other; after a bāʾin divorce the sister stays prohibited until the ʿiddah ends.',
      reading:
        'The verse on two sisters and the ḥadīth on aunts share one cause — kinship that combining would sever — so the rule is extended to every pair related in that way, from both sides.',
      rulings: [
        'Two sisters, a woman and her aunt, a woman and her niece may not be combined by nikāḥ, nor two sisters by intercourse through ownership.',
        'A woman and her former husband’s daughter may be combined (Zufar disagreed).',
        'Marrying the wife’s sister during her bāʾin ʿiddah is not valid; the same applies to a fifth wife.',
      ],
      references: ['al-Nisāʾ 4:23', 'Ṣaḥīḥ Muslim, Kitāb al-Nikāḥ', 'al-Hidāyah, Faṣl fī al-Muḥarramāt'],
    },
    shafii: {
      summary: 'Agrees on the combinations, but permits marrying the wife’s sister during a bāʾin ʿiddah.',
      reading: 'An irrevocable divorce ends the marriage completely, so there is no combining; during a rajʿī ʿiddah she is still a wife, so it is not allowed.',
      rulings: [
        'After a bāʾin divorce he may marry her sister, or a fifth wife, at once.',
        'After a rajʿī divorce he must wait until the ʿiddah ends.',
      ],
      references: ['al-Nawawī, Minhāj al-Ṭālibīn'],
    },
    others: [
      {
        school: 'Mālikī',
        summary: 'Like the Shāfiʿīs: marrying the sister during a bāʾin ʿiddah is allowed.',
        rulings: [],
      },
      {
        school: 'Ḥanbalī',
        summary: 'Like the Ḥanafīs: not allowed until the ʿiddah of the bāʾin divorce ends.',
        rulings: [],
      },
    ],
  },
  examPaper: [
    {
      id: 'q4-p1',
      kind: 'translation',
      prompt:
        'Translate: وَلَا يَجْمَعُ بَيْنَ امْرَأَتَيْنِ لَوْ كَانَتْ كُلُّ وَاحِدَةٍ مِنْهُمَا رَجُلًا لَمْ يَجُزْ لَهُ أَنْ يَتَزَوَّجَ بِالْأُخْرَى. وَلَا بَأْسَ أَنْ يَجْمَعَ بَيْنَ امْرَأَةٍ وَابْنَةِ زَوْجٍ كَانَ لَهَا مِنْ قَبْلُ.',
      modelAnswer: [
        'Nor may he combine two women such that, if either of them were a man, he would not be permitted to marry the other. There is no harm in combining a woman and the daughter of a husband she had before.',
      ],
      criteria: [
        { id: 'c1', text: 'Hypothetical لَوْ كَانَتْ … رَجُلًا kept as “if … were a man”.', marks: 2 },
        { id: 'c2', text: 'لَمْ يَجُزْ لَهُ: “he would not be permitted”.', marks: 2 },
        { id: 'c3', text: 'لَا بَأْسَ: “there is no harm”; ابْنَةِ زَوْجٍ كَانَ لَهَا مِنْ قَبْلُ correct.', marks: 2 },
      ],
    },
    {
      id: 'q4-p2',
      kind: 'fiqh',
      prompt: 'State the general rule for combining two women in marriage, and apply it to show why a woman and her former husband’s daughter may be combined.',
      modelAnswer: [
        'Rule: two women may not be combined if, were each in turn imagined a man, he could not marry the other.',
        'Woman + stepdaughter of her former husband: imagine the daughter a man — he would be her husband’s son, so she is his father’s wife: prohibited. Imagine the woman a man — no relationship to the girl: permitted.',
        'The prohibition is not established from both sides, so combining is permitted. Zufar disagreed.',
      ],
      criteria: [
        { id: 'c1', text: 'Rule stated correctly.', marks: 2 },
        { id: 'c2', text: 'Test applied from both sides.', marks: 3 },
        { id: 'c3', text: 'Conclusion: permitted, as only one side fails.', marks: 2 },
      ],
    },
    {
      id: 'q4-p3',
      kind: 'comparative',
      prompt:
        'A man divorces his wife with an irrevocable divorce. May he marry her sister during her ʿiddah? Give the Ḥanafī and Shāfiʿī answers with reasons.',
      modelAnswer: [
        'Ḥanafī: no, until her ʿiddah ends — effects of the marriage remain during the ʿiddah, so it would be combining.',
        'Shāfiʿī: yes — a bāʾin divorce ends the marriage completely; only in a rajʿī ʿiddah must he wait.',
        'Ḥanbalīs agree with the Ḥanafīs; Mālikīs with the Shāfiʿīs.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī: not until the ʿiddah ends.', marks: 2 },
        { id: 'c2', text: 'Ḥanafī reason: effects of nikāḥ remain in ʿiddah.', marks: 2 },
        { id: 'c3', text: 'Shāfiʿī: permitted after bāʾin, with reason.', marks: 3 },
      ],
    },
    {
      id: 'q4-p4',
      kind: 'custom',
      label: 'Multiple choice',
      prompt:
        'Which pair MAY be combined as co-wives? (a) a woman and her maternal aunt (b) a woman and her brother’s daughter (c) a woman and the daughter of her former husband (d) two foster sisters',
      modelAnswer: ['(c) — the test fails from only one side; there is no blood or foster tie between them.'],
      criteria: [
        { id: 'c1', text: 'Chose (c).', marks: 1 },
        { id: 'c2', text: 'Reason: prohibition from one side only.', marks: 1 },
      ],
    },
    {
      id: 'q4-p5',
      kind: 'custom',
      label: 'Scenario',
      prompt:
        'Khālid owns two sisters as bondwomen and has had intercourse with the elder. May he also have intercourse with the younger? What if he only owns her?',
      modelAnswer: [
        'He may own both, but may not have intercourse with both: the matn prohibits combining two sisters بِمِلْكِ يَمِينٍ وَطْئًا — in respect of intercourse.',
        'Owning the younger without intercourse is permitted.',
      ],
      criteria: [
        { id: 'c1', text: 'Intercourse with both: prohibited.', marks: 2 },
        { id: 'c2', text: 'Ownership alone: permitted (وَطْئًا restricts the rule).', marks: 2 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'q4-t1',
      chunks: [
        { id: 'a', arabic: 'لَوْ', english: 'if' },
        { id: 'b', arabic: 'كَانَتْ', english: 'were' },
        { id: 'c', arabic: 'كُلُّ وَاحِدَةٍ مِنْهُمَا', english: 'each one of them' },
        { id: 'd', arabic: 'رَجُلًا', english: 'a man' },
      ],
      englishOrder: ['a', 'c', 'b', 'd'],
      decoys: ['a woman', 'both of them'],
      note: 'كَانَ comes before its ism in Arabic; English puts the subject “each one of them” before “were”.',
    },
    {
      id: 'q4-t2',
      chunks: [
        { id: 'a', arabic: 'حَتَّى', english: 'until' },
        { id: 'b', arabic: 'تَنْقَضِيَ', english: 'ends' },
        { id: 'c', arabic: 'عِدَّتُهَا', english: 'her waiting period' },
      ],
      englishOrder: ['a', 'c', 'b'],
      decoys: ['begins', 'her divorce'],
      note: 'The verb precedes its fāʿil عِدَّتُهَا; English: “until her waiting period ends”.',
    },
    {
      id: 'q4-t3',
      chunks: [
        { id: 'a', arabic: 'وَلَا يَجْمَعُ', english: 'He may not combine' },
        { id: 'b', arabic: 'بَيْنَ أُخْتَيْنِ', english: 'two sisters' },
        { id: 'c', arabic: 'بِنِكَاحٍ', english: 'by marriage' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['two cousins', 'by inheritance'],
      note: 'Straight order — but note بَيْنَ is not translated as “between” here: “combine two sisters”.',
    },
  ],
};

const entry5: Entry = {
  id: 'quduri-5',
  kitabId: 'quduri',
  position: 5,
  title: 'Ownership, religion & the state of iḥrām',
  titleArabic: 'الْمِلْكُ وَالدِّينُ وَالْإِحْرَامُ',
  topic: 'Master & bondservant · interfaith marriage · iḥrām',
  keywords: ['Muḥarramāt (محرمات)', 'Milk al-Yamīn (ملك اليمين)', 'Kitābiyyah (كتابية)', 'Iḥrām (إحرام)'],
  pageRef: 'pp. 268–269',
  arabic:
    'وَلَا يَجُوزُ أَنْ يَتَزَوَّجَ الْمَوْلَى أَمَتَهُ، وَلَا الْمَرْأَةُ عَبْدَهَا. وَيَجُوزُ تَزَوُّجُ الْكِتَابِيَّاتِ، وَلَا يَجُوزُ تَزَوُّجُ الْمَجُوسِيَّاتِ وَلَا الْوَثَنِيَّاتِ. وَيَجُوزُ تَزَوُّجُ الصَّابِئِيَّاتِ إِذَا كَانُوا يُؤْمِنُونَ بِنَبِيٍّ وَيُقِرُّونَ بِكِتَابٍ، وَإِنْ كَانُوا يَعْبُدُونَ الْكَوَاكِبَ وَلَا كِتَابَ لَهُمْ لَمْ تَجُزْ مُنَاكَحَتُهُمْ. وَيَجُوزُ لِلْمُحْرِمِ وَالْمُحْرِمَةِ أَنْ يَتَزَوَّجَا فِي حَالِ الْإِحْرَامِ.',
  translation:
    'A master may not marry his bondwoman, nor a woman her bondman. Marrying women of the People of the Book is permitted; marrying Magian women and idolatresses is not. Marrying Sabian women is permitted if they believe in a prophet and affirm a scripture; but if they worship the stars and have no scripture, marrying them is not permitted. A man and a woman in iḥrām may marry while in the state of iḥrām.',
  explanation: [
    {
      heading: 'Master & bondservant (p. 268)',
      points: [
        'A master cannot marry his own bondwoman (lā yajūzu an yatazawwaja al-mawlā amatahu): ownership already gives him every right marriage would give, so the contract has no purpose.',
        'A woman cannot marry her own bondman (wa-lā al-marʾatu ʿabdahā): the two relationships contradict — as wife she could demand his maintenance and authority, as owner she commands his service.',
        'Application: if a wife comes to own her husband (e.g. by purchase or inheritance), the marriage is annulled.',
      ],
    },
    {
      heading: 'Interfaith marriage rules (for a Muslim man, pp. 268–269)',
      points: [
        'Permissible: women of the People of the Book (kitābiyyāt) — Jewish and Christian women: وَالْمُحْصَنَاتُ مِنَ الَّذِينَ أُوتُوا الْكِتَابَ مِنْ قَبْلِكُمْ (al-Māʾidah 5:5).',
        'Permissible: Sabian women (ṣābiʾāt) — if they believe in a prophet and recite a heavenly scripture (Abū Ḥanīfah’s factual understanding, footnote 2).',
        'Impermissible: Magian women (majūsiyyāt) — Zoroastrians: «سُنُّوا بِهِمْ سُنَّةَ أَهْلِ الْكِتَابِ غَيْرَ نَاكِحِي نِسَائِهِمْ وَلَا آكِلِي ذَبَائِحِهِمْ».',
        'Impermissible: idolatresses (wathaniyyāt) — pagans: وَلَا تَنْكِحُوا الْمُشْرِكَاتِ حَتَّى يُؤْمِنَّ (al-Baqarah 2:221).',
        'Impermissible: Sabian women — if they worship the stars/celestial bodies and have no scripture (Abū Yūsuf & Muḥammad’s factual understanding, footnote 2).',
        'Note: the Sabian dispute is about facts (what the Sabians believe), not a dispute in law — all agree on the rule for each description.',
      ],
    },
    {
      heading: 'State of iḥrām (al-muḥrim wa al-muḥrimah, p. 269)',
      points: [
        'Both a man and a woman in the state of iḥrām (for Ḥajj, ʿUmrah, or both) may validly contract a marriage.',
        'What is forbidden in iḥrām is sexual intercourse, not the contract itself (footnote 4).',
        'Evidence: Ibn ʿAbbās reports that the Prophet ﷺ married Maymūnah while in iḥrām (al-Bukhārī, Muslim).',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'الْمَوْلَى here is the master; elsewhere it can mean the freed slave or the patron.',
        'In وَلَا الْمَرْأَةُ عَبْدَهَا the verb is understood: “nor [may] the woman [marry] her bondman” — الْمَرْأَةُ is the fāʿil, عَبْدَهَا the object.',
        'كَانُوا (masculine plural) refers to the Sabians as a community, though the ruling is about their women.',
      ],
    },
  ],
  madhhab: {
    hanafi: {
      summary:
        'Kitābiyyāt are lawful, Magians and idolaters are not, Sabians depend on their belief; a muḥrim may contract a marriage.',
      reading:
        'The Maymūnah report proves the contract in iḥrām is valid. The ḥadīth «لَا يَنْكِحُ الْمُحْرِمُ» is read as referring to intercourse (waṭʾ), or as disliking it because it leads to intercourse.',
      rulings: [
        'Marrying a kitābiyyah is valid but disliked; more strongly disliked in dār al-ḥarb.',
        'A master may not marry his bondwoman, nor a woman her bondman; a wife who comes to own her husband loses the marriage.',
        'Sabians: Abū Ḥanīfah judged them People of the Book; Abū Yūsuf and Muḥammad judged them star-worshippers.',
      ],
      references: ['al-Māʾidah 5:5', 'al-Baqarah 2:221', 'al-Hidāyah, Faṣl fī al-Muḥarramāt'],
    },
    shafii: {
      summary: 'Agrees on kitābiyyāt, Magians and idolaters — but a marriage contracted in iḥrām is invalid.',
      reading:
        'Ḥadīth of ʿUthmān: «لَا يَنْكِحُ الْمُحْرِمُ وَلَا يُنْكِحُ وَلَا يَخْطُبُ» (Muslim). Maymūnah herself and her messenger Abū Rāfiʿ report the Prophet ﷺ married her while not in iḥrām, which is preferred over Ibn ʿAbbās’s report.',
      rulings: [
        'A muḥrim cannot marry, be married, or act as guardian or agent in a marriage.',
        'Sabians are like Christians if they agree with them in the fundamentals of religion; otherwise not.',
      ],
      references: ['Ṣaḥīḥ Muslim, Kitāb al-Nikāḥ', 'al-Nawawī, Minhāj al-Ṭālibīn'],
    },
    others: [
      {
        school: 'Mālikī',
        summary: 'A marriage contracted in iḥrām is invalid and is annulled.',
        rulings: [],
      },
      {
        school: 'Ḥanbalī',
        summary: 'A marriage contracted in iḥrām is invalid, as with the Shāfiʿīs.',
        rulings: ['Marrying a free kitābiyyah is permitted.'],
      },
    ],
  },
  examPaper: [
    {
      id: 'q5-p1',
      kind: 'translation',
      prompt:
        'Translate: وَيَجُوزُ تَزَوُّجُ الصَّابِئِيَّاتِ إِذَا كَانُوا يُؤْمِنُونَ بِنَبِيٍّ وَيُقِرُّونَ بِكِتَابٍ، وَإِنْ كَانُوا يَعْبُدُونَ الْكَوَاكِبَ وَلَا كِتَابَ لَهُمْ لَمْ تَجُزْ مُنَاكَحَتُهُمْ.',
      modelAnswer: [
        'Marrying Sabian women is permitted if they believe in a prophet and affirm a scripture; but if they worship the stars and have no scripture, marrying them is not permitted.',
      ],
      criteria: [
        { id: 'c1', text: 'تَزَوُّجُ الصَّابِئِيَّاتِ: marrying Sabian women.', marks: 1 },
        { id: 'c2', text: 'يُؤْمِنُونَ بِنَبِيٍّ وَيُقِرُّونَ بِكِتَابٍ: believe in a prophet and affirm a scripture.', marks: 2 },
        { id: 'c3', text: 'Second condition and مُنَاكَحَتُهُمْ: marrying them.', marks: 2 },
      ],
    },
    {
      id: 'q5-p2',
      kind: 'fiqh',
      prompt: 'Which non-Muslim women may a Muslim man marry according to the matn? Give the evidence for each category.',
      modelAnswer: [
        'Kitābiyyāt (Jewish and Christian women): permitted — al-Māʾidah 5:5.',
        'Majūsiyyāt: not permitted — «غَيْرَ نَاكِحِي نِسَائِهِمْ».',
        'Wathaniyyāt: not permitted — al-Baqarah 2:221.',
        'Ṣābiʾāt: permitted if they believe in a prophet and a scripture; not if they worship the stars without a scripture.',
      ],
      criteria: [
        { id: 'c1', text: 'Kitābiyyāt permitted with 5:5.', marks: 2 },
        { id: 'c2', text: 'Magians prohibited with evidence.', marks: 2 },
        { id: 'c3', text: 'Idolaters prohibited with 2:221.', marks: 2 },
        { id: 'c4', text: 'Sabians: both conditions.', marks: 2 },
      ],
    },
    {
      id: 'q5-p3',
      kind: 'comparative',
      prompt: 'May a person in iḥrām contract a marriage? Compare the Ḥanafī and Shāfiʿī positions and their evidence.',
      modelAnswer: [
        'Ḥanafī: yes — the contract is valid; what iḥrām forbids is intercourse (footnote 4). Evidence: Ibn ʿAbbās — the Prophet ﷺ married Maymūnah while in iḥrām.',
        'They read «لَا يَنْكِحُ الْمُحْرِمُ» as referring to intercourse.',
        'Shāfiʿī: no — invalid, by the ḥadīth of ʿUthmān (Muslim), and Maymūnah’s own report that he married her while not in iḥrām.',
        'Mālikīs and Ḥanbalīs agree with the Shāfiʿīs.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī: valid, intercourse is what is forbidden.', marks: 2 },
        { id: 'c2', text: 'Ibn ʿAbbās / Maymūnah report.', marks: 2 },
        { id: 'c3', text: 'Shāfiʿī: invalid, ḥadīth of ʿUthmān.', marks: 3 },
        { id: 'c4', text: 'Ḥanafī reading of the ʿUthmān ḥadīth.', marks: 2 },
      ],
    },
    {
      id: 'q5-p4',
      kind: 'custom',
      label: 'Multiple choice',
      prompt:
        'Sabian women who worship the stars and have no scripture: (a) may be married by all accounts (b) may not be married by all accounts (c) may be married per Abū Ḥanīfah only (d) may not be married per Abū Ḥanīfah only',
      modelAnswer: [
        '(b) — with that description, no one permits marrying them. The dispute between Abū Ḥanīfah and the Ṣāḥibayn is only about which description fits the Sabians.',
      ],
      criteria: [
        { id: 'c1', text: 'Chose (b).', marks: 1 },
        { id: 'c2', text: 'Explains the dispute is factual, not legal.', marks: 2 },
      ],
    },
    {
      id: 'q5-p5',
      kind: 'custom',
      label: 'Scenario',
      prompt: 'A free woman is married to a bondman. His master dies and she inherits him. What happens to the marriage?',
      modelAnswer: [
        'The marriage is annulled: a woman may not be married to her own bondman (وَلَا الْمَرْأَةُ عَبْدَهَا), and ownership and marriage cannot coexist.',
      ],
      criteria: [
        { id: 'c1', text: 'Marriage annulled.', marks: 2 },
        { id: 'c2', text: 'Reason: ownership contradicts the marriage.', marks: 2 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'q5-t1',
      chunks: [
        { id: 'a', arabic: 'وَلَا يَجُوزُ', english: 'may not' },
        { id: 'b', arabic: 'أَنْ يَتَزَوَّجَ', english: 'marry' },
        { id: 'c', arabic: 'الْمَوْلَى', english: 'A master' },
        { id: 'd', arabic: 'أَمَتَهُ', english: 'his bondwoman' },
      ],
      englishOrder: ['c', 'a', 'b', 'd'],
      decoys: ['his freed woman', 'A slave'],
      note: 'الْمَوْلَى is the fāʿil of يَتَزَوَّجَ and follows it; English: “A master may not marry his bondwoman”.',
    },
    {
      id: 'q5-t2',
      chunks: [
        { id: 'a', arabic: 'وَلَا كِتَابَ', english: 'no scripture' },
        { id: 'b', arabic: 'لَهُمْ', english: 'and they have' },
        { id: 'c', arabic: 'لَمْ تَجُزْ', english: 'is not permitted' },
        { id: 'd', arabic: 'مُنَاكَحَتُهُمْ', english: 'marrying them' },
      ],
      englishOrder: ['b', 'a', 'd', 'c'],
      decoys: ['is disliked', 'no prophet'],
      note: 'لَا النَّافِيَةُ لِلْجِنْسِ puts “no scripture” first and لَهُمْ after; English says “they have no scripture”. The verb تَجُزْ also precedes its subject.',
    },
    {
      id: 'q5-t3',
      chunks: [
        { id: 'a', arabic: 'وَيَجُوزُ', english: 'may' },
        { id: 'b', arabic: 'لِلْمُحْرِمِ وَالْمُحْرِمَةِ', english: 'A man and a woman in iḥrām' },
        { id: 'c', arabic: 'أَنْ يَتَزَوَّجَا', english: 'marry' },
      ],
      englishOrder: ['b', 'a', 'c'],
      decoys: ['may not', 'perform ḥajj'],
      note: '“It is permitted for X to …” becomes “X may …” — the prepositional phrase becomes the English subject.',
    },
  ],
};

const entry6: Entry = {
  id: 'quduri-6',
  kitabId: 'quduri',
  position: 6,
  title: 'Legal capacity of women & consent',
  titleArabic: 'الْوِلَايَةُ وَالرِّضَا',
  topic: 'al-Walāyah wa al-Riḍā (A–B)',
  keywords: ['Walāyah (ولاية)', 'Ijbār (إجبار)', 'Riḍā (رضا)', 'Bikr & Thayyib (بكر وثيب)'],
  pageRef: 'pp. 269–270',
  arabic:
    'وَيَنْعَقِدُ نِكَاحُ الْمَرْأَةِ الْحُرَّةِ الْبَالِغَةِ الْعَاقِلَةِ بِرِضَاهَا وَإِنْ لَمْ يَعْقِدْ عَلَيْهَا وَلِيٌّ عِنْدَ أَبِي حَنِيفَةَ، بِكْرًا كَانَتْ أَوْ ثَيِّبًا. وَقَالَ أَبُو يُوسُفَ وَمُحَمَّدٌ: لَا يَنْعَقِدُ إِلَّا بِوَلِيٍّ. وَلَا يَجُوزُ لِلْوَلِيِّ إِجْبَارُ الْبِكْرِ الْبَالِغَةِ عَلَى النِّكَاحِ، وَإِذَا اسْتَأْذَنَهَا فَسَكَتَتْ أَوْ ضَحِكَتْ أَوْ بَكَتْ فَذَلِكَ إِذْنٌ مِنْهَا، وَإِنْ أَبَتْ لَمْ يُزَوِّجْهَا. وَإِذَا اسْتَأْذَنَ الثَّيِّبَ فَلَا بُدَّ مِنْ رِضَاهَا بِالْقَوْلِ. وَإِذَا زَالَتْ بَكَارَتُهَا بِوَثْبَةٍ أَوْ حَيْضَةٍ أَوْ جِرَاحَةٍ فَهِيَ فِي حُكْمِ الْأَبْكَارِ، وَإِنْ زَالَتْ بِزِنًا فَهِيَ كَذَلِكَ عِنْدَ أَبِي حَنِيفَةَ. وَإِذَا قَالَ الزَّوْجُ: بَلَغَكِ النِّكَاحُ فَسَكَتِّ، وَقَالَتْ: بَلْ رَدَدْتُ، فَالْقَوْلُ قَوْلُهَا، وَلَا يَمِينَ عَلَيْهَا، وَلَا يُسْتَحْلَفُ فِي النِّكَاحِ عِنْدَ أَبِي حَنِيفَةَ، وَقَالَ أَبُو يُوسُفَ وَمُحَمَّدٌ: يُسْتَحْلَفُ فِيهِ.',
  translation:
    'The marriage of a free, adult, sane woman is contracted by her own consent, even if no guardian contracts it for her, according to Abū Ḥanīfah — whether she is a virgin or previously married. Abū Yūsuf and Muḥammad said: it is not contracted except through a guardian. The guardian may not compel an adult virgin to marry. When he asks her permission and she stays silent, laughs or weeps, that is permission from her; if she refuses, he may not marry her off. When he asks a previously married woman (thayyib), her consent must be in words. If her virginity was lost through a jump, menstruation or a wound, she is treated as a virgin; and if it was lost through zinā, she is likewise according to Abū Ḥanīfah. If the husband says, “News of the marriage reached you and you stayed silent,” and she says, “No — I rejected it,” her word is accepted and no oath is required of her: no oath is administered in marriage according to Abū Ḥanīfah. Abū Yūsuf and Muḥammad said: an oath is administered in it.',
  explanation: [
    {
      heading: 'A. Independent capacity of an adult woman (p. 269)',
      points: [
        'Conditions: free (ḥurrah), adult (bālighah), sane (ʿāqilah).',
        'Imām Abū Ḥanīfah (and Abū Yūsuf’s later return, footnote 9): her marriage is validly contracted by her own consent even without a guardian (walī), whether she is a virgin (bikr) or non-virgin (thayyib).',
        'Footnote 9: according to the narration of al-Ḥasan — the fatwā view — validity requires the groom to be a suitable equal (kufʾ).',
        'Abū Yūsuf (early position) & Muḥammad: not contracted except with the permission of a guardian.',
        'Evidence (Abū Ḥanīfah): she disposes of her own right as a sane adult, as she does with her wealth; the Qurʾān attributes the marriage to women — حَتَّى تَنْكِحَ زَوْجًا غَيْرَهُ (2:230), أَنْ يَنْكِحْنَ أَزْوَاجَهُنَّ (2:232); «الْأَيِّمُ أَحَقُّ بِنَفْسِهَا مِنْ وَلِيِّهَا» (Muslim).',
      ],
    },
    {
      heading: 'B. Compulsion (ijbār) & signs of consent (pp. 269–270)',
      points: [
        'No compulsion of adult virgins: a guardian cannot compel (ijbār) an adult, sane virgin into marriage.',
        'Consent of an adult virgin (bikr): when the closest guardian informs her and names the suitor, tacit permission (idhn) is established by any of three signs:',
        '1. Silence (sukūt) — due to modesty: «وَإِذْنُهَا صُمَاتُهَا».',
        '2. Laughing / smiling (ḍaḥik) — provided it is genuine joy, not mockery (ghayr mustahziʾah, footnote 13).',
        '3. Quiet weeping without sound (bukāʾ bi-ghayr ṣawt).',
        'Refusal: if she refuses (abat), he cannot marry her off.',
        'Consent of a non-virgin (thayyib, p. 270): silence is not valid; her consent must be expressed verbally (bi-l-qawl).',
      ],
    },
    {
      heading: 'Loss of virginity without a valid marriage (p. 270)',
      points: [
        'Non-sexual causes: a leap/jump (wathbah), menstruation (ḥayḍah), a wound/injury (jirāḥah), or advanced unmarried age (taʿnīs) → unanimously ruled a virgin (fī ḥukm al-abkār): silent consent remains valid.',
        'Loss through fornication (zinā): Abū Ḥanīfah — still ruled a virgin (silent consent remains valid). Abū Yūsuf & Muḥammad — ruled a non-virgin (thayyib): verbal consent required.',
        'Abū Ḥanīfah’s reason: people still know her as a virgin; requiring speech would expose a sin the Sharīʿah wants concealed. If the zinā became known (e.g. she received the ḥadd, or it is repeated), she must speak.',
      ],
    },
    {
      heading: 'Spousal dispute over silence vs rejection (p. 270)',
      points: [
        'The husband claims, “News reached you and you stayed silent”; she says, “Rather, I rejected it.”',
        'Her word is accepted (al-qawlu qawluhā): she denies the contract’s becoming binding, and the original state is that it is not.',
        'Oath (istiḥlāf): Abū Ḥanīfah — no oath is demanded from her (no oaths in marriage claims). Abū Yūsuf & Muḥammad — an oath is demanded from her.',
        'Root of the dispute: for Abū Ḥanīfah, refusing an oath (nukūl) is a concession (badhl), and concession has no effect in marriage; for the Ṣāḥibayn, nukūl is an admission (iqrār), which does.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'بِكْرًا كَانَتْ أَوْ ثَيِّبًا — khabar of كَانَ, fronted: “whether she was a virgin or not”.',
        'فَسَكَتِّ — second person feminine (sakatti), the husband addressing her.',
        'فَالْقَوْلُ قَوْلُهَا — legal idiom: “the word [to be accepted] is her word”.',
        'Text note: this digital copy reads جِرَاح; the class notes and other printings have جِرَاحَة, used here.',
      ],
    },
  ],
  madhhab: {
    hanafi: {
      summary:
        'A free, sane adult woman may contract her own marriage (Abū Ḥanīfah); no one may compel her. A virgin’s silence is consent; a thayyib must speak.',
      reading:
        '«الْأَيِّمُ أَحَقُّ بِنَفْسِهَا مِنْ وَلِيِّهَا» and the verses that attribute nikāḥ to women. «لَا نِكَاحَ إِلَّا بِوَلِيٍّ» is read as referring to one who lacks capacity (a minor, an insane woman, a bondwoman) or to the perfection of the marriage.',
      rulings: [
        'Fatwā view (narration of al-Ḥasan): if she marries a non-kufʾ without her guardian, the marriage is not valid at all.',
        'Silence, laughter (not mocking) or soundless weeping of an adult virgin is consent; refusal blocks the marriage.',
        'Virginity lost by jump, menses, injury or old age: still a virgin. By zinā: a virgin per Abū Ḥanīfah if not publicised; a thayyib per the Ṣāḥibayn.',
        'Dispute over silence: her word is accepted; oath — no (Abū Ḥanīfah), yes (Ṣāḥibayn).',
      ],
      references: ['al-Hidāyah, Bāb fī al-Awliyāʾ wa al-Akfāʾ', 'Ṣaḥīḥ Muslim, Kitāb al-Nikāḥ'],
    },
    shafii: {
      summary: 'No marriage without a guardian; a woman’s own words cannot contract it. The father or grandfather may compel a virgin, even an adult.',
      reading:
        '«لَا نِكَاحَ إِلَّا بِوَلِيٍّ» and «أَيُّمَا امْرَأَةٍ نَكَحَتْ بِغَيْرِ إِذْنِ وَلِيِّهَا فَنِكَاحُهَا بَاطِلٌ» (Abū Dāwūd, al-Tirmidhī) are taken at face value.',
      rulings: [
        'Asking an adult virgin’s permission is recommended, not required, when the father/grandfather marries her to a kufʾ.',
        'A woman whose virginity was lost through any intercourse, lawful or not, is a thayyib and must consent in words.',
        'An oath is administered in marriage claims.',
      ],
      references: ['al-Nawawī, Minhāj al-Ṭālibīn', 'Sunan Abī Dāwūd, Kitāb al-Nikāḥ'],
    },
    others: [
      {
        school: 'Mālikī',
        summary: 'A guardian is required; the father may compel his virgin daughter, even an adult.',
        rulings: [],
      },
      {
        school: 'Ḥanbalī',
        summary: 'A guardian is required; in the madhhab the father may compel an adult virgin.',
        rulings: ['Ibn Taymiyyah held that an adult virgin may not be compelled.'],
      },
    ],
  },
  examPaper: [
    {
      id: 'q6-p1',
      kind: 'translation',
      prompt:
        'Translate: وَلَا يَجُوزُ لِلْوَلِيِّ إِجْبَارُ الْبِكْرِ الْبَالِغَةِ عَلَى النِّكَاحِ، وَإِذَا اسْتَأْذَنَهَا فَسَكَتَتْ أَوْ ضَحِكَتْ أَوْ بَكَتْ فَذَلِكَ إِذْنٌ مِنْهَا، وَإِنْ أَبَتْ لَمْ يُزَوِّجْهَا. وَإِذَا اسْتَأْذَنَ الثَّيِّبَ فَلَا بُدَّ مِنْ رِضَاهَا بِالْقَوْلِ.',
      modelAnswer: [
        'The guardian may not compel an adult virgin to marry. When he asks her permission and she stays silent, laughs or weeps, that is permission from her; if she refuses, he may not marry her off. When he asks a previously married woman, her consent must be in words.',
      ],
      criteria: [
        { id: 'c1', text: 'إِجْبَارُ الْبِكْرِ الْبَالِغَةِ: compel an adult virgin.', marks: 2 },
        { id: 'c2', text: 'Three signs and فَذَلِكَ إِذْنٌ مِنْهَا.', marks: 2 },
        { id: 'c3', text: 'إِنْ أَبَتْ: if she refuses.', marks: 1 },
        { id: 'c4', text: 'فَلَا بُدَّ مِنْ رِضَاهَا بِالْقَوْلِ: consent must be spoken.', marks: 2 },
      ],
    },
    {
      id: 'q6-p2',
      kind: 'fiqh',
      prompt: 'How is the consent of an adult virgin established, and how does it differ from a thayyib? Include the cases where virginity was lost without marriage.',
      modelAnswer: [
        'Virgin: when the nearest guardian asks and names the suitor — silence, laughter (not mocking) or soundless weeping is consent; refusal blocks it.',
        'Thayyib: consent must be verbal.',
        'Virginity lost by a jump, menses, injury or old age: still ruled a virgin by all.',
        'Lost by zinā: Abū Ḥanīfah — still a virgin (if not publicised); Abū Yūsuf & Muḥammad — a thayyib.',
      ],
      criteria: [
        { id: 'c1', text: 'Three signs of a virgin’s consent, with their conditions.', marks: 3 },
        { id: 'c2', text: 'Thayyib must speak.', marks: 1 },
        { id: 'c3', text: 'Non-sexual causes: still a virgin.', marks: 2 },
        { id: 'c4', text: 'Zinā case with both positions.', marks: 2 },
      ],
    },
    {
      id: 'q6-p3',
      kind: 'comparative',
      prompt:
        'Can a free, sane, adult woman contract her own marriage without a guardian? Give the positions within the Ḥanafī school and compare with the Shāfiʿī madhhab, with evidence.',
      modelAnswer: [
        'Abū Ḥanīfah (and Abū Yūsuf finally): yes, virgin or thayyib — «الْأَيِّمُ أَحَقُّ بِنَفْسِهَا مِنْ وَلِيِّهَا» and the verses attributing nikāḥ to women.',
        'Fatwā (narration of al-Ḥasan): valid only if the groom is a kufʾ.',
        'Abū Yūsuf (early) & Muḥammad: not without a guardian’s permission.',
        'Shāfiʿī: never — «لَا نِكَاحَ إِلَّا بِوَلِيٍّ»; «فَنِكَاحُهَا بَاطِلٌ». The father may also compel a virgin.',
      ],
      criteria: [
        { id: 'c1', text: 'Abū Ḥanīfah’s position with evidence.', marks: 3 },
        { id: 'c2', text: 'Ṣāḥibayn’s early position; Abū Yūsuf’s return.', marks: 2 },
        { id: 'c3', text: 'Fatwā view on non-kufʾ.', marks: 2 },
        { id: 'c4', text: 'Shāfiʿī position with ḥadīth.', marks: 3 },
      ],
    },
    {
      id: 'q6-p4',
      kind: 'custom',
      label: 'Multiple choice',
      prompt:
        'A woman lost her virginity through zinā that never became known. According to Abū Ḥanīfah, her permission for marriage is: (a) only in words (b) her silence suffices (c) not needed (d) given by her guardian',
      modelAnswer: ['(b) — she is still treated as a virgin, so silence suffices. The Ṣāḥibayn require words.'],
      criteria: [
        { id: 'c1', text: 'Chose (b).', marks: 1 },
        { id: 'c2', text: 'Notes the Ṣāḥibayn’s opposing view.', marks: 1 },
      ],
    },
    {
      id: 'q6-p5',
      kind: 'custom',
      label: 'Scenario',
      prompt:
        'A father marries off his adult virgin daughter without asking her. The husband later claims, “You heard about it and stayed silent.” She says, “I rejected it as soon as I heard.” There is no proof. Whose word is accepted, and must she swear an oath?',
      modelAnswer: [
        'Her word is accepted: the marriage only becomes binding through her consent, and she denies it.',
        'Oath: none according to Abū Ḥanīfah (no oath in nikāḥ — nukūl is a concession that does not operate in marriage). Abū Yūsuf & Muḥammad: she must swear.',
      ],
      criteria: [
        { id: 'c1', text: 'Her word is accepted.', marks: 2 },
        { id: 'c2', text: 'Abū Ḥanīfah: no oath.', marks: 1 },
        { id: 'c3', text: 'Ṣāḥibayn: oath required.', marks: 1 },
        { id: 'c4', text: 'Reasoning (badhl vs iqrār).', marks: 2 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'q6-t1',
      chunks: [
        { id: 'a', arabic: 'وَيَنْعَقِدُ', english: 'is contracted' },
        { id: 'b', arabic: 'نِكَاحُ الْمَرْأَةِ الْحُرَّةِ الْبَالِغَةِ الْعَاقِلَةِ', english: 'The marriage of a free, adult, sane woman' },
        { id: 'c', arabic: 'بِرِضَاهَا', english: 'by her consent' },
      ],
      englishOrder: ['b', 'a', 'c'],
      decoys: ['is suspended', 'by her guardian’s order'],
      note: 'Verb before subject in Arabic; English starts with “The marriage of a free, adult, sane woman”.',
    },
    {
      id: 'q6-t2',
      chunks: [
        { id: 'a', arabic: 'وَلَا يَجُوزُ', english: 'may not' },
        { id: 'b', arabic: 'لِلْوَلِيِّ', english: 'The guardian' },
        { id: 'c', arabic: 'إِجْبَارُ الْبِكْرِ الْبَالِغَةِ', english: 'compel an adult virgin' },
      ],
      englishOrder: ['b', 'a', 'c'],
      decoys: ['a minor virgin', 'must'],
      note: '“It is not permitted for the guardian …” becomes “The guardian may not …”.',
    },
    {
      id: 'q6-t3',
      chunks: [
        { id: 'a', arabic: 'وَإِذَا', english: 'If' },
        { id: 'b', arabic: 'زَالَتْ', english: 'was lost' },
        { id: 'c', arabic: 'بَكَارَتُهَا', english: 'her virginity' },
        { id: 'd', arabic: 'بِوَثْبَةٍ', english: 'through a jump' },
      ],
      englishOrder: ['a', 'c', 'b', 'd'],
      decoys: ['through marriage', 'her consent'],
      note: 'The fāʿil بَكَارَتُهَا follows زَالَتْ in Arabic; English puts it before the verb.',
    },
  ],
};

const entry7: Entry = {
  id: 'quduri-7',
  kitabId: 'quduri',
  position: 7,
  title: 'Marriage of minors & the guardians',
  titleArabic: 'نِكَاحُ الصِّغَارِ وَتَرْتِيبُ الْأَوْلِيَاءِ',
  topic: 'al-Walāyah wa al-Riḍā (C–D)',
  keywords: ['Walāyah (ولاية)', 'Khiyār al-Bulūgh (خيار البلوغ)', 'ʿAṣabah (عصبة)', 'Ghaybah Munqaṭiʿah (غيبة منقطعة)'],
  pageRef: 'pp. 270–271',
  arabic:
    'وَيَجُوزُ نِكَاحُ الصَّغِيرِ وَالصَّغِيرَةِ إِذَا زَوَّجَهُمَا الْوَلِيُّ، بِكْرًا كَانَتِ الصَّغِيرَةُ أَوْ ثَيِّبًا، وَالْوَلِيُّ هُوَ الْعَصَبَةُ. فَإِنْ زَوَّجَهُمَا الْأَبُ أَوِ الْجَدُّ فَلَا خِيَارَ لَهُمَا بَعْدَ بُلُوغِهِمَا، وَإِنْ زَوَّجَهُمَا غَيْرُ الْأَبِ وَالْجَدِّ فَلِكُلِّ وَاحِدٍ مِنْهُمَا الْخِيَارُ إِذَا بَلَغَ: إِنْ شَاءَ أَقَامَ عَلَى النِّكَاحِ، وَإِنْ شَاءَ فَسَخَ. وَلَا وِلَايَةَ لِعَبْدٍ، وَلَا صَغِيرٍ، وَلَا مَجْنُونٍ، وَلَا كَافِرٍ عَلَى مُسْلِمَةٍ. وَقَالَ أَبُو حَنِيفَةَ: يَجُوزُ لِغَيْرِ الْعَصَبَاتِ مِنَ الْأَقَارِبِ التَّزْوِيجُ. وَمَنْ لَا وَلِيَّ لَهَا إِذَا زَوَّجَهَا مَوْلَاهَا الَّذِي أَعْتَقَهَا جَازَ. وَإِذَا غَابَ الْوَلِيُّ الْأَقْرَبُ غَيْبَةً مُنْقَطِعَةً جَازَ لِمَنْ هُوَ أَبْعَدُ مِنْهُ أَنْ يُزَوِّجَ. وَالْغَيْبَةُ الْمُنْقَطِعَةُ: أَنْ يَكُونَ فِي بَلَدٍ لَا تَصِلُ إِلَيْهِ الْقَوَافِلُ فِي السَّنَةِ إِلَّا مَرَّةً وَاحِدَةً.',
  translation:
    'The marriage of a minor boy and a minor girl is permitted when the guardian marries them off, whether the minor girl is a virgin or previously married; and the guardian is the ʿaṣabah. If the father or grandfather married them off, they have no option after reaching puberty; if someone other than the father and grandfather married them off, each of them has the option on reaching puberty: if he wishes he remains in the marriage, and if he wishes he annuls it. A slave, a minor, an insane person, and a disbeliever over a Muslim woman have no guardianship. Abū Ḥanīfah said: relatives other than the ʿaṣabah may give in marriage. If a woman has no guardian and the master who freed her marries her off, it is valid. If the nearer guardian is absent with a cut-off absence, the more distant one may give her in marriage. A cut-off absence is that he is in a land which caravans reach only once a year.',
  explanation: [
    {
      heading: 'C. Marriage of minors & option of puberty (khiyār al-bulūgh, pp. 270–271)',
      points: [
        'Validity: a guardian (walī) may contract the marriage of a minor boy (ṣaghīr) or minor girl (ṣaghīrah), whether the girl is a virgin or a non-virgin.',
        'Contracted by father or grandfather: binding — no option to annul on reaching puberty, because their compassion (shafaqah) and judgement are complete.',
        'Contracted by any other guardian (e.g. brother, uncle): each minor has the option at puberty either to stay in the marriage or annul it (faskh), because the compassion of others is deficient. Abū Yūsuf held there is no option here either (al-Hidāyah).',
        'The annulment needs a judge’s ruling (qaḍāʾ). A virgin’s option lapses if she stays silent once she reaches puberty knowing of the marriage; a boy’s and a thayyib’s option lasts until they show consent.',
      ],
    },
    {
      heading: 'D. Qualifications & order of guardians (pp. 270–271)',
      points: [
        'Four disqualified from guardianship: a slave (ʿabd), a minor (ṣaghīr), an insane person (majnūn), a disbeliever (kāfir) over a Muslim woman — none of them has authority over himself, so none has it over another; and وَلَنْ يَجْعَلَ اللَّهُ لِلْكَافِرِينَ عَلَى الْمُؤْمِنِينَ سَبِيلًا (al-Nisāʾ 4:141).',
        'Agnatic male relatives (ʿaṣabah): father, grandfather, brother, paternal uncle, etc., in the order of inheritance.',
        'Non-agnatic relatives (dhawū al-arḥām): per Abū Ḥanīfah, relatives such as the mother, sister and maternal aunt may marry off dependents when no ʿaṣabah exists. Muḥammad disagreed.',
        'Former master (mawlā al-ʿatāqah): the one who emancipated her. In the commentaries’ order he comes straight after the ʿaṣabah of lineage (he is ʿaṣabah by cause), before the dhawū al-arḥām; after all of them, the ruler or judge.',
      ],
    },
    {
      heading: 'Cut-off absence (ghaybah munqaṭiʿah, p. 271)',
      points: [
        'If the closest guardian is absent in a distant land where caravans reach only once a year, guardianship transfers to the next closest guardian.',
        'Reason: waiting for him would lose a suitable suitor, and the more distant guardian is better placed to act than the ruler.',
        'Later Ḥanafīs give other definitions — e.g. the distance of a journey (safar), or an absence such that the suitable suitor would be lost waiting for his reply.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'زَوَّجَهُمَا — dual object: “married the two of them off”.',
        'إِنْ شَاءَ أَقَامَ … وَإِنْ شَاءَ فَسَخَ — the option stated as two conditionals: “if he wishes he stays … and if he wishes he annuls”.',
        'غَيْبَةً مُنْقَطِعَةً — cognate accusative (mafʿūl muṭlaq) describing the kind of absence.',
        'Text note: this digital copy omits وَالصَّغِيرَةِ and مُنْقَطِعَةً; both are in other printings and are needed by the dual زَوَّجَهُمَا and the definition that follows.',
      ],
    },
  ],
  madhhab: {
    hanafi: {
      summary:
        'Any ʿaṣabah may marry off a minor; only a father’s or grandfather’s marriage is binding without an option at puberty.',
      reading:
        'Guardianship over minors rests on compassion. The father and grandfather have it in full, so their choice is final; other relatives have it in part, so the minor gets an option on reaching puberty.',
      rulings: [
        'A minor girl, virgin or thayyib, may be married off by her guardian.',
        'Khiyār al-bulūgh only when a guardian other than the father or grandfather married them off; annulment needs a judge.',
        'No wilāyah for a slave, minor, insane person, or a kāfir over a Muslim woman.',
        'Dhawū al-arḥām may give in marriage when there is no ʿaṣabah (Abū Ḥanīfah).',
        'Cut-off absence of the nearer guardian passes the right to the next one, not to the judge.',
      ],
      references: ['al-Hidāyah, Bāb fī al-Awliyāʾ wa al-Akfāʾ', 'al-Lubāb fī Sharḥ al-Kitāb'],
    },
    shafii: {
      summary: 'Only the father or grandfather may marry off a minor, and only a virgin; there is no option of puberty.',
      reading: 'Ijbār belongs to the father and grandfather alone; a thayyib must give spoken consent, which a minor cannot give.',
      rulings: [
        'A minor thayyib cannot be married until she reaches puberty.',
        'Women and dhawū al-arḥām are never guardians.',
        'If the nearer guardian is absent at the distance of shortening prayer (qaṣr), the ruler (sulṭān) marries her off, not the more distant guardian.',
      ],
      references: ['al-Nawawī, Minhāj al-Ṭālibīn'],
    },
    others: [
      {
        school: 'Mālikī',
        summary: 'Only the father has ijbār over a minor daughter.',
        rulings: [],
      },
      {
        school: 'Ḥanbalī',
        summary: 'Only the father may marry off a minor daughter without her consent.',
        rulings: ['Women do not act as guardians.'],
      },
    ],
  },
  examPaper: [
    {
      id: 'q7-p1',
      kind: 'translation',
      prompt:
        'Translate: فَإِنْ زَوَّجَهُمَا الْأَبُ أَوِ الْجَدُّ فَلَا خِيَارَ لَهُمَا بَعْدَ بُلُوغِهِمَا، وَإِنْ زَوَّجَهُمَا غَيْرُ الْأَبِ وَالْجَدِّ فَلِكُلِّ وَاحِدٍ مِنْهُمَا الْخِيَارُ إِذَا بَلَغَ: إِنْ شَاءَ أَقَامَ عَلَى النِّكَاحِ، وَإِنْ شَاءَ فَسَخَ.',
      modelAnswer: [
        'If the father or grandfather married them off, they have no option after reaching puberty; if someone other than the father and grandfather married them off, each of them has the option on reaching puberty: if he wishes he remains in the marriage, and if he wishes he annuls it.',
      ],
      criteria: [
        { id: 'c1', text: 'زَوَّجَهُمَا: married the two of them off.', marks: 1 },
        { id: 'c2', text: 'فَلَا خِيَارَ لَهُمَا بَعْدَ بُلُوغِهِمَا.', marks: 2 },
        { id: 'c3', text: 'غَيْرُ الْأَبِ وَالْجَدِّ as subject: “someone other than”.', marks: 2 },
        { id: 'c4', text: 'أَقَامَ عَلَى النِّكَاحِ / فَسَخَ: remain / annul.', marks: 2 },
      ],
    },
    {
      id: 'q7-p2',
      kind: 'fiqh',
      prompt: 'Explain the option of puberty (khiyār al-bulūgh): when it exists, why, and how it is exercised.',
      modelAnswer: [
        'Exists when a guardian other than the father or grandfather (e.g. brother, uncle) married off a minor.',
        'Not when the father or grandfather did: their compassion and judgement are complete.',
        'On reaching puberty each may stay or annul; the annulment needs a judge’s ruling.',
        'A virgin’s option lapses with silence after puberty; a boy’s lasts until he shows consent.',
      ],
      criteria: [
        { id: 'c1', text: 'When it exists.', marks: 2 },
        { id: 'c2', text: 'No option for father/grandfather, with reason.', marks: 2 },
        { id: 'c3', text: 'Stay or annul; judge needed.', marks: 2 },
        { id: 'c4', text: 'When the option lapses.', marks: 1 },
      ],
    },
    {
      id: 'q7-p3',
      kind: 'comparative',
      prompt:
        'Compare the Ḥanafī and Shāfiʿī positions on (i) who may marry off a minor girl, and (ii) what happens when the nearer guardian is far away.',
      modelAnswer: [
        '(i) Ḥanafī: any ʿaṣabah, virgin or thayyib; option of puberty if not father/grandfather. Shāfiʿī: only the father or grandfather, and only a virgin; no option of puberty.',
        '(ii) Ḥanafī: in a cut-off absence (caravans once a year) the next guardian marries her off. Shāfiʿī: at qaṣr distance, the ruler does, not the farther guardian.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī rule on minors.', marks: 3 },
        { id: 'c2', text: 'Shāfiʿī rule on minors.', marks: 3 },
        { id: 'c3', text: 'Absence: next guardian vs ruler.', marks: 3 },
      ],
    },
    {
      id: 'q7-p4',
      kind: 'custom',
      label: 'Multiple choice',
      prompt:
        'Which of these HAS guardianship in marriage? (a) a slave (b) an insane man (c) a paternal uncle (d) a Christian father over his Muslim daughter',
      modelAnswer: ['(c) — the paternal uncle is ʿaṣabah. A slave, an insane person and a kāfir over a Muslim woman have no wilāyah.'],
      criteria: [
        { id: 'c1', text: 'Chose (c).', marks: 1 },
        { id: 'c2', text: 'Names the four disqualified.', marks: 2 },
      ],
    },
    {
      id: 'q7-p5',
      kind: 'custom',
      label: 'Scenario',
      prompt:
        'Ten-year-old Maryam’s father has died. Her brother marries her to a suitable man. At puberty she learns of the marriage and immediately says she does not accept it. Is the marriage valid, and what can she do?',
      modelAnswer: [
        'Valid: the brother is ʿaṣabah, and any guardian may marry off a minor.',
        'Because he is not the father or grandfather, she has the option of puberty: she may annul by taking the matter to a judge, who separates them.',
        'Had she stayed silent after puberty with knowledge, as a virgin her option would have lapsed.',
      ],
      criteria: [
        { id: 'c1', text: 'Marriage valid (brother is ʿaṣabah).', marks: 2 },
        { id: 'c2', text: 'Has khiyār al-bulūgh.', marks: 2 },
        { id: 'c3', text: 'Annulment through a judge.', marks: 1 },
        { id: 'c4', text: 'Silence would end a virgin’s option.', marks: 1 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'q7-t1',
      chunks: [
        { id: 'a', arabic: 'وَيَجُوزُ', english: 'is permitted' },
        { id: 'b', arabic: 'نِكَاحُ الصَّغِيرِ وَالصَّغِيرَةِ', english: 'The marriage of a minor boy and girl' },
        { id: 'c', arabic: 'إِذَا زَوَّجَهُمَا الْوَلِيُّ', english: 'when the guardian marries them off' },
      ],
      englishOrder: ['b', 'a', 'c'],
      decoys: ['is void', 'when the judge annuls it'],
      note: 'يَجُوزُ comes before its subject; English puts “The marriage of …” first.',
    },
    {
      id: 'q7-t2',
      chunks: [
        { id: 'a', arabic: 'فَإِنْ', english: 'If' },
        { id: 'b', arabic: 'زَوَّجَهُمَا', english: 'married them off' },
        { id: 'c', arabic: 'الْأَبُ أَوِ الْجَدُّ', english: 'the father or grandfather' },
        { id: 'd', arabic: 'فَلَا خِيَارَ لَهُمَا', english: 'they have no option' },
      ],
      englishOrder: ['a', 'c', 'b', 'd'],
      decoys: ['the brother or uncle', 'they have the option'],
      note: 'The fāʿil comes after the verb and its attached object; English: “If the father or grandfather married them off …”.',
    },
    {
      id: 'q7-t3',
      chunks: [
        { id: 'a', arabic: 'لَا تَصِلُ', english: 'reach' },
        { id: 'b', arabic: 'إِلَيْهِ', english: 'which' },
        { id: 'c', arabic: 'الْقَوَافِلُ', english: 'caravans' },
        { id: 'd', arabic: 'فِي السَّنَةِ إِلَّا مَرَّةً وَاحِدَةً', english: 'only once a year' },
      ],
      englishOrder: ['b', 'c', 'a', 'd'],
      decoys: ['every month', 'messengers'],
      note: 'The returning pronoun in إِلَيْهِ becomes “which” at the front; لَا … إِلَّا becomes “only”.',
    },
  ],
};

const entry8: Entry = {
  id: 'quduri-8',
  kitabId: 'quduri',
  position: 8,
  title: 'Compatibility (kafāʾah) & dower (mahr)',
  titleArabic: 'الْكَفَاءَةُ وَالْمَهْرُ',
  topic: 'al-Kafāʾah wa al-Mahr',
  keywords: ['Kafāʾah (كفاءة)', 'Mahr (مهر)', 'Mahr al-Mithl (مهر المثل)', 'Mutʿat al-Ṭalāq (متعة الطلاق)'],
  pageRef: 'pp. 272–273',
  arabic:
    'وَالْكَفَاءَةُ فِي النِّكَاحِ مُعْتَبَرَةٌ، فَإِذَا تَزَوَّجَتِ الْمَرْأَةُ غَيْرَ كُفْءٍ فَلِلْأَوْلِيَاءِ أَنْ يُفَرِّقُوا بَيْنَهُمَا. وَالْكَفَاءَةُ تُعْتَبَرُ فِي النَّسَبِ، وَالدِّينِ، وَالْمَالِ — وَهُوَ أَنْ يَكُونَ مَالِكًا لِلْمَهْرِ وَالنَّفَقَةِ — وَتُعْتَبَرُ فِي الصَّنَائِعِ. وَإِذَا تَزَوَّجَتِ الْمَرْأَةُ وَنَقَصَتْ مِنْ مَهْرِهَا فَلِلْأَوْلِيَاءِ الِاعْتِرَاضُ عَلَيْهَا عِنْدَ أَبِي حَنِيفَةَ حَتَّى يُتِمَّ لَهَا مَهْرَ مِثْلِهَا أَوْ يُفَارِقَهَا. وَإِذَا زَوَّجَ الْأَبُ ابْنَتَهُ الصَّغِيرَةَ وَنَقَصَ مِنْ مَهْرِهَا، أَوِ ابْنَهُ الصَّغِيرَ وَزَادَ فِي مَهْرِ امْرَأَتِهِ، جَازَ ذَلِكَ عَلَيْهِمَا، وَلَا يَجُوزُ ذَلِكَ لِغَيْرِ الْأَبِ وَالْجَدِّ. وَيَصِحُّ النِّكَاحُ إِذَا سَمَّى فِيهِ مَهْرًا، وَيَصِحُّ وَإِنْ لَمْ يُسَمِّ فِيهِ مَهْرًا. وَأَقَلُّ الْمَهْرِ عَشَرَةُ دَرَاهِمَ، فَإِنْ سَمَّى أَقَلَّ مِنْ عَشَرَةٍ فَلَهَا الْعَشَرَةُ. وَمَنْ سَمَّى مَهْرًا عَشَرَةً فَمَا زَادَ فَعَلَيْهِ الْمُسَمَّى إِنْ دَخَلَ بِهَا أَوْ مَاتَ عَنْهَا، وَإِنْ طَلَّقَهَا قَبْلَ الدُّخُولِ وَالْخَلْوَةِ فَلَهَا نِصْفُ الْمُسَمَّى. وَإِنْ تَزَوَّجَهَا وَلَمْ يُسَمِّ لَهَا مَهْرًا، أَوْ تَزَوَّجَهَا عَلَى أَنْ لَا مَهْرَ لَهَا، فَلَهَا مَهْرُ مِثْلِهَا إِنْ دَخَلَ بِهَا أَوْ مَاتَ عَنْهَا، وَإِنْ طَلَّقَهَا قَبْلَ الدُّخُولِ فَلَهَا الْمُتْعَةُ، وَهِيَ ثَلَاثَةُ أَثْوَابٍ مِنْ كِسْوَةِ مِثْلِهَا.',
  translation:
    'Compatibility (kafāʾah) in marriage is taken into account: if a woman marries someone who is not her equal, the guardians may separate them. Kafāʾah is considered in lineage, religion and wealth — which is that he owns [enough for] the dower and maintenance — and it is considered in trades. If a woman marries and lowers her dower, the guardians may object according to Abū Ḥanīfah, until he completes her peer dower or leaves her. If a father marries off his minor daughter and lowers her dower, or his minor son and increases his wife’s dower, that is binding on them both; this is not permitted for anyone other than the father and grandfather. The marriage is valid if a dower is named in it, and valid if no dower is named. The minimum dower is ten dirhams; if he names less than ten, she receives ten. Whoever names a dower of ten or more owes the named amount if he consummates the marriage or dies leaving her; if he divorces her before consummation and seclusion, she receives half the named amount. If he marries her without naming a dower, or on condition that she has no dower, she receives her peer dower if he consummates the marriage or dies leaving her; and if he divorces her before consummation, she receives the mutʿah: three garments of the clothing of her peers.',
  explanation: [
    {
      heading: 'A. Suitability / compatibility (kafāʾah, p. 272)',
      points: [
        'Legal effect: kafāʾah is considered on the groom’s side relative to the bride. If an adult woman marries someone who is not a suitable equal (ghayr kufʾ), the guardians (ʿaṣabah) have the right to demand judicial separation (tafrīq).',
        'Four criteria of kafāʾah:',
        '1. Lineage (nasab).',
        '2. Religion / piety (dīn).',
        '3. Wealth (māl) — owning enough to pay the prompt dower (mahr) and ongoing maintenance (nafaqah).',
        '4. Profession / trade (ṣanāʾiʿ).',
        'Al-Hidāyah also counts freedom (ḥurriyyah) and the Islām of his forefathers.',
      ],
    },
    {
      heading: 'Marrying below the standard peer dower (mahr al-mithl, p. 272)',
      points: [
        'If an adult woman marries for less than her mahr al-mithl, Abū Ḥanīfah holds that the guardians may object until the husband completes the full peer dower or separates from her: the family is shamed by a low dower.',
        'Abū Yūsuf & Muḥammad: the guardians have no right to object — the dower is her right, and she may lower it.',
      ],
    },
    {
      heading: 'Dower adjustments for minors (pp. 272–273)',
      points: [
        'The father and grandfather ONLY may validly marry off a minor daughter for less than her mahr al-mithl, or a minor son for more than the bride’s mahr al-mithl. No other guardian has this authority.',
        'Reason (Abū Ḥanīfah): their complete compassion means they have seen a benefit that outweighs the money — e.g. a pious, suitable spouse.',
        'Abū Yūsuf & Muḥammad (footnote 2, p. 273): not valid beyond the margin people normally overlook (mā yataghābanu fīhi al-nās).',
      ],
    },
    {
      heading: 'B. Dower (mahr) & gift of consolation (mutʿah, p. 273)',
      points: [
        'Contract with or without naming a mahr → the marriage is valid in both cases.',
        'Named mahr less than 10 dirhams → raised to 10 dirhams (the minimum mahr).',
        'Named mahr (10 dirhams or more) + consummation (dukhūl), valid seclusion (khalwah), or death of either spouse → the full named dower (al-musammā).',
        'Named mahr (10 dirhams or more) + divorce before consummation and valid seclusion → half the named dower (niṣf al-musammā).',
        'No mahr named, OR married on condition of “no mahr” + consummation, valid seclusion, or death of either spouse → the standard peer dower (mahr al-mithl).',
        'No mahr named, OR married on condition of “no mahr” + divorce before consummation and valid seclusion → the gift of consolation (mutʿah): three garments of her peer standard — 1. dirʿ (chemise/shift), 2. khimār (head-covering), 3. milḥafah (outer wrap/cloak).',
        'The mutʿah does not exceed half her mahr al-mithl and is not less than five dirhams (al-Hidāyah).',
      ],
    },
    {
      heading: 'Study notes',
      points: [
        'Evidence for ten dirhams: «لَا مَهْرَ أَقَلُّ مِنْ عَشَرَةِ دَرَاهِمَ» (al-Dāraquṭnī; its chain is weak), supported by analogy with the threshold for cutting the hand in theft, which is ten dirhams for the Ḥanafīs: a limb is not made lawful by less.',
        'Ten dirhams is commonly given as about 30.6 g of silver.',
        'Valid seclusion (khalwah ṣaḥīḥah) is defined just after the syllabus: no impediment such as illness, a Ramaḍān fast, iḥrām or menstruation.',
        'Syllabus end: «وَهِيَ ثَلَاثَةُ أَثْوَابٍ مِنْ كِسْوَةِ مِثْلِهَا». The next masʾalah (marrying for wine or pork) is outside it.',
        'Text note: this digital copy garbles «وَإِذَا زَوَّجَ الْأَبُ ابْنَتَهُ الصَّغِيرَةَ» and «فِي مَهْرِ امْرَأَتِهِ»; restored here as in other printings.',
      ],
    },
  ],
  madhhab: {
    hanafi: {
      summary:
        'Kafāʾah is a right of the woman and her guardians; the mahr has a minimum of ten dirhams and is confirmed in full by consummation, valid seclusion or death.',
      reading:
        'وَآتُوا النِّسَاءَ صَدُقَاتِهِنَّ نِحْلَةً; وَلَهُنَّ نِصْفُ مَا فَرَضْتُمْ (2:237) for half the named dower; وَمَتِّعُوهُنَّ (2:236) for the mutʿah when no dower was named.',
      rulings: [
        'Kafāʾah in lineage, religion, wealth and trade; the guardians may seek separation from a non-kufʾ.',
        'Minimum mahr ten dirhams; naming less gives her ten.',
        'Valid seclusion confirms the full dower like consummation (the Companions’ ruling).',
        'Mutʿah is obligatory only for the woman divorced before consummation with no dower named; recommended for others.',
      ],
      references: ['al-Baqarah 2:236–237', 'al-Hidāyah, Bāb al-Mahr', 'al-Lubāb fī Sharḥ al-Kitāb'],
    },
    shafii: {
      summary:
        'Kafāʾah is in lineage, religion/chastity, freedom, trade and freedom from defects — not wealth. The mahr has no minimum, and seclusion alone does not confirm it.',
      reading:
        '«الْتَمِسْ وَلَوْ خَاتَمًا مِنْ حَدِيدٍ» (al-Bukhārī, Muslim) — anything of value may be a dower. فَنِصْفُ مَا فَرَضْتُمْ … مِنْ قَبْلِ أَنْ تَمَسُّوهُنَّ ties the full dower to touching, i.e. intercourse.',
      rulings: [
        'A marriage to a non-kufʾ without the consent of the woman and all her guardians is invalid.',
        'In the new madhhab, seclusion without intercourse does not confirm the full dower.',
        'Mutʿah is obligatory for every divorcee not entitled to half the dower, including after consummation; its amount is set by the judge.',
      ],
      references: ['al-Nawawī, Minhāj al-Ṭālibīn', 'Ṣaḥīḥ al-Bukhārī, Kitāb al-Nikāḥ'],
    },
    others: [
      {
        school: 'Mālikī',
        summary: 'Minimum dower is a quarter dinar or three dirhams — the theft threshold in their madhhab.',
        rulings: [],
      },
      {
        school: 'Ḥanbalī',
        summary: 'No minimum dower; valid seclusion confirms the full dower, as with the Ḥanafīs.',
        rulings: [],
      },
    ],
  },
  examPaper: [
    {
      id: 'q8-p1',
      kind: 'translation',
      prompt:
        'Translate: وَمَنْ سَمَّى مَهْرًا عَشَرَةً فَمَا زَادَ فَعَلَيْهِ الْمُسَمَّى إِنْ دَخَلَ بِهَا أَوْ مَاتَ عَنْهَا، وَإِنْ طَلَّقَهَا قَبْلَ الدُّخُولِ وَالْخَلْوَةِ فَلَهَا نِصْفُ الْمُسَمَّى.',
      modelAnswer: [
        'Whoever names a dower of ten or more owes the named amount if he consummates the marriage or dies leaving her; if he divorces her before consummation and seclusion, she receives half the named amount.',
      ],
      criteria: [
        { id: 'c1', text: 'عَشَرَةً فَمَا زَادَ: ten or more.', marks: 2 },
        { id: 'c2', text: 'فَعَلَيْهِ الْمُسَمَّى: he owes the named amount.', marks: 2 },
        { id: 'c3', text: 'مَاتَ عَنْهَا: dies leaving her.', marks: 1 },
        { id: 'c4', text: 'قَبْلَ الدُّخُولِ وَالْخَلْوَةِ → half.', marks: 2 },
      ],
    },
    {
      id: 'q8-p2',
      kind: 'fiqh',
      prompt:
        'Set out what the wife receives in each case: (i) mahr named and consummation, (ii) mahr named and divorce before consummation/seclusion, (iii) no mahr named and death, (iv) no mahr named and divorce before consummation. Describe the mutʿah.',
      modelAnswer: [
        '(i) the full named dower (also after valid seclusion or death).',
        '(ii) half the named dower.',
        '(iii) her peer dower (mahr al-mithl).',
        '(iv) the mutʿah: three garments of her peers’ standard — dirʿ, khimār, milḥafah; not more than half her mahr al-mithl nor less than five dirhams.',
      ],
      criteria: [
        { id: 'c1', text: '(i) full musammā.', marks: 1 },
        { id: 'c2', text: '(ii) half musammā.', marks: 1 },
        { id: 'c3', text: '(iii) mahr al-mithl.', marks: 2 },
        { id: 'c4', text: '(iv) mutʿah with the three garments named.', marks: 3 },
      ],
    },
    {
      id: 'q8-p3',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī and Shāfiʿī positions on (i) the minimum dower, and (ii) whether valid seclusion confirms the full dower.',
      modelAnswer: [
        '(i) Ḥanafī: ten dirhams — ḥadīth in al-Dāraquṭnī (weak chain) and analogy with the theft threshold. Shāfiʿī: no minimum — «الْتَمِسْ وَلَوْ خَاتَمًا مِنْ حَدِيدٍ».',
        '(ii) Ḥanafī: yes, valid seclusion is like consummation (the Companions’ ruling). Shāfiʿī (new madhhab): no — only intercourse or death, from مِنْ قَبْلِ أَنْ تَمَسُّوهُنَّ.',
        'Mālikīs: a quarter dinar / three dirhams. Ḥanbalīs: no minimum, but seclusion confirms the dower.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī minimum and its evidence.', marks: 3 },
        { id: 'c2', text: 'Shāfiʿī: no minimum, with the ring ḥadīth.', marks: 3 },
        { id: 'c3', text: 'Seclusion: Ḥanafī yes vs Shāfiʿī no.', marks: 3 },
      ],
    },
    {
      id: 'q8-p4',
      kind: 'custom',
      label: 'Multiple choice',
      prompt:
        'A man marries a woman for a named dower of eight dirhams and consummates the marriage. She is owed: (a) eight dirhams (b) ten dirhams (c) her mahr al-mithl (d) the mutʿah',
      modelAnswer: ['(b) ten dirhams — the minimum dower; anything named below it is raised to ten.'],
      criteria: [
        { id: 'c1', text: 'Chose (b).', marks: 1 },
        { id: 'c2', text: 'States the minimum of ten.', marks: 1 },
      ],
    },
    {
      id: 'q8-p5',
      kind: 'custom',
      label: 'Multiple choice',
      prompt:
        'Which of these is NOT one of the four criteria of kafāʾah listed by al-Qudūrī? (a) lineage (b) wealth (c) beauty (d) trade',
      modelAnswer: ['(c) beauty — the four are lineage, religion, wealth and trade.'],
      criteria: [
        { id: 'c1', text: 'Chose (c).', marks: 1 },
        { id: 'c2', text: 'Lists all four criteria.', marks: 1 },
      ],
    },
    {
      id: 'q8-p6',
      kind: 'custom',
      label: 'Scenario',
      prompt:
        'An adult woman whose peer dower is 1,000 dirhams marries a suitable man, without her father, for 100 dirhams. Her father objects. What are the father’s rights according to Abū Ḥanīfah and the Ṣāḥibayn? Would your answer change if she had married a man who was not her kufʾ?',
      modelAnswer: [
        'Abū Ḥanīfah: the guardians may object until the husband completes her mahr al-mithl (1,000) or separates from her.',
        'Abū Yūsuf & Muḥammad: no right to object — the dower is her own right.',
        'Non-kufʾ: the guardians may seek a judicial separation; and on the fatwā view (narration of al-Ḥasan) a marriage to a non-kufʾ without a guardian is not valid at all.',
      ],
      criteria: [
        { id: 'c1', text: 'Abū Ḥanīfah: object until mahr al-mithl or separation.', marks: 2 },
        { id: 'c2', text: 'Ṣāḥibayn: no objection.', marks: 2 },
        { id: 'c3', text: 'Non-kufʾ: separation by the guardians / fatwā view.', marks: 2 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'q8-t1',
      chunks: [
        { id: 'a', arabic: 'وَالْكَفَاءَةُ', english: 'Compatibility' },
        { id: 'b', arabic: 'فِي النِّكَاحِ', english: 'in marriage' },
        { id: 'c', arabic: 'مُعْتَبَرَةٌ', english: 'is taken into account' },
      ],
      englishOrder: ['a', 'c', 'b'],
      decoys: ['is disregarded', 'in inheritance'],
      note: 'The prepositional phrase sits between mubtadaʾ and khabar in Arabic; English puts it at the end.',
    },
    {
      id: 'q8-t2',
      chunks: [
        { id: 'a', arabic: 'فَإِذَا', english: 'If' },
        { id: 'b', arabic: 'تَزَوَّجَتِ', english: 'marries' },
        { id: 'c', arabic: 'الْمَرْأَةُ', english: 'a woman' },
        { id: 'd', arabic: 'غَيْرَ كُفْءٍ', english: 'someone who is not her equal' },
      ],
      englishOrder: ['a', 'c', 'b', 'd'],
      decoys: ['her guardian', 'a man of her tribe'],
      note: 'Verb–subject (تَزَوَّجَتِ الْمَرْأَةُ) becomes subject–verb in English.',
    },
    {
      id: 'q8-t3',
      chunks: [
        { id: 'a', arabic: 'فَعَلَيْهِ', english: 'he owes' },
        { id: 'b', arabic: 'الْمُسَمَّى', english: 'the named dower' },
        { id: 'c', arabic: 'إِنْ دَخَلَ بِهَا', english: 'if he consummates the marriage' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['half the named dower', 'if he divorces her'],
      note: 'Straight order; عَلَيْهِ (“upon him”) is rendered “he owes”.',
    },
  ],
};

const entry9: Entry = {
  id: 'quduri-9',
  kitabId: 'quduri',
  position: 9,
  title: 'Quick exam check: key disputes (ikhtilāf)',
  titleArabic: 'مَسَائِلُ الْخِلَافِ',
  topic: 'Abū Ḥanīfah vs the Ṣāḥibayn, pp. 267–273',
  keywords: ['Ikhtilāf (اختلاف)', 'Ṣāḥibayn (صاحبين)', 'Walāyah (ولاية)', 'Kafāʾah (كفاءة)', 'Shahādah (شهادة)'],
  pageRef: 'pp. 267–273',
  arabic:
    'فَإِنْ تَزَوَّجَ مُسْلِمٌ ذِمِّيَّةً بِشَهَادَةِ ذِمِّيَّيْنِ جَازَ عِنْدَ أَبِي حَنِيفَةَ وَأَبِي يُوسُفَ، وَقَالَ مُحَمَّدٌ: لَا يَجُوزُ. … وَيَنْعَقِدُ نِكَاحُ الْمَرْأَةِ الْحُرَّةِ الْبَالِغَةِ الْعَاقِلَةِ بِرِضَاهَا وَإِنْ لَمْ يَعْقِدْ عَلَيْهَا وَلِيٌّ عِنْدَ أَبِي حَنِيفَةَ، وَقَالَ أَبُو يُوسُفَ وَمُحَمَّدٌ: لَا يَنْعَقِدُ إِلَّا بِوَلِيٍّ. … وَإِنْ زَالَتْ بِزِنًا فَهِيَ كَذَلِكَ عِنْدَ أَبِي حَنِيفَةَ. … وَلَا يُسْتَحْلَفُ فِي النِّكَاحِ عِنْدَ أَبِي حَنِيفَةَ، وَقَالَ أَبُو يُوسُفَ وَمُحَمَّدٌ: يُسْتَحْلَفُ فِيهِ. … وَقَالَ أَبُو حَنِيفَةَ: يَجُوزُ لِغَيْرِ الْعَصَبَاتِ مِنَ الْأَقَارِبِ التَّزْوِيجُ. … فَلِلْأَوْلِيَاءِ الِاعْتِرَاضُ عَلَيْهَا عِنْدَ أَبِي حَنِيفَةَ حَتَّى يُتِمَّ لَهَا مَهْرَ مِثْلِهَا أَوْ يُفَارِقَهَا.',
  translation:
    'If a Muslim man marries a dhimmī woman with the testimony of two dhimmī men, it is valid according to Abū Ḥanīfah and Abū Yūsuf; Muḥammad said: it is not valid. … The marriage of a free, adult, sane woman is contracted by her consent even if no guardian contracts it for her, according to Abū Ḥanīfah; Abū Yūsuf and Muḥammad said: it is not contracted except through a guardian. … And if [her virginity] was lost through zinā, she is likewise [a virgin] according to Abū Ḥanīfah. … No oath is administered in marriage according to Abū Ḥanīfah; Abū Yūsuf and Muḥammad said: an oath is administered in it. … Abū Ḥanīfah said: relatives other than the ʿaṣabah may give in marriage. … The guardians may object to her according to Abū Ḥanīfah, until he completes her peer dower or leaves her.',
  explanation: [
    {
      heading: 'How al-Qudūrī signals a dispute',
      points: [
        'عِنْدَ أَبِي حَنِيفَةَ after a ruling = this is his view, and usually at least one of his companions differs.',
        'وَقَالَ أَبُو يُوسُفَ وَمُحَمَّدٌ (the Ṣāḥibayn) introduces the opposing view.',
        'Some disputes appear only in the footnotes (Sabians, zinā virgin, the father’s dower power) — know which side each Imām is on even though the matn gives one view.',
      ],
    },
    {
      heading: 'The disputes, pp. 267–273',
      points: [
        '1. Muslim marrying a dhimmī woman with two dhimmī witnesses (p. 267): Abū Ḥanīfah & Abū Yūsuf = valid; Muḥammad = invalid (needs two Muslims).',
        '2. Sabians (ṣābiʾāt, pp. 268–269): Abū Ḥanīfah = valid (they follow a prophet and a scripture); Abū Yūsuf & Muḥammad = invalid (they worship stars without a scripture).',
        '3. Adult woman contracting without a walī (p. 269): Abū Ḥanīfah = valid; Abū Yūsuf (early) & Muḥammad = invalid without the walī’s permission.',
        '4. Virginity lost via zinā (p. 270): Abū Ḥanīfah = still ruled a virgin (silence suffices); Abū Yūsuf & Muḥammad = ruled a thayyib (speech required).',
        '5. Oath in a dispute over a virgin’s silence vs rejection (p. 270): Abū Ḥanīfah = no oath on her; Abū Yūsuf & Muḥammad = an oath is demanded.',
        '6. Non-ʿaṣabah relatives as guardians (p. 271): Abū Ḥanīfah = valid (e.g. mother, sister, maternal aunt); Muḥammad = not valid.',
        '7. Adult woman lowering her own dower (p. 272): Abū Ḥanīfah = the guardians may object; Abū Yūsuf & Muḥammad = they may not.',
        '8. Father/grandfather reducing a minor daughter’s dower or increasing a minor son’s dower (pp. 272–273): Abū Ḥanīfah = valid; Abū Yūsuf & Muḥammad (footnote 2, p. 273) = invalid beyond the normal margin.',
      ],
    },
    {
      heading: 'Memory hooks',
      points: [
        'Abū Ḥanīfah is the more lenient in every one of these except 7, where he protects the family’s standing.',
        'Muḥammad is alone only in 1 (dhimmī witnesses) — Abū Yūsuf sides with Abū Ḥanīfah there.',
        'The Sabian dispute is about facts (what Sabians believe), not about law.',
      ],
    },
  ],
  madhhab: {
    hanafi: {
      summary: 'Where the Imāms differ, the school usually follows Abū Ḥanīfah — with some notable exceptions.',
      reading:
        'The marriage without a walī is given fatwā on Abū Ḥanīfah’s view, restricted by al-Ḥasan’s narration (only to a kufʾ). On the oath, many later texts give fatwā on the Ṣāḥibayn’s view.',
      rulings: [
        'Walī: valid without a guardian if the groom is a kufʾ (fatwā).',
        'Dhimmī witnesses: valid, but the marriage cannot be proven against the Muslim by them.',
        'Zinā virgin: silence suffices unless the zinā has become known.',
        'Oath in nikāḥ claims: administered in practice (Ṣāḥibayn).',
      ],
      references: ['al-Hidāyah, Kitāb al-Nikāḥ', 'al-Lubāb fī Sharḥ al-Kitāb'],
    },
    shafii: {
      summary: 'On each of these questions the Shāfiʿīs take the stricter side.',
      rulings: [
        'Dhimmī witnesses: invalid — witnesses must be Muslim and upright.',
        'Walī: no marriage without one.',
        'Zinā: makes her a thayyib; spoken consent needed.',
        'Oath: administered in marriage claims.',
        'Dhawū al-arḥām and women: never guardians.',
        'A father may not marry off his minor daughter below her mahr al-mithl; if he does, she is owed the mahr al-mithl.',
      ],
      references: ['al-Nawawī, Minhāj al-Ṭālibīn'],
    },
    others: [
      {
        school: 'Mālikī',
        summary: 'A walī is required, and the father may compel his virgin daughter.',
        rulings: [],
      },
      {
        school: 'Ḥanbalī',
        summary: 'A walī is required; witnesses must be upright Muslims.',
        rulings: [],
      },
    ],
  },
  examPaper: [
    {
      id: 'q9-p1',
      kind: 'oral',
      prompt: 'From memory: name the disputes between Abū Ḥanīfah and his companions in pp. 267–273, and state each Imām’s position.',
      modelAnswer: [
        'Dhimmī witnesses: AḤ & AY valid; Muḥammad invalid.',
        'Sabians: AḤ valid; Ṣāḥibayn invalid.',
        'Walī: AḤ valid without; AY (early) & Muḥammad invalid.',
        'Zinā virgin: AḤ still a virgin; Ṣāḥibayn thayyib.',
        'Oath in nikāḥ: AḤ none; Ṣāḥibayn yes.',
        'Non-ʿaṣabah guardians: AḤ valid; Muḥammad not.',
        'Woman lowering her dower: AḤ guardians may object; Ṣāḥibayn not.',
        'Father lowering/raising a minor’s dower: AḤ valid; Ṣāḥibayn not beyond the normal margin.',
      ],
      criteria: [
        { id: 'c1', text: 'Dhimmī witnesses.', marks: 1 },
        { id: 'c2', text: 'Sabians.', marks: 1 },
        { id: 'c3', text: 'Walī.', marks: 1 },
        { id: 'c4', text: 'Zinā virgin.', marks: 1 },
        { id: 'c5', text: 'Oath.', marks: 1 },
        { id: 'c6', text: 'Non-ʿaṣabah guardians.', marks: 1 },
        { id: 'c7', text: 'Woman lowering her own dower.', marks: 1 },
        { id: 'c8', text: 'Father’s dower adjustment.', marks: 1 },
      ],
    },
    {
      id: 'q9-p2',
      kind: 'custom',
      label: 'Multiple choice',
      prompt:
        'Who holds that a Muslim’s marriage to a dhimmī woman with two dhimmī witnesses is NOT valid? (a) Abū Ḥanīfah (b) Abū Yūsuf (c) Muḥammad (d) all three',
      modelAnswer: ['(c) Muḥammad — Abū Ḥanīfah and Abū Yūsuf hold it valid.'],
      criteria: [{ id: 'c1', text: 'Chose (c).', marks: 1 }],
    },
    {
      id: 'q9-p3',
      kind: 'custom',
      label: 'Multiple choice',
      prompt:
        'Who holds that an oath is administered in a marriage dispute? (a) Abū Ḥanīfah alone (b) Abū Yūsuf and Muḥammad (c) Muḥammad alone (d) no one',
      modelAnswer: ['(b) the Ṣāḥibayn. Abū Ḥanīfah: no oath in nikāḥ.'],
      criteria: [{ id: 'c1', text: 'Chose (b).', marks: 1 }],
    },
    {
      id: 'q9-p4',
      kind: 'custom',
      label: 'Ikhtilāf',
      prompt:
        'Explain the dispute between Abū Ḥanīfah and the Ṣāḥibayn over a woman whose virginity was lost through zinā, with the reasoning of each side.',
      modelAnswer: [
        'Abū Ḥanīfah: she is still ruled a virgin, so silence suffices. People know her as a virgin; requiring speech would expose a sin the Sharīʿah wants concealed. If it became known (ḥadd, repetition), she must speak.',
        'Abū Yūsuf & Muḥammad: she is a thayyib — the word refers to one who has had intercourse, and that is now true of her; she must speak.',
      ],
      criteria: [
        { id: 'c1', text: 'Abū Ḥanīfah’s position and reason (concealment).', marks: 3 },
        { id: 'c2', text: 'Exception when the zinā is known.', marks: 1 },
        { id: 'c3', text: 'Ṣāḥibayn’s position and reason.', marks: 2 },
      ],
    },
    {
      id: 'q9-p5',
      kind: 'custom',
      label: 'Scenario',
      prompt:
        'An orphan girl has no ʿaṣabah relatives; her mother marries her off as a minor to a suitable man. Is the marriage valid? Does she have an option at puberty?',
      modelAnswer: [
        'Valid according to Abū Ḥanīfah: relatives other than the ʿaṣabah may give in marriage when there is no ʿaṣabah. Muḥammad: not valid.',
        'Since the mother is not the father or grandfather, the girl has the option of puberty.',
      ],
      criteria: [
        { id: 'c1', text: 'Abū Ḥanīfah: valid.', marks: 2 },
        { id: 'c2', text: 'Muḥammad: not valid.', marks: 1 },
        { id: 'c3', text: 'Option of puberty applies.', marks: 2 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'q9-t1',
      chunks: [
        { id: 'a', arabic: 'جَازَ', english: 'it is valid' },
        { id: 'b', arabic: 'عِنْدَ أَبِي حَنِيفَةَ وَأَبِي يُوسُفَ', english: 'according to Abū Ḥanīfah and Abū Yūsuf' },
        { id: 'c', arabic: 'وَقَالَ', english: 'said' },
        { id: 'd', arabic: 'مُحَمَّدٌ', english: 'and Muḥammad' },
      ],
      englishOrder: ['a', 'b', 'd', 'c'],
      decoys: ['it is disliked', 'Zufar'],
      note: 'قَالَ precedes its subject in Arabic; English: “and Muḥammad said”.',
    },
    {
      id: 'q9-t2',
      chunks: [
        { id: 'a', arabic: 'وَقَالَ', english: 'said' },
        { id: 'b', arabic: 'أَبُو يُوسُفَ وَمُحَمَّدٌ', english: 'Abū Yūsuf and Muḥammad' },
        { id: 'c', arabic: 'يُسْتَحْلَفُ', english: 'an oath is administered' },
        { id: 'd', arabic: 'فِيهِ', english: 'in it' },
      ],
      englishOrder: ['b', 'a', 'c', 'd'],
      decoys: ['it is annulled', 'Abū Ḥanīfah'],
      note: 'Verb–subject in Arabic; English puts the two names first.',
    },
    {
      id: 'q9-t3',
      chunks: [
        { id: 'a', arabic: 'يَجُوزُ', english: 'may' },
        { id: 'b', arabic: 'لِغَيْرِ الْعَصَبَاتِ مِنَ الْأَقَارِبِ', english: 'Relatives other than the ʿaṣabah' },
        { id: 'c', arabic: 'التَّزْوِيجُ', english: 'give in marriage' },
      ],
      englishOrder: ['b', 'a', 'c'],
      decoys: ['may not', 'the judge'],
      note: '“Giving in marriage is permitted for X” becomes “X may give in marriage”.',
    },
  ],
};

/* ----------------------------- Export ----------------------------------- */

export const QUDURI_ENTRIES: Entry[] = [entry1, entry2, entry3, entry4, entry5, entry6, entry7, entry8, entry9];
