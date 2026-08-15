/* =====================================================================
   Arena Volley Team Verona · Protocollo foam roller 2026/27
   Creato da Andrea Bertelli
   ===================================================================== */
'use strict';

/* ------------------------------ DATI ------------------------------ */

const EXERCISES = [
  {
    id: 1,
    title: "Dorsale toracico",
    hold: 45,
    bilateral: false,
    label: '45"',
    category: "alto",
    categoryLabel: "Torace e spalle",
    targetMuscles: "Estensori toracici, trapezio medio, romboidi",
    cues: "Rullo sotto le scapole, mani dietro la nuca, bacino a terra. Si rulla solo il tratto toracico, mai il lombare.",
    svg: "dorsale"
  },
  {
    id: 2,
    title: "Gran dorsale",
    hold: 40,
    bilateral: true,
    label: '40" per lato',
    category: "alto",
    categoryLabel: "Torace e spalle",
    targetMuscles: "Gran dorsale, gran rotondo, fianco",
    cues: "Decubito laterale (su un fianco), braccio disteso sopra la testa. Rullo sotto l'ascella, si scende lungo il fianco.",
    svg: "dorsale_gran"
  },
  {
    id: 3,
    title: "Pettorale (pallina)",
    hold: 40,
    bilateral: true,
    label: '40" per lato',
    category: "alto",
    categoryLabel: "Torace e spalle",
    targetMuscles: "Piccolo e grande pettorale, anteriore spalla",
    cues: "Prono (pancia in giù), pallina sotto la spalla, braccio abdotto a 90°. Piccoli movimenti, non corse lunghe.",
    svg: "pettorale"
  },
  {
    id: 4,
    title: "Gluteo e piriforme",
    hold: 45,
    bilateral: true,
    label: '45" per lato',
    category: "anca",
    categoryLabel: "Anca e bacino",
    targetMuscles: "Grande gluteo, piriforme, rotatori profondi",
    cues: "Seduta sul rullo, caviglia accavallata sul ginocchio opposto. Peso sul lato che si tratta.",
    svg: "gluteo"
  },
  {
    id: 5,
    title: "Quadricipite",
    hold: 45,
    bilateral: true,
    label: '45" per lato',
    category: "gambe",
    categoryLabel: "Gambe",
    targetMuscles: "Quadricipite, retto femorale",
    cues: "Prono (pancia in giù) sugli avambracci. Dall'anca al ginocchio, senza mai passare sulla rotula.",
    svg: "quadricipite"
  },
  {
    id: 6,
    title: "Laterale coscia e TFL",
    hold: 40,
    bilateral: true,
    label: '40" per lato',
    category: "anca",
    categoryLabel: "Anca e bacino",
    targetMuscles: "Tensore della fascia lata, vasto laterale, bandelletta",
    cues: "Decubito laterale (su un fianco), gamba sopra piegata a scaricare il peso. Zona sensibile: si va piano.",
    svg: "tfl"
  },
  {
    id: 7,
    title: "Adduttori",
    hold: 40,
    bilateral: true,
    label: '40" per lato',
    category: "anca",
    categoryLabel: "Anca e bacino",
    targetMuscles: "Adduttori, gracile, inguine",
    cues: "Prono (pancia in giù), anca abdotta e ginocchio piegato sul rullo. Dall'inguine al ginocchio, pressione moderata.",
    svg: "adduttori"
  },
  {
    id: 8,
    title: "Ischiocrurali",
    hold: 45,
    bilateral: true,
    label: '45" per lato',
    category: "gambe",
    categoryLabel: "Gambe",
    targetMuscles: "Bicipite femorale, semitendinoso, semimembranoso",
    cues: "Seduta con mani a terra dietro. Dal gluteo al cavo popliteo, fermandosi prima del ginocchio.",
    svg: "ischiocrurali"
  },
  {
    id: 9,
    title: "Polpaccio",
    hold: 40,
    bilateral: true,
    label: '40" per lato',
    category: "gambe",
    categoryLabel: "Gambe",
    targetMuscles: "Gastrocnemio, soleo, tendine d'Achille",
    cues: "Per aumentare la pressione accavalla l'altra gamba. Dal tendine d'Achille al cavo popliteo.",
    svg: "polpaccio"
  },
  {
    id: 10,
    title: "Pianta del piede (pallina)",
    hold: 40,
    bilateral: true,
    label: '40" per lato',
    category: "gambe",
    categoryLabel: "Piede e caviglia",
    targetMuscles: "Fascia plantare, muscoli intrinseci del piede",
    cues: "In piedi con appoggio. Dal tallone alle dita, pressione crescente. Ottimo prima del lavoro di caviglia.",
    svg: "pianta"
  }
];

const CATEGORIES = [
  { key: "all",    label: "Tutte" },
  { key: "alto",   label: "Torace e spalle" },
  { key: "anca",   label: "Anca e bacino" },
  { key: "gambe",  label: "Gambe e piede" }
];

/* L'ordine conta: prima si esegue, poi si approfondisce. */
const TABS = [
  { key: "routine",   label: "Protocollo",  short: "Protocollo", icon: "fa-play",           mobile: true,  group: "do" },
  { key: "exercises", label: "10 zone",     short: "Zone",       icon: "fa-circle-dot",     mobile: true,  group: "do" },
  { key: "ai",        label: "Coach AI",    short: "Coach AI",   icon: "fa-robot",          mobile: true,  group: "do" },
  { key: "rules",     label: "Sei regole",  short: "Regole",     icon: "fa-triangle-exclamation", mobile: true, group: "info" },
  { key: "when",      label: "Quando e quanto", short: "Quando", icon: "fa-calendar-check", mobile: false, group: "info" },
  { key: "science",   label: "Scienza",     short: "Scienza",    icon: "fa-flask",          mobile: false, group: "info" },
  { key: "biblio",    label: "Bibliografia", short: "Fonti",     icon: "fa-book-bookmark",  mobile: false, group: "info" },
  { key: "dashboard", label: "Panoramica",  short: "Altro",      icon: "fa-circle-info",    mobile: true,  group: "info" }
];

