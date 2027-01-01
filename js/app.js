import { avatarArt } from './avatar.js';
import { VERSION, OTHER_APP, SOURCES, UNDERSTAND, WORDS, SOOTHE, OAT, AVOID, PATCH, CONSULT, ROUTINE, J_METRICS, J_LEVELS, J_NONE, J_SLEEP, J_TRIGGERS, J_DID, QUIZ, ANTI, FLARE, WORD_SRC, SCIENCE } from './data.js';
import { createScience } from './science.js';
import { createGuides } from './guide.js';

// ---------- icônes (style Lucide, SVG local) ----------
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/>',
  book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  list: '<rect x="3" y="4" width="18" height="17" rx="3"/><path d="m7 10 1.5 1.5L11 9"/><path d="M14 10.5h4"/><path d="m7 16 1.5 1.5L11 15"/><path d="M14 16.5h4"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  droplet: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5S12.5 5.5 12 3c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7z"/>',
  droplets: '<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>',
  wash: '<path d="M12 3v3"/><path d="M5 10h14"/><path d="M7 10v3a5 5 0 0 0 10 0v-3"/><path d="M9 18v3"/><path d="M15 18v3"/><path d="M4 6h3"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
  layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6"/>',
  hand: '<path d="M18 11V6a2 2 0 0 0-4 0"/><path d="M14 10V4a2 2 0 0 0-4 0v2"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  towel: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8h16"/><path d="M9 21v-4h6v4"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  question: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  rotate: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  timer: '<path d="M10 2h4"/><path d="M12 14v-4"/><circle cx="12" cy="14" r="8"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  notebook: '<path d="M8 2v4M16 2v4"/><rect x="4" y="4" width="16" height="18" rx="2"/><path d="M8 11h8M8 16h5"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  shirt: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
  snow: '<path d="M12 2v20"/><path d="m4.9 6 14.2 12"/><path d="m4.9 18 14.2-12"/><path d="m9 4 3 2 3-2"/><path d="m9 20 3-2 3 2"/>',
  wind: '<path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/><path d="M9.8 4.4A2 2 0 1 1 11 8H2"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  stetho: '<path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  sparkles: '<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0L14.06 8.5A2 2 0 0 0 15.5 9.94l6.14 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/>',
};
const icon = (n, cls = '') => '<svg class="i ' + cls + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (P[n] || '') + '</svg>';

// ---------- utilitaires ----------
const $ = (s, r = document) => r.querySelector(s);
const main = $('#main');
const live = $('#live');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const buzz = (ms = 10) => { try { navigator.vibrate?.(ms); } catch {} };
const announce = (t) => { live.textContent = ''; setTimeout(() => { live.textContent = t; }, 30); };
const srcNum = (id) => SOURCES.findIndex((s) => s.id === id) + 1;
const srcById = (id) => SOURCES.find((s) => s.id === id);
const pl = (n, w) => n + ' ' + w + (n > 1 ? 's' : '');
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function srcLine(ids) {
  if (!ids || !ids.length) return '';
  return '<p class="src-line"><span>Sources :</span>' + ids.map((id) => '<a class="src-chip" href="#/sources/' + id + '" aria-label="Source ' + srcNum(id) + ' : ' + esc(srcById(id).title) + '">[' + srcNum(id) + ']</a>').join('') + '</p>';
}

// ---------- stockage local ----------
const KEY = 'eczema.v1';
const today = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const shiftDay = (iso, n) => { const [y, m, d] = iso.split('-').map(Number); return today(new Date(y, m - 1, d + n)); };
const fmtDay = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('fr-CA', { day: 'numeric', month: 'short' }); };
function load() {
  try { return { days: {}, quizBest: null, quizLast: null, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; }
  catch { return { days: {}, quizBest: null, quizLast: null }; }
}
let store = load();
function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); return true; } catch { return false; } }

const G = createGuides({
  $, main, icon, esc, srcLine, buzz, announce, today, save,
  iconPath: (n) => P[n] || '',
  getStore: () => store,
  sync: () => { store = load(); },
  route: () => parseHash(),
  flareBack: () => G.flareBack(),
  disclaimerBox: () => disclaimerBox(),
});

const S = createScience({ $, main, icon, esc, srcLine, buzz, announce, heroArt: () => heroArt(), disclaimerBox: () => disclaimerBox() });

// ---------- feuille du bas ----------
const sheet = $('#sheet');
let sheetOpener = null;
function openSheet(title, html, opener) {
  sheetOpener = opener || document.activeElement;
  $('#sheet-title').textContent = title;
  $('#sheet-body').innerHTML = html;
  if (!sheet.open) sheet.showModal();
}
function closeSheet() { if (sheet.open) sheet.close(); }
$('#sheet-close').innerHTML = icon('x');
$('#sheet-close').addEventListener('click', closeSheet);
sheet.addEventListener('click', (e) => { if (e.target === sheet) closeSheet(); });
sheet.addEventListener('close', () => { sheetOpener?.focus?.(); });
let dragY = null;
sheet.addEventListener('pointerdown', (e) => { if (e.target.closest('.sheet-grip, .sheet-head') && !e.target.closest('button')) { dragY = e.clientY; sheet.setPointerCapture?.(e.pointerId); } });
sheet.addEventListener('pointermove', (e) => { if (dragY !== null) { const dy = Math.max(0, e.clientY - dragY); sheet.style.transform = 'translateY(' + dy + 'px)'; } });
sheet.addEventListener('pointerup', (e) => { if (dragY === null) return; const dy = e.clientY - dragY; dragY = null; sheet.style.transform = ''; if (dy > 80) closeSheet(); });
sheet.addEventListener('pointercancel', () => { dragY = null; sheet.style.transform = ''; });
sheet.addEventListener('click', (e) => { if (e.target.closest('#sheet-body a')) closeSheet(); });
$('#about-btn').innerHTML = icon('info');

