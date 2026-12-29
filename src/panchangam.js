// Drik Ganita astronomical & Telugu Amanta Chandramana Panchangam engine.
// Zero external dependencies; works 100% offline for any date, coordinate, and IANA timezone.

const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;
const SYNODIC_MONTH = 29.530588853;

export const norm360 = (deg) => ((deg % 360) + 360) % 360;

export function toJD(date) {
  return date.getTime() / 86400000 + 2440587.5;
}

export function fromJD(jd) {
  return new Date((jd - 2440587.5) * 86400000);
}

// Compute IANA timezone offset in hours (East positive, e.g., IST = +5.5, EDT = -4) at a specific Date.
export function getTimeZoneOffsetHours(date, timeZone) {
  try {
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour12: false,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    const parts = Object.fromEntries(fmt.formatToParts(date).map((p) => [p.type, p.value]));
    const hr = parts.hour === '24' ? 0 : Number(parts.hour);
    const asUTC = Date.UTC(
      Number(parts.year),
      Number(parts.month) - 1,
      Number(parts.day),
      hr,
      Number(parts.minute),
      Number(parts.second)
    );
    return Math.round((asUTC - date.getTime()) / 60000) / 60;
  } catch {
    return -date.getTimezoneOffset() / 60;
  }
}

// Return local calendar date/time parts in the target IANA timezone.
export function getLocalParts(date, timeZone) {
  try {
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour12: false,
      weekday: 'short',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    const map = Object.fromEntries(fmt.formatToParts(date).map((p) => [p.type, p.value]));
    const weekdays = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const hour = map.hour === '24' ? 0 : Number(map.hour);
    const minute = Number(map.minute);
    const second = Number(map.second);
    return {
      year: Number(map.year),
      month: Number(map.month),
      day: Number(map.day),
      hour,
      minute,
      second,
      weekday: weekdays[map.weekday] ?? date.getDay(),
      minutesOfDay: hour * 60 + minute + second / 60,
    };
  } catch {
    return {
      year: date.getFullYear(),
      month: date.getMonth() + 1,
      day: date.getDate(),
      hour: date.getHours(),
      minute: date.getMinutes(),
      second: date.getSeconds(),
      weekday: date.getDay(),
      minutesOfDay: date.getHours() * 60 + date.getMinutes() + date.getSeconds() / 60,
    };
  }
}

// Build a UTC Date representing a specific wall-clock local time in `timeZone`.
export function dateFromLocalParts(year, month, day, hour, minute, timeZone) {
  const naiveUTC = Date.UTC(year, month - 1, day, hour, minute, 0);
  let off = getTimeZoneOffsetHours(new Date(naiveUTC), timeZone);
  let candidate = new Date(naiveUTC - off * 3600000);
  // Refine once for DST transitions
  const off2 = getTimeZoneOffsetHours(candidate, timeZone);
  if (off2 !== off) {
    candidate = new Date(naiveUTC - off2 * 3600000);
  }
  return candidate;
}

// Shift Gregorian Y-M-D by deltaDays safely.
export function shiftYMD(year, month, day, deltaDays) {
  const d = new Date(Date.UTC(year, month - 1, day + deltaDays));
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), weekday: d.getUTCDay() };
}

// Apparent geocentric solar ecliptic longitude (Meeus Ch. 25, accuracy ~0.01 deg).
export function sunLongitude(jd) {
  const T = (jd - 2451545.0) / 36525.0;
  const L0 = norm360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
  const M = norm360(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
  const Mr = M * RAD;
  const C =
    (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mr) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * Mr) +
    0.000289 * Math.sin(3 * Mr);
  const omega = (125.04 - 1934.136 * T) * RAD;
  return norm360(L0 + C - 0.00569 - 0.00478 * Math.sin(omega));
}