/* Sedute preimpostate. `seconds` sovrascrive la durata di scheda quando il momento lo richiede. */
const SESSIONS = {
  completa: {
    label: "Protocollo completo",
    sub: "Fine allenamento · 10 zone",
    ids: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    seconds: null,
    icon: "fa-circle-check",
    primary: true,
    note: "Pressione più alta, si può sostare sui punti densi."
  },
  scarico: {
    label: "Giorno di scarico",
    sub: "Tutto con calma · 60\" per zona",
    ids: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    seconds: 60,
    icon: "fa-house-user",
    note: "È qui che si accumulano gli effetti nel tempo."
  },
  salto: {
    label: "Alto volume di salto",
    sub: "Pre-allenamento · quadricipite, ischiocrurali, gluteo",
    ids: [5, 8, 4],
    seconds: 25,
    icon: "fa-arrow-up",
    note: "Poi subito mobilità attiva."
  },
  battuta: {
    label: "Battuta e attacco",
    sub: "Pre-allenamento · dorsale, gran dorsale, pettorale",
    ids: [1, 2, 3],
    seconds: 25,
    icon: "fa-volleyball",
    note: "Apre il torace prima del lavoro sopra la testa."
  },
  difesa: {
    label: "Difesa e rapidità",
    sub: "Pre-allenamento · polpaccio, pianta, laterale coscia",
    ids: [9, 10, 6],
    seconds: 25,
    icon: "fa-bolt",
    note: "Prepara caviglia e appoggio."
  },
  pesi: {
    label: "Sala pesi",
    sub: "Pre-sala · dorsale, quadricipite, gluteo",
    ids: [1, 5, 4],
    seconds: 30,
    icon: "fa-dumbbell",
    note: "Poi knee-to-wall e serie di avvicinamento."
  }
};

/* Bibliografia verificata. `url` assente = riferimento senza link diretto. */
const BIBLIO = [
  { n: 1, tag: "acuto", authors: "Wiewelhove T, Döweling A, Schneider C, Hottenrott L, Meyer T, Kellmann M, Pfeiffer M, Ferrauti A.", year: 2019,
    title: "A meta-analysis of the effects of foam rolling on performance and recovery.",
    journal: "Frontiers in Physiology, 10, 376.",
    note: "Rullare prima migliora leggermente flessibilità e sprint, senza penalizzare salto e forza.",
    url: "https://doi.org/10.3389/fphys.2019.00376" },
  { n: 2, tag: "acuto", authors: "Wilke J, Müller AL, Giesche F, Power G, Ahmedi H, Behm DG.", year: 2020,
    title: "Acute effects of foam rolling on range of motion in healthy adults: a systematic review with multilevel meta-analysis.",
    journal: "Sports Medicine, 50(2), 387-402.",
    note: "La singola seduta aumenta il range articolare, con effetto specifico per distretto.",
    url: "https://doi.org/10.1007/s40279-019-01205-7" },
  { n: 3, tag: "recupero", authors: "Hendricks S, Hill H, den Hollander S, Lombard W, Parker R.", year: 2020,
    title: "Effects of foam rolling on performance and recovery: a systematic review of the literature to guide practitioners on the use of foam rolling.",
    journal: "Journal of Bodywork and Movement Therapies, 24(2), 151-174.",
    note: "Il rullo non peggiora le altre misure di prestazione ed è utile dopo il danno muscolare.",
    url: "https://doi.org/10.1016/j.jbmt.2019.10.019" },
  { n: 4, tag: "cronico", authors: "Konrad A, Nakamura M, Tilp M, Donti O, Behm DG.", year: 2022,
    title: "Foam rolling training effects on range of motion: a systematic review and meta-analysis.",
    journal: "Sports Medicine, 52(10), 2523-2535.",
    note: "I guadagni stabili di mobilità arrivano con programmi oltre le quattro settimane.",
    url: "https://doi.org/10.1007/s40279-022-01699-8" },
  { n: 5, tag: "confronto", authors: "Konrad A, Tilp M, Nakamura M.", year: 2021,
    title: "A comparison of the effects of foam rolling and stretching on physical performance: a systematic review and meta-analysis.",
    journal: "Frontiers in Physiology, 12, 720531.",
    note: "Rullo e stretching danno variazioni di range simili, con effetti diversi sulla prestazione.",
    url: "https://doi.org/10.3389/fphys.2021.720531" },
  { n: 6, tag: "confronto", authors: "Konrad A, Nakamura M, Paternoster FK, Tilp M, Behm DG.", year: 2022,
    title: "A comparison of a single bout of stretching or foam rolling on range of motion in healthy adults.",
    journal: "European Journal of Applied Physiology, 122(7), 1545-1557.",
    note: "Confronto diretto di una singola seduta: effetti sul range sostanzialmente sovrapponibili.",
    url: null },
  { n: 7, tag: "recupero", authors: "Pearcey GE, Bradbury-Squires DJ, Kawamoto JE, Drinkwater EJ, Behm DG, Button DC.", year: 2015,
    title: "Foam rolling for delayed-onset muscle soreness and recovery of dynamic performance measures.",
    journal: "Journal of Athletic Training, 50(1), 5-13.",
    note: "Recupero più rapido di prestazione dinamica dopo esercizio intenso.",
    url: "https://doi.org/10.4085/1062-6050-50.1.01" }
];

const BIBLIO_TAGS = [
  { key: "all",       label: "Tutte" },
  { key: "acuto",     label: "Effetti acuti" },
  { key: "cronico",   label: "Adattamenti nel tempo" },
  { key: "recupero",  label: "Recupero e DOMS" },
  { key: "confronto", label: "Rullo vs stretching" }
];

const CHAT_CHIPS = [
  "Posso usare il rullo prima di giocare?",
  "Quanto devo fermarmi su un punto denso?",
  "Il polpaccio mi tira sempre: rullo o stretching?",
  "Ho una zona che fa male da tre giorni, cosa faccio?"
];

const TRANSITION_SECONDS = 4;

/* --------------------------- FIGURE SVG --------------------------- */

const BODY = "#38bdf8";
const GOLD = "#eab308";
const NAVY = "#0b162c";
const WALL = "#64748b";

const floor = (x1 = 15, x2 = 185, y = 96) =>
  `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${GOLD}" stroke-width="4" stroke-linecap="round"/>`;

const roller = (x, y = 87, r = 9) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${GOLD}" stroke="${NAVY}" stroke-width="2"/>
   <line x1="${x - r * 0.55}" y1="${y}" x2="${x + r * 0.55}" y2="${y}" stroke="${NAVY}" stroke-width="2" stroke-linecap="round"/>`;

const ball = (x, y, r = 5.5) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${GOLD}" stroke="${NAVY}" stroke-width="1.5"/>`;

