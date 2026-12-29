import { computePanchangam, dateFromLocalParts, getLocalParts } from './src/panchangam.js';
import {
  PLACES,
  findPlaceById,
  guessPlaceFromTimeZone,
  resolveAutoResidence,
  resolveDesha,
} from './src/desha.js';
import { GOTRA_PRESETS, SANDHYA_META, buildLiveSankalpam, getProcedureSteps } from './src/procedure.js';
import { SANKALPAM_RULES } from './src/rules.js';

const STORAGE_KEY_V3 = 'sandhya_sankalpam_state_v3';
const STORAGE_KEY_V2 = 'sandhya_sankalpam_state_v2';
const STORAGE_KEY_V1 = 'sandhya_sankalpam_state_v1';

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Handcrafted 1.55px-stroke SVG snippets (zero raw emojis in chrome)
const ICONS = {
  moon: `<svg class="ui-ico" viewBox="0 0 24 24" width="17" height="17"><path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z"/></svg>`,
  sun: `<svg class="ui-ico" viewBox="0 0 24 24" width="17" height="17"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7"/></svg>`,
  alertSun: `<svg class="ui-ico" viewBox="0 0 24 24" width="15" height="15"><path d="M3 17h18M7 17a5 5 0 0 1 10 0M12 6.5v2.5"/></svg>`,
  chevron: `<svg class="ui-ico padartha-caret" viewBox="0 0 24 24" width="16" height="16"><path d="m7 10 5 5 5-5"/></svg>`,
  suryaDivider: `<span class="sk-divider-rule"></span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><circle cx="12" cy="12" r="3.6" fill="currentColor" fill-opacity="0.22"/><line x1="12" y1="2.2" x2="12" y2="5.6"/><line x1="12" y1="18.4" x2="12" y2="21.8"/><line x1="2.2" y1="12" x2="5.6" y2="12"/><line x1="18.4" y1="12" x2="21.8" y2="12"/><line x1="5.2" y1="5.2" x2="7.5" y2="7.5"/><line x1="16.5" y1="16.5" x2="18.8" y2="18.8"/><line x1="18.8" y1="5.2" x2="16.5" y2="7.5"/><line x1="7.5" y1="16.5" x2="5.2" y2="18.8"/></svg><span class="sk-divider-rule"></span>`,
};

function buildInitialLocation() {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata';
  const guessed = findPlaceById(guessPlaceFromTimeZone(tz));
  return {
    placeId: guessed.id,
    name: guessed.name,
    teName: guessed.teName,
    stateOrCountry: guessed.stateOrCountry,
    lat: guessed.lat,
    lon: guessed.lon,
    tz: guessed.tz,
    isCustom: false,
  };
}

const defaultState = {
  script: 'te', // 'te' | 'en' | 'sa'
  theme: 'light',
  activeTab: 'sankalpam',
  viewMode: 'quick', // Default: సంక్షిప్త (Desha + Kala key highlighted words)
  reciteScale: 1.32,
  sandhya: 'pratah',
  sandhyaManual: false,
  selectedLocation: buildInitialLocation(),
  ownHome: null, // { label, lat, lon, mode: 'gps'|'city', placeId?, radiusKm }
  autoGpsOnLoad: true,
  residenceType: 'travel',
  residenceManual: false,
  customOverride: '',
  beforeSunriseMode: 'live',
  abroadMode: 'saptadvipa',
  includeNakshatraName: false,
  showTranslit: true,
  showMeanings: true,
  japaTarget: 28,
  japaCount: 0,
  profile: {
    gotraTe: '',
    gotraEn: '',
    pravaraTe: '',
    pravaraEn: '',
    nameTe: '',
    nameEn: '',
    sutraTe: 'ఆపస్తంబ',
    sutraEn: 'Apastamba',
  },
};

function loadState() {
  try {
    const rawV3 = localStorage.getItem(STORAGE_KEY_V3);
    if (rawV3) {
      const parsed = JSON.parse(rawV3);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        selectedLocation: { ...defaultState.selectedLocation, ...(parsed.selectedLocation || {}) },
        profile: { ...defaultState.profile, ...(parsed.profile || {}) },
      };
    }
    const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
    if (rawV2) {
      const old = JSON.parse(rawV2);
      return {
        ...structuredClone(defaultState),
        script: old.script || 'te',
        theme: old.theme || 'light',
        selectedLocation: { ...defaultState.selectedLocation, ...(old.selectedLocation || {}) },
        ownHome: old.ownHome ?? null,
        autoGpsOnLoad: old.autoGpsOnLoad !== false,
        beforeSunriseMode: old.beforeSunriseMode || 'live',
        abroadMode: old.abroadMode || 'saptadvipa',
        includeNakshatraName: !!old.includeNakshatraName,
        showTranslit: old.showTranslit !== false,
        showMeanings: old.showMeanings !== false,
        japaTarget: old.japaTarget || 28,
        japaCount: old.japaCount || 0,
        profile: { ...defaultState.profile, ...(old.profile || {}) },
      };
    }
    const rawV1 = localStorage.getItem(STORAGE_KEY_V1);
    if (rawV1) {
      const old = JSON.parse(rawV1);
      return {
        ...structuredClone(defaultState),
        profile: { ...defaultState.profile, ...(old.profile || {}) },
        script: old.script || 'te',
        theme: old.theme || 'light',
        beforeSunriseMode: old.beforeSunriseMode || 'live',
        abroadMode: old.abroadMode || 'saptadvipa',
      };
    }
  } catch {
    // ignore storage errors
  }
  return structuredClone(defaultState);
}

const state = loadState();
let simDate = new Date();
let isCustomTime = false;
let currentFilterGroup = 'all';
let gpsToastTimer = null;
const openSteps = new Set([4, 9, 15, 20]);
const openRules = new Set(['desha-india', 'residence-clause', 'before-sunrise']);

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY_V3, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getEffectiveResidence() {
  if (state.residenceManual) return state.residenceType;
  return resolveAutoResidence(state.selectedLocation.lat, state.selectedLocation.lon, state.ownHome);
}

function formatShortDate(local) {
  return `${String(local.day).padStart(2, '0')} ${MONTHS_SHORT[local.month - 1]} ${local.year}`;
}