// Apparent geocentric lunar ecliptic longitude (Meeus Ch. 47, 45 periodic terms + nutation).
export function moonLongitude(jd) {
  const T = (jd - 2451545.0) / 36525.0;
  const T2 = T * T;
  const T3 = T2 * T;
  const T4 = T3 * T;
  const Lp = norm360(218.3164477 + 481267.88123421 * T - 0.0015786 * T2 + T3 / 538841 - T4 / 65194000);
  const D = norm360(297.8501921 + 445267.1114034 * T - 0.0018819 * T2 + T3 / 545868 - T4 / 113065000);
  const M = norm360(357.5291092 + 35999.0502909 * T - 0.0001536 * T2 + T3 / 24490000);
  const Mp = norm360(134.9633964 + 477198.8675055 * T + 0.0087414 * T2 + T3 / 69699 - T4 / 14712000);
  const F = norm360(93.272095 + 483202.0175233 * T - 0.0036539 * T2 - T3 / 3526000 + T4 / 863310000);
  const A1 = norm360(119.75 + 131.849 * T);
  const A2 = norm360(53.09 + 479264.29 * T);
  const E = 1 - 0.002516 * T - 0.0000074 * T2;

  const terms = [
    [0, 0, 1, 0, 6288774], [2, 0, -1, 0, 1274027], [2, 0, 0, 0, 658314], [0, 0, 2, 0, 213618],
    [0, 1, 0, 0, -185116], [0, 0, 0, 2, -114332], [2, 0, -2, 0, 58793], [2, -1, -1, 0, 57066],
    [2, 0, 1, 0, 53322], [2, -1, 0, 0, 45758], [0, 1, -1, 0, -40923], [1, 0, 0, 0, -34720],
    [0, 1, 1, 0, -30383], [2, 0, 0, -2, 15327], [0, 0, 1, 2, -12528], [0, 0, 1, -2, 10980],
    [4, 0, -1, 0, 10675], [0, 0, 3, 0, 10034], [4, 0, -2, 0, 8548], [2, 1, -1, 0, -7888],
    [2, 1, 0, 0, -6766], [1, 0, -1, 0, -5163], [1, 1, 0, 0, 4987], [2, -1, 1, 0, 4036],
    [2, 0, 2, 0, 3994], [4, 0, 0, 0, 3861], [2, 0, -3, 0, 3665], [0, 1, -2, 0, -2689],
    [2, 0, -1, 2, -2602], [2, -1, -2, 0, 2390], [1, 0, 1, 0, -2348], [2, -2, 0, 0, 2236],
    [0, 1, 2, 0, -2120], [0, 2, 0, 0, -2069], [2, -2, -1, 0, 2048], [2, 0, 1, -2, -1773],
    [2, 0, 0, 2, -1595], [4, -1, -1, 0, 1215], [0, 0, 2, 2, -1110], [3, 0, -1, 0, -892],
    [2, 1, 1, 0, -810], [4, -1, -2, 0, 759], [0, 2, -1, 0, -713], [2, 2, -1, 0, -700],
    [2, 1, -2, 0, 691],
  ];

  let sumL = 0;
  for (let i = 0; i < terms.length; i++) {
    const [d, m, mp, f, coef] = terms[i];
    const mult = m === 1 || m === -1 ? E : m === 2 || m === -2 ? E * E : 1;
    sumL += coef * mult * Math.sin((d * D + m * M + mp * Mp + f * F) * RAD);
  }
  sumL += 3958 * Math.sin(A1 * RAD) + 1962 * Math.sin((Lp - F) * RAD) + 318 * Math.sin(A2 * RAD);

  const omega = (125.04 - 1934.136 * T) * RAD;
  const nutLon = (-17.2 * Math.sin(omega) - 1.32 * Math.sin(2 * Lp * RAD)) / 3600;
  return norm360(Lp + sumL / 1e6 + nutLon);
}

// Lahiri (Chitrapaksha) Ayanamsa (IAU precession model).
export function lahiriAyanamsa(jd) {
  const T = (jd - 2451545.0) / 36525.0;
  return 23.85305556 + 1.39697128 * T + 0.0003088 * T * T;
}

export function siderealSun(jd) {
  return norm360(sunLongitude(jd) - lahiriAyanamsa(jd));
}

export function siderealMoon(jd) {
  return norm360(moonLongitude(jd) - lahiriAyanamsa(jd));
}

// NOAA / Meeus Sunrise, Solar Noon, and Sunset in local minutes from midnight.
export function sunTimesForDate(year, month, day, lat, lon, tzOffsetHours) {
  const jdNoon = Date.UTC(year, month - 1, day, 12, 0, 0) / 86400000 + 2440587.5 - tzOffsetHours / 24;
  const T = (jdNoon - 2451545.0) / 36525.0;
  const L0 = norm360(280.46646 + T * (36000.76983 + 0.0003032 * T));
  const M = norm360(357.52911 + T * (35999.05029 - 0.0001537 * T));
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
  const C =
    (1.914602 - T * (0.004817 + 0.000014 * T)) * Math.sin(M * RAD) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * M * RAD) +
    0.000289 * Math.sin(3 * M * RAD);
  const trueLon = L0 + C;
  const omega = 125.04 - 1934.136 * T;
  const appLon = trueLon - 0.00569 - 0.00478 * Math.sin(omega * RAD);
  const obliq0 = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60;
  const obliq = obliq0 + 0.00256 * Math.cos(omega * RAD);
  const decl = Math.asin(Math.sin(obliq * RAD) * Math.sin(appLon * RAD));
  const y = Math.tan((obliq * RAD) / 2) ** 2;
  const eqTime =
    4 *
    DEG *
    (y * Math.sin(2 * L0 * RAD) -
      2 * e * Math.sin(M * RAD) +
      4 * e * y * Math.sin(M * RAD) * Math.cos(2 * L0 * RAD) -
      0.5 * y * y * Math.sin(4 * L0 * RAD) -
      1.25 * e * e * Math.sin(2 * M * RAD));

  const solarNoonMin = 720 - 4 * lon - eqTime + tzOffsetHours * 60;
  const latRad = Math.max(-89.5, Math.min(89.5, lat)) * RAD;
  const cosH = Math.cos(90.833 * RAD) / (Math.cos(latRad) * Math.cos(decl)) - Math.tan(latRad) * Math.tan(decl);

  let polar = null;
  let H = 90;
  if (cosH > 1) {
    polar = 'night';
    H = 0;
  } else if (cosH < -1) {
    polar = 'day';
    H = 180;
  } else {
    H = Math.acos(cosH) * DEG;
  }

  const sunriseMin = solarNoonMin - H * 4;
  const sunsetMin = solarNoonMin + H * 4;
  const jdMidnightUTC = Date.UTC(year, month - 1, day, 0, 0, 0) / 86400000 + 2440587.5 - tzOffsetHours / 24;

  return {
    sunriseMin,
    solarNoonMin,
    sunsetMin,
    sunriseJD: jdMidnightUTC + sunriseMin / 1440,
    solarNoonJD: jdMidnightUTC + solarNoonMin / 1440,
    sunsetJD: jdMidnightUTC + sunsetMin / 1440,
    polar,
  };
}