const arrow = (x1, x2, y = 22) =>
  `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#94a3b8" stroke-width="2"/>
   <path d="M ${x1 + 7} ${y - 4} L ${x1} ${y} L ${x1 + 7} ${y + 4}" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
   <path d="M ${x2 - 7} ${y - 4} L ${x2} ${y} L ${x2 - 7} ${y + 4}" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>`;

const limb = (d, color = BODY, w = 6) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

const head = (x, y, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${BODY}"/>`;

function svgWrap(inner, label) {
  return `<svg viewBox="0 0 200 110" class="w-full h-full" role="img" aria-label="${label}">${inner}</svg>`;
}

function renderExerciseSVG(type) {
  switch (type) {
    case "dorsale": // supina, rullo sotto le scapole, ginocchia piegate
      return svgWrap(
        floor() + arrow(60, 120) +
        head(48, 70) + limb("M 56 76 L 108 86") +
        limb("M 108 86 L 134 64 L 152 94") +
        limb("M 48 62 L 62 58", BODY, 4) +
        roller(72),
        "Dorsale toracico sul rullo");

    case "dorsale_gran": // fianco, braccio sopra la testa, rullo sotto l'ascella
      return svgWrap(
        floor() + arrow(108, 152) +
        head(146, 76) + limb("M 138 80 L 84 90") +
        limb("M 148 68 L 178 52", BODY, 5) +
        limb("M 84 90 L 46 94") +
        roller(128),
        "Gran dorsale sul rullo");

    case "pettorale": // prona, pallina sotto la spalla, braccio abdotto
      return svgWrap(
        floor() + arrow(58, 92) +
        head(62, 74) + limb("M 72 86 L 156 92") +
        limb("M 74 86 L 44 72", BODY, 5) +
        limb("M 156 92 L 176 86") +
        ball(74, 91),
        "Pettorale con la pallina");

    case "gluteo": // seduta sul rullo, caviglia accavallata
      return svgWrap(
        floor() + arrow(78, 118) +
        head(72, 34) + limb("M 72 42 L 90 80") +
        limb("M 74 48 L 50 94", BODY, 5) +
        limb("M 100 84 L 132 88 L 142 96") +
        limb("M 102 80 L 124 66 L 142 78", BODY, 5) +
        roller(94),
        "Gluteo e piriforme sul rullo");

    case "quadricipite": // prona sugli avambracci, rullo sotto la coscia
      return svgWrap(
        floor() + arrow(96, 146) +
        head(46, 60) + limb("M 56 76 L 142 88") +
        limb("M 54 72 L 40 94", BODY, 5) +
        limb("M 142 88 L 168 78") +
        roller(120),
        "Quadricipite sul rullo");

    case "tfl": // fianco, gamba sopra piegata a scaricare
      return svgWrap(
        floor() + arrow(96, 148) +
        head(50, 60) + limb("M 58 70 L 106 86") +
        limb("M 106 86 L 156 90") +
        limb("M 106 84 L 132 68 L 148 92", BODY, 5) +
        roller(122),
        "Laterale coscia e TFL sul rullo");

    case "adduttori": // prona, anca abdotta, ginocchio piegato sul rullo
      return svgWrap(
        floor() + arrow(74, 118) +
        head(44, 62) + limb("M 54 74 L 122 90") +
        limb("M 108 86 L 114 62 L 142 58", BODY, 5) +
        roller(96),
        "Adduttori sul rullo");

    case "ischiocrurali": // seduta, mani dietro, rullo sotto la coscia
      return svgWrap(
        floor() + arrow(88, 132) +
        head(56, 40) + limb("M 58 48 L 82 84") +
        limb("M 58 50 L 36 94", BODY, 5) +
        limb("M 86 86 L 128 88 L 152 95") +
        roller(110),
        "Ischiocrurali sul rullo");

    case "polpaccio": // seduta, rullo sotto il polpaccio, gamba accavallata
      return svgWrap(
        floor() + arrow(118, 162) +
        head(48, 40) + limb("M 52 48 L 76 86") +
        limb("M 52 50 L 30 94", BODY, 5) +
        limb("M 78 88 L 152 89") +
        limb("M 88 86 L 110 66 L 132 78", BODY, 5) +
        roller(140),
        "Polpaccio sul rullo");

    case "pianta": // in piedi con appoggio, pallina sotto il piede
      return svgWrap(
        floor(15, 185) + arrow(74, 116, 16) +
        `<line x1="152" y1="26" x2="152" y2="96" stroke="${WALL}" stroke-width="4"/>` +
        head(74, 34) + limb("M 74 42 L 74 70") +
        limb("M 74 70 L 58 96") + limb("M 74 70 L 96 86") +
        limb("M 78 50 L 148 48", BODY, 5) +
        ball(100, 90),
        "Pianta del piede con la pallina");

    default:
      return `<div class="text-gold-400 font-bold">AVT Foam roller</div>`;
  }
}

/* ------------------------------ UTIL ------------------------------ */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function esc(str) {
  return String(str).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
}

const pad = n => String(n).padStart(2, '0');
const mmss = sec => `${Math.floor(sec / 60)}:${pad(sec % 60)}`;

/* Fasi della seduta: ogni passaggio è una fase, i lati sono separati. */
function buildPhases(ids, override = null) {
  const phases = [];
  ids.forEach(id => {
    const i = EXERCISES.findIndex(e => e.id === id);
    if (i < 0) return;
    const ex = EXERCISES[i];
    const sec = override || ex.hold;
    if (ex.bilateral) {
      phases.push({ exIndex: i, seconds: sec, side: "Lato destro", voice: "lato destro" });
      phases.push({ exIndex: i, seconds: sec, side: "Lato sinistro", voice: "lato sinistro" });
    } else {
      phases.push({ exIndex: i, seconds: sec, side: "Zona centrale", voice: null });
    }
  });
  return phases;
}

function sessionPhases(key) {
  const s = SESSIONS[key];
  return s ? buildPhases(s.ids, s.seconds) : [];
}

function sessionSeconds(phases) {
  return phases.reduce((s, p) => s + p.seconds, 0) + Math.max(0, phases.length - 1) * TRANSITION_SECONDS;
}

/* ------------------------------ STATO ------------------------------ */

const state = {
  tab: 'routine',
  session: 'completa',
  phases: sessionPhases('completa'),
  phaseIndex: 0,
  secondsLeft: 45,
  running: false,
  inTransition: false,
  sound: true,
  voice: false,
  interval: null,
  wakeLock: null,
  audioCtx: null,
  aiMinutes: 8,
  chat: []
};

/* ------------------------------ AUDIO ------------------------------ */

function beep(freq = 600, duration = 0.15) {
  if (!state.sound) return;
  try {
    if (!state.audioCtx) state.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (state.audioCtx.state === 'suspended') state.audioCtx.resume();
    const ctx = state.audioCtx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + duration);
  } catch (_) { /* audio non disponibile */ }
}

