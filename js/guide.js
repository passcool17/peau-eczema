// Parcours guidés : anti-grattage et plan de poussée.
import { ANTI, FLARE, CONSULT } from './data.js';
import { avatarArt } from './avatar.js';

export function createGuides(h) {
  const { $, main, icon, esc, srcLine, buzz, announce, today, save, disclaimerBox } = h;

  const freshAnti = () => ({ i: 0, phase: 'step', remaining: ANTI.steps[0].secs * 1000, end: Date.now() + ANTI.steps[0].secs * 1000, running: true, done: false, counted: null });
  let anti = freshAnti();
  let flare = { i: 0 };
  let active = '';

  function days() {
    const st = h.getStore();
    if (!st.anti || typeof st.anti !== 'object' || !st.anti.days || typeof st.anti.days !== 'object' || Array.isArray(st.anti.days)) return {};
    return st.anti.days;
  }
  const valid = (v) => Number.isInteger(v) && v > 0 ? v : 0;
  function todayCount() { return valid(days()[today()]); }
  function total() { return Object.values(days()).reduce((a, v) => a + valid(v), 0); }
  function exportData() {
    const d = days();
    return { parJour: Object.fromEntries(Object.keys(d).sort().filter((k) => valid(d[k])).map((k) => [k, d[k]])), total: total() };
  }
  function counters() {
    return '<dl class="victory" data-victory>' +
      '<div><dt>Aujourd’hui</dt><dd data-v-today>' + todayCount() + '</dd></div>' +
      '<div><dt>Au total</dt><dd data-v-total>' + total() + '</dd></div></dl>';
  }
  function refreshCounters() {
    document.querySelectorAll('[data-v-today]').forEach((e) => { e.textContent = String(todayCount()); });
    document.querySelectorAll('[data-v-total]').forEach((e) => { e.textContent = String(total()); });
  }
  function erase() {
    delete h.getStore().anti;
    anti.counted = null;
    if (anti.phase === 'won') anti.phase = 'erased';
  }

  function art(name, tint = 'mint') {
    return '<svg class="guide-art tint-' + tint + '" viewBox="-20 0 200 112" aria-hidden="true" focusable="false">' +
      '<path transform="translate(-16 0)" d="M12 79c0-20 15-35 34-37 2 21-13 38-34 37z" class="ga-leaf"/><path transform="translate(-16 0)" d="M17 76c9-13 17-21 27-30" class="ga-line"/>' +
      '<path transform="translate(16 0)" d="M149 33c-2 20-17 31-35 29 2-19 16-31 35-29z" class="ga-leaf"/><path transform="translate(16 0)" d="M144 38c-9 8-18 15-27 21" class="ga-line"/>' +
      '<circle cx="80" cy="55" r="46" class="ga-disc"/>' +
      '<g class="ga-icon"><svg x="56" y="31" width="48" height="48" viewBox="0 0 24 24" class="i">' + h.iconPath(name) + '</svg></g>' +
      '<circle cx="130" cy="88" r="4" class="ga-dot"/><circle cx="29" cy="26" r="3" class="ga-dot"/><circle cx="139" cy="76" r="2" class="ga-dot"/></svg>';
  }

  function itchEntry() {
    const t = total();
    return '<a class="entry entry-itch" data-entry="antigrattage" href="#/antigrattage"><span class="entry-icon tint-mint">' + icon('hand') + '</span>' +
      '<span class="entry-text"><strong>Ça pique ?</strong><span>Des gestes doux à la place du grattage, avec un minuteur.</span>' +
      (t ? '<span class="entry-count" data-victory>Victoires aujourd’hui : <b data-v-today>' + todayCount() + '</b>, au total : <b data-v-total>' + t + '</b></span>' : '') +
      '</span>' + icon('right', 'entry-arrow') + '</a>';
  }
  function flareEntry() {
    return '<a class="entry entry-flare" data-entry="poussee" href="#/poussee"><span class="entry-icon tint-rose">' + icon('flame') + '</span>' +
      '<span class="entry-text"><strong>J’ai une poussée</strong><span>Un plan en douceur, étape par étape.</span></span>' + icon('right', 'entry-arrow') + '</a>';
  }
  function journalCard() {
    const t = total();
    return '<section class="card stack" aria-labelledby="anti-j"><h2 id="anti-j">Mes petites victoires anti-grattage</h2>' +
      counters() + '<p class="small muted">' + (t ? 'Chaque fois que tu remplaces le grattage par un geste doux, ça compte. Le compteur du jour repart à zéro à minuit.' : 'Quand ça pique, essaie un geste doux. Tes petites victoires apparaîtront ici, sans pression.') + '</p>' +
      '<a class="btn secondary" href="#/antigrattage">' + icon('hand') + ' Ça pique ? Voir les gestes doux</a></section>';
  }

  function helpHtml() {
    return '<div class="help-people stack"><p><strong>' + esc(CONSULT.help) + '</strong> ' + esc(CONSULT.helpMore) + '</p>' +
      '<p>' + esc(CONSULT.info) + '</p><p>' + esc(CONSULT.emergency) + '</p>' +
      '<div class="row"><a class="btn secondary" href="tel:811">' + icon('phone') + ' Info-Santé 811</a><a class="btn secondary" href="tel:911">' + icon('phone') + ' Appeler le 911</a></div></div>';
  }

  function progress(i, n) {
    return '<div class="flow-progress"><span class="small muted">' + (i < n ? 'Étape ' + (i + 1) + ' sur ' + n : 'Comment ça va ?') + '</span>' +
      '<span class="meter" aria-hidden="true"><span style="transform:scaleX(' + Math.min(1, (i + 1) / n) + ')"></span></span></div>';
  }
  function remaining() { return anti.running ? Math.max(0, anti.end - Date.now()) : anti.remaining; }
  const secs = () => String(Math.ceil(remaining() / 1000));
  function timerMsg() {
    if (anti.done) return 'Le temps est écoulé. Passe à l’étape suivante quand tu veux.';
    if (!anti.running) return 'En pause. Touche Reprendre pour continuer.';
    return 'Prends ton temps. Tu peux aussi passer cette étape.';
  }
  function timerHtml() {
    return '<div class="ag-timer"><div class="ag-clock"><svg class="ag-ring" viewBox="0 0 120 120" aria-hidden="true" focusable="false"><circle cx="60" cy="60" r="52" class="ag-ring-bg"/><circle id="ag-ring" cx="60" cy="60" r="52" class="ag-ring-fg" pathLength="100" style="stroke-dashoffset:' + ring() + '"/></svg>' +
      '<span class="ag-clock-text"><span id="ag-time" role="timer" aria-label="Secondes restantes">' + secs() + '</span><small>secondes</small></span></div>' +
      '<div class="ag-timer-side"><p class="small muted" id="ag-msg">' + timerMsg() + '</p>' +
      '<button type="button" class="btn secondary" id="ag-toggle"' + (anti.done ? ' disabled' : '') + '>' + icon(anti.running ? 'pause' : 'play') + (anti.running ? ' Pause' : anti.done ? ' Terminé' : ' Reprendre') + '</button></div></div>';
  }
  function ring() {
    const st = ANTI.steps[anti.i];
    if (!st) return 0;
    return (100 - 100 * remaining() / (st.secs * 1000)).toFixed(1);
  }
  function backInfo() {
    const b = h.route().b;
    if (b === 'poussee') return ['#/poussee', 'Plan de poussée'];
    if (b === 'soulager') return ['#/soulager', 'Soulager'];
    return ['#/', 'Accueil'];
  }

  function viewAnti() {
    const [back, label] = backInfo();
    let body = '';
    if (anti.phase === 'step') {
      const s = ANTI.steps[anti.i];
      const last = anti.i === ANTI.steps.length - 1;
      body = progress(anti.i, ANTI.steps.length) +
        '<section class="card stack guide-step" data-step="antigrattage">' +
        '<div class="guide-heading"><span class="entry-icon tint-' + s.tint + '">' + icon(s.icon) + '</span><h2 id="guide-title" tabindex="-1">' + esc(s.title) + '</h2></div>' +
        '<p>' + esc(s.text) + '</p>' + timerHtml() +
        '<div class="guide-nav"><button type="button" class="btn secondary" id="ag-prev"' + (anti.i === 0 ? ' disabled aria-describedby="ag-first"' : '') + '>' + icon('left') + ' Précédent</button>' +
        '<button type="button" class="btn" id="ag-next">' + (last ? 'Finir' : 'Suivant') + ' ' + icon('right') + '</button></div>' +
        (anti.i === 0 ? '<span id="ag-first" class="sr-only">Tu es à la première étape.</span>' : '') +
        srcLine(s.src) + '</section>' +
        '<button type="button" class="btn ghost block" id="ag-finish">Terminer et noter comment ça va</button>';
    } else if (anti.phase === 'end') {
      body = progress(ANTI.steps.length, ANTI.steps.length) +
        '<section class="card stack">' + art('heart', 'mint') +
        '<h2 id="guide-title" tabindex="-1">As-tu pu éviter de te gratter ?</h2>' +
        '<p>Peu importe ta réponse, tu as pris soin de toi en faisant une pause.</p>' +
        '<button type="button" class="btn block" id="ag-victory">' + icon('check') + ' J’ai résisté</button>' +
        '<button type="button" class="btn secondary block" id="ag-scratched">Je me suis grattée un peu</button>' +
        '<button type="button" class="btn ghost block" id="ag-prev">' + icon('left') + ' Étape précédente</button>' +
        '</section>';
    } else {
      const won = anti.phase === 'won';
      const title = won ? 'Une petite victoire !' : anti.phase === 'erased' ? 'Compteur effacé' : 'C’est correct';
      const msg = won ? 'Tu as choisi un geste doux pour ta peau.' : anti.phase === 'erased' ? 'Tu n’as plus de victoire enregistrée.' : 'L’eczéma démange vraiment. Ce n’est pas ta faute. Tu peux réessayer quand tu veux, un geste à la fois.';
      body = '<section class="card stack guide-step center">' +
        '<svg class="guide-avatar" viewBox="0 0 200 200" aria-hidden="true" focusable="false"><circle cx="100" cy="100" r="98" fill="var(--mint)"/>' + avatarArt('good', 'guide') + '</svg>' +
        '<h2 id="guide-title" tabindex="-1">' + title + '</h2><p>' + msg + '</p>' + counters() +
        (won ? '<button type="button" class="btn ghost" id="ag-undo">' + icon('rotate') + ' Annuler cette victoire</button>' : '') +
        '<div class="guide-nav"><button type="button" class="btn secondary" id="ag-again">' + icon('rotate') + ' Recommencer</button><a class="btn" href="' + back + '">Retour</a></div></section>';
    }
    return '<div class="view" data-view="antigrattage"><a class="back" href="' + back + '">' + icon('left') + ' ' + label + '</a>' +
      '<div class="page-head"><h1>' + ANTI.title + '</h1><p>' + esc(ANTI.intro) + '</p></div>' +
      '<div class="guide-flow" data-flow="antigrattage">' + body +
      (['step', 'end'].includes(anti.phase) ? '<section class="card stack"><h2>Mes petites victoires</h2>' + counters() + '<p class="small muted">' + esc(ANTI.gentle) + ' Le compteur du jour repart à zéro à minuit.</p>' + srcLine(ANTI.src) + '</section>' : '<section class="card stack">' + srcLine(ANTI.src) + '</section>') + '</div>' +
      disclaimerBox() + '</div>';
  }

  function viewFlare() {
    const s = FLARE.steps[flare.i];
    const n = FLARE.steps.length;
    const links = (s.links || []).map(([href, label, id]) => '<a class="btn secondary block"' + (id ? ' id="' + id + '"' : '') + ' href="' + href + '">' + esc(label) + ' ' + icon('right') + '</a>').join('');
    const urgent = s.urgent ? '<div class="urgent"><h3>Consulte rapidement si :</h3><ul class="list">' + CONSULT.urgent.map((x) => '<li>' + icon('alert') + '<span>' + esc(x) + '</span></li>').join('') + '</ul><p>' + esc(CONSULT.urgentNote) + '</p><p class="urgent-911"><strong>' + esc(CONSULT.emergencyExample) + '</strong></p></div>' +
      '<a class="btn block" href="#/consulter">' + icon('stetho') + ' Quand consulter</a>' + helpHtml() : '';
    return '<div class="view" data-view="poussee"><a class="back" href="' + h.flareBack() + '">' + icon('left') + ' ' + (h.flareBack() === '#/suivi' ? 'Mon suivi' : 'Accueil') + '</a>' +
      '<div class="page-head"><h1>Plan de poussée</h1><p>' + esc(FLARE.intro) + '</p></div>' +
      '<div class="guide-flow" data-flow="poussee">' + progress(flare.i, n) +
      '<section class="card stack guide-step" data-step="poussee">' +
      (s.urgent ? '' : art(s.icon, s.tint)) +
      '<h2 id="guide-title" tabindex="-1">' + esc(s.title) + '</h2>' +
      s.text.map((t) => '<p>' + esc(t) + '</p>').join('') + links + urgent +
      '<div class="guide-nav"><button type="button" class="btn secondary" id="fl-prev"' + (flare.i === 0 ? ' disabled aria-describedby="fl-first"' : '') + '>' + icon('left') + ' Précédent</button>' +
      (flare.i < n - 1 ? '<button type="button" class="btn" id="fl-next">Suivant ' + icon('right') + '</button>' : '<a class="btn" id="fl-done" href="' + h.flareBack() + '">Terminer ' + icon('check') + '</a>') + '</div>' +
      (flare.i === 0 ? '<span id="fl-first" class="sr-only">Tu es à la première étape.</span>' : '') +
      srcLine(s.src) + '</section>' +
      (s.urgent ? '' : '<button type="button" class="btn ghost" id="fl-urgent">' + icon('alert') + ' Voir tout de suite les signes urgents</button>') +
      '</div>' + disclaimerBox() + '</div>';
  }

  let flareOrigin = '#/';
  let lastRoute = '';
  let resumeFlare = false;
  function beforeRender(a, b, prev) {
    const key = a + '/' + b;
    if (key !== lastRoute) {
      if (a === 'antigrattage') anti = freshAnti();
      if (a === 'poussee') {
        if (!resumeFlare) {
          flare = { i: 0 };
          flareOrigin = prev.split('/')[0] === 'suivi' ? '#/suivi' : '#/';
        }
        resumeFlare = false;
      }
    }
    lastRoute = key;
    active = a;
  }

  function redraw(focus = '#guide-title', move = true) {
    const a = h.route().a;
    main.innerHTML = a === 'antigrattage' ? viewAnti() : viewFlare();
    if (move) window.scrollTo(0, 0);
    $(focus)?.focus({ preventScroll: true });
  }
  function setStep(i) {
    anti.i = i; anti.phase = 'step';
    anti.remaining = ANTI.steps[i].secs * 1000;
    anti.end = Date.now() + anti.remaining;
    anti.running = true; anti.done = false;
  }

  setInterval(() => {
    if (!anti.running || anti.phase !== 'step') return;
    if (active !== 'antigrattage') return;
    if (Date.now() >= anti.end) {
      anti.running = false; anti.remaining = 0; anti.done = true;
      buzz();
      announce('Le temps est écoulé. Passe à l’étape suivante quand tu veux.');
      const had = document.activeElement?.id === 'ag-toggle';
      const box = $('.ag-timer');
      if (box) box.outerHTML = timerHtml();
      if (had) $('#ag-next')?.focus({ preventScroll: true });
      return;
    }
    const el = $('#ag-time');
    if (el && el.textContent !== secs()) el.textContent = secs();
    const r = $('#ag-ring');
    if (r) r.style.strokeDashoffset = String(ring());
  }, 250);

  function victory() {
    if (anti.phase !== 'end') return;
    // Relit le stockage pour garder les données d’un autre onglet.
    h.sync();
    const st = h.getStore();
    const d = { ...exportData().parJour };
    const day = today();
    d[day] = valid(d[day]) + 1;
    const previous = st.anti;
    st.anti = { days: d };
    if (!save()) {
      if (previous === undefined) delete st.anti; else st.anti = previous;
      announce('Impossible d’enregistrer la victoire sur ce téléphone.');
      const m = $('.guide-flow');
      if (m && !$('#ag-error')) m.insertAdjacentHTML('afterbegin', '<p id="ag-error" class="callout" role="alert">Impossible d’enregistrer la victoire sur ce téléphone. Vérifie que le navigateur permet d’enregistrer des données.</p>');
      return;
    }
    anti.counted = day; anti.phase = 'won';
    buzz();
    redraw();
    announce('Victoire enregistrée.');
  }
  function undo() {
    if (anti.phase !== 'won' || !anti.counted) return;
    h.sync();
    const st = h.getStore();
    const d = { ...exportData().parJour };
    const day = anti.counted;
    if (valid(d[day]) > 1) d[day]--; else delete d[day];
    const previous = st.anti;
    st.anti = { days: d };
    if (!save()) { st.anti = previous; announce('Impossible d’annuler la victoire.'); return; }
    anti.counted = null; anti.phase = 'end';
    buzz(); redraw();
    announce('Victoire annulée.');
  }

  // Quitter le plan pour lire une source ou noter dans le journal : on reprend à la même étape.
  main.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    if (link.dataset.entry === 'poussee' || link.id === 'fl-done') resumeFlare = false;
    else if (active === 'poussee' && link.closest('[data-step="poussee"]') && (link.getAttribute('href') || '').startsWith('#/')) resumeFlare = true;
  }, true);

  function click(t) {
    const id = t.id;
    if (id === 'ag-next') {
      buzz();
      if (anti.i < ANTI.steps.length - 1) setStep(anti.i + 1);
      else { anti.phase = 'end'; anti.running = false; }
      redraw(); return true;
    }
    if (id === 'ag-prev') { buzz(); setStep(anti.phase === 'end' ? ANTI.steps.length - 1 : Math.max(0, anti.i - 1)); redraw(); return true; }
    if (id === 'ag-finish') { buzz(); anti.phase = 'end'; anti.running = false; redraw(); return true; }
    if (id === 'ag-toggle') {
      if (anti.done) return true;
      if (anti.running) { anti.remaining = remaining(); anti.running = false; }
      else { anti.end = Date.now() + anti.remaining; anti.running = true; }
      buzz();
      const box = $('.ag-timer'); if (box) box.outerHTML = timerHtml();
      $('#ag-toggle')?.focus({ preventScroll: true });
      return true;
    }
    if (id === 'ag-victory') { victory(); return true; }
    if (id === 'ag-undo') { undo(); return true; }
    if (id === 'ag-scratched') { buzz(); anti.phase = 'scratched'; anti.running = false; redraw(); return true; }
    if (id === 'ag-again') { buzz(); anti = freshAnti(); redraw(); return true; }
    if (id === 'fl-next') { buzz(); flare.i = Math.min(FLARE.steps.length - 1, flare.i + 1); redraw(); return true; }
    if (id === 'fl-prev') { buzz(); flare.i = Math.max(0, flare.i - 1); redraw(); return true; }
    if (id === 'fl-urgent') { buzz(); flare.i = FLARE.steps.length - 1; redraw(); return true; }
    return false;
  }

  function resumeCard() {
    if (!resumeFlare) return '';
    return '<a class="card row prod-link" href="#/poussee"><span class="ico tint-rose">' + icon('flame') + '</span><span class="t"><strong>Revenir au plan de poussée</strong><span class="d small muted">Tu reprendras à la même étape.</span></span>' + icon('right') + '</a>';
  }

  return {
    viewAnti, viewFlare, itchEntry, flareEntry, journalCard, helpHtml, beforeRender, click, resumeCard,
    total, exportData, erase, refreshCounters,
    flareBack: () => flareOrigin,
  };
}
