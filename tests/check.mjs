import { rubbingProblems } from './rubbing.mjs';
// Vérifications statiques. Usage : node tests/check.mjs
import fs from 'fs';
import path from 'path';
const root = new URL('../', import.meta.url).pathname;
const rd = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let fail = 0, n = 0;
const ok = (c, msg) => { n++; if (!c) { fail++; console.log('ÉCHEC ' + msg); } else console.log('OK    ' + msg); };
const { SCIENCE, VERSION, SOURCES, UNDERSTAND, SOOTHE, OAT, AVOID, CONSULT, ROUTINE, QUIZ, J_METRICS, ANTI, FLARE, WORD_SRC, WORDS } = await import(path.join(root, 'js/data.js'));
const html = rd('index.html'), app = rd('js/app.js'), data = rd('js/data.js'), sw = rd('sw.js'), man = JSON.parse(rd('manifest.webmanifest'));

ok(VERSION === '1.2.4' && sw.includes("const VERSION = '" + VERSION + "'"), 'version ' + VERSION + ' dans sw.js');
const shell = [...(sw.match(/const SHELL = \[[\s\S]*?\];/) || [''])[0].matchAll(/'([^']+)'/g)].map((m) => m[1]);
const missing = shell.filter((u) => u !== './' && !fs.existsSync(path.join(root, u)));
ok(missing.length === 0, 'précache : tous les fichiers existent ' + missing.join(','));
for (const f of ['index.html', 'css/style.css', 'js/app.js', 'js/data.js', 'js/avatar.js', 'js/guide.js', 'js/science.js', 'og-card.png', 'manifest.webmanifest']) ok(shell.includes(f), 'précache contient ' + f);
ok(sw.includes("k.startsWith('peau-eczema-')"), 'le SW ne nettoie que ses propres caches');

ok(QUIZ.length >= 12, 'quiz : ' + QUIZ.length + ' questions');
ok(QUIZ.every((q) => q.a.length === 3 && q.c >= 0 && q.c < 3 && q.why), 'quiz : 3 choix, bonne réponse et explication');
ok(J_METRICS.map((m) => m[0]).join('') === 'drsz', 'journal : démangeaisons, rougeurs, sécheresse, sommeil');
ok(['matin', 'soir', 'bain'].every((k) => ROUTINE[k].length >= 3), 'routine matin, soir, après le bain');
ok(OAT.steps.length >= 4 && OAT.steps.some((s) => s.timer), 'bain d’avoine pas à pas avec minuteur');
ok(AVOID.length >= 8 && SOOTHE.length >= 8 && UNDERSTAND.length >= 5, 'sections Comprendre / Soulager / À éviter');
ok(CONSULT.urgent.length >= 4 && /herpétique/.test(CONSULT.urgentNote), 'Quand consulter + eczéma herpétique');

