/* ==========================================================================
   Key terms to memorise — one glossary per kitab
   --------------------------------------------------------------------------
   Built from the class notes and the syllabus matn of each book. Shown in the
   Library → Key terms page. Each term links to the entries where it comes up:
   by `keyword` (the same string as on Entry.keywords), and by its Arabic word
   appearing in an entry's matn.

   Books with no notes yet have no glossary; add one here when notes arrive.
   ========================================================================== */

import { MANTIQ_GLOSSARY } from './mantiq-extra';
import { BALAGHAH_GLOSSARY } from './balaghah-extra';
import { MADINAH_GLOSSARY } from './madinah3';
import { SARF_GLOSSARY } from './sarf';

export interface GlossaryTerm {
  /** Transliteration, e.g. Kafāʾah. */
  term: string;
  /** Vocalised Arabic. */
  arabic: string;
  /** Short meaning to memorise. */
  meaning: string;
  /** Definition, rule or example worth writing in the exam. */
  note?: string;
  /** Entry keyword this term belongs to (exact string from Entry.keywords). */
  keyword?: string;
}

export interface GlossaryGroup {
  heading: string;
  terms: GlossaryTerm[];
}

const QUDURI: GlossaryGroup[] = [
  {
    heading: 'The contract',
    terms: [
      {
        term: 'Nikāḥ',
        arabic: 'نِكَاحٌ',
        meaning: 'Marriage contract',
        note: 'Lughatan: joining (al-ḍamm wa al-jamʿ). Sharʿan: عَقْدٌ يُفِيدُ مِلْكَ الْمُتْعَةِ قَصْدًا — a contract that purposefully gives the right of marital enjoyment.',
        keyword: 'Nikāḥ (نكاح)',
      },
      { term: 'ʿAqd', arabic: 'عَقْدٌ', meaning: 'Contract — a tie between two statements', note: 'يَنْعَقِدُ (form VII): “is tied / contracted”.' },
      { term: 'Milk al-Mutʿah', arabic: 'مِلْكُ الْمُتْعَةِ', meaning: 'The right of marital enjoyment', note: 'The aim of nikāḥ. قَصْدًا excludes buying a bondwoman, where it comes only incidentally (ḍimnan).' },
      { term: 'Rukn (pl. Arkān)', arabic: 'رُكْنٌ / أَرْكَانٌ', meaning: 'Pillar', note: 'The pillars of nikāḥ are ījāb and qabūl.' },
      {
        term: 'Ījāb',
        arabic: 'إِيجَابٌ',
        meaning: 'Offer — whichever statement is said first',
        note: 'It can come from the man’s side or the woman’s.',
        keyword: 'Ījāb & Qabūl (إيجاب وقبول)',
      },
      { term: 'Qabūl', arabic: 'قَبُولٌ', meaning: 'Acceptance — the reply to the offer', keyword: 'Ījāb & Qabūl (إيجاب وقبول)' },
      {
        term: 'Ṣīghah',
        arabic: 'صِيغَةٌ',
        meaning: 'Wording / verb form of the contract',
        note: 'Two past-tense verbs, or one past and one future/imperative («زَوِّجْنِي» — «زَوَّجْتُكَ»).',
        keyword: 'Ṣīghah (صيغة)',
      },
      { term: 'Tazwīj', arabic: 'تَزْوِيجٌ', meaning: 'Giving in marriage', note: 'Explicit (ṣarīḥ), like the word nikāḥ.' },
      {
        term: 'Lafẓ al-Hibah',
        arabic: 'لَفْظُ الْهِبَةِ',
        meaning: 'The word “gift”',
        note: 'Tamlīk, hibah and ṣadaqah contract a nikāḥ as kināyah; ijārah, iʿārah and ibāḥah do not (they give only temporary benefit).',
        keyword: 'Lafẓ al-Hibah (لفظ الهبة)',
      },
      { term: 'Tamlīk', arabic: 'تَمْلِيكٌ', meaning: 'Conferring ownership', note: 'Valid for nikāḥ — implies permanent ownership (milk al-ʿayn).' },
      { term: 'Ijārah · Iʿārah · Ibāḥah', arabic: 'إِجَارَةٌ · إِعَارَةٌ · إِبَاحَةٌ', meaning: 'Hire · lending · declaring permissible', note: 'Do NOT contract a nikāḥ: they give only temporary use (manfaʿah).' },
    ],
  },
  {
    heading: 'Witnesses',
    terms: [
      { term: 'Shāhid (pl. Shuhūd)', arabic: 'شَاهِدٌ / شُهُودٌ', meaning: 'Witness', note: 'Two men, or one man and two women, who hear both statements together.', keyword: 'Shahādah (شهادة)' },
      { term: 'Shahādah', arabic: 'شَهَادَةٌ', meaning: 'Witnessing / testimony', note: 'Witnesses must be free, adult, sane and Muslim (for Muslims’ nikāḥ).', keyword: 'Shahādah (شهادة)' },
      { term: 'ʿAdālah', arabic: 'عَدَالَةٌ', meaning: 'Moral uprightness', note: 'Not a condition for nikāḥ witnesses: fāsiq witnesses are valid.', keyword: 'ʿAdālah (عدالة)' },
      { term: 'Maḥdūd fī Qadhf', arabic: 'مَحْدُودٌ فِي قَذْفٍ', meaning: 'One given the ḥadd for false accusation of zinā', note: 'Valid as a nikāḥ witness (taḥammul), though not accepted in court (adāʾ).' },
      { term: 'Taḥammul / Adāʾ', arabic: 'تَحَمُّلٌ / أَدَاءٌ', meaning: 'Bearing witness at the event / giving testimony in court' },
      { term: 'Dhimmī / Dhimmiyyah', arabic: 'ذِمِّيٌّ / ذِمِّيَّةٌ', meaning: 'Non-Muslim living under Muslim rule by covenant', note: 'Muslim man + dhimmiyyah with two dhimmī witnesses: valid (Abū Ḥanīfah, Abū Yūsuf); invalid (Muḥammad, Zufar).', keyword: 'Dhimmī (ذمي)' },
    ],
  },
  {
    heading: 'Prohibited women',
    terms: [
      { term: 'Muḥarramāt', arabic: 'مُحَرَّمَاتٌ', meaning: 'Women one may not marry', keyword: 'Muḥarramāt (محرمات)' },
      { term: 'Muʾabbad / Muʾaqqat', arabic: 'مُؤَبَّدٌ / مُؤَقَّتٌ', meaning: 'Permanent / temporary (prohibition)' },
      { term: 'Nasab', arabic: 'نَسَبٌ', meaning: 'Blood lineage', note: 'Seven groups: mothers, daughters, sisters, paternal & maternal aunts, nieces (brother’s & sister’s daughters).', keyword: 'Nasab (نسب)' },
      { term: 'Muṣāharah', arabic: 'مُصَاهَرَةٌ', meaning: 'Affinity (in-law relation)', note: 'Wife’s mother; stepdaughter (if he consummated with her mother); father’s wife; son’s wife.', keyword: 'Muṣāharah (مصاهرة)' },
      { term: 'Rabībah', arabic: 'رَبِيبَةٌ', meaning: 'Stepdaughter', note: '«فِي حِجْرِهِ» — raised in his care; unlawful once he consummated with her mother.' },
      { term: 'Dakhala bihā', arabic: 'دَخَلَ بِهَا', meaning: 'Consummated the marriage with her' },
      { term: 'Raḍāʿah', arabic: 'رَضَاعَةٌ', meaning: 'Fosterage (breastfeeding)', note: '«يَحْرُمُ مِنَ الرَّضَاعِ مَا يَحْرُمُ مِنَ النَّسَبِ».', keyword: 'Raḍāʿah (رضاعة)' },
      { term: 'Zinā', arabic: 'زِنًا', meaning: 'Unlawful intercourse', note: 'For the Ḥanafīs it makes her mother and daughter unlawful to him (ḥurmat al-muṣāharah).', keyword: 'Zinā (زنا)' },
      { term: 'Juzʾiyyah', arabic: 'جُزْئِيَّةٌ', meaning: '“Partness” — the bond created by intercourse', note: 'Ḥanafī reason for the zinā prohibition.' },
      { term: 'al-Jamʿ', arabic: 'الْجَمْعُ', meaning: 'Combining two women in marriage', note: 'Two sisters; a woman and her paternal/maternal aunt; a woman and her niece.', keyword: 'al-Jamʿ (الجمع)' },
      { term: 'Qāʿidah of al-jamʿ', arabic: 'قَاعِدَةُ الْجَمْعِ', meaning: 'The two-way rule', note: 'Not allowed if, taking either woman as a man, he could not marry the other.' },
      { term: 'ʿIddah', arabic: 'عِدَّةٌ', meaning: 'Waiting period after divorce or death', note: 'He may not marry her sister during the ʿiddah of a bāʾin divorce (Ḥanafī).', keyword: 'ʿIddah (عدة)' },
      { term: 'Ṭalāq Bāʾin', arabic: 'طَلَاقٌ بَائِنٌ', meaning: 'Irrevocable divorce', keyword: 'Ṭalāq Bāʾin (طلاق بائن)' },
      { term: 'Milk al-Yamīn', arabic: 'مِلْكُ الْيَمِينِ', meaning: 'Ownership of a slave', note: 'A master may not marry his own bondwoman; a woman may not marry her own bondman.', keyword: 'Milk al-Yamīn (ملك اليمين)' },
      { term: 'Mawlā', arabic: 'مَوْلًى', meaning: 'Master (here); also freed slave or patron' },
      { term: 'Kitābiyyah', arabic: 'كِتَابِيَّةٌ', meaning: 'Woman of the People of the Book (Jewish/Christian)', note: 'Lawful for a Muslim man (5:5).', keyword: 'Kitābiyyah (كتابية)' },
      { term: 'Majūsiyyah', arabic: 'مَجُوسِيَّةٌ', meaning: 'Zoroastrian woman', note: 'Not lawful.' },
      { term: 'Wathaniyyah', arabic: 'وَثَنِيَّةٌ', meaning: 'Idolatress', note: 'Not lawful (2:221).' },
      { term: 'Ṣābiʾah', arabic: 'صَابِئَةٌ', meaning: 'Sabian woman', note: 'Lawful if she has a prophet and scripture (Abū Ḥanīfah); not if star-worshipping (Ṣāḥibayn).' },
      { term: 'Iḥrām / Muḥrim', arabic: 'إِحْرَامٌ / مُحْرِمٌ', meaning: 'Pilgrim sanctity / one in it', note: 'Nikāḥ is valid in iḥrām; only intercourse is forbidden.', keyword: 'Iḥrām (إحرام)' },
    ],
  },
  {
    heading: 'Guardianship & consent',
    terms: [
      { term: 'Walī', arabic: 'وَلِيٌّ', meaning: 'Guardian (for marriage)', keyword: 'Walāyah (ولاية)' },
      { term: 'Walāyah', arabic: 'وِلَايَةٌ', meaning: 'Guardianship / authority', note: 'Not held by a slave, minor, insane person, or a kāfir over a Muslim.', keyword: 'Walāyah (ولاية)' },
      { term: 'Ḥurrah · Bālighah · ʿĀqilah', arabic: 'حُرَّةٌ · بَالِغَةٌ · عَاقِلَةٌ', meaning: 'Free · adult · sane (woman)', note: 'Such a woman’s nikāḥ is valid by her own consent without a walī (Abū Ḥanīfah).' },
      { term: 'Ijbār', arabic: 'إِجْبَارٌ', meaning: 'Compelling into marriage', note: 'A guardian cannot compel an adult, sane virgin.', keyword: 'Ijbār (إجبار)' },
      { term: 'Riḍā / Idhn', arabic: 'رِضًا / إِذْنٌ', meaning: 'Consent / permission', keyword: 'Riḍā (رضا)' },
      { term: 'Bikr', arabic: 'بِكْرٌ', meaning: 'Virgin', note: 'Consent by silence (ṣumāt), smiling, or weeping without sound.', keyword: 'Bikr & Thayyib (بكر وثيب)' },
      { term: 'Thayyib', arabic: 'ثَيِّبٌ', meaning: 'Non-virgin (previously married)', note: 'Consent must be spoken (bi-l-qawl).', keyword: 'Bikr & Thayyib (بكر وثيب)' },
      { term: 'Ṣumāt / Sukūt', arabic: 'صُمَاتٌ / سُكُوتٌ', meaning: 'Silence', note: '«وَإِذْنُهَا صُمَاتُهَا».' },
      { term: 'Ṣaghīr / Ṣaghīrah', arabic: 'صَغِيرٌ / صَغِيرَةٌ', meaning: 'Minor boy / girl' },
      { term: 'Khiyār al-Bulūgh', arabic: 'خِيَارُ الْبُلُوغِ', meaning: 'Option at puberty', note: 'None if father/grandfather married them off; yes if any other guardian did. Annulment needs a judge.', keyword: 'Khiyār al-Bulūgh (خيار البلوغ)' },
      { term: 'Faskh', arabic: 'فَسْخٌ', meaning: 'Annulment' },
      { term: 'Shafaqah', arabic: 'شَفَقَةٌ', meaning: 'Compassion', note: 'Complete in father and grandfather — hence no option of puberty.' },
      { term: 'ʿAṣabah', arabic: 'عَصَبَةٌ', meaning: 'Agnatic male relatives', note: 'Guardians in the order of inheritance.', keyword: 'ʿAṣabah (عصبة)' },
      { term: 'Dhawū al-Arḥām', arabic: 'ذَوُو الْأَرْحَامِ', meaning: 'Non-agnatic relatives (e.g. mother, sister, maternal aunt)', note: 'May marry off a dependent when there are no ʿaṣabah (Abū Ḥanīfah).' },
      { term: 'Mawlā al-ʿAtāqah', arabic: 'مَوْلَى الْعَتَاقَةِ', meaning: 'Former master who freed her' },
      { term: 'Ghaybah Munqaṭiʿah', arabic: 'غَيْبَةٌ مُنْقَطِعَةٌ', meaning: 'Cut-off absence', note: 'Where caravans reach once a year → guardianship passes to the next guardian.', keyword: 'Ghaybah Munqaṭiʿah (غيبة منقطعة)' },
    ],
  },
  {
    heading: 'Kafāʾah & mahr',
    terms: [
      { term: 'Kafāʾah', arabic: 'كَفَاءَةٌ', meaning: 'Compatibility of the groom', note: 'Four criteria: nasab, dīn, māl, ṣanāʾiʿ (Hidāyah adds ḥurriyyah).', keyword: 'Kafāʾah (كفاءة)' },
      { term: 'Kufʾ', arabic: 'كُفْءٌ', meaning: 'A suitable equal', keyword: 'Kafāʾah (كفاءة)' },
      { term: 'Tafrīq', arabic: 'تَفْرِيقٌ', meaning: 'Judicial separation', note: 'The ʿaṣabah may demand it if she marries a non-kufʾ.' },
      { term: 'Nafaqah', arabic: 'نَفَقَةٌ', meaning: 'Maintenance' },
      { term: 'Mahr', arabic: 'مَهْرٌ', meaning: 'Dower', note: 'Minimum ten dirhams; less is raised to ten.', keyword: 'Mahr (مهر)' },
      { term: 'al-Musammā', arabic: 'الْمُسَمَّى', meaning: 'The named dower', note: 'Full on consummation, valid seclusion or death; half if divorced before them.', keyword: 'Mahr (مهر)' },
      { term: 'Mahr al-Mithl', arabic: 'مَهْرُ الْمِثْلِ', meaning: 'Standard peer dower', note: 'Due when no mahr was named and he consummates, has valid seclusion or dies.', keyword: 'Mahr al-Mithl (مهر المثل)' },
      { term: 'Khalwah Ṣaḥīḥah', arabic: 'خَلْوَةٌ صَحِيحَةٌ', meaning: 'Valid seclusion', note: 'No impediment such as illness, a fast, iḥrām or menstruation.' },
      { term: 'Mutʿat al-Ṭalāq', arabic: 'مُتْعَةُ الطَّلَاقِ', meaning: 'Gift of consolation', note: 'No mahr named + divorce before consummation → three garments of her peers’ standard.', keyword: 'Mutʿat al-Ṭalāq (متعة الطلاق)' },
    ],
  },
  {
    heading: 'Disputes',
    terms: [
      { term: 'Ikhtilāf', arabic: 'اخْتِلَافٌ', meaning: 'Scholarly disagreement', keyword: 'Ikhtilāf (اختلاف)' },
      { term: 'al-Ṣāḥibayn', arabic: 'الصَّاحِبَانِ', meaning: 'The two companions: Abū Yūsuf and Muḥammad', keyword: 'Ṣāḥibayn (صاحبين)' },
      { term: 'ʿInda Abī Ḥanīfah', arabic: 'عِنْدَ أَبِي حَنِيفَةَ', meaning: '“According to Abū Ḥanīfah”', note: 'Signals a dispute: usually a companion differs.' },
    ],
  },
];

