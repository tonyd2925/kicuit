/* =====================================================================
 * LE CARNET DE SAVANT (v71), réservé au mode Défis (Raf, Calypso)
 * Démarche : 1. mon hypothèse  2. je teste dans un vrai atelier  3. la règle.
 * Un test ne compte que si l'hypothèse a été écrite AVANT. Se tromper est
 * normal : le carnet garde l'hypothèse et félicite aussi ceux qui changent d'avis.
 * Données : P().sav[k] = {h: hypothèse, r: 1 si testé, m: mesure, ok: 1 si règle trouvée}
 * Les ateliers préviennent par savant(k, mesure).
 * ===================================================================== */
ICO.savant=`<path d="M8 8h34q5 0 5 5v44H13q-5 0-5-5z" fill="#7a5cd6" stroke="#3b2f5c" stroke-width="3" stroke-linejoin="round"/><path d="M14 8v49" stroke="#3b2f5c" stroke-width="3"/><path d="M20 16h20v13H20z" fill="#fff6df" stroke="#3b2f5c" stroke-width="2.600" stroke-linejoin="round"/><path d="M5 18h7M5 30h7M5 42h7" stroke="#ffd25a" stroke-width="4" stroke-linecap="round"/><path d="M48 51l9 9" stroke="#3b2f5c" stroke-width="8" stroke-linecap="round"/><path d="M48 51l9 9" stroke="#e8584f" stroke-width="3.600" stroke-linecap="round"/><circle cx="41" cy="43" r="11" fill="#d8f1ff" stroke="#3b2f5c" stroke-width="3"/><path d="M35 41q1-5 6-5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
ICO.lumieres=`<rect x="4" y="4" width="56" height="56" rx="12" fill="#2b2350" stroke="#3b2f5c" stroke-width="3"/><circle cx="25" cy="25" r="14" fill="#ff5a5a"/><circle cx="39" cy="25" r="14" fill="#58d06a"/><circle cx="32" cy="38" r="14" fill="#5a9bff"/><path d="M32 13a14 14 0 0 1 6.800 11.300A14 14 0 0 1 32 37a14 14 0 0 1-6.800-12.700A14 14 0 0 1 32 13z" fill="#ffe27a"/><circle cx="32" cy="29" r="6.500" fill="#fff"/>`;
ICO.crayon=`<path d="M10 54l4-15L43 10q4-3 8 1l3 3q4 4 0 8L25 50z" fill="#ffd25a" stroke="#3b2f5c" stroke-width="3" stroke-linejoin="round"/><path d="M14 39l11 11-15 4z" fill="#ffe9c9" stroke="#3b2f5c" stroke-width="3" stroke-linejoin="round"/><path d="M38 15l11 11" stroke="#3b2f5c" stroke-width="3"/><path d="M10 54l2-6 4 4z" fill="#3b2f5c"/>`;
ICO.loupe=`<path d="M40 40l16 16" stroke="#3b2f5c" stroke-width="12" stroke-linecap="round"/><path d="M40 40l16 16" stroke="#e8584f" stroke-width="6" stroke-linecap="round"/><circle cx="27" cy="27" r="19" fill="#d8f1ff" stroke="#3b2f5c" stroke-width="4"/><path d="M16 24q2-9 11-10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
/* q : question ; h : hypothèses ; v : la bonne ; r(m) : ce que le test a montré ; g : règles proposées ; w : la bonne ;
   l : lieu ; o : ouvert ? ; n : étoiles ; go : y aller ; f : quoi faire */