function formatShortTime(local) {
  const h = local.hour;
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(h12).padStart(2, '0')}:${String(local.minute).padStart(2, '0')} ${suffix}`;
}

function syncDateTimeInputs() {
  const loc = getLocalParts(simDate, state.selectedLocation.tz);
  document.getElementById('dateInput').value = `${loc.year}-${String(loc.month).padStart(2, '0')}-${String(loc.day).padStart(2, '0')}`;
  document.getElementById('timeInput').value = `${String(loc.hour).padStart(2, '0')}:${String(loc.minute).padStart(2, '0')}`;
}

// ---------------- Living Surya Horizon Arc ----------------

function renderSuryaArc(panchangam) {
  const svg = document.getElementById('suryaArcSvg');
  if (!svg) return;

  const lang = state.script;
  const xStart = 48;
  const xEnd = 332;
  const yHorizon = 64;
  const cx = 190;
  const rx = (xEnd - xStart) / 2; // 142
  const ry = 44;

  const rise = panchangam.sun.sunriseMin;
  const set = panchangam.sun.sunsetMin;
  const nowMin = panchangam.local.minutesOfDay;
  const isPolar = !!panchangam.sun.polar;

  let orbX = cx;
  let orbY = yHorizon - ry;
  let orbOpacity = 1;
  let progressFrac = 0.5;
  let isDaylight = true;

  if (isPolar) {
    orbX = cx;
    orbY = panchangam.sun.polar === 'day' ? yHorizon - ry + 6 : yHorizon + 5;
    isDaylight = panchangam.sun.polar === 'day';
    progressFrac = isDaylight ? 0.5 : 0;
  } else if (nowMin < rise) {
    orbX = xStart - 8;
    orbY = yHorizon + 2;
    orbOpacity = 0.78;
    progressFrac = 0;
    isDaylight = false;
  } else if (nowMin > set) {
    orbX = xEnd + 8;
    orbY = yHorizon + 2;
    orbOpacity = 0.7;
    progressFrac = 1;
    isDaylight = false;
  } else {
    progressFrac = Math.max(0, Math.min(1, (nowMin - rise) / Math.max(1, set - rise)));
    const theta = Math.PI * (1 - progressFrac);
    orbX = cx + rx * Math.cos(theta);
    orbY = yHorizon - ry * Math.sin(theta);
  }

  let elapsedPath = '';
  if (isDaylight && progressFrac > 0.01) {
    const thetaEnd = Math.PI * (1 - progressFrac);
    const ex = cx + rx * Math.cos(thetaEnd);
    const ey = yHorizon - ry * Math.sin(thetaEnd);
    elapsedPath = `<path d="M ${xStart} ${yHorizon} A ${rx} ${ry} 0 0 1 ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="var(--surya-gold)" stroke-width="2.4" stroke-linecap="round" />`;
  }

  const rays = Array.from({ length: 8 }, (_, i) => {
    const a = (i * 2 * Math.PI) / 8;
    const x1 = orbX + 7.4 * Math.cos(a);
    const y1 = orbY + 7.4 * Math.sin(a);
    const x2 = orbX + 10.8 * Math.cos(a);
    const y2 = orbY + 10.8 * Math.sin(a);
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--surya-gold)" stroke-width="1.4" stroke-linecap="round" opacity="${orbOpacity}" />`;
  }).join('');

  const labels =
    lang === 'en'
      ? { pratah: 'Pratah · E', madhyahnika: 'Noon', sayam: 'Sayam · W' }
      : lang === 'sa'
      ? { pratah: 'प्रातः', madhyahnika: 'मध्याह्नम्', sayam: 'सायम्' }
      : { pratah: 'ప్రాతః', madhyahnika: 'మధ్యాహ్నం', sayam: 'సాయం' };

  const stations = [
    { key: 'pratah', x: xStart, y: yHorizon, lx: xStart, ly: 84, anchor: 'middle' },
    { key: 'madhyahnika', x: cx, y: yHorizon - ry, lx: cx, ly: 84, anchor: 'middle' },
    { key: 'sayam', x: xEnd, y: yHorizon, lx: xEnd, ly: 84, anchor: 'middle' },
  ];

  const stationsSvg = stations
    .map((st) => {
      const active = state.sandhya === st.key;
      return `
        <g class="arc-station" data-arc-sandhya="${st.key}" role="button" tabindex="0" aria-label="Switch to ${st.key} sandhya">
          <circle cx="${st.x}" cy="${st.y}" r="18" fill="transparent" />
          <circle cx="${st.x}" cy="${st.y}" r="${active ? 4.2 : 2.6}" fill="${active ? 'var(--primary)' : 'var(--muted)'}" stroke="var(--surface)" stroke-width="1.5" />
          <text x="${st.lx}" y="${st.ly}" text-anchor="${st.anchor}" class="arc-station-label" font-size="12" font-weight="${active ? 700 : 600}" fill="${active ? 'var(--primary)' : 'var(--muted)'}">${labels[st.key]}</text>
        </g>`;
    })
    .join('');

  const dateLabel = formatShortDate(panchangam.local);

  svg.innerHTML = `
    <defs>
      <radialGradient id="suryaOrbGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--surya-core)" stop-opacity="0.54" />
        <stop offset="100%" stop-color="var(--surya-core)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="suryaGem" cx="35%" cy="32%" r="65%">
        <stop offset="0%" stop-color="#FFF4CC" />
        <stop offset="55%" stop-color="var(--surya-core)" />
        <stop offset="100%" stop-color="var(--primary)" />
      </radialGradient>
    </defs>
    <line x1="20" y1="${yHorizon}" x2="360" y2="${yHorizon}" stroke="var(--border)" stroke-width="1.2" stroke-linecap="round" />
    <path d="M ${xStart} ${yHorizon} A ${rx} ${ry} 0 0 1 ${xEnd} ${yHorizon}" fill="none" stroke="var(--border)" stroke-width="1.4" stroke-dasharray="3 4" />
    ${elapsedPath}
    <g class="arc-date-btn" data-arc-date="1" role="button" tabindex="0" aria-label="Change date or time (${dateLabel})">
      <rect x="128" y="36" width="124" height="22" rx="11" fill="var(--surface)" stroke="${isCustomTime ? 'var(--primary)' : 'var(--border)'}" stroke-width="${isCustomTime ? 1.5 : 1}" />
      <text x="190" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="var(--primary)" class="tabular">${dateLabel}</text>
    </g>
    ${stationsSvg}
    <g aria-hidden="true">
      <circle class="surya-halo-pulse" cx="${orbX.toFixed(1)}" cy="${orbY.toFixed(1)}" r="15" fill="url(#suryaOrbGlow)" />
      ${rays}
      <circle cx="${orbX.toFixed(1)}" cy="${orbY.toFixed(1)}" r="5.4" fill="url(#suryaGem)" stroke="var(--surface)" stroke-width="1.1" opacity="${orbOpacity}" />
    </g>
  `;

  svg.querySelectorAll('[data-arc-sandhya]').forEach((node) => {
    const activate = () => {
      state.sandhya = node.dataset.arcSandhya;
      state.sandhyaManual = true;
      saveState();
      renderAll();
    };
    node.addEventListener('click', activate);
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });

  const dateBtn = svg.querySelector('[data-arc-date]');
  if (dateBtn) {
    const openDatePlanner = () => {
      const details = document.getElementById('timePlannerDetails');
      if (details) {
        details.open = true;
        details.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    };
    dateBtn.addEventListener('click', openDatePlanner);
    dateBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDatePlanner();
      }
    });
  }
}

// ---------------- Minimal Vastu Ashtadik Surya Compass (Full Words) ----------------

function renderCompass(desha) {
  const svg = document.getElementById('compassSvg');
  const lang = state.script;
  const isSouthIndia = desha.isIndia && !desha.breakdown.isNorthIndia;
  const bearing = isSouthIndia ? desha.breakdown.srisailamBearing : desha.breakdown.meruBearing;
  const activeDirKey = isSouthIndia ? desha.breakdown.srisailamDir.key : desha.breakdown.meruDir.key;

  const cx = 220;
  const cy = 180;
  const ringR = 78;
  const rad = ((bearing - 90) * Math.PI) / 180;
  const rLine = 66;
  const ax = cx + rLine * Math.cos(rad);
  const ay = cy + rLine * Math.sin(rad);

  const dirLabels = [
    { key: 'uttara', a: -90, anchor: 'middle', dx: 0, dy: -19, te: 'ఉత్తర', en: 'Uttara (N)', sa: 'उत्तर' },
    { key: 'ishanya', a: -45, anchor: 'start', dx: 14, dy: -7, te: 'ఈశాన్య', en: 'Ishanya (NE)', sa: 'ईशान्य' },
    { key: 'purva', a: 0, anchor: 'start', dx: 16, dy: 5, te: 'పూర్వ', en: 'Purva (E)', sa: 'पूर्व' },
    { key: 'agneya', a: 45, anchor: 'start', dx: 14, dy: 16, te: 'ఆగ్నేయ', en: 'Agneya (SE)', sa: 'आग्नेय' },
    { key: 'dakshina', a: 90, anchor: 'middle', dx: 0, dy: 27, te: 'దక్షిణ', en: 'Dakshina (S)', sa: 'दक्षिण' },
    { key: 'nairuti', a: 135, anchor: 'end', dx: -14, dy: 16, te: 'నైఋతి', en: 'Nairuti (SW)', sa: 'नैर्ऋत्य' },
    { key: 'pashchima', a: 180, anchor: 'end', dx: -16, dy: 5, te: 'పశ్చిమ', en: 'Pashchima (W)', sa: 'पश्चिम' },
    { key: 'vayavya', a: 225, anchor: 'end', dx: -14, dy: -7, te: 'వాయవ్య', en: 'Vayavya (NW)', sa: 'वायव्य' },
  ];

  const lotusPetals = Array.from({ length: 8 }, (_, i) => {
    const deg = i * 45;
    return `<path d="M ${cx} ${cy - 22} Q ${cx + 16} ${cy - 44} ${cx} ${cy - 68} Q ${cx - 16} ${cy - 44} ${cx} ${cy - 22} Z" transform="rotate(${deg} ${cx} ${cy})" fill="var(--surya-gold)" fill-opacity="0.07" stroke="var(--bronze)" stroke-opacity="0.24" stroke-width="1" />`;
  }).join('');

  const spokes = [0, 45, 90, 135]
    .map((deg) => {
      const rr = (deg * Math.PI) / 180;
      const x1 = cx - ringR * Math.cos(rr);
      const y1 = cy - ringR * Math.sin(rr);
      const x2 = cx + ringR * Math.cos(rr);
      const y2 = cy + ringR * Math.sin(rr);
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--border)" stroke-width="1" stroke-dasharray="2.5 3.5" />`;
    })
    .join('');

  const labels = dirLabels
    .map((d) => {
      const lr = (d.a * Math.PI) / 180;
      const lx = cx + ringR * Math.cos(lr) + d.dx;
      const ly = cy + ringR * Math.sin(lr) + d.dy;
      const active = d.key === activeDirKey;
      const text = d[lang] || d.te;
      return `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${d.anchor}" font-size="${active ? 15 : 13.5}" font-weight="${active ? 700 : 600}" fill="${active ? 'var(--primary)' : 'var(--text)'}" opacity="${active ? 1 : 0.8}">${text}</text>`;
    })
    .join('');

  const centerText = isSouthIndia
    ? lang === 'en' ? 'Srisailam' : lang === 'sa' ? 'श्रीशैलम्' : 'శ్రీశైలం'
    : lang === 'en' ? 'Mount Meru' : lang === 'sa' ? 'मेरु पर्वतः' : 'మేరు పర్వతం';

  const pillW = isSouthIndia ? 96 : 118;

  svg.innerHTML = `
    <circle cx="${cx}" cy="${cy}" r="${ringR + 9}" fill="none" stroke="var(--border-subtle)" stroke-width="1" />
    <circle cx="${cx}" cy="${cy}" r="${ringR}" fill="var(--surface)" stroke="var(--bronze)" stroke-width="1.3" />
    ${lotusPetals}
    <circle cx="${cx}" cy="${cy}" r="50" fill="none" stroke="var(--border)" stroke-width="1" />
    ${spokes}
    ${labels}
    <line x1="${cx}" y1="${cy}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="var(--primary)" stroke-width="3" stroke-linecap="round" />
    <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="11" fill="var(--primary)" fill-opacity="0.16" />
    <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="6.5" fill="var(--primary)" stroke="var(--surface)" stroke-width="2" />
    <rect x="${cx - pillW / 2}" y="${cy - 17}" width="${pillW}" height="34" rx="17" fill="var(--surface)" stroke="var(--bronze)" stroke-width="1.3" />
    <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--bronze)">${centerText}</text>
  `;

  document.getElementById('compassSubtitle').textContent = isSouthIndia
    ? 'Srisailam Ashtadik Axis (South India)'
    : desha.isIndia
    ? 'North of Vindhyas · Bearing from Mount Meru'
    : 'Global Bearing from Mount Meru (Himalayas)';
  document.getElementById('compRef').textContent = isSouthIndia ? 'Srisailam (శ్రీశైలం)' : 'Mount Meru (మేరు పర్వతం)';
  document.getElementById('compBearing').textContent = isSouthIndia
    ? `${Math.round(desha.breakdown.srisailamBearing)}° ${desha.breakdown.srisailamDir.engLabel} · ${desha.breakdown.srisailamKm} km`
    : `${Math.round(desha.breakdown.meruBearing)}° ${desha.breakdown.meruDir.engLabel}`;
  document.getElementById('compRivers').textContent = desha.breakdown.rivers.length ? desha.breakdown.rivers.join(', ') : 'Ocean / Global region';
  document.getElementById('compNotes').textContent = desha.breakdown.notes || '';
}

