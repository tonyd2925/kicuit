/* ===== Mode Coop Fratrie (v58–v59) — 2 joueurs côte à côte, même tablette ===== */
/* Gauche = Nana / Perline (zéro lecture, gros boutons visuels) · Droite = Raf / Calypso (précision, calcul, timing) */
const COOP_SCOPE = registerRoom('s-coop', { leave() { coopLeave(); } });

const COOP_ST = {
  mode: null,
  round: 0,
  maxRounds: 3,
  lock: false,
  pumpTimer: null,
  data: null,
  returnTo: 's-profile'
};

function coopDB() {
  DB.coop = DB.coop || { wins: 0, cuisine: 0, marche: 0, garage: 0, cube: 0 };
  return DB.coop;
}

function awardCoop(id) {
  if (!SID[id]) return false;
  let granted = false;
  ['anna', 'rafael'].forEach(pk => {
    const p = DB[pk];
    if (!p) return;
    const have = !!p.st[id] || p.packs.some(t => t.id === id && !t.d) || p.tray.some(t => t.id === id && !t.d);
    if (!have) {
      p.packs.push({ id, d: false });
      granted = true;
    }
  });
  saveDB();
  if (S.player) updGift();
  return granted;
}

function coopGrantWin(mode) {
  const c = coopDB();
  c.wins = (c.wins || 0) + 1;
  c[mode] = (c[mode] || 0) + 1;
  /* +1 étoile pour chacun des deux profils */
  ['anna', 'rafael'].forEach(pk => { if (DB[pk]) DB[pk].stars = (DB[pk].stars || 0) + 1; });
  const won = [];
  const mainId = { cuisine: 'coop_cuisine', marche: 'coop_marche', garage: 'coop_garage', cube: 'coop_cube' }[mode];
  if (mainId && awardCoop(mainId)) won.push(mainId);
  if (c.wins >= 1 && awardCoop('coop_duo1')) won.push('coop_duo1');
  if (c.wins >= 3 && awardCoop('coop_duo3')) won.push('coop_duo3');
  if (c.wins >= 5 && awardCoop('coop_duo5')) won.push('coop_duo5');
  if (mode === 'cuisine' && c.cuisine >= 2 && awardCoop('coop_chef')) won.push('coop_chef');
  if (mode === 'garage' && c.garage >= 2 && awardCoop('coop_meca')) won.push('coop_meca');
  /* Si tous les 9 autres autocollants Coop sont obtenus (ou débloqués dans les pochettes/collés), or_coop ! */
  const otherCoop = ['coop_cuisine', 'coop_marche', 'coop_garage', 'coop_cube', 'coop_duo1', 'coop_duo3', 'coop_duo5', 'coop_chef', 'coop_meca'];
  const allHave = otherCoop.every(id => ['anna', 'rafael'].every(pk => {
    const p = DB[pk];
    return p && (p.st[id] || p.packs.some(t => t.id === id) || p.tray.some(t => t.id === id));
  }));
  if (allHave && awardCoop('or_coop')) won.push('or_coop');
  saveDB();
  return won;
}

function coopLeave() {
  COOP_ST.mode = null;
  COOP_ST.lock = false;
  clearInterval(COOP_ST.pumpTimer);
  COOP_ST.pumpTimer = null;
}

function enterCoop(from) {
  COOP_ST.returnTo = from || (S.player ? 's-hub' : 's-profile');
  go('s-coop');
  playJingle('s-coop');
  coopMenu();
}

function coopCountCollected() {
  const ids = STICK.filter(s => s.pg === 'coop').map(s => s.id);
  const p = DB.anna || DB.rafael;
  if (!p) return 0;
  return ids.filter(id => p.st[id] || p.packs.some(t => t.id === id) || p.tray.some(t => t.id === id)).length;
}

