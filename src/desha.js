// Desha Sankalpam geographic engine: 130+ curated Indian, Kshetra, & International destinations
// plus dynamic great-circle bearing, Vindhya divide, Srisailam Ashtadik compass, and sacred river
// polyline resolver for any (lat, lon) on Earth.

const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;

export const SRISAILAM = { lat: 16.0733, lon: 78.8687, name: 'Srisailam', te: 'శ్రీశైలం' };
export const MERU_REF = { lat: 30.0, lon: 80.0, name: 'Mount Meru / Himalayas', te: 'మేరు పర్వతం' };

export function haversineKm(lat1, lon1, lat2, lon2) {
  const dLat = (lat2 - lat1) * RAD;
  const dLon = (lon2 - lon1) * RAD;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * RAD) * Math.cos(lat2 * RAD) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Initial compass bearing (0 = N, 90 = E, 180 = S, 270 = W) from point 1 to point 2.
export function bearingDeg(lat1, lon1, lat2, lon2) {
  const p1 = lat1 * RAD;
  const p2 = lat2 * RAD;
  const dl = (lon2 - lon1) * RAD;
  const y = Math.sin(dl) * Math.cos(p2);
  const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
  return ((Math.atan2(y, x) * DEG) + 360) % 360;
}

// Traditional Ashtadik mapping: +/-12° cardinal sectors, 66° intercardinal (Vidisha) quadrants.
export function bearingToAshtadik(deg) {
  const d = ((deg % 360) + 360) % 360;
  if (d >= 348 || d < 12) return { key: 'uttara', te: 'ఉత్తర', en: 'Uttara', sa: 'उत्तर', engLabel: 'North' };
  if (d >= 12 && d < 78) return { key: 'ishanya', te: 'ఈశాన్య', en: 'Ishanya', sa: 'ईशान्य', engLabel: 'North-East' };
  if (d >= 78 && d < 102) return { key: 'purva', te: 'పూర్వ', en: 'Purva', sa: 'पूर्व', engLabel: 'East' };
  if (d >= 102 && d < 168) return { key: 'agneya', te: 'ఆగ్నేయ', en: 'Agneya', sa: 'आग्नेय', engLabel: 'South-East' };
  if (d >= 168 && d < 192) return { key: 'dakshina', te: 'దక్షిణ', en: 'Dakshina', sa: 'दक्षिण', engLabel: 'South' };
  if (d >= 192 && d < 258) return { key: 'nairuti', te: 'నైఋతి', en: 'Nairuti', sa: 'नैर्ऋत्य', engLabel: 'South-West' };
  if (d >= 258 && d < 282) return { key: 'pashchima', te: 'పశ్చిమ', en: 'Pashchima', sa: 'पश्चिम', engLabel: 'West' };
  return { key: 'vayavya', te: 'వాయవ్య', en: 'Vayavya', sa: 'वायव्य', engLabel: 'North-West' };
}

export const RESIDENCE_CLAUSES = {
  own: {
    id: 'own',
    label: { te: 'స్వగృహం (Own Home)', en: 'Own Home' },
    te: 'స్వగృహే',
    en: 'svagrihe',
    sa: 'स्वगृहे',
  },
  travel: {
    id: 'travel',
    label: { te: 'ప్రయాణం / వసతిగృహం (Travel / Rented)', en: 'Travel / Hotel / Rented' },
    te: 'లక్ష్మీనివాస వసతిగృహే',
    en: 'lakshmi-nivasa vasatigrihe',
    sa: 'लक्ष्मीनिवास वसतिगृहे',
  },
  temple: {
    id: 'temple',
    label: { te: 'క్షేత్ర సన్నిధి (Temple / Riverbank)', en: 'Temple / Kshetra' },
    te: 'క్షేత్ర సన్నిధౌ',
    en: 'kshetra sannidhau',
    sa: 'क्षेत्र सन्निधौ',
  },
};

// ---------------- Simplified Sacred River Polylines (India) ----------------
// Used when user is at an uncurated GPS point inside India.
const RIVERS = [
  {
    id: 'ganga',
    name: { te: 'గంగా', en: 'Ganga', sa: 'गङ्गा' },
    gen: { te: 'గంగాయాః', en: 'Gangayah', sa: 'गङ्गायाः' },
    stem: { te: 'గంగా', en: 'Ganga', sa: 'गङ्गा' },
    dual: { te: 'గంగయోః', en: 'Gangayoh', sa: 'गङ्गयोः' },
    pts: [[30.99, 78.94], [29.95, 78.16], [28.78, 78.23], [27.38, 79.64], [26.47, 80.35], [26.06, 81.03], [25.43, 81.88], [25.31, 83.01], [25.62, 85.14], [25.26, 87.00], [24.00, 88.25], [22.57, 88.35]],
  },
  {
    id: 'yamuna',
    name: { te: 'యమునా', en: 'Yamuna', sa: 'यमुना' },
    gen: { te: 'యమునాయాః', en: 'Yamunayah', sa: 'यमुनायाः' },
    stem: { te: 'యమునా', en: 'Yamuna', sa: 'यमुना' },
    dual: { te: 'యమునయోః', en: 'Yamunayoh', sa: 'यमुनयोः' },
    pts: [[30.99, 78.46], [29.98, 77.15], [28.61, 77.24], [27.49, 77.68], [27.19, 78.04], [26.44, 79.01], [25.77, 80.52], [25.43, 81.88]],
  },
  {
    id: 'brahmaputra',
    name: { te: 'బ్రహ్మపుత్రా', en: 'Brahmaputra', sa: 'ब्रह्मपुत्रा' },
    gen: { te: 'బ్రహ్మపుత్రాయాః', en: 'Brahmaputrayah', sa: 'ब्रह्मपुत्रायाः' },
    stem: { te: 'బ్రహ్మపుత్రా', en: 'Brahmaputra', sa: 'ब्रह्मपुत्रा' },
    dual: { te: 'బ్రహ్మపుత్రయోః', en: 'Brahmaputrayoh', sa: 'ब्रह्मपुत्रयोः' },
    pts: [[27.48, 94.91], [26.75, 94.20], [26.19, 91.74], [26.02, 89.98], [24.50, 89.80]],
  },
  {
    id: 'chambal',
    name: { te: 'చర్మణ్వతీ', en: 'Charmanvati (Chambal)', sa: 'चर्मण्वती' },
    gen: { te: 'చర్మణ్వత్యాః', en: 'Charmanvatyah', sa: 'चर्मण्वत्याः' },
    stem: { te: 'చర్మణ్వతీ', en: 'Charmanvati', sa: 'चर्मण्वती' },
    dual: { te: 'చర్మణ్వత్యోః', en: 'Charmanvatyoh', sa: 'चर्मण्वत्योः' },
    pts: [[22.47, 75.60], [24.50, 75.70], [25.18, 75.83], [26.52, 78.02], [26.44, 79.22]],
  },
  {
    id: 'sabarmati',
    name: { te: 'సాబ్రమతీ', en: 'Sabarmati', sa: 'साब्रमती' },
    gen: { te: 'సాబ్రమత్యాః', en: 'Sabarmatyah', sa: 'साब्रमत्याः' },
    stem: { te: 'సాబ్రమతీ', en: 'Sabarmati', sa: 'साब्रमती' },
    dual: { te: 'సాబ్రమత్యోః', en: 'Sabarmatyoh', sa: 'साब्रमत्योः' },
    pts: [[24.30, 73.10], [23.22, 72.65], [23.03, 72.57], [22.30, 72.37]],
  },
  {
    id: 'narmada',
    name: { te: 'నర్మదా', en: 'Narmada', sa: 'नर्मदा' },
    gen: { te: 'నర్మదాయాః', en: 'Narmadayah', sa: 'नर्मदायाः' },
    stem: { te: 'నర్మదా', en: 'Narmada', sa: 'नर्मदा' },
    dual: { te: 'నర్మదయోః', en: 'Narmadayoh', sa: 'नर्मदयोः' },
    pts: [[22.67, 81.75], [23.13, 79.93], [22.75, 77.72], [22.17, 76.15], [22.10, 74.90], [21.70, 72.99]],
  },
  {
    id: 'tapi',
    name: { te: 'తపతీ', en: 'Tapati (Tapi)', sa: 'तपती' },
    gen: { te: 'తపత్యాః', en: 'Tapatyah', sa: 'तपत्याः' },
    stem: { te: 'తపతీ', en: 'Tapati', sa: 'तपती' },
    dual: { te: 'తపత్యోః', en: 'Tapatyoh', sa: 'तपत्योः' },
    pts: [[21.78, 78.28], [21.29, 76.22], [21.02, 75.56], [21.18, 72.83]],
  },
  {
    id: 'mahanadi',
    name: { te: 'మహానదీ', en: 'Mahanadi', sa: 'महानदी' },
    gen: { te: 'మహానద్యాః', en: 'Mahanadyah', sa: 'महानद्याः' },
    stem: { te: 'మహానదీ', en: 'Mahanadi', sa: 'महानदी' },
    dual: { te: 'మహానద్యోః', en: 'Mahanadyoh', sa: 'महानद्योः' },
    pts: [[20.30, 81.80], [21.20, 82.00], [21.47, 83.97], [20.47, 85.88], [20.28, 86.67]],
  },
  {
    id: 'godavari',
    name: { te: 'గోదావరీ', en: 'Godavari', sa: 'गोदावरी' },
    gen: { te: 'గోదావర్యాః', en: 'Godavaryah', sa: 'गोदावर्याः' },
    stem: { te: 'గోదావరీ', en: 'Godavari', sa: 'गोदावरी' },
    dual: { te: 'గోదావర్యోః', en: 'Godavaryoh', sa: 'गोदावर्योः' },
    pts: [[19.93, 73.53], [19.99, 73.79], [19.65, 75.38], [19.16, 77.31], [19.01, 77.90], [18.92, 78.34], [18.88, 79.44], [18.73, 79.92], [18.30, 80.52], [17.67, 80.89], [17.00, 81.77], [16.73, 82.22]],
  },
  {
    id: 'krishna',
    name: { te: 'కృష్ణా', en: 'Krishna', sa: 'कृष्णा' },
    gen: { te: 'కృష్ణాయాః', en: 'Krishnayah', sa: 'कृष्णायाः' },
    stem: { te: 'కృష్ణా', en: 'Krishna', sa: 'कृष्णा' },
    dual: { te: 'కృష్ణయోః', en: 'Krishnayoh', sa: 'कृष्णयोः' },
    pts: [[17.92, 73.66], [16.86, 74.56], [16.32, 75.88], [16.22, 77.33], [16.07, 78.87], [16.58, 79.64], [16.69, 80.10], [16.50, 80.62], [16.00, 80.95]],
  },
  {
    id: 'tungabhadra',
    name: { te: 'తుంగభద్రా', en: 'Tungabhadra', sa: 'तुङ्गभद्रा' },
    gen: { te: 'తుంగభద్రాయాః', en: 'Tungabhadrayah', sa: 'तुङ्गभद्रायाः' },
    stem: { te: 'తుంగభద్రా', en: 'Tungabhadra', sa: 'तुङ्गभद्रा' },
    dual: { te: 'తుంగభద్రయోః', en: 'Tungabhadrayoh', sa: 'तुङ्गभद्रयोः' },
    pts: [[13.42, 75.25], [14.01, 75.68], [15.33, 76.47], [15.84, 78.04], [15.95, 78.25]],
  },
  {
    id: 'penna',
    name: { te: 'పినాకినీ (పెన్నా)', en: 'Pinakini (Penna)', sa: 'पिनाकिनी' },
    gen: { te: 'పినాకిన్యాః', en: 'Pinakinyah', sa: 'पिनाकिन्याः' },
    stem: { te: 'పినాకినీ', en: 'Pinakini', sa: 'पिनाकिनी' },
    dual: { te: 'పినాకిన్యోః', en: 'Pinakinyoh', sa: 'पिनाकिन्योः' },
    pts: [[13.37, 77.69], [14.48, 77.45], [14.87, 78.30], [14.47, 78.85], [14.46, 79.98], [14.58, 80.16]],
  },
  {
    id: 'kaveri',
    name: { te: 'కావేరీ', en: 'Kaveri', sa: 'कावेरी' },
    gen: { te: 'కావేర్యాః', en: 'Kaveryah', sa: 'कावेर्याः' },
    stem: { te: 'కావేరీ', en: 'Kaveri', sa: 'कावेरी' },
    dual: { te: 'కావేర్యోః', en: 'Kaveryoh', sa: 'कावेर्योः' },
    pts: [[12.38, 75.49], [12.42, 76.57], [12.27, 77.17], [12.11, 77.77], [11.34, 77.73], [10.83, 78.69], [10.97, 79.38], [11.15, 79.85]],
  },
  {
    id: 'vaigai',
    name: { te: 'వైగై', en: 'Vaigai', sa: 'वैगै' },
    gen: { te: 'వైగై నద్యాః', en: 'Vaigai Nadyah', sa: 'वैगैनद्याः' },
    stem: { te: 'వైగై', en: 'Vaigai', sa: 'वैगै' },
    dual: { te: 'వైగయోః', en: 'Vaigayoh', sa: 'वैगयोः' },
    pts: [[9.68, 77.38], [10.02, 77.96], [9.93, 78.12], [9.35, 78.99]],
  },
];

// Point-to-segment distance and closest point on segment (planar approximation valid locally).
function distToPolyline(lat, lon, pts) {
  let minKm = Infinity;
  let closestLat = pts[0][0];
  let closestLon = pts[0][1];
  for (let i = 0; i < pts.length - 1; i++) {
    const [aLat, aLon] = pts[i];
    const [bLat, bLon] = pts[i + 1];
    const cosL = Math.cos(((aLat + bLat) / 2) * RAD);
    const ax = aLon * cosL;
    const ay = aLat;
    const bx = bLon * cosL;
    const by = bLat;
    const px = lon * cosL;
    const py = lat;
    const dx = bx - ax;
    const dy = by - ay;
    const lenSq = dx * dx + dy * dy;
    const t = lenSq === 0 ? 0 : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
    const cLat = aLat + t * (bLat - aLat);
    const cLon = aLon + t * (bLon - aLon);
    const d = haversineKm(lat, lon, cLat, cLon);
    if (d < minKm) {
      minKm = d;
      closestLat = cLat;
      closestLon = cLon;
    }
  }
  return { km: minKm, lat: closestLat, lon: closestLon };
}

