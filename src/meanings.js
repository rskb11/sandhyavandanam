// Scholarly Telugu & English word-by-word meanings (పదార్థం), overall essence (భావార్థం),
// and contemplative significance (అంతరార్థం) for all 21 Krishna Yajurveda (Taittiriya)
// Telugu Smartha Sandhyavandanam items, including Pratah, Madhyahnika, and Sayam variants.

const STEP_ARTHA_BASE = {
  0: {
    significance: {
      te: 'జ్ఞానస్వరూపిణియైన గాయత్రీమాతను, గురుతత్త్వాన్ని మనస్సులో నిలుపుకొని ఏకాగ్రతతో ప్రారంభించడం.',
      en: 'Centering the mind on the luminous five-faced Gayatri and the Guru principle before beginning worship.',
    },
    meaning: {
      te: 'ముత్యం, పగడం, బంగారం, నీలమణి, శుభ్రమైన తెలుపు కాంతులు గల ఐదు ముఖాలతో, ఒక్కో ముఖంపై మూడు కళ్ళతో, చంద్రకళతో కూడిన రత్నకిరీటం ధరించి, వేదతత్త్వార్థ వర్ణాల రూపంలో ప్రకాశించే గాయత్రీ దేవిని ధ్యానిస్తున్నాము. ఆమె చేతుల్లో వరద, అభయ ముద్రలు, అంకుశం, కశ (కొరడా), శుభ్రమైన కపాలం, గద, శంఖం, చక్రం, రెండు తామరపువ్వులు ధరించి భక్తులను అనుగ్రహిస్తుంది. సృష్టి, స్థితి, లయలకు ప్రతీకలైన బ్రహ్మ, విష్ణు, మహేశ్వరుల స్వరూపమే సాక్షాత్తు పరబ్రహ్మయైన గురువు — ఆ గురుదేవునకు నమస్కారం.',
      en: 'I worship Goddess Gayatri, radiant with five faces colored like pearl, coral, gold, sapphire, and crystal white, each bearing three eyes, crowned with gems and the crescent moon, embodying the sacred letters of Vedic truth. With her hands she holds gestures of grace (varada) and fearlessness (abhaya), goad, whip, pure chalice (kapala), mace, conch, discus, and twin lotuses. The Guru is Brahma (creator), Vishnu (sustainer), and Maheshvara (dissolver) — indeed the Supreme Brahman directly; to that Guru I bow.',
    },
    glossary: [
      { termTe: 'ముక్తా-విద్రుమ-హేమ-నీల-ధవళ', termEn: 'mukta-vidruma-hema-nila-dhavala', meaningTe: 'ముత్యం, పగడం, బంగారం, నీలం, తెలుపు కాంతులు (పంచముఖ వర్ణాలు)', meaningEn: 'Pearl, coral, gold, sapphire, and pure white (the five hues of her faces)' },
      { termTe: 'త్రీక్షణైః', termEn: 'trikshanaih', meaningTe: 'మూడు కళ్ళతో కూడిన (సూర్య, చంద్ర, అగ్ని స్వరూప నేత్రాలు)', meaningEn: 'With three eyes on each face (sun, moon, and fire)' },
      { termTe: 'ఇందునిబద్ధ రత్నమకుటాం', termEn: 'indunibaddha ratnamakutam', meaningTe: 'చంద్రకళను ధరించిన రత్నకిరీటం కల తల్లి', meaningEn: 'Crowned with jewels adorned by the crescent moon' },
      { termTe: 'తత్త్వార్థ వర్ణాత్మికాం', termEn: 'tattvartha varnatmikam', meaningTe: 'పరమతత్త్వాన్ని బోధించే వేదాక్షరాల స్వరూపిణి', meaningEn: 'Embodiment of the sacred syllables revealing ultimate truth' },
      { termTe: 'వరదాభయ', termEn: 'varadabhaya', meaningTe: 'వరాలనిచ్చే, అభయాన్ని ప్రసాదించే హస్తముద్రలు', meaningEn: 'Hand gestures granting boons and removing fear' },
      { termTe: 'అంకుశ-కశా', termEn: 'ankusha-kasha', meaningTe: 'అజ్ఞానాన్ని నియంత్రించి మనస్సును చైతన్యపరిచే అంకుశం, కొరడా', meaningEn: 'Goad and whip symbolizing mastery and awakening of the restless mind' },
      { termTe: 'శుభ్రం కపాలం', termEn: 'shubhram kapalam', meaningTe: 'నిర్మలమైన కపాల పాత్ర (వైరాగ్య-అమృత ప్రతీక)', meaningEn: 'Pure white skull-cup / chalice symbolizing detachment from ego' },
      { termTe: 'అరవిందయుగళం', termEn: 'aravindayugalam', meaningTe: 'రెండు తామరపువ్వులు (నిర్మల జ్ఞానానికి చిహ్నం)', meaningEn: 'Pair of lotuses signifying unblemished spiritual awakening' },
      { termTe: 'గురుర్బ్రహ్మా', termEn: 'gururbrahma', meaningTe: 'త్రిమూర్తులైన బ్రహ్మ-విష్ణు-మహేశ్వరుల జ్ఞానస్వరూపమే గురువు', meaningEn: 'The Guru embodies the creative, sustaining, and liberating powers of the Divine' },
    ],
  },
  1: {
    significance: {
      te: 'బాహ్యశుద్ధితో పాటు భగవత్ స్మరణ ద్వారా అంతఃకరణ శుద్ధిని పొందడం.',
      en: 'Invoking inner and outer purity through remembrance of the lotus-eyed Lord before any sacred act.',
    },
    meaning: {
      te: 'ఒక వ్యక్తి పవిత్రంగా ఉన్నా, అపవిత్ర స్థితిలో ఉన్నా, లేదా ఎటువంటి అవస్థలో ఉన్నా సరే — ఎవరు పుండరీకాక్షుడైన (తామర రేకుల వంటి కళ్ళు గల) శ్రీమహావిష్ణువును మనస్సులో స్మరిస్తారో, వారు లోపలా (మనస్సునందు) బయటా (శరీరమునందు) సంపూర్ణంగా పవిత్రులవుతారు.',
      en: 'Whether pure or impure, and in whatever circumstance one may be, whoever remembers Pundarikaksha (the lotus-eyed Lord Vishnu) becomes completely pure both within and without.',
    },
    glossary: [
      { termTe: 'అపవిత్రః పవిత్రో వా', termEn: 'apavitrah pavitro va', meaningTe: 'శుద్ధిగా ఉన్నా లేక అశుద్ధ స్థితిలో ఉన్నా', meaningEn: 'Whether in a state of impurity or purity' },
      { termTe: 'సర్వావస్థాం గతః', termEn: 'sarvavastham gatah', meaningTe: 'జీవితంలోని ఏ దశలో, ఏ పరిస్థితిలో ఉన్నప్పటికీ', meaningEn: 'Having passed through any condition or state' },
      { termTe: 'యః స్మరేత్', termEn: 'yah smaret', meaningTe: 'ఎవరైతే భక్తితో మనస్సులో స్మరిస్తారో', meaningEn: 'Whoever sincerely remembers and meditates upon' },
      { termTe: 'పుండరీకాక్షం', termEn: 'pundarikaksham', meaningTe: 'తెల్లతామరల వంటి కళ్ళుగల పరమాత్మ (హృదయపుండరీకంలో నివసించేవాడు)', meaningEn: 'The Lotus-Eyed One (indweller of the lotus of the heart)' },
      { termTe: 'బాహ్యాభ్యంతరః శుచిః', termEn: 'bahyabhyantarah shuchih', meaningTe: 'బయట శరీరంతోనూ, లోపల మనస్సుతోనూ పవిత్రుడు', meaningEn: 'Purified both externally (body) and internally (mind)' },
    ],
  },
  2: {
    significance: {
      te: 'నీటిని తీర్థంగా స్వీకరించి, శరీరంలోని ఇంద్రియాలను భగవన్నామాలతో పవిత్రీకరించుకోవడం.',
      en: 'Sanctifying body, breath, and all senses by sipping water and sealing them with the twenty-four names of Narayana.',
    },
    meaning: {
      te: 'కేశవ, నారాయణ, మాధవ నామాలతో మూడుసార్లు జలాన్ని త్రాగుతూ వాక్కు, మనస్సు, ప్రాణాలను శుద్ధి చేసుకుంటాము. అనంతరం గోవిందాది ఇరవై ఒక్క నామాలతో చేతులు, పెదవులు, నాసిక, కళ్ళు, చెవులు, నాభి, హృదయం, శిరస్సు, భుజాలను తాకుతూ శరీరమంతటినీ భగవంతుని నిలయంగా భావించి నమస్కరిస్తాము.',
      en: 'Sipping water thrice to Keshava, Narayana, and Madhava purifies speech, mind, and vital breath. Touching palms, lips, nostrils, eyes, ears, navel, heart, crown, and shoulders with the remaining names consecrates the entire body as a living sanctuary of Sri Krishna.',
    },
    glossary: [
      { termTe: 'ఆచమనం', termEn: 'achamanam', meaningTe: 'మంత్రపూర్వకంగా అరచేతిలో కొద్ది జలాన్ని స్వీకరించి శుద్ధిపరచుకోవడం', meaningEn: 'Ceremonial sipping of consecrated water from the palm' },
      { termTe: 'కేశవ', termEn: 'Keshava', meaningTe: 'బ్రహ్మ-విష్ణు-రుద్రులైన క-ఈశులను నియమించేవాడు, సుందర కేశములు కలవాడు', meaningEn: 'Lord of Brahma (Ka) and Shiva (Isha); He of radiant rays/locks' },
      { termTe: 'నారాయణ', termEn: 'Narayana', meaningTe: 'సమస్త జీవులకు ఆశ్రయమైనవాడు, జలములే నివాసముగా కలవాడు', meaningEn: 'Resting place of all beings; dwelling upon the cosmic waters' },
      { termTe: 'మాధవ', termEn: 'Madhava', meaningTe: 'లక్ష్మీపతి, మాయకు-జ్ఞానానికి అధిపతి', meaningEn: 'Consort of Lakshmi (Ma); master of supreme knowledge' },
      { termTe: 'గోవింద', termEn: 'Govinda', meaningTe: 'వేదవాక్కులచే తెలుసుకోబడేవాడు, గోవులను-భూమిని రక్షించేవాడు', meaningEn: 'Known through the Vedas; protector of earth, cows, and senses' },
      { termTe: 'హృషీకేశ', termEn: 'Hrishikesha', meaningTe: 'సకల ఇంద్రియాలకు అధిపతియై వాటిని నడిపించేవాడు', meaningEn: 'Master and inner controller of all senses' },
      { termTe: 'పద్మనాభ', termEn: 'Padmanabha', meaningTe: 'నాభియందు సృష్టిపద్మాన్ని ధరించినవాడు', meaningEn: 'He from whose navel rises the lotus of the universe' },
      { termTe: 'దామోదర', termEn: 'Damodara', meaningTe: 'భక్తి అనే త్రాటిచే కట్టుబడేవాడు, విశ్వాన్ని ఉదరమందు నిలుపుకున్నవాడు', meaningEn: 'Bound by devotion (as Yashoda tied him); holding worlds within' },
      { termTe: 'అచ్యుత', termEn: 'Achyuta', meaningTe: 'ఎన్నటికీ చ్యుతి లేనివాడు, నాశనం లేని సత్యస్వరూపుడు', meaningEn: 'The Imperishable One who never falls from His glory' },
      { termTe: 'జనార్దన', termEn: 'Janardana', meaningTe: 'భక్తుల కోరికలను నెరవేర్చి దుష్టశక్తులను హరించేవాడు', meaningEn: 'He who answers the prayers of seekers and dispels affliction' },
    ],
  },
  3: {
    significance: {
      te: 'ధ్యానానికి ఆటంకం కలిగించే అశుభ విక్షేపాలను, ప్రతికూల ఆలోచనలను శాంతంగా తొలగించుకోవడం.',
      en: 'Calmly dismissing inner and outer distractions so the sacred rite unfolds without hindrance.',
    },
    meaning: {
      te: 'భూమిపై భారంగా ఉంటూ, ఈ జపధ్యాన సమయానికి విఘ్నం కలిగించే భూతపిశాచాది ప్రతికూల శక్తులన్నీ ఇక్కడి నుండి లేచి తొలగిపోవుగాక. వీటికి ఎటువంటి ఆటంకం-విరోధం కలగకుండా నేను ఈ పవిత్ర బ్రహ్మకర్మను (సంధ్యావందనమును) ప్రారంభిస్తున్నాను.',
      en: 'May any restless forces or elemental disturbances burdening this place depart peacefully. Free from conflict with them, I commence this sacred Vedic act (brahmakarma).',
    },
    glossary: [
      { termTe: 'ఉత్తిష్ఠంతు', termEn: 'uttishthantu', meaningTe: 'లేచి ఇక్కడి నుండి తొలగిపోవుగాక', meaningEn: 'May they arise and depart' },
      { termTe: 'భూతపిశాచాః', termEn: 'bhutapishachah', meaningTe: 'ఏకాగ్రతకు భంగం కలిగించే అశుభ శక్తులు / ప్రతికూల వాసనలు', meaningEn: 'Disturbing elemental spirits or restless inner impressions' },
      { termTe: 'భూమిభారకాః', termEn: 'bhumibharakah', meaningTe: 'భూమికి భారమై విఘ్నాలు కలిగించేవి', meaningEn: 'Those that weigh down the earth with inertia' },
      { termTe: 'ఏతేషాం అవిరోధేన', termEn: 'etesham avirodhena', meaningTe: 'వాటిచే ఎటువంటి విరోధం/ఆటంకం లేకుండా', meaningEn: 'Without opposition or friction from them' },
      { termTe: 'బ్రహ్మకర్మ సమారభే', termEn: 'brahmakarma samarabhe', meaningTe: 'పరబ్రహ్మ ఉపాసనయైన సంధ్యాకర్మను చక్కగా ఆరంభిస్తున్నాను', meaningEn: 'I begin this sacred duty dedicated to Brahman' },
    ],
  },
  4: {
    significance: {
      te: 'అనంత కాలచక్రంలో, పవిత్ర భూభాగంలో నా స్థితిని గుర్తెరిగి నిష్కామంగా దైవప్రీత్యర్థం సంకల్పించుకోవడం.',
      en: 'Anchoring personal duty within cosmic time, sacred geography, and selfless dedication to the Supreme.',
    },
    meaning: {
      te: 'నాచే ఆర్జింపబడిన సమస్త పాపాల క్షయం కొరకు, పరమేశ్వరుని ఉద్దేశించి, ఆయన ప్రీతి కోసమే ఈ శుభ ముహూర్తంలో, శ్రీమహావిష్ణువు ఆజ్ఞచే నడుస్తున్న ఈ కల్ప-మన్వంతర-యుగంలోని ఈ పవిత్ర భూభాగంలో (దేశం), నేటి చాంద్రమాన తిథి-వార-నక్షత్ర-యోగ-కరణాలతో కూడిన సమయమందు (కాలం), నా గోత్రనామాలతో కూడిన నేను, శ్రౌత స్మార్త నిత్యకర్మల యోగ్యతా సిద్ధి కోసం ఈ సంధ్యను ఉపాసిస్తున్నాను.',
      en: 'To dissolve all accumulated wrongs and purely to please the Supreme Lord, under the cosmic will of Sri Mahavishnu, within this eon, era, sacred geography (Desha), and lunar date-time (Kala), I—identified by my lineage and name—resolve to perform this Sandhya worship to be worthy of daily Vedic duties.',
    },
    glossary: [
      { termTe: 'మమ ఉపాత్త', termEn: 'mama upatta', meaningTe: 'నాచే (తెలిసో తెలియకో) ఆర్జించబడిన', meaningEn: 'Accumulated or acquired by me' },
      { termTe: 'దురితక్షయ ద్వారా', termEn: 'duritakshaya dvara', meaningTe: 'పాపములు తొలగిపోవుట ద్వారా', meaningEn: 'Through the dissolution of impurities and wrongs' },
      { termTe: 'శ్రీపరమేశ్వర ప్రీత్యర్థం', termEn: 'sri parameshvara prityartham', meaningTe: 'పరమేశ్వరుని సంతోషం కోసమే (ఫలాపేక్ష లేకుండా)', meaningEn: 'Solely for the pleasure of the Supreme Lord' },
      { termTe: 'శ్వేతవరాహకల్పే', termEn: 'shvetavarahakalpe', meaningTe: 'బ్రహ్మదేవుని ప్రస్తుత పగలు (శ్వేతవరాహ కల్పం)', meaningEn: 'In the current cosmic day of Brahma (White Boar eon)' },
      { termTe: 'వైవస్వత మన్వంతరే', termEn: 'vaivasvata manvantare', meaningTe: 'సూర్యపుత్రుడైన వైవస్వత మనువు పాలిస్తున్న ఏడవ మన్వంతరం', meaningEn: 'In the seventh epoch presided over by Manu Vaivasvata (son of Surya)' },
      { termTe: 'జంబూద్వీపే భరతవర్షే', termEn: 'jambudvipe bharatavarshe', meaningTe: 'పవిత్ర జంబూద్వీపం, భరతఖండపు ఆధ్యాత్మిక భూభాగంలో', meaningEn: 'Within the sacred region of Jambudvipa and Bharata' },
      { termTe: 'వ్యావహారిక చాంద్రమానేన', termEn: 'vyavaharika chandramanena', meaningTe: 'లోకవ్యవహారంలో ఉన్న చంద్రుని గతి ఆధారిత పంచాంగం ప్రకారం', meaningEn: 'According to the practical lunar-solar calendar reckoning' },
      { termTe: 'శ్రౌత స్మార్త నిత్యకర్మ', termEn: 'shrauta smartha nityakarma', meaningTe: 'శ్రుతి (వేద), స్మృతి (ధర్మశాస్త్ర) విహిత నిత్య విధులు', meaningEn: 'Daily duties ordained by both Vedas and Smriti texts' },
      { termTe: 'ఉపాసిష్యే / కరిష్యే', termEn: 'upasishye / karishye', meaningTe: 'భక్తితో ఆరాధిస్తాను / నిష్ఠతో నిర్వహిస్తాను', meaningEn: 'I shall worship attentively / I shall perform' },
    ],
  },
  5: {
    significance: {
      te: 'జీవనాధారమైన జలదేవతలను తల్లివలె ప్రార్థించి మనోవాక్కాయాలను చల్లబరచి శుద్ధిపరచుకోవడం.',
      en: 'Invoking the sacred Waters like loving mothers to cleanse, nourish, and awaken spiritual vision.',
    },
    meaning: {
      te: 'ఓ జలదేవతలారా! మీరు సుఖాన్ని, శాంతిని కలిగించేవారు. మమ్మల్ని తేజోబలంతో పోషించండి; పరమతత్త్వాన్ని దర్శించే గొప్ప జ్ఞానదృష్టిని మాకు ప్రసాదించండి. మీలోని అత్యంత మంగళకరమైన అమృతరసాన్ని, ప్రేమగల తల్లులు తమ బిడ్డలకు పాలు పట్టినట్లుగా మాకు పంచండి. ఎవరి ఆశ్రయం కోసం మిమ్మల్ని ప్రార్థిస్తున్నామో, ఆ పునరుజ్జీవనాన్ని మాకు అనుగ్రహించి మమ్మల్ని ధన్యులను చేయండి.',
      en: 'O Sacred Waters, you are indeed sources of happiness. Nourish us with vital energy so we may behold the highest, joyous Truth. As loving mothers gladly nurse their children, share with us your most auspicious essence. We turn eagerly to you; grant us renewal and spiritual rebirth.',
    },
    glossary: [
      { termTe: 'ఆపః', termEn: 'apah', meaningTe: 'సర్వత్రా వ్యాపించి జీవాన్ని పోషించే జలదేవతలు', meaningEn: 'The living, all-pervading sacred Waters' },
      { termTe: 'మయోభువః', termEn: 'mayobhuvah', meaningTe: 'ఆనందాన్ని, శాంతిని, క్షేమాన్ని ప్రసాదించేవారు', meaningEn: 'Bringers of bliss, peace, and well-being' },
      { termTe: 'ఊర్జే దధాతన', termEn: 'urje dadhatana', meaningTe: 'మమ్మల్ని సత్త్వబలంతో, ఓజస్సుతో పోషించండి', meaningEn: 'Sustain and strengthen us with vital vigor' },
      { termTe: 'మహే రణాయ చక్షసే', termEn: 'mahe ranaya chakshase', meaningTe: 'గొప్ప ఆనందదాయకమైన తత్త్వదర్శనం (జ్ఞానదృష్టి) కోసం', meaningEn: 'For the great, joyous vision of supreme Truth' },
      { termTe: 'శివతమః రసః', termEn: 'shivatamah rasah', meaningTe: 'అత్యంత మంగళకరమైన అమృత సారం', meaningEn: 'Most auspicious and healing essence' },
      { termTe: 'ఉశతీరివ మాతరః', termEn: 'ushatiriva matarah', meaningTe: 'బిడ్డలకు ప్రేమతో పాలు పట్టి పోషించే తల్లుల వలె', meaningEn: 'Like eager, affectionate mothers nursing their young' },
      { termTe: 'అరంగమామ వః', termEn: 'arangamama vah', meaningTe: 'మేము త్వరితంగా, పూర్తి భక్తితో మిమ్మల్ని ఆశ్రయిస్తున్నాము', meaningEn: 'We come swiftly and wholeheartedly before you' },
      { termTe: 'క్షయాయ జిన్వథ', termEn: 'kshayaya jinvatha', meaningTe: 'పాపక్షయానికై / దివ్యనివాస ప్రాప్తికై మమ్మల్ని ప్రేరేపించండి', meaningEn: 'Quicken and empower us toward our sacred abode' },
      { termTe: 'జనయథా చ నః', termEn: 'janayatha cha nah', meaningTe: 'మాలో నూతన ఆధ్యాత్మిక జన్మను, సత్ప్రవర్తనను కలిగించండి', meaningEn: 'Bring us forth renewed in spirit' },
    ],
  },
  7: {
    significance: {
      te: 'దధిక్రావ్ణో, ఆపో హి ష్ఠా, హిరణ్యవర్ణా మంత్రాలతో లోతైన శారీరక-మానసిక పునఃశుద్ధి పొందడం.',
      en: 'A deeper renewal asking the swift Divine Light and golden purifying waters to bestow radiance and steadiness.',
    },
    meaning: {
      te: 'మొదట విజేతయైన, వేగవంతమైన దివ్య అశ్వస్వరూపుడైన దధిక్రావ్ణుని (సూర్య/ప్రాణశక్తిని) కీర్తిస్తున్నాము — ఆయన మా ముఖాల్ని (వాక్కును) సుగంధభరితం చేసి మా ఆయుష్షును పొడిగించుగాక. అనంతరం ఆపో హి ష్ఠా మంత్రం పునరుచ్చరించి, బంగారు వర్ణంతో స్వయంపవిత్రులై, కశ్యప-ఇంద్ర-అగ్నులకు ఆశ్రయమైన జలాలు, వరుణరాజు సత్య-అసత్యాలను వీక్షిస్తూ సంచరించే మధురజలాలు మాకు శాంతి, తేజస్సు, బలం, ఓజస్సు ప్రసాదించుగాక అని ప్రార్థిస్తున్నాము.',
      en: 'First we praise Dadhikravan (the swift victorious solar steed), asking him to make our speech fragrant with truth and prolong our lifespan. Then repeating Apo Hi Shtha, we pray to the golden, self-pure Waters—cradle of Kashyapa, Indra, and Agni, where King Varuna watches over truth and falsehood—to be gentle to us and infuse us with radiance, strength, and vitality.',
    },
    glossary: [
      { termTe: 'దధిక్రావ్ణః', termEn: 'dadhikravnah', meaningTe: 'ప్రాణశక్తికి, సూర్యునికి ప్రతీకయైన దివ్య అశ్వస్వరూపుడు', meaningEn: 'The swift celestial steed symbolizing solar and vital power' },
      { termTe: 'జిష్ణోః అశ్వస్య వాజినః', termEn: 'jishnoh ashvasya vajinah', meaningTe: 'జయించే స్వభావం, అపార బలం కల దివ్యవాహనం', meaningEn: 'Of the victorious, swift, and mighty steed' },
      { termTe: 'సురభి నో ముఖా కరత్', termEn: 'surabhi no mukha karat', meaningTe: 'మా వాక్కును, ముఖాలను సత్యం-మధురత్వంతో సుగంధవంతం చేయుగాక', meaningEn: 'May he make our speech and countenances fragrant' },
      { termTe: 'ఆయూంషి తారిషత్', termEn: 'ayumshi tarishat', meaningTe: 'మా ఆయుర్దాయాన్ని ఆటంకాల నుండి దాటించి పెంచుగాక', meaningEn: 'May he carry our lives forward safely and long' },
      { termTe: 'హిరణ్యవర్ణాః శుచయః పావకాః', termEn: 'hiranyavarnah shuchayah pavakah', meaningTe: 'బంగారు కాంతితో, స్వయంపవిత్రులై, ఇతరులను పావనం చేసే జలాలు', meaningEn: 'Golden-hued, intrinsically pure, and purifying waters' },
      { termTe: 'అగ్నిం గర్భం దధిరే', termEn: 'agnim garbham dadhire', meaningTe: 'లోపల అగ్నితేజస్సును (విద్యుత్/జీవశక్తిని) గర్భంగా ధరించినవి', meaningEn: 'Those bearing sacred fire within their womb' },
      { termTe: 'రాజా వరుణః', termEn: 'raja varunah', meaningTe: 'ఋతమునకు (సత్యనియమానికి) అధిపతియైన వరుణదేవుడు', meaningEn: 'King Varuna, sovereign guardian of cosmic order (rita)' },
      { termTe: 'సత్యానృతే అవపశ్యన్', termEn: 'satyanrite avapashyan', meaningTe: 'మనుషుల సత్య, అసత్య ప్రవర్తనలను సాక్షిగా చూస్తున్నవాడు', meaningEn: 'Witnessing truth and falsehood in human hearts' },
      { termTe: 'శం స్యోనా భవంతు', termEn: 'sham syona bhavantu', meaningTe: 'మాకు పరమశాంతిని, సుఖాన్ని కలిగించుగాక', meaningEn: 'May they be gentle, serene, and auspicious unto us' },
      { termTe: 'వర్చో బలమోజో నిధత్త', termEn: 'varcho balamojo nidhatta', meaningTe: 'మాలో తేజస్సును, ధైర్యబలాన్ని, ఆధ్యాత్మిక ఓజస్సును నింపండి', meaningEn: 'Bestow upon us brilliance, strength, and vital radiance' },
    ],
  },
  8: {
    significance: {
      te: 'చెమటను కడిగి శుద్ధిచేసుకున్నట్లు, ఆజ్యాన్ని వడపోసినట్లు అహాన్ని-దోషాన్ని బయటకు వదిలివేయడం.',
      en: 'Releasing hidden impurities just as a traveler washes away sweat or ghee is clarified through a strainer.',
    },
    meaning: {
      te: 'కట్టుబడిన బంధాల (స్థంభం) నుండి బందీ విముక్తి పొందినట్లు, శ్రమపడి చెమటపట్టినవాడు స్నానం చేసి మలినాల నుండి శుద్ధుడైనట్లు, పవిత్రమైన దర్భలతో నెయ్యిని వడపోసి శుద్ధిచేసినట్లు — ఈ దివ్యజలాలు మమ్మల్ని సమస్త పాపమలినాల నుండి విముక్తం చేసి పవిత్రం చేయుగాక.',
      en: 'As one bound to a wooden post is set free, as a weary traveler drenched in sweat is cleansed by bathing, and as clarified butter (ghee) is strained pure with sacred grass—so may these Waters cleanse me from every wrong.',
    },
    glossary: [
      { termTe: 'ద్రుపదాదివ ముంచతు', termEn: 'drupadadiva munchatu', meaningTe: 'కొయ్యస్థంభం నుండి బందీని విడిపించినట్లు నన్ను విముక్తి చేయుగాక', meaningEn: 'As from a wooden post of bondage, may it release me' },
      { termTe: 'స్విన్నః స్నాత్వీ మలాదివ', termEn: 'svinnah snatvi maladiva', meaningTe: 'చెమటపట్టినవాడు స్నానమాచరించి మలినాన్ని కడిగినట్లు', meaningEn: 'Like a sweating person cleansed of grime after a bath' },
      { termTe: 'పూతం పవిత్రేణ ఇవ ఆజ్యం', termEn: 'putam pavitreneva ajyam', meaningTe: 'దర్భపవిత్రంతో శుద్ధిచేయబడిన ఆవునెయ్యి వలె', meaningEn: 'Pure like clarified butter filtered through a sacred strainer' },
      { termTe: 'ఆపః శుంధంతు', termEn: 'apah shundhantu', meaningTe: 'ఈ పవిత్ర జలాలు మమ్మల్ని నిర్మలం చేయుగాక', meaningEn: 'May the Waters thoroughly purify me' },
      { termTe: 'మా ఏనసః', termEn: 'ma enasah', meaningTe: 'నాలోని సమస్త దోషాల నుండి, పాపబంధాల నుండి', meaningEn: 'From my errors and binding wrongs' },
    ],
  },
  9: {
    significance: {
      te: 'ఉదయ-అస్తమయాలలో సూర్యుని చుట్టూ ఉండే అవిద్యా మేఘాలను చీల్చి, దివ్యతేజస్సుకు జలార్ఘ్యం సమర్పించడం.',
      en: 'Offering uplifted water directly to Savita to dissolve spiritual lethargy and honor the auspicious hour.',
    },
    meaning: {
      te: 'లోకాలను ప్రకాశింపజేసే సవితృదేవుని అత్యుత్తమ తేజస్సును ధ్యానిస్తూ గాయత్రీ మహామంత్రంతో అర్ఘ్యం (గౌరవనీయ జల సమర్పణ) ఇస్తున్నాము. ఒకవేళ ముఖ్య సమయం దాటితే, భూః-భువః-సువః-మహః-జనః-తపః-సత్యం అనే సప్తవ్యాహృతులతోనూ, "నీరు, జ్యోతి, అమృతరసం, పరబ్రహ్మ అన్నీ ఓంకారమే" అనే గాయత్రీ శిరస్సుతోనూ ప్రాయశ్చిత్త అర్ఘ్యాన్ని ముందుగా అర్పించి సకాల దోషపరిహారం కోరుతాము.',
      en: 'Lifting water in both palms, we offer Arghyam with the Gayatri Mahamantra to Savita’s supreme radiance. If the optimal twilight window has passed, we first offer a fourth Prayaschitta Arghyam invoking all seven cosmic realms (vyahritis) and the Gayatri Shiras—realizing that Water, Light, Nectar, and Brahman are one in Om.',
    },
    glossary: [
      { termTe: 'అర్ఘ్యం', termEn: 'arghyam', meaningTe: 'పూజ్యుడైన సవితృదేవునికి భక్తితో అందించే గౌరవ జలార్పణ', meaningEn: 'Reverential offering of water to a noble guest or the Sun' },
      { termTe: 'భూః భువః సువః', termEn: 'bhuh bhuvah suvah', meaningTe: 'భూలోకం, అంతరిక్షం, స్వర్గలోకం (సమస్త సృష్టి త్రయం)', meaningEn: 'The physical, subtle/atmospheric, and celestial realms' },
      { termTe: 'తత్ సవితుః', termEn: 'tat savituh', meaningTe: 'సమస్త విశ్వాన్ని ప్రసవించి ప్రేరేపించే ఆ సవితృదేవుని', meaningEn: 'Of that supreme Creator-Sun, Savita' },
      { termTe: 'వరేణ్యం భర్గః', termEn: 'varenyam bhargah', meaningTe: 'అందరిచే కోరదగిన, అజ్ఞానాన్ని దహించే దివ్య తేజస్సు', meaningEn: 'Most worthy of worship, purifying spiritual effulgence' },
      { termTe: 'ధీమహి', termEn: 'dhimahi', meaningTe: 'మేము మా హృదయాలలో ఏకాగ్రంగా ధ్యానిస్తున్నాము', meaningEn: 'We deeply contemplate and hold in meditation' },
      { termTe: 'ధియః ప్రచోదయాత్', termEn: 'dhiyah prachodayat', meaningTe: 'మా బుద్ధులను సన్మార్గంలోకి, సత్యజ్ఞానం వైపు ప్రేరేపించుగాక', meaningEn: 'May He illumine and awaken our intellects' },
      { termTe: 'మహః జనః తపః సత్యం', termEn: 'mahah janah tapah satyam', meaningTe: 'ఉన్నత జ్ఞాన, సృజనాత్మక, తపస్సు, సత్యలోకములు (ఊర్ధ్వలోకాలు)', meaningEn: 'The four higher planes of radiance, creation, austerity, and truth' },
      { termTe: 'ఆపో జ్యోతీ రసోఽమృతం', termEn: 'apo jyoti raso’mritam', meaningTe: 'జలం, ప్రకాశం, ఆనందరసం, అమృతత్వం అన్నీ పరబ్రహ్మయే', meaningEn: 'Water, Light, Essence, and Immortality—all are Brahman' },
    ],
  },
  10: {
    significance: {
      te: 'బయట ప్రకాశించే సూర్యుడు, లోపల వెలిగే ఆత్మ ఒక్కటేననే అద్వైత భావాన్ని ప్రదక్షిణతో గుర్తెరగడం.',
      en: 'Turning around oneself to realize that the rising and setting Sun outside is the very Brahman within.',
    },
    meaning: {
      te: 'ఉదయించే సూర్యుని, అస్తమించే సూర్యుని ధ్యానిస్తూ కర్మానుష్ఠానం చేసే వివేకవంతుడైన సాధకుడు సమస్త మంగళాలను పొందుతాడు. కనిపిస్తున్న ఆ ఆదిత్యుడే పరబ్రహ్మ! ఆ బ్రహ్మభావంలో నిలిచినవాడు పరబ్రహ్మను పొందుతాడు. ఎవరు ఈ అద్వైత సత్యాన్ని తెలుసుకుంటారో వారు కృతార్థులవుతారు.',
      en: 'Contemplating the rising and setting Sun while performing sacred duty, the wise seeker attains complete auspiciousness. Yonder Sun is indeed Brahman. Being established in Brahman, one attains Brahman—so knows the awakened sage.',
    },
    glossary: [
      { termTe: 'ఉద్యంతం అస్తం యంతం', termEn: 'udyantam astam yantam', meaningTe: 'తూర్పున ఉదయిస్తున్న, పడమర అస్తమిస్తున్న సూర్యుని', meaningEn: 'Rising in the east and setting in the west' },
      { termTe: 'ఆదిత్యం అభిధ్యాయన్', termEn: 'adityam abhidhyayan', meaningTe: 'సూర్యనారాయణుని పరబ్రహ్మగా ధ్యానిస్తూ', meaningEn: 'Meditating intently upon Aditya (the Sun)' },
      { termTe: 'సకలం భద్రమశ్నుతే', termEn: 'sakalam bhadramashnute', meaningTe: 'సంపూర్ణ మంగళాన్ని, శ్రేయస్సును పొందుతాడు', meaningEn: 'Attains all that is wholesome and auspicious' },
      { termTe: 'అసౌ ఆదిత్యో బ్రహ్మ', termEn: 'asau adityo brahma', meaningTe: 'ఆ ప్రకాశించే ఆదిత్యుడే సాక్షాత్తు పరబ్రహ్మ', meaningEn: 'That Sun yonder is verily Brahman' },
      { termTe: 'బ్రహ్మైవ సన్ బ్రహ్మాప్యేతి', termEn: 'brahmaiva san brahmapyeti', meaningTe: 'తాను బ్రహ్మగానే ఉంటూ బ్రహ్మను చేరుకుంటాడు', meaningEn: 'Being Brahman itself, one merges into Brahman' },
      { termTe: 'య ఏవం వేద', termEn: 'ya evam veda', meaningTe: 'ఈ విధంగా ఎవరు హృదయపూర్వకంగా తెలుసుకుంటారో', meaningEn: 'Whoever truly realizes this inner identity' },
    ],
  },
  12: {
    significance: {
      te: 'వేదమాతయైన గాయత్రీదేవిని హృదయకమలంలోకి ఆహ్వానించి, ఆమె ఓజస్సును ధరించడం.',
      en: 'Welcoming Gayatri, mother of Vedic meters, into the heart and invoking her vitality and clarity.',
    },
    meaning: {
      te: 'ఓం అనే ఏకాక్షరం పరబ్రహ్మ; దీని దేవత అగ్ని, ఛందస్సు గాయత్రి. వరాలిచ్చే దేవి, అక్షరబ్రహ్మకు సమానమైనది, వేదఛందస్సుల తల్లియైన గాయత్రి నన్ను అనుగ్రహించుగాక. పగటిపాపాలను పగలే, రాత్రిపాపాలను రాత్రే తొలగించే ఓ మహాదేవీ! నీవే ఓజస్సు, సహనం, బలం, తేజస్సు, దేవతల నిలయం, విశ్వం, ఆయువు. గాయత్రి, సావిత్రి, సరస్వతి, ఛందర్షులు, శ్రీ, బలం — వీరందరినీ ఆవాహన చేస్తున్నాను. చివరగా శ్రౌతాచమనంతో మహామంత్ర పాదాల జలాన్ని త్రాగుతాము.',
      en: 'Om is the one imperishable syllable, Brahman. May Gayatri—bestower of grace, equal to the eternal Word, mother of all meters—come and bless me. O great radiant goddess who wipes away day’s errors by day and night’s by night, you are radiance, endurance, strength, splendor, the very home of the gods, the universe, and lifespan. I invoke Gayatri, Savitri, Sarasvati, the seers, prosperity, and vigor.',
    },
    glossary: [
      { termTe: 'ఓమిత్యేకాక్షరం బ్రహ్మ', termEn: 'omityekaksharam brahma', meaningTe: 'ఓంకారమనే ఒక్క అక్షరమే సర్వవ్యాపి పరబ్రహ్మ', meaningEn: 'The single syllable Om is indeed Brahman' },
      { termTe: 'ఆయాతు వరదా దేవీ', termEn: 'ayatu varada devi', meaningTe: 'వరాలిచ్చే దేవి నా వద్దకు దయతో విచ్చేయుగాక', meaningEn: 'May the boon-granting Goddess graciously come' },
      { termTe: 'అక్షరం బ్రహ్మ సమ్మితం', termEn: 'aksharam brahma sammitam', meaningTe: 'నాశనరహితమైన వేదబ్రహ్మతో సమానమైన మంత్రస్వరూపం', meaningEn: 'Imperishable and equal to the supreme Brahman' },
      { termTe: 'ఛందసాం మాతా', termEn: 'chhandasam mata', meaningTe: 'వేదమంత్రాలన్నింటికీ తల్లివంటిది', meaningEn: 'Mother of all sacred Vedic meters' },
      { termTe: 'ఓజోఽసి సహోఽసి', termEn: 'ojosi sahosi', meaningTe: 'నీవే తేజోమయ శక్తివి, కష్టాలను తట్టుకునే ధైర్యసహనానివి', meaningEn: 'You are vital radiance; you are endurance and fortitude' },
      { termTe: 'బలమసి భ్రాజోఽసి', termEn: 'balamasi bhrajosi', meaningTe: 'నీవే ఆత్మబలానివి, స్వయం ప్రకాశించే దివ్యకాంతివి', meaningEn: 'You are inner strength; you are luminous splendor' },
      { termTe: 'దేవానాం ధామనామాసి', termEn: 'devanam dhamanamasi', meaningTe: 'సకల దేవతాశక్తులకు నివాసస్థానం, పరమనామం నీవే', meaningEn: 'You are the abode and sacred name of the gods' },
      { termTe: 'ఆవాహయామి', termEn: 'avahayami', meaningTe: 'నా హృదయపద్మంలోకి భక్తితో ఆహ్వానిస్తున్నాను', meaningEn: 'I respectfully invite and invoke within' },
      { termTe: 'చతుర్వింశత్యక్షరా త్రిపదా', termEn: 'chaturvimshatyakshara tripada', meaningTe: 'ఇరవై నాలుగు అక్షరములు, మూడు పాదములు గల మంత్రరాణి', meaningEn: 'Comprising twenty-four syllables across three poetic feet' },
    ],
  },
  13: {
    significance: {
      te: 'గాయత్రీ అక్షరాలను వేళ్ళపై (కరన్యాసం), శరీరాంగాలపై (అంగన్యాసం) ప్రతిష్ఠించుకుని రక్షణకవచం నిర్మించుకోవడం.',
      en: 'Consecrating fingers and body with Gayatri’s phrases and sealing a protective circle before Japa.',
    },
    meaning: {
      te: 'గాయత్రీ మహామంత్ర జపం కోసం సంకల్పించి, మంత్రంలోని ఆరు ఖండాలను బ్రహ్మ-విష్ణు-రుద్ర-సత్య-జ్ఞాన-సర్వాత్మల రూపంలో బొటనవేలి నుండి అరచేతుల వరకు (కరన్యాసం), హృదయం నుండి నేత్రాల వరకు (అంగన్యాసం) న్యసిస్తాము. "భూర్భువస్సువరోమ్" అని దిగ్బంధం చేసి, ఏకాగ్రమైన మనస్సును మంత్రమండలంలో సురక్షితంగా నిలుపుకుంటాము.',
      en: 'Resolving to perform Gayatri Japa, we place the six sacred segments of the mantra across our fingers (Karanyasa) and across heart, crown, crest, armor, eyes, and palm (Anganyasa), invoking the Divine as Brahma, Vishnu, Rudra, Truth, Wisdom, and All-Self. Finally Digbandha seals the directions for undisturbed absorption.',
    },
    glossary: [
      { termTe: 'కరన్యాసము', termEn: 'karanyasah', meaningTe: 'రెండు చేతుల వేళ్ళపై మంత్రపదాలను భక్తితో ఉంచడం', meaningEn: 'Consecrating each finger of the hands with mantra phrases' },
      { termTe: 'అంగన్యాసము', termEn: 'anganyasah', meaningTe: 'హృదయం, శిరస్సు మొదలైన అంగాలపై మంత్రశక్తిని నిలుపుకోవడం', meaningEn: 'Placing mantra resonance on the vital centers of the body' },
      { termTe: 'బ్రహ్మ-విష్ణు-రుద్రాత్మనే', termEn: 'brahma-vishnu-rudratmane', meaningTe: 'సృష్టి, స్థితి, లయ కారక త్రిమూర్తి స్వరూపునికి', meaningEn: 'Unto the Divine as Creator, Sustainer, and Transformer' },
      { termTe: 'సత్య-జ్ఞాన-సర్వాత్మనే', termEn: 'satya-jnana-sarvatmane', meaningTe: 'సత్యం, జ్ఞానం, సర్వాత్మక రూపం కల పరమాత్మకు', meaningEn: 'Unto the Divine as Truth, Pure Awareness, and the All' },
      { termTe: 'హృదయ-శిర-శిఖా-కవచ-నేత్ర-అస్త్ర', termEn: 'hridaya-shira-shikha-kavacha-netra-astra', meaningTe: 'హృదయం, తల, శిఖ, రక్షణకవచం, చూపు, విఘ్ననివారణ అస్త్రం', meaningEn: 'Heart, crown, tuft, protective armor, subtle sight, and clearing shield' },
      { termTe: 'దిగ్బంధః', termEn: 'digbandhah', meaningTe: 'ధ్యానానికి భంగం లేకుండా దిక్కులను రక్షాకవచంతో బంధించడం', meaningEn: 'Sealing the surrounding space for calm, focused contemplation' },
    ],
  },
  14: {
    significance: {
      te: 'జపానికి ముందు ధర్మాన్ని ప్రేరేపించే సవితృతేజస్సును లోతుగా ధ్యానించడం.',
      en: 'Quieting thought right before Japa to behold the inspiring light of Savita within our awareness.',
    },
    meaning: {
      te: 'పంచముఖి గాయత్రీదేవిని తిరిగి మనస్సులో ధ్యానిస్తూ: "ఏ సవితృదేవుడు మా బుద్ధులను ధర్మం, జ్ఞానం మొదలైన సన్మార్గాల వైపు ప్రేరేపిస్తాడో — ఆ దేవుని సర్వోత్తమమైన, పూజనీయమైన తేజస్సును మేము మనోలోకంలో ఆరాధిస్తున్నాము."',
      en: 'Again meditating on five-faced Gayatri, we contemplate: "That radiant Deity Savita who inspires our intellects toward dharma and higher truth — His most noble, purifying splendor we deeply revere and meditate upon."',
    },
    glossary: [
      { termTe: 'యో దేవః సవితా', termEn: 'yo devah savita', meaningTe: 'సృష్టికి, చైతన్యానికి కారణభూతుడైన ఏ సవితృదేవుడు', meaningEn: 'That luminous Creator-Deity, Savita' },
      { termTe: 'అస్మాకం ధియః', termEn: 'asmakam dhiyah', meaningTe: 'మా బుద్ధులను, వివేకశక్తిని', meaningEn: 'Our minds, discernments, and intellects' },
      { termTe: 'ధర్మాది గోచరాః', termEn: 'dharmadi gocharah', meaningTe: 'ధర్మం, అర్థం, కామం, మోక్షమనే సద్విషయాల వైపు పయనించేలా', meaningEn: 'Directed toward dharma and noble pursuits' },
      { termTe: 'ప్రేరయేత్', termEn: 'prerayet', meaningTe: 'సత్ప్రేరణ కలిగిస్తాడో, నడిపిస్తాడో', meaningEn: 'Inspires, impels, and gently guides' },
      { termTe: 'యద్భర్గః', termEn: 'yadbhargah', meaningTe: 'ఏ అజ్ఞానహర దివ్యతేజస్సు ఉందో', meaningEn: 'Which supreme, shadow-dispelling brilliance' },
      { termTe: 'వరేణ్యం ఉపాస్మహే', termEn: 'varenyam upasmahe', meaningTe: 'అత్యుత్తమమైన ఆ తేజస్సునే మేము ఆశ్రయించి ఉపాసిస్తాము', meaningEn: 'Most adorable and worthy — we sit in reverence before It' },
    ],
  },
  15: {
    significance: {
      te: 'సంధ్యావందన హృదయభాగం — సమస్త విశ్వాన్ని వెలిగించే సవితృజ్యోతిని నా బుద్ధిలో ప్రకాశించమని ధ్యానించడం.',
      en: 'The heart of Sandhyavandanam: silent absorption in the luminous Gayatri Mahamantra, inviting inner illumination.',
    },
    meaning: {
      te: '24 పూర్వముద్రలు హస్తాలలో ఏకాగ్రతను, ప్రాణసమతుల్యతను కలిగిస్తాయి. గాయత్రీ మహామంత్ర భావం: "ఓంకారస్వరూపమై, భూలోకం, అంతరిక్షం, స్వర్గలోకం — ఈ మూడు లోకాలలోనూ నిండియున్న, సమస్త చరాచర విశ్వాన్ని ప్రసవించిన ఆ దివ్య సవితృదేవుని అత్యుత్తమమైన, పాపనాశకమైన తేజస్సును మేము ధ్యానిస్తున్నాము. ఆ పరమజ్యోతి మా బుద్ధులను సత్యం, ధర్మం, జ్ఞానమార్గంలోకి ప్రేరేపించుగాక."',
      en: 'The 24 preparatory Mudras settle breath and focus into harmony. Then the Gayatri Mahamantra declares: "Om — permeating earth, midspace, and heaven. We meditate upon the most worthy, purifying effulgence of that supreme Creator-Sun (Savita). May that very Light awaken and guide our intellects toward truth and dharma."',
    },
    glossary: [
      { termTe: 'ఓం', termEn: 'Om', meaningTe: 'సమస్త విశ్వానికి మూలధ్వనియైన పరబ్రహ్మ ప్రణవం', meaningEn: 'The primordial sound-symbol of the Absolute Brahman' },
      { termTe: 'భూః', termEn: 'Bhuh', meaningTe: 'భూలోకం — ప్రాణానికి, స్థిరత్వానికి ఆధారం', meaningEn: 'The physical plane of existence; vital breath' },
      { termTe: 'భువః', termEn: 'Bhuvah', meaningTe: 'అంతరిక్షలోకం — దుఃఖనాశక, మనోలోక తలం', meaningEn: 'The subtle atmospheric plane; remover of suffering' },
      { termTe: 'సువః', termEn: 'Suvah', meaningTe: 'స్వర్గలోకం — స్వచ్ఛమైన ఆనంద-జ్ఞాన తలం', meaningEn: 'The celestial plane of radiant light and joy' },
      { termTe: 'తత్', termEn: 'Tat', meaningTe: 'ఆ (మాటలకు అందని పరమ సత్యం)', meaningEn: 'That — the transcendent, indescribable Reality' },
      { termTe: 'సవితుః', termEn: 'Savituh', meaningTe: 'విశ్వాన్ని ప్రసవించి ప్రేరేపించే సవితృదేవుని (సూర్యతత్త్వం)', meaningEn: 'Of Savita, the divine Source and solar Impeller of life' },
      { termTe: 'వరేణ్యం', termEn: 'Varenyam', meaningTe: 'అన్నిటికంటే శ్రేష్ఠమైన, భక్తితో ఎంచుకోదగిన', meaningEn: 'Most excellent, supreme, worthy of choosing' },
      { termTe: 'భర్గః', termEn: 'Bhargah', meaningTe: 'అజ్ఞానాన్ని, పాపాలను దహించే దివ్య తేజస్సు', meaningEn: 'Purifying effulgence that consumes darkness and inertia' },
      { termTe: 'దేవస్య', termEn: 'Devasya', meaningTe: 'స్వయం ప్రకాశించే ఆ దివ్యుని యొక్క', meaningEn: 'Of the self-luminous Divine Being' },
      { termTe: 'ధీమహి', termEn: 'Dhimahi', meaningTe: 'మేము మా హృదయాలలో ఏకాగ్రంగా ధ్యానిస్తున్నాము', meaningEn: 'We meditate deeply upon and absorb within' },
      { termTe: 'ధియః', termEn: 'Dhiyah', meaningTe: 'మా బుద్ధులను, వివేచనను', meaningEn: 'Our intellects, inner understanding, and thoughts' },
      { termTe: 'యః నః', termEn: 'Yah nah', meaningTe: 'ఎవరైతే మా యొక్క', meaningEn: 'Who (may He) ... our' },
      { termTe: 'ప్రచోదయాత్', termEn: 'Prachodayat', meaningTe: 'సత్యజ్ఞానం వైపు, సన్మార్గం వైపు ప్రకాశవంతంగా నడిపించుగాక', meaningEn: 'May He illumine, awaken, and inspire onward' },
      { termTe: 'చతుర్వింశతి ముద్రాః', termEn: 'Chaturvimshati mudrah', meaningTe: 'ఇరవై నాలుగు వేదహస్త సంకేతాలు — శక్తిని హృదయమందు స్థిరపరిచేవి', meaningEn: 'Twenty-four sacred hand gestures sealing focus and energy' },
    ],
  },
  16: {
    significance: {
      te: 'జపసమాప్తిని పరమేశ్వరునికి అర్పించి, దిగ్బంధాన్ని విప్పి, 8 ఉత్తర ముద్రలతో జ్ఞానాన్ని హృదయంలో నిలుపుకోవడం.',
      en: 'Concluding Gayatri Japa peacefully, unsealing the directions, and sealing contemplation with eight closing Mudras.',
    },
    meaning: {
      te: 'గాయత్రీ మహామంత్ర జపసమాప్తి సంకల్పించి, "భూర్భువస్సువరోమ్" అని ముందు వేసుకున్న దిగ్బంధాన్ని విముక్తం (దిగ్విమోకం) చేస్తాము. అనంతరం సురభి (సమృద్ధి), జ్ఞానం, చక్రం, యోని (మూలశక్తి), కూర్మం (ఇంద్రియనిగ్రహం), పంకజం (నిర్లిప్తత), లింగం (ఏకత్వం), నిర్యాణం (మోక్షం/ప్రస్థానం) అనే ఎనిమిది ఉత్తర ముద్రలను చూపి జపశక్తిని శాంతంగా అంతర్ముఖం చేస్తాము.',
      en: 'Declaring the close of Japa, Digvimoka gently releases the protective seal of the directions. Then eight closing Mudras—Surabhi (nourishment), Jnana (wisdom), Chakra (order), Yoni (source), Kurma (restraint of senses), Pankaja (detachment), Linga (unity), and Niryana (transcendence)—integrate the fruits of meditation.',
    },
    glossary: [
      { termTe: 'జపావసానం', termEn: 'japavasanam', meaningTe: 'జపసమాప్తిని భక్తితో నివేదించడం', meaningEn: 'Graceful closing and offering of the Japa' },
      { termTe: 'దిగ్విమోకః', termEn: 'digvimokah', meaningTe: 'దిక్కుల రక్షణబంధాన్ని మరల విడిచిపెట్టడం', meaningEn: 'Releasing the seal placed on the directions' },
      { termTe: 'సురభిః', termEn: 'surabhih', meaningTe: 'కామధేనువు ప్రతీక — సమృద్ధి, క్షేమం', meaningEn: 'Wish-fulfilling cow gesture symbolizing abundance and grace' },
      { termTe: 'జ్ఞాన', termEn: 'jnana', meaningTe: 'జీవాత్మ-పరమాత్మల ఐక్యాన్ని సూచించే జ్ఞానముద్ర', meaningEn: 'Gesture of wisdom uniting individual and cosmic Self' },
      { termTe: 'చక్ర-యోని-కూర్మ-పంకజ', termEn: 'chakra-yoni-kurma-pankaja', meaningTe: 'ధర్మచక్రం, మూలప్రకృతి, తాబేలులా ఇంద్రియనిగ్రహం, బురదలో అంటని తామర', meaningEn: 'Wheel of dharma, creative source, tortoise-like restraint, and unstained lotus' },
      { termTe: 'లింగ-నిర్యాణ ముద్రాః', termEn: 'linga-niryana mudrah', meaningTe: 'నిర్గుణ ఏకత్వం, చివరికి శాంత విముక్తి / దేవీ ప్రస్థానం', meaningEn: 'Gestures of unifying stillness and serene transcendence' },
    ],
  },
  18: {
    significance: {
      te: 'నలుదిక్కులు, ఆకాశం, భూమి మరియు విదిక్కులందు నివసించే దిగ్దేవతలందరికీ కృతజ్ఞతతో నమస్కరించడం.',
      en: 'Honoring the sacred intelligence dwelling in all directions of space around, above, and below us.',
    },
    meaning: {
      te: 'తూర్పు (ప్రాచీ), దక్షిణ, పడమర (ప్రతీచీ), ఉత్తర (ఉదీచీ) దిక్కులకు, పైన ఉన్న ఆకాశానికి (ఊర్ధ్వ), క్రింద ఉన్న భూమికి (అధర), మరియు మూలలలోని విదిక్కులకు (అవాంతర) — ఆయా దిక్కులలో నివసించి లోకాన్ని రక్షిస్తున్న సమస్త దేవతలకు నా నమస్కారములు.',
      en: 'I bow to the East, South, West, and North; to the heavens above, the earth below, and all intermediate spaces—and to every radiant deity abiding within each direction.',
    },
    glossary: [
      { termTe: 'ప్రాచ్యై దిశే', termEn: 'prachyai dishe', meaningTe: 'ఉదయదిక్కు అయిన తూర్పుకు (ఇంద్రుని స్థానం)', meaningEn: 'To the Eastern direction (sunrise)' },
      { termTe: 'దక్షిణాయై దిశే', termEn: 'dakshinayai dishe', meaningTe: 'ధర్మస్థానమైన దక్షిణ దిక్కుకు (యమధర్మరాజు)', meaningEn: 'To the Southern direction' },
      { termTe: 'ప్రతీచ్యై దిశే', termEn: 'pratichyai dishe', meaningTe: 'అస్తమయదిక్కు అయిన పడమరకు (వరుణదేవుని స్థానం)', meaningEn: 'To the Western direction (sunset)' },
      { termTe: 'ఉదీచ్యై దిశే', termEn: 'udichyai dishe', meaningTe: 'ఉత్తర దిక్కుకు (సోమ/కుబేర స్థానం)', meaningEn: 'To the Northern direction' },
      { termTe: 'ఊర్ధ్వాయై దిశే', termEn: 'urdhvayai dishe', meaningTe: 'పైన ఉన్న ఊర్ధ్వ ఆకాశదిక్కుకు', meaningEn: 'To the upward/celestial direction above' },
      { termTe: 'అధరాయై దిశే', termEn: 'adharayai dishe', meaningTe: 'క్రింద ఆధారమై ఉన్న భూదిక్కుకు', meaningEn: 'To the downward/earthly direction below' },
      { termTe: 'అవాంతరాయై దిశే', termEn: 'avantarayai dishe', meaningTe: 'మధ్యన ఉన్న విదిక్కులు (ఈశాన్య, ఆగ్నేయ, నైఋతి, వాయవ్య)', meaningEn: 'To the intermediate spaces and corner directions' },
    ],
  },
  19: {
    significance: {
      te: 'పవిత్ర ఋషులను, సంధ్యాదేవతలను, శివకేశవ అభేదాన్ని స్మరిస్తూ నమ్రతతో ప్రణమిల్లడం.',
      en: 'Bowing to the sages, Sandhya deities, cosmic unity of Shiva and Vishnu, and Lord Krishna.',
    },
    meaning: {
      te: 'గంగా-యమునా నదుల మధ్య తపస్సు చేసే మునులు ప్రసన్నమైన మనస్సుతో మా చిరాయువును పెంచుగాక. సంధ్య, సావిత్రి, గాయత్రి, సరస్వతి, దేవతలు, ఋషులు, గురువులు, పితరులకు నమస్కారం. నాలోని కోరికలు (కామం), కోపమే (మన్యువు) దోషాలు చేశాయి అని నమ్రతగా అంగీకరిస్తున్నాను. చరాచర భూతకోటి ఉదయం, సాయంత్రం నమస్కరించే ఆ సంధ్య నన్ను రక్షించుగాక. శివుడే విష్ణురూపుడు, విష్ణువే శివరూపుడు — శివుని హృదయం విష్ణువు, విష్ణువు హృదయం శివుడు. గోబ్రాహ్మణ హితుడైన, జగద్ధితుడైన శ్రీకృష్ణునికి నమస్కారం.',
      en: 'May the serene sages dwelling between Ganga and Yamuna bless me with long life. Salutations to Sandhya, Savitri, Gayatri, Sarasvati, gods, seers, teachers, and ancestors. May that Sandhya honored dawn and dusk by all moving and unmoving beings protect me. Shiva is in the form of Vishnu and Vishnu in the form of Shiva; each dwells in the heart of the other. Salutations to Sri Krishna, friend of the entire universe.',
    },
    glossary: [
      { termTe: 'గంగా-యమునయోర్మధ్యే', termEn: 'ganga-yamunayormadhye', meaningTe: 'పవిత్ర గంగ, యమున నదుల మధ్యభాగం (ఆర్యావర్త తపోభూమి)', meaningEn: 'Between the sacred rivers Ganga and Yamuna' },
      { termTe: 'ప్రసన్నాత్మానః', termEn: 'prasannatmanah', meaningTe: 'శాంతమైన, ప్రసన్నమైన హృదయం కల మహర్షులు', meaningEn: 'Of tranquil, gracious, and pleased spirits' },
      { termTe: 'కామోఽకార్షీత్ మన్యురకార్షీత్', termEn: 'kamo’karshit manyurakarshit', meaningTe: 'నాలోని అహంకార కామక్రోధాలే తప్పులు చేశాయి (అని నమ్ర అంగీకారం)', meaningEn: 'Desire and anger acted through me (humble surrender of ego)' },
      { termTe: 'చరాణి స్థావరాణి చ', termEn: 'charani sthavaranicha', meaningTe: 'కదిలే ప్రాణులు, కదలని చెట్టుచేమలు మొదలైన సమస్త సృష్టి', meaningEn: 'All moving and unmoving beings of creation' },
      { termTe: 'శివస్య హృదయం విష్ణుః', termEn: 'shivasya hridayam vishnuh', meaningTe: 'శివుని హృదయమే విష్ణువు, విష్ణువు హృదయమే శివుడు (అభేదతత్త్వం)', meaningEn: 'Vishnu is the heart of Shiva; Shiva is the heart of Vishnu' },
      { termTe: 'బ్రహ్మణ్యదేవాయ', termEn: 'brahmanyadevaya', meaningTe: 'వేదజ్ఞులను, సజ్జనులను ప్రేమించే పరమాత్మకు', meaningEn: 'Unto the Lord devoted to sacred wisdom and noble beings' },
      { termTe: 'జగద్ధితాయ కృష్ణాయ', termEn: 'jagaddhitaya krishnaya', meaningTe: 'సమస్త విశ్వం యొక్క శ్రేయస్సును కోరే శ్రీకృష్ణునికి', meaningEn: 'Unto Krishna, benefactor of the whole world' },
    ],
  },
  20: {
    significance: {
      te: 'గాయత్రీమాతకు సవినయ వీడ్కోలు పలికి, గురు-పెద్దలకు గోత్రప్రవరలతో అభివాదం చేసి, సర్వాన్నీ పరబ్రహ్మకు అర్పించడం.',
      en: 'Bidding farewell to Gayatri, honoring the sacred lineage (Abhivadanam), and dedicating every act unto Narayana.',
    },
    meaning: {
      te: 'భూమిపై శ్రేష్ఠమైన పర్వతశిఖరంపై వెలసిన ఓ గాయత్రీదేవీ! నాకు ఆయువు, సంపద, బ్రహ్మవర్చస్సు, సద్బుద్ధిని ప్రసాదించి సుఖంగా నీ స్వస్థానానికి దయచేయి. ఆకాశం నుండి కురిసిన ప్రతి నీటిబొట్టూ చివరికి సముద్రాన్ని చేరినట్లు, ఏ దేవునికి చేసిన నమస్కారమైనా కేశవునికే చెందుతుంది. అనంతరం నా ప్రవర, గోత్ర, సూత్ర, వేదశాఖలతో అభివాదం చేసి: "ఎవరి స్మరణతోనే తపస్సంధ్య లోపాలన్నీ సంపూర్ణమవుతాయో ఆ అచ్యుతునికి నమస్కరించి — నా శరీరం, వాక్కు, మనస్సు, ఇంద్రియాలతో చేసిన ప్రతి కర్మనూ పరమాత్మయైన నారాయణునికి సమర్పిస్తున్నాను." చివరగా 11 సార్లు నారాయణ మంత్రం పఠించి, ధర్మవిజయాన్ని, విశ్వకళ్యాణాన్ని ప్రార్థిస్తాము.',
      en: 'O Goddess Gayatri, born upon the noblest mountain summit, grant me long life, well-being, spiritual radiance, and wisdom, and return at ease to your realm. Just as every drop of rain falling from the sky reaches the ocean, every salutation to any deity flows to Keshava. After introducing my lineage in Abhivadanam, I bow to Achyuta whose mere remembrance makes every imperfect rite complete, offering all deeds of body, speech, mind, and senses to Narayana—ending with prayers for peace and universal welfare.',
    },
    glossary: [
      { termTe: 'ఉత్తమే శిఖరే జాతే', termEn: 'uttame shikhare jate', meaningTe: 'శ్రేష్ఠమైన మేరు/హిమవత్ పర్వతశిఖరంపై ఆవిర్భవించిన తల్లీ', meaningEn: 'Born upon the highest sacred summit of the mountain' },
      { termTe: 'గచ్ఛ దేవి యథాసుఖం', termEn: 'gachchha devi yathasukham', meaningTe: 'ఓ దేవీ! సంతోషంగా, యథాసుఖంగా నీ దివ్యధామానికి విచ్చేయుము', meaningEn: 'Depart gracefully and at ease, O Goddess' },
      { termTe: 'బ్రహ్మవర్చసం', termEn: 'brahmavarchasam', meaningTe: 'వేదాధ్యయనం, నిత్యసాధన వల్ల కలిగే ఆధ్యాత్మిక తేజస్సు', meaningEn: 'Inner spiritual glow born of Vedic wisdom and discipline' },
      { termTe: 'ఆకాశాత్ పతితం తోయం', termEn: 'akashat patitam toyam', meaningTe: 'ఆకాశం నుండి పడ్డ వర్షపు నీరు (అన్నీ ఒకే సాగరాన్ని చేరుతాయి)', meaningEn: 'Water fallen from the sky (flowing alike into the single ocean)' },
      { termTe: 'అభివాదనం', termEn: 'abhivadanam', meaningTe: 'ఋషి ప్రవర, గోత్రం, సూత్రం, వేదశాఖ, పేరు చెప్పుకొని చేసే నమస్కారం', meaningEn: 'Formal salutation announcing lineage sages, gotra, sutra, and Veda' },
      { termTe: 'యస్యస్మృత్యా', termEn: 'yasyasmritya', meaningTe: 'ఏ అచ్యుతుని నామస్మరణ చేతనే లోపాలు పూర్తి అవుతాయో', meaningEn: 'By whose mere remembrance any shortcoming becomes whole' },
      { termTe: 'కాయేన వాచా మనసేంద్రియైర్వా', termEn: 'kayena vacha manasendriyairva', meaningTe: 'శరీరం, వాక్కు, మనస్సు, ఇంద్రియముల ద్వారా చేసినవన్నీ', meaningEn: 'Whatever is done by body, speech, mind, or senses' },
      { termTe: 'నారాయణాయేతి సమర్పయామి', termEn: 'narayanayeti samarpayami', meaningTe: 'అహంకారాన్ని వదిలి పరమాత్మయైన నారాయణునికి అర్పిస్తున్నాను', meaningEn: 'I surrender and dedicate wholly unto Narayana' },
      { termTe: 'విశ్వస్య కళ్యాణమస్తు', termEn: 'vishvasya kalyanamasatu', meaningTe: 'ధర్మం జయించి, సమస్త విశ్వం సుఖశాంతులతో కళ్యాణమయమగుగాక', meaningEn: 'May dharma prevail and may welfare embrace the entire world' },
    ],
  },
};