const labo=t=>()=>{LS.tab=t;enterLabo();},vill=(k,t)=>()=>{VIL.tab[k]=t;vEnter(k);};
const SAV={
  bateau:{t:'La boule et le bateau',i:()=>LOB(FLOAT_OBJ.find(x=>x.id==='bateau'),64),q:'Une boule de pâte à modeler coule. Et la même pâte, en forme de bateau ?',
    h:['Elle coule aussi : elle pèse pareil','Elle flotte','Elle reste au milieu de l\'eau'],v:1,r:()=>'Le bateau en pâte à modeler flotte, avec la même quantité de pâte.',
    g:['Les objets lourds coulent toujours','La couleur de la pâte change tout','La forme compte : le bateau pousse plus d\'eau, et l\'eau le porte'],w:2,l:'Laboratoire',o:()=>roomOpen('labo'),n:()=>LABO,go:labo('flotte'),f:'Lance la pâte à modeler en bateau.'},
  canette:{t:'L\'aimant et la canette',i:()=>LOB(MAG_OBJ.find(x=>x.id==='canette'),64),q:'L\'aimant attire-t-il une canette en aluminium ?',
    h:['Non','Oui, comme tous les métaux','Seulement si elle est vide'],v:0,r:()=>'La canette en aluminium n\'a pas bougé.',
    g:['L\'aimant attire tous les métaux','L\'aimant attire le fer et l\'acier, pas tous les métaux','L\'aimant attire tout ce qui brille'],w:1,l:'Laboratoire',o:()=>roomOpen('labo'),n:()=>LABO,go:labo('aimant'),f:'Passe l\'aimant sur la canette.'},
  lumiere:{t:'Trois lumières',i:()=>icoS('lumieres'),q:'On superpose une lumière rouge, une verte et une bleue. Quelle couleur voit-on ?',
    h:['Du noir','Du marron','Du blanc'],v:2,r:()=>'Là où les trois lumières se superposent, on voit du blanc.',
    g:['Les lumières s\'additionnent, jusqu\'au blanc','Les lumières se mélangent comme la peinture','La lumière la plus forte gagne'],w:0,l:'Laboratoire',o:()=>roomOpen('labo'),n:()=>LABO,go:()=>{CM.mode='lumiere';labo('couleur')();},f:'Superpose les trois lumières.'},
  engrenage:{t:'Deux roues dentées',i:()=>icoS('cog'),q:'Une roue dentée tourne vers la droite. Elle en touche une autre. Dans quel sens tourne la deuxième ?',
    h:['Vers la droite aussi','Vers la gauche','Elle ne tourne pas'],v:1,r:()=>'Chaque roue tourne dans le sens contraire de sa voisine.',
    g:['Toutes les roues tournent dans le même sens','Seule la première roue tourne vraiment','Chaque contact inverse le sens de rotation'],w:2,l:'Laboratoire',o:()=>roomOpen('labo'),n:()=>LABO,go:labo('engrenage'),f:'Fais tourner la machine et compare deux roues voisines.'},
  coeur:{t:'Le cœur qui court',i:()=>icoS('heart'),q:'Au calme, le cœur d\'un enfant bat environ 80 fois par minute. Et quand il court vite ?',
    h:['Plus de 140 fois','Environ 80 fois, pareil','Environ 60 fois'],v:0,r:m=>`En pleine course : ${m||150} battements par minute.`,
    g:['Le cœur accélère parce qu\'on a peur','Les muscles demandent plus d\'oxygène, alors le cœur envoie le sang plus vite','Le cœur accélère pour refroidir le corps'],w:1,l:'Corps humain',o:()=>roomOpen('corps'),n:()=>CORPS,go:()=>{CS.tab='coeur';enterCorps();},f:'Fais courir le coureur au plus vite et surveille son cœur.'},
  abeille:{t:'La fleur et l\'abeille',i:()=>icoS('bee'),q:'Un fraisier est en fleur, mais aucune abeille ne passe. Que devient la fleur ?',
    h:['Elle donne des fraises quand même','Elle donne des fraises plus petites, plus vite','Elle reste en fleur, sans fraise'],v:2,r:()=>'La plante est restée en fleur. Le fruit n\'a commencé qu\'après le passage de l\'abeille.',
    g:['L\'abeille transporte le pollen : sans lui, pas de fruit','L\'abeille apporte de l\'eau à la fleur','L\'abeille réchauffe la fleur'],w:0,l:'Jardin',o:()=>gardenOpen(),n:()=>JARDIN,go:()=>enterGarden(),f:'Plante des fraises ou des tomates et attends une abeille.'},
  presure:{t:'Le lait trop chaud',i:()=>icoS('lait'),q:'On chauffe le lait à 60 °C avant d\'ajouter la présure. Que se passe-t-il ?',
    h:['Il caille plus vite','Il ne caille pas','Il devient du beurre'],v:1,r:m=>`À ${m||60} °C, le lait est resté liquide : rien n'a caillé.`,
    g:['Plus on chauffe, plus ça caille','Le lait chaud est trop liquide pour cailler','La chaleur détruit la présure et les ferments'],w:2,l:'Fromagerie',o:()=>fromOpen(),n:()=>FROMAGE,go:()=>enterFromage(),f:'Commence un fromage et chauffe le lait à 60 °C.'},
  deborde:{t:'Le lait sur le feu',i:()=>icoS('pot'),q:'On oublie une casserole de lait sur un feu très fort. Que se passe-t-il ?',
    h:['Il monte et déborde','Il baisse au fond de la casserole','Il reste tranquille'],v:0,r:()=>'Le lait est monté d\'un coup et il a débordé.',
    g:['Le lait grossit comme un ballon','Une peau se forme dessus : elle retient les bulles de vapeur, qui la soulèvent','Le feu pousse le lait vers le haut'],w:1,l:'Cuisine',o:()=>true,n:()=>0,go:()=>enterKitchen(),f:'Mélange du lait dans le saladier, puis chauffe-le dans la casserole à feu 8 ou plus.'},
  prairie:{t:'Une prairie sans renards',i:()=>icoS('fox'),q:'Dans une prairie, on enlève tous les renards. Que deviennent les lapins ?',
    h:['De plus en plus nombreux, pour toujours','Rien ne change','D\'abord très nombreux, puis beaucoup meurent de faim'],v:2,r:m=>`Les lapins sont montés jusqu'à ${m||70}, ils ont mangé toute l'herbe, puis presque tous sont morts de faim.`,
    g:['Les prédateurs aident à garder l\'équilibre','Les renards nourrissent les lapins','L\'herbe pousse mieux sans renards'],w:0,l:'La nature',o:()=>vOpen('nature'),n:()=>NATURE,go:vill('nature','eco'),f:'Construis 3 chaînes, enlève les renards et avance les saisons.'},
  prix:{t:'Le prix trop haut',i:()=>icoS('coin'),q:'Sur ton étal, tu doubles un prix. Que font les clients ?',
    h:['Ils achètent autant','Certains s\'en vont sans acheter','Ils achètent plus, car c\'est plus chic'],v:1,r:m=>`${m||'Trop cher'} : un client est parti sans rien acheter.`,
    g:['Le prix le plus haut rapporte toujours le plus','Il faut vendre le moins cher possible','Plus le prix monte, moins on trouve d\'acheteurs : il faut un juste prix'],w:2,l:'Le marché',o:()=>vOpen('marche'),n:()=>MARCHE,go:vill('marche','etal'),f:'Mets un produit en vente au double du prix habituel.'}};
