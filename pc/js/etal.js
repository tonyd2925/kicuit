/* =====================================================================
 * MON ÉTAL (v70) : l'enfant vend au marché ce qu'il a récolté et fabriqué
 * (jardin, fromagerie, rucher), remplit sa tirelire et décore son étal.
 * Nana : prix en pièces de 1 € ; Raf : il fixe ses prix, calcule le total
 * et lit son bilan. Rien n'est retiré des réserves avant une vraie vente.
 * Données : V_().tire (centimes), .deco, .prix (Raf), .etalN (ventes).
 * ===================================================================== */
const inSvg=s=>s.replace(/^<svg[^>]*>|<\/svg>\s*$/g,'');
/* les produits qui n'avaient pas encore de dessin 64 x 64 dans VP */
Object.assign(VP,{radis:inSvg(RADIS),farine:ING.farine.svg,pdt:ICO.patate,fleur:inSvg(FLOWER('#ff5c8a'))});
CHORDER.forEach(k=>{VP['ch_'+k]=`<svg x="0" y="8" width="64" height="48" viewBox="0 0 120 90">${inSvg(cheeseSVG(k))}</svg>`;});
/* n, pl : noms ; f : féminin ; a : prix de Nana en euros ; p : prix habituel du marché en centimes ; s : pas de réglage */
const ETP={
  carotte:{n:'carotte',pl:'carottes',f:1,a:1,p:30,s:5},radis:{n:'radis',pl:'radis',a:1,p:20,s:5},
  tomate:{n:'tomate',pl:'tomates',f:1,a:1,p:50,s:5},fraise:{n:'fraise',pl:'fraises',f:1,a:1,p:30,s:5},
  pdt:{n:'pomme de terre',pl:'pommes de terre',f:1,a:1,p:40,s:5},fleur:{n:'fleur',pl:'fleurs',f:1,a:1,p:100,s:10},
  farine:{n:'sachet de farine',pl:'sachets de farine',a:2,p:180,s:20},miel:{n:'pot de miel',pl:'pots de miel',a:3,p:600,s:50},
  ch_blanc:{n:'pot de fromage blanc',pl:'pots de fromage blanc',a:2,p:250,s:20},ch_camembert:{n:'camembert',pl:'camemberts',a:3,p:400,s:50},
  ch_munster:{n:'munster',pl:'munsters',a:3,p:500,s:50},ch_reblochon:{n:'reblochon',pl:'reblochons',a:3,p:800,s:50},
  ch_bleu:{n:'morceau de bleu',pl:'morceaux de bleu',a:3,p:400,s:50},ch_emmental:{n:'morceau d\'emmental',pl:'morceaux d\'emmental',a:3,p:350,s:50},
  ch_comte:{n:'morceau de comté',pl:'morceaux de comté',a:3,p:450,s:50}};
function etStock(k){const g=G_();return k==='carotte'||k==='radis'?g.stock[k]||0:k==='fleur'?g.flowers.length:k==='miel'?V_().honey||0:k.startsWith('ch_')?F_().stock[k.slice(3)]||0:g.fridge[k]||0;}
function etSell(k,n){const g=G_();
  if(k==='carotte'||k==='radis')g.stock[k]=Math.max(0,g.stock[k]-n);
  else if(k==='fleur')g.flowers.splice(0,n);
  else if(k==='miel')V_().honey=Math.max(0,V_().honey-n);
  else if(k.startsWith('ch_'))F_().stock[k.slice(3)]=Math.max(0,etStock(k)-n);
  else g.fridge[k]=Math.max(0,etStock(k)-n);}