// ---------- blocs communs ----------
function disclaimerBox() {
  return '<div class="notice" role="note">' + icon('alert') + '<p><strong>Pas un avis médical.</strong> Cette appli est éducative. Les soins doux complètent le traitement d’un médecin, sans le remplacer. Si ton eczéma dure, s’étend ou s’infecte, consulte un médecin ou un dermatologue.</p></div>';
}
function heroArt() {
  return '<svg class="hero-art" viewBox="0 0 120 134" aria-hidden="true" focusable="false">' +
  '<circle cx="60" cy="58" r="48" fill="#fff8f3"/>' +
  '<g class="float"><svg x="8" y="2" width="104" height="104" viewBox="0 0 200 200">' + avatarArt('good') + '</svg></g>' +
  '<path d="M60 106c-9 0-15 6-15 13s6 12 15 12 15-5 15-12-6-13-15-13z" fill="#dfeee7" stroke="#2f6f68" stroke-width="3"/>' +
  '<path d="M60 128V112M60 120l-6-5M60 118l6-5" fill="none" stroke="#2f6f68" stroke-width="2.5" stroke-linecap="round"/></svg>';
}
function blockHtml(b) {
  if (b.type === 'steps') return '<ol class="steps">' + b.items.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ol>';
  if (b.type === 'list') return '<ul class="trig-list">' + b.items.map(([h, t, src]) => '<li><strong>' + esc(h) + '</strong><span>' + esc(t) + '</span>' + (Array.isArray(src) ? srcLine(src) : '') + '</li>').join('') + '</ul>';
  if (b.type === 'callout') return '<p class="callout">' + esc(b.text) + '</p>';
  if (b.type === 'link') return '<a class="btn secondary" href="' + b.href + '">' + esc(b.text) + ' ' + icon('external') + '</a>';
  if (b.type === 'breath') return '<div class="breath stack"><p>' + esc(b.text) + '</p><div class="breath-stage" aria-hidden="true"><span class="breath-circle" id="breath-circle"></span></div><p class="breath-msg" id="breath-msg" role="status">Prête quand tu l’es.</p><button type="button" class="btn secondary" id="breath-toggle">' + icon('wind') + ' Commencer la respiration</button></div>';
  return '<p>' + esc(b.text) + '</p>';
}
function sectionHtml(s, open) {
  return '<details class="sec" id="sec-' + s.id + '"' + (open ? ' open' : '') + '><summary><span class="ico tint-mint">' + icon(s.icon) + '</span><span>' + esc(s.title) + '</span>' + icon('chev', 'chev') + '</summary>' +
    '<div class="sec-body">' + s.blocks.map(blockHtml).join('') + srcLine(s.src) + '</div></details>';
}
function wordsHtml() {
  return '<section class="card stack"><h2>Mots à connaître</h2><div class="words">' + Object.entries(WORDS).map(([id, [w]]) => '<button type="button" class="word" data-word="' + id + '">' + esc(w) + '</button>').join('') + '</div></section>';
}
function consultHtml(page = false) {
  return '<section class="card stack consult" aria-labelledby="consult-title">' + (page ? '<h1' : '<h2') + ' id="consult-title" class="row">' + icon('stetho') + ' ' + CONSULT.title + (page ? '</h1>' : '</h2>') +
    '<h2 class="h3">Parle à un médecin si :</h2><ul class="list">' + CONSULT.doctor.map((x) => '<li>' + icon('check') + '<span>' + esc(x) + '</span></li>').join('') + '</ul>' +
    '<div class="urgent"><h2 class="row h3">' + icon('alert') + ' Consulte rapidement si :</h2><ul class="list">' + CONSULT.urgent.map((x) => '<li>' + icon('alert') + '<span>' + esc(x) + '</span></li>').join('') + '</ul><p>' + esc(CONSULT.urgentNote) + '</p><p class="urgent-911"><strong>' + esc(CONSULT.emergencyExample) + '</strong></p></div>' + G.helpHtml() +
    '<p class="callout">' + esc(CONSULT.treatment) + '</p>' + srcLine(CONSULT.src) + '</section>';
}
function otherAppCard() {
  return '<a class="card row prod-link" href="' + OTHER_APP + '"><span class="ico tint-peach">' + icon('droplet') + '</span><span class="t"><strong>Ma peau et son pH</strong><span class="d small muted">L’appli sœur : le pH de la peau et une routine douce pour le visage.</span></span>' + icon('external') + '</a>';
}

// ---------- routine ----------
const ROUTINE_PARTS = [['matin', 'Matin', 'sun'], ['soir', 'Soir', 'moon'], ['bain', 'Après le bain', 'wash']];
const routineIds = Object.values(ROUTINE).flat().filter((x) => !x.optional).map((x) => x.id);
function routineDay() {
  if (!store.routine || store.routine.day !== today()) store.routine = { day: today(), done: {} };
  if (!store.routine.done) store.routine.done = {};
  return store.routine.done;
}
function routineCount() { const d = routineDay(); return routineIds.filter((id) => d[id]).length; }
function routineStatus() { const n = routineCount(); return n === routineIds.length ? 'Bravo, ta routine du jour est complète !' : n + ' sur ' + routineIds.length + ' aujourd’hui'; }
function routineHtml(compact) {
  const d = routineDay();
  return ROUTINE_PARTS.map(([k, label, ic]) => '<section class="card stack" aria-labelledby="rt-' + k + '"><h2 id="rt-' + k + '" class="row">' + icon(ic) + ' ' + label + '</h2><ul class="checks">' +
    ROUTINE[k].map((x) => '<li class="check-item"><label class="check"><input type="checkbox" data-routine="' + x.id + '"' + (d[x.id] ? ' checked' : '') + '><span class="box" aria-hidden="true">' + icon('check') + '</span><span>' + esc(x.text) + (x.optional ? ' <span class="small muted">(facultatif)</span>' : '') + '</span></label></li>').join('') +
    '</ul></section>').join('') + (compact ? '' : '');
}

// ---------- vues ----------
function viewHome() {
  const n = routineCount();
  const best = store.quizBest;
  const logged = jLoggedToday();
  const cards = [
    ['#/comprendre/cycle', 'rotate', 'rose', 'Le cycle des démangeaisons', 'Pourquoi gratter aggrave tout'],
    ['#/comprendre/declencheurs', 'search', 'sand', 'Les déclencheurs', 'Savons, hiver, laine, stress…'],
    ['#/avoine', 'wash', 'sky', 'Bain d’avoine', 'La recette pas à pas, avec minuteur'],
    ['#/soulager/trempe', 'droplets', 'mint', 'Trempe et scelle', 'Hydrater dans les 3 minutes'],
    ['#/routine', 'list', 'peach', 'Ma routine du jour', 'Matin, soir et après le bain'],
    ['#/soulager/eviter', 'ban', 'rose', 'Naturel ne veut pas dire doux', 'Ce qu’il vaut mieux éviter'],
    ['#/consulter', 'stetho', 'lilac', 'Quand consulter', 'Les signes qui demandent un médecin'],
    ['#/sources', 'book', 'sand', 'Sources', 'D’où viennent les informations'],
  ];
  return '<div class="view" data-view="home">' +
    '<section class="hero" aria-labelledby="h-home"><div class="hero-grid"><div>' +
      '<span class="eyebrow">' + icon('leaf') + ' Pour les ados</span>' +
      '<h1 id="h-home">Des soins doux pour une peau qui démange</h1>' +
      '<p>Comprends ton eczéma, découvre des soins naturels et doux pour le soulager, et note tes journées pour repérer ce qui semble t’aider.</p>' +
    '</div>' + heroArt() + '</div>' +
    '<a class="btn" href="#/soulager">Voir les soins doux ' + icon('right') + '</a></section>' +
    '<div class="quick-entries">' + G.itchEntry() + G.flareEntry() + '</div>' +
    disclaimerBox() +
    '<div class="stats">' +
      '<a class="stat" href="#/routine"><span class="k">Routine d’aujourd’hui</span><span class="v">' + n + ' sur ' + routineIds.length + '</span>' +
        '<span class="meter" aria-hidden="true"><span style="transform:scaleX(' + (n / routineIds.length) + ')"></span></span><span class="small muted">Matin, soir et après le bain</span></a>' +
      '<a class="stat" href="#/suivi"><span class="k">Mon suivi</span><span class="v">' + (logged ? 'Journée notée' : 'À noter') + '</span><span class="small muted">' + pl(journalCount(), 'jour') + ' dans ton journal</span></a>' +
      '<a class="stat" href="#/quiz"><span class="k">Quiz</span><span class="v">' + (best === null || best === undefined ? 'Pas encore essayé' : 'Record : ' + quizRecord()) + '</span><span class="small muted">' + QUIZ.length + ' questions, avec explications</span></a>' +
    '</div>' +
    '<h2>Explorer</h2>' +
    S.entry() +
    '<div class="tiles">' + cards.map(([href, ic, tint, t, d]) => '<a class="tile" href="' + href + '"><span class="ico tint-' + tint + '">' + icon(ic) + '</span><strong>' + t + '</strong><span class="d">' + d + '</span></a>').join('') + '</div>' +
    otherAppCard() +
    '<p class="small muted row">' + icon('lock') + ' Aucun compte, aucun suivi en ligne. Ta routine et ton journal restent sur ce téléphone.</p>' +
  '</div>';
}

function viewUnderstand(openId) {
  return '<div class="view" data-view="understand">' +
    '<div class="page-head"><h1>Comprendre l’eczéma</h1><p>Touche une section pour l’ouvrir.</p></div>' +
    UNDERSTAND.map((s) => sectionHtml(s, s.id === openId)).join('') +
    wordsHtml() + consultHtml() + disclaimerBox() + '</div>';
}

