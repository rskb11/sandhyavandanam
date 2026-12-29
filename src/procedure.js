// Complete 20-step Krishna Yajurveda (Taittiriya) Telugu Smartha Sandhyavandanam procedure
// matching the attached K C Das Trust (Sandhya Vandana Abhyasana Sikshana Samiti) PDF
// plus authentic Madhyahnika and Sayam variations.

import { getStepArtha } from './meanings.js';

export const GOTRA_PRESETS = [
  { id: 'bharadwaja', label: 'భారద్వాజ (Bharadwaja)', gotraTe: 'భారద్వాజ', gotraEn: 'Bharadwaja', pravaraTe: 'ఆంగీరస బార్హస్పత్య భారద్వాజ త్రయార్షేయ', pravaraEn: 'Angirasa Barhaspatya Bharadwaja Trayarsheya' },
  { id: 'kashyapa', label: 'కాశ్యప (Kashyapa)', gotraTe: 'కాశ్యప', gotraEn: 'Kashyapa', pravaraTe: 'కాశ్యప ఆవత్సార నైధ్రువ త్రయార్షేయ', pravaraEn: 'Kashyapa Avatsara Naidhruva Trayarsheya' },
  { id: 'vasishtha', label: 'వశిష్ఠ (Vasishtha)', gotraTe: 'వశిష్ఠ', gotraEn: 'Vasishtha', pravaraTe: 'వాసిష్ఠ మైత్రావరుణ కౌండిన్య త్రయార్షేయ', pravaraEn: 'Vasishtha Maitravaruna Kaundinya Trayarsheya' },
  { id: 'kaundinya', label: 'కౌండిన్య (Kaundinya)', gotraTe: 'కౌండిన్య', gotraEn: 'Kaundinya', pravaraTe: 'వాసిష్ఠ మైత్రావరుణ కౌండిన్య త్రయార్షేయ', pravaraEn: 'Vasishtha Maitravaruna Kaundinya Trayarsheya' },
  { id: 'atreya', label: 'ఆత్రేయ (Atreya)', gotraTe: 'ఆత్రేయ', gotraEn: 'Atreya', pravaraTe: 'ఆత్రేయ ఆర్చనానస శ్యావాశ్వ త్రయార్షేయ', pravaraEn: 'Atreya Archananasa Shyavashva Trayarsheya' },
  { id: 'srivatsa', label: 'శ్రీవత్స (Srivatsa)', gotraTe: 'శ్రీవత్స', gotraEn: 'Srivatsa', pravaraTe: 'భార్గవ చ్యవన ఆప్నవాన ఔర్వ జామదగ్న్య పంచార్షేయ', pravaraEn: 'Bhargava Chyavana Apnavana Aurva Jamadagnya Pancharsheya' },
  { id: 'gautama', label: 'గౌతమ (Gautama)', gotraTe: 'గౌతమ', gotraEn: 'Gautama', pravaraTe: 'ఆంగీరస ఆయాస్య గౌతమ త్రయార్షేయ', pravaraEn: 'Angirasa Ayasya Gautama Trayarsheya' },
  { id: 'vishwamitra', label: 'విశ్వామిత్ర (Vishwamitra)', gotraTe: 'విశ్వామిత్ర', gotraEn: 'Vishwamitra', pravaraTe: 'వైశ్వామిత్ర అఘమర్షణ కౌశిక త్రయార్షేయ', pravaraEn: 'Vaishvamitra Aghamarshana Kaushika Trayarsheya' },
  { id: 'kaushika', label: 'కౌశిక (Kaushika)', gotraTe: 'కౌశిక', gotraEn: 'Kaushika', pravaraTe: 'వైశ్వామిత్ర అఘమర్షణ కౌశిక త్రయార్షేయ', pravaraEn: 'Vaishvamitra Aghamarshana Kaushika Trayarsheya' },
  { id: 'harita', label: 'హరిత (Harita)', gotraTe: 'హరిత', gotraEn: 'Harita', pravaraTe: 'ఆంగీరస అంబరీష యౌవనాశ్వ త్రయార్షేయ', pravaraEn: 'Angirasa Ambarisha Yauvanashva Trayarsheya' },
  { id: 'koundinyasa', label: 'గార్గ్య (Gargya)', gotraTe: 'గార్గ్య', gotraEn: 'Gargya', pravaraTe: 'ఆంగీరస బార్హస్పత్య భారద్వాజ శైన్య గార్గ్య పంచార్షేయ', pravaraEn: 'Angirasa Barhaspatya Bharadwaja Shainya Gargya Pancharsheya' },
  { id: 'mudgala', label: 'మౌద్గల్య (Maudgalya)', gotraTe: 'మౌద్గల్య', gotraEn: 'Maudgalya', pravaraTe: 'ఆంగీరస భార్మ్యశ్వ మౌద్గల్య త్రయార్షేయ', pravaraEn: 'Angirasa Bharmyashva Maudgalya Trayarsheya' },
];

export const SANDHYA_META = {
  pratah: {
    id: 'pratah',
    label: { te: 'ప్రాతః సంధ్య', en: 'Pratah (Morning)', sa: 'प्रातः सन्ध्या' },
    facing: { te: 'తూర్పు ముఖంగా కూర్చోవాలి', en: 'Face East (Purva)' },
    karmaPhrase: {
      te: 'మమ శ్రౌత స్మార్త నిత్యకర్మానుష్ఠాన యోగ్యతా ఫలసిద్ధ్యర్థం ప్రాతః సంధ్యాం ఉపాసిష్యే ॥',
      en: 'mama shrauta smartha nityakarmanushthana yogyata phalasiddhyartham pratah sandhyam upasishye ||',
      sa: 'मम श्रौत स्मार्त नित्यकर्मानुष्ठान योग्यता फलसिद्ध्यर्थं प्रातः सन्ध्याम् उपासिष्ये ॥',
    },
    laghuTitle: { te: 'ప్రాతః సంధ్యాంగ', en: 'pratah sandhyanga' },
    arghyaCount: { te: '3 అర్ఘ్యములు (తూర్పు ముఖంగా నిలబడి)', en: 'Offer 3 Arghyams standing facing East' },
    tarpanamDeities: [
      { te: '1. సంధ్యాం తర్పయామి', en: '1. Sandhyam tarpayami' },
      { te: '2. గాయత్రీం తర్పయామి', en: '2. Gayatrim tarpayami' },
      { te: '3. బ్రాహ్మీం తర్పయామి', en: '3. Brahmim tarpayami' },
      { te: '4. నిమృజీం తర్పయామి', en: '4. Nimrijim tarpayami' },
    ],
  },
  madhyahnika: {
    id: 'madhyahnika',
    label: { te: 'మాధ్యాహ్నిక', en: 'Madhyahnika (Noon)', sa: 'माध्याह्निक' },
    facing: { te: 'తూర్పు లేదా ఉత్తర ముఖంగా కూర్చోవాలి', en: 'Face East or North' },
    karmaPhrase: {
      te: 'మమ శ్రౌత స్మార్త నిత్యకర్మానుష్ఠాన యోగ్యతా ఫలసిద్ధ్యర్థం మాధ్యాహ్నికం కరిష్యే ॥',
      en: 'mama shrauta smartha nityakarmanushthana yogyata phalasiddhyartham madhyahnikam karishye ||',
      sa: 'मम श्रौत स्मार्त नित्यकर्मानुष्ठान योग्यता फलसिद्ध्यर्थं माध्याह्निकं करिष्ये ॥',
    },
    laghuTitle: { te: 'మాధ్యాహ్నికాంగ', en: 'madhyahnikanga' },
    arghyaCount: { te: '2 అర్ఘ్యములు (ఉత్తర/తూర్పు ముఖంగా నిలబడి)', en: 'Offer 2 Arghyams standing facing North/East' },
    tarpanamDeities: [
      { te: '1. సంధ్యాం తర్పయామి', en: '1. Sandhyam tarpayami' },
      { te: '2. సావిత్రీం తర్పయామి', en: '2. Savitrim tarpayami' },
      { te: '3. రౌద్రీం తర్పయామి', en: '3. Raudrim tarpayami' },
      { te: '4. నిమృజీం తర్పయామి', en: '4. Nimrijim tarpayami' },
    ],
  },
  sayam: {
    id: 'sayam',
    label: { te: 'సాయం సంధ్య', en: 'Sayam (Evening)', sa: 'सायं सन्ध्या' },
    facing: { te: 'పడమర ముఖంగా కూర్చోవాలి', en: 'Face West (Pashchima)' },
    karmaPhrase: {
      te: 'మమ శ్రౌత స్మార్త నిత్యకర్మానుష్ఠాన యోగ్యతా ఫలసిద్ధ్యర్థం సాయం సంధ్యాం ఉపాసిష్యే ॥',
      en: 'mama shrauta smartha nityakarmanushthana yogyata phalasiddhyartham sayam sandhyam upasishye ||',
      sa: 'मम श्रौत स्मार्त नित्यकर्मानुष्ठान योग्यता फलसिद्ध्यर्थं सायं सन्ध्याम् उपासिष्ये ॥',
    },
    laghuTitle: { te: 'సాయం సంధ్యాంగ', en: 'sayam sandhyanga' },
    arghyaCount: { te: '3 అర్ఘ్యములు (పడమర ముఖంగా నిలబడి)', en: 'Offer 3 Arghyams standing facing West' },
    tarpanamDeities: [
      { te: '1. సంధ్యాం తర్పయామి', en: '1. Sandhyam tarpayami' },
      { te: '2. సరస్వతీం తర్పయామి', en: '2. Sarasvatim tarpayami' },
      { te: '3. వైష్ణవీం తర్పయామి', en: '3. Vaishnavim tarpayami' },
      { te: '4. నిమృజీం తర్పయామి', en: '4. Nimrijim tarpayami' },
    ],
  },
};