const SK=Object.keys(SAV);
function SV_(){const p=P();p.sav=p.sav||{};return p.sav;}
const savEtat=k=>{const s=SV_()[k];return !s||s.h==null?0:!s.r?1:!s.ok?2:3;};/* 0 à prévoir, 1 à tester, 2 règle à trouver, 3 découvert */
/* un atelier annonce qu'une expérience vient d'être faite */
function savant(k,m){
  if(!S.player||isA()||savEtat(k)!==1)return;
  const s=SV_()[k];s.r=1;if(m!=null)s.m=m;saveDB();savBadge();sfx.ding();
  const t=$('savT');t.dataset.k=k;t.innerHTML=`${icoS('savant')}<span>Résultat noté !<small>Touche pour ouvrir ton carnet</small></span>`;t.classList.add('on');clearTimeout(savant.t);savant.t=setTimeout(()=>t.classList.remove('on'),7000);
}
function savBadge(){const raf=!!S.player&&!isA(),n=raf?SK.filter(k=>savEtat(k)===2).length:0;
  document.querySelectorAll('.savbtn').forEach(b=>{b.classList.toggle('hidden',!raf);b.innerHTML=IC('savant')+(n?`<span class="badge">${n}</span>`:'');});}
let SVK=null;
function savListe(){SVK=null;const n=SK.filter(k=>savEtat(k)===3).length;
  $('savIn').innerHTML=`<div class="svtop"><h2>${IC('savant')} Carnet de savant</h2><div class="svn">${n} / ${SK.length} découvertes</div><button class="btn b-grey" data-sv="x">Fermer</button></div>
    <div class="svg10">${SK.map(k=>{const e=savEtat(k);return `<button class="svc e${e}" data-sk="${k}"><div class="svi">${SAV[k].i()}</div><b>${SAV[k].t}</b><span>${[IC('crayon')+' À prévoir',IC('flask')+' À tester',IC('loupe')+' Trouve la règle',IC('star')+' Découvert'][e]}</span></button>`;}).join('')}</div>`;}