// Compute interpolated latitude of a river near `lon` (returns null if longitude out of range +/-2.5 deg).
function riverLatAtLon(river, lon) {
  const pts = river.pts;
  let minLon = Infinity;
  let maxLon = -Infinity;
  for (const [, lo] of pts) {
    if (lo < minLon) minLon = lo;
    if (lo > maxLon) maxLon = lo;
  }
  if (lon < minLon - 2.5 || lon > maxLon + 2.5) return null;
  let bestLat = pts[0][0];
  let bestD = Infinity;
  for (let i = 0; i < pts.length - 1; i++) {
    const [la1, lo1] = pts[i];
    const [la2, lo2] = pts[i + 1];
    const loMin = Math.min(lo1, lo2);
    const loMax = Math.max(lo1, lo2);
    if (lon >= loMin && lon <= loMax && lo2 !== lo1) {
      const t = (lon - lo1) / (lo2 - lo1);
      return la1 + t * (la2 - la1);
    }
    const d1 = Math.abs(lon - lo1);
    const d2 = Math.abs(lon - lo2);
    if (d1 < bestD) { bestD = d1; bestLat = la1; }
    if (d2 < bestD) { bestD = d2; bestLat = la2; }
  }
  return bestLat;
}

function makeRiverPairClause(rSouth, rNorth) {
  // Traditional order prefers well-known euphonic pairings
  const pairKey = `${rSouth.id}_${rNorth.id}`;
  const revKey = `${rNorth.id}_${rSouth.id}`;
  const SPECIAL_PAIRS = {
    krishna_godavari: { te: 'కృష్ణా గోదావర్యోః మధ్యదేశే', en: 'Krishna Godavaryoh Madhyadeshe', sa: 'कृष्णा गोदावर्योः मध्यदेशे' },
    kaveri_krishna: { te: 'కృష్ణా కావేర్యోః మధ్యదేశే', en: 'Krishna Kaveryoh Madhyadeshe', sa: 'कृष्णा कावेर्योः मध्यदेशे' },
    kaveri_tungabhadra: { te: 'తుంగభద్రా కావేర్యోః మధ్యదేశే', en: 'Tungabhadra Kaveryoh Madhyadeshe', sa: 'तुङ्गभद्रा कावेर्योः मध्यदेशे' },
    tungabhadra_krishna: { te: 'కృష్ణా తుంగభద్రయోః మధ్యదేశే', en: 'Krishna Tungabhadrayoh Madhyadeshe', sa: 'कृष्णा तुङ्गभद्रयोः मध्यदेशे' },
    yamuna_ganga: { te: 'గంగా యమునయోః మధ్యదేశే', en: 'Ganga Yamunayoh Madhyadeshe', sa: 'गङ्गा यमुनयोः मध्यदेशे' },
    godavari_narmada: { te: 'నర్మదా గోదావర్యోః మధ్యదేశే', en: 'Narmada Godavaryoh Madhyadeshe', sa: 'नर्मदा गोदावर्योः मध्यदेशे' },
    godavari_tapi: { te: 'తపతీ గోదావర్యోః మధ్యదేశే', en: 'Tapati Godavaryoh Madhyadeshe', sa: 'तपती गोदावर्योः मध्यदेशे' },
    tapi_narmada: { te: 'నర్మదా తపత్యోః మధ్యదేశే', en: 'Narmada Tapatyoh Madhyadeshe', sa: 'नर्मदा तपत्योः मध्यदेशे' },
    narmada_ganga: { te: 'గంగా నర్మదయోః మధ్యదేశే', en: 'Ganga Narmadayoh Madhyadeshe', sa: 'गङ्गा नर्मदयोः मध्यदेशे' },
    narmada_yamuna: { te: 'యమునా నర్మదయోః మధ్యదేశే', en: 'Yamuna Narmadayoh Madhyadeshe', sa: 'यमुना नर्मदयोः मध्यदेशे' },
    penna_krishna: { te: 'కృష్ణా పినాకిన్యోః మధ్యదేశే', en: 'Krishna Pinakinyoh Madhyadeshe', sa: 'कृष्णा पिनाकिन्योः मध्यदेशे' },
    kaveri_penna: { te: 'పినాకినీ కావేర్యోః మధ్యదేశే', en: 'Pinakini Kaveryoh Madhyadeshe', sa: 'पिनाकिनी कावेर्योः मध्यदेशे' },
    vaigai_kaveri: { te: 'కావేరీ వైగయోః మధ్యదేశే', en: 'Kaveri Vaigayoh Madhyadeshe', sa: 'कावेरी वैगयोः मध्यदेशे' },
    godavari_mahanadi: { te: 'మహానదీ గోదావర్యోః మధ్యదేశే', en: 'Mahanadi Godavaryoh Madhyadeshe', sa: 'महानदी गोदावर्योः मध्यदेशे' },
    mahanadi_ganga: { te: 'గంగా మహానద్యోః మధ్యదేశే', en: 'Ganga Mahanadyoh Madhyadeshe', sa: 'गङ्गा महानद्योः मध्यदेशे' },
  };
  if (SPECIAL_PAIRS[pairKey]) return SPECIAL_PAIRS[pairKey];
  if (SPECIAL_PAIRS[revKey]) return SPECIAL_PAIRS[revKey];
  return {
    te: `${rNorth.stem.te} ${rSouth.dual.te} మధ్యదేశే`,
    en: `${rNorth.stem.en} ${rSouth.dual.en} Madhyadeshe`,
    sa: `${rNorth.stem.sa} ${rSouth.dual.sa} मध्यदेशे`,
  };
}

// Simplified Indian Coast Polylines
const WEST_COAST = [[22.4, 69.0], [20.9, 70.4], [21.1, 72.7], [19.0, 72.8], [15.4, 73.8], [14.5, 74.3], [13.3, 74.7], [12.9, 74.8], [9.9, 76.2], [8.5, 76.9], [8.08, 77.55]];
const EAST_COAST = [[21.6, 87.5], [19.8, 85.8], [17.7, 83.3], [16.9, 82.2], [16.2, 81.1], [14.5, 80.1], [13.1, 80.3], [11.9, 79.8], [10.7, 79.8], [9.28, 79.31], [8.08, 77.55]];

// ---------------- Helpers to construct curated entries cleanly ----------------

const INDIA_BASE = {
  dvipa: { te: 'జంబూద్వీపే', en: 'Jambudvipe', sa: 'जम्बूद्वीपे' },
  varsha: { te: 'భరతవర్షే', en: 'Bharatavarshe', sa: 'भारतवर्षे' },
  khanda: { te: 'భరతఖండే', en: 'Bharatakhande', sa: 'भारतखण्डे' },
  meruDir: { te: 'మేరోః దక్షిణదిగ్భాగే', en: 'Meroh Dakshina Digbhage', sa: 'मेरोः दक्षिणदिग्भागे' },
};

const DIR_PHRASES = {
  uttara: { te: 'శ్రీశైలస్య ఉత్తరప్రదేశే', en: 'Srisailasya Uttara Pradeshe', sa: 'श्रीशैलस्य उत्तरप्रदेशे' },
  ishanya: { te: 'శ్రీశైలస్య ఈశాన్యప్రదేశే', en: 'Srisailasya Ishanya Pradeshe', sa: 'श्रीशैलस्य ईशान्यप्रदेशे' },
  purva: { te: 'శ్రీశైలస్య పూర్వప్రదేశే', en: 'Srisailasya Purva Pradeshe', sa: 'श्रीशैलस्य पूर्वप्रदेशे' },
  agneya: { te: 'శ్రీశైలస్య ఆగ్నేయప్రదేశే', en: 'Srisailasya Agneya Pradeshe', sa: 'श्रीशैलस्य आग्नेयप्रदेशे' },
  dakshina: { te: 'శ్రీశైలస్య దక్షిణప్రదేశే', en: 'Srisailasya Dakshina Pradeshe', sa: 'श्रीशैलस्य दक्षिणप्रदेशे' },
  nairuti: { te: 'శ్రీశైలస్య నైఋతిప్రదేశే', en: 'Srisailasya Nairuti Pradeshe', sa: 'श्रीशैलस्य नैर्ऋत्यप्रदेशे' },
  pashchima: { te: 'శ్రీశైలస్య పశ్చిమప్రదేశే', en: 'Srisailasya Pashchima Pradeshe', sa: 'श्रीशैलस्य पश्चिमप्रदेशे' },
  vayavya: { te: 'శ్రీశైలస్య వాయవ్యప్రదేశే', en: 'Srisailasya Vayavya Pradeshe', sa: 'श्रीशैलस्य वायव्यप्रदेशे' },
  center: { te: 'శ్రీశైల మహాక్షేత్రే', en: 'Srisailam Mahakshetre', sa: 'श्रीशैल महाक्षेत्रे' },
  vindhyaN: { te: 'వింధ్యస్య ఉత్తరదిగ్భాగే, ఆర్యావర్తాంతర్గతే', en: 'Vindhyasya Uttara Digbhage, Aryavartantargate', sa: 'विन्ध्यस्य उत्तरदिग्भागे, आर्यावर्तान्तर्गते' },
  vindhyaW: { te: 'వింధ్యస్య పశ్చిమదిగ్భాగే', en: 'Vindhyasya Pashchima Digbhage', sa: 'विन्ध्यस्य पश्चिमदिग्भागे' },
  vindhyaE: { te: 'వింధ్యస్య పూర్వదిగ్భాగే', en: 'Vindhyasya Purva Digbhage', sa: 'विन्ध्यस्य पूर्वदिग्भागे' },
};

function southCity(id, name, teName, state, lat, lon, dirKey, riverTe, riverEn, riverSa, tradTe, tradEn, tradSa, notes = '', group = 'india') {
  return {
    id, name, teName, stateOrCountry: state, regionGroup: group, lat, lon, tz: 'Asia/Kolkata',
    isIndia: true, isNorthIndia: false,
    ...INDIA_BASE,
    anchorClause: DIR_PHRASES[dirKey],
    riverClause: { te: riverTe, en: riverEn, sa: riverSa },
    traditionalName: { te: tradTe, en: tradEn, sa: tradSa },
    notes,
  };
}

function northCity(id, name, teName, state, lat, lon, riverTe, riverEn, riverSa, tradTe, tradEn, tradSa, notes = '', group = 'india', anchorKey = 'vindhyaN') {
  return {
    id, name, teName, stateOrCountry: state, regionGroup: group, lat, lon, tz: 'Asia/Kolkata',
    isIndia: true, isNorthIndia: anchorKey === 'vindhyaN',
    ...INDIA_BASE,
    anchorClause: DIR_PHRASES[anchorKey],
    riverClause: { te: riverTe, en: riverEn, sa: riverSa },
    traditionalName: { te: tradTe, en: tradEn, sa: tradSa },
    notes,
  };
}

function intlCity(id, name, teName, country, lat, lon, tz, region, tradTe, tradEn, tradSa, oceanTe, oceanEn, oceanSa) {
  return {
    id, name, teName, stateOrCountry: country, regionGroup: 'international', lat, lon, tz,
    isIndia: false, intlRegion: region,
    oceanClause: { te: oceanTe, en: oceanEn, sa: oceanSa },
    traditionalName: { te: tradTe, en: tradEn, sa: tradSa },
  };
}

// ---------------- Curated Database (132 Locations) ----------------

