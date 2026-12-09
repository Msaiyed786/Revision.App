/* ==========================================================================
   al-Arbaʿūn al-Ḥanafiyyah — Ḥadīths 8–12 (ʿIshāʾ, combining, wuḍūʾ)
   Same shape as Ḥadīths 1–2 in ./hadiths.ts; listed there in the export.
   Source: Arbaʿūn Ḥanafiyyah (Koṭalwī), English translation, with notes.
   ========================================================================== */

import type { Hadith } from './hadiths';

const SAW = 'صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ';

export const hadith8: Hadith = {
  id: 8,
  number: 8,
  slug: 'h8',
  title: 'Delaying ʿIshāʾ',
  titleArabic: 'لَأَخَّرْتُ هَذِهِ الصَّلَاةَ إِلَى شَطْرِ اللَّيْلِ',
  topic: 'Prayer times — ʿIshāʾ',
  keywords: ['ʿIshāʾ (عشاء)', 'Taʾkhīr al-ʿIshāʾ (تأخير العشاء)', 'Intiẓār al-Ṣalāh (انتظار الصلاة)', 'Awqāt al-Ṣalāh (أوقات الصلاة)'],
  arabic: `عَنْ أَبِي سَعِيدٍ الْخُدْرِيِّ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: صَلَّيْنَا مَعَ رَسُولِ اللَّهِ ${SAW} صَلَاةَ الْعَتَمَةِ، فَلَمْ يَخْرُجْ حَتَّى مَضَى نَحْوٌ مِنْ شَطْرِ اللَّيْلِ، فَقَالَ: «خُذُوا مَقَاعِدَكُمْ»، فَأَخَذْنَا مَقَاعِدَنَا، فَقَالَ: «إِنَّ النَّاسَ قَدْ صَلَّوْا وَأَخَذُوا مَضَاجِعَهُمْ، وَإِنَّكُمْ لَمْ تَزَالُوا فِي صَلَاةٍ مَا انْتَظَرْتُمُ الصَّلَاةَ، وَلَوْلَا ضَعْفُ الضَّعِيفِ وَسَقَمُ السَّقِيمِ لَأَخَّرْتُ هَذِهِ الصَّلَاةَ إِلَى شَطْرِ اللَّيْلِ»`,
  translation:
    'Abū Saʿīd al-Khudrī (may Allah be pleased with him) said: We were to pray the ʿatamah (ʿIshāʾ) prayer with the Messenger of Allah ﷺ, and he did not come out until nearly half the night had passed. Then he said, “Keep your places.” So we kept our places, and he said, “The people have prayed and gone to their beds, but you have remained in prayer for as long as you have waited for the prayer. Were it not for the weakness of the weak and the illness of the sick, I would have delayed this prayer to half the night.”',
  narratorAndSource: {
    narratorArabic: 'أَبُو سَعِيدٍ الْخُدْرِيُّ',
    narratorEnglish: 'Abū Saʿīd al-Khudrī',
    sourceArabic: 'رَوَاهُ أَبُو دَاوُدَ وَالنَّسَائِيُّ وَابْنُ مَاجَهْ',
    sourceEnglish: 'Abū Dāwūd, al-Nasāʾī and Ibn Mājah',
    grading: 'Ṣaḥīḥ; supported by Abū Hurayrah (al-Tirmidhī) and Jābir ibn Samurah (Muslim).',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'The Prophet ﷺ delayed ʿIshāʾ until nearly half the night, praised those who waited — they were “in prayer” the whole time — and said he would make that his practice but for the hardship on the weak and the sick.',
        'So delay is the better time, and only hardship on people stopped him from commanding it.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'الْعَتَمَةُ — another name for ʿIshāʾ (the dark part of the night). Other ḥadīths advise calling it ʿIshāʾ rather than ʿatamah, but using the name is not forbidden.',
        'صَلَّيْنَا مَعَ … — here “we intended to pray” or “we prayed ʿIshāʾ [that night]”; either way he did not come out until nearly half the night had gone.',
        'شَطْرُ اللَّيْلِ — half the night.',
        'لَوْلَا … لَأَخَّرْتُ — لَوْلَا of prevention: the delay was held back only by the weak and the sick.',
      ],
    },
    {
      heading: 'Study notes',
      points: [
        'The meaning is not to start ʿIshāʾ after half the night, but to pray it at a time when it is finished by half the night.',
        'Abū Hurayrah (al-Tirmidhī): «لَوْلَا أَنْ أَشُقَّ عَلَى أُمَّتِي لَأَمَرْتُهُمْ أَنْ يُؤَخِّرُوا الْعِشَاءَ إِلَى ثُلُثِ اللَّيْلِ أَوْ نِصْفِهِ».',
        'Jābir ibn Samurah (Muslim): the Prophet ﷺ used to delay ʿIshāʾ. His habit was mostly to delay it.',
        'Waiting in the masjid for prayer counts as being in prayer — a virtue of intiẓār al-ṣalāh.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Delaying ʿIshāʾ is mustaḥabb — the position of Abū Ḥanīfah and the majority.',
    reading: 'The Prophet’s ﷺ wish to delay it, held back only by hardship, shows delay is better; the hardship reason allows praying it earlier.',
    rulings: [
      'Mustaḥabb: delay to before a third of the night.',
      'Permissible (mubāḥ): up to half the night.',
      'Makrūh: delaying past half the night without excuse; the time itself lasts until true dawn.',
      'If delaying would reduce the congregation or burden people, praying earlier is preferred.',
    ],
    references: ['al-Hidāyah, Bāb al-Mawāqīt', 'Nūr al-Īḍāḥ — al-awqāt al-mustaḥabbah'],
  },
  shafiiRuling: {
    summary: 'The relied-upon view: praying ʿIshāʾ at the start of its time is better. A second view: delay to a third of the night is better.',
    reading: 'Al-Nawawī notes that the evidence for delay is strong, though the madhhab’s relied-upon position prefers the start of the time.',
    rulings: ['The chosen time (waqt al-ikhtiyār) runs to a third (or half) of the night; after that until dawn is the time of necessity (jawāz).'],
    references: ['al-Nawawī, al-Majmūʿ', 'al-Nawawī, Sharḥ Ṣaḥīḥ Muslim'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'For a masjid congregation, early is better, with a slight delay so people can gather.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'Delay to a third of the night is better, unless it causes hardship.', rulings: [] },
  ],
  examPaper: [
    {
      id: 'h8-p1',
      kind: 'narration',
      prompt: 'Name the narrator of this ḥadīth and its sources, and mention two supporting narrations.',
      modelAnswer: [
        'Narrator: Abū Saʿīd al-Khudrī.',
        'Sources: Abū Dāwūd, al-Nasāʾī, Ibn Mājah.',
        'Abū Hurayrah (al-Tirmidhī): delay to a third or half of the night but for hardship.',
        'Jābir ibn Samurah (Muslim): he used to delay ʿIshāʾ.',
      ],
      criteria: [
        { id: 'c1', text: 'Narrator: Abū Saʿīd al-Khudrī.', marks: 1 },
        { id: 'c2', text: 'Abū Dāwūd, al-Nasāʾī, Ibn Mājah.', marks: 1 },
        { id: 'c3', text: 'Abū Hurayrah (al-Tirmidhī).', marks: 1 },
        { id: 'c4', text: 'Jābir ibn Samurah (Muslim).', marks: 1 },
      ],
    },
    {
      id: 'h8-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: [
        '“We were to pray ʿIshāʾ with the Messenger of Allah ﷺ and he did not come out until nearly half the night had passed. He said, ‘Keep your places,’ so we did. He said, ‘The people have prayed and gone to their beds, but you have remained in prayer for as long as you waited for the prayer. Were it not for the weakness of the weak and the illness of the sick, I would have delayed this prayer to half the night.’”',
      ],
      criteria: [
        { id: 'c1', text: 'نَحْوٌ مِنْ شَطْرِ اللَّيْلِ: “nearly half the night”.', marks: 2 },
        { id: 'c2', text: 'أَخَذُوا مَضَاجِعَهُمْ: “gone to their beds”.', marks: 2 },
        { id: 'c3', text: 'لَمْ تَزَالُوا فِي صَلَاةٍ مَا انْتَظَرْتُمْ: “remained in prayer as long as you waited”.', marks: 3 },
        { id: 'c4', text: 'لَوْلَا … لَأَخَّرْتُ: “were it not for … I would have delayed”.', marks: 3 },
      ],
    },
    {
      id: 'h8-p3',
      kind: 'fiqh',
      prompt: 'Extract the rulings on the time of ʿIshāʾ from this ḥadīth according to the Ḥanafīs.',
      modelAnswer: [
        'Delay is mustaḥabb — to before a third of the night.',
        'Up to half the night is permissible; past half without excuse is makrūh; the time lasts until dawn.',
        'Meaning: finish by half the night, not start after it.',
        'Waiting for prayer in the masjid is rewarded as prayer.',
      ],
      criteria: [
        { id: 'c1', text: 'Delay to a third mustaḥabb.', marks: 3 },
        { id: 'c2', text: 'Half permissible; after half makrūh; time to dawn.', marks: 3 },
        { id: 'c3', text: 'Finish by half the night.', marks: 2 },
        { id: 'c4', text: 'Virtue of waiting.', marks: 2 },
      ],
    },
    {
      id: 'h8-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī and Shāfiʿī positions on the best time for ʿIshāʾ.',
      modelAnswer: [
        'Ḥanafī (and the majority): delay is better — this ḥadīth, Abū Hurayrah, Jābir ibn Samurah.',
        'Shāfiʿī relied-upon view: the start of the time is better (virtue of praying early).',
        'Second Shāfiʿī view: delay to a third — al-Nawawī notes its evidence is strong.',
        'All agree the reason «لَوْلَا ضَعْفُ الضَّعِيفِ» means hardship can justify praying earlier.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī delay with evidence.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī relied-upon view.', marks: 4 },
        { id: 'c3', text: 'Second Shāfiʿī view / al-Nawawī.', marks: 3 },
        { id: 'c4', text: 'Hardship as the reason.', marks: 4 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h8-t1',
      chunks: [
        { id: 'a', arabic: 'فَلَمْ يَخْرُجْ', english: 'and he did not come out' },
        { id: 'b', arabic: 'حَتَّى', english: 'until' },
        { id: 'c', arabic: 'مَضَى', english: 'had passed' },
        { id: 'd', arabic: 'نَحْوٌ مِنْ شَطْرِ اللَّيْلِ', english: 'nearly half the night' },
      ],
      englishOrder: ['a', 'b', 'd', 'c'],
      decoys: ['a third of the night', 'had come'],
      note: 'نَحْوٌ is the fāʿil of مَضَى and follows it in Arabic.',
    },
    {
      id: 'h8-t2',
      chunks: [
        { id: 'a', arabic: 'إِنَّ النَّاسَ', english: 'The people' },
        { id: 'b', arabic: 'قَدْ صَلَّوْا', english: 'have prayed' },
        { id: 'c', arabic: 'وَأَخَذُوا', english: 'and taken to' },
        { id: 'd', arabic: 'مَضَاجِعَهُمْ', english: 'their beds' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['their places', 'have slept'],
      note: 'قَدْ + past = completed action (“have prayed”).',
    },
    {
      id: 'h8-t3',
      chunks: [
        { id: 'a', arabic: 'وَإِنَّكُمْ', english: 'but you' },
        { id: 'b', arabic: 'لَمْ تَزَالُوا', english: 'have remained' },
        { id: 'c', arabic: 'فِي صَلَاةٍ', english: 'in prayer' },
        { id: 'd', arabic: 'مَا انْتَظَرْتُمُ الصَّلَاةَ', english: 'as long as you waited for the prayer' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['until you prayed', 'have not been'],
      note: 'لَمْ تَزَالُوا = “you have not ceased”, i.e. “you have remained”.',
    },
    {
      id: 'h8-t4',
      chunks: [
        { id: 'a', arabic: 'وَلَوْلَا', english: 'Were it not for' },
        { id: 'b', arabic: 'ضَعْفُ الضَّعِيفِ', english: 'the weakness of the weak' },
        { id: 'c', arabic: 'وَسَقَمُ السَّقِيمِ', english: 'and the illness of the sick' },
        { id: 'd', arabic: 'لَأَخَّرْتُ هَذِهِ الصَّلَاةَ', english: 'I would have delayed this prayer' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['I would have hastened', 'the hunger of the poor'],
      note: 'لَوْلَا + noun, answered by لَ + past: an unreal condition.',
    },
  ],
};

export const hadith9: Hadith = {
  id: 9,
  number: 9,
  slug: 'h9',
  title: 'No negligence in sleep — combining prayers',
  titleArabic: 'إِنَّمَا التَّفْرِيطُ عَلَى مَنْ لَمْ يُصَلِّ',
  topic: 'Combining two prayers (jamʿ)',
  keywords: ['Jamʿ bayn al-Ṣalātayn (جمع بين الصلاتين)', 'Jamʿ Ṣūrī (جمع صوري)', 'Tafrīṭ (تفريط)', 'Awqāt al-Ṣalāh (أوقات الصلاة)'],
  arabic: `عَنْ أَبِي قَتَادَةَ رَضِيَ اللَّهُ تَعَالَى عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ ${SAW}: «أَمَا إِنَّهُ لَيْسَ فِي النَّوْمِ تَفْرِيطٌ، إِنَّمَا التَّفْرِيطُ عَلَى مَنْ لَمْ يُصَلِّ الصَّلَاةَ حَتَّى يَجِيءَ وَقْتُ الصَّلَاةِ الْأُخْرَى»`,
  translation:
    'Abū Qatādah (may Allah be pleased with him) said: the Messenger of Allah ﷺ said, “There is no negligence in sleep. Negligence is only on the one who does not pray the prayer until the time of the next prayer comes.”',
  narratorAndSource: {
    narratorArabic: 'أَبُو قَتَادَةَ الْأَنْصَارِيُّ',
    narratorEnglish: 'Abū Qatādah al-Anṣārī',
    sourceArabic: 'رَوَاهُ مُسْلِمٌ',
    sourceEnglish: 'Muslim',
    grading: 'Ṣaḥīḥ (Muslim). A qawlī ḥadīth — said when they slept through Fajr on a journey.',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'Someone who sleeps through a prayer is not blameworthy; the blame falls on the one who, awake and able, leaves a prayer until the next prayer’s time arrives.',
        'Ḥanafī reading: whoever combines two prayers in one time has left the first until the next one’s time came — so by this explicit verbal ḥadīth he is negligent.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'أَمَا — a particle of opening/attention (“indeed”).',
        'تَفْرِيطٌ — negligence, falling short; إِنَّمَا restricts negligence to the case described.',
        'حَتَّى يَجِيءَ وَقْتُ الصَّلَاةِ الْأُخْرَى — the limit: each prayer’s time ends when the next begins (Fajr excepted, which ends at sunrise).',
      ],
    },
    {
      heading: 'Qurʾān and supporting narrations (from the notes)',
      points: [
        '«إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَوْقُوتًا» (al-Nisāʾ 4:103) — prayer has fixed times: not valid before, not lawful after.',
        '«حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَى» (al-Baqarah 2:238) and «وَالَّذِينَ هُمْ عَلَى صَلَوَاتِهِمْ يُحَافِظُونَ» (al-Muʾminūn 23:9) — guard every prayer in its time.',
        '«فَخَلَفَ مِنْ بَعْدِهِمْ خَلْفٌ أَضَاعُوا الصَّلَاةَ» (Maryam 19:59) — Ibn Masʿūd: «أَخَّرُوهَا عَنْ مَوَاقِيتِهَا وَصَلَّوْهَا لِغَيْرِ وَقْتِهَا».',
        'Ibn Masʿūd (al-Bukhārī and Muslim): he never saw the Prophet ﷺ pray outside its time except Maghrib and ʿIshāʾ at Muzdalifah (and Fajr there early). Al-Nasāʾī (sound chain): except at Muzdalifah and ʿArafāt.',
        'Ibn ʿAbbās and Abū Hurayrah (al-Ṭaḥāwī, authenticated in Āthār al-Sunan): a prayer is not missed until the next one’s time comes; neglecting prayer is delaying it until the next time arrives.',
        'ʿUmar sent a written order to the regions forbidding combining two prayers in one time, calling it a major sin (Muwaṭṭaʾ of Imām Muḥammad).',
      ],
    },
    {
      heading: 'Types of combining',
      points: [
        'Jamʿ taqdīm — praying ʿAṣr with Ẓuhr in Ẓuhr’s time, or ʿIshāʾ with Maghrib in Maghrib’s time: no authentic narration supports it outside ʿArafah.',
        'Jamʿ taʾkhīr — deliberately delaying Ẓuhr or Maghrib past its time and praying both in the time of ʿAṣr or ʿIshāʾ: the narrations are either explicitly jamʿ ṣūrī, unspecified, or open to that meaning, so they are read in light of the explicit ones.',
        'Jamʿ ṣūrī (apparent combining): the first prayer at the very end of its time, the second at the very start of its own — each in its own time, though they look combined.',
        'By agreement of the whole ummah, jamʿ taqdīm at ʿArafah and jamʿ taʾkhīr at Muzdalifah are allowed, as rites of Ḥajj — and nowhere else (Ḥanafī).',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Real combining of two prayers in one time is not allowed for travel, rain or illness — only at ʿArafah and Muzdalifah during Ḥajj. Narrations of combining mean jamʿ ṣūrī.',
    reading: 'The qawlī ḥadīth makes leaving a prayer until the next time negligence; the Qurʾān fixes times for each prayer; so reports of combining are read as apparent (ṣūrī).',
    rulings: [
      'Each prayer must be prayed in its own time; delaying it past its time without excuse is a sin.',
      'Jamʿ ṣūrī is permitted, e.g. for a traveller: Ẓuhr at the end of its time, ʿAṣr at the start of its time.',
      'ʿArafah: Ẓuhr and ʿAṣr together in Ẓuhr’s time; Muzdalifah: Maghrib and ʿIshāʾ together in ʿIshāʾ’s time.',
      'One who sleeps through or forgets a prayer is not sinful; he prays it when he wakes or remembers (qaḍāʾ).',
    ],
    references: ['al-Hidāyah, Bāb al-Mawāqīt', 'Sharḥ Maʿānī al-Āthār (al-Ṭaḥāwī)', 'Muwaṭṭaʾ Imām Muḥammad', 'Taʾyīd al-Imām (Koṭalwī)'],
  },
  shafiiRuling: {
    summary: 'A traveller on a qualifying journey may combine Ẓuhr–ʿAṣr and Maghrib–ʿIshāʾ, by taqdīm or taʾkhīr; rain allows jamʿ taqdīm in congregation.',
    reading:
      'Relying on Ibn ʿAbbās and Muʿādh (Muslim) and Anas (al-Bukhārī and Muslim) on combining on journeys. Abū Qatādah’s ḥadīth concerns the time of a prayer generally, while the combining reports are specific (khāṣṣ) and take precedence.',
    rulings: ['Jamʿ taʾkhīr needs the intention to combine made within the first prayer’s time.', 'Fajr is never combined.'],
    references: ['al-Nawawī, al-Majmūʿ', 'al-Nawawī, Sharḥ Ṣaḥīḥ Muslim'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'Combining is allowed for a traveller on the move, for rain (Maghrib–ʿIshāʾ), and for illness.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'The widest: travel, illness, rain, mud and cold wind, and other genuine needs.', rulings: [] },
    {
      school: 'Salafī / Ahl al-Ḥadīth',
      summary: 'Allow combining for travel and need.',
      rulings: ['Cite Ibn ʿAbbās (Muslim): the Prophet ﷺ combined in Madinah without fear or rain “so as not to burden his ummah” — the Ḥanafīs read this as jamʿ ṣūrī.'],
    },
  ],
  examPaper: [
    {
      id: 'h9-p1',
      kind: 'narration',
      prompt: 'Name the narrator of this ḥadīth and its source, and give its context.',
      modelAnswer: [
        'Narrator: Abū Qatādah al-Anṣārī.',
        'Source: Muslim.',
        'Ṣaḥīḥ; a qawlī ḥadīth.',
        'Context: said on a journey when they slept through Fajr.',
      ],
      criteria: [
        { id: 'c1', text: 'Narrator: Abū Qatādah.', marks: 1 },
        { id: 'c2', text: 'Source: Muslim.', marks: 1 },
        { id: 'c3', text: 'Ṣaḥīḥ / qawlī.', marks: 1 },
        { id: 'c4', text: 'Context: sleeping through Fajr.', marks: 1 },
      ],
    },
    {
      id: 'h9-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: ['“There is no negligence in sleep. Negligence is only on the one who does not pray the prayer until the time of the next prayer comes.”'],
      criteria: [
        { id: 'c1', text: 'لَيْسَ فِي النَّوْمِ تَفْرِيطٌ: “no negligence in sleep”.', marks: 2 },
        { id: 'c2', text: 'إِنَّمَا restriction: “negligence is only …”.', marks: 3 },
        { id: 'c3', text: 'عَلَى مَنْ لَمْ يُصَلِّ: “on the one who does not pray”.', marks: 2 },
        { id: 'c4', text: 'حَتَّى يَجِيءَ وَقْتُ الْأُخْرَى: “until the next prayer’s time comes”.', marks: 3 },
      ],
    },
    {
      id: 'h9-p3',
      kind: 'fiqh',
      prompt: 'Explain the Ḥanafī position on combining two prayers, defining jamʿ taqdīm, jamʿ taʾkhīr and jamʿ ṣūrī, and give two Qurʾānic proofs.',
      modelAnswer: [
        'Real combining is not allowed except at ʿArafah (taqdīm) and Muzdalifah (taʾkhīr) in Ḥajj.',
        'Taqdīm: the later prayer brought into the earlier one’s time; taʾkhīr: the earlier delayed into the later one’s time.',
        'Ṣūrī: first at the end of its time, second at the start of its own — permitted.',
        'Qurʾān: «كِتَابًا مَوْقُوتًا» (4:103); «حَافِظُوا عَلَى الصَّلَوَاتِ» (2:238); «أَضَاعُوا الصَّلَاةَ» (19:59) with Ibn Masʿūd’s tafsīr.',
      ],
      criteria: [
        { id: 'c1', text: 'Not allowed except ʿArafah and Muzdalifah.', marks: 3 },
        { id: 'c2', text: 'Taqdīm and taʾkhīr defined.', marks: 3 },
        { id: 'c3', text: 'Jamʿ ṣūrī defined.', marks: 2 },
        { id: 'c4', text: 'Two Qurʾānic proofs.', marks: 2 },
      ],
    },
    {
      id: 'h9-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī and Shāfiʿī positions on combining prayers while travelling, and explain how the Ḥanafīs understand the narrations of combining.',
      modelAnswer: [
        'Ḥanafī: no real combining for travel; reports of combining are jamʿ ṣūrī.',
        'Shāfiʿī: a traveller may combine by taqdīm or taʾkhīr; rain allows taqdīm.',
        'Ḥanafī evidence: Abū Qatādah (qawlī), Qurʾānic fixed times, Ibn Masʿūd’s report (only at Muzdalifah), ʿUmar’s order calling it a major sin.',
        'Combining narrations are either explicitly ṣūrī, unspecified, or open to it — so they are read on the explicit ones.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī position.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī position.', marks: 4 },
        { id: 'c3', text: 'Ḥanafī evidence.', marks: 4 },
        { id: 'c4', text: 'Jamʿ ṣūrī interpretation.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h9-t1',
      chunks: [
        { id: 'a', arabic: 'لَيْسَ', english: 'There is no' },
        { id: 'b', arabic: 'فِي النَّوْمِ', english: 'in sleep' },
        { id: 'c', arabic: 'تَفْرِيطٌ', english: 'negligence' },
      ],
      englishOrder: ['a', 'c', 'b'],
      decoys: ['sin', 'in forgetting'],
      note: 'The khabar فِي النَّوْمِ is fronted before the ism تَفْرِيطٌ; English restores subject first.',
    },
    {
      id: 'h9-t2',
      chunks: [
        { id: 'a', arabic: 'إِنَّمَا', english: 'only' },
        { id: 'b', arabic: 'التَّفْرِيطُ', english: 'Negligence is' },
        { id: 'c', arabic: 'عَلَى مَنْ', english: 'on the one who' },
        { id: 'd', arabic: 'لَمْ يُصَلِّ الصَّلَاةَ', english: 'does not pray the prayer' },
      ],
      englishOrder: ['b', 'a', 'c', 'd'],
      decoys: ['always', 'sleeps through'],
      note: 'إِنَّمَا restricts: “negligence is only …”.',
    },
    {
      id: 'h9-t3',
      chunks: [
        { id: 'a', arabic: 'حَتَّى', english: 'until' },
        { id: 'b', arabic: 'يَجِيءَ', english: 'comes' },
        { id: 'c', arabic: 'وَقْتُ', english: 'the time of' },
        { id: 'd', arabic: 'الصَّلَاةِ الْأُخْرَى', english: 'the next prayer' },
      ],
      englishOrder: ['a', 'c', 'd', 'b'],
      decoys: ['the previous prayer', 'passes'],
      note: 'يَجِيءَ is manṣūb after حَتَّى; its fāʿil وَقْتُ follows it.',
    },
    {
      id: 'h9-t4',
      chunks: [
        { id: 'a', arabic: 'إِنَّ الصَّلَاةَ', english: 'Indeed prayer' },
        { id: 'b', arabic: 'كَانَتْ عَلَى الْمُؤْمِنِينَ', english: 'is upon the believers' },
        { id: 'c', arabic: 'كِتَابًا', english: 'an obligation' },
        { id: 'd', arabic: 'مَوْقُوتًا', english: 'with fixed times' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['optional', 'at any time'],
      note: 'al-Nisāʾ 4:103 — the Ḥanafīs’ main Qurʾānic proof against real combining.',
    },
  ],
};

export const hadith10: Hadith = {
  id: 10,
  number: 10,
  slug: 'h10',
  title: 'Separating rinsing the mouth and the nose',
  titleArabic: 'وَأَفْرَدَا الْمَضْمَضَةَ مِنَ الِاسْتِنْشَاقِ',
  topic: 'Wuḍūʾ — maḍmaḍah and istinshāq',
  keywords: ['Wuḍūʾ (وضوء)', 'Maḍmaḍah (مضمضة)', 'Istinshāq (استنشاق)'],
  arabic: `عَنْ أَبِي وَائِلٍ شَقِيقِ بْنِ سَلَمَةَ قَالَ: شَهِدْتُ عَلِيَّ بْنَ أَبِي طَالِبٍ وَعُثْمَانَ بْنَ عَفَّانَ رَضِيَ اللَّهُ تَعَالَى عَنْهُمَا تَوَضَّآ ثَلَاثًا ثَلَاثًا، وَأَفْرَدَا الْمَضْمَضَةَ مِنَ الِاسْتِنْشَاقِ، ثُمَّ قَالَا: هَكَذَا رَأَيْنَا رَسُولَ اللَّهِ ${SAW} تَوَضَّأَ`,
  translation:
    'Abū Wāʾil Shaqīq ibn Salamah said: I saw ʿAlī ibn Abī Ṭālib and ʿUthmān ibn ʿAffān (may Allah be pleased with them) perform wuḍūʾ, washing each limb three times, and they did the rinsing of the mouth separately from the rinsing of the nose. Then they said, “This is how we saw the Messenger of Allah ﷺ perform wuḍūʾ.”',
  narratorAndSource: {
    narratorArabic: 'أَبُو وَائِلٍ شَقِيقُ بْنُ سَلَمَةَ',
    narratorEnglish: 'Abū Wāʾil Shaqīq ibn Salamah (Tābiʿī), from ʿAlī and ʿUthmān',
    sourceArabic: 'رَوَاهُ ابْنُ السَّكَنِ فِي صِحَاحِهِ (آثَارُ السُّنَنِ)',
    sourceEnglish: 'Ibn al-Sakan in his Ṣiḥāḥ (cited in Āthār al-Sunan)',
    grading: 'Ibn al-Sakan included it in his collection of ṣaḥīḥ narrations.',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'Two of the rightly-guided caliphs demonstrated the Prophet’s ﷺ wuḍūʾ: three washes for each limb, and the mouth and nose rinsed separately — each with its own water.',
        'They ended with «هَكَذَا رَأَيْنَا رَسُولَ اللَّهِ ﷺ تَوَضَّأَ», so the description is marfūʿ in ruling.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'الْمَضْمَضَةُ — rinsing the mouth (moving water around in it). الِاسْتِنْشَاقُ — drawing water into the nose.',
        'أَفْرَدَ … مِنْ — to separate one thing from another: three handfuls for the mouth, then three new handfuls for the nose.',
        'ثَلَاثًا ثَلَاثًا — repeated for distribution: three times for each limb.',
      ],
    },
    {
      heading: 'Supporting evidence (from the notes)',
      points: [
        'Ibn Abī Mulaykah (Abū Dāwūd, authenticated in Āthār al-Sunan): ʿUthmān, asked about wuḍūʾ, called for water, washed his right hand, then put his hand in the water and rinsed his mouth three times, his nose three times, washed his face three times … wiped his head and ears once, washed his feet, and said, “Where are those who asked about wuḍūʾ? This is how I saw the Messenger of Allah ﷺ do wuḍūʾ.”',
        'Narrations that say «جَمَعَ بَيْنَ الْمَضْمَضَةِ وَالِاسْتِنْشَاقِ» show it is permissible to combine them, but separating is better.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'The sunnah is to rinse the mouth three times and the nose three times, each with fresh water — separately (faṣl). Combining is permissible but less virtuous.',
    reading: 'ʿAlī and ʿUthmān separated the two and attributed it to the Prophet ﷺ; reports of combining are read as showing permissibility.',
    rulings: [
      'Maḍmaḍah and istinshāq are sunnah in wuḍūʾ.',
      'Each is done three times, with new water each time — six handfuls in all.',
      'In ghusl both are farḍ (the whole body including the inside of mouth and nose must be washed).',
      'Exaggerating in them (mubālaghah) is sunnah except for one fasting.',
    ],
    references: ['al-Hidāyah, Kitāb al-Ṭahārah', 'Nūr al-Īḍāḥ — sunan al-wuḍūʾ', 'Āthār al-Sunan'],
  },
  shafiiRuling: {
    summary: 'Both are sunnah in wuḍūʾ and ghusl; the preferred way is to combine them — three handfuls, each used for both mouth and nose.',
    reading: 'Relying on ʿAbd Allāh ibn Zayd (al-Bukhārī and Muslim): «فَمَضْمَضَ وَاسْتَنْشَقَ مِنْ كَفٍّ وَاحِدَةٍ، فَعَلَ ذَلِكَ ثَلَاثًا».',
    rulings: ['Separating is also valid; the combined way is the more correct (aṣaḥḥ) view according to al-Nawawī.'],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'Both are sunnah in wuḍūʾ and ghusl; either method is fine.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'Both are wājib in wuḍūʾ and ghusl, as part of washing the face.', rulings: ['Combining them with one handful is preferred.'] },
  ],
  examPaper: [
    {
      id: 'h10-p1',
      kind: 'narration',
      prompt: 'Name the narrator of this report, the Companions it describes, and its source.',
      modelAnswer: [
        'Narrator: Abū Wāʾil Shaqīq ibn Salamah (a Tābiʿī).',
        'Companions: ʿAlī ibn Abī Ṭālib and ʿUthmān ibn ʿAffān.',
        'Source: Ibn al-Sakan in his Ṣiḥāḥ (Āthār al-Sunan).',
        'Marfūʿ in ruling: «هَكَذَا رَأَيْنَا رَسُولَ اللَّهِ ﷺ».',
      ],
      criteria: [
        { id: 'c1', text: 'Abū Wāʾil Shaqīq ibn Salamah.', marks: 1 },
        { id: 'c2', text: 'ʿAlī and ʿUthmān.', marks: 1 },
        { id: 'c3', text: 'Ibn al-Sakan.', marks: 1 },
        { id: 'c4', text: 'Attributed to the Prophet ﷺ.', marks: 1 },
      ],
    },
    {
      id: 'h10-p2',
      kind: 'translation',
      prompt: 'Translate the report into clear, accurate English.',
      modelAnswer: [
        '“I saw ʿAlī ibn Abī Ṭālib and ʿUthmān ibn ʿAffān perform wuḍūʾ three times each, and they rinsed the mouth separately from the nose. Then they said, ‘This is how we saw the Messenger of Allah ﷺ perform wuḍūʾ.’”',
      ],
      criteria: [
        { id: 'c1', text: 'شَهِدْتُ: “I witnessed / saw”.', marks: 2 },
        { id: 'c2', text: 'ثَلَاثًا ثَلَاثًا: “three times each”.', marks: 2 },
        { id: 'c3', text: 'أَفْرَدَا الْمَضْمَضَةَ مِنَ الِاسْتِنْشَاقِ: “rinsed the mouth separately from the nose”.', marks: 3 },
        { id: 'c4', text: 'Dual verbs kept (they both …).', marks: 3 },
      ],
    },
    {
      id: 'h10-p3',
      kind: 'fiqh',
      prompt: 'Extract the rulings on maḍmaḍah and istinshāq from this report according to the Ḥanafīs.',
      modelAnswer: [
        'Both are sunnah in wuḍūʾ.',
        'Sunnah method: separately, three times each, with fresh water each time.',
        'Combining is permissible but separating is better.',
        'In ghusl both are farḍ.',
      ],
      criteria: [
        { id: 'c1', text: 'Sunnah in wuḍūʾ.', marks: 3 },
        { id: 'c2', text: 'Separate, thrice, fresh water.', marks: 3 },
        { id: 'c3', text: 'Combining permissible.', marks: 2 },
        { id: 'c4', text: 'Farḍ in ghusl.', marks: 2 },
      ],
    },
    {
      id: 'h10-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī, Shāfiʿī and Ḥanbalī positions on maḍmaḍah and istinshāq — their status and method.',
      modelAnswer: [
        'Ḥanafī: sunnah in wuḍūʾ, farḍ in ghusl; separating is better (ʿAlī and ʿUthmān).',
        'Shāfiʿī: sunnah in both; combining with one handful each time, three times, is preferred (ʿAbd Allāh ibn Zayd).',
        'Ḥanbalī: wājib in both wuḍūʾ and ghusl, as part of the face.',
        'Ḥanafī reading of combining reports: permissibility.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī status and method.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī method with evidence.', marks: 4 },
        { id: 'c3', text: 'Ḥanbalī wujūb.', marks: 4 },
        { id: 'c4', text: 'Answer to combining reports.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h10-t1',
      chunks: [
        { id: 'a', arabic: 'شَهِدْتُ', english: 'I saw' },
        { id: 'b', arabic: 'عَلِيَّ بْنَ أَبِي طَالِبٍ وَعُثْمَانَ بْنَ عَفَّانَ', english: 'ʿAlī ibn Abī Ṭālib and ʿUthmān ibn ʿAffān' },
        { id: 'c', arabic: 'تَوَضَّآ', english: 'perform wuḍūʾ' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['heard', 'pray'],
      note: 'تَوَضَّآ is dual — both of them.',
    },
    {
      id: 'h10-t2',
      chunks: [
        { id: 'a', arabic: 'وَأَفْرَدَا', english: 'and they did … separately' },
        { id: 'b', arabic: 'الْمَضْمَضَةَ', english: 'the rinsing of the mouth' },
        { id: 'c', arabic: 'مِنَ الِاسْتِنْشَاقِ', english: 'from the rinsing of the nose' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['combined', 'from washing the face'],
      note: 'أَفْرَدَ X مِنْ Y — to keep X apart from Y.',
    },
    {
      id: 'h10-t3',
      chunks: [
        { id: 'a', arabic: 'هَكَذَا', english: 'This is how' },
        { id: 'b', arabic: 'رَأَيْنَا', english: 'we saw' },
        { id: 'c', arabic: 'رَسُولَ اللَّهِ ﷺ', english: 'the Messenger of Allah ﷺ' },
        { id: 'd', arabic: 'تَوَضَّأَ', english: 'perform wuḍūʾ' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['we heard', 'pray'],
      note: 'هَكَذَا fronted for emphasis; the verb تَوَضَّأَ describes what was seen.',
    },
    {
      id: 'h10-t4',
      chunks: [
        { id: 'a', arabic: 'فَمَضْمَضَ', english: 'Then he rinsed his mouth' },
        { id: 'b', arabic: 'ثَلَاثًا', english: 'three times' },
        { id: 'c', arabic: 'وَاسْتَنْثَرَ', english: 'and rinsed his nose' },
        { id: 'd', arabic: 'ثَلَاثًا', english: 'three times (again)' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['once', 'with one handful'],
      note: 'From ʿUthmān’s wuḍūʾ in Abū Dāwūd: each counted on its own.',
    },
  ],
};

export const hadith11: Hadith = {
  id: 11,
  number: 11,
  slug: 'h11',
  title: 'Wiping the nape of the neck',
  titleArabic: 'مَنْ تَوَضَّأَ وَمَسَحَ بِيَدَيْهِ عَلَى عُنُقِهِ',
  topic: 'Wuḍūʾ — wiping the neck',
  keywords: ['Wuḍūʾ (وضوء)', 'Masḥ al-Raqabah (مسح الرقبة)', 'Ḥadīth Ḍaʿīf (حديث ضعيف)', 'Faḍāʾil al-Aʿmāl (فضائل الأعمال)'],
  arabic: `عَنِ ابْنِ عُمَرَ رَضِيَ اللَّهُ تَعَالَى عَنْهُمَا أَنَّ النَّبِيَّ ${SAW} قَالَ: «مَنْ تَوَضَّأَ وَمَسَحَ بِيَدَيْهِ عَلَى عُنُقِهِ وُقِيَ الْغُلَّ يَوْمَ الْقِيَامَةِ»`,
  translation:
    'Ibn ʿUmar (may Allah be pleased with them both) reported that the Prophet ﷺ said, “Whoever performs wuḍūʾ and wipes his neck with his hands will be protected from the iron collar on the Day of Resurrection.”',
  narratorAndSource: {
    narratorArabic: 'عَبْدُ اللَّهِ بْنُ عُمَرَ',
    narratorEnglish: 'ʿAbd Allāh ibn ʿUmar',
    sourceArabic: 'رَوَاهُ ابْنُ فَارِسٍ بِإِسْنَادِهِ وَقَالَ: هَذَا إِنْ شَاءَ اللَّهُ تَعَالَى حَدِيثٌ صَحِيحٌ (التَّلْخِيصُ الْحَبِيرُ)',
    sourceEnglish: 'Ibn Fāris with his chain, who said, “This, in shāʾ Allāh, is a ṣaḥīḥ ḥadīth” (cited in al-Talkhīṣ al-Ḥabīr)',
    grading: 'Ibn Fāris called it ṣaḥīḥ; others weakened it. The notes treat it as ḍaʿīf but not fabricated — so it can be acted on in virtuous deeds.',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'Wiping the neck (back of the neck, the nape) in wuḍūʾ carries the promise of protection from the ghull — the iron collar of the people of Hell — on the Day of Resurrection.',
        'Because it was not done consistently, it is mustaḥabb rather than sunnah.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'الْعُنُقُ / الرَّقَبَةُ — the neck; the wiping is of the back and sides, not the throat (ḥulqūm).',
        'الْغُلُّ — a collar or shackle fastened round the neck; cf. «إِذِ الْأَغْلَالُ فِي أَعْنَاقِهِمْ» (Ghāfir 40:71).',
        'وُقِيَ — passive: “he will be protected”.',
      ],
    },
    {
      heading: 'Supporting evidence (from the notes)',
      points: [
        'al-Daylamī, Musnad al-Firdaws, from Ibn ʿUmar: «مَنْ تَوَضَّأَ وَمَسَحَ عَلَى عُنُقِهِ وُقِيَ الْغُلَّ يَوْمَ الْقِيَامَةِ».',
        'Ṭalḥah from his father from his grandfather (Imām Muḥammad): the Prophet ﷺ wiped his head until he reached the nape (al-qadhāl) at the top of the neck. Majd al-Dīn Ibn Taymiyyah cites it in al-Muntaqā as proof for wiping the nape.',
        'Mūsā ibn Ṭalḥah (Abū ʿUbayd, Kitāb al-Ṭuhūr): «مَنْ مَسَحَ قَفَاهُ مَعَ رَأْسِهِ وُقِيَ الْغُلَّ يَوْمَ الْقِيَامَةِ».',
        'Musnad al-Bazzār (via al-Zaylaʿī): «ثُمَّ مَسَحَ عَلَى رَأْسِهِ ثَلَاثًا، وَظَاهِرِ أُذُنَيْهِ ثَلَاثًا، وَظَاهِرِ رَقَبَتِهِ».',
      ],
    },
    {
      heading: 'Acting on a weak ḥadīth',
      points: [
        'Ibn al-Humām (Fatḥ al-Qadīr): «الِاسْتِحْبَابُ يَثْبُتُ بِالضَّعِيفِ غَيْرِ الْمَوْضُوعِ» — istiḥbāb is established by a weak ḥadīth that is not fabricated.',
        'al-Nawawī (al-Adhkār): the muḥaddithūn and fuqahāʾ say it is permissible and recommended to act on a weak ḥadīth in virtues (faḍāʾil), encouragement and warning, as long as it is not fabricated.',
        'So wiping the neck is mustaḥabb, not a bidʿah — those who call it bidʿah have abandoned an established recommended act.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'Wiping the neck (with the backs of the hands, after wiping the head and ears) is mustaḥabb; wiping the throat is a bidʿah.',
    reading: 'A weak but not fabricated ḥadīth on a virtue establishes istiḥbāb; consistency is not proven, so it is not sunnah.',
    rulings: [
      'Wipe the back of the neck with the backs of the fingers, using the same wetness as the head (no new water).',
      'Not the front of the throat (ḥulqūm) — that is bidʿah.',
      'Leaving it does not affect the validity or the sunnahs of wuḍūʾ.',
    ],
    references: ['al-Hidāyah, Kitāb al-Ṭahārah', 'Fatḥ al-Qadīr (Ibn al-Humām)', 'Nūr al-Īḍāḥ — ādāb al-wuḍūʾ', 'al-Talkhīṣ al-Ḥabīr'],
  },
  shafiiRuling: {
    summary: 'Wiping the neck is not sunnah. Al-Nawawī: nothing established is reported about it.',
    reading: 'Al-Nawawī judged the narrations unreliable and said wiping the neck is not sunnah; some earlier Shāfiʿīs (e.g. al-Rūyānī) considered it recommended.',
    rulings: [],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'Not recommended; not part of the wuḍūʾ described in the authentic ḥadīths.', rulings: [] },
    { school: 'Ḥanbalī', summary: 'Not recommended in the relied-upon view; a report from Aḥmad that it is recommended.', rulings: [] },
    {
      school: 'Salafī / Ahl al-Ḥadīth',
      summary: 'Regard it as unestablished and often as bidʿah, since the ḥadīths are weak.',
      rulings: ['The Ḥanafī reply: a non-fabricated weak ḥadīth suffices for istiḥbāb in virtues, by the statement of the muḥaddithūn themselves.'],
    },
  ],
  examPaper: [
    {
      id: 'h11-p1',
      kind: 'narration',
      prompt: 'Name the narrator and source of this ḥadīth, and discuss its grading.',
      modelAnswer: [
        'Narrator: ʿAbd Allāh ibn ʿUmar.',
        'Source: Ibn Fāris with his chain (al-Talkhīṣ al-Ḥabīr); also al-Daylamī, Musnad al-Firdaws.',
        'Ibn Fāris: “ṣaḥīḥ, in shāʾ Allāh”; others weakened it.',
        'Ḍaʿīf but not mawḍūʿ — usable for faḍāʾil.',
      ],
      criteria: [
        { id: 'c1', text: 'Narrator: Ibn ʿUmar.', marks: 1 },
        { id: 'c2', text: 'Ibn Fāris / Talkhīṣ / Daylamī.', marks: 1 },
        { id: 'c3', text: 'Disputed grading.', marks: 1 },
        { id: 'c4', text: 'Not fabricated — usable in faḍāʾil.', marks: 1 },
      ],
    },
    {
      id: 'h11-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: ['“Whoever performs wuḍūʾ and wipes his neck with his hands will be protected from the iron collar on the Day of Resurrection.”'],
      criteria: [
        { id: 'c1', text: 'مَنْ … conditional: “whoever …”.', marks: 2 },
        { id: 'c2', text: 'مَسَحَ بِيَدَيْهِ عَلَى عُنُقِهِ: “wipes his neck with his hands”.', marks: 3 },
        { id: 'c3', text: 'وُقِيَ passive: “will be protected”.', marks: 2 },
        { id: 'c4', text: 'الْغُلَّ: “the iron collar / shackle”.', marks: 3 },
      ],
    },
    {
      id: 'h11-p3',
      kind: 'fiqh',
      prompt: 'State the Ḥanafī ruling on wiping the neck in wuḍūʾ, how it is done, and why it is mustaḥabb rather than sunnah.',
      modelAnswer: [
        'Mustaḥabb.',
        'With the backs of the fingers, the back of the neck, after the head and ears, without new water.',
        'Not the throat — that is bidʿah.',
        'Not sunnah because consistent practice is not proven; istiḥbāb rests on a weak, non-fabricated ḥadīth.',
      ],
      criteria: [
        { id: 'c1', text: 'Mustaḥabb.', marks: 3 },
        { id: 'c2', text: 'Method.', marks: 2 },
        { id: 'c3', text: 'Throat is bidʿah.', marks: 2 },
        { id: 'c4', text: 'Why not sunnah.', marks: 3 },
      ],
    },
    {
      id: 'h11-p4',
      kind: 'comparative',
      prompt: 'Using this ḥadīth, explain the principle of acting on a weak ḥadīth in virtuous deeds, and compare the Ḥanafī and Shāfiʿī positions on wiping the neck.',
      modelAnswer: [
        'Ibn al-Humām: istiḥbāb is established by a weak ḥadīth that is not fabricated.',
        'al-Nawawī (al-Adhkār): scholars allow and recommend acting on weak ḥadīth in virtues, as long as it is not fabricated.',
        'Ḥanafī: wiping the neck is mustaḥabb on this basis.',
        'Shāfiʿī (al-Nawawī, al-Majmūʿ): not sunnah, nothing established — though by his own principle in al-Adhkār it could be acted on.',
      ],
      criteria: [
        { id: 'c1', text: 'Ibn al-Humām’s principle.', marks: 4 },
        { id: 'c2', text: 'al-Nawawī’s statement in al-Adhkār.', marks: 4 },
        { id: 'c3', text: 'Ḥanafī ruling.', marks: 3 },
        { id: 'c4', text: 'Shāfiʿī ruling.', marks: 4 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h11-t1',
      chunks: [
        { id: 'a', arabic: 'مَنْ', english: 'Whoever' },
        { id: 'b', arabic: 'تَوَضَّأَ', english: 'performs wuḍūʾ' },
        { id: 'c', arabic: 'وَمَسَحَ', english: 'and wipes' },
        { id: 'd', arabic: 'بِيَدَيْهِ', english: 'with his hands' },
        { id: 'e', arabic: 'عَلَى عُنُقِهِ', english: 'his neck' },
      ],
      englishOrder: ['a', 'b', 'c', 'e', 'd'],
      decoys: ['washes', 'his head'],
      note: 'English puts the object (his neck) before the instrument (with his hands).',
    },
    {
      id: 'h11-t2',
      chunks: [
        { id: 'a', arabic: 'وُقِيَ', english: 'will be protected from' },
        { id: 'b', arabic: 'الْغُلَّ', english: 'the iron collar' },
        { id: 'c', arabic: 'يَوْمَ الْقِيَامَةِ', english: 'on the Day of Resurrection' },
      ],
      englishOrder: ['a', 'b', 'c'],
      decoys: ['the Fire', 'in this world'],
      note: 'The past passive in the answer of a condition is rendered as future.',
    },
    {
      id: 'h11-t3',
      chunks: [
        { id: 'a', arabic: 'الِاسْتِحْبَابُ', english: 'Recommendation (istiḥbāb)' },
        { id: 'b', arabic: 'يَثْبُتُ', english: 'is established' },
        { id: 'c', arabic: 'بِالضَّعِيفِ', english: 'by a weak ḥadīth' },
        { id: 'd', arabic: 'غَيْرِ الْمَوْضُوعِ', english: 'that is not fabricated' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['obligation', 'that is mursal'],
      note: 'Ibn al-Humām’s principle; غَيْرِ is a ṣifah of الضَّعِيفِ.',
    },
    {
      id: 'h11-t4',
      chunks: [
        { id: 'a', arabic: 'ثُمَّ مَسَحَ', english: 'Then he wiped' },
        { id: 'b', arabic: 'عَلَى رَأْسِهِ ثَلَاثًا', english: 'his head three times' },
        { id: 'c', arabic: 'وَظَاهِرِ أُذُنَيْهِ ثَلَاثًا', english: 'the outside of his ears three times' },
        { id: 'd', arabic: 'وَظَاهِرِ رَقَبَتِهِ', english: 'and the back of his neck' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['the inside of his ears', 'his throat'],
      note: 'From Musnad al-Bazzār via al-Zaylaʿī.',
    },
  ],
};

export const hadith12: Hadith = {
  id: 12,
  number: 12,
  slug: 'h12',
  title: 'Vomit, nosebleed and madhy — leaving and building on the prayer',
  titleArabic: 'مَنْ أَصَابَهُ قَيْءٌ أَوْ رُعَافٌ',
  topic: 'Nullifiers of wuḍūʾ & binā’',
  keywords: ['Nawāqiḍ al-Wuḍūʾ (نواقض الوضوء)', 'Qayʾ (قيء)', 'Ruʿāf (رعاف)', 'Madhy (مذي)', 'Binā (بناء)', 'Mursal (مرسل)'],
  arabic: `عَنْ عَائِشَةَ رَضِيَ اللَّهُ تَعَالَى عَنْهَا قَالَتْ: قَالَ رَسُولُ اللَّهِ ${SAW}: «مَنْ أَصَابَهُ قَيْءٌ أَوْ رُعَافٌ أَوْ قَلَسٌ أَوْ مَذْيٌ فَلْيَنْصَرِفْ فَلْيَتَوَضَّأْ، ثُمَّ لِيَبْنِ عَلَى صَلَاتِهِ، وَهُوَ فِي ذَلِكَ لَا يَتَكَلَّمُ»`,
  translation:
    'ʿĀʾishah (may Allah be pleased with her) said: the Messenger of Allah ﷺ said, “Whoever is afflicted with vomiting, a nosebleed, regurgitation or madhy [in prayer], let him leave, make wuḍūʾ, and then build on his prayer — as long as he does not speak during that.”',
  narratorAndSource: {
    narratorArabic: 'عَائِشَةُ أُمُّ الْمُؤْمِنِينَ',
    narratorEnglish: 'ʿĀʾishah, Mother of the Believers',
    sourceArabic: 'رَوَاهُ ابْنُ مَاجَهْ',
    sourceEnglish: 'Ibn Mājah',
    grading:
      'Mursal and ṣaḥīḥ (per the notes): the connected chain is criticised, but the mursal version is sound — and a sound mursal is a proof for the Ḥanafīs. Supported by Ibn ʿUmar’s statement (ʿAbd al-Razzāq, sound chain).',
  },
  explanation: [
    {
      heading: 'Core meaning',
      points: [
        'Four things that happen to a person in prayer — vomit, nosebleed, regurgitation (qalas) and madhy — break his wuḍūʾ, since he is told to go and make wuḍūʾ.',
        'Because they happen without his choice, he may leave, make wuḍūʾ and continue (binā’) the same prayer, provided he does not speak.',
      ],
    },
    {
      heading: 'Language notes',
      points: [
        'قَيْءٌ — vomit; رُعَافٌ — nosebleed; قَلَسٌ — what comes up from the stomach into the throat/mouth; مَذْيٌ — thin pre-seminal fluid.',
        'فَلْيَنْصَرِفْ فَلْيَتَوَضَّأْ … ثُمَّ لِيَبْنِ — three commands with لَامُ الْأَمْرِ; لِيَبْنِ is jussive (the yāʾ of يَبْنِي dropped).',
        'وَهُوَ فِي ذَلِكَ لَا يَتَكَلَّمُ — a ḥāl clause giving the condition: “while not speaking in the meantime”.',
      ],
    },
    {
      heading: 'Supporting evidence (from the notes)',
      points: [
        'Ibn ʿUmar (ʿAbd al-Razzāq, Muṣannaf, sound chain): “When one of you has a nosebleed, overpowering vomit, or finds madhy, let him leave, make wuḍūʾ, then build the rest of his prayer on what he prayed and complete it, as long as he has not spoken.”',
        'Uṣūl link: the Ḥanafīs accept the mursal of a trustworthy narrator as proof — so the mursal form of this ḥadīth is sufficient.',
      ],
    },
  ],
  hanafiRuling: {
    summary: 'A mouthful of vomit, flowing blood (e.g. a nosebleed), regurgitation filling the mouth, and madhy all break wuḍūʾ. If they happen involuntarily in prayer, binā’ is allowed; starting again (istiʾnāf) is better.',
    reading: 'The command «فَلْيَتَوَضَّأْ» shows they nullify wuḍūʾ; «ثُمَّ لِيَبْنِ» shows the prayer is not void and may be continued.',
    rulings: [
      'Vomit nullifies if it is a mouthful (milʾ al-fam); blood or pus nullifies if it flows beyond its place.',
      'Madhy nullifies wuḍūʾ (and requires washing the affected area, not ghusl).',
      'Binā’ conditions: the ḥadath is involuntary (samāwī); he does not speak, eat or do anything contrary to prayer; he goes straight to make wuḍūʾ and returns without unnecessary delay.',
      'An imām in this situation appoints a successor (istikhlāf); starting the prayer afresh is better for one praying alone.',
    ],
    references: ['Mukhtaṣar al-Qudūrī — Bāb al-Ḥadath fī al-Ṣalāh', 'al-Hidāyah, Kitāb al-Ṭahārah and Bāb al-Ḥadath fī al-Ṣalāh'],
  },
  shafiiRuling: {
    summary: 'Only what exits the two passages (and the other listed causes) breaks wuḍūʾ; vomit and blood do not. Madhy does. Binā’ is not allowed — the prayer is void and must be restarted.',
    reading: 'They judge this ḥadīth weak and rely on the general rule that prayer is broken by ḥadath; the jadīd (new) view rejects binā’.',
    rulings: ['A nosebleed in prayer: if he leaves, the prayer is broken; he restarts after purifying.'],
    references: ['al-Nawawī, al-Majmūʿ'],
  },
  otherMadhhabs: [
    { school: 'Mālikī', summary: 'Vomit and blood do not break wuḍūʾ; madhy does.', rulings: ['Binā’ is allowed only for a nosebleed, under conditions.'] },
    { school: 'Ḥanbalī', summary: 'A large (fāḥish) amount of blood or vomit breaks wuḍūʾ; a little does not. Madhy breaks it.', rulings: ['No binā’ — the prayer is restarted.'] },
  ],
  examPaper: [
    {
      id: 'h12-p1',
      kind: 'narration',
      prompt: 'Name the narrator and source of this ḥadīth, discuss its grading, and explain why a mursal is acceptable to the Ḥanafīs.',
      modelAnswer: [
        'Narrator: ʿĀʾishah.',
        'Source: Ibn Mājah.',
        'Mursal and ṣaḥīḥ; supported by Ibn ʿUmar (ʿAbd al-Razzāq).',
        'Ḥanafī uṣūl: the mursal of a trustworthy narrator is a proof.',
      ],
      criteria: [
        { id: 'c1', text: 'Narrator: ʿĀʾishah.', marks: 1 },
        { id: 'c2', text: 'Ibn Mājah.', marks: 1 },
        { id: 'c3', text: 'Mursal ṣaḥīḥ / Ibn ʿUmar support.', marks: 1 },
        { id: 'c4', text: 'Mursal accepted by Ḥanafīs.', marks: 1 },
      ],
    },
    {
      id: 'h12-p2',
      kind: 'translation',
      prompt: 'Translate the ḥadīth into clear, accurate English.',
      modelAnswer: [
        '“Whoever is afflicted with vomiting, a nosebleed, regurgitation or madhy, let him leave, make wuḍūʾ, and then build on his prayer, as long as he does not speak during that.”',
      ],
      criteria: [
        { id: 'c1', text: 'The four terms rendered correctly.', marks: 3 },
        { id: 'c2', text: 'Commands: leave, make wuḍūʾ, build.', marks: 3 },
        { id: 'c3', text: 'لِيَبْنِ عَلَى صَلَاتِهِ: “build on / continue his prayer”.', marks: 2 },
        { id: 'c4', text: 'Ḥāl clause: “not speaking in the meantime”.', marks: 2 },
      ],
    },
    {
      id: 'h12-p3',
      kind: 'fiqh',
      prompt: 'Extract the rulings on the nullifiers of wuḍūʾ and on binā’ from this ḥadīth according to the Ḥanafīs.',
      modelAnswer: [
        'Vomit (a mouthful), flowing blood, regurgitation and madhy break wuḍūʾ.',
        'Binā’ is allowed for an involuntary ḥadath in prayer.',
        'Conditions: no speech or contrary act; go straight to wuḍūʾ; no unnecessary delay.',
        'Istiʾnāf is better; an imām appoints a successor.',
      ],
      criteria: [
        { id: 'c1', text: 'Nullifiers with the mouthful/flowing limits.', marks: 3 },
        { id: 'c2', text: 'Binā’ allowed.', marks: 3 },
        { id: 'c3', text: 'Conditions of binā’.', marks: 2 },
        { id: 'c4', text: 'Istiʾnāf better / istikhlāf.', marks: 2 },
      ],
    },
    {
      id: 'h12-p4',
      kind: 'comparative',
      prompt: 'Compare the Ḥanafī and Shāfiʿī positions on whether vomit and blood break wuḍūʾ, and on binā’ in prayer.',
      modelAnswer: [
        'Ḥanafī: a mouthful of vomit and flowing blood break wuḍūʾ — this ḥadīth and Ibn ʿUmar.',
        'Shāfiʿī: they do not; only what exits the two passages (and other listed causes).',
        'Binā’ — Ḥanafī: allowed for an involuntary ḥadath; Shāfiʿī (jadīd): not allowed, restart.',
        'Basis: the Ḥanafīs accept the mursal; the Shāfiʿīs judge the ḥadīth weak.',
      ],
      criteria: [
        { id: 'c1', text: 'Ḥanafī nullifiers.', marks: 4 },
        { id: 'c2', text: 'Shāfiʿī nullifiers.', marks: 4 },
        { id: 'c3', text: 'Binā’ difference.', marks: 4 },
        { id: 'c4', text: 'Mursal as the root of the difference.', marks: 3 },
      ],
    },
  ],
  translationRounds: [
    {
      id: 'h12-t1',
      chunks: [
        { id: 'a', arabic: 'مَنْ', english: 'Whoever' },
        { id: 'b', arabic: 'أَصَابَهُ', english: 'is afflicted with' },
        { id: 'c', arabic: 'قَيْءٌ أَوْ رُعَافٌ', english: 'vomiting or a nosebleed' },
        { id: 'd', arabic: 'أَوْ قَلَسٌ أَوْ مَذْيٌ', english: 'or regurgitation or madhy' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['sleep', 'or urine'],
      note: 'In Arabic the thing that “strikes” him is the fāʿil; English makes the person the subject.',
    },
    {
      id: 'h12-t2',
      chunks: [
        { id: 'a', arabic: 'فَلْيَنْصَرِفْ', english: 'let him leave' },
        { id: 'b', arabic: 'فَلْيَتَوَضَّأْ', english: 'make wuḍūʾ' },
        { id: 'c', arabic: 'ثُمَّ لِيَبْنِ', english: 'then build' },
        { id: 'd', arabic: 'عَلَى صَلَاتِهِ', english: 'on his prayer' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['restart', 'make ghusl'],
      note: 'لَامُ الْأَمْرِ + jussive; لِيَبْنِ drops the final yāʾ.',
    },
    {
      id: 'h12-t3',
      chunks: [
        { id: 'a', arabic: 'وَهُوَ', english: 'while he' },
        { id: 'b', arabic: 'فِي ذَلِكَ', english: 'during that' },
        { id: 'c', arabic: 'لَا يَتَكَلَّمُ', english: 'does not speak' },
      ],
      englishOrder: ['a', 'c', 'b'],
      decoys: ['does not move', 'after that'],
      note: 'A ḥāl clause giving the condition for binā’.',
    },
    {
      id: 'h12-t4',
      chunks: [
        { id: 'a', arabic: 'إِذَا رَعَفَ', english: 'When he has a nosebleed' },
        { id: 'b', arabic: 'ثُمَّ لْيَبْنِ', english: 'then let him build' },
        { id: 'c', arabic: 'عَلَى مَا قَدْ صَلَّى', english: 'on what he has prayed' },
        { id: 'd', arabic: 'مَا لَمْ يَتَكَلَّمْ', english: 'as long as he has not spoken' },
      ],
      englishOrder: ['a', 'b', 'c', 'd'],
      decoys: ['when he sneezes', 'until he speaks'],
      note: 'From Ibn ʿUmar’s statement in ʿAbd al-Razzāq. مَا لَمْ = “as long as … not”.',
    },
  ],
};
