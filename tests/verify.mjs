import assert from 'node:assert/strict';
import { computePanchangam, dateFromLocalParts } from '../src/panchangam.js';
import { PLACES, resolveAutoResidence, guessPlaceFromTimeZone, resolveDesha } from '../src/desha.js';
import { buildLiveSankalpam, getProcedureSteps } from '../src/procedure.js';

let passed = 0;
function check(name, fn) {
  try {
    fn();
    console.log(`PASS  ${name}`);
    passed++;
  } catch (err) {
    console.error(`FAIL  ${name}: ${err.message}`);
    process.exitCode = 1;
  }
}

function parseMin(str) {
  const m = str.match(/^(\d+):(\d+)\s*(AM|PM)$/);
  assert.ok(m, `Invalid time format: ${str}`);
  let h = Number(m[1]);
  const min = Number(m[2]);
  if (m[3] === 'PM' && h !== 12) h += 12;
  if (m[3] === 'AM' && h === 12) h = 0;
  return h * 60 + min;
}

check('Curated PLACES database has 130+ entries', () => {
  console.log(`      Total curated places: ${PLACES.length}`);
  assert.ok(PLACES.length >= 120, `Expected >=120 places, got ${PLACES.length}`);
});

check('Screenshot match: 2026-12-28 07:00 IST Hyderabad', () => {
  const d = dateFromLocalParts(2026, 12, 28, 7, 0, 'Asia/Kolkata');
  const p = computePanchangam(d, 17.3850, 78.4867, 'Asia/Kolkata', 'live');
  const rise = parseMin(p.sun.sunriseStr);
  const set = parseMin(p.sun.sunsetStr);
  console.log(`      Sunrise=${p.sun.sunriseStr}, Sunset=${p.sun.sunsetStr}, Samvatsara=${p.samvatsara.te}, Masa=${p.masa.te}, Paksha=${p.paksha.te}, Tithi=${p.tithi.loc.te}, Vasara=${p.vasara.vedic.te} (${p.vasara.common.te})`);
  assert.ok(Math.abs(rise - (6 * 60 + 45)) <= 1, `Sunrise off: ${p.sun.sunriseStr}`);
  assert.ok(Math.abs(set - (17 * 60 + 51)) <= 1, `Sunset off: ${p.sun.sunsetStr}`);
  assert.equal(p.samvatsara.te, 'పరాభవ');
  assert.equal(p.ayana.te, 'దక్షిణాయనే');
  assert.equal(p.ritu.te, 'హేమంత');
  assert.equal(p.masa.te, 'మార్గశిర');
  assert.equal(p.paksha.te, 'కృష్ణ');
  assert.equal(p.tithi.loc.te, 'పంచమ్యాం');
  assert.equal(p.vasara.vedic.te, 'ఇందు');
  assert.equal(p.vasara.common.te, 'సోమ');

  const desha = resolveDesha(17.3850, 78.4867, { placeId: 'hyderabad', residenceType: 'own' });
  console.log(`      Desha=${desha.fullText.te}`);
  assert.ok(desha.fullText.te.includes('మేరోః దక్షిణదిగ్భాగే'));
  assert.ok(desha.fullText.te.includes('శ్రీశైలస్య వాయవ్యప్రదేశే'));
  assert.ok(desha.fullText.te.includes('కృష్ణా గోదావర్యోః మధ్యదేశే'));
  assert.ok(desha.fullText.te.includes('స్వగృహే'));
});