/**
 * Build the complete live Sankalpam recitation object (matching K C Das Trust PDF Step 4).
 */
export function buildLiveSankalpam(panchangam, desha, sandhyaId, profile = {}, options = {}) {
  const sm = SANDHYA_META[sandhyaId] || SANDHYA_META.pratah;
  const gotraTe = (profile.gotraTe || '').trim() || '_____';
  const gotraEn = (profile.gotraEn || profile.gotraTe || '').trim() || '_____';
  const nameTe = (profile.nameTe || profile.name || '').trim() || '_____';
  const nameEn = (profile.nameEn || profile.name || '').trim() || '_____';
  const includeNakshatraName = !!options.includeNakshatraName;

  const vasaraFullTe = `${panchangam.vasara.vedic.te} (${panchangam.vasara.common.te}) వాసరే`;
  const vasaraFullEn = `${panchangam.vasara.vedic.en} (${panchangam.vasara.common.en}) vasare`;
  const vasaraFullSa = `${panchangam.vasara.vedic.sa}वासरे`;

  const nakTe = includeNakshatraName ? `${panchangam.nakshatra.te} నక్షత్రే` : 'శుభనక్షత్రే';
  const nakEn = includeNakshatraName ? `${panchangam.nakshatra.en} nakshatre` : 'shubha nakshatre';
  const nakSa = includeNakshatraName ? `${panchangam.nakshatra.sa} नक्षत्रे` : 'शुभनक्षत्रे';

  const yogaTe = includeNakshatraName ? `${panchangam.yoga.te} యోగే` : 'శుభయోగే';
  const yogaEn = includeNakshatraName ? `${panchangam.yoga.en} yoge` : 'shubha yoge';
  const yogaSa = includeNakshatraName ? `${panchangam.yoga.sa} योगे` : 'शुभयोगे';

  const karanaTe = includeNakshatraName ? `${panchangam.karana.te} కరణే` : 'శుభకరణే';
  const karanaEn = includeNakshatraName ? `${panchangam.karana.en} karane` : 'shubha karane';
  const karanaSa = includeNakshatraName ? `${panchangam.karana.sa} करणे` : 'शुभकरणे';

  const segments = [
    {
      role: 'opening',
      te: 'మమ ఉపాత్త, సమస్త దురితక్షయ ద్వారా, శ్రీపరమేశ్వర ముద్దిశ్య, శ్రీపరమేశ్వర ప్రీత్యర్థం, శుభే, శోభనే ముహూర్తే, శ్రీమహావిష్ణోరాజ్ఞయా, ప్రవర్తమానస్య, ఆద్యబ్రహ్మణః, ద్వితీయపరార్ధే, శ్రీశ్వేతవరాహకల్పే, వైవస్వత మన్వంతరే, కలియుగే, ప్రథమపాదే,',
      en: 'mama upatta, samasta duritakshaya dvara, sri parameshvara muddishya, sri parameshvara prityartham, shubhe, shobhane muhurte, sri mahavishnorajnaya, pravartamanasya, adya brahmanah, dvitiya parardhe, sri shvetavarahakalpe, vaivasvata manvantare, kaliyuge, prathamapade,',
      sa: 'मम उपात्त, समस्त दुरितक्षय द्वारा, श्रीपरमेश्वर मुद्दिश्य, श्रीपरमेश्वर प्रीत्यर्थं, शुभे, शोभने मुहूर्ते, श्रीमहाविष्णोराज्ञया, प्रवर्तमानस्य, आद्यब्रह्मणः, द्वितीयपरार्धे, श्रीश्वेतवराहकल्पे, वैवस्वत मन्वन्तरे, कलियुगे, प्रथमपादे,',
    },
    {
      role: 'desha',
      te: `${desha.fullText.te},`,
      en: `${desha.fullText.en},`,
      sa: `${desha.fullText.sa},`,
    },
    {
      role: 'witness',
      te: 'సమస్త దేవతా గోబ్రాహ్మణ హరిహర గురుచరణ సన్నిధౌ, అస్మిన్, వర్తమాన, వ్యావహారిక, చాంద్రమానేన,',
      en: 'samasta devata gobrahmana harihara gurucharana sannidhau, asmin, vartamana, vyavaharika, chandramanena,',
      sa: 'समस्त देवता गोब्राह्मण हरिहर गुरुचरण सन्निधौ, अस्मिन्, वर्तमान, व्यावहारिक, चान्द्रमानेन,',
    },
    {
      role: 'kala',
      te: `స్వస్తిశ్రీ ${panchangam.samvatsara.te} నామ సంవత్సరే, ${panchangam.ayana.te}, ${panchangam.ritu.te} ఋతౌ, ${panchangam.masa.te} మాసే, ${panchangam.paksha.te} పక్షే, ${panchangam.tithi.loc.te} తిథౌ, వాసరః వాసరస్తు ${vasaraFullTe}, శుభవాసరే, ${nakTe}, ${yogaTe}, ${karanaTe}, ఏవం గుణ, విశేషణ, విశిష్టాయాం, శుభతిథౌ,`,
      en: `svasti sri ${panchangam.samvatsara.en} nama samvatsare, ${panchangam.ayana.en}, ${panchangam.ritu.en} ritau, ${panchangam.masa.en} mase, ${panchangam.paksha.en} pakshe, ${panchangam.tithi.loc.en} tithau, vasarah vasarastu ${vasaraFullEn}, shubha vasare, ${nakEn}, ${yogaEn}, ${karanaEn}, evam guna, visheshana, vishishtayam, shubha tithau,`,
      sa: `स्वस्तिश्री ${panchangam.samvatsara.sa} नाम संवत्सरे, ${panchangam.ayana.sa}, ${panchangam.ritu.sa} ऋतौ, ${panchangam.masa.sa} मासे, ${panchangam.paksha.sa} पक्षे, ${panchangam.tithi.loc.sa} तिथौ, वासरः वासरस्तु ${vasaraFullSa}, शुभवासरे, ${nakSa}, ${yogaSa}, ${karanaSa}, एवं गुण, विशेषण, विशिष्टायां, शुभतिथौ,`,
    },
    {
      role: 'karta',
      te: `శ్రీమాన్ ${gotraTe} గోత్రోద్భవస్య ${nameTe} నామధేయోఽహం`,
      en: `sriman ${gotraEn} gotrodbhavasya ${nameEn} namadheyoham`,
      sa: `श्रीमान् ${gotraTe} गोत्रोद्भवस्य ${nameTe} नामधेयोऽहम्`,
    },
    {
      role: 'karma',
      te: sm.karmaPhrase.te,
      en: sm.karmaPhrase.en,
      sa: sm.karmaPhrase.sa,
    },
  ];

  return {
    segments,
    plain: {
      te: segments.map((s) => s.te).join(' '),
      en: segments.map((s) => s.en).join(' '),
      sa: segments.map((s) => s.sa).join(' '),
    },
  };
}