export const PLACES = [
  // === TELUGU STATES (Telangana & Andhra Pradesh — 27 locations) ===
  southCity('hyderabad', 'Hyderabad', 'హైదరాబాద్', 'Telangana', 17.3850, 78.4867, 'vayavya',
    'కృష్ణా గోదావర్యోః మధ్యదేశే', 'Krishna Godavaryoh Madhyadeshe', 'कृष्णा गोदावर्योः मध्यदेशे',
    'భాగ్యనగరే', 'Bhagyanagare', 'भाग्यनगरे', 'Matches the classic Telangana Sankalpam example (bearing ~344° NW from Srisailam).', 'telugu'),
  southCity('secunderabad', 'Secunderabad', 'సికింద్రాబాద్', 'Telangana', 17.4399, 78.4983, 'vayavya',
    'కృష్ణా గోదావర్యోః మధ్యదేశే', 'Krishna Godavaryoh Madhyadeshe', 'कृष्णा गोदावर्योः मध्यदेशे',
    'భాగ్యనగర సమీపే', 'Bhagyanagara Samipe', 'भाग्यनगर समीपे', 'Twin city of Hyderabad, NW of Srisailam.', 'telugu'),
  southCity('warangal', 'Warangal', 'వరంగల్', 'Telangana', 17.9689, 79.5941, 'ishanya',
    'కృష్ణా గోదావర్యోః మధ్యదేశే', 'Krishna Godavaryoh Madhyadeshe', 'कृष्णा गोदावर्योः मध्यदेशे',
    'ఏకశిలా నగరే (ఓరుగల్లు)', 'Ekashila Nagare', 'एकशिला नगरे', 'Historic Kakatiya capital (Orugallu).', 'telugu'),
  southCity('karimnagar', 'Karimnagar', 'కరీంనగర్', 'Telangana', 18.4386, 79.1288, 'uttara',
    'గోదావరీ దక్షిణతీరే', 'Godavari Dakshina Teere', 'गोदावरी दक्षिणतीरे',
    'ఎలగందుల సమీపే', 'Elagandula Samipe', 'एलगन्दुल समीपे', 'Directly north of Srisailam, south of Godavari.', 'telugu'),
  southCity('nizamabad', 'Nizamabad', 'నిజామాబాద్', 'Telangana', 18.6725, 78.0941, 'vayavya',
    'గోదావరీ దక్షిణతీరే', 'Godavari Dakshina Teere', 'गोदावरी दक्षिणतीरे',
    'ఇందూపురే', 'Indupure (Induru)', 'इन्दुपुरे', 'Traditional name Induru.', 'telugu'),
  southCity('khammam', 'Khammam', 'ఖమ్మం', 'Telangana', 17.2473, 80.1514, 'ishanya',
    'కృష్ణా గోదావర్యోః మధ్యదేశే', 'Krishna Godavaryoh Madhyadeshe', 'कृष्णा गोदावर्योः मध्यदेशे',
    'స్తంభాద్రి సమీపే', 'Stambhadri Samipe', 'स्तम्भाद्रि समीपे', 'Near Stambhadri Narasimha hill.', 'telugu'),
  southCity('nalgonda', 'Nalgonda', 'నల్గొండ', 'Telangana', 17.0575, 79.2684, 'ishanya',
    'కృష్ణా గోదావర్యోః మధ్యదేశే', 'Krishna Godavaryoh Madhyadeshe', 'कृष्णा गोदावर्योः मध्यदेशे',
    'నీలగిరి నగరే', 'Nilagiri Nagare', 'नीलगिरि नगरे', 'Traditional name Nilagiri.', 'telugu'),
  southCity('mahabubnagar', 'Mahabubnagar', 'మహబూబ్‌నగర్', 'Telangana', 16.7488, 78.0035, 'vayavya',
    'కృష్ణా నదీ ఉత్తరతీరే', 'Krishna Nadi Uttara Teere', 'कृष्णा नदी उत्तरतीरे',
    'పాలమూరు నగరే', 'Palamuru Nagare', 'पालमूरु नगरे', 'Near Krishna northern bank.', 'telugu'),
  southCity('adilabad', 'Adilabad', 'ఆదిలాబాద్', 'Telangana', 19.6641, 78.5320, 'uttara',
    'గోదావరీ ఉత్తరతీరే', 'Godavari Uttara Teere', 'गोदावरी उत्तरतीरे',
    'ఎదులాపురే', 'Edulapure', 'एदुलापुरे', 'North of Godavari, directly north of Srisailam.', 'telugu'),
  southCity('siddipet', 'Siddipet', 'సిద్దిపేట', 'Telangana', 18.1019, 78.8521, 'uttara',
    'కృష్ణా గోదావర్యోః మధ్యదేశే', 'Krishna Godavaryoh Madhyadeshe', 'कृष्णा गोदावर्योः मध्यदेशे',
    'సిద్దిపేట నగరే', 'Siddipet Nagare', 'सिद्धिपेट नगरे', '', 'telugu'),
  southCity('bhadrachalam', 'Bhadrachalam', 'భద్రాచలం', 'Telangana', 17.6688, 80.8936, 'ishanya',
    'గౌతమీ గోదావరీ ఉత్తరతీరే', 'Gautami Godavari Uttara Teere', 'गौतमी गोदावरी उत्तरतीरे',
    'భద్రాచల మహాక్షేత్రే', 'Bhadrachala Mahakshetre', 'भद्राचल महाक्षेत्रे', 'Sacred Sri Sita Ramachandra Kshetra.', 'kshetra'),
  southCity('yadadri', 'Yadadri (Yadagirigutta)', 'యాదాద్రి', 'Telangana', 17.5880, 78.9437, 'uttara',
    'కృష్ణా గోదావర్యోః మధ్యదేశే', 'Krishna Godavaryoh Madhyadeshe', 'कृष्णा गोदावर्योः मध्यदेशे',
    'యాదగిరి క్షేత్రే', 'Yadagiri Kshetre', 'यादगिरि क्षेत्रे', 'Sri Lakshmi Narasimha Kshetra.', 'kshetra'),
  southCity('srisailam', 'Srisailam', 'శ్రీశైలం', 'Andhra Pradesh', 16.0733, 78.8687, 'center',
    'పాతాళగంగా కృష్ణానదీ దక్షిణతీరే', 'Patalaganga Krishna Dakshina Teere', 'पातालगङ्गा कृष्णा दक्षिणतीरे',
    'శ్రీమల్లికార్జున భ్రమరాంబా సన్నిధౌ', 'Sri Mallikarjuna Bhramaramba Sannidhau', 'श्रीमल्लिकार्जुन भ्रमराम्बा सन्निधौ', 'Jyotirlinga & Shaktipeetha; central reference axis of South India.', 'kshetra'),
  southCity('vijayawada', 'Vijayawada', 'విజయవాడ', 'Andhra Pradesh', 16.5062, 80.6480, 'ishanya',
    'కృష్ణానదీ ఉత్తరతీరే', 'Krishna Nadi Uttara Teere', 'कृष्णा नदी उत्तरतीरे',
    'ఇంద్రకీలాద్రి సమీపే, కనకదుర్గా సన్నిధౌ', 'Indrakiladri Samipe', 'इन्द्रकीलाद्रि समीपे', 'On the northern bank of River Krishna.', 'telugu'),
  southCity('amaravati', 'Amaravati', 'అమరావతి', 'Andhra Pradesh', 16.5745, 80.3575, 'ishanya',
    'కృష్ణానదీ దక్షిణతీరే', 'Krishna Nadi Dakshina Teere', 'कृष्णा नदी दक्षिणतीरे',
    'అమరేశ్వర క్షేత్రే', 'Amareshvara Kshetre', 'अमरेश्वर क्षेत्रे', 'Pancharama Kshetra on the southern bank of Krishna.', 'kshetra'),
  southCity('guntur', 'Guntur', 'గుంటూరు', 'Andhra Pradesh', 16.3067, 80.4365, 'purva',
    'కృష్ణానదీ దక్షిణతీరే', 'Krishna Nadi Dakshina Teere', 'कृष्णा नदी दक्षिणतीरे',
    'గంటూరు నగరే', 'Guntur Nagare', 'गुण्टूरु नगरे', 'East of Srisailam, south of Krishna.', 'telugu'),
  southCity('visakhapatnam', 'Visakhapatnam', 'విశాఖపట్నం', 'Andhra Pradesh', 17.6868, 83.2185, 'ishanya',
    'గోదావరీ ఉత్తరే, పూర్వసముద్ర తీరే', 'Godavari Uttare, Purva Samudra Teere', 'गोदावरी उत्तरे, पूर्वसमुद्र तीरे',
    'సింహాచల సమీపే, విశాఖపట్టణే', 'Simhachala Samipe, Vishakhapattane', 'सिंहाचल समीपे, विशाखपट्टणे', 'Coastal city on Bay of Bengal near Simhachalam.', 'telugu'),
  southCity('tirupati', 'Tirupati / Tirumala', 'తిరుపతి / తిరుమల', 'Andhra Pradesh', 13.6288, 79.4192, 'agneya',
    'స్వర్ణముఖీ తీరే, కృష్ణా కావేర్యోః మధ్యదేశే', 'Svarnamukhi Teere, Krishna Kaveryoh Madhyadeshe', 'स्वर्णमुखी तीरे, कृष्णा कावेर्योः मध्यदेशे',
    'శేషాచల పాదప్రదేశే, శ్రీవేంకటాచల సమీపే', 'Sheshachala Padapradeshe', 'शेषाचल पादप्रदेशे', 'Sacred abode of Sri Venkateswara Swamy.', 'kshetra'),
  southCity('rajahmundry', 'Rajahmundry', 'రాజమండ్రి', 'Andhra Pradesh', 17.0005, 81.8040, 'ishanya',
    'గౌతమీ గోదావరీ పూర్వతీరే', 'Gautami Godavari Purva Teere', 'गौतमी गोदावरी पूर्वतीरे',
    'రాజమహేంద్రవరే', 'Rajamahendravare', 'राजमहेन्द्रवरे', 'East bank of Gautami Godavari.', 'telugu'),
  southCity('kakinada', 'Kakinada', 'కాకినాడ', 'Andhra Pradesh', 16.9891, 82.2475, 'ishanya',
    'గోదావరీ ఉత్తరే, పూర్వసముద్ర తీరే', 'Godavari Uttare, Purva Samudra Teere', 'गोदावरी उत्तरे, पूर्वसमुद्र तीरे',
    'కాకినాడ నగరే, పీఠికాపుర సమీపే', 'Pithikapura Samipe', 'पीठिकापुर समीपे', 'Coastal city near Pithapuram.', 'telugu'),
  southCity('eluru', 'Eluru', 'ఏలూరు', 'Andhra Pradesh', 16.7107, 81.0952, 'ishanya',
    'కృష్ణా గోదావర్యోః మధ్యదేశే', 'Krishna Godavaryoh Madhyadeshe', 'कृष्णा गोदावर्योः मध्यदेशे',
    'హేలాపురే', 'Helapure', 'हेलापुरे', 'Between Krishna and Godavari rivers.', 'telugu'),
  southCity('ongole', 'Ongole', 'ఒంగోలు', 'Andhra Pradesh', 15.5057, 80.0499, 'agneya',
    'కృష్ణా పినాకిన్యోః మధ్యదేశే', 'Krishna Pinakinyoh Madhyadeshe', 'कृष्णा पिनाकिन्योः मध्यदेशे',
    'ఒంగోలు నగరే', 'Ongole Nagare', 'ओङ्गोलु नगरे', '', 'telugu'),
  southCity('nellore', 'Nellore', 'నెల్లూరు', 'Andhra Pradesh', 14.4426, 79.9865, 'agneya',
    'పినాకినీ (పెన్నా) నదీ దక్షిణతీరే', 'Pinakini Nadi Dakshina Teere', 'पिनाकिनी नदी दक्षिणतीरे',
    'సింహపురే', 'Simhapure', 'सिंहपुरे', 'Traditional name Vikrama Simhapuri.', 'telugu'),
  southCity('kurnool', 'Kurnool', 'కర్నూలు', 'Andhra Pradesh', 15.8281, 78.0373, 'nairuti',
    'తుంగభద్రా కృష్ణా సంగమ సమీపే', 'Tungabhadra Krishna Sangama Samipe', 'तुङ्गभद्रा कृष्णा सङ्गम समीपे',
    'కందనవోలు నగరే', 'Kandanavolu Nagare', 'कन्दनवोलु नगरे', 'Near Tungabhadra–Krishna confluence.', 'telugu'),
  southCity('kadapa', 'Kadapa', 'కడప', 'Andhra Pradesh', 14.4673, 78.8242, 'dakshina',
    'పినాకినీ నదీ తీరే', 'Pinakini Nadi Teere', 'पिनाकिनी नदी तीरे',
    'గడప నగరే', 'Gadapa Nagare', 'गडप नगरे', 'Directly south of Srisailam.', 'telugu'),
  southCity('anantapur', 'Anantapur', 'అనంతపురం', 'Andhra Pradesh', 14.6819, 77.6006, 'nairuti',
    'పినాకినీ తుంగభద్రయోః మధ్యదేశే', 'Pinakini Tungabhadrayoh Madhyadeshe', 'पिनाकिनी तुङ्गभद्रयोः मध्यदेशे',
    'అనంతపుర నగరే', 'Anantapur Nagare', 'अनन्तपुर नगरे', '', 'telugu'),
  southCity('srikakulam', 'Srikakulam', 'శ్రీకాకుళం', 'Andhra Pradesh', 18.2949, 83.8938, 'ishanya',
    'నాగావలీ తీరే, పూర్వసముద్ర తీరే', 'Nagavali Teere, Purva Samudra Teere', 'नागावली तीरे, पूर्वसमुद्र तीरे',
    'శ్రీకూర్మ అరసవల్లి సమీపే', 'Srikurma Arasavalli Samipe', 'श्रीकूर्म अरसवल्लि समीपे', 'Near Arasavalli Sun Temple & Srikurmam.', 'telugu'),

  // === SOUTH & WEST INDIA (32 locations) ===
  southCity('bengaluru', 'Bengaluru', 'బెంగళూరు', 'Karnataka', 12.9716, 77.5946, 'nairuti',
    'తుంగభద్రా కావేర్యోః మధ్యదేశే', 'Tungabhadra Kaveryoh Madhyadeshe', 'तुङ्गभद्रा कावेर्योः मध्यदेशे',
    'శ్రీశృంగగిరి సమీప ప్రాంతే, బెంగళూరు నగరే', 'Sri Shringagiri Samipa Prante', 'श्रीशृङ्गगिरि समीप प्रान्ते', 'Matches Hindu Dharma Chakram Bengaluru Sankalpam.', 'india'),
  southCity('mysuru', 'Mysuru', 'మైసూరు', 'Karnataka', 12.2958, 76.6394, 'nairuti',
    'కావేరీ దక్షిణతీరే', 'Kaveri Dakshina Teere', 'कावेरी दक्षिणतीरे',
    'మహిషూరు నగరే, చాముండీ పర్వత సమీపే', 'Mahishuru Nagare', 'महिषूरु नगरे', 'Near Chamundi Hill.', 'india'),
  southCity('mangaluru', 'Mangaluru', 'మంగళూరు', 'Karnataka', 12.9141, 74.8560, 'nairuti',
    'నేత్రావతీ తీరే, పశ్చిమసముద్ర తీరే', 'Netravati Teere, Pashchima Samudra Teere', 'नेत्रावती तीरे, पश्चिमसमुद्र तीरे',
    'మంగళాదేవీ క్షేత్రే', 'Mangaladevi Kshetre', 'मङ्गलादेवी क्षेत्रे', 'West coast city in Tulunadu.', 'india'),
  southCity('udupi', 'Udupi', 'ఉడుపి', 'Karnataka', 13.3409, 74.7421, 'nairuti',
    'పరశురామ క్షేత్రే, పశ్చిమసముద్ర తీరే', 'Parashurama Kshetre, Pashchima Samudra Teere', 'परशुराम क्षेत्रे, पश्चिमसमुद्र तीरे',
    'రౌప్యపీఠపురే, రజతపీఠే', 'Raupyapithapure', 'रौप्यपीठपुरे', 'Sri Krishna Matha Kshetra.', 'kshetra'),
  southCity('sringeri', 'Sringeri', 'శృంగేరి', 'Karnataka', 13.4167, 75.2564, 'nairuti',
    'తుంగా నదీ వామతీరే', 'Tunga Nadi Vamateere', 'तुङ्गा नदी वामतीरे',
    'శృంగగిరి మహాక్షేత్రే, శారదా సన్నిధౌ', 'Shringagiri Mahakshetre', 'शृङ्गगिरि महाक्षेत्रे', 'Dakshina Amnaya Sharada Peetham.', 'kshetra'),
  southCity('gokarna', 'Gokarna', 'గోకర్ణ', 'Karnataka', 14.5479, 74.3188, 'pashchima',
    'పశ్చిమసముద్ర తీరే, కోటితీర్థ సమీపే', 'Pashchima Samudra Teere', 'पश्चिमसमुद्र तीरे',
    'గోకర్ణ మండలే, భాస్కర క్షేత్రే', 'Gokarna Mandale, Bhaskara Kshetre', 'गोकर्ण मण्डले, भास्कर क्षेत्रे', 'Mahabaleshwara Kshetra on Arabian Sea.', 'kshetra'),
  southCity('hubballi', 'Hubballi-Dharwad', 'హుబ్బళ్ళి-ధార్వాడ్', 'Karnataka', 15.3647, 75.1240, 'pashchima',
    'తుంగభద్రా మలప్రభయోః మధ్యదేశే', 'Tungabhadra Malaprabhayoh Madhyadeshe', 'तुङ्गभद्रा मलप्रभयोः मध्यदेशे',
    'హుబ్బళ్ళి నగరే', 'Hubballi Nagare', 'हुब्बळ्ळि नगरे', '', 'india'),
  southCity('belagavi', 'Belagavi', 'బెలగావి', 'Karnataka', 15.8497, 74.4977, 'pashchima',
    'కృష్ణా మలప్రభయోః మధ్యదేశే', 'Krishna Malaprabhayoh Madhyadeshe', 'कृष्णा मलप्रभयोः मध्यदेशे',
    'వేణుగ్రామే', 'Venugrame', 'वेणुग्रामे', '', 'india'),
  southCity('mantralayam', 'Mantralayam', 'మంత్రాలయం', 'Andhra Pradesh', 15.9445, 77.4292, 'pashchima',
    'తుంగభద్రా నదీ తీరే', 'Tungabhadra Nadi Teere', 'तुङ्गभद्रा नदी तीरे',
    'మంత్రాలయ క్షేత్రే, శ్రీరాఘవేంద్ర సన్నిధౌ', 'Mantralaya Kshetre', 'मन्त्रालय क्षेत्रे', 'Sri Raghavendra Swamy Brindavanam.', 'kshetra'),
  southCity('chennai', 'Chennai', 'చెన్నై', 'Tamil Nadu', 13.0827, 80.2707, 'agneya',
    'కృష్ణా కావేర్యోః మధ్యదేశే, పూర్వసముద్ర తీరే', 'Krishna Kaveryoh Madhyadeshe, Purva Samudra Teere', 'कृष्णा कावेर्योः मध्यदेशे, पूर्वसमुद्र तीरे',
    'చెన్నపట్టణే, మైలాపుర సమీపే', 'Chennapattane', 'चेन्नपट्टणे', 'Matches Hindu Dharma Chakram Chennai Sankalpam.', 'india'),
  southCity('kanchipuram', 'Kanchipuram', 'కాంచీపురం', 'Tamil Nadu', 12.8342, 79.7036, 'agneya',
    'వేగవతీ తీరే, పాలార్ నదీ సమీపే', 'Vegavati Teere', 'वेगवती तीरे',
    'సత్యవ్రత క్షేత్రే, కాంచీపుర్యాం', 'Satyavrata Kshetre, Kanchipuryam', 'सत्यव्रत क्षेत्रे, काञ्चीपुर्यां', 'One of the Sapta Moksha Puris.', 'kshetra'),
  southCity('madurai', 'Madurai', 'మదురై', 'Tamil Nadu', 9.9252, 78.1198, 'dakshina',
    'వైగై నదీ తీరే', 'Vaigai Nadi Teere', 'वैगै नदी तीरे',
    'హలాస్య క్షేత్రే, మీనాక్షీ సన్నిధౌ', 'Halasya Kshetre', 'हालास्य क्षेत्रे', 'Meenakshi Sundareshwara Kshetra.', 'kshetra'),
  southCity('coimbatore', 'Coimbatore', 'కోయంబత్తూరు', 'Tamil Nadu', 11.0168, 76.9558, 'nairuti',
    'నోయ్యల్ తీరే, కావేరీ పశ్చిమదేశే', 'Noyyal Teere, Kaveri Pashchimadeshe', 'कावेरी पश्चिमदेशे',
    'కోవై నగరే', 'Kovai Nagare', 'कोवै नगरे', '', 'india'),
  southCity('trichy', 'Tiruchirappalli', 'తిరుచిరాపల్లి', 'Tamil Nadu', 10.7905, 78.7047, 'dakshina',
    'కావేరీ కొల్లడం నదీ మధ్యదేశే', 'Kaveri Kolladam Nadi Madhyadeshe', 'कावेरी मध्यदेशे',
    'శ్రీరంగ త్రిశిరాపురే', 'Sriranga Trishirapure', 'श्रीरङ्ग त्रिशिरापुरे', 'Near Srirangam.', 'kshetra'),
  southCity('rameswaram', 'Rameswaram', 'రామేశ్వరం', 'Tamil Nadu', 9.2876, 79.3129, 'dakshina',
    'దక్షిణ మహోదధి తీరే, రత్నాకర సమీపే', 'Dakshina Mahodadhi Teere', 'दक्षिण महोदधि तीरे',
    'సేతుబంధ రామేశ్వర మహాక్షేత్రే', 'Setubandha Rameshwara Mahakshetre', 'सेतुबन्ध रामेश्वर महाक्षेत्रे', 'Jyotirlinga & Char Dham.', 'kshetra'),
  southCity('kanyakumari', 'Kanyakumari', 'కన్యాకుమారి', 'Tamil Nadu', 8.0883, 77.5385, 'dakshina',
    'త్రిసముద్ర సంగమ తీరే', 'Trisamudra Sangama Teere', 'त्रिसमुद्र सङ्गम तीरे',
    'కన్యాకుమారీ క్షేత్రే', 'Kanyakumari Kshetre', 'कन्याकुमारी क्षेत्रे', 'Confluence of three seas.', 'kshetra'),
  southCity('kochi', 'Kochi', 'కొచ్చి', 'Kerala', 9.9312, 76.2673, 'nairuti',
    'పశ్చిమసముద్ర తీరే, పూర్ణా నదీ సమీపే', 'Pashchima Samudra Teere', 'पश्चिमसमुद्र तीरे',
    'గోశ్రీ నగరే, కేరళ దేశే', 'Goshri Nagare, Kerala Deshe', 'गोश्री नगरे, केरल देशे', '', 'india'),
  southCity('trivandrum', 'Thiruvananthapuram', 'తిరువనంతపురం', 'Kerala', 8.5241, 76.9366, 'dakshina',
    'పశ్చిమసముద్ర తీరే', 'Pashchima Samudra Teere', 'पश्चिमसमुद्र तीरे',
    'శ్యానందురపురే, అనంతపద్మనాభ సన్నిధౌ', 'Syanandurapure', 'स्यानन्दूरपुरे', 'Sri Ananta Padmanabhaswamy Kshetra.', 'kshetra'),
  southCity('kozhikode', 'Kozhikode', 'కోజికోడ్', 'Kerala', 11.2588, 75.7804, 'nairuti',
    'పశ్చిమసముద్ర తీరే', 'Pashchima Samudra Teere', 'पश्चिमसमुद्र तीरे',
    'కేరళ దేశే, కోజికోడ్ నగరే', 'Kerala Deshe', 'केरल देशे', '', 'india'),
  southCity('guruvayur', 'Guruvayur', 'గురువాయూరు', 'Kerala', 10.5940, 76.0401, 'nairuti',
    'భారతపుళా దక్షిణే, పశ్చిమసముద్ర సమీపే', 'Pashchima Samudra Samipe', 'पश्चिमसमुद्र समीपे',
    'గురువాయుపుర క్షేత్రే', 'Guruvayupura Kshetre', 'गुरुवायुपुर क्षेत्रे', '', 'kshetra'),
  southCity('mumbai', 'Mumbai', 'ముంబై', 'Maharashtra', 19.0760, 72.8777, 'vayavya',
    'సహ్యాద్రి పర్వత ప్రాంతే, పశ్చిమ మహాసాగర తీరే', 'Sahyadri Parvata Prante, Pashchima Mahasagara Teere', 'सह्याद्रि पर्वत प्रान्ते, पश्चिम महासागर तीरे',
    'ముంబాపురీ నగరే', 'Mumbapuri Nagare', 'मुम्बापुरी नगरे', 'West coast metropolis (Vindhyasya Pashchima / Srisailasya Vayavya).', 'india'),
  southCity('pune', 'Pune', 'పుణె', 'Maharashtra', 18.5204, 73.8567, 'vayavya',
    'ముథా మూలా నదీ తీరే, కృష్ణా గోదావర్యోః మధ్యదేశే', 'Mutha Mula Nadi Teere', 'मुथा मूला नदी तीरे',
    'పుణ్యపట్టణే', 'Punyapattane', 'पुण्यपट्टणे', 'Traditional name Punyapattana.', 'india'),
  southCity('nagpur', 'Nagpur', 'నాగ్‌పూర్', 'Maharashtra', 21.1458, 79.0882, 'uttara',
    'నర్మదా గోదావర్యోః మధ్యదేశే', 'Narmada Godavaryoh Madhyadeshe', 'नर्मदा गोदावर्योः मध्यदेशे',
    'నాగపుర నగరే', 'Nagapura Nagare', 'नागपुर नगरे', '', 'india'),
  southCity('nashik', 'Nashik', 'నాసిక్', 'Maharashtra', 19.9975, 73.7898, 'vayavya',
    'గోదావరీ నదీ తీరే', 'Godavari Nadi Teere', 'गोदावरी नदी तीरे',
    'పంచవటీ క్షేత్రే, త్ర్యంబక సమీపే', 'Panchavati Kshetre', 'पञ्चवटी क्षेत्रे', 'Origin region of Godavari & Jyotirlinga.', 'kshetra'),
  southCity('shirdi', 'Shirdi', 'షిర్డీ', 'Maharashtra', 19.7645, 74.4762, 'vayavya',
    'గోదావరీ దక్షిణతీరే', 'Godavari Dakshina Teere', 'गोदावरी दक्षिणतीरे',
    'శిరిడీ క్షేత్రే', 'Shirdi Kshetre', 'शिरडी क्षेत्रे', '', 'kshetra'),
  southCity('kolhapur', 'Kolhapur', 'కొల్హాపూర్', 'Maharashtra', 16.7050, 74.2433, 'pashchima',
    'పంచగంగా తీరే, కృష్ణా సమీపే', 'Panchaganga Teere', 'पञ्चगङ्गा तीरे',
    'కరవీరపురే, మహాలక్ష్మీ సన్నిధౌ', 'Karavirapure', 'करवीरपुरे', 'Shaktipeetha Kshetra.', 'kshetra'),
  southCity('goa', 'Goa (Panaji)', 'గోవా (పణజి)', 'Goa', 15.4909, 73.8278, 'pashchima',
    'పశ్చిమసముద్ర తీరే, మాండవీ తీరే', 'Pashchima Samudra Teere', 'पश्चिमसमुद्र तीरे',
    'గోమంతక దేశే', 'Gomantaka Deshe', 'गोमन्तक देशे', '', 'india'),
  northCity('ahmedabad', 'Ahmedabad', 'అహ్మదాబాద్', 'Gujarat', 23.0225, 72.5714,
    'సాబ్రమతీ నదీ తీరే', 'Sabarmati Nadi Teere', 'साब्रमती नदी तीरे',
    'కర్ణావతీ నగరే, గుర్జర దేశే', 'Karnavati Nagare, Gurjara Deshe', 'कर्णावती नगरे, गुर्जर देशे', '', 'india', 'vindhyaW'),
  northCity('surat', 'Surat', 'సూరత్', 'Gujarat', 21.1702, 72.8311,
    'తపతీ నదీ తీరే, పశ్చిమసముద్ర తీరే', 'Tapati Nadi Teere, Pashchima Samudra Teere', 'तपती नदी तीरे',
    'సూర్యపురే', 'Suryapure', 'सूर्यपुरे', '', 'india', 'vindhyaW'),
  northCity('vadodara', 'Vadodara', 'వడోదర', 'Gujarat', 22.3072, 73.1812,
    'విశ్వామిత్రీ తీరే, నర్మదా ఉత్తరే', 'Vishvamitri Teere', 'विश्वामित्री तीरे',
    'వటపత్రపురే', 'Vatapatrapure', 'वटपत्रपुरे', '', 'india', 'vindhyaW'),
  northCity('dwarka', 'Dwarka', 'ద్వారక', 'Gujarat', 22.2442, 68.9685,
    'గోమతీ తీరే, పశ్చిమ మహాసాగర తీరే', 'Gomati Teere, Pashchima Mahasagara Teere', 'गोमती तीरे, पश्चिम महासागर तीरे',
    'ద్వారకాపుర్యాం, మోక్షపురీ క్షేత్రే', 'Dvarakapuryam', 'द्वारकापुर्यां', 'One of the Char Dham & Sapta Puri.', 'kshetra', 'vindhyaW'),
  northCity('somnath', 'Somnath', 'సోమనాథ్', 'Gujarat', 20.8880, 70.4012,
    'త్రివేణీ సంగమ సమీపే, పశ్చిమసముద్ర తీరే', 'Pashchima Samudra Teere', 'पश्चिमसमुद्र तीरे',
    'ప్రభాస క్షేత్రే, సౌరాష్ట్ర దేశే', 'Prabhasa Kshetre', 'प्रभास क्षेत्रे', 'First Jyotirlinga.', 'kshetra', 'vindhyaW'),

  // === NORTH, CENTRAL & EAST INDIA (31 locations) ===
  northCity('delhi', 'Delhi / NCR', 'ఢిల్లీ', 'Delhi', 28.6139, 77.2090,
    'యమునా నదీ పశ్చిమతీరే', 'Yamuna Nadi Pashchima Teere', 'यमुना नदी पश्चिमतीरे',
    'ఇంద్రప్రస్థ నగరే, కురుక్షేత్ర సమీపే', 'Indraprastha Nagare', 'इन्द्रप्रस्थ नगरे', 'North of Vindhyas in Aryavarta.', 'india'),
  northCity('noida', 'Noida', 'నోయిడా', 'Uttar Pradesh', 28.5355, 77.3910,
    'గంగా యమునయోః మధ్యదేశే', 'Ganga Yamunayoh Madhyadeshe', 'गङ्गा यमुनयोः मध्यदेशे',
    'ఇంద్రప్రస్థ సమీపే', 'Indraprastha Samipe', 'इन्द्रप्रस्थ समीपे', 'In the Ganga–Yamuna Doab.', 'india'),
  northCity('gurugram', 'Gurugram', 'గురుగ్రామ్', 'Haryana', 28.4595, 77.0266,
    'యమునా పశ్చిమదేశే', 'Yamuna Pashchimadeshe', 'यमुना पश्चिमदेशे',
    'గురుగ్రామ నగరే, ద్రోణాచార్య క్షేత్రే', 'Gurugrama Nagare', 'गुरुग्राम नगरे', '', 'india'),
  northCity('varanasi', 'Kashi (Varanasi)', 'కాశీ (వారణాసి)', 'Uttar Pradesh', 25.3176, 82.9739,
    'భాగీరథ్యాః పశ్చిమతీరే, వరుణా అసియోః మధ్యే', 'Bhagirathyah Pashchima Teere, Varuna Asiyoh Madhye', 'भागीरथ्याः पश्चिमतीरे, वरुणा असियोः मध्ये',
    'అవిముక్త వారణాసీ క్షేత్రే, ఆనందవనే', 'Avimukta Varanasi Kshetre', 'अविमुक्त वाराणसी क्षेत्रे', 'Classic Kashi Sankalpam.', 'kshetra'),
  northCity('prayagraj', 'Prayagraj', 'ప్రయాగరాజ్', 'Uttar Pradesh', 25.4358, 81.8463,
    'గంగా యమునా సరస్వతీ త్రివేణీ సంగమే', 'Ganga Yamuna Sarasvati Triveni Sangame', 'गङ्गा यमुना सरस्वती त्रिवेणी सङ्गमे',
    'ప్రయాగ మహాక్షేత్రే, బ్రహ్మావర్తైక దేశే', 'Prayaga Mahakshetre', 'प्रयाग महाक्षेत्रे', 'Sacred confluence of Ganga, Yamuna, and Saraswati.', 'kshetra'),
  northCity('ayodhya', 'Ayodhya', 'అయోధ్య', 'Uttar Pradesh', 26.7922, 82.1998,
    'సరయూ నదీ దక్షిణతీరే', 'Sarayu Nadi Dakshina Teere', 'सरयू नदी दक्षिणतीरे',
    'అయోధ్యాపుర్యాం, కోసల దేశే', 'Ayodhyapuryam, Kosala Deshe', 'अयोध्यापुर्यां, कोसल देशे', 'Birthplace of Sri Rama.', 'kshetra'),
  northCity('haridwar', 'Haridwar', 'హరిద్వార్', 'Uttarakhand', 29.9457, 78.1642,
    'భాగీరథ్యాః పశ్చిమతీరే', 'Bhagirathyah Pashchima Teere', 'भागीरथ्याः पश्चिमतीरे',
    'మాయాపుర్యాం, దక్షప్రజాపతి క్షేత్రే', 'Mayapuryam', 'मायापुर्यां', 'Gateway to Garhwal Himalayas.', 'kshetra'),
  northCity('rishikesh', 'Rishikesh', 'ఋషికేశ్', 'Uttarakhand', 30.0869, 78.2676,
    'భాగీరథ్యాః తీరే', 'Bhagirathyah Teere', 'भागीरथ्याः तीरे',
    'హృషీకేశ తపోభూమౌ, కేదారఖండే', 'Hrishikesha Tapobhumau', 'हृषीकेश तपोभूमौ', '', 'kshetra'),
  northCity('badrinath', 'Badrinath', 'బదరీనాథ్', 'Uttarakhand', 30.7433, 79.4938,
    'అలకనందా నదీ తీరే', 'Alakananda Nadi Teere', 'अलकनन्दा नदी तीरे',
    'బదరికాశ్రమే, నరనారాయణ పర్వత మధ్యే', 'Badarikashrame', 'बदरिकाश्रमे', 'Sacred Char Dham in Himalayas.', 'kshetra'),
  northCity('kedarnath', 'Kedarnath', 'కేదార్‌నాథ్', 'Uttarakhand', 30.7352, 79.0669,
    'మందాకినీ నదీ తీరే', 'Mandakini Nadi Teere', 'मन्दाकिनी नदी तीरे',
    'కేదారఖండే, జ్యోతిర్లింగ క్షేత్రే', 'Kedarakhande', 'केदारखण्डे', '', 'kshetra'),
  northCity('mathura', 'Mathura', 'మధుర', 'Uttar Pradesh', 27.4924, 77.6737,
    'యమునా నదీ దక్షిణతీరే', 'Yamuna Nadi Dakshina Teere', 'यमुना नदी दक्षिणतीरे',
    'వ్రజమండలే, మధురాపుర్యాం', 'Vrajamandale, Mathurapuryam', 'व्रजमण्डले, मथुरापुर्यां', 'Birthplace of Sri Krishna.', 'kshetra'),
  northCity('agra', 'Agra', 'ఆగ్రా', 'Uttar Pradesh', 27.1767, 78.0081,
    'యమునా నదీ తీరే', 'Yamuna Nadi Teere', 'यमुना नदी तीरे',
    'వ్రజమండల సమీపే', 'Vrajamandala Samipe', 'व्रजमण्डल समीपे', '', 'india'),
  northCity('lucknow', 'Lucknow', 'లక్నో', 'Uttar Pradesh', 26.8467, 80.9462,
    'గోమతీ నదీ తీరే', 'Gomati Nadi Teere', 'गोमती नदी तीरे',
    'లక్ష్మణపురే, కోసల దేశే', 'Lakshmanapure', 'लक्ष्मणपुरे', '', 'india'),
  northCity('kanpur', 'Kanpur', 'కాన్పూర్', 'Uttar Pradesh', 26.4499, 80.3319,
    'గంగా నదీ దక్షిణతీరే', 'Ganga Nadi Dakshina Teere', 'गङ्गा नदी दक्षिणतीरे',
    'కాన్పుర నగరే, బ్రహ్మావర్త సమీపే', 'Kanpur Nagare', 'कानपुर नगरे', '', 'india'),
  northCity('jaipur', 'Jaipur', 'జైపూర్', 'Rajasthan', 26.9124, 75.7873,
    'చర్మణ్వతీ పశ్చిమదేశే', 'Charmanvati Pashchimadeshe', 'चर्मण्वती पश्चिमदेशे',
    'జయపుర నగరే, మత్స్యదేశే', 'Jayapura Nagare, Matsyadeshe', 'जयपुर नगरे, मत्स्यदेशे', '', 'india'),
  northCity('udaipur', 'Udaipur', 'ఉదయ్‌పూర్', 'Rajasthan', 24.5854, 73.7125,
    'ఆరావలీ పర్వత ప్రాంతే', 'Aravali Parvata Prante', 'अरावली पर्वत प्रान्ते',
    'ఉదయపుర నగరే, మేదపాట దేశే', 'Udayapura Nagare', 'उदयपुर नगरे', '', 'india'),
  northCity('pushkar', 'Pushkar', 'పుష్కర్', 'Rajasthan', 26.4897, 74.5511,
    'పుష్కర తీర్థ సమీపే', 'Pushkara Tirtha Samipe', 'पुष्कर तीर्थ समीपे',
    'పుష్కర మహాక్షేత్రే, బ్రహ్మ సన్నిధౌ', 'Pushkara Mahakshetre', 'पुष्कर महाक्षेत्रे', '', 'kshetra'),
  northCity('bhopal', 'Bhopal', 'భోపాల్', 'Madhya Pradesh', 23.2599, 77.4126,
    'నర్మదా ఉత్తరదేశే, వింధ్య పర్వత ప్రాంతే', 'Narmada Uttara Deshe', 'नर्मदा उत्तरदेशे',
    'భోజపాల నగరే, మాళవ దేశే', 'Bhojapala Nagare', 'भोजपाल नगरे', '', 'india'),
  northCity('indore', 'Indore', 'ఇండోర్', 'Madhya Pradesh', 22.7196, 75.8577,
    'నర్మదా ఉత్తరే, మాళవ దేశే', 'Narmada Uttare, Malava Deshe', 'नर्मदा उत्तरे, मालव देशे',
    'ఇంద్రపురే (ఇందూరు)', 'Indrapure', 'इन्द्रपुरे', '', 'india'),
  northCity('ujjain', 'Ujjain', 'ఉజ్జయిని', 'Madhya Pradesh', 23.1765, 75.7885,
    'క్షిప్రా నదీ తీరే', 'Kshipra Nadi Teere', 'क्षिप्रा नदी तीरे',
    'అవంతికాపుర్యాం, మహాకాళ క్షేత్రే', 'Avantikapuryam, Mahakala Kshetre', 'अवन्तिकापुर्यां, महाकाल क्षेत्रे', 'Prime meridian of ancient Indian astronomy.', 'kshetra'),
  northCity('kolkata', 'Kolkata', 'కోల్‌కతా', 'West Bengal', 22.5726, 88.3639,
    'భాగీరథీ పూర్వతీరే', 'Bhagirathi Purva Teere', 'भागीरथी पूर्वतीरे',
    'కాళీఘాట క్షేత్ర సమీపే, వంగదేశే', 'Kalighata Kshetra Samipe, Vangadeshe', 'कालीघाट क्षेत्र समीपे, वङ्गदेशे', '', 'india', 'vindhyaE'),
  northCity('bhubaneswar', 'Bhubaneswar', 'భువనేశ్వర్', 'Odisha', 20.2961, 85.8245,
    'మహానదీ దక్షిణదేశే, పూర్వసముద్ర సమీపే', 'Mahanadi Dakshinadeshe', 'महानदी दक्षिणदेशे',
    'ఏకామ్ర క్షేత్రే, ఉత్కళ దేశే', 'Ekamra Kshetre, Utkala Deshe', 'एकम्र क्षेत्रे, उत्कल देशे', '', 'kshetra', 'vindhyaE'),
  northCity('puri', 'Puri', 'పురి', 'Odisha', 19.8135, 85.8312,
    'మహోదధి తీరే', 'Mahodadhi Teere', 'महोदधि तीरे',
    'శ్రీపురుషోత్తమ క్షేత్రే, ఉత్కళ దేశే', 'Sri Purushottama Kshetre', 'श्रीपुरुषोत्तम क्षेत्रे', 'Jagannath Puri Char Dham.', 'kshetra', 'vindhyaE'),
  northCity('cuttack', 'Cuttack', 'కటక్', 'Odisha', 20.4625, 85.8830,
    'మహానదీ తీరే', 'Mahanadi Teere', 'महानदी तीरे',
    'కటక నగరే, ఉత్కళ దేశే', 'Kataka Nagare, Utkala Deshe', 'कटक नगरे, उत्कल देशे', '', 'india', 'vindhyaE'),
  northCity('patna', 'Patna', 'పట్నా', 'Bihar', 25.5941, 85.1376,
    'గంగా దక్షిణతీరే', 'Ganga Dakshina Teere', 'गङ्गा दक्षिणतीरे',
    'పాటలీపుత్రే, మగధ దేశే', 'Pataliputre, Magadha Deshe', 'पाटलीपुत्रे, मगध देशे', '', 'india'),
  northCity('gaya', 'Gaya', 'గయ', 'Bihar', 24.7914, 85.0002,
    'ఫల్గుణీ నదీ తీరే', 'Phalguni Nadi Teere', 'फल्गुनी नदी तीरे',
    'గయా మహాక్షేత్రే, విష్ణుపాద సన్నిధౌ', 'Gaya Mahakshetre', 'गया महाक्षेत्रे', '', 'kshetra'),
  northCity('ranchi', 'Ranchi', 'రాంచీ', 'Jharkhand', 23.3441, 85.3096,
    'సువర్ణరేఖా నదీ సమీపే', 'Suvarnarekha Nadi Samipe', 'सुवर्णरेखा नदी समीपे',
    'జార్ఖండ ప్రాంతే', 'Jharkhanda Prante', 'झारखण्ड प्रान्ते', '', 'india', 'vindhyaE'),
  northCity('guwahati', 'Guwahati', 'గువాహటి', 'Assam', 26.1445, 91.7362,
    'బ్రహ్మపుత్రా నదీ దక్షిణతీరే', 'Brahmaputra Nadi Dakshina Teere', 'ब्रह्मपुत्रा नदी दक्षिणतीरे',
    'ప్రాగ్జ్యోతిషపురే, కామరూప దేశే', 'Pragjyotishapure, Kamarupa Deshe', 'प्राग्ज्योतिषपुरे, कामरूप देशे', 'Near Kamakhya Shaktipeetha.', 'india'),
  northCity('chandigarh', 'Chandigarh', 'చండీగఢ్', 'Chandigarh', 30.7333, 76.7794,
    'సప్తసింధు ప్రాంతే', 'Saptasindhu Prante', 'सप्तसिन्धु प्रान्ते',
    'చండీగఢ నగరే', 'Chandigarh Nagare', 'चण्डीगढ नगरे', '', 'india'),
  northCity('amritsar', 'Amritsar', 'అమృత్‌సర్', 'Punjab', 31.6340, 74.8723,
    'పంచనద దేశే', 'Panchanada Deshe', 'पञ्चनद देशे',
    'రామదాసపురే', 'Ramadasapure', 'रामदासपुरे', '', 'india'),
  northCity('srinagar', 'Srinagar', 'శ్రీనగర్', 'Jammu & Kashmir', 34.0837, 74.7973,
    'వితస్తా (జీలం) నదీ తీరే', 'Vitasta Nadi Teere', 'वितस्ता नदी तीरे',
    'కాశ్మీర దేశే, శ్రీనగరే', 'Kashmira Deshe, Srinagare', 'काश्मीर देशे, श्रीनगरे', '', 'india'),

  // === INTERNATIONAL TRAVEL DESTINATIONS (42 locations) ===
  // USA (15)
  intlCity('new_york', 'New York', 'న్యూయార్క్', 'USA', 40.7128, -74.0060, 'America/New_York', 'north_america',
    'న్యూయార్క్ నగరే, హడ్సన్ తీరే', 'New York Nagare', 'न्यूयार्क नगरे', 'అట్లాంటిక్ మహాసాగర సమీపే', 'Atlantic Mahasagara Samipe', 'अटलाण्टिक महासागर समीपे'),
  intlCity('edison', 'Edison (New Jersey)', 'ఎడిసన్ (న్యూజెర్సీ)', 'USA', 40.5187, -74.4121, 'America/New_York', 'north_america',
    'న్యూజెర్సీ రాష్ట్రే, ఎడిసన్ నగరే', 'New Jersey Rashtre, Edison Nagare', 'न्यूजर्सी राष्ट्रे, एडिसन नगरे', 'అట్లాంటిక్ మహాసాగర సమీపే', 'Atlantic Mahasagara Samipe', 'अटलाण्टिक महासागर समीपे'),
  intlCity('boston', 'Boston', 'బోస్టన్', 'USA', 42.3601, -71.0589, 'America/New_York', 'north_america',
    'బోస్టన్ నగరే', 'Boston Nagare', 'बोस्टन नगरे', 'అట్లాంటిక్ మహాసాగర తీరే', 'Atlantic Mahasagara Teere', 'अटलाण्टिक महासागर तीरे'),
  intlCity('dc', 'Washington, D.C.', 'వాషింగ్టన్ డి.సి.', 'USA', 38.9072, -77.0369, 'America/New_York', 'north_america',
    'వాషింగ్టన్ నగరే, పోటోమ్యాక్ తీరే', 'Washington Nagare', 'वाशिङ्गटन नगरे', 'అట్లాంటిక్ మహాసాగర సమీపే', 'Atlantic Mahasagara Samipe', 'अटलाण्टिक महासागर समीपे'),
  intlCity('atlanta', 'Atlanta', 'అట్లాంటా', 'USA', 33.7490, -84.3880, 'America/New_York', 'north_america',
    'అట్లాంటా నగరే, జార్జియా రాష్ట్రే', 'Atlanta Nagare', 'अटलाण्टा नगरे', 'అట్లాంటిక్-మెక్సికో సాగర మధ్యే', 'Atlantic-Mexico Sagara Madhye', 'अटलाण्टिक-मेक्सिको सागर मध्ये'),
  intlCity('chicago', 'Chicago', 'చికాగో', 'USA', 41.8781, -87.6298, 'America/Chicago', 'north_america',
    'చికాగో నగరే, మిచిగాన్ సరస్సమీపే', 'Chicago Nagare', 'शिकागो नगरे', 'మహాసరస్సమీపే (మిస్సిసిపీ ప్రాంతే)', 'Mississippi Prante', 'मिस्सीसिपी प्रान्ते'),
  intlCity('dallas', 'Dallas', 'డల్లాస్', 'USA', 32.7767, -96.7970, 'America/Chicago', 'north_america',
    'డల్లాస్ నగరే, టెక్సాస్ రాష్ట్రే', 'Dallas Nagare, Texas Rashtre', 'डल्लास नगरे, टेक्सास राष्ट्रे', 'మిస్సిసిపీ నదీ పశ్చిమదేశే', 'Mississippi Pashchimadeshe', 'मिस्सीसिपी पश्चिमदेशे'),
  intlCity('houston', 'Houston', 'హ్యూస్టన్', 'USA', 29.7604, -95.3698, 'America/Chicago', 'north_america',
    'హ్యూస్టన్ నగరే, టెక్సాస్ రాష్ట్రే', 'Houston Nagare, Texas Rashtre', 'ह्यूस्टन नगरे, टेक्सास राष्ट्रे', 'మెక్సికో సాగర సమీపే', 'Mexico Sagara Samipe', 'मेक्सिको सागर समीपे'),
  intlCity('austin', 'Austin', 'ఆస్టిన్', 'USA', 30.2672, -97.7431, 'America/Chicago', 'north_america',
    'ఆస్టిన్ నగరే, టెక్సాస్ రాష్ట్రే', 'Austin Nagare, Texas Rashtre', 'आस्टिन नगरे, टेक्सास राष्ट्रे', 'మెక్సికో సాగర ఉత్తరదేశే', 'Mexico Sagara Uttaradeshe', 'मेक्सिको सागर उत्तरदेशे'),
  intlCity('denver', 'Denver', 'డెన్వర్', 'USA', 39.7392, -104.9903, 'America/Denver', 'north_america',
    'డెన్వర్ నగరే, రాకీ పర్వత సమీపే', 'Denver Nagare, Rocky Parvata Samipe', 'डेन्वर नगरे, रॉकी पर्वत समीपे', 'ప్రశాంత అట్లాంటిక్ సాగర మధ్యే', 'Prashanta Atlantic Sagara Madhye', 'प्रशान्त अटलाण्टिक सागर मध्ये'),
  intlCity('phoenix', 'Phoenix', 'ఫీనిక్స్', 'USA', 33.4484, -112.0740, 'America/Phoenix', 'north_america',
    'ఫీనిక్స్ నగరే, అరిజోనా రాష్ట్రే', 'Phoenix Nagare', 'फीनिक्स नगरे', 'ప్రశాంత మహాసాగర పూర్వదేశే', 'Prashanta Mahasagara Purvadeshe', 'प्रशान्त महासागर पूर्वदेशे'),
  intlCity('seattle', 'Seattle', 'సియాటిల్', 'USA', 47.6062, -122.3321, 'America/Los_Angeles', 'north_america',
    'సియాటిల్ నగరే, వాషింగ్టన్ రాష్ట్రే', 'Seattle Nagare', 'सियाटल नगरे', 'ప్రశాంత మహాసాగర తీరే', 'Prashanta Mahasagara Teere', 'प्रशान्त महासागर तीरे'),
  intlCity('bayarea', 'San Francisco / Bay Area', 'శాన్ ఫ్రాన్సిస్కో (బే ఏరియా)', 'USA', 37.3382, -121.8863, 'America/Los_Angeles', 'north_america',
    'కాలిఫోర్నియా రాష్ట్రే, బే ఏరియా నగరే', 'California Rashtre, Bay Area Nagare', 'कैलिफोर्निया राष्ट्रे', 'ప్రశాంత మహాసాగర తీరే', 'Prashanta Mahasagara Teere', 'प्रशान्त महासागर तीरे'),
  intlCity('los_angeles', 'Los Angeles', 'లాస్ ఏంజిల్స్', 'USA', 34.0522, -118.2437, 'America/Los_Angeles', 'north_america',
    'లాస్ ఏంజిల్స్ నగరే, కాలిఫోర్నియా రాష్ట్రే', 'Los Angeles Nagare', 'लॉस एञ्जिल्स नगरे', 'ప్రశాంత మహాసాగర తీరే', 'Prashanta Mahasagara Teere', 'प्रशान्त महासागर तीरे'),
  intlCity('san_diego', 'San Diego', 'శాన్ డియాగో', 'USA', 32.7157, -117.1611, 'America/Los_Angeles', 'north_america',
    'శాన్ డియాగో నగరే', 'San Diego Nagare', 'सैन डियागो नगरे', 'ప్రశాంత మహాసాగర తీరే', 'Prashanta Mahasagara Teere', 'प्रशान्त महासागर तीरे'),

  // Canada (4)
  intlCity('toronto', 'Toronto', 'టొరంటో', 'Canada', 43.6532, -79.3832, 'America/Toronto', 'north_america',
    'టొరంటో నగరే, కెనడా దేశే', 'Toronto Nagare, Canada Deshe', 'टोरोण्टो नगरे, कनाडा देशे', 'అంటారియో సరస్తీరే', 'Ontario Sarasteere', 'ओण्टारियो सरस्तीरे'),
  intlCity('vancouver', 'Vancouver', 'వాంకోవర్', 'Canada', 49.2827, -123.1207, 'America/Vancouver', 'north_america',
    'వాంకోవర్ నగరే, కెనడా దేశే', 'Vancouver Nagare, Canada Deshe', 'वैङ्कूवर नगरे, कनाडा देशे', 'ప్రశాంత మహాసాగర తీరే', 'Prashanta Mahasagara Teere', 'प्रशान्त महासागर तीरे'),
  intlCity('montreal', 'Montreal', 'మాంట్రియల్', 'Canada', 45.5017, -73.5673, 'America/Toronto', 'north_america',
    'మాంట్రియల్ నగరే, కెనడా దేశే', 'Montreal Nagare, Canada Deshe', 'मॉण्ट्रियल नगरे', 'సెయింట్ లారెన్స్ నదీ తీరే', 'St. Lawrence Nadi Teere', 'अटलाण्टिक समीपे'),
  intlCity('calgary', 'Calgary', 'కాల్గరీ', 'Canada', 51.0447, -114.0719, 'America/Edmonton', 'north_america',
    'కాల్గరీ నగరే, కెనడా దేశే', 'Calgary Nagare, Canada Deshe', 'कैल्गरी नगरे', 'రాకీ పర్వత సమీపే', 'Rocky Parvata Samipe', 'रॉकी पर्वत समीपे'),

  // UK & Europe (12)
  intlCity('london', 'London', 'లండన్', 'UK', 51.5072, -0.1276, 'Europe/London', 'uk',
    'లండన్ మహానగరే, థేమ్స్ నదీ తీరే', 'London Mahanagare, Thames Teere', 'लण्डन महानगरे, थेम्स नदी तीरे', 'అట్లాంటిక్ మహాసాగర సమీపే', 'Atlantic Mahasagara Samipe', 'अटलाण्टिक महासागर समीपे'),
  intlCity('birmingham', 'Birmingham', 'బర్మింగ్‌హామ్', 'UK', 52.4862, -1.8904, 'Europe/London', 'uk',
    'బర్మింగ్‌హామ్ నగరే', 'Birmingham Nagare', 'बर्मिङ्घम नगरे', 'అట్లాంటిక్ మహాసాగర సమీపే', 'Atlantic Mahasagara Samipe', 'अटलाण्टिक महासागर समीपे'),
  intlCity('edinburgh', 'Edinburgh', 'ఎడిన్‌బర్గ్', 'UK', 55.9533, -3.1883, 'Europe/London', 'uk',
    'ఎడిన్‌బర్గ్ నగరే', 'Edinburgh Nagare', 'एडिनबर्ग नगरे', 'ఉత్తర సముద్ర తీరే', 'Uttara Samudra Teere', 'उत्तर समुद्र तीरे'),
  intlCity('dublin', 'Dublin', 'డబ్లిన్', 'Ireland', 53.3498, -6.2603, 'Europe/Dublin', 'uk',
    'డబ్లిన్ నగరే, ఐర్లాండ్ దేశే', 'Dublin Nagare, Ireland Deshe', 'डबलिन नगरे', 'అట్లాంటిక్ మహాసాగర సమీపే', 'Atlantic Mahasagara Samipe', 'अटलाण्टिक महासागर समीपे'),
  intlCity('paris', 'Paris', 'పారిస్', 'France', 48.8566, 2.3522, 'Europe/Paris', 'europe',
    'పారిస్ నగరే, ఫ్రాన్స్ దేశే', 'Paris Nagare, France Deshe', 'पेरिस नगरे, फ्रान्स देशे', 'సేన్ నదీ తీరే', 'Seine Nadi Teere', 'अटलाण्टिक समीपे'),
  intlCity('frankfurt', 'Frankfurt', 'ఫ్రాంక్‌ఫర్ట్', 'Germany', 50.1109, 8.6821, 'Europe/Berlin', 'europe',
    'ఫ్రాంక్‌ఫర్ట్ నగరే, జర్మనీ దేశే', 'Frankfurt Nagare, Germany Deshe', 'फ्रैङ्कफर्ट नगरे', 'మెయిన్ నదీ తీరే', 'Main Nadi Teere', 'यूरोप मध्यदेशे'),
  intlCity('munich', 'Munich', 'మ్యూనిచ్', 'Germany', 48.1351, 11.5820, 'Europe/Berlin', 'europe',
    'మ్యూనిచ్ నగరే, జర్మనీ దేశే', 'Munich Nagare, Germany Deshe', 'म्यूनिख नगरे', 'ఆల్ప్స్ పర్వత ఉత్తరదేశే', 'Alps Parvata Uttaradeshe', 'आल्प्स पर्वत उत्तरदेशे'),
  intlCity('amsterdam', 'Amsterdam', 'ఆమ్‌స్టర్‌డామ్', 'Netherlands', 52.3676, 4.9041, 'Europe/Amsterdam', 'europe',
    'ఆమ్‌స్టర్‌డామ్ నగరే', 'Amsterdam Nagare', 'एम्स्टर्डम नगरे', 'ఉత్తర సముద్ర తీరే', 'Uttara Samudra Teere', 'उत्तर समुद्र तीरे'),
  intlCity('zurich', 'Zurich', 'జ్యూరిచ్', 'Switzerland', 47.3769, 8.5417, 'Europe/Zurich', 'europe',
    'జ్యూరిచ్ నగరే, స్విట్జర్లాండ్ దేశే', 'Zurich Nagare', 'ज्यूरिख नगरे', 'ఆల్ప్స్ పర్వత ప్రాంతే', 'Alps Parvata Prante', 'आल्प्स पर्वत प्रान्ते'),
  intlCity('milan', 'Milan', 'మిలాన్', 'Italy', 45.4642, 9.1900, 'Europe/Rome', 'europe',
    'మిలాన్ నగరే, ఇటలీ దేశే', 'Milan Nagare', 'मिलान नगरे', 'మధ్యధరా సముద్ర ఉత్తరదేశే', 'Madhyadhara Samudra Uttaradeshe', 'मध्यधरा समुद्र उत्तरदेशे'),
  intlCity('madrid', 'Madrid', 'మాడ్రిడ్', 'Spain', 40.4168, -3.7038, 'Europe/Madrid', 'europe',
    'మాడ్రిడ్ నగరే, స్పెయిన్ దేశే', 'Madrid Nagare', 'मैड्रिड नगरे', 'అట్లాంటిక్ మధ్యధరా మధ్యే', 'Atlantic Madhyadhara Madhye', 'अटलाण्टिक मध्यधरा मध्ये'),
  intlCity('stockholm', 'Stockholm', 'స్టాక్‌హోమ్', 'Sweden', 59.3293, 18.0686, 'Europe/Stockholm', 'europe',
    'స్టాక్‌హోమ్ నగరే, స్వీడన్ దేశే', 'Stockholm Nagare', 'स्टॉकहोम नगरे', 'బాల్టిక్ సముద్ర తీరే', 'Baltic Samudra Teere', 'बाल्टिक समुद्र तीरे'),

  // Middle East (5)
  intlCity('dubai', 'Dubai', 'దుబాయ్', 'UAE', 25.2048, 55.2708, 'Asia/Dubai', 'middle_east',
    'దుబాయ్ నగరే, అరబ్ దేశే', 'Dubai Nagare', 'दुबई नगरे', 'పారసీక ఉపసాగర తీరే', 'Parasika Upasagara Teere', 'पारसीक उपसागर तीरे'),
  intlCity('abu_dhabi', 'Abu Dhabi', 'అబుదాబి', 'UAE', 24.4539, 54.3773, 'Asia/Dubai', 'middle_east',
    'అబుదాబి నగరే, అరబ్ దేశే', 'Abu Dhabi Nagare', 'अबुधाबी नगरे', 'పారసీక ఉపసాగర తీరే', 'Parasika Upasagara Teere', 'पारसीक उपसागर तीरे'),
  intlCity('doha', 'Doha', 'దోహా', 'Qatar', 25.2854, 51.5310, 'Asia/Qatar', 'middle_east',
    'దోహా నగరే, ఖతార్ దేశే', 'Doha Nagare, Qatar Deshe', 'दोहा नगरे', 'పారసీక ఉపసాగర తీరే', 'Parasika Upasagara Teere', 'पारसीक उपसागर तीरे'),
  intlCity('riyadh', 'Riyadh', 'రియాద్', 'Saudi Arabia', 24.7136, 46.6753, 'Asia/Riyadh', 'middle_east',
    'రియాద్ నగరే', 'Riyadh Nagare', 'रियाध नगरे', 'అరబ్ మరుభూమి మధ్యే', 'Arab Desha Madhye', 'अरब देश मध्ये'),
  intlCity('muscat', 'Muscat', 'మస్కట్', 'Oman', 23.5880, 58.3829, 'Asia/Muscat', 'middle_east',
    'మస్కట్ నగరే, ఒమన్ దేశే', 'Muscat Nagare, Oman Deshe', 'मस्कट नगरे', 'అరేబియా సముద్ర తీరే', 'Arabia Samudra Teere', 'अरब सागर तीरे'),

  // Asia-Pacific & Africa (11)
  intlCity('singapore', 'Singapore', 'సింగపూర్', 'Singapore', 1.3521, 103.8198, 'Asia/Singapore', 'se_asia',
    'సింగపుర దేశే', 'Singapura Deshe', 'सिङ्गपुर देशे', 'హిందూ ప్రశాంత సాగర సంధి స్థితే', 'Hindu Prashanta Sagara Sandhi Sthite', 'हिन्दु प्रशान्त सागर सन्धि स्थिते'),
  intlCity('kuala_lumpur', 'Kuala Lumpur', 'కౌలాలంపూర్', 'Malaysia', 3.1390, 101.6869, 'Asia/Kuala_Lumpur', 'se_asia',
    'కౌలాలంపూర్ నగరే, మలేషియా దేశే', 'Kuala Lumpur Nagare, Malaysia Deshe', 'मलेशिया देशे', 'మలక్కా సముద్ర సమీపే', 'Malacca Samudra Samipe', 'मलेशिया देशे'),
  intlCity('bangkok', 'Bangkok', 'బ్యాంకాక్', 'Thailand', 13.7563, 100.5018, 'Asia/Bangkok', 'se_asia',
    'బ్యాంకాక్ నగరే, థాయ్‌లాండ్ (శ్యామ) దేశే', 'Bangkok Nagare, Shyama Deshe', 'श्याम देशे', 'థాయ్‌లాండ్ ఉపసాగర తీరే', 'Prashanta Samudra Samipe', 'प्रशान्त समुद्र समीपे'),
  intlCity('tokyo', 'Tokyo', 'టోక్యో', 'Japan', 35.6762, 139.6503, 'Asia/Tokyo', 'east_asia',
    'టోక్యో నగరే, జపాన్ దేశే', 'Tokyo Nagare, Japan Deshe', 'टोक्यो नगरे, जापान देशे', 'ప్రశాంత మహాసాగర తీరే', 'Prashanta Mahasagara Teere', 'प्रशान्त महासागर तीरे'),
  intlCity('seoul', 'Seoul', 'సియోల్', 'South Korea', 37.5665, 126.9780, 'Asia/Seoul', 'east_asia',
    'సియోల్ నగరే, కొరియా దేశే', 'Seoul Nagare, Korea Deshe', 'कोरिया देशे', 'హరిద్ర సాగర తటే', 'Haridra Sagara Tate', 'हरिद्र सागर तटे'),
  intlCity('sydney', 'Sydney', 'సిడ్నీ', 'Australia', -33.8688, 151.2093, 'Australia/Sydney', 'oceania',
    'సిడ్నీ నగరే, ఆస్ట్రేలియా దేశే', 'Sydney Nagare, Australia Deshe', 'सिडनी नगरे, ऑस्ट्रेलिया देशे', 'ప్రశాంత మహాసాగర తీరే', 'Prashanta Mahasagara Teere', 'प्रशान्त महासागर तीरे'),
  intlCity('melbourne', 'Melbourne', 'మెల్‌బోర్న్', 'Australia', -37.8136, 144.9631, 'Australia/Melbourne', 'oceania',
    'మెల్‌బోర్న్ నగరే, ఆస్ట్రేలియా దేశే', 'Melbourne Nagare, Australia Deshe', 'मेलबोर्न नगरे', 'దక్షిణ మహాసాగర తీరే', 'Dakshina Mahasagara Teere', 'दक्षिण महासागर तीरे'),
  intlCity('brisbane', 'Brisbane', 'బ్రిస్బేన్', 'Australia', -27.4705, 153.0260, 'Australia/Brisbane', 'oceania',
    'బ్రిస్బేన్ నగరే, ఆస్ట్రేలియా దేశే', 'Brisbane Nagare, Australia Deshe', 'ब्रिस्बेन नगरे', 'ప్రశాంత మహాసాగర తీరే', 'Prashanta Mahasagara Teere', 'प्रशान्त महासागर तीरे'),
  intlCity('perth', 'Perth', 'పెర్త్', 'Australia', -31.9505, 115.8605, 'Australia/Perth', 'oceania',
    'పెర్త్ నగరే, ఆస్ట్రేలియా దేశే', 'Perth Nagare, Australia Deshe', 'पर्थ नगरे', 'హిందూ మహాసాగర తీరే', 'Hindu Mahasagara Teere', 'हिन्दु महासागर तीरे'),
  intlCity('auckland', 'Auckland', 'ఆక్లాండ్', 'New Zealand', -36.8485, 174.7633, 'Pacific/Auckland', 'oceania',
    'ఆక్లాండ్ నగరే, న్యూజిలాండ్ దేశే', 'Auckland Nagare', 'ऑकलैण्ड नगरे', 'ప్రశాంత మహాసాగర తీరే', 'Prashanta Mahasagara Teere', 'प्रशान्त महासागर तीरे'),
  intlCity('nairobi', 'Nairobi', 'నైరోబీ', 'Kenya', -1.2921, 36.8219, 'Africa/Nairobi', 'africa',
    'నైరోబీ నగరే, కెన్యా దేశే', 'Nairobi Nagare, Kenya Deshe', 'नैरोबी नगरे', 'హిందూ మహాసాగర సమీపే', 'Hindu Mahasagara Samipe', 'हिन्दु महासागर समीपे'),
];

