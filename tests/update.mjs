// Mise à jour depuis une ancienne version (1.2.2 par défaut) vers la version actuelle en un rechargement manuel.
// Usage : node tests/update.mjs [dossier de l'ancienne version]
import { chromium } from '/workspace/pilier-work/node_modules/playwright-core/index.mjs';
import http from 'http';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { execFileSync } from 'child_process';

const root = new URL('../', import.meta.url).pathname;
let old = process.argv[2];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'eczema-update-'));
if (!old) {
  old = path.join(tmp, 'old'); fs.mkdirSync(old);
  const tar = execFileSync('git', ['archive', '40dad49'], { cwd: root, maxBuffer: 50 * 1024 * 1024 });
  execFileSync('tar', ['-x', '-C', old], { input: tar });
}
const types = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.png':'image/png', '.svg':'image/svg+xml', '.webmanifest':'application/manifest+json', '.woff2':'font/woff2', '.json':'application/json' };
let current = old;
const versionOf = (dir) => fs.readFileSync(path.join(dir, 'sw.js'), 'utf8').match(/const VERSION = '([^']+)'/)[1];
const oldVersion = versionOf(old), newVersion = versionOf(root);
const server = http.createServer((req, res) => {
  let u = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (u.endsWith('/')) u += 'index.html';
  const f = path.join(current, u);
  if (!f.startsWith(current) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'max-age=600' });
  res.end(fs.readFileSync(f));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = 'http://127.0.0.1:' + server.address().port + '/';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
let fail = 0;
const ok = (c, m) => { if (!c) fail++; console.log((c ? 'OK    ' : 'ÉCHEC ') + m); };
try {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(base + '#/apropos', { waitUntil: 'networkidle' });
  await p.evaluate(() => navigator.serviceWorker.ready);
  await p.reload({ waitUntil: 'networkidle' });
  ok((await p.locator('main').innerText()).includes('version ' + oldVersion), 'ancienne version ' + oldVersion + ' installée');
  const day = await p.evaluate(() => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); });
  await p.evaluate((day) => localStorage.setItem('eczema.v1', JSON.stringify({ days: {}, quizBest: 7, quizLast: 5, journal: { [day]: { d: 2, trig: ['sec'], did: ['avoine'] } }, routine: { day, done: { 'm-hyd': true } } })), day);
  current = path.resolve(root);
  let loads = 0;
  p.on('load', () => { loads++; });
  await p.reload({ waitUntil: 'load' });
  await p.waitForFunction((v) => document.querySelector('main')?.textContent.includes('version ' + v), newVersion, { timeout: 15000 }).catch(() => {});
  await p.waitForTimeout(1500);
  ok((await p.locator('main').innerText()).includes('version ' + newVersion), 'nouvelle version après un seul rechargement manuel (' + loads + ' chargement(s) au total)');
  ok(loads <= 2, 'pas de boucle de rechargement');
  const keys = await p.evaluate(() => caches.keys());
  ok(keys.length === 1 && keys[0] === 'peau-eczema-' + newVersion, 'cache remplacé : ' + keys.join(','));
  await p.goto(base + '#/suivi', { waitUntil: 'networkidle' });
  ok(await p.getAttribute('[data-jk="d"][data-jv="2"]', 'aria-pressed') === 'true', 'ancien journal conservé');
  ok(await p.locator('[data-v-total]').innerText() === '0', 'nouveau compteur à zéro avec les anciennes données');
  await p.goto(base + '#/antigrattage');
  await p.click('#ag-finish');
  await p.click('#ag-victory');
  const st = await p.evaluate(() => JSON.parse(localStorage.getItem('eczema.v1')));
  ok(st.quizBest === 7 && st.routine.done['m-hyd'] && st.journal[day].d === 2 && st.anti.days[day] === 1, 'compteur ajouté sans perdre quiz, routine ni journal');
  await p.goto(base + '#/quiz', { waitUntil: 'networkidle' });
  await p.reload({ waitUntil: 'networkidle' });
  ok((await p.locator('main').innerText()).includes('7/13'), 'ancien record du quiz conservé sur 13');
  ok(errs.length === 0, 'aucune erreur ' + errs.join(' | '));
} catch (e) { ok(false, e.message); }
await b.close();
server.close();
fs.rmSync(tmp, { recursive: true, force: true });
console.log(fail + ' échec(s)');
process.exit(fail ? 1 : 0);