// ---------------- Enriched Vidhanam (Meanings, Glossary & Surya Japa Mandala) ----------------

function renderStepArtha(step) {
  if (state.showMeanings === false || !step.meaning) return '';
  const isEnFirst = state.script === 'en';
  const sigPrimary = isEnFirst ? step.significance?.en : step.significance?.te;
  const sigSecondary = isEnFirst ? step.significance?.te : step.significance?.en;
  const meanPrimary = isEnFirst ? step.meaning?.en : step.meaning?.te;
  const meanSecondary = isEnFirst ? step.meaning?.te : step.meaning?.en;
  const glossary = step.glossary || [];

  const glossaryItemsHtml = glossary
    .map((g) => {
      const defPrimary = isEnFirst ? g.meaningEn : g.meaningTe;
      const defSecondary = isEnFirst ? g.meaningTe : g.meaningEn;
      return `
        <div class="padartha-item">
          <div class="padartha-term">${escapeHtml(g.termTe)} <span class="padartha-term-sub">${escapeHtml(g.termEn)}</span></div>
          <div class="padartha-def">${escapeHtml(defPrimary)}</div>
          <div class="padartha-def-sub">${escapeHtml(defSecondary)}</div>
        </div>`;
    })
    .join('');

  const padarthaHtml = glossary.length
    ? `
      <details class="padartha-details" open>
        <summary class="padartha-summary">
          <span>పదార్థం · Word Meanings (${glossary.length})</span>
          ${ICONS.chevron}
        </summary>
        <div class="padartha-grid">${glossaryItemsHtml}</div>
      </details>`
    : '';

  return `
    <div class="artha-wrap">
      ${sigPrimary ? `<p class="artha-essence">${escapeHtml(sigPrimary)}${sigSecondary ? `<span class="artha-essence-alt">${escapeHtml(sigSecondary)}</span>` : ''}</p>` : ''}
      <div class="bhavartha-block">
        <div class="artha-heading">భావార్థం · Essence &amp; Meaning</div>
        <p class="bhavartha-primary">${escapeHtml(meanPrimary)}</p>
        ${meanSecondary ? `<p class="bhavartha-secondary">${escapeHtml(meanSecondary)}</p>` : ''}
      </div>
      ${padarthaHtml}
    </div>`;
}

function renderProcedure(panchangam, liveSankalpam) {
  const steps = getProcedureSteps(state.sandhya, liveSankalpam, panchangam, state.profile);
  const jumpStrip = document.getElementById('stepJumpStrip');
  jumpStrip.innerHTML = steps
    .map((s) => `<button type="button" class="jump-btn" data-jump="${s.num}" title="${escapeHtml(s.titleEn)}">${s.num === 0 ? 'ॐ' : s.num}</button>`)
    .join('');

  jumpStrip.querySelectorAll('.jump-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const n = Number(btn.dataset.jump);
      openSteps.add(n);
      renderProcedure(panchangam, liveSankalpam);
      const el = document.getElementById(`step-${n}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const ringRadius = 69;
  const ringCirc = 2 * Math.PI * ringRadius;
  const japaFrac = Math.min(1, state.japaCount / Math.max(1, state.japaTarget));
  const ringOffset = ringCirc * (1 - japaFrac);
  const mandalaRays = Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 * Math.PI) / 180;
    const x1 = 88 + 75 * Math.cos(a);
    const y1 = 88 + 75 * Math.sin(a);
    const x2 = 88 + 83 * Math.cos(a);
    const y2 = 88 + 83 * Math.sin(a);
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--surya-gold)" stroke-opacity="${i < Math.round(japaFrac * 12) ? 0.95 : 0.34}" stroke-width="1.8" stroke-linecap="round" />`;
  }).join('');

  const list = document.getElementById('procedureList');
  list.innerHTML = steps
    .map((s) => {
      const isOpen = openSteps.has(s.num);
      const japaHtml = s.isJapaCounter
        ? `
          <div class="japa-box">
            <div class="japa-targets">
              ${[10, 28, 54, 108]
                .map((t) => `<button type="button" class="chip ${state.japaTarget === t ? 'active' : ''}" data-japa-target="${t}">${t}</button>`)
                .join('')}
              <button type="button" class="btn btn-ghost btn-sm" id="japaResetBtn">Reset</button>
            </div>
            <button type="button" class="japa-tap-btn" id="japaTapBtn" aria-label="Tap Surya mandala to count Gayatri mantra">
              <svg viewBox="0 0 176 176" class="japa-mandala-svg" aria-hidden="true">
                ${mandalaRays}
                <circle cx="88" cy="88" r="${ringRadius}" fill="none" stroke="var(--border)" stroke-width="5" />
                <circle class="japa-progress-ring" cx="88" cy="88" r="${ringRadius}" fill="none" stroke="var(--primary)" stroke-width="5" stroke-linecap="round" stroke-dasharray="${ringCirc.toFixed(2)}" stroke-dashoffset="${ringOffset.toFixed(2)}" transform="rotate(-90 88 88)" />
              </svg>
              <span class="japa-inner-text">
                <span class="japa-count">${state.japaCount}</span>
                <span class="japa-sub">/ ${state.japaTarget} · Tap</span>
              </span>
            </button>
            <div class="small muted">${state.japaCount >= state.japaTarget ? 'జపం పూర్తయింది (Target Complete)' : 'Tap the Surya mandala after each chant'}</div>
          </div>`
        : '';

      const sankalpamClass = s.isLiveSankalpam ? 'mantra-te mantra-live-highlight' : 'mantra-te';

      return `
        <article class="step-card ${isOpen ? 'is-open' : ''} ${s.highlightPrayaschitta ? 'prayaschitta-flag' : ''}" id="step-${s.num}">
          <button type="button" class="step-summary" data-toggle-step="${s.num}" aria-expanded="${isOpen}">
            <div>
              <span class="step-title-te">${escapeHtml(s.titleTe)}</span>
              <span class="step-title-en">${escapeHtml(s.titleEn)}</span>
            </div>
            <span class="step-chevron" aria-hidden="true">${isOpen ? '−' : '+'}</span>
          </button>
          <div class="step-body ${isOpen ? '' : 'hidden'}">
            <div class="step-cue">${escapeHtml(s.cueTe)}<br><small>${escapeHtml(s.cueEn)}</small></div>
            <p class="${sankalpamClass}">${escapeHtml(s.te)}</p>
            ${state.showTranslit ? `<p class="mantra-en">${escapeHtml(s.en)}</p>` : ''}
            ${japaHtml}
            ${renderStepArtha(s)}
          </div>
        </article>`;
    })
    .join('');

  list.querySelectorAll('[data-toggle-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const n = Number(btn.dataset.toggleStep);
      openSteps.has(n) ? openSteps.delete(n) : openSteps.add(n);
      renderProcedure(panchangam, liveSankalpam);
    });
  });

  const tapBtn = document.getElementById('japaTapBtn');
  if (tapBtn) {
    tapBtn.addEventListener('click', () => {
      state.japaCount += 1;
      if (navigator.vibrate) navigator.vibrate(state.japaCount === state.japaTarget ? [60, 40, 60] : 18);
      saveState();
      renderProcedure(panchangam, liveSankalpam);
    });
  }
  const resetBtn = document.getElementById('japaResetBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.japaCount = 0;
      saveState();
      renderProcedure(panchangam, liveSankalpam);
    });
  }
  list.querySelectorAll('[data-japa-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.japaTarget = Number(btn.dataset.japaTarget);
      saveState();
      renderProcedure(panchangam, liveSankalpam);
    });
  });
}