const STEP_ARTHA_BY_SANDHYA = {
  6: {
    pratah: {
      significance: {
        te: 'రాత్రివేళ తెలియక జరిగిన తప్పులన్నింటినీ అమృతమూలమైన ఉదయ సూర్యజ్యోతిలో ఆహుతిగా అర్పించడం.',
        en: 'Offering any unconscious wrongs of the night into the immortal Light of the rising Sun.',
      },
      meaning: {
        te: 'సూర్యదేవుడు, క్రోధానికి అధిపతియైన మన్యువు, మన్యుపతులు — కోపంతో జరిగిన పాపాల నుండి నన్ను రక్షించుగాక. రాత్రివేళ మనస్సుతో, మాటతో, చేతులతో, పాదాలతో, ఉదరంతో, ఇతర ఇంద్రియాలతో నేను చేసిన ఏ పాపమైనా రాత్రియే హరించుగాక. నాలో మిగిలి ఉన్న ప్రతి దోషాన్ని, అమృతమూలమైన సూర్యజ్యోతిలో నేను హోమంగా (సమర్పణగా) అర్పిస్తున్నాను — స్వాహా!',
        en: 'May Surya, Manyu (lord of righteous fire/anger), and the guardians of Manyu protect me from wrongs born of anger. Whatever fault I committed during the night by mind, speech, hands, feet, stomach, or other organs—may the passing night wash it away. Whatever stain remains in me, I offer myself into the deathless radiance of the Sun (Svaha).',
      },
      glossary: [
        { termTe: 'సూర్యశ్చ', termEn: 'suryashcha', meaningTe: 'అంధకారాన్ని పోగొట్టి చైతన్యాన్నిచ్చే సూర్యభగవానుడు', meaningEn: 'Surya, the dispeller of night and giver of clarity' },
        { termTe: 'మన్యుశ్చ', termEn: 'manyushcha', meaningTe: 'రోషానికి, ఆగ్రహానికి అధిష్ఠాన దేవత / మనస్సులోని క్రోధం', meaningEn: 'Manyu, deity presiding over anger and intense heat' },
        { termTe: 'మన్యుపతయః', termEn: 'manyupatayah', meaningTe: 'ఆగ్రహాన్ని నియంత్రించే దేవతాగణాలు', meaningEn: 'The governing lords who master anger' },
        { termTe: 'యద్రాత్రియా పాపమకార్షం', termEn: 'yadratriya papamakarsham', meaningTe: 'గడచిన రాత్రివేళ నేను చేసిన ఏ దోషమైనా', meaningEn: 'Whatever wrong I may have done during the night' },
        { termTe: 'మనసా వాచా హస్తాభ్యాం', termEn: 'manasa vacha hastabhyam', meaningTe: 'మనస్సుచేత, వాక్కుచేత, రెండు చేతులచేత', meaningEn: 'By thought, by speech, or with my hands' },
        { termTe: 'రాత్రిస్తదవలుంపతు', termEn: 'ratristadavalumpatu', meaningTe: 'గడచిపోతున్న రాత్రియే ఆ దోషాన్ని పూర్తిగా తుడిచివేయుగాక', meaningEn: 'May the departing night itself wipe that away' },
        { termTe: 'అమృతయోనౌ సూర్యే జ్యోతిషి జుహోమి', termEn: 'amritayonau surye jyotishi juhomi', meaningTe: 'అమృతస్వరూపమైన సూర్యజ్యోతిలో నన్ను, నా దోషాలను అర్పిస్తున్నాను', meaningEn: 'I offer it into the immortal Sun, source of deathless Light' },
      ],
    },
    madhyahnika: {
      significance: {
        te: 'ఆహారం, ప్రవర్తన, ప్రతిగ్రహం వల్ల కలిగే అశుద్ధులను జలం, భూమి, బ్రహ్మణస్పతి ద్వారా శుద్ధిచేసుకోవడం.',
        en: 'Praying to the Waters, Earth, and Brahmanaspati at midday to purify nourishment, conduct, and associations.',
      },
      meaning: {
        te: 'పవిత్ర జలాలు భూమిని పవిత్రం చేయుగాక; పవిత్రమైన భూమి నన్ను పవిత్రం చేయుగాక. వేదజ్ఞానానికి అధిపతియైన బ్రహ్మణస్పతి నన్ను, వేదాలు నన్ను పవిత్రం చేయుగాక. తినకూడని ఆహారం, ఎంగిలి, చెడు ప్రవర్తన, అసజ్జనుల నుండి పొందిన దానం — వీటన్నింటి దోషాల నుండి జలదేవతలు నన్ను సంపూర్ణంగా శుద్ధి చేయుగాక — స్వాహా!',
        en: 'May the Waters purify the Earth, and may the purified Earth purify me. May Brahmanaspati (Lord of sacred wisdom) purify me, and may sacred wisdom purify me. Whatever I consumed improperly, whatever wrong conduct I engaged in, or whatever gift I accepted from impure sources—may the Waters cleanse it all (Svaha).',
      },
      glossary: [
        { termTe: 'ఆపః పునంతు', termEn: 'apah punantu', meaningTe: 'జలదేవతలు సంపూర్ణంగా శుద్ధి చేయుగాక', meaningEn: 'May the sacred Waters cleanse thoroughly' },
        { termTe: 'పృథివీ పూతా', termEn: 'prithivi puta', meaningTe: 'జలంచే పవిత్రమైన భూదేవి', meaningEn: 'The Earth herself made pure by the Waters' },
        { termTe: 'బ్రహ్మణస్పతిః', termEn: 'brahmanaspatih', meaningTe: 'వేదమంత్రాలకు, సద్బుద్ధికి అధిపతియైన దేవుడు', meaningEn: 'Lord of sacred prayer, mantra, and spiritual knowledge' },
        { termTe: 'ఉచ్ఛిష్టం అభోజ్యం', termEn: 'uchchhishtam abhojyam', meaningTe: 'ఎంగిలిగా ఉన్నది లేదా ఆహారంగా తగనిది', meaningEn: 'Leftover or unsuitable, unwholesome food' },
        { termTe: 'దుశ్చరితం', termEn: 'dushcharitam', meaningTe: 'ధర్మానికి విరుద్ధమైన నా ఏ నడవడికైనా', meaningEn: 'Any misdeed or straying in conduct' },
        { termTe: 'అసతాం ప్రతిగ్రహం', termEn: 'asatam pratigraham', meaningTe: 'సన్మార్గంలో లేనివారి నుండి స్వీకరించిన ఏ దానం/వస్తువైనా', meaningEn: 'Receiving gifts or favors from unrighteous sources' },
        { termTe: 'స్వాహా', termEn: 'svaha', meaningTe: 'పవిత్ర యజ్ఞార్పణ వాక్కు — సమర్పితమగుగాక', meaningEn: 'Sacred offering seal — may it be well-offered in truth' },
      ],
    },
    sayam: {
      significance: {
        te: 'పగటివేళ జరిగిన దోషాలన్నింటినీ సత్యస్వరూపమైన అగ్నిజ్యోతిలో అర్పించి శాంతంగా సాయంత్రంలోకి అడుగుపెట్టడం.',
        en: 'Offering the unconscious faults of the day into the purifying flame of Agni, Light of Truth.',
      },
      meaning: {
        te: 'అగ్నిదేవుడు, మన్యువు, మన్యుపతులు — కోపంతో జరిగిన పాపాల నుండి నన్ను రక్షించుగాక. ఈ పగటివేళ మనస్సుతో, వాక్కుతో, చేతులతో, పాదాలతో, ఉదరంతో, ఇతర ఇంద్రియాలతో నేను చేసిన ఏ పాపమైనా ఈ ముగిస్తున్న పగలే తుడిచివేయుగాక. నాలో మిగిలిన ప్రతి దురితాన్నీ, అమృతమూలమైన సత్యస్వరూప అగ్నిజ్యోతిలో నేను హోమంగా అర్పిస్తున్నాను — స్వాహా!',
        en: 'May Agni (sacred fire), Manyu, and the lords of Manyu shield me from faults born of anger. Whatever wrong I committed during this day through mind, speech, hands, feet, stomach, or senses—may the passing day carry it away. Whatever stain remains, I offer into the deathless Light of Truth (Svaha).',
      },
      glossary: [
        { termTe: 'అగ్నిశ్చ', termEn: 'agnishcha', meaningTe: 'సాయంకాలపు సూర్యతేజస్సుకు ప్రతినిధియైన అగ్నిదేవుడు', meaningEn: 'Agni, sacred fire into which the setting Sun enters' },
        { termTe: 'మన్యుశ్చ', termEn: 'manyushcha', meaningTe: 'క్రోధస్వభావాన్ని నియంత్రించే తేజస్సు', meaningEn: 'Manyu, presiding over anger and zeal' },
        { termTe: 'యదహ్నా పాపమకార్షం', termEn: 'yadahna papamakarsham', meaningTe: 'ఈ పగటి సమయమందు నేను చేసిన ఏ దోషమైనా', meaningEn: 'Whatever wrong I committed throughout the day' },
        { termTe: 'అహస్తదవలుంపతు', termEn: 'ahastadavalumpatu', meaningTe: 'అస్తమిస్తున్న ఈ పగలే ఆ దోషాన్ని హరించుగాక', meaningEn: 'May the ending day itself erase it completely' },
        { termTe: 'దురితం మయి', termEn: 'duritam mayi', meaningTe: 'నా చిత్తమందు మిగిలిపోయిన ఏ అశుద్ధతయైనా', meaningEn: 'Whatever residue of wrong remains within me' },
        { termTe: 'సత్యే జ్యోతిషి', termEn: 'satye jyotishi', meaningTe: 'సత్యస్వరూపమైన ఆత్మజ్యోతి యందు', meaningEn: 'Into the eternal Light of Truth' },
        { termTe: 'జుహోమి స్వాహా', termEn: 'juhomi svaha', meaningTe: 'హవిస్సువలె భక్తితో అర్పిస్తున్నాను', meaningEn: 'I offer it as a sacred oblation' },
      ],
    },
  },
  11: {
    pratah: {
      significance: {
        te: 'ఉదయసంధ్యలోని సృజనాత్మక శక్తిని, ఋగ్వేద ప్రతీకయైన గాయత్రిని జలంతో తృప్తిపరచడం.',
        en: 'Offering water in gratitude to dawn’s creative powers: Sandhya, Gayatri, Brahmi, and Nimriji.',
      },
      meaning: {
        te: 'ప్రాతఃకాలపు సంధ్యాదేవిని, ఋగ్వేదరూపిణియైన గాయత్రిని, సృష్టిశక్తి స్వరూపిణియైన బ్రాహ్మీదేవిని, శరీరమనోశుద్ధిని కలిగించే నిమృజీదేవిని దేవతీర్థంతో (వేళ్ళ కొసల నుండి) జలాన్ని వదులుతూ తృప్తిపరుస్తున్నాను.',
        en: 'Pouring water off the fingertips (Deva Tirtha), I delight and honor Sandhya (dawn twilight), Gayatri (Morning Sun / Rigveda), Brahmi (creative power of dawn), and Nimriji (purifying grace).',
      },
      glossary: [
        { termTe: 'సంధ్యాం', termEn: 'sandhyam', meaningTe: 'రాత్రి-పగళ్ళను కలిపే పవిత్ర ప్రాతఃసంధ్యా దేవత', meaningEn: 'Goddess of the sacred dawn junction' },
        { termTe: 'గాయత్రీం', termEn: 'gayatrim', meaningTe: 'ఉదయవేళ ఋగ్వేదస్వరూపిణిగా భాసించే గాయత్రీమాత', meaningEn: 'Gayatri, radiant dawn power linked with the Rigveda' },
        { termTe: 'బ్రాహ్మీం', termEn: 'brahmim', meaningTe: 'సృష్టికి ప్రతీకయైన బ్రహ్మశక్తి స్వరూపిణి', meaningEn: 'Brahmi, creative energy presiding over morning' },
        { termTe: 'నిమృజీం', termEn: 'nimrijim', meaningTe: 'మలినాలను కడిగి నిర్మలత్వమిచ్చే శుద్ధిశక్తి', meaningEn: 'Purifying aspect that washes away spiritual fatigue' },
        { termTe: 'తర్పయామి', termEn: 'tarpayami', meaningTe: 'భక్తితో జలాన్ని అందించి తృప్తిపరుస్తున్నాను', meaningEn: 'I satisfy and honor with sacred water' },
      ],
    },
    madhyahnika: {
      significance: {
        te: 'మధ్యాహ్న సూర్యప్రతాపాన్ని, యజుర్వేద ప్రతీకయైన సావిత్రిని, రౌద్రీశక్తిని జలంతో ఆరాధించడం.',
        en: 'Honoring the luminous zenith powers of noon: Sandhya, Savitri, Raudri, and Nimriji.',
      },
      meaning: {
        te: 'మధ్యాహ్న సంధ్యాదేవిని, యజుర్వేదరూపిణియైన సావిత్రీదేవిని, తేజోవంతమైన మధ్యాహ్న రౌద్రీశక్తిని, శుద్ధినిచ్చే నిమృజీదేవిని జలతర్పణంతో తృప్తిపరుస్తున్నాను.',
        en: 'With pure water poured off the fingertips, I honor midday Sandhya, Savitri (Noon Sun / Yajurveda), Raudri (fierce transformative radiance of zenith), and Nimriji (purifier).',
      },
      glossary: [
        { termTe: 'సంధ్యాం', termEn: 'sandhyam', meaningTe: 'పగటి మధ్యభాగపు పవిత్ర సంధ్యాకాల శక్తి', meaningEn: 'Goddess of the sacred noon junction' },
        { termTe: 'సావిత్రీం', termEn: 'savitrim', meaningTe: 'మధ్యాహ్నవేళ యజుర్వేదస్వరూపిణియైన సావిత్రీమాత', meaningEn: 'Savitri, midday brilliance linked with the Yajurveda' },
        { termTe: 'రౌద్రీం', termEn: 'raudrim', meaningTe: 'అజ్ఞానాన్ని హరించే ఉజ్జ్వలమైన రుద్రశక్తి స్వరూపిణి', meaningEn: 'Raudri, fiery midday energy transforming inertia' },
        { termTe: 'నిమృజీం', termEn: 'nimrijim', meaningTe: 'బాహ్యాంతర శుద్ధిని ప్రసాదించే దేవత', meaningEn: 'Purifying grace cleansing body and mind' },
        { termTe: 'తర్పయామి', termEn: 'tarpayami', meaningTe: 'భక్తితో జలతర్పణం చేసి తృప్తిపరుస్తున్నాను', meaningEn: 'I satisfy and honor with sacred water' },
      ],
    },
    sayam: {
      significance: {
        te: 'సాయంసంధ్యలోని స్థితిశక్తిని, సామవేద ప్రతీకయైన సరస్వతిని, వైష్ణవీశక్తిని జలంతో తృప్తిపరచడం.',
        en: 'Honoring twilight’s serene, sustaining powers: Sandhya, Sarasvati, Vaishnavi, and Nimriji.',
      },
      meaning: {
        te: 'సాయంసంధ్యా దేవిని, సామవేదరూపిణియైన సరస్వతీదేవిని, సమస్త లోకాలను పోషించే వైష్ణవీశక్తిని, శుద్ధిప్రదాయినియైన నిమృజీదేవిని జలతర్పణంతో తృప్తిపరుస్తున్నాను.',
        en: 'Pouring water off the fingertips, I honor dusk Sandhya, Sarasvati (Evening / Samaveda), Vaishnavi (sustaining grace of twilight), and Nimriji (purifier).',
      },
      glossary: [
        { termTe: 'సంధ్యాం', termEn: 'sandhyam', meaningTe: 'పగలు-రాత్రులను కలిపే శాంత సాయంసంధ్యా దేవత', meaningEn: 'Goddess of the serene dusk junction' },
        { termTe: 'సరస్వతీం', termEn: 'sarasvatim', meaningTe: 'సాయంకాలవేళ సామవేదస్వరూపిణియైన జ్ఞానదేవి', meaningEn: 'Sarasvati, evening wisdom linked with the Samaveda' },
        { termTe: 'వైష్ణవీం', termEn: 'vaishnavim', meaningTe: 'విశ్వాన్ని పోషించి రక్షించే విష్ణుశక్తి స్వరూపిణి', meaningEn: 'Vaishnavi, gentle sustaining power of dusk' },
        { termTe: 'నిమృజీం', termEn: 'nimrijim', meaningTe: 'రోజువారీ శ్రమను, మలినాన్ని కడిగే శుద్ధిశక్తి', meaningEn: 'Purifying grace washing away the day’s dust' },
        { termTe: 'తర్పయామి', termEn: 'tarpayami', meaningTe: 'భక్తితో జలాన్ని సమర్పించి తృప్తిపరుస్తున్నాను', meaningEn: 'I satisfy and honor with sacred water' },
      ],
    },
  },
  17: {
    pratah: {
      significance: {
        te: 'సూర్యుని "మిత్రుడు" (లోకబాంధవుడు)గా నిలబడి ఆరాధిస్తూ, ఆయన రక్షణను, నిత్యస్నేహాన్ని పొందడం.',
        en: 'Standing before the rising Sun as Mitra—the unwinking Cosmic Friend who sustains earth, sky, and dharma.',
      },
      meaning: {
        te: 'సమస్త జీవులను ధరించేవాడు, సత్యస్వరూపుడు, అద్భుతకీర్తి కలవాడు అయిన మిత్రదేవుని (ఉదయసూర్యుని) కీర్తిస్తున్నాము. మిత్రుడు మానవులను తమతమ కర్మలలో నియమిస్తాడు; భూమినీ ఆకాశాన్నీ ధరిస్తాడు; రెప్పవేయని కళ్ళతో సమస్త ప్రాణులను కనిపెట్టి కాపాడుతాడు. అటువంటి సత్యస్వరూపునికి నేతితో కూడిన హవిస్సును సమర్పిస్తాము. ఓ ఆదిత్యా! ఎవరు నీ వ్రతాన్ని (క్రమశిక్షణను) పాటిస్తారో, వారు ఎన్నటికీ నశించరు, ఓడిపోరు; దగ్గర నుండో దూరం నుండో ఎటువంటి పాపమూ, ఆపదా వారిని తాకదు.',
        en: 'We praise Mitra (the morning Sun), sustainer of all peoples, true and wonderfully renowned. Mitra guides beings to their right duty and upholds both earth and heaven, watching over all with unwinking eyes. To that Truth we offer our oblation. O Aditya, the mortal who learns your discipline is never struck down nor defeated; neither from near nor far does any harm or guilt touch them.',
      },
      glossary: [
        { termTe: 'మిత్రస్య', termEn: 'mitrasya', meaningTe: 'సమస్త ప్రాణులకు సఖుడు, స్నేహితుడైన ఉదయసూర్యుని యొక్క', meaningEn: 'Of Mitra, the luminous Cosmic Friend' },
        { termTe: 'చర్షణీధృతః', termEn: 'charshanidhritah', meaningTe: 'మానవులను, సకల జీవులను ధరించి పోషించేవాడు', meaningEn: 'He who upholds and sustains all peoples' },
        { termTe: 'శ్రవః సానసిం', termEn: 'shravah sanasim', meaningTe: 'ఎప్పటికీ నశించని, విశేష సంపదను ఇచ్చే దివ్యకీర్తిని', meaningEn: 'Enduring, bounty-bestowing renown and glory' },
        { termTe: 'జనాన్ యాతయతి', termEn: 'janan yatayati', meaningTe: 'ఉదయించి సమస్త జనులను వారి కర్మలలో చైతన్యపరుస్తాడు', meaningEn: 'Wakens and organizes people into their daily duty' },
        { termTe: 'దాధార పృథివీం ఉత ద్యాం', termEn: 'dadhara prithivim uta dyam', meaningTe: 'భూమిని మరియు ఆకాశాన్ని తన తేజస్సుతో నిలబెట్టాడు', meaningEn: 'Upholds both the earth and the heavens' },
        { termTe: 'అనిమిషా అభిచష్టే', termEn: 'animisha abhichashte', meaningTe: 'రెప్పవేయకుండా దయతో లోకాలన్నింటినీ కనిపెడతాడు', meaningEn: 'Watches tenderly over all beings with unwinking eye' },
        { termTe: 'ఘృతవత్ హవ్యం', termEn: 'ghritavat havyam', meaningTe: 'నేతితో కూడిన పవిత్ర హవిస్సును / స్వచ్ఛమైన భక్తిని', meaningEn: 'Pure oblation rich with clarified butter (and devotion)' },
        { termTe: 'న హన్యతే న జీయతే', termEn: 'na hanyate na jiyate', meaningTe: 'నీ రక్షణలో ఉన్నవాడు నశించడు, పరాజయం పొందడు', meaningEn: 'Is neither slain nor overcome' },
        { termTe: 'అంహో న అశ్నోతి', termEn: 'amho na ashnoti', meaningTe: 'ఎటువంటి కష్టం, పాపం, భయం అతనిని చేరజాలవు', meaningEn: 'Neither distress nor affliction can reach him' },
      ],
    },
    madhyahnika: {
      significance: {
        te: 'బంగారు రథంపై విశ్వాన్ని వీక్షించే సూర్యనారాయణుని, చరాచర జగత్తుకు ఆత్మగా నిలిచి ఉపాసించడం.',
        en: 'Standing at midday to salute Savita in his golden chariot—the supreme Light and Soul of the cosmos.',
      },
      meaning: {
        te: 'సత్యమైన అధిష్ఠానంతో, లోకమండలంలో సంచరిస్తూ అమరదేవతలను, మర్త్యజీవులను వారి స్థానాలలో నిలుపుతూ, బంగారు రథంపై కూర్చుని విశ్వాన్నంతా చూస్తూ సవితృదేవుడు పయనిస్తున్నాడు. చీకటిని దాటిన మేము దేవతలందరికంటే ఉన్నతమైన సూర్యజ్యోతిని దర్శిస్తూ పరమజ్యోతిని పొందుతాము. సర్వజ్ఞుడైన సూర్యదేవుని కిరణాలు విశ్వమంతా చూసేందుకు పైకి తీసుకెళ్తున్నాయి. దేవతల తేజోమయ ముఖమండలంగా, మిత్ర-వరుణ-అగ్నుల నేత్రంగా ఉదయించిన సూర్యుడు భూమి-ఆకాశం-అంతరిక్షాన్ని నింపుతున్నాడు — ఆ సూర్యుడే కదిలే మరియు కదలని సమస్త జగత్తుకు ఆత్మ!',
        en: 'Moving through the firmament in truth, resting both immortal and mortal beings in their harmony, Savita journeys in his golden chariot surveying all worlds. Rising beyond darkness, we behold the highest Light—the Sun among the gods—whose rays lift Him up for all the universe to see. That wondrous eye of Mitra, Varuna, and Agni fills heaven, earth, and midspace: Surya is indeed the Soul of all that moves and stands still.',
      },
      glossary: [
        { termTe: 'ఆసత్యేన రజసా', termEn: 'asatyena rajasa', meaningTe: 'సత్యనియమంతో కూడిన ఆకాశమండలంలో సంచరిస్తూ', meaningEn: 'Moving through the radiant firmament anchored in Truth' },
        { termTe: 'అమృతం మర్త్యం చ', termEn: 'amritam martyam cha', meaningTe: 'దేవతలను (అమరులను), మానవులను (మర్త్యులను) క్రమంలో నిలుపుతూ', meaningEn: 'Establishing both the immortal and the mortal realms' },
        { termTe: 'హిరణ్యయేన రథేన', termEn: 'hiranyayena rathena', meaningTe: 'బంగారు కాంతిమయమైన రథం (సప్తాశ్వ కిరణ రథం) పైన', meaningEn: 'Upon his radiant golden chariot' },
        { termTe: 'భువనా విపశ్యన్', termEn: 'bhuvana vipashyan', meaningTe: 'పదునాలుగు భువనాలను కరుణతో వీక్షిస్తూ', meaningEn: 'Surveying and illuminating all worlds' },
        { termTe: 'తమసస్పరి', termEn: 'tamasaspari', meaningTe: 'అజ్ఞాన అంధకారానికి ఆవల (పైకి ఎదిగి)', meaningEn: 'Far beyond the veil of darkness and ignorance' },
        { termTe: 'జ్యోతిరుత్తమం', termEn: 'jyotiruttamam', meaningTe: 'అత్యుత్తమమైన పరబ్రహ్మ స్వరూప జ్యోతి', meaningEn: 'The supreme, highest Light' },
        { termTe: 'జాతవేదసం', termEn: 'jatavedasam', meaningTe: 'సమస్తాన్నీ తెలిసిన సర్వజ్ఞుడైన సూర్యుని', meaningEn: 'The all-knowing One aware of every created being' },
        { termTe: 'చిత్రం దేవానాం అనీకం', termEn: 'chitram devanam anikam', meaningTe: 'దేవతలందరి అద్భుత తేజోముఖం, మిత్రవరుణాగ్నుల నేత్రం', meaningEn: 'The wondrous luminous face of the gods' },
        { termTe: 'సూర్య ఆత్మా జగతస్తస్థుషశ్చ', termEn: 'surya atma jagatastasthushashcha', meaningTe: 'కదిలే (చర), కదలని (స్థావర) జగత్తుకంతటికీ సూర్యుడే ఆత్మ', meaningEn: 'Surya is the very Soul of all that moves and stands still' },
      ],
    },
    sayam: {
      significance: {
        te: 'పడమర దిశకు అధిపతియైన వరుణదేవుని శరణువేడి, తెలియక చేసిన తప్పులకు క్షమాపణ, ఆయుఃప్రసాదం కోరడం.',
        en: 'Turning West in humility to Varuna—guardian of cosmic law—seeking mercy, wholeness, and gentle peace.',
      },
      meaning: {
        te: 'ఓ వరుణదేవా! నా ఈ వినయపూర్వక ప్రార్థనను ఆలకించి ఈనాడు నన్ను కరుణించు; రక్షణ కోరుతూ నిన్నే శరణువేడుతున్నాను. భక్తితో స్తోత్రం చేస్తూ హవిస్సులిస్తూ నిన్నే ఆశ్రయిస్తున్నాను — కోపించకుండా నా మొర ఆలకించి, మా ఆయుష్షును తగ్గించవద్దు. సామాన్య ప్రజలవలె మేము కూడా ఏదో ఒక సమయంలో తెలియకుండా నీ ధర్మాలను ఉల్లంఘించి ఉంటాము. ఆ అజ్ఞానపు దోషాలకు మమ్మల్ని శిక్షించకు; ఆటలలోనో, తెలియకో జరిగిన తప్పుల బంధాలన్నీ విప్పివేసి, ఓ వరుణా! మమ్మల్ని నీకు అత్యంత ప్రియులుగా స్వీకరించు.',
        en: 'O Varuna, hear this call of mine and be gracious today; seeking shelter, I cry to you. Praising with sacred words and offerings, I beg you—without anger, heed me here and do not cut short our lifespan. Just as ordinary mortals stray day after day, if through unawareness we broke your eternal laws or wronged divine or human beings, release all those knots like loosened ropes, O Lord, and keep us dear to you.',
      },
      glossary: [
        { termTe: 'ఇమం మే వరుణ శ్రుధీ హవం', termEn: 'imam me varuna shrudhi havam', meaningTe: 'ఓ వరుణదేవా! నా ఈ విన్నపాన్ని దయతో ఆలకించుము', meaningEn: 'O Varuna, graciously hear this prayerful call of mine' },
        { termTe: 'అద్యా చ మృడయ', termEn: 'adya cha mridaya', meaningTe: 'ఈరోజు నన్ను కరుణించి, మనశ్శాంతిని ప్రసాదించు', meaningEn: 'And today be tender, forgiving, and compassionate' },
        { termTe: 'అవస్యుః ఆచకే', termEn: 'avasyuh achake', meaningTe: 'నీ రక్షణను కోరుతూ నిన్నే ఆశ్రయించి పిలుస్తున్నాను', meaningEn: 'Longing for your protection, I turn solely to you' },
        { termTe: 'అహేడమానః', termEn: 'ahedamanah', meaningTe: 'మా తప్పులపై కోపగించకుండా (ప్రశాంత చిత్తంతో)', meaningEn: 'Without anger or harshness toward us' },
        { termTe: 'మా న ఆయుః ప్రమోషీః', termEn: 'ma na ayuh pramoshih', meaningTe: 'మా ఆయుర్దాయాన్ని దయచేసి హరించివేయకుము', meaningEn: 'Do not steal away or shorten our lifespan' },
        { termTe: 'మినీమసి ద్యవిద్యవి', termEn: 'minimasi dyavidyavi', meaningTe: 'ప్రతిరోజూ ఏదో ఒక విధంగా నీ నియమాన్ని అతిక్రమిస్తాము', meaningEn: 'Day after day we inadvertently falter in your law' },
        { termTe: 'అచిత్తీ యత్తవ ధర్మా', termEn: 'achitti yattava dharma', meaningTe: 'అజ్ఞానంతో, తెలియకుండా నీ ధర్మాన్ని ఉల్లంఘించామేమో', meaningEn: 'Whatever sacred laws of yours we broke through thoughtlessness' },
        { termTe: 'మా నః ఏనసో రీరిషః', termEn: 'ma nah enaso ririshah', meaningTe: 'ఆ దోషం కారణంగా మమ్మల్ని హానికి గురిచేయకు', meaningEn: 'Do not harm us on account of that error' },
        { termTe: 'వరుణ ప్రియాసః', termEn: 'varuna priyasah', meaningTe: 'ఓ వరుణా! విముక్తులమై నీకు ప్రియమైన భక్తులమగుదుము గాక', meaningEn: 'Released from bonds, may we ever remain beloved to you' },
      ],
    },
  },
};

export function getStepArtha(stepNum, sandhyaId = 'pratah') {
  const variantGroup = STEP_ARTHA_BY_SANDHYA[stepNum];
  if (variantGroup) {
    return variantGroup[sandhyaId] || variantGroup.pratah;
  }
  return (
    STEP_ARTHA_BASE[stepNum] || {
      significance: { te: '', en: '' },
      meaning: { te: '', en: '' },
      glossary: [],
    }
  );
}