const etNb=(n,k)=>`${n===1?(ETP[k].f?'une':'un'):NUMW[n]||n} ${n>1?ETP[k].pl:ETP[k].n}`;
/* tirelire, étal */
ICO.tirelire=`<path d="M14 26c-4-3-6-8-4-12 5 0 9 2 12 5 14-6 32 0 35 14l5 2v11l-6 2c-2 4-5 6-8 8l-1 5h-8l-1-3H27l-1 3h-8l-2-8C6 46 6 34 14 26z" fill="#ffb1c6" stroke="#3b2f5c" stroke-width="3" stroke-linejoin="round"/><path d="M28 22q8-3 15 1" fill="none" stroke="#3b2f5c" stroke-width="4" stroke-linecap="round"/><ellipse cx="55" cy="39" rx="3.500" ry="5" fill="#ff86a6"/><circle cx="46" cy="32" r="3" fill="#3b2f5c"/><path d="M9 38q-6 0-5-6" fill="none" stroke="#3b2f5c" stroke-width="3" stroke-linecap="round"/><path d="M18 34q2-6 7-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
ICO.etal=`<path d="M9 28v32M55 28v32" stroke="#3b2f5c" stroke-width="7" stroke-linecap="round"/><path d="M9 28v32M55 28v32" stroke="#c98f55" stroke-width="3"/><path d="M6 8h52l4 18a7 7 0 0 1-12 3 8 8 0 0 1-12 0 8 8 0 0 1-12 0 8 8 0 0 1-12 0A7 7 0 0 1 2 26z" fill="#e8584f" stroke="#3b2f5c" stroke-width="3" stroke-linejoin="round"/><path d="M17 9l-3 19M30 9l-4 20M41 9l-3 20" stroke="#fff" stroke-width="4"/><path d="M4 42h56v14H4z" fill="#dba468" stroke="#3b2f5c" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="38" r="6" fill="#ec3b46" stroke="#3b2f5c" stroke-width="2.600"/><circle cx="33" cy="38" r="6" fill="#ffc21a" stroke="#3b2f5c" stroke-width="2.600"/><circle cx="45" cy="38" r="6" fill="#7ccc55" stroke="#3b2f5c" stroke-width="2.600"/>`;
/* ce que la tirelire peut acheter (prix en euros), dessiné sur le décor 1140 x 622 */
const ETD={
  fanions:{n:'Les fanions',p:5,d:()=>{const c=['#ffd25a','#58c98f','#4c8dff','#ff7aa8','#ff9a3c'];let s='<path d="M34 104Q570 178 1106 104" fill="none" stroke="#3b2f5c" stroke-width="4"/>';for(let i=0;i<17;i++){const u=(i+.5)/17,x=34+1072*u,y=104+148*u*(1-u);s+=`<path d="M${(x-20).toFixed(0)} ${y.toFixed(0)}h40l-20 36z" fill="${c[i%5]}" ${VS}/>`;}return s;}},
  fleurs:{n:'Les pots de fleurs',p:10,d:()=>[[34,0],[1062,1]].map(([x,m])=>`<g transform="translate(${x} 330)"><g transform="translate(-12 -46) scale(.62)">${VFL[m?'lavande':'tournesol']()}</g><path d="M-4 34h52l-7 60H3z" fill="#d9743a" ${VS}/><path d="M-9 26h62v14H-9z" fill="#e8894a" ${VS}/></g>`).join('')},
  lanternes:{n:'Les lanternes',p:15,d:()=>[[578,162],[824,150]].map(([x,y],i)=>`<g><path d="M${x} 84V${y-34}" stroke="${VK}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="52" fill="#ffe27a" opacity=".35"/><ellipse cx="${x}" cy="${y}" rx="30" ry="32" fill="${i?'#ff9a3c':'#ff7a5c'}" ${VS}/><path d="M${x-10} ${y-30}q-10 30 0 60M${x+10} ${y-30}q10 30 0 60" fill="none" stroke="#ffd9a0" stroke-width="3"/><rect x="${x-13}" y="${y-38}" width="26" height="9" rx="3" fill="#ffd25a" ${VS}/><rect x="${x-13}" y="${y+29}" width="26" height="9" rx="3" fill="#ffd25a" ${VS}/></g>`).join('')},
  enseigne:{n:'L\'enseigne',p:25,d:()=>`<g><path d="M440 0v16M700 0v16" stroke="${VK}" stroke-width="6"/><rect x="396" y="12" width="348" height="64" rx="16" fill="#dba468" ${VS}/><rect x="406" y="21" width="328" height="46" rx="10" fill="#fff6df" ${VS}/><text x="570" y="56" text-anchor="middle" font-size="35" font-weight="900" fill="${VK}">Chez ${isA()?KF.a:KF.r}</text></g>`}};
const etDeco=()=>{const d=V_().deco||{};return Object.keys(ETD).filter(k=>d[k]).map(k=>ETD[k].d()).join('');};
/* le décor du marché, avec les décorations achetées */
const etFond=y=>vfond(y).replace('</svg>',etDeco()+'</svg>');
const etMini=k=>`<svg viewBox="${{fanions:'330 96 300 96',fleurs:'-26 262 160 180',lanternes:'498 96 160 130',enseigne:'380 -6 380 94'}[k]}" aria-hidden="true">${ETD[k].d()}</svg>`;
const etPanier=l=>{const P5=[[70,60,-10],[120,54,6],[168,62,12],[94,78,-4],[146,78,8]];return `<svg viewBox="0 0 240 200" aria-hidden="true">${panier(l.slice(0,5).map((k,i)=>vp(k,P5[i][0],P5[i][1],1.05,P5[i][2])).join(''))}</svg>`;};