// Regional conventions for locations outside India
const INTL_CONVENTIONS = {
  north_america: {
    saptadvipa: {
      dvipa: { te: 'క్రౌంచద్వీపే', en: 'Kraunchadvipe', sa: 'क्रौञ्चद्वीपे' },
      varsha: { te: 'రమణకవర్షే', en: 'Ramanakavarshe', sa: 'रमणकवर्षे' },
      khanda: { te: 'ఐంద్రఖండే', en: 'Aindrakhande', sa: 'ऐन्द्रखण्डे' },
      meruDir: { te: 'మేరోః పశ్చిమదిగ్భాగే', en: 'Meroh Pashchima Digbhage', sa: 'मेरोः पश्चिमदिग्भागे' },
    },
    jambudvipaLabel: { te: 'ఉత్తర అమెరికా ఖండే', en: 'Uttara America Khande', sa: 'उत्तर अमेरिका खण्डे' },
  },
  south_america: {
    saptadvipa: {
      dvipa: { te: 'పుష్కరద్వీపే', en: 'Pushkaradvipe', sa: 'पुष्करद्वीपे' },
      varsha: { te: 'రమణకవర్షే', en: 'Ramanakavarshe', sa: 'रमणकवर्षे' },
      khanda: { te: 'దక్షిణ అమెరికా ఖండే', en: 'Dakshina America Khande', sa: 'दक्षिण अमेरिका खण्डे' },
      meruDir: { te: 'మేరోః నైఋతి దిగ్భాగే', en: 'Meroh Nairuti Digbhage', sa: 'मेरोः नैर्ऋत्यदिग्भागे' },
    },
    jambudvipaLabel: { te: 'దక్షిణ అమెరికా ఖండే', en: 'Dakshina America Khande', sa: 'दक्षिण अमेरिका खण्डे' },
  },
  uk: {
    saptadvipa: {
      dvipa: { te: 'శాల్మలీద్వీపే', en: 'Shalmalidvipe', sa: 'शाल्मलीद्वीपे' },
      varsha: { te: 'రోమకవర్షే', en: 'Romakavarshe', sa: 'रोमकवर्षे' },
      khanda: { te: 'బ్రిటన్ ఖండే', en: 'Britain Khande', sa: 'ब्रिटन खण्डे' },
      meruDir: { te: 'మేరోః వాయవ్యదిగ్భాగే', en: 'Meroh Vayavya Digbhage', sa: 'मेरोः वायव्यदिग्भागे' },
    },
    jambudvipaLabel: { te: 'ఐరోపా ఖండే (బ్రిటన్ దేశే)', en: 'Europe Khande (UK)', sa: 'यूरोप खण्डे' },
  },
  europe: {
    saptadvipa: {
      dvipa: { te: 'శాకద్వీపే', en: 'Shakadvipe', sa: 'शाकद्वीपे' },
      varsha: { te: 'రోమకవర్షే', en: 'Romakavarshe', sa: 'रोमकवर्षे' },
      khanda: { te: 'ఐరోపా ఖండే', en: 'Europe Khande', sa: 'यूरोप खण्डे' },
      meruDir: { te: 'మేరోః వాయవ్యదిగ్భాగే', en: 'Meroh Vayavya Digbhage', sa: 'मेरोः वायव्यदिग्भागे' },
    },
    jambudvipaLabel: { te: 'ఐరోపా ఖండే', en: 'Europe Khande', sa: 'यूरोप खण्डे' },
  },
  middle_east: {
    saptadvipa: {
      dvipa: { te: 'జంబూద్వీపే', en: 'Jambudvipe', sa: 'जम्बूद्वीपे' },
      varsha: { te: 'కేతుమాలవర్షే', en: 'Ketumalavarshe', sa: 'केतुमालवर्षे' },
      khanda: { te: 'పశ్చిమ ఆసియా ఖండే', en: 'Pashchima Asia Khande', sa: 'पश्चिम एशिया खण्डे' },
      meruDir: { te: 'మేరోః పశ్చిమదిగ్భాగే', en: 'Meroh Pashchima Digbhage', sa: 'मेरोः पश्चिमदिग्भागे' },
    },
    jambudvipaLabel: { te: 'పశ్చిమ ఆసియా ఖండే', en: 'Pashchima Asia Khande', sa: 'पश्चिम एशिया खण्डे' },
  },
  se_asia: {
    saptadvipa: {
      dvipa: { te: 'జంబూద్వీపే', en: 'Jambudvipe', sa: 'जम्बूद्वीपे' },
      varsha: { te: 'భద్రాశ్వవర్షే', en: 'Bhadrasvavarshe', sa: 'भद्राश्ववर्षे' },
      khanda: { te: 'ఆగ్నేయ ఆసియా ఖండే', en: 'Agneya Asia Khande', sa: 'आग्नेय एशिया खण्डे' },
      meruDir: { te: 'మేరోః ఆగ్నేయదిగ్భాగే', en: 'Meroh Agneya Digbhage', sa: 'मेरोः आग्नेयदिग्भागे' },
    },
    jambudvipaLabel: { te: 'ఆగ్నేయ ఆసియా ఖండే', en: 'Agneya Asia Khande', sa: 'आग्नेय एशिया खण्डे' },
  },
  east_asia: {
    saptadvipa: {
      dvipa: { te: 'జంబూద్వీపే', en: 'Jambudvipe', sa: 'जम्बूद्वीपे' },
      varsha: { te: 'భద్రాశ్వవర్షే', en: 'Bhadrasvavarshe', sa: 'भद्राश्ववर्षे' },
      khanda: { te: 'పూర్వ ఆసియా ఖండే', en: 'Purva Asia Khande', sa: 'पूर्व एशिया खण्डे' },
      meruDir: { te: 'మేరోః పూర్వదిగ్భాగే', en: 'Meroh Purva Digbhage', sa: 'मेरोः पूर्वदिग्भागे' },
    },
    jambudvipaLabel: { te: 'పూర్వ ఆసియా ఖండే', en: 'Purva Asia Khande', sa: 'पूर्व एशिया खण्डे' },
  },
  oceania: {
    saptadvipa: {
      dvipa: { te: 'కుశద్వీపే', en: 'Kushadvipe', sa: 'कुशद्वीपे' },
      varsha: { te: 'రమ్యకవర్షే', en: 'Ramyakavarshe', sa: 'रम्यकवर्षे' },
      khanda: { te: 'ఓషియానియా ఖండే', en: 'Oceania Khande', sa: 'ओशियानिय खण्डे' },
      meruDir: { te: 'మేరోః ఆగ్నేయదిగ్భాగే', en: 'Meroh Agneya Digbhage', sa: 'मेरोः आग्नेयदिग्भागे' },
    },
    jambudvipaLabel: { te: 'ఆస్ట్రేలియా-ఓషియానియా ఖండే', en: 'Australia-Oceania Khande', sa: 'ऑस्ट्रेलिया खण्डे' },
  },
  africa: {
    saptadvipa: {
      dvipa: { te: 'ప్లక్షద్వీపే', en: 'Plakshadvipe', sa: 'प्लक्षद्वीपे' },
      varsha: { te: 'హరివర్షే', en: 'Harivarshe', sa: 'हरिवर्षे' },
      khanda: { te: 'ఆఫ్రికా ఖండే', en: 'Africa Khande', sa: 'अफ्रीका खण्डे' },
      meruDir: { te: 'మేరోః నైఋతి దిగ్భాగే', en: 'Meroh Nairuti Digbhage', sa: 'मेरोः नैर्ऋत्यदिग्भागे' },
    },
    jambudvipaLabel: { te: 'ఆఫ్రికా ఖండే', en: 'Africa Khande', sa: 'अफ्रीका खण्डे' },
  },
};

