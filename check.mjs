#!/usr/bin/env node
/*
 * Garde-fou permanent de La Maison de Kicuit (introduit en v47).
 * Zéro dépendance externe (Node.js pur).
 *
 * Usage :
 *   node check.mjs        → contrôle complet (syntaxe, parité pc/, régressions, recettes, cube)
 *   node check.mjs --pre  → contrôle avant sync pc/ (appelé par bump-version.sh avant ./famille.sh)
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PRE_ONLY = process.argv.includes('--pre');

let passed = 0;
let failed = 0;
let warnings = 0;

function ok(label, detail = '') {
  passed++;
  console.log(`  ✅ ${label}${detail ? ` — ${detail}` : ''}`);
}
function fail(label, detail = '') {
  failed++;
  console.error(`  ❌ ${label}${detail ? ` — ${detail}` : ''}`);
}
function warn(label, detail = '') {
  warnings++;
  console.warn(`  ⚠️  ${label}${detail ? ` — ${detail}` : ''}`);
}
function assert(cond, label, detail = '') {
  if (cond) ok(label, detail);
  else fail(label, detail);
}
function readText(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}
function sha256(rel) {
  return crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, rel))).digest('hex');
}
function extractScripts(html) {
  const out = [];
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html))) {
    if (!/\bsrc\s*=/.test(m[1])) out.push(m[2]);
  }
  return out;
}
function extractStyle(html) {
  const m = html.match(/<style\b[^>]*>([\s\S]*?)<\/style>/i);
  return m ? m[1] : '';
}

const kicuitHtml = readText('kicuit.html');
const cubeHtml = readText('cube.html');
const indexHtml = readText('index.html');
const swJs = readText('sw.js');
const versionJs = readText('version.js');
const familleJs = readText('famille.js');
const workerJs = readText('solver-worker.js');
const kicuitCss = extractStyle(kicuitHtml);
const kicuitScripts = extractScripts(kicuitHtml);
const kicuitJs = kicuitScripts.join('\n');
const garageJs = fs.existsSync(path.join(ROOT, 'js/garage.js')) ? readText('js/garage.js') : '';
const corpsJs = fs.existsSync(path.join(ROOT, 'js/corps.js')) ? readText('js/corps.js') : '';
const ritualJs = fs.existsSync(path.join(ROOT, 'js/ritual.js')) ? readText('js/ritual.js') : '';
const villageJs = fs.existsSync(path.join(ROOT, 'js/village.js')) ? readText('js/village.js') : '';
const coopJs = fs.existsSync(path.join(ROOT, 'js/coop.js')) ? readText('js/coop.js') : '';
const allKicuitJs = kicuitJs + '\n' + garageJs + '\n' + corpsJs + '\n' + ritualJs + '\n' + coopJs + '\n' + villageJs;
const cubeScripts = extractScripts(cubeHtml);
const cubeJs = cubeScripts.join('\n');

/* =========================================================================
 * 1. SYNTAXE JAVASCRIPT (Node vm.Script)
 * ========================================================================= */
console.log('\n[1/7] Syntaxe JavaScript');
const jsFiles = ['version.js', 'famille.js', 'sw.js', 'solver-worker.js', 'js/garage.js', 'js/corps.js', 'js/ritual.js', 'js/coop.js', 'js/village.js', 'js/ferme.js', 'js/etal.js', 'js/savant.js', 'js/boites.js'];
for (const f of jsFiles) {
  try {
    new vm.Script(readText(f), { filename: f });
    ok(`Syntaxe ${f}`);
  } catch (e) {
    fail(`Syntaxe ${f}`, e.message);
  }
}
for (const [f, html] of [['index.html', indexHtml], ['kicuit.html', kicuitHtml], ['cube.html', cubeHtml]]) {
  const blocks = extractScripts(html);
  assert(blocks.length > 0, `${f} contient au moins un <script> inline`, `${blocks.length} bloc(s)`);
  blocks.forEach((code, idx) => {
    try {
      new vm.Script(code, { filename: `${f}#script${idx + 1}` });
      ok(`Syntaxe ${f} <script #${idx + 1}>`);
    } catch (e) {
      fail(`Syntaxe ${f} <script #${idx + 1}>`, e.message);
    }
  });
}

/* =========================================================================
 * 2. PARITÉ pc/ ↔ RACINE & MANIFESTES
 * ========================================================================= */
console.log('\n[2/7] Parité pc/ et manifestes');
try {
  const mRoot = JSON.parse(readText('manifest.webmanifest'));
  assert(mRoot.name === 'La Maison de Kicuit', 'manifest.webmanifest nom racine');
  assert(mRoot.orientation === 'any', 'manifest.webmanifest orientation = any', `actuel: ${mRoot.orientation}`);
  const hasMaskable = Array.isArray(mRoot.icons) && mRoot.icons.some(ic => String(ic.purpose || '').includes('maskable'));
  assert(hasMaskable, 'manifest.webmanifest icône maskable présente');
} catch (e) {
  fail('manifest.webmanifest JSON valide', e.message);
}

if (PRE_ONLY) {
  warn('Parité pc/ sautée en mode --pre (vérifiée après ./famille.sh)');
} else {
  const MIRROR_FILES = [
    'index.html', 'kicuit.html', 'js/garage.js', 'js/corps.js', 'js/ritual.js', 'js/coop.js', 'js/village.js', 'js/ferme.js', 'js/etal.js', 'js/savant.js', 'js/boites.js', 'cube.html', 'version.js', 'famille.js',
    'sw.js', 'solver-worker.js', 'icon-180.png', 'icon-512.png',
    'vendor/cubejs/cube.js', 'vendor/cubejs/solve.js'
  ];
  const diffs = [];
  for (const rel of MIRROR_FILES) {
    const pcRel = path.join('pc', rel);
    if (!fs.existsSync(path.join(ROOT, pcRel))) {
      diffs.push(`${pcRel} manquant`);
    } else if (sha256(rel) !== sha256(pcRel)) {
      diffs.push(`${rel} ≠ pc/${rel}`);
    }
  }
  assert(diffs.length === 0, `Parité SHA-256 des ${MIRROR_FILES.length} fichiers racine ↔ pc/`, diffs.join(', '));

  try {
    const mPc = JSON.parse(readText('pc/manifest.webmanifest'));
    assert(mPc.name === 'Kicuit · Perline et Calypso', 'pc/manifest.webmanifest nom famille', `actuel: ${mPc.name}`);
    assert(mPc.orientation === 'any', 'pc/manifest.webmanifest orientation = any');
    const hasMaskablePc = Array.isArray(mPc.icons) && mPc.icons.some(ic => String(ic.purpose || '').includes('maskable'));
    assert(hasMaskablePc, 'pc/manifest.webmanifest icône maskable présente');
  } catch (e) {
    fail('pc/manifest.webmanifest JSON valide', e.message);
  }
}