function say(text) {
  if (!state.voice || !('speechSynthesis' in window)) return;
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'it-IT';
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  } catch (_) { /* sintesi vocale non disponibile */ }
}

async function requestWakeLock() {
  try {
    if ('wakeLock' in navigator && !state.wakeLock) {
      state.wakeLock = await navigator.wakeLock.request('screen');
      state.wakeLock.addEventListener('release', () => { state.wakeLock = null; });
    }
  } catch (_) { /* schermo sempre attivo non disponibile */ }
}

function releaseWakeLock() {
  if (state.wakeLock) { state.wakeLock.release().catch(() => {}); state.wakeLock = null; }
}

/* --------------------------- NAVIGAZIONE --------------------------- */

function renderNav() {
  $('#nav-desktop').innerHTML = TABS.map((t, i) => {
    const divider = i > 0 && TABS[i - 1].group === 'do' && t.group === 'info'
      ? '<span class="h-5 w-px bg-white/10 mx-1 shrink-0" aria-hidden="true"></span>' : '';
    return `${divider}<button type="button" data-tab="${t.key}" id="tabd-${t.key}"
      class="nav-tab tap text-gray-400 hover:text-white hover:bg-white/5 px-4 py-1.5 rounded-lg whitespace-nowrap flex items-center gap-2">
      <i class="fa-solid ${t.icon}"></i><span>${esc(t.label)}</span>
    </button>`;
  }).join('');

  $('#nav-mobile').innerHTML = TABS.filter(t => t.mobile).map(t => `
    <button type="button" data-tab="${t.key}" id="tabm-${t.key}"
      class="nav-mob tap flex flex-col items-center justify-center gap-1 py-2 text-[10px] font-semibold text-gray-400">
      <i class="fa-solid ${t.icon} text-base"></i><span>${esc(t.short)}</span>
    </button>`).join('');
}

