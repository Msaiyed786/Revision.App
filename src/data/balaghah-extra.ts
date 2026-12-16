/* ==========================================================================
   Durūs al-Balāghah — key terms and practice questions
   --------------------------------------------------------------------------
   Syllabus: the Muqaddimah (faṣāḥah and balāghah) to al-Bāb al-Thānī fī
   al-Dhikr wa al-Ḥadhf. Generated from the Durūs al-Balāghah study app
   (chapters I–IV) by a one-off converter: the matn and its translation,
   the companion's explanations and charts as text, and its Q&A.
   Page numbers are those of the study app's edition.
   Ids are stable: entries `balaghah-{n}`, prompts `b{n}-p{k}`.
   ========================================================================== */

import type { ExamPrompt } from './schema';
import type { GlossaryGroup } from './glossary';

export const BALAGHAH_GLOSSARY: GlossaryGroup[] = [
  {
    "heading": "Muqaddimah · Faṣāḥah & Balāghah",
    "terms": [
      {
        "term": "Faṣāḥah",
        "arabic": "الفصاحة",
        "meaning": "lexically, clarity and manifestness; technically a description of the word, speech and the speaker",
        "keyword": "Faṣāḥah (الفصاحة)"
      },
      {
        "term": "Tanāfur al-ḥurūf",
        "arabic": "تنافر الحروف",
        "meaning": "mutual repulsion of the letters: a quality in the word that makes it heavy on the tongue and hard to pronounce",
        "keyword": "Tanāfur al-ḥurūf (تنافر الحروف)"
      },
      {
        "term": "Mukhālafat al-qiyās",
        "arabic": "مخالفة القياس",
        "meaning": "contravention of the rule: the word’s not following the morphological norm",
        "keyword": "Mukhālafat al-qiyās (مخالفة القياس)"
      },
      {
        "term": "Gharābah",
        "arabic": "الغرابة",
        "meaning": "strangeness: the word’s not being clear in meaning",
        "keyword": "Gharābah (الغرابة)"
      },
      {
        "term": "Tanāfur al-kalimāt",
        "arabic": "تنافر الكلمات",
        "meaning": "mutual repulsion of the words: a quality in speech that makes it heavy on the tongue and hard to pronounce",
        "keyword": "Tanāfur al-kalimāt (تنافر الكلمات)"
      },
      {
        "term": "Ḍaʿf al-taʾlīf",
        "arabic": "ضعف التأليف",
        "meaning": "weakness of composition: speech’s not following the well-known grammatical rule",
        "keyword": "Ḍaʿf al-taʾlīf (ضعف التأليف)"
      },
      {
        "term": "Taʿqīd",
        "arabic": "التعقيد",
        "meaning": "complexity: speech’s being obscure in indicating the intended meaning",
        "keyword": "Taʿqīd (التعقيد)"
      },
      {
        "term": "Taʿqīd lafẓī",
        "arabic": "تعقيداً لفظيًّا",
        "meaning": "verbal complexity, from putting first, putting later or separating",
        "keyword": "Taʿqīd lafẓī (تعقيداً لفظيًّا)"
      },
      {
        "term": "Taʿqīd maʿnawī",
        "arabic": "تعقيداً معنويًّا",
        "meaning": "semantic complexity, from figures of speech and metonymies whose intended sense is not understood",
        "keyword": "Taʿqīd maʿnawī (تعقيداً معنويًّا)"
      },
      {
        "term": "Malakah",
        "arabic": "ملكة",
        "meaning": "a settled faculty: a quality of the soul rooted through repetition",
        "keyword": "Malakah (ملكة)"
      },
      {
        "term": "Balāghah",
        "arabic": "البلاغة",
        "meaning": "lexically, arriving and reaching the end; technically a description of speech and the speaker",
        "keyword": "Balāghah (البلاغة)"
      },
      {
        "term": "Ḥāl / Maqām",
        "arabic": "الحال / المقام",
        "meaning": "the situation or occasion: the matter that leads the speaker to bring his expression in a particular form",
        "keyword": "Ḥāl / Maqām (الحال / المقام)"
      },
      {
        "term": "Muqtaḍā / al-Iʿtibār al-munāsib",
        "arabic": "المقتضى / الاعتبار المناسب",
        "meaning": "the requirement or appropriate consideration: the particular form in which the expression is brought",
        "keyword": "Muqtaḍā / al-Iʿtibār al-munāsib (المقتضى / الاعتبار المناسب)"
      },
      {
        "term": "Iṭnāb",
        "arabic": "الإطناب",
        "meaning": "expansiveness, called for e.g. by praise",
        "keyword": "Iṭnāb (الإطناب)"
      },
      {
        "term": "Ījāz",
        "arabic": "الإيجاز",
        "meaning": "concision, called for e.g. by the addressee’s intelligence",
        "keyword": "Ījāz (الإيجاز)"
      },
      {
        "term": "Dhawq",
        "arabic": "الذوق",
        "meaning": "taste: a faculty of the soul by which the subtleties of speech are perceived",
        "keyword": "Dhawq (الذوق)"
      }
    ]
  },
  {
    "heading": "ʿIlm al-Maʿānī",
    "terms": [
      {
        "term": "ʿIlm al-Maʿānī",
        "arabic": "علم المعاني",
        "meaning": "the Science of Meanings: the science by which the states of the Arabic utterance are known, through which it conforms to what the situation requires",
        "keyword": "ʿIlm al-Maʿānī (علم المعاني)"
      },
      {
        "term": "Muqtaḍā al-ḥāl",
        "arabic": "مقتضى الحال",
        "meaning": "what the situation requires",
        "keyword": "Muqtaḍā al-ḥāl (مقتضى الحال)"
      },
      {
        "term": "Muqtaḍayāt al-aḥwāl",
        "arabic": "مقتضيات الأحوال",
        "meaning": "the requirements of the situations: the particular forms in which speech is cast",
        "keyword": "Muqtaḍayāt al-aḥwāl (مقتضيات الأحوال)"
      },
      {
        "term": "Mabnī lil-majhūl / lil-maʿlūm",
        "arabic": "مبنيّ للمجهول / مبنيّ للمعلوم",
        "meaning": "a verb built for the passive / for the active voice",
        "keyword": "Mabnī lil-majhūl / lil-maʿlūm (مبنيّ للمجهول / مبنيّ للمعلوم)"
      }
    ]
  },
  {
    "heading": "al-Khabar wa al-Inshāʾ",
    "terms": [
      {
        "term": "Khabar",
        "arabic": "الخبر",
        "meaning": "Speech of which it can rightly be said that its speaker is truthful or lying in it.",
        "keyword": "Khabar (الخبر)"
      },
      {
        "term": "Inshāʾ",
        "arabic": "الإنشاء",
        "meaning": "Speech of which that cannot rightly be said of its speaker.",
        "keyword": "Inshāʾ (الإنشاء)"
      },
      {
        "term": "Ṣidq / kidhb al-khabar",
        "arabic": "صدق الخبر / كذبه",
        "meaning": "Truth of a statement is its matching reality; falsehood is its not matching reality.",
        "keyword": "Ṣidq / kidhb al-khabar (صدق الخبر / كذبه)"
      },
      {
        "term": "Musnad ilayh",
        "arabic": "مسنداً إليه",
        "meaning": "The first pillar of every sentence, the thing judged about: the subject, its substitute, and the mubtadaʾ that has a khabar.",
        "keyword": "Musnad ilayh (مسنداً إليه)"
      },
      {
        "term": "Musnad",
        "arabic": "مسنداً",
        "meaning": "The second pillar, the thing judged with: such as the verb, and the mubtadaʾ that is satisfied with the noun it puts in the nominative.",
        "keyword": "Musnad (مسنداً)"
      },
      {
        "term": "Fāʾidat al-khabar",
        "arabic": "فائدة الخبر",
        "meaning": "The judgement the sentence contains, when the statement is made to inform the listener of it.",
        "keyword": "Fāʾidat al-khabar (فائدة الخبر)"
      },
      {
        "term": "Lāzim al-fāʾidah",
        "arabic": "لازم الفائدة",
        "meaning": "That the speaker knows the judgement, when the statement is made to show this.",
        "keyword": "Lāzim al-fāʾidah (لازم الفائدة)"
      },
      {
        "term": "Ibtidāʾī",
        "arabic": "ابتدائيًّا",
        "meaning": "A statement free of emphasis, given to a listener whose mind is empty of the judgement.",
        "keyword": "Ibtidāʾī (ابتدائيًّا)"
      },
      {
        "term": "Ṭalabī",
        "arabic": "طلبيًّا",
        "meaning": "A statement given one emphasis, to a listener who is unsure and seeks to know.",
        "keyword": "Ṭalabī (طلبيًّا)"
      },
      {
        "term": "Inkārī",
        "arabic": "إنكاريًّا",
        "meaning": "A statement emphasised with one emphasis or more, according to the degree of the listener’s denial.",
        "keyword": "Inkārī (إنكاريًّا)"
      },
      {
        "term": "Ṭalabī (inshāʾ)",
        "arabic": "الطلبيّ",
        "meaning": "Inshāʾ that calls for something sought that is not yet obtained at the time of asking.",
        "keyword": "Ṭalabī (inshāʾ) (الطلبيّ)"
      },
      {
        "term": "Ghayr ṭalabī",
        "arabic": "غير الطلبيّ",
        "meaning": "Inshāʾ that is not of that kind, such as exclamation, oaths and contract formulas.",
        "keyword": "Ghayr ṭalabī (غير الطلبيّ)"
      },
      {
        "term": "Amr",
        "arabic": "الأمر",
        "meaning": "Seeking an action from a position of superiority.",
        "keyword": "Amr (الأمر)"
      },
      {
        "term": "Nahy",
        "arabic": "النهي",
        "meaning": "Seeking that an action be refrained from, from a position of superiority.",
        "keyword": "Nahy (النهي)"
      },
      {
        "term": "Istifhām",
        "arabic": "الاستفهام",
        "meaning": "Seeking knowledge of something.",
        "keyword": "Istifhām (الاستفهام)"
      },
      {
        "term": "Taṣawwur",
        "arabic": "التصوّر",
        "meaning": "Perceiving a single item.",
        "keyword": "Taṣawwur (التصوّر)"
      },
      {
        "term": "Taṣdīq",
        "arabic": "التصديق",
        "meaning": "Perceiving the relation (nisbah).",
        "keyword": "Taṣdīq (التصديق)"
      },
      {
        "term": "Muʿādil",
        "arabic": "معادل",
        "meaning": "The counterpart mentioned after «am» in a question about taṣawwur.",
        "keyword": "Muʿādil (معادل)"
      },
      {
        "term": "Muttaṣilah / munqaṭiʿah",
        "arabic": "متّصلة / منقطعة",
        "meaning": "«Am» joined to the hamzah of taṣawwur with a counterpart, versus «am» meaning «bal».",
        "keyword": "Muttaṣilah / munqaṭiʿah (متّصلة / منقطعة)"
      },
      {
        "term": "Hal basīṭah",
        "arabic": "بسيطةً",
        "meaning": "«Hal» asking about the existence of a thing in itself.",
        "keyword": "Hal basīṭah (بسيطةً)"
      },
      {
        "term": "Hal murakkabah",
        "arabic": "مركبةً",
        "meaning": "«Hal» asking about the existence of something for something.",
        "keyword": "Hal murakkabah (مركبةً)"
      },
      {
        "term": "Tamannī",
        "arabic": "التمنّي",
        "meaning": "Seeking something beloved whose attainment is not hoped for, being impossible or far from happening.",
        "keyword": "Tamannī (التمنّي)"
      },
      {
        "term": "Tarajjī",
        "arabic": "ترجّياً",
        "meaning": "Awaiting something whose attainment is expected; expressed with «ʿasā» or «laʿalla».",
        "keyword": "Tarajjī (ترجّياً)"
      },
      {
        "term": "Nidāʾ",
        "arabic": "النداء",
        "meaning": "Seeking someone’s turning towards one, with a particle standing in place of «adʿū».",
        "keyword": "Nidāʾ (النداء)"
      }
    ]
  },
  {
    "heading": "al-Dhikr wa al-Ḥadhf",
    "terms": [
      {
        "term": "Dhikr",
        "arabic": "الذكر",
        "meaning": "Mention: stating a word in the speech",
        "keyword": "Dhikr (الذكر)"
      },
      {
        "term": "Ḥadhf",
        "arabic": "الحذف",
        "meaning": "Omission: leaving out a word that is known from the rest of the speech",
        "keyword": "Ḥadhf (الحذف)"
      },
      {
        "term": "Dāʿī (pl. dawāʿī)",
        "arabic": "دواعي",
        "meaning": "Motive: the reason for leaving a basic rule",
        "keyword": "Dāʿī (pl. dawāʿī) (دواعي)"
      },
      {
        "term": "Qarīna",
        "arabic": "القرينة",
        "meaning": "Contextual indicator pointing to the omitted word",
        "keyword": "Qarīna (القرينة)"
      },
      {
        "term": "Taqrīr",
        "arabic": "التقرير",
        "meaning": "Establishing the meaning firmly in the listener’s mind",
        "keyword": "Taqrīr (التقرير)"
      },
      {
        "term": "Īḍāḥ",
        "arabic": "الإيضاح",
        "meaning": "Clarification; uncovering the meaning",
        "keyword": "Īḍāḥ (الإيضاح)"
      },
      {
        "term": "Taʿrīḍ",
        "arabic": "التعريض",
        "meaning": "Hinting (here, at the listener’s dullness)",
        "keyword": "Taʿrīḍ (التعريض)"
      },
      {
        "term": "Tasjīl",
        "arabic": "التسجيل",
        "meaning": "Putting on record against the listener so he cannot deny",
        "keyword": "Tasjīl (التسجيل)"
      },
      {
        "term": "Taʿmīm bi-ikhtiṣār",
        "arabic": "التعميم باختصار",
        "meaning": "Generalising with brevity by omitting the object",
        "keyword": "Taʿmīm bi-ikhtiṣār (التعميم باختصار)"
      },
      {
        "term": "Tanzīl al-mutaʿaddī manzilat al-lāzim",
        "arabic": "تنزيل المتعدّي منزلة اللازم",
        "meaning": "Treating a transitive verb as intransitive",
        "keyword": "Tanzīl al-mutaʿaddī manzilat al-lāzim (تنزيل المتعدّي منزلة اللازم)"
      },
      {
        "term": "Nāʾib al-fāʿil",
        "arabic": "نائب الفاعل",
        "meaning": "Deputy of the doer (subject of a passive verb)",
        "keyword": "Nāʾib al-fāʿil (نائب الفاعل)"
      }
    ]
  }
];

