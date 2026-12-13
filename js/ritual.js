/* =========================================================================
 * LE RITUEL (v57) : Gazette du jour, Boîte à Souvenirs & Sablier du soir
 * - Zéro streak punitif, répétition espacée J+3 / J+7 / J+21
 * - Sablier doux : ne coupe jamais un jeu en cours, crépuscule 2 min avant
 * - Zéro filtre SVG, 100 % onTap (aucun click/onclick)
 * ========================================================================= */

const SPACED_DAYS=[3,7,21];

/* Banque de 15 notions vraies liées aux ateliers & autocollants */
const MEM_BANK=[
  {id:'choco',st:'ami',room:'cuisine',ic:'heart',
   q:['Peut-on donner du chocolat à Wanji ?','Pourquoi ne donne-t-on jamais de chocolat à Wanji ?'],
   ch:[['Jamais ! C\'est mauvais pour lui','Le chocolat est toxique pour les chiens'],['Oui, un petit carré','Seulement du chocolat noir'],['Oui, avec du lait','Uniquement s\'il a faim']],ok:0,
   ex:'Le chocolat est toxique pour les chiens : on lui donne toujours une croquette !'},
  {id:'bleu',st:'f_bleu',room:'fromage',ic:'cheese',
   q:['Quel fromage est interdit à Wanji ?','Quel fromage ne faut-il jamais donner à Wanji ?'],
   ch:[['Le fromage bleu','Le bleu d\'Auvergne (moisissure toxique)'],['Le comté','Le comté affiné'],['Le fromage blanc','Le fromage blanc frais']],ok:0,
   ex:'Comme le chocolat, les fromages bleus sont interdits aux chiens.'},
  {id:'oeuf_mo',st:'r_oeufCocotte',room:'cuisine',ic:'pot',
   q:['Que fait un œuf entier au micro-ondes ?','Que se passe-t-il si on met un œuf entier au micro-ondes ?'],
   ch:[['Il explose !','La vapeur à l\'intérieur le fait exploser !'],['Il devient glacé','Il devient tout bleu'],['Il chante','Il reste cru']],ok:0,
   ex:'La vapeur chauffe dans la coquille fermée : la pression fait exploser l\'œuf !'},
  {id:'abeille',st:'abeille',room:'jardin',ic:'flower',
   q:['Pourquoi ne faut-il pas chasser les abeilles ?','À quoi servent les abeilles dans le potager ?'],
   ch:[['Elles aident les fleurs à faire des fruits','Elles pollinisent les fleurs pour donner des fruits'],['Elles mangent les carottes','Elles arrosent les plantes'],['Elles font du bruit pour rien','Elles creusent la terre']],ok:0,
   ex:'En butinant, l\'abeille transporte le pollen : sans elle, pas de fraises ni de tomates !'},
  {id:'fromage_eau',st:'f_comte',room:'fromage',ic:'cheese',
   q:['Pour faire un fromage plus dur, on enlève…','Qu\'est-ce qui rend un fromage plus dur ?'],
   ch:[['L\'eau du lait !','Enlever plus d\'eau du lait (petit-lait)'],['Le sel','Ajouter de l\'eau chaude'],['Les trous','Le mettre au congélateur']],ok:0,
   ex:'Un fromage, c\'est du lait dont on enlève l\'eau : plus on en enlève, plus il est dur.'},
  {id:'emmental',st:'f_emmental',room:'fromage',ic:'cheese',
   q:['Qu\'est-ce qui fait les trous de l\'emmental ?','D\'où viennent les trous dans l\'emmental ?'],
   ch:[['Des bulles faites par de gentilles bactéries','Du gaz produit par les bactéries en cave chaude'],['Des petites souris','Des coups de fourchette'],['Des gouttes de pluie','Du vent dans la grange']],ok:0,
   ex:'Dans la cave chaude, des bactéries libèrent du gaz qui forme les bulles… et les trous !'},
  {id:'crane',st:'c_squelette',room:'corps',ic:'bone',
   q:['Quel os protège ton cerveau ?','Quel os protège le cerveau comme un casque ?'],
   ch:[['Le crâne','Le crâne'],['Le fémur','Le fémur'],['Les côtes','La mâchoire']],ok:0,
   ex:'Le crâne forme une boîte très solide qui protège le cerveau.'},
  {id:'coeur_o2',st:'c_coeur',room:'corps',ic:'heart',
   q:['Quand tu cours vite, ton cœur bat…','Pourquoi le cœur bat-il plus vite quand on court ?'],
   ch:[['Plus vite !','Pour envoyer plus d\'oxygène aux muscles'],['Moins vite','Pour refroidir les chaussures'],['Il s\'arrête','Pour digérer plus vite']],ok:0,
   ex:'Les muscles qui courent ont besoin de plus d\'oxygène : le cœur pompe plus vite !'},
  {id:'wanji_veto',st:'c_veto',room:'corps',ic:'stetho',
   q:['Si Wanji est malade, qui appelle-t-on ?','Wanji a mal au ventre : que faut-il faire ?'],
   ch:[['Le vétérinaire !','Appeler le vétérinaire (jamais de médicament humain)'],['On lui donne un médicament humain','Lui donner un médicament pour enfant'],['On lui donne du chocolat','Le mettre sous une grosse couette']],ok:0,
   ex:'Le vétérinaire est le docteur des animaux : jamais de médicament humain pour un chien !'},
  {id:'aimant_alu',st:'l_aimant',room:'labo',ic:'magnet',
   q:['L\'aimant attire-t-il une canette en aluminium ?','Quel métal n\'est PAS attiré par un aimant ?'],
   ch:[['Non, l\'aluminium ne colle pas','L\'aluminium (seuls fer, nickel, cobalt collent)'],['Oui, très fort','Le fer'],['Seulement dans l\'eau','L\'acier']],ok:0,
   ex:'L\'aimant attire le fer et l\'acier, mais pas l\'aluminium ni le bois !'},
  {id:'huile_jauge',st:'g_capot',room:'garage',ic:'wrench',
   q:['Où doit être le niveau d\'huile sur la jauge ?','Sur la jauge d\'huile, où doit se situer le niveau ?'],
   ch:[['Entre MIN et MAX','Entre les repères MIN et MAX'],['En dessous de MIN','Tout en bas de la tige'],['Au-dessus de MAX','Le plus haut possible au-delà de MAX']],ok:0,
   ex:'Entre MIN et MAX : trop peu d\'huile abîme le moteur, trop d\'huile le fait fumer.'},
  {id:'pneu_bar',st:'g_pneu',room:'garage',ic:'tire',
   q:['Comment repère-t-on un petit trou dans un pneu ?','Quelle pression convient pour gonfler le pneu de la voiture ?'],
   ch:[['Avec de l\'eau savonneuse qui fait des bulles','Environ 2,2 bar (repéré au manomètre)'],['Avec du chocolat','0,2 bar'],['En le peignant en vert','10 bar']],ok:0,
   ex:'L\'eau savonneuse fait des bulles sur la fuite, et un pneu de voiture se gonfle vers 2,2 bar.'},
  {id:'eau_cycle',st:'n_eau',room:'nature',ic:'drop',
   q:['Quand le soleil chauffe l\'eau, elle monte en…','Comment s\'appelle l\'eau qui monte dans le ciel sous l\'effet du soleil ?'],
   ch:[['Vapeur dans les nuages','L\'évaporation'],['Cailloux','La congélation'],['Sable','Le ruissellement']],ok:0,
   ex:'Le soleil fait évaporer l\'eau : elle monte, refroidit et forme les nuages !'}
];