function switchTab(key) {
  state.tab = key;
  $$('.tab-content').forEach(el => el.classList.add('hidden'));
  const sec = $(`#sec-${key}`);
  if (sec) sec.classList.remove('hidden');

  $$('.nav-tab').forEach(b => { b.classList.remove('active-tab'); b.classList.add('text-gray-400'); });
  const d = $(`#tabd-${key}`);
  if (d) { d.classList.add('active-tab'); d.classList.remove('text-gray-400'); }

  $$('.nav-mob').forEach(b => { b.classList.remove('text-gold-400'); b.classList.add('text-gray-400'); });
  const m = $(`#tabm-${key}`);
  if (m) { m.classList.add('text-gold-400'); m.classList.remove('text-gray-400'); }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------------------------- RENDER LISTE ---------------------------- */

function renderDashboardGrid() {
  $('#dashboard-grid').innerHTML = EXERCISES.map((ex, i) => `
    <button type="button" data-open="${i}" class="glass-card tap p-3 rounded-xl text-left flex flex-col justify-between h-full">
      <div>
        <div class="flex items-center justify-between text-[11px] font-bold text-gray-400 mb-1">
          <span class="text-gold-400">#${pad(ex.id)}</span>
          <span class="bg-navy-900 px-1.5 py-0.5 rounded text-[10px] text-gray-300 border border-white/5">${esc(ex.label)}</span>
        </div>
        <h3 class="font-outfit font-bold text-xs sm:text-sm text-white line-clamp-2">${esc(ex.title)}</h3>
      </div>
      <div class="h-20 my-2 flex items-center justify-center opacity-90">${renderExerciseSVG(ex.svg)}</div>
      <p class="text-[10px] text-gray-400 line-clamp-2 italic">${esc(ex.targetMuscles)}</p>
    </button>`).join('');
}

function renderFilterBar(active = 'all') {
  $('#filter-bar').innerHTML = CATEGORIES.map(c => {
    const count = c.key === 'all' ? EXERCISES.length : EXERCISES.filter(e => e.category === c.key).length;
    const on = c.key === active;
    return `<button type="button" data-filter="${c.key}"
      class="tap px-3 h-10 rounded-lg text-xs font-semibold whitespace-nowrap ${on ? 'bg-gold-500 text-navy-950' : 'bg-navy-800 text-gray-300'}">
      ${esc(c.label)} (${count})</button>`;
  }).join('');
}

function renderExercisesGrid(filter = 'all') {
  const list = filter === 'all' ? EXERCISES : EXERCISES.filter(e => e.category === filter);
  $('#exercises-grid').innerHTML = list.map(ex => {
    const idx = EXERCISES.indexOf(ex);
    return `
    <article class="glass-card p-4 sm:p-5 rounded-2xl flex flex-col justify-between gap-4">
      <div class="space-y-3">
        <div class="flex items-start justify-between gap-3">
          <div>
            <span class="text-xs font-extrabold text-gold-400 uppercase tracking-wider">Zona ${pad(ex.id)}</span>
            <h3 class="font-outfit font-bold text-base sm:text-lg text-white mt-0.5">${esc(ex.title)}</h3>
          </div>
          <span class="bg-gold-500/10 text-gold-300 text-xs font-bold px-3 py-1 rounded-full border border-gold-500/20 shrink-0">${esc(ex.label)}</span>
        </div>
        <div class="bg-navy-900/80 p-4 rounded-xl border border-white/5 h-36 flex items-center justify-center">${renderExerciseSVG(ex.svg)}</div>
        <div>
          <span class="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-1">Muscoli target</span>
          <p class="text-sm text-cyan-300 font-medium">${esc(ex.targetMuscles)}</p>
        </div>
        <div class="bg-navy-900/60 p-3 rounded-xl border border-white/5 space-y-1">
          <span class="text-[11px] font-bold uppercase tracking-wider text-gold-400 flex items-center gap-1"><i class="fa-solid fa-bullseye text-[10px]"></i>Esecuzione</span>
          <p class="text-sm text-gray-300 leading-relaxed">${esc(ex.cues)}</p>
        </div>
      </div>
      <div class="pt-3 border-t border-white/5 flex items-center justify-between gap-3">
        <span class="text-[11px] text-gray-400">${ex.bilateral
          ? '<i class="fa-solid fa-arrows-left-right text-gold-400"></i> Da entrambi i lati'
          : '<i class="fa-solid fa-arrows-up-down text-sky-400"></i> Zona centrale'}</span>
        <button type="button" data-open="${idx}" class="tap bg-navy-800 hover:bg-gold-500 hover:text-navy-950 text-gold-400 text-xs font-bold px-3 h-10 rounded-lg flex items-center gap-1.5">
          <i class="fa-solid fa-stopwatch"></i><span>Avvia timer</span>
        </button>
      </div>
    </article>`;
  }).join('');
}

function renderBiblio(tag = 'all') {
  $('#biblio-filter').innerHTML = BIBLIO_TAGS.map(t => {
    const on = t.key === tag;
    return `<button type="button" data-biblio="${t.key}"
      class="tap px-3 h-10 rounded-lg text-xs font-semibold whitespace-nowrap ${on ? 'bg-gold-500 text-navy-950' : 'bg-navy-800 text-gray-300'}">${esc(t.label)}</button>`;
  }).join('');

  const list = tag === 'all' ? BIBLIO : BIBLIO.filter(b => b.tag === tag);
  $('#biblio-list').innerHTML = list.map(b => {
    const body = `
      <div class="flex items-start gap-3">
        <span class="shrink-0 w-7 h-7 rounded-lg bg-gold-500/15 text-gold-400 border border-gold-500/25 flex items-center justify-center text-xs font-bold">${b.n}</span>
        <div class="min-w-0">
          <p class="text-sm text-white font-semibold leading-snug">${esc(b.title)}</p>
          <p class="text-xs text-gray-400 mt-1">${esc(b.authors)} (${b.year}). <em>${esc(b.journal)}</em></p>
          <p class="text-xs text-gold-300/90 mt-1.5"><i class="fa-solid fa-quote-left text-[9px] mr-1"></i>${esc(b.note)}</p>
          ${b.url
            ? `<p class="text-[11px] text-sky-400 mt-1.5 truncate"><i class="fa-solid fa-link text-[9px] mr-1"></i>${esc(b.url)}</p>`
            : `<p class="text-[11px] text-gray-500 mt-1.5"><i class="fa-solid fa-circle-info text-[9px] mr-1"></i>Riferimento senza link diretto</p>`}
        </div>
      </div>`;
    return `<li class="glass-card p-4 rounded-2xl">${b.url
      ? `<a href="${esc(b.url)}" target="_blank" rel="noopener" class="block">${body}</a>`
      : body}</li>`;
  }).join('');
}

/* ------------------------------ TIMER ------------------------------ */

const RING_LEN = 2 * Math.PI * 86;

function currentPhase() { return state.phases[state.phaseIndex]; }
function currentExercise() { return EXERCISES[currentPhase().exIndex]; }
function totalSeconds() { return sessionSeconds(state.phases); }

function elapsedBeforePhase(i) {
  let s = 0;
  for (let k = 0; k < i; k++) s += state.phases[k].seconds + TRANSITION_SECONDS;
  return s;
}

/* --- schermata di avvio vs esecuzione --- */

function showPlayer() {
  $('#routine-start').classList.add('hidden');
  $('#routine-player').classList.remove('hidden');
}

function showStartScreen() {
  pauseTimer();
  $('#routine-player').classList.add('hidden');
  $('#routine-start').classList.remove('hidden');
  renderStartScreen();
}

function renderStartScreen() {
  const cta = SESSIONS.completa;
  $('#cta-main').innerHTML = `
    <span class="flex items-center gap-3 text-left">
      <span class="w-12 h-12 rounded-full bg-navy-950/15 flex items-center justify-center text-xl"><i class="fa-solid fa-play"></i></span>
      <span>
        <span class="block font-outfit font-extrabold text-lg leading-tight">${esc(cta.label)}</span>
        <span class="block text-xs font-semibold opacity-80">${esc(cta.sub)}</span>
      </span>
    </span>
    <span class="font-outfit font-black text-xl tabular-nums">${mmss(sessionSeconds(sessionPhases('completa')))}</span>`;

  const others = ['salto', 'battuta', 'difesa', 'pesi', 'scarico'];
  $('#session-list').innerHTML = others.map(key => {
    const s = SESSIONS[key];
    const dur = mmss(sessionSeconds(sessionPhases(key)));
    return `
      <button type="button" data-start="${key}" class="tap glass-card rounded-2xl p-3 flex items-center gap-3 text-left">
        <span class="w-10 h-10 shrink-0 rounded-full bg-gold-500/15 text-gold-400 flex items-center justify-center"><i class="fa-solid ${s.icon}"></i></span>
        <span class="min-w-0 flex-1">
          <span class="block text-sm font-bold text-white truncate">${esc(s.label)}</span>
          <span class="block text-[11px] text-gray-400 truncate">${esc(s.sub)}</span>
        </span>
        <span class="text-xs font-bold text-gold-300 tabular-nums shrink-0">${dur}</span>
      </button>`;
  }).join('');

  $('#routine-steps').innerHTML = SESSIONS[state.session in SESSIONS ? state.session : 'completa'].ids.map((id, n) => {
    const ex = EXERCISES.find(e => e.id === id);
    return `
      <li>
        <button type="button" data-open="${EXERCISES.indexOf(ex)}" class="tap w-full glass-card rounded-xl p-3 flex items-center gap-3 text-left">
          <span class="w-8 h-8 shrink-0 rounded-lg bg-gold-500/15 text-gold-400 border border-gold-500/25 flex items-center justify-center text-xs font-bold">${n + 1}</span>
          <span class="min-w-0 flex-1">
            <span class="block text-sm font-semibold text-white truncate">${esc(ex.title)}</span>
            <span class="block text-[11px] text-gray-400 truncate">${esc(ex.targetMuscles)}</span>
          </span>
          <span class="text-xs font-bold text-gold-300 tabular-nums shrink-0">${esc(ex.label)}</span>
        </button>
      </li>`;
  }).join('');
}

function startSession(key) {
  state.session = SESSIONS[key] ? key : 'completa';
  state.phases = sessionPhases(state.session);
  switchTab('routine');
  showPlayer();
  $('#session-note').textContent = SESSIONS[state.session].note || '';
  loadPhase(0, { autoplay: true });
  say(currentExercise().title);
}

function openExercise(exIndex) {
  // seduta di una sola zona: lavoro mirato
  state.session = 'singola';
  state.phases = buildPhases([EXERCISES[exIndex].id]);
  switchTab('routine');
  showPlayer();
  $('#session-note').textContent = 'Zona singola';
  loadPhase(0);
}

function loadPhase(index, { autoplay = false } = {}) {
  clearInterval(state.interval);
  state.running = false;
  state.inTransition = false;
  state.phaseIndex = Math.max(0, Math.min(index, state.phases.length - 1));
  state.secondsLeft = currentPhase().seconds;

  const ex = currentExercise();
  const ph = currentPhase();
  const zona = state.phases.filter((p, i) => i <= state.phaseIndex && (i === 0 || p.exIndex !== state.phases[i - 1].exIndex)).length;
  const zoneTotali = new Set(state.phases.map(p => p.exIndex)).size;

  $('#routine-title').textContent = ex.title;
  $('#routine-muscles').textContent = `Target: ${ex.targetMuscles}`;
  $('#routine-instruction').textContent = ex.cues;
  $('#routine-side-badge').textContent = ph.side;
  $('#timer-status-text').textContent = `Zona ${zona} di ${zoneTotali}`;
  $('#timer-phase-label').textContent = 'Rulla';
  $('#routine-svg').innerHTML = renderExerciseSVG(ex.svg);

  const next = state.phases[state.phaseIndex + 1];
  $('#routine-next').textContent = next
    ? `${EXERCISES[next.exIndex].title} · ${next.side.toLowerCase()}`
    : 'Ultima zona della seduta';

  updateTimerUI();
  updateToggleUI();
  if (autoplay) startTimer();
}

function updateTimerUI() {
  $('#timer-seconds').textContent = state.secondsLeft;
  const total = state.inTransition ? TRANSITION_SECONDS : currentPhase().seconds;
  const ring = $('#timer-ring');
  ring.style.strokeDashoffset = RING_LEN - (RING_LEN * state.secondsLeft) / total;
  ring.classList.toggle('text-gold-400', !state.inTransition);
  ring.classList.toggle('text-sky-400', state.inTransition);

  const tot = totalSeconds();
  const done = elapsedBeforePhase(state.phaseIndex) + (currentPhase().seconds - (state.inTransition ? 0 : state.secondsLeft));
  $('#session-progress').style.width = `${Math.min(100, (done / tot) * 100).toFixed(1)}%`;
  $('#timer-remaining-total').textContent = `Restano ${mmss(Math.max(0, tot - done))}`;
}

function updateToggleUI() {
  $('#label-toggle').textContent = state.running ? 'Pausa' : 'Avvia';
  $('#icon-toggle').className = state.running ? 'fa-solid fa-pause' : 'fa-solid fa-play';
}

function tick() {
  state.secondsLeft--;
  if (state.secondsLeft > 0) {
    if (!state.inTransition && state.secondsLeft <= 3) beep(500, 0.1);
    updateTimerUI();
    return;
  }
  updateTimerUI();

  if (state.inTransition) {
    loadPhase(state.phaseIndex + 1);
    startTimer();
    const ph = currentPhase();
    say(ph.voice ? `${currentExercise().title}, ${ph.voice}` : currentExercise().title);
    return;
  }

  beep(1000, 0.35);

  if (state.phaseIndex >= state.phases.length - 1) {
    clearInterval(state.interval);
    state.running = false;
    releaseWakeLock();
    updateToggleUI();
    $('#timer-status-text').textContent = 'Seduta completata';
    $('#timer-phase-label').textContent = 'Fatto';
    $('#routine-next').textContent = 'Bevi e recupera';
    say('Seduta completata.');
    return;
  }

  state.inTransition = true;
  state.secondsLeft = TRANSITION_SECONDS;
  const nxt = state.phases[state.phaseIndex + 1];
  const cambio = nxt.side.startsWith('Lato') ? 'Cambia lato' : 'Cambia zona';
  $('#timer-phase-label').textContent = cambio;
  say(cambio);
  updateTimerUI();
}

function startTimer() {
  clearInterval(state.interval);
  state.running = true;
  requestWakeLock();
  beep(800, 0.2);
  state.interval = setInterval(tick, 1000);
  updateToggleUI();
}

function pauseTimer() {
  clearInterval(state.interval);
  state.running = false;
  releaseWakeLock();
  updateToggleUI();
}

function toggleTimer() { state.running ? pauseTimer() : startTimer(); }

function resetTimer() {
  pauseTimer();
  state.inTransition = false;
  state.secondsLeft = currentPhase().seconds;
  $('#timer-phase-label').textContent = 'Rulla';
  updateTimerUI();
}

/* Punto denso: si resta fermi 25 secondi e si respira, invece di continuare a rullare. */
function densePoint() {
  pauseTimer();
  state.inTransition = false;
  state.secondsLeft = 25;
  $('#timer-phase-label').textContent = 'Punto denso';
  updateTimerUI();
  startTimer();
  say('Punto denso: fermati e respira');
}

/* Lato rigido: una serie in più sul lato che si sta trattando. */
function repeatPhase() {
  const copy = { ...currentPhase(), side: currentPhase().side + " · serie in più" };
  state.phases.splice(state.phaseIndex + 1, 0, copy);
  loadPhase(state.phaseIndex + 1, { autoplay: true });
  say('Serie in più sul lato rigido');
}

function nextPhase() {
  const wasRunning = state.running;
  loadPhase(state.phaseIndex + 1 >= state.phases.length ? 0 : state.phaseIndex + 1, { autoplay: wasRunning });
}

function prevPhase() {
  const wasRunning = state.running;
  loadPhase(state.phaseIndex - 1 < 0 ? state.phases.length - 1 : state.phaseIndex - 1, { autoplay: wasRunning });
}

/* ---------------------------- SEMAFORO ---------------------------- */

const SEMAFORO = {
  green: { cls: ['bg-emerald-500/20', 'text-emerald-300'], html: '<strong>Verde.</strong> Fastidio tollerabile con respiro libero: è la pressione giusta. Vai piano, circa un passaggio ogni due secondi.' },
  yellow: { cls: ['bg-amber-500/20', 'text-amber-300'], html: '<strong>Giallo.</strong> Stai spingendo troppo: scarica peso appoggiando l\'altra gamba o le mani, e riprendi a respirare.' },
  red: { cls: ['bg-rose-500/20', 'text-rose-300'], html: '<strong>Rosso.</strong> Dolore acuto, formicolii o una zona che fa male da giorni non si trattano col rullo: fermati e segnala allo staff.' }
};

function showSemaforo(type) {
  const box = $('#semaforo-feedback');
  box.className = 'p-3 rounded-xl text-sm font-medium';
  box.classList.add(...SEMAFORO[type].cls);
  box.innerHTML = SEMAFORO[type].html;
}

/* ------------------------------ COACH AI ------------------------------ */

function renderAiTimeBar() {
  $('#ai-time-bar').innerHTML = [4, 8, 12].map(m => {
    const on = m === state.aiMinutes;
    return `<button type="button" data-minutes="${m}"
      class="tap h-12 rounded-xl text-sm font-semibold border ${on ? 'bg-gold-500 text-navy-950 border-gold-500 font-bold' : 'bg-navy-900 text-gray-300 border-white/10'}">${m} min</button>`;
  }).join('');
}

function renderChips() {
  $('#chat-chips').innerHTML = CHAT_CHIPS.map(q => `
    <button type="button" data-chip="${esc(q)}" class="tap text-xs bg-navy-900/80 hover:bg-navy-800 text-gold-300 border border-gold-500/20 px-3 h-9 rounded-full whitespace-nowrap">${esc(q)}</button>
  `).join('');
}

function formatReply(text) {
  return esc(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|\n)\s*[-•]\s+/g, '$1• ')
    .replace(/\n{2,}/g, '<br><br>')
    .replace(/\n/g, '<br>');
}

