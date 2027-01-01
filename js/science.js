import { SCIENCE } from './data.js';

export function createScience({ $, main, icon, esc, srcLine, buzz, announce, heroArt, disclaimerBox }) {
  const U = SCIENCE.ui;
  let group = SCIENCE.groups[0].id;
  const opened = new Set([SCIENCE.items[0].id]);
  let game = { i: 0, picked: null };

  const entry = () => '<a class="entry entry-science" data-entry="science" href="#/science"><span class="entry-icon tint-sand">' + icon('search') + '</span><span class="entry-text"><strong>' + esc(U.title) + '</strong><span>' + esc(U.entry) + '</span></span>' + icon('right', 'entry-arrow') + '</a>';
  const link = () => '<a class="btn secondary" href="#/science">' + esc(U.title) + '</a>';
  const groupOf = (id) => SCIENCE.groups.find((g) => g.id === id);
  const itemsOf = (g) => SCIENCE.items.filter((x) => x.group === g);
  const tint = { preuves: 'mint', 'pas-prouve': 'sand', mythes: 'rose' };

  function card(x) {
    return '<details class="sec sci-card" id="sci-' + x.id + '" data-remedy="' + x.id + '"' + (opened.has(x.id) ? ' open' : '') + '>' +
      '<summary><span class="ico tint-' + tint[x.group] + '">' + icon(x.icon) + '</span><span class="t"><strong>' + esc(x.title) + '</strong><span>' + esc(x.badge) + (x.id === 'javel' ? ' · ' + esc(U.bleachShort) : '') + '</span></span>' + icon('chev', 'chev') + '</summary>' +
      '<div class="sec-body">' + x.text.map((t) => '<p>' + esc(t) + '</p>').join('') +
      (x.note ? '<p class="callout">' + esc(x.note) + '</p>' : '') +
      (x.link ? '<a class="btn secondary sci-link" href="' + x.link[0] + '">' + esc(x.link[1]) + '</a>' : '') +
      srcLine(x.src) + '</div></details>';
  }

  function allLabel(g) {
    return itemsOf(g).every((x) => opened.has(x.id)) ? U.closeAll : U.openAll;
  }

  function gameHtml() {
    const total = SCIENCE.guess.length;
    let body;
    if (game.i >= total) {
      body = '<p id="sci-game-title" class="sci-guess" tabindex="-1">' + esc(U.done) + '</p><button type="button" class="btn secondary" id="sci-restart">' + icon('rotate') + ' ' + esc(U.restart) + '</button>';
    } else {
      const x = SCIENCE.items.find((it) => it.id === SCIENCE.guess[game.i]);
      const name = x.group === 'mythes' && game.picked === null ? x.title : x.title;
      body = '<p class="small muted sci-count">' + esc(U.card) + ' ' + (game.i + 1) + ' ' + esc(U.of) + ' ' + total + '</p>' +
        '<h3 id="sci-game-title" class="sci-guess" tabindex="-1">' + esc(name) + '</h3>';
      if (game.picked === null) {
        body += '<div class="sci-choices" role="group" aria-label="' + esc(U.guessLabel) + '">' +
          SCIENCE.groups.map((g) => '<button type="button" class="btn secondary" data-guess="' + g.id + '">' + esc(g.label) + '</button>').join('') + '</div>';
      } else {
        const right = game.picked === x.group;
        body += '<div id="sci-feedback" class="sci-feedback stack ' + (right ? 'right' : 'wrong') + '" role="status">' +
          '<strong>' + esc(right ? U.right : U.wrong) + ' ' + esc(groupOf(x.group).label) + '</strong>' +
          '<p>' + esc(x.text[0]) + '</p>' + (x.note ? '<p>' + esc(x.note) + '</p>' : '') + srcLine(x.src) + '</div>' +
          '<button type="button" class="btn" id="sci-next">' + esc(game.i + 1 === total ? U.finish : U.next) + icon('right') + '</button>';
      }
    }
    return '<h2 id="sci-game-heading">' + esc(U.gameTitle) + '</h2><p class="small muted">' + esc(U.gameIntro) + '</p>' + body;
  }

  let restored = false;
  function snapshot() { return { group, opened: [...opened] }; }
  function restore(s) {
    if (groupOf(s.group)) group = s.group;
    if (Array.isArray(s.opened)) { opened.clear(); s.opened.forEach((id) => opened.add(id)); }
    restored = true;
  }
  function view(b, backHtml, mode) {
    if (restored) restored = false;
    else if (mode === 'new' || mode === 'initial') group = groupOf(b) ? b : 'preuves';
    else if (groupOf(b)) group = b;
    return '<div class="view sci-view" data-view="science">' +
      backHtml +
      '<section class="sci-hero nat-hero" aria-labelledby="sci-title"><div class="nat-hero-top"><div class="stack"><h1 id="sci-title">' + esc(U.title) + '</h1></div>' +
      heroArt().replace('class="hero-art"', 'class="nat-art"') + '</div><p>' + esc(U.intro) + '</p></section>' +
      '<div class="sci-nav"><div class="sci-tabs" role="tablist" aria-label="' + esc(U.tabs) + '">' +
      SCIENCE.groups.map((g) => '<button type="button" role="tab" id="sci-tab-' + g.id + '" data-science="' + g.id + '" aria-selected="' + (g.id === group) + '" tabindex="' + (g.id === group ? '0' : '-1') + '" aria-controls="sci-panel-' + g.id + '"' +
        (g.id === 'pas-prouve'
          ? ' aria-label="' + esc(g.label) + ', ' + itemsOf(g.id).length + ' fiches"><span class="sci-tab-meta">' + icon('question') + '<span class="sci-tab-count" aria-hidden="true">' + itemsOf(g.id).length + '</span></span><span class="sci-tab-label">' + esc(g.label) + '</span>'
          : '>' + esc(g.label)) + '</button>').join('') +
      '</div></div>' +
      SCIENCE.groups.map((g) => '<section class="sci-panel" role="tabpanel" id="sci-panel-' + g.id + '" data-science-panel="' + g.id + '" aria-labelledby="sci-tab-' + g.id + '"' + (g.id === group ? '' : ' hidden') + '>' +
        '<div class="sci-panel-head"><p>' + esc(g.intro) + '</p><button type="button" class="btn ghost sci-all"' + (g.id === group ? ' id="sci-all"' : '') + ' data-sci-all="' + g.id + '">' + esc(allLabel(g.id)) + '</button></div>' +
        itemsOf(g.id).map(card).join('') + '</section>').join('') +
      '<section class="card stack sci-game" id="sci-game" aria-labelledby="sci-game-heading">' + gameHtml() + '</section>' +
      '<p class="callout">' + esc(U.footer) + '</p>' + disclaimerBox() + '</div>';
  }

  function select(g, focus = false) {
    group = g;
    main.querySelectorAll('[data-science]').forEach((t) => {
      const on = t.dataset.science === g;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    main.querySelectorAll('[data-science-panel]').forEach((p) => { p.hidden = p.dataset.sciencePanel !== g; });
    main.querySelectorAll('[data-sci-all]').forEach((t) => {
      if (t.dataset.sciAll === g) t.id = 'sci-all'; else t.removeAttribute('id');
    });
  }

  function refreshGame() {
    const el = $('#sci-game');
    if (el) el.innerHTML = gameHtml();
  }

  function click(t) {
    if (t.dataset.science) { buzz(); select(t.dataset.science); return true; }
    if (t.dataset.sciAll) {
      buzz();
      const g = t.dataset.sciAll;
      const open = !itemsOf(g).every((x) => opened.has(x.id));
      itemsOf(g).forEach((x) => {
        if (open) opened.add(x.id); else opened.delete(x.id);
        const d = $('#sci-' + x.id); if (d) d.open = open;
      });
      t.textContent = allLabel(g);
      return true;
    }
    if (t.dataset.guess && game.picked === null && game.i < SCIENCE.guess.length) {
      buzz(); game.picked = t.dataset.guess; refreshGame();
      const f = $('#sci-feedback');
      if (f) { f.tabIndex = -1; f.focus({ preventScroll: true }); }
      return true;
    }
    if (t.id === 'sci-next') { buzz(); game = { i: game.i + 1, picked: null }; refreshGame(); $('#sci-game-title')?.focus({ preventScroll: true }); return true; }
    if (t.id === 'sci-restart') { buzz(); game = { i: 0, picked: null }; refreshGame(); $('#sci-game-title')?.focus({ preventScroll: true }); return true; }
    return false;
  }

  main.addEventListener('toggle', (e) => {
    const d = e.target;
    if (!(d instanceof HTMLDetailsElement) || !d.dataset.remedy || !d.isConnected) return;
    if (d.open) opened.add(d.dataset.remedy); else opened.delete(d.dataset.remedy);
    const x = SCIENCE.items.find((it) => it.id === d.dataset.remedy);
    const btn = main.querySelector('[data-sci-all="' + x.group + '"]');
    if (btn) btn.textContent = allLabel(x.group);
  }, true);

  main.addEventListener('keydown', (e) => {
    const t = e.target.closest('[role="tab"][data-science]');
    if (!t) return;
    const ids = SCIENCE.groups.map((g) => g.id);
    let i = ids.indexOf(t.dataset.science);
    if (e.key === 'ArrowRight') i = (i + 1) % ids.length;
    else if (e.key === 'ArrowLeft') i = (i - 1 + ids.length) % ids.length;
    else if (e.key === 'Home') i = 0;
    else if (e.key === 'End') i = ids.length - 1;
    else return;
    e.preventDefault();
    select(ids[i], true);
  });

  return { entry, link, view, click, snapshot, restore };
}
