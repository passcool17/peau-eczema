// Contrôles de la 1.2.0. Usage : node tests/v120.mjs [URL]
// Les contrôles de nouveauté échouent sur la 1.1.0 (d192858).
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
const go = async (h) => { await p.goto(base + h, { waitUntil: 'networkidle' }); await p.waitForTimeout(150); };
const text = async (s = 'main') => (await p.locator(s).first().innerText()).replace(/\s+/g, ' ').replace(/[\u00a0\u202f]/g, ' ');
const norm = (s) => s.replace(/[’']/g, "'").replace(/[\u00a0\u202f]/g, ' ');
const shot = async (name) => { if (out) await p.screenshot({ path: out + '/' + name + '.png' }); };
const groups = {
  preuves: [
    ['ceramides', /céramides/i], ['bains', /bain/i], ['tournesol', /tournesol/i],
    ['vitamine-d', /vitamine D/i], ['javel', /Javel/i],
  ],
  'pas-prouve': [
    ['probiotiques', /probiotiques/i], ['omega-3', /oméga-3/i], ['onagre', /onagre/i],
    ['soie', /soie/i], ['suif', /suif/i], ['karite', /karité/i],
    ['aloes', /aloès/i], ['miel', /miel/i], ['adoucisseurs', /adoucisseurs/i], ['ricin', /ricin/i], ['quercetine', /quercétine/i],
  ],
  mythes: [
    ['mythe-regimes', /carnivore/i], ['mythe-nigelle', /nigelle/i], ['mythe-olive', /olive/i],
    ['mythe-intestin', /intestin/i], ['mythe-remplacement', /prescri/i], ['mythe-ricin', /ricin/i],
  ],
};
const cochrane = /cochrane|(?:id=|pubmed\/|pubmed\.ncbi\.nlm\.nih\.gov\/)(?:18254073|22336810|23633319|25598014|28166390|30480774)\b/i;
let rendered = '';
const emergency = 'Appelle le 911 si tu as de la difficulté à respirer, ou si ton visage ou tes lèvres enflent.';

await section('Navigation', async () => {
  await go('#/');
  const home = p.locator('[data-view="home"] [data-entry="science"][href="#/science"]');
  ok(await home.count() === 1 && await home.isVisible(), 'Accueil Explorer : lien vers la nouvelle page');
  if (await home.count()) {
    await home.click(); await p.waitForTimeout(200);
  } else await go('#/science');
  ok(norm(await text('h1')) === 'Traitements naturels : ce que dit la science', 'nouvelle page présente depuis l’accueil');
  await go('#/soulager');
  const so = p.locator('main a[href="#/science"]').first();
  ok(await so.count() === 1 && await so.isVisible(), 'Soulager : lien vers la nouvelle page');
  if (await so.count()) await so.click();
  await p.waitForTimeout(200);
  ok(await p.locator('[data-view="science"]').count() === 1 && await p.locator('.notice').count() === 1, 'Soulager ouvre la nouvelle page avec l’avertissement');
});

await section('Contenu et sources', async () => {
  await go('#/science');
  const sources = await p.evaluate(async () => (await import('./js/data.js')).SOURCES);
  for (const [g, items] of Object.entries(groups)) {
    const tab = p.locator('[role="tab"][data-science="' + g + '"]');
    ok(await tab.count() === 1, 'onglet ' + g);
    if (await tab.count()) await tab.click();
    const panel = p.locator('[data-science-panel="' + g + '"]');
    ok(await panel.count() === 1 && await panel.isVisible(), 'groupe visible ' + g);
    const ids = await p.locator('[data-science-panel="' + g + '"] [data-remedy]').evaluateAll((els) => els.map((e) => e.dataset.remedy));
    ok(ids.length === items.length && items.every(([id]) => ids.includes(id)), g + ' : ' + items.length + ' fiches attendues (' + ids.length + ')');
    for (const [id, re] of items) {
      const card = p.locator('[data-remedy="' + id + '"]');
      if (!(await card.count())) { ok(false, id + ' : fiche et source présentes'); continue; }
      if (!(await card.evaluate((e) => e.open))) await card.locator('summary').click();
      const info = await card.evaluate((e) => ({
        title: e.querySelector('summary')?.textContent || '',
        text: e.textContent,
        visible: e.getBoundingClientRect().height > 0,
        links: [...e.querySelectorAll('.src-chip')].map((a) => ({ id: a.getAttribute('href').split('/').pop(), visible: a.getBoundingClientRect().width > 0 })),
      }));
      const valid = info.links.length > 0 && info.links.every((l) => l.visible && sources.some((s) => s.id === l.id && /^https:\/\//.test(s.url)));
      ok(info.visible && re.test(info.title + ' ' + info.text) && valid, id + ' : fiche visible avec source (' + info.links.map((l) => l.id).join(', ') + ')');
    }
    rendered += await p.locator('body').innerHTML();
  }
  const all = norm(await p.locator('main').textContent());
  ok(/avant-bras/i.test(await p.locator('[data-remedy="tournesol"]').textContent()), 'tournesol : test sur l’avant-bras');
  const jav = await p.locator('[data-remedy="javel"]').textContent();
  ok(/médecin/i.test(jav) && /seule/i.test(jav) && /ne|jamais/i.test(jav), 'eau de Javel : médecin seulement, jamais seule');
  ok(/pharmacien|médecin|professionnel/i.test(await p.locator('[data-remedy="vitamine-d"]').textContent()), 'vitamine D : parler à un professionnel');
  ok(/stéroïdes|corticostéroïdes|cortisone/i.test(await p.locator('[data-remedy="mythe-remplacement"]').textContent()), 'crèmes « naturelles » : médicaments cachés');
  ok(all.length > 100, 'contenu de la page lu');
});

await section('Huile de ricin (1.2.2)', async () => {
  await p.setViewportSize({ width: 412, height: 915 });
  await p.goto('about:blank');
  await go('#/');
  await p.click('[data-view="home"] [data-entry="science"]');
  await p.waitForTimeout(200);
  await p.click('#sci-tab-pas-prouve');
  const card = p.locator('[data-science-panel="pas-prouve"] [data-remedy="ricin"]');
  const found = await card.count();
  ok(found === 1 && await card.isVisible(), 'huile de ricin : fiche présente dans Pas prouvé');
  if (found !== 1) return;
  if (!(await card.evaluate((e) => e.open))) await card.locator('summary').click();
  const t = norm(await card.innerText());
  ok(/huile de ricin/i.test(t) && /aucun essai contrôlé/i.test(t) && /émollient/i.test(t), 'huile de ricin : aucun essai contrôlé, simple émollient');
  ok(/acide ricinoléique/i.test(t) && /dermatite allergique de contact/i.test(t), 'huile de ricin : risque d’allergie expliqué');
  ok(/peau saine/i.test(t) && /plusieurs jours/i.test(t) && /adulte de confiance/i.test(t), 'huile de ricin : test sur peau saine et adulte de confiance');
  ok(/jamais/i.test(t) && /suinte/i.test(t) && /fissurée/i.test(t) && /infectée/i.test(t), 'huile de ricin : jamais sur peau suintante, fissurée ou infectée');
  const expected = [
    ['mnt-castor', 'https://www.medicalnewstoday.com/articles/castor-oil-for-eczema'],
    ['castor-allergy', 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=19958732&rettype=abstract&retmode=text'],
    ['aad-test', 'https://www.aad.org/public/everyday-care/skin-care-secrets/prevent-skin-problems/test-skin-care-products'],
    ['aad-weep', 'https://www.aad.org/public/diseases/eczema/insider/weeping-eczema'],
  ];
  const hrefs = await card.locator('.src-chip').evaluateAll((els) => els.filter((e) => e.checkVisibility()).map((e) => e.getAttribute('href')));
  ok(JSON.stringify(hrefs) === JSON.stringify(expected.map(([id]) => '#/sources/' + id)), 'huile de ricin : liens vers ses sources (' + hrefs.join(', ') + ')');
  for (const [id, url] of expected) {
    await card.locator('.src-chip[href="#/sources/' + id + '"]').click();
    await p.locator('#src-' + id).waitFor({ state: 'visible' });
    const item = p.locator('#src-' + id);
    const links = await item.locator('a').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
    const details = await item.innerText();
    ok(links.includes(url) && details.includes(' · ') && await item.locator('a').first().isVisible(), 'huile de ricin : source ' + id + ' dans le tableau');
    await p.locator('main .view > a.back').click();
    await card.waitFor({ state: 'visible' });
  }
  await card.evaluate((e) => window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 84));
  await p.evaluate(() => document.fonts.ready);
  await shot('huile-de-ricin');
  if (out) await card.screenshot({ path: out + '/huile-de-ricin-fiche.png' });
  await p.addScriptTag({ content: fs.readFileSync('/workspace/pilier-work/node_modules/axe-core/axe.min.js', 'utf8') });
  const violations = await p.evaluate(async () => (await axe.run(document.querySelector('#sci-ricin'), { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] })).violations.map((x) => x.id));
  ok(violations.length === 0, 'huile de ricin : axe ' + violations.join(','));
  await p.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  ok(await card.evaluate((e) => e.scrollWidth <= e.clientWidth + 1) && await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), 'huile de ricin : aucun débordement à 200 %');
  await p.evaluate(() => { document.documentElement.style.fontSize = ''; });

  await p.click('#sci-tab-mythes');
  const myth = p.locator('[data-science-panel="mythes"] [data-remedy="mythe-ricin"]');
  ok(await myth.count() === 1, 'huile de ricin : mythe présent');
  if (await myth.count()) {
    await myth.locator('summary').click();
    const mt = norm(await myth.innerText());
    ok(/huile de ricin/i.test(mt) && /aucune preuve/i.test(mt) && await myth.locator('.src-chip[href="#/sources/mnt-castor"]').isVisible(), 'huile de ricin : mythe avec sa source');
    if (out) await myth.screenshot({ path: out + '/huile-de-ricin-mythe.png' });
  }
});

await section('Interactions', async () => {
  await go('#/science');
  const first = p.locator('#sci-tab-preuves');
  await first.focus();
  await p.keyboard.press('ArrowRight');
  ok(await p.locator('#sci-tab-pas-prouve').getAttribute('aria-selected') === 'true' && await p.evaluate(() => document.activeElement.id) === 'sci-tab-pas-prouve', 'onglets : flèche droite et focus');
  await p.keyboard.press('End');
  ok(await p.locator('#sci-tab-mythes').getAttribute('aria-selected') === 'true', 'onglets : touche Fin');
  await p.keyboard.press('Home');
  ok(await first.getAttribute('aria-selected') === 'true', 'onglets : touche Début');
  const card = p.locator('[data-remedy="tournesol"]');
  const before = await card.evaluate((e) => e.open);
  await card.locator('summary').click();
  ok(await card.evaluate((e) => e.open) !== before, 'une fiche s’ouvre au toucher');
  await p.click('#sci-all');
  const states = await p.locator('[data-science-panel="preuves"] [data-remedy]').evaluateAll((els) => els.map((e) => e.open));
  ok(states.every((x) => x === states[0]), 'commande pour ouvrir ou fermer toutes les fiches');
  await p.click('#sci-all');
  const next = await p.locator('[data-science-panel="preuves"] [data-remedy]').evaluateAll((els) => els.map((e) => e.open));
  ok(next.every((x) => x === !states[0]), 'commande inverse toutes les fiches');

  const choices = p.locator('[data-guess]');
  ok(await choices.count() === 3, 'activité Prouvé ? : trois choix');
  const answer = await p.evaluate(async () => { const d = await import('./js/data.js'); return d.SCIENCE.items.find((x) => x.id === d.SCIENCE.guess[0]).group; });
  await p.click('[data-guess="' + answer + '"]');
  ok(await p.locator('#sci-feedback').isVisible() && await p.locator('#sci-feedback .src-chip').count() > 0, 'activité Prouvé ? : explication et source après la réponse');
  await p.click('#sci-next');
  ok(await p.locator('[data-guess]').count() === 3 && await p.locator('#sci-feedback').count() === 0, 'activité Prouvé ? : carte suivante');
  await p.click('[data-guess="mythes"]');
  ok(await p.locator('#sci-feedback').isVisible(), 'activité Prouvé ? : deuxième réponse');
  await p.click('#sci-next');
  await p.click('[data-guess="preuves"]');
  await p.click('#sci-next');
  ok(await p.locator('#sci-restart').isVisible(), 'activité Prouvé ? : fin de l’activité');
  await p.click('#sci-restart');
  ok(await p.locator('[data-guess]').count() === 3, 'activité Prouvé ? : recommencer');
});

await section('Urgence', async () => {
  for (const h of ['#/consulter', '#/comprendre', '#/soulager']) {
    await go(h);
    ok(norm(await text('.urgent')).includes(norm(emergency)), 'exemple 911 dans l’encadré urgent ' + h);
    rendered += await p.locator('body').innerHTML();
  }
  await go('#/consulter');
  const c = await text('.consult');
  ok(['Parles-en à un adulte de confiance', 'Info-Santé 811, option 1', 'Si tu as un problème grave ou urgent, appelle le 911 ou va à l’urgence.', 'cloques douloureuses', 'croûtes jaunes'].every((s) => c.includes(s)), 'textes existants de consultation, 811 et 911 conservés');
  ok(await p.locator('.consult a[href="tel:811"]').count() === 1 && await p.locator('.consult a[href="tel:911"]').count() === 1, 'liens téléphoniques 811 et 911');
  await p.locator('.urgent').scrollIntoViewIfNeeded();
  await shot('urgence-911');
  await go('#/poussee');
  for (let i = 0; i < 10 && !(await p.locator('.urgent').count()); i++) {
    if (!(await p.locator('#fl-next').count())) break;
    await p.click('#fl-next'); await p.waitForTimeout(100);
  }
  ok(await p.locator('.urgent').count() === 1 && norm(await text('.urgent')).includes(norm(emergency)), 'plan de poussée : exemple 911');
});

await section('Cohérence et quiz', async () => {
  const d = await p.evaluate(async () => {
    const x = await import('./js/data.js');
    return { VERSION: x.VERSION, SOOTHE: x.SOOTHE, AVOID: x.AVOID, QUIZ: x.QUIZ };
  });
  const bath = JSON.stringify(d.SOOTHE.find((s) => s.id === 'bain'));
  ok(/chaque jour|tous les jours/i.test(bath) && /semaine/i.test(bath), 'fiche des bains : fréquence expliquée');
  const hyd = JSON.stringify(d.SOOTHE.find((s) => s.id === 'trempe'));
  ok(/céramides/i.test(hyd), 'fiche d’hydratation : céramides');
  const coco = d.SOOTHE.find((s) => s.id === 'coco');
  ok(JSON.stringify(coco.src) === JSON.stringify(['vco', 'aad-test']), 'huile de coco : sources existantes conservées');
  const avoid = JSON.stringify(d.AVOID);
  ok(/olive/i.test(avoid) && /nigelle/i.test(avoid) && /carnivore/i.test(avoid), 'liste à éviter enrichie');
  ok(d.QUIZ.length === 16 && d.QUIZ.slice(13).every((q) => q.src.length && q.why), 'quiz : 3 nouvelles questions avec sources');
  await go('#/quiz');
  await p.evaluate(() => localStorage.setItem('eczema.v1', JSON.stringify({ days: {}, quizBest: 11, quizLast: 9 })));
  await p.reload({ waitUntil: 'networkidle' });
  ok((await text()).includes('11/13'), 'ancien record du quiz affiché sur 13');
  await go('#/');
  ok((await text()).includes('11/13'), 'accueil : ancien record affiché sur 13');
  await go('#/quiz');
  await p.click('#q-start');
  for (let i = 0; i < d.QUIZ.length; i++) {
    await p.click('[data-answer="' + (i < 13 ? d.QUIZ[i].c : (d.QUIZ[i].c + 1) % 3) + '"]');
    if (i >= 13) ok(await p.locator('.explain .src-chip').count() > 0, 'nouvelle question ' + (i + 1) + ' : explication sourcée');
    await p.click('#q-next');
  }
  ok((await text('.score-big')).includes('13/16'), 'nouveau quiz terminé : 13/16');
  await go('#/quiz');
  await p.reload({ waitUntil: 'networkidle' });
  ok((await text()).includes('13/16'), 'nouveau record affiché sur 16');
  if (await p.locator('#q-restart').count()) await p.click('#q-restart'); else await p.click('#q-start');
  for (let i = 0; i < d.QUIZ.length; i++) {
    await p.click('[data-answer="' + ((d.QUIZ[i].c + 1) % 3) + '"]');
    await p.click('#q-next');
  }
  await go('#/quiz');
  await p.reload({ waitUntil: 'networkidle' });
  ok((await text()).includes('13/16'), 'meilleur record conservé après un moins bon résultat');
  const saved = await p.evaluate(() => JSON.parse(localStorage.getItem('eczema.v1')));
  ok(saved.quizBest === 13, 'score enregistré');
});

await section('Sources, confidentialité et partage', async () => {
  await go('#/sources');
  rendered += await p.locator('body').innerHTML();
  const files = await p.evaluate(async () => {
    const d = await import('./js/data.js');
    const sw = await (await fetch('./sw.js', { cache: 'no-store' })).text();
    const paths = [...sw.matchAll(/'([^']+\.(?:js|html|webmanifest|svg|css))'/g)].map((m) => m[1]);
    let content = sw;
    for (const f of new Set(['./index.html', './manifest.webmanifest', ...paths])) {
      const r = await fetch(f.startsWith('./') ? f : './' + f);
      content += await r.text();
    }
    return { content, urls: d.SOURCES.map((s) => s.url), sources: d.SOURCES };
  });
  const combined = rendered + files.content;
  ok(!cochrane.test(combined) && !files.sources.some((s) => cochrane.test(s.url + s.title + s.org)), 'aucune source ni adresse Cochrane, y compris les revues Cochrane hébergées sur PubMed');
  ok(!/camille|pascal|coulombe/i.test(combined), 'aucun prénom ni détail personnel');
  ok(!/\bPOEM\b|Patient-Oriented Eczema Measure/i.test(combined), 'POEM absent');
  ok(await p.locator('meta[property="og:image"][content="https://passcool17.github.io/peau-eczema/og-card.png"]').count() === 1 && await p.locator('meta[name="twitter:card"][content="summary_large_image"]').count() === 1, 'balises Open Graph et Twitter conservées');
  const og = await p.evaluate(async () => { const r = await fetch('./og-card.png'); const im = await createImageBitmap(await r.blob()); return [r.status, im.width, im.height]; });
  ok(og.join(',') === '200,1200,630', 'og-card.png : ' + og.join(' '));
  const ids = files.sources.map((s) => s.id);
  const unused = await p.evaluate(() => [...document.querySelectorAll('.src-item')].filter((e) => !e.querySelector('.used')).map((e) => e.id));
  ok(unused.length === 0 && new Set(ids).size === ids.length, 'chaque source est unique et utilisée ' + unused.join(','));
});

await section('Accessibilité', async () => {
  await go('#/science');
  await p.reload({ waitUntil: 'networkidle' });
  await p.waitForTimeout(150);
  await p.keyboard.press('Tab');
  const skip = await p.evaluate(() => document.activeElement?.classList.contains('skip'));
  await p.keyboard.press('Enter');
  ok(skip && p.url().includes('#/science') && await p.evaluate(() => document.activeElement?.id) === 'main', 'lien d’évitement sur la nouvelle page');

  const axeSrc = fs.readFileSync('/workspace/pilier-work/node_modules/axe-core/axe.min.js', 'utf8');
  await p.addScriptTag({ content: axeSrc });
  for (const g of Object.keys(groups)) {
    await p.click('#sci-tab-' + g);
    await p.evaluate((g) => document.querySelectorAll('[data-science-panel="' + g + '"] details').forEach((d) => { d.open = true; }), g);
    await p.waitForTimeout(100);
    const v = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] })).violations.map((x) => x.id + ' ' + x.nodes.map((n) => n.target.join(' ')).join(',')));
    ok(v.length === 0, 'axe ' + g + (v.length ? ' : ' + v.join(' | ') : ''));
    for (const scale of ['100%', '200%']) {
      await p.evaluate((scale) => { document.documentElement.style.fontSize = scale === '100%' ? '' : scale; }, scale);
      await p.waitForTimeout(150);
      const r = await p.evaluate(() => {
        const bad = [];
        for (const c of document.querySelectorAll('main .card, main details, main .sci-hero, main [role="tablist"], main #sci-game')) {
          const q = c.getBoundingClientRect(); if (!q.width) continue;
          if (c.scrollWidth > c.clientWidth + 1) bad.push('déborde ' + c.textContent.trim().slice(0, 35));
          const w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT);
          while (w.nextNode()) {
            const el = w.currentNode.parentElement;
            if (!w.currentNode.textContent.trim() || !el.getClientRects().length || el.closest('.sr-only')) continue;
            const rg = document.createRange(); rg.selectNodeContents(w.currentNode);
            if ([...rg.getClientRects()].some((r) => r.width && (r.left < q.left - 1 || r.right > q.right + 1))) bad.push('texte ' + w.currentNode.textContent.trim().slice(0, 35));
          }
        }
        const small = [...document.querySelectorAll('main a, main button, main summary')].filter((e) => {
          const q = e.getBoundingClientRect();
          return q.width && q.height && e.checkVisibility() && (q.height < 43.5 || q.width < 43.5);
        }).map((e) => e.textContent.trim().slice(0, 30) + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height));
        const doc = document.documentElement.scrollWidth - document.documentElement.clientWidth;
        if (doc > 0) bad.push('page +' + doc);
        return { bad: [...new Set(bad)], small };
      });
      ok(!r.bad.length, g + ' texte ' + scale + ' : aucun débordement ' + r.bad.join(' | '));
      ok(!r.small.length, g + ' texte ' + scale + ' : cibles ≥ 44 px ' + r.small.join(' | '));
    }
    await p.evaluate(() => { document.documentElement.style.fontSize = ''; });
  }
  await p.click('[data-guess="preuves"]');
  const v = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] })).violations.map((x) => x.id + ' ' + x.nodes.map((n) => n.target.join(' ')).join(',')));
  ok(v.length === 0, 'axe activité répondue ' + v.join(' | '));

  for (const [w, h] of [[320, 700], [915, 412], [1366, 768]]) {
    await p.setViewportSize({ width: w, height: h });
    await go('#/science');
    ok(await p.locator('[data-view="science"]').count() === 1 && await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), 'nouvelle page sans débordement à ' + w + '×' + h);
  }
  await p.setViewportSize({ width: 412, height: 915 });
});