function appendMessage(role, text) {
  const box = $('#chat-messages');
  const id = 'm' + Date.now() + Math.random().toString(36).slice(2, 6);
  const isUser = role === 'user';
  box.insertAdjacentHTML('beforeend', `
    <div id="${id}" class="flex items-start ${isUser ? 'justify-end' : 'gap-2.5'}">
      ${isUser ? '' : `<div class="w-8 h-8 shrink-0 rounded-lg bg-gold-500/20 text-gold-400 border border-gold-500/30 flex items-center justify-center text-xs mt-0.5"><i class="fa-solid fa-circle-dot"></i></div>`}
      <div class="${isUser ? 'bg-gold-500 text-navy-950 font-medium' : 'bg-navy-900/90 border border-white/10 text-gray-200'} rounded-2xl p-3 text-sm leading-relaxed max-w-[85%]">
        ${isUser ? esc(text) : formatReply(text)}
      </div>
    </div>`);
  box.scrollTop = box.scrollHeight;
  return id;
}

function appendLoading() {
  const box = $('#chat-messages');
  const id = 'l' + Date.now();
  box.insertAdjacentHTML('beforeend', `
    <div id="${id}" class="flex items-start gap-2.5">
      <div class="w-8 h-8 shrink-0 rounded-lg bg-gold-500/20 text-gold-400 border border-gold-500/30 flex items-center justify-center text-xs mt-0.5"><i class="fa-solid fa-circle-dot"></i></div>
      <div class="bg-navy-900/90 border border-white/10 rounded-2xl p-3 text-sm text-gray-400 flex items-center gap-2">
        <span class="w-2 h-2 rounded-full bg-gold-400 pulse-dot"></span><span>Sto preparando la risposta…</span>
      </div>
    </div>`);
  box.scrollTop = box.scrollHeight;
  return id;
}

