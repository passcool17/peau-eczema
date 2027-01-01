// Contrôles de la 1.1.0. Usage : node tests/v110.mjs [URL]
// Ces contrôles échouent sur la 1.0.0 (038203f).
import { chromium } from '/workspace/pilier-work/node_modules/playwright-core/index.mjs';
import fs from 'fs';
const base = process.argv[2] || 'http://127.0.0.1:8831/';
const out = process.env.SHOTS || '';
if (out) fs.mkdirSync(out, { recursive: true });
let fail = 0, n = 0;
const ok = (c, m) => { n++; if (!c) fail++; console.log((c ? 'OK    ' : 'ÉCHEC ') + m); };
const section = async (name, fn) => { try { await fn(); } catch (e) { ok(false, name + ' : ' + String(e.message).split('\n')[0]); } };
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: out ? 2 : 1, isMobile: true, hasTouch: true, locale: 'fr-CA', timezoneId: 'America/Toronto', reducedMotion: 'reduce' });
const p = await ctx.newPage();
p.setDefaultTimeout(4000);
const errs = [];
p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()); });
p.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
await p.clock.install({ time: new Date('2026-12-31T23:40:00-05:00') });
const go = async (h) => { await p.goto(base + h, { waitUntil: 'networkidle' }); await p.waitForTimeout(150); };
const text = async (s = 'main') => (await p.locator(s).first().innerText()).replace(/\s+/g, ' ');
const shot = async (name) => { if (out) await p.screenshot({ path: out + '/' + name + '.png' }); };
const D = async () => p.evaluate(async () => { const d = await import('./js/data.js'); return { SOURCES: d.SOURCES, WORDS: d.WORDS }; });
const counts = async () => {
  const c = p.locator('[data-victory]').first();
  await c.waitFor();
  return [await c.locator('[data-v-today]').innerText(), await c.locator('[data-v-total]').innerText()].map(Number);
};
const same = (a, b2) => JSON.stringify(a) === JSON.stringify(b2);
const axeSrc = fs.readFileSync('/workspace/pilier-work/node_modules/axe-core/axe.min.js', 'utf8');
const axe = async (label) => {
  await p.addScriptTag({ content: axeSrc });
  const v = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] })).violations.map((x) => x.id + ' ' + x.nodes.map((n) => n.target.join(' ')).join(',')));
  ok(v.length === 0, 'axe ' + label + (v.length ? ' : ' + v.join(' | ') : ''));
};
async function finishItch() {
  await go('#/');
  await p.click('[data-entry="antigrattage"]');
  await p.locator('[data-flow="antigrattage"]').waitFor();
  const steps = [];
  for (let i = 0; i < 12; i++) {
    if (await p.locator('#ag-victory').count()) break;
    steps.push(await text('[data-flow="antigrattage"]'));
    if (!(await p.locator('[data-step="antigrattage"]').count())) break;
    await p.click('#ag-next');
  }
  return steps;
}