function inferIntlRegion(lat, lon) {
  if (lon < -30) return lat >= 12 ? 'north_america' : 'south_america';
  if (lat > 35 && lon >= -12 && lon <= 45) {
    if (lon <= 2 && lat >= 49) return 'uk';
    return 'europe';
  }
  if (lat <= 35 && lat >= -36 && lon >= -18 && lon <= 52 && !(lat >= 12 && lon >= 36)) {
    if (lat >= 12 && lon >= 35) return 'middle_east';
    return 'africa';
  }
  if (lat >= 12 && lat <= 38 && lon >= 34 && lon <= 65) return 'middle_east';
  if (lat < 10 && lon >= 105) return 'oceania';
  if (lat >= -10 && lat <= 24 && lon >= 92 && lon <= 128) return 'se_asia';
  if (lat > 24 && lon >= 98) return 'east_asia';
  return 'europe';
}

function isInsideIndiaSubcontinent(lat, lon) {
  return lat >= 6.5 && lat <= 37.5 && lon >= 68.0 && lon <= 97.5;
}

/**
 * Resolve complete Desha Sankalpam clauses for ANY coordinate `(lat, lon)`.
 */
export function resolveDesha(lat, lon, options = {}) {
  const {
    abroadMode = 'saptadvipa', // 'saptadvipa' | 'jambudvipa'
    residenceType = 'travel', // 'own' | 'travel' | 'temple'
    customPlaceName = null,
    customOverride = null,
    placeId = null,
  } = options;

  const resClause = RESIDENCE_CLAUSES[residenceType] || RESIDENCE_CLAUSES.travel;
  const srisailamKm = Math.round(haversineKm(SRISAILAM.lat, SRISAILAM.lon, lat, lon));
  const srisailamBearing = bearingDeg(SRISAILAM.lat, SRISAILAM.lon, lat, lon);
  const srisailamDir = bearingToAshtadik(srisailamBearing);
  const meruBearing = bearingDeg(MERU_REF.lat, MERU_REF.lon, lat, lon);
  const meruDir = bearingToAshtadik(meruBearing);

  // If explicit custom landmark override provided by user
  if (customOverride && customOverride.trim()) {
    const clean = customOverride.trim();
    return {
      matchType: 'custom',
      matchedCity: null,
      isIndia: isInsideIndiaSubcontinent(lat, lon),
      clauses: [{ role: 'custom', te: clean, en: clean, sa: clean }, resClause],
      fullText: {
        te: `${clean}, ${resClause.te}`,
        en: `${clean}, ${resClause.en}`,
        sa: `${clean}, ${resClause.sa}`,
      },
      sankshiptaGroups: {
        staticPrefix: null,
        dynamicLines: [
          { te: clean, en: clean, sa: clean },
          resClause,
        ],
      },
      breakdown: { srisailamBearing, srisailamKm, srisailamDir, meruBearing, meruDir, rivers: [], matchType: 'custom', matchedCity: null, notes: 'Using your custom landmark override.' },
    };
  }

  // 1. Check explicit placeId or nearest curated place within 35 km
  let matched = placeId ? PLACES.find((p) => p.id === placeId) : null;
  let nearestDistKm = 0;
  if (!matched) {
    let bestD = Infinity;
    let bestP = null;
    for (const p of PLACES) {
      const d = haversineKm(lat, lon, p.lat, p.lon);
      if (d < bestD) { bestD = d; bestP = p; }
    }
    if (bestD <= 35) {
      matched = bestP;
      nearestDistKm = Math.round(bestD);
    }
  } else {
    nearestDistKm = Math.round(haversineKm(lat, lon, matched.lat, matched.lon));
  }

  // 2A. Curated Indian city or Kshetra
  if (matched && matched.isIndia) {
    const clauses = [
      matched.dvipa,
      matched.varsha,
      matched.khanda,
      matched.meruDir,
      matched.anchorClause,
      matched.riverClause,
      matched.traditionalName,
      resClause,
    ].filter(Boolean);

    return {
      matchType: 'curated',
      matchedCity: matched,
      nearestDistKm,
      isIndia: true,
      isNorthIndia: matched.isNorthIndia,
      clauses,
      fullText: {
        te: clauses.map((c) => c.te).join(', '),
        en: clauses.map((c) => c.en).join(', '),
        sa: clauses.map((c) => c.sa).join(', '),
      },
      sankshiptaGroups: {
        staticPrefix: joinClauseGroup([matched.dvipa, matched.varsha, matched.khanda]),
        dynamicLines: [
          joinClauseGroup([matched.meruDir, matched.anchorClause]),
          matched.riverClause,
          matched.traditionalName,
          resClause,
        ].filter(Boolean),
      },
      breakdown: {
        srisailamBearing,
        srisailamKm,
        srisailamDir,
        meruBearing,
        meruDir,
        isNorthIndia: matched.isNorthIndia,
        rivers: [matched.riverClause.en],
        matchType: 'curated',
        matchedCity: matched,
        nearestDistKm,
        notes: matched.notes || '',
      },
    };
  }

  // 2B. Dynamic Uncurated Coordinates INSIDE India
  if (isInsideIndiaSubcontinent(lat, lon)) {
    const vindhyaLat = 22.8 + Math.max(0, Math.min(1, (lon - 73) / 14)) * 1.7;
    const isNorthIndia = lat > vindhyaLat;

    let anchorClause;
    if (isNorthIndia) {
      anchorClause = DIR_PHRASES.vindhyaN;
    } else if (srisailamKm < 25) {
      anchorClause = DIR_PHRASES.center;
    } else {
      anchorClause = DIR_PHRASES[srisailamDir.key];
    }

    // River proximity & bracketing
    let closest = { km: Infinity, river: null, cLat: 0, cLon: 0 };
    const northCandidates = [];
    const southCandidates = [];

    for (const r of RIVERS) {
      const dist = distToPolyline(lat, lon, r.pts);
      if (dist.km < closest.km) {
        closest = { km: dist.km, river: r, cLat: dist.lat, cLon: dist.lon };
      }
      const rLat = riverLatAtLon(r, lon);
      if (rLat !== null) {
        const diff = rLat - lat;
        if (diff > 0) northCandidates.push({ river: r, abs: Math.abs(diff) });
        else southCandidates.push({ river: r, abs: Math.abs(diff) });
      }
    }

    northCandidates.sort((a, b) => a.abs - b.abs);
    southCandidates.sort((a, b) => a.abs - b.abs);

    let riverClause;
    const riverNames = [];
    if (closest.river && closest.km <= 25) {
      const br = bearingDeg(closest.cLat, closest.cLon, lat, lon);
      const bank = bearingToAshtadik(br);
      riverClause = {
        te: `${closest.river.name.te} నదీ ${bank.te}తీరే`,
        en: `${closest.river.name.en} Nadi ${bank.en} Teere`,
        sa: `${closest.river.name.sa} नदी ${bank.sa}तीरे`,
      };
      riverNames.push(`${closest.river.name.en} (${Math.round(closest.km)} km, ${bank.engLabel} bank)`);
    } else if (northCandidates.length && southCandidates.length) {
      const rN = northCandidates[0].river;
      const rS = southCandidates[0].river;
      riverClause = makeRiverPairClause(rS, rN);
      riverNames.push(`Between ${rN.name.en} & ${rS.name.en}`);
    } else if (closest.river) {
      const br = bearingDeg(closest.cLat, closest.cLon, lat, lon);
      const side = bearingToAshtadik(br);
      riverClause = {
        te: `${closest.river.name.te} నదీ ${side.te} ప్రదేశే`,
        en: `${closest.river.name.en} Nadi ${side.en} Pradeshe`,
        sa: `${closest.river.name.sa} नदी ${side.sa} प्रदेशे`,
      };
      riverNames.push(`${closest.river.name.en} (${side.engLabel}, ~${Math.round(closest.km)} km)`);
    }

    // Coastal proximity check
    const eastKm = distToPolyline(lat, lon, EAST_COAST).km;
    const westKm = distToPolyline(lat, lon, WEST_COAST).km;
    let coastClause = null;
    if (Math.min(eastKm, westKm) <= 45) {
      if (lat < 8.6) coastClause = { te: 'దక్షిణ మహాసముద్ర తీరే', en: 'Dakshina Mahasagara Teere', sa: 'दक्षिण महासागर तीरे' };
      else if (eastKm < westKm) coastClause = { te: 'పూర్వ మహాసముద్ర తీరే', en: 'Purva Mahasagara Teere', sa: 'पूर्व महासागर तीरे' };
      else coastClause = { te: 'పశ్చిమ మహాసాగర తీరే', en: 'Pashchima Mahasagara Teere', sa: 'पश्चिम महासागर तीरे' };
    }

    const cityClause = customPlaceName
      ? { te: `${customPlaceName} ప్రాంతే`, en: `${customPlaceName} Prante`, sa: `${customPlaceName} प्रान्ते` }
      : null;

    const clauses = [
      INDIA_BASE.dvipa,
      INDIA_BASE.varsha,
      INDIA_BASE.khanda,
      INDIA_BASE.meruDir,
      anchorClause,
      riverClause,
      coastClause,
      cityClause,
      resClause,
    ].filter(Boolean);

    return {
      matchType: 'dynamic_india',
      matchedCity: null,
      isIndia: true,
      isNorthIndia,
      clauses,
      fullText: {
        te: clauses.map((c) => c.te).join(', '),
        en: clauses.map((c) => c.en).join(', '),
        sa: clauses.map((c) => c.sa).join(', '),
      },
      sankshiptaGroups: {
        staticPrefix: joinClauseGroup([INDIA_BASE.dvipa, INDIA_BASE.varsha, INDIA_BASE.khanda]),
        dynamicLines: [
          joinClauseGroup([INDIA_BASE.meruDir, anchorClause]),
          joinClauseGroup([riverClause, coastClause]),
          cityClause,
          resClause,
        ].filter(Boolean),
      },
      breakdown: {
        srisailamBearing,
        srisailamKm,
        srisailamDir,
        meruBearing,
        meruDir,
        isNorthIndia,
        rivers: riverNames,
        matchType: 'dynamic_india',
        matchedCity: null,
        notes: isNorthIndia
          ? 'Dynamically computed north of the Vindhya range using sacred river polylines.'
          : `Dynamically computed from Srisailam (${Math.round(srisailamBearing)}° ${srisailamDir.engLabel}, ${srisailamKm} km) and sacred river basins.`,
      },
    };
  }

  // 3. International (Curated or Dynamic Coordinates)
  const region = matched?.intlRegion || inferIntlRegion(lat, lon);
  const conv = INTL_CONVENTIONS[region] || INTL_CONVENTIONS.europe;
  const placeLabel =
    matched?.traditionalName ||
    (customPlaceName
      ? { te: `${customPlaceName} నగరే`, en: `${customPlaceName} Nagare`, sa: `${customPlaceName} नगरे` }
      : null);
  const oceanClause = matched?.oceanClause || null;

  let clauses;
  let intlMacroLine;
  let intlMeruLine;
  if (abroadMode === 'jambudvipa') {
    const meruClause = { te: `మేరోః ${meruDir.te}దిగ్భాగే`, en: `Meroh ${meruDir.en} Digbhage`, sa: `मेरोः ${meruDir.sa}दिग्भागे` };
    intlMacroLine = joinClauseGroup([{ te: 'జంబూద్వీపే', en: 'Jambudvipe', sa: 'जम्बूद्वीपे' }, conv.jambudvipaLabel]);
    intlMeruLine = joinClauseGroup([meruClause, oceanClause]);
    clauses = [
      { te: 'జంబూద్వీపే', en: 'Jambudvipe', sa: 'जम्बूद्वीपे' },
      meruClause,
      conv.jambudvipaLabel,
      oceanClause,
      placeLabel,
      resClause,
    ].filter(Boolean);
  } else {
    intlMacroLine = joinClauseGroup([conv.saptadvipa.dvipa, conv.saptadvipa.varsha, conv.saptadvipa.khanda]);
    intlMeruLine = joinClauseGroup([conv.saptadvipa.meruDir, oceanClause]);
    clauses = [
      conv.saptadvipa.dvipa,
      conv.saptadvipa.varsha,
      conv.saptadvipa.khanda,
      conv.saptadvipa.meruDir,
      oceanClause,
      placeLabel,
      resClause,
    ].filter(Boolean);
  }

  return {
    matchType: matched ? 'curated_intl' : 'dynamic_intl',
    matchedCity: matched,
    isIndia: false,
    intlRegion: region,
    clauses,
    fullText: {
      te: clauses.map((c) => c.te).join(', '),
      en: clauses.map((c) => c.en).join(', '),
      sa: clauses.map((c) => c.sa).join(', '),
    },
    sankshiptaGroups: {
      staticPrefix: null,
      dynamicLines: [intlMacroLine, intlMeruLine, placeLabel, resClause].filter(Boolean),
    },
    breakdown: {
      srisailamBearing,
      srisailamKm,
      srisailamDir,
      meruBearing,
      meruDir,
      isNorthIndia: false,
      rivers: oceanClause ? [oceanClause.en] : [],
      matchType: matched ? 'curated_intl' : 'dynamic_intl',
      matchedCity: matched,
      notes:
        abroadMode === 'saptadvipa'
          ? 'Using the Sapta-Dvipa convention adopted by many diaspora Archakas. Switch to Universal Jambudvipa anytime in Settings.'
          : 'Using the Universal Jambudvipa view (Surya Siddhanta / single-Earth reckoning) with your true bearing from Mount Meru.',
    },
  };
}