function oatCard() {
  return '<a class="oat-card" href="#/avoine"><span class="oat-card-art">' + oatArt() + '</span><span class="t"><span class="small">Recette douce</span><strong>Bain d’avoine</strong><span class="small">Pas à pas, avec un minuteur de 10 ou 15 minutes</span></span>' + icon('right') + '</a>';
}
function viewSoothe(openId) {
  return '<div class="view" data-view="soothe">' +
    '<div class="page-head"><h1>Soulager en douceur</h1><p>Des soins simples et naturels. Touche une section pour l’ouvrir.</p></div>' +
    G.itchEntry().replace('href="#/antigrattage"', 'href="#/antigrattage/soulager"') +
    oatCard() +
    S.entry() +
    SOOTHE.map((s) => sectionHtml(s, s.id === openId)).join('') +
    '<details class="sec" id="sec-eviter"' + (openId === 'eviter' ? ' open' : '') + '><summary><span class="ico tint-rose">' + icon('ban') + '</span><span>Naturel ne veut pas dire doux</span>' + icon('chev', 'chev') + '</summary>' +
      '<div class="sec-body"><p>Certains remèdes « naturels » irritent une peau déjà fragile. Mieux vaut les éviter :</p><ul class="avoid-list">' +
      AVOID.map(([h, t, src]) => '<li><strong class="row">' + icon('ban') + ' ' + esc(h) + '</strong><span>' + esc(t) + '</span>' + srcLine(src) + '</li>').join('') + '</ul>' + S.link() + '</div></details>' +
    '<details class="sec" id="sec-test"' + (openId === 'test' ? ' open' : '') + '><summary><span class="ico tint-sand">' + icon('hand') + '</span><span>' + PATCH.title + '</span>' + icon('chev', 'chev') + '</summary>' +
      '<div class="sec-body"><ol class="steps">' + PATCH.steps.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ol>' + srcLine(PATCH.src) + '</div></details>' +
    '<a class="card row prod-link" href="#/routine"><span class="ico tint-peach">' + icon('list') + '</span><span class="t"><strong>Ma routine du jour</strong><span class="d small muted">Matin, soir et après le bain</span></span>' + icon('right') + '</a>' +
    consultHtml() + disclaimerBox() + '</div>';
}

// ---------- bain d'avoine ----------
function oatArt() {
  return '<svg viewBox="0 0 88 88" width="88" height="88" aria-hidden="true" focusable="false" class="oat-art">' +
    '<circle cx="44" cy="44" r="42" fill="var(--card)"/>' +
    '<path d="M47 43C48 29 54 19 64 12M43 43C35 31 29 26 21 24M45 43c-1-13 0-23 5-33" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/>' +
    '<ellipse cx="59" cy="18" rx="7" ry="3.5" transform="rotate(-40 59 18)" fill="#dfb96e"/>' +
    '<ellipse cx="53" cy="29" rx="7" ry="3.5" transform="rotate(-15 53 29)" fill="#e8cb8f"/>' +
    '<ellipse cx="29" cy="27" rx="7" ry="3.5" transform="rotate(35 29 27)" fill="#e8cb8f"/>' +
    '<ellipse cx="36" cy="35" rx="7" ry="3.5" transform="rotate(55 36 35)" fill="#dfb96e"/>' +
    '<ellipse cx="49" cy="16" rx="3.5" ry="7" transform="rotate(15 49 16)" fill="#dfb96e"/>' +
    '<path d="M14 50h60v6a16 16 0 0 1-16 16H30a16 16 0 0 1-16-16z" fill="var(--sky)" stroke="#3d6f8f" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M22 58c4-3 8 3 12 0s8 3 12 0 8 3 12 0 6 2 8 0" fill="none" stroke="#3d6f8f" stroke-width="2" stroke-linecap="round"/></svg>';
}
function oatDone() {
  if (!store.oat || store.oat.day !== today()) store.oat = { day: today(), done: [] };
  if (!Array.isArray(store.oat.done)) store.oat.done = [];
  return store.oat.done;
}
const oatTimer = { minutes: 10, remaining: 600000, end: 0, running: false, done: false };
function oatSetTimer(m = oatTimer.minutes) { oatTimer.minutes = m; oatTimer.remaining = m * 60000; oatTimer.running = false; oatTimer.done = false; }
function oatTime() {
  const ms = oatTimer.running ? Math.max(0, oatTimer.end - Date.now()) : oatTimer.remaining;
  const s = Math.ceil(ms / 1000);
  return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
}
function oatTimerMsg() {
  return oatTimer.done ? 'C’est l’heure de sortir du bain. Tamponne et hydrate dans les 3 minutes.' : oatTimer.running ? 'Profite du bain tiède. Fais attention, le fond est glissant.' : oatTimer.remaining < oatTimer.minutes * 60000 ? 'En pause. Touche Reprendre pour continuer.' : 'Choisis 10 ou 15 minutes, puis démarre le minuteur.';
}
function oatTimerHtml() {
  return '<div class="oat-timer stack"><strong class="small">Minuteur du bain</strong>' +
    '<div class="nat-jumps" role="group" aria-label="Durée du bain d’avoine">' + [10, 15].map((m) => '<button type="button" class="btn secondary" data-oat-min="' + m + '" aria-pressed="' + (oatTimer.minutes === m) + '">' + m + ' minutes</button>').join('') + '</div>' +
    '<div class="oat-time" id="oat-time" role="timer" aria-label="Temps restant">' + oatTime() + '</div>' +
    '<p class="small muted" id="oat-timer-msg">' + oatTimerMsg() + '</p>' +
    '<div class="nat-jumps"><button type="button" class="btn" id="oat-toggle" ' + (oatTimer.done ? 'disabled' : '') + '>' + icon(oatTimer.running ? 'pause' : 'play') + (oatTimer.running ? ' Pause' : oatTimer.remaining < oatTimer.minutes * 60000 && !oatTimer.done ? ' Reprendre' : ' Démarrer') + '</button>' +
    '<button type="button" class="btn secondary" id="oat-timer-reset">' + icon('rotate') + ' Remettre à zéro</button></div></div>';
}
function oatProgress() { const n = oatDone().length; return n === OAT.steps.length ? 'Bravo, toutes les étapes sont faites !' : n + ' étape' + (n > 1 ? 's' : '') + ' sur ' + OAT.steps.length; }
function viewOat() {
  const done = oatDone();
  return '<div class="view" data-view="oat">' +
    '<a class="back" href="#/soulager">' + icon('left') + ' Soulager</a>' +
    '<section class="oat-hero"><div class="stack" style="gap:8px"><h1>' + OAT.title + '</h1><p>' + esc(OAT.intro) + '</p></div>' + oatArt() + '</section>' +
    '<section class="card stack"><h2>Ce qu’il te faut</h2><ul class="list">' + OAT.ingredients.map((x) => '<li>' + icon('leaf') + '<span>' + esc(x) + '</span></li>').join('') + '</ul>' +
      '<div class="callout"><strong>Sécurité</strong><ul>' + OAT.safety.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul></div></section>' +
    '<section class="card stack"><div class="row between"><h2>Les étapes</h2><span class="small muted" id="oat-progress">' + oatProgress() + '</span></div>' +
      '<span class="meter" aria-hidden="true"><span id="oat-meter" style="transform:scaleX(' + (done.length / OAT.steps.length) + ')"></span></span>' +
      '<ol class="oat-steps">' + OAT.steps.map((s, i) => '<li class="oat-step"><label class="check"><input type="checkbox" data-oat="' + i + '"' + (done.includes(i) ? ' checked' : '') + '><span class="box" aria-hidden="true">' + icon('check') + '</span><span><strong>' + (i + 1) + '. ' + esc(s.title) + '</strong><span class="oat-text">' + esc(s.text) + '</span></span></label>' + (s.timer ? oatTimerHtml() : '') + '</li>').join('') + '</ol>' +
      '<button type="button" class="btn secondary" id="oat-reset">' + icon('rotate') + ' Décocher les étapes</button>' + srcLine(OAT.src) + '</section>' +
    disclaimerBox() + '</div>';
}
function refreshOatTimer(focus) {
  const box = $('.oat-timer');
  if (box) box.outerHTML = oatTimerHtml();
  if (focus) $(focus)?.focus({ preventScroll: true });
}
setInterval(() => {
  if (!oatTimer.running) return;
  if (Date.now() >= oatTimer.end) {
    oatTimer.running = false; oatTimer.remaining = 0; oatTimer.done = true;
    buzz([10, 50, 10]);
    announce('Le minuteur est terminé. Sors du bain, tamponne et hydrate dans les 3 minutes.');
    const hadFocus = document.activeElement?.id === 'oat-toggle';
    refreshOatTimer(hadFocus ? '#oat-timer-reset' : null);
    return;
  }
  const el = $('#oat-time');
  if (el) el.textContent = oatTime();
}, 250);