function recordFact(factId,success){
  if(!S.player)return;
  const p=P();p.mem=p.mem||{};
  const cur=p.mem[factId]||{lvl:0,next:0,mastered:false};
  cur.lvl=success?Math.min(SPACED_DAYS.length,cur.lvl+1):0;
  const days=SPACED_DAYS[Math.min(cur.lvl,SPACED_DAYS.length-1)];
  cur.next=Date.now()+days*86400000;
  cur.mastered=cur.lvl>=SPACED_DAYS.length;
  p.mem[factId]=cur;
  saveDB();
}
function isFactMastered(stId){
  if(!S.player)return false;
  const mem=P().mem||{};
  return MEM_BANK.some(f=>f.st===stId&&mem[f.id]&&mem[f.id].mastered);
}
function dueFacts(limit=3){
  if(!S.player)return MEM_BANK.slice(0,limit);
  const now=Date.now(),mem=P().mem||{};
  const avail=MEM_BANK.filter(f=>f.room==='cuisine'||f.room==='nature'||roomIsOpen(f.room));
  const pool=avail.length>=3?avail:MEM_BANK;
  const due=pool.filter(f=>!mem[f.id]||(!mem[f.id].mastered&&mem[f.id].next<=now));
  const rest=pool.filter(f=>!due.includes(f));
  return shuf(due).concat(shuf(rest)).slice(0,limit);
}