function coopCardArt(id) {
  const P = '#3b2f5c';
  if (id === 'cuisine') return `<svg viewBox="0 0 120 84" class="coop-ic"><ellipse cx="60" cy="68" rx="44" ry="10" fill="#ffe2b8" stroke="${P}" stroke-width="3"/><rect x="26" y="34" width="68" height="34" rx="10" fill="#ff7a59" stroke="${P}" stroke-width="3.5"/><path d="M26 42 H94" stroke="#fff" stroke-width="3" opacity=".4"/><path d="M36 32 C34 16 54 14 58 24 C66 14 86 16 84 32Z" fill="#fff" stroke="${P}" stroke-width="3.2"/><path d="M44 12 Q40 4 46 2 M62 10 Q58 2 64 0 M78 12 Q74 4 80 2" fill="none" stroke="#ff9a3c" stroke-width="3" stroke-linecap="round"/></svg>`;
  if (id === 'marche') return `<svg viewBox="0 0 120 84" class="coop-ic"><path d="M18 32 L26 12 H94 L102 32Z" fill="#ff5a5a" stroke="${P}" stroke-width="3.4" stroke-linejoin="round"/><path d="M42 12 L38 32 H56 L58 12Z M78 12 L80 32 H96 L90 12Z" fill="#fff"/><rect x="24" y="32" width="72" height="42" rx="8" fill="#fff8ea" stroke="${P}" stroke-width="3.4"/><circle cx="44" cy="54" r="12" fill="#ff5a5a" stroke="${P}" stroke-width="2.8"/><circle cx="74" cy="54" r="13" fill="#ffd23a" stroke="${P}" stroke-width="2.8"/><text x="74" y="59" text-anchor="middle" font-size="13" font-weight="900" fill="${P}">€</text></svg>`;
  if (id === 'garage') return `<svg viewBox="0 0 120 84" class="coop-ic"><path d="M18 58 L26 36 H52 L66 24 H94 L104 42 H108 V58Z" fill="#4c8dff" stroke="${P}" stroke-width="3.4" stroke-linejoin="round"/><circle cx="38" cy="60" r="13" fill="#3a4052" stroke="${P}" stroke-width="3.4"/><circle cx="38" cy="60" r="5" fill="#dfe6f2"/><circle cx="88" cy="60" r="13" fill="#3a4052" stroke="${P}" stroke-width="3.4"/><circle cx="88" cy="60" r="5" fill="#dfe6f2"/><path d="M56 36 H92 L86 28 H66Z" fill="#cfeaff" stroke="${P}" stroke-width="2.5"/></svg>`;
  return `<svg viewBox="0 0 120 84" class="coop-ic"><g stroke="${P}" stroke-width="3" stroke-linejoin="round"><rect x="34" y="14" width="18" height="18" rx="3" fill="#ff5a5a"/><rect x="52" y="14" width="18" height="18" rx="3" fill="#ffd23a"/><rect x="70" y="14" width="18" height="18" rx="3" fill="#4c8dff"/><rect x="34" y="32" width="18" height="18" rx="3" fill="#5ec26a"/><rect x="52" y="32" width="18" height="18" rx="3" fill="#fff"/><rect x="70" y="32" width="18" height="18" rx="3" fill="#ff9a3c"/><rect x="34" y="50" width="18" height="18" rx="3" fill="#4c8dff"/><rect x="52" y="50" width="18" height="18" rx="3" fill="#ff5a5a"/><rect x="70" y="50" width="18" height="18" rx="3" fill="#5ec26a"/></g></svg>`;
}

function coopMenu() {
  coopLeave();
  $('coopMenuBtn').classList.add('hidden');
  $('coopScore').innerHTML = `${IC('coop')} <span>${coopCountCollected()}/10 Exploits</span>`;
  const games = [
    { id: 'cuisine', t: 'Cuisine en Duo', l: `${KF.a} met les ingrédients`, r: `${KF.r} règle le four` },
    { id: 'marche', t: 'Marché en Équipe', l: `${KF.a} remplit le panier`, r: `${KF.r} calcule la caisse` },
    { id: 'garage', t: 'Garage Chrono', l: `${KF.a} passe l'outil`, r: `${KF.r} répare l'auto` },
    { id: 'cube', t: 'Cube Mystère', l: `${KF.a} crée le code`, r: `${KF.r} décode à l'envers` }
  ];
  $('coopBody').innerHTML = `
    <div class="coop-menu">
      <div class="coop-hero">
        <div class="coop-av">${avatar('anna')}<b>${KF.a}</b><small>À gauche</small></div>
        <div class="coop-mid">
          <h2>Mode Fratrie : jouez ensemble !</h2>
          <p>Chacun a son côté de la tablette : impossible de gagner sans s'entraider !</p>
        </div>
        <div class="coop-av">${avatar('rafael')}<b>${KF.r}</b><small>À droite</small></div>
      </div>
      <div class="coop-grid">
        ${games.map(g => `<button class="coop-card" data-cmode="${g.id}">
          ${coopCardArt(g.id)}
          <div class="cc-t">${g.t}</div>
          <div class="cc-roles"><span class="cc-l">${g.l}</span><span class="cc-r">${g.r}</span></div>
        </button>`).join('')}
      </div>
    </div>`;
  say(`Bienvenue dans le mode fratrie ! ${KF.a} à gauche, ${KF.r} à droite : choisissez une aventure !`, 'Mode fratrie : choisissez un jeu !');
}

function coopStart(mode) {
  coopLeave();
  COOP_ST.mode = mode;
  COOP_ST.round = 0;
  COOP_ST.maxRounds = 3;
  COOP_ST.lock = false;
  $('coopMenuBtn').classList.remove('hidden');
  coopNextRound();
}

function coopSetHeader() {
  $('coopScore').innerHTML = `${IC('coop')} <span>Manche ${COOP_ST.round + 1} / ${COOP_ST.maxRounds}</span>`;
}

function coopArenaShell(leftHtml, rightHtml, bannerHtml) {
  $('coopBody').innerHTML = `
    <div class="coop-arena">
      <div class="coop-banner">${bannerHtml}</div>
      <div class="coop-split">
        <div class="coop-side coop-left">
          <div class="cs-head"><div class="cs-av">${avatar('anna')}</div><span>${KF.a}</span></div>
          <div class="cs-body" id="coopL">${leftHtml}</div>
        </div>
        <div class="coop-side coop-right">
          <div class="cs-head"><div class="cs-av">${avatar('rafael')}</div><span>${KF.r}</span></div>
          <div class="cs-body" id="coopR">${rightHtml}</div>
        </div>
      </div>
    </div>`;
}