// ---------- respiration ----------
let breath = { timer: 0, step: 0 };
const BREATH = [];
for (let i = 0; i < 5; i++) BREATH.push(['in', 5], ['out', 5]);
function stopBreath() { clearTimeout(breath.timer); breath.timer = 0; }
function breathStep() {
  const c = $('#breath-circle'), m = $('#breath-msg'), b = $('#breath-toggle');
  if (!c || breath.step >= BREATH.length) {
    stopBreath();
    if (m) m.textContent = 'Terminé. Comment te sens-tu ?';
    if (c) c.className = 'breath-circle';
    if (b) b.innerHTML = icon('wind') + ' Recommencer la respiration';
    return;
  }
  const [kind, secs] = BREATH[breath.step];
  const n = Math.floor(breath.step / 2) + 1;
  c.className = 'breath-circle ' + (kind === 'in' ? 'grow' : 'shrink');
  c.style.transitionDuration = reduceMotion() ? '0s' : secs + 's';
  m.textContent = (kind === 'in' ? 'Inspire…' : 'Expire…') + ' (' + n + ' sur 5)';
  breath.step++;
  breath.timer = setTimeout(breathStep, secs * 1000);
}

// ---------- Mon suivi : journal ----------
let journalRange = 14;
function journal() { if (!store.journal || typeof store.journal !== 'object') store.journal = {}; return store.journal; }
function journalEntry(t = today()) {
  const j = journal();
  if (!j[t]) j[t] = { trig: [], did: [] };
  if (!Array.isArray(j[t].trig)) j[t].trig = [];
  if (!Array.isArray(j[t].did)) j[t].did = [];
  return j[t];
}
const jLogged = (e) => e && J_METRICS.some(([k]) => Number.isInteger(e[k]));
const jScore = (e) => J_METRICS.reduce((a, [k]) => a + (Number.isInteger(e[k]) ? e[k] : 0), 0);
function journalCount() { return Object.values(journal()).filter(jLogged).length; }
function jLoggedToday() { return jLogged(journal()[today()]); }
function journalDays(n) { const out = []; for (let i = n - 1; i >= 0; i--) out.push(shiftDay(today(), -i)); return out; }
const levelLabel = (k, v) => k === 'z' ? J_SLEEP[v] : ((v === 0 && J_NONE[k]) || J_LEVELS[v]);

