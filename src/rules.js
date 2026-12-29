// Authoritative, concise bilingual guide to Desha & Kala Sankalpam rules.
export const SANKALPAM_RULES = [
  {
    id: 'four-pillars',
    icon: '🧭',
    title: {
      te: '1. సంకల్పంలోని నాలుగు మూల స్తంభాలు',
      en: '1. The Four Pillars of Sankalpam',
    },
    summary: {
      te: 'ప్రతి వైదిక కర్మకు ముందు దేశం (స్థలం), కాలం (సమయం), కర్త (మనం), కర్మ (ఉద్దేశం) అనే నాలుగు విషయాలను భగవంతునికి నివేదించడమే సంకల్పం.',
      en: 'Every Vedic rite begins by anchoring four exact facts before the Divine: Space (Desha), Time (Kala), Performer (Karta), and Purpose (Karma).',
    },
    points: [
      { te: 'కాలం (Kala): ఆద్య బ్రహ్మణః ద్వితీయ పరార్ధే… కలియుగే ప్రథమపాదే… ప్రస్తుత సంవత్సరం, అయనం, ఋతువు, మాసం, పక్షం, తిథి, వారం.', en: 'Kala (Cosmic & Local Time): From Brahma’s lifespan down to the present Samvatsara, Ayana, Ritu, Masa, Paksha, Tithi, and Vasara.' },
      { te: 'దేశం (Desha): జంబూద్వీపే భరతవర్షే భరతఖండే… మేరోః దక్షిణదిగ్భాగే… ప్రధాన క్షేత్రం/దిశ, నదీమధ్య ప్రదేశం లేదా తీరం, నివాస స్థితి.', en: 'Desha (Sacred Geography): Dvipa, Varsha, Khanda, bearing from Mount Meru, sacred axis landmark (Srisailam/Vindhyas), rivers, and residence.' },
      { te: 'కర్త (Karta): గోత్రోద్భవస్య … నామధేయోఽహం (ప్రాతః సంధ్యా సంకల్పంలో గోత్రం, పేరు చెబుతారు).', en: 'Karta (Performer): Your Gotra and name (recited in Sankalpam and full Rishi-Pravara during Abhivadanam).' },
      { te: 'కర్మ (Karma): ప్రాతః సంధ్యాం ఉపాసిష్యే / మాధ్యాహ్నికం కరిష్యే / సాయం సంధ్యాం ఉపాసిష్యే.', en: 'Karma (Intent): Declaring the exact rite being performed (Pratah, Madhyahnika, or Sayam Sandhya).' },
    ],
  },
  {
    id: 'desha-india',
    icon: '🏔️',
    title: {
      te: '2. భారతదేశంలో దేశ సంకల్ప నియమాలు (మేరు, వింధ్య, శ్రీశైలం)',
      en: '2. Desha Landmarks in India (Meru, Vindhya & Srisailam)',
    },
    summary: {
      te: 'దక్షిణ భారతంలో శ్రీశైల మహాక్షేత్రాన్ని కేంద్రబిందువుగా తీసుకుని అష్టదిక్కులను చెబుతారు. ఉత్తర భారతంలో వింధ్య పర్వతాలకు ఉత్తరాన ఆర్యావర్తం అంటారు.',
      en: 'Across South India (Telugu, Kannada, Tamil traditions), Srisailam serves as the sacred compass center. North of the Vindhyas, Aryavarta is referenced.',
    },
    points: [
      { te: 'మేరోః దక్షిణదిగ్భాగే — భారతదేశమంతా మేరు పర్వతానికి (హిమాలయ/ఉత్తర ధ్రువ కేంద్రం) దక్షిణంగా ఉంది కాబట్టి ఇది అందరికీ సామాన్యం.', en: 'Meroh Dakshina Digbhage — The entire Indian subcontinent lies south of Mount Meru, making this phrase constant throughout India.' },
      { te: 'వింధ్య విభజన — మధ్యప్రదేశ్/వింధ్య పర్వతాలకు ఉత్తరాన ఉన్న నగరాలు (ఢిల్లీ, కాశీ, ప్రయాగ, అయోధ్య, హరిద్వార్) "వింధ్యస్య ఉత్తరదిగ్భాగే, ఆర్యావర్తాంతర్గతే" అని చెబుతాయి.', en: 'The Vindhya Divide — Cities north of the Vindhya range (Delhi, Kashi, Prayagraj, Haridwar, Ayodhya) say "Vindhyasya Uttara Digbhage, Aryavartantargate".' },
      { te: 'శ్రీశైలస్య అష్టదిక్కులు — శ్రీశైల మల్లికార్జున క్షేత్రాన్ని కేంద్రంగా తీసుకుని సరియైన దిశను (వాయవ్య, ఈశాన్య, ఆగ్నేయ, నైఋతి...) చెప్పాలి.', en: 'Srisailam Ashtadik — South of the Vindhyas, measure the compass bearing from Srisailam Jyotirlinga (16.07°N, 78.87°E) into the 8 directions below.' },
      { te: 'నదుల నియమం — రెండు పవిత్ర నదుల మధ్య ఉంటే "<ఉత్తర నది> <దక్షిణ నది>యోః మధ్యదేశే" (ఉదా: కృష్ణా గోదావర్యోః మధ్యదేశే). ఒకే నదికి సమీపంలో ఉంటే "<నది> ఉత్తర/దక్షిణ/పూర్వ/పశ్చిమ తీరే".', en: 'Sacred Rivers — Between two major rivers, use the Sanskrit dual genitive ("Krishna Godavaryoh Madhyadeshe"); near a single river (within ~25 km), specify its bank ("Uttara/Dakshina/Purva/Pashchima Teere").' },
    ],
    table: {
      headers: ['దిశ (Sanskrit / Telugu)', 'Bearing from Srisailam', 'ఉదాహరణ నగరాలు (Examples)'],
      rows: [
        ['వాయవ్య (Vayavya — NW)', '282° – 348°', 'హైదరాబాద్, నిజామాబాద్, నాసిక్, పుణె'],
        ['ఈశాన్య (Ishanya — NE)', '12° – 78°', 'విజయవాడ, వరంగల్, రాజమండ్రి, విశాఖపట్నం'],
        ['ఆగ్నేయ (Agneya — SE)', '102° – 168°', 'తిరుపతి, నెల్లూరు, చెన్నై, కాంచీపురం'],
        ['నైఋతి (Nairuti — SW)', '192° – 258°', 'బెంగళూరు, మైసూరు, ఉడుపి, శృంగేరి'],
        ['ఉత్తర / పూర్వ / దక్షిణ / పశ్చిమ', '±12° of N/E/S/W', 'కర్నూలు (పశ్చిమ/నైఋతి), కడప (దక్షిణ), ఒంగోలు (పూర్వ-ఆగ్నేయ)'],
      ],
    },
  },
  {
    id: 'residence-clause',
    icon: '🏠',
    title: {
      te: '3. స్వగృహే vs లక్ష్మీనివాస వసతిగృహే (ప్రయాణాల్లో)',
      en: '3. Residence Clause While Travelling',
    },
    summary: {
      te: 'మీ స్వంత ఇంటిలో చేసేటప్పుడు "స్వగృహే" అని, ప్రయాణాల్లో లేదా అద్దె ఇల్లు/హోటల్/బంధువుల ఇంటిలో ఉన్నప్పుడు "లక్ష్మీనివాస వసతిగృహే" అని చెప్పాలి.',
      en: 'Your attached K C Das Trust PDF explicitly gives the choice: "స్వగృహే" (own home) vs "లక్ష్మీనివాస వసతిగృహే" (travel/hotel/rented/relative’s house).',
    },
    points: [
      { te: 'స్వగృహే — మీ నివాస నగరంలో ఉన్న స్వంత గృహంలో.', en: 'Svagrihe — When performing Sandhyavandanam at your own permanent home.' },
      { te: 'లక్ష్మీనివాస వసతిగృహే — ప్రయాణంలో, హోటల్‌లో, బంధువుల ఇంట్లో లేదా అద్దె ఇంట్లో ఉన్నప్పుడు ఇది ఎల్లప్పుడూ సురక్షితమైన, శుభప్రదమైన పదం.', en: 'Lakshmi-Nivasa Vasatigrihe — Always auspicious when staying in a hotel, rented residence, relative’s house, or travelling away from home.' },
      { te: 'క్షేత్ర సన్నిధౌ — పుణ్యక్షేత్రాలు, దేవాలయాలు లేదా నదీ తీరాలలో చేసేటప్పుడు.', en: 'Kshetra Sannidhau — At a pilgrimage kshetra, temple complex, or sacred riverbank.' },
    ],
  },
  {
    id: 'abroad',
    icon: '🌍',
    title: {
      te: '4. విదేశాలలో ఉన్నప్పుడు (సప్తద్వీప vs జంబూద్వీప)',
      en: '4. Sankalpam Outside India (Two Scholarly Views)',
    },
    summary: {
      te: 'భారతదేశం వెలుపల ఉన్నప్పుడు ఆచార్యులలో రెండు ప్రధాన పద్ధతులు ఉన్నాయి. మీ గురువుగారు / కుటుంబ సంప్రదాయాన్ని బట్టి రెండింటిలో ఒకదానిని యాప్‌లో ఎంచుకోవచ్చు.',
      en: 'When travelling abroad, Vedic scholars follow two respected conventions. Both are supported in Settings so you can follow your family or Acharya’s guidance.',
    },
    points: [
      { te: 'పద్ధతి A — సప్తద్వీప సంప్రదాయం (Sapta-Dvipa): అమెరికా/కెనడాకు "క్రౌంచద్వీపే, రమణకవర్షే, ఐంద్రఖండే", యూకేకు "శాల్మలీద్వీపే", ఐరోపాకు "శాకద్వీపే", ఆస్ట్రేలియాకు "కుశద్వీపే" అని అనేకమంది అర్చకులు వాడతారు.', en: 'Method A — Sapta-Dvipa Convention: Widely used by diaspora priests (e.g., North America → Kraunchadvipa, Ramanaka Varsha, Aindra Khanda; UK → Shalmali; Europe → Shaka; Australia → Kusha).' },
      { te: 'పద్ధతి B — సార్వత్రిక జంబూద్వీపం (Universal Jambudvipa): భూమండలం మొత్తం జంబూద్వీపంలో భాగమేనని (ఉత్తర ధ్రువం మేరు పర్వతంగా), మేరోః దిశను మరియు ప్రస్తుత ఖండం/దేశం/నగరం/సముద్రాన్ని స్పష్టంగా చెప్పాలని పలువురు పండితులు (సూర్య సిద్ధాంతం / శ్రీ వైష్ణవ సంప్రదాయం) పేర్కొంటారు.', en: 'Method B — Universal Jambudvipa: Per Surya Siddhanta & scholars who view Purāṇic dvīpas as cosmological rather than modern continents, keep "Jambudvipe" and name your true bearing from Meru, continent, ocean, and local city.' },
      { te: 'అత్యంత ముఖ్యమైన నియమం: మీరు ఏ దేశంలో ఉన్నా, తిథి/వార/నక్షత్ర/సూర్యోదయాలు మాత్రం **మీరు ఉన్న నగరపు స్థానిక సూర్యోదయానికే** లెక్కించాలి — భారత సమయానికి (IST) కాదు!', en: 'Most Crucial Rule Abroad: Always calculate Sunrise, Vasara, Tithi, and Nakshatra for the **city where you are physically sitting** — never blindly read IST dates!' },
    ],
  },
  {
    id: 'chandramana',
    icon: '🌙',
    title: {
      te: '5. తెలుగు చాంద్రమాన పంచాంగ నియమాలు (అమాంత)',
      en: '5. Telugu Amanta Chandramana Panchangam Rules',
    },
    summary: {
      te: 'తెలుగువారు "అమాంత" (అమావాస్యతో మాసం ముగిసే) చాంద్రమాన పద్ధతిని మరియు దృక్ సిద్ధాంతాన్ని అనుసరిస్తారు.',
      en: 'Telugu Panchangam follows the Amanta lunar system (each month ends at Amavasya), anchored by Ugadi and solar Makara/Karka Sankranti.',
    },
    points: [
      { te: 'సంవత్సరం (Samvatsara): ఉగాది (చైత్ర శుక్ల పాడ్యమి) నాడే తెలుగు సంవత్సర నామం మారుతుంది. 2026–27 "పరాభవ", 2027–28 "ప్లవంగ".', en: 'Samvatsara: Changes strictly on Ugadi (Chaitra Shukla Pratipada) — NOT Jan 1st. For example, Jan 2027 is still Parabhava until Ugadi 2027.' },
      { te: 'అధిక మాసం (Adhika Masa): ఒక చాంద్రమాసంలో సూర్య సంక్రమణం (రాశి మార్పు) జరగకపోతే అది అధిక మాసం (ఉదా: మే–జూన్ 2026లో అధిక జ్యేష్ఠం).', en: 'Adhika Masa: A lunar month with zero solar ingress (Sankranti) is prefixed "Adhika" (e.g., May–June 2026 has Adhika Jyeshtha before Nija Jyeshtha).' },
      { te: 'అయనం (Ayana): మకర సంక్రాంతి (సూర్యుడు మకర రాశిలో ప్రవేశం) నుండి కర్క సంక్రాంతి వరకు ఉత్తరాయణం; ఆపై మకర సంక్రాంతి వరకు దక్షిణాయణం.', en: 'Ayana: Determined by sidereal solar longitude (Lahiri): Uttarayana when Sun is in Makara–Mithuna (270°–90°); Dakshinayana in Karka–Dhanus (90°–270°).' },
      { te: 'సంస్కృత సప్తమీ విభక్తి (Locative Tithi): సంకల్పంలో "పంచమి" అని కాకుండా "పంచమ్యాం" అని, "పాడ్యమి"కి బదులు "ప్రతిపది" అని, "పౌర్ణమి"కి "పౌర్ణమాస్యాం" అని ఉచ్చరించాలి.', en: 'Sanskrit Locatives: Recite tithis in the 7th case — Pratipadi, Dvitiyayam, Tritiyayam, Chaturthyam, Panchamyam ... Purnamasyam / Amavasyayam.' },
    ],
    table: {
      headers: ['#', 'తెలుగు (Telugu)', 'సంకల్ప రూపం (Locative)', 'IAST'],
      rows: [
        ['1', 'పాడ్యమి', 'ప్రతిపది', 'Pratipadi'],
        ['2', 'విదియ', 'ద్వితీయాయాం', 'Dvitiyayam'],
        ['3', 'తదియ', 'తృతీయాయాం', 'Tritiyayam'],
        ['4', 'చవితి', 'చతుర్థ్యాం', 'Chaturthyam'],
        ['5', 'పంచమి', 'పంచమ్యాం', 'Panchamyam'],
        ['6', 'షష్ఠి', 'షష్ఠ్యాం', 'Shashthyam'],
        ['7', 'సప్తమి', 'సప్తమ్యాం', 'Saptamyam'],
        ['8', 'అష్టమి', 'అష్టమ్యాం', 'Ashtamyam'],
        ['9', 'నవమి', 'నవమ్యాం', 'Navamyam'],
        ['10', 'దశమి', 'దశమ్యాం', 'Dashamyam'],
        ['11', 'ఏకాదశి', 'ఏకాదశ్యాం', 'Ekadashyam'],
        ['12', 'ద్వాదశి', 'ద్వాదశ్యాం', 'Dvadashyam'],
        ['13', 'త్రయోదశి', 'త్రయోదశ్యాం', 'Trayodashyam'],
        ['14', 'చతుర్దశి', 'చతుర్దశ్యాం', 'Chaturdashyam'],
        ['15', 'పౌర్ణమి', 'పౌర్ణమాస్యాం', 'Purnamasyam'],
        ['30', 'అమావాస్య', 'అమావాస్యాయాం', 'Amavasyayam'],
      ],
    },
  },
  {
    id: 'before-sunrise',
    icon: '🌅',
    title: {
      te: '6. సూర్యోదయానికి ముందు సంకల్ప నియమం (అతి ముఖ్యం)',
      en: '6. The Before-Sunrise Rule (Why Day ≠ Midnight)',
    },
    summary: {
      te: 'వైదిక దినం రాత్రి 12 గంటలకు కాదు — స్థానిక సూర్యోదయంతోనే ప్రారంభమవుతుంది! ఉదా: సోమవారం ఉదయం 5:30 కి (సూర్యోదయం 6:45 కి ముందు) సంధ్య చేస్తే వారం ఇంకా ఆదివారమే (భానువాసరే).',
      en: 'The Vedic day (ahoratra) begins at local sunrise, never at midnight. If you sit for Pratah Sandhya at 5:30 AM before a 6:45 AM sunrise on Monday, the Vasara is still Sunday (Bhanu Vasara)!',
    },
    table: {
      headers: ['సంప్రదాయం (Tradition)', 'వారం (Vasara)', 'తిథి / నక్షత్రం (Tithi & Nakshatra)'],
      rows: [
        ['స్మార్త / మాధ్వ (ప్రత్యక్ష — Default)', 'ముందు రోజుది (ఉదా: భాను)', 'ఆ క్షణంలో నడుస్తున్న తిథి-నక్షత్రాలు'],
        ['శ్రీ వైష్ణవ (ఉదయవ్యాపిని)', 'ముందు రోజుది (ఉదా: భాను)', 'నిన్నటి సూర్యోదయ తిథి-నక్షత్రాలు'],
        ['ముద్రిత పంచాంగం (Coming Dawn)', 'గడియారపు రోజు (ఉదా: ఇందు)', 'రాబోయే సూర్యోదయ తిథి-నక్షత్రాలు'],
      ],
    },
  },
  {
    id: 'sandhya-windows',
    icon: '☀️',
    title: {
      te: '7. సంధ్యా కాలాలు & ప్రాయశ్చిత్తార్ఘ్యం',
      en: '7. Sandhya Windows & Prayaschitta Arghyam',
    },
    summary: {
      te: 'సమయానికి అర్ఘ్యం ఇవ్వడం ఉత్తమం; ఆలస్యమైతే నాల్గవ అర్ఘ్యమైన "ప్రాయశ్చిత్తార్ఘ్యం" ఇచ్చి సంధ్యను తప్పక పూర్తి చేయాలి.',
      en: 'Always perform Sandhya even if delayed — offer the 4th Prayaschitta Arghyam for any missed optimal window.',
    },
    points: [
      { te: 'ప్రాతః సంధ్య (తూర్పు ముఖం): సూర్యోదయానికి 48 నిమిషాల ముందు ఉత్తమ సమయం; సూర్యోదయం దాటితే ప్రాయశ్చిత్తార్ఘ్యం ఇచ్చి 3 అర్ఘ్యములు ఇవ్వాలి.', en: 'Pratah (Facing East): Uttama is 48 min before sunrise to sunrise. After sunrise, offer a Prayaschitta Arghyam first.' },
      { te: 'మాధ్యాహ్నిక సంధ్య (ఉత్తర/తూర్పు ముఖం): స్థానిక సూర్య మధ్యాహ్నానికి (Solar Noon) ±48 నిమిషాలు; 2 అర్ఘ్యములు ఇవ్వాలి.', en: 'Madhyahnika (Facing North/East): ±48 min around local Solar Noon (not always 12:00 PM clock time!); offer 2 Arghyams.' },
      { te: 'సాయం సంధ్య (పడమర ముఖం): సూర్యాస్తమయానికి 48 నిమిషాల ముందు ఉత్తమ సమయం; అస్తమయం దాటితే ప్రాయశ్చిత్తార్ఘ్యం ఇచ్చి 3 అర్ఘ్యములు ఇవ్వాలి.', en: 'Sayam (Facing West): Uttama is 48 min before sunset to sunset. After sunset, offer a Prayaschitta Arghyam first.' },
    ],
  },
];