function renderRules() {
  const container = document.getElementById('rulesList');
  container.innerHTML = SANKALPAM_RULES.map((r) => {
    const isOpen = openRules.has(r.id);
    const pointsHtml = r.points
      ? `<ul class="rule-points">${r.points.map((p) => `<li><strong>${escapeHtml(p.te)}</strong><br><span class="muted small">${escapeHtml(p.en)}</span></li>`).join('')}</ul>`
      : '';
    const tableHtml = r.table
      ? `<div class="rule-table-wrap"><table class="rule-table"><thead><tr>${r.table.headers
          .map((h) => `<th>${escapeHtml(h)}</th>`)
          .join('')}</tr></thead><tbody>${r.table.rows
          .map((row) => `<tr>${row.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`)
          .join('')}</tbody></table></div>`
      : '';
    return `
      <article class="rule-card">
        <button type="button" class="rule-header" data-toggle-rule="${r.id}" aria-expanded="${isOpen}">
          <div>
            <strong>${escapeHtml(r.title.te)}</strong>
            <small>${escapeHtml(r.title.en)}</small>
          </div>
          <span class="step-chevron" aria-hidden="true">${isOpen ? '−' : '+'}</span>
        </button>
        <div class="rule-body ${isOpen ? '' : 'hidden'}">
          <p>${escapeHtml(r.summary.te)}<br><span class="muted small">${escapeHtml(r.summary.en)}</span></p>
          ${pointsHtml}
          ${tableHtml}
        </div>
      </article>`;
  }).join('');

  container.querySelectorAll('[data-toggle-rule]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleRule;
      openRules.has(id) ? openRules.delete(id) : openRules.add(id);
      renderRules();
    });
  });
}

function updateOwnHomeStatusUI() {
  const box = document.getElementById('ownHomeStatusBox');
  if (!state.ownHome) {
    box.textContent = 'Not set — auto-residence uses లక్ష్మీనివాస వసతిగృహే (Travel / Rented) until you save 1 Own Home.';
  } else if (state.ownHome.mode === 'gps') {
    box.textContent = `Saved Own Home: ${state.ownHome.label} (GPS pin · ±${state.ownHome.radiusKm} km) → స్వగృహే`;
  } else {
    box.textContent = `Saved Own Home: ${state.ownHome.label} (City · ±${state.ownHome.radiusKm} km) → స్వగృహే`;
  }
}