const SHASHI: GlossaryGroup[] = [
  {
    heading: 'Istiʿārah (borrowing)',
    terms: [
      { term: 'Istiʿārah', arabic: 'اسْتِعَارَةٌ', meaning: 'Borrowing a word for another meaning', note: 'Using a word figuratively because of a connection (ittiṣāl) between the literal and figurative meaning.', keyword: 'Istiʿārah (استعارة)' },
      { term: 'Ḥaqīqah', arabic: 'حَقِيقَةٌ', meaning: 'Literal meaning' },
      { term: 'Majāz', arabic: 'مَجَازٌ', meaning: 'Figurative meaning', keyword: 'Majāz (مجاز)' },
      { term: 'Ittiṣāl', arabic: 'اتِّصَالٌ', meaning: 'Connection (between two meanings)' },
      { term: 'Muṭṭaridah', arabic: 'مُطَّرِدَةٌ', meaning: 'Runs consistently / applies regularly' },
      { term: 'ʿIllah', arabic: 'عِلَّةٌ', meaning: 'Effective cause', note: 'ʿIllah ↔ ḥukm: borrowing valid BOTH ways (e.g. buying ↔ owning).', keyword: 'ʿIllah (علة)' },
      { term: 'Ḥukm', arabic: 'حُكْمٌ', meaning: 'Ruling / legal effect', keyword: 'Ḥukm (حكم)' },
      { term: 'Sabab Maḥḍ', arabic: 'سَبَبٌ مَحْضٌ', meaning: 'Pure cause', note: 'Sabab ↔ ḥukm: borrowing valid ONE way only — the root for the branch.', keyword: 'Sabab Maḥḍ (سبب محض)' },
      { term: 'Aṣl / Farʿ', arabic: 'أَصْلٌ / فَرْعٌ', meaning: 'Root (the cause) / branch (the ruling)' },
      { term: 'Ṭarafayn', arabic: 'الطَّرَفَانِ', meaning: 'Both sides' },
      { term: 'Shirāʾ / Milk', arabic: 'شِرَاءٌ / مِلْكٌ', meaning: 'Buying / ownership', note: 'Buying is the ʿillah of ownership.' },
      { term: 'Diyānatan', arabic: 'دِيَانَةً', meaning: 'Between him and Allah', keyword: 'Diyānah & Qaḍāʾ (ديانة وقضاء)' },
      { term: 'Qaḍāʾan', arabic: 'قَضَاءً', meaning: 'In court', note: 'Not believed in court where his claim lightens his liability.', keyword: 'Diyānah & Qaḍāʾ (ديانة وقضاء)' },
      { term: 'Tuhmah', arabic: 'تُهْمَةٌ', meaning: 'Suspicion (of evasion)' },
      { term: 'Taḥrīr', arabic: 'تَحْرِيرٌ', meaning: 'Freeing a slave', note: '«حَرَّرْتُكِ» to a wife with intention → bāʾin divorce.', keyword: 'Taḥrīr (تحرير)' },
      { term: 'Milk al-Raqabah', arabic: 'مِلْكُ الرَّقَبَةِ', meaning: 'Ownership of the person' },
      { term: 'Milk al-Buḍʿ / al-Mutʿah', arabic: 'مِلْكُ الْبُضْعِ / الْمُتْعَةِ', meaning: 'Right of intimacy / enjoyment' },
      { term: 'Rajʿī', arabic: 'رَجْعِيٌّ', meaning: 'Revocable (divorce)', note: 'For the Ḥanafīs it does not remove milk al-mutʿah.', keyword: 'Rajʿī (رجعي)' },
      { term: 'Bāʾin', arabic: 'بَائِنٌ', meaning: 'Irrevocable (divorce)', keyword: 'Ṭalāq Bāʾin (طلاق بائن)' },
      { term: 'Hibah · Tamlīk · Bayʿ', arabic: 'هِبَةٌ · تَمْلِيكٌ · بَيْعٌ', meaning: 'Gift · conferring ownership · sale', note: 'Contract a nikāḥ (cause for ruling); a sale is not contracted with the word nikāḥ.', keyword: 'Lafẓ al-Hibah (لفظ الهبة)' },
      { term: 'Maḥall', arabic: 'مَحَلٌّ', meaning: 'Subject / locus', note: 'Where the maḥall fixes the majāz, no niyyah is needed.' },
      { term: 'Niyyah', arabic: 'نِيَّةٌ', meaning: 'Intention', keyword: 'Niyyah (نية)' },
      { term: 'Imkān al-Ḥaqīqah', arabic: 'إِمْكَانُ الْحَقِيقَةِ', meaning: 'Possibility of the literal meaning', note: 'A condition for majāz for the Ṣāḥibayn; met “in principle” (apostasy, Dār al-Ḥarb, capture) — like touching the sky.', keyword: 'Imkān al-Ḥaqīqah (إمكان الحقيقة)' },
      { term: 'Fī al-Jumlah', arabic: 'فِي الْجُمْلَةِ', meaning: 'In principle / in some case' },
      { term: 'Khalaf', arabic: 'خَلَفٌ', meaning: 'Successor / substitute', note: 'Abū Ḥanīfah: majāz is khalaf in speech; Ṣāḥibayn: in the ruling.' },
    ],
  },
  {
    heading: 'Ṣarīḥ & Kināyah',
    terms: [
      { term: 'Ṣarīḥ', arabic: 'صَرِيحٌ', meaning: 'Explicit', note: 'A word whose intended meaning is manifest. Needs no niyyah; works by any mode; rajʿī divorce; ḥudūd established.', keyword: 'Ṣarīḥ (صريح)' },
      { term: 'Kināyah', arabic: 'كِنَايَةٌ', meaning: 'Allusive', note: 'That whose meaning is concealed (مَا اسْتَتَرَ مَعْنَاهُ). Needs niyyah or dalālat al-ḥāl; bāʾin divorce; no ḥudūd.', keyword: 'Kināyah (كناية)' },
      { term: 'Ikhbār · Naʿt · Nidāʾ', arabic: 'إِخْبَارٌ · نَعْتٌ · نِدَاءٌ', meaning: 'Statement · description · calling', note: 'طَلَّقْتُكِ · أَنْتِ طَالِقٌ · يَا طَالِقُ — all ṣarīḥ.' },
      { term: 'Dalālat al-Ḥāl', arabic: 'دَلَالَةُ الْحَالِ', meaning: 'Indication of the situation', note: 'E.g. a discussion of divorce, or anger.', keyword: 'Dalālat al-Ḥāl (دلالة الحال)' },
      { term: 'Taraddud', arabic: 'تَرَدُّدٌ', meaning: 'Uncertainty (between meanings)' },
      { term: 'Mutaʿāraf', arabic: 'مُتَعَارَفٌ', meaning: 'Customary', note: 'Majāz before it becomes customary is like kināyah.' },
      { term: 'Baynūnah · Taḥrīm', arabic: 'بَيْنُونَةٌ · تَحْرِيمٌ', meaning: 'Separation · prohibition (kināyāt of divorce)', note: 'أَنْتِ بَائِنٌ · أَنْتِ حَرَامٌ · أَنْتِ بَتَّةٌ.' },
      { term: 'Rajʿah', arabic: 'رَجْعَةٌ', meaning: 'Taking a wife back after revocable divorce' },
      { term: 'Ḥudūd', arabic: 'حُدُودٌ', meaning: 'Fixed punishments', note: 'Not established by kināyah: vague confession, a mute’s gesture, «صَدَقْتَ».', keyword: 'Ḥudūd (حدود)' },
      { term: 'Shubhah', arabic: 'شُبْهَةٌ', meaning: 'Doubt', note: 'Ḥudūd are averted by doubt.', keyword: 'Shubhah (شبهة)' },
      { term: 'Akhras · Ishārah', arabic: 'أَخْرَسُ · إِشَارَةٌ', meaning: 'Mute person · gesture' },
      { term: 'Tayammum', arabic: 'تَيَمُّمٌ', meaning: 'Dry ablution', note: 'Ḥanafī: full purity («لِيُطَهِّرَكُمْ» is ṣarīḥ). Shāfiʿī: purity of necessity, or a cover for ḥadath.', keyword: 'Tayammum (تيمم)' },
      { term: 'Ṭahārah Ḍarūriyyah', arabic: 'طَهَارَةٌ ضَرُورِيَّةٌ', meaning: 'Purity of necessity (Shāfiʿī view 1)', keyword: 'Ṭahārah (طهارة)' },
      { term: 'Sātir lil-Ḥadath', arabic: 'سَاتِرٌ لِلْحَدَثِ', meaning: 'A cover for ritual impurity (Shāfiʿī view 2)' },
    ],
  },
  {
    heading: 'al-Mutaqābilāt — the clear four',
    terms: [
      { term: 'Mutaqābilāt', arabic: 'مُتَقَابِلَاتٌ', meaning: 'Opposing categories', note: 'Ẓāhir → Naṣṣ → Mufassar → Muḥkam vs Khafī → Mushkil → Mujmal → Mutashābih.', keyword: 'Mutaqābilāt (متقابلات)' },
      { term: 'Ẓāhir', arabic: 'ظَاهِرٌ', meaning: 'Manifest', note: 'Meaning clear by the very hearing, without reflection. Accepts taʾwīl and takhṣīṣ.', keyword: 'Ẓāhir (ظاهر)' },
      { term: 'Naṣṣ', arabic: 'نَصٌّ', meaning: 'Text — what the speech was brought for', note: 'مَا سِيقَ الْكَلَامُ لِأَجْلِهِ. Stronger than ẓāhir; prevails in conflict.', keyword: 'Naṣṣ (نص)' },
      { term: 'Mufassar', arabic: 'مُفَسَّرٌ', meaning: 'Elaborated', note: 'Clarified by the speaker; no taʾwīl or takhṣīṣ; accepts naskh (in the Prophet’s lifetime).', keyword: 'Mufassar (مفسر)' },
      { term: 'Muḥkam', arabic: 'مُحْكَمٌ', meaning: 'Decisive', note: 'No taʾwīl, takhṣīṣ or naskh — e.g. «إِنَّ اللَّهَ بِكُلِّ شَيْءٍ عَلِيمٌ».', keyword: 'Muḥkam (محكم)' },
      { term: 'Taʾwīl', arabic: 'تَأْوِيلٌ', meaning: 'Interpretation (to another meaning)', keyword: 'Taʾwīl (تأويل)' },
      { term: 'Takhṣīṣ', arabic: 'تَخْصِيصٌ', meaning: 'Specification (narrowing a general word)', keyword: 'Takhṣīṣ (تخصيص)' },
      { term: 'Naskh', arabic: 'نَسْخٌ', meaning: 'Abrogation', note: 'The difference between mufassar (accepts it) and muḥkam (does not).', keyword: 'Naskh (نسخ)' },
      { term: 'Khāṣṣ / ʿĀmm', arabic: 'خَاصٌّ / عَامٌّ', meaning: 'Specific / general', note: 'Ẓāhir and naṣṣ must be acted on whether ʿāmm or khāṣṣ.', keyword: 'Khāṣṣ & ʿĀmm (خاص وعام)' },
      { term: 'Ishārah', arabic: 'إِشَارَةٌ', meaning: 'Indication (of the text)', note: '2:236 indicates nikāḥ is valid without naming a mahr.', keyword: 'Ishārah (إشارة)' },
      { term: 'Muqābalah', arabic: 'مُقَابَلَةٌ', meaning: 'Conflict / setting against each other', note: 'The difference between ẓāhir and naṣṣ shows only here.' },
      { term: 'Muʾawwal', arabic: 'مُؤَوَّلٌ', meaning: 'Interpreted (open to interpretation)', note: '«لَيْسَ فِي الْخَضْرَوَاتِ صَدَقَةٌ».' },
      { term: 'ʿUshr', arabic: 'عُشْرٌ', meaning: 'One tenth (zakāh on produce)', keyword: 'ʿUshr (عشر)' },
      { term: 'Walāʾ', arabic: 'وَلَاءٌ', meaning: 'Clientage — the freer’s tie to the freed' },
      { term: 'Nikāḥ al-Mutʿah', arabic: 'نِكَاحُ الْمُتْعَةِ', meaning: 'Temporary marriage', note: '«تَزَوَّجْتُ فُلَانَةَ شَهْرًا» — mufassar in mutʿah; not a nikāḥ.', keyword: 'Nikāḥ al-Mutʿah (نكاح المتعة)' },
    ],
  },
  {
    heading: 'al-Mutaqābilāt — the obscure four',
    terms: [
      { term: 'Khafī', arabic: 'خَفِيٌّ', meaning: 'Hidden — opposite of ẓāhir', note: 'Hidden by something extraneous, not the wording (ṭarrār, nabbāsh, lūṭī). Ruling: investigate (ṭalab).', keyword: 'Khafī (خفي)' },
      { term: 'Mushkil', arabic: 'مُشْكِلٌ', meaning: 'Problematic — opposite of naṣṣ', note: 'Entered among its likes; needs ṭalab then taʾammul. Matn: «لَا يَأْتَدِمُ».', keyword: 'Mushkil (مشكل)' },
      { term: 'Mujmal', arabic: 'مُجْمَلٌ', meaning: 'Unelaborated — opposite of mufassar', note: 'Bears several meanings; known only by the speaker’s bayān — «وَحَرَّمَ الرِّبَا».', keyword: 'Mujmal (مجمل)' },
      { term: 'Mutashābih', arabic: 'مُتَشَابِهٌ', meaning: 'Ambiguous — opposite of muḥkam', note: 'Deepest obscurity — the muqaṭṭaʿāt. Believe it is true until the bayān comes.', keyword: 'Mutashābih (متشابه)' },
      { term: 'Ṭalab · Taʾammul', arabic: 'طَلَبٌ · تَأَمُّلٌ', meaning: 'Investigation · reflection' },
      { term: 'Bayān', arabic: 'بَيَانٌ', meaning: 'Explanation (from the Lawgiver)' },
      { term: 'Ṭarrār', arabic: 'طَرَّارٌ', meaning: 'Pickpocket' },
      { term: 'Nabbāsh', arabic: 'نَبَّاشٌ', meaning: 'Grave-robber (of shrouds)' },
      { term: 'Lūṭī', arabic: 'لُوطِيٌّ', meaning: 'Sodomite' },
      { term: 'Idām / Yaʾtadim', arabic: 'إِدَامٌ / يَأْتَدِمُ', meaning: 'Condiment eaten with bread / to eat a condiment' },
      { term: 'Ribā', arabic: 'رِبًا', meaning: 'Usury', note: 'Mujmal: not any increase, but increase without counter-value in like measured goods.', keyword: 'Ribā (ربا)' },
      { term: 'al-Ḥurūf al-Muqaṭṭaʿāt', arabic: 'الْحُرُوفُ الْمُقَطَّعَاتُ', meaning: 'Disjointed letters (الم، حم)' },
    ],
  },
];