function removeMessage(id) { const el = document.getElementById(id); if (el) el.remove(); }

function resetChat() {
  state.chat = [];
  $('#chat-messages').innerHTML = '';
  appendMessage('assistant',
    "Ciao! Sono il coach assistant di Arena Volley Team Verona. Chiedimi pure come usare il rullo prima o dopo l'allenamento, quali zone lavorare per il tuo ruolo e quando invece è meglio fermarsi.");
}

async function postJSON(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Errore ${res.status}`);
  return data;
}

async function sendChat(question) {
  if (!question) return;
  appendMessage('user', question);
  state.chat.push({ role: 'user', content: question });
  if (state.chat.length > 20) state.chat = state.chat.slice(-20);

  const btn = $('#btn-send');
  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
  const loadingId = appendLoading();

  try {
    const data = await postJSON('/api/chat', { messages: state.chat });
    removeMessage(loadingId);
    appendMessage('assistant', data.text);
    state.chat.push({ role: 'assistant', content: data.text });
  } catch (err) {
    removeMessage(loadingId);
    appendMessage('assistant', `Non riesco a rispondere adesso: ${err.message}. Riprova tra poco, oppure controlla che la chiave API sia configurata su Vercel.`);
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i>';
  }
}

async function generateRoutine() {
  const btn = $('#btn-generate');
  const box = $('#ai-routine-result');
  const payload = {
    role: $('#ai-role').value,
    fatigue: $('#ai-fatigue').value.trim() || 'Affaticamento generale post allenamento',
    minutes: state.aiMinutes,
    context: $('#ai-context').value
  };

  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i><span>Sto costruendo la seduta…</span>';
  box.classList.remove('hidden');
  box.innerHTML = `<div class="p-4 rounded-2xl bg-navy-900 border border-gold-500/30 flex items-center gap-3">
      <span class="w-5 h-5 border-2 border-gold-400 border-t-transparent rounded-full animate-spin"></span>
      <p class="text-sm text-gold-300">Seduta per <strong>${esc(payload.role)}</strong> in preparazione…</p></div>`;

  try {
    const data = await postJSON('/api/routine', payload);
    renderRoutineResult(data);
  } catch (err) {
    box.innerHTML = `<div class="p-3 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-200 text-sm">
      Seduta non generata: ${esc(err.message)}. Riprova tra poco.</div>`;
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i><span>Crea la seduta</span>';
  }
}

function renderRoutineResult(data) {
  const exercises = (data.exercises || []).map((ex, i) => `
    <div class="bg-navy-950 p-3 rounded-xl border border-white/5 space-y-1">
      <div class="flex items-center justify-between gap-2 font-bold text-white text-sm">
        <span class="text-gold-400">${i + 1}. ${esc(ex.name)}</span>
        <span class="bg-navy-800 px-2 py-0.5 rounded text-[10px] text-gray-300 border border-white/5 shrink-0">${esc(String(ex.durationSeconds))}"</span>
      </div>
      <p class="text-xs text-cyan-300">${esc(ex.targetMuscles)}</p>
      <p class="text-xs text-gray-300">${esc(ex.instructions)}</p>
      <p class="text-xs text-amber-300 italic bg-amber-500/10 p-1.5 rounded mt-1">Perché per questo ruolo: ${esc(ex.whyForRole)}</p>
    </div>`).join('');

  const tips = (data.recoveryTips || []).map(t => `<li class="text-xs text-gray-300">• ${esc(t)}</li>`).join('');
  const focus = (data.focusAreas || []).map(f => `<span class="text-[11px] bg-navy-800 border border-white/10 text-gray-300 px-2 py-0.5 rounded-full">${esc(f)}</span>`).join(' ');

  $('#ai-routine-result').innerHTML = `
    <div class="bg-navy-900/90 border border-gold-500/30 rounded-2xl p-4 space-y-3">
      <div class="flex items-center justify-between border-b border-white/10 pb-2 gap-2">
        <h3 class="font-outfit font-bold text-sm text-gold-400">${esc(data.routineTitle || 'Seduta personalizzata')}</h3>
        <button type="button" data-action="print" class="tap text-xs text-gray-300 border border-white/10 px-2 h-9 rounded-lg">Stampa</button>
      </div>
      <p class="text-sm text-gray-300 leading-relaxed">${esc(data.summary || '')}</p>
      <div class="flex flex-wrap gap-1.5">${focus}</div>
      <div class="space-y-2 max-h-72 overflow-y-auto pr-1 no-scrollbar">
        <span class="text-[11px] font-bold uppercase tracking-wider text-gray-400 block">Zone selezionate</span>
        ${exercises}
      </div>
      <div class="bg-navy-950/80 p-2.5 rounded-xl border border-white/5 space-y-1">
        <span class="text-[11px] font-bold text-emerald-400 block">Dopo la seduta</span>
        <ul class="space-y-0.5">${tips}</ul>
      </div>
    </div>`;
}

/* ------------------------------ EVENTI ------------------------------ */

/* Audio e voce si comandano sia dalla schermata di avvio sia durante la seduta. */
function syncToggleButtons() {
  const sound = $('#btn-sound-start');
  if (sound) {
    sound.querySelector('i').className = `fa-solid ${state.sound ? 'fa-volume-high' : 'fa-volume-xmark'}`;
    sound.classList.toggle('text-gold-400', state.sound);
    sound.classList.toggle('text-gray-500', !state.sound);
  }
  [$('#btn-voice'), $('#btn-voice-start')].forEach(btn => {
    if (!btn) return;
    btn.classList.toggle('text-gold-400', state.voice);
    btn.classList.toggle('text-gray-400', !state.voice);
  });
}

function bindEvents() {
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-tab],[data-action],[data-start],[data-open],[data-filter],[data-biblio],[data-semaforo],[data-minutes],[data-chip]');
    if (!t) return;

    if (t.dataset.tab) switchTab(t.dataset.tab);
    if (t.dataset.start) startSession(t.dataset.start);

    if (t.dataset.action) {
      switch (t.dataset.action) {
        case 'toggle': toggleTimer(); break;
        case 'next': nextPhase(); break;
        case 'prev': prevPhase(); break;
        case 'reset': resetTimer(); break;
        case 'repeat': repeatPhase(); break;
        case 'dense': densePoint(); break;
        case 'close-player': showStartScreen(); break;
        case 'print': window.print(); break;
        case 'sound':
          state.sound = !state.sound;
          syncToggleButtons();
          if (state.sound) beep(700, 0.1);
          break;
        case 'voice':
          state.voice = !state.voice;
          syncToggleButtons();
          if (state.voice) say('Guida vocale attiva');
          break;
      }
    }

    if (t.dataset.open !== undefined) openExercise(Number(t.dataset.open));
    if (t.dataset.filter) { renderFilterBar(t.dataset.filter); renderExercisesGrid(t.dataset.filter); }
    if (t.dataset.biblio) renderBiblio(t.dataset.biblio);
    if (t.dataset.semaforo) showSemaforo(t.dataset.semaforo);
    if (t.dataset.minutes) { state.aiMinutes = Number(t.dataset.minutes); renderAiTimeBar(); }
    if (t.dataset.chip) { $('#chat-input').value = ''; sendChat(t.dataset.chip); }
  });

  $('#chat-form').addEventListener('submit', e => {
    e.preventDefault();
    const input = $('#chat-input');
    const q = input.value.trim();
    input.value = '';
    sendChat(q);
  });

  $('#btn-clear-chat').addEventListener('click', resetChat);
  $('#btn-generate').addEventListener('click', generateRoutine);

  document.addEventListener('keydown', e => {
    if (state.tab !== 'routine' || /input|select|textarea/i.test(e.target.tagName)) return;
    if (e.code === 'Space') { e.preventDefault(); toggleTimer(); }
    if (e.code === 'ArrowRight') nextPhase();
    if (e.code === 'ArrowLeft') prevPhase();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && state.running) requestWakeLock();
  });
}

/* ------------------------------ AVVIO ------------------------------ */

function init() {
  renderNav();
  renderDashboardGrid();
  renderFilterBar('all');
  renderExercisesGrid('all');
  renderBiblio('all');
  renderAiTimeBar();
  renderChips();
  resetChat();
  renderStartScreen();
  syncToggleButtons();
  loadPhase(0);
  bindEvents();
  switchTab('routine');

  $('#stat-total-time').innerHTML = `${mmss(sessionSeconds(sessionPhases('completa')))} <span class="text-xs font-medium text-gray-400">completo</span>`;

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
}

document.addEventListener('DOMContentLoaded', init);