function renderAll() {
  const isDark = state.theme === 'dark';
  document.body.classList.toggle('dark', isDark);
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.setAttribute('content', isDark ? '#171310' : '#F5EFE4');
  document.documentElement.style.setProperty('--recite-scale', `${state.reciteScale.toFixed(2)}rem`);
  document.getElementById('themeIcon').innerHTML = isDark ? ICONS.sun : ICONS.moon;

  // Sync script switcher
  document.querySelectorAll('.script-switcher button').forEach((b) => {
    b.classList.toggle('active', b.dataset.script === state.script);
  });

  // Sync BOTH desktop & mobile tab bars
  document.querySelectorAll('.tab-btn').forEach((b) => {
    const active = b.dataset.tab === state.activeTab;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('.tab-panel').forEach((p) => {
    p.classList.toggle('active', p.id === `tab-${state.activeTab}`);
  });

  const loc = state.selectedLocation;
  const effectiveRes = getEffectiveResidence();
  const panchangam = computePanchangam(simDate, loc.lat, loc.lon, loc.tz, state.beforeSunriseMode);
  if (!state.sandhyaManual) {
    state.sandhya = panchangam.suggestedSandhya;
  }

  // Shift serene atmospheric Sandhya sky palette
  document.body.dataset.sandhya = state.sandhya;

  const desha = resolveDesha(loc.lat, loc.lon, {
    abroadMode: state.abroadMode,
    residenceType: effectiveRes,
    placeId: loc.isCustom ? null : loc.placeId,
    customPlaceName: loc.isCustom ? loc.name : null,
    customOverride: state.customOverride,
  });

  const liveSankalpam = buildLiveSankalpam(panchangam, desha, state.sandhya, state.profile, {
    includeNakshatraName: state.includeNakshatraName,
  });

  // Top Header Location Pill
  document.getElementById('locPillName').textContent = state.script === 'te' && loc.teName ? loc.teName : loc.name;
  const badgeMap = {
    curated: 'VERIFIED',
    curated_intl: 'GLOBAL',
    dynamic_india: 'AUTO LANDMARK',
    dynamic_intl: 'AUTO GLOBAL',
    custom: 'CUSTOM',
  };
  document.getElementById('locBadge').textContent = badgeMap[desha.matchType] || 'LOC';

  // Popover dropdowns, auto badges & quiet hero context chip
  document.getElementById('sandhyaSelect').value = state.sandhya;
  document.getElementById('residenceSelect').value = effectiveRes;
  document.querySelectorAll('.seg-btn[data-sandhya]').forEach((b) => {
    b.classList.toggle('active', b.dataset.sandhya === state.sandhya);
  });

  const lang = state.script;
  const sandhyaShortLabels = {
    pratah: { te: 'ప్రాతః', en: 'Pratah', sa: 'प्रातः' },
    madhyahnika: { te: 'మాధ్యాహ్నిక', en: 'Madhyahnika', sa: 'माध्याह्निक' },
    sayam: { te: 'సాయం', en: 'Sayam', sa: 'सायम्' },
  };
  const resShortLabels = {
    travel: { te: 'వసతిగృహే', en: 'Travel', sa: 'वसतिगृहे' },
    own: { te: 'స్వగృహే', en: 'Own Home', sa: 'स्वगृहे' },
    temple: { te: 'క్షేత్ర సన్నిధౌ', en: 'Temple', sa: 'क्षेत्रसन्निधौ' },
  };
  const heroCtxEl = document.getElementById('heroContextText');
  if (heroCtxEl) {
    heroCtxEl.textContent = `${sandhyaShortLabels[state.sandhya]?.[lang] || sandhyaShortLabels[state.sandhya].te} · ${resShortLabels[effectiveRes]?.[lang] || resShortLabels[effectiveRes].te}`;
  }
  const sBadge = document.getElementById('sandhyaAutoBadge');
  const sReset = document.getElementById('resetSandhyaAutoBtn');
  if (sBadge && sReset) {
    sBadge.textContent = state.sandhyaManual ? 'Manual' : 'Auto';
    sBadge.classList.toggle('is-manual', !!state.sandhyaManual);
    sReset.classList.toggle('hidden', !state.sandhyaManual);
  }
  const rBadge = document.getElementById('resAutoBadge');
  const rReset = document.getElementById('resetResAutoBtn');
  if (rBadge && rReset) {
    rBadge.textContent = state.residenceManual ? 'Manual' : 'Auto';
    rBadge.classList.toggle('is-manual', !!state.residenceManual);
    rReset.classList.toggle('hidden', !state.residenceManual);
  }
  const popHint = document.getElementById('popoverAutoHint');
  if (popHint) {
    popHint.textContent = state.residenceManual
      ? 'Residence manually selected.'
      : state.ownHome
      ? effectiveRes === 'own'
        ? `Auto: స్వగృహే (near ${state.ownHome.label}).`
        : `Auto: వసతిగృహే (away from ${state.ownHome.label}).`
      : 'Auto: వసతిగృహే (save Own Home to auto-switch).';
  }

  // Living Surya Horizon Arc (with integrated clickable Date pill)
  renderSuryaArc(panchangam);

  // Prayaschitta pill inside Sankalpa folio
  const win = panchangam.windows[state.sandhya];
  const prPill = document.getElementById('prayaschittaPill');
  if (win.needsPrayaschitta) {
    prPill.classList.remove('hidden');
    prPill.innerHTML = `${ICONS.alertSun}<span>Past ${state.sandhya === 'pratah' ? 'sunrise' : 'sunset'} — offer Prayaschitta Arghyam first (Step 9)</span>`;
  } else {
    prPill.classList.add('hidden');
  }

  // Before-Sunrise Banner
  const bsBanner = document.getElementById('beforeSunriseBanner');
  if (panchangam.isBeforeSunrise && panchangam.beforeSunriseComparison) {
    bsBanner.classList.remove('hidden');
    document.getElementById('beforeSunriseText').textContent = `Local time is before sunrise (${panchangam.sun.sunriseStr}). Vedic day shifts at sunrise, not midnight:`;
    const cmp = panchangam.beforeSunriseComparison;
    const modes = [
      { key: 'live', label: 'Smartha / Madhva (Live)', val: `${cmp.live.vasara.vedic.te} (${cmp.live.vasara.common.te}) · ${cmp.live.tithi.name.te} · ${cmp.live.nakshatra.te}` },
      { key: 'lastSunrise', label: 'Sri Vaishnava (Prev Sunrise)', val: `${cmp.lastSunrise.vasara.vedic.te} (${cmp.lastSunrise.vasara.common.te}) · ${cmp.lastSunrise.tithi.name.te} · ${cmp.lastSunrise.nakshatra.te}` },
      { key: 'upcomingSunrise', label: 'Printed Panchangam (Dawn)', val: `${cmp.upcomingSunrise.vasara.vedic.te} (${cmp.upcomingSunrise.vasara.common.te}) · ${cmp.upcomingSunrise.tithi.name.te} · ${cmp.upcomingSunrise.nakshatra.te}` },
    ];
    const cmpEl = document.getElementById('beforeSunriseCompare');
    cmpEl.innerHTML = modes
      .map((m) => `<button type="button" class="compare-card ${state.beforeSunriseMode === m.key ? 'active' : ''}" data-bs-mode="${m.key}"><strong>${m.label}</strong><small>${m.val}</small></button>`)
      .join('');
    cmpEl.querySelectorAll('[data-bs-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.beforeSunriseMode = btn.dataset.bsMode;
        document.getElementById('beforeSunriseSelect').value = state.beforeSunriseMode;
        saveState();
        renderAll();
      });
    });
  } else {
    bsBanner.classList.add('hidden');
  }

  // Enhanced సంక్షిప్త (DEFAULT) vs పూర్ణ View
  document.getElementById('viewQuickBtn').classList.toggle('active', state.viewMode === 'quick');
  document.getElementById('viewFullBtn').classList.toggle('active', state.viewMode === 'full');
  const quickBox = document.getElementById('sankalpamQuickView');
  const fullBox = document.getElementById('sankalpamFullView');

  if (state.viewMode === 'quick') {
    quickBox.classList.remove('hidden');
    fullBox.classList.add('hidden');

    const sg = desha.sankshiptaGroups;
    const deshaStaticHtml = sg.staticPrefix
      ? `<div class="sk-static">${escapeHtml(sg.staticPrefix[lang] || sg.staticPrefix.te)},</div>`
      : '';
    const deshaDynamicHtml = sg.dynamicLines
      .map((line) => `<div class="sk-line"><span class="sk-hl sk-hl-desha">${escapeHtml(line[lang] || line.te)}</span></div>`)
      .join('');

    const vasaraStr =
      lang === 'te'
        ? `${panchangam.vasara.vedic.te} (${panchangam.vasara.common.te}) వాసరే`
        : lang === 'sa'
        ? `${panchangam.vasara.vedic.sa}वासरे`
        : `${panchangam.vasara.vedic.en} (${panchangam.vasara.common.en}) Vasare`;

    const starLine = state.includeNakshatraName
      ? `<div class="sk-line"><span class="sk-hl">${escapeHtml(panchangam.nakshatra[lang])}</span>, <span class="sk-hl">${escapeHtml(panchangam.yoga[lang])}</span>, <span class="sk-hl">${escapeHtml(panchangam.karana[lang])}</span></div>`
      : `<div class="sk-static">${lang === 'sa' ? 'शुभवासरे, शुभनक्षत्रे, शुभयोगे, शुभकरणे,' : lang === 'en' ? 'shubha vasare, shubha nakshatre, shubha yoge, shubha karane,' : 'శుభవాసరే, శుభనక్షత్రే, శుభయోగే, శుభకరణే,'}</div>`;

    const kalaPrefix = lang === 'sa' ? 'स्वस्तिश्री चान्द्रमानेन,' : lang === 'en' ? 'Svasti sri chandramanena,' : 'స్వస్తిశ్రీ చాంద్రమానేన,';
    const yearSuffix = lang === 'sa' ? 'नाम संवत्सरे' : lang === 'en' ? 'nama samvatsare' : 'నామ సంవత్సరే';
    const rituSuffix = lang === 'sa' ? 'ऋतौ' : lang === 'en' ? 'ritau' : 'ఋతౌ';
    const masaSuffix = lang === 'sa' ? 'मासे' : lang === 'en' ? 'mase' : 'మాసే';
    const pakshaSuffix = lang === 'sa' ? 'पक्षे' : lang === 'en' ? 'pakshe' : 'పక్షే';
    const vasaraIntro = lang === 'sa' ? 'वासरः वासरस्तु,' : lang === 'en' ? 'Vasarah vasarastu,' : 'వాసరః వాసరస్తు,';
    const closingLine = lang === 'sa' ? 'एवंगुण विशेषण विशिष्टायां शुभतिथौ' : lang === 'en' ? 'evam guna visheshana vishishtayam shubha tithau' : 'ఏవంగుణ విశేషణ విశిష్టాయాం శుభతిథౌ';

    quickBox.innerHTML = `
      <div class="sk-section-label">${lang === 'en' ? 'Desha · Place' : 'దేశం'}</div>
      ${deshaStaticHtml}
      ${deshaDynamicHtml}

      <div class="sk-divider" aria-hidden="true">${ICONS.suryaDivider}</div>

      <div class="sk-section-label">${lang === 'en' ? 'Kala · Time' : 'కాలం'}</div>
      <div class="sk-static">${kalaPrefix}</div>
      <div class="sk-line"><span class="sk-hl">${escapeHtml(panchangam.samvatsara[lang])} ${yearSuffix}</span></div>
      <div class="sk-line"><span class="sk-hl">${escapeHtml(panchangam.ayana[lang])}</span>, <span class="sk-hl">${escapeHtml(panchangam.ritu[lang])} ${rituSuffix}</span></div>
      <div class="sk-line"><span class="sk-hl">${escapeHtml(panchangam.masa[lang])} ${masaSuffix}</span>, <span class="sk-hl">${escapeHtml(panchangam.paksha[lang])} ${pakshaSuffix}</span></div>
      <div class="sk-line"><span class="sk-hl">${escapeHtml(panchangam.tithi.loc[lang])} (${escapeHtml(panchangam.tithi.name[lang])})</span></div>
      <div class="sk-line"><span class="sk-static">${vasaraIntro}</span> <span class="sk-hl">${escapeHtml(vasaraStr)}</span></div>
      ${starLine}
      <div class="sk-static">${closingLine}</div>
    `;
  } else {
    quickBox.classList.add('hidden');
    fullBox.classList.remove('hidden');
    fullBox.innerHTML = liveSankalpam.segments
      .map((seg) => {
        const text = escapeHtml(seg[lang] || seg.te);
        if (seg.role === 'desha') return `<span class="seg-desha">${text}</span>`;
        if (seg.role === 'kala') return `<span class="seg-kala">${text}</span>`;
        if (seg.role === 'karta') return `<span class="seg-karta">${text}</span>`;
        if (seg.role === 'karma') return `<span class="seg-karma">${text}</span>`;
        return `<span>${text}</span>`;
      })
      .join(' ');
  }

  // Sun mini footer & Copy payload
  document.getElementById('sunriseMini').textContent = panchangam.sun.sunriseStr;
  document.getElementById('sunsetMini').textContent = panchangam.sun.sunsetStr;
  document.getElementById('copySankalpamBtn').dataset.copyText = liveSankalpam.plain[lang] || liveSankalpam.plain.te;

  // Drawer summary
  const drawer = document.getElementById('timePlannerDetails');
  drawer.classList.toggle('is-custom-time', isCustomTime || !!state.customOverride);
  document.getElementById('timeSummaryText').textContent = isCustomTime
    ? `Custom · ${formatShortDate(panchangam.local)}, ${formatShortTime(panchangam.local)} · Tap to change`
    : `Live · ${formatShortDate(panchangam.local)}, ${formatShortTime(panchangam.local)} · Change time / custom Desha`;

  document.getElementById('travelHint').textContent = state.residenceManual
    ? 'Residence manually overridden via dropdown.'
    : state.ownHome
    ? effectiveRes === 'own'
      ? `Auto: స్వగృహే (within ${state.ownHome.radiusKm} km of Own Home: ${state.ownHome.label}).`
      : `Auto: లక్ష్మీనివాస వసతిగృహే (away from Own Home: ${state.ownHome.label}).`
    : 'Auto: లక్ష్మీనివాస వసతిగృహే (set 1 Own Home in Profile to auto-switch to స్వగృహే when home).';

  renderCompass(desha);
  updateOwnHomeStatusUI();

  document.getElementById('panchangamGrid').innerHTML = [
    { label: 'సూర్య మధ్యాహ్నం · Solar Noon', val: panchangam.sun.solarNoonStr, sub: `${SANDHYA_META[state.sandhya].label.en}` },
    { label: 'ఉత్తమ సమయం · Uttama', val: win.uttama, sub: `Sunrise ${panchangam.sun.sunriseStr}` },
    { label: 'సంవత్సరం (Samvatsara)', val: panchangam.samvatsara.te, sub: `${panchangam.samvatsara.en} · Shaka ${panchangam.shakaYear}` },
    { label: 'అయనం & ఋతువు', val: `${panchangam.ayana.te}`, sub: `${panchangam.ritu.te} (${panchangam.ritu.en})` },
    { label: 'మాసం (Amanta)', val: `${panchangam.masa.te} మాసం`, sub: `${panchangam.masa.en}${panchangam.isAdhika ? ' (Leap)' : ''}` },
    { label: 'పక్షం & తిథి', val: `${panchangam.paksha.te} ${panchangam.tithi.name.te}`, sub: `till ${panchangam.tithiEndStr}` },
    { label: 'వారం & నక్షత్రం', val: `${panchangam.nakshatra.te}`, sub: `${panchangam.vasara.enDay} · till ${panchangam.nakEndStr}` },
    { label: 'యోగం & కరణం', val: `${panchangam.yoga.te} · ${panchangam.karana.te}`, sub: `${panchangam.yoga.en} / ${panchangam.karana.en}` },
  ]
    .map((t) => `<div class="p-tile"><span class="p-label">${t.label}</span><span class="p-val">${t.val}</span><span class="p-sub">${t.sub}</span></div>`)
    .join('');

  renderProcedure(panchangam, liveSankalpam);
}