/**
 * Return all 20 steps for the selected Sandhya (`pratah` | `madhyahnika` | `sayam`).
 */
export function getProcedureSteps(sandhyaId, liveSankalpam, panchangam, profile = {}) {
  const sm = SANDHYA_META[sandhyaId] || SANDHYA_META.pratah;
  const gotraTe = (profile.gotraTe || '').trim() || '________';
  const gotraEn = (profile.gotraEn || profile.gotraTe || '').trim() || '________';
  const pravaraTe = (profile.pravaraTe || '').trim() || '________';
  const pravaraEn = (profile.pravaraEn || '').trim() || '________';
  const sutraTe = (profile.sutraTe || 'ఆపస్తంబ').trim();
  const sutraEn = (profile.sutraEn || 'Apastamba').trim();
  const nameTe = (profile.nameTe || profile.name || '').trim() || '________';
  const nameEn = (profile.nameEn || profile.name || '').trim() || '________';
  const needsPrayaschitta = panchangam?.windows?.[sandhyaId]?.needsPrayaschitta;

  const mantrachamanam =
    sandhyaId === 'madhyahnika'
      ? {
          cueTe: '(హస్తేన జలంగృహీత్వా — కుడిచేతిలోకి నీరు తీసుకొని మంత్రం చెప్పిన తర్వాత తాగవలెను)',
          cueEn: 'Take a spoon of water in your right palm, recite, and sip at Svaha.',
          te: `ఆపః పునంతు పృథివీం పృథివీ పూతా పునాతు మామ్ ।\nపునంతు బ్రహ్మణస్పతిర్బ్రహ్మపూతా పునాతు మామ్ ॥\nయదుచ్ఛిష్టమభోజ్యం యద్వా దుశ్చరితం మమ ।\nసర్వం పునంతు మామాపోఽసతాం చ ప్రతిగ్రహగ్ం స్వాహా ॥`,
          en: `apah punantu prithivim prithivi puta punatu mam |\npunantu brahmanaspatir-brahmaputa punatu mam ||\nyaduchchhishtam-abhojyam yadva dushcharitam mama |\nsarvam punantu mamapo'satam cha pratigrahagm svaha ||`,
        }
      : sandhyaId === 'sayam'
      ? {
          cueTe: '(హస్తేన జలంగృహీత్వా — కుడిచేతిలోకి నీరు తీసుకొని మంత్రం చెప్పిన తర్వాత తాగవలెను)',
          cueEn: 'Take a spoon of water in your right palm, recite, and sip at Svaha.',
          te: `అగ్నిశ్చ మా మన్యుశ్చ మన్యుపతయశ్చ మన్యుకృతేభ్యః పాపేభ్యో రక్షంతామ్ ।\nయదహ్నా పాపమకార్షం మనసా వాచా హస్తాభ్యామ్ ।\nపద్భ్యాముదరేణ శిశ్నా అహస్తదవలుంపతు ।\nయత్కించ దురితం మయి ఇదమహం మామమృతయోనౌ సత్యే జ్యోతిషి జుహోమి స్వాహా ॥`,
          en: `agnishcha ma manyushcha manyupatayashcha manyukritebhyah papebhyo rakshantam |\nyadahna papamakarsham manasa vacha hastabhyam |\npadbhyam-udarena shishna ahastad-avalumpatu |\nyatkincha duritam mayi idamaham mam-amritayonau satye jyotishi juhomi svaha ||`,
        }
      : {
          cueTe: '(హస్తేన జలంగృహీత్వా — కుడిచేతిలోకి నీరు తీసుకొని మంత్రం చెప్పిన తర్వాత తాగవలెను)',
          cueEn: 'Take a spoon of water in your right palm, recite, and sip at Svaha.',
          te: `ఓం సూర్యశ్చ మా మన్యుశ్చ మన్యుపతయశ్చ మన్యుకృతేభ్యః పాపేభ్యో రక్షంతామ్ ।\nయద్రాత్రియా పాపమకార్షం మనసా వాచా హస్తాభ్యామ్ ।\nపద్భ్యా ముదరేణ శిశ్నా రాత్రిస్తదవలుంపతు ।\nయత్కించ దురితం మయి ఇదమహం మామమృతయోనౌ సూర్యే జ్యోతిషి జుహోమి స్వాహా ॥`,
          en: `om suryashcha ma manyushcha manyupatayashcha manyukritebhyah papebhyo rakshantam |\nyadratriya papamakarsham manasa vacha hastabhyam |\npadbhya mudarena shishna ratristad-avalumpatu |\nyatkincha duritam mayi idamaham mam-amritayonau surye jyotishi juhomi svaha ||`,
        };

  const upasthanam =
    sandhyaId === 'madhyahnika'
      ? {
          titleTe: '17. సూర్యోపస్థానము (మాధ్యాహ్నికం)',
          titleEn: '17. Suryopasthanam (Midday — Asatyena)',
          cueTe: '(తూర్పు/ఉత్తర ముఖంగా నిలబడి)',
          cueEn: 'Stand facing the Sun (East/South-East/North per tradition).',
          te: `మమ ఉపాత్త సమస్త దురితక్షయ ద్వారా శ్రీపరమేశ్వర ముద్దిశ్య శ్రీపరమేశ్వర ప్రీత్యర్థం మాధ్యాహ్నికాంగ సూర్యోపస్థానం కరిష్యే ॥\n\nఆసత్యేన రజసా వర్తమానో నివేశయన్నమృతం మర్త్యం చ ।\nహిరణ్యయేన సవితా రథేనా దేవో యాతి భువనా విపశ్యన్ ॥\nఉద్వయం తమసస్పరి పశ్యంతో జ్యోతిరుత్తరమ్ ।\nదేవం దేవత్రా సూర్యమగన్మ జ్యోతిరుత్తమమ్ ॥\nఉదుత్యం జాతవేదసం దేవం వహంతి కేతవః । దృశే విశ్వాయ సూర్యమ్ ॥\nచిత్రం దేవానాముదగాదనీకం చక్షుర్మిత్రస్య వరుణస్యాగ్నేః ।\nఆప్రా ద్యావాపృథివీ అంతరిక్షగ్ం సూర్య ఆత్మా జగతస్తస్థుషశ్చ ॥`,
          en: `asatyena rajasa vartamano niveshayannamritam martyam cha |\nhiranyayena savita rathena devo yati bhuvana vipashyan ||\nudvayam tamasaspari pashyanto jyotiruttaram |\ndevam devatra suryamaganma jyotiruttamam ||\nudutyam jatavedasam devam vahanti ketavah | drishe vishvaya suryam ||`,
        }
      : sandhyaId === 'sayam'
      ? {
          titleTe: '17. వరుణోపస్థానము (సాయంకాలం)',
          titleEn: '17. Varunopasthanam (Evening — Imam Me Varuna)',
          cueTe: '(పడమర ముఖంగా నిలబడి)',
          cueEn: 'Stand facing West.',
          te: `మమ ఉపాత్త సమస్త దురితక్షయ ద్వారా శ్రీపరమేశ్వర ముద్దిశ్య శ్రీపరమేశ్వర ప్రీత్యర్థం సాయం సంధ్యాంగ వరుణోపస్థానం కరిష్యే ॥\n\nఓం ఇమం మే వరుణ శ్రుధీ హవమద్యా చ మృడయ । త్వామవస్యురాచకే ॥\nతత్త్వా యామి బ్రహ్మణా వందమానస్తదాశాస్తే యజమానో హవిర్భిః ।\nఅహేడమానో వరుణేహ బోధ్యురుశగ్ంస మా న ఆయుః ప్రమోషీః ॥\nయచ్చిద్ధి తే విశో యథా ప్ర దేవ వరుణ వ్రతమ్ । మినీమసి ద్యవిద్యవి ॥\nయత్కించేదం వరుణ దైవ్యే జనేఽభిద్రోహం మనుష్యాశ్చరామసి ।\nఅచిత్తీ యత్తవ ధర్మా యుయోపిమ మా నస్తస్మాదేనసో దేవ రీరిషః ॥\nకితవాసో యద్రిరిపుర్న దీవి యద్వా ఘా సత్యముత యన్న విద్మ ।\nసర్వా తా విష్య శిథిరేవ దేవాథా తే స్యామ వరుణ ప్రియాసః ॥`,
          en: `om imam me varuna shrudhi havamadya cha mridaya | tvamavasyurachake ||\ntattva yami brahmana vandamanas-tadashaste yajamano havirbhih |\nahedamano varuneha bodhyurushagmsa ma na ayuh pramoshih ||\nyachchhiddhi te visho yatha pra deva varuna vratam | minimasi dyavidyavi ||`,
        }
      : {
          titleTe: '17. సూర్యోపస్థానము (మిత్రోపస్థానం)',
          titleEn: '17. Suryopasthanam (Morning — Mitrasya)',
          cueTe: '(తూర్పు ముఖంగా నిలబడవలెను)',
          cueEn: 'Stand facing East.',
          te: `మమ ఉపాత్త సమస్త దురితక్షయ ద్వారా శ్రీపరమేశ్వర ముద్దిశ్య శ్రీపరమేశ్వర ప్రీత్యర్థం ప్రాతః సంధ్యాంగ సూర్యోపస్థానం కరిష్యే ॥ (పళ్ళెంలో నీళ్ళు వదిలిపెట్టాలి)\n\nమిత్రస్య చర్షణీధృత శ్రవో దేవస్య సానసిమ్ । సత్యం చిత్రశ్రవస్తమమ్ ।\nమిత్రో జనాన్ యాతయతి ప్రజానన్మిత్రో దాధార పృథివీ ముతద్యామ్ ।\nమిత్రః కృష్టీ రనిమిషాఽభిచష్టే సత్యాయ హవ్యం ఘృతవద్విధేమ ।\nప్రసమిత్ర మర్తో అస్తు ప్రయస్వాన్ యస్త ఆదిత్య శిక్షతి వ్రతేన ।\nన హన్యతే న జీయతే త్వోతో నైన మగ్ంహో అశ్నోత్యంతితో న దూరాత్ ॥`,
          en: `mitrasya charshanidhrita shravo devasya sanasim | satyam chitrashravastamam |\nmitro janan yatayati prajanan mitro dadhara prithivim utadyam |\nmitrah krishti ranimishabhichashte satyaya havyam ghritavadvidhema |\nprasamitra marto astu prayasvan yasta aditya shikshati vratena |\nna hanyate na jiyate tvoto naina magmho ashnotyantito na durat ||`,
        };

  return [
    {
      num: 0,
      titleTe: 'ధ్యానమ్ (ప్రారంభం)',
      titleEn: 'Dhyanam (Opening Invocation)',
      cueTe: `(${sm.facing.te})`,
      cueEn: sm.facing.en,
      te: `ముక్తా విద్రుమ హేమనీలధవళ చ్ఛాయై ర్ముఖైస్త్రీక్షణైః\nయుక్తాం ఇన్దునిబద్ధరత్నమకుటాం తత్త్వార్థ వర్ణాత్మికామ్ ।\nగాయత్రీం వరదాభయాంకుశకశాశ్శుభ్రం కపాలం గదాం\nశంఖం చక్రమథారవిందయుగళం హస్తైః వహంతీం భజే ॥\n\nగురుర్బ్రహ్మా గురుర్విష్ణుః గురుర్దేవో మహేశ్వరః ।\nగురుసాక్షాత్ పరబ్రహ్మ తస్మై శ్రీగురవే నమః ॥\n\nఓం   ఓం   ఓం`,
      en: `mukta vidruma hema-nila-dhavala chhayair mukhaistrikshanaih\nyuktam indunibaddha-ratnamakutam tattvartha varnatmikam |\ngayatrim varadabhayankusha-kashashshubhram kapalam gadam\nshankham chakramatharavinda-yugalam hastaih vahantim bhaje ||\n\ngururbrahma gururvishnuh gururdevo maheshvarah |\ngurusakshat parabrahma tasmai srigurave namah ||`,
    },
    {
      num: 1,
      titleTe: '1. శరీర శుద్ధి',
      titleEn: '1. Sharira Shuddhi (Purification)',
      cueTe: '(కొద్దిగా నీరు తనపై చల్లుకొనుచూ)',
      cueEn: 'Sprinkle water gently over yourself.',
      te: `అపవిత్రః పవిత్రో వా సర్వావస్థాం గతోఽపి వా । యః స్మరేత్ పుండరీకాక్షం స బాహ్యాభ్యంతరశ్శుచిః ॥\nపుండరీకాక్ష ! పుండరీకాక్ష !! పుండరీకాక్ష !!!`,
      en: `apavitrah pavitro va sarvavastham gato'pi va | yah smaret pundarikaksham sa bahyabhyantarashshuchih ||\npundarikaksha ! pundarikaksha !! pundarikaksha !!!`,
    },
    {
      num: 2,
      titleTe: '2. పురాణాచమనము & స్మృత్యాచమనము',
      titleEn: '2. Puranachamanam & Smrityachamanam',
      cueTe: '(మొదటి 3 నామాలతో 3 సార్లు నీరు త్రాగి, మిగిలిన నామాలతో సూచించిన భాగాలను తాకవలెను)',
      cueEn: 'Sip water 3 times with Keshava, Narayana, Madhava; wash hands on Govinda; touch organs as instructed.',
      te: `ఆచమ్య: ఓం కేశవాయ స్వాహా । ఓం నారాయణాయ స్వాహా । ఓం మాధవాయ స్వాహా ।\nఓం గోవిందాయ నమః (చేయి కడుక్కోవాలి)\nఓం విష్ణవే నమః (ఎడమ అరచేయి పైన కుడి అరచేయి)\nఓం మధుసూదనాయ నమః (కుడి అరచేయి పైన ఎడమ అరచేయి)\nఓం త్రివిక్రమాయ నమః (పై పెదవి కుడి నుంచి ఎడమకి)\nఓం వామనాయ నమః (క్రింది పెదవి ఎడమ నుంచి కుడికి)\nఓం శ్రీధరాయ నమః (ఎడమ అరచేయి పైన కుడి అరచేయి)\nఓం హృషీకేశాయ నమః (కుడి అరచేయి పైన ఎడమ అరచేయి)\nఓం పద్మనాభాయ నమః (పాదముల మీద నీరు జల్లినట్లుగా)\nఓం దామోదరాయ నమః (తలపై నీరు జల్లినట్లుగా)\nఓం సంకర్షణాయ నమః (గడ్డమును తాకవలెను)\nఓం వాసుదేవాయ నమః (కుడి నాసికను బొటన-చూపుడు వేళ్లతో)\nఓం ప్రద్యుమ్నాయ నమః (ఎడమ నాసికను బొటన-చూపుడు వేళ్లతో)\nఓం అనిరుద్ధాయ నమః (కుడి కన్ను బొటన-ఉంగరం వేళ్లతో)\nఓం పురుషోత్తమాయ నమః (ఎడమ కన్ను బొటన-ఉంగరం వేళ్లతో)\nఓం అధోక్షజాయ నమః (కుడి చెవి బొటన-ఉంగరం/చిటికెన వేళ్లతో)\nఓం నారసింహాయ నమః (ఎడమ చెవి బొటన-ఉంగరం/చిటికెన వేళ్లతో)\nఓం అచ్యుతాయ నమః (నాభి)  ఓం జనార్దనాయ నమః (హృదయం)\nఓం ఉపేంద్రాయ నమః (శిరస్సు)\nఓం హరయే నమః (కుడి భుజం)  ఓం శ్రీకృష్ణాయ నమః (ఎడమ భుజం)\nశ్రీకృష్ణ పరబ్రహ్మణే నమో నమః (చేయి కడిగి నమస్కరించాలి)`,
      en: `Om Keshavaya svaha | Om Narayanaya svaha | Om Madhavaya svaha |\nOm Govindaya namah | Om Vishnave namah | Om Madhusudanaya namah |\nOm Trivikramaya namah | Om Vamanaya namah | Om Sridharaya namah |\nOm Hrishikeshaya namah | Om Padmanabhaya namah | Om Damodaraya namah |\nOm Sankarshanaya namah | Om Vasudevaya namah | Om Pradyumnaya namah |\nOm Aniruddhaya namah | Om Purushottamaya namah | Om Adhokshajaya namah |\nOm Narasimhaya namah | Om Achyutaya namah | Om Janardanaya namah |\nOm Upendraya namah | Om Haraye namah | Om Srikrishnaya namah |\nSrikrishna Parabrahmane namo namah`,
    },
    {
      num: 3,
      titleTe: '3. భూతోచ్చాటన',
      titleEn: '3. Bhutochchatana',
      cueTe: '(కుడిచేతిలో నీళ్ళు తీసుకొని క్రింది మంత్రము చెప్పిన తర్వాత ఆ నీటిని వాసన చూసి ఎడమవైపుకు వదిలేయాలి)',
      cueEn: 'Hold water in right palm, recite, smell gently, and discard to your left.',
      te: `ఉత్తిష్ఠంతు భూతపిశాచాః యే తే భూమిభారకాః ।\nఏతేషామవిరోధేన బ్రహ్మకర్మ సమారభే ॥`,
      en: `uttishthantu bhutapishachah ye te bhumibharakah |\netesham-avirodhena brahmakarma samarabhe ||`,
    },
    {
      num: 4,
      titleTe: '4. దేశకాల సంకీర్తన పూర్వక సంకల్పము',
      titleEn: '4. Live Desha-Kala Sankalpam',
      isLiveSankalpam: true,
      cueTe: '(కుడి చేతిని ఎడమ అరచేతిలో ఉంచి కుడి తొడపై పెట్టి చదవాలి; పూర్తయిన తర్వాత నీరు వదిలిపెట్టాలి)',
      cueEn: 'Live-generated for your chosen location, local sunrise, date, Gotra, and active Sandhya. Release water in plate after reciting.',
      te: liveSankalpam?.plain?.te || '',
      en: liveSankalpam?.plain?.en || '',
    },
    {
      num: 5,
      titleTe: '5. మార్జనము (ఆపో హి ష్ఠా)',
      titleEn: '5. Marjanam (Sprinkling)',
      cueTe: '(ఈ మంత్రమునందలి ఒక్కొక్క వాక్యం చివర ఒకసారి చొప్పున మొత్తం 9 సార్లు నీళ్ళు తలపై జల్లుకోవాలి; 8వ వాక్యానికి పాదాల వద్ద)',
      cueEn: 'Sprinkle water on head at each of the 9 padas (8th at feet, 9th back on head per Taittiriya tradition).',
      te: `ఓం ఆపో హి ష్ఠా మయోభువః । తా న ఊర్జే దధాతన । మహే రణాయ చక్షసే ।\nయో వః శివతమో రసః । తస్య భాజయతేహ నః । ఉశతీరివ మాతరః ।\nతస్మా అరంగమామ వః । యస్య క్షయాయ జిన్వథ । ఆపో జనయథా చ నః ॥`,
      en: `om apo hi shtha mayobhuvah | ta na urje dadhatana | mahe ranaya chakshase |\nyo vah shivatamo rasah | tasya bhajayateha nah | ushatiriva matarah |\ntasma arangamama vah | yasya kshayaya jinvatha | apo janayatha cha nah ||`,
    },
    {
      num: 6,
      titleTe: `6. మంత్రాచమనము (${sm.label.te})`,
      titleEn: `6. Mantrachamanam (${sm.label.en})`,
      cueTe: mantrachamanam.cueTe,
      cueEn: mantrachamanam.cueEn,
      te: mantrachamanam.te,
      en: mantrachamanam.en,
    },
    {
      num: 7,
      titleTe: '7. పునర్మార్జనము',
      titleEn: '7. Punarmarjanam (Dadhikravnno & Hiranyavarna)',
      cueTe: '(ఉద్ధరిణిలో నీరు తీసుకొని ' + '“। / ॥” ఉన్న చోట నీళ్ళు జల్లుకోవాలి)',
      cueEn: 'Sprinkle water at every danda mark (| and ||). Distinct Taittiriya Dadhikravnno mantra.',
      te: `దధిక్రావ్ణో అకారిషమ్ । జిష్ణో రశ్వస్య వాజినః । సురభి నో ముఖా కరత్ప్రణ ఆయూగ్ంషి తారిషత్ ॥\n\nఓం ఆపో హి ష్ఠా మయోభువః । తా న ఊర్జే దధాతన । మహే రణాయ చక్షసే ।\nయో వః శివతమో రసః । తస్య భాజయతేహ నః । ఉశతీరివ మాతరః ।\nతస్మా అరంగమామ వః । యస్య క్షయాయ జిన్వథ । ఆపో జనయథా చ నః ॥\n\nహిరణ్యవర్ణాః శుచయః పావకా యాసు జాతః కశ్యపో యాస్వింద్రః ।\nఅగ్నిం యా గర్భం దధిరే విరూపాస్తా న ఆపశ్శగ్ం స్యోనా భవంతు ॥\nయాసాగ్ం రాజా వరుణో యాతి మధ్యే సత్యానృతే అవపశ్యన్ జనానామ్ ।\nమధుశ్చుతః శుచయో యాః పావకాస్తా న ఆపశ్శగ్ం స్యోనా భవంతు ॥\nయాసాం దేవా దివి కృణ్వంతి భక్షం యా అంతరిక్షే బహుధా భవంతి ।\nయాః పృథివీం పయసోందంతి శుక్రాస్తా న ఆపశ్శగ్ం స్యోనా భవంతు ॥\nశివేన మా చక్షుషా పశ్యతాపః శివయా తనువోపస్పృశత త్వచం మే ।\nసర్వాగ్ం అగ్నీగ్ం రప్సుషదో హువేవో మయి వర్చో బలమోజో నిధత్త ॥`,
      en: `dadhikravnno akarisham | jishno rashvasya vajinah | surabhi no mukha karatprana ayugmshi tarishat ||\n\nom apo hi shtha mayobhuvah... (repeat 9 padas)\n\nhiranyavarnah shuchayah pavaka yasu jatah kashyapo yasvindrah |\nagnim ya garbham dadhire virupasta na apashshagm syona bhavantu ||\nyasagm raja varuno yati madhye satyanrite avapashyan jananam |\nmadhushchutah shuchayo yah pavakasta na apashshagm syona bhavantu ||\nyasam deva divi krinvanti bhaksham ya antarikshe bahudha bhavanti |\nyah prithivim payasondanti shukrasta na apashshagm syona bhavantu ||\nshivena ma chakshusha pashyatapah shivaya tanuvopasprishata tvacham me |\nsarvagm agnigm rapsushado huvevo mayi varcho balamojo nidhatta ||`,
    },
    {
      num: 8,
      titleTe: '8. పాప పురుష విమోచనము',
      titleEn: '8. Papa Purusha Vimochanam',
      cueTe: '(కుడిచేతిలోకి నీరు తీసుకొని మంత్రము చెప్పిన తర్వాత ఎడమ నాసిక నుంచి శ్వాస ఆ నీటిలో వదిలి, ఆ నీరు ఎడమ పక్కకు వెనక్కి చూడకుండా వేయాలి)',
      cueEn: 'Hold water in right palm, recite, exhale through left nostril onto the water, and discard to the left without looking back.',
      te: `ద్రుపదాదివ ముంచతు । ద్రుపదా దివేన్ముముచానః । స్విన్నః స్నాత్వీ మలాదివ ।\nపూతం పవిత్రేణే వాజ్యమ్ । ఆపశ్శుంధంతు మైనసః ॥`,
      en: `drupadadiva munchatu | drupada divenmumuchanah | svinnah snatvi maladiva |\nputam pavitrene vajyam | apashshundhantu mainasah ||`,
    },
    {
      num: 9,
      titleTe: '9. అర్ఘ్య ప్రదానము',
      titleEn: '9. Arghya Pradanam',
      highlightPrayaschitta: !!needsPrayaschitta,
      cueTe: `(${sm.arghyaCount.te})${needsPrayaschitta ? ' — ⚠️ ముఖ్య సమయం దాటినందున ప్రాయశ్చిత్తార్ఘ్యం ముందుగా ఇవ్వాలి!' : ''}`,
      cueEn: `${sm.arghyaCount.en}.${needsPrayaschitta ? ' Past optimal window: offer the 4th Prayaschitta Arghyam below first!' : ''}`,
      te: `మమ ఉపాత్త సమస్త దురితక్షయ ద్వారా శ్రీపరమేశ్వర ముద్దిశ్య శ్రీపరమేశ్వర ప్రీత్యర్థం ।\n${sm.laghuTitle.te} అర్ఘ్యత్రయ ప్రదానం కరిష్యే ॥ (పళ్ళెంలో నీళ్ళు వదలాలి)\n\nఓం భూర్భువస్సువః । తత్సవితుర్వరేణ్యం భర్గో దేవస్య ధీమహి । ధియో యో నః ప్రచోదయాత్ ॥\n\n— ముఖ్యకాలాతిక్రమణ ప్రాయశ్చిత్తార్ఘ్యము (సమయం దాటినప్పుడు) —\nమమ ఉపాత్త సమస్త దురితక్షయ ద్వారా శ్రీపరమేశ్వర ముద్దిశ్య శ్రీపరమేశ్వర ప్రీత్యర్థం ముఖ్యకాలాతిక్రమణ దోషపరిహారార్థం ప్రాయశ్చిత్తార్ఘ్య పూర్వక ${sm.laghuTitle.te} అర్ఘ్య ప్రదానం కరిష్యే ॥\n\nఓం భూః । ఓం భువః । ఓగ్ం సువః । ఓం మహః । ఓం జనః । ఓం తపః । ఓగ్ం సత్యం ।\nఓం తత్సవితుర్వరేణ్యం భర్గో దేవస్య ధీమహి । ధియో యో నః ప్రచోదయాత్ ।\nఓమాపో జ్యోతీ రసోఽమృతం బ్రహ్మ భూర్భువస్సువరోమ్ ॥`,
      en: `om bhurbhuvassuvah | tatsaviturvarenyam bhargo devasya dhimahi | dhiyo yo nah prachodayat ||\n\n— Prayaschitta Arghyam (if optimal time has passed) —\nom bhuh | om bhuvah | ogm suvah | om mahah | om janah | om tapah | ogm satyam |\nom tatsaviturvarenyam bhargo devasya dhimahi | dhiyo yo nah prachodayat |\nomapo jyoti raso'mritam brahma bhurbhuvassuvarom ||`,
    },
    {
      num: 10,
      titleTe: '10. ఆత్మ ప్రదక్షిణము — పరిషేచనము',
      titleEn: '10. Atma Pradakshinam',
      cueTe: '(నిలబడి కుడి చేతిలో నీళ్ళు తీసుకొని ప్రదక్షిణ చేస్తూ నీళ్ళు చుట్టూ విడువవలెను; తర్వాత కూర్చోవాలి)',
      cueEn: 'Turn clockwise once sprinkling water around yourself, then sit down.',
      te: `ఉద్యన్తమస్తం యన్త మాదిత్య మభిధ్యాయన్ కుర్వన్ బ్రాహ్మణో విద్వాన్ సకలం\nభద్రమశ్నుతే అసావాదిత్యో బ్రహ్మ బ్రహ్మైతి బ్రహ్మైవసన్ బ్రహ్మాప్యేతి యఏవం వేద ॥\nఅసావాదిత్యో బ్రహ్మ ॥`,
      en: `udyantam-astam yanta maditya mabhidhyayan kurvan brahmano vidvan sakalam\nbhadramashnute asavadityo brahma brahmaiti brahmaivasan brahmapyeti ya evam veda ||\nasavadityo brahma ||`,
    },
    {
      num: 11,
      titleTe: '11. తర్పణము',
      titleEn: '11. Tarpanam',
      cueTe: '(కూర్చోని కుడిచేతిలో జలం తీసుకొని వేళ్ల కొసల ద్వారా “తర్పయామి” అని పళ్ళెంలో వదలాలి)',
      cueEn: 'Seated, pour water off fingertips (Deva Tirtha) into plate for each deity below.',
      te: `మమ ఉపాత్త సమస్త దురితక్షయ ద్వారా శ్రీపరమేశ్వర ముద్దిశ్య శ్రీపరమేశ్వర ప్రీత్యర్థం ।\n${sm.laghuTitle.te} తర్పణం కరిష్యే ॥ (పళ్ళెంలో నీళ్ళు వదలాలి)\n\n${sm.tarpanamDeities.map((d) => d.te).join('\n')}`,
      en: `${sm.tarpanamDeities.map((d) => d.en).join('\n')}`,
    },
    {
      num: 12,
      titleTe: '12. గాయత్రీ ఆవాహనము & శ్రౌతాచమనము',
      titleEn: '12. Gayatri Avahanam & Shrautachamanam',
      cueTe: '(కూర్చోని చేతులు జోడించి గాయత్రీ దేవిని ఆవాహన చేసి, ఆచమనం చేయవలెను)',
      cueEn: 'Invoke Goddess Gayatri, touch corresponding parts, then perform Shrautachamanam.',
      te: `ఓ మిత్యేకాక్షరం బ్రహ్మ । అగ్నిర్దేవతా । బ్రహ్మ ఇత్యార్షమ్ । గాయత్రం ఛందం । పరమాత్మం సరూపమ్ । సాయుజ్యం వినియోగమ్ ॥\nఆయాతు వరదా దేవీ అక్షరం బ్రహ్మ సమ్మితమ్ । గాయత్రీం ఛందసాం మాతేదం బ్రహ్మ జుషస్వమే ।\nయదహ్నాత్ కురుతే పాపం తదహ్నాత్ ప్రతి ముచ్యతే । యద్రాత్రియాత్ కురుతే పాపం తద్రాత్రియాత్ ప్రతిముచ్యతే ।\nసర్వవర్ణే మహాదేవి సంధ్యా విద్యే సరస్వతి ॥\nఓజోఽసి సహోఽసి బలమసి భ్రాజోఽసి దేవానాం ధామనామాసి\nవిశ్వమసి విశ్వాయుః తత్త్వమసి తత్త్వాయుః సర్వమసి సర్వాయురభిభూరోమ్ ।\nగాయత్రీ మావాహయామి । సావిత్రీ మావాహయామి । సరస్వతీ మావాహయామి ।\nఛందర్షీ నావాహయామి । శ్రియ మావాహయామి । బల మావాహయామి ।\nగాయత్రియా గాయత్రీచ్ఛందో విశ్వామిత్రఋషిః సవితా దేవతా\nఅగ్నిర్ముఖం (ముఖం తాకవలెను) బ్రహ్మ శిరో (శిరస్సు) విష్ణుర్ హృదయం (హృదయం)\nరుద్రశ్శిఖా (శిఖ) పృథివీయోనిః (భూమి) ప్రాణాపాన వ్యానోదాన సమానా\nసప్రాణా శ్వేతవర్ణా సాంఖ్యాయన సగోత్రా గాయత్రీ చతుర్వింశత్యక్షరా త్రిపదా షట్కుక్షిః\nపంచశీర్షోపనయనే వినియోగః ॥ (చేయి కడుక్కోవాలి)\n\n— శ్రౌతాచమనము —\nఓం తత్సవితుర్వరేణ్య-(ం)గ్ం స్వాహా ॥\nఓం భర్గో దేవస్య ధీమహి స్వాహా ॥\nఓం ధియో యో నః ప్రచోదయాత్స్వాహా ॥`,
      en: `om ityekaksharam brahma | agnirdevata | brahma ityarsham | gayatram chhandam | paramatmam sarupam | sayujyam viniyogam ||\nayatu varada devi aksharam brahma sammitam | gayatrim chhandasam matedam brahma jushasvame ||\nojosi sahosi balamasi bhrajosi devanam dhamanamasi | vishvamasi vishvayuh... |\ngayatrim avahayami | savitrim avahayami | sarasvatim avahayami ||`,
    },
    {
      num: 13,
      titleTe: '13. గాయత్రీజప సంకల్పము — కరన్యాస, అంగన్యాసము',
      titleEn: '13. Gayatri Japa Sankalpam & Nyasa',
      cueTe: '(పళ్ళెంలో నీళ్ళు వదిలిపెట్టి కరన్యాస, అంగన్యాసములు చేయవలెను)',
      cueEn: 'Release water for Japa Sankalpam, then perform Karanyasa and Anganyasa.',
      te: `మమ ఉపాత్త సమస్త దురితక్షయ ద్వారా శ్రీపరమేశ్వర ముద్దిశ్య శ్రీపరమేశ్వర ప్రీత్యర్థం ।\n${sm.laghuTitle.te} గాయత్రీ మహామంత్రజపం కరిష్యే ॥\n\n— కరన్యాసము —\nఓం తత్సవితుః — బ్రహ్మాత్మనే అంగుష్ఠాభ్యాం నమః ।\nవరేణ్యమ్ — విష్ణ్వాత్మనే తర్జనీభ్యాం నమః ।\nభర్గో దేవస్య — రుద్రాత్మనే మధ్యమాభ్యాం నమః ।\nధీమహి — సత్యాత్మనే అనామికాభ్యాం నమః ।\nధియో యో నః — జ్ఞానాత్మనే కనిష్ఠికాభ్యాం నమః ।\nప్రచోదయాత్ — సర్వాత్మనే కరతల కరపృష్ఠాభ్యాం నమః ।\n\n— అంగన్యాసము —\nఓం తత్సవితుః — బ్రహ్మాత్మనే హృదయాయ నమః ।\nవరేణ్యమ్ — విష్ణ్వాత్మనే శిరసే స్వాహా ।\nభర్గో దేవస్య — రుద్రాత్మనే శిఖాయై వషట్ ।\nధీమహి — సత్యాత్మనే కవచాయ హుమ్ ।\nధియో యో నః — జ్ఞానాత్మనే నేత్రత్రయాయ వౌషట్ ।\nప్రచోదయాత్ — సర్వాత్మనే అస్త్రాయ ఫట్ ।\nభూర్భువస్సువరో మితి దిగ్బంధః ॥`,
      en: `mama upatta samasta duritakshaya dvara sri parameshvara muddishya sri parameshvara prityartham | ${sm.laghuTitle.en} gayatri mahamantrajapam karishye ||\n(Karanyasa & Anganyasa followed by Bhurbhuvassuvaro miti digbandhah ||)`,
    },
    {
      num: 14,
      titleTe: '14. గాయత్రీ ధ్యానమ్',
      titleEn: '14. Gayatri Dhyanam',
      cueTe: '(గాయత్రీ మాతను మనస్సులో ధ్యానించవలెను)',
      cueEn: 'Meditate on Goddess Gayatri before beginning the Japa.',
      te: `ముక్తా విద్రుమ హేమనీలధవళ చ్ఛాయై ర్ముఖైస్త్రీక్షణైః\nయుక్తాం ఇన్దునిబద్ధరత్నమకుటాం తత్త్వార్థ వర్ణాత్మికామ్ ।\nగాయత్రీం వరదాభయాంకుశకశాశ్శుభ్రం కపాలం గదాం\nశంఖం చక్రమథారవిందయుగళం హస్తైః వహంతీం భజే ॥\n\nయో దేవస్సవితాఽస్మాకం ధియో ధర్మాదిగోచరాః ।\nప్రేరయేత్ తస్య యద్భర్గస్త ద్వరేణ్యముపాస్మహే ॥`,
      en: `yo devassavita'smakam dhiyo dharmadigocharah |\nprerayet tasya yadbhargasta dvarenyam-upasmahe ||`,
    },
    {
      num: 15,
      titleTe: '15. పూర్వ ముద్రలు & గాయత్రీ మహామంత్ర జపము',
      titleEn: '15. Purva Mudras & Gayatri Japa',
      isJapaCounter: true,
      cueTe: '(24 పూర్వ ముద్రలను చూపి, యథాశక్తి 10 / 28 / 54 / 108 సార్లు జపం చేయండి)',
      cueEn: 'Show the 24 Purva Mudras, then chant Gayatri Mahamantra (interactive counter below).',
      te: `సుముఖం సంపుటం చైవ వితతం విస్తృతం తథా ।\nద్విముఖం త్రిముఖం చైవ చతుః పంచముఖం తథా ।\nషణ్ముఖోఽధోముఖం చైవ వ్యాపకాంజలికం తథా ।\nశకటం యమపాశం చ గ్రథితం సమ్ముఖోన్ముఖమ్ ।\nప్రలంబం ముష్టికం చైవ మత్స్యః కూర్మోవరాహకమ్ ।\nసింహాక్రాన్తం మహాక్రాన్తం ముద్గరం పల్లవం తథా ।\nచతుర్వింశతి ముద్రావై గాయత్ర్యాం సుప్రతిష్ఠితాః ।\nఇతి ముద్రా న జానాతి గాయత్రీ నిష్ఫలాభవేత్ ॥\n\nఓం భూర్భువస్సువః । తత్సవితుర్వరేణ్యం భర్గో దేవస్య ధీమహి ।\nధియో యో నః ప్రచోదయాత్ ॥`,
      en: `om bhurbhuvassuvah | tatsaviturvarenyam bhargo devasya dhimahi |\ndhiyo yo nah prachodayat ||`,
    },
    {
      num: 16,
      titleTe: '16. జపావసానం — ఉత్తర ముద్రలు',
      titleEn: '16. Japavasanam & Uttara Mudras',
      cueTe: '(దిగ్విమోకం చేసి, 8 ఉత్తర ముద్రలు చూపి, శ్రౌతాచమనం చేయాలి)',
      cueEn: 'Release water for Japavasanam, show Digvimoka and 8 Uttara Mudras.',
      te: `మమ ఉపాత్త సమస్త దురితక్షయ ద్వారా శ్రీపరమేశ్వర ముద్దిశ్య శ్రీపరమేశ్వర ప్రీత్యర్థం ।\n${sm.laghuTitle.te} గాయత్రీ మహామంత్ర జపావసానం కరిష్యే ॥ (పళ్ళెంలో నీళ్ళు వదిలిపెట్టాలి)\nభూర్భువస్సువరో మితి దిగ్విమోకః ॥\n\nసురభిః జ్ఞాన చక్రేచయోనిః కూర్మోఽథ పంకజమ్ ।\nలింగం నిర్యాణ ముద్రా చేత్యష్టముద్రాః ప్రకీర్తితాః ॥`,
      en: `surabhih jnana chakrecha yonih kurmo'tha pankajam |\nlingam niryana mudra chetyashtamudrah prakirtitah ||`,
    },
    {
      num: 17,
      titleTe: upasthanam.titleTe,
      titleEn: upasthanam.titleEn,
      cueTe: upasthanam.cueTe,
      cueEn: upasthanam.cueEn,
      te: upasthanam.te,
      en: upasthanam.en,
    },
    {
      num: 18,
      titleTe: '18. దిగ్దేవతా నమస్కారము',
      titleEn: '18. Digdevata Namaskaram',
      cueTe: '(కుడి నుంచి మొదలుపెట్టి 90°లు తిరుగుతూ నమస్కరించాలి — ఊర్ధ్వాయైకి ఆకాశం, అధరాయైకి భూమి)',
      cueEn: 'Turn 90° clockwise for the four directions, then look up (urdhva), down (adhara), and rotate once (vastara).',
      te: `ఓం నమః ప్రాచ్యై దిశే యాశ్చ దేవతా ఏతస్యాం ప్రతివసంత్యేతాభ్యశ్చ నమః ।\nఓం నమో దక్షిణాయై దిశే యాశ్చ దేవతా ఏతస్యాం ప్రతివసంత్యేతాభ్యశ్చ నమః ।\nఓం నమః ప్రతీచ్యై దిశే యాశ్చ దేవతా ఏతస్యాం ప్రతివసంత్యేతాభ్యశ్చ నమః ।\nఓం నమ ఉదీచ్యై దిశే యాశ్చ దేవతా ఏతస్యాం ప్రతివసంత్యేతాభ్యశ్చ నమః ।\nఓం నమ ఊర్ధ్వాయై దిశే యాశ్చ దేవతా ఏతస్యాం ప్రతివసంత్యేతాభ్యశ్చ నమః ।\nఓం నమోఽధరాయై దిశే యాశ్చ దేవతా ఏతస్యాం ప్రతివసంత్యేతాభ్యశ్చ నమః ।\nఓం నమోఽవాంతరాయై దిశే యాశ్చ దేవతా ఏతస్యాం ప్రతివసంత్యేతాభ్యశ్చ నమః ॥`,
      en: `om namah prachyai dishe ... | om namo dakshinayai dishe ... |\nom namah pratichyai dishe ... | om nama udichyai dishe ... |\nom nama urdhvayai dishe ... | om namo'dharayai dishe ... |\nom namo'vantarayai dishe ... ||`,
    },
    {
      num: 19,
      titleTe: '19. ఋషి దేవతాది నమస్కారము & దేవతా స్మరణము',
      titleEn: '19. Rishi-Devatadi Namaskaram & Devata Smaranam',
      cueTe: '(తూర్పు నిలబడి నమస్కారములు చేయాలి)',
      cueEn: 'Offer salutations to Ganga-Yamuna sages, Sandhya deities, Shiva-Vishnu, and Sri Krishna.',
      te: `నమో గంగా యమున యోర్మధ్యే యే వసంతి తే మే\nప్రసన్నాత్మాన శ్చిరం జీవితం వర్ధయంతి నమో గంగా యమున యోర్మునిభ్యశ్చ నమో గంగా యమునయోర్మునిభ్యశ్చ నమః ॥\n\nసంధ్యాయై నమః । సావిత్ర్యై నమః । గాయత్ర్యై నమః । సరస్వత్యై నమః ।\nసర్వాభ్యో దేవతాభ్యో నమః । దేవేభ్యో నమః । ఋషిభ్యో నమః । మునిభ్యో నమః ।\nగురుభ్యో నమః । పితృభ్యో నమః । కామోఽకార్షీన్ । మన్యురకార్షీ న్నమో నమః ॥\nఓం నమో భగవతే వాసుదేవాయ । యాగ్ం సదా సర్వభూతాని చరాణి స్థావరాణి చ । సాయం ప్రాతర్నమస్యంతి సా మా సంధ్యా అభిరక్షతు ॥\n\nశివాయ విష్ణురూపాయ శివరూపాయ విష్ణవే । శివస్య హృదయం విష్ణుర్విష్ణోశ్చ హృదయగ్ం శివః ॥\nనమో బ్రహ్మణ్యదేవాయ గో బ్రాహ్మణ హితాయ చ । జగద్ధితాయ కృష్ణాయ గోవిందాయ నమో నమః ॥`,
      en: `namo ganga yamuna yormadhye ye vasanti te me prasannatmana shchiram jivitam vardhayanti...\nsandhyayai namah | savitryai namah | gayatryai namah | sarasvatyai namah |\nsarvabhyo devatabhyo namah | rishibhyo namah | munibhyo namah | gurubhyo namah |\nshivaya vishnurupaya shivarupaya vishnave | namo brahmanyadevaya...`,
    },
    {
      num: 20,
      titleTe: '20. గాయత్రీ ప్రస్థానం, అభివాదనము & సమర్పణము',
      titleEn: '20. Gayatri Prasthanam, Abhivadanam & Samarpanam',
      isAbhivadanam: true,
      cueTe: '(మీ గోత్ర ప్రవరలతో అభివాదనము చేసి, నీరు వదిలి, 11 సార్లు ఓం నమో నారాయణాయ జపించి ముగించండి)',
      cueEn: 'Conclude with Gayatri farewell, personalized Abhivadanam, Samarpanam, and 11× Om Namo Narayanaya.',
      te: `ఉత్తమే శిఖరే జాతే భూమ్యాం పర్వతమూర్ధని । బ్రాహ్మణేభ్యోఽభ్యనుజ్ఞాతా గచ్ఛ దేవి యథాసుఖమ్ ॥\nఆయుః పృథివ్యాం ద్రవిణం బ్రహ్మవర్చసం మహ్యం దత్వా ప్రజాతుం బ్రహ్మలోకమ్ ॥\n\nఆకాశాత్ పతితం తోయం యథా గచ్ఛతి సాగరమ్ । సర్వ దేవ నమస్కారః కేశవం ప్రతి గచ్ఛతి ॥\n\n— అభివాదనము —\nచతుస్సాగర పర్యంతం గో బ్రాహ్మణేభ్యః శుభం భవతు ।\n${pravaraTe} ప్రవరాన్విత ${gotraTe} సగోత్రః ${sutraTe} సూత్రః కృష్ణ యజుర్వేద (తైత్తిరీయ) శాఖాధ్యాయీ ${nameTe} శర్మ అహం భో అభివాదయే ॥ (తర్వాత కూర్చోవాలి)\n\n— సమర్పణము —\nయస్యస్మృత్యా చ నామోక్త్యా తపస్సంధ్యా క్రియాదిషు । న్యూనం సంపూర్ణతాం యాతి సద్యో వందే తమచ్యుతమ్ ॥\nకాయేన వాచా మనసేంద్రియైర్వా బుద్ధ్యాత్మనా వా ప్రకృతేః స్వభావాత్ ।\nకరోమి యద్యత్ సకలం పరస్మై నారాయణాయేతి సమర్పయామి ॥ (నీళ్ళు వదిలేయాలి)\n॥ ఓం తత్సత్ సర్వం శ్రీ పరబ్రహ్మార్పణమస్తు ॥\n\nఓం నమో నారాయణాయ (11 సార్లు జపం)\nఓగ్ం స్వాహా…. ఓగ్ం స్వాహా…. ఓగ్ం స్వాహా…. (3 సార్లు నీరు త్రాగాలి)\n\nఓం శాంతిః ఓం శాంతిః ఓం శాంతిః\nధర్మస్య విజయోస్తు । అధర్మస్య నాశోస్తు । ప్రాణినాం సద్భావనాస్తు ।\nగవాం సంరక్షణోస్తు । విశ్వస్య కళ్యాణమస్తు ॥`,
      en: `uttame shikhare jate bhumyam parvatamurdhani | brahmanebhyo'bhyanujnata gachchha devi yathasukham ||\n\n— Abhivadanam —\nchatussagara paryantam go brahmanebhyah shubham bhavatu |\n${pravaraEn} pravaranvita ${gotraEn} sagotrah ${sutraEn} sutrah Krishna Yajurveda (Taittiriya) shakhadhyayi ${nameEn} sharma aham bho abhivadaye ||\n\n— Samarpanam —\nkayena vacha manasendriyairva buddhyatmana va prakriteh svabhavat |\nkaromi yadyat sakalam parasmai narayanayeti samarpayami ||\nom tatsat sarvam sri parabrahmarpanamastu ||\n\nom namo narayanaya (11 times)\nom shantih om shantih om shantih`,
    },
  ].map((step) => ({
    ...step,
    ...getStepArtha(step.num, sandhyaId),
  }));
}