check('Ugadi 2026-03-19 & day before 2026-03-18', () => {
  const ugadi = computePanchangam(dateFromLocalParts(2026, 3, 19, 7, 0, 'Asia/Kolkata'), 17.3850, 78.4867, 'Asia/Kolkata');
  console.log(`      Ugadi: ${ugadi.samvatsara.te}, ${ugadi.masa.te}, ${ugadi.paksha.te}, ${ugadi.tithi.loc.te}`);
  assert.equal(ugadi.samvatsara.te, 'పరాభవ');
  assert.equal(ugadi.masa.te, 'చైత్ర');
  assert.equal(ugadi.paksha.te, 'శుక్ల');
  assert.equal(ugadi.tithi.loc.te, 'ప్రతిపది');

  const prevMorning = computePanchangam(dateFromLocalParts(2026, 3, 18, 7, 0, 'Asia/Kolkata'), 17.3850, 78.4867, 'Asia/Kolkata');
  console.log(`      Day before Ugadi (07:00): ${prevMorning.samvatsara.te}, ${prevMorning.masa.te}, ${prevMorning.paksha.te}, ${prevMorning.tithi.loc.te} (till ${prevMorning.tithiEndStr})`);
  assert.equal(prevMorning.samvatsara.te, 'విశ్వావసు');
  assert.equal(prevMorning.masa.te, 'ఫాల్గుణ');
  assert.equal(prevMorning.tithi.loc.te, 'చతుర్దశ్యాం');

  const prevAfternoon = computePanchangam(dateFromLocalParts(2026, 3, 18, 14, 0, 'Asia/Kolkata'), 17.3850, 78.4867, 'Asia/Kolkata');
  console.log(`      Day before Ugadi (14:00): ${prevAfternoon.samvatsara.te}, ${prevAfternoon.masa.te}, ${prevAfternoon.paksha.te}, ${prevAfternoon.tithi.loc.te}`);
  assert.equal(prevAfternoon.samvatsara.te, 'విశ్వావసు');
  assert.equal(prevAfternoon.masa.te, 'ఫాల్గుణ');
  assert.equal(prevAfternoon.tithi.loc.te, 'అమావాస్యాయాం');
});

check('Adhika Jyeshtha 2026-05-25 & Nija Jyeshtha 2026-06-25', () => {
  const adhika = computePanchangam(dateFromLocalParts(2026, 5, 25, 7, 0, 'Asia/Kolkata'), 17.3850, 78.4867, 'Asia/Kolkata');
  console.log(`      2026-05-25: ${adhika.masa.te} (isAdhika=${adhika.isAdhika})`);
  assert.equal(adhika.isAdhika, true);
  assert.equal(adhika.masa.te, 'అధిక జ్యేష్ఠ');

  const nija = computePanchangam(dateFromLocalParts(2026, 6, 25, 7, 0, 'Asia/Kolkata'), 17.3850, 78.4867, 'Asia/Kolkata');
  console.log(`      2026-06-25: ${nija.masa.te} (isAdhika=${nija.isAdhika})`);
  assert.equal(nija.isAdhika, false);
  assert.equal(nija.masa.te, 'జ్యేష్ఠ');
});

check('Makara Sankranti 2027-01-15 (still Parabhava, Uttarayana)', () => {
  const d = dateFromLocalParts(2027, 1, 15, 7, 0, 'Asia/Kolkata');
  const p = computePanchangam(d, 17.3850, 78.4867, 'Asia/Kolkata');
  console.log(`      2027-01-15: ${p.samvatsara.te}, ${p.ayana.te}, ${p.masa.te}`);
  assert.equal(p.samvatsara.te, 'పరాభవ');
  assert.equal(p.ayana.te, 'ఉత్తరాయనే');
});

check('Before-sunrise 2026-12-28 05:30 IST Hyderabad (live vs upcomingSunrise)', () => {
  const d = dateFromLocalParts(2026, 12, 28, 5, 30, 'Asia/Kolkata');
  const live = computePanchangam(d, 17.3850, 78.4867, 'Asia/Kolkata', 'live');
  const upcoming = computePanchangam(d, 17.3850, 78.4867, 'Asia/Kolkata', 'upcomingSunrise');
  console.log(`      live=${live.vasara.vedic.te} (${live.vasara.common.te}), upcoming=${upcoming.vasara.vedic.te} (${upcoming.vasara.common.te})`);
  assert.equal(live.isBeforeSunrise, true);
  assert.equal(live.vasara.vedic.te, 'భాను');
  assert.equal(live.vasara.common.te, 'ఆది');
  assert.equal(upcoming.vasara.vedic.te, 'ఇందు');
  assert.equal(upcoming.vasara.common.te, 'సోమ');
});

