/* =====================================================================
 * LES BOÎTES D'ŒUFS (v72), onglet du marché pour Nana et Perline
 * Compter par paquets : 5 et encore 2, 10 et encore 3, puis dix, vingt, trente.
 * Trois jeux qui s'enchaînent, 3 parties chacun ; V_().pq = nombre de jeux finis.
 * Jamais d'échec : une erreur fait recompter ensemble, le paquet d'abord.
 * ===================================================================== */
ICO.boite=`<path d="M5 30h54l-4 24a5 5 0 0 1-5 4H14a5 5 0 0 1-5-4z" fill="#b9a3e6" stroke="#3b2f5c" stroke-width="3" stroke-linejoin="round"/>${[14,32,50].map(x=>`<ellipse cx="${x}" cy="24" rx="8" ry="11" fill="#ffe3c2" stroke="#3b2f5c" stroke-width="3"/>`).join('')}<path d="M4 31q7 8 14 0 7 8 14 0 7 8 14 0 7 8 14 0v8H5z" fill="#d3c3f5" stroke="#3b2f5c" stroke-width="3" stroke-linejoin="round"/>`;
const PQN=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze'];
const pqMot=n=>PQN[n]||{20:'vingt',30:'trente',40:'quarante',50:'cinquante'}[n];
const pqOeuf=(x,y,s,c='')=>`<g transform="translate(${x} ${y}) scale(${s/64})"><g class="${c}">${VP.oeuf}</g></g>`;
/* une boîte : cap = 5 ou 10 places, n œufs dedans, i0 = numéro du premier œuf */
function pqBoite(x,y,cap,n,{k=1,i0=0,neuf=-1}={}){
  const r=cap/5,w=420,h=28+r*84,plein=n>=cap,X=i=>24+(i%5)*76,Y=i=>14+Math.floor(i/5)*84;
  return `<g transform="translate(${x} ${y}) scale(${k})"><g class="pqb" data-full="${plein?1:0}"><rect y="8" width="${w}" height="${h}" rx="26" fill="#8a74c4" ${VS}/><rect width="${w}" height="${h}" rx="26" fill="${plein?'#cdeec2':'#cbbcf0'}" ${VS}/>${r>1?`<path d="M20 ${h/2}H${w-20}" stroke="#a58fdc" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 12"/>`:''}
   ${Array.from({length:cap},(_,i)=>`<ellipse cx="${X(i)+36}" cy="${Y(i)+44}" rx="31" ry="33" fill="${plein?'#9fd08f':'#a58fdc'}"/>${i<n?`<g data-oe="${i0+i}">${pqOeuf(X(i),Y(i)+2,72,i0+i===neuf?'pqpop':'')}</g>`:''}`).join('')}</g></g>`;
}
/* les points d'une réponse, rangés par paquets eux aussi */
function pqPoints(n,cap){
  if(cap===50)return `<svg viewBox="0 0 150 34" aria-hidden="true">${Array.from({length:n/10},(_,i)=>`<g transform="translate(${75-n/10*15+i*30} 4)"><rect width="26" height="26" rx="6" fill="#cdeec2" stroke="${VK}" stroke-width="2.4"/>${[0,1].map(l=>[0,1,2,3,4].map(c=>`<circle cx="${4.6+c*4.2}" cy="${9+l*8}" r="1.9" fill="${VK}"/>`).join('')).join('')}</g>`).join('')}</svg>`;
  const L=Math.ceil(n/5);
  return `<svg viewBox="0 0 150 ${L*17+2}" aria-hidden="true">${Array.from({length:n},(_,i)=>`<circle cx="${41+(i%5)*17}" cy="${10+Math.floor(i/5)*17}" r="6.6" fill="${i<Math.floor(n/cap)*cap?'#3fae5a':'#ff9a3c'}"/>`).join('')}</svg>`;
}
VFN.marche_boites=function(){
  if(!isA()){VIL.tab.marche='vendre';vTabs('marche');return VFN.marche_vendre();}
  const v=V_(),C={r:0,lv:(v.pq||0)%3,avant:0};VIL.pq=C;
  const CAP=()=>C.lv===0?5:10;
  const gen=()=>{C.err=0;C.lock=0;C.neuf=-1;C.step='range';C.ch=null;
    let n;do{n=C.lv===0?6+Math.floor(Math.random()*5):C.lv===1?11+Math.floor(Math.random()*5):20+10*Math.floor(Math.random()*4);}while(n===C.avant);
    C.avant=C.n=n;C.mis=C.lv===1?5:0;draw();vNudge('.pqnid');
    say([`Range les œufs de Cocotte dans les boîtes de cinq !`,'La boîte a dix places. Il y a déjà cinq œufs. Continue !','Chaque boîte a dix œufs. Pose-les sur le comptoir et compte avec moi !'][C.lv]);};
  const scene=()=>{
    if(C.lv===2){const m=C.mis/10,t=C.n/10;
      return `${Array.from({length:m},(_,i)=>`<g data-bo="${i}"><g class="${C.neuf===i?'pqpop':''}">${pqBoite(262+i*172,362,10,10,{k:.385})}</g></g>`).join('')}
        ${C.step==='range'?`<g class="pqnid"><rect x="262" y="392" width="856" height="214" fill="transparent"/>${Array.from({length:t-m},(_,i)=>pqBoite(690-(t-m)*83+i*168,490,10,10,{k:.38})).join('')}</g>`:''}`;}
    const c=CAP(),y=c===5?314:230,a=Math.min(c,C.mis),b=C.mis-a,L=C.n-C.mis;
    return `${pqBoite(258,y,c,a,{neuf:C.neuf})}${pqBoite(698,y,c,b,{i0:c,neuf:C.neuf})}
      ${C.step==='range'?`<g class="pqnid"><path d="M290 522q400-56 800 0v20H290z" fill="#e0a94e" ${VS}/>${Array.from({length:L},(_,i)=>pqOeuf(690-L*37+i*74+1,464,72)).join('')}<path d="M282 522${' q17 14 34 0'.repeat(24)} l-34 62q-10 20-34 20H350q-24 0-34-20z" fill="#ffd27a" ${VS}/><path d="M360 562l40 14M460 562l44 18M570 582l44-20M670 562l40 18M780 580l44-18M900 562l44 16M990 578l34-16" stroke="#c98f35" stroke-width="5" stroke-linecap="round"/></g>`:''}`;};
  const draw=()=>{vW().innerHTML=`${vfond(440)}<div class="pqco">${vclient('cocotte')}</div><svg class="pqs" viewBox="0 0 1140 622">${scene()}</svg>
    ${C.ch?`<div class="vchoices row">${C.ch.map(n=>`<button class="vcho num pqc" data-n="${n}"><b>${n}</b>${pqPoints(n,C.lv===2?50:CAP())}</button>`).join('')}</div>`:''}${C.r?`<div class="vscore">${IC('star').repeat(C.r)}</div>`:''}`;};
  const phrase=()=>{const c=CAP();if(C.lv===2)return 'Combien d\'œufs en tout ?';const d=C.n-c;return `${pqMot(c).replace(/^./,x=>x.toUpperCase())} et encore ${pqMot(d)}, ça fait combien ?`;};
  const question=()=>{C.step='q';C.neuf=-1;C.lock=0;const pas=C.lv===2?10:1,min=C.lv===2?10:CAP(),max=C.lv===2?50:15,o=new Set([C.n]);
    while(o.size<3){const n=C.n+pas*[-2,-1,1,2][Math.floor(Math.random()*4)];if(n>=min&&n<=max)o.add(n);}
    C.ch=[...o].sort((a,b)=>a-b);draw();say(phrase());};
  /* recompter ensemble : le paquet d'un coup, puis un par un */
  const recompte=()=>{C.lock=1;const t=[];
    if(C.lv===2)for(let i=0;i<C.n/10;i++)t.push([`[data-bo="${i}"]`,(i+1)*10]);
    else{t.push(['.pqb',CAP()]);for(let i=CAP();i<C.n;i++)t.push([`[data-oe="${i}"]`,i+1]);}
    t.forEach(([s,n],j)=>vLater(()=>{const e=vW().querySelector(s);if(e){e.classList.remove('pqhop');void e.getBoundingClientRect();e.classList.add('pqhop');}sfx.pop();say(pqMot(n)+(j===t.length-1?' !':''));},900+j*850));
    vLater(()=>{C.lock=0;if(C.err>=2)vNudge(`[data-n="${C.n}"]`);},900+t.length*850);};
  const gagne=()=>{C.lock=1;C.r++;sfx.ding();draw();vNudge(null);burst(vW(),['✨'],6,180);say(`${['Bravo','Oui','Super'][C.r%3]} ! ${pqMot(C.n)} œufs !`);
    if(C.r<3)return vLater(gen,2300);
    const lv=C.lv;v.pq=(v.pq||0)+1;const st=vStar('pq'+lv);if(lv===2)award('m_boites');saveDB();updGift();
    vLater(()=>{sfx.fanfare();burst(vW(),['✨'],12,240);say(['Tu sais compter avec des paquets de cinq !','Tu sais compter avec des paquets de dix !','Dix, vingt, trente : tu comptes très loin !'][lv]+(st?' Une étoile !':''));C.r=0;C.lv=(lv+1)%3;vLater(gen,4200);},1900);};
  V.tap=e=>{
    if(C.lock)return;
    if(C.step==='range'){if(!e.target.closest('.pqnid'))return;
      const pas=C.lv===2?10:1;C.mis+=pas;C.neuf=C.lv===2?C.mis/10-1:C.mis-1;sfx.pop();draw();
      const plein=C.lv<2&&C.mis===CAP();if(plein)sfx.ding();
      say(pqMot(C.mis)+(plein?' ! La boîte est pleine.':''));
      if(C.mis>=C.n){C.lock=1;vLater(question,1500);}else if(plein){C.lock=1;vLater(()=>{C.lock=0;vNudge('.pqnid');},700);}
      return;}
    const b=e.target.closest('[data-n]');if(!b)return;
    if(+b.dataset.n===C.n)return gagne();
    C.err++;sfx.click();vNudge(null);say('On recompte ensemble !');recompte();
  };
  gen();
};