const ids = new Set(SOURCES.map((s) => s.id));
const refs = [];
const walk = (x) => { if (Array.isArray(x)) x.forEach(walk); else if (x && typeof x === 'object') { if (Array.isArray(x.src)) refs.push(...x.src); Object.values(x).forEach(walk); } };
[UNDERSTAND, SOOTHE, OAT, CONSULT, QUIZ, ANTI, FLARE, WORD_SRC, SCIENCE].forEach(walk);
AVOID.forEach((a) => refs.push(...a[2]));
UNDERSTAND.forEach((sec) => sec.blocks.forEach((bl) => (bl.items || []).forEach((it) => { if (Array.isArray(it) && Array.isArray(it[2])) refs.push(...it[2]); })));
ok(refs.every((r) => ids.has(r)), 'toutes les sources citées existent');
ok(SOURCES.every((s) => s.title && s.org && s.year && /^https:\/\//.test(s.url)), 'sources : titre, organisme, année, lien');
ok(!SOURCES.some((s) => /cochrane/i.test(s.title + s.org + s.url)) && !/cochrane/i.test(data + app + rd('js/guide.js') + rd('js/science.js')), 'aucune source Cochrane');
const unused = SOURCES.filter((s) => !refs.includes(s.id)).map((s) => s.id);
ok(unused.length === 0, 'chaque source est utilisée ' + unused.join(','));

ok(/<html lang="fr">/.test(html), 'lang=fr');
ok(/property="og:image" content="https:\/\/passcool17\.github\.io\/peau-eczema\/og-card\.png"/.test(html) && /twitter:card" content="summary_large_image"/.test(html), 'balises OG et Twitter');
const png = fs.readFileSync(path.join(root, 'og-card.png'));
ok(png.readUInt32BE(16) === 1200 && png.readUInt32BE(20) === 630, 'og-card.png 1200×630');
ok(man.name === 'Peau & Eczéma · soins doux' && man.display === 'standalone', 'manifeste');
ok(html.includes('controllerchange') && /class="skip" href="#main"/.test(html) && /skip'\)\.addEventListener\('click'/.test(app), 'mise à jour SW et lien d’évitement');

const all = html + app + rd('js/guide.js') + rd('js/science.js') + data + rd('manifest.webmanifest') + sw + rd('icons/icon.svg');
ok(!/camille|pascal|coulombe/i.test(all + rd('README.md')), 'aucun prénom ni détail personnel');
const ext = [...(html + rd('css/style.css') + app + rd('js/guide.js') + rd('js/science.js')).matchAll(/(?:src|href)=["'](https?:)?\/\//g)];
ok(ext.length === 0, 'aucune ressource externe chargée (' + ext.length + ')');
ok(!/https?:\/\/[^"' ]*(cdn|googleapis|gstatic|unpkg)/.test(all), 'aucun CDN');
ok(CONSULT.urgent.join(' ').includes('cloques douloureuses') && CONSULT.urgent.join(' ').includes('croûtes jaunes'), 'urgence : cloques douloureuses et croûtes jaunes');
ok(Object.keys(WORDS).every((k) => WORD_SRC[k]?.src?.length) && [...ANTI.steps, ...FLARE.steps].every((x) => x.src?.length), 'lexique et parcours guidés : sources directes');
ok(/peau-ph-ado/.test(data), 'lien vers Ma peau et son pH');
ok(!/audio|voice/i.test(app), 'pas de voix');
ok(SCIENCE.items.length === 22 && SCIENCE.items.every((x) => x.src?.length), 'science : 22 fiches avec sources');
const castor = SCIENCE.items.find((x) => x.id === 'ricin');
const castorMyth = SCIENCE.items.find((x) => x.id === 'mythe-ricin');
const sourceUrls = Object.fromEntries(SOURCES.map((s) => [s.id, s.url]));
const castorSources = {
  'mnt-castor': 'https://www.medicalnewstoday.com/articles/castor-oil-for-eczema',
  'castor-allergy': 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=19958732&rettype=abstract&retmode=text',
};
ok(castor?.group === 'pas-prouve' && castor.title === 'Huile de ricin' && Object.entries(castorSources).every(([id, url]) => castor.src.includes(id) && sourceUrls[id] === url), 'huile de ricin : fiche dans Pas prouvé avec Medical News Today et PubMed');
ok(castorMyth?.group === 'mythes' && castorMyth.src.includes('mnt-castor'), 'huile de ricin : mythe avec sa source');
ok(CONSULT.emergencyExample === 'Appelle le 911 si tu as de la difficulté à respirer, ou si ton visage ou tes lèvres enflent.', 'urgence : exemple concret pour le 911');
ok(QUIZ.length === 16, 'quiz : 16 questions');
const publishedText = shell.filter((f) => /\.(js|html|webmanifest)$/.test(f) && fs.existsSync(path.join(root, f)));
const rubbing = publishedText.flatMap((f) => rubbingProblems(rd(f)).map((s) => f + ' : ' + s));
ok(rubbing.length === 0, 'aucun conseil de frotter : ' + rubbing.join(' | '));
const cycle = UNDERSTAND.find((s) => s.id === 'cycle');
ok(cycle.blocks.some((b) => /tapoter doucement.*sans frotter/.test(b.text || '')) && cycle.src.join(',') === 'esc-about,nhs,aad-home', 'Comprendre : tapoter sans frotter, mêmes sources');
console.log((n - fail) + '/' + n + ' vérifications réussies, ' + fail + ' échec(s)');
process.exit(fail ? 1 : 0);
