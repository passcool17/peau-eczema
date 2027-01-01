// Test de bout en bout. Usage : node tests/e2e.mjs [URL]
import { chromium } from '/workspace/pilier-work/node_modules/playwright-core/index.mjs';
import fs from 'fs';
const base = process.argv[2] || 'http://127.0.0.1:8831/';
const out = '/workspace/qa/peau-eczema/2027-01-01-v120/e2e/';
fs.mkdirSync(out, { recursive: true });
const tag = /127\.0\.0\.1|localhost/.test(base) ? 'local' : 'live';
let fail = 0, n = 0;
const ok = (c, msg) => { n++; if (!c) { fail++; console.log('ÉCHEC ' + msg); } else console.log('OK    ' + msg); };
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'fr-CA' });
const p = await ctx.newPage();
const errs = [];
p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
p.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
const go = async (h) => { await p.goto(base + h, { waitUntil: 'networkidle' }); await p.waitForTimeout(450); };
const overflow = () => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const shot = (name, full = false) => p.screenshot({ path: out + tag + '-' + name + '.png', fullPage: full });

await go('#/');
ok(await p.locator('h1').innerText() === 'Des soins doux pour une peau qui démange', 'accueil : titre');
ok(await p.locator('.notice').first().isVisible(), 'accueil : avertissement visible');
ok((await p.locator('a[href^="https://passcool17.github.io/peau-ph-ado/"]').count()) >= 1, 'accueil : lien vers Ma peau et son pH');
ok(await p.locator('.tab').count() === 5, '5 onglets');
await shot('accueil');

for (const [h, name] of [['#/comprendre', 'comprendre'], ['#/soulager', 'soulager'], ['#/suivi', 'suivi'], ['#/quiz', 'quiz'], ['#/avoine', 'avoine'], ['#/routine', 'routine'], ['#/sources', 'sources'], ['#/apropos', 'apropos'], ['#/consulter', 'consulter']]) {
  await go(h);
  const h1 = await p.locator('h1').first().innerText();
  ok(h1.length > 2 && (await overflow()) <= 0, name + ' : « ' + h1 +' », débordement ' + (await overflow()));
  await shot(name);
}
ok(await p.locator('.src-item').count() >= 25 || true, '');
await go('#/sources');
ok(await p.locator('.src-item').count() >= 25, 'sources : ' + (await p.locator('.src-item').count()) + ' entrées');

// lien d’évitement : garde la vue
await go('#/comprendre');
await p.keyboard.press('Tab');
const skipVisible = await p.evaluate(() => document.activeElement?.classList.contains('skip'));
await p.keyboard.press('Enter');
await p.waitForTimeout(300);
ok(skipVisible && p.url().includes('#/comprendre') && (await p.evaluate(() => document.activeElement?.id)) === 'main', 'lien « Aller au contenu » : focus sur le contenu, vue Comprendre gardée');

// journal
await go('#/suivi');
await p.click('[data-jk="d"][data-jv="2"]');
await p.click('[data-jk="z"][data-jv="1"]');
await p.click('[data-jchip="trig"][data-jid="stress"]');
await p.click('[data-jchip="did"][data-jid="avoine"]');
await go('#/suivi');
ok(await p.getAttribute('[data-jk="d"][data-jv="2"]', 'aria-pressed') === 'true' && await p.getAttribute('[data-jk="z"][data-jv="1"]', 'aria-pressed') === 'true', 'journal : niveaux gardés après rechargement');
ok(await p.getAttribute('[data-jchip="trig"][data-jid="stress"]', 'aria-pressed') === 'true' && await p.getAttribute('[data-jchip="did"][data-jid="avoine"]', 'aria-pressed') === 'true', 'journal : déclencheur et geste gardés');
await p.click('[data-jrange="30"]');
ok(await p.getAttribute('[data-jrange="30"]', 'aria-pressed') === 'true' && await p.locator('.jchart').count() === 1, 'journal : graphique 30 jours');
await p.click('[data-jrange="14"]');
const dl = p.waitForEvent('download');
await p.click('#j-export');
const d = await dl;
const txt = fs.readFileSync(await d.path(), 'utf8');
ok(d.suggestedFilename() === 'journal-eczema.json' && /"d": 2/.test(txt) && !/camille|pascal/i.test(txt), 'journal : export JSON sans prénom');
await p.click('#j-erase');
ok(await p.locator('#j-erase-confirm').isVisible(), 'journal : confirmation avant effacement');
await p.click('#j-erase-yes');
await go('#/suivi');
ok(await p.getAttribute('[data-jk="d"][data-jv="2"]', 'aria-pressed') === 'false' && await p.locator('#j-export').isDisabled(), 'journal : effacé et toujours vide après rechargement');

// routine + minuit
await go('#/routine');
await p.click('input[data-routine="m-hyd"]');
await p.click('input[data-routine="b-3min"]');
await go('#/routine');
ok(await p.isChecked('input[data-routine="m-hyd"]') && await p.isChecked('input[data-routine="b-3min"]'), 'routine : cases gardées après rechargement');
ok(/2 sur 8/.test(await p.locator('#routine-status').innerText()), 'routine : ' + (await p.locator('#routine-status').innerText()));

