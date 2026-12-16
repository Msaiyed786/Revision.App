/* ==========================================================================
   Exam-style questions — whole-book papers
   --------------------------------------------------------------------------
   Questions in the style of the written/combined exam that draw on several
   sections at once (long answers, scenarios, multiple choice). Shown in
   Exam Prep → Exam-style Questions next to each section's own questions.

   Grades are stored like any other prompt, under the pseudo entry
   `${kitabId}~paper` (see paperEntryId), so ids here must stay stable.
   ========================================================================== */

import type { ExamPrompt } from './schema';
import { MANTIQ_PAPER } from './mantiq-extra';
import { BALAGHAH_PAPER } from './balaghah-extra';

export const paperEntryId = (kitabId: string) => `${kitabId}~paper`;

const QUDURI: ExamPrompt[] = [
  {
    id: 'bq1',
    kind: 'definitions',
    label: 'Long answer',
    prompt:
      'Define nikāḥ linguistically and legally, explaining the word «قَصْدًا» in the definition. State its pillars and the verb forms by which it is contracted, with examples.',
    modelAnswer: [
      'Lughatan: joining and uniting (al-ḍamm wa al-jamʿ).',
      'Sharʿan: «عَقْدٌ يُفِيدُ مِلْكَ الْمُتْعَةِ قَصْدًا» — a contract that purposefully gives the right of marital enjoyment.',
      '«قَصْدًا» excludes buying a bondwoman: there enjoyment follows only incidentally (ḍimnan) from owning her person.',
      'Pillars: ījāb (whichever statement comes first, from either side) and qabūl (the reply).',
      'Two past-tense verbs: «زَوَّجْتُكَ» + «قَبِلْتُ»; or a command + a past verb: «زَوِّجْنِي» + «زَوَّجْتُكَ» (the command is a tawkīl, so no further “I accept” is needed).',
    ],
    criteria: [
      { id: 'c1', text: 'Linguistic definition.', marks: 1 },
      { id: 'c2', text: 'Legal definition in Arabic or accurate English.', marks: 2 },
      { id: 'c3', text: 'Explains قَصْدًا (excludes buying a bondwoman).', marks: 2 },
      { id: 'c4', text: 'Ījāb and qabūl correctly defined.', marks: 2 },
      { id: 'c5', text: 'Both verb patterns with examples.', marks: 3 },
    ],
  },
  {
    id: 'bq2',
    kind: 'fiqh',
    label: 'Long answer',
    prompt:
      'What are the conditions of the witnesses to a nikāḥ? Is ʿadālah a condition? Explain the dispute over a Muslim man marrying a dhimmī woman before two dhimmī witnesses, with each side’s reasoning.',
    modelAnswer: [
      'Two men, or one man and two women, present together and hearing both statements, understanding it is a marriage.',
      'Each must be free, adult, sane and — for the marriage of Muslims — Muslim (these are the conditions of wilāyah).',
      'ʿAdālah is not a condition: fāsiq witnesses and one given the ḥadd for qadhf are valid, since they keep wilāyah and can bear witness (taḥammul), even if not accepted in court (adāʾ).',
      'Dhimmī witnesses: Abū Ḥanīfah & Abū Yūsuf — valid: witnessing establishes ownership over her, and dhimmīs may testify against a dhimmī woman (but cannot prove it against him if he denies).',
      'Muḥammad (and Zufar) — invalid: the witnesses must hear both statements, and they cannot testify about the Muslim’s.',
    ],
    criteria: [
      { id: 'c1', text: 'Number and gender.', marks: 2 },
      { id: 'c2', text: 'Four qualifications with the wilāyah reason.', marks: 2 },
      { id: 'c3', text: 'ʿAdālah not a condition; taḥammul vs adāʾ.', marks: 2 },
      { id: 'c4', text: 'Abū Ḥanīfah & Abū Yūsuf with reasoning.', marks: 2 },
      { id: 'c5', text: 'Muḥammad with reasoning.', marks: 2 },
    ],
  },
  {
    id: 'bq3',
    kind: 'fiqh',
    label: 'Long answer',
    prompt:
      'List the women permanently prohibited by (a) lineage, (b) affinity, and (c) fosterage. Explain when a stepdaughter becomes prohibited, and the Ḥanafī position on zinā causing prohibition.',
    modelAnswer: [
      '(a) Nasab (4:23): mothers and grandmothers, daughters and granddaughters, sisters (full and half), nieces (brother’s and sister’s daughters), paternal and maternal aunts.',
      '(b) Muṣāharah: wife’s mother (on the contract alone); stepdaughter (only once he consummated with her mother); wives of father/grandfathers; wives of sons/grandsons (not an adopted son’s).',
      'Stepdaughter: «فِي حُجُورِكُمْ» describes the usual case, it is not a condition; if he divorced the mother before consummation, he may marry her.',
      '(c) Raḍāʿah: foster mother, foster sister and every foster counterpart — «يَحْرُمُ مِنَ الرَّضَاعِ مَا يَحْرُمُ مِنَ النَّسَبِ».',
      'Zinā: for the Ḥanafīs it makes the woman’s mother and daughter unlawful to him (juzʾiyyah); the Shāfiʿīs hold that unlawful intercourse does not create ḥurmat al-muṣāharah.',
    ],
    criteria: [
      { id: 'c1', text: 'Lineage groups.', marks: 3 },
      { id: 'c2', text: 'Affinity groups.', marks: 3 },
      { id: 'c3', text: 'Stepdaughter condition (dukhūl; ḥijr not a condition).', marks: 2 },
      { id: 'c4', text: 'Fosterage with the ḥadīth.', marks: 2 },
      { id: 'c5', text: 'Zinā: Ḥanafī vs Shāfiʿī.', marks: 2 },
    ],
  },
  {
    id: 'bq4',
    kind: 'rule',
    label: 'Long answer',
    prompt:
      'State the rule on combining relatives as co-wives and al-Qudūrī’s two-way test. Apply it to (i) a woman and her paternal aunt, and (ii) a woman and her former husband’s daughter. When may a man marry his divorced wife’s sister?',
    modelAnswer: [
      'Two sisters, a woman and her aunt, or a woman and her niece may not be combined (4:23; «لَا تُنْكَحُ الْمَرْأَةُ عَلَى عَمَّتِهَا وَلَا عَلَى خَالَتِهَا»).',
      'Test: two women may not be combined if, taking EITHER of them as a man, he could not marry the other.',
      '(i) Aunt as a man = the niece’s uncle; niece as a man = the aunt’s nephew — fails both ways → prohibited.',
      '(ii) The daughter as a man = the woman’s stepson (prohibited); the woman as a man = a stranger to the girl (permitted) — fails one way only → allowed (Zufar disagreed).',
      'After a bāʾin divorce he may not marry her sister until her ʿiddah ends, as effects of the marriage remain in the ʿiddah.',
    ],
    criteria: [
      { id: 'c1', text: 'Prohibited combinations with evidence.', marks: 2 },
      { id: 'c2', text: 'The two-way test.', marks: 2 },
      { id: 'c3', text: 'Application (i).', marks: 2 },
      { id: 'c4', text: 'Application (ii) with Zufar.', marks: 2 },
      { id: 'c5', text: 'Sister during the ʿiddah.', marks: 2 },
    ],
  },
  {
    id: 'bq5',
    kind: 'comparative',
    label: 'Long answer',
    prompt:
      'May a free, adult, sane woman contract her own marriage without a walī? Give the positions of Abū Ḥanīfah, the Ṣāḥibayn and al-Shāfiʿī with evidence, and explain how the consent of a bikr and of a thayyib is shown.',
    modelAnswer: [
      'Abū Ḥanīfah (and Abū Yūsuf’s final view): valid by her own consent, virgin or not; the fatwā narration requires the groom to be a kufʾ.',
      'Evidence: she disposes of her own right like her wealth; the Qurʾān attributes nikāḥ to women (2:230, 2:232); «الْأَيِّمُ أَحَقُّ بِنَفْسِهَا مِنْ وَلِيِّهَا».',
      'Abū Yūsuf (early) & Muḥammad: not contracted without the walī’s permission.',
      'Al-Shāfiʿī: invalid without a walī — «لَا نِكَاحَ إِلَّا بِوَلِيٍّ».',
      'Bikr: silence, smiling (not mocking) or weeping without sound; she cannot be compelled. Thayyib: consent must be spoken.',
    ],
    criteria: [
      { id: 'c1', text: 'Abū Ḥanīfah’s view with kufʾ note.', marks: 2 },
      { id: 'c2', text: 'His evidence.', marks: 2 },
      { id: 'c3', text: 'Ṣāḥibayn.', marks: 2 },
      { id: 'c4', text: 'Al-Shāfiʿī with evidence.', marks: 2 },
      { id: 'c5', text: 'Bikr vs thayyib consent.', marks: 2 },
    ],
  },
  {
    id: 'bq6',
    kind: 'fiqh',
    label: 'Long answer',
    prompt:
      'Explain the guardianship of minors: who may marry them off, the option of puberty (khiyār al-bulūgh), who is disqualified from guardianship, and what happens in a cut-off absence (ghaybah munqaṭiʿah).',
    modelAnswer: [
      'Any walī may marry off a minor boy or girl, virgin or not.',
      'Father or grandfather: binding, no option at puberty (complete shafaqah). Any other walī: each has the option at puberty to stay or annul; annulment needs a judge. A virgin’s option lapses by silence once she knows.',
      'Disqualified: a slave, a minor, an insane person, and a kāfir over a Muslim (4:141).',
      'Order: the ʿaṣabah in order of inheritance; then (Abū Ḥanīfah) dhawū al-arḥām; Muḥammad disagreed.',
      'Ghaybah munqaṭiʿah: the closest walī is where caravans reach once a year → the next walī may act, so a suitable match is not lost.',
    ],
    criteria: [
      { id: 'c1', text: 'Father/grandfather vs others.', marks: 3 },
      { id: 'c2', text: 'Option of puberty and the judge.', marks: 2 },
      { id: 'c3', text: 'Four disqualified.', marks: 2 },
      { id: 'c4', text: 'Order of guardians.', marks: 1 },
      { id: 'c5', text: 'Ghaybah munqaṭiʿah.', marks: 2 },
    ],
  },
  {
    id: 'bq7',
    kind: 'fiqh',
    label: 'Long answer',
    prompt:
      'Define kafāʾah and list its criteria. Then explain the four possible outcomes for the dower (named / not named, with or without consummation), including the minimum mahr and the mutʿah.',
    modelAnswer: [
      'Kafāʾah: the groom’s suitability relative to the bride — nasab, dīn, māl (able to pay the prompt mahr and nafaqah) and ṣanāʾiʿ. If she marries a non-kufʾ, the ʿaṣabah may seek separation (tafrīq).',
      'Minimum mahr: ten dirhams; less is raised to ten.',
      'Named + consummation, valid seclusion or death → the full named mahr. Named + divorce before them → half.',
      'Not named (or “no mahr”) + consummation, seclusion or death → mahr al-mithl.',
      'Not named + divorce before them → mutʿah: three garments of her peers’ standard.',
    ],
    criteria: [
      { id: 'c1', text: 'Kafāʾah definition and effect.', marks: 2 },
      { id: 'c2', text: 'Four criteria.', marks: 2 },
      { id: 'c3', text: 'Minimum mahr.', marks: 1 },
      { id: 'c4', text: 'Named-mahr outcomes.', marks: 2 },
      { id: 'c5', text: 'Unnamed-mahr outcomes incl. mutʿah.', marks: 3 },
    ],
  },
  {
    id: 'bq8',
    kind: 'custom',
    label: 'Scenario',
    prompt:
      'Hind (adult, sane) marries Zayd for 5 dirhams without informing her father; Zayd is a suitable match but her mahr al-mithl is 500 dirhams. Zayd divorces her before consummation or seclusion. Rule on: the validity of the nikāḥ, the 5 dirhams, the father’s objection, and what she receives.',
    modelAnswer: [
      'Valid (Abū Ḥanīfah): an adult woman may contract her own nikāḥ to a kufʾ.',
      'The 5 dirhams is raised to the minimum of 10.',
      'Before the divorce, Abū Ḥanīfah gives the father the right to object until Zayd completes the mahr al-mithl or they separate; the Ṣāḥibayn give no such right.',
      'Divorce before consummation with a named mahr → half the named mahr: 5 dirhams (half of 10).',
    ],
    criteria: [
      { id: 'c1', text: 'Nikāḥ valid.', marks: 1 },
      { id: 'c2', text: 'Raised to ten.', marks: 1 },
      { id: 'c3', text: 'Father’s objection: both views.', marks: 2 },
      { id: 'c4', text: 'Half of ten = 5 dirhams.', marks: 2 },
    ],
  },
  {
    id: 'bq9',
    kind: 'custom',
    label: 'Multiple choice',
    prompt:
      'Which of these is NOT one of the disputes between Abū Ḥanīfah and the Ṣāḥibayn in the syllabus? (a) dhimmī witnesses (b) the Sabian woman (c) a master marrying his own bondwoman (d) the virgin who lost virginity through zinā',
    modelAnswer: ['(c) — a master may not marry his own bondwoman by agreement: ownership already gives what marriage would.'],
    criteria: [{ id: 'c1', text: 'Chose (c) with reason.', marks: 2 }],
  },
  {
    id: 'bq10',
    kind: 'custom',
    label: 'Multiple choice',
    prompt:
      'Which word does NOT contract a nikāḥ? (a) hibah (b) tamlīk (c) ṣadaqah (d) ijārah',
    modelAnswer: ['(d) ijārah — it gives only a temporary benefit, while nikāḥ is permanent.'],
    criteria: [{ id: 'c1', text: 'Chose (d) with reason.', marks: 2 }],
  },
];