// ---------------- City Picker Modal ----------------

function renderCityList() {
  const q = document.getElementById('locSearchInput').value.trim().toLowerCase();
  const filtered = PLACES.filter((p) => {
    const groupOk =
      currentFilterGroup === 'all' ||
      p.regionGroup === currentFilterGroup ||
      (currentFilterGroup === 'india' && p.isIndia) ||
      (currentFilterGroup === 'telugu' && (p.stateOrCountry === 'Telangana' || p.stateOrCountry === 'Andhra Pradesh'));
    if (!groupOk) return false;
    if (!q) return true;
    return p.name.toLowerCase().includes(q) || (p.teName || '').includes(q) || p.stateOrCountry.toLowerCase().includes(q);
  });

  const el = document.getElementById('curatedCityList');
  el.innerHTML = filtered.length
    ? filtered
        .map(
          (p) => `
        <button type="button" class="city-row" data-pick-city="${p.id}">
          <div>
            <strong>${escapeHtml(p.name)} · ${escapeHtml(p.teName)}</strong>
            <small>${escapeHtml(p.stateOrCountry)} — ${escapeHtml(p.traditionalName?.te || '')}</small>
          </div>
          <span class="city-tag">${p.regionGroup === 'kshetra' ? 'KSHETRA' : p.isIndia ? 'INDIA' : 'GLOBAL'}</span>
        </button>`
        )
        .join('')
    : `<div class="muted small" style="padding:12px;">No offline match. Try online search or enter exact Lat/Lon below.</div>`;

  el.querySelectorAll('[data-pick-city]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = findPlaceById(btn.dataset.pickCity);
      state.selectedLocation = {
        placeId: p.id,
        name: p.name,
        teName: p.teName,
        stateOrCountry: p.stateOrCountry,
        lat: p.lat,
        lon: p.lon,
        tz: p.tz,
        isCustom: false,
      };
      state.residenceManual = false;
      state.customOverride = '';
      document.getElementById('customOverrideInput').value = '';
      if (!isCustomTime) simDate = new Date();
      saveState();
      syncDateTimeInputs();
      closeLocModal();
      renderAll();
    });
  });
}

// ---------------- Auto-Hide Scroll Chrome & Header Sun Popover ----------------

function setChromeHidden(hidden) {
  document.body.classList.toggle('chrome-hidden', !!hidden);
}

function isChromeOverlayOpen() {
  const pop = document.getElementById('sandhyaPopover');
  const modal = document.getElementById('locModal');
  return (pop && !pop.classList.contains('hidden')) || (modal && !modal.classList.contains('hidden'));
}

function positionSandhyaPopover() {
  const pop = document.getElementById('sandhyaPopover');
  const btn = document.getElementById('sandhyaMenuBtn');
  if (!pop || !btn || pop.classList.contains('hidden')) return;
  const rect = btn.getBoundingClientRect();
  const popW = pop.offsetWidth || Math.min(336, window.innerWidth - 24);
  const left = Math.max(12, Math.min(rect.left, window.innerWidth - popW - 12));
  const top = Math.max(8, Math.min(rect.bottom + 8, window.innerHeight - 160));
  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;
}

function openSandhyaPopover() {
  const pop = document.getElementById('sandhyaPopover');
  const btn = document.getElementById('sandhyaMenuBtn');
  if (!pop || !btn) return;
  setChromeHidden(false);
  pop.classList.remove('hidden');
  btn.setAttribute('aria-expanded', 'true');
  positionSandhyaPopover();
}

function closeSandhyaPopover() {
  const pop = document.getElementById('sandhyaPopover');
  const btn = document.getElementById('sandhyaMenuBtn');
  if (!pop || !btn) return;
  pop.classList.add('hidden');
  btn.setAttribute('aria-expanded', 'false');
}

function toggleSandhyaPopover() {
  const pop = document.getElementById('sandhyaPopover');
  if (!pop) return;
  if (pop.classList.contains('hidden')) openSandhyaPopover();
  else closeSandhyaPopover();
}

function initScrollChrome() {
  let lastY = Math.max(0, window.scrollY || 0);
  let anchorY = lastY;
  let lastDir = 0; // 1 = down, -1 = up
  let ticking = false;

  const update = () => {
    ticking = false;
    const y = Math.max(0, window.scrollY || 0);
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    document.body.classList.toggle('is-scrolled', y > 8);

    if (isChromeOverlayOpen() || y <= 48 || (maxScroll > 140 && maxScroll - y <= 28)) {
      setChromeHidden(false);
      lastY = y;
      anchorY = y;
      lastDir = 0;
      return;
    }

    const delta = y - lastY;
    if (Math.abs(delta) < 2) return;
    const dir = delta > 0 ? 1 : -1;
    if (dir !== lastDir) {
      lastDir = dir;
      anchorY = lastY;
    }

    if (dir === 1 && y > 68 && y - anchorY >= 28) {
      setChromeHidden(true);
    } else if (dir === -1 && anchorY - y >= 14) {
      setChromeHidden(false);
    }
    lastY = y;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    },
    { passive: true }
  );

  ['.app-header', '.mobile-bottom-nav'].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.addEventListener('focusin', () => setChromeHidden(false));
  });

  window.addEventListener('resize', () => {
    positionSandhyaPopover();
    update();
  });
}