await section('Version et hors ligne', async () => {
  await go('#/apropos');
  ok((await text()).includes('version 1.2.4'), 'À propos : version 1.2.4');
  await go('#/science');
  await p.evaluate(() => navigator.serviceWorker.ready);
  await p.reload({ waitUntil: 'networkidle' });
  const keys = await p.evaluate(() => caches.keys());
  ok(keys.length === 1 && keys[0] === 'peau-eczema-1.2.4', 'cache du service worker : ' + keys.join(','));
  await shot('science-accueil');
  await p.locator('.sci-nav').scrollIntoViewIfNeeded().then(() => p.evaluate(() => { const e = document.querySelector('.sci-nav'); if (e) window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 84); }));
  await p.locator('[data-remedy="tournesol"]').evaluate((e) => { document.querySelectorAll('[data-remedy]').forEach((d) => d.open = d === e); });
  await p.locator('[data-remedy="tournesol"]').scrollIntoViewIfNeeded();
  await shot('science-tournesol');
  await p.click('#sci-tab-mythes');
  await p.locator('[data-remedy="mythe-olive"]').evaluate((e) => { e.open = true; document.querySelector('#sci-tab-mythes').scrollIntoView({ block: 'start' }); });
  await shot('science-mythes');
  await p.click('[data-guess="mythes"]');
  await p.locator('#sci-game').scrollIntoViewIfNeeded();
  await shot('science-activite');

  await ctx.setOffline(true);
  await p.reload({ waitUntil: 'load' });
  await p.waitForTimeout(300);
  ok(await p.locator('[data-view="science"]').count() === 1, 'hors ligne : nouvelle page affichée');
  await p.click('#sci-tab-pas-prouve');
  ok(await p.locator('[data-remedy="miel"]').isVisible(), 'hors ligne : onglets fonctionnels');
  await ctx.setOffline(false);
});
ok(errs.length === 0, 'console : ' + errs.length + ' erreur(s) ou avertissement(s) ' + errs.join(' | '));
console.log((n - fail) + '/' + n + ' réussis, ' + fail + ' échec(s)');
await b.close();
process.exit(fail ? 1 : 0);