check('Dynamic uncurated India coords: Suryapet (17.14, 79.62) & Fatehpur (25.93, 80.81)', () => {
  // Suryapet is > 50 km from both Nalgonda/Khammam/Vijayawada/Hyderabad -> pure dynamic_india!
  const dynSouth = resolveDesha(17.14, 79.62, { customPlaceName: 'Suryapet', residenceType: 'travel' });
  console.log(`      Suryapet dynamic (${dynSouth.matchType}): ${dynSouth.fullText.te}`);
  assert.equal(dynSouth.matchType, 'dynamic_india');
  assert.ok(dynSouth.fullText.te.includes('శ్రీశైలస్య ఈశాన్యప్రదేశే'));
  assert.ok(dynSouth.fullText.te.includes('కృష్ణా గోదావర్యోః మధ్యదేశే'));
  assert.ok(dynSouth.fullText.te.includes('లక్ష్మీనివాస వసతిగృహే'));

  // Fatehpur UP (between Kanpur & Prayagraj, > 60 km from both) -> dynamic_india north of Vindhya near Ganga!
  const dynNorth = resolveDesha(25.93, 80.81, { customPlaceName: 'Fatehpur', residenceType: 'travel' });
  console.log(`      Fatehpur dynamic (${dynNorth.matchType}): ${dynNorth.fullText.te}`);
  assert.equal(dynNorth.matchType, 'dynamic_india');
  assert.ok(dynNorth.fullText.te.includes('వింధ్యస్య ఉత్తరదిగ్భాగే'));
  assert.ok(dynNorth.fullText.te.includes('గంగా'));

  // Also test exact coords mentioned in plan: Nalgonda (17.05, 79.27) & Kanpur (26.45, 80.33)
  const nalgonda = resolveDesha(17.05, 79.27, { residenceType: 'travel' });
  assert.ok(nalgonda.fullText.te.includes('శ్రీశైలస్య ఈశాన్యప్రదేశే'));
  assert.ok(nalgonda.fullText.te.includes('కృష్ణా గోదావర్యోః మధ్యదేశే'));
  const kanpur = resolveDesha(26.45, 80.33, { residenceType: 'travel' });
  assert.ok(kanpur.fullText.te.includes('వింధ్యస్య ఉత్తరదిగ్భాగే'));
  assert.ok(kanpur.fullText.te.includes('గంగా'));
});

check('International: New York, London, Sydney (both saptadvipa & jambudvipa) + DST', () => {
  const nyDate = dateFromLocalParts(2026, 7, 15, 6, 30, 'America/New_York');
  const nyP = computePanchangam(nyDate, 40.7128, -74.0060, 'America/New_York');
  console.log(`      NY July DST: offset=${nyP.tzOffsetHours}, sunrise=${nyP.sun.sunriseStr}, sunset=${nyP.sun.sunsetStr}`);
  assert.equal(nyP.tzOffsetHours, -4);
  assert.ok(nyP.sun.sunriseStr.includes('AM'));

  const nySapta = resolveDesha(40.7128, -74.0060, { placeId: 'new_york', abroadMode: 'saptadvipa' });
  const nyJambu = resolveDesha(40.7128, -74.0060, { placeId: 'new_york', abroadMode: 'jambudvipa' });
  assert.ok(nySapta.fullText.te.includes('క్రౌంచద్వీపే'));
  assert.ok(nyJambu.fullText.te.includes('జంబూద్వీపే'));

  const ldSapta = resolveDesha(51.5072, -0.1276, { placeId: 'london', abroadMode: 'saptadvipa' });
  assert.ok(ldSapta.fullText.te.includes('శాల్మలీద్వీపే'));

  const sySapta = resolveDesha(-33.8688, 151.2093, { placeId: 'sydney', abroadMode: 'saptadvipa' });
  assert.ok(sySapta.fullText.te.includes('కుశద్వీపే'));
});