// Iterative New Moon solver near `jdNear`.
export function findNewMoon(jdNear) {
  let jd = jdNear;
  for (let i = 0; i < 16; i++) {
    let diff = norm360(moonLongitude(jd) - sunLongitude(jd));
    if (diff > 180) diff -= 360;
    const step = diff / 12.190749;
    jd -= step;
    if (Math.abs(step) < 1e-6) break;
  }
  return jd;
}

// Solve when an increasing angular function f(jd) crosses `targetDeg` ahead of `startJD`.
function findNextCrossing(fn, startJD, targetDeg, approxDegPerDay, maxDays = 2.5) {
  let jd = startJD;
  for (let i = 0; i < 18; i++) {
    let diff = norm360(targetDeg - fn(jd));
    if (diff > 180) diff -= 360;
    const step = diff / approxDegPerDay;
    jd += step;
    if (Math.abs(step) < 1e-5) break;
  }
  if (jd < startJD - 0.001 || jd > startJD + maxDays) {
    // Fallback bracket search
    let lo = startJD;
    let hi = startJD + maxDays;
    const startVal = norm360(targetDeg - fn(lo));
    for (let k = 0; k < 28; k++) {
      const mid = (lo + hi) / 2;
      const d = norm360(targetDeg - fn(mid));
      if (d <= startVal && d < 180) hi = mid;
      else lo = mid;
    }
    jd = (lo + hi) / 2;
  }
  return jd;
}

// ---------------- Reference Tables (Telugu, English/IAST, Devanagari) ----------------

export const SAMVATSARAS = [
  ['ప్రభవ', 'Prabhava', 'प्रभव'], ['విభవ', 'Vibhava', 'विभव'], ['శుక్ల', 'Shukla', 'शुक्ल'],
  ['ప్రమోదూత', 'Pramoduta', 'प्रमोदूत'], ['ప్రజోత్పత్తి', 'Prajotpatti', 'प्रजोत्पत्ति'], ['ఆంగీరస', 'Angirasa', 'आङ्गिरस'],
  ['శ్రీముఖ', 'Shrimukha', 'श्रीमुख'], ['భవ', 'Bhava', 'भव'], ['యువ', 'Yuva', 'युव'],
  ['ధాతు', 'Dhatu', 'धातु'], ['ఈశ్వర', 'Ishvara', 'ईश्वर'], ['బహుధాన్య', 'Bahudhanya', 'बहुधान्य'],
  ['ప్రమాథి', 'Pramathi', 'प्रमाथि'], ['విక్రమ', 'Vikrama', 'विक्रम'], ['వృష', 'Vrisha', 'वृष'],
  ['చిత్రభాను', 'Chitrabhanu', 'चित्रभानु'], ['స్వభాను', 'Svabhanu', 'स्वभानु'], ['తారణ', 'Tarana', 'तारण'],
  ['పార్థివ', 'Parthiva', 'पार्थिव'], ['వ్యయ', 'Vyaya', 'व्यय'], ['సర్వజిత్', 'Sarvajit', 'सर्वजित्'],
  ['సర్వధారి', 'Sarvadhari', 'सर्वधारि'], ['విరోధి', 'Virodhi', 'विरोधि'], ['వికృతి', 'Vikriti', 'विकृति'],
  ['ఖర', 'Khara', 'खर'], ['నందన', 'Nandana', 'नन्दन'], ['విజయ', 'Vijaya', 'विजय'],
  ['జయ', 'Jaya', 'जय'], ['మన్మథ', 'Manmatha', 'मन्मथ'], ['దుర్ముఖి', 'Durmukhi', 'दुर्मुखि'],
  ['హేవిళంబి', 'Hevilambi', 'हेविलम्बि'], ['విళంబి', 'Vilambi', 'विलम्बि'], ['వికారి', 'Vikari', 'विकारि'],
  ['శార్వరి', 'Sharvari', 'शार्वरि'], ['ప్లవ', 'Plava', 'प्लव'], ['శుభకృత్', 'Shubhakrit', 'शुभकृत्'],
  ['శోభకృత్', 'Shobhakrit', 'शोभकृत्'], ['క్రోధి', 'Krodhi', 'क्रोधि'], ['విశ్వావసు', 'Vishvavasu', 'विश्वावसु'],
  ['పరాభవ', 'Parabhava', 'पराभव'], ['ప్లవంగ', 'Plavanga', 'प्लवङ्ग'], ['కీలక', 'Kilaka', 'कीलक'],
  ['సౌమ్య', 'Saumya', 'सौम्य'], ['సాధారణ', 'Sadharana', 'साधारण'], ['విరోధికృత్', 'Virodhikrit', 'विरोधिकृत्'],
  ['పరీధావి', 'Paridhavi', 'परीधावि'], ['ప్రమాదీచ', 'Pramadicha', 'प्रमादीच'], ['ఆనంద', 'Ananda', 'आनन्द'],
  ['రాక్షస', 'Rakshasa', 'राक्षस'], ['నల', 'Nala', 'नल'], ['పింగళ', 'Pingala', 'पिङ्गल'],
  ['కాళయుక్తి', 'Kalayukti', 'कालयुक्ति'], ['సిద్ధార్థి', 'Siddharthi', 'सिद्धार्थि'], ['రౌద్రి', 'Raudri', 'रौद्रि'],
  ['దుర్మతి', 'Durmati', 'दुर्मति'], ['దుందుభి', 'Dundubhi', 'दुन्दुभि'], ['రుధిరోద్గారి', 'Rudhirodgari', 'रुधिरोद्गारि'],
  ['రక్తాక్షి', 'Raktakshi', 'रक्ताक्षि'], ['క్రోధన', 'Krodhana', 'क्रोधन'], ['అక్షయ', 'Akshaya', 'अक्षय'],
].map(([te, en, sa]) => ({ te, en, sa }));