function journalChartHtml() {
  const j = journal();
  const days = journalDays(journalRange);
  const W = 340, H = 170, L = 22, B = 26, T = 8;
  const iw = W - L - 6, ih = H - T - B;
  const colors = { d: '#b8485a', r: '#c27a2c', s: '#2f6f9f', z: '#6d5aa8' };
  const x = (i) => L + (days.length === 1 ? 0 : (i * iw) / (days.length - 1));
  const y = (v) => T + ih - (v / 3) * ih;
  let svg = '<svg class="jchart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Graphique du journal sur ' + journalRange + ' jours, de 0 (aucun) à 3 (beaucoup). Le détail est dans le tableau juste en dessous.">';
  for (let v = 0; v <= 3; v++) svg += '<line x1="' + L + '" x2="' + (W - 6) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="#e8dbcf"/><text x="' + (L - 6) + '" y="' + (y(v) + 4) + '" text-anchor="end" font-size="11" fill="#5b514a">' + v + '</text>';
  for (const [k] of J_METRICS) {
    let seg = [];
    const flush = () => { if (seg.length > 1) svg += '<polyline points="' + seg.join(' ') + '" fill="none" stroke="' + colors[k] + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>'; seg = []; };
    days.forEach((d, i) => {
      const e = j[d];
      if (e && Number.isInteger(e[k])) { seg.push(x(i).toFixed(1) + ',' + y(e[k]).toFixed(1)); svg += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(e[k]).toFixed(1) + '" r="3" fill="' + colors[k] + '"/>'; }
      else flush();
    });
    flush();
  }
  const marks = journalRange === 14 ? [0, 7, 13] : [0, 10, 20, 29];
  for (const i of marks) svg += '<text x="' + x(i).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="' + (i === 0 ? 'start' : i === days.length - 1 ? 'end' : 'middle') + '" font-size="11" fill="#5b514a">' + fmtDay(days[i]) + '</text>';
  svg += '</svg>';
  const rows = days.filter((d) => jLogged(j[d])).map((d) => '<tr><th scope="row">' + fmtDay(d) + '</th>' + J_METRICS.map(([k]) => '<td>' + (Number.isInteger(j[d][k]) ? esc(levelLabel(k, j[d][k])) : '–') + '</td>').join('') + '</tr>').join('');
  return svg + '<ul class="legend">' + J_METRICS.map(([k, name]) => '<li><span class="swatch" style="background:' + colors[k] + '"></span>' + name + '</li>').join('') + '</ul>' +
    (rows ? '<details class="jtable"><summary>Voir le tableau</summary><div class="cmp-wrap" role="region" aria-label="Tableau du journal" tabindex="0"><table class="cmp"><thead><tr><th scope="col">Jour</th>' + J_METRICS.map(([, n]) => '<th scope="col">' + n + '</th>').join('') + '</tr></thead><tbody>' + rows + '</tbody></table></div></details>' : '<p class="small muted">Pas encore de note sur cette période. Ton graphique se remplira au fil des jours.</p>');
}

function journalHelpHtml() {
  const j = journal();
  const logged = Object.keys(j).filter((d) => jLogged(j[d]));
  const intro = '<p class="small muted">Ce que tu notes ici montre seulement ce qui <strong>semble</strong> aller avec une peau plus calme ou plus irritée. Ce n’est pas une preuve : beaucoup de choses changent d’un jour à l’autre.</p>';
  if (logged.length < 4) return intro + '<p>Note ta peau pendant au moins 4 jours pour voir apparaître des pistes.</p>';
  const lines = [];
  const groups = [['Déclencheurs', 'trig', J_TRIGGERS, true], ['Ce que j’ai fait', 'did', J_DID, false]];
  for (const [title, field, list, isTrig] of groups) {
    const part = [];
    for (const [id, label] of list) {
      const withT = logged.filter((d) => (j[d][field] || []).includes(id));
      const without = logged.filter((d) => !(j[d][field] || []).includes(id));
      if (withT.length < 2 || without.length < 2) continue;
      const avg = (arr) => arr.reduce((a, d) => a + jScore(j[d]), 0) / arr.length;
      const diff = avg(withT) - avg(without);
      const txt = diff >= 0.75 ? 'ta peau semble plus irritée' : diff <= -0.75 ? 'ta peau semble plus calme' : 'pas de différence nette';
      part.push('<li><strong>' + esc(label) + '</strong> : ' + txt + ' <span class="small muted">(' + pl(withT.length, 'jour') + ' avec, ' + without.length + ' sans)</span></li>');
    }
    if (part.length) lines.push('<h3>' + title + '</h3><ul class="help-list">' + part.join('') + '</ul>');
  }
  return intro + (lines.length ? lines.join('') : '<p>Pas encore assez de jours avec et sans un même élément pour comparer. Continue à noter, sans pression.</p>');
}

function chipGroup(legend, field, list, e) {
  return '<fieldset class="jrow"><legend>' + legend + ' <span class="small muted">(facultatif)</span></legend><div class="chips">' +
    list.map(([id, label]) => '<button type="button" class="chip" data-jchip="' + field + '" data-jid="' + id + '" aria-pressed="' + e[field].includes(id) + '">' + esc(label) + '</button>').join('') + '</div></fieldset>';
}
function viewJournal() {
  const e = journalEntry();
  const n = journalCount();
  const hasData = n > 0 || G.total() > 0;
  return '<div class="view" data-view="journal">' +
    '<div class="page-head"><h1>Mon suivi</h1><p>Note ta journée en quelques touchers : un toucher par ligne.</p></div>' + G.resumeCard() + G.flareEntry() +
    '<section class="card stack" aria-labelledby="j-today"><h2 id="j-today">Aujourd’hui, ' + fmtDay(today()) + '</h2>' +
      J_METRICS.map(([k, name]) => '<fieldset class="jrow"><legend>' + name + '</legend><div class="jlevels" role="group">' +
        [0, 1, 2, 3].map((v) => '<button type="button" class="jlevel" data-jk="' + k + '" data-jv="' + v + '" aria-pressed="' + (e[k] === v) + '"><span class="jdot" aria-hidden="true" data-l="' + v + '"></span>' + esc(levelLabel(k, v)) + '</button>').join('') +
      '</div></fieldset>').join('') +
      chipGroup('Déclencheurs possibles', 'trig', J_TRIGGERS, e) +
      chipGroup('Ce que j’ai fait', 'did', J_DID, e) +
      '<p class="small muted" id="j-status" role="status">' + (jLogged(e) ? 'Note du jour gardée sur ce téléphone.' : 'Touche un niveau pour chaque ligne.') + '</p>' +
    '</section>' +
    '<section class="card stack" aria-labelledby="j-chart-title"><div class="row between"><h2 id="j-chart-title">Mes derniers jours</h2>' +
      '<div class="seg small-seg" role="group" aria-label="Période du graphique"><button type="button" data-jrange="14" aria-pressed="' + (journalRange === 14) + '">14 jours</button><button type="button" data-jrange="30" aria-pressed="' + (journalRange === 30) + '">30 jours</button></div></div>' +
      '<div id="j-chart">' + journalChartHtml() + '</div></section>' +
    G.journalCard() +
    '<section class="card stack" aria-labelledby="j-help-title"><h2 id="j-help-title">Ce qui semble aider ou irriter</h2><div id="j-help">' + journalHelpHtml() + '</div></section>' +
    '<section class="card stack"><h2>Mes données du journal</h2>' +
      '<p class="small muted row">' + icon('lock') + ' Ton journal et ton compteur anti-grattage restent seulement sur ce téléphone. Rien n’est envoyé. ' + pl(n, 'jour') + ' noté' + (n > 1 ? 's' : '') + '.</p>' +
      '<div class="row"><button type="button" class="btn secondary" id="j-export"' + (hasData ? '' : ' disabled') + '>' + icon('download') + ' Exporter mon journal</button>' +
      '<button type="button" class="btn secondary" id="j-erase"' + (hasData ? '' : ' disabled') + '>' + icon('trash') + ' Effacer mon journal</button></div>' +
      '<div id="j-erase-confirm" hidden class="stack"><p>Effacer tout ton journal et ton compteur anti-grattage ? C’est définitif. Ta routine n’est pas touchée.</p><div class="row"><button type="button" class="btn" id="j-erase-yes">Oui, effacer</button><button type="button" class="btn secondary" id="j-erase-no">Annuler</button></div></div>' +
    '</section>' +
    '<a class="card row prod-link" href="#/routine"><span class="ico tint-peach">' + icon('list') + '</span><span class="t"><strong>Ma routine du jour</strong><span class="d small muted">' + esc(routineStatus()) + '</span></span>' + icon('right') + '</a>' +
    disclaimerBox() + '</div>';
}
function refreshJournal(keepFocus) {
  const n = journalCount() > 0 || G.total() > 0;
  for (const id of ['#j-export', '#j-erase']) { const btn = $(id); if (btn) btn.disabled = !n; }
  const chart = $('#j-chart'); if (chart) chart.innerHTML = journalChartHtml();
  const help = $('#j-help'); if (help) help.innerHTML = journalHelpHtml();
  if (keepFocus) $(keepFocus)?.focus({ preventScroll: true });
}
function exportJournal() {
  const j = journal();
  const days = Object.keys(j).filter((d) => jLogged(j[d])).sort();
  if (!days.length && !G.total()) return;
  const data = { appli: 'Peau & Eczéma · soins doux', journal: Object.fromEntries(days.map((d) => [d, j[d]])), antiGrattage: G.exportData() };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'journal-eczema.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  announce('Journal exporté.');
}

function viewRoutine() {
  return '<div class="view" data-view="routine">' +
    '<a class="back" href="#/suivi">' + icon('left') + ' Mon suivi</a>' +
    '<div class="page-head"><h1>Ma routine du jour</h1><p id="routine-status" role="status">' + esc(routineStatus()) + '</p></div>' +
    routineHtml() +
    '<p class="small muted">Les cases repartent à zéro chaque jour, à minuit.</p>' +
    srcLine(['aad-home', 'nea-wet', 'aad-winter']) + disclaimerBox() + '</div>';
}

// ---------- quiz ----------
let quiz = null;
const quizRecord = () => store.quizBest + '/' + (store.quizTotal || 13);
function viewQuiz() {
  if (!quiz) return '<div class="view" data-view="quiz"><div class="page-head"><h1>Quiz</h1><p>' + QUIZ.length + ' questions pour vérifier ce que tu as compris.</p></div>' +
    '<section class="card stack center"><span class="big-ico">' + icon('quiz') + '</span>' +
    (store.quizBest !== null && store.quizBest !== undefined ? '<p>Ton record : <strong>' + quizRecord() + '</strong></p>' : '<p>Pas encore essayé.</p>') +
    (Number.isInteger(store.quizLegacyBest) ? '<p class="small muted">Ancien record : ' + store.quizLegacyBest + '/' + (store.quizLegacyTotal || 13) + '</p>' : '') +
    '<button type="button" class="btn" id="q-start">' + icon('play') + ' Commencer le quiz</button></section>' + disclaimerBox() + '</div>';
  if (quiz.i >= QUIZ.length) {
    const s = quiz.score;
    return '<div class="view" data-view="quiz"><div class="page-head"><h1>Résultat</h1></div><section class="card stack center"><p class="score-big">' + s + '/' + QUIZ.length + '</p>' +
      '<p>' + (s === QUIZ.length ? 'Bravo, tout est bon !' : s >= QUIZ.length * 0.7 ? 'Très bien ! Relis les explications pour les questions manquées.' : 'Bon début ! Retourne voir Comprendre et Soulager, puis réessaie.') + '</p>' +
      '<button type="button" class="btn" id="q-restart">' + icon('rotate') + ' Refaire le quiz</button></section></div>';
  }
  const q = QUIZ[quiz.i];
  const answered = quiz.picked !== null;
  return '<div class="view" data-view="quiz"><div class="q-top row between"><h1>Quiz</h1><span class="pill">Question ' + (quiz.i + 1) + ' sur ' + QUIZ.length + '</span></div>' +
    '<span class="meter" aria-hidden="true"><span style="transform:scaleX(' + (quiz.i / QUIZ.length) + ')"></span></span>' +
    '<section class="card stack"><h2 id="q-title" tabindex="-1">' + esc(q.q) + '</h2><div class="answers">' +
    q.a.map((a, k) => '<button type="button" class="answer' + (answered ? (k === q.c ? ' correct' : k === quiz.picked ? ' wrong' : '') : '') + '" data-answer="' + k + '"' + (answered ? ' disabled' : '') + '>' + esc(a) + (answered && k === q.c ? '<span class="sr-only"> (bonne réponse)</span>' : answered && k === quiz.picked ? '<span class="sr-only"> (ta réponse, incorrecte)</span>' : '') + '</button>').join('') +
    '</div>' + (answered ? '<div class="explain" role="status"><strong>' + (quiz.picked === q.c ? 'Bonne réponse !' : 'Pas tout à fait.') + '</strong> ' + esc(q.why) + srcLine(q.src) + '</div><button type="button" class="btn" id="q-next">' + (quiz.i + 1 === QUIZ.length ? 'Voir mon résultat' : 'Question suivante') + ' ' + icon('right') + '</button>' : '') +
    '</section></div>';
}

function usedBy(id) {
  const out = [];
  const scan = (arr, page) => arr.forEach((s) => { if ((s.src || []).includes(id)) out.push(page + ' : ' + s.title); });
  scan(UNDERSTAND, 'Comprendre'); scan(SOOTHE, 'Soulager');
  AVOID.forEach(([h, , src]) => { if (src.includes(id)) out.push('Soulager : ' + h); });
  if (OAT.src.includes(id)) out.push('Bain d’avoine');
  if (PATCH.src.includes(id)) out.push('Soulager : ' + PATCH.title);
  if (CONSULT.src.includes(id)) out.push(CONSULT.title);
  scan(SCIENCE.items, SCIENCE.ui.title);
  if (ANTI.src.includes(id) || ANTI.steps.some((x) => x.src.includes(id))) out.push('Ça pique ?');
  if (FLARE.steps.some((x) => x.src.includes(id))) out.push('Plan de poussée');
  if (Object.values(WORD_SRC).some((x) => x.src.includes(id))) out.push('Comprendre : mots à connaître');
  UNDERSTAND.forEach((sec) => sec.blocks.forEach((bl) => (bl.items || []).forEach((it) => { if (Array.isArray(it) && Array.isArray(it[2]) && it[2].includes(id)) out.push('Comprendre : ' + sec.title); })));
  QUIZ.forEach((q, i) => { if ((q.src || []).includes(id)) out.push('Quiz : question ' + (i + 1)); });
  return [...new Set(out)];
}
function viewSources() {
  return '<div class="view" data-view="sources">' + navBackHtml(['#/', 'Accueil']) +
    '<div class="page-head"><h1>Sources</h1><p>Les informations de cette appli viennent de ces sources. Les liens ouvrent le site d’origine.</p></div>' +
    '<ol class="src-list">' + SOURCES.map((s, i) => { const u = usedBy(s.id); return '<li class="src-item" id="src-' + s.id + '"><span class="src-num">' + (i + 1) + '</span><div><a href="' + s.url + '" target="_blank" rel="noopener noreferrer">' + esc(s.title) + ' ' + icon('external') + '</a><p class="small muted">' + esc(s.org) + ' · ' + esc(s.year) + (s.note ? ' · ' + esc(s.note) : '') + '</p>' + (u.length ? '<p class="small used">Utilisée dans : ' + esc(u.join(' ; ')) + '</p>' : '') + '</div></li>'; }).join('') + '</ol></div>';
}
function viewAbout() {
  return '<div class="view" data-view="about"><a class="back" href="#/">' + icon('left') + ' Accueil</a>' +
    '<div class="page-head"><h1>À propos</h1><p>Peau & Eczéma · soins doux, version ' + VERSION + '</p></div>' +
    disclaimerBox() +
    '<section class="card stack"><h2>Confidentialité</h2><p>Aucun compte, aucun témoin de suivi, aucune publicité. Ta routine, ton journal, ton compteur anti-grattage et tes scores restent dans ce navigateur, sur cet appareil.</p></section>' +
    '<section class="card stack"><h2>Installer l’appli</h2><p>Sur Android (Chrome) : menu ⋮ puis « Installer l’application » ou « Ajouter à l’écran d’accueil ». Sur iPhone (Safari) : bouton Partager puis « Sur l’écran d’accueil ». Après la première visite, l’appli fonctionne hors ligne.</p></section>' +
    otherAppCard() +
    '<section class="card stack"><h2>Mes données</h2><button type="button" class="btn secondary" id="reset-data">' + icon('trash') + ' Effacer toutes mes données</button>' +
    '<div id="reset-confirm" hidden class="stack"><p>Effacer ta routine, ton journal, ton compteur anti-grattage et tes scores ? C’est définitif.</p><div class="row"><button type="button" class="btn" id="reset-yes">Oui, effacer</button><button type="button" class="btn secondary" id="reset-no">Annuler</button></div></div></section>' +
    '<p class="small muted"><a class="action-link" href="#/sources">Voir les sources</a></p></div>';
}
function viewConsult() {
  return '<div class="view" data-view="consult"><a class="back" href="#/">' + icon('left') + ' Accueil</a>' + consultHtml(true) + disclaimerBox() + '</div>';
}

// ---------- routeur ----------
const TABS = [
  ['#/', 'home', 'Accueil', 'Accueil', ['home', 'about', 'sources', 'consult']],
  ['#/comprendre', 'book', 'Comprendre', 'Comprendre', ['understand']],
  ['#/soulager', 'leaf', 'Soulager', 'Soulager', ['soothe', 'oat', 'antigrattage', 'poussee', 'science']],
  ['#/suivi', 'notebook', 'Suivi', 'Mon suivi', ['journal', 'routine']],
  ['#/quiz', 'quiz', 'Quiz', 'Quiz', ['quiz']],
];
function parseHash() { const h = location.hash.replace(/^#\/?/, ''); const [a, b] = h.split('/'); return { a: a || '', b: b || '' }; }
let lastView = '';
let previousRoute = '';
let renderedDay = '';
// ---------- pile de navigation : chaque entrée de l’historique garde son parcours ----------
let nav = { stack: [], depth: 0 };
let navReady = false;
let navMode = 'initial';
let navRestore = null;
const NAV_STORE = 'eczema.navigation';
let navViews = {};
try { navViews = JSON.parse(sessionStorage.getItem(NAV_STORE) || '{}') || {}; } catch { navViews = {}; }
const normalizeRoute = (h = location.hash) => (!h || h === '#' || h === '#/' || h === '#main') ? '#/' : h;
const routeType = (h) => normalizeRoute(h).replace(/^#\/?/, '').split('/')[0];
const navCurrent = () => nav.stack[nav.stack.length - 1];

function writeNav() {
  try {
    const state = history.state && typeof history.state === 'object' ? history.state : {};
    history.replaceState({ ...state, eczemaNav: nav }, '');
  } catch {}
}
function persistNav() {
  try {
    const keys = Object.keys(navViews);
    if (keys.length > 80) keys.slice(0, keys.length - 80).forEach((k) => { delete navViews[k]; });
    sessionStorage.setItem(NAV_STORE, JSON.stringify(navViews));
  } catch {}
}
function rememberNav(persist = false) {
  const cur = navCurrent();
  const shown = main.firstElementChild;
  if (!cur || !shown || shown.dataset.navEntry !== cur.id || normalizeRoute() !== cur.route) return;
  navViews[cur.id] = {
    y: window.scrollY,
    open: [...main.querySelectorAll('details[id]')].filter((d) => d.open).map((d) => d.id),
    science: routeType(cur.route) === 'science' ? S.snapshot() : undefined,
  };
  if (persist) persistNav();
}
function syncNav() {
  const route = normalizeRoute();
  const saved = history.state?.eczemaNav;
  const prev = navCurrent();
  if (saved && Array.isArray(saved.stack) && saved.stack[saved.stack.length - 1]?.route === route) {
    if (!navReady) navMode = 'initial';
    else if (saved.stack[saved.stack.length - 1].id === prev?.id) navMode = 'same';
    else navMode = saved.depth < nav.depth ? 'back' : 'forward';
    nav = saved;
  } else {
    const entry = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), route };
    if (!navReady) { nav = { stack: [entry], depth: 0 }; navMode = 'initial'; }
    else { nav = { stack: [...nav.stack, entry].slice(-50), depth: nav.depth + 1 }; navMode = 'new'; }
    writeNav();
  }
  navReady = true;
  return prev;
}

const NAV_LABELS = {
  '': 'Accueil', comprendre: 'Comprendre', soulager: 'Soulager', avoine: 'Bain d’avoine',
  suivi: 'Mon suivi', routine: 'Ma routine du jour', quiz: 'Quiz', sources: 'Sources',
  apropos: 'À propos', antigrattage: 'Ça pique ?', poussee: 'Plan de poussée',
  science: 'Traitements naturels', consulter: 'Quand consulter',
};
function navOrigin(fallback) {
  const type = routeType(navCurrent()?.route || location.hash);
  for (let i = nav.stack.length - 2; i >= 0; i--) {
    const route = nav.stack[i].route;
    if (routeType(route) === type) continue;
    return { route, label: NAV_LABELS[routeType(route)] || 'Accueil', delta: i - (nav.stack.length - 1) };
  }
  return { route: fallback[0], label: fallback[1], delta: 0 };
}
const navBackHtml = (fallback) => {
  const o = navOrigin(fallback);
  return '<a class="back" data-nav-back="' + o.delta + '" href="' + esc(o.route) + '">' + icon('left') + ' ' + esc(o.label) + '</a>';
};

// Les vues redessinées sur place (quiz, guides) gardent l’identifiant de leur entrée.
new MutationObserver(() => {
  const shown = main.firstElementChild;
  const cur = navCurrent();
  if (shown && cur && !shown.dataset.navEntry && normalizeRoute() === cur.route) shown.dataset.navEntry = cur.id;
}).observe(main, { childList: true });
window.addEventListener('scroll', () => rememberNav(false), { passive: true });
document.addEventListener('click', (e) => {
  const link = e.target.closest?.('a[href^="#"]');
  if (link) rememberNav(true);
}, true);
window.addEventListener('pagehide', () => { rememberNav(true); persistNav(); });
document.addEventListener('click', (e) => {
  const link = e.target.closest?.('a.back[data-nav-back]');
  if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const delta = Number(link.dataset.navBack);
  if (delta < 0) {
    e.preventDefault();
    rememberNav(true);
    history.go(delta);
  }
});

function render() {
  const navPrevious = syncNav();
  const navEntry = navCurrent();
  const savedNavView = navViews[navEntry.id];
  navRestore = null;
  if (navMode !== 'same') persistNav();
  const { a: page } = parseHash();
  if (page === 'science' && savedNavView?.science && navMode !== 'new') S.restore(savedNavView.science);
  if (savedNavView && ((navMode === 'back' && (routeType(navPrevious?.route || '') === 'sources' || page === 'science')) || (navMode === 'initial' && page === 'science'))) {
    navRestore = savedNavView;
  }
  renderedDay = today();
  stopBreath();
  store = load();
  const { a, b } = parseHash();
  G.beforeRender(a, b, previousRoute);
  let html = '';
  let view = 'home';
  let title = 'Peau & Eczéma';
  if (a === 'comprendre') { html = viewUnderstand(UNDERSTAND.some((s) => s.id === b) ? b : null); view = 'understand'; title = 'Comprendre'; }
  else if (a === 'soulager') { html = viewSoothe(b || null); view = 'soothe'; title = 'Soulager'; }
  else if (a === 'avoine') { html = viewOat(); view = 'oat'; title = 'Bain d’avoine'; }
  else if (a === 'suivi') { html = viewJournal(); view = 'journal'; title = 'Mon suivi'; }
  else if (a === 'routine') { html = viewRoutine(); view = 'routine'; title = 'Ma routine du jour'; }
  else if (a === 'quiz') { html = viewQuiz(); view = 'quiz'; title = 'Quiz'; }
  else if (a === 'sources') { html = viewSources(); view = 'sources'; title = 'Sources'; }
  else if (a === 'apropos') { html = viewAbout(); view = 'about'; title = 'À propos'; }
  else if (a === 'antigrattage') { html = G.viewAnti(); view = 'antigrattage'; title = 'Ça pique ?'; }
  else if (a === 'poussee') { html = G.viewFlare(); view = 'poussee'; title = 'Plan de poussée'; }
  else if (a === 'science') { html = S.view(b, navBackHtml(['#/soulager', 'Soulager']), navMode); view = 'science'; title = SCIENCE.ui.title; }
  else if (a === 'consulter') { html = viewConsult(); view = 'consult'; title = 'Quand consulter'; }
  else { html = viewHome(); }
  const restore = navRestore;
  const restoreView = () => {
    if (!restore || !navCurrent() || navCurrent().id !== navEntry.id) return;
    const shown = main.querySelector('.view');
    if (!shown || shown.dataset.navEntry !== navEntry.id) return;
    main.querySelectorAll('details[id]').forEach((d) => { d.open = restore.open.includes(d.id); });
    window.scrollTo(0, restore.y);
  };
  const swap = () => {
    main.innerHTML = html;
    if (main.firstElementChild) main.firstElementChild.dataset.navEntry = navEntry.id;
    if (restore) restoreView();
  };
  if (lastView && lastView !== view + b && document.startViewTransition && !reduceMotion()) { const vt = document.startViewTransition(swap); vt.ready.catch(() => {}); vt.finished.catch(() => {}); }
  else swap();
  lastView = view + b;
  previousRoute = a + '/' + b;
  document.title = view === 'home' ? 'Peau & Eczéma · soins doux' : title + ' · Peau & Eczéma';
  $('#tabs').innerHTML = TABS.map(([href, ic, label, name, group]) => '<a class="tab" href="' + href + '" aria-label="' + esc(name) + '"' + (group.includes(view) ? ' aria-current="page"' : '') + '>' + icon(ic) + '<span>' + label + '</span></a>').join('');
  fitTabs();
  if (restore) requestAnimationFrame(() => restoreView());
  else if ((view === 'understand' || view === 'soothe') && b) requestAnimationFrame(() => $('#sec-' + b)?.scrollIntoView({ block: 'start', behavior: 'instant' }));
  else if (view === 'sources' && b) requestAnimationFrame(() => $('#src-' + b)?.scrollIntoView({ block: 'start', behavior: 'instant' }));
  else window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);

function fitTabs() {
  const nav = $('#tabs');
  nav.classList.remove('compact');
  const tooBig = [...nav.querySelectorAll('.tab span')].some((s) => {
    if (s.scrollWidth > s.clientWidth + 1) return true;
    return s.textContent.split(/\s+/).some((w) => {
      const rg = document.createRange();
      const i = s.textContent.indexOf(w);
      rg.setStart(s.firstChild, i); rg.setEnd(s.firstChild, i + w.length);
      return rg.getBoundingClientRect().width > s.parentElement.clientWidth + 1;
    });
  });
  nav.classList.toggle('compact', tooBig);
  const h = Math.ceil(nav.getBoundingClientRect().height);
  if (h) document.body.style.paddingBottom = 'calc(' + h + 'px + 16px)';
}
window.addEventListener('resize', fitTabs);
document.fonts?.ready.then(fitTabs);
if (window.ResizeObserver) new ResizeObserver(() => { if (!fitTabs.busy) { fitTabs.busy = true; fitTabs(); fitTabs.busy = false; } }).observe(document.documentElement);
new MutationObserver(fitTabs).observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'class'] });
new MutationObserver(fitTabs).observe(document.head, { childList: true, subtree: true, characterData: true });

