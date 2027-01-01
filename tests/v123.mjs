// Contrôles de la 1.2.3 : quercétine et onglet Pas prouvé. Usage : node tests/v123.mjs [URL]
import { chromium } from '/workspace/pilier-work/node_modules/playwright-core/index.mjs';
import fs from 'fs';
const base = process.argv[2] || 'http://127.0.0.1:8831/';
const out = process.env.SHOTS || '';
if (out) fs.mkdirSync(out, { recursive: true });
let fail = 0, n = 0;
const ok = (c, m) => { n++; if (!c) fail++; console.log((c ? 'OK    ' : 'ÉCHEC ') + m); };
const section = async (name, fn) => { try { await fn(); } catch (e) { ok(false, name + ' : ' + String(e.message).split('\n')[0]); } };
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome-stable' });
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: out ? 2 : 1, isMobile: true, hasTouch: true, locale: 'fr-CA', timezoneId: 'America/Toronto', reducedMotion: 'reduce' });
const p = await ctx.newPage();
p.setDefaultTimeout(4000);
const errs = [];
p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()); });
p.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
const norm = (s) => String(s ?? '').replace(/[’']/g, "'").replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ').trim();
const verdict = 'Prometteuse en labo, pas prouvée chez l’humain. Dans les fruits et légumes : oui. En pilule : demander au médecin (interactions possibles).';
const expected = [
  { id: 'beken-2020', title: 'Quercetin Improves Inflammation, Oxidative Stress, and Impaired Wound Healing in Atopic Dermatitis Model of Human Keratinocytes', org: 'Pediatric Allergy, Immunology, and Pulmonology', year: '2020', url: 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=34678092&rettype=abstract&retmode=text' },
  { id: 'quercetine-2025', title: 'Quercetin and Its Lecithin-Based Formulation: Potential Applications for Allergic Diseases Based on a Narrative Review', org: 'Nutrients', year: '2025', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12073759/' },
];
const axe = async (selector) => {
  if (!(await p.evaluate(() => !!window.axe))) await p.addScriptTag({ content: fs.readFileSync('/workspace/pilier-work/node_modules/axe-core/axe.min.js', 'utf8') });
  return p.evaluate(async (s) => (await axe.run(document.querySelector(s), { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] })).violations.map((x) => x.id), selector);
};

await p.goto(base + '#/science', { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);

for (const [width, height] of [[412, 915], [384, 854], [360, 800]]) {
  await section('Onglets ' + width, async () => {
    await p.setViewportSize({ width, height });
    await p.mouse.move(0, 0);
    await p.click('#sci-tab-preuves');
    await p.evaluate(() => document.activeElement?.blur());
    const tab = p.locator('#sci-tab-pas-prouve');
    const box = await tab.boundingBox();
    const other = await p.locator('#sci-tab-mythes').boundingBox();
    ok(await tab.isVisible() && box.height >= 44, width + ' : Pas prouvé visible, hauteur ' + box.height.toFixed(1) + ' px');
    ok(box.height > 48 && box.width > other.width, width + ' : Pas prouvé plus grand que les autres onglets (' + box.width.toFixed(1) + ' × ' + box.height.toFixed(1) + ')');
    const layout = await p.evaluate(() => {
      const list = document.querySelector('.sci-tabs');
      const tabs = [...list.querySelectorAll('[role="tab"]')];
      const visible = tabs.length === 3 && tabs.every((t) => {
        const r = t.getBoundingClientRect();
        const range = document.createRange();
        range.selectNodeContents(t);
        const inside = [...range.getClientRects()].every((c) => c.width === 0 || (c.left >= r.left - 1 && c.right <= r.right + 1));
        return t.checkVisibility() && r.width > 0 && r.left >= 0 && r.right <= innerWidth + .5 && t.scrollWidth <= t.clientWidth + 1 && inside;
      });
      const tops = tabs.map((t) => t.getBoundingClientRect().top);
      return {
        visible: visible && Math.max(...tops) - Math.min(...tops) < 2,
        noOverflow: list.scrollWidth <= list.clientWidth + 1 && document.documentElement.scrollWidth <= document.documentElement.clientWidth,
      };
    });
    ok(layout.visible && layout.noOverflow, width + ' : 3 onglets sur une ligne, sans débordement horizontal');
    const amber = await tab.evaluate((e) => {
      const [r, g, bl] = getComputedStyle(e).backgroundColor.match(/[\d.]+/g).map(Number);
      return r > g && g > bl && r - bl >= 60;
    });
    ok(amber, width + ' : couleur ambre déjà visible avant de choisir Pas prouvé');
    ok(await tab.locator('svg[aria-hidden="true"]').isVisible(), width + ' : icône SVG décorative de Pas prouvé');
    const badge = tab.locator('.sci-tab-count');
    const count = await p.locator('[data-science-panel="pas-prouve"] [data-remedy]').count();
    ok(await badge.count() === 1 && await badge.isVisible() && (await badge.innerText()).trim() === String(count) && count === 11, width + ' : nombre de fiches Pas prouvé (' + count + ')');
    const before = await axe('.sci-nav');
    ok(before.length === 0, width + ' : axe onglets, Pas prouvé non choisi ' + before.join(','));
    if (out) {
      await p.locator('.sci-nav').evaluate((e) => window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 100));
      await p.screenshot({ path: out + '/onglets-' + width + '-avant.png' });
    }
    await tab.click();
    ok(await tab.getAttribute('aria-selected') === 'true' && await p.locator('#sci-panel-pas-prouve').isVisible(), width + ' : Pas prouvé sélectionné');
    const selected = await tab.evaluate((e) => {
      const s = getComputedStyle(e);
      const [r, g, bl] = s.backgroundColor.match(/[\d.]+/g).map(Number);
      return r > g && g > bl && r - bl >= 60;
    });
    ok(selected, width + ' : Pas prouvé reste ambre une fois choisi');
    const after = await axe('.sci-nav');
    ok(after.length === 0, width + ' : axe onglets, Pas prouvé choisi ' + after.join(','));
    await p.mouse.move(0, 0);
    if (out) {
      await p.locator('.sci-nav').evaluate((e) => window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 100));
      await p.screenshot({ path: out + '/onglets-' + width + '.png' });
    }
  });
}

await section('Quercétine', async () => {
  await p.setViewportSize({ width: 412, height: 915 });
  await p.click('#sci-tab-pas-prouve');
  const card = p.locator('[data-science-panel="pas-prouve"] [data-remedy="quercetine"]');
  const found = await card.count();
  ok(found === 1 && await card.isVisible() && await p.locator('[data-remedy="quercetine"]').count() === 1, 'quercétine : une seule fiche, dans Pas prouvé');
  const data = await p.evaluate(async () => { const d = await import('./js/data.js'); return { items: d.SCIENCE.items, sources: d.SOURCES }; });
  const q = data.items.find((x) => x.id === 'quercetine');
  ok(q?.group === 'pas-prouve' && q.title === 'Quercétine', 'quercétine : données dans Pas prouvé');
  if (found !== 1) {
    ok(false, 'quercétine : verdict et deux sources liés');
    return;
  }
  if (!(await card.evaluate((e) => e.open))) await card.locator('summary').click();
  const t = norm(await card.innerText());
  ok(t.includes(norm(verdict)), 'quercétine : verdict exact');
  ok(/cellules.*peau/i.test(t) && /kératinocytes/i.test(t) && /Beken.*2020/i.test(t) && /souris/i.test(t) && /inflammation/i.test(t), 'quercétine : cellules de peau et souris');
  ok(/aucun/i.test(t) && /eczéma/i.test(t) && /ados|adolescents/i.test(t) && /2025/.test(t) && /deux petits essais/i.test(t) && /allerg/i.test(t), 'quercétine : limites des études chez l’humain');
  ok(/oignon/i.test(t) && /pomme/i.test(t) && /petits fruits/i.test(t), 'quercétine : oignon, pomme et petits fruits');
  ok(!/cochrane|camille|pascal/i.test(t), 'quercétine : ni Cochrane ni prénom');
  const hrefs = await card.locator('.src-chip').evaluateAll((els) => els.filter((e) => e.checkVisibility()).map((e) => e.getAttribute('href')));
  ok(JSON.stringify(hrefs) === JSON.stringify(expected.map((s) => '#/sources/' + s.id)), 'quercétine : liens vers ses deux sources (' + hrefs.join(', ') + ')');
  if (out) {
    await card.screenshot({ path: out + '/quercetine-fiche.png' });
    await card.evaluate((e) => window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 84));
    await p.screenshot({ path: out + '/quercetine-412.png' });
  }
  const violations = await axe('#sci-quercetine');
  ok(violations.length === 0, 'quercétine : axe ' + violations.join(','));
  for (const s of expected) {
    const src = data.sources.find((x) => x.id === s.id);
    ok(src?.title === s.title && src.org === s.org && src.year === s.year && src.url === s.url, 'quercétine : référence ' + s.id);
    await card.locator('.src-chip[href="#/sources/' + s.id + '"]').click({ timeout: 4000 });
    const item = p.locator('#src-' + s.id);
    await item.waitFor({ state: 'visible' });
    const links = await item.locator('a').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
    const details = norm(await item.innerText());
    ok(links.includes(s.url) && [s.title, s.org, s.year].every((v) => details.includes(v)), 'quercétine : ' + s.id + ' dans le tableau des sources');
    await p.locator('main .view > a.back').click();
    await card.waitFor({ state: 'visible' });
  }
});

await section('Mode sombre, grand texte et hors ligne', async () => {
  await p.setViewportSize({ width: 360, height: 800 });
  await p.emulateMedia({ colorScheme: 'dark' });
  await p.mouse.move(0, 0);
  for (const g of ['preuves', 'pas-prouve']) {
    await p.click('#sci-tab-' + g);
    await p.mouse.move(0, 0);
    const v = await axe('.sci-nav');
    ok(v.length === 0, 'mode sombre : axe onglets (' + g + ') ' + v.join(','));
  }
  await p.emulateMedia({ colorScheme: 'light' });
  await p.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth && [...document.querySelectorAll('.sci-tabs [role="tab"]')].every((t) => t.scrollWidth <= t.clientWidth + 1)), 'onglets : aucun débordement à 200 %');
  await p.evaluate(() => { document.documentElement.style.fontSize = ''; });
  await p.evaluate(() => navigator.serviceWorker.ready);
  await p.reload({ waitUntil: 'networkidle' });
  await ctx.setOffline(true);
  await p.reload({ waitUntil: 'load' });
  await p.locator('#sci-tab-pas-prouve').click();
  ok(await p.locator('[data-science-panel="pas-prouve"] [data-remedy="quercetine"]').count() === 1 && (await p.locator('#sci-tab-pas-prouve').innerText()).includes('11'), 'hors ligne : quercétine et compteur présents');
  await ctx.setOffline(false);
});

ok(errs.length === 0, 'console : ' + errs.length + ' erreur(s) ou avertissement(s) ' + errs.join(' | '));
console.log((n - fail) + '/' + n + ' réussis, ' + fail + ' échec(s)');
await ctx.close();
await b.close();
process.exit(fail ? 1 : 0);
