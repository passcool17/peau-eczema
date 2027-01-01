// Contrôles de la 1.2.1. Usage : node tests/v121.mjs [URL]
// Ces contrôles de nouveauté échouent sur la 1.2.0 (70b3349).
import { chromium } from '/workspace/pilier-work/node_modules/playwright-core/index.mjs';
import fs from 'fs';
import { rubbingProblems } from './rubbing.mjs';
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
const wait = () => p.waitForTimeout(180);
const norm = (h) => (!h || h === '#' || h === '#/' ? '#/' : h);
const hash = () => norm(new URL(p.url()).hash);
const fresh = async (h = '#/') => { await p.goto('about:blank'); await p.goto(base + h, { waitUntil: 'networkidle' }); await p.locator('main .view').waitFor(); await wait(); };
const nav = async (h) => { await p.evaluate((h) => { location.hash = h; }, h); await p.waitForFunction((h) => location.hash === h || (h === '#/' && !location.hash), h); await wait(); };
const backInfo = async () => {
  const el = p.locator('main .view > a.back');
  if (!(await el.count())) return { href: '', text: '' };
  return { href: norm(await el.getAttribute('href')), text: (await el.innerText()).trim() };
};
const expectBack = async (href, label, msg) => {
  const x = await backInfo();
  ok(x.href === norm(href) && (!label || x.text === label), msg + ' (' + (x.text || '?') + ' → ' + (x.href || '?') + ')');
};
const browserBack = async () => { await p.goBack(); await p.waitForTimeout(220); };
const clickBack = async () => { await p.locator('main .view > a.back').click(); await p.waitForTimeout(300); };
const shot = async (name) => { if (out) await p.screenshot({ path: out + '/' + name + '.png' }); };

await section('Frottement', async () => {
  await fresh('#/comprendre/cycle');
  const cycle = (await p.locator('#sec-cycle').innerText()).replace(/\s+/g, ' ');
  ok(/tapot/i.test(cycle) && /sans frotter|ne frotte pas/i.test(cycle) && !/frotter doucement/i.test(cycle), 'Comprendre : tapoter doucement, sans frotter');
  const src = await p.locator('#sec-cycle .src-chip').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
  ok(JSON.stringify(src) === JSON.stringify(['#/sources/esc-about', '#/sources/nhs', '#/sources/aad-home']), 'Comprendre : mêmes sources conservées');
  const published = await p.evaluate(async () => {
    const sw = await (await fetch('./sw.js')).text();
    const files = [...sw.matchAll(/'([^']+\.(?:js|html|webmanifest))'/g)].map((m) => m[1]);
    const result = {};
    for (const f of files) result[f] = await (await fetch('./' + f)).text();
    const d = await import('./js/data.js');
    result['data-module'] = JSON.stringify(Object.values(d));
    return result;
  });
  const problems = Object.entries(published).flatMap(([f, t]) => rubbingProblems(t).map((x) => f + ' : ' + x));
  ok(problems.length === 0, 'aucun conseil de frotter dans les textes publiés ' + problems.join(' | '));
  ok(rubbingProblems('Si ça pique, essaie plutôt de frotter doucement la zone avec ton doigt.').length > 0 &&
     rubbingProblems('Frotter peut déclencher l’eczéma. Frotte doucement ta peau.').length > 0 &&
     rubbingProblems('Tamponne, ne frotte pas.').length === 0, 'le contrôle distingue le conseil de frotter du conseil contraire');
  await p.locator('#sec-cycle').scrollIntoViewIfNeeded();
  await shot('comprendre-tapoter');
});