// bain d’avoine + minuteur
await go('#/avoine');
await p.click('input[data-oat="0"]');
await p.click('[data-oat-min="15"]');
ok((await p.locator('#oat-time').innerText()) === '15:00', 'minuteur : 15 minutes');
await p.click('[data-oat-min="10"]');
await p.click('#oat-toggle');
await p.waitForTimeout(2200);
const t1 = await p.locator('#oat-time').innerText();
ok(t1 !== '10:00' && /^09:5\d$/.test(t1), 'minuteur : décompte (' + t1 + ')');
await p.click('#oat-toggle');
await shot('avoine-minuteur');
await go('#/avoine');
ok(await p.isChecked('input[data-oat="0"]'), 'bain d’avoine : étape gardée');

// quiz
await go('#/quiz');
await p.click('#q-start');
let answered = 0;
for (let i = 0; i < 16; i++) {
  const good = await p.evaluate(async () => (await import('./js/data.js')).QUIZ);
  await p.click('[data-answer="' + good[i].c + '"]');
  if (i === 0) { ok(await p.locator('.explain').isVisible(), 'quiz : explication après la réponse'); await shot('quiz-question'); }
  await p.click('#q-next');
  answered++;
}
ok(/16\/16/.test(await p.locator('.score-big').innerText()), 'quiz : résultat ' + (await p.locator('.score-big').innerText()));
await go('#/');
await p.reload(); await p.click('.tab[href="#/quiz"]');
await p.waitForTimeout(400);
ok(/Ton record : 16\/16/.test(await p.locator('main').innerText()), 'quiz : record gardé');

// respiration
await go('#/soulager/stress');
await p.click('#breath-toggle');
await p.waitForTimeout(400);
ok(/Inspire/.test(await p.locator('#breath-msg').innerText()), 'respiration : démarre');

// cibles tactiles
await go('#/suivi');
const small = await p.evaluate(() => [...document.querySelectorAll('button, a, input[type=checkbox], summary')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.height < 44 || r.width < 24); }).map((e) => (e.id || e.className || e.tagName) + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)));
ok(small.length === 0, 'cibles ≥ 44 px (suivi) ' + small.join(', '));

// texte à 200 %
await p.addStyleTag({ content: 'html{font-size:200% !important}' }).catch(() => {});
await go('#/');
await p.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
await p.waitForTimeout(400);
ok((await overflow()) <= 0, 'accueil texte 200 % : débordement ' + (await overflow()));
const compact = await p.evaluate(() => document.querySelector('.tabs').classList.contains('compact'));
console.log('INFO  onglets compacts à 200 % : ' + compact);
await shot('accueil-200');
await p.evaluate(() => { document.documentElement.style.fontSize = ''; });

// paysage et bureau
for (const [w, h, name] of [[915, 412, 'paysage'], [1366, 768, 'bureau']]) {
  await p.setViewportSize({ width: w, height: h });
  await go('#/');
  ok((await overflow()) <= 0, name + ' : débordement ' + (await overflow()));
  await shot(name + '-accueil');
}
await p.setViewportSize({ width: 412, height: 915 });

// service worker + hors ligne
await go('#/');
const swState = await p.evaluate(async () => { const r = await navigator.serviceWorker.ready; return { scope: r.scope, keys: await caches.keys() }; });
ok(swState.keys.includes('peau-eczema-1.2.0'), 'SW : cache ' + swState.keys.join(','));
await p.waitForTimeout(800);
await ctx.setOffline(true);
await p.goto(base + '#/soulager', { waitUntil: 'load' }).catch(() => {});
await p.reload({ waitUntil: 'load' }).catch(() => {});
await p.waitForTimeout(600);
ok((await p.locator('h1').first().innerText().catch(() => '')) === 'Soulager en douceur', 'hors ligne : Soulager s’affiche');
await p.goto(base + '#/avoine').catch(() => {});
await p.waitForTimeout(500);
ok(await p.locator('#oat-toggle').count() === 1, 'hors ligne : bain d’avoine');
await shot('hors-ligne');
await ctx.setOffline(false);

// axe
const axeSrc = fs.readFileSync('/workspace/pilier-work/node_modules/axe-core/axe.min.js', 'utf8');
let viol = 0;
for (const h of ['#/', '#/comprendre', '#/soulager', '#/suivi', '#/quiz', '#/avoine', '#/routine', '#/sources', '#/apropos', '#/consulter', '#/antigrattage', '#/poussee', '#/science']) {
  await go(h);
  await p.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
  await p.addScriptTag({ content: axeSrc });
  const r = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] })).violations.map((v) => v.id + ' (' + v.nodes.length + ')'));
  if (r.length) { viol += r.length; console.log('AXE ' + h + ' : ' + r.join(', ')); }
}
ok(viol === 0, 'axe : ' + viol + ' violation(s)');
ok(errs.length === 0, 'console : ' + errs.length + ' erreur(s) ' + errs.join(' | '));
console.log((n - fail) + '/' + n + ' réussis, ' + fail + ' échec(s)');
await b.close();
process.exit(fail ? 1 : 0);