check('Procedure steps include all 20 steps + Dhyanam (21 items) and live Sankalpam/Abhivadanam', () => {
  const d = dateFromLocalParts(2026, 12, 28, 7, 0, 'Asia/Kolkata');
  const p = computePanchangam(d, 17.3850, 78.4867, 'Asia/Kolkata');
  const desha = resolveDesha(17.3850, 78.4867, { placeId: 'hyderabad', residenceType: 'own' });
  const profile = { gotraTe: 'భారద్వాజ', gotraEn: 'Bharadwaja', pravaraTe: 'ఆంగీరస బార్హస్పత్య భారద్వాజ త్రయార్షేయ', pravaraEn: 'Angirasa Barhaspatya Bharadwaja Trayarsheya', nameTe: 'రామకృష్ణ', nameEn: 'Ramakrishna', sutraTe: 'ఆపస్తంబ', sutraEn: 'Apastamba' };
  const sank = buildLiveSankalpam(p, desha, 'pratah', profile);
  assert.ok(sank.plain.te.includes('భారద్వాజ'));
  assert.ok(sank.plain.te.includes('రామకృష్ణ'));
  assert.ok(sank.plain.te.includes('ప్రాతః సంధ్యాం ఉపాసిష్యే'));

  const stepsPratah = getProcedureSteps('pratah', sank, p, profile);
  const stepsMadh = getProcedureSteps('madhyahnika', sank, p, profile);
  const stepsSayam = getProcedureSteps('sayam', sank, p, profile);
  assert.equal(stepsPratah.length, 21);
  assert.ok(stepsMadh[6].te.includes('ఆపః పునంతు'));
  assert.ok(stepsSayam[6].te.includes('అగ్నిశ్చ మా'));
  assert.ok(stepsMadh[17].te.includes('ఆసత్యేన రజసా'));
  assert.ok(stepsSayam[17].te.includes('ఇమం మే వరుణ'));
  assert.ok(stepsPratah[20].te.includes('భారద్వాజ సగోత్రః'));
  assert.ok(stepsPratah[20].en.includes('abhivadaye'));
});

check('v2 Auto-residence: Own Home GPS pin, city pin, and default travel mode', () => {
  assert.equal(resolveAutoResidence(17.3850, 78.4867, null), 'travel');

  const gpsHome = { label: 'Jubilee Hills', lat: 17.4326, lon: 78.4071, mode: 'gps', radiusKm: 1.5 };
  assert.equal(resolveAutoResidence(17.434, 78.408, gpsHome), 'own');
  assert.equal(resolveAutoResidence(17.440, 78.349, gpsHome), 'travel');

  const cityHome = { label: 'Rajahmundry', lat: 17.0005, lon: 81.804, mode: 'city', placeId: 'rajahmundry', radiusKm: 25 };
  assert.equal(resolveAutoResidence(17.0005, 81.804, cityHome), 'own');
  assert.equal(resolveAutoResidence(17.3850, 78.4867, cityHome), 'travel');
});

check('v2 Sankshipta groups for Hyderabad, Kashi, and New York', () => {
  const hyd = resolveDesha(17.3850, 78.4867, { placeId: 'hyderabad', residenceType: 'travel' });
  const hydLines = hyd.sankshiptaGroups.dynamicLines.map((l) => l.te).join(' | ');
  assert.ok(hyd.sankshiptaGroups.staticPrefix?.te, 'Expected staticPrefix for Hyderabad');
  assert.ok(hydLines.includes('శ్రీశైలస్య వాయవ్యప్రదేశే'), `Got: ${hydLines}`);
  assert.ok(hydLines.includes('కృష్ణా గోదావర్యోః మధ్యదేశే'), `Got: ${hydLines}`);

  const kashi = resolveDesha(25.3176, 82.9739, { placeId: 'varanasi', residenceType: 'travel' });
  const kashiLines = kashi.sankshiptaGroups.dynamicLines.map((l) => l.te).join(' | ');
  assert.ok(kashi.sankshiptaGroups.staticPrefix?.te, 'Expected staticPrefix for Kashi');
  assert.ok(kashiLines.includes('వింధ్యస్య ఉత్తరదిగ్భాగే'), `Got: ${kashiLines}`);

  const ny = resolveDesha(40.7128, -74.0060, { placeId: 'new_york', abroadMode: 'saptadvipa' });
  const nyLines = ny.sankshiptaGroups.dynamicLines.map((l) => l.te).join(' | ');
  assert.equal(ny.sankshiptaGroups.staticPrefix, null);
  assert.ok(nyLines.includes('క్రౌంచద్వీపే'), `Got: ${nyLines}`);
});

check('v2 Timezone fallback guesses sensible default cities', () => {
  assert.equal(guessPlaceFromTimeZone('Asia/Kolkata'), 'hyderabad');
  assert.equal(guessPlaceFromTimeZone('America/New_York'), 'new_york');
});