const SHASHI: ExamPrompt[] = [
  {
    id: 'bq1',
    kind: 'rule',
    label: 'Long answer',
    prompt:
      'Explain the two ways istiʿārah operates in the rulings of the Sharīʿah. Illustrate each with al-Shāshī’s examples and explain why one is reversible and the other is not.',
    modelAnswer: [
      'ʿIllah–ḥukm: valid both ways. Buying is the ʿillah of ownership: “If I own…” (half, sell, half) → not freed; “If I buy…” → the second half is freed. Either word may mean the other — but where it lightens his liability he is not believed qaḍāʾan (tuhmah).',
      'Sabab maḥḍ–ḥukm: one way only (root for branch). «حَرَّرْتُكِ» to a wife with intention → divorce; «طَلَّقْتُكِ» to a bondwoman → not freed.',
      'Reason: ʿillah and ḥukm depend on each other; a sabab maḥḍ leads to the ruling, but the ruling does not need it.',
    ],
    criteria: [
      { id: 'c1', text: 'First way with the shirāʾ/milk example.', marks: 3 },
      { id: 'c2', text: 'Court exception (tuhmah).', marks: 1 },
      { id: 'c3', text: 'Second way with both examples.', marks: 3 },
      { id: 'c4', text: 'Reason for the difference.', marks: 2 },
    ],
  },
  {
    id: 'bq2',
    kind: 'fiqh',
    label: 'Long answer',
    prompt:
      'Why does «حَرَّرْتُكِ» with the intention of divorce give a bāʾin divorce? Answer the objection that it should be rajʿī, and compare the Shāfiʿī view of rajʿī divorce.',
    modelAnswer: [
      'Freeing removes milk al-raqabah, which removes milk al-mutʿah: it is a sabab maḥḍ for removing enjoyment.',
      'Objection: as majāz for ṭalāq it should be rajʿī like the explicit word.',
      'Answer: it is borrowed not for ṭalāq but for “what removes milk al-mutʿah”, which is only the bāʾin divorce.',
      'Ḥanafī: rajʿī does not remove milk al-mutʿah (rajʿah even by intercourse). Shāfiʿī: it does — intercourse in the ʿiddah is not allowed.',
    ],
    criteria: [
      { id: 'c1', text: 'Sabab maḥḍ chain.', marks: 2 },
      { id: 'c2', text: 'Objection stated.', marks: 1 },
      { id: 'c3', text: 'Answer: borrowed for the remover of mutʿah.', marks: 3 },
      { id: 'c4', text: 'Ḥanafī vs Shāfiʿī on rajʿī.', marks: 2 },
    ],
  },
  {
    id: 'bq3',
    kind: 'fiqh',
    label: 'Long answer',
    prompt:
      'Explain why nikāḥ is contracted with the words hibah, tamlīk and bayʿ; why no intention is needed; and the objection from imkān al-ḥaqīqah with its answer.',
    modelAnswer: [
      'These words give milk al-raqabah, which in bondwomen gives milk al-mutʿah: a sabab maḥḍ, so they may be borrowed for nikāḥ — not the reverse.',
      'No niyyah: the maḥall (a free woman cannot be gifted) fixes the majāz.',
      'Objection: for the Ṣāḥibayn majāz needs the literal meaning to be possible, but a free woman cannot be owned.',
      'Answer: possible in principle — if she apostatised, joined Dār al-Ḥarb and was captured; like touching the sky.',
      'Shāfiʿī: only nikāḥ or tazwīj; hibah marriage was particular to the Prophet ﷺ (33:50).',
    ],
    criteria: [
      { id: 'c1', text: 'Sabab maḥḍ reasoning, one-way.', marks: 3 },
      { id: 'c2', text: 'Maḥall → no niyyah.', marks: 2 },
      { id: 'c3', text: 'Objection and answer.', marks: 3 },
      { id: 'c4', text: 'Shāfiʿī view.', marks: 2 },
    ],
  },
  {
    id: 'bq4',
    kind: 'comparative',
    label: 'Long answer',
    prompt:
      'Compare al-ṣarīḥ and al-kināyah: definition, need for intention, effect in divorce, and ḥudūd — with examples of each.',
    modelAnswer: [
      'Ṣarīḥ: meaning manifest; needs no niyyah; works by ikhbār, naʿt or nidāʾ (طَلَّقْتُكِ · أَنْتِ طَالِقٌ · يَا طَالِقُ); gives a rajʿī divorce; ḥadd by explicit confession.',
      'Kināyah: meaning concealed; majāz before customary is like it; needs niyyah or dalālat al-ḥāl; baynūnah/taḥrīm words give a bāʾin divorce (no rajʿah).',
      'No ḥadd by kināyah because of shubhah: a non-explicit confession, a mute person’s gesture, or «صَدَقْتَ» to a slanderer.',
    ],
    criteria: [
      { id: 'c1', text: 'Definitions.', marks: 2 },
      { id: 'c2', text: 'Intention.', marks: 2 },
      { id: 'c3', text: 'Divorce effect with examples.', marks: 3 },
      { id: 'c4', text: 'Ḥudūd with three examples.', marks: 3 },
    ],
  },
  {
    id: 'bq5',
    kind: 'comparative',
    label: 'Long answer',
    prompt:
      'What is the Ḥanafī view of tayammum and its evidence? State al-Shāfiʿī’s two views and the six questions that follow from the difference.',
    modelAnswer: [
      'Ḥanafī: a real purity — «وَلَكِنْ يُرِيدُ لِيُطَهِّرَكُمْ» (5:6) is ṣarīḥ.',
      'Al-Shāfiʿī: (1) a purity of necessity; (2) not purity but a cover for ḥadath.',
      'Allowed for Ḥanafīs, not al-Shāfiʿī: before the time; two farḍ with one tayammum; leading those with wuḍūʾ; without fear of loss of life or limb; for ʿĪd and janāzah; with the intention of purity.',
    ],
    criteria: [
      { id: 'c1', text: 'Ḥanafī view with verse.', marks: 2 },
      { id: 'c2', text: 'Both Shāfiʿī views.', marks: 2 },
      { id: 'c3', text: 'Six questions.', marks: 6 },
    ],
  },
  {
    id: 'bq6',
    kind: 'definitions',
    label: 'Long answer',
    prompt:
      'Define ẓāhir, naṣṣ, mufassar and muḥkam, and give one example of each from the matn. Which prevails when they conflict? Illustrate with «طَلِّقِي نَفْسَكِ» — «أَبَنْتُ نَفْسِي».',
    modelAnswer: [
      'Ẓāhir: clear by the very hearing — 2:275 in trade being lawful. Naṣṣ: what the speech was brought for — 2:275 in distinguishing trade from usury.',
      'Mufassar: clarified by the speaker, no taʾwīl or takhṣīṣ — «فَسَجَدَ الْمَلَائِكَةُ كُلُّهُمْ أَجْمَعُونَ». Muḥkam: cannot be opposed at all — «إِنَّ اللَّهَ بِكُلِّ شَيْءٍ عَلِيمٌ».',
      'Order of strength: muḥkam > mufassar > naṣṣ > ẓāhir.',
      '«أَبَنْتُ نَفْسِي» is naṣṣ in ṭalāq (answering his delegation) and ẓāhir in baynūnah → naṣṣ prevails: a rajʿī divorce.',
    ],
    criteria: [
      { id: 'c1', text: 'Four definitions.', marks: 4 },
      { id: 'c2', text: 'Four examples.', marks: 2 },
      { id: 'c3', text: 'Order of precedence.', marks: 1 },
      { id: 'c4', text: 'Divorce application.', marks: 3 },
    ],
  },
  {
    id: 'bq7',
    kind: 'definitions',
    label: 'Long answer',
    prompt:
      'Name the opposite of each clear category. Define khafī, mushkil, mujmal and mutashābih, give al-Shāshī’s example of each, and state their rulings.',
    modelAnswer: [
      'Ẓāhir↔khafī, naṣṣ↔mushkil, mufassar↔mujmal, muḥkam↔mutashābih.',
      'Khafī: hidden by something extraneous — sāriq for the ṭarrār/nabbāsh; zānī for the lūṭī; fruit for grapes. Ruling: investigate (ṭalab).',
      'Mushkil: more hidden, among its likes — «لَا يَأْتَدِمُ» for meat, eggs, cheese. Ruling: ṭalab then taʾammul.',
      'Mujmal: several meanings, known only by the speaker’s bayān — «وَحَرَّمَ الرِّبَا».',
      'Mutashābih: the deepest — the muqaṭṭaʿāt. Ruling of mujmal and mutashābih: believe the meant is true until the bayān comes.',
    ],
    criteria: [
      { id: 'c1', text: 'Pairs.', marks: 2 },
      { id: 'c2', text: 'Khafī.', marks: 2 },
      { id: 'c3', text: 'Mushkil.', marks: 2 },
      { id: 'c4', text: 'Mujmal.', marks: 2 },
      { id: 'c5', text: 'Mutashābih + ruling.', marks: 2 },
    ],
  },
  {
    id: 'bq8',
    kind: 'custom',
    label: 'Scenario',
    prompt:
      'A man says to his wife in anger, during an argument about divorce, «أَنْتِ بَائِنٌ», then claims he meant nothing. Later he says to his bondwoman «طَلَّقْتُكِ», intending to free her. Rule on both, giving the uṣūl principle behind each.',
    modelAnswer: [
      'Wife: a kināyah of divorce; dalālat al-ḥāl (the divorce discussion) takes the place of niyyah, so divorce occurs and he is not believed. It is bāʾin (acts by its own meaning) — no rajʿah.',
      'Bondwoman: not freed — divorce (farʿ) may not be borrowed for freeing (aṣl); a sabab maḥḍ is borrowed one way only.',
    ],
    criteria: [
      { id: 'c1', text: 'Divorce occurs by dalālat al-ḥāl.', marks: 2 },
      { id: 'c2', text: 'Bāʾin, no rajʿah.', marks: 1 },
      { id: 'c3', text: 'Bondwoman not freed with reason.', marks: 3 },
    ],
  },
  {
    id: 'bq9',
    kind: 'custom',
    label: 'Multiple choice',
    prompt:
      '“I married Fulānah for a month” is, in the matn, an example of: (a) ẓāhir (b) naṣṣ (c) mufassar (d) muḥkam',
    modelAnswer: ['(c) mufassar — “I married” was ẓāhir in nikāḥ; “for a month” is the speaker’s explanation, making it mutʿah.'],
    criteria: [{ id: 'c1', text: 'Chose (c) with reason.', marks: 2 }],
  },
  {
    id: 'bq10',
    kind: 'custom',
    label: 'Multiple choice',
    prompt: 'For whom is imkān al-ḥaqīqah a condition of majāz? (a) Abū Ḥanīfah (b) Abū Yūsuf and Muḥammad (c) al-Shāfiʿī (d) Zufar',
    modelAnswer: ['(b) the Ṣāḥibayn — for them majāz is a successor in the ruling; for Abū Ḥanīfah it is a successor in the speech.'],
    criteria: [{ id: 'c1', text: 'Chose (b) with reason.', marks: 2 }],
  },
];