function coopRoundWin(msg) {
  if (COOP_ST.lock) return;
  COOP_ST.lock = true;
  clearInterval(COOP_ST.pumpTimer); COOP_ST.pumpTimer = null;
  sfx.fanfare();
  confetti(26, ['#ff7fa8', '#4c8dff', '#ffd23a', '#5ec26a']);
  say(msg, 'Bravo l\'équipe !');
  COOP_SCOPE.later(() => {
    COOP_ST.round++;
    COOP_ST.lock = false;
    if (COOP_ST.round >= COOP_ST.maxRounds) {
      coopVictory();
    } else {
      coopNextRound();
    }
  }, 1500);
}

function coopVictory() {
  const mode = COOP_ST.mode;
  const won = coopGrantWin(mode);
  sfx.holo();
  confetti(55, ['#ff7fa8', '#4c8dff', '#ffd23a', '#5ec26a', '#a77bf3']);
  const cards = won.length
    ? `<div class="coop-won">${won.map(id => `<div class="cw-it">${sart(id)}<span>${SID[id].n}</span></div>`).join('')}</div>`
    : `<div class="coop-won-note">Super équipe ! +1 étoile chacun (tous les autocollants de ce jeu sont déjà dans vos albums !).</div>`;
  $('coopBody').innerHTML = `
    <div class="coop-win">
      <div class="cw-mascots"><div>${kicuitSVG()}</div><div>${wanjiSVG()}</div></div>
      <h2>Bravo ${KF.a} et ${KF.r} !</h2>
      <p>3 manches réussies ensemble ! +1 étoile pour chacun${won.length ? ' et un nouvel autocollant dans VOS DEUX albums !' : ' !'}</p>
      ${cards}
      <div class="cw-btns">
        <button class="btn b-orange" data-cmode="${mode}">Rejouer</button>
        <button class="btn b-blue" data-cmenu="1">Autre jeu Coop</button>
      </div>
    </div>`;
  setMood('kc', 'proud', 2600, $('coopBody'));
  setMood('wj', 'happy', 2600, $('coopBody'));
  say(`Victoire d'équipe ! ${KF.a} et ${KF.r}, vous gagnez chacun une étoile${won.length ? ' et un autocollant partagé dans la page Ensemble' : ''} !`, 'Victoire d\'équipe !');
}

function coopNextRound() {
  if (COOP_ST.mode === 'cuisine') coopCuisineRound();
  else if (COOP_ST.mode === 'marche') coopMarcheRound();
  else if (COOP_ST.mode === 'garage') coopGarageRound();
  else if (COOP_ST.mode === 'cube') coopCubeRound();
}

/* ===== 1. CUISINE EN DUO ===== */
const COOP_RECIPES = [
  { rid: 'gateau', n: 'Gâteau', req: ['farine', 'oeuf', 'sucre'], temp: 180, time: 25 },
  { rid: 'pizza', n: 'Pizza', req: ['farine', 'tomate', 'gruyere'], temp: 220, time: 15 },
  { rid: 'quiche', n: 'Quiche', req: ['oeuf', 'lait', 'gruyere'], temp: 190, time: 30 },
  { rid: 'gateauFraise', n: 'Gâteau aux fraises', req: ['farine', 'oeuf', 'fraise'], temp: 180, time: 25 },
  { rid: 'gratin', n: 'Gratin de tomates', req: ['tomate', 'gruyere', 'beurre'], temp: 200, time: 20 }
];
function coopCuisineRound() {
  coopSetHeader('Cuisine en Duo');
  const rec = COOP_RECIPES[COOP_ST.round % COOP_RECIPES.length];
  const extras = shuf(['chocolat', 'fraise', 'beurre', 'lait', 'tomate', 'sucre', 'farine', 'oeuf', 'gruyere'].filter(k => !rec.req.includes(k))).slice(0, 3);
  const tray = shuf([...rec.req, ...extras]);
  COOP_ST.data = { rec, tray, inBowl: [], mixed: false, heat: 120, time: 10 };
  coopRenderCuisine();
  say(`Manche ${COOP_ST.round + 1} : ${KF.a} prépare les ingrédients du ${rec.n.toLowerCase()}, ${KF.r} règle le four à ${rec.temp} degrés pendant ${rec.time} minutes !`, `${rec.n} : à vos postes !`);
}
function coopRenderCuisine() {
  const d = COOP_ST.data, r = d.rec;
  const allIn = r.req.every(k => d.inBowl.includes(k));
  const banner = `<div class="cb-dish">${dishSVG(r.rid)}</div><div class="cb-info"><b>${r.n}</b><div class="cb-reqs">${r.req.map(k => `<span class="cb-chip ${d.inBowl.includes(k) ? 'ok' : ''}">${ingSVG(k)}</span>`).join('')}</div></div><div class="cb-target">Four : <b>${r.temp} °C</b> · <b>${r.time} min</b></div>`;
  const left = `
    <div class="cc-ings">${d.tray.map(k => `<button class="cc-ing ${d.inBowl.includes(k) ? 'used' : ''}" data-cing="${k}">${ingSVG(k)}</button>`).join('')}</div>
    <div class="cc-bowl-row">
      <div class="cc-status">${d.mixed ? '✅ Pâte prête ! Au tour du four !' : allIn ? 'Tout est dedans ! Touche Mélanger !' : `Touche les ${r.req.length} ingrédients en haut`}</div>
      <button class="btn b-orange cc-mix" data-cmix="1" ${(!allIn || d.mixed) ? 'disabled' : ''}>Mélanger !</button>
    </div>`;
  const tempOk = Math.abs(d.heat - r.temp) <= 10, timeOk = Math.abs(d.time - r.time) <= 5;
  const right = `
    <div class="cc-oven-box">
      <div class="cc-ctrl"><span>Température</span><div class="cc-step"><button class="step" data-ch="-10">−</button><b class="${tempOk ? 'ok' : ''}">${d.heat} °C</b><button class="step" data-ch="10">+</button></div></div>
      <div class="cc-ctrl"><span>Durée</span><div class="cc-step"><button class="step" data-ct="-5">−</button><b class="${timeOk ? 'ok' : ''}">${d.time} min</b><button class="step" data-ct="5">+</button></div></div>
      <div class="cc-status">${d.mixed ? 'La pâte est prête : allume le four !' : `En attente de la pâte de ${KF.a}…`}</div>
      <button class="btn b-green cc-cook" data-ccook="1" ${!d.mixed ? 'disabled' : ''}>Enfourner !</button>
    </div>`;
  coopArenaShell(left, right, banner);
}