await section('Origine de la page science', async () => {
  await fresh('#/');
  await p.click('[data-view="home"] [data-entry="science"]'); await wait();
  await expectBack('#/', 'Accueil', 'science depuis Accueil');
  const links = await p.locator('.sci-link').evaluateAll((els) => els.map((e) => ({ href: e.getAttribute('href'), id: e.closest('[data-remedy]').id })));
  ok(links.length >= 3, 'liens internes de science : ' + links.length);
  for (const l of links) {
    await fresh('#/');
    await p.click('[data-view="home"] [data-entry="science"]'); await wait();
    await p.locator('#' + l.id).evaluate((e) => { e.open = true; });
    await p.locator('#' + l.id + ' .sci-link').click(); await wait();
    ok(hash() === l.href, 'science → ' + l.href);
    await browserBack();
    ok(hash() === '#/science', 'retour du navigateur vers science');
    await expectBack('#/', 'Accueil', 'science garde Accueil après le détour ' + l.href);
  }
  await browserBack();
  // Rejouer le parcours et remonter avec les boutons de l’appli.
  await fresh('#/');
  await p.click('[data-view="home"] [data-entry="science"]'); await wait();
  await p.locator('#sci-tournesol').evaluate((e) => { e.open = true; });
  await p.locator('#sci-tournesol .sci-link').click(); await wait();
  await p.locator('[data-view="soothe"] > [data-entry="science"]').click(); await wait();
  // Une nouvelle ouverture depuis Soulager a pour origine immédiate Soulager.
  await expectBack('#/soulager/test', 'Soulager', 'nouvelle ouverture de science depuis Soulager');
  await clickBack();
  ok(hash() === '#/soulager/test', 'retour vers Soulager');
  await browserBack();
  ok(hash() === '#/science', 'le navigateur revient à la première page science');
  await expectBack('#/', 'Accueil', 'la première page science garde son origine Accueil');

  await fresh('#/');
  await p.click('[data-view="home"] [data-entry="science"]'); await wait();
  await nav('#/soulager/trempe');
  await p.goForward().catch(() => {});
  await browserBack();
  await p.reload({ waitUntil: 'networkidle' }); await wait();
  await expectBack('#/', 'Accueil', 'science garde Accueil après détour et rechargement');
  await p.goForward(); await wait();
  await browserBack();
  await expectBack('#/', 'Accueil', 'science garde Accueil après avant et arrière');
  await shot('science-retour-accueil');
  await clickBack();
  ok(hash() === '#/', 'bouton science : retour réel à Accueil');

  await fresh('#/soulager');
  await p.click('[data-view="soothe"] > [data-entry="science"]'); await wait();
  await p.locator('#sci-ceramides .src-chip').first().click(); await wait();
  await clickBack();
  await expectBack('#/soulager', 'Soulager', 'science → sources → science garde Soulager');
  await clickBack();
  ok(hash() === '#/soulager', 'bouton science : retour réel à Soulager');

  for (const origin of ['#/quiz', '#/suivi', '#/apropos']) {
    await fresh(origin);
    await nav('#/science');
    const x = await backInfo();
    ok(x.href === origin, 'science ouvert depuis ' + origin + ' : ' + x.href);
  }
  await fresh('#/science');
  await expectBack('#/soulager', 'Soulager', 'science ouvert directement : retour par défaut');
});