/** The study app's Paper One questions that fall within the syllabus (chapters I–IV), with model answers. */
export const BALAGHAH_PAPER: ExamPrompt[] = [
  {
    "id": "p1q1",
    "kind": "custom",
    "label": "Multiple choice",
    "prompt": "الهعخع is the book's example of: (a) gharābah (b) tanāfur al-ḥurūf (c) mukhālafat al-qiyās (d) ḍaʿf al-taʾlīf",
    "modelAnswer": [
      "(b) tanāfur al-ḥurūf"
    ],
    "criteria": [
      {
        "id": "c1",
        "text": "Chose (b).",
        "marks": 1
      }
    ]
  },
  {
    "id": "p1q2",
    "kind": "custom",
    "label": "Multiple choice",
    "prompt": "مَوْدَدَةٍ is a fault because it goes against the rule of: (a) idghām (b) the plural of paucity (c) word order (d) the pronoun",
    "modelAnswer": [
      "(a) idghām"
    ],
    "criteria": [
      {
        "id": "c1",
        "text": "Chose (a).",
        "marks": 1
      }
    ]
  },
  {
    "id": "p1q3",
    "kind": "custom",
    "label": "Multiple choice",
    "prompt": "Which of these is described by faṣāḥah but never by balāghah? (a) speech (b) the speaker (c) the single word (d) the situation",
    "modelAnswer": [
      "(c) the single word"
    ],
    "criteria": [
      {
        "id": "c1",
        "text": "Chose (c).",
        "marks": 1
      }
    ]
  },
  {
    "id": "p1q4",
    "kind": "custom",
    "label": "Multiple choice",
    "prompt": "According to the book, mutual repulsion (tanāfur) is known by: (a) taste (dhawq) (b) ṣarf (c) naḥw (d) al-bayān",
    "modelAnswer": [
      "(a) taste (dhawq)"
    ],
    "criteria": [
      {
        "id": "c1",
        "text": "Chose (a).",
        "marks": 1
      }
    ]
  },
  {
    "id": "p1q5",
    "kind": "custom",
    "label": "Multiple choice",
    "prompt": "A statement given to a listener who denies it, with several emphasisers, is called: (a) ibtidāʾī (b) ṭalabī (c) inkārī (d) inshāʾī",
    "modelAnswer": [
      "(c) inkārī"
    ],
    "criteria": [
      {
        "id": "c1",
        "text": "Chose (c).",
        "marks": 1
      }
    ]
  },
  {
    "id": "p1q6",
    "kind": "custom",
    "label": "Multiple choice",
    "prompt": "The command in ﴿كُونُوا حِجَارَةً أَوْ حَدِيداً﴾ has left its original meaning for: (a) permission (b) humiliation (ihānah) (c) giving a choice (d) honouring",
    "modelAnswer": [
      "(b) humiliation (ihānah)"
    ],
    "criteria": [
      {
        "id": "c1",
        "text": "Chose (b).",
        "marks": 1
      }
    ]
  },
  {
    "id": "p1q7",
    "kind": "custom",
    "label": "Multiple choice",
    "prompt": "The question in ﴿هَلْ جَزَاءُ الإِحْسَانِ إِلاَّ الإِحْسَانُ﴾ is used for: (a) negation (nafy) (b) command (c) wonder (d) threat",
    "modelAnswer": [
      "(a) negation (nafy)"
    ],
    "criteria": [
      {
        "id": "c1",
        "text": "Chose (a).",
        "marks": 1
      }
    ]
  },
  {
    "id": "p1q8",
    "kind": "custom",
    "label": "Multiple choice",
    "prompt": "In ﴿خَالِقُ كُلِّ شَيْءٍ﴾ the subject is omitted to draw attention to: (a) the listener's dullness (b) the omitted one being specified (c) the metre (d) hiding the matter",
    "modelAnswer": [
      "(b) the omitted one being specified"
    ],
    "criteria": [
      {
        "id": "c1",
        "text": "Chose (b).",
        "marks": 1
      }
    ]
  },
  {
    "id": "p1q11",
    "kind": "custom",
    "label": "Long answer",
    "prompt": "[5 marks] Define the faṣāḥah of speech. Name and define its three faults, with one example of each from the book.",
    "modelAnswer": [
      "Its freedom from mutual repulsion of the words together, weakness of composition and complexity, together with the faṣāḥah of its words. Tanāfur al-kalimāt: heavy on the tongue when said together, e.g. وَلَيْسَ قُرْبَ قَبْرِ حَرْبٍ قَبْرُ. Ḍaʿf al-taʾlīf: against a well-known rule of grammar, e.g. جَزَى بَنُوْهُ أَبَا الْغِيْلاَنِ (a pronoun before its referent in wording and rank). Taʿqīd: obscure in showing its meaning, either verbal (word order, e.g. al-Mutanabbī's جَفَخَتْ line) or semantic (figures used unusually, e.g. نشر الملك ألسنته). (Ch. I)"
    ],
    "criteria": [
      {
        "id": "c1",
        "text": "Definitions as in the book.",
        "marks": 3
      },
      {
        "id": "c2",
        "text": "The book’s examples given.",
        "marks": 2
      }
    ]
  },
  {
    "id": "p1q12",
    "kind": "custom",
    "label": "Long answer",
    "prompt": "[5 marks] Define the balāghah of speech. Explain ḥāl and muqtaḍā with the book's example. Why is every balīgh sentence faṣīḥ, but not the reverse?",
    "modelAnswer": [
      "Its conformity to what the situation requires, together with its faṣāḥah. The ḥāl (also maqām) is what leads the speaker to a particular form; the muqtaḍā (also al-iʿtibār al-munāsib) is that form. Praise is a ḥāl calling for iṭnāb; the listener's intelligence is a ḥāl calling for ījāz. Since faṣāḥah is part of the definition, every balīgh sentence is faṣīḥ; but a faṣīḥ sentence may not fit its situation. (Ch. I)"
    ],
    "criteria": [
      {
        "id": "c1",
        "text": "Definitions as in the book.",
        "marks": 3
      },
      {
        "id": "c2",
        "text": "The book’s examples given.",
        "marks": 2
      }
    ]
  },
  {
    "id": "p1q13",
    "kind": "custom",
    "label": "Long answer",
    "prompt": "[5 marks] Define khabar and inshāʾ. Explain fāʾidat al-khabar and lāzim al-fāʾidah with the book's examples.",
    "modelAnswer": [
      "Khabar: speech of which it is valid to say its speaker is truthful or lying, e.g. سافر محمّد. Inshāʾ: speech of which that is not valid, e.g. سافر يامحمّد. Fāʾidat al-khabar: informing the listener of the judgement, e.g. حضر الأمــير; lāzim al-fāʾidah: showing that the speaker knows it, e.g. أنت حضرت أمس. (Ch. III)"
    ],
    "criteria": [
      {
        "id": "c1",
        "text": "Definitions as in the book.",
        "marks": 3
      },
      {
        "id": "c2",
        "text": "The book’s examples given.",
        "marks": 2
      }
    ]
  },
  {
    "id": "p1q14",
    "kind": "custom",
    "label": "Long answer",
    "prompt": "[5 marks] Define taṣawwur and taṣdīq. Which question words serve each? Why can one not say هل جاء صديقك أم عدوّك?",
    "modelAnswer": [
      "Taṣawwur is perceiving a single thing (answered by naming it, e.g. أعليّ مسافر أم خالد؟); taṣdīq is perceiving the relation (answered yes or no, e.g. أسافر عليّ؟). The hamzah serves both; هل is for taṣdīq only; the other question words are for taṣawwur. هل cannot take an alternative after أم, since taṣdīq has no counterpart. (Ch. III)"
    ],
    "criteria": [
      {
        "id": "c1",
        "text": "Definitions as in the book.",
        "marks": 3
      },
      {
        "id": "c2",
        "text": "The book’s examples given.",
        "marks": 2
      }
    ]
  },
  {
    "id": "p1q15",
    "kind": "custom",
    "label": "Long answer",
    "prompt": "[2 marks] What is the purpose of the statement in ﴿رَبِّ إِنِّي وَهَنَ الْعَظْمُ مِنِّي﴾?",
    "modelAnswer": [
      "Showing weakness."
    ],
    "criteria": [
      {
        "id": "c1",
        "text": "Correct answer with the reason.",
        "marks": 2
      }
    ]
  },
  {
    "id": "p1q16",
    "kind": "custom",
    "label": "Long answer",
    "prompt": "[2 marks] What does the command form mean in ﴿فَاصْبِرُوا أَوْ لاَ تَصْبِرُوا﴾?",
    "modelAnswer": [
      "Making equal (taswiyah)."
    ],
    "criteria": [
      {
        "id": "c1",
        "text": "Correct answer with the reason.",
        "marks": 2
      }
    ]
  },
  {
    "id": "p1q17",
    "kind": "custom",
    "label": "Long answer",
    "prompt": "[2 marks] What does the prohibition form mean in يَا صُبْحُ قِفْ لاَ تَطْلُعْ?",
    "modelAnswer": [
      "Wishing (tamannī)."
    ],
    "criteria": [
      {
        "id": "c1",
        "text": "Correct answer with the reason.",
        "marks": 2
      }
    ]
  },
  {
    "id": "p1q18",
    "kind": "custom",
    "label": "Long answer",
    "prompt": "[2 marks] Give the meaning of أنّى in ﴿يَا مَرْيَمُ أَنَّى لَكِ هَـٰذَا﴾.",
    "modelAnswer": [
      "\"From where\"."
    ],
    "criteria": [
      {
        "id": "c1",
        "text": "Correct answer with the reason.",
        "marks": 2
      }
    ]
  },
  {
    "id": "p1q19",
    "kind": "custom",
    "label": "Long answer",
    "prompt": "[2 marks] Why is the doer mentioned in نعم زيد هذا أقرّ بأنّ عليه كذا?",
    "modelAnswer": [
      "Putting it on record against the listener (tasjīl), so denial is impossible."
    ],
    "criteria": [
      {
        "id": "c1",
        "text": "Correct answer with the reason.",
        "marks": 2
      }
    ]
  },
  {
    "id": "p1q20",
    "kind": "custom",
    "label": "Long answer",
    "prompt": "[2 marks] What is omitted in نجوم سماء, and why?",
    "modelAnswer": [
      "The subject (\"they are\"), to exalt them, keeping them from the tongue."
    ],
    "criteria": [
      {
        "id": "c1",
        "text": "Correct answer with the reason.",
        "marks": 2
      }
    ]
  },
  {
    "id": "p1q25",
    "kind": "custom",
    "label": "Long answer",
    "prompt": "[5 marks] Explain fully how the verse ﴿وَأَنَّا لاَ نَدْرِي أَشَرٌّ أُرِيدَ بِمَن فِي الأَرْضِ أَمْ أَرَادَ بِهِمْ رَبُّهُمْ رَشَداً﴾ illustrates the definition of ʿilm al-maʿānī.",
    "modelAnswer": [
      "ʿIlm al-maʿānī studies the states of the Arabic utterance by which it fits the situation, so forms differ as situations differ. Here the two halves differ: أُرِيدَ is passive, أَرَادَ بِهِمْ رَبُّهُمْ active. The situation is reverence: good is attributed to Allah openly, evil is not. (Ch. II)"
    ],
    "criteria": [
      {
        "id": "c1",
        "text": "Definitions as in the book.",
        "marks": 3
      },
      {
        "id": "c2",
        "text": "The book’s examples given.",
        "marks": 2
      }
    ]
  }
];