/* ===== 2. MARCHÉ EN ÉQUIPE ===== */
const COOP_PROD = {
  pomme: { n: 'Pomme', p: 2, svg: '<circle cx="32" cy="36" r="19" fill="#ff5252" stroke="#3b2f5c" stroke-width="3.2"/><path d="M32 17 V10 M32 16 Q44 8 46 18 Q38 22 32 16Z" fill="#5ec26a" stroke="#3b2f5c" stroke-width="2.8" stroke-linejoin="round"/>' },
  carotte: { n: 'Carotte', p: 1, svg: '<path d="M18 50 L36 16 L48 28 Z" fill="#ff8a3a" stroke="#3b2f5c" stroke-width="3.2" stroke-linejoin="round"/><path d="M38 18 L44 8 M42 22 L54 16 M46 26 L56 26" stroke="#4dc46a" stroke-width="4" stroke-linecap="round"/>' },
  poire: { n: 'Poire', p: 3, svg: '<path d="M32 14 C38 14 40 24 46 34 C52 46 44 56 32 56 C20 56 12 46 18 34 C24 24 26 14 32 14Z" fill="#b8e454" stroke="#3b2f5c" stroke-width="3.2"/><path d="M32 14 V8" stroke="#6b3b1f" stroke-width="4" stroke-linecap="round"/>' }
};
const COOP_ORDERS = [
  { items: [{ k: 'pomme', q: 2 }, { k: 'carotte', q: 3 }], pay: 0 },
  { items: [{ k: 'pomme', q: 3 }, { k: 'poire', q: 1 }], pay: 10 },
  { items: [{ k: 'poire', q: 2 }, { k: 'carotte', q: 4 }], pay: 20 }
];
function coopMarcheRound() {
  coopSetHeader('Marché en Équipe');
  const ord = COOP_ORDERS[COOP_ST.round % COOP_ORDERS.length];
  const total = ord.items.reduce((s, it) => s + it.q * COOP_PROD[it.k].p, 0);
  const needChange = ord.pay > 0 ? ord.pay - total : total;
  COOP_ST.data = { ord, total, needChange, crate: {}, entered: 0 };
  ord.items.forEach(it => COOP_ST.data.crate[it.k] = 0);
  coopRenderMarche();
  say(`Manche ${COOP_ST.round + 1} : ${KF.a} remplit la caisse avec les bons fruits, ${KF.r} ${ord.pay ? `rend la monnaie sur ${ord.pay} euros` : 'calcule le total'} !`, 'Au marché ensemble !');
}
function coopRenderMarche() {
  const d = COOP_ST.data, ord = d.ord;
  const crateOk = ord.items.every(it => (d.crate[it.k] || 0) === it.q);
  const prodSvg = k => `<svg viewBox="0 0 64 64" class="cm-svg">${COOP_PROD[k].svg}</svg>`;
  const banner = `<div class="cb-mar">${ord.items.map(it => `<div class="cb-mit">${prodSvg(it.k)}<b>× ${it.q}</b><span>(${COOP_PROD[it.k].p} €)</span></div>`).join('<span class="cb-plus">+</span>')}${ord.pay ? `<span class="cb-pay">Client donne ${ord.pay} €</span>` : '<span class="cb-pay">Total à payer ?</span>'}</div>`;
  const left = `
    <div class="cm-slots">${ord.items.map(it => {
      const cur = d.crate[it.k] || 0;
      return `<div class="cm-row">
        <div class="cm-dots">${Array.from({ length: it.q }, (_, i) => `<span class="cm-dot ${i < cur ? 'on' : ''}">${prodSvg(it.k)}</span>`).join('')}</div>
        <button class="cm-add" data-cadd="${it.k}">+1</button>
      </div>`;
    }).join('')}</div>
    <div class="cc-status">${crateOk ? '✅ Panier complet ! À la caisse !' : 'Touche +1 jusqu\'à remplir chaque case !'}</div>`;
  const label = ord.pay ? `Monnaie à rendre (${ord.pay} € − total)` : 'Total en euros';
  const right = `
    <div class="cm-calc">
      <div class="cm-lab">${label}</div>
      <div class="cm-screen">${d.entered} €</div>
      <div class="cm-coins">${[1, 2, 5, 10].map(v => `<button class="cm-coin" data-ccoin="${v}">+${v} €</button>`).join('')}<button class="cm-coin cm-clr" data-ccoin="0">Effacer</button></div>
      <div class="cc-status">${crateOk ? 'Panier pesé ! Encaisse !' : `Attends le panier de ${KF.a}…`}</div>
      <button class="btn b-green" data-cserve="1" ${!crateOk ? 'disabled' : ''}>Valider la caisse !</button>
    </div>`;
  coopArenaShell(left, right, banner);
}