// ---------- interactions ----------
main.addEventListener('click', (e) => {
  const t = e.target.closest('button, a');
  if (!t) return;
  if (G.click(t)) return;
  if (S.click(t)) return;
  if (t.dataset.word) {
    const [w, d] = WORDS[t.dataset.word];
    const info = WORD_SRC[t.dataset.word];
    buzz();
    openSheet(w, '<p>' + esc(d) + '</p>' + (info ? srcLine(info.src) + '<a class="btn secondary" data-close-sheet href="' + info.href + '">' + esc(info.section) + ' ' + icon('right') + '</a>' : ''), t);
    return;
  }
  if (t.dataset.oatMin) { oatSetTimer(Number(t.dataset.oatMin)); buzz(); refreshOatTimer('[data-oat-min="' + t.dataset.oatMin + '"]'); return; }
  if (t.id === 'oat-toggle') {
    if (oatTimer.running) { oatTimer.remaining = Math.max(0, oatTimer.end - Date.now()); oatTimer.running = false; }
    else if (!oatTimer.done) { oatTimer.end = Date.now() + oatTimer.remaining; oatTimer.running = true; }
    buzz(); refreshOatTimer('#oat-toggle'); return;
  }
  if (t.id === 'oat-timer-reset') { oatSetTimer(); buzz(); refreshOatTimer('#oat-timer-reset'); return; }
  if (t.id === 'oat-reset') { store.oat = { day: today(), done: [] }; save(); buzz(); main.innerHTML = viewOat(); announce('Étapes décochées.'); $('#oat-reset')?.focus({ preventScroll: true }); return; }
  if (t.id === 'breath-toggle') {
    buzz();
    if (breath.timer) { stopBreath(); $('#breath-msg').textContent = 'Pause. Reprends quand tu veux.'; t.innerHTML = icon('wind') + ' Recommencer la respiration'; }
    else { breath.step = 0; breathStep(); t.innerHTML = icon('pause') + ' Arrêter'; }
    return;
  }
  if (t.dataset.jk) {
    const e2 = journalEntry();
    e2[t.dataset.jk] = Number(t.dataset.jv);
    save(); buzz();
    main.querySelectorAll('[data-jk="' + t.dataset.jk + '"]').forEach((b) => b.setAttribute('aria-pressed', String(b === t)));
    $('#j-status').textContent = 'Note du jour gardée sur ce téléphone.';
    refreshJournal('[data-jk="' + t.dataset.jk + '"][data-jv="' + t.dataset.jv + '"]');
    return;
  }
  if (t.dataset.jchip) {
    const e2 = journalEntry();
    const arr = e2[t.dataset.jchip];
    const i = arr.indexOf(t.dataset.jid);
    if (i >= 0) arr.splice(i, 1); else arr.push(t.dataset.jid);
    save(); buzz();
    t.setAttribute('aria-pressed', String(i < 0));
    refreshJournal('[data-jchip="' + t.dataset.jchip + '"][data-jid="' + t.dataset.jid + '"]');
    return;
  }
  if (t.dataset.jrange) { journalRange = Number(t.dataset.jrange); buzz(); main.querySelectorAll('[data-jrange]').forEach((b) => b.setAttribute('aria-pressed', String(b === t))); refreshJournal('[data-jrange="' + journalRange + '"]'); return; }
  if (t.id === 'j-export') { exportJournal(); return; }
  if (t.id === 'j-erase') { $('#j-erase-confirm').hidden = false; $('#j-erase-yes').focus(); return; }
  if (t.id === 'j-erase-no') { $('#j-erase-confirm').hidden = true; $('#j-erase').focus(); return; }
  if (t.id === 'j-erase-yes') { store.journal = {}; G.erase(); save(); buzz(); main.innerHTML = viewJournal(); announce('Journal et compteur anti-grattage effacés.'); return; }
  if (t.id === 'q-start' || t.id === 'q-restart') { quiz = { i: 0, score: 0, picked: null }; buzz(); main.innerHTML = viewQuiz(); $('#q-title')?.focus({ preventScroll: true }); return; }
  if (t.dataset.answer && quiz && quiz.picked === null) {
    quiz.picked = Number(t.dataset.answer);
    const ok = quiz.picked === QUIZ[quiz.i].c;
    if (ok) quiz.score++;
    buzz(ok ? 10 : [10, 40, 10]);
    main.innerHTML = viewQuiz();
    $('#q-next')?.focus({ preventScroll: true });
    return;
  }
  if (t.id === 'q-next') {
    quiz.i++; quiz.picked = null; buzz();
    if (quiz.i >= QUIZ.length) { store.quizLast = quiz.score;
      if (store.quizBest !== null && store.quizBest !== undefined && (store.quizTotal || 13) !== QUIZ.length) {
        store.quizLegacyBest = store.quizBest;
        store.quizLegacyTotal = store.quizTotal || 13;
        store.quizBest = quiz.score;
      } else store.quizBest = Math.max(store.quizBest ?? 0, quiz.score);
      store.quizTotal = QUIZ.length;
      save(); }
    main.innerHTML = viewQuiz();
    ($('#q-title') || $('.score-big'))?.focus?.({ preventScroll: true });
    window.scrollTo(0, 0);
    return;
  }
  if (t.id === 'reset-data') { $('#reset-confirm').hidden = false; $('#reset-yes').focus(); return; }
  if (t.id === 'reset-no') { $('#reset-confirm').hidden = true; $('#reset-data').focus(); return; }
  if (t.id === 'reset-yes') { store = { days: {}, quizBest: null, quizLast: null }; save(); buzz(); main.innerHTML = viewAbout(); announce('Données effacées.'); return; }
});
main.addEventListener('change', (e) => {
  const r = e.target.closest('input[data-routine]');
  if (r) {
    routineDay()[r.dataset.routine] = r.checked;
    save(); buzz();
    const st = $('#routine-status'); if (st) st.textContent = routineStatus();
    announce(routineStatus());
    return;
  }
  const c = e.target.closest('input[data-oat]');
  if (!c) return;
  const i = Number(c.dataset.oat);
  const d = oatDone().filter((x) => x !== i);
  if (c.checked) d.push(i);
  store.oat.done = d;
  save(); buzz();
  $('#oat-progress').textContent = oatProgress();
  $('#oat-meter').style.transform = 'scaleX(' + (d.length / OAT.steps.length) + ')';
  announce(oatProgress());
});