function openLocModal() {
  closeSandhyaPopover();
  setChromeHidden(false);
  document.getElementById('locModal').classList.remove('hidden');
  document.getElementById('onlineResults').classList.add('hidden');
  document.getElementById('onlineSearchStatus').textContent = '';
  document.getElementById('locSearchInput').value = '';
  renderCityList();
  document.getElementById('locSearchInput').focus();
}

function closeLocModal() {
  document.getElementById('locModal').classList.add('hidden');
}

function saveCurrentLocationAsOwnHome() {
  const loc = state.selectedLocation;
  state.ownHome = {
    label: loc.name,
    lat: loc.lat,
    lon: loc.lon,
    mode: loc.isCustom ? 'gps' : 'city',
    placeId: loc.isCustom ? null : loc.placeId,
    radiusKm: loc.isCustom ? 1.5 : 25,
  };
  state.residenceManual = false;
  saveState();
  renderAll();
}

function showGpsToast(msg, durationMs = 0) {
  const status = document.getElementById('gpsStatus');
  if (!status) return;
  if (gpsToastTimer) {
    clearTimeout(gpsToastTimer);
    gpsToastTimer = null;
  }
  status.classList.remove('hidden');
  status.textContent = msg;
  if (durationMs > 0) {
    gpsToastTimer = setTimeout(() => {
      status.classList.add('hidden');
      gpsToastTimer = null;
    }, durationMs);
  }
}

function attemptGps(silent = false) {
  if (!navigator.geolocation) {
    if (!silent) {
      showGpsToast('Geolocation is unavailable. Please choose a city manually.', 4500);
    }
    return;
  }
  if (!silent) {
    showGpsToast('Detecting your GPS location...', 0);
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;
      const browserTz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata';
      const d = resolveDesha(lat, lon, { abroadMode: state.abroadMode });
      const matched = d.matchedCity;
      state.selectedLocation = {
        placeId: matched ? matched.id : null,
        name: matched ? matched.name : `GPS (${lat.toFixed(3)}, ${lon.toFixed(3)})`,
        teName: matched ? matched.teName : '',
        stateOrCountry: matched ? matched.stateOrCountry : 'Live GPS',
        lat,
        lon,
        tz: matched ? matched.tz : browserTz,
        isCustom: !matched,
      };
      state.residenceManual = false;
      state.customOverride = '';
      saveState();
      syncDateTimeInputs();
      if (!silent) {
        showGpsToast(
          matched
            ? `Matched: ${matched.name} (${d.nearestDistKm} km away).`
            : `Resolved sacred landmarks for (${lat.toFixed(3)}°, ${lon.toFixed(3)}°).`,
          3500
        );
      }
      renderAll();
    },
    (err) => {
      if (!silent) {
        showGpsToast(`GPS unavailable (${err.message}). Choose any city from the list.`, 4500);
      }
    },
    { enableHighAccuracy: false, timeout: silent ? 6000 : 10000, maximumAge: 300000 }
  );
}

// ---------------- Init Controls ----------------