export const MASAS = [
  ['చైత్ర', 'Chaitra', 'चैत्र'], ['వైశాఖ', 'Vaishakha', 'वैशाख'], ['జ్యేష్ఠ', 'Jyeshtha', 'ज्येष्ठ'],
  ['ఆషాఢ', 'Ashadha', 'आषाढ'], ['శ్రావణ', 'Shravana', 'श्रावण'], ['భాద్రపద', 'Bhadrapada', 'भाद्रपद'],
  ['ఆశ్వయుజ', 'Ashvayuja', 'आश्वयुज'], ['కార్తీక', 'Kartika', 'कार्तिक'], ['మార్గశిర', 'Margashirsha', 'मार्गशीर्ष'],
  ['పుష్య', 'Pushya', 'पुष्य'], ['మాఘ', 'Magha', 'माघ'], ['ఫాల్గుణ', 'Phalguna', 'फाल्गुन'],
].map(([te, en, sa]) => ({ te, en, sa }));

export const RITUS = [
  ['వసంత', 'Vasanta', 'वसन्त'], ['గ్రీష్మ', 'Grishma', 'ग्रीष्म'], ['వర్ష', 'Varsha', 'वर्षा'],
  ['శరత్', 'Sharad', 'शरद्'], ['హేమంత', 'Hemanta', 'हेमन्त'], ['శిశిర', 'Shishira', 'शिशिर'],
].map(([te, en, sa]) => ({ te, en, sa }));

export const PAKSHAS = {
  shukla: { te: 'శుక్ల', en: 'Shukla', sa: 'शुक्ल' },
  krishna: { te: 'కృష్ణ', en: 'Krishna', sa: 'कृष्ण' },
};

// Exact Sanskrit locative forms for Sankalpam + common Telugu names.
export const TITHIS = [
  { num: 1, loc: { te: 'ప్రతిపది', en: 'Pratipadi', sa: 'प्रतिपदि' }, name: { te: 'పాడ్యమి', en: 'Padyami (Pratipada)', sa: 'प्रतिपदा' } },
  { num: 2, loc: { te: 'ద్వితీయాయాం', en: 'Dvitiyayam', sa: 'द्वितीयायां' }, name: { te: 'విదియ', en: 'Vidiya (Dvitiya)', sa: 'द्वितीया' } },
  { num: 3, loc: { te: 'తృతీయాయాం', en: 'Tritiyayam', sa: 'तृतीयायां' }, name: { te: 'తదియ', en: 'Tadiya (Tritiya)', sa: 'तृतीया' } },
  { num: 4, loc: { te: 'చతుర్థ్యాం', en: 'Chaturthyam', sa: 'चतुर्थ्यां' }, name: { te: 'చవితి', en: 'Chavithi (Chaturthi)', sa: 'चतुर्थी' } },
  { num: 5, loc: { te: 'పంచమ్యాం', en: 'Panchamyam', sa: 'पञ्चम्यां' }, name: { te: 'పంచమి', en: 'Panchami', sa: 'पञ्चमी' } },
  { num: 6, loc: { te: 'షష్ఠ్యాం', en: 'Shashthyam', sa: 'षष्ठ्यां' }, name: { te: 'షష్ఠి', en: 'Shashthi', sa: 'षष्ठी' } },
  { num: 7, loc: { te: 'సప్తమ్యాం', en: 'Saptamyam', sa: 'सप्तम्यां' }, name: { te: 'సప్తమి', en: 'Saptami', sa: 'सप्तमी' } },
  { num: 8, loc: { te: 'అష్టమ్యాం', en: 'Ashtamyam', sa: 'अष्टम्यां' }, name: { te: 'అష్టమి', en: 'Ashtami', sa: 'अष्टमी' } },
  { num: 9, loc: { te: 'నవమ్యాం', en: 'Navamyam', sa: 'नवम्यां' }, name: { te: 'నవమి', en: 'Navami', sa: 'नवमी' } },
  { num: 10, loc: { te: 'దశమ్యాం', en: 'Dashamyam', sa: 'दशम्यां' }, name: { te: 'దశమి', en: 'Dashami', sa: 'दशमी' } },
  { num: 11, loc: { te: 'ఏకాదశ్యాం', en: 'Ekadashyam', sa: 'एकादश्यां' }, name: { te: 'ఏకాదశి', en: 'Ekadashi', sa: 'एकादशी' } },
  { num: 12, loc: { te: 'ద్వాదశ్యాం', en: 'Dvadashyam', sa: 'द्वादश्यां' }, name: { te: 'ద్వాదశి', en: 'Dvadashi', sa: 'द्वादशी' } },
  { num: 13, loc: { te: 'త్రయోదశ్యాం', en: 'Trayodashyam', sa: 'त्रयोदश्यां' }, name: { te: 'త్రయోదశి', en: 'Trayodashi', sa: 'त्रयोदशी' } },
  { num: 14, loc: { te: 'చతుర్దశ్యాం', en: 'Chaturdashyam', sa: 'चतुर्दश्यां' }, name: { te: 'చతుర్దశి', en: 'Chaturdashi', sa: 'चतुर्दशी' } },
  { num: 15, loc: { te: 'పౌర్ణమాస్యాం', en: 'Purnamasyam', sa: 'पौर्णमास्यां' }, name: { te: 'పౌర్ణమి', en: 'Pournami', sa: 'पूर्णिमा' } },
  { num: 30, loc: { te: 'అమావాస్యాయాం', en: 'Amavasyayam', sa: 'अमावास्यायां' }, name: { te: 'అమావాస్య', en: 'Amavasya', sa: 'अमावास्या' } },
];