/* ---------- LA GAZETTE DU JOUR (3 missions douces, 0 streak cassé) ---------- */
function todayKey(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function dailyGazette(){
  if(!S.player)return {date:todayKey(),tasks:[],done:{},stamps:0,claimed:false};
  const p=P(),today=todayKey();
  if(p.gaz&&p.gaz.date===today&&Array.isArray(p.gaz.tasks)&&p.gaz.tasks.length===3)return p.gaz;
  const pool=[
    {id:'cook1',room:'cuisine',ic:'pot',txt:['Prépare un plat pour Wanji','Réussis une commande de Wanji']},
    {id:'mem1',room:'souvenirs',ic:'brain',txt:['Joue à la Boîte à Souvenirs (3 cartes)','Fais 3 cartes dans la Boîte à Souvenirs']},
    gardenOpen()&&{id:'gard1',room:'jardin',ic:'carrot',txt:['Arrose ou récolte au jardin','Réussis un objectif du jardin']},
    roomOpen('corps')&&{id:'doc1',room:'corps',ic:'stetho',txt:['Soigne un patient avec Docteur Kicuit','Soigne 1 patient ou fais un voyage du repas']},
    fromOpen()&&{id:'fro1',room:'fromage',ic:'cheese',txt:['Fabrique un fromage à la fromagerie','Affiner ou goûter un fromage']},
    roomOpen('labo')&&{id:'lab1',room:'labo',ic:'flask',txt:['Fais une expérience au labo','Réussis 1 expérience au laboratoire']},
    roomOpen('garage')&&{id:'gar1',room:'garage',ic:'wrench',txt:['Occupe-toi de la voiture au garage','Réussis un contrôle au garage']},
    vOpen('marche')&&{id:'mar1',room:'village',ic:'basket',txt:['Va jouer au village !','Sers des clients au marché du village']}
  ].filter(Boolean);
  /* Toujours au moins 3 missions même pour un tout nouveau joueur */
  if(pool.length<3)pool.push({id:'pet1',room:'hub',ic:'heart',txt:['Fais 3 câlins à Wanji !','Fais 3 câlins à Wanji ou touche Kicuit !']});
  const tasks=shuf(pool).slice(0,3);
  p.gaz={date:today,tasks,done:{},stamps:(p.gaz&&p.gaz.stamps)||0,claimed:false};
  saveDB();
  return p.gaz;
}
function gazCheck(taskId){
  if(!S.player)return;
  const g=dailyGazette();
  if(!g.tasks.some(t=>t.id===taskId)||g.done[taskId])return;
  g.done[taskId]=1;g.stamps=(g.stamps||0)+1;
  saveDB();updRitualBadges();
  const doneCnt=Object.keys(g.done).length;
  if(doneCnt>=3&&!g.claimed){
    g.claimed=true;
    const pool=VIS().filter(s=>!owned(s.id));
    const st=pool.length?pick(pool):pick(VIS());
    award(st.id,{dbl:true});saveDB();updGift();
    sfx.fanfare();
    say(T('Gazette complète ! Une pochette dorée t\'attend en haut à droite !','3 timbres sur la Gazette du jour : +1 pochette cadeau !'),'Gazette complète !');
  }else{
    sfx.ding();
  }
}
function updRitualBadges(){
  const gb=$('gazBtn');if(!gb||!S.player)return;
  const g=dailyGazette(),left=g.tasks.filter(t=>!g.done[t.id]).length;
  const bd=gb.querySelector('.badge');
  if(bd){bd.textContent=left?String(left):'✓';bd.style.background=left?'var(--orange)':'var(--green)';}
}
function openGazette(){
  if(!S.player)return;
  const g=dailyGazette(),A=isA(),doneCnt=Object.keys(g.done).length;
  $('ritualIn').innerHTML=`<div class="rit-head">${IC('news')}<h2>La Gazette de Kicuit</h2></div>
    <div class="rit-sub">${T('3 petites missions du jour, sans se presser !',`3 missions douces du jour · ${doneCnt}/3 timbres · Total : ${g.stamps||0}`)}</div>
    <div class="gaz-list">${g.tasks.map(t=>{const ok=!!g.done[t.id];return `<div class="gaz-row ${ok?'ok':''}">
      <span class="gaz-ic">${IC(t.ic)}</span>
      <div class="gaz-txt">${A?t.txt[0]:t.txt[1]}</div>
      ${ok?'<span class="gaz-stamp">✓</span>':`<button class="btn b-orange gaz-go" data-gazgo="${t.room}">${T('Go !','Y aller')}</button>`}
    </div>`;}).join('')}</div>
    ${doneCnt>=3?'<div class="gaz-win">Toutes les missions du jour sont tamponnées ! Bravo !</div>':''}
    <div class="pfoot" style="display:flex;gap:12px;justify-content:center;margin-top:14px">
      <button class="btn b-blue" data-openmem="1" style="width:auto;display:inline-flex;align-items:center;gap:8px">${IC('brain')}<span>Boîte à Souvenirs</span></button>
      <button class="btn b-grey" id="ritClose" style="width:auto">Fermer</button>
    </div>`;
  $('ritualM').classList.remove('hidden');
  say(T(doneCnt>=3?'Toutes tes missions sont faites ! Bravo !':'Tes missions du jour : '+g.tasks.filter(t=>!g.done[t.id]).map(t=>t.txt[0].replace(/\s*\(.*?\)/,'').replace(/\s*[.!]?$/,'.')).join(' ')+' Touche un bouton orange pour y aller.','La Gazette du jour : 3 missions douces, 1 pochette cadeau quand les 3 sont tamponnées.'),T(undefined,false));
}

/* ---------- LA BOÎTE À SOUVENIRS (3 micro-cartes espacées) ---------- */
const MEM_ST={cards:[],i:0,ok:0,lock:false};
function openMemoryBox(){
  if(!S.player)return;
  MEM_ST.cards=dueFacts(3);MEM_ST.i=0;MEM_ST.ok=0;MEM_ST.lock=false;
  renderMemCard();
  $('ritualM').classList.remove('hidden');
}
function renderMemCard(){
  const A=isA();
  if(MEM_ST.i>=MEM_ST.cards.length){
    gazCheck('mem1');
    const st=MEM_ST.ok>=2?firstStar('mem_'+todayKey()+AB()):false;
    sfx.fanfare();
    $('ritualIn').innerHTML=`<div class="rit-head">${IC('brain')}<h2>Boîte à Souvenirs</h2></div>
      <div class="gaz-win" style="margin:16px 0">${T(`Bravo ! Tu as retenu ${MEM_ST.ok} souvenirs sur 3 !`,`${MEM_ST.ok}/3 souvenirs révisés${st?' · +1 étoile':''} ! Tes autocollants gagnent une étoile « Maîtrisé ».`)}</div>
      <div class="pfoot"><button class="btn b-orange" id="ritClose" style="width:auto">Super !</button></div>`;
    say(T('Bravo, quelle mémoire !','Révision terminée : bravo !'),T(undefined,'Bravo !'));
    return;
  }
  const f=MEM_ST.cards[MEM_ST.i],order=shuf([0,1,2]);
  MEM_ST.cur={f,order};MEM_ST.lock=false;MEM_ST.sel=null;
  const qTxt=A?f.q[0]:f.q[1];
  $('ritualIn').innerHTML=`<div class="rit-head">${IC(f.ic)}<h2>Souvenir ${MEM_ST.i+1} / ${MEM_ST.cards.length}</h2></div>
    <div class="mem-q">${qTxt}</div>
    <div class="mem-ch">${order.map(idx=>`<button class="btn mem-opt" data-memans="${idx}">${A?IC('sound')+' ':''}${A?f.ch[idx][0]:f.ch[idx][1]}</button>`).join('')}</div>
    ${A?'<div class="mem-hint">Touche une réponse pour l\'écouter, puis touche-la encore pour la choisir.</div>':''}
    <div class="mem-ex" id="memEx"></div>
    <div class="pfoot" style="margin-top:10px"><button class="btn b-grey" id="ritClose" style="width:auto">Fermer</button></div>`;
  say(qTxt,T(undefined,false));
}
function answerMemCard(idx){
  if(MEM_ST.lock||!MEM_ST.cur)return;
  /* Nana ne lit pas encore : un premier toucher lit la réponse, un second la choisit */
  if(isA()&&MEM_ST.sel!==idx){
    MEM_ST.sel=idx;sfx.click();
    document.querySelectorAll('[data-memans]').forEach(b=>b.classList.toggle('sel',+b.dataset.memans===idx));
    say(MEM_ST.cur.f.ch[idx][0]);return;
  }
  MEM_ST.lock=true;
  const {f}=MEM_ST.cur,ok=idx===f.ok,btn=document.querySelector(`[data-memans="${idx}"]`),right=document.querySelector(`[data-memans="${f.ok}"]`);
  recordFact(f.id,ok);
  if(ok){MEM_ST.ok++;sfx.ding();if(btn)btn.classList.add('ok');burst(btn,['⭐','✨'],5,80);}
  else{if(isA()){sfx.click();}else{sfx.yuck();if(btn)btn.classList.add('no');}if(right)right.classList.add('ok');}
  const ex=$('memEx');if(ex)ex.textContent=f.ex;
  say(ok?T('Oui, bravo ! '+f.ex,f.ex):T('C\'est celle-là ! '+f.ex,f.ex),T(undefined,false));
  setTimeout(()=>{MEM_ST.i++;if(!$('ritualM').classList.contains('hidden'))renderMemCard();},isA()?4200:1650);
}

/* ---------- SABLIER BIENVEILLANT DU SOIR (ne coupe jamais un jeu en cours) ---------- */
const GENTLE={endAt:0,warned:false,pendingSleep:false,iv:null};
function startGentleTimer(minutes){
  clearInterval(GENTLE.iv);GENTLE.iv=null;
  DB.timerMin=minutes||0;saveDB();
  if(!minutes){GENTLE.endAt=0;GENTLE.warned=false;GENTLE.pendingSleep=false;return;}
  GENTLE.endAt=Date.now()+minutes*60000;GENTLE.warned=false;GENTLE.pendingSleep=false;
  GENTLE.iv=setInterval(tickGentleTimer,5000);
}
function tickGentleTimer(){
  if(!GENTLE.endAt)return;
  const left=GENTLE.endAt-Date.now();
  if(left<=120000&&!GENTLE.warned){
    GENTLE.warned=true;
    applyDayCycle('evening');
    refreshAtmosphere();
    wanjiSound('yawn');
    say(T('Le soleil se couche… Encore une petite activité et Kicuit ira faire dodo !','Le sablier du soir approche : encore une petite activité, puis Kicuit fera dodo !'));
  }
  if(left<=0){
    clearInterval(GENTLE.iv);GENTLE.iv=null;
    GENTLE.pendingSleep=true;
    if(S.screen==='s-hub')showGentleSleep();
  }
}
function showGentleSleep(){
  GENTLE.pendingSleep=false;
  const P0='#3b2f5c';
  const sleepArt=`<svg viewBox="0 0 360 190" style="width:340px;height:180px;margin:0 auto">
    <rect width="360" height="190" rx="24" fill="#1e2a5c" stroke="${P0}" stroke-width="4"/>
    <circle cx="52" cy="36" r="3" fill="#fff6c4"/><circle cx="122" cy="24" r="2.5" fill="#fff6c4"/><circle cx="294" cy="34" r="3" fill="#fff6c4"/>
    <path d="M316 24 A22 22 0 1 0 316 64 A15 22 0 1 1 316 24 Z" fill="#ffe680"/>
    <!-- Kicuit avec bonnet de nuit -->
    <g transform="translate(86 58)">
      <rect x="0" y="34" width="76" height="54" rx="24" fill="#eef4fc" stroke="${P0}" stroke-width="3.5"/>
      <rect x="10" y="44" width="56" height="34" rx="14" fill="#19233c"/>
      <path d="M22 61 Q28 66 34 61 M44 61 Q50 66 56 61" fill="none" stroke="#5ff2df" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M12 36 Q38 -4 72 28 L84 42 Q64 38 66 36 Z" fill="#4c8dff" stroke="${P0}" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="84" cy="44" r="7" fill="#fff" stroke="${P0}" stroke-width="2.6"/>
      <text x="86" y="18" font-size="18" font-weight="900" fill="#ffe680">zZ</text>
    </g>
    <!-- Wanji endormi en boule -->
    <g transform="translate(188 86)">
      <ellipse cx="64" cy="54" rx="50" ry="26" fill="#d99464" stroke="${P0}" stroke-width="3.5"/>
      <ellipse cx="52" cy="60" rx="28" ry="15" fill="#fff5e6"/>
      <circle cx="34" cy="52" r="21" fill="#fff5e6" stroke="${P0}" stroke-width="3.4"/>
      <path d="M18 38 L22 22 L32 34 M36 34 L46 22 L50 38" fill="#b9784a" stroke="${P0}" stroke-width="2.8"/>
      <path d="M24 52 Q28 56 32 52 M38 52 Q42 56 46 52" fill="none" stroke="${P0}" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse cx="34" cy="60" rx="4.5" ry="3" fill="${P0}"/>
    </g>
  </svg>`;
  $('sleepIn').innerHTML=`<h2 style="margin:0 0 8px">Bonne nuit Kicuit et Wanji !</h2>
    ${sleepArt}
    <div class="rit-sub" style="margin:10px 0">Super séance aujourd'hui ! Kicuit et Wanji vont dormir… À demain pour de nouvelles aventures !</div>
    <div class="pfoot" style="display:flex;gap:12px;justify-content:center">
      <button class="btn b-grey" id="sleepMore" style="width:auto;font-size:20px">Parent : +10 min</button>
      <button class="btn b-blue" id="sleepOk" style="width:auto">Bonne nuit !</button>
    </div>`;
  $('sleepM').classList.remove('hidden');
  wanjiSound('yawn');
  say('Bonne nuit ! Kicuit et Wanji vont faire dodo. À demain !','Bonne nuit !');
}

/* Initialisation des écouteurs du rituel */
onTap($('gazBtn'),()=>{foley('paper');openGazette();});
onTap($('memBtn'),()=>{sfx.pop();openMemoryBox();});
onTap($('ritualIn'),e=>{
  if(e.target.closest('#ritClose')){sfx.click();$('ritualM').classList.add('hidden');return;}
  if(e.target.closest('[data-openmem]')){sfx.click();openMemoryBox();return;}
  const g=e.target.closest('[data-gazgo]');
  if(g){
    sfx.click();$('ritualM').classList.add('hidden');
    const r=g.dataset.gazgo;
    if(r==='souvenirs')openMemoryBox();
    else if(r==='cuisine')enterKitchen();
    else if(r==='jardin'&&gardenOpen())enterGarden();
    else if(r==='corps'&&roomOpen('corps'))enterCorps();
    else if(r==='fromage'&&fromOpen())enterFromage();
    else if(r==='labo'&&roomOpen('labo'))enterLabo();
    else if(r==='garage'&&roomOpen('garage'))enterGarage();
    else if(r==='village')enterVillage();
    return;
  }
  const a=e.target.closest('[data-memans]');
  if(a){answerMemCard(+a.dataset.memans);return;}
  const row=e.target.closest('.gaz-row');
  if(row){const t=row.querySelector('.gaz-txt');if(t)say(t.textContent,isA()?undefined:false);}
});
onTap($('sleepIn'),e=>{
  if(e.target.closest('#sleepOk')){sfx.click();$('sleepM').classList.add('hidden');go('s-start');return;}
  if(e.target.closest('#sleepMore')){sfx.pop();$('sleepM').classList.add('hidden');startGentleTimer(10);return;}
});
if(DB.timerMin>0)startGentleTimer(DB.timerMin);