function savPage(k,aide){SVK=k;const d=SAV[k],s=SV_()[k]||{},e=savEtat(k),ouv=d.o();
  $('savIn').innerHTML=`<div class="svtop"><button class="btn b-blue" data-sv="liste">Retour</button><h2>${d.t}</h2><button class="btn b-grey" data-sv="x">Fermer</button></div>
  <div class="svp"><div class="svl"><div class="svq"><div class="svi">${d.i()}</div><p>${d.q}</p></div>
    <h3><i>1</i> Mon hypothèse</h3><div class="svo">${d.h.map((h,i)=>`<button class="svb ${s.h===i?'sel':''} ${e>=2&&i===d.v?'vrai':''}" data-h="${i}" ${e?'disabled':''}>${h}</button>`).join('')}</div></div>
   <div class="svr"><h3 class="${e<1?'pas':''}"><i>2</i> Je teste</h3>${e<1?'<p class="svv">Choisis d\'abord ton hypothèse. Un savant prédit avant de tester !</p>':e===1?`<p>${d.f}</p>${ouv?`<button class="btn b-orange" data-sv="go">${IC('flask')} ${d.l}</button>`:`<p class="svv">${d.l} : ouvert à ${d.n()} étoiles ${IC('star')}</p>`}`:`<p class="svres">${IC('loupe')} ${d.r(s.m)}</p><p class="svmot">${s.h===d.v?'Ton hypothèse était juste.':'Ton hypothèse était différente : le test t\'a fait changer d\'idée. C\'est ça, la science !'}</p>`}
    ${e>=2?`<h3><i>3</i> La règle</h3>${e===2?`<div class="svo">${d.g.map((g,i)=>`<button class="svb ${aide===i?'non':''}" data-g="${i}">${g}</button>`).join('')}</div>`:`<p class="svregle">${d.g[d.w]}</p><div class="svtampon">Découvert !</div>`}`:''}</div></div>`;}
function savOuvre(k){if(!S.player||isA())return;foley('paper');$('savT').classList.remove('on');k?savPage(k):savListe();$('savM').classList.remove('hidden');}
onTap($('savIn'),e=>{const q=(s,d)=>{const b=e.target.closest(`[data-${s}]`);return b&&!b.disabled?b.dataset[d||s]:null;},a=q('sv'),k=q('sk');
  if(a==='x'){sfx.click();$('savM').classList.add('hidden');return;}
  if(a==='liste'){foley('paper');return savListe();}
  if(k){foley('paper');return savPage(k);}
  if(!SVK)return;const d=SAV[SVK];
  if(a==='go'){sfx.click();$('savM').classList.add('hidden');d.go();say(d.f,false);return;}
  const h=q('h'),g=q('g');
  if(h!=null&&savEtat(SVK)===0){SV_()[SVK]={h:+h};saveDB();sfx.stick();savPage(SVK);return;}
  if(g!=null&&savEtat(SVK)===2){
    if(+g!==d.w){sfx.whine();savPage(SVK,+g);say('Relis le résultat du test : est-ce qu\'il dit vraiment ça ?',false);return;}
    SV_()[SVK].ok=1;saveDB();const st=firstStar('sav_'+SVK),n=SK.filter(x=>savEtat(x)===3).length;sfx.fanfare();award(n>=SK.length?'l_savant10':n>=3?'l_savant':null);savPage(SVK);savBadge();updGift();burst($('savIn').querySelector('.svtampon'),['⭐','✨'],10,160);
    say(`Découverte n° ${n} !${st?' +1 étoile.':''}`,'Découvert !');}
});
onTap($('savM'),e=>{if(e.target.id==='savM')$('savM').classList.add('hidden');});
onTap($('savT'),()=>savOuvre($('savT').dataset.k));
document.querySelectorAll('.savbtn').forEach(b=>onTap(b,()=>savOuvre()));