export const VASARAS = [
  { vedic: { te: 'భాను', en: 'Bhanu', sa: 'भानु' }, common: { te: 'ఆది', en: 'Ravi/Sun', sa: 'रवि' }, alt: 'ఆదివారం', enDay: 'Sunday' },
  { vedic: { te: 'ఇందు', en: 'Indu', sa: 'इन्दु' }, common: { te: 'సోమ', en: 'Soma/Mon', sa: 'सोम' }, alt: 'సోమవారం', enDay: 'Monday' },
  { vedic: { te: 'భౌమ', en: 'Bhauma', sa: 'भौम' }, common: { te: 'మంగళ', en: 'Mangala/Tue', sa: 'मङ्गल' }, alt: 'మంగళవారం', enDay: 'Tuesday' },
  { vedic: { te: 'సౌమ్య', en: 'Saumya', sa: 'सौम्य' }, common: { te: 'బుధ', en: 'Budha/Wed', sa: 'बुध' }, alt: 'బుధవారం', enDay: 'Wednesday' },
  { vedic: { te: 'బృహస్పతి', en: 'Brihaspati', sa: 'बृहस्पति' }, common: { te: 'గురు', en: 'Guru/Thu', sa: 'गुरु' }, alt: 'గురువారం', enDay: 'Thursday' },
  { vedic: { te: 'భృగు', en: 'Bhrigu', sa: 'भृगु' }, common: { te: 'శుక్ర', en: 'Shukra/Fri', sa: 'शुक्र' }, alt: 'శుక్రవారం', enDay: 'Friday' },
  { vedic: { te: 'స్థిర', en: 'Sthira', sa: 'स्थिर' }, common: { te: 'శని', en: 'Shani/Sat', sa: 'शनि' }, alt: 'శనివారం', enDay: 'Saturday' },
];

export const NAKSHATRAS = [
  ['అశ్వినీ', 'Ashvini', 'अश्विनी'], ['భరణీ', 'Bharani', 'भरणी'], ['కృత్తికా', 'Krittika', 'कृत्तिका'],
  ['రోహిణీ', 'Rohini', 'रोहिणी'], ['మృగశిరా', 'Mrigashirsha', 'मृगशिरा'], ['ఆర్ద్రా', 'Ardra', 'आर्द्रा'],
  ['పునర్వసు', 'Punarvasu', 'पुनर्वसु'], ['పుష్య', 'Pushya', 'पुष्य'], ['ఆశ్లేషా', 'Ashlesha', 'आश्लेषा'],
  ['మఘా', 'Magha', 'मघा'], ['పూర్వఫల్గునీ', 'Purva Phalguni', 'पूर्वफल्गुनी'], ['ఉత్తరఫల్గునీ', 'Uttara Phalguni', 'उत्तरफल्गुनी'],
  ['హస్తా', 'Hasta', 'हस्त'], ['చిత్రా', 'Chitra', 'चित्रा'], ['స్వాతీ', 'Svati', 'स्वाति'],
  ['విశాఖా', 'Vishakha', 'विशाखा'], ['అనూరాధా', 'Anuradha', 'अनुराधा'], ['జ్యేష్ఠా', 'Jyeshtha', 'ज्येष्ठा'],
  ['మూలా', 'Mula', 'मूल'], ['పూర్వాషాఢా', 'Purva Ashadha', 'पूर्वाषाढा'], ['ఉత్తరాషాఢా', 'Uttara Ashadha', 'उत्तराषाढा'],
  ['శ్రవణ', 'Shravana', 'श्रवण'], ['ధనిష్ఠా', 'Dhanishtha', 'धनिष्ठा'], ['శతభిషక్', 'Shatabhisha', 'शतभिषक्'],
  ['పూర్వభాద్రపదా', 'Purva Bhadrapada', 'पूर्वभाद्रपदा'], ['ఉత్తరభాద్రపదా', 'Uttara Bhadrapada', 'उत्तरभाद्रपदा'], ['రేవతీ', 'Revati', 'रेवती'],
].map(([te, en, sa]) => ({ te, en, sa }));