// Changement de jour avec l’appli ouverte : on affiche le nouveau jour sans recharger.
function checkDay() {
  if (!renderedDay || renderedDay === today()) return false;
  // Les parcours guidés gardent leur étape et leur minuteur ; seuls les compteurs changent.
  if (['antigrattage', 'poussee'].includes(parseHash().a)) {
    renderedDay = today();
    G.refreshCounters();
    return false;
  }
  const y = window.scrollY;
  const opened = [...main.querySelectorAll('details')].map((d) => [d.id, d.open]);
  closeSheet();
  render();
  [...main.querySelectorAll('details')].forEach((d, i) => { if (opened[i] && opened[i][0] === d.id) d.open = opened[i][1]; });
  window.scrollTo(0, y);
  announce('Nouveau jour : les listes du jour repartent à zéro.');
  return true;
}
function dailyBox(el) {
  if (!(el instanceof Element)) return null;
  const sel = 'input[data-routine], input[data-oat]';
  const input = el.matches(sel) ? el : el.closest('label')?.querySelector(sel);
  if (!input) return null;
  for (const a of ['data-routine', 'data-oat']) if (input.hasAttribute(a)) return 'input[' + a + '="' + input.getAttribute(a) + '"]';
  return null;
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) { if (!checkDay()) render(); } });
window.addEventListener('focus', () => checkDay());
window.addEventListener('pageshow', () => checkDay());
setInterval(() => { if (!document.hidden) checkDay(); }, 30000);
setInterval(() => { if (!document.hidden) G.refreshCounters(); }, 1000);
document.addEventListener('click', (e) => {
  if (e.target.closest?.('.skip')) return;
  const box = dailyBox(e.target);
  const inMain = main.contains(e.target);
  if (!checkDay()) return;
  if (!inMain) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  if (box) {
    const n = main.querySelector(box);
    if (n) { n.click(); n.focus({ preventScroll: true }); }
  }
}, true);
for (const type of ['change', 'input']) document.addEventListener(type, (e) => {
  if (!main.isConnected) return;
  if (checkDay()) { e.preventDefault(); e.stopImmediatePropagation(); }
}, true);

$('.skip').addEventListener('click', (e) => {
  e.preventDefault();
  main.focus({ preventScroll: true });
  main.scrollIntoView({ block: 'start', behavior: 'instant' });
});
window.addEventListener('hashchange', () => { if (location.hash === '#main') main.focus(); });

render();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((r) => r.update()).catch(() => {}); });
}