VFN.marche_etal=function(){
  const A=isA(),E={step:'prep',on:[],n:0,win:0,sold:{},ref:0};VIL.et=E;
  const v=V_();v.tire=v.tire||0;v.deco=v.deco||{};v.prix=v.prix||{};
  const prix=k=>A?ETP[k].a*100:(v.prix[k]||ETP[k].p),eu=c=>c%100?euro(c):c/100+' €';
  const stockes=()=>Object.keys(ETP).filter(k=>etStock(k)>0);
  const tire=()=>`<div class="ettire" id="etT"><div>${icoS('tirelire')}</div><b>${eu(v.tire)}</b></div>`;
  const cases=btn=>`<div class="vstall etst">${[0,1,2,3].map(i=>{const k=E.on[i];return k?`<button class="vcrate ${etStock(k)?'':'vide'}" data-${btn}="${k}">${cagette(k,eu(prix(k)))}<em>× ${etStock(k)}</em></button>`:'<div class="etvide"></div>';}).join('')}${tire()}</div>`;
  /* 1. choisir ce qu'on vend */
  const prep=()=>{E.step='prep';Object.assign(E,{n:0,win:0,sold:{},ref:0});const l=stockes();E.on=(E.on.length?E.on:v.etal||[]).filter(k=>l.includes(k)).slice(0,4);
    if(!l.length)return vide();
    vW().innerHTML=`${etFond(424)}<div class="etpan"><div class="ethead"><div class="vq">${T('Que veux-tu vendre ?','Ta réserve : choisis jusqu\'à 4 produits')}</div><button class="btn b-orange" data-e="ok" ${E.on.length?'':'disabled'}>${IC('etal')} ${T('Ouvrir !','Fixer les prix')}</button></div><div class="etres ${l.length>10?'etpl':''}">${l.map(k=>`<button class="vopt etp ${E.on.includes(k)?'sel':''}" data-r="${k}" aria-label="${ETP[k].n}">${VPI(k,l.length>10?58:70)}<em>${etStock(k)}</em></button>`).join('')}</div></div>${cases('r')}`;
    vNudge(E.on.length?'[data-e="ok"]':'.etp');};
  const LIEUX=[['jardin','Le jardin','carrot',()=>gardenOpen(),()=>enterGarden(),()=>JARDIN],['fromage','La fromagerie','cheese',()=>fromOpen(),()=>enterFromage(),()=>FROMAGE],['ruche','Le rucher','honey',()=>vOpen('ruche'),()=>vEnter('ruche'),()=>RUCHE]];
  const vide=()=>{E.step='vide';vW().innerHTML=`${etFond(424)}<div class="etpan"><div class="vq">${T('Il n\'y a rien à vendre !','Ta réserve est vide : récolte ou fabrique quelque chose.')}</div><div class="etres">${LIEUX.map(([k,n,ic,ok,,rq])=>`<button class="vopt etl ${ok()?'':'ferme'}" data-l="${k}">${icoS(ic)}<span>${n}</span>${ok()?'':`<small>${IC('star')} ${rq()}</small>`}</button>`).join('')}</div></div>${cases('r')}`;
    say(T('Ton étal est vide ! Va chercher des choses à vendre.','Ton étal est vide. Où vas-tu chercher tes produits ?'));};
  /* 2. Raf fixe ses prix */
  const tarif=()=>{E.step='tarif';vW().innerHTML=`${etFond(424)}<div class="etpan"><div class="ethead"><div class="vq">Fixe tes prix</div><button class="btn b-grey" data-e="retour">Retour</button><button class="btn b-orange" data-e="go">${IC('etal')} Ouvrir</button></div><div class="etres">${E.on.map(k=>`<div class="etpr"><div>${VPI(k,52)}</div><small>prix habituel : ${euro(ETP[k].p)}</small><div class="etpm"><button class="step" data-m="${k}" aria-label="moins cher">−</button><b id="etP_${k}">${euro(prix(k))}</b><button class="step" data-p="${k}" aria-label="plus cher">+</button></div></div>`).join('')}</div></div>${cases('x')}`;};
  /* 3. les clients */
  const client=()=>{const l=E.on.filter(k=>etStock(k)>0);if(!l.length||E.n>=5)return bilan();
    let cl;do{cl=CLIENTS[Math.floor(Math.random()*CLIENTS.length)];}while(E.cl&&cl.k===E.cl.k);
    Object.assign(E,{cl,step:'pick',pris:{},kp:{v:''},tries:0,ch:null});E.n++;
    const veut=(k,m)=>Math.min(etStock(k),1+Math.floor(Math.random()*m)),k1=l[Math.floor(Math.random()*l.length)];
    if(A)E.cmd=[[k1,ETP[k1].a>2?1:veut(k1,ETP[k1].a===2?2:(v.etalN||0)>=5?5:3)]];
    else{const l2=l.filter(k=>k!==k1),k2=l2.length&&Math.random()<.65?l2[Math.floor(Math.random()*l2.length)]:null;
      E.cmd=[k1,k2].filter(Boolean).map(k=>{const r=prix(k)/ETP[k].p;return [k,Math.min(etStock(k),veut(k,ETP[k].p>=250?2:4)+(r<=.75?1:0))];});}
    E.tot=E.cmd.reduce((s,[k,n])=>s+n*prix(k),0);
    E.cher=A?null:(E.cmd.find(([k])=>{const r=prix(k)/ETP[k].p;return r>1.05&&Math.random()<(r-1)*1.7;})||[])[0];
    draw();const c=E.cmd.map(([k,n])=>etNb(n,k)).join(' et ');
    if(E.cher){E.step='part';E.ref++;if(prix(E.cher)>=ETP[E.cher].p*1.5)savant('prix',`${euro(prix(E.cher))} au lieu de ${euro(ETP[E.cher].p)}`);draw();sfx.whine();say(`${ETP[E.cher].n.replace(/^./,x=>x.toUpperCase())} à ${euro(prix(E.cher))} ? C'est trop cher pour moi !`,false);vLater(client,2900);return;}
    say(A?`Bonjour ! Je voudrais ${c}, s'il te plaît.`:`Bonjour ! Je voudrais ${c}, s'il vous plaît.`,A?undefined:false);};
  const mis=k=>E.pris[k]||0,reste=()=>E.cmd.find(([k,n])=>mis(k)<n);
  const panL=()=>E.cmd.flatMap(([k])=>Array(mis(k)).fill(k));
  const droite=()=>{if(E.step==='part')return '';
    if(E.step==='pay'){if(!A)return `<div class="vq">Le ticket</div><div class="vticket">${E.cmd.map(([k,n])=>`${VPI(k,26)} ${n} × ${euro(prix(k))}`).join('<br>')}<br><b>Total = ?</b></div>${keypad('ekp')}`;
      const t=E.tot/100;E.ch=E.ch||shuf([t,t+1,t>1?t-1:t+2]);return `<div class="vq">Ça coûte combien de pièces ?</div><div class="vchoices">${E.ch.map(n=>`<button class="vcho" data-n="${n}">${Array(n).fill(coinHTML(100)).join('')}</button>`).join('')}</div>`;}
    return `<div class="vq">${T('Touche ta cagette !','Prépare la commande&nbsp;: touche tes cagettes.')}</div>`;};
  const draw=()=>{const pay=E.step==='pay';vW().innerHTML=`${etFond(424)}<div class="vcle ${E.step==='part'?'etnon':''}">${vclient(E.cl.k)}</div><div class="vcln">${E.cl.n}</div><div class="vbub">${E.step==='part'?`<div class="vord r"><span>${VPI(E.cher,38)} Trop cher !</span></div>`:A?`<div class="vord"><b>${numG(E.cmd[0][1],{k:ETP[E.cmd[0][0]].f?'':'miel'})}</b>${Array(E.cmd[0][1]).fill(VPI(E.cmd[0][0],46)).join('')}</div>`:`<div class="vord r">${E.cmd.map(([k,n])=>`<span>${VPI(k,38)} ${n} ${n>1?ETP[k].pl:ETP[k].n}</span>`).join('')}</div>`}</div>
    <div class="vmid">${etPanier(panL())}</div>${cases('g')}${E.step==='part'?'':`<div class="vright ${pay?'vfull':''}" id="eR">${droite()}</div>`}<div class="etcl">${[1,2,3,4,5].map(i=>`<i class="${i<=E.n?'on':''}"></i>`).join('')}</div>`;
    const m=E.step==='pick'&&reste();if(A&&m)vNudge(`[data-g="${m[0]}"]`);};
  const vendu=()=>{E.step='done';E.cmd.forEach(([k,n])=>{etSell(k,n);const s=E.sold[k]=E.sold[k]||{n:0,c:0};s.n+=n;s.c+=n*prix(k);});
    v.tire+=E.tot;E.win+=E.tot;v.served++;v.etalN=(v.etalN||0)+1;const c=vW().querySelector('.vcle');if(c){c.classList.add('vjoy');burst(c,['❤️','✨'],6,110);}
    sfx.fanfare();award('m_client');award('m_etal');if(v.served>=10)award('m_10');if(E.cmd.some(([k])=>k==='miel'))award('m_miel');
    let st=vStar('etal');if(v.served%5===0){addStar();st=true;}saveDB();updGift();
    const t=$('etT');fly(coinHTML(A||E.tot>=100?100:50),vW().querySelector('.vmid'),t,{dur:700,size:64,arc:140}).then(()=>{const b=t&&t.querySelector('b');if(b)b.textContent=eu(v.tire);sfx.ding();});
    say(T('Merci ! Au revoir !'+(st?' Une étoile !':''),`${euro(E.tot)} dans ta tirelire !${st?' +1 étoile.':''}`),T(undefined,'Merci !'));vLater(client,2900);};
  /* 4. le bilan et la boutique */
  const bilan=()=>{E.step='fin';const l=Object.keys(E.sold),faits=Object.keys(ETD).filter(k=>v.deco[k]).length;
    const con=E.ref>=2?'Trop cher : des clients sont partis sans rien acheter. Baisse un peu tes prix.':l.length&&l.every(k=>prix(k)<=ETP[k].p*.8)?'Tu vends vite, mais à petit prix. Essaie un peu plus cher : tu gagneras plus.':E.ref?'Un client est parti : ton prix est à la limite.':'Bons prix : aucun client n\'est parti !';
    vW().innerHTML=`${etFond(424)}<div class="etpan etfin"><div class="etgain"><div class="vq">${T('Tu as gagné','Ton bilan')}</div>${A?`<div class="etsou">${E.win/100<=12?Array(E.win/100).fill(coinHTML(100)).join(''):''}</div><b class="etbig">${eu(E.win)}</b>`:`<div class="vticket">${l.map(k=>`${VPI(k,26)} ${E.sold[k].n} × ${euro(prix(k))} = ${euro(E.sold[k].c)}`).join('<br>')||'Rien vendu'}<br><b>Recette : ${euro(E.win)}</b></div><div class="vq small">${con}</div>`}<button class="btn b-orange" data-e="encore">${IC('cycle')} Encore</button></div>
      <div class="etbou"><div class="vq">${faits===4?T('Ton étal est magnifique !','Ton étal a toutes ses décorations.'):T('Décore ton étal !','Décore ton étal avec ta tirelire')}</div><div class="etdec">${Object.keys(ETD).map(k=>{const d=ETD[k],a=v.deco[k],ok=v.tire>=d.p*100;return `<button class="vopt etd ${a?'ok':ok?'':'cher'}" data-d="${k}" aria-label="${d.n}">${etMini(k)}<b>${a?'✔':d.p+' €'}</b></button>`;}).join('')}</div></div></div>${cases('x')}`;
    if(A){const k=Object.keys(ETD).find(k=>!v.deco[k]&&v.tire>=ETD[k].p*100);vNudge(k?`[data-d="${k}"]`:'[data-e="encore"]');}
    say(T(`Bravo, tu as gagné ${E.win/100} euro${E.win>100?'s':''} !`,`Marché fini : ${euro(E.win)} de recette.`),T(undefined,'Marché fini !'));};
  V.tap=e=>{const q=(s,d)=>{const b=e.target.closest(`[data-${s}]`);return b&&b.dataset[d||s];},a=q('e');
    if(E.step==='vide'){const k=q('l');if(!k)return;const L=LIEUX.find(x=>x[0]===k);sfx.click();if(L[3]())return L[4]();say(T(`${L[1]} s'ouvrira avec ${L[5]()} étoiles !`,`${L[1]} s'ouvrira à ${L[5]()} étoiles.`));return;}
    if(E.step==='prep'){if(a==='ok'){if(!E.on.length)return;sfx.click();v.etal=E.on.slice();saveDB();if(A)client();else{tarif();say('Un prix trop haut fait fuir les clients. Un prix trop bas rapporte peu.');}return;}
      const k=q('r');if(!k)return;if(E.on.includes(k)){E.on=E.on.filter(x=>x!==k);sfx.click();}else if(E.on.length>=4){sfx.whine();say(T('Il y a déjà quatre cagettes !','4 cagettes au maximum : enlève-en une.'));return;}else{E.on.push(k);sfx.pop();if(A)say(ETP[k].pl);}
      v.etal=E.on.slice();prep();return;}
    if(E.step==='tarif'){if(a==='retour'){sfx.click();return prep();}if(a==='go'){sfx.click();saveDB();return client();}
      const m=q('m'),p=q('p'),k=m||p;if(!k)return;const d=ETP[k],n=Math.max(d.s,Math.min(d.p*3,prix(k)+(p?d.s:-d.s)));v.prix[k]=n;sfx.click();$('etP_'+k).textContent=euro(n);
      const c=vW().querySelector(`.etst [data-x="${k}"]`);if(c)c.innerHTML=cagette(k,eu(n))+`<em>× ${etStock(k)}</em>`;return;}
    if(E.step==='pick'){const k=q('g');if(!k)return;const c=E.cmd.find(x=>x[0]===k);
      if(!c){sfx.whine();say(A?`Non, ${etNb(E.cmd[0][1],E.cmd[0][0])} !`:'Ce n\'est pas dans la commande.',A?undefined:false);return;}
      if(mis(k)>=c[1]){sfx.whine();say(A?`Juste ${etNb(c[1],k)} !`:`Il en faut ${c[1]}, pas plus.`,A?undefined:false);return;}
      E.pris[k]=mis(k)+1;sfx.pop();draw();if(A)say(String(mis(k)));
      if(!reste()){E.step='att';vNudge(null);vLater(()=>{E.step='pay';draw();const [k0,n]=E.cmd[0],pu=ETP[k0].a;
        say(A?`${ETP[k0].f?'Une':'Un'} ${ETP[k0].n} coûte ${pu===1?'une pièce':NUMW[pu]+' pièces'}. Pour ${etNb(n,k0)}, ça fait combien ?`:'Commande prête ! Calcule le total.',A?undefined:false);},700);}return;}
    if(E.step==='pay'&&A){const n=+q('n');if(!n)return;if(n*100!==E.tot){sfx.whine();const [k,c]=E.cmd[0],pu=ETP[k].a;say(c===1?`Il faut ${pu===1?'une pièce':NUMW[pu]+' pièces'} !`:pu===1?`Compte : ${etNb(c,k)}, donc ${NUMW[c]} pièces !`:`${NUMW[pu]} pièces, et encore ${NUMW[pu]} pièces : ${NUMW[E.tot/100]} pièces !`);return;}return vendu();}
    if(E.step==='pay'){const r=kpTap(e,E.kp,'ekp','€');if(r!=='ok')return;if(Math.round(kpVal(E.kp)*100)===E.tot)return vendu();
      E.tries++;sfx.whine();E.kp.v='';$('ekpD').textContent=' ';say(E.tries>1?'Aide : '+E.cmd.map(([k,n])=>`${n} × ${euro(prix(k))} = ${euro(n*prix(k))}`).join(', plus ')+'.':'Pas tout à fait. Recompte !',false);return;}
    if(E.step==='fin'){if(a==='encore'){sfx.click();return prep(),E.step==='prep'&&say(T('Que veux-tu vendre ?','Que mets-tu en vente ?'));}
      const k=q('d');if(!k)return;const d=ETD[k];if(v.deco[k]){sfx.pop();return;}
      if(v.tire<d.p*100){sfx.whine();say(T(`Il faut ${d.p} euros. Vends encore un peu !`,`Il manque ${euro(d.p*100-v.tire)}.`));return;}
      v.tire-=d.p*100;v.deco[k]=1;if(Object.keys(ETD).every(x=>v.deco[x]))award('m_deco');saveDB();updGift();bilan();sfx.fanfare();burst(vW(),['✨','🎉'],10,240);say(T(`${d.n} ! Que c'est joli !`,`${d.n} : achat fait. Il te reste ${euro(v.tire)}.`));}
  };
  prep();if(E.step==='prep')say(T('C\'est ton étal ! Que veux-tu vendre ?','Ton étal : vends ce que tu as récolté et fabriqué.'));
};