/* ===== 3. GARAGE CHRONO ===== */
const COOP_TOOLS = [
  { id: 'cle', n: 'Clé en croix', svg: '<path d="M16 16 L48 48 M48 16 L16 48" stroke="#6f7e9c" stroke-width="9" stroke-linecap="round"/><circle cx="32" cy="32" r="7" fill="#3b2f5c"/>' },
  { id: 'bidon', n: 'Bidon d\'huile', svg: '<rect x="16" y="20" width="32" height="36" rx="7" fill="#ffb82e" stroke="#3b2f5c" stroke-width="3.2"/><rect x="24" y="10" width="14" height="10" rx="3" fill="#ff5a5a" stroke="#3b2f5c" stroke-width="2.8"/><path d="M32 32 C26 40 26 48 32 48 C38 48 38 40 32 32Z" fill="#a86a18"/>' },
  { id: 'pompe', n: 'Pompe à air', svg: '<rect x="26" y="18" width="12" height="36" rx="4" fill="#4c8dff" stroke="#3b2f5c" stroke-width="3"/><path d="M16 14 H48 M20 54 H44" stroke="#3b2f5c" stroke-width="5" stroke-linecap="round"/>' }
];
const STAR_SEQ = [1, 3, 5, 2, 4];
function coopGarageRound() {
  coopSetHeader('Garage Chrono');
  const tasks = ['roue', 'huile', 'pneu'];
  const kind = tasks[COOP_ST.round % tasks.length];
  COOP_ST.data = { kind, needTool: kind === 'roue' ? 'cle' : kind === 'huile' ? 'bidon' : 'pompe', hasTool: false, starIdx: 0, oil: 15, bar: 1.0 };
  coopRenderGarage();
  const txt = kind === 'roue' ? `${KF.a} passe la clé en croix, ${KF.r} serre les 5 écrous en étoile !`
    : kind === 'huile' ? `${KF.a} passe le bidon d'huile, ${KF.r} ajuste le niveau entre MIN et MAX !`
      : `${KF.a} pompe de l'air dans le pneu, ${KF.r} dit STOP à 2,2 bar !`;
  say(txt, 'Au garage en équipe !');
}
function coopRenderGarage() {
  const d = COOP_ST.data;
  const titles = { roue: 'Serrage roue en étoile (1→3→5→2→4)', huile: 'Niveau d\'huile entre MIN et MAX', pneu: 'Gonflage du pneu à 2,2 bar' };
  const banner = `<div class="cb-gar"><b>${titles[d.kind]}</b></div>`;
  const toolBtns = COOP_TOOLS.map(t => `<button class="cg-tool ${t.id === d.needTool && !d.hasTool ? 'want' : ''} ${d.hasTool && t.id === d.needTool ? 'given' : ''}" data-ctool="${t.id}"><svg viewBox="0 0 64 64">${t.svg}</svg><span>${t.n}</span></button>`).join('');
  const left = d.kind === 'pneu' && d.hasTool
    ? `<div class="cg-pump-box"><div class="cc-status">Pompe vite pour gonfler !</div><button class="btn b-orange cg-pump" data-cpump="1">Pomper +0,2 bar !</button></div>`
    : `<div class="cg-tools">${toolBtns}</div><div class="cc-status">${d.hasTool ? '✅ Outil passé ! À droite de jouer !' : 'Touche l\'outil qui brille pour le passer !'}</div>`;
  let right = '';
  if (d.kind === 'roue') {
    const pts = [[120, 44], [190, 96], [164, 174], [76, 174], [50, 96]];
    const nextN = STAR_SEQ[d.starIdx];
    right = `<div class="cg-wheel-wrap">
      <svg viewBox="0 0 240 220" class="cg-wsvg">
        <circle cx="120" cy="112" r="92" fill="#3a4052" stroke="#3b2f5c" stroke-width="5"/>
        <circle cx="120" cy="112" r="56" fill="#dfe6f2" stroke="#3b2f5c" stroke-width="4"/>
        ${pts.map(([x, y], i) => {
          const num = i + 1, done = STAR_SEQ.indexOf(num) < d.starIdx, want = d.hasTool && num === nextN;
          return `<g data-cnut="${num}" class="cg-nut ${done ? 'done' : ''} ${want ? 'want' : ''}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="22" fill="${done ? '#5ec26a' : want ? '#ffd23a' : '#fff'}" stroke="#3b2f5c" stroke-width="4"/><text x="${x}" y="${y + 7}" text-anchor="middle" font-size="20" font-weight="900" fill="#3b2f5c">${num}</text></g>`;
        }).join('')}
      </svg>
      <div class="cc-status">${d.hasTool ? `Serre l'écrou ${nextN} (en étoile)` : `Demande la clé à ${KF.a} !`}</div>
    </div>`;
  } else if (d.kind === 'huile') {
    const inZone = d.oil >= 45 && d.oil <= 75;
    right = `<div class="cg-oil-wrap">
      <div class="cg-stick"><div class="cg-zone"><span>MAX</span><span>MIN</span></div><div class="cg-fill" style="height:${d.oil}%"></div></div>
      <div class="cg-oil-btns">
        <button class="btn b-orange" data-coil="15" ${!d.hasTool ? 'disabled' : ''}>Verser +</button>
        <button class="btn b-grey" data-coil="-10" ${!d.hasTool ? 'disabled' : ''}>Essuyer −</button>
        <button class="btn b-green" data-coilok="1" ${(!d.hasTool || !inZone) ? 'disabled' : ''}>Niveau OK !</button>
      </div>
      <div class="cc-status">${!d.hasTool ? `Demande le bidon à ${KF.a} !` : inZone ? 'Parfait, entre MIN et MAX !' : 'Verse entre MIN et MAX !'}</div>
    </div>`;
  } else {
    const ok = d.bar >= 2.0 && d.bar <= 2.4;
    right = `<div class="cg-bar-wrap">
      <div class="cg-gauge ${ok ? 'ok' : d.bar > 2.4 ? 'high' : ''}"><b>${d.bar.toFixed(1).replace('.', ',')} bar</b><span>Cible : 2,2 bar</span></div>
      <div class="cg-bar-btns">
        <button class="btn b-green" data-cstop="1" ${!d.hasTool ? 'disabled' : ''}>STOP (2,2 bar) !</button>
        <button class="btn b-grey" data-cbleed="1" ${!d.hasTool ? 'disabled' : ''}>Dégonfler −0,2</button>
      </div>
      <div class="cc-status">${!d.hasTool ? `Demande la pompe à ${KF.a} !` : ok ? 'Pile à 2,2 bar ! Appuie sur STOP !' : d.bar > 2.4 ? 'Trop gonflé ! Dégonfle un peu.' : `${KF.a} pompe : guette 2,2 bar !`}</div>
    </div>`;
  }
  coopArenaShell(left, right, banner);
}

/* ===== 4. CUBE MYSTÈRE ===== */
const CUBE_MOVES = [
  { id: 'U', inv: 'U\'', c: '#4c8dff', arrow: '↻ Haut' },
  { id: 'R', inv: 'R\'', c: '#ff5a5a', arrow: '↻ Droite' },
  { id: 'F', inv: 'F\'', c: '#5ec26a', arrow: '↻ Avant' },
  { id: 'D', inv: 'D\'', c: '#ffd23a', arrow: '↻ Bas' }
];
const CUBE_BASE = ['#ff5a5a', '#ffd23a', '#4c8dff', '#5ec26a', '#ffffff', '#ff9a3c', '#4c8dff', '#ff5a5a', '#5ec26a'];
function cubeApply(arr, moveId) {
  const a = arr.slice();
  const rot = (i, j, k, l) => { const t = a[i]; a[i] = a[l]; a[l] = a[k]; a[k] = a[j]; a[j] = t; };
  if (moveId === 'U') rot(0, 1, 2, 5);
  else if (moveId === 'U\'') rot(5, 2, 1, 0);
  else if (moveId === 'R') rot(2, 5, 8, 7);
  else if (moveId === 'R\'') rot(7, 8, 5, 2);
  else if (moveId === 'F') rot(0, 2, 8, 6);
  else if (moveId === 'F\'') rot(6, 8, 2, 0);
  else if (moveId === 'D') rot(6, 7, 8, 3);
  else if (moveId === 'D\'') rot(3, 8, 7, 6);
  return a;
}
function coopCubeRound() {
  coopSetHeader('Cube Mystère');
  const len = COOP_ST.round === 2 ? 3 : 2;
  COOP_ST.data = { len, seq: [], hidden: false, undo: [], state: CUBE_BASE.slice() };
  coopRenderCube();
  say(`Manche ${COOP_ST.round + 1} : ${KF.a} choisit ${len} coups de couleur, puis ${KF.r} les défait dans l'ordre inverse !`, 'Cube mystère à deux !');
}
function coopRenderCube() {
  const d = COOP_ST.data;
  const grid = `<svg viewBox="0 0 112 112" class="ccube-svg">${d.state.map((col, i) => `<rect x="${4 + (i % 3) * 35}" y="${4 + Math.floor(i / 3) * 35}" width="32" height="32" rx="6" fill="${col}" stroke="#3b2f5c" stroke-width="3.2"/>`).join('')}</svg>`;
  const banner = `<div class="cb-cube">${grid}<div class="cb-cinfo"><b>${d.hidden ? `${KF.r} : défais les coups à l'envers !` : `${KF.a} : crée un code de ${d.len} couleurs !`}</b><div class="cb-seq">${d.seq.map((m, i) => {
    const mv = CUBE_MOVES.find(x => x.id === m);
    const done = d.hidden && i >= d.seq.length - d.undo.length;
    /* une fois le défi envoyé, le code est caché : Raf doit se souvenir des coups de Nana (l'indice reste disponible) */
    if (d.hidden && !done) return `<span class="cb-pill" style="background:#b9b3cc">?</span>`;
    return `<span class="cb-pill ${done ? 'done' : ''}" style="background:${mv.c}">${mv.id}</span>`;
  }).join('') || '<span class="cb-empty">En attente…</span>'}</div></div></div>`;
  const left = `
    <div class="ccube-btns">${CUBE_MOVES.map(m => `<button class="ccube-btn" style="background:${m.c}" data-cmv="${m.id}" ${(d.hidden || d.seq.length >= d.len) ? 'disabled' : ''}>${m.arrow}</button>`).join('')}</div>
    <div class="cc-status">${d.hidden ? 'Code envoyé à droite !' : `${d.seq.length}/${d.len} coups choisis`}</div>
    <button class="btn b-orange" data-clock="1" ${(d.hidden || d.seq.length < d.len) ? 'disabled' : ''}>Envoyer le défi !</button>`;
  const right = `
    <div class="ccube-btns">${CUBE_MOVES.map(m => `<button class="ccube-btn" style="background:${m.c}" data-cinv="${m.inv}" ${!d.hidden ? 'disabled' : ''}>${m.inv} (inverser)</button>`).join('')}</div>
    <div class="cc-status">${!d.hidden ? `Attends le code secret de ${KF.a}…` : `Inverse le dernier coup en premier (${d.undo.length}/${d.seq.length})`}</div>`;
  coopArenaShell(left, right, banner);
}

/* ===== ÉCOUTEURS TACTILES (onTap exclusivement) ===== */
onTap($('coopHome'), () => {
  sfx.click();
  const dest = COOP_ST.returnTo;
  coopLeave();
  if (dest === 's-hub' && S.player) enterHub();
  else go('s-profile');
});
onTap($('coopMenuBtn'), () => { sfx.click(); coopMenu(); });

onTap($('coopBody'), e => {
  if (COOP_ST.lock) return;
  const cm = e.target.closest('[data-cmode]');
  if (cm) { sfx.pop(); coopStart(cm.dataset.cmode); return; }
  if (e.target.closest('[data-cmenu]')) { sfx.click(); coopMenu(); return; }

  const d = COOP_ST.data;
  if (!d) return;

  /* --- Cuisine --- */
  if (COOP_ST.mode === 'cuisine') {
    const ing = e.target.closest('[data-cing]');
    if (ing) {
      const k = ing.dataset.cing;
      if (d.inBowl.includes(k) || d.mixed) return;
      if (d.rec.req.includes(k)) {
        d.inBowl.push(k); sfx.pop(); coopRenderCuisine();
      } else {
        sfx.yuck(); say('Pas celui-là ! Regarde les images en haut.', false);
      }
      return;
    }
    if (e.target.closest('[data-cmix]')) {
      d.mixed = true; sfx.whisk(); coopRenderCuisine();
      say(`Bien mélangé ${KF.a} ! ${KF.r}, règle le four et enfourne !`, false);
      return;
    }
    const ch = e.target.closest('[data-ch]');
    if (ch) { d.heat = Math.max(80, Math.min(260, d.heat + (+ch.dataset.ch))); sfx.click(); coopRenderCuisine(); return; }
    const ct = e.target.closest('[data-ct]');
    if (ct) { d.time = Math.max(5, Math.min(60, d.time + (+ct.dataset.ct))); sfx.click(); coopRenderCuisine(); return; }
    if (e.target.closest('[data-ccook]')) {
      if (!d.mixed) return;
      const okH = Math.abs(d.heat - d.rec.temp) <= 10, okT = Math.abs(d.time - d.rec.time) <= 5;
      if (okH && okT) coopRoundWin(`Miam ! ${d.rec.n} réussi en duo !`);
      else {
        sfx.yuck();
        say(!okH ? `Vise ${d.rec.temp} degrés pour le four !` : `Vise ${d.rec.time} minutes !`, false);
      }
      return;
    }
  }

  /* --- Marché --- */
  if (COOP_ST.mode === 'marche') {
    const add = e.target.closest('[data-cadd]');
    if (add) {
      const k = add.dataset.cadd, it = d.ord.items.find(x => x.k === k);
      if (!it) return;
      if ((d.crate[k] || 0) < it.q) { d.crate[k] = (d.crate[k] || 0) + 1; sfx.pop(); }
      else { sfx.click(); say(`Cette case est pleine, ${KF.a} !`, undefined); return; }
      coopRenderMarche();
      return;
    }
    const coin = e.target.closest('[data-ccoin]');
    if (coin) {
      const v = +coin.dataset.ccoin;
      d.entered = v === 0 ? 0 : Math.min(50, d.entered + v);
      sfx.click(); coopRenderMarche();
      return;
    }
    if (e.target.closest('[data-cserve]')) {
      if (d.entered === d.needChange) coopRoundWin('Client ravi ! Super travail d\'équipe au marché !');
      else {
        sfx.yuck();
        say(d.entered < d.needChange ? 'Ce n\'est pas assez ! Recompte bien.' : 'C\'est un peu trop ! Efface et recompte.', false);
      }
      return;
    }
  }

  /* --- Garage --- */
  if (COOP_ST.mode === 'garage') {
    const tool = e.target.closest('[data-ctool]');
    if (tool) {
      if (d.hasTool) return;
      if (tool.dataset.ctool === d.needTool) {
        d.hasTool = true; sfx.ding(); coopRenderGarage();
        say(`Super outil ${KF.a} ! À toi ${KF.r} !`, false);
      } else {
        sfx.yuck(); say('Essaie l\'outil qui brille !', false);
      }
      return;
    }
    const nut = e.target.closest('[data-cnut]');
    if (nut && d.kind === 'roue' && d.hasTool) {
      const num = +nut.dataset.cnut;
      if (num === STAR_SEQ[d.starIdx]) {
        d.starIdx++; foley('metal');
        if (d.starIdx >= STAR_SEQ.length) coopRoundWin('Roue serrée en étoile : sécurité maximale !');
        else coopRenderGarage();
      } else {
        sfx.yuck(); say(`Serre en étoile : touche l'écrou ${STAR_SEQ[d.starIdx]} !`, false);
      }
      return;
    }
    const oil = e.target.closest('[data-coil]');
    if (oil && d.kind === 'huile' && d.hasTool) {
      d.oil = Math.max(5, Math.min(95, d.oil + (+oil.dataset.coil)));
      sfx.pop(); coopRenderGarage(); return;
    }
    if (e.target.closest('[data-coilok]') && d.kind === 'huile' && d.hasTool) {
      if (d.oil >= 45 && d.oil <= 75) coopRoundWin('Huile parfaite entre MIN et MAX !');
      return;
    }
    if (e.target.closest('[data-cpump]') && d.kind === 'pneu' && d.hasTool) {
      d.bar = Math.min(3.2, +(d.bar + 0.2).toFixed(1));
      sfx.pop(); coopRenderGarage(); return;
    }
    if (e.target.closest('[data-cbleed]') && d.kind === 'pneu' && d.hasTool) {
      d.bar = Math.max(1.0, +(d.bar - 0.2).toFixed(1));
      sfx.click(); coopRenderGarage(); return;
    }
    if (e.target.closest('[data-cstop]') && d.kind === 'pneu' && d.hasTool) {
      if (d.bar >= 2.0 && d.bar <= 2.4) coopRoundWin('2,2 bar ! Pression idéale pour la route !');
      else { sfx.yuck(); say(d.bar < 2.0 ? `${KF.a}, pompe encore un peu !` : 'Un peu trop gonflé : dégonfle !', false); }
      return;
    }
  }

  /* --- Cube --- */
  if (COOP_ST.mode === 'cube') {
    const mv = e.target.closest('[data-cmv]');
    if (mv && !d.hidden && d.seq.length < d.len) {
      d.seq.push(mv.dataset.cmv);
      d.state = cubeApply(d.state, mv.dataset.cmv);
      sfx.pop(); coopRenderCube(); return;
    }
    if (e.target.closest('[data-clock]') && !d.hidden && d.seq.length >= d.len) {
      d.hidden = true; sfx.ding(); coopRenderCube();
      say(`À toi ${KF.r} ! Le code est caché : souviens-toi des coups de ${KF.a} et annule-les en commençant par le dernier !`, false);
      return;
    }
    const inv = e.target.closest('[data-cinv]');
    if (inv && d.hidden) {
      const wantOrig = d.seq[d.seq.length - 1 - d.undo.length];
      const wantInv = wantOrig + '\'';
      if (inv.dataset.cinv === wantInv) {
        d.undo.push(wantInv);
        d.state = cubeApply(d.state, wantInv);
        sfx.ding();
        if (d.undo.length >= d.seq.length) coopRoundWin('Cube restauré ! Décodage parfait !');
        else coopRenderCube();
      } else {
        sfx.yuck();
        say(`Indice : le dernier coup à annuler est ${wantOrig} → joue ${wantInv} !`, false);
      }
    }
  }
});