function joinClauseGroup(items) {
  const valid = items.filter(Boolean);
  if (!valid.length) return null;
  return {
    te: valid.map((c) => c.te).join(', '),
    en: valid.map((c) => c.en).join(', '),
    sa: valid.map((c) => c.sa).join(', '),
  };
}

/**
 * Determine residence clause automatically from a single saved Own Home pin or city.
 * Returns 'travel' (లక్ష్మీనివాస వసతిగృహే) when no Own Home is saved or outside radius.
 */
export function resolveAutoResidence(lat, lon, ownHome) {
  if (!ownHome || ownHome.lat == null || ownHome.lon == null) return 'travel';
  const threshold = ownHome.radiusKm ?? (ownHome.mode === 'gps' ? 1.5 : 25);
  const distKm = haversineKm(ownHome.lat, ownHome.lon, lat, lon);
  return distKm <= threshold ? 'own' : 'travel';
}

/**
 * Pick a sensible default city from the browser's IANA timezone before GPS resolves.
 */
export function guessPlaceFromTimeZone(tz) {
  const map = {
    'Asia/Kolkata': 'hyderabad',
    'Asia/Calcutta': 'hyderabad',
    'America/New_York': 'new_york',
    'America/Toronto': 'toronto',
    'America/Chicago': 'dallas',
    'America/Denver': 'denver',
    'America/Phoenix': 'phoenix',
    'America/Los_Angeles': 'bayarea',
    'America/Vancouver': 'vancouver',
    'Europe/London': 'london',
    'Europe/Dublin': 'dublin',
    'Europe/Paris': 'paris',
    'Europe/Berlin': 'frankfurt',
    'Europe/Amsterdam': 'amsterdam',
    'Europe/Zurich': 'zurich',
    'Europe/Rome': 'milan',
    'Europe/Madrid': 'madrid',
    'Europe/Stockholm': 'stockholm',
    'Asia/Dubai': 'dubai',
    'Asia/Qatar': 'doha',
    'Asia/Riyadh': 'riyadh',
    'Asia/Muscat': 'muscat',
    'Asia/Singapore': 'singapore',
    'Asia/Kuala_Lumpur': 'kuala_lumpur',
    'Asia/Bangkok': 'bangkok',
    'Asia/Tokyo': 'tokyo',
    'Asia/Seoul': 'seoul',
    'Australia/Sydney': 'sydney',
    'Australia/Melbourne': 'melbourne',
    'Australia/Brisbane': 'brisbane',
    'Australia/Perth': 'perth',
    'Pacific/Auckland': 'auckland',
    'Africa/Nairobi': 'nairobi',
  };
  return map[tz] || 'hyderabad';
}

export function findPlaceById(id) {
  return PLACES.find((p) => p.id === id) || PLACES[0];
}