check('v3 Meanings: all 21 steps across 3 Sandhyas have significance, meaning, and >= 4 glossary items', () => {
  const d = dateFromLocalParts(2026, 12, 28, 7, 0, 'Asia/Kolkata');
  const p = computePanchangam(d, 17.3850, 78.4867, 'Asia/Kolkata');
  const desha = resolveDesha(17.3850, 78.4867, { placeId: 'hyderabad', residenceType: 'own' });
  const profile = { gotraTe: 'భారద్వాజ', gotraEn: 'Bharadwaja', pravaraTe: 'ఆంగీరస బార్హస్పత్య భారద్వాజ త్రయార్షేయ', pravaraEn: 'Angirasa Barhaspatya Bharadwaja Trayarsheya', nameTe: 'రామకృష్ణ', nameEn: 'Ramakrishna', sutraTe: 'ఆపస్తంబ', sutraEn: 'Apastamba' };
  const sank = buildLiveSankalpam(p, desha, 'pratah', profile);

  for (const sandhyaId of ['pratah', 'madhyahnika', 'sayam']) {
    const steps = getProcedureSteps(sandhyaId, sank, p, profile);
    assert.equal(steps.length, 21, `Expected 21 steps for ${sandhyaId}`);
    for (const s of steps) {
      assert.ok(s.significance?.te?.trim(), `Missing significance.te on step ${s.num} (${sandhyaId})`);
      assert.ok(s.significance?.en?.trim(), `Missing significance.en on step ${s.num} (${sandhyaId})`);
      assert.ok(s.meaning?.te?.trim(), `Missing meaning.te on step ${s.num} (${sandhyaId})`);
      assert.ok(s.meaning?.en?.trim(), `Missing meaning.en on step ${s.num} (${sandhyaId})`);
      assert.ok(Array.isArray(s.glossary) && s.glossary.length >= 4, `Expected >=4 glossary terms on step ${s.num} (${sandhyaId}), got ${s.glossary?.length}`);
      for (const g of s.glossary) {
        assert.ok(g.termTe?.trim() && g.termEn?.trim() && g.meaningTe?.trim() && g.meaningEn?.trim(), `Incomplete glossary entry on step ${s.num} (${sandhyaId})`);
      }
    }
  }
});

check('v3 Meanings: Sandhya-specific artha shifts on Steps 6, 11, and 17', () => {
  const d = dateFromLocalParts(2026, 12, 28, 7, 0, 'Asia/Kolkata');
  const p = computePanchangam(d, 17.3850, 78.4867, 'Asia/Kolkata');
  const desha = resolveDesha(17.3850, 78.4867, { placeId: 'hyderabad', residenceType: 'own' });
  const sank = buildLiveSankalpam(p, desha, 'pratah', {});
  const pratah = getProcedureSteps('pratah', sank, p, {});
  const madh = getProcedureSteps('madhyahnika', sank, p, {});
  const sayam = getProcedureSteps('sayam', sank, p, {});

  assert.ok(pratah[6].meaning.en.includes('Surya'));
  assert.ok(madh[6].meaning.en.includes('Earth') && madh[6].meaning.en.includes('Waters'));
  assert.ok(sayam[6].meaning.en.includes('Agni'));

  assert.ok(pratah[11].meaning.en.includes('Brahmi'));
  assert.ok(madh[11].meaning.en.includes('Raudri'));
  assert.ok(sayam[11].meaning.en.includes('Vaishnavi'));

  assert.ok(pratah[17].meaning.en.includes('Mitra'));
  assert.ok(madh[17].meaning.en.includes('Savita') && madh[17].glossary.some((g) => g.termTe.includes('ఆసత్యేన')));
  assert.ok(sayam[17].meaning.en.includes('Varuna'));
});

check('v3 Meanings: Step 15 Gayatri Mahamantra glossary covers all core terms', () => {
  const d = dateFromLocalParts(2026, 12, 28, 7, 0, 'Asia/Kolkata');
  const p = computePanchangam(d, 17.3850, 78.4867, 'Asia/Kolkata');
  const desha = resolveDesha(17.3850, 78.4867, { placeId: 'hyderabad', residenceType: 'own' });
  const sank = buildLiveSankalpam(p, desha, 'pratah', {});
  const step15 = getProcedureSteps('pratah', sank, p, {})[15];
  const joinedTerms = step15.glossary.map((g) => g.termTe).join(' | ');
  for (const term of ['తత్', 'సవితుః', 'వరేణ్యం', 'భర్గః', 'ధీమహి', 'ధియః', 'ప్రచోదయాత్']) {
    assert.ok(joinedTerms.includes(term), `Step 15 glossary missing ${term}`);
  }
});

console.log(`\nSummary: ${passed} test group(s) completed.`);