export const YOGAS = [
  ['విష్కంభ', 'Vishkambha', 'विष्कम्भ'], ['ప్రీతి', 'Priti', 'प्रीति'], ['ఆయుష్మాన్', 'Ayushman', 'आयुष्मान्'],
  ['సౌభాగ్య', 'Saubhagya', 'सौभाग्य'], ['శోభన', 'Shobhana', 'शोभन'], ['అతిగండ', 'Atiganda', 'अतिगण्ड'],
  ['సుకర్మ', 'Sukarma', 'सुकर्मा'], ['ధృతి', 'Dhriti', 'धृति'], ['శూల', 'Shula', 'शूल'],
  ['గండ', 'Ganda', 'गण्ड'], ['వృద్ధి', 'Vriddhi', 'वृद्धि'], ['ధ్రువ', 'Dhruva', 'ध्रुव'],
  ['వ్యాఘాత', 'Vyaghata', 'व्याघात'], ['హర్షణ', 'Harshana', 'हर्षण'], ['వజ్ర', 'Vajra', 'वज्र'],
  ['సిద్ధి', 'Siddhi', 'सिद्धि'], ['వ్యతీపాత', 'Vyatipata', 'व्यतीपात'], ['వరీయాన్', 'Variyan', 'वरीयान्'],
  ['పరిఘ', 'Parigha', 'परिघ'], ['శివ', 'Shiva', 'शिव'], ['సిద్ధ', 'Siddha', 'सिद्ध'],
  ['సాధ్య', 'Sadhya', 'साध्य'], ['శుభ', 'Shubha', 'शुभ'], ['శుక్ల', 'Shukla', 'शुक्ल'],
  ['బ్రహ్మ', 'Brahma', 'ब्रह्म'], ['ఐంద్ర', 'Aindra', 'ऐन्द्र'], ['వైధృతి', 'Vaidhriti', 'वैधृति'],
].map(([te, en, sa]) => ({ te, en, sa }));

export const KARANAS = {
  kimstughna: { te: 'కింస్తుఘ్న', en: 'Kimstughna', sa: 'किंस्तुघ्न' },
  bava: { te: 'బవ', en: 'Bava', sa: 'बव' },
  balava: { te: 'బాలవ', en: 'Balava', sa: 'बालव' },
  kaulava: { te: 'కౌలవ', en: 'Kaulava', sa: 'कौलव' },
  taitila: { te: 'తైతిల', en: 'Taitila', sa: 'तैतिल' },
  garaja: { te: 'గరజ', en: 'Garaja', sa: 'गरज' },
  vanija: { te: 'వణిజ', en: 'Vanija', sa: 'वणिज' },
  vishti: { te: 'విష్టి (భద్ర)', en: 'Vishti (Bhadra)', sa: 'विष्टि' },
  shakuni: { te: 'శకుని', en: 'Shakuni', sa: 'शकुनि' },
  chatushpada: { te: 'చతుష్పాద', en: 'Chatushpada', sa: 'चतुष्पाद' },
  naga: { te: 'నాగ', en: 'Naga', sa: 'नाग' },
};

const MOVABLE_KARANAS = ['bava', 'balava', 'kaulava', 'taitila', 'garaja', 'vanija', 'vishti'];

function getKarana(halfTithiIdx) {
  // halfTithiIdx: 0..59 where 0 = first half of Shukla Pratipada
  if (halfTithiIdx === 0) return KARANAS.kimstughna;
  if (halfTithiIdx === 57) return KARANAS.shakuni;
  if (halfTithiIdx === 58) return KARANAS.chatushpada;
  if (halfTithiIdx === 59) return KARANAS.naga;
  return KARANAS[MOVABLE_KARANAS[(halfTithiIdx - 1) % 7]];
}