/* =========================================================================
 * 3. HYGIÈNE DU DÉPÔT, HORS-LIGNE & SERVICE WORKER
 * ========================================================================= */
console.log('\n[3/7] Hygiène, hors-ligne et Service Worker');
const toDeleteDir = path.join(ROOT, '_to_delete');
if (fs.existsSync(toDeleteDir)) {
  let tracked = false;
  if (fs.existsSync(path.join(ROOT, '.git'))) {
    try {
      const out = execFileSync('git', ['ls-files', '_to_delete'], { cwd: ROOT, encoding: 'utf8' }).trim();
      tracked = out.length > 0;
    } catch (_) {
      tracked = false;
    }
  }
  if (tracked) {
    fail('_to_delete/ ne doit jamais être suivi par Git');
  } else {
    warn('_to_delete/ présent en local (non suivi par Git) — à ne jamais commiter');
  }
} else {
  ok('Aucun dossier _to_delete/ présent');
}

for (const [f, html] of [['index.html', indexHtml], ['kicuit.html', kicuitHtml], ['cube.html', cubeHtml]]) {
  assert(!/fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr|unpkg\.com|cdnjs\./i.test(html),
    `${f} 100 % hors-ligne (zéro CDN / Google Fonts)`);
}

assert(!/addEventListener\s*\(\s*['"]click['"]/.test(allKicuitJs) && !/\bonclick\s*=/.test(kicuitHtml),
  'kicuit.html, js/garage.js et js/corps.js sans click / onclick (tout passe par onTap)');

assert(/const\s+C\s*=\s*'kicuit-v\d+'/.test(swJs), 'sw.js définit const C=\'kicuit-vN\'');
assert(/['"]\.\/js\/garage\.js['"]/.test(swJs), 'sw.js précharge ./js/garage.js');
assert(/['"]\.\/js\/corps\.js['"]/.test(swJs), 'sw.js précharge ./js/corps.js');
assert(/['"]\.\/js\/ritual\.js['"]/.test(swJs), 'sw.js précharge ./js/ritual.js');
assert(/['"]\.\/js\/coop\.js['"]/.test(swJs), 'sw.js précharge ./js/coop.js');
assert(/const\s+PREFIX\s*=\s*'kicuit-'/.test(swJs) && /startsWith\s*\(\s*PREFIX\s*\)/.test(swJs),
  'sw.js ne supprime que ses propres caches kicuit-*');
assert(/cache\s*:\s*'reload'/.test(swJs), 'sw.js install utilise {cache:\'reload\'}');
assert(/method\s*!==\s*'GET'/.test(swJs) && /url\.origin\s*!==\s*location\.origin/.test(swJs),
  'sw.js ignore les requêtes non-GET et cross-origin');
assert(/r\s*&&\s*r\.ok/.test(swJs), 'sw.js ne met en cache que les réponses r.ok');
assert(/ignoreSearch\s*:\s*true/.test(swJs), 'sw.js fallback caches.match avec ignoreSearch:true');
assert(/AbortController/.test(swJs), 'sw.js timeout réseau via AbortController');

const vSw = (swJs.match(/const\s+C\s*=\s*'kicuit-v(\d+)'/) || [])[1];
const vJs = (versionJs.match(/Version\s+(\d+)/) || [])[1];
assert(vSw && vSw === vJs, 'sw.js et version.js ont le même numéro de version', `sw=v${vSw}, version.js=v${vJs}`);

/* =========================================================================
 * 4. NON-RÉGRESSION P0 / P1 / P2 & SOCLE v47
 * ========================================================================= */
console.log('\n[4/7] Non-régression P0, P1, P2 et socle v47');

// P0.1 — #kGift ne doit jamais être repositionné à droite (le badge déborde à droite)
assert(!/\$\(['"]kGift['"]\)\.style\.right/.test(kicuitJs),
  'P0.1 : aucune surcharge de $(\'kGift\').style.right');

// P0.2 + v48 — Autocollants : 160 uniques, l_court dans raf, Nana = 136, stickerArt Lot 1 (0 emoji, 100 % uniques, 0 filtre)
{
  const startDish = kicuitJs.indexOf('const DISH={');
  const endVis = kicuitJs.indexOf('const owned=');
  assert(startDish > 0 && endVis > startDish, 'Extraction bloc DISH/RECIPES/STICK/VIS/ST_ART');
  const slice = kicuitJs.slice(startDish, endVis);
  const sandbox = {
    S: { player: 'anna' },
    isA: () => sandbox.S.player === 'anna',
    cap: s => s ? s[0].toUpperCase() + s.slice(1) : '',
    kicuitSVG0: () => '<svg viewBox="0 0 200 250"><g data-m="kc"/></svg>',
    wanjiSVG0: () => '<svg viewBox="0 0 240 250"><g data-m="wj"/></svg>',
    cheeseSVG: id => `<svg viewBox="0 0 120 90"><g data-ch="${id}"/></svg>`,
    cowSVG: () => '<svg viewBox="0 0 280 230"><g data-m="cow"/></svg>'
  };
  vm.runInNewContext(
    slice + '\nthis.__out = { RECIPES, REAL, STICK, VIS, SID, ST_ART, stickerArt, sart, resolve, evaluate, candidates };',
    sandbox,
    { filename: 'kicuit-stick-vm' }
  );
  const { STICK, VIS, SID, ST_ART, stickerArt, sart } = sandbox.__out;
  const ids = STICK.map(s => s.id);
  const uniq = new Set(ids);
  assert(STICK.length === 177 && uniq.size === 177,
    'P0.2 : 177 autocollants uniques dans STICK (160 base + 10 Coop + 2 Miel + 2 Étal + 2 Savant + 1 Boîtes)', `total=${STICK.length}, uniques=${uniq.size}`);
  sandbox.S.player = 'anna';
  const nanaVis = VIS();
  sandbox.S.player = 'rafael';
  const rafVis = VIS();
  assert(rafVis.length === 176, 'P0.2 : Raf voit 176 autocollants', `raf=${rafVis.length}`);
  assert(nanaVis.length === 151, 'P0.2 : Nana voit 151 autocollants (26 réservés Raf)', `nana=${nanaVis.length}`);
  assert(!nanaVis.some(s => s.id === 'l_court'), 'P0.2 : l_court est bien exclu pour Nana (réservé Raf)');
  assert(rafVis.some(s => s.id === 'l_court'), 'P0.2 : l_court est présent pour Raf');
  // Vérifier que chaque appel award('...') dans kicuit.html et js/garage.js référence un sticker qui existe dans SID
  const awardedIds = [...allKicuitJs.matchAll(/\baward\(\s*['"]([a-z0-9_]+)['"]\s*[,)]/g)].map(m => m[1]);
  const unknownAwarded = [...new Set(awardedIds)].filter(id => !SID[id]);
  assert(unknownAwarded.length === 0, 'Tous les award(...) statiques pointent vers un autocollant existant',
    unknownAwarded.length ? `inconnus: ${unknownAwarded.join(', ')}` : `${new Set(awardedIds).size} ids vérifiés`);

  // v48–v50 : 160/160 autocollants dessinés (0 emoji dans TOUT l'album) ; 100 % uniques ; 0 <filter> ; Ma page 3 scènes + bulles BD
  const missingArt = [];
  const hasFilter = [];
  const seenSvg = new Map();
  const dupSvg = [];
  for (const s of STICK) {
    const svg = stickerArt(s.id);
    if (!svg || !svg.includes('<svg class="scene"')) missingArt.push(s.id);
    if (/<filter\b/i.test(svg)) hasFilter.push(s.id);
    const rendered = sart(s.id);
    if (rendered.includes('class="emo"')) missingArt.push(s.id + '(emo)');
    if (seenSvg.has(svg)) dupSvg.push(`${s.id}=${seenSvg.get(svg)}`);
    else seenSvg.set(svg, s.id);
  }
  const extraKeys = Object.keys(ST_ART).filter(k => !SID[k]);
  assert(missingArt.length === 0, `v50 Album complet : ${STICK.length}/${STICK.length} autocollants dessinés (0 emoji dans l'album)`, missingArt.join(', '));
  assert(dupSvg.length === 0, `v50 Album complet : 100 % scènes uniques (${seenSvg.size} dessins distincts)`, dupSvg.join(', '));
  assert(hasFilter.length === 0, 'v50 : zéro <filter> SVG dans stickerArt (Règle 0.2.6)', hasFilter.join(', '));
  assert(extraKeys.length === 0, 'v50 : aucune clé orpheline dans ST_ART', extraKeys.join(', '));
  assert(/function playStickerFx\(/.test(kicuitJs) && /bindHoloTilt\(\$\(['"]s-album['"]\)\)/.test(kicuitJs),
    'v48 : autocollants vivants (playStickerFx) et reflet holographique tactile (bindHoloTilt) branchés');
  assert(/function freeScenes\(\)/.test(kicuitJs) && /const BUB_LINES=/.test(kicuitJs) && /data-addbub/.test(kicuitJs),
    'v50 : Ma page à 3 scènes et bulles de BD déplaçables');
}

// P0.3 — Course du cœur : cStop() en début de runStart + nettoyage RN.pTick / RN.pEnd
{
  const runStartMatch = allKicuitJs.match(/function runStart\(\)\{([\s\S]*?)function pulseStart/);
  assert(runStartMatch && /cStop\(\)/.test(runStartMatch[1]),
    'P0.3 : runStart() appelle cStop()');
  const pulseEndMatch = allKicuitJs.match(/function pulseEnd\(\)\{([\s\S]*?)\n\}/);
  assert(pulseEndMatch && /clearInterval\(RN\.pTick\)/.test(pulseEndMatch[1]) && /clearTimeout\(RN\.pEnd\)/.test(pulseEndMatch[1]),
    'P0.3 : pulseEnd() annule RN.pTick et RN.pEnd');
}

// P0.4 — Flotte ou coule : reset FL.busy + try/finally
{
  const flMatch = kicuitJs.match(/function flotteStart\(\)\{([\s\S]*?)async function dropObj/);
  assert(flMatch && /FL\.busy\s*=\s*false/.test(flMatch[1]), 'P0.4 : flotteStart() réinitialise FL.busy=false');
  const dropMatch = kicuitJs.match(/async function dropObj[\s\S]*?finally\s*\{[\s\S]*?FL\.busy\s*=\s*false/);
  assert(Boolean(dropMatch), 'P0.4 : dropObj() libère FL.busy dans un bloc finally');
}

// P0.5 — Estomac : checkStomDone() sur pointerdown ET pointermove
{
  const stomMatch = allKicuitJs.match(/function stomStage\(\)\{([\s\S]*?)function gutStage/);
  const hits = stomMatch ? (stomMatch[1].match(/checkStomDone\(\)/g) || []).length : 0;
  assert(hits >= 2, 'P0.5 : stomStage() appelle checkStomDone() au tap et au glissé', `appels=${hits}`);
}

// P0.6 + Socle v47 — registerRoom() pour les 15 écrans + go() coupe le scope précédent
{
  const EXPECTED_SCREENS = [
    's-start', 's-profile', 's-hub', 's-kitchen', 's-garden', 's-fromage',
    's-corps', 's-labo', 's-garage', 's-village', 's-marche', 's-ruche',
    's-nature', 's-tuyaux', 's-album', 's-coop'
  ];
  const regMatches = [...allKicuitJs.matchAll(/registerRoom\(\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
  // s-marche/s-ruche/s-nature/s-tuyaux sont enregistrés via VSCOPES = Object.fromEntries(['marche',...].map(k => [k, registerRoom('s-'+k,...)]))
  const vScopesMatch = kicuitJs.match(/\[([^\]]+)\]\.map\(\s*k\s*=>\s*\[k\s*,\s*registerRoom\(\s*['"]s-['"]\s*\+\s*k/);
  const vRooms = vScopesMatch ? [...vScopesMatch[1].matchAll(/['"]([a-z]+)['"]/g)].map(x => 's-' + x[1]) : [];
  const allRegistered = new Set([...regMatches, ...vRooms]);
  const missing = EXPECTED_SCREENS.filter(id => !allRegistered.has(id));
  assert(missing.length === 0, 'Socle v47 : les 16 écrans sont enregistrés via registerRoom()',
    missing.length ? `manquants: ${missing.join(', ')}` : '16/16');

  const goMatch = kicuitJs.match(/function go\(id\)\{([\s\S]*?)\n\}/);
  assert(goMatch && /prev\.scope\.stop\(\)/.test(goMatch[1]) && /prev\.leave/.test(goMatch[1]),
    'Socle v47 : go() appelle prev.leave() et prev.scope.stop()');
}

// P1.1 & Socle v47 — CSS scopé (les 5 collisions résolues + zéro sélecteur nu)
assert(!/#fWork,#cWork,#lWork/.test(kicuitCss), 'P1.1 : #lWork séparé de #fWork,#cWork (fond quadrillé préservé)');
assert(/#s-kitchen\s+\.fr-door\s+\.magnet\b/.test(kicuitCss) && /#magTable\s+\.magnet\b/.test(kicuitCss),
  'P1.1 : .magnet scopé (#s-kitchen .fr-door vs #magTable)');
assert(/#s-kitchen\s+\.fr-door\s+\.hint\b/.test(kicuitCss) && /#s-corps\s+\.hint\b/.test(kicuitCss),
  'P1.1 : .hint scopé (#s-kitchen .fr-door vs #s-corps)');
assert(/#packM\s+\.reveal\s+\.rays\b/.test(kicuitCss) && /#gWx\s+\.rays\b/.test(kicuitCss),
  'P1.1 : .rays scopé (#packM .reveal vs #gWx)');
assert(/#packM\s+\.c3d\s+\.face\b/.test(kicuitCss) && /#s-corps\s+\.nose\s+\.face\b/.test(kicuitCss),
  'P1.1 : .face scopé (#packM .c3d vs #s-corps .nose)');
assert(/#s-fromage\s+\.slotc\s+\.cbar\b/.test(kicuitCss), 'P1.1 : .slotc .cbar scopé (#s-fromage)');
assert(/#s-nature\s+\.leaf\b/.test(kicuitCss) && /#gWx\s+\.leaf\b/.test(kicuitCss),
  'P1.1 : .leaf scopé (#s-nature vs #gWx)');

// P1.2 — Zéro p.stars++ hors de addStar()
{
  const withoutAddStar = allKicuitJs.replace(/function addStar\(\)\{[^}]*\}/, '');
  assert(!/\.stars\s*\+\+/.test(withoutAddStar), 'P1.2 : aucune incrémentation directe .stars++ hors addStar()');
}

// P1.3 / P1.4 — Cube : OPP, worker timeout, d.reset
assert(/const\s+OPP\s*=\s*\{\s*R:\s*"L"/.test(cubeJs), 'P1.3 : cube.html mode Détective gère les faces opposées (OPP)');
assert(/setTimeout\([\s\S]{0,60}15000\)/.test(cubeJs) && /worker\.onerror/.test(cubeJs) && /addEventListener\(\s*["']error["']\s*,\s*fallback/.test(cubeJs),
  'P1.4 : cube.html solveState() a onerror + timeout 15 s + repli');
assert(/if\s*\(d\.reset\)\s*\{[^}]*setSpeed\(userSpeed\)[^}]*render\(\)/.test(cubeJs),
  'P1.4 : cube.html d.reset restaure userSpeed et appelle render()');

// P1.6 / P1.7 — Village : pas de double binding .vscr .gift, checkWeight pop, caisse C.lock
{
  const dupVscrGift = (kicuitJs.match(/querySelectorAll\(['"]\.vscr \.gift['"]\)/g) || []).length;
  const giftTapBindings = (kicuitJs.match(/querySelectorAll\(['"]\.gift['"]\)\.forEach\([^)]*onTap/g) || []).length;
  assert(dupVscrGift === 0 && giftTapBindings === 1, 'P1.7 : un seul listener onTap sur .gift (pas de doublon .vscr .gift)',
    `vscr=${dupVscrGift}, global=${giftTapBindings}`);
  const caisseBlock = villageJs.match(/VFN\.marche_caisse=function\(\)\{([\s\S]*?)\n\};/);
  assert(caisseBlock && /C\.lock/.test(caisseBlock[1]) && /nextRaf/.test(caisseBlock[1]),
    'P1.6/P1.7 : marche_caisse protégé par C.lock et nextRaf');
}

// P1.8 / Règle 0.2.6 — Zéro innerHTML en boucle d'animation, zéro <filter id="glowN">
{
  const animMatch = villageJs.match(/const animBees=\(\)=>\{([\s\S]*?)const panel=/);
  assert(animMatch && !/\.innerHTML\s*=/.test(animMatch[1]),
    'P1.8 : animBees() ne réécrit plus innerHTML par image');
  const lumInterval = allKicuitJs.match(/gaEvery\(\(\)=>\{[^}]*blOn[^}]*\}/);
  assert(lumInterval && /syncBlink\(\)/.test(lumInterval[0]) && !/\.innerHTML\s*=/.test(lumInterval[0]),
    'P1.8 : clignotants garage basculent une classe CSS sans innerHTML');
  assert(!/id="glowN"/.test(allKicuitJs), 'Règle 0.2.6 : aucun filtre SVG <filter id="glowN"> sur les nutriments');
  assert(garageJs.length > 0 && !/<filter\b/i.test(garageJs), 'v51 : js/garage.js extrait et zéro <filter> SVG');
  assert(/<script\s+src="js\/garage\.js"/.test(kicuitHtml), 'v51 : kicuit.html charge js/garage.js');
  assert(!/🧑‍✈️|🛢️/.test(garageJs) && /gaIsoVoy/.test(garageJs), 'v51 : voyants ISO dessinés en SVG dans le cockpit (zéro emoji)');
  assert(/gaBeltGrip/.test(garageJs) && /gaDipHandle/.test(garageJs) && /gaProbeRed/.test(garageJs),
    'v51 : gestes réels Garage (ceinture diagonale, jauge d\'huile à tirer, multimètre 2 pointes)');
  assert(/gaWheel/.test(garageJs) && !/>\s*⚡\s*<\/text>/.test(garageJs),
    'v51 : moteur 4 temps avec roue couplée et arc électrique SVG (zéro ⚡)');
  assert(/gaWrench/.test(garageJs) && /gaJack/.test(garageJs) && /gaSpare/.test(garageJs),
    'v52 : pneu avec clé en croix rotative, cric losange 3 coups et roue de secours glissable');
  assert(/onflash/.test(garageJs) && !/⬅️|➡️|🌫️|📯|🏗️|🛞/.test(garageJs),
    'v52 : lumières avec appels de phares en face et zéro emoji sur les outils/commandes');
  assert(/function hubCarSVG\(/.test(garageJs) && /hubCarSVG/.test(kicuitJs) && /function ctTab\(/.test(garageJs) && !/\bkart\b|\bcamion\b|\bfusee\b/.test(garageJs),
    'v52 : voiture peinte sur la Maison (hubCarSVG), Fiche de Révision (ctTab) et code mort kart/camion/fusee supprimé');
  assert(corpsJs.length > 0 && !/<filter\b/i.test(corpsJs) && /<script\s+src="js\/corps\.js"/.test(kicuitHtml),
    'v53 : js/corps.js extrait, chargé par kicuit.html et zéro <filter> SVG');
  assert(/cXrayLens/.test(corpsJs) && /corFoodSVG/.test(corpsJs) && /rEcgLine/.test(corpsJs) && /rO2Beads/.test(corpsJs),
    'v53 : Squelette Rayons X, Voyage 100 % SVG, Cœur flux O2 + ECG vivant');
  assert(/sWave/.test(corpsJs) && /sDrum/.test(corpsJs) && /vueIlluStart/.test(corpsJs) && /tongueMapStart/.test(corpsJs) && /spawnTactFx/.test(corpsJs) && /scentWispsSVG/.test(corpsJs),
    'v54 : 5 Sens complets (onde+tympan, vision Wanji+illusion, goût+langue, boîte tactile, pistage Wanji)');
  assert(/corDocToolSVG/.test(corpsJs) && /pawSplinterGame/.test(corpsJs) && /kneeBandageGame/.test(corpsJs) && /thermoGame/.test(corpsJs) && /soapBar/.test(corpsJs) && !/🌵|🦴|🔊|🧸|🚿|🧼|🩹|🌡️|🪥/.test(corpsJs),
    'v54 : Docteur Kicuit 100 % SVG (mains 5 doigts, écharde patte Wanji, pansement, thermomètre, 0 emoji)');
  assert(/function setMood\(/.test(kicuitJs) && /kc-eproud/.test(kicuitJs) && /kc-ant/.test(kicuitJs) && /wj-blink/.test(kicuitJs) && /#8a5a3c/.test(kicuitJs),
    'v55 : Kicuit et Wanji vivants (6 humeurs modulaires, antenne, clignement + demi-vairon préservé)');
  assert(/function kicuitBeep\(/.test(kicuitJs) && /function wanjiSound\(/.test(kicuitJs) && /function playJingle\(/.test(kicuitJs) && /function foley\(/.test(kicuitJs) && /parCalm/.test(kicuitJs),
    'v55 : Audio affectif (kicuitBeep, wanjiSound, playJingle, foley, Mode calme 🌙)');
  assert((kicuitCss.match(/@keyframes\s+wag\b/g) || []).length === 1,
    'v55 : un seul @keyframes wag dans kicuit.html (queue de Wanji protégée)');
  assert(/function applyDayCycle\(/.test(kicuitJs) && /function windowSkySVG\(/.test(kicuitJs) && /function hubFestSVG\(/.test(kicuitJs) && /function hubTrophiesSVG\(/.test(kicuitJs) && /dayBtn/.test(kicuitHtml),
    'v56 : Maison qui vit (heure du jour, fenêtres météo, fêtes de l\'année, trophées et micro-jouets)');
  assert(ritualJs.length > 0 && !/<filter\b/i.test(ritualJs) && /<script\s+src="js\/ritual\.js"/.test(kicuitHtml),
    'v57 : js/ritual.js extrait, chargé par kicuit.html et zéro <filter> SVG');
  /* v61 : recette de Claude — régressions trouvées au toucher */
  {
    const stIds = new Set([...allKicuitJs.matchAll(/\{id:'([a-zA-Z0-9_]+)',pg:/g)].map(m => m[1]));
    ['blanc', 'camembert', 'munster', 'reblochon', 'bleuauv', 'emmental', 'comte'].forEach(k => stIds.add('f_' + k)); /* autocollants de fromages générés */
    const recIds = [...kicuitJs.matchAll(/^\s{2}([a-zA-Z]+):\{n:'/gm)].map(m => 'r_' + m[1]);
    recIds.forEach(id => stIds.add(id));
    const memSt = [...ritualJs.matchAll(/st:'([a-zA-Z0-9_]+)'/g)].map(m => m[1]);
    const badMem = memSt.filter(id => !stIds.has(id));
    assert(badMem.length === 0, 'v61 : chaque souvenir de la Boîte à Souvenirs pointe vers un autocollant existant' + (badMem.length ? ' (manquants : ' + badMem.join(', ') + ')' : ''));
    assert(/k==='miel'\?T\(/.test(kicuitJs), 'v61 : la cuisine a un message « plus de miel » (plus de plantage CH_N[miel])');
    assert(/function sensOpen\(k\)\{sfx\.click\(\);COR_SCOPE\.stop\(\)/.test(corpsJs), 'v61 : changer de sens coupe les minuteurs du sens précédent');
    assert(/isA\(\)&&MEM_ST\.sel!==idx/.test(ritualJs), 'v61 : Boîte à Souvenirs jouable sans lire pour Nana (toucher = écouter, 2e toucher = choisir)');
    /* v64 : audit du village */
    assert(/if\(R\.busy\)\{vLater\(startDance,300\)/.test(villageJs), 'v64 : la danse des abeilles attend que l\'abeille soit posée (écran bloqué)');
    assert((villageJs.match(/draw\(\);check\(\);\}return;\}/g) || []).length === 2 && /if\(B\.step==='done'\)return;/.test(villageJs), 'v64 : balance vérifiée aussi quand on retire une masse, et verrouillée après une bonne réponse');
    assert(/if\(M\.g\.k==='miel'\)M\.q=Math\.min\(M\.q,v\.honey\)/.test(villageJs), 'v64 : un client ne demande jamais plus de miel qu\'il n\'y en a');
    assert(/!\(Q\.no\|\|''\)\.includes\(x\.f\)/.test(villageJs), 'v64 : « Qui mange qui » ne refuse jamais une vraie nourriture');
    assert(/p\.fest\[f\]=an;/.test(kicuitJs), 'v64 : la pochette de fête revient chaque année');
    /* v72 : les boîtes d'œufs */
    {
      const bo = readText('js/boites.js');
      assert(/if\(!isA\(\)\)/.test(bo) && /\['boites','Les boîtes','boite','a'\]/.test(kicuitHtml) && /id:'m_boites',pg:'village',nana:1/.test(kicuitHtml), 'v72 : Les boîtes et leur autocollant sont réservés au mode découverte');
      assert(!/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF]/u.test(bo.replace(/burst\([^;]*;/g, '')) && !/<filter/.test(bo) && swJs.includes('./js/boites.js') && /src="js\/boites\.js"/.test(kicuitHtml), 'v72 : js/boites.js chargé, préchargé hors ligne, sans emoji ni <filter>');
    }
    /* v71 : carnet de savant */
    {
      const sav = readText('js/savant.js'), tout = kicuitJs + villageJs + readText('js/corps.js') + readText('js/etal.js');
      const cles = [...sav.matchAll(/^  ([a-z]+):\{t:'/gm)].map(m => m[1]);
      const sans = cles.filter(k => !tout.includes(`savant('${k}'`));
      assert(/#s-labo \.dark\{[^}]*height:\d{3}px/.test(kicuitHtml), 'v71 : la zone des trois lumières a une vraie hauteur');
      assert(cles.length === 10 && !sans.length, 'v71 : 10 expériences, chacune branchée sur un vrai atelier', sans.join(' '));
      const pages = [...sav.matchAll(/h:\[([\s\S]*?)\],v:(\d)[\s\S]*?g:\[([\s\S]*?)\],w:(\d)/g)];
      assert(pages.length === 10 && new Set(pages.map(p => p[2])).size === 3 && new Set(pages.map(p => p[4])).size === 3, 'v71 : la bonne réponse n\'est pas toujours à la même place');
      assert(/if\(!S\.player\|\|isA\(\)\|\|savEtat\(k\)!==1\)return/.test(sav), 'v71 : un test ne compte qu\'après une hypothèse, et jamais pour Nana');
      assert(!/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF]/u.test(sav.replace(/burst\([^;]*;/g, '')) && !/<filter/.test(sav) && swJs.includes('./js/savant.js') && /src="js\/savant\.js"/.test(kicuitHtml), 'v71 : js/savant.js chargé, préchargé hors ligne, sans emoji ni <filter>');
    }
    /* v70 : mon étal */
    {
      const etal = readText('js/etal.js');
      const etp = [...etal.slice(etal.indexOf('const ETP={'), etal.indexOf('function etStock')).matchAll(/(?:^|[{,\s])([a-z_]+):\{n:'/g)].map(m => m[1]);
      const ch = (kicuitJs.match(/const CHORDER=\[([^\]]*)/) || ['', ''])[1].match(/[a-z]+/g) || [];
      assert(etp.length === 15 && ch.every(k => etp.includes('ch_' + k)), 'v70 : les 15 produits de l\'étal, dont tous les fromages', etp.join(' '));
      assert([...etal.matchAll(/,a:(\d)/g)].every(m => +m[1] <= 3), 'v70 : Nana ne compte jamais plus de 6 pièces par commande');
      const sansFx = etal.replace(/burst\([^;]*;/g, '').replace(/✔/g, '');
      assert(!/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF]/u.test(sansFx) && !/<filter/.test(etal) && swJs.includes('./js/etal.js') && /src="js\/etal\.js"/.test(kicuitHtml), 'v70 : js/etal.js chargé, préchargé hors ligne, sans emoji ni <filter>');
    }
    /* v69 : jardin et fromagerie sans emoji (hors particules), icônes existantes */
    {
      const ferme = readText('js/ferme.js');
      const EMO = /[\u{1F300}-\u{1FAFF}\u2600-\u2712\u2716-\u27BF\u2B00-\u2BFF\u23E9-\u23FA]/gu;
      const zones = [['jardin', '/* petites icônes */', "$('gArt').innerHTML"], ['fromagerie', 'const FAM={', '/* ---------- OUVERTURES'], ['météo du jardin', '/* ---------- MÉTÉO DU JARDIN', "/* ---------- SONS D'AMBIANCE"]];
      for (const [n, a, b] of zones) {
        const i = kicuitJs.indexOf(a), j = kicuitJs.indexOf(b, i), z = kicuitJs.slice(i, j).replace(/burst\([^;]*;/g, '');
        const r = z.match(EMO) || [];
        assert(i >= 0 && j > i && !r.length, 'v69 : zéro emoji dans ' + n + ' (hors particules)', r.join(' '));
      }
      const connus = new Set([...(kicuitJs.match(/const ICO=[\s\S]*?\n\}\)\(\)/) || [''])[0].matchAll(/([a-zA-Z0-9]+):['`"]/g), ...ferme.matchAll(/([a-zA-Z0-9]+):(?=[`fV])/g)].map(m => m[1]));
      const utilises = [...(kicuitJs + ferme + villageJs).matchAll(/\b(?:IC|icoS)\('([a-zA-Z0-9]+)'/g)].map(m => m[1]);
      const absents = [...new Set(utilises)].filter(k => !connus.has(k));
      assert(connus.size > 60 && !absents.length, 'v69 : chaque icône affichée est dessinée', absents.join(' '));
      assert(!EMO.test(ferme) && !/<filter/.test(ferme) && /src="js\/ferme\.js"/.test(kicuitHtml) && swJs.includes('./js/ferme.js'), 'v69 : js/ferme.js chargé, préchargé hors ligne, sans emoji ni <filter>');
    }
    /* v68 : tuyaux et carte du village dessinés, zéro emoji dans tout le village */
    {
      const bloc = kicuitJs.slice(kicuitJs.indexOf('LE VILLAGE : marché, rucher'), kicuitJs.indexOf('GARAGE : déplacé'));
      const reste = bloc.replace(/burst\([^;]*;/g, '').match(/[\u{1F300}-\u{1FAFF}\u2600-\u2712\u2716-\u27BF\u2B00-\u2BFF\u23E9-\u23FA]/gu) || [];
      assert(bloc.length > 500 && !reste.length, 'v68 : zéro emoji dans le code du village resté dans kicuit.html', reste.join(' '));
      assert(['tourne', 'course'].every(k => villageJs.includes('VFN.tuyaux_' + k + '=') && !kicuitJs.includes('VFN.tuyaux_' + k + '=')), 'v68 : les 2 jeux de tuyaux sont dans js/village.js, une seule fois');
      const carte = villageJs.slice(villageJs.indexOf('const VCARTE={'), villageJs.indexOf('function villageSVG'));
      assert(['marche', 'ruche', 'nature', 'tuyaux'].every(k => new RegExp('^' + k + ':', 'm').test(carte)) && !kicuitJs.includes('function villageSVG'), 'v68 : les 4 lieux de la carte du village sont dessinés');
    }
    /* v67 : nature dessinée */
    {
      const vnBloc = villageJs.slice(villageJs.indexOf('const VN={'), villageJs.indexOf('VN.neige='));
      const cles = s => [...s.matchAll(/'([a-z]+)'/g)].map(m => m[1]);
      const fq = villageJs.match(/const FOODQ=(.*)/)[1], bes = [...fq.matchAll(/\b[af]:'([a-z]+)'/g)].map(m => m[1]);
      const ch = cles(villageJs.match(/const CHAINS=(.*)/)[1]);
      const obj = [...villageJs.matchAll(/^const (?:OUTF|TAKE|WX2)=\{(.*)\};/gm)].flatMap(m => [...m[1].matchAll(/(?:^|[,}])([a-z]+):(?=['{])/g)].map(x => x[1])).filter(k => k !== 'take');
      assert(bes.length === 16 && ch.length === 16 && obj.length >= 14 && [...bes, ...ch, ...obj].every(k => new RegExp('^' + k + ':`', 'm').test(vnBloc)), 'v67 : animaux, aliments, tenues et temps ont tous leur dessin');
      assert(ch.every(k => new RegExp('\\b' + k + ":\\['").test(villageJs)), 'v67 : chaque maillon des chaînes alimentaires a son nom');
      assert(['eau', 'saisons', 'meteo', 'eco'].every(k => villageJs.includes('VFN.nature_' + k + '=') && !kicuitJs.includes('VFN.nature_' + k + '=')), 'v67 : les 4 jeux de la nature sont dans js/village.js, une seule fois');
    }
    /* v66 : rucher dessiné */
    {
      const fl = [...villageJs.slice(villageJs.indexOf('const FLW=')).split('\n')[0].matchAll(/k:'([a-z]+)'/g)].map(m => m[1]);
      assert(fl.length === 6 && fl.every(k => new RegExp('^' + k + ':', 'm').test(villageJs.slice(villageJs.indexOf('const VFL={')))), 'v66 : les 6 fleurs du rucher ont chacune leur dessin');
      assert(['ruche_butiner', 'ruche_ruche', 'ruche_miel'].every(k => villageJs.includes('VFN.' + k + '=') && !kicuitJs.includes('VFN.' + k + '=')), 'v66 : les 3 jeux du rucher sont dans js/village.js, une seule fois');
      const cssR = kicuitHtml.slice(kicuitHtml.indexOf('/* rucher (dessins'), kicuitHtml.indexOf('/* ===== Charte unique'));
      assert(!/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u.test(cssR), 'v66-v68 : zéro emoji dans le style du rucher, de la nature et des tuyaux');
    }
    /* v65 : marché dessiné */
    {
      const clients = [...villageJs.split('/* ===== RUCHER')[0].matchAll(/\['([a-z]+)','[A-Z][A-Za-z ]+'\]/g)].map(m => m[1]);
      const vcl = villageJs.slice(villageJs.indexOf('const VCL={'));
      assert(clients.length === 8 && clients.every(k => new RegExp('^' + k + ':', 'm').test(vcl)), 'v65 : les 8 clients du marché ont chacun leur dessin');
      const prods = [...villageJs.slice(villageJs.indexOf('const MG_N=')).matchAll(/\{k:'([a-z]+)',n:/g)].map(m => m[1]);
      assert(prods.length >= 20 && prods.every(k => new RegExp('^' + k + ':`', 'm').test(villageJs)), 'v65 : tous les produits du marché sont dessinés');
      const sansFx = villageJs.replace(/burst\([^;]*;/g, '');
      assert(!/[\u{1F300}-\u{1FAFF}\u2600-\u2712\u2716-\u27BF]/u.test(sansFx), 'v65-v68 : zéro emoji dans tout js/village.js (hors particules)');
      const ids = new Set([...villageJs.matchAll(/url\(#(va[A-Za-z]+)\)/g)].map(m => m[1]));
      assert([...ids].every(id => kicuitHtml.includes('id="' + id + '"')), 'v65 : chaque dégradé du village existe dans #g3defs');
      assert(/['"]\.\/js\/village\.js['"]/.test(swJs) && /src="js\/village\.js"/.test(kicuitHtml) && !/<filter/.test(villageJs), 'v65 : js/village.js chargé, préchargé hors ligne, sans <filter>');
    }
  }
  assert(/function dailyGazette\(/.test(ritualJs) && /function recordFact\(/.test(ritualJs) && /function startGentleTimer\(/.test(ritualJs) && /showGentleSleep/.test(ritualJs),
    'v57 : Le rituel (Gazette 3 missions, Boîte à Souvenirs espacée, Sablier bienveillant du soir)');
  assert(coopJs.length > 0 && !/<filter\b/i.test(coopJs) && /<script\s+src="js\/coop\.js"/.test(kicuitHtml),
    'v58–v59 : js/coop.js extrait, chargé par kicuit.html et zéro <filter> SVG');
  assert(/function coopCuisineRound\(/.test(coopJs) && /function coopMarcheRound\(/.test(coopJs) && /function coopGarageRound\(/.test(coopJs) && /function coopCubeRound\(/.test(coopJs) && /function awardCoop\(/.test(coopJs),
    'v58–v59 : Mode Coop Fratrie (4 jeux asymétriques + récompenses partagées aux 2 profils + page Ensemble)');
  assert(/ING\.miel\b/.test(kicuitJs) && /painEpices/.test(kicuitJs) && /laitMiel/.test(kicuitJs) && /gaDeliver/.test(garageJs),
    'v60 : Boucles inter-ateliers (Miel Rucher → Cuisine, Livraison Garage → Marché, Météo Nature ↔ Jardin)');
  assert(/id="cFree"/.test(kicuitJs) && /id="gFree"/.test(kicuitJs) && /GEAR_FREE/.test(kicuitJs),
    'v60 : Labo Bac à sable libre (Circuit et Engrenages)');
  assert(/function kicuitMiniSVG\(/.test(cubeJs) && /cGhost/.test(cubeJs) && /#FFF7EC/i.test(cubeHtml),
    'v60 : cube.html unifié aux couleurs de Kicuit + Mini-Kicuit coach + Fantôme de record');
  assert(/function parTableIdeas\(/.test(kicuitJs) && /function parRealMissions\(/.test(kicuitJs) && /function exportPostcard\(/.test(kicuitJs),
    'v60 : Carnet de bord Parents (3 idées à table + Missions En vrai !) + Carte postale PNG sur Ma page');
}

// P1.9 — Modales / bulle / z-index
{
  const zBubble = kicuitCss.match(/#bubble\{[^}]*z-index\s*:\s*(\d+)/);
  assert(zBubble && Number(zBubble[1]) >= 85, 'P1.9 : #bubble z-index ≥ 85', `z-index=${zBubble ? zBubble[1] : 'absent'}`);
  assert(!/\.swipeh/.test(kicuitCss) && !/swipeh/.test(kicuitJs), 'P1.9 : hint mort .swipeh supprimé');
}

// P2.1 / P2.2 / P2.4 — Accord G(), sauvegarde Parents + XSS, CSS/HTML propres
assert(/const\s+G\s*=\s*\(m,\s*f\)\s*=>/.test(kicuitJs) || /const\s+G\s*=\s*\(m,f\)=>/.test(kicuitJs),
  'P2.1 : helper G(m,f) défini dans kicuit.html');
assert(/const\s+G\s*=\s*\(m,\s*f\)\s*=>/.test(cubeJs), 'P2.1 : helper G(m,f) défini dans cube.html');
assert(!/id="rotate"[\s\S]{0,160}iPad/.test(kicuitHtml), 'P2.1 : #rotate neutre (sans mention « iPad »)');
assert(/cube-/.test(kicuitJs.slice(kicuitJs.indexOf('function parCubeKeys'))) && !/parMsg'\)\.innerHTML/.test(kicuitJs),
  'P2.2 : export Parents inclut cube-* et import n\'injecte pas de HTML (zéro XSS)');
assert(/\.btn\.b-green\b/.test(kicuitCss), 'P2.4 : .btn.b-green défini dans kicuit.html');
assert(!/id="fGoat"|id="fSheep"/.test(kicuitHtml), 'P2.4 : #fGoat et #fSheep morts supprimés');

/* =========================================================================
 * 5. MATRICE DYNAMIQUE DES 16 RECETTES NANA (Node vm)
 * ========================================================================= */
console.log('\n[5/7] Matrice des 18 recettes (chaleur moyenne + sabliers Nana + zéro collision)');
{
  const startRec = kicuitJs.indexOf('const RECIPES={');
  const endEval = kicuitJs.indexOf('/* ---------- autocollants ---------- */');
  const slice = kicuitJs.slice(startRec, endEval);
  const presetMatch = kicuitJs.match(/const\s+PRESETS\s*=\s*\{[^}]+\};/);
  assert(Boolean(presetMatch), 'Extraction PRESETS sabliers Nana');
  const sandbox = { cap: s => s ? s[0].toUpperCase() + s.slice(1) : '' };
  vm.runInNewContext(
    slice + '\n' + presetMatch[0] + '\nthis.__r = { RECIPES, REAL, PRESETS, resolve, evaluate, candidates };',
    sandbox,
    { filename: 'kicuit-recipes-vm' }
  );
  const { RECIPES, REAL, PRESETS, resolve, evaluate, candidates } = sandbox.__r;
  assert(REAL.length === 18, '18 vraies recettes dans RECIPES (16 + 2 au miel)', `trouvées=${REAL.length}`);

  const HEAT_MED = { four: 190, poele: 5, casserole: 5 };
  const unsolvable = [];
  const collisions = [];

  for (const id of REAL) {
    const R = RECIPES[id];
    const res = resolve(R.req, R.app);
    if (res.rid !== id || res.wrong) {
      collisions.push(`${id} → resolve=${res.rid}${res.wrong ? ' (wrong)' : ''}`);
    }
    const cands = candidates(R.req).filter(cid => RECIPES[cid].app === R.app);
    if (cands.length > 1) {
      collisions.push(`${id} ambigu sur ${R.app} : ${cands.join('/')}`);
    }
    const heat = HEAT_MED[R.app];
    const times = PRESETS[R.app];
    const working = times.filter(t => evaluate(res, R.app, heat, t, R.req).st === 'parfait');
    if (working.length === 0) {
      unsolvable.push(`${id} (${R.app}, heat=${heat}, sabliers=${times.join('/')})`);
    }
  }
  assert(collisions.length === 0, 'Aucune collision de recettes sur le même ustensile', collisions.join(' ; '));
  assert(unsolvable.length === 0, 'Toutes les 18 recettes réussissent à chaleur moyenne avec un sablier Nana', unsolvable.join(' ; '));
}

/* =========================================================================
 * 6. FORMULES RUBIK'S CUBE & coachStage() (Node vm)
 * ========================================================================= */
console.log('\n[6/7] Formules Rubik\'s Cube et coachStage()');
{
  const cubeLib = readText('vendor/cubejs/cube.js');
  const coachIdx = cubeJs.indexOf('function coachStage(');
  const renderCoachIdx = cubeJs.indexOf('function renderCoach(');
  assert(coachIdx > 0 && renderCoachIdx > coachIdx, 'Extraction coachStage() de cube.html');
  const coachSrc = cubeJs.slice(coachIdx, renderCoachIdx);

  const sandbox = { window: {}, console };
  sandbox.window = sandbox;
  vm.runInNewContext(cubeLib + '\n' + coachSrc + '\nthis.__coach = coachStage;', sandbox, { filename: 'cube-vm' });
  const Cube = sandbox.Cube;
  const coachStage = sandbox.__coach;

  function checkOrder(name, alg, expectedOrder) {
    const c = new Cube();
    for (let i = 1; i <= expectedOrder; i++) {
      c.move(alg);
      if (i < expectedOrder && c.isSolved()) {
        fail(`Formule « ${name} » ordre ${expectedOrder}`, `résolue trop tôt à ×${i}`);
        return;
      }
    }
    assert(c.isSolved(), `Formule « ${name} » revient à l'identité en ×${expectedOrder}`, alg);
  }

  checkOrder('La petite danse', "R U R' U'", 6);
  checkOrder('Damier', 'R2 L2 U2 D2 F2 B2', 2);
  checkOrder('La formule T', "R U R' U' R' F R2 U' R' U' R U R' F'", 2);
  checkOrder('Arêtes vers la droite (Ua)', "R U' R U R U R U' R' U' R2", 3);
  checkOrder('Arêtes vers la gauche (Ub)', "R2 U R U R' U' R' U' R' U R'", 3);
  checkOrder('Le poisson (Sune)', "R U R' U R U2 R'", 6);
  checkOrder('La ligne', "F R U R' U' F'", 6);
  checkOrder('Le L', "F U R U' R' F'", 6);

  // Ua et Ub doivent être inverses exacts l'un de l'autre
  {
    const c = new Cube();
    c.move("R U' R U R U R U' R' U' R2");
    c.move("R2 U R U R' U' R' U' R' U R'");
    assert(c.isSolved(), 'Ua et Ub sont bien inverses l\'une de l\'autre');
  }

  // Vérification coachStage() mode débutant ET mode express
  function stageAfter(alg, express) {
    const c = new Cube();
    c.move(alg);
    return coachStage(c.asString(), express);
  }
  assert(stageAfter('R', false) === 2 && stageAfter('R', true) === 2, 'coachStage : croix blanche manquante → niv 2');
  assert(stageAfter("R U R'", false) === 3 && stageAfter("R U R'", true) === 10, 'coachStage : coin blanc → niv 3 (débutant) / niv 10 (express)');
  assert(stageAfter("U R U' R' U' F' U F", false) === 4 && stageAfter("U R U' R' U' F' U F", true) === 4, 'coachStage : 2e couronne → niv 4');
  assert(stageAfter("F R U R' U' F'", false) === 5 && stageAfter("F R U R' U' F'", true) === 11, 'coachStage : croix jaune → niv 5 (débutant) / niv 11 (express)');
  assert(stageAfter("R U R' U R U2 R'", true) === 12, 'coachStage express : face jaune (Sune) → niv 12');
  assert(stageAfter("R U R' U' R' F R2 U' R' U' R U R' F'", true) === 13, 'coachStage express : coins (T-perm) → niv 13');
  assert(stageAfter("R U' R U R U R U' R' U' R2", true) === 14, 'coachStage express : arêtes (U-perm) → niv 14');
  assert(stageAfter('U', false) === 9 && stageAfter('U', true) === 9, 'coachStage : AUF seul → niv 9 (débutant & express)');
}

/* =========================================================================
 * 7. RÉSUMÉ
 * ========================================================================= */
console.log(`\n[7/7] Résultat check.mjs : ${passed} ✅  |  ${failed} ❌  |  ${warnings} ⚠️`);
if (failed > 0) process.exit(1);