await section('Quand consulter', async () => {
  for (const h of ['#/consulter', '#/comprendre', '#/soulager']) {
    await go(h);
    const u = await text('.urgent');
    const missing = ['cloques douloureuses', 'croûtes jaunes', 'suinte', 'pus', 'enflée', 'chaude', 'fièvre', 'eczéma herpétique'].filter((w) => !u.toLowerCase().includes(w));
    ok(!missing.length, 'urgence ' + h + ' : mots exacts' + (missing.length ? ' ; manque ' + missing.join(', ') : ''));
  }
  await go('#/consulter');
  const c = await text('.consult');
  ok(c.includes('Parles-en à un adulte de confiance') && c.includes('Info-Santé 811') && c.includes('911'), 'Quand consulter : adulte de confiance, Info-Santé 811 et 911');
  const { SOURCES } = await D();
  const ids = await p.locator('.consult .src-chip').evaluateAll((els) => els.map((e) => e.getAttribute('href').split('/').pop()));
  ok(ids.some((id) => /^https:\/\/www\.quebec\.ca\//.test(SOURCES.find((s) => s.id === id)?.url || '')), 'Quand consulter : source officielle Québec.ca');
  await p.locator('.urgent').scrollIntoViewIfNeeded();
  await shot('consulter');
});

await section('Sources du contenu', async () => {
  await go('#/soulager/stress');
  const { SOURCES, WORDS } = await D();
  const cited = async (sel) => (await p.locator(sel + ' .src-chip').evaluateAll((els) => els.map((e) => e.getAttribute('href').split('/').pop()))).map((id) => SOURCES.find((s) => s.id === id)).filter(Boolean);
  const br = await p.locator('#sec-stress .breath').evaluate((e) => e.outerHTML);
  const stress = await cited('#sec-stress');
  ok(/cinq|5/.test(await text('#sec-stress .breath > p')) && !/jusqu’à 4|jusqu’à 6/.test(br) && stress.some((s) => s.url === 'https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/'), 'respiration : exercice aligné sur le NHS et source directe');
  await go('#/comprendre/declencheurs');
  const w = await p.locator('#sec-declencheurs .trig-list li').filter({ hasText: 'Air sec et hiver' });
  const wt = await w.innerText();
  const wi = await w.locator('.src-chip').evaluateAll((els) => els.map((e) => e.getAttribute('href').split('/').pop()));
  ok(!/Au Québec/.test(wt) && wi.some((id) => ['aad-winter', 'nea-winter'].includes(id)), 'hiver : phrase reformulée et source directe affichée');
  let bad = [];
  for (const [id, def] of Object.entries(WORDS)) {
    await p.click('[data-word="' + id + '"]');
    const s = await cited('#sheet-body');
    if (!s.length) bad.push(def[0]);
    await p.keyboard.press('Escape');
    await p.waitForTimeout(50);
  }
  ok(bad.length === 0, 'lexique : chaque mot a une source affichée' + (bad.length ? ' ; manque ' + bad.join(', ') : ''));
  const marker = await p.evaluate(async () => {
    const all = (await Promise.all(['./js/app.js', './js/data.js', './index.html'].map((u) => fetch(u).then((r) => r.text())))).join('\n');
    return (all.match(/unsourced|data-source=["']?none|source à ajouter|sans source directe|TODO|FIXME/gi) || []);
  });
  ok(marker.length === 0, 'aucun marqueur de phrase sans source ' + marker.join(','));
  await p.click('[data-word="poussee"]');
  await axe('lexique');
  await p.keyboard.press('Escape');
});

await section('Anti-grattage', async () => {
  await go('#/');
  ok(await p.locator('main a[href^="#/antigrattage"]').first().isVisible() && /Ça pique \?/.test(await text()), 'accueil : entrée « Ça pique ? »');
  const box = await p.locator('[data-entry="antigrattage"]').boundingBox();
  ok(!!box && box.y < 915, 'accueil : entrée « Ça pique ? » visible sur le premier écran (y=' + Math.round(box?.y ?? -1) + ')');
  await go('#/soulager');
  ok(/Ça pique \?/.test(await text('[data-entry="antigrattage"]')), 'Soulager : entrée « Ça pique ? »');
  await go('#/');
  await p.click('[data-entry="antigrattage"]');
  await p.locator('[data-step="antigrattage"]').waitFor();
  ok(/poing/i.test(await text('[data-step="antigrattage"]')) && /30/.test(await text('#ag-time')), 'anti-grattage : première étape, poing pendant 30 s');
  await p.clock.runFor(3000);
  const t2 = await text('#ag-time');
  ok(Number(t2.replace(/\D/g, '')) < 30, 'anti-grattage : le minuteur décompte (' + t2 + ')');
  await shot('antigrattage');
  await p.click('#ag-toggle');
  const paused = await text('#ag-time');
  await p.clock.runFor(2000);
  ok((await text('#ag-time')) === paused, 'anti-grattage : pause');
  await p.click('#ag-toggle');
  await p.clock.runFor(30000);
  ok(Number((await text('#ag-time')).replace(/\D/g, '')) === 0, 'anti-grattage : fin du minuteur');
  ok(same(await counts(), [0, 0]), 'anti-grattage : rien de compté automatiquement');
  await axe('anti-grattage');
  await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await p.waitForTimeout(150);
  ok(await p.locator('[data-step="antigrattage"]').count() === 1 && Number((await text('#ag-time')).replace(/\D/g, '')) === 0, 'anti-grattage : état gardé au retour dans l’appli');

  const steps = await finishItch();
  const all = steps.join(' ');
  ok(/poing/i.test(all) && /tapot/i.test(all) && /pince/i.test(all) && /compresse/i.test(all) && /hydratant/i.test(all) && /occupe tes mains/i.test(all) && /respir/i.test(all), 'anti-grattage : tous les gestes de remplacement (' + steps.length + ' étapes)');
  ok(await p.locator('[data-flow="antigrattage"] .src-chip').count() > 0, 'anti-grattage : sources affichées');
  await p.click('#ag-victory');
  ok(same(await counts(), [1, 1]), 'anti-grattage : « J’ai résisté » compte 1 aujourd’hui et 1 au total');
  await p.locator('#ag-undo').click();
  ok(same(await counts(), [0, 0]), 'anti-grattage : annulation du compteur');
  ok(await p.locator('#ag-victory').count() === 1, 'anti-grattage : possibilité de compter de nouveau après annulation');
  await p.click('#ag-victory');
  await shot('victoire');
  await axe('victoire');

  await finishItch();
  await p.click('#ag-scratched');
  ok(/C’est correct|Ce n’est pas grave|Ce n’est pas ta faute/.test(await text()) && same(await counts(), [1, 1]), 'anti-grattage : message doux si on s’est grattée, sans retirer de victoire');
  await go('#/');
  await p.reload({ waitUntil: 'networkidle' });
  ok(same(await counts(), [1, 1]), 'anti-grattage : compteur gardé après rechargement');

  await finishItch();
  await p.evaluate(() => { window.__noReload = true; });
  await p.clock.setSystemTime(new Date('2027-01-01T00:00:02-05:00'));
  await p.clock.runFor(31000);
  ok(same(await counts(), [0, 1]), 'minuit : aujourd’hui 0, total 1, sans recharger');
  await p.click('#ag-victory');
  ok(same(await counts(), [1, 2]), 'minuit : nouvelle victoire comptée le nouveau jour');
  await p.clock.setSystemTime(new Date('2027-01-02T00:00:02-05:00'));
  await go('#/');
  ok(same(await counts(), [0, 2]), 'minuit : accueil au nouveau jour');
  ok(await p.evaluate(() => window.__noReload === true), 'minuit : aucune recharge');
});

await section('Immediate midnight click', async () => {
  await go('#/antigrattage');
  for (let i = 0; i < 12 && !(await p.locator('#ag-victory').count()); i++) await p.click('#ag-next');
  await p.clock.setSystemTime(new Date('2027-01-03T00:00:01-05:00'));
  await p.click('#ag-victory');
  const st = await p.evaluate(() => JSON.parse(localStorage.getItem('eczema.v1')));
  ok(st.anti?.days?.['2027-01-03'] === 1 && same(await counts(), [1, 3]), 'premier toucher juste après minuit : victoire enregistrée au bon jour');
});

await section('Export et effacement', async () => {
  await go('#/suivi');
  ok(same(await counts(), [1, 3]), 'Mon suivi : compteur affiché');
  ok(await p.locator('#j-export').isEnabled() && await p.locator('#j-erase').isEnabled(), 'export et effacement disponibles même avec le compteur seul');
  const download = async () => { const dl = p.waitForEvent('download'); await p.click('#j-export'); return JSON.parse(fs.readFileSync(await (await dl).path(), 'utf8')); };
  let data = await download();
  ok(data.antiGrattage?.total === 3 && data.antiGrattage?.parJour?.['2027-01-03'] === 1, 'export : compteur anti-grattage inclus');
  await p.click('[data-jk="d"][data-jv="1"]');
  data = await download();
  ok(data.antiGrattage?.total === 3 && Object.keys(data.journal).length === 1 && !/camille|pascal/i.test(JSON.stringify(data)), 'export : journal et compteur, sans prénom');
  await p.click('#j-erase');
  ok(/anti-grattage/i.test(await text('#j-erase-confirm')), 'effacement : la confirmation mentionne le compteur anti-grattage');
  await p.click('#j-erase-no');
  ok(same(await counts(), [1, 3]), 'effacement annulé : compteur gardé');
  await p.click('#j-erase');
  await p.click('#j-erase-yes');
  await p.reload({ waitUntil: 'networkidle' });
  ok(same(await counts(), [0, 0]) && await p.locator('#j-export').isDisabled(), 'effacement : compteur et journal vides après rechargement');
});

await section('Plan de poussée', async () => {
  for (const h of ['#/', '#/suivi']) {
    await go(h);
    ok(/J’ai une poussée/.test(await text('[data-entry="poussee"]')), h + ' : bouton « J’ai une poussée »');
  }
  await go('#/suivi');
  await p.click('[data-entry="poussee"]');
  await p.locator('[data-flow="poussee"]').waitFor();
  await shot('poussee');
  const titles = [], bodies = [];
  let sourced = true, itch = false;
  for (let i = 0; i < 15; i++) {
    const s = p.locator('[data-step="poussee"]');
    await s.waitFor();
    titles.push(await s.locator('h2').innerText());
    bodies.push(await s.innerText());
    if (!(await s.locator('.src-chip').count())) sourced = false;
    if (await p.locator('#fl-itch').count()) {
      await p.click('#fl-itch');
      await p.locator('[data-flow="antigrattage"]').waitFor();
      itch = true;
      await p.locator('[data-view="antigrattage"] .back').click();
      await p.locator('[data-step="poussee"]').waitFor();
      itch = itch && (await p.locator('[data-step="poussee"] h2').innerText()) === titles[titles.length - 1];
    }
    if (!(await p.locator('#fl-next').count())) break;
    await p.click('#fl-next');
  }
  const joined = (titles.map((t, i) => t + ' ' + bodies[i]));
  const order = [/calm/i, /compresse/i, /hydrat/i, /gratt/i, /vêtements|coton/i, /journal/i, /signes|consulter/i];
  let pos = -1, ordered = true;
  for (const re of order) {
    const idx = titles.findIndex((t, i) => i > pos && re.test(t));
    if (idx < 0) { ordered = false; break; }
    pos = idx;
  }
  ok(ordered, 'plan de poussée : étapes dans l’ordre (' + titles.join(' / ') + ')');
  ok(sourced, 'plan de poussée : chaque étape a une source');
  ok(itch, 'plan de poussée : lien vers anti-grattage et retour à la même étape');
  const last = joined[joined.length - 1];
  ok(['cloques douloureuses', 'croûtes jaunes', 'adulte de confiance', 'Info-Santé 811', '911'].every((x) => last.includes(x)), 'plan de poussée : derniers signes urgents et aide');
  ok(await p.locator('[data-step="poussee"] a[href="#/consulter"]').count() === 1, 'plan de poussée : lien Quand consulter');
  ok(await p.locator('[data-step="poussee"] a[href="tel:811"]').count() >= 1 && await p.locator('[data-step="poussee"] a[href="tel:911"]').count() >= 1, 'plan de poussée : appels 811 et 911');
  await shot('poussee-urgence');
  await axe('plan de poussée');
  await p.click('#fl-prev');
  ok(await p.locator('[data-step="poussee"] a[href="#/suivi"]').count() >= 1, 'plan de poussée : lien vers le journal');
});

await section('Accord du journal', async () => {
  await go('#/suivi');
  const labels = {};
  for (const k of ['d', 'r', 's', 'z']) labels[k] = await text('[data-jk="' + k + '"][data-jv="0"]');
  ok(labels.d === 'Aucune' && labels.r === 'Aucune' && labels.s === 'Aucune' && labels.z === 'Bien dormi', 'journal : accord par ligne ' + JSON.stringify(labels));
  await p.click('[data-jk="r"][data-jv="0"]');
  await p.locator('.jtable summary').click();
  ok((await text('.jtable tbody')).includes('Aucune') && !(await text('.jtable tbody')).includes('Aucun '), 'journal : tableau aussi accordé');
});

await section('Cibles autonomes', async () => {
  const small = [];
  let checked = 0;
  for (const h of ['#/', '#/comprendre', '#/soulager', '#/suivi', '#/quiz', '#/avoine', '#/routine', '#/sources', '#/apropos', '#/consulter']) {
    await go(h);
    const r = await p.evaluate(() => {
      const els = [...document.querySelectorAll('header a, header button, main a, main button, main summary, nav a')];
      const bad = []; let count = 0;
      for (const e of els) {
        const q = e.getBoundingClientRect();
        if (!q.width || !q.height) continue;
        // Un lien dans une phrase peut rester en ligne ; un lien seul doit faire 44 × 44.
        const parent = e.parentElement;
        const inline = e.tagName === 'A' && parent && [...parent.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim().length > 0) && getComputedStyle(e).display === 'inline';
        if (inline) continue;
        count++;
        if (q.height < 43.5 || q.width < 43.5) bad.push((e.id || e.textContent.trim().slice(0, 30)) + ' ' + Math.round(q.width) + 'x' + Math.round(q.height));
      }
      return { bad, count };
    });
    checked += r.count;
    small.push(...r.bad.map((x) => h + ' ' + x));
  }
  ok(small.length === 0, 'cibles et liens autonomes ≥ 44 × 44 px (' + checked + ' liens et commandes)' + (small.length ? ' : ' + small.join(', ') : ''));
});

async function cardOverflow() {
  return p.evaluate(() => {
    const bad = [];
    const cards = [...document.querySelectorAll('main .tile, main .stat, main [data-entry], main .entry, main [data-step], main .card')];
    for (const c of cards) {
      const q = c.getBoundingClientRect();
      if (!q.width) continue;
      let over = c.scrollWidth > c.clientWidth + 1;
      const walker = document.createTreeWalker(c, NodeFilter.SHOW_TEXT);
      let node;
      while (walker.nextNode()) {
        if (!nodeValue(walker)) continue;
        const rg = document.createRange(); rg.selectNodeContents(walker.currentNode);
        for (const r of rg.getClientRects()) if (r.width && (r.left < q.left - 1 || r.right > q.right + 1 || r.bottom > q.bottom + 2)) over = true;
      }
      function nodeValue(w) { return w.currentNode.textContent.trim() && !w.currentNode.parentElement.closest('.sr-only'); }
      if (over) bad.push(c.textContent.trim().replace(/\s+/g, ' ').slice(0, 45) + ' (' + c.scrollWidth + '/' + c.clientWidth + ')');
    }
    const doc = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    if (doc > 0) bad.push('page +' + doc);
    return { count: cards.length, bad };
  });
}
await section('Texte 200 %', async () => {
  for (const [w, h] of [[412, 3200]]) {
    await p.setViewportSize({ width: 412, height: 915 });
  }
  for (const route of ['#/', '#/antigrattage', '#/poussee']) {
    await go(route);
    await p.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    await p.waitForTimeout(200);
    const r = await cardOverflow();
    ok(r.count > 0 && !r.bad.length, 'texte 200 % ' + route + ' : chaque carte sans débordement' + (r.bad.length ? ' : ' + r.bad.join(' | ') : ''));
    if (route === '#/') {
      const cols = await p.locator('.tiles').evaluate((e) => getComputedStyle(e).gridTemplateColumns.split(' ').length);
      ok(cols === 1, 'texte 200 % : Explorer sur une seule colonne (' + cols + ')');
      await p.locator('.tile').first().scrollIntoViewIfNeeded();
      await shot('accueil-200');
    }
    await p.evaluate(() => { document.documentElement.style.fontSize = ''; });
  }
  await go('#/');
  const cols = await p.locator('.tiles').evaluate((e) => getComputedStyle(e).gridTemplateColumns.split(' ').length);
  ok(cols === 2, 'texte 100 % : Explorer garde deux colonnes (' + cols + ')');
});

await section('Confidentialité et version', async () => {
  let all = '';
  for (const h of ['#/', '#/antigrattage', '#/poussee', '#/apropos']) { await go(h); all += await p.locator('body').innerHTML(); }
  ok(!/camille|pascal|coulombe/i.test(all), 'aucun prénom');
  ok(!/\bPOEM\b/.test(all), 'POEM absent tant que l’utilisation n’est pas autorisée');
  await go('#/apropos');
  ok((await text()).includes('version 1.2.2'), 'À propos : version 1.2.2');
  const keys = await p.evaluate(async () => { await navigator.serviceWorker.ready; return caches.keys(); });
  ok(keys.includes('peau-eczema-1.2.2'), 'cache du service worker : ' + keys.join(','));
  await ctx.setOffline(true);
  await p.goto(base + '#/poussee', { waitUntil: 'load' });
  await p.waitForTimeout(300);
  ok(await p.locator('[data-flow="poussee"]').count() === 1, 'hors ligne : plan de poussée');
  await p.goto(base + '#/antigrattage', { waitUntil: 'load' });
  await p.waitForTimeout(300);
  ok(await p.locator('[data-flow="antigrattage"]').count() === 1, 'hors ligne : anti-grattage');
  await ctx.setOffline(false);
});

ok(errs.length === 0, 'console : ' + errs.length + ' erreur(s) ou avertissement(s) ' + errs.join(' | '));
console.log((n - fail) + '/' + n + ' réussis, ' + fail + ' échec(s)');
await b.close();
process.exit(fail ? 1 : 0);