function initControls() {
  const gp = document.getElementById('gotraPresetSelect');
  GOTRA_PRESETS.forEach((g) => {
    const opt = document.createElement('option');
    opt.value = g.id;
    opt.textContent = g.label;
    gp.appendChild(opt);
  });
  gp.addEventListener('change', () => {
    const g = GOTRA_PRESETS.find((x) => x.id === gp.value);
    if (!g) return;
    document.getElementById('profGotraTe').value = g.gotraTe;
    document.getElementById('profGotraEn').value = g.gotraEn;
    document.getElementById('profPravaraTe').value = g.pravaraTe;
    document.getElementById('profPravaraEn').value = g.pravaraEn;
  });

  const hc = document.getElementById('homeCitySelect');
  PLACES.forEach((p) => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = `${p.name} (${p.teName}) — ${p.stateOrCountry}`;
    hc.appendChild(opt);
  });
  hc.value = state.ownHome?.placeId || 'hyderabad';

  document.getElementById('saveCurrentSpotHomeBtn').addEventListener('click', saveCurrentLocationAsOwnHome);
  document.getElementById('modalSetOwnHomeBtn').addEventListener('click', () => {
    saveCurrentLocationAsOwnHome();
    closeLocModal();
  });
  document.getElementById('saveCityHomeBtn').addEventListener('click', () => {
    const p = findPlaceById(hc.value);
    state.ownHome = { label: p.name, lat: p.lat, lon: p.lon, mode: 'city', placeId: p.id, radiusKm: 25 };
    state.residenceManual = false;
    saveState();
    renderAll();
  });
  document.getElementById('clearOwnHomeBtn').addEventListener('click', () => {
    state.ownHome = null;
    state.residenceManual = false;
    saveState();
    renderAll();
  });

  document.getElementById('autoGpsToggle').checked = state.autoGpsOnLoad;
  document.getElementById('autoGpsToggle').addEventListener('change', (e) => {
    state.autoGpsOnLoad = e.target.checked;
    saveState();
  });

  document.getElementById('profGotraTe').value = state.profile.gotraTe;
  document.getElementById('profGotraEn').value = state.profile.gotraEn;
  document.getElementById('profPravaraTe').value = state.profile.pravaraTe;
  document.getElementById('profPravaraEn').value = state.profile.pravaraEn;
  document.getElementById('profNameTe').value = state.profile.nameTe;
  document.getElementById('profNameEn').value = state.profile.nameEn;
  document.getElementById('profSutraTe').value = state.profile.sutraTe;
  document.getElementById('profSutraEn').value = state.profile.sutraEn;

  document.getElementById('saveProfileBtn').addEventListener('click', () => {
    state.profile = {
      gotraTe: document.getElementById('profGotraTe').value.trim(),
      gotraEn: document.getElementById('profGotraEn').value.trim(),
      pravaraTe: document.getElementById('profPravaraTe').value.trim(),
      pravaraEn: document.getElementById('profPravaraEn').value.trim(),
      nameTe: document.getElementById('profNameTe').value.trim(),
      nameEn: document.getElementById('profNameEn').value.trim(),
      sutraTe: document.getElementById('profSutraTe').value.trim() || 'ఆపస్తంబ',
      sutraEn: document.getElementById('profSutraEn').value.trim() || 'Apastamba',
    };
    saveState();
    const msg = document.getElementById('profileSavedMsg');
    msg.classList.remove('hidden');
    setTimeout(() => msg.classList.add('hidden'), 1600);
    renderAll();
  });

  document.getElementById('beforeSunriseSelect').value = state.beforeSunriseMode;
  document.getElementById('beforeSunriseSelect').addEventListener('change', (e) => {
    state.beforeSunriseMode = e.target.value;
    saveState();
    renderAll();
  });
  document.getElementById('abroadModeSelect').value = state.abroadMode;
  document.getElementById('abroadModeSelect').addEventListener('change', (e) => {
    state.abroadMode = e.target.value;
    saveState();
    renderAll();
  });
  document.getElementById('includeNakshatraToggle').checked = state.includeNakshatraName;
  document.getElementById('includeNakshatraToggle').addEventListener('change', (e) => {
    state.includeNakshatraName = e.target.checked;
    saveState();
    renderAll();
  });

  // Header Sun popover & Sandhya/Residence dropdowns
  document.getElementById('sandhyaMenuBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    toggleSandhyaPopover();
  });
  document.getElementById('heroContextChip').addEventListener('click', (e) => {
    e.stopPropagation();
    toggleSandhyaPopover();
  });
  document.getElementById('closeSandhyaPopoverBtn').addEventListener('click', closeSandhyaPopover);
  document.getElementById('resetSandhyaAutoBtn').addEventListener('click', () => {
    state.sandhyaManual = false;
    saveState();
    renderAll();
  });
  document.getElementById('resetResAutoBtn').addEventListener('click', () => {
    state.residenceManual = false;
    saveState();
    renderAll();
  });
  document.getElementById('openOwnHomeFromPopoverBtn').addEventListener('click', () => {
    closeSandhyaPopover();
    setChromeHidden(false);
    state.activeTab = 'profile';
    saveState();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  document.getElementById('gpsStatus').addEventListener('click', () => {
    if (gpsToastTimer) {
      clearTimeout(gpsToastTimer);
      gpsToastTimer = null;
    }
    document.getElementById('gpsStatus').classList.add('hidden');
  });
  document.addEventListener('click', (e) => {
    const pop = document.getElementById('sandhyaPopover');
    if (pop && !pop.classList.contains('hidden')) {
      const clickedInside =
        pop.contains(e.target) ||
        document.getElementById('sandhyaMenuBtn').contains(e.target) ||
        document.getElementById('heroContextChip').contains(e.target);
      if (!clickedInside) closeSandhyaPopover();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSandhyaPopover();
      closeLocModal();
    }
  });

  document.getElementById('sandhyaSelect').addEventListener('change', (e) => {
    state.sandhya = e.target.value;
    state.sandhyaManual = true;
    saveState();
    renderAll();
  });
  document.getElementById('residenceSelect').addEventListener('change', (e) => {
    state.residenceType = e.target.value;
    state.residenceManual = true;
    saveState();
    renderAll();
  });

  document.querySelectorAll('.script-switcher button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.script = btn.dataset.script;
      saveState();
      renderAll();
    });
  });

  document.getElementById('themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    renderAll();
  });

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeSandhyaPopover();
      setChromeHidden(false);
      state.activeTab = btn.dataset.tab;
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
  });

  document.querySelectorAll('.seg-btn[data-sandhya]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.sandhya = btn.dataset.sandhya;
      state.sandhyaManual = true;
      saveState();
      renderAll();
    });
  });

  document.getElementById('viewQuickBtn').addEventListener('click', () => {
    state.viewMode = 'quick';
    saveState();
    renderAll();
  });
  document.getElementById('viewFullBtn').addEventListener('click', () => {
    state.viewMode = 'full';
    saveState();
    renderAll();
  });

  document.getElementById('fontUpBtn').addEventListener('click', () => {
    state.reciteScale = Math.min(2.1, state.reciteScale + 0.1);
    saveState();
    renderAll();
  });
  document.getElementById('fontDownBtn').addEventListener('click', () => {
    state.reciteScale = Math.max(1.05, state.reciteScale - 0.1);
    saveState();
    renderAll();
  });
  document.getElementById('copySankalpamBtn').addEventListener('click', async (e) => {
    const txt = e.currentTarget.dataset.copyText || '';
    try {
      await navigator.clipboard.writeText(txt);
      e.currentTarget.textContent = 'Copied';
    } catch {
      e.currentTarget.textContent = 'Ready';
    }
    setTimeout(() => { e.currentTarget.textContent = 'Copy'; }, 1400);
  });

  syncDateTimeInputs();
  const updateFromInputs = () => {
    const dVal = document.getElementById('dateInput').value;
    const tVal = document.getElementById('timeInput').value;
    if (!dVal || !tVal) return;
    const [y, m, d] = dVal.split('-').map(Number);
    const [hh, mm] = tVal.split(':').map(Number);
    simDate = dateFromLocalParts(y, m, d, hh, mm, state.selectedLocation.tz);
    isCustomTime = true;
    state.sandhyaManual = false;
    renderAll();
  };
  document.getElementById('dateInput').addEventListener('change', updateFromInputs);
  document.getElementById('timeInput').addEventListener('change', updateFromInputs);
  document.getElementById('nowBtn').addEventListener('click', () => {
    simDate = new Date();
    isCustomTime = false;
    state.sandhyaManual = false;
    syncDateTimeInputs();
    renderAll();
  });

  document.getElementById('customOverrideInput').value = state.customOverride;
  document.getElementById('applyOverrideBtn').addEventListener('click', () => {
    state.customOverride = document.getElementById('customOverrideInput').value.trim();
    saveState();
    renderAll();
  });
  document.getElementById('clearOverrideBtn').addEventListener('click', () => {
    state.customOverride = '';
    document.getElementById('customOverrideInput').value = '';
    saveState();
    renderAll();
  });

  // Procedure toggles (Meanings ON by default + Transliteration)
  const meaningsToggle = document.getElementById('showMeaningsToggle');
  meaningsToggle.checked = state.showMeanings !== false;
  meaningsToggle.addEventListener('change', (e) => {
    state.showMeanings = e.target.checked;
    saveState();
    renderAll();
  });
  document.getElementById('showTranslitToggle').checked = state.showTranslit;
  document.getElementById('showTranslitToggle').addEventListener('change', (e) => {
    state.showTranslit = e.target.checked;
    saveState();
    renderAll();
  });
  document.getElementById('expandAllBtn').addEventListener('click', () => {
    for (let i = 0; i <= 20; i++) openSteps.add(i);
    renderAll();
  });
  document.getElementById('collapseAllBtn').addEventListener('click', () => {
    openSteps.clear();
    openSteps.add(4);
    renderAll();
  });

  document.getElementById('openLocModalBtn').addEventListener('click', openLocModal);
  document.getElementById('closeLocModalBtn').addEventListener('click', closeLocModal);
  document.getElementById('locModal').addEventListener('click', (e) => {
    if (e.target.id === 'locModal') closeLocModal();
  });
  document.getElementById('locSearchInput').addEventListener('input', renderCityList);
  document.querySelectorAll('#locFilterPills .chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFilterGroup = btn.dataset.group;
      document.querySelectorAll('#locFilterPills .chip').forEach((b) => b.classList.toggle('active', b === btn));
      renderCityList();
    });
  });

  document.getElementById('applyCoordBtn').addEventListener('click', () => {
    const lat = Number(document.getElementById('customLatInput').value);
    const lon = Number(document.getElementById('customLonInput').value);
    const label = document.getElementById('customNameInput').value.trim() || `Custom (${lat.toFixed(2)}, ${lon.toFixed(2)})`;
    if (Number.isNaN(lat) || Number.isNaN(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) return;
    const browserTz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata';
    state.selectedLocation = {
      placeId: null,
      name: label,
      teName: '',
      stateOrCountry: 'Custom Coordinates',
      lat,
      lon,
      tz: lon >= 68 && lon <= 97.5 && lat >= 6.5 && lat <= 37.5 ? 'Asia/Kolkata' : browserTz,
      isCustom: true,
    };
    state.residenceManual = false;
    state.customOverride = '';
    saveState();
    syncDateTimeInputs();
    closeLocModal();
    renderAll();
  });

  document.getElementById('gpsBtn').addEventListener('click', () => attemptGps(false));

  // Online Nominatim search
  document.getElementById('onlineSearchBtn').addEventListener('click', async () => {
    const q = document.getElementById('locSearchInput').value.trim();
    const status = document.getElementById('onlineSearchStatus');
    const resEl = document.getElementById('onlineResults');
    if (!q) {
      status.textContent = 'Type a town/city name first.';
      return;
    }
    status.textContent = 'Searching OpenStreetMap...';
    resEl.classList.add('hidden');
    try {
      const resp = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=5&q=${encodeURIComponent(q)}`);
      if (!resp.ok) throw new Error('Network error');
      const data = await resp.json();
      if (!data.length) {
        status.textContent = 'No towns found.';
        return;
      }
      status.textContent = `Found ${data.length} result(s):`;
      resEl.classList.remove('hidden');
      resEl.innerHTML = data
        .map(
          (item, i) => `
          <button type="button" class="city-row" data-online-idx="${i}">
            <div>
              <strong>${escapeHtml(item.display_name.split(',')[0])}</strong>
              <small>${escapeHtml(item.display_name)}</small>
            </div>
            <span class="city-tag">ONLINE</span>
          </button>`
        )
        .join('');
      resEl.querySelectorAll('[data-online-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = data[Number(btn.dataset.onlineIdx)];
          const lat = Number(item.lat);
          const lon = Number(item.lon);
          const browserTz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata';
          state.selectedLocation = {
            placeId: null,
            name: item.display_name.split(',')[0],
            teName: '',
            stateOrCountry: item.display_name.split(',').slice(-1)[0]?.trim() || 'Online',
            lat,
            lon,
            tz: lon >= 68 && lon <= 97.5 && lat >= 6.5 && lat <= 37.5 ? 'Asia/Kolkata' : browserTz,
            isCustom: true,
          };
          state.residenceManual = false;
          state.customOverride = '';
          saveState();
          syncDateTimeInputs();
          closeLocModal();
          renderAll();
        });
      });
    } catch {
      status.textContent = 'Offline or blocked — use our 137 offline cities or exact Lat/Lon below.';
    }
  });

  renderRules();
  initScrollChrome();
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
  }

  renderAll();
  if (state.autoGpsOnLoad) {
    attemptGps(true);
  }
}

initControls();
