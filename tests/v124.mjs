// Contrôles de la 1.2.4 : noms accessibles des onglets. Usage : node tests/v124.mjs [URL]
import { chromium } from '/workspace/pilier-work/node_modules/playwright-core/index.mjs';
import fs from 'fs';
const base = process.argv[2] || 'http://127.0.0.1:8831/';
const out = process.env.SHOTS || '';
if (out) fs.mkdirSync(out, { recursive: true });
let fail = 0, n = 0;
const ok = (c, m) => { n++; if (!c) fail++; console.log((c ? 'OK    ' : 'ÉCHEC ') + m); };
const norm = (s) => String(s ?? '').replace(/\s+/g, ' ').trim().toLocaleLowerCase('fr-CA');
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome-stable' });
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: out ? 2 : 1, isMobile: true, hasTouch: true, locale: 'fr-CA', reducedMotion: 'reduce' });
const p = await ctx.newPage();
const errs = [];
p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()); });
p.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
try {
  await p.goto(base + '#/science', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.addScriptTag({ content: fs.readFileSync('/workspace/pilier-work/node_modules/axe-core/axe.min.js', 'utf8') });
  const tabs = p.locator('[role="tab"], #tabs a.tab');
  const count = await tabs.count();
  ok(count >= 3 && await p.locator('.sci-tabs [role="tab"]').count() === 3, 'onglets présents : ' + count);
  for (const selected of ['preuves', 'pas-prouve', 'mythes']) {
    await p.click('#sci-tab-' + selected);
    for (let i = 0; i < count; i++) {
      const t = tabs.nth(i);
      const visible = norm(await t.innerText());
      const snap = await t.ariaSnapshot();
      const match = snap.split('\n')[0].match(/^- \w+ ("(?:[^"\\]|\\.)*")/);
      const name = match ? norm(JSON.parse(match[1])) : '';
      if (selected === 'preuves' || await t.getAttribute('data-science') !== null) {
        ok(visible.length > 0 && name.includes(visible), selected + ' : « ' + visible + ' » dans le nom accessible « ' + name + ' »');
      }
    }
    const r = await p.evaluate(async () => {
      const result = await axe.run(document, { runOnly: { type: 'rule', values: ['label-content-name-mismatch'] } });
      return {
        known: axe.getRules().some((x) => x.ruleId === 'label-content-name-mismatch'),
        violations: result.violations.flatMap((v) => v.nodes.map((x) => x.target.join(' '))),
      };
    });
    ok(r.known && r.violations.length === 0, selected + ' : axe label-content-name-mismatch ' + r.violations.length + ' ' + r.violations.join(', '));
  }
  await p.click('#sci-tab-preuves');
  await p.mouse.move(0, 0);
  if (out) {
    await p.locator('.sci-nav').evaluate((e) => window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 100));
    await p.screenshot({ path: out + '/onglets-412.png' });
  }
  await p.evaluate(() => navigator.serviceWorker.ready);
  await p.reload({ waitUntil: 'networkidle' });
  const state = await p.evaluate(async () => ({ version: (await import('./js/data.js')).VERSION, keys: await caches.keys(), name: document.querySelector('#sci-tab-pas-prouve').getAttribute('aria-label') }));
  ok(state.version === '1.2.4' && state.keys.length === 1 && state.keys[0] === 'peau-eczema-1.2.4', 'version et cache : ' + state.version + ' ' + state.keys.join(','));
} catch (e) {
  ok(false, String(e.message).split('\n')[0]);
}
ok(errs.length === 0, 'console : ' + errs.join(' | '));
console.log((n - fail) + '/' + n + ' réussis, ' + fail + ' échec(s)');
await b.close();
process.exit(fail ? 1 : 0);