const ARBAUN: ExamPrompt[] = [
  {
    id: 'bq1',
    kind: 'comparative',
    label: 'Long answer',
    prompt:
      'Explain «إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ»: the elided word, how the Ḥanafīs and Shāfiʿīs read it, and one fiqh ruling that follows from the difference.',
    modelAnswer: [
      'إِنَّمَا restricts; the khabar is elided — a muqtaḍā supplied to make the speech sound.',
      'Ḥanafī: “the reward of deeds” — so wuḍūʾ without niyyah is valid but unrewarded; لَا عُمُومَ لِلْمُقْتَضَى.',
      'Shāfiʿī: “the validity of deeds” — so niyyah is a condition of wuḍūʾ.',
    ],
    criteria: [
      { id: 'c1', text: 'Restriction and elided khabar.', marks: 2 },
      { id: 'c2', text: 'Ḥanafī reading with principle.', marks: 2 },
      { id: 'c3', text: 'Shāfiʿī reading.', marks: 2 },
      { id: 'c4', text: 'Wuḍūʾ ruling.', marks: 2 },
    ],
  },
  {
    id: 'bq2',
    kind: 'rule',
    label: 'Long answer',
    prompt:
      'Using the ḥadīth of Muʿādh, set out the order of the sources of law. Why is ijmāʿ not mentioned, and what is meant by «أَجْتَهِدُ رَأْيِي»?',
    modelAnswer: [
      'Kitāb, then Sunnah, then ijtihād — approved by the Prophet ﷺ.',
      'Ijmāʿ is not mentioned because there was none in his lifetime; it became a proof after him.',
      '«أَجْتَهِدُ رَأْيِي وَلَا آلُو»: I will exert reasoned judgement tied to the texts (qiyās), sparing no effort — not whim.',
    ],
    criteria: [
      { id: 'c1', text: 'Order of sources.', marks: 3 },
      { id: 'c2', text: 'Why no ijmāʿ.', marks: 2 },
      { id: 'c3', text: 'Meaning of the phrase.', marks: 2 },
    ],
  },
  {
    id: 'bq3',
    kind: 'custom',
    label: 'Multiple choice',
    prompt: 'In «فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ», the man who emigrated for a woman receives: (a) the reward of hijrah (b) half the reward (c) only what he intended (d) a sin',
    modelAnswer: ['(c) — «وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى»: he gets what he aimed for, not the reward of hijrah.'],
    criteria: [{ id: 'c1', text: 'Chose (c) with reason.', marks: 2 }],
  },
  {
    id: 'bq4',
    kind: 'rule',
    label: 'Long answer',
    prompt:
      'Using Ḥadīths 3–8, set out the Ḥanafī preferred (mustaḥabb) time for each of the five prayers, with one proof for each.',
    modelAnswer: [
      'Fajr: isfār — «أَسْفِرُوا بِالْفَجْرِ فَإِنَّهُ أَعْظَمُ لِلْأَجْرِ» (Rāfiʿ ibn Khadīj).',
      'Ẓuhr: early in winter, ibrād in summer — «إِذَا اشْتَدَّ الْحَرُّ فَأَبْرِدُوا» (Abū Hurayrah); Abū Dharr’s mounds.',
      'ʿAṣr: delayed while the sun is white and clear (ʿAlī ibn Shaybān; Umm Salamah).',
      'Maghrib: early; its time lasts until the white shafaq goes (Jābir: «بَيَاضُ النَّهَارِ وَهُوَ الشَّفَقُ»).',
      'ʿIshāʾ: delayed to before a third of the night (Abū Saʿīd: «لَأَخَّرْتُ هَذِهِ الصَّلَاةَ»).',
    ],
    criteria: [
      { id: 'c1', text: 'Fajr with proof.', marks: 2 },
      { id: 'c2', text: 'Ẓuhr (summer / winter) with proof.', marks: 2 },
      { id: 'c3', text: 'ʿAṣr with proof.', marks: 2 },
      { id: 'c4', text: 'Maghrib and the shafaq.', marks: 2 },
      { id: 'c5', text: 'ʿIshāʾ with proof.', marks: 2 },
    ],
  },
  {
    id: 'bq5',
    kind: 'custom',
    label: 'Scenario',
    prompt:
      'Zayd is travelling by train from 1 pm to 7 pm. He asks a Ḥanafī teacher whether he may pray Ẓuhr and ʿAṣr together when he arrives. Advise him, with evidence, and explain how the Ḥanafīs read the reports that the Prophet ﷺ combined on journeys.',
    modelAnswer: [
      'He may not delay Ẓuhr past its time to pray it in ʿAṣr: real combining is only at ʿArafah and Muzdalifah.',
      'Abū Qatādah (Muslim): negligence is leaving a prayer until the next one’s time comes; «كِتَابًا مَوْقُوتًا» (4:103).',
      'He should pray Ẓuhr in its time on the train if he can (facing qiblah where possible, standing if able) — or use jamʿ ṣūrī: Ẓuhr at the end of its time, ʿAṣr at the start of its own.',
      'Reports of combining on journeys are read as jamʿ ṣūrī; Ibn Masʿūd saw no prayer outside its time except at Muzdalifah; ʿUmar forbade combining.',
    ],
    criteria: [
      { id: 'c1', text: 'Ruling: no real combining.', marks: 2 },
      { id: 'c2', text: 'Ḥadīth and Qurʾān evidence.', marks: 2 },
      { id: 'c3', text: 'Practical advice / jamʿ ṣūrī.', marks: 2 },
      { id: 'c4', text: 'Reading of the combining reports.', marks: 2 },
    ],
  },
  {
    id: 'bq6',
    kind: 'custom',
    label: 'Multiple choice',
    prompt: 'According to Imām Abū Ḥanīfah, the shafaq that ends the time of Maghrib is: (a) the redness (b) the whiteness after the redness (c) sunset itself (d) a third of the night',
    modelAnswer: ['(b) — Jābir’s ḥadīth: «حِينَ ذَهَبَ بَيَاضُ النَّهَارِ وَهُوَ الشَّفَقُ». The Ṣāḥibayn and the Shāfiʿīs say the redness.'],
    criteria: [{ id: 'c1', text: 'Chose (b) with reason.', marks: 2 }],
  },
  {
    id: 'bq7',
    kind: 'custom',
    label: 'Scenario',
    prompt:
      'During the second rakʿah of Ẓuhr, ʿUmar (praying alone) suddenly has a nosebleed that flows. He leaves without speaking, makes wuḍūʾ and returns. What is the Ḥanafī ruling on his wuḍūʾ and his prayer, and how would a Shāfiʿī answer differ?',
    modelAnswer: [
      'Ḥanafī: flowing blood breaks wuḍūʾ (ʿĀʾishah: «مَنْ أَصَابَهُ قَيْءٌ أَوْ رُعَافٌ … فَلْيَتَوَضَّأْ»).',
      'He may build on his prayer (binā’) because the ḥadath was involuntary and he did not speak — but starting again is better.',
      'Shāfiʿī: blood does not break wuḍūʾ, but leaving the prayer breaks it; binā’ is not allowed — he restarts.',
    ],
    criteria: [
      { id: 'c1', text: 'Wuḍūʾ broken (Ḥanafī) with proof.', marks: 2 },
      { id: 'c2', text: 'Binā’ allowed; istiʾnāf better.', marks: 2 },
      { id: 'c3', text: 'Shāfiʿī answer.', marks: 2 },
    ],
  },
  {
    id: 'bq8',
    kind: 'custom',
    label: 'Multiple choice',
    prompt: 'Wiping the back of the neck in wuḍūʾ is, for the Ḥanafīs: (a) farḍ (b) sunnah muʾakkadah (c) mustaḥabb (d) bidʿah',
    modelAnswer: ['(c) — Ibn ʿUmar’s ḥadīth is weak but not fabricated, and «الِاسْتِحْبَابُ يَثْبُتُ بِالضَّعِيفِ غَيْرِ الْمَوْضُوعِ». Wiping the throat, not the neck, is bidʿah.'],
    criteria: [{ id: 'c1', text: 'Chose (c) with reason.', marks: 2 }],
  },
  {
    id: 'bq9',
    kind: 'rule',
    label: 'Long answer',
    prompt:
      'Using Ḥadīths 16–22, describe the Ḥanafī way of beginning the prayer up to the end of the Fātiḥah — for the imām and for the follower — with a proof for each step.',
    modelAnswer: [
      'Takbīr al-taḥrīmah with the hands raised until the thumbs are level with the ears (Anas, al-Dāraquṭnī; Wāʾil).',
      'Right hand over left below the navel (Wāʾil, Ibn Abī Shaybah; ʿAlī: «السُّنَّةُ … تَحْتَ السُّرَّةِ»).',
      'Thanāʾ «سُبْحَانَكَ اللَّهُمَّ …» quietly (Anas, ʿĀʾishah; ʿUmar).',
      'Imām: taʿawwudh and basmalah quietly, then the Fātiḥah (Anas: «لَمْ أَسْمَعْ أَحَدًا مِنْهُمْ يَجْهَرُ»).',
      'Follower: silent, no recitation («فَأَنْصِتُوا»; «قِرَاءَةُ الْإِمَامِ لَهُ قِرَاءَةٌ»); all say āmīn quietly (Abū Hurayrah).',
    ],
    criteria: [
      { id: 'c1', text: 'Raising the hands.', marks: 2 },
      { id: 'c2', text: 'Placing the hands.', marks: 2 },
      { id: 'c3', text: 'Thanāʾ.', marks: 2 },
      { id: 'c4', text: 'Basmalah quietly.', marks: 2 },
      { id: 'c5', text: 'Follower silent; āmīn quietly.', marks: 2 },
    ],
  },
  {
    id: 'bq10',
    kind: 'custom',
    label: 'Scenario',
    prompt:
      'A friend praying behind you in Maghrib recites the Fātiḥah quietly while the imām recites aloud, saying a ḥadīth in al-Bukhārī requires it. Explain the Ḥanafī position to him with evidence, and answer his ḥadīth.',
    modelAnswer: [
      'Ḥanafī: the follower does not recite — «وَإِذَا قَرَأَ فَأَنْصِتُوا» (Muslim) and «مَنْ كَانَ لَهُ إِمَامٌ فَقِرَاءَةُ الْإِمَامِ لَهُ قِرَاءَةٌ».',
      'Qurʾān: «وَإِذَا قُرِئَ الْقُرْآنُ فَاسْتَمِعُوا لَهُ وَأَنْصِتُوا» (7:204).',
      'His ḥadīth «لَا صَلَاةَ لِمَنْ لَمْ يَقْرَأْ بِفَاتِحَةِ الْكِتَابِ» is for the imām and one alone: Sufyān said «لِمَنْ يُصَلِّي وَحْدَهُ», and «فَصَاعِدًا» would oblige an extra sūrah on the follower.',
      'His prayer is still valid; reciting behind the imām is makrūh taḥrīman for the Ḥanafīs (and obligatory for the Shāfiʿīs).',
    ],
    criteria: [
      { id: 'c1', text: 'Ḥanafī ḥadīth evidence.', marks: 2 },
      { id: 'c2', text: 'Qurʾānic evidence.', marks: 2 },
      { id: 'c3', text: 'Answer to «لَا صَلَاةَ».', marks: 2 },
      { id: 'c4', text: 'Ruling on his prayer.', marks: 2 },
    ],
  },
  {
    id: 'bq11',
    kind: 'custom',
    label: 'Multiple choice',
    prompt: 'According to the Ḥanafīs, the iqāmah is: (a) single, with «قَدْ قَامَتِ الصَّلَاةُ» once (b) single, with «قَدْ قَامَتِ الصَّلَاةُ» twice (c) in pairs like the adhān, with «قَدْ قَامَتِ الصَّلَاةُ» twice (d) with tarjīʿ',
    modelAnswer: ['(c) — ʿAbd Allāh ibn Zayd’s dream: «فَأَذَّنَ مَثْنَى مَثْنَى، وَأَقَامَ مَثْنَى مَثْنَى» — 17 phrases.'],
    criteria: [{ id: 'c1', text: 'Chose (c) with reason.', marks: 2 }],
  },
  {
    id: 'bq12',
    kind: 'custom',
    label: 'Multiple choice',
    prompt: 'In tayammum, the Ḥanafīs require: (a) one strike, hands to the wrists (b) one strike, arms to the elbows (c) two strikes, hands to the wrists (d) two strikes, arms to the elbows',
    modelAnswer: ['(d) — Jābir: «التَّيَمُّمُ ضَرْبَةٌ لِلْوَجْهِ، وَضَرْبَةٌ لِلذِّرَاعَيْنِ إِلَى الْمِرْفَقَيْنِ». ʿAmmār’s single strike was a demonstration.'],
    criteria: [{ id: 'c1', text: 'Chose (d) with reason.', marks: 2 }],
  },
  {
    id: 'bq13',
    kind: 'custom',
    label: 'Scenario',
    prompt:
      'Bilal makes wuḍūʾ, then touches his private part while changing. Is his wuḍūʾ still valid for ʿAṣr according to the Ḥanafīs? Explain, and state what a Shāfiʿī would say.',
    modelAnswer: [
      'Ḥanafī: his wuḍūʾ is valid — Ṭalq ibn ʿAlī: «وَهَلْ هُوَ إِلَّا بَضْعَةٌ مِنْهُ».',
      'Renewing it is better to avoid the difference; Busrah’s command is read as istiḥbāb.',
      'Shāfiʿī: if he touched with the inside of his hand without a barrier, his wuḍūʾ is broken (Busrah: «مَنْ مَسَّ ذَكَرَهُ فَلْيَتَوَضَّأْ»).',
    ],
    criteria: [
      { id: 'c1', text: 'Ḥanafī ruling with proof.', marks: 2 },
      { id: 'c2', text: 'Renewal better / Busrah answered.', marks: 2 },
      { id: 'c3', text: 'Shāfiʿī ruling with proof.', marks: 2 },
    ],
  },
  {
    id: 'bq14',
    kind: 'comparative',
    label: 'Long answer',
    prompt:
      'Set out the Ḥanafī case that the hands are raised only for the opening takbīr, using Ḥadīths 24 and 25. Give the Shāfiʿī evidence and answer it.',
    modelAnswer: [
      'Jābir ibn Samurah (Muslim): «اسْكُنُوا فِي الصَّلَاةِ» — raising inside the prayer was disapproved; not the salām-gesture ḥadīth (different words, «فِي الصَّلَاةِ», not praying with him).',
      'Ibn Masʿūd: «فَلَمْ يَرْفَعْ يَدَيْهِ إِلَّا مَرَّةً» — ḥasan (al-Tirmidhī); ʿĀṣim ibn Kulayb thiqah; ʿUmar and ʿAlī did the same.',
      'Shāfiʿī: Ibn ʿUmar (al-Bukhārī, Muslim) — raising at rukūʿ and rising.',
      'Answer: abrogated by the command to be calm; «كَانَ» does not prove permanence (Umāmah); not proven from the four caliphs.',
    ],
    criteria: [
      { id: 'c1', text: 'Jābir’s ḥadīth and its defence.', marks: 3 },
      { id: 'c2', text: 'Ibn Masʿūd and the caliphs.', marks: 3 },
      { id: 'c3', text: 'Shāfiʿī evidence.', marks: 2 },
      { id: 'c4', text: 'Answer.', marks: 2 },
    ],
  },
  {
    id: 'bq15',
    kind: 'custom',
    label: 'Multiple choice',
    prompt:
      'According to Abū Ḥanīfah, what does a follower say on rising from rukūʿ? (a) «سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ» only (b) «رَبَّنَا لَكَ الْحَمْدُ» only (c) both (d) nothing',
    modelAnswer: ['(b) — «إِذَا قَالَ الْإِمَامُ: سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ، فَقُولُوا: رَبَّنَا لَكَ الْحَمْدُ» divides the words between them (Ḥadīth 26).'],
    criteria: [{ id: 'c1', text: 'Chose (b) with reason.', marks: 2 }],
  },
  {
    id: 'bq16',
    kind: 'custom',
    label: 'Multiple choice',
    prompt:
      'How does a man sit in the final tashahhud according to the Ḥanafīs? (a) tawarruk (b) iftirāsh (c) squatting on both heels (d) either, equally',
    modelAnswer: ['(b) iftirāsh — Wāʾil: «فَرَشَ قَدَمَهُ الْيُسْرَى وَجَلَسَ عَلَيْهَا» (Ḥadīth 31); tawarruk was for an excuse.'],
    criteria: [{ id: 'c1', text: 'Chose (b) with reason.', marks: 2 }],
  },
  {
    id: 'bq17',
    kind: 'custom',
    label: 'Scenario',
    prompt:
      'Maryam prays at home and spreads her arms out in sajdah like her brother. After the second sajdah of the first rakʿah she sits briefly before standing. Advise her according to the Ḥanafī school.',
    modelAnswer: [
      'Sajdah: a woman draws herself together, stomach on the thighs (Ḥadīth 29: «فَإِنَّ الْمَرْأَةَ لَيْسَتْ فِي ذَلِكَ كَالرَّجُلِ»).',
      'Rising: stand straight up on the fronts of the feet; the sitting of rest is not sunnah (Ḥadīth 30) unless there is need.',
      'Her prayer is valid; these are matters of sunnah.',
    ],
    criteria: [
      { id: 'c1', text: 'Sajdah with proof.', marks: 2 },
      { id: 'c2', text: 'Jalsat al-istirāḥah with proof.', marks: 2 },
      { id: 'c3', text: 'Prayer valid.', marks: 2 },
    ],
  },
  {
    id: 'bq18',
    kind: 'custom',
    label: 'Scenario',
    prompt:
      'Yusuf has a bandage on his forehead and puts only his nose on the ground in sajdah. Ahmad, with no excuse, does the same. Is each one’s sajdah valid according to the Ḥanafīs?',
    modelAnswer: [
      'Forehead and nose are one limb (Muslim: «الْجَبْهَةِ وَالْأَنْفِ…» counted within seven) — Ḥadīth 28.',
      'Yusuf: valid — he has an excuse.',
      'Ahmad: valid with karāhah for Abū Ḥanīfah; not valid for the Ṣāḥibayn, whose view the fatwā follows — he should repeat it.',
    ],
    criteria: [
      { id: 'c1', text: 'One limb.', marks: 2 },
      { id: 'c2', text: 'Yusuf.', marks: 2 },
      { id: 'c3', text: 'Ahmad, both views.', marks: 2 },
    ],
  },
  {
    id: 'bq19',
    kind: 'custom',
    label: 'Scenario',
    prompt:
      'In the third rakʿah of ʿAṣr, Bilal cannot remember whether he has prayed two or three rakʿahs. It often happens to him, but this time he has no stronger feeling either way. What should he do according to the Ḥanafīs, and how does he perform sajdat al-sahw?',
    modelAnswer: [
      'Since it happens often he acts on taḥarrī; with no preponderant view he builds on the lesser number (two) and completes.',
      'He sits after what may be the third (in case it is the last) to avoid leaving a farḍ sitting.',
      'Sajdat al-sahw after the tashahhud: one salām to the right, two sajdahs, tashahhud, ṣalawāt, salām (Ḥadīth 33).',
    ],
    criteria: [
      { id: 'c1', text: 'Taḥarrī / lesser number.', marks: 2 },
      { id: 'c2', text: 'Sitting precaution.', marks: 2 },
      { id: 'c3', text: 'Method after salām.', marks: 2 },
    ],
  },
  {
    id: 'bq20',
    kind: 'custom',
    label: 'Multiple choice',
    prompt:
      'According to the Ḥanafīs, sajdat al-sahw is performed: (a) before the salām (b) after one salām (c) before for a deficiency, after for an addition (d) only in farḍ prayers',
    modelAnswer: ['(b) — «ثُمَّ لِيُسَلِّمْ ثُمَّ يَسْجُدُ سَجْدَتَيْنِ» and «لِكُلِّ سَهْوٍ سَجْدَتَانِ بَعْدَ مَا يُسَلِّمُ» (Ḥadīth 33). (c) is the Mālikī view.'],
    criteria: [{ id: 'c1', text: 'Chose (b) with reason.', marks: 2 }],
  },
  {
    id: 'bq21',
    kind: 'custom',
    label: 'Multiple choice',
    prompt:
      'Who is most entitled to lead the prayer according to the Ḥanafīs, all else being equal? (a) the oldest (b) the best reciter (c) the most knowledgeable in the rulings of prayer (d) the most pious',
    modelAnswer: ['(c) — then the best reciter, then the most pious, then the oldest. The Ḥanbalīs put the best reciter first.'],
    criteria: [{ id: 'c1', text: 'Chose (c) with reason.', marks: 2 }],
  },
  {
    id: 'bq22',
    kind: 'comparative',
    label: 'Long answer',
    prompt:
      'Using Ḥadīths 34, 35 and 38, discuss duʿāʾ and dhikr after the obligatory prayers: their ruling, raising the hands, and saying dhikr aloud.',
    modelAnswer: [
      'Duʿāʾ after the farḍ prayers is mustaḥabb — «وَدُبُرَ الصَّلَوَاتِ الْمَكْتُوبَاتِ» (al-Tirmidhī, ḥasan).',
      'Raising the hands: Ḥadīth 35 (weak, for faḍāʾil) and the general sunnah of raising the hands in duʿāʾ.',
      'Dhikr aloud: Ibn ʿAbbās knew the prayer ended by the takbīr (agreed upon); permissible if it disturbs no one and is free of show; al-Shāfiʿī read it as teaching.',
      'Keep it short before a sunnah prayer.',
    ],
    criteria: [
      { id: 'c1', text: 'Duʿāʾ ruling with proof.', marks: 3 },
      { id: 'c2', text: 'Raising the hands.', marks: 2 },
      { id: 'c3', text: 'Dhikr aloud and conditions.', marks: 3 },
      { id: 'c4', text: 'Short before sunnah.', marks: 2 },
    ],
  },
];

export const BOOK_QUESTIONS: Record<string, ExamPrompt[]> = {
  quduri: QUDURI,
  shashi: SHASHI,
  arbaun: ARBAUN,
  mantiq: MANTIQ_PAPER,
  balaghah: BALAGHAH_PAPER,
};