await section('Retour depuis Sources', async () => {
  const routes = [
    ['#/', 'Accueil'], ['#/comprendre', 'Comprendre'], ['#/comprendre/cycle', 'Comprendre'],
    ['#/soulager', 'Soulager'], ['#/soulager/coco', 'Soulager'], ['#/avoine', 'Bain d’avoine'],
    ['#/science', 'Traitements naturels'], ['#/consulter', 'Quand consulter'],
    ['#/antigrattage', 'Ça pique ?'], ['#/poussee', 'Plan de poussée'],
    ['#/apropos', 'À propos'], ['#/routine', 'Ma routine du jour'],
  ];
  for (const [route, label] of routes) {
    await fresh(route);
    const chip = p.locator('main .src-chip, main a[href="#/sources"]').first();
    let used = false;
    if (await chip.count()) {
      const visible = await p.evaluate(() => {
        document.querySelectorAll('main details').forEach((d) => { d.open = true; });
        return [...document.querySelectorAll('main .src-chip, main a[href="#/sources"]')].findIndex((e) => e.getClientRects().length && e.checkVisibility());
      });
      if (visible >= 0) {
        await p.locator('main .src-chip, main a[href="#/sources"]').nth(visible).click();
        await wait(); used = true;
      }
    }
    if (!used) await nav('#/sources/aad-home');
    ok(hash().startsWith('#/sources'), route + ' → Sources' + (used ? ' par un lien' : ''));
    await expectBack(route, label, 'Sources → ' + route);
    await clickBack();
    ok(hash() === norm(route), 'retour réel depuis Sources vers ' + route + ' (' + hash() + ')');
  }

  await fresh('#/suivi');
  await nav('#/sources');
  await expectBack('#/suivi', 'Mon suivi', 'Sources depuis Mon suivi');
  await fresh('#/quiz');
  await p.click('#q-start');
  await p.click('[data-answer="0"]');
  await p.locator('.explain .src-chip').first().click(); await wait();
  await expectBack('#/quiz', 'Quiz', 'Sources depuis une question du quiz');
  await clickBack();
  ok(hash() === '#/quiz' && await p.locator('.explain').isVisible(), 'retour à la même question du quiz');

  await fresh('#/comprendre');
  await p.locator('[data-word]').first().click();
  await p.locator('#sheet .src-chip').first().click(); await wait();
  await expectBack('#/comprendre', 'Comprendre', 'Sources depuis un mot du lexique');
  await clickBack();
  ok(hash() === '#/comprendre', 'retour vers Comprendre après le lexique');

  await fresh('#/');
  await nav('#/poussee');
  const step = await p.locator('[data-step="poussee"] h2').innerText();
  await p.click('#fl-next');
  const step2 = await p.locator('[data-step="poussee"] h2').innerText();
  await p.locator('[data-step="poussee"] .src-chip').first().click(); await wait();
  await clickBack();
  ok(await p.locator('[data-step="poussee"] h2').innerText() === step2 && step !== step2, 'retour depuis Sources à la même étape du plan de poussée');

  await fresh('#/');
  await p.click('[data-view="home"] [data-entry="science"]'); await wait();
  await p.click('#sci-tab-mythes');
  const card = p.locator('#sci-mythe-olive');
  await card.evaluate((e) => { e.open = true; });
  await card.locator('.src-chip').first().scrollIntoViewIfNeeded(); await wait();
  await card.locator('.src-chip').first().click(); await wait();
  await p.locator('main .view > a.back').scrollIntoViewIfNeeded();
  await shot('sources-retour-science');
  await p.reload({ waitUntil: 'networkidle' }); await wait();
  await expectBack('#/science', 'Traitements naturels', 'Sources garde son origine après rechargement');
  await clickBack();
  ok(hash() === '#/science', 'Sources → science après rechargement');
  await expectBack('#/', 'Accueil', 'science garde Accueil après Sources et rechargement');

  await fresh('#/');
  await p.click('[data-view="home"] [data-entry="science"]'); await wait();
  await p.click('#sci-tab-mythes');
  await card.evaluate((e) => { e.open = true; });
  await card.locator('.src-chip').first().scrollIntoViewIfNeeded(); await wait();
  const before = await p.evaluate(() => scrollY);
  await card.locator('.src-chip').first().click(); await wait();
  await nav('#/sources/aad-home');
  await expectBack('#/science', 'Traitements naturels', 'deux pages Sources successives : retour à science');
  await clickBack();
  const after = await p.evaluate(() => scrollY);
  ok(await card.isVisible() && await card.evaluate((e) => e.open) && Math.abs(after - before) < 80, 'Sources ramène à la même fiche ouverte (' + Math.round(before) + ' → ' + Math.round(after) + ')');
  await expectBack('#/', 'Accueil', 'science garde Accueil après le retour des Sources');
  await shot('science-meme-fiche');

  await fresh('#/science');
  await nav('#/sources');
  await nav('#/consulter');
  await nav('#/sources/nhs');
  await expectBack('#/consulter', 'Quand consulter', 'Sources : nouvelle origine après une autre page');
  await browserBack();
  await browserBack();
  await expectBack('#/science', 'Traitements naturels', 'Sources précédentes : origine restaurée par le navigateur');

  await fresh('#/sources');
  await expectBack('#/', 'Accueil', 'Sources ouvertes directement : Accueil');
  await clickBack();
  ok(hash() === '#/', 'Sources directes : retour réel à Accueil');
});

await section('Accessibilité et version', async () => {
  await fresh('#/');
  await p.click('[data-view="home"] [data-entry="science"]'); await wait();
  await p.locator('#sci-ceramides .src-chip').first().click(); await wait();
  await p.addScriptTag({ content: fs.readFileSync('/workspace/pilier-work/node_modules/axe-core/axe.min.js', 'utf8') });
  const v = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] })).violations.map((x) => x.id));
  ok(v.length === 0, 'axe Sources ' + v.join(','));
  await p.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  const r = await p.locator('main a.back').boundingBox();
  ok(r && r.height >= 43.5 && r.width >= 43.5 && await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), 'retour Sources à 200 % : cible et aucun débordement');
  await p.evaluate(() => { document.documentElement.style.fontSize = ''; });
  await p.reload({ waitUntil: 'networkidle' }); await wait();
  await p.keyboard.press('Tab');
  await p.keyboard.press('Enter');
  ok(await p.evaluate(() => document.activeElement?.id) === 'main' && hash().startsWith('#/sources'), 'lien d’évitement sur Sources');

  await nav('#/apropos');
  ok((await p.locator('main').innerText()).includes('version 1.2.3'), 'À propos : version 1.2.3');
  await p.evaluate(() => navigator.serviceWorker.ready);
  await p.reload({ waitUntil: 'networkidle' });
  const keys = await p.evaluate(() => caches.keys());
  ok(keys.length === 1 && keys[0] === 'peau-eczema-1.2.3', 'cache du service worker : ' + keys.join(','));
  ok(await p.locator('meta[property="og:image"]').count() === 1 && await p.locator('meta[name="twitter:card"][content="summary_large_image"]').count() === 1, 'balises de partage conservées');
});
ok(errs.length === 0, 'console : ' + errs.length + ' erreur(s) ou avertissement(s) ' + errs.join(' | '));
console.log((n - fail) + '/' + n + ' réussis, ' + fail + ' échec(s)');
await b.close();
process.exit(fail ? 1 : 0);
