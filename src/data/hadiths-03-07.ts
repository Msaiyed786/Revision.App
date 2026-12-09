/* ==========================================================================
   al-Arbaʿūn al-Ḥanafiyyah — Ḥadīths 3–7 (prayer times)
   Same shape as Ḥadīths 1–2 in ./hadiths.ts; listed there in the export.
   Source: Arbaʿūn Ḥanafiyyah (Koṭalwī), English translation, with notes.
   ========================================================================== */

import type { Hadith } from './hadiths';

const SAW = 'صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ';

export const hadith3: Hadith = {
  id: 3,
  number: 3,
  slug: 'h3',
  title: 'Praying Fajr in the light (isfār)',
  titleArabic: 'أَسْفِرُوا بِالْفَجْرِ',
  topic: 'Prayer times — Fajr',
  keywords: ['Isfār (إسفار)', 'Taghlīs (تغليس)', 'Fajr (فجر)', 'Awqāt al-Ṣalāh (أوقات الصلاة)'],
  arabic: `عَنْ رَافِعِ بْنِ خَدِيجٍ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: سَمِعْتُ رَسُولَ اللَّهِ ${SAW} يَقُولُ: «أَسْفِرُوا بِالْفَجْرِ، فَإِنَّهُ أَعْظَمُ لِلْأَجْرِ»`,
  translation:
    'Rāfiʿ ibn Khadīj (may Allah be pleased with him) said: I heard the Messenger of Allah ﷺ say, “Pray Fajr when the light of dawn has spread (isfār), for it is greater in reward.”',
  narratorAndSource: {
    narratorArabic: 'رَافِعُ بْنُ خَدِيجٍ',
    narratorEnglish: 'Rāfiʿ ibn Khadīj',
    sourceArabic: 'رَوَاهُ التِّرْمِذِيُّ وَقَالَ: حَسَنٌ صَحِيحٌ، وَأَبُو دَاوُدَ وَالدَّارِمِيُّ',
    sourceEnglish: 'al-Tirmidhī (who called it ḥasan ṣaḥīḥ), Abū Dāwūd and al-Dārimī',
    grading: 'Ḥasan ṣaḥīḥ according to al-Tirmidhī. A qawlī (verbal) ḥadīth — a command from the Prophet ﷺ.',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'The Prophet ﷺ commands that Fajr be prayed in isfār — after the darkness has lifted and the light of dawn has spread — and gives the reason: it is greater in reward.',
        '«أَعْظَمُ لِلْأَجْرِ» is a comparative: praying in the dark (ghalas) is valid and rewarded, but isfār carries more reward.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'أَسْفِرُوا — from أَسْفَرَ الصُّبْحُ, “the morning became bright”. Isfār is the opposite of taghlīs (praying in ghalas, the darkness at the end of the night).',
        'Some (the Shāfiʿīs) read isfār as “make sure dawn has appeared”. The Ḥanafī reply: before dawn appears Fajr is not valid at all, so one cannot say it is “greater in reward” — a comparison needs two valid options.',
        'The narration in al-Nasāʾī, «مَا أَسْفَرْتُمْ بِالصُّبْحِ فَإِنَّهُ أَعْظَمُ لِلْأَجْرِ» — “the more you delay into the light, the greater the reward” — explains the meaning; al-Zaylaʿī called it ṣaḥīḥ.',
      ],
    },
    {
      heading: 'Supporting evidence (from the notes)',
      points: [
        'Definition of isfār (Shaykh ʿAbd al-Ḥaqq, Ashiʿʿat al-Lamaʿāt): begin so that one can recite 40–60, up to 100 verses with tartīl, and still have time to repeat the prayer with the same recitation before sunrise if a fault in one’s purity is found.',
        'Ibn Masʿūd (al-Bukhārī and Muslim): “I never saw the Prophet ﷺ pray a prayer outside its time except two: he combined Maghrib and ʿIshāʾ at Muzdalifah, and prayed Fajr before its time” — Muslim adds “in the dark”. Al-Nawawī: “before its usual time”, since praying before the time is invalid by consensus. So his normal habit was isfār.',
        'To Bilāl: «نَوِّرْ بِصَلَاةِ الصُّبْحِ حَتَّى يُبْصِرَ الْقَوْمُ مَوَاقِعَ نَبْلِهِمْ مِنَ الْإِسْفَارِ» — “Lighten the morning prayer until people can see where their arrows fall” (Abū Dāwūd al-Ṭayālisī, Ibn Abī Shaybah, Isḥāq, al-Ṭabarānī).',
        'Ibrāhīm al-Nakhaʿī (al-Ṭaḥāwī, sound chain): «مَا اجْتَمَعَ أَصْحَابُ مُحَمَّدٍ ﷺ عَلَى شَيْءٍ مَا اجْتَمَعُوا عَلَى التَّنْوِيرِ» — the Companions agreed on nothing as they agreed on praying Fajr in the light.',
        'Practice of the Companions: Abū Bakr recited Āl ʿImrān in Fajr until they said the sun was about to rise; ʿUmar likewise (both al-Bayhaqī); ʿAlī told his muʾadhdhin «أَسْفِرْ أَسْفِرْ»; Ibn Masʿūd prayed Fajr in isfār (al-Ṭaḥāwī, al-Ṭabarānī).',
      ],
    },
    {
      heading: 'The objection and its answers',
      points: [
        'Objection: narrations say the Prophet ﷺ prayed Fajr in ghalas and the women went home unrecognised because of the dark.',
        'Answers: (1) the darkness was inside the masjid, not the courtyard; (2) ghalas was occasionally to show it is permissible; (3) the actions (fiʿlī reports) conflict, so they drop and the verbal command (qawlī) stands unopposed; (4) when a statement and an action conflict, the statement takes precedence.',
        'Practical reasons: ghalas reduces the congregation and burdens people (both disliked), while isfār increases the congregation, and sitting in the masjid until sunrise (mustaḥabb) is easier.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Isfār in Fajr is mustaḥabb for men in every season — the position of Imām Abū Ḥanīfah and his companions.',
    reading:
      'The command «أَسْفِرُوا» with the reason «أَعْظَمُ لِلْأَجْرِ» shows preference, not obligation: ghalas is valid, isfār is better. Isfār cannot mean “until dawn is certain”, because a prayer before dawn has no reward at all.',
    rulings: [
      'Start Fajr in isfār, leaving enough time to repeat it with sunnah recitation before sunrise if needed.',
      'Delaying it to just before sunrise is permissible without dislike (Ashiʿʿat al-Lamaʿāt); the issue is preference.',
      'Exception: at Muzdalifah on the Day of Naḥr Fajr is prayed in ghalas, as Ibn Masʿūd reported.',
      'The rule of preference: a qawlī ḥadīth is given precedence over conflicting fiʿlī reports.',
    ],
    references: ['al-Hidāyah, Bāb al-Mawāqīt', 'Ashiʿʿat al-Lamaʿāt', 'Sharḥ Maʿānī al-Āthār (al-Ṭaḥāwī)', 'Āthār al-Sunan'],
  },
  shafiiRuling: {
    summary: 'Taghlīs — praying at the beginning of the time, in the dark — is better.',
    reading:
      'Isfār in the ḥadīth means “make certain that dawn has broken” (tabayyun al-fajr). Their proof is ʿĀʾishah’s report (al-Bukhārī and Muslim) that the believing women prayed Fajr with the Prophet ﷺ and went home wrapped in their sheets, unrecognised because of the dark, and the general virtue of praying at the start of the time.',
    rulings: ['Praying Fajr at the start of its time is sunnah; delaying to isfār has no extra merit.'],
    references: ['al-Nawawī, al-Majmūʿ', 'al-Shāfiʿī, al-Umm'],
  },
  otherMadhhabs: [
    {
      school: 'Mālikī',
      summary: 'Taghlīs is better, as with the Shāfiʿīs.',
      rulings: ['Relies on the practice of the people of Madinah and ʿĀʾishah’s ḥadīth of the women.'],
    },
    {
      school: 'Ḥanbalī',
      summary: 'Taghlīs is better in the well-known view.',
      rulings: ['A report from Aḥmad: follow the congregation — if they come late, isfār is better.'],
    },
  ],
  examPaper: [
    {
      id: 'h3-p1',
      kind: 'narration',
      prompt: 'Name the narrator of this ḥadīth and its sources, and state its grading.',
      modelAnswer: [
        'Narrator: Rāfiʿ ibn Khadīj.',
        'Sources: al-Tirmidhī, Abū Dāwūd and al-Dārimī.',
        'Grading: al-Tirmidhī said ḥasan ṣaḥīḥ.',
        'It is a qawlī (verbal) ḥadīth — a direct command.',
      ],
      criteria: [
        { id: 'c1', text: 'Narrator: Rāfiʿ ibn Khadīj.', marks: 1 },
        { id: 'c2', text: 'Sources: al-Tirmidhī, Abū Dāwūd, al-Dārimī.', marks: 1 },
        { id: 'c3', text: 'Ḥasan ṣaḥīḥ (al-Tirmidhī).', marks: 1 },
        { id: 'c4', text: 'Identified as a qawlī ḥadīth.', marks: 1 },
      ],
    },
    {
      id: 'h3-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: ['“I heard the Messenger of Allah ﷺ say: Pray Fajr when the light of dawn has spread, for it is greater in reward.”'],
      criteria: [
        { id: 'c1', text: 'سَمِعْتُ … يَقُولُ: “I heard … say”.', marks: 2 },
        { id: 'c2', text: 'أَسْفِرُوا بِالْفَجْرِ: pray Fajr in the light / when it is bright (not “at dawn’s first appearance”).', marks: 3 },
        { id: 'c3', text: 'فَإِنَّهُ: “for it is” — giving the reason.', marks: 2 },
        { id: 'c4', text: 'أَعْظَمُ لِلْأَجْرِ as a comparative: “greater in reward”.', marks: 3 },
      ],
    },
    {
      id: 'h3-p3',
      kind: 'fiqh',
      prompt: 'Extract the rulings on the time of Fajr from this ḥadīth, and define isfār as the Ḥanafī scholars do.',
      modelAnswer: [
        'Isfār in Fajr is mustaḥabb; ghalas is valid but less rewarded.',
        'Definition: begin so that 40–60 (up to 100) verses can be recited with tartīl, with time to repeat the prayer before sunrise if a fault in purity is found.',
        'Delaying to just before sunrise is permissible without dislike.',
        'Exception: Fajr at Muzdalifah on the Day of Naḥr is prayed in ghalas.',
      ],
      criteria: [
        { id: 'c1', text: 'Isfār mustaḥabb; ghalas valid.', marks: 3 },
        { id: 'c2', text: 'Definition of isfār (recitation and time to repeat).', marks: 3 },
        { id: 'c3', text: 'Delay to before sunrise permitted.', marks: 2 },
        { id: 'c4', text: 'Muzdalifah exception.', marks: 2 },
      ],
    },
    {
      id: 'h3-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī and Shāfiʿī positions on isfār and taghlīs in Fajr, and answer the objection from the ḥadīth of the women returning in the dark.',
      modelAnswer: [
        'Ḥanafī: isfār is better — the command «أَسْفِرُوا» and «أَعْظَمُ لِلْأَجْرِ», the Bilāl narration, Ibn Masʿūd’s report, and al-Nakhaʿī: the Companions agreed on tanwīr.',
        'Shāfiʿī: taghlīs is better; isfār means making sure dawn has broken.',
        'Reply: before dawn the prayer is invalid, so “greater in reward” makes no sense on their reading.',
        'The women’s ḥadīth: the dark was inside the masjid; or ghalas showed permissibility; conflicting fiʿlī reports drop and the qawlī command remains; statement takes precedence over action.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī position with at least two proofs.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī position and their reading of isfār.', marks: 4 },
        { id: 'c3', text: 'Refutation: no reward before dawn.', marks: 3 },
        { id: 'c4', text: 'Answer to the women’s ḥadīth (qawl over fiʿl, or masjid darkness).', marks: 4 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h3-t1',
      chunks: [
        { id: 'a', arabic: 'سَمِعْتُ', english: 'I heard' },
        { id: 'b', arabic: 'رَسُولَ اللَّهِ ﷺ', english: 'the Messenger of Allah ﷺ' },
        { id: 'c', arabic: 'يَقُولُ', english: 'say' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['narrate', 'they heard'],
      note: 'يَقُولُ after سَمِعْتُ is a ḥāl: “I heard him say”.',
    },
    {
      id: 'h3-t2',
      chunks: [
        { id: 'a', arabic: 'أَسْفِرُوا', english: 'Wait for the light' },
        { id: 'b', arabic: 'بِالْفَجْرِ', english: 'with Fajr' },
      ],
      englishOrder: ['a', 'b'],
      decoys: ['Hasten', 'in the darkness'],
      note: 'Isfār is praying once the dawn light has spread — the opposite of taghlīs.',
    },
    {
      id: 'h3-t3',
      chunks: [
        { id: 'a', arabic: 'فَإِنَّهُ', english: 'for it is' },
        { id: 'b', arabic: 'أَعْظَمُ', english: 'greater' },
        { id: 'c', arabic: 'لِلْأَجْرِ', english: 'in reward' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['more valid', 'the only'],
      note: 'أَعْظَمُ is a comparative (ism al-tafḍīl): both times carry reward, isfār more.',
    },
    {
      id: 'h3-t4',
      chunks: [
        { id: 'a', arabic: 'وَصَلَّى', english: 'and he prayed' },
        { id: 'b', arabic: 'الْفَجْرَ', english: 'Fajr' },
        { id: 'c', arabic: 'قَبْلَ', english: 'before' },
        { id: 'd', arabic: 'مِيقَاتِهَا', english: 'its (usual) time' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['after', 'at its first moment'],
      note: 'From Ibn Masʿūd’s report about Muzdalifah. Al-Nawawī: “before its usual time”, since praying before the time is invalid.',
    },
  ],
};

export const hadith4: Hadith = {
  id: 4,
  number: 4,
  slug: 'h4',
  title: 'The sunnah time of Ẓuhr — “let it cool”',
  titleArabic: 'أَبْرِدْ … حَتَّى سَاوَى الظِّلُّ التُّلُولَ',
  topic: 'Prayer times — end of Ẓuhr',
  keywords: ['Ibrād (إبراد)', 'Ẓuhr (ظهر)', 'Mithlayn (مثلين)', 'Naskh (نسخ)', 'Awqāt al-Ṣalāh (أوقات الصلاة)'],
  arabic: `عَنْ أَبِي ذَرٍّ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: كُنَّا مَعَ النَّبِيِّ ${SAW}، فَأَرَادَ الْمُؤَذِّنُ أَنْ يُؤَذِّنَ، فَقَالَ لَهُ: «أَبْرِدْ»، ثُمَّ أَرَادَ أَنْ يُؤَذِّنَ، فَقَالَ لَهُ: «أَبْرِدْ»، ثُمَّ أَرَادَ أَنْ يُؤَذِّنَ، فَقَالَ لَهُ: «أَبْرِدْ»، حَتَّى سَاوَى الظِّلُّ التُّلُولَ، فَقَالَ النَّبِيُّ ${SAW}: «إِنَّ شِدَّةَ الْحَرِّ مِنْ فَيْحِ جَهَنَّمَ»`,
  translation:
    'Abū Dharr (may Allah be pleased with him) said: We were with the Prophet ﷺ [on a journey]. The muʾadhdhin wanted to call the adhān, and he said to him, “Let it cool.” Then he wanted to call the adhān, and he said to him, “Let it cool.” Then he wanted to call the adhān, and he said to him, “Let it cool” — until the shadow became equal to the mounds. Then the Prophet ﷺ said, “The intensity of the heat is from the raging of Hell.”',
  narratorAndSource: {
    narratorArabic: 'أَبُو ذَرٍّ الْغِفَارِيُّ',
    narratorEnglish: 'Abū Dharr al-Ghifārī',
    sourceArabic: 'رَوَاهُ الْبُخَارِيُّ',
    sourceEnglish: 'al-Bukhārī',
    grading: 'Ṣaḥīḥ (al-Bukhārī).',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'On a journey the Prophet ﷺ three times stopped the muʾadhdhin from calling the Ẓuhr adhān, telling him to wait for the heat to break, until the shadow of the mounds equalled them.',
        'He gave the reason: the intensity of the heat is from the raging (fayḥ) of Hell.',
      ],
    },
    {
      heading: 'How it proves Ẓuhr lasts beyond one mithl',
      points: [
        'Mounds (tulūl) are low, spread-out heaps of sand or earth; their shadow appears only late. By the time a mound’s shadow equals it, the shadow of an upright object has gone past one mithl (its own length).',
        'The adhān was called at that point, and there is a gap between adhān and prayer — so Ẓuhr was prayed after one mithl. Hence the time of Ẓuhr remains after one mithl, until two (mithlayn).',
      ],
    },
    {
      heading: 'Supporting evidence (from the notes)',
      points: [
        'Ibn ʿUmar (al-Bukhārī): the parable of the People of the Book — the Jews worked until midday, the Christians until ʿAṣr, the Muslims from ʿAṣr to sunset for double pay; the earlier ones said, “We did more work (أَكْثَرُ عَمَلًا) and received less.” This only works if the time of ʿAṣr is shorter than Ẓuhr’s — i.e. ʿAṣr starts after two mithls.',
        'Abū Hurayrah (Muwaṭṭaʾ): «صَلِّ الظُّهْرَ إِذَا كَانَ ظِلُّكَ مِثْلَكَ، وَالْعَصْرَ إِذَا كَانَ ظِلُّكَ مِثْلَيْكَ» — “Pray Ẓuhr when your shadow is your length, and ʿAṣr when it is twice your length.”',
        'The ḥadīth of Jibrīl leading the prayer: on the second day he prayed Ẓuhr at the time he had prayed ʿAṣr on the first (one mithl) — so Ẓuhr is still valid at one mithl.',
        'Buraydah: on the second day «أَبْرِدْ بِالظُّهْرِ، فَأَبْرَدَ بِهَا فَأَنْعَمَ أَنْ يُبْرِدَ بِهَا» — he delayed it a great deal, which fits only after one mithl.',
      ],
    },
    {
      heading: 'Answering the ḥadīth of Jibrīl',
      points: [
        'In Jibrīl’s ḥadīth ʿAṣr was prayed at one mithl on the first day. Reply: on the time of ʿAṣr that ḥadīth is abrogated (mansūkh). Abū Dharr’s ḥadīth is later and Jibrīl’s is certainly earlier; they cannot be reconciled, so the earlier is taken as abrogated (Ibn al-Humām, Fatḥ al-Qadīr).',
        'Saying the time after one mithl is shared by Ẓuhr and ʿAṣr goes against consensus. Some report it from Mālik, but his correct view is that Ẓuhr ends at one mithl (al-Shaʿrānī, Raḥmat al-Ummah).',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Imām Abū Ḥanīfah: the time of Ẓuhr lasts until the shadow of a thing is twice its length (mithlayn), excluding the shadow at zawāl.',
    reading:
      'The adhān in this ḥadīth was given after one mithl, so Ẓuhr had not ended at one mithl. Badāʾiʿ calls this the correct view, and al-Muḥīṭ and al-Yanābīʿ say «هُوَ الصَّحِيحُ».',
    rulings: [
      'Ẓuhr begins at zawāl and ends when every object’s shadow is twice its length, besides the fayʾ al-zawāl (the shadow present at midday).',
      'ʿAṣr begins after two mithls.',
      'Abū Yūsuf and Muḥammad (and a report from Abū Ḥanīfah) hold that Ẓuhr ends at one mithl; for caution, pray Ẓuhr before one mithl and ʿAṣr after two.',
      'In summer, delaying Ẓuhr until the heat breaks (ibrād) is mustaḥabb — see Ḥadīth 5.',
    ],
    references: ['al-Hidāyah, Bāb al-Mawāqīt', 'Fatḥ al-Qadīr (Ibn al-Humām)', 'Badāʾiʿ al-Ṣanāʾiʿ'],
  },
  shafiiRuling: {
    summary: 'Ẓuhr ends when a thing’s shadow equals its length (one mithl, plus the zawāl shadow); ʿAṣr begins immediately.',
    reading:
      'The ḥadīth of Jibrīl sets the limits: ʿAṣr was prayed at one mithl. Ibrād in this ḥadīth delays Ẓuhr within its time, not past one mithl.',
    rulings: ['There is no gap and no shared time between Ẓuhr and ʿAṣr.'],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    {
      school: 'Mālikī',
      summary: 'Ẓuhr ends at one mithl.',
      rulings: ['Some report a short shared time (ishtirāk) between Ẓuhr and ʿAṣr from Mālik; al-Shaʿrānī says his correct view is that Ẓuhr ends at one mithl.'],
    },
    {
      school: 'Ḥanbalī',
      summary: 'Ẓuhr ends at one mithl, as with the Shāfiʿīs and the two companions of Abū Ḥanīfah.',
      rulings: [],
    },
  ],
  examPaper: [
    {
      id: 'h4-p1',
      kind: 'narration',
      prompt: 'Name the narrator of this ḥadīth and its source.',
      modelAnswer: ['Narrator: Abū Dharr al-Ghifārī.', 'Source: al-Bukhārī.', 'Grading: ṣaḥīḥ.', 'Context: on a journey, with the muʾadhdhin (Bilāl).'],
      criteria: [
        { id: 'c1', text: 'Narrator: Abū Dharr.', marks: 1 },
        { id: 'c2', text: 'Source: al-Bukhārī.', marks: 1 },
        { id: 'c3', text: 'Ṣaḥīḥ.', marks: 1 },
        { id: 'c4', text: 'Context: on a journey.', marks: 1 },
      ],
    },
    {
      id: 'h4-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: [
        '“We were with the Prophet ﷺ and the muʾadhdhin wanted to call the adhān. He said to him, ‘Let it cool.’ Then he wanted to call the adhān and he said, ‘Let it cool,’ [a third time] until the shadow became equal to the mounds. Then the Prophet ﷺ said, ‘The intensity of the heat is from the raging of Hell.’”',
      ],
      criteria: [
        { id: 'c1', text: 'أَبْرِدْ: “let it cool / wait for the cool”.', marks: 2 },
        { id: 'c2', text: 'حَتَّى سَاوَى الظِّلُّ التُّلُولَ: “until the shadow equalled the mounds”.', marks: 3 },
        { id: 'c3', text: 'Repetition kept (three times).', marks: 2 },
        { id: 'c4', text: 'مِنْ فَيْحِ جَهَنَّمَ: “from the raging / blast of Hell”.', marks: 3 },
      ],
    },
    {
      id: 'h4-p3',
      kind: 'fiqh',
      prompt: 'Explain how this ḥadīth shows that the time of Ẓuhr lasts beyond one mithl, and give two supporting proofs.',
      modelAnswer: [
        'Mounds are spread out, so their shadow equals them only after upright objects have passed one mithl.',
        'The adhān came at that point and the prayer after it — so Ẓuhr was prayed after one mithl.',
        'Ibn ʿUmar’s parable: the People of the Book said they worked more, so ʿAṣr must be shorter than Ẓuhr.',
        'Abū Hurayrah in the Muwaṭṭaʾ: Ẓuhr at one mithl, ʿAṣr at two.',
      ],
      criteria: [
        { id: 'c1', text: 'Mounds’ shadow argument.', marks: 3 },
        { id: 'c2', text: 'Gap between adhān and prayer.', marks: 2 },
        { id: 'c3', text: 'Parable of the People of the Book.', marks: 3 },
        { id: 'c4', text: 'Abū Hurayrah (Muwaṭṭaʾ) or Buraydah.', marks: 2 },
      ],
    },
    {
      id: 'h4-p4',
      kind: 'comparative',
      prompt: 'State Abū Ḥanīfah’s position on the end of Ẓuhr, compare it with the Shāfiʿī position, and answer the ḥadīth of Jibrīl.',
      modelAnswer: [
        'Abū Ḥanīfah: Ẓuhr lasts until two mithls; ʿAṣr then begins. Badāʾiʿ: correct; al-Muḥīṭ: «هُوَ الصَّحِيحُ».',
        'Shāfiʿī (and the Ṣāḥibayn): Ẓuhr ends at one mithl, based on the ḥadīth of Jibrīl.',
        'Reply: Jibrīl’s ḥadīth is earlier and Abū Dharr’s later; they cannot be reconciled, so Jibrīl’s is abrogated on ʿAṣr (Ibn al-Humām).',
        'A time shared by Ẓuhr and ʿAṣr after one mithl is against consensus.',
      ],
      criteria: [
        { id: 'c1', text: 'Abū Ḥanīfah: two mithls.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī / Ṣāḥibayn: one mithl.', marks: 4 },
        { id: 'c3', text: 'Naskh of Jibrīl’s ḥadīth (earlier vs later).', marks: 4 },
        { id: 'c4', text: 'No shared time — against consensus.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h4-t1',
      chunks: [
        { id: 'a', arabic: 'فَأَرَادَ', english: 'wanted' },
        { id: 'b', arabic: 'الْمُؤَذِّنُ', english: 'The muʾadhdhin' },
        { id: 'c', arabic: 'أَنْ يُؤَذِّنَ', english: 'to call the adhān' },
      ],
      englishOrder: ['b', 'a', 'c'],
      decoys: ['the imām', 'to pray'],
      note: 'Verb before subject in Arabic; English puts the muʾadhdhin first.',
    },
    {
      id: 'h4-t2',
      chunks: [
        { id: 'a', arabic: 'حَتَّى', english: 'until' },
        { id: 'b', arabic: 'سَاوَى', english: 'became equal to' },
        { id: 'c', arabic: 'الظِّلُّ', english: 'the shadow' },
        { id: 'd', arabic: 'التُّلُولَ', english: 'the mounds' },
      ],
      englishOrder: ['a', 'c', 'b', 'd'],
      decoys: ['the walls', 'disappeared'],
      note: 'الظِّلُّ is the fāʿil (after the verb), التُّلُولَ the mafʿūl.',
    },
    {
      id: 'h4-t3',
      chunks: [
        { id: 'a', arabic: 'إِنَّ', english: 'Indeed' },
        { id: 'b', arabic: 'شِدَّةَ الْحَرِّ', english: 'the intensity of the heat' },
        { id: 'c', arabic: 'مِنْ فَيْحِ', english: 'is from the raging' },
        { id: 'd', arabic: 'جَهَنَّمَ', english: 'of Hell' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['of the sun', 'the light of the sun'],
      note: 'فَيْح is the spreading blast of heat.',
    },
    {
      id: 'h4-t4',
      chunks: [
        { id: 'a', arabic: 'صَلِّ', english: 'Pray' },
        { id: 'b', arabic: 'الظُّهْرَ', english: 'Ẓuhr' },
        { id: 'c', arabic: 'إِذَا', english: 'when' },
        { id: 'd', arabic: 'كَانَ ظِلُّكَ', english: 'your shadow is' },
        { id: 'e', arabic: 'مِثْلَكَ', english: 'your own length' },
      ],
      englishOrder: ['a', 'b', 'c', 'd', 'e'],
      decoys: ['twice your length', 'ʿAṣr'],
      note: 'From Abū Hurayrah in the Muwaṭṭaʾ — he then says ʿAṣr when it is twice (مِثْلَيْكَ).',
    },
  ],
};

export const hadith5: Hadith = {
  id: 5,
  number: 5,
  slug: 'h5',
  title: 'Cooling Ẓuhr in the heat',
  titleArabic: 'إِذَا اشْتَدَّ الْحَرُّ فَأَبْرِدُوا بِالصَّلَاةِ',
  topic: 'Prayer times — Ẓuhr in summer',
  keywords: ['Ibrād (إبراد)', 'Ẓuhr (ظهر)', 'Jumuʿah (جمعة)', 'Awqāt al-Ṣalāh (أوقات الصلاة)'],
  arabic: `عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ ${SAW}: «إِذَا اشْتَدَّ الْحَرُّ فَأَبْرِدُوا بِالصَّلَاةِ، فَإِنَّ شِدَّةَ الْحَرِّ مِنْ فَيْحِ جَهَنَّمَ»`,
  translation:
    'Abū Hurayrah (may Allah be pleased with him) said: the Messenger of Allah ﷺ said, “When the heat is intense, delay the prayer until it is cooler, for the intensity of the heat is from the raging of Hell.”',
  narratorAndSource: {
    narratorArabic: 'أَبُو هُرَيْرَةَ',
    narratorEnglish: 'Abū Hurayrah',
    sourceArabic: 'مُتَّفَقٌ عَلَيْهِ',
    sourceEnglish: 'Agreed upon — al-Bukhārī and Muslim',
    grading: 'Ṣaḥīḥ. Al-Bukhārī also narrates it from Abū Saʿīd al-Khudrī, marfūʿ, naming Ẓuhr explicitly: «أَبْرِدُوا بِالظُّهْرِ».',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'In intense heat the Ẓuhr prayer is delayed until the heat breaks (ibrād), so people can pray with presence of heart and without hardship.',
        '“The prayer” here is Ẓuhr — the narration of Abū Saʿīd names it.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'أَبْرِدُوا — “enter the cool (of the day)”; بِالصَّلَاةِ — “with the prayer”, i.e. delay it into the cooler time.',
        'إِذَا اشْتَدَّ الْحَرُّ — a condition: the ruling applies to the hot season.',
        'فَيْحُ جَهَنَّمَ — the spreading blast of Hell’s heat; this is taken literally by many scholars (Hell was permitted two breaths, one in winter and one in summer).',
      ],
    },
    {
      heading: 'Study notes',
      points: [
        'The limit of ibrād is explained by Ḥadīth 4: Ẓuhr in summer is prayed after one mithl. Praying Ẓuhr in summer before one mithl goes against this ḥadīth.',
        'Jumuʿah follows Ẓuhr: later in summer and early in winter is mustaḥabb (as stated in the notes). Anas (al-Bukhārī): «كَانَ إِذَا اشْتَدَّ الْبَرْدُ بَكَّرَ بِالصَّلَاةِ، وَإِذَا اشْتَدَّ الْحَرُّ أَبْرَدَ بِالصَّلَاةِ».',
        'This is the position of Abū Ḥanīfah and most of the Companions.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Delaying Ẓuhr in summer (ibrād) is mustaḥabb; in winter it is prayed early (taʿjīl).',
    reading:
      'The command «فَأَبْرِدُوا» is for preference (istiḥbāb), qualified by «إِذَا اشْتَدَّ الْحَرُّ». Ḥadīth 4 shows how far: until after one mithl.',
    rulings: [
      'Summer: Ẓuhr is delayed until the heat breaks — after one mithl, within its time.',
      'Winter: Ẓuhr is prayed early.',
      'The ruling applies generally — at home or travelling, alone or in congregation.',
      'Jumuʿah takes the same ruling: later in summer, earlier in winter.',
    ],
    references: ['al-Hidāyah, Bāb al-Mawāqīt', 'Nūr al-Īḍāḥ — al-awqāt al-mustaḥabbah'],
  },
  shafiiRuling: {
    summary: 'Ibrād is sunnah only with conditions; otherwise praying at the start of the time is better.',
    reading: 'The command is a concession (rukhṣah) to remove hardship, so it applies only where the hardship exists.',
    rulings: [
      'Conditions: intense heat, a hot country, and a congregation in the masjid whose members come from a distance.',
      'Someone praying alone, or a congregation near the masjid, prays Ẓuhr early.',
      'No ibrād for Jumuʿah: it is prayed at the start of its time.',
    ],
    references: ['al-Nawawī, al-Majmūʿ', 'al-Nawawī, Sharḥ Ṣaḥīḥ Muslim'],
  },
  otherMadhhabs: [
    {
      school: 'Mālikī',
      summary: 'Delaying Ẓuhr for a congregation is recommended; more so in intense heat.',
      rulings: [],
    },
    {
      school: 'Ḥanbalī',
      summary: 'Ibrād in intense heat is recommended; otherwise early is better.',
      rulings: ['No ibrād for Jumuʿah.'],
    },
  ],
  examPaper: [
    {
      id: 'h5-p1',
      kind: 'narration',
      prompt: 'Name the narrator of this ḥadīth and its source, and mention the supporting narration that names the prayer.',
      modelAnswer: [
        'Narrator: Abū Hurayrah.',
        'Source: مُتَّفَقٌ عَلَيْهِ — al-Bukhārī and Muslim.',
        'Ṣaḥīḥ.',
        'Abū Saʿīd al-Khudrī (al-Bukhārī) names Ẓuhr: «أَبْرِدُوا بِالظُّهْرِ».',
      ],
      criteria: [
        { id: 'c1', text: 'Narrator: Abū Hurayrah.', marks: 1 },
        { id: 'c2', text: 'Muttafaq ʿalayh.', marks: 1 },
        { id: 'c3', text: 'Ṣaḥīḥ.', marks: 1 },
        { id: 'c4', text: 'Abū Saʿīd’s narration naming Ẓuhr.', marks: 1 },
      ],
    },
    {
      id: 'h5-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: ['“When the heat is intense, delay the prayer until it is cooler, for the intensity of the heat is from the raging of Hell.”'],
      criteria: [
        { id: 'c1', text: 'إِذَا اشْتَدَّ الْحَرُّ: “when the heat is intense”.', marks: 2 },
        { id: 'c2', text: 'فَأَبْرِدُوا بِالصَّلَاةِ: delay the prayer into the cool.', marks: 3 },
        { id: 'c3', text: 'فَإِنَّ: giving the reason (“for”).', marks: 2 },
        { id: 'c4', text: 'مِنْ فَيْحِ جَهَنَّمَ: “from the raging of Hell”.', marks: 3 },
      ],
    },
    {
      id: 'h5-p3',
      kind: 'fiqh',
      prompt: 'Extract the rulings on the time of Ẓuhr and Jumuʿah in summer and winter from this ḥadīth.',
      modelAnswer: [
        'Ẓuhr in summer: ibrād is mustaḥabb.',
        'Limit of ibrād: after one mithl (from Ḥadīth 4) — praying before one mithl in summer goes against the ḥadīth.',
        'Ẓuhr in winter: pray early.',
        'Jumuʿah: later in summer, earlier in winter (Anas, al-Bukhārī).',
      ],
      criteria: [
        { id: 'c1', text: 'Ibrād mustaḥabb in summer.', marks: 3 },
        { id: 'c2', text: 'Limit: after one mithl.', marks: 3 },
        { id: 'c3', text: 'Early in winter.', marks: 2 },
        { id: 'c4', text: 'Jumuʿah ruling.', marks: 2 },
      ],
    },
    {
      id: 'h5-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī and Shāfiʿī positions on ibrād for Ẓuhr and for Jumuʿah.',
      modelAnswer: [
        'Ḥanafī: ibrād is mustaḥabb in summer generally, alone or in congregation, until after one mithl.',
        'Shāfiʿī: ibrād is a concession with conditions — intense heat, a hot country, a masjid congregation coming from afar; otherwise pray early.',
        'Jumuʿah — Ḥanafī: like Ẓuhr (later in summer). Shāfiʿī: no ibrād; pray at the start of the time.',
        'Ḥanafī evidence: the unrestricted command, Abū Saʿīd’s narration, and Anas’s report about Jumuʿah.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī general ibrād.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī conditions.', marks: 4 },
        { id: 'c3', text: 'Jumuʿah difference.', marks: 4 },
        { id: 'c4', text: 'Evidence cited.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h5-t1',
      chunks: [
        { id: 'a', arabic: 'إِذَا', english: 'When' },
        { id: 'b', arabic: 'اشْتَدَّ', english: 'is intense' },
        { id: 'c', arabic: 'الْحَرُّ', english: 'the heat' },
      ],
      englishOrder: ['a', 'c', 'b'],
      decoys: ['the cold', 'if ever'],
      note: 'Verb–subject in Arabic becomes subject–verb in English.',
    },
    {
      id: 'h5-t2',
      chunks: [
        { id: 'a', arabic: 'فَأَبْرِدُوا', english: 'then wait for the cool' },
        { id: 'b', arabic: 'بِالصَّلَاةِ', english: 'with the prayer' },
      ],
      englishOrder: ['a', 'b'],
      decoys: ['hasten', 'with the fast'],
      note: 'The فَ answers the condition. أَبْرِدُوا بِـ = take the prayer into the cooler time.',
    },
    {
      id: 'h5-t3',
      chunks: [
        { id: 'a', arabic: 'فَإِنَّ', english: 'for' },
        { id: 'b', arabic: 'شِدَّةَ الْحَرِّ', english: 'the intensity of the heat' },
        { id: 'c', arabic: 'مِنْ فَيْحِ جَهَنَّمَ', english: 'is from the raging of Hell' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['because of the sun', 'and'],
      note: 'فَإِنَّ gives the reason (taʿlīl) for the command.',
    },
    {
      id: 'h5-t4',
      chunks: [
        { id: 'a', arabic: 'كَانَ', english: 'he would' },
        { id: 'b', arabic: 'إِذَا اشْتَدَّ الْبَرْدُ', english: 'When the cold was intense' },
        { id: 'c', arabic: 'بَكَّرَ بِالصَّلَاةِ', english: 'pray early' },
      ],
      englishOrder: ['b', 'a', 'c'],
      decoys: ['delay the prayer', 'When it rained'],
      note: 'From Anas (al-Bukhārī) on Jumuʿah. كَانَ + verb = habitual past; English fronts the “when” clause.',
    },
  ],
};

export const hadith6: Hadith = {
  id: 6,
  number: 6,
  slug: 'h6',
  title: 'Delaying ʿAṣr while the sun is clear',
  titleArabic: 'يُؤَخِّرُ الْعَصْرَ مَا دَامَتِ الشَّمْسُ بَيْضَاءَ نَقِيَّةً',
  topic: 'Prayer times — ʿAṣr',
  keywords: ['Taʾkhīr al-ʿAṣr (تأخير العصر)', 'ʿAṣr (عصر)', 'Awqāt al-Ṣalāh (أوقات الصلاة)'],
  arabic: `عَنْ عَلِيِّ بْنِ شَيْبَانَ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: قَدِمْنَا عَلَى رَسُولِ اللَّهِ ${SAW} الْمَدِينَةَ، فَكَانَ يُؤَخِّرُ الْعَصْرَ مَا دَامَتِ الشَّمْسُ بَيْضَاءَ نَقِيَّةً`,
  translation:
    'ʿAlī ibn Shaybān (may Allah be pleased with him) said: We came to the Messenger of Allah ﷺ in Madinah, and he would delay ʿAṣr as long as the sun remained white and clear.',
  narratorAndSource: {
    narratorArabic: 'عَلِيُّ بْنُ شَيْبَانَ',
    narratorEnglish: 'ʿAlī ibn Shaybān',
    sourceArabic: 'رَوَاهُ أَبُو دَاوُدَ وَسَكَتَ عَنْهُ',
    sourceEnglish: 'Abū Dāwūd, who remained silent about it',
    grading: 'Abū Dāwūd was silent on it; a narration he is silent on is acceptable (ṣāliḥ) by his own stated method.',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'The Prophet’s ﷺ practice in Madinah was to delay ʿAṣr, but only while the sun stayed white and clear — not until it changed colour.',
        'This gives both the ruling (delay is mustaḥabb) and its limit (before the sun yellows / reddens, when the time becomes makrūh).',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'كَانَ يُؤَخِّرُ — كَانَ with a present verb shows a habit: “he would delay”.',
        'مَا دَامَتْ — “as long as”: مَا maṣdariyyah ẓarfiyyah with دَامَ.',
        'بَيْضَاءَ نَقِيَّةً — “white and clear”, i.e. before its light weakens and you can look at it directly.',
      ],
    },
    {
      heading: 'Supporting evidence (from the notes)',
      points: [
        'Umm Salamah (Aḥmad and al-Tirmidhī, sound chain): «كَانَ رَسُولُ اللَّهِ ﷺ أَشَدَّ تَعْجِيلًا لِلظُّهْرِ مِنْكُمْ، وَأَنْتُمْ أَشَدُّ تَعْجِيلًا لِلْعَصْرِ مِنْهُ» — he prayed Ẓuhr earlier than you, and you pray ʿAṣr earlier than him.',
        'Ibn Masʿūd used to delay ʿAṣr (ʿAbd al-Razzāq, Muṣannaf).',
        'ʿAbd al-Wāḥid ibn Nāfiʿ: an elder in the Prophet’s masjid rebuked a muʾadhdhin for calling ʿAṣr early, saying his father told him the Prophet ﷺ ordered ʿAṣr to be delayed — it was ʿAbd Allāh ibn Rāfiʿ ibn Khadīj (al-Dāraquṭnī, al-Bayhaqī).',
        'Narrations of praying ʿAṣr early do not contradict this: slaughtering, cooking and eating could still be done between an ʿAṣr prayed before the sun changes and sunset, as villagers finished such tasks quickly.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Delaying ʿAṣr is mustaḥabb in every season, as long as the sun has not changed; delaying until it changes is makrūh taḥrīman.',
    reading: 'The habitual practice («كَانَ يُؤَخِّرُ») shows the sunnah; «مَا دَامَتِ الشَّمْسُ بَيْضَاءَ نَقِيَّةً» sets the limit.',
    rulings: [
      'Pray ʿAṣr later in its time, but while the sun is still white and clear.',
      'Once the sun changes (it can be looked at without strain), praying ʿAṣr is makrūh, though that day’s ʿAṣr is still valid and must be prayed.',
      'Delay also allows more nafl prayers before ʿAṣr, since nafl after ʿAṣr is disliked.',
    ],
    references: ['al-Hidāyah, Bāb al-Mawāqīt', 'Nūr al-Īḍāḥ — al-awqāt al-makrūhah'],
  },
  shafiiRuling: {
    summary: 'Praying ʿAṣr at the start of its time (taʿjīl) is better.',
    reading:
      'They rely on Anas (al-Bukhārī and Muslim): the Prophet ﷺ prayed ʿAṣr while the sun was high and bright, and someone could go to the ʿAwālī (outlying areas) and arrive with the sun still high; and on the general virtue of praying at the start of the time.',
    rulings: ['Delaying ʿAṣr until the sun yellows is makrūh; praying it then is still adāʾ.'],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'Early ʿAṣr is better.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'Early ʿAṣr is better.', rulings: ['Delaying until the sun yellows is disliked; the “time of necessity” runs to sunset.'] },
  ],
  examPaper: [
    {
      id: 'h6-p1',
      kind: 'narration',
      prompt: 'Name the narrator of this ḥadīth and its source, and explain the significance of “Abū Dāwūd remained silent about it”.',
      modelAnswer: [
        'Narrator: ʿAlī ibn Shaybān.',
        'Source: Abū Dāwūd.',
        'Abū Dāwūd stated that what he is silent on is acceptable (ṣāliḥ).',
        'So the narration is fit to be used as evidence.',
      ],
      criteria: [
        { id: 'c1', text: 'Narrator: ʿAlī ibn Shaybān.', marks: 1 },
        { id: 'c2', text: 'Source: Abū Dāwūd.', marks: 1 },
        { id: 'c3', text: 'Silence = ṣāliḥ by his method.', marks: 1 },
        { id: 'c4', text: 'Therefore usable as evidence.', marks: 1 },
      ],
    },
    {
      id: 'h6-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: ['“We came to the Messenger of Allah ﷺ in Madinah, and he would delay ʿAṣr as long as the sun remained white and clear.”'],
      criteria: [
        { id: 'c1', text: 'قَدِمْنَا عَلَى …: “we came to …”.', marks: 2 },
        { id: 'c2', text: 'كَانَ يُؤَخِّرُ as habitual: “he would delay”.', marks: 3 },
        { id: 'c3', text: 'مَا دَامَتْ: “as long as … remained”.', marks: 2 },
        { id: 'c4', text: 'بَيْضَاءَ نَقِيَّةً: “white and clear”.', marks: 3 },
      ],
    },
    {
      id: 'h6-p3',
      kind: 'fiqh',
      prompt: 'Extract the rulings on the time of ʿAṣr from this ḥadīth.',
      modelAnswer: [
        'Delaying ʿAṣr is mustaḥabb (the Prophet’s habit).',
        'Limit: while the sun is white and clear.',
        'After the sun changes it is makrūh, though still valid that day.',
        'Supported by Umm Salamah, Ibn Masʿūd and ʿAbd Allāh ibn Rāfiʿ.',
      ],
      criteria: [
        { id: 'c1', text: 'Delay mustaḥabb.', marks: 3 },
        { id: 'c2', text: 'Limit before the sun changes.', marks: 3 },
        { id: 'c3', text: 'Makrūh after change but valid.', marks: 2 },
        { id: 'c4', text: 'A supporting narration.', marks: 2 },
      ],
    },
    {
      id: 'h6-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī and Shāfiʿī positions on the preferred time for ʿAṣr, and reconcile the narrations of praying ʿAṣr early.',
      modelAnswer: [
        'Ḥanafī: delay is mustaḥabb while the sun is clear — ʿAlī ibn Shaybān, Umm Salamah.',
        'Shāfiʿī: taʿjīl is better — Anas: people reached the ʿAwālī with the sun still high.',
        'Reconciliation: slaughtering, cooking and eating could be done between a delayed ʿAṣr (before the sun changes) and sunset.',
        'Both agree delaying until the sun yellows is disliked.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī position with evidence.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī position with evidence.', marks: 4 },
        { id: 'c3', text: 'Reconciliation of early-ʿAṣr reports.', marks: 4 },
        { id: 'c4', text: 'Agreement on dislike after the sun changes.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h6-t1',
      chunks: [
        { id: 'a', arabic: 'قَدِمْنَا', english: 'We came' },
        { id: 'b', arabic: 'عَلَى رَسُولِ اللَّهِ ﷺ', english: 'to the Messenger of Allah ﷺ' },
        { id: 'c', arabic: 'الْمَدِينَةَ', english: 'in Madinah' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['We left', 'from Makkah'],
      note: 'قَدِمَ عَلَى = to come to someone; الْمَدِينَةَ is the place arrived at.',
    },
    {
      id: 'h6-t2',
      chunks: [
        { id: 'a', arabic: 'فَكَانَ', english: 'and he would' },
        { id: 'b', arabic: 'يُؤَخِّرُ', english: 'delay' },
        { id: 'c', arabic: 'الْعَصْرَ', english: 'ʿAṣr' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['hasten', 'Ẓuhr'],
      note: 'كَانَ + present verb = a habit.',
    },
    {
      id: 'h6-t3',
      chunks: [
        { id: 'a', arabic: 'مَا دَامَتِ', english: 'as long as' },
        { id: 'b', arabic: 'الشَّمْسُ', english: 'the sun remained' },
        { id: 'c', arabic: 'بَيْضَاءَ', english: 'white' },
        { id: 'd', arabic: 'نَقِيَّةً', english: 'and clear' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['yellow', 'until'],
      note: 'دَامَ is a sister of كَانَ: الشَّمْسُ its ism, بَيْضَاءَ نَقِيَّةً its khabar.',
    },
    {
      id: 'h6-t4',
      chunks: [
        { id: 'a', arabic: 'وَأَنْتُمْ', english: 'and you' },
        { id: 'b', arabic: 'أَشَدُّ تَعْجِيلًا', english: 'are quicker to pray' },
        { id: 'c', arabic: 'لِلْعَصْرِ', english: 'ʿAṣr' },
        { id: 'd', arabic: 'مِنْهُ', english: 'than him' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['slower', 'Ẓuhr'],
      note: 'From Umm Salamah. أَشَدُّ تَعْجِيلًا: comparative with a tamyīz — “more hastening”.',
    },
  ],
};

export const hadith7: Hadith = {
  id: 7,
  number: 7,
  slug: 'h7',
  title: 'The times of prayer over two days — the shafaq',
  titleArabic: 'الْوَقْتُ فِيمَا بَيْنَ هَذَيْنِ',
  topic: 'Prayer times — Maghrib, ʿIshāʾ and the shafaq',
  keywords: ['Shafaq (شفق)', 'Maghrib (مغرب)', 'ʿIshāʾ (عشاء)', 'Awqāt al-Ṣalāh (أوقات الصلاة)'],
  arabic:
    'عَنْ جَابِرِ بْنِ عَبْدِ اللَّهِ رَضِيَ اللَّهُ تَعَالَى عَنْهُمَا قَالَ: سَأَلَ رَجُلٌ رَسُولَ اللَّهِ ﷺ عَنْ وَقْتِ الصَّلَاةِ، فَلَمَّا دَلَكَتِ الشَّمْسُ أَذَّنَ بِلَالٌ الظُّهْرَ، فَأَمَرَهُ رَسُولُ اللَّهِ ﷺ فَأَقَامَ الصَّلَاةَ فَصَلَّى، ثُمَّ أَذَّنَ لِلْعَصْرِ حِينَ ظَنَنَّا أَنَّ ظِلَّ الرَّجُلِ أَطْوَلُ مِنْهُ، فَأَمَرَهُ رَسُولُ اللَّهِ ﷺ فَأَقَامَ الصَّلَاةَ فَصَلَّى، ثُمَّ أَذَّنَ لِلْمَغْرِبِ حِينَ غَابَتِ الشَّمْسُ، فَأَمَرَهُ رَسُولُ اللَّهِ ﷺ فَأَقَامَ الصَّلَاةَ فَصَلَّى، ثُمَّ أَذَّنَ لِلْعِشَاءِ حِينَ ذَهَبَ بَيَاضُ النَّهَارِ وَهُوَ الشَّفَقُ، ثُمَّ أَمَرَهُ فَأَقَامَ الصَّلَاةَ فَصَلَّى، ثُمَّ أَذَّنَ لِلْفَجْرِ فَأَمَرَهُ فَأَقَامَ الصَّلَاةَ فَصَلَّى، ثُمَّ أَذَّنَ بِلَالٌ الْغَدَ لِلظُّهْرِ حِينَ دَلَكَتِ الشَّمْسُ، فَأَخَّرَهَا رَسُولُ اللَّهِ ﷺ حَتَّى صَارَ ظِلُّ كُلِّ شَيْءٍ مِثْلَهُ، فَأَمَرَهُ فَأَقَامَ فَصَلَّى، ثُمَّ أَذَّنَ لِلْعَصْرِ فَأَخَّرَهَا رَسُولُ اللَّهِ ﷺ حَتَّى صَارَ ظِلُّ كُلِّ شَيْءٍ مِثْلَيْهِ، فَأَمَرَهُ رَسُولُ اللَّهِ ﷺ فَأَقَامَ فَصَلَّى، ثُمَّ أَذَّنَ لِلْمَغْرِبِ حِينَ غَرَبَتِ الشَّمْسُ، فَأَخَّرَهَا رَسُولُ اللَّهِ ﷺ حَتَّى كَادَ يَغِيبُ بَيَاضُ النَّهَارِ وَهُوَ الشَّفَقُ فِيمَا يُرَى، ثُمَّ أَمَرَهُ رَسُولُ اللَّهِ ﷺ فَأَقَامَ الصَّلَاةَ فَصَلَّى، ثُمَّ أَذَّنَ لِلْعِشَاءِ حِينَ غَابَ الشَّفَقُ، فَنِمْنَا ثُمَّ قُمْنَا مِرَارًا، ثُمَّ خَرَجَ إِلَيْنَا رَسُولُ اللَّهِ ﷺ فَقَالَ: «مَا أَحَدٌ مِنَ النَّاسِ يَنْتَظِرُ هَذِهِ الصَّلَاةَ غَيْرُكُمْ، فَإِنَّكُمْ فِي صَلَاةٍ مَا انْتَظَرْتُمُوهَا، وَلَوْلَا أَنْ أَشُقَّ عَلَى أُمَّتِي لَأَمَرْتُ بِتَأْخِيرِ هَذِهِ الصَّلَاةِ إِلَى نِصْفِ اللَّيْلِ أَوْ أَقْرَبَ مِنَ اللَّيْلِ»، ثُمَّ أَذَّنَ لِلْفَجْرِ فَأَخَّرَهَا حَتَّى كَادَتِ الشَّمْسُ أَنْ تَطْلُعَ، فَأَمَرَهُ فَأَقَامَ الصَّلَاةَ فَصَلَّى، ثُمَّ قَالَ: «الْوَقْتُ فِيمَا بَيْنَ هَذَيْنِ»',
  translation:
    'Jābir ibn ʿAbd Allāh (may Allah be pleased with them both) said: A man asked the Messenger of Allah ﷺ about the time of prayer. When the sun passed its zenith, Bilāl called the adhān for Ẓuhr; the Messenger of Allah ﷺ instructed him, so he gave the iqāmah and he prayed. Then he called the adhān for ʿAṣr when we thought a man’s shadow was longer than him; he instructed him, he gave the iqāmah and he prayed. Then he called the adhān for Maghrib when the sun had set; he instructed him, he gave the iqāmah and he prayed. Then he called the adhān for ʿIshāʾ when the whiteness of the day — that is, the shafaq — had gone; he instructed him, he gave the iqāmah and he prayed. Then he called the adhān for Fajr; he instructed him, he gave the iqāmah and he prayed. The next day Bilāl called the adhān for Ẓuhr when the sun passed its zenith, and the Messenger of Allah ﷺ delayed it until everything’s shadow was equal to it; then he instructed him, he gave the iqāmah and he prayed. Then he called the adhān for ʿAṣr, and the Messenger of Allah ﷺ delayed it until everything’s shadow was twice its length; then he instructed him, he gave the iqāmah and he prayed. Then he called the adhān for Maghrib when the sun had set, and the Messenger of Allah ﷺ delayed it until the whiteness of the day — the shafaq — was about to disappear, as it seemed; then he instructed him, he gave the iqāmah and he prayed. Then he called the adhān for ʿIshāʾ when the shafaq had gone. We slept and woke several times. Then the Messenger of Allah ﷺ came out to us and said, “No one among the people is waiting for this prayer except you; you are in prayer for as long as you wait for it. Were it not that I would burden my ummah, I would have ordered this prayer delayed to half the night or nearer.” Then he called the adhān for Fajr, and he delayed it until the sun was about to rise; then he instructed him, he gave the iqāmah and he prayed. Then he said, “The time is between these two.”',
  narratorAndSource: {
    narratorArabic: 'جَابِرُ بْنُ عَبْدِ اللَّهِ',
    narratorEnglish: 'Jābir ibn ʿAbd Allāh',
    sourceArabic: 'رَوَاهُ الطَّبَرَانِيُّ فِي الْأَوْسَطِ وَإِسْنَادُهُ حَسَنٌ',
    sourceEnglish: 'al-Ṭabarānī in al-Muʿjam al-Awsaṭ',
    grading: 'Its chain is ḥasan (Majmaʿ al-Zawāʾid).',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'The Prophet ﷺ taught the questioner by action: on day one each prayer at the start of its time, on day two at the end, then said, “The time is between these two.”',
        'Key point for the Ḥanafīs: the ḥadīth itself defines the shafaq as «بَيَاضُ النَّهَارِ» — the whiteness that follows the redness after sunset.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'دَلَكَتِ الشَّمْسُ — the sun passed its zenith (zawāl); cf. «أَقِمِ الصَّلَاةَ لِدُلُوكِ الشَّمْسِ» (al-Isrāʾ 17:78).',
        'وَهُوَ الشَّفَقُ — an explanatory clause: the whiteness of the day is the shafaq.',
        'فِيمَا يُرَى — “as it appeared / as far as could be seen”.',
        'مَا انْتَظَرْتُمُوهَا — مَا is ẓarfiyyah: “as long as you waited for it”.',
      ],
    },
    {
      heading: 'How it proves the shafaq is the whiteness',
      points: [
        'Maghrib lasts until the shafaq disappears, and ʿIshāʾ begins after it — agreed. This ḥadīth says the adhān for ʿIshāʾ came when the whiteness went, and Maghrib was delayed until the whiteness was about to go. So Maghrib lasts until the whiteness (astronomical twilight) ends.',
        'Abū Hurayrah (al-Tirmidhī): the start and end of each prayer — Maghrib ends when the ufuq (horizon glow) disappears; the horizon only goes dark after the whiteness has gone, and there is no gap between Maghrib and ʿIshāʾ.',
        'Abū Dāwūd: the Prophet ﷺ prayed ʿIshāʾ when the horizon blackened — which happens only after the whiteness disappears.',
        'This is the view of Abū Bakr, Muʿādh and ʿĀʾishah, of ʿUmar ibn ʿAbd al-ʿAzīz, al-Awzāʿī, al-Muzanī, Ibn al-Mundhir and al-Khaṭṭābī, and preferred by the linguists al-Mubarrad and Thaʿlab.',
      ],
    },
    {
      heading: 'Study notes',
      points: [
        'On the second day ʿAṣr was delayed to two mithls — the reply about the ḥadīth of Jibrīl and the end of Ẓuhr is under Ḥadīth 4.',
        'The words on ʿIshāʾ («لَأَمَرْتُ بِتَأْخِيرِ هَذِهِ الصَّلَاةِ») link to Ḥadīth 8 on delaying ʿIshāʾ.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Imām Abū Ḥanīfah: the shafaq is the whiteness (al-shafaq al-abyaḍ) after the redness, so Maghrib lasts until the whiteness disappears and ʿIshāʾ begins after it.',
    reading: 'The ḥadīth explains the shafaq as «بَيَاضُ النَّهَارِ», and the agreed rule is that ʿIshāʾ begins when the shafaq ends.',
    rulings: [
      'Maghrib: from sunset until the whiteness disappears; praying it early is mustaḥabb.',
      'ʿIshāʾ: from the disappearance of the whiteness until true dawn.',
      'Abū Yūsuf and Muḥammad hold the shafaq is the redness (al-shafaq al-aḥmar); many later Ḥanafīs gave fatwā on their view, while others keep the Imām’s view — caution: pray Maghrib before the redness goes and ʿIshāʾ after the whiteness goes.',
      'The general rule taught by the ḥadīth: each prayer’s time lies between the two limits shown.',
    ],
    references: ['al-Hidāyah, Bāb al-Mawāqīt', 'Majmaʿ al-Zawāʾid', 'al-Tirmidhī, Abwāb al-Mawāqīt'],
  },
  shafiiRuling: {
    summary: 'The shafaq is the redness; when it disappears ʿIshāʾ begins.',
    reading:
      'Relying on Ibn ʿUmar: «الشَّفَقُ الْحُمْرَةُ» (al-Dāraquṭnī), and the common usage of the Arabs. The new (jadīd) view holds Maghrib has one short time — enough for its purification, adhān, iqāmah and five rakʿahs; the old view (preferred by al-Nawawī) is that it lasts until the red shafaq goes.',
    rulings: ['ʿIshāʾ begins when the red twilight disappears.'],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'The shafaq is the redness.', rulings: ['Maghrib’s chosen time is short, at sunset.'] },
    { school: 'Ḥanbalī', summary: 'The shafaq is the redness.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h7-p1',
      kind: 'narration',
      prompt: 'Name the narrator of this ḥadīth and its source, and state the grading of its chain.',
      modelAnswer: ['Narrator: Jābir ibn ʿAbd Allāh.', 'Source: al-Ṭabarānī, al-Muʿjam al-Awsaṭ.', 'Chain: ḥasan.', 'Recorded in Majmaʿ al-Zawāʾid.'],
      criteria: [
        { id: 'c1', text: 'Narrator: Jābir ibn ʿAbd Allāh.', marks: 1 },
        { id: 'c2', text: 'al-Ṭabarānī, al-Awsaṭ.', marks: 1 },
        { id: 'c3', text: 'Chain ḥasan.', marks: 1 },
        { id: 'c4', text: 'Majmaʿ al-Zawāʾid.', marks: 1 },
      ],
    },
    {
      id: 'h7-p2',
      kind: 'translation',
      prompt: 'Translate from «ثُمَّ أَذَّنَ لِلْمَغْرِبِ حِينَ غَرَبَتِ الشَّمْسُ» (second day) to the end of the ḥadīth.',
      modelAnswer: [
        '“Then he called the adhān for Maghrib when the sun had set, and the Messenger of Allah ﷺ delayed it until the whiteness of the day — the shafaq — was about to disappear, as it seemed; then he instructed him, he gave the iqāmah and he prayed. Then he called the adhān for ʿIshāʾ when the shafaq had gone. We slept and woke several times. Then the Messenger of Allah ﷺ came out to us and said, ‘No one among the people is waiting for this prayer except you; you are in prayer for as long as you wait for it. Were it not that I would burden my ummah, I would have ordered this prayer delayed to half the night or nearer.’ Then he called the adhān for Fajr and he delayed it until the sun was about to rise; he instructed him, he gave the iqāmah and he prayed. Then he said, ‘The time is between these two.’”',
      ],
      criteria: [
        { id: 'c1', text: 'بَيَاضُ النَّهَارِ وَهُوَ الشَّفَقُ: “the whiteness of the day, i.e. the shafaq”.', marks: 3 },
        { id: 'c2', text: 'فَإِنَّكُمْ فِي صَلَاةٍ مَا انْتَظَرْتُمُوهَا: “in prayer as long as you wait”.', marks: 2 },
        { id: 'c3', text: 'لَوْلَا أَنْ أَشُقَّ … لَأَمَرْتُ: “were it not that I would burden … I would have ordered”.', marks: 3 },
        { id: 'c4', text: 'الْوَقْتُ فِيمَا بَيْنَ هَذَيْنِ: “the time is between these two”.', marks: 2 },
      ],
    },
    {
      id: 'h7-p3',
      kind: 'fiqh',
      prompt: 'Set out the beginning and end of each of the five prayers as shown in this ḥadīth, according to Imām Abū Ḥanīfah.',
      modelAnswer: [
        'Ẓuhr: from zawāl; delayed on day two to one mithl (and per Ḥadīth 4, until two).',
        'ʿAṣr: after two mithls on day two; preferred while the sun is clear (Ḥadīth 6).',
        'Maghrib: sunset until the whiteness (shafaq) disappears. ʿIshāʾ: from then until dawn; delay is mustaḥabb.',
        'Fajr: true dawn until sunrise; isfār mustaḥabb (Ḥadīth 3).',
      ],
      criteria: [
        { id: 'c1', text: 'Ẓuhr and ʿAṣr limits.', marks: 3 },
        { id: 'c2', text: 'Maghrib to the white shafaq.', marks: 3 },
        { id: 'c3', text: 'ʿIshāʾ start and delay.', marks: 2 },
        { id: 'c4', text: 'Fajr limits.', marks: 2 },
      ],
    },
    {
      id: 'h7-p4',
      kind: 'comparative',
      prompt: 'Define the shafaq according to Abū Ḥanīfah and compare with his two companions and the Shāfiʿīs, giving evidence for each.',
      modelAnswer: [
        'Abū Ḥanīfah: the whiteness after the redness — this ḥadīth («بَيَاضُ النَّهَارِ وَهُوَ الشَّفَقُ»), Abū Hurayrah on the ufuq, Abū Dāwūd on the horizon blackening.',
        'Supported by Abū Bakr, Muʿādh, ʿĀʾishah, ʿUmar ibn ʿAbd al-ʿAzīz, al-Awzāʿī, al-Muzanī; al-Mubarrad and Thaʿlab.',
        'Ṣāḥibayn and the Shāfiʿīs (also Mālikīs, Ḥanbalīs): the redness — Ibn ʿUmar: «الشَّفَقُ الْحُمْرَةُ».',
        'Consequence: on the Imām’s view Maghrib lasts longer and ʿIshāʾ starts later.',
      ],
      criteria: [
        { id: 'c1', text: 'Abū Ḥanīfah: whiteness, with this ḥadīth.', marks: 4 },
        { id: 'c2', text: 'Supporting narrations / authorities.', marks: 3 },
        { id: 'c3', text: 'Ṣāḥibayn and Shāfiʿī: redness, with evidence.', marks: 4 },
        { id: 'c4', text: 'Practical consequence.', marks: 4 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h7-t1',
      chunks: [
        { id: 'a', arabic: 'فَلَمَّا', english: 'When' },
        { id: 'b', arabic: 'دَلَكَتِ', english: 'passed its zenith' },
        { id: 'c', arabic: 'الشَّمْسُ', english: 'the sun' },
      ],
      englishOrder: ['a', 'c', 'b'],
      decoys: ['set', 'the moon'],
      note: 'دُلُوكُ الشَّمْسِ = zawāl, the start of Ẓuhr.',
    },
    {
      id: 'h7-t2',
      chunks: [
        { id: 'a', arabic: 'حِينَ', english: 'when' },
        { id: 'b', arabic: 'ذَهَبَ', english: 'had gone' },
        { id: 'c', arabic: 'بَيَاضُ النَّهَارِ', english: 'the whiteness of the day' },
        { id: 'd', arabic: 'وَهُوَ الشَّفَقُ', english: '— that is, the shafaq' },
      ],
      englishOrder: ['a', 'c', 'b', 'd'],
      decoys: ['the redness', 'had appeared'],
      note: 'The ḥadīth defines the shafaq as the whiteness — the Imām’s proof.',
    },
    {
      id: 'h7-t3',
      chunks: [
        { id: 'a', arabic: 'حَتَّى', english: 'until' },
        { id: 'b', arabic: 'صَارَ', english: 'became' },
        { id: 'c', arabic: 'ظِلُّ كُلِّ شَيْءٍ', english: 'the shadow of everything' },
        { id: 'd', arabic: 'مِثْلَيْهِ', english: 'twice its length' },
      ],
      englishOrder: ['a', 'c', 'b', 'd'],
      decoys: ['equal to it', 'the sun'],
      note: 'صَارَ is a sister of كَانَ; مِثْلَيْهِ is dual — two mithls.',
    },
    {
      id: 'h7-t4',
      chunks: [
        { id: 'a', arabic: 'الْوَقْتُ', english: 'The time' },
        { id: 'b', arabic: 'فِيمَا بَيْنَ', english: 'is between' },
        { id: 'c', arabic: 'هَذَيْنِ', english: 'these two' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['after', 'these three'],
      note: 'A nominal sentence: الْوَقْتُ is the mubtadaʾ, the prepositional phrase its khabar.',
    },
  ],
};