const ARBAUN: GlossaryGroup[] = [
  {
    heading: 'Ḥadīth 1 — intention',
    terms: [
      { term: 'Niyyah (pl. Niyyāt)', arabic: 'نِيَّةٌ / نِيَّاتٌ', meaning: 'Intention', note: 'Ḥanafī: deeds’ reward is by intentions; Shāfiʿī: their validity.', keyword: 'Niyyah (نية)' },
      { term: 'Innamā', arabic: 'إِنَّمَا', meaning: '“Only” — particle of restriction (ḥaṣr)' },
      { term: 'Hijrah', arabic: 'هِجْرَةٌ', meaning: 'Emigration', keyword: 'Hijrah (هجرة)' },
      { term: 'Ikhlāṣ', arabic: 'إِخْلَاصٌ', meaning: 'Sincerity — acting for Allah alone', keyword: 'Ikhlāṣ (إخلاص)' },
      { term: 'Muqtaḍā', arabic: 'مُقْتَضًى', meaning: 'Word supplied so the speech is sound', note: 'لَا عُمُومَ لِلْمُقْتَضَى — it cannot be made general.' },
      { term: 'Sabab al-Wurūd', arabic: 'سَبَبُ الْوُرُودِ', meaning: 'Occasion of a ḥadīth' },
    ],
  },
  {
    heading: 'Ḥadīth 2 — Muʿādh and the sources of law',
    terms: [
      { term: 'Ijtihād', arabic: 'اجْتِهَادٌ', meaning: 'Exerting one’s judgement to reach a ruling', note: '«أَجْتَهِدُ رَأْيِي وَلَا آلُو».', keyword: 'Ijtihād (اجتهاد)' },
      { term: 'Raʾy', arabic: 'رَأْيٌ', meaning: 'Reasoned opinion (tied to the texts)' },
      { term: 'Lā Ālū', arabic: 'لَا آلُو', meaning: '“I will spare no effort”' },
      { term: 'Qiyās', arabic: 'قِيَاسٌ', meaning: 'Analogy', note: 'Muʿādh’s ḥadīth is cited as proof for qiyās.', keyword: 'Qiyās (قياس)' },
      { term: 'Sunnah', arabic: 'سُنَّةٌ', meaning: 'The Prophet’s ﷺ way — second source', keyword: 'Sunnah (سنة)' },
      { term: 'Kitāb · Sunnah · Ijmāʿ · Qiyās', arabic: 'الْكِتَابُ · السُّنَّةُ · الْإِجْمَاعُ · الْقِيَاسُ', meaning: 'The four sources of law' },
      { term: 'Qaḍāʾ', arabic: 'قَضَاءٌ', meaning: 'Judging between people', keyword: 'Qaḍāʾ (قضاء)' },
    ],
  },
  {
    heading: 'Ḥadīth 3 — Fajr in the light',
    terms: [
      { term: 'Isfār', arabic: 'إِسْفَارٌ', meaning: 'Praying Fajr once the dawn light has spread', note: 'Mustaḥabb (Ḥanafī): time for 40–60 verses with tartīl, and to repeat before sunrise.', keyword: 'Isfār (إسفار)' },
      { term: 'Taghlīs', arabic: 'تَغْلِيسٌ', meaning: 'Praying Fajr in the dark (ghalas)', note: 'Preferred by the Shāfiʿīs; Ḥanafīs only at Muzdalifah.', keyword: 'Taghlīs (تغليس)' },
      { term: 'Ghalas', arabic: 'غَلَسٌ', meaning: 'The darkness at the end of the night' },
      { term: 'Tanwīr', arabic: 'تَنْوِيرٌ', meaning: 'Lightening the prayer — same as isfār', note: 'al-Nakhaʿī: the Companions agreed on nothing as on tanwīr.' },
      { term: 'Qawlī / Fiʿlī', arabic: 'قَوْلِيٌّ / فِعْلِيٌّ', meaning: 'A ḥadīth of the Prophet’s ﷺ words / of his actions', note: 'When they conflict, the qawlī takes precedence.' },
    ],
  },
  {
    heading: 'Ḥadīths 4–5 — Ẓuhr and the heat',
    terms: [
      { term: 'Ibrād', arabic: 'إِبْرَادٌ', meaning: 'Delaying Ẓuhr until the heat breaks', note: 'Mustaḥabb in summer (Ḥanafī) — after one mithl.', keyword: 'Ibrād (إبراد)' },
      { term: 'Mithl / Mithlayn', arabic: 'مِثْلٌ / مِثْلَانِ', meaning: 'A shadow equal to / twice an object’s length', note: 'Abū Ḥanīfah: Ẓuhr lasts until two mithls.', keyword: 'Mithlayn (مثلين)' },
      { term: 'Fayʾ al-Zawāl', arabic: 'فَيْءُ الزَّوَالِ', meaning: 'The shadow present at midday — not counted in the mithl' },
      { term: 'Tulūl', arabic: 'تُلُولٌ', meaning: 'Mounds (sing. tall)', note: 'Their shadow equals them only after upright objects pass one mithl.' },
      { term: 'Fayḥ Jahannam', arabic: 'فَيْحُ جَهَنَّمَ', meaning: 'The raging blast of Hell' },
      { term: 'Naskh', arabic: 'نَسْخٌ', meaning: 'Abrogation', note: 'Jibrīl’s ḥadīth on ʿAṣr is abrogated by the later ḥadīth of Abū Dharr.', keyword: 'Naskh (نسخ)' },
    ],
  },
  {
    heading: 'Ḥadīths 6–8 — ʿAṣr, Maghrib and ʿIshāʾ',
    terms: [
      { term: 'Taʾkhīr al-ʿAṣr', arabic: 'تَأْخِيرُ الْعَصْرِ', meaning: 'Delaying ʿAṣr while the sun is still white and clear', keyword: 'Taʾkhīr al-ʿAṣr (تأخير العصر)' },
      { term: 'Bayḍāʾ Naqiyyah', arabic: 'بَيْضَاءُ نَقِيَّةٌ', meaning: '(The sun) white and clear — before it changes' },
      { term: 'Dulūk al-Shams', arabic: 'دُلُوكُ الشَّمْسِ', meaning: 'The sun passing its zenith (zawāl)' },
      { term: 'Shafaq', arabic: 'شَفَقٌ', meaning: 'Twilight after sunset', note: 'Abū Ḥanīfah: the whiteness; Ṣāḥibayn and Shāfiʿī: the redness.', keyword: 'Shafaq (شفق)' },
      { term: 'ʿAtamah', arabic: 'عَتَمَةٌ', meaning: 'Another name for ʿIshāʾ' },
      { term: 'Shaṭr al-Layl', arabic: 'شَطْرُ اللَّيْلِ', meaning: 'Half the night', note: 'ʿIshāʾ: delay to a third mustaḥabb, to half mubāḥ, after half makrūh.' },
      { term: 'Intiẓār al-Ṣalāh', arabic: 'انْتِظَارُ الصَّلَاةِ', meaning: 'Waiting for the prayer — counted as being in prayer', keyword: 'Intiẓār al-Ṣalāh (انتظار الصلاة)' },
    ],
  },
  {
    heading: 'Ḥadīth 9 — combining prayers',
    terms: [
      { term: 'Tafrīṭ', arabic: 'تَفْرِيطٌ', meaning: 'Negligence — leaving a prayer until the next one’s time', keyword: 'Tafrīṭ (تفريط)' },
      { term: 'Jamʿ Taqdīm', arabic: 'جَمْعُ تَقْدِيمٍ', meaning: 'Bringing the later prayer into the earlier one’s time', note: 'Ḥanafī: only at ʿArafah.' },
      { term: 'Jamʿ Taʾkhīr', arabic: 'جَمْعُ تَأْخِيرٍ', meaning: 'Delaying the earlier prayer into the later one’s time', note: 'Ḥanafī: only at Muzdalifah.' },
      { term: 'Jamʿ Ṣūrī', arabic: 'جَمْعٌ صُورِيٌّ', meaning: 'Apparent combining — each prayer at the edge of its own time', keyword: 'Jamʿ Ṣūrī (جمع صوري)' },
      { term: 'Kitāban Mawqūtā', arabic: 'كِتَابًا مَوْقُوتًا', meaning: '“An obligation with fixed times” (al-Nisāʾ 4:103)' },
    ],
  },
  {
    heading: 'Ḥadīths 10–12 — wuḍūʾ and its nullifiers',
    terms: [
      { term: 'Maḍmaḍah', arabic: 'مَضْمَضَةٌ', meaning: 'Rinsing the mouth', note: 'Sunnah in wuḍūʾ, farḍ in ghusl (Ḥanafī).', keyword: 'Maḍmaḍah (مضمضة)' },
      { term: 'Istinshāq', arabic: 'اسْتِنْشَاقٌ', meaning: 'Drawing water into the nose', note: 'Done separately from maḍmaḍah, thrice each with fresh water.', keyword: 'Istinshāq (استنشاق)' },
      { term: 'Masḥ al-Raqabah', arabic: 'مَسْحُ الرَّقَبَةِ', meaning: 'Wiping the back of the neck in wuḍūʾ', note: 'Mustaḥabb (Ḥanafī); wiping the throat is bidʿah.', keyword: 'Masḥ al-Raqabah (مسح الرقبة)' },
      { term: 'Ghull', arabic: 'غُلٌّ', meaning: 'Iron collar / shackle (of the people of Hell)' },
      { term: 'Ḍaʿīf ghayr Mawḍūʿ', arabic: 'ضَعِيفٌ غَيْرُ مَوْضُوعٍ', meaning: 'Weak but not fabricated', note: 'Enough to establish istiḥbāb in faḍāʾil (Ibn al-Humām).', keyword: 'Ḥadīth Ḍaʿīf (حديث ضعيف)' },
      { term: 'Qayʾ', arabic: 'قَيْءٌ', meaning: 'Vomit', note: 'Breaks wuḍūʾ if a mouthful (Ḥanafī).', keyword: 'Qayʾ (قيء)' },
      { term: 'Ruʿāf', arabic: 'رُعَافٌ', meaning: 'Nosebleed', keyword: 'Ruʿāf (رعاف)' },
      { term: 'Qalas', arabic: 'قَلَسٌ', meaning: 'Regurgitation from the stomach into the mouth' },
      { term: 'Madhy', arabic: 'مَذْيٌ', meaning: 'Pre-seminal fluid — breaks wuḍūʾ, no ghusl', keyword: 'Madhy (مذي)' },
      { term: 'Binā’', arabic: 'بِنَاءٌ', meaning: 'Continuing a prayer after renewing wuḍūʾ for an involuntary ḥadath', note: 'Ḥanafī: allowed if he does not speak; istiʾnāf is better.', keyword: 'Binā (بناء)' },
      { term: 'Istiʾnāf', arabic: 'اسْتِئْنَافٌ', meaning: 'Starting the prayer afresh' },
      { term: 'Mursal', arabic: 'مُرْسَلٌ', meaning: 'A ḥadīth whose chain omits the Companion', note: 'A proof for the Ḥanafīs when the narrator is trustworthy.', keyword: 'Mursal (مرسل)' },
    ],
  },
  {
    heading: 'Ḥadīths 13–14 — touching and tayammum',
    terms: [
      { term: 'Mass al-Dhakar', arabic: 'مَسُّ الذَّكَرِ', meaning: 'Touching the private part', note: 'Does not break wuḍūʾ (Ḥanafī) — «وَهَلْ هُوَ إِلَّا بَضْعَةٌ مِنْهُ».', keyword: 'Mass al-Dhakar (مس الذكر)' },
      { term: 'Baḍʿah', arabic: 'بَضْعَةٌ', meaning: 'A piece (of flesh)' },
      { term: 'Tayammum', arabic: 'تَيَمُّمٌ', meaning: 'Dry purification with earth; literally “to aim for”', keyword: 'Tayammum (تيمم)' },
      { term: 'Ḍarbatān', arabic: 'ضَرْبَتَانِ', meaning: 'Two strikes — one for the face, one for the arms', note: 'Ḥanafī and Shāfiʿī; Ḥanbalī: one strike.', keyword: 'Ḍarbatān (ضربتان)' },
      { term: 'Ṣaʿīd Ṭayyib', arabic: 'صَعِيدٌ طَيِّبٌ', meaning: 'Clean earth (al-Māʾidah 5:6)' },
      { term: 'Mirfaq (pl. Marāfiq)', arabic: 'مِرْفَقٌ / مَرَافِقُ', meaning: 'Elbow — included in wiping the arms', keyword: 'Mirfaq (مرفق)' },
    ],
  },
  {
    heading: 'Ḥadīth 15 — the adhān',
    terms: [
      { term: 'Adhān', arabic: 'أَذَانٌ', meaning: 'The call to prayer — 15 phrases (Ḥanafī)', keyword: 'Adhān (أذان)' },
      { term: 'Iqāmah', arabic: 'إِقَامَةٌ', meaning: 'The call to stand for prayer — in pairs, 17 phrases (Ḥanafī)', keyword: 'Iqāmah (إقامة)' },
      { term: 'Tarjīʿ', arabic: 'تَرْجِيعٌ', meaning: 'Saying the shahādahs quietly, then repeating them aloud', note: 'Not sunnah (Ḥanafī); Abū Maḥdhūrah’s was for teaching.', keyword: 'Tarjīʿ (ترجيع)' },
      { term: 'Mathnā Mathnā', arabic: 'مَثْنَى مَثْنَى', meaning: 'In pairs — each phrase twice' },
      { term: 'Furādā', arabic: 'فُرَادَى', meaning: 'Singly — the Shāfiʿī iqāmah' },
    ],
  },
  {
    heading: 'Ḥadīths 16–19 — opening the prayer',
    terms: [
      { term: 'Takbīr al-Taḥrīmah', arabic: 'تَكْبِيرَةُ التَّحْرِيمَةِ', meaning: 'The opening takbīr, which makes other actions unlawful', keyword: 'Takbīr al-Taḥrīmah (تكبيرة التحريمة)' },
      { term: 'Rafʿ al-Yadayn', arabic: 'رَفْعُ الْيَدَيْنِ', meaning: 'Raising the hands', note: 'Men: thumbs level with the ears (Ḥanafī).', keyword: 'Rafʿ al-Yadayn (رفع اليدين)' },
      { term: 'Ibhām', arabic: 'إِبْهَامٌ', meaning: 'Thumb' },
      { term: 'Thanāʾ', arabic: 'ثَنَاءٌ', meaning: 'The opening praise «سُبْحَانَكَ اللَّهُمَّ …»', keyword: 'Thanāʾ (ثناء)' },
      { term: 'Jadd', arabic: 'جَدٌّ', meaning: 'Majesty, greatness (in «تَعَالَى جَدُّكَ»)' },
      { term: 'Duʿāʾ al-Istiftāḥ', arabic: 'دُعَاءُ الِاسْتِفْتَاحِ', meaning: 'The opening supplication of the prayer', note: 'Ḥanafī: the thanāʾ; others are for tahajjud.', keyword: 'Duʿāʾ al-Istiftāḥ (دعاء الاستفتاح)' },
      { term: 'Waḍʿ al-Yamīn ʿalā al-Shimāl', arabic: 'وَضْعُ الْيَمِينِ عَلَى الشِّمَالِ', meaning: 'Placing the right hand over the left', keyword: 'Waḍʿ al-Yadayn (وضع اليدين)' },
      { term: 'Taḥt al-Surrah', arabic: 'تَحْتَ السُّرَّةِ', meaning: 'Below the navel — where men place the hands (Ḥanafī)', keyword: 'Taḥt al-Surrah (تحت السرة)' },
      { term: 'Jarḥ Mubham', arabic: 'جَرْحٌ مُبْهَمٌ', meaning: 'Vague, unexplained criticism of a narrator — not accepted', keyword: 'Jarḥ Mubham (جرح مبهم)' },
      { term: 'al-Ithbāt Muqaddam ʿalā al-Nafy', arabic: 'الْإِثْبَاتُ مُقَدَّمٌ عَلَى النَّفْيِ', meaning: 'Affirmation takes precedence over negation' },
      { term: 'Basmalah', arabic: 'بَسْمَلَةٌ', meaning: 'Saying «بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ»', note: 'Ḥanafī: quietly; not a verse of the Fātiḥah.', keyword: 'Basmalah (بسملة)' },
      { term: 'Jahr / Sirr', arabic: 'جَهْرٌ / سِرٌّ', meaning: 'Aloud / quietly', keyword: 'Jahr (جهر)' },
    ],
  },
  {
    heading: 'Ḥadīths 20–22 — behind the imām and āmīn',
    terms: [
      { term: 'Qirāʾah Khalf al-Imām', arabic: 'الْقِرَاءَةُ خَلْفَ الْإِمَامِ', meaning: 'Reciting behind the imām', note: 'Ḥanafī: the follower does not recite — makrūh taḥrīman.', keyword: 'Qirāʾah Khalf al-Imām (القراءة خلف الإمام)' },
      { term: 'Inṣāt', arabic: 'إِنْصَاتٌ', meaning: 'Being silent in order to listen', note: '«وَإِذَا قَرَأَ فَأَنْصِتُوا».', keyword: 'Inṣāt (إنصات)' },
      { term: 'Istimāʿ', arabic: 'اسْتِمَاعٌ', meaning: 'Attentive listening (al-Aʿrāf 7:204)' },
      { term: 'Muqtadī / Munfarid', arabic: 'مُقْتَدٍ / مُنْفَرِدٌ', meaning: 'A follower of the imām / one praying alone', keyword: 'Muqtadī (مقتدي)' },
      { term: 'Tadlīs / Mudallis', arabic: 'تَدْلِيسٌ / مُدَلِّسٌ', meaning: 'Hiding a gap in the chain / a narrator who does so', note: 'A mudallis narrating with ʿan is not a proof (Makḥūl).', keyword: 'Tadlīs (تدليس)' },
      { term: 'Muʿanʿan', arabic: 'مُعَنْعَنٌ', meaning: 'Narrated with “ʿan” (from), not “ḥaddathanā”' },
      { term: 'Mastūr al-Ḥāl', arabic: 'مَسْتُورُ الْحَالِ', meaning: 'A narrator whose reliability is unknown' },
      { term: 'Āmīn', arabic: 'آمِينَ', meaning: '“O Allah, answer” — said after the Fātiḥah', note: 'Ḥanafī: quietly.', keyword: 'Āmīn (آمين)' },
      { term: 'Ikhfāʾ', arabic: 'إِخْفَاءٌ', meaning: 'Saying something quietly', note: 'The root rule in duʿāʾ (al-Aʿrāf 7:55).', keyword: 'Ikhfāʾ (إخفاء)' },
      { term: 'Taʾmīn', arabic: 'تَأْمِينٌ', meaning: 'Saying āmīn', note: '«إِذَا أَمَّنَ» = «إِذَا أَرَادَ التَّأْمِينَ».' },
    ],
  },
  {
    heading: 'Ḥadīths 23–25 — āmīn and raising the hands',
    terms: [
      { term: 'Saktatān', arabic: 'سَكْتَتَانِ', meaning: 'The two pauses of the imām', note: 'Samurah: at the opening (thanāʾ) and after «وَلَا الضَّالِّينَ» (a silent āmīn).', keyword: 'Saktatān (سكتتان)' },
      { term: 'Kunyah', arabic: 'كُنْيَةٌ', meaning: 'An agnomen — “Abū so-and-so”', note: 'Ḥujr ibn ʿAnbas had two: Abū al-ʿAnbas and Abū al-Sakan.' },
      { term: 'Khafḍ al-Ṣawt / Madd al-Ṣawt', arabic: 'خَفْضُ الصَّوْتِ / مَدُّ الصَّوْتِ', meaning: 'Lowering the voice / extending the voice', note: 'Shuʿbah’s and Sufyān’s wordings of Wāʾil’s āmīn.' },
      { term: 'Khayl Shums', arabic: 'خَيْلٌ شُمْسٌ', meaning: 'Restive horses that will not keep still' },
      { term: 'Sukūn fī al-Ṣalāh', arabic: 'السُّكُونُ فِي الصَّلَاةِ', meaning: 'Calm, stillness in the prayer', note: '«اسْكُنُوا فِي الصَّلَاةِ».', keyword: 'Sukūn fī al-Ṣalāh (سكون في الصلاة)' },
      { term: 'Īmāʾ / Ishārah', arabic: 'إِيمَاءٌ / إِشَارَةٌ', meaning: 'Gesturing / pointing with the hands', note: 'The separate ḥadīth on gesturing at the salām.' },
      { term: 'Tark al-Rafʿ', arabic: 'تَرْكُ رَفْعِ الْيَدَيْنِ', meaning: 'Not raising the hands after the opening takbīr', note: 'Ibn Masʿūd: «فَلَمْ يَرْفَعْ يَدَيْهِ إِلَّا مَرَّةً».', keyword: 'Tark Rafʿ al-Yadayn (ترك رفع اليدين)' },
      { term: 'Thiqah', arabic: 'ثِقَةٌ', meaning: 'A reliable narrator', note: 'ʿĀṣim ibn Kulayb — thiqah per al-Nasāʾī and Ibn Maʿīn.', keyword: 'Thiqah (ثقة)' },
    ],
  },
  {
    heading: 'Ḥadīths 26–28 — rukūʿ to sajdah',
    terms: [
      { term: 'Tasmīʿ', arabic: 'تَسْمِيعٌ', meaning: 'Saying «سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ»', note: 'The imām’s part.', keyword: 'Tasmīʿ (تسميع)' },
      { term: 'Taḥmīd', arabic: 'تَحْمِيدٌ', meaning: 'Saying «رَبَّنَا لَكَ الْحَمْدُ»', note: 'The follower’s part.', keyword: 'Taḥmīd (تحميد)' },
      { term: 'Qawmah', arabic: 'قَوْمَةٌ', meaning: 'Standing up straight after rukūʿ', keyword: 'Qawmah (قومة)' },
      { term: 'Taṭawwuʿ', arabic: 'تَطَوُّعٌ', meaning: 'A voluntary (nafl) prayer' },
      { term: 'al-Hawiyy li-l-Sujūd', arabic: 'الْهُوِيُّ لِلسُّجُودِ', meaning: 'Going down into sajdah', note: 'Knees, then hands, then the face.', keyword: 'Hawiyy li-l-Sujūd (الهوي للسجود)' },
      { term: 'Nuhūḍ', arabic: 'نُهُوضٌ', meaning: 'Rising / getting up', keyword: 'Nuhūḍ (نهوض)' },
      { term: 'Burūk al-Baʿīr', arabic: 'بُرُوكُ الْبَعِيرِ', meaning: 'The kneeling of a camel', note: 'Abū Hurayrah’s ḥadīth — the Mālikī proof for hands first.' },
      { term: 'Sajdah (pl. Sujūd)', arabic: 'سَجْدَةٌ', meaning: 'Prostration', keyword: 'Sajdah (سجدة)' },
      { term: 'Ārāb (sing. Irb)', arabic: 'آرَابٌ', meaning: 'Limbs — the seven limbs of sajdah', keyword: 'Aʿḍāʾ al-Sujūd (أعضاء السجود)' },
      { term: 'Jabhah and Anf', arabic: 'الْجَبْهَةُ وَالْأَنْفُ', meaning: 'Forehead and nose', note: 'Counted as one limb.', keyword: 'Jabhah (جبهة)' },
    ],
  },
  {
    heading: 'Ḥadīths 29–32 — sajdah, sitting and tashahhud',
    terms: [
      { term: 'Ḍamm', arabic: 'ضَمٌّ', meaning: 'Drawing the limbs together', note: 'A woman’s sajdah: «فَضُمَّا بَعْضَ اللَّحْمِ إِلَى الْأَرْضِ».', keyword: 'Sajdat al-Marʾah (سجدة المرأة)' },
      { term: 'Tajāfī', arabic: 'تَجَافٍ', meaning: 'Keeping the limbs apart in sajdah', note: 'For men, not women.', keyword: 'Tajāfī (تجافي)' },
      { term: 'Jalsat al-Istirāḥah', arabic: 'جَلْسَةُ الِاسْتِرَاحَةِ', meaning: 'A brief sitting before standing from an odd rakʿah', note: 'Ḥanafī: not sunnah; Shāfiʿī: sunnah.', keyword: 'Jalsat al-Istirāḥah (جلسة الاستراحة)' },
      { term: 'Ṣudūr al-Qadamayn', arabic: 'صُدُورُ الْقَدَمَيْنِ', meaning: 'The fronts of the feet', note: 'Rising on them, without sitting.' },
      { term: 'Iftirāsh', arabic: 'افْتِرَاشٌ', meaning: 'Sitting on the left foot laid flat, right foot upright', note: 'Ḥanafī: for men in both sittings.', keyword: 'Iftirāsh (افتراش)' },
      { term: 'Tawarruk', arabic: 'تَوَرُّكٌ', meaning: 'Sitting on the buttocks with the left leg brought out to the right', note: 'Ḥanafī: how women sit.', keyword: 'Tawarruk (تورك)' },
      { term: 'Qaʿdah Ūlā / Akhīrah', arabic: 'الْقَعْدَةُ الْأُولَى / الْأَخِيرَةُ', meaning: 'The first / final sitting', note: 'Ḥanafī: first wājib, final farḍ.', keyword: 'Qaʿdah (قعدة)' },
      { term: 'Tashahhud', arabic: 'تَشَهُّدٌ', meaning: 'The testimony recited in the sitting («التَّحِيَّاتُ لِلَّهِ…»)', note: 'Ḥanafī: Ibn Masʿūd’s wording.', keyword: 'Tashahhud (تشهد)' },
      { term: 'al-Taḥiyyāt', arabic: 'التَّحِيَّاتُ', meaning: 'All greetings / forms of veneration' },
      { term: 'Inshāʾ / Ḥikāyah', arabic: 'إِنْشَاءٌ / حِكَايَةٌ', meaning: 'Saying something as one’s own words / retelling it', note: 'The tashahhud is said as inshāʾ.', keyword: 'Inshāʾ (إنشاء)' },
    ],
  },
  {
    heading: 'Ḥadīths 33–35 — sahw and duʿāʾ after the prayer',
    terms: [
      { term: 'Sajdat al-Sahw', arabic: 'سَجْدَةُ السَّهْوِ', meaning: 'The two prostrations for a mistake in the prayer', note: 'Ḥanafī: after one salām.', keyword: 'Sajdat al-Sahw (سجدة السهو)' },
      { term: 'Sahw', arabic: 'سَهْوٌ', meaning: 'Forgetfulness, an unintended mistake' },
      { term: 'Shakk', arabic: 'شَكٌّ', meaning: 'Doubt — two possibilities equally likely', keyword: 'Shakk (شك)' },
      { term: 'Taḥarrī', arabic: 'تَحَرٍّ', meaning: 'Seeking the most likely answer by one’s best judgment', note: '«فَلْيَتَحَرَّ الصَّوَابَ».', keyword: 'Taḥarrī (تحري)' },
      { term: 'Dubur al-Ṣalāh', arabic: 'دُبُرُ الصَّلَاةِ', meaning: 'The end of / after the prayer', keyword: 'Dubur al-Ṣalāh (دبر الصلاة)' },
      { term: 'Duʿāʾ baʿd al-Ṣalāh', arabic: 'الدُّعَاءُ بَعْدَ الصَّلَاةِ', meaning: 'Supplication after the prayer', note: 'A time when duʿāʾ is answered.', keyword: 'Duʿāʾ baʿd al-Ṣalāh (دعاء بعد الصلاة)' },
      { term: 'Jawf al-Layl al-Ākhir', arabic: 'جَوْفُ اللَّيْلِ الْآخِرُ', meaning: 'The depth of the last part of the night' },
      { term: 'Rafʿ al-Yadayn fī al-Duʿāʾ', arabic: 'رَفْعُ الْيَدَيْنِ فِي الدُّعَاءِ', meaning: 'Raising the hands in supplication', note: 'Distinct from raising them in the prayer.', keyword: 'Rafʿ al-Yadayn fī al-Duʿāʾ (رفع اليدين في الدعاء)' },
      { term: 'Faḍāʾil al-Aʿmāl', arabic: 'فَضَائِلُ الْأَعْمَالِ', meaning: 'The virtues of deeds', note: 'A field where a weak ḥadīth may be acted on.', keyword: 'Faḍāʾil al-Aʿmāl (فضائل الأعمال)' },
    ],
  },
  {
    heading: 'Ḥadīths 36–37 — the imām',
    terms: [
      { term: 'Imāmah', arabic: 'إِمَامَةٌ', meaning: 'Leading the prayer', keyword: 'Imāmah (إمامة)' },
      { term: 'Iqtidāʾ', arabic: 'اقْتِدَاءٌ', meaning: 'Following an imām in prayer', keyword: 'Iqtidāʾ (اقتداء)' },
      { term: 'Wafd', arabic: 'وَفْدٌ', meaning: 'A delegation', note: 'The imāms are “your delegation between you and your Lord”.' },
      { term: 'Fāsiq', arabic: 'فَاسِقٌ', meaning: 'One who openly commits major sins', note: 'Ḥanafī: prayer behind him valid but makrūh.' },
      { term: 'Mubtadiʿ', arabic: 'مُبْتَدِعٌ', meaning: 'One who holds an innovation in belief or practice' },
      { term: 'Adab al-Qiblah', arabic: 'أَدَبُ الْقِبْلَةِ', meaning: 'Respect for the qiblah', note: 'No spitting towards it.', keyword: 'Adab al-Qiblah (أدب القبلة)' },
    ],
  },
  {
    heading: 'Ḥadīths 38–40 — dhikr, ishrāq and fiqh',
    terms: [
      { term: 'Dhikr', arabic: 'ذِكْرٌ', meaning: 'Remembrance of Allah', keyword: 'Dhikr (ذكر)' },
      { term: 'Dhikr Jahrī / Khafī', arabic: 'ذِكْرٌ جَهْرِيٌّ / خَفِيٌّ', meaning: 'Dhikr said aloud / quietly', note: 'Loud dhikr permitted with conditions.', keyword: 'Dhikr Jahrī (ذكر جهري)' },
      { term: 'Inqiḍāʾ', arabic: 'انْقِضَاءٌ', meaning: 'Completion, coming to an end' },
      { term: 'Ishrāq', arabic: 'إِشْرَاقٌ', meaning: 'The two rakʿahs after sunrise', note: 'Reward like a complete ḥajj and ʿumrah.', keyword: 'Ishrāq (إشراق)' },
      { term: 'Tāmmah', arabic: 'تَامَّةٌ', meaning: 'Complete' },
      { term: 'Fiqh', arabic: 'فِقْهٌ', meaning: 'Understanding; the knowledge of practical rulings', keyword: 'Fiqh (فقه)' },
      { term: 'Tafaqquh', arabic: 'تَفَقُّهٌ', meaning: 'Gaining understanding of the dīn', note: '«يُفَقِّهْهُ فِي الدِّينِ».', keyword: 'Tafaqquh (تفقه)' },
      { term: 'Qāsim / Muʿṭī', arabic: 'قَاسِمٌ / مُعْطٍ', meaning: 'Distributor / Giver', note: '«إِنَّمَا أَنَا قَاسِمٌ وَاللَّهُ يُعْطِي».', keyword: 'Qāsim (قاسم)' },
    ],
  },
];

export const GLOSSARY: Record<string, GlossaryGroup[]> = {
  quduri: QUDURI,
  shashi: SHASHI,
  arbaun: ARBAUN,
  mantiq: MANTIQ_GLOSSARY,
  balaghah: BALAGHAH_GLOSSARY,
  madinah3: MADINAH_GLOSSARY,
  sarf: SARF_GLOSSARY,
};

export const glossaryCount = (kitabId: string) => (GLOSSARY[kitabId] ?? []).reduce((n, g) => n + g.terms.length, 0);

/** Stable id for a term, used to store “learned” ticks. */
export const termId = (kitabId: string, t: GlossaryTerm) => `${kitabId}:${t.term}`;