export function formatMinutes12h(minOfDay) {
  const m = ((Math.round(minOfDay) % 1440) + 1440) % 1440;
  const h24 = Math.floor(m / 60);
  const mm = m % 60;
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, '0')}:${String(mm).padStart(2, '0')} ${suffix}`;
}

export function formatMinutes24h(minOfDay) {
  const m = ((Math.round(minOfDay) % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}

export function formatTimeInTZ(date, timeZone, baseLocalYMD) {
  const p = getLocalParts(date, timeZone);
  const t = formatMinutes12h(p.hour * 60 + p.minute + p.second / 60);
  if (!baseLocalYMD) return t;
  const isNext =
    p.year > baseLocalYMD.year ||
    (p.year === baseLocalYMD.year && p.month > baseLocalYMD.month) ||
    (p.year === baseLocalYMD.year && p.month === baseLocalYMD.month && p.day > baseLocalYMD.day);
  const isPrev =
    p.year < baseLocalYMD.year ||
    (p.year === baseLocalYMD.year && p.month < baseLocalYMD.month) ||
    (p.year === baseLocalYMD.year && p.month === baseLocalYMD.month && p.day < baseLocalYMD.day);
  if (isNext) return `${t} (+1d)`;
  if (isPrev) return `${t} (-1d)`;
  return t;
}

function evaluateAstronomicalMoment(jd) {
  const sLon = sunLongitude(jd);
  const mLon = moonLongitude(jd);
  const ay = lahiriAyanamsa(jd);
  const sidS = norm360(sLon - ay);
  const sidM = norm360(mLon - ay);
  const phase = norm360(mLon - sLon);

  const tithiNum = Math.floor(phase / 12) + 1; // 1..30
  const isShukla = tithiNum <= 15;
  const paksha = isShukla ? PAKSHAS.shukla : PAKSHAS.krishna;
  const tithiInPaksha = isShukla ? tithiNum : tithiNum - 15;
  const tithiEntry = tithiNum === 30 ? TITHIS[15] : TITHIS[tithiInPaksha - 1];
  const tithiEndJD = findNextCrossing((x) => norm360(moonLongitude(x) - sunLongitude(x)), jd, tithiNum * 12, 12.190749, 2.0);

  const nakStep = 360 / 27;
  const nakIdx = Math.floor(sidM / nakStep);
  const nakEndJD = findNextCrossing(siderealMoon, jd, (nakIdx + 1) * nakStep, 13.176358, 2.0);

  const yogaSum = norm360(sidS + sidM);
  const yogaIdx = Math.floor(yogaSum / nakStep);
  const yogaEndJD = findNextCrossing((x) => norm360(siderealSun(x) + siderealMoon(x)), jd, (yogaIdx + 1) * nakStep, 14.161997, 2.0);

  const halfTithiIdx = Math.floor(phase / 6);
  const karana = getKarana(halfTithiIdx);
  const karanaEndJD = findNextCrossing((x) => norm360(moonLongitude(x) - sunLongitude(x)), jd, (halfTithiIdx + 1) * 6, 12.190749, 1.5);

  // Bracket the exact Amanta lunar month cleanly: guarantee prevNM <= jd < nextNM
  let prevNM = findNewMoon(jd - phase / 12.190749);
  if (prevNM > jd) prevNM = findNewMoon(prevNM - SYNODIC_MONTH);
  let nextNM = findNewMoon(prevNM + SYNODIC_MONTH);
  if (nextNM <= jd) {
    prevNM = nextNM;
    nextNM = findNewMoon(prevNM + SYNODIC_MONTH);
  }

  const rashiPrev = Math.floor(siderealSun(prevNM) / 30);
  const rashiNext = Math.floor(siderealSun(nextNM) / 30);
  const isAdhika = rashiPrev === rashiNext;
  const isKshaya = (rashiNext - rashiPrev + 12) % 12 === 2;
  const masaIdx = (rashiPrev + 1) % 12;
  const masa = MASAS[masaIdx];

  const rituIdx = Math.floor(masaIdx / 2);
  const ritu = RITUS[rituIdx];

  const isUttarayana = sidS >= 270 || sidS < 90;
  const ayana = isUttarayana
    ? { id: 'uttarayana', te: 'ఉత్తరాయనే', en: 'Uttarayanam', sa: 'उत्तरायणे', baseTe: 'ఉత్తరాయణం' }
    : { id: 'dakshinayana', te: 'దక్షిణాయనే', en: 'Dakshinayanam', sa: 'दक्षिणायणे', baseTe: 'దక్షిణాయనం' };

  return {
    sidSunDeg: sidS,
    sidMoonDeg: sidM,
    phaseDeg: phase,
    ayanamsaDeg: ay,
    tithiNum,
    tithiInPaksha,
    pakshaKey: isShukla ? 'shukla' : 'krishna',
    paksha,
    tithi: tithiEntry,
    tithiEndJD,
    nakshatraIdx: nakIdx,
    nakshatra: NAKSHATRAS[nakIdx],
    nakEndJD,
    yogaIdx,
    yoga: YOGAS[yogaIdx],
    yogaEndJD,
    karana,
    karanaEndJD,
    masaIdx,
    masa,
    isAdhika,
    isKshaya,
    rituIdx,
    ritu,
    ayana,
    prevNM,
    nextNM,
  };
}

/**
 * Full Telugu Amanta Chandramana Panchangam calculation.
 * @param {Date} date
 * @param {number} lat
 * @param {number} lon
 * @param {string} timeZone - IANA timezone identifier
 * @param {'live'|'lastSunrise'|'upcomingSunrise'} beforeSunriseMode
 */
export function computePanchangam(date, lat, lon, timeZone = 'Asia/Kolkata', beforeSunriseMode = 'live') {
  const local = getLocalParts(date, timeZone);
  const tzOffsetHours = getTimeZoneOffsetHours(date, timeZone);

  const todaySun = sunTimesForDate(local.year, local.month, local.day, lat, lon, tzOffsetHours);
  const prevYMD = shiftYMD(local.year, local.month, local.day, -1);
  const prevSun = sunTimesForDate(prevYMD.year, prevYMD.month, prevYMD.day, lat, lon, tzOffsetHours);

  const isBeforeSunrise = todaySun.polar ? false : local.minutesOfDay < todaySun.sunriseMin;
  const nowJD = toJD(date);

  let evalJD = nowJD;
  let vasaraIdx = local.weekday;

  if (isBeforeSunrise) {
    if (beforeSunriseMode === 'live') {
      vasaraIdx = prevYMD.weekday;
      evalJD = nowJD;
    } else if (beforeSunriseMode === 'lastSunrise') {
      vasaraIdx = prevYMD.weekday;
      evalJD = prevSun.sunriseJD + 1e-4; // strictly after yesterday's sunrise
    } else if (beforeSunriseMode === 'upcomingSunrise') {
      vasaraIdx = local.weekday;
      evalJD = todaySun.sunriseJD + 1e-4; // strictly at today's upcoming sunrise
    }
  }

  const m = evaluateAstronomicalMoment(evalJD);
  const vasara = VASARAS[vasaraIdx];

  // Telugu Ugadi-based 60-year Samvatsara (Prabhava = 1987, Parabhava = 2026)
  // If local Gregorian month <= 4 and lunar month is Pushya/Magha/Phalguna (idx >= 9), we are still in previous Ugadi year.
  let ugadiYear = local.year;
  if (local.month <= 4 && m.masaIdx >= 9) {
    ugadiYear = local.year - 1;
  } else if (local.month >= 11 && m.masaIdx <= 2) {
    // Safety edge guard
    ugadiYear = local.year + 1;
  }
  const samvatsaraIdx = ((ugadiYear - 1987) % 60 + 60) % 60;
  const samvatsara = SAMVATSARAS[samvatsaraIdx];

  // Shaka & Kali years
  const shakaYear = ugadiYear - 78;
  const kaliYear = ugadiYear + 3101;

  // Format masa label with Adhika / Nija awareness
  const masaLabel = m.isAdhika
    ? { te: `అధిక ${m.masa.te}`, en: `Adhika ${m.masa.en}`, sa: `अधिक ${m.masa.sa}` }
    : { te: m.masa.te, en: m.masa.en, sa: m.masa.sa };

  // Sandhya Kaala windows (in local minutes from midnight)
  const pratahStart = todaySun.sunriseMin - 48;
  const pratahEnd = todaySun.sunriseMin + 48;
  const madhyahnikaStart = todaySun.solarNoonMin - 48;
  const madhyahnikaEnd = todaySun.solarNoonMin + 48;
  const sayamStart = todaySun.sunsetMin - 48;
  const sayamEnd = todaySun.sunsetMin + 48;

  let suggestedSandhya = 'pratah';
  if (local.minutesOfDay >= pratahEnd + 60 && local.minutesOfDay < sayamStart - 60) {
    suggestedSandhya = 'madhyahnika';
  } else if (local.minutesOfDay >= sayamStart - 60) {
    suggestedSandhya = 'sayam';
  }

  // Prayaschitta flags
  const pratahNeedsPrayaschitta = !todaySun.polar && local.minutesOfDay > todaySun.sunriseMin;
  const sayamNeedsPrayaschitta = !todaySun.polar && local.minutesOfDay > todaySun.sunsetMin;

  // Alternative pre-sunrise snapshots for user comparison
  const beforeSunriseComparison = isBeforeSunrise
    ? {
        live: (() => {
          const x = evaluateAstronomicalMoment(nowJD);
          return { vasara: VASARAS[prevYMD.weekday], tithi: x.tithi, paksha: x.paksha, nakshatra: x.nakshatra };
        })(),
        lastSunrise: (() => {
          const x = evaluateAstronomicalMoment(prevSun.sunriseJD + 1e-4);
          return { vasara: VASARAS[prevYMD.weekday], tithi: x.tithi, paksha: x.paksha, nakshatra: x.nakshatra };
        })(),
        upcomingSunrise: (() => {
          const x = evaluateAstronomicalMoment(todaySun.sunriseJD + 1e-4);
          return { vasara: VASARAS[local.weekday], tithi: x.tithi, paksha: x.paksha, nakshatra: x.nakshatra };
        })(),
      }
    : null;

  return {
    local,
    tzOffsetHours,
    timeZone,
    isBeforeSunrise,
    beforeSunriseMode,
    beforeSunriseComparison,
    sun: {
      sunriseMin: todaySun.sunriseMin,
      solarNoonMin: todaySun.solarNoonMin,
      sunsetMin: todaySun.sunsetMin,
      sunriseStr: todaySun.polar ? (todaySun.polar === 'day' ? 'Midnight Sun' : 'Polar Night') : formatMinutes12h(todaySun.sunriseMin),
      solarNoonStr: formatMinutes12h(todaySun.solarNoonMin),
      sunsetStr: todaySun.polar ? (todaySun.polar === 'day' ? 'Midnight Sun' : 'Polar Night') : formatMinutes12h(todaySun.sunsetMin),
      polar: todaySun.polar,
    },
    windows: {
      pratah: {
        uttama: `${formatMinutes12h(pratahStart)} – ${formatMinutes12h(todaySun.sunriseMin)}`,
        madhyama: `${formatMinutes12h(todaySun.sunriseMin)} – ${formatMinutes12h(pratahEnd)}`,
        needsPrayaschitta: pratahNeedsPrayaschitta,
      },
      madhyahnika: {
        uttama: `${formatMinutes12h(madhyahnikaStart)} – ${formatMinutes12h(todaySun.solarNoonMin)}`,
        madhyama: `${formatMinutes12h(todaySun.solarNoonMin)} – ${formatMinutes12h(madhyahnikaEnd)}`,
        needsPrayaschitta: false,
      },
      sayam: {
        uttama: `${formatMinutes12h(sayamStart)} – ${formatMinutes12h(todaySun.sunsetMin)}`,
        madhyama: `${formatMinutes12h(todaySun.sunsetMin)} – ${formatMinutes12h(sayamEnd)}`,
        needsPrayaschitta: sayamNeedsPrayaschitta,
      },
    },
    suggestedSandhya,
    samvatsaraIdx,
    samvatsara,
    ugadiYear,
    shakaYear,
    kaliYear,
    ayana: m.ayana,
    ritu: m.ritu,
    masa: masaLabel,
    baseMasa: m.masa,
    isAdhika: m.isAdhika,
    isKshaya: m.isKshaya,
    pakshaKey: m.pakshaKey,
    paksha: m.paksha,
    tithiNum: m.tithiNum,
    tithiInPaksha: m.tithiInPaksha,
    tithi: m.tithi,
    tithiEndStr: formatTimeInTZ(fromJD(m.tithiEndJD), timeZone, local),
    vasaraIdx,
    vasara,
    nakshatraIdx: m.nakshatraIdx,
    nakshatra: m.nakshatra,
    nakEndStr: formatTimeInTZ(fromJD(m.nakEndJD), timeZone, local),
    yogaIdx: m.yogaIdx,
    yoga: m.yoga,
    yogaEndStr: formatTimeInTZ(fromJD(m.yogaEndJD), timeZone, local),
    karana: m.karana,
    karanaEndStr: formatTimeInTZ(fromJD(m.karanaEndJD), timeZone, local),
    debug: {
      sidSunDeg: m.sidSunDeg,
      sidMoonDeg: m.sidMoonDeg,
      phaseDeg: m.phaseDeg,
      ayanamsaDeg: m.ayanamsaDeg,
      evalISO: fromJD(evalJD).toISOString(),
    },
  };
}
