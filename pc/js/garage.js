/* =========================================================================
 * GARAGE : L'Atelier Mécanique de Kicuit (module extrait en v51)
 * - Zéro emoji dans les commandes, voyants ISO et schémas mécaniques
 * - Zéro filtre SVG, zéro innerHTML dans les boucles d'animation
 * - Compatibilité totale sauvegardes P().car / P().ga et 14 autocollants
 * ========================================================================= */
const GA_P='#3b2f5c';
const PAINTS=['#ff5a5a','#ff9a3c','#ffd23a','#3fbf55','#4c8dff','#a77bf3','#ff7fb0','#2b2350','#ffffff'];
function CAR_(){const p=P();p.car=p.car||{col:'#ff5a5a',dots:[]};const c=p.car;c.dots=c.dots||[];c.stencils=c.stencils||[];return c;}
function carPlate(){const nm=(typeof KF!=='undefined'?(isA()?KF.a:KF.r):(isA()?'NANA':'RAF'))||'KICUIT';return String(nm).toUpperCase().slice(0,8);}
const GA={tab:'start',color:'#4c8dff',raf:0};
const GA_SCOPE=registerRoom('s-garage',{leave(){gaStop();}});
function GAD(){const p=P();p.ga=p.ga||{};const g=p.ga;g.done=g.done||{};g.lum=g.lum||{};return g;}
function gaLater(fn,ms){return GA_SCOPE.later(fn,ms);}
function gaEvery(fn,ms){return GA_SCOPE.every(fn,ms);}
function gaStop(){GA_SCOPE.stop();cancelAnimationFrame(GA.raf);GA.raf=0;ENG.stop();GA.tap=GA.down=GA.move=GA.up=null;}
function svgPt(svg,e){
  const ctm=svg.getScreenCTM&&svg.getScreenCTM();
  if(ctm){const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(ctm.inverse());}
  const r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal;
  return {x:vb.x+(e.clientX-r.left)*vb.width/r.width,y:vb.y+(e.clientY-r.top)*vb.height/r.height};
}
function gNudge(sel){document.querySelectorAll('#gaWork .cnudge').forEach(x=>x.classList.remove('cnudge'));if(!sel)return;const el=document.querySelector('#gaWork '+sel);if(el)el.classList.add('cnudge');}
const nestSVG=(s,x,y,w,h)=>s.replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${h}" `);

/* Icônes mécaniques dessinées en SVG #3b2f5c (zéro emoji dans l'atelier) */
function GA_IC(k,cls='gic'){
  const P=GA_P,m={
    belt:`<rect x="6" y="7" width="28" height="26" rx="7" fill="#eef3fa" stroke="${P}" stroke-width="2.6"/><path d="M11 9 L29 31" stroke="${P}" stroke-width="5.5" stroke-linecap="round"/><path d="M11 9 L29 31" stroke="#5b647d" stroke-width="2.6" stroke-linecap="round"/><rect x="21" y="21" width="11" height="10" rx="3" fill="#e83b3b" stroke="${P}" stroke-width="2.2"/><rect x="24" y="24" width="5" height="3" rx="1" fill="#fff"/>`,
    lights:`<path d="M22 10 A10 10 0 1 0 22 30 Z" fill="#ffd23a" stroke="${P}" stroke-width="2.6" stroke-linejoin="round"/><path d="M25 13 L35 16 M25 20 L36 22 M25 27 L35 29" stroke="#ff9a3c" stroke-width="2.8" stroke-linecap="round"/>`,
    wip:`<path d="M6 27 A16 16 0 0 1 34 27 L28 15 A8 8 0 0 0 12 15 Z" fill="#bfe6ff" stroke="${P}" stroke-width="2.6" stroke-linejoin="round"/><line x1="20" y1="28" x2="29" y2="12" stroke="${P}" stroke-width="3.2" stroke-linecap="round"/><circle cx="20" cy="28" r="2.8" fill="${P}"/>`,
    blL:`<path d="M28 13 H17 V8 L6 20 L17 32 V27 H28 Z" fill="#3fdc6a" stroke="${P}" stroke-width="2.6" stroke-linejoin="round"/>`,
    blR:`<path d="M12 13 H23 V8 L34 20 L23 32 V27 H12 Z" fill="#3fdc6a" stroke="${P}" stroke-width="2.6" stroke-linejoin="round"/>`,
    warn:`<path d="M20 6 L35 32 H5 Z" fill="#ff5a5a" stroke="${P}" stroke-width="2.8" stroke-linejoin="round"/><path d="M20 14 L27 27 H13 Z" fill="#fff" stroke="${P}" stroke-width="2" stroke-linejoin="round"/>`,
    batt:`<rect x="6" y="12" width="28" height="20" rx="4" fill="#3d445c" stroke="${P}" stroke-width="2.6"/><rect x="10" y="7" width="6" height="5" rx="1.5" fill="#e83b3b" stroke="${P}" stroke-width="2"/><rect x="24" y="7" width="6" height="5" rx="1.5" fill="#4c8dff" stroke="${P}" stroke-width="2"/><path d="M10 22 h6 M13 19 v6 M24 22 h6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`,
    fuel:`<rect x="8" y="8" width="16" height="25" rx="3.5" fill="#3fbf55" stroke="${P}" stroke-width="2.6"/><rect x="11" y="12" width="10" height="7" rx="1.5" fill="#dff6e4" stroke="${P}" stroke-width="1.8"/><path d="M24 15 H29 V28 A2.5 2.5 0 0 1 26.5 30.5" fill="none" stroke="${P}" stroke-width="2.6" stroke-linecap="round"/><path d="M27 11 L32 16" stroke="${P}" stroke-width="2.8" stroke-linecap="round"/>`,
    oil:`<path d="M6 26 H24 L34 17 L31 14 L22 20 H11 V17 H6 Z" fill="#ffd23a" stroke="${P}" stroke-width="2.6" stroke-linejoin="round"/><path d="M13 13 H21 M17 13 V17" stroke="${P}" stroke-width="2.6" stroke-linecap="round"/><path d="M34 22 q-3 6 0 9 q3 -3 0 -9z" fill="#e5951a" stroke="${P}" stroke-width="1.8"/>`,
    temp:`<rect x="16" y="5" width="8" height="20" rx="4" fill="#fff" stroke="${P}" stroke-width="2.6"/><circle cx="20" cy="28" r="7" fill="#ff5a5a" stroke="${P}" stroke-width="2.6"/><rect x="18" y="12" width="4" height="14" fill="#ff5a5a"/><path d="M27 11 h5 M27 16 h4 M27 21 h5" stroke="${P}" stroke-width="2.2" stroke-linecap="round"/>`,
    wash:`<rect x="10" y="12" width="20" height="22" rx="5" fill="#7cc8ff" stroke="${P}" stroke-width="2.6"/><rect x="15" y="6" width="10" height="6" rx="2" fill="#2f62c2" stroke="${P}" stroke-width="2.2"/><path d="M14 23 q6 -4 12 0" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`,
    eng:`<rect x="7" y="13" width="24" height="17" rx="4" fill="#c9d2e3" stroke="${P}" stroke-width="2.6"/><rect x="12" y="8" width="14" height="5" rx="2" fill="#8a96ad" stroke="${P}" stroke-width="2.2"/><path d="M11 21 H27 M14 25 H24" stroke="${P}" stroke-width="2.4" stroke-linecap="round"/><path d="M31 18 H35 V25 H31" fill="none" stroke="${P}" stroke-width="2.4"/>`,
    air:`<rect x="7" y="10" width="26" height="20" rx="5" fill="#dfe6f2" stroke="${P}" stroke-width="2.6"/><path d="M12 10 V30 M17 10 V30 M23 10 V30 M28 10 V30" stroke="#7d89a6" stroke-width="2.4"/><path d="M6 6 q8 2 14 -2" fill="none" stroke="#4c8dff" stroke-width="2.4" stroke-linecap="round"/>`,
    brake:`<circle cx="20" cy="20" r="12" fill="#ff5a5a" stroke="${P}" stroke-width="2.6"/><circle cx="20" cy="20" r="6" fill="#fff"/><path d="M7 12 A15 15 0 0 0 7 28 M33 12 A15 15 0 0 1 33 28" fill="none" stroke="${P}" stroke-width="2.8" stroke-linecap="round"/>`,
    adm:`<path d="M8 10 q10 0 12 8 t12 8" fill="none" stroke="#4c8dff" stroke-width="3.6" stroke-linecap="round"/><path d="M8 20 q10 0 12 8" fill="none" stroke="#7cc8ff" stroke-width="3.2" stroke-linecap="round"/><path d="M26 26 L34 28 L31 20 Z" fill="#4c8dff" stroke="${P}" stroke-width="2" stroke-linejoin="round"/>`,
    comp:`<rect x="10" y="13" width="20" height="14" rx="4" fill="#7cc8ff" stroke="${P}" stroke-width="2.6"/><path d="M20 4 V11 M16 8 L20 12 L24 8 M20 36 V29 M16 32 L20 28 L24 32" fill="none" stroke="${P}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`,
    boum:`<path d="M20 4 L24 13 L34 10 L28 19 L36 25 L26 26 L27 36 L19 28 L10 34 L13 24 L4 20 L14 16 L11 7 L19 13 Z" fill="#ffd23a" stroke="${P}" stroke-width="2.4" stroke-linejoin="round"/><circle cx="20" cy="20" r="5" fill="#ff6a3c"/>`,
    ech:`<path d="M6 22 H20 M16 16 L24 22 L16 28" fill="none" stroke="#6c758c" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="29" cy="18" r="5" fill="#c9d2e3" stroke="${P}" stroke-width="2.2"/><circle cx="33" cy="24" r="3.5" fill="#dfe6f2" stroke="${P}" stroke-width="2"/>`,
    spark:`<path d="M23 4 L10 21 H19 L15 36 L30 17 H21 Z" fill="#ffd23a" stroke="${P}" stroke-width="2.6" stroke-linejoin="round"/>`,
    replay:`<path d="M29 15 A10 10 0 1 0 30 23" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><path d="M24 15 H32 V7" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    trophy:`<path d="M12 8 H28 V17 A8 8 0 0 1 12 17 Z" fill="#ffd23a" stroke="${P}" stroke-width="2.6"/><path d="M12 11 H7 A4 4 0 0 0 11 18 M28 11 H33 A4 4 0 0 1 29 18" fill="none" stroke="${P}" stroke-width="2.4"/><path d="M20 25 V31 M13 31 H27" stroke="${P}" stroke-width="3" stroke-linecap="round"/>`,
    check:`<circle cx="20" cy="20" r="14" fill="#4dc46a" stroke="${P}" stroke-width="2.6"/><path d="M13 20 L18 25 L28 14" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`,
    qmark:`<circle cx="20" cy="20" r="14" fill="#ffd23a" stroke="${P}" stroke-width="2.6"/><text x="20" y="27" text-anchor="middle" font-size="22" font-weight="900" fill="${P}">?</text>`,
    dot:`<circle cx="20" cy="20" r="10" fill="#dfe6f2" stroke="${P}" stroke-width="2.4"/>`,
    wait:`<circle cx="20" cy="20" r="13" fill="#e8f3ff" stroke="${P}" stroke-width="2.6"/><path d="M20 12 V20 L26 23" fill="none" stroke="${P}" stroke-width="2.8" stroke-linecap="round"/>`,
    meter:`<rect x="9" y="5" width="22" height="30" rx="5" fill="#ffd23a" stroke="${P}" stroke-width="2.6"/><rect x="13" y="9" width="14" height="9" rx="2" fill="#c8f5c4" stroke="${P}" stroke-width="2"/><circle cx="20" cy="26" r="5" fill="#3a4052" stroke="${P}" stroke-width="2"/>`,
    plus:`<circle cx="20" cy="20" r="13" fill="#ff8f3a" stroke="${P}" stroke-width="2.6"/><path d="M14 20 H26 M20 14 V26" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`,
    minus:`<circle cx="20" cy="20" r="13" fill="#8a96ad" stroke="${P}" stroke-width="2.6"/><path d="M14 20 H26" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`,
    fog:`<path d="M18 11 A9 9 0 1 0 18 29 Z" fill="#ff4949" stroke="${P}" stroke-width="2.6" stroke-linejoin="round"/><path d="M22 14 H35 M22 20 H35 M22 26 H35" stroke="#ff6a6a" stroke-width="2.8" stroke-linecap="round"/><path d="M28 9 q-3 5 0 11 t0 11" fill="none" stroke="${P}" stroke-width="2.6" stroke-linecap="round"/>`,
    rev:`<path d="M10 14 H24 A8 8 0 0 1 24 30 H14" fill="none" stroke="#4c8dff" stroke-width="3.6" stroke-linecap="round"/><path d="M16 9 L8 14 L16 19 Z" fill="#4c8dff" stroke="${P}" stroke-width="2" stroke-linejoin="round"/>`,
    horn:`<circle cx="20" cy="20" r="13" fill="#ffd23a" stroke="${P}" stroke-width="2.6"/><circle cx="15.5" cy="17.5" r="2" fill="${P}"/><circle cx="24.5" cy="17.5" r="2" fill="${P}"/><path d="M14.5 23.5 q5.5 4.5 11 0" fill="none" stroke="${P}" stroke-width="2.5" stroke-linecap="round"/>`,
    sponge:`<rect x="6" y="13" width="28" height="17" rx="6" fill="#ffd95a" stroke="${P}" stroke-width="2.6"/><circle cx="13" cy="19" r="2" fill="#d99a1a"/><circle cx="21" cy="23" r="2.2" fill="#d99a1a"/><circle cx="27" cy="18" r="1.8" fill="#d99a1a"/><circle cx="14" cy="9" r="3.2" fill="#dff3ff" stroke="${P}" stroke-width="1.8"/><circle cx="24" cy="7" r="4" fill="#dff3ff" stroke="${P}" stroke-width="1.8"/>`,
    wrench:`<line x1="7" y1="20" x2="33" y2="20" stroke="${P}" stroke-width="6.5" stroke-linecap="round"/><line x1="7" y1="20" x2="33" y2="20" stroke="#dfe6f2" stroke-width="3" stroke-linecap="round"/><line x1="20" y1="7" x2="20" y2="33" stroke="${P}" stroke-width="6.5" stroke-linecap="round"/><line x1="20" y1="7" x2="20" y2="33" stroke="#dfe6f2" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="20" r="4.5" fill="#ff7a59" stroke="${P}" stroke-width="2.2"/>`,
    jack:`<path d="M8 33 H32" stroke="${P}" stroke-width="3.6" stroke-linecap="round"/><path d="M13 31 L7 20 L20 9 L33 20 L27 31 Z" fill="none" stroke="#ff5a5a" stroke-width="4.5" stroke-linejoin="round"/><path d="M13 31 L7 20 L20 9 L33 20 L27 31 Z" fill="none" stroke="${P}" stroke-width="2" stroke-linejoin="round"/><rect x="13" y="5" width="14" height="5" rx="2" fill="#3a4052" stroke="${P}" stroke-width="2"/>`,
    wheel:`<circle cx="20" cy="20" r="14" fill="#323542" stroke="${P}" stroke-width="2.6"/><circle cx="20" cy="20" r="8.5" fill="#e6ecf7" stroke="${P}" stroke-width="2.2"/><path d="M20 12 V28 M12 20 H28" stroke="${P}" stroke-width="2.2"/><circle cx="20" cy="20" r="3" fill="#ff7a59" stroke="${P}" stroke-width="1.6"/>`,
    pump:`<rect x="14" y="13" width="12" height="19" rx="3" fill="#ff7a59" stroke="${P}" stroke-width="2.6"/><path d="M10 33 H30 M11 8 H29 M20 8 V13" stroke="${P}" stroke-width="3.2" stroke-linecap="round"/><path d="M26 27 Q34 27 34 19" fill="none" stroke="${P}" stroke-width="2.6" stroke-linecap="round"/>`,
    bucket:`<path d="M10 14 H30 L27 33 H13 Z" fill="#4c8dff" stroke="${P}" stroke-width="2.6" stroke-linejoin="round"/><path d="M10 14 q10 -10 20 0" fill="none" stroke="${P}" stroke-width="2.6"/><path d="M12 18 H28" stroke="#fff" stroke-width="2.5" opacity=".7"/>`,
    stripe:`<rect x="6" y="10" width="28" height="20" rx="5" fill="#eef3fa" stroke="${P}" stroke-width="2.6"/><path d="M6 17 H34 M6 23 H34" stroke="#ff5a5a" stroke-width="3.5"/>`,
    star:`<path d="M20 6 L24 15 L34 16 L26.5 23 L28.5 33 L20 28 L11.5 33 L13.5 23 L6 16 L16 15 Z" fill="#ffd23a" stroke="${P}" stroke-width="2.5" stroke-linejoin="round"/>`,
    paw:`<ellipse cx="20" cy="25" rx="8" ry="6.5" fill="#b97b4b" stroke="${P}" stroke-width="2.4"/><circle cx="11" cy="16" r="3.4" fill="#b97b4b" stroke="${P}" stroke-width="2"/><circle cx="17" cy="11.5" r="3.4" fill="#b97b4b" stroke="${P}" stroke-width="2"/><circle cx="23" cy="11.5" r="3.4" fill="#b97b4b" stroke="${P}" stroke-width="2"/><circle cx="29" cy="16" r="3.4" fill="#b97b4b" stroke="${P}" stroke-width="2"/>`,
    flower:`${[0,72,144,216,288].map(a=>`<circle cx="${(20+Math.cos(a*Math.PI/180)*8.5).toFixed(1)}" cy="${(20+Math.sin(a*Math.PI/180)*8.5).toFixed(1)}" r="5.5" fill="#ff7fb0" stroke="${P}" stroke-width="2"/>`).join('')}<circle cx="20" cy="20" r="5" fill="#ffd23a" stroke="${P}" stroke-width="2"/>`,
    clip:`<rect x="8" y="8" width="24" height="28" rx="5" fill="#fffdf6" stroke="${P}" stroke-width="2.6"/><rect x="14" y="4" width="12" height="7" rx="3" fill="#9aa6bf" stroke="${P}" stroke-width="2.4"/><path d="M13 17 L16 20 L21 15 M13 26 L16 29 L21 24 M23 18 H28 M23 27 H28" fill="none" stroke="#35a349" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
    starFull:`<path d="M20 5 L24.5 14.5 L35 16 L27.5 23 L29.2 33.5 L20 28.5 L10.8 33.5 L12.5 23 L5 16 L15.5 14.5 Z" fill="#ffd23a" stroke="${P}" stroke-width="2.4" stroke-linejoin="round"/>`,
    starEmpty:`<path d="M20 5 L24.5 14.5 L35 16 L27.5 23 L29.2 33.5 L20 28.5 L10.8 33.5 L12.5 23 L5 16 L15.5 14.5 Z" fill="#eef2fa" stroke="#9aa6bf" stroke-width="2.4" stroke-linejoin="round"/>`
  };
  return `<svg class="${cls}" viewBox="0 0 40 40" aria-hidden="true">${m[k]||''}</svg>`;
}

/* 8 vrais voyants ISO dessinés en SVG (centrés en 0,0 — zéro emoji) */
function gaIsoVoy(k,col,noHalo){
  const halo=noHalo?'':`<circle class="vhalo" r="21" fill="${col}"/>`;
  const m={
    belt:`<circle cx="0" cy="-8" r="4.5" fill="${col}"/><path d="M-7 10 C-7 1 -3.5 -1 0 -1 C3.5 -1 7 1 7 10 Z" fill="${col}"/><line x1="-9" y1="-3" x2="9" y2="9" stroke="#121624" stroke-width="4"/><line x1="-8" y1="-2" x2="8" y2="8" stroke="#fff" stroke-width="1.8"/>`,
    batt:`<rect x="-12" y="-7" width="24" height="15" rx="2.5" fill="none" stroke="${col}" stroke-width="2.6"/><rect x="-9" y="-10" width="5" height="3" fill="${col}"/><rect x="4" y="-10" width="5" height="3" fill="${col}"/><path d="M-8 1 h5 M3 1 h5 M5.5 -1.5 v5" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/>`,
    oil:`<path d="M-13 5 H5 L13 -3 L11 -6 L3 0 H-8 V-3 H-13 L-15 1 Z" fill="${col}"/><path d="M-5 -5 H1 M-2 -5 V0" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/><path d="M14 2 q-2.2 4.5 0 6.8 q2.2 -2.3 0 -6.8z" fill="${col}"/>`,
    eng:`<path d="M-10 -5 H5 L8 -1 H12 V7 H8 L5 9 H-8 L-10 6 Z" fill="none" stroke="${col}" stroke-width="2.6" stroke-linejoin="round"/><path d="M-4 -9 H3 M-0.5 -9 V-5 M-14 -2 V6 M-14 2 H-10" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>`,
    fuelv:`<rect x="-9" y="-9" width="12" height="18" rx="2" fill="none" stroke="${col}" stroke-width="2.4"/><rect x="-6" y="-6" width="6" height="5" fill="${col}"/><path d="M3 -2 H8 V7 A2.2 2.2 0 0 1 5.8 9" fill="none" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/>`,
    blL:`<path d="M10 -4 H-1 V-9 L-12 0 L-1 9 V4 H10 Z" fill="${col}"/>`,
    blR:`<path d="M-10 -4 H1 V-9 L12 0 L1 9 V4 H-10 Z" fill="${col}"/>`,
    lightv:`<path d="M-2 -8 A8 8 0 1 0 -2 8 Z" fill="${col}"/><path d="M2 -6 L11 -3 M2 0 L12 2 M2 6 L11 8" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>`
  };
  return halo+(m[k]||'');
}

/* bruit du moteur : suit le régime (4 cylindres : une explosion tous les demi-tours par cylindre) */
const ENG={o:null,
  start(){const a=ac();if(!a||ENG.o)return;const t=a.currentTime,o1=a.createOscillator(),o2=a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain(),m=a.createGain(),l=a.createOscillator(),lg=a.createGain();
    o1.type='sawtooth';o2.type='square';f.type='lowpass';f.Q.value=2;g.gain.value=.0001;m.gain.value=1;l.type='sine';lg.gain.value=.5;
    o1.connect(f);o2.connect(f);f.connect(m).connect(g).connect(a.destination);l.connect(lg).connect(m.gain);
    o1.start();o2.start();l.start();ENG.o={o1,o2,f,g,l};ENG.set(800);g.gain.setTargetAtTime(.075,t,.08);},
  set(rpm){if(!ENG.o)return;const a=ac(),t=a.currentTime,b=rpm/30*1.6+22;ENG.o.o1.frequency.setTargetAtTime(b,t,.04);ENG.o.o2.frequency.setTargetAtTime(b/2,t,.04);ENG.o.f.frequency.setTargetAtTime(380+rpm*.22,t,.05);ENG.o.l.frequency.setTargetAtTime(rpm/30,t,.05);},
  stop(){if(!ENG.o)return;const a=ac(),{o1,o2,g,l}=ENG.o;ENG.o=null;g.gain.setTargetAtTime(.0001,a.currentTime,.12);setTimeout(()=>{try{o1.stop();o2.stop();l.stop();}catch(_){}} ,700);}
};
const gsnd={
  starter:d=>{for(let i=0;i<d*8;i++){noise(.09,.2,'bandpass',260+(i%2)*60,i*.125);tone(150,105,.1,'sawtooth',.07,i*.125);}},
  clic:()=>[0,.28,.56].forEach(d=>tone(2200,0,.025,'square',.16,d)),
  tic:on=>tone(on?1500:1100,0,.025,'square',.07),
  honk:()=>{tone(415,0,.45,'square',.09);tone(523,0,.45,'square',.08);},
  belt:()=>{tone(760,1040,.06,'triangle',.16);noise(.05,.2,'highpass',3000,.03);},
  swish:()=>noise(.35,.12,'bandpass',900),
  spark:()=>{noise(.12,.35,'highpass',3000);tone(1800,300,.12,'sawtooth',.06);},
  boum:()=>{noise(.25,.35,'lowpass',500);tone(110,50,.22,'sine',.3);},
  pump:()=>noise(.18,.12,'bandpass',1500),
  pour:()=>{for(let i=0;i<5;i++)noise(.12,.1,'bandpass',600+i*120,i*.09);}
};

const GTABS=[['start','Démarrer','key'],['moteur','Moteur','cog'],['capot','Capot','wrench'],['lum','Lumières','bulb'],['pneu','Pneu','tire'],['peinture','Peinture','palette'],['ct','Révision','clip']];
function enterGarage(){go('s-garage');CAR_();GAD();renderGaTabs();openGaTab(GA.tab);updGift();}
function renderGaTabs(){$('gaTabs').innerHTML=GTABS.map(([k,n,ic])=>`<button class="ltab ${k==='ct'?'gct':''} ${GA.tab===k?'on':''}" data-gt="${k}">${ic==='clip'?GA_IC('clip'):IC(ic)}${n}</button>`).join('');}
onTap($('gaTabs'),e=>{const b=e.target.closest('[data-gt]');if(!b)return;const t=b.dataset.gt,go_=()=>{sfx.click();GA.tab=t;renderGaTabs();openGaTab(GA.tab);};const ic=(GTABS.find(x=>x[0]===t)||[])[2];if(t!==GA.tab)nanaGuard(b,go_,{below:true,tab:true,icon:ic==='clip'?GA_IC('clip'):IC(ic)});else go_();});
function openGaTab(t){gaStop();$('gaWork').innerHTML='';({start:startTab,moteur:motorTab,capot:hoodTab,lum:lumTab,pneu:tyreTab,peinture:paintTab,ct:ctTab})[t]();}
onTap($('gaHome'),()=>nanaGuard($('gaHome'),()=>{sfx.click();gaStop();enterHub();}));
onTap($('gaWork'),e=>{if(GA.tap)GA.tap(e);});
$('gaWork').addEventListener('pointerdown',e=>{if(GA.down)GA.down(e);});
$('gaWork').addEventListener('pointermove',e=>{if(GA.move)GA.move(e);});
document.addEventListener('pointerup',e=>{if(GA.up&&S.screen==='s-garage')GA.up(e);});
document.addEventListener('pointercancel',e=>{if(GA.up&&S.screen==='s-garage')GA.up(e);});
const gaDone=(k,sticker,star)=>{const g=GAD();g.done[k]=1;saveDB();if(sticker)award(sticker);return star?firstStar('ga_'+k+AB()):false;};

/* =========================================================================
 * 1. DÉMARRER : COCKPIT ILLUSTRÉ #3b2f5c + 8 VOYANTS ISO SVG + CEINTURE À TIRER
 * ========================================================================= */
function pickScen(){const g=GAD();if(!g.done.start)return 'ok';const todo=['batt','fuel'].filter(k=>!g.done[k]);if(todo.length&&Math.random()<.75)return todo[0];return ['ok','ok','batt','fuel'][Math.floor(Math.random()*4)];}
function startTab(keep){
  if(keep)gaStop();const old=GA.s||{};
  const wxRain=typeof GS!=='undefined'&&GS.wx==='pluie';
  GA.s=keep?Object.assign(old,{busy:0,test:0,weak:0,crank:0,dragBelt:0}):{belt:0,beltT:0,dragBelt:0,brake:0,run:0,rpm:0,acc:0,red:0,temp:.1,lights:0,bl:0,wip:0,wipPh:0,honk:0,busy:0,crank:0,scen:pickScen(),rain:wxRain||Math.random()<.45,said:{}};
  const s=GA.s;s.fuel=s.scen==='fuel'?0:(s.fuel>.5?s.fuel:.75);s.beltT=s.belt?1:0;
  const P=GA_P,carCol=CAR_().col;
  const V=[['belt','#ff4949'],['batt','#ff4949'],['oil','#ff4949'],['eng','#ffb02e'],['fuelv','#ffb02e'],['blL','#3fdc6a'],['blR','#3fdc6a'],['lightv','#3fdc6a']];
  /* Gouttes positionnées sur le pare-brise avec angle polaire pour essuyage réel par les balais */
  const DROPS=Array.from({length:28},(_,i)=>({
    x:135+((i*139)%870),y:28+((i*67)%178),r:4.5+(i%3)*1.6,w:0
  }));
  s.drops=DROPS;
  const tick=(cx,cy,r,a0,a1,n)=>Array.from({length:n+1},(_,i)=>{const a=(a0+(a1-a0)*i/n)*Math.PI/180;return `<line x1="${(cx+Math.cos(a)*(r-11)).toFixed(1)}" y1="${(cy+Math.sin(a)*(r-11)).toFixed(1)}" x2="${(cx+Math.cos(a)*r).toFixed(1)}" y2="${(cy+Math.sin(a)*r).toFixed(1)}" stroke="#dce4f5" stroke-width="${i%2?2.2:3.2}" stroke-linecap="round"/>`;}).join('');
  const num=(cx,cy,r)=>Array.from({length:9},(_,i)=>{const a=(135+i*270/8)*Math.PI/180;return `<text x="${(cx+Math.cos(a)*(r-27)).toFixed(1)}" y="${(cy+Math.sin(a)*(r-27)+6).toFixed(1)}" text-anchor="middle" font-size="18" font-weight="900" fill="${i>=6?'#ff6b6b':'#f2f5fc'}">${i}</text>`;}).join('');
  const redArc=(()=>{const a0=(135+6*270/8)*Math.PI/180,a1=(135+270)*Math.PI/180,r=84,cx=570,cy=324;return `<path d="M${(cx+Math.cos(a0)*r).toFixed(1)} ${(cy+Math.sin(a0)*r).toFixed(1)} A${r} ${r} 0 0 1 ${(cx+Math.cos(a1)*r).toFixed(1)} ${(cy+Math.sin(a1)*r).toFixed(1)}" stroke="#ff4949" stroke-width="9" stroke-linecap="round" fill="none"/>`;})();
  /* Géométrie de la ceinture diagonale (couloir libre x=206..268 entre boutons gauche et cadran essence) */
  const BX0=230,BY0=248,BX1=264,BY1=556;
  const beltPos=t=>({x:BX0+(BX1-BX0)*t,y:BY0+(BY1-BY0)*t});
  const bp=beltPos(s.beltT);

  $('gaWork').innerHTML=`<svg viewBox="0 0 1140 622" class="cock" id="gaCock">
  <defs>
    <linearGradient id="gaSky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.rain?'#8ea8c7':'#8ecbff'}"/><stop offset="1" stop-color="${s.rain?'#cfdce8':'#e6f5ff'}"/></linearGradient>
    <linearGradient id="gaDash2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#525a75"/><stop offset=".35" stop-color="#3a4057"/><stop offset="1" stop-color="#222638"/></linearGradient>
    <radialGradient id="gaDial2" cx=".5" cy=".38" r=".72"><stop offset="0" stop-color="#2e354d"/><stop offset="1" stop-color="#141826"/></radialGradient>
  </defs>
  <!-- Pare-brise : vraie cour + maison de Kicuit au loin -->
  <rect x="0" y="0" width="1140" height="256" fill="url(#gaSky2)"/>
  <g fill="#fff" opacity="${s.rain?.5:.92}"><ellipse cx="220" cy="54" rx="52" ry="20"/><ellipse cx="262" cy="48" rx="34" ry="18"/><ellipse cx="670" cy="44" rx="46" ry="17"/><ellipse cx="708" cy="50" rx="32" ry="14"/></g>
  <!-- Collines & route -->
  <path d="M0 162 Q280 128 570 156 Q860 132 1140 154 V256 H0 Z" fill="#92d166" stroke="${P}" stroke-width="3.5"/>
  <path d="M518 152 H622 L850 256 H290 Z" fill="#888e9e" stroke="${P}" stroke-width="3"/>
  <path d="M565 162 h10 l9 28 h-28z M559 204 h22 l14 40 h-50z" fill="#fff" opacity=".82"/>
  <!-- Petite maison de Kicuit & arbres -->
  <g transform="translate(150 96)"><rect x="26" y="44" width="14" height="36" rx="4" fill="#8a5a36" stroke="${P}" stroke-width="3"/><circle cx="33" cy="28" r="34" fill="#58b84c" stroke="${P}" stroke-width="3.2"/><circle cx="14" cy="36" r="22" fill="#6dc95e" stroke="${P}" stroke-width="3"/></g>
  <g transform="translate(656 72)"><rect x="0" y="34" width="96" height="58" rx="6" fill="#fff4dc" stroke="${P}" stroke-width="3.5"/><path d="M-10 38 L48 0 L106 38 Z" fill="#e86a52" stroke="${P}" stroke-width="3.5" stroke-linejoin="round"/><rect x="37" y="58" width="22" height="34" rx="4" fill="#c98d5a" stroke="${P}" stroke-width="2.8"/><circle cx="48" cy="22" r="9" fill="#bfe6ff" stroke="${P}" stroke-width="2.5"/></g>
  <g transform="translate(944 82)"><rect x="28" y="46" width="14" height="40" rx="4" fill="#8a5a36" stroke="${P}" stroke-width="3"/><circle cx="35" cy="28" r="38" fill="#4fae55" stroke="${P}" stroke-width="3.2"/></g>
  <g id="gaWj" class="gawj">${nestSVG(wanjiSVG(),808,92,122,126)}</g>
  <!-- Capot de ta propre voiture vu depuis l'habitacle -->
  <path d="M180 248 Q570 184 960 248 Z" fill="${carCol}" stroke="${P}" stroke-width="4.5"/>
  <path d="M270 236 Q570 198 870 236" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".28"/>
  <!-- Faisceau de phares -->
  <g id="gaBeams" opacity="0"><path d="M280 248 L510 156 h120 L860 248z" fill="#fff6a8" opacity=".52"/></g>
  <!-- Gouttes de pluie réelles essuyées par les balais -->
  <g id="gaRain" style="display:${s.rain?'':'none'}">${DROPS.map((d,i)=>`<path id="gd_${i}" d="M${d.x} ${d.y} q${-d.r} ${d.r*2.2} 0 ${d.r*3.1} q${d.r} ${-d.r*.9} 0 ${-d.r*3.1}z" fill="#64b8ff" stroke="${P}" stroke-width="2" opacity=".82"/>`).join('')}</g>
  <!-- Essuie-glaces articulés (balai en caoutchouc parallèle au bras) -->
  <g id="gaWipL" transform="translate(410 244) rotate(-76)"><line x1="0" y1="0" x2="0" y2="-166" stroke="${P}" stroke-width="5.5" stroke-linecap="round"/><rect x="-4.5" y="-176" width="9" height="106" rx="4" fill="#1e2230" stroke="${P}" stroke-width="2"/><circle cx="0" cy="0" r="6" fill="#2b3042" stroke="${P}" stroke-width="2.5"/></g>
  <g id="gaWipR" transform="translate(756 244) rotate(-76)"><line x1="0" y1="0" x2="0" y2="-166" stroke="${P}" stroke-width="5.5" stroke-linecap="round"/><rect x="-4.5" y="-176" width="9" height="106" rx="4" fill="#1e2230" stroke="${P}" stroke-width="2"/><circle cx="0" cy="0" r="6" fill="#2b3042" stroke="${P}" stroke-width="2.5"/></g>

  <!-- TABLEAU DE BORD (vibre doucement au démarrage) -->
  <g id="gaDashG">
    <path d="M0 236 Q570 194 1140 236 V622 H0 Z" fill="url(#gaDash2)" stroke="${P}" stroke-width="5"/>
    <path d="M16 246 Q570 206 1124 246" fill="none" stroke="#fff" stroke-width="3.5" opacity=".18"/>
    <!-- Combiné central -->
    <rect x="284" y="216" width="572" height="270" rx="34" fill="#1d2236" stroke="${P}" stroke-width="4.5"/>
    <!-- Compte-tours central -->
    <circle cx="570" cy="324" r="96" fill="url(#gaDial2)" stroke="#7c88a8" stroke-width="5"/>${tick(570,324,88,135,405,16)}${redArc}${num(570,324,96)}
    <text x="570" y="382" text-anchor="middle" font-size="12" font-weight="800" fill="#b4c0dc">tr/min × 1000</text>
    <text x="570" y="403" text-anchor="middle" font-size="17" font-weight="900" fill="#ffd28a" id="gaRpmT">0</text>
    <g id="gaNeedle" transform="rotate(-135 570 324)"><line x1="570" y1="334" x2="570" y2="244" stroke="#ff6a3c" stroke-width="6.5" stroke-linecap="round"/><circle cx="570" cy="324" r="12" fill="#e8edf5" stroke="${P}" stroke-width="3"/></g>
    <!-- Cadran Carburant (avec pompe SVG) -->
    <circle cx="366" cy="336" r="62" fill="url(#gaDial2)" stroke="#7c88a8" stroke-width="4.5"/>
    <path d="M326 352 A44 44 0 0 1 406 352" fill="none" stroke="#4dc46a" stroke-width="6" stroke-linecap="round"/>
    <path d="M326 352 A44 44 0 0 1 338 320" fill="none" stroke="#ff4949" stroke-width="6.5" stroke-linecap="round"/>
    <g transform="translate(366 306) scale(.85)">${gaIsoVoy('fuelv','#ffd25a',true)}</g>
    <text x="326" y="372" font-size="16" font-weight="900" fill="#ff7a7a">E</text><text x="396" y="372" font-size="16" font-weight="900" fill="#7be888">F</text>
    <g id="gaFuelN" transform="rotate(0 366 350)"><line x1="366" y1="350" x2="366" y2="298" stroke="#ff7a3c" stroke-width="5.5" stroke-linecap="round"/><circle cx="366" cy="350" r="8" fill="#e8edf5" stroke="${P}" stroke-width="2.5"/></g>
    <!-- Cadran Température (avec thermomètre SVG) -->
    <circle cx="774" cy="336" r="62" fill="url(#gaDial2)" stroke="#7c88a8" stroke-width="4.5"/>
    <path d="M734 352 A44 44 0 0 1 814 352" fill="none" stroke="#6ec8ff" stroke-width="6" stroke-linecap="round"/>
    <path d="M802 320 A44 44 0 0 1 814 352" fill="none" stroke="#ff4949" stroke-width="6.5" stroke-linecap="round"/>
    <g transform="translate(774 306)"><rect x="-3" y="-11" width="6" height="14" rx="3" fill="#fff"/><circle cx="0" cy="6" r="5" fill="#ff5a5a"/><rect x="-1.6" y="-5" width="3.2" height="10" fill="#ff5a5a"/></g>
    <text x="734" y="372" font-size="16" font-weight="900" fill="#6ec8ff">C</text><text x="802" y="372" font-size="16" font-weight="900" fill="#ff7a7a">H</text>
    <g id="gaTempN" transform="rotate(-60 774 350)"><line x1="774" y1="350" x2="774" y2="298" stroke="#ff7a3c" stroke-width="5.5" stroke-linecap="round"/><circle cx="774" cy="350" r="8" fill="#e8edf5" stroke="${P}" stroke-width="2.5"/></g>
    <!-- BARRE DES 8 VOYANTS ISO SVG -->
    <rect x="330" y="428" width="480" height="46" rx="14" fill="#121624" stroke="#3c4460" stroke-width="2.5"/>
    <g id="gaVoy">${V.map(([k,c],i)=>`<g class="voy" id="v_${k}" transform="translate(${366+i*58} 451)">${gaIsoVoy(k,c)}</g>`).join('')}</g>
    <!-- Volant illustré avec blason Kicuit cliquable (klaxon) -->
    <circle cx="570" cy="662" r="168" fill="none" stroke="${P}" stroke-width="44"/>
    <circle cx="570" cy="662" r="168" fill="none" stroke="#30364a" stroke-width="28"/>
    <circle cx="570" cy="662" r="168" fill="none" stroke="#545d78" stroke-width="4" opacity=".6"/>
    <path d="M412 622 H502 M638 622 H728" stroke="${P}" stroke-width="34" stroke-linecap="round"/>
    <path d="M416 622 H500 M640 622 H724" stroke="#30364a" stroke-width="20" stroke-linecap="round"/>
    <g data-g="klax" class="klax">
      <circle cx="570" cy="612" r="68" fill="#3a4057" stroke="${P}" stroke-width="5"/>
      <circle cx="570" cy="586" r="28" fill="#ffd23a" stroke="${P}" stroke-width="3.8"/>
      <circle cx="561" cy="581" r="3.4" fill="${P}"/><circle cx="579" cy="581" r="3.4" fill="${P}"/>
      <path d="M560 593 q10 8 20 0" fill="none" stroke="${P}" stroke-width="3.2" stroke-linecap="round"/>
      <text x="570" y="615" text-anchor="middle" font-size="11" font-weight="900" fill="#dfe6f2">KLAXON</text>
    </g>
  </g>

  <!-- CEINTURE DIAGONALE À TIRER JUSQU'AU CLIC (couloir x=206..268, 0 recouvrement) -->
  <line id="gaBeltGuide" x1="${BX0}" y1="${BY0}" x2="${BX1}" y2="${BY1}" stroke="#ffd23a" stroke-width="5" stroke-dasharray="10 9" stroke-linecap="round" opacity="${s.belt?0:.85}"/>
  <g id="gaBeltBuckle" data-g="belt" style="cursor:pointer" transform="translate(${BX1} ${BY1})">
    <rect x="-24" y="-20" width="48" height="44" rx="10" fill="${s.belt?'#4dc46a':'#e83b3b'}" stroke="${P}" stroke-width="4"/>
    <rect x="-13" y="-11" width="26" height="11" rx="3" fill="#fff" opacity=".88"/>
    <circle cx="0" cy="0" r="34" fill="transparent"/>
  </g>
  <line id="gaBeltOut" x1="204" y1="0" x2="${bp.x}" y2="${bp.y}" stroke="${P}" stroke-width="24" stroke-linecap="round" pointer-events="none"/>
  <line id="gaBeltIn" x1="204" y1="0" x2="${bp.x}" y2="${bp.y}" stroke="#525a75" stroke-width="14" stroke-linecap="round" pointer-events="none"/>
  <g id="gaBeltGrip" style="cursor:grab" transform="translate(${bp.x} ${bp.y}) rotate(12)">
    <rect x="-22" y="-15" width="44" height="30" rx="7" fill="#e6ecf7" stroke="${P}" stroke-width="4"/>
    <rect x="-10" y="-6" width="20" height="12" rx="3" fill="#4e556e"/>
    <circle cx="0" cy="0" r="38" fill="transparent"/>
  </g>
  </svg>
  <div class="gctl" style="left:18px;top:262px">
    <button class="gbtn big" data-g="belt" id="gBelt">${GA_IC('belt')}<span>Ceinture</span></button>
    <button class="gbtn" data-g="lights" id="gLights">${GA_IC('lights')}<span>Phares</span></button>
    <button class="gbtn" data-g="wip" id="gWipB">${GA_IC('wip')}<span>Essuie-glaces</span></button>
  </div>
  <div class="gblink"><button class="gbtn sq" data-g="bl-1" id="gBlL" aria-label="Clignotant gauche">${GA_IC('blL')}</button><button class="gbtn sq" data-g="bl1" id="gBlR" aria-label="Clignotant droit">${GA_IC('blR')}</button></div>
  <div class="gpedals"><button class="pedal brake" data-g="brake" id="gBrake"><span>Frein</span></button><button class="pedal acc" id="gAcc"><span>${T('Vroum','Accél.')}</span></button></div>
  <div class="gctl" style="right:18px;top:258px;width:186px">
    <button class="gstart" data-g="start" id="gStart"><b>START</b><small>STOP</small></button>
    <button class="gbtn" data-g="bl2" id="gWarn">${GA_IC('warn')}<span>Warning</span></button>
  </div>
  <div class="gact hidden" id="gAct"></div>`;

  const syncBelt=()=>{
    const p=beltPos(s.beltT);
    const o=$('gaBeltOut'),i=$('gaBeltIn'),g=$('gaBeltGrip'),gd=$('gaBeltGuide'),bk=$('gaBeltBuckle');
    if(o){o.setAttribute('x2',p.x.toFixed(1));o.setAttribute('y2',p.y.toFixed(1));}
    if(i){i.setAttribute('x2',p.x.toFixed(1));i.setAttribute('y2',p.y.toFixed(1));}
    if(g)g.setAttribute('transform',`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${s.belt?0:12})`);
    if(gd)gd.setAttribute('opacity',s.belt?0:.85);
    if(bk){const r=bk.querySelector('rect');if(r)r.setAttribute('fill',s.belt?'#4dc46a':'#e83b3b');}
  };
  s.syncBelt=syncBelt;
  updCock();
  GA.tap=startTap;
  GA.down=e=>{
    if(e.target.closest('#gAcc')){s.acc=1;$('gAcc').classList.add('on');if(!s.run&&!s.busy){say(T('Le moteur est éteint ! Appuie sur START.','Moteur éteint : la pédale ne fait rien.'));}return;}
    if(e.target.closest('#gStart')){$('gStart').classList.add('press');return;}
    if(e.target.closest('#gaBeltGrip')){
      if(s.belt){s.belt=0;s.beltT=0;gsnd.belt();syncBelt();updCock();if(s.run)say(T('Remets ta ceinture !','La ceinture se met avant de démarrer et reste attachée.'));return;}
      s.dragBelt=1;s.beltMoved=0;
      const g=$('gaBeltGrip');try{g.setPointerCapture(e.pointerId);}catch(_){}
    }
  };
  GA.move=e=>{
    if(!s.dragBelt)return;
    const svg=$('gaCock');if(!svg)return;
    const pt=svgPt(svg,e);
    const dx=BX1-BX0,dy=BY1-BY0;
    const t=Math.max(0,Math.min(1,((pt.x-BX0)*dx+(pt.y-BY0)*dy)/(dx*dx+dy*dy)));
    if(t>.06)s.beltMoved=1;
    s.beltT=t;syncBelt();
    if(t>=.8){
      s.dragBelt=0;s.belt=1;s.beltT=1;gsnd.belt();syncBelt();updCock();
      if(isA()&&!s.run){say('Clic ! Maintenant, le pied sur le frein : la grande pédale.');gNudge('#gBrake');}
      else if(!isA()&&!s.said.belt){s.said.belt=1;say('Clic ! La ceinture te retient si la voiture freine d\'un coup.');}
    }
  };
  GA.up=()=>{
    s.acc=0;const a=$('gAcc');if(a)a.classList.remove('on');
    const st=$('gStart');if(st)st.classList.remove('press');
    if(s.dragBelt){
      s.dragBelt=0;
      if(!s.beltMoved){/* simple tap sur la boucle → attache pour Nana */
        s.belt=1;s.beltT=1;gsnd.belt();syncBelt();updCock();
        if(isA()&&!s.run){say('Clic ! Maintenant, le pied sur le frein : la grande pédale.');gNudge('#gBrake');}
        else if(!isA()&&!s.said.belt){s.said.belt=1;say('Clic ! La ceinture te retient si la voiture freine d\'un coup.');}
      }else if(!s.belt){s.beltT=0;syncBelt();}
    }
  };

  let last=performance.now(),bt=0,swTick=0;
  gaEvery(()=>{const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;
    if(s.run){
      if(s.acc&&s.rpm>=5950){s.rpm=6000+Math.random()*450;s.red+=dt;if(Math.random()<.5)noise(.05,.18,'bandpass',300);
        if(s.red>1.3&&!s.said.red){s.said.red=1;award('g_rupteur');say(T('Houla ! Trop fort, le moteur crie ! On lâche la pédale.','Zone rouge : le rupteur coupe l\'essence par moments pour que le moteur ne tourne pas trop vite et ne casse pas.'),T(undefined,'Zone rouge !'));}}
      else if(s.acc){s.rpm=Math.min(6400,s.rpm+3200*dt);}
      else{s.rpm+=(800-s.rpm)*Math.min(1,dt*3.5);s.red=0;}
      s.temp=Math.min(.5,s.temp+dt*.04);
      if(s.acc&&!s.said.acc&&s.rpm>3000){s.said.acc=1;if(!isA())say('La voiture n\'avance pas : on est au point mort, le moteur n\'est pas relié aux roues. On fait juste monter le régime.');}
    }else if(!s.busy)s.rpm=Math.max(0,s.rpm-4000*dt);
    ENG.set(s.rpm);
    const nd=$('gaNeedle');if(nd)nd.setAttribute('transform',`rotate(${(-135+Math.min(8000,s.rpm)/8000*270).toFixed(1)} 570 324)`);
    const rt=$('gaRpmT');if(rt)rt.textContent=Math.round(s.rpm/10)*10;
    const tn=$('gaTempN');if(tn)tn.setAttribute('transform',`rotate(${(-60+s.temp*120).toFixed(1)} 774 350)`);
    /* Essuie-glaces fluides + effacement réel des gouttes sur la trajectoire (0 innerHTML) */
    const wl=$('gaWipL'),wr=$('gaWipR');
    if(s.wip){
      s.wipPh=(s.wipPh||0)+dt*4.4;
      const ang=-76+(1-Math.cos(s.wipPh))*64;
      if(wl)wl.setAttribute('transform',`translate(410 244) rotate(${ang.toFixed(1)})`);
      if(wr)wr.setAttribute('transform',`translate(756 244) rotate(${ang.toFixed(1)})`);
      swTick+=dt;if(swTick>1.4){swTick=0;gsnd.swish();}
      if(s.rain&&s.drops){
        const sweepRad=(ang-90)*Math.PI/180;
        const bxL=410+Math.cos(sweepRad)*150,bxR=756+Math.cos(sweepRad)*150;
        s.drops.forEach((d,i)=>{
          if(d.w)return;
          const hitL=Math.hypot(d.x-410,d.y-244)<188&&Math.abs(d.x-bxL)<55;
          const hitR=Math.hypot(d.x-756,d.y-244)<188&&Math.abs(d.x-bxR)<55;
          if(hitL||hitR){d.w=1;const el=$('gd_'+i);if(el)el.setAttribute('opacity','0');}
        });
      }
    }else if(s.wipPh){
      s.wipPh=0;
      if(wl)wl.setAttribute('transform','translate(410 244) rotate(-76)');
      if(wr)wr.setAttribute('transform','translate(756 244) rotate(-76)');
    }
    bt+=dt;if(s.bl&&bt>.36){bt=0;s.blOn=!s.blOn;gsnd.tic(s.blOn);updBlink();}
  },50);
  if(!keep)say(T('Démarre la voiture ! Tire la ceinture jusqu\'au clic rouge.','Démarrer : tire la ceinture en diagonale, pied sur le frein, puis START. Observe les voyants ISO.'));
  if(isA()&&!s.belt)gNudge('#gaBeltGrip');
}
function updBlink(){const s=GA.s,l=s.bl===-1||s.bl===2,r=s.bl===1||s.bl===2;
  ['v_blL','v_blR'].forEach((id,i)=>{const on=!!(s.blOn&&(i?r:l));const v=$(id);if(v)v.classList.toggle('on',on);});}
function updCock(){
  const s=GA.s;if(!$('gaCock'))return;
  const vo=(k,on)=>{const v=$('v_'+k);if(v)v.classList.toggle('on',!!on);};
  const t=s.test;vo('belt',t||!s.belt);vo('batt',t||s.weak||(!s.run&&!s.busy));vo('oil',t||(!s.run&&!s.busy));vo('eng',t||(!s.run&&!s.busy));vo('fuelv',t||s.fuel<.1);vo('lightv',t||s.lights);
  if(t){vo('blL',1);vo('blR',1);}else updBlink();
  $('v_batt').classList.toggle('weak',!!s.weak&&!t);
  $('gaFuelN').setAttribute('transform',`rotate(${-50+s.fuel*100} 366 350)`);
  $('gBelt').classList.toggle('on',!!s.belt);$('gLights').classList.toggle('on',!!s.lights);$('gWipB').classList.toggle('on',!!s.wip);
  $('gBlL').classList.toggle('on',s.bl===-1);$('gBlR').classList.toggle('on',s.bl===1);$('gWarn').classList.toggle('on',s.bl===2);
  $('gBrake').classList.toggle('on',!!s.brake);$('gStart').classList.toggle('run',!!s.run);
  $('gaBeams').setAttribute('opacity',s.lights?1:0);
  const dg=$('gaDashG');if(dg)dg.classList.toggle('dash-shake',!!s.crank);
  if(s.syncBelt)s.syncBelt();
}
function startTap(e){
  const s=GA.s,A=isA(),b=e.target.closest('[data-g]');if(!b)return;const k=b.dataset.g;
  if(k==='act'){return openRescue(s.scen);}
  if(k==='belt'){s.belt=!s.belt;s.beltT=s.belt?1:0;gsnd.belt();updCock();
    if(s.belt&&A&&!s.run){say('Clic ! Maintenant, le pied sur le frein : la grande pédale.');gNudge('#gBrake');}
    else if(s.belt&&!A&&!s.said.belt){s.said.belt=1;say('Clic ! La ceinture te retient si la voiture freine d\'un coup.');}
    if(!s.belt&&s.run)say(T('Remets ta ceinture !','La ceinture se met avant de démarrer et reste attachée.'));return;}
  if(k==='brake'){s.brake=!s.brake;sfx.click();updCock();
    if(s.brake&&A&&!s.run&&s.belt){say('Bravo ! Appuie sur le bouton START !');gNudge('#gStart');}return;}
  if(k==='start')return startPress();
  if(k==='lights'){s.lights=!s.lights;sfx.click();updCock();if(s.lights)say(T('Les phares s\'allument !','Phares allumés : ils éclairent la route et te rendent visible.'));return;}
  if(k==='wip'){s.wip=!s.wip;gsnd.swish();updCock();if(s.wip&&s.rain)say(T('Tchic tchac, on voit bien !','Les essuie-glaces chassent l\'eau du pare-brise.'));return;}
  if(k.startsWith('bl')){const v=+k.slice(2);s.bl=s.bl===v?0:v;s.blOn=true;sfx.click();updCock();
    if(s.bl&&!s.said['bl'+v]){s.said['bl'+v]=1;say(v===2?T('Le warning : tout clignote ! C\'est pour dire « attention, je suis en panne ».','Warning : les 4 clignotants ensemble, pour signaler un danger ou une panne.'):T(v<0?'Le clignotant gauche : je vais à gauche !':'Le clignotant droit : je vais à droite !','Clignotant '+(v<0?'gauche':'droit')+' : il prévient les autres avant de tourner. Le tic-tac t\'aide à savoir qu\'il est allumé.'));}return;}
  if(k==='klax'){s.honk++;gsnd.honk();const w=$('gaWj');if(w){w.classList.remove('jump');void w.getBoundingClientRect();w.classList.add('jump');}
    if(s.honk===2)gaLater(()=>sfx.bark(),350);
    if(s.honk===3)say(T('Pouet ! Le klaxon, c\'est pour prévenir d\'un danger.','Le klaxon sert à prévenir d\'un danger, pas à saluer !'));
    if(s.honk===10)award('g_klaxon');return;}
}
function startPress(){
  const s=GA.s,A=isA();if(s.busy)return;
  if(s.run){s.run=0;s.crank=0;ENG.stop();sfx.click();updCock();say(T('Moteur éteint.','Moteur coupé.'));return;}
  if(!s.belt){gNudge('#gaBeltGrip');sfx.alert();say(T('D\'abord, attache ta ceinture !','Ceinture d\'abord : c\'est la règle numéro 1.'),T(undefined,false));return;}
  if(!s.brake){gNudge('#gBrake');say(T('Mets ton pied sur le frein : la grande pédale !','Pied sur le frein : une voiture à bouton START ne démarre que si on freine.'),T(undefined,false));return;}
  gNudge(null);s.busy=1;s.test=1;updCock();sfx.click();
  if(!A&&!s.said.test){s.said.test=1;say('Au contact, tous les voyants ISO s\'allument une seconde : la voiture vérifie que chaque lampe marche.');}
  gaLater(()=>{s.test=0;updCock();crank();},1100);
}
function crank(){
  const s=GA.s;
  if(s.scen==='batt'){gsnd.clic();s.weak=1;updCock();
    gaLater(()=>{s.busy=0;sfx.whine();say(T('Clic clic… La batterie est vide ! On va la recharger avec des câbles.','Clic-clic et voyants faibles : la batterie est à plat, elle n\'a plus assez d\'électricité pour faire tourner le démarreur.'),T(undefined,'Batterie à plat !'));showAct('batt',T('Brancher les câbles','Câbles de démarrage'));},900);return;}
  if(s.scen==='fuel'){s.crank=1;updCock();gsnd.starter(2.2);s.rpm=250;
    gaLater(()=>{s.busy=0;s.crank=0;s.rpm=0;updCock();sfx.whine();say(T('Le moteur tousse… Il n\'y a plus d\'essence ! Regarde la jauge.','Le démarreur tourne mais le moteur ne part pas : la jauge est à zéro. Sans essence, pas d\'explosion dans les cylindres.'),T(undefined,'Plus d\'essence !'));showAct('fuel',T('Faire le plein','Aller à la pompe'));},2300);return;}
  s.crank=1;updCock();gsnd.starter(1.1);s.rpm=250;
  gaLater(()=>{s.busy=0;s.crank=0;s.run=1;s.rpm=1500;ENG.start();sfx.pop();updCock();
    let extra='';const from=s.from;s.from=null;
    if(from==='batt'){gaDone('batt','g_batterie');if(firstStar('ga_batt'+AB()))extra=T(' Une étoile !',' +1 étoile.');}
    if(from==='fuel'){gaDone('fuel','g_plein');if(firstStar('ga_fuel'+AB()))extra=T(' Une étoile !',' +1 étoile.');}
    const st=gaDone('start','g_demarre',true);if(st)extra=T(' Une étoile !',' +1 étoile.');
    say(from==='batt'?T('Vroum ! Grâce aux câbles, ça démarre !'+extra,'Démarré grâce à la batterie de secours !'+extra+' Maintenant, l\'alternateur, entraîné par le moteur, recharge la batterie.')
      :from==='fuel'?T('Vroum ! Avec de l\'essence, ça marche !'+extra,'Ça démarre : l\'essence arrive aux cylindres.'+extra)
      :T('Vroum ! Le moteur tourne !'+extra+' Appuie sur la petite pédale pour le faire chanter.','Moteur démarré !'+extra+' La batterie a fait tourner le démarreur, qui a lancé le moteur ; maintenant il tourne tout seul, au ralenti vers 800 tours par minute.'),T(undefined,'Vroum !'));
    if(isA())gNudge('#gAcc');
    if(s.rain&&!s.wip)gaLater(()=>{if(GA.s===s&&!s.wip){say(T('Il pleut ! Touche les essuie-glaces.','Il pleut : pense aux essuie-glaces.'));if(isA())gNudge('#gWipB');}},6000);
  },1200);
}
function showAct(ic,txt){const a=$('gAct');a.innerHTML=`<button class="btn b-orange cnudge" data-g="act">${GA_IC(ic)}<span>${txt}</span></button>`;a.classList.remove('hidden');}

/* câbles de démarrage et plein d'essence (style #3b2f5c, zéro emoji) */
function openRescue(kind){gaStop();if(kind==='batt')cablesScene();else fuelScene();}
const CLAMPS=[{k:'r1',c:'#e2263e',to:'A+',n:'rouge',x:['Pince rouge sur le + de la batterie vide.','1re pince rouge : sur le + de la batterie à plat.']},{k:'r2',c:'#e2263e',to:'B+',n:'rouge',x:['L\'autre pince rouge sur le + de la voiture de Kicuit.','2e pince rouge : sur le + de la bonne batterie.']},{k:'n1',c:'#2b2350',to:'B-',n:'noire',x:['Pince noire sur le − de la voiture de Kicuit.','1re pince noire : sur le − de la bonne batterie.']},{k:'n2',c:'#2b2350',to:'M',n:'noire',x:['Et la dernière sur le métal du moteur.','Dernière pince noire : sur une partie en métal du moteur en panne (la masse), loin de la batterie.']}];
function cablesScene(){
  const A=isA(),P=GA_P,C={i:0,done:[]};GA.c=C;
  const bat=(x,y,lab,id)=>`<g><rect x="${x}" y="${y}" width="208" height="134" rx="16" fill="#2f3447" stroke="${P}" stroke-width="5"/><rect x="${x+4}" y="${y+4}" width="200" height="34" rx="12" fill="#474f6b"/><text x="${x+104}" y="${y+92}" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">${lab}</text>
    <g data-t="${id}+" class="term2"><rect x="${x+28}" y="${y-24}" width="44" height="32" rx="7" fill="#e2263e" stroke="${P}" stroke-width="3.5"/><text x="${x+50}" y="${y}" text-anchor="middle" font-size="26" font-weight="900" fill="#fff">+</text><circle cx="${x+50}" cy="${y-8}" r="48" fill="transparent"/></g>
    <g data-t="${id}-" class="term2"><rect x="${x+136}" y="${y-24}" width="44" height="32" rx="7" fill="#2b2350" stroke="${P}" stroke-width="3.5"/><text x="${x+158}" y="${y}" text-anchor="middle" font-size="26" font-weight="900" fill="#fff">−</text><circle cx="${x+158}" cy="${y-8}" r="48" fill="transparent"/></g></g>`;
  $('gaWork').innerHTML=`<svg viewBox="0 0 1140 622" class="cock" id="gaCab"><rect width="1140" height="622" fill="#eef3fa"/>
    <rect x="36" y="114" width="490" height="424" rx="38" fill="${CAR_().col}" opacity=".26" stroke="${P}" stroke-width="4"/><text x="281" y="156" text-anchor="middle" font-size="25" font-weight="900" fill="${P}">${T('Ta voiture','Ta voiture (batterie à plat)')}</text>
    <rect x="614" y="114" width="490" height="424" rx="38" fill="#ffb35a" opacity=".28" stroke="${P}" stroke-width="4"/><text x="859" y="156" text-anchor="middle" font-size="25" font-weight="900" fill="${P}">${T('La voiture de Kicuit','Voiture de Kicuit (batterie pleine)')}</text>
    ${bat(106,272,T('vide','12 V · vide'),'A')}${bat(756,272,'12 V · OK','B')}
    <g data-t="M" class="term2"><rect x="358" y="436" width="132" height="82" rx="16" fill="#bcc7db" stroke="${P}" stroke-width="4"/><circle cx="424" cy="466" r="14" fill="#e6ecf7" stroke="${P}" stroke-width="3"/><text x="424" y="507" text-anchor="middle" font-size="16" font-weight="900" fill="${P}">${T('moteur','masse (métal)')}</text><circle cx="424" cy="476" r="56" fill="transparent"/></g>
    <g id="gaCbl"></g><g id="gaSpk"></g></svg>
    <div class="gtray" id="gaTray"></div>`;
  const P0={'A+':[156,262],'A-':[264,262],'B+':[806,262],'B-':[914,262],'M':[424,466]};
  const draw=()=>{const cl=C.done.map(d=>{const [x,y]=P0[d.to],col=CLAMPS.find(c=>c.k===d.k).c;return `<path d="M${d.k[0]==='r'?558:582} 70 Q${(x+570)/2} ${y-160} ${x} ${y}" stroke="${P}" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M${d.k[0]==='r'?558:582} 70 Q${(x+570)/2} ${y-160} ${x} ${y}" stroke="${col}" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="16" fill="${col}" stroke="#fff" stroke-width="4"/>`;}).join('');
    $('gaCbl').innerHTML=`<rect x="526" y="40" width="88" height="40" rx="12" fill="#5d6c8c" stroke="${P}" stroke-width="3.5"/>`+cl;
    const cur=CLAMPS[C.i];document.querySelectorAll('#gaCab .term2').forEach(t=>t.classList.toggle('glow',A&&cur&&t.dataset.t===cur.to));
    $('gaTray').innerHTML=cur?`<span class="clamp" style="--cc:${cur.c}"></span><b>${T(cur.x[0],cur.x[1])}</b>`:'';};
  draw();say(T(CLAMPS[0].x[0]+' Touche le rond qui brille.','Câbles de démarrage : branche les 4 pinces dans le bon ordre. '+CLAMPS[0].x[1]));
  GA.tap=e=>{const t=e.target.closest('[data-t]');if(!t)return;const cur=CLAMPS[C.i];if(!cur)return;const id=t.dataset.t;
    if(id===cur.to||(cur.k==='n2'&&id==='A-')){C.done.push({k:cur.k,to:id==='A-'?'A-':cur.to});sfx.stick();C.i++;draw();
      if(cur.k==='n2'&&id==='A-'&&!isA())say('Ça marche aussi, mais les garagistes préfèrent le métal du moteur : une étincelle près de la batterie peut être dangereuse.',false);
      if(C.i>=4){burst($('gaWork'),['✨','⭐'],8,200);sfx.ding();
        say(T('Tout est branché ! L\'électricité passe. Retourne démarrer !','Circuit fermé : la bonne batterie envoie son courant. Retourne au volant et appuie sur START.'));
        gaLater(()=>{const s=GA.s;s.scen='ok';s.weak=0;s.from='batt';startTab(true);gNudge('#gStart');},2600);}
      else say(T(CLAMPS[C.i].x[0],CLAMPS[C.i].x[1]),T(undefined,false));return;}
    if(isA()){sfx.click();say(T('Pas ici : touche le rond qui brille.',''));return;}
    sfx.alert();$('gaSpk').innerHTML=(()=>{const [x,y]=P0[id];return `<path d="M${x} ${y-56} L${x-16} ${y-32} H${x-3} L${x-10} ${y-8} L${x+18} ${y-38} H${x+4} Z" fill="#ffd23a" stroke="${P}" stroke-width="3.5" stroke-linejoin="round"/>`;})();gaLater(()=>{const k=$('gaSpk');if(k)k.innerHTML='';},700);
    say(cur.n==='rouge'?(id.endsWith('-')||id==='M'?'Étincelles ! La pince rouge va toujours sur le + : inverser le + et le − peut abîmer l\'électronique.':'Pas dans cet ordre : '+cur.x[1]):'Non : '+cur.x[1],'Attention !');};
}
function fuelScene(){
  const A=isA(),P=GA_P,F={noz:null,lit:0,full:false};GA.f=F;const s=GA.s;
  $('gaWork').innerHTML=`<svg viewBox="0 0 1140 622" class="cock" id="gaFuel"><rect width="1140" height="622" fill="#e8f1fb"/><rect y="514" width="1140" height="108" fill="#9aa1ad" stroke="${P}" stroke-width="4"/>
    <rect x="86" y="114" width="238" height="404" rx="26" fill="#f7f9fc" stroke="${P}" stroke-width="5"/><rect x="116" y="152" width="178" height="82" rx="12" fill="#1a1d2a" stroke="${P}" stroke-width="3.5"/><text x="205" y="206" text-anchor="middle" font-size="38" font-weight="900" fill="#7dffa0" id="gaLit">0,0 L</text>
    <g data-n="sp95" class="noz" style="cursor:pointer"><rect x="118" y="274" width="80" height="154" rx="14" fill="#3fbf55" stroke="${P}" stroke-width="3.5"/><text x="158" y="340" text-anchor="middle" font-size="24" font-weight="900" fill="#fff">SP95</text><text x="158" y="376" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">essence</text><rect x="118" y="264" width="80" height="190" fill="transparent"/></g>
    <g data-n="gazole" class="noz" style="cursor:pointer"><rect x="212" y="274" width="80" height="154" rx="14" fill="#2b2350" stroke="${P}" stroke-width="3.5"/><rect x="214" y="276" width="76" height="30" rx="10" fill="#ffd23a"/><text x="252" y="352" text-anchor="middle" font-size="18" font-weight="900" fill="#ffd23a">Gazole</text><rect x="212" y="264" width="80" height="190" fill="transparent"/></g>
    ${nestSVG(carSVG(CAR_(),{scale:1,driver:false,id:'fuelc'}),430,170,700,388)}
    <g data-n="trappe" style="cursor:pointer"><circle cx="560" cy="300" r="34" fill="#2b2350" stroke="#fff" stroke-width="4"/><circle cx="560" cy="300" r="14" fill="#5d6c8c"/><rect x="478" y="232" width="164" height="32" rx="10" fill="#fff" stroke="#3fbf55" stroke-width="3.5"/><text x="560" y="254" text-anchor="middle" font-size="17" font-weight="900" fill="#2b8a3e">Essence SP95</text><circle cx="560" cy="300" r="70" fill="transparent"/></g>
    <g id="gaNoz"></g>
    <rect x="756" y="58" width="338" height="44" rx="22" fill="#fff" stroke="${P}" stroke-width="3.5"/><rect x="762" y="64" width="0" height="32" rx="16" fill="#3fbf55" id="gaTank"/><text x="925" y="87" text-anchor="middle" font-size="18" font-weight="900" fill="${P}">${T('réservoir','réservoir 45 L')}</text>
    </svg><div class="gact" style="top:auto;bottom:24px"><button class="btn b-blue hidden" id="gFill">${GA_IC('fuel')}<span>${T('Remplir (garde le doigt)','Remplir (maintenir)')}</span></button></div>`;
  if(A){document.querySelector('[data-n="sp95"]').classList.add('cnudge','sv');}
  say(T('Prends le pistolet vert : c\'est l\'essence de ta voiture.','À la pompe : lis l\'étiquette de la trappe et prends le bon pistolet.'));
  const tank=()=>{$('gaTank').setAttribute('width',326*Math.min(1,F.lit/45));$('gaLit').textContent=F.lit.toFixed(1).replace('.',',')+' L';};
  GA.tap=e=>{const n=e.target.closest('[data-n]');if(!n||F.full)return;const k=n.dataset.n;
    if(k==='sp95'||k==='gazole'){if(A&&k==='gazole'){say('Pas celui-là : le vert !');return;}F.noz=k;sfx.click();document.querySelectorAll('#gaFuel .noz').forEach(z=>z.classList.toggle('sel',z.dataset.n===k));
      if(A){document.querySelector('[data-n="sp95"]').classList.remove('cnudge');}
      say(T('Maintenant, mets-le dans la trappe de la voiture.','Pistolet '+(k==='sp95'?'SP95':'gazole')+' en main : approche-le de la trappe.'),T(undefined,false));if(A)gNudge('[data-n="trappe"]');return;}
    if(k==='trappe'){if(!F.noz){say(T('Prends d\'abord le pistolet vert.','Choisis d\'abord un pistolet.'));return;}
      if(F.noz==='gazole'){award('g_gazole');sfx.whine();say('Ça ne rentre pas ! Le pistolet gazole est plus gros que la trappe d\'une voiture essence : c\'est fait exprès pour éviter l\'erreur. Du gazole dans un moteur essence l\'empêcherait de marcher.','Ça ne rentre pas !');F.noz=null;document.querySelectorAll('#gaFuel .noz').forEach(z=>z.classList.remove('sel'));return;}
      gNudge(null);$('gaNoz').innerHTML=`<rect x="518" y="250" width="72" height="44" rx="10" fill="#3fbf55" stroke="${P}" stroke-width="3.5"/><path d="M200 430 Q360 560 524 280" stroke="${P}" stroke-width="11" fill="none" stroke-linecap="round"/>`;
      $('gFill').classList.remove('hidden');$('gFill').classList.add('cnudge');sfx.stick();say(T('Garde ton doigt sur le bouton bleu pour remplir !','Maintiens le bouton pour remplir. Le pistolet s\'arrête tout seul quand c\'est plein.'));}};
  GA.down=e=>{if(e.target.closest('#gFill')&&!F.full)F.hold=1;};
  GA.up=()=>{F.hold=0;};
  gaEvery(()=>{if(!F.hold||F.full)return;F.lit=Math.min(45,F.lit+(A?1.6:1.1));if(Math.random()<.5)gsnd.pour();tank();
    if(F.lit>=45){F.full=true;F.hold=0;tone(900,0,.05,'square',.2);gsnd.clic();$('gFill').classList.add('hidden');
      say(T('Clac ! C\'est plein ! Retourne démarrer.','Clac ! Le pistolet a senti que l\'essence touchait son bout : il s\'arrête tout seul. 45 litres, c\'est plein.'),T(undefined,'C\'est plein !'));
      gaLater(()=>{s.scen='ok';s.fuel=1;s.from='fuel';startTab(true);gNudge('#gStart');},2600);}},100);
}

/* =========================================================================
 * 2. LE MOTEUR À 4 TEMPS : COUPE #3b2f5c + RESSORTS + ARC SVG + ROUE COUPLÉE
 * ========================================================================= */
const STROKES=[
  {k:'adm',ic:'adm',n:'Aspire',rn:'Admission',col:'#7cc8ff',v:'Le moteur aspire de l\'air et de l\'essence.',x:'Soupape d\'admission ouverte : le piston descend et aspire le mélange d\'air et d\'essence.'},
  {k:'comp',ic:'comp',n:'Serre',rn:'Compression',col:'#ffd25a',v:'Le piston remonte et serre très fort.',x:'Les deux soupapes sont fermées : le piston remonte et serre le mélange dans un espace environ 10 fois plus petit.'},
  {k:'boum',ic:'boum',n:'Boum !',rn:'Combustion',col:'#ff7a45',v:'L\'étincelle fait boum ! Ça pousse le piston !',x:'La bougie fait une étincelle : le mélange brûle d\'un coup, les gaz chauds poussent le piston vers le bas. C\'est le seul temps qui donne de la force.'},
  {k:'ech',ic:'ech',n:'Souffle',rn:'Échappement',col:'#c0c8d8',v:'La fumée sort par le pot d\'échappement.',x:'Soupape d\'échappement ouverte : le piston remonte et chasse les gaz brûlés vers le pot d\'échappement.'}];

/* Squelette SVG persistant du moteur (0 innerHTML pendant les animations 60 FPS !) */
function engSVG(){
  const P=GA_P;
  return `<defs>
    <linearGradient id="gaCyl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#aeb9cf"/><stop offset=".48" stop-color="#f2f6fc"/><stop offset="1" stop-color="#94a1ba"/></linearGradient>
    <radialGradient id="gaFire" cx=".5" cy=".32" r=".75"><stop offset="0" stop-color="#fff8a8"/><stop offset=".55" stop-color="#ff8c24"/><stop offset="1" stop-color="#e83222"/></radialGradient>
  </defs>
  <!-- Pastille temps en cours -->
  <g transform="translate(446 18)">
    <rect id="engBadge" x="0" y="0" width="214" height="42" rx="16" fill="#7cc8ff" stroke="${P}" stroke-width="3.5"/>
    <text id="engBadgeT" x="107" y="28" text-anchor="middle" font-size="17" font-weight="900" fill="${P}">1 · ${T('Aspire','Admission')}</text>
  </g>
  <!-- Conduits Admission (gauche) et Échappement (droite) -->
  <rect x="64" y="76" width="132" height="44" rx="10" fill="#d4ebff" stroke="${P}" stroke-width="4"/>
  <text x="128" y="66" text-anchor="middle" font-size="16" font-weight="900" fill="#2f62c2">air + essence</text>
  <g id="engDrops">${[0,1,2,3,4,5].map(i=>`<circle cx="${82+i*18}" cy="${90+(i%3)*8}" r="4.8" fill="#4c8dff"/>`).join('')}</g>
  <rect x="314" y="76" width="152" height="44" rx="10" fill="#e5e8f0" stroke="${P}" stroke-width="4"/>
  <text x="376" y="66" text-anchor="middle" font-size="16" font-weight="900" fill="#5d6c8c">${T('fumée','gaz brûlés')}</text>
  <g id="engSmoke" opacity="0">${[0,1,2,3,4].map(i=>`<circle cx="${334+i*24}" cy="${92+(i%2)*10}" r="${6+i%3*2.5}" fill="#9aa1ad" stroke="${P}" stroke-width="1.8" opacity=".8"/>`).join('')}</g>
  <!-- Bloc cylindre -->
  <rect x="156" y="96" width="198" height="316" rx="22" fill="#cdd5e6" stroke="${P}" stroke-width="4.5"/>
  <!-- Chambre de combustion -->
  <rect id="engGas" x="180" y="114" width="150" height="80" fill="#bfe6ff"/>
  <circle id="engFire" cx="255" cy="148" r="46" fill="url(#gaFire)" opacity="0"/>
  <rect x="180" y="114" width="150" height="278" fill="none" stroke="${P}" stroke-width="4"/>
  <!-- Soupape Admission + ressort hélicoïdal -->
  <g id="engInV" transform="translate(212 0)">
    <path d="M-9 44 L9 54 L-9 64 L9 74 L-9 84 L9 94" fill="none" stroke="${P}" stroke-width="3.2" stroke-linecap="round"/>
    <line x1="0" y1="40" x2="0" y2="108" stroke="#5d6c8c" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M-21 108 H21 L14 116 H-14 Z" fill="#4c8dff" stroke="${P}" stroke-width="3.2" stroke-linejoin="round"/>
  </g>
  <!-- Soupape Échappement + ressort hélicoïdal -->
  <g id="engExV" transform="translate(298 0)">
    <path d="M-9 44 L9 54 L-9 64 L9 74 L-9 84 L9 94" fill="none" stroke="${P}" stroke-width="3.2" stroke-linecap="round"/>
    <line x1="0" y1="40" x2="0" y2="108" stroke="#5d6c8c" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M-21 108 H21 L14 116 H-14 Z" fill="#ff7a59" stroke="${P}" stroke-width="3.2" stroke-linejoin="round"/>
  </g>
  <!-- Vraie bougie céramique + arc électrique SVG (0 emoji) -->
  <rect x="245" y="34" width="20" height="44" rx="5" fill="#fff" stroke="${P}" stroke-width="3.5"/>
  <line x1="245" y1="48" x2="265" y2="48" stroke="#4c8dff" stroke-width="4"/>
  <line x1="245" y1="58" x2="265" y2="58" stroke="#4c8dff" stroke-width="4"/>
  <rect x="241" y="76" width="28" height="18" rx="4" fill="url(#gaCyl)" stroke="${P}" stroke-width="3.2"/>
  <path d="M255 94 V114 M264 94 V119 H254" fill="none" stroke="${P}" stroke-width="3.4" stroke-linecap="round"/>
  <path id="engSpark" d="M255 113 L238 134 L252 137 L244 160 L274 130 L259 128 Z" fill="#fff799" stroke="${P}" stroke-width="3" stroke-linejoin="round" opacity="0"/>
  <!-- Arbre de transmission relié au vilebrequin -->
  <rect x="292" y="446" width="222" height="22" rx="8" fill="url(#gaCyl)" stroke="${P}" stroke-width="4"/>
  <g id="engShaft"><path d="M332 446 V468 M374 446 V468 M416 446 V468 M458 446 V468" stroke="${P}" stroke-width="3" opacity=".45"/></g>
  <!-- ROUE COUPLÉE AU VILEBREQUIN -->
  <g id="gaWheel" transform="translate(556 457)">
    <g id="engWheelRot">
      <circle cx="0" cy="0" r="88" fill="#303442" stroke="${P}" stroke-width="5"/>
      <circle cx="0" cy="0" r="56" fill="#e6ecf7" stroke="${P}" stroke-width="4.5"/>
      ${[0,72,144,216,288].map(a=>`<line x1="0" y1="0" x2="${(54*Math.cos(a*Math.PI/180)).toFixed(1)}" y2="${(54*Math.sin(a*Math.PI/180)).toFixed(1)}" stroke="${P}" stroke-width="8" stroke-linecap="round"/>`).join('')}
      <circle cx="0" cy="0" r="16" fill="#ff7a59" stroke="${P}" stroke-width="3.8"/>
    </g>
    <text x="0" y="-102" text-anchor="middle" font-size="17" font-weight="900" fill="${P}">Roue entraînée !</text>
  </g>
  <!-- Vilebrequin + Bielle + Piston 2 segments -->
  <circle cx="255" cy="457" r="78" fill="#e8edf5" stroke="${P}" stroke-width="5"/>
  <path id="engWeb" d="M255 457 L215 505 A62 62 0 0 0 295 505 Z" fill="#9aa6bf" stroke="${P}" stroke-width="3"/>
  <line id="engRodOut" x1="255" y1="400" x2="255" y2="260" stroke="${P}" stroke-width="20" stroke-linecap="round"/>
  <line id="engRodIn" x1="255" y1="400" x2="255" y2="260" stroke="#c3cde0" stroke-width="10" stroke-linecap="round"/>
  <g id="engPist" transform="translate(0 180)">
    <rect x="184" y="0" width="142" height="72" rx="10" fill="url(#gaCyl)" stroke="${P}" stroke-width="4.2"/>
    <line x1="186" y1="15" x2="324" y2="15" stroke="${P}" stroke-width="3.5"/>
    <line x1="186" y1="27" x2="324" y2="27" stroke="${P}" stroke-width="3.5"/>
    <circle cx="255" cy="46" r="11" fill="#4e556e" stroke="${P}" stroke-width="3"/>
  </g>
  <circle id="engPin" cx="255" cy="407" r="12" fill="#ff7a59" stroke="${P}" stroke-width="3.5"/>
  <circle cx="255" cy="457" r="11" fill="${P}"/>`;
}

function updateEng(th,sparkBoost){
  const r=54,L=168,cx=255,cy=457,a=th*Math.PI/180;
  const pin=cy-(r*Math.cos(a)+Math.sqrt(L*L-(r*Math.sin(a))**2)),top=pin-46;
  const ph=((th%720)+720)%720,idx=ph<180?0:ph<360?1:ph<540?2:3;
  const crx=cx+r*Math.sin(a),cry=cy-r*Math.cos(a);
  const inOpen=ph<180?Math.sin(ph/180*Math.PI)*20:0,exOpen=ph>540?Math.sin((ph-540)/180*Math.PI)*20:0;
  const gasCol=ph<180?'#bfe6ff':ph<360?`rgb(${Math.round(140-(ph-180)/3)},${Math.round(188-(ph-180)/3)},255)`:ph<540?`rgb(255,${Math.round(125+(ph-360)/1.6)},48)`:'#c2c7d4';
  const fire=ph>=352&&ph<426;
  const set=(id,at,v)=>{const el=$(id);if(el)el.setAttribute(at,v);};
  set('engInV','transform',`translate(212 ${inOpen.toFixed(1)})`);
  set('engExV','transform',`translate(298 ${exOpen.toFixed(1)})`);
  set('engGas','height',Math.max(12,top-114).toFixed(1));
  set('engGas','fill',gasCol);
  set('engFire','cy',((114+top)/2).toFixed(1));
  set('engFire','r',(34+Math.max(0,ph-352)*.6).toFixed(1));
  set('engFire','opacity',fire?Math.max(0,1-(ph-352)/74).toFixed(2):'0');
  set('engSpark','opacity',(ph>=350&&ph<386)||sparkBoost?'1':'0');
  set('engPist','transform',`translate(0 ${top.toFixed(1)})`);
  ['engRodOut','engRodIn'].forEach(id=>{set(id,'x1',crx.toFixed(1));set(id,'y1',cry.toFixed(1));set(id,'x2',cx);set(id,'y2',pin.toFixed(1));});
  set('engPin','cx',crx.toFixed(1));set('engPin','cy',cry.toFixed(1));
  set('engWeb','d',`M${cx} ${cy} L${(cx-64*Math.sin(a+0.6)).toFixed(1)} ${(cy+64*Math.cos(a+0.6)).toFixed(1)} A64 64 0 0 0 ${(cx-64*Math.sin(a-0.6)).toFixed(1)} ${(cy+64*Math.cos(a-0.6)).toFixed(1)} Z`);
  set('engWheelRot','transform',`rotate(${(th*0.55).toFixed(1)})`);
  set('engDrops','opacity',ph<180?'1':'0');
  if(ph<180)set('engDrops','transform',`translate(${((ph/180)*24).toFixed(1)} 0)`);
  set('engSmoke','opacity',ph>540?'1':'0');
  if(ph>540)set('engSmoke','transform',`translate(${(((ph-540)/180)*26).toFixed(1)} 0)`);
  set('engBadge','fill',STROKES[idx].col);
  const bt=$('engBadgeT');if(bt)bt.textContent=`${idx+1} · ${T(STROKES[idx].n,STROKES[idx].rn)}`;
}

function motorTab(){
  const A=isA(),M={th:0,i:0,cyc:0,busy:0,phase:A?'nana':'order',order:shuf([0,1,2,3]),good:0,run:0,spFx:0};GA.m=M;
  $('gaWork').innerHTML=`<div class="gmot"><div class="gmotL"><svg viewBox="50 10 620 568" id="gaEng"><g id="gaEngG">${engSVG()}</g></svg><div class="gturn" id="gaTurn"></div></div>
    <div class="gmotR"><div class="gmh" id="gaMh"></div><div class="gmx" id="gaMx"></div><div class="gstrokes" id="gaStk"></div><div id="gaMf"></div></div></div>`;
  const draw=()=>{updateEng(M.th,M.spFx>0);const t=$('gaTurn');if(t){const tr=Math.floor(M.th/360);t.textContent=T('La roue tourne avec le moteur !','Vilebrequin : '+tr+' tour'+(tr>1?'s':''));}};
  const anim=(to,ms,done)=>{const from=M.th,t0=performance.now();M.busy=1;const step=now=>{const k=Math.min(1,(now-t0)/ms);M.th=from+(to-from)*k;draw();
    const ph=((M.th%720)+720)%720;if(!M.boom&&ph>=358&&ph<400){M.boom=1;gsnd.boum();}if(ph<300)M.boom=0;
    if(k<1)GA.raf=requestAnimationFrame(step);else{M.busy=0;done&&done();}};GA.raf=requestAnimationFrame(step);};
  const renderBtns=()=>{
    if(M.phase==='nana'){$('gaMh').textContent='Le moteur';$('gaStk').innerHTML=STROKES.map((s,i)=>`<button class="gstk ${i===M.i&&!M.run?'cnudge':''} ${i<M.i?'ok':''}" data-s="${i}">${GA_IC(s.ic)}<span>${s.n}</span></button>`).join('');return;}
    if(M.phase==='order'){$('gaMh').textContent='Les 4 temps du moteur';$('gaStk').innerHTML=M.order.map(i=>`<button class="gstk r ${i<M.i?'ok':''}" data-s="${i}">${GA_IC(STROKES[i].ic)}<span>${STROKES[i].rn}</span>${i<M.i?`<small>${i+1}</small>`:''}</button>`).join('');return;}
    if(M.phase==='spark'){$('gaMh').textContent='La bougie : étincelle au bon moment';$('gaStk').innerHTML=`<button class="btn b-orange" data-s="spark" style="grid-column:1/-1;height:106px;font-size:30px;display:flex;align-items:center;justify-content:center;gap:12px">${GA_IC('spark')}<span>Étincelle !</span></button><div class="gmx" style="grid-column:1/-1">${M.good}/4 · fais l'étincelle quand le piston est tout en haut, juste après la compression (mélange bleu foncé).</div>`;}};
  renderBtns();draw();
  $('gaMx').textContent=T('Touche les boutons dans l\'ordre pour faire tourner le moteur et la roue !','Un moteur essence fonctionne en 4 temps. Remets-les dans l\'ordre : chaque bon choix fait bouger le piston et tourner la roue.');
  say(T('Voici le cœur du moteur : le piston fait tourner la roue ! Touche le bouton qui bouge.','Le moteur à 4 temps : remets les temps dans l\'ordre.'));
  const autoRun=()=>{M.run=1;renderBtns();ENG.start();ENG.set(900);let sp=360;const t0=performance.now();
    const step=now=>{const k=(now-t0)/1000;sp=Math.min(1800,360+k*700);M.th+=sp/60;draw();ENG.set(600+sp*1.4);if(k<4.5)GA.raf=requestAnimationFrame(step);else{ENG.stop();M.run=0;M.th=0;M.i=0;M.cyc=0;draw();renderBtns();}};GA.raf=requestAnimationFrame(step);};
  GA.tap=e=>{const b=e.target.closest('[data-s]');if(!b||M.busy||M.run)return;const v=b.dataset.s;
    if(M.phase==='nana'){const i=+v;if(i!==M.i){say('D\'abord : '+STROKES[M.i].n+' !');gNudge(`[data-s="${M.i}"]`);return;}
      sfx.click();say(STROKES[i].v);$('gaMx').textContent=STROKES[i].v;
      anim((M.cyc*4+i+1)*180,1300,()=>{M.i++;if(M.i>=4){M.i=0;M.cyc++;
        if(M.cyc>=2){const st=gaDone('4t','g_4temps',true);say('Bravo ! Maintenant il tourne tout seul : la roue file !'+(st?' Une étoile !':''));$('gaMx').textContent='Le moteur tourne tout seul et entraîne la roue !';autoRun();return;}
        say('Encore un tour ! Aspire !');}renderBtns();});renderBtns();return;}
    if(M.phase==='order'){const i=+v;if(i<M.i)return;
      if(i!==M.i){sfx.whine();say('Pas encore : '+(M.i===0?'il faut d\'abord faire entrer le mélange dans le cylindre.':'avant, il faut '+['faire entrer le mélange','le comprimer','le faire brûler'][M.i]+'.'),false);return;}
      sfx.ding();$('gaMx').innerHTML=`<b>${i+1}. ${STROKES[i].rn}</b> : ${STROKES[i].x}`;
      anim((i+1)*180,1400,()=>{M.i++;renderBtns();
        if(M.i>=4){gaDone('4t','g_4temps',true);M.phase='spark';M.th=0;draw();
          $('gaMx').innerHTML='Bravo ! 4 temps = 2 tours de vilebrequin. Maintenant, c\'est toi la bougie : déclenche l\'étincelle au bon moment.';renderBtns();
          say('Les 4 temps sont dans l\'ordre ! Maintenant, déclenche l\'étincelle au bon moment.',false);
          const t0=performance.now(),base=M.th;const step=now=>{M.th=base+(now-t0)/2600*720;if(M.spFx>0)M.spFx--;draw();GA.raf=requestAnimationFrame(step);};GA.raf=requestAnimationFrame(step);}});
      renderBtns();return;}
    if(M.phase==='spark'&&v==='spark'){const ph=((M.th%720)+720)%720;M.spFx=10;gsnd.spark();
      let msg;if(ph>=330&&ph<=392){M.good++;gsnd.boum();burst($('gaEng'),['✨','⭐'],4,70);msg=['Pile au bon moment ! Le mélange comprimé explose et pousse le piston.','Encore parfait !','Top !','Parfait !'][Math.min(3,M.good-1)];}
      else if(ph>=180&&ph<330)msg='Trop tôt : le piston remonte encore, l\'explosion le freine. Dans un vrai moteur, ça « cogne ».';
      else if(ph>392&&ph<540)msg='Trop tard : le piston redescend déjà, on perd de la force.';
      else msg='Rien ne se passe : à ce moment-là, il n\'y a pas de mélange serré à brûler (soupape ouverte).';
      $('gaMx').textContent=msg;say(msg,false);renderBtns();
      if(M.good>=4){cancelAnimationFrame(GA.raf);award('g_bougie');const st=firstStar('ga_spark');sfx.fanfare();
        $('gaMx').innerHTML=`Bravo, réglage parfait !${st?' +1 étoile.':''} Dans une vraie voiture, un ordinateur décide du moment de chaque étincelle, des dizaines de fois par seconde, et 4 cylindres travaillent chacun leur tour pour que le moteur tourne rond.`;
        $('gaStk').innerHTML=`<button class="btn b-blue" data-s="again" style="grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:10px">${GA_IC('replay')}<span>Recommencer</span></button>`;say('Bravo, réglage parfait !');}
      return;}
    if(v==='again'){motorTab();}
  };
}

/* =========================================================================
 * 3. SOUS LE CAPOT : BAIE ILLUSTRÉE + JAUGE D'HUILE + BIDON + MULTIMÈTRE
 * ========================================================================= */
const HOOD={
  batt:{n:'la batterie',ic:'batt',x:'Elle garde l\'électricité pour démarrer et allumer les lumières.'},
  lave:{n:'le lave-glace',ic:'wash',x:'L\'eau savonneuse pour laver le pare-brise.'},
  huile:{n:'l\'huile du moteur',ic:'oil',x:'Elle fait glisser les pièces du moteur sans qu\'elles frottent.'},
  refroid:{n:'le liquide de refroidissement',ic:'temp',x:'Il refroidit le moteur, qui chauffe beaucoup.'},
  moteur:{n:'le moteur',ic:'eng',x:'Là où ont lieu les explosions qui font tourner les roues.'},
  air:{n:'le filtre à air',ic:'air',x:'Il nettoie l\'air avant qu\'il entre dans le moteur.'},
  frein:{n:'le liquide de frein',ic:'brake',x:'Il transmet la force de ton pied jusqu\'aux freins.'}
};
function hoodSVG(){
  const P=GA_P,col=CAR_().col;
  return `<svg viewBox="0 0 740 590" id="gaHood">
  <defs>
    <linearGradient id="ghBay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c445c"/><stop offset="1" stop-color="#222738"/></linearGradient>
    <linearGradient id="ghMet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2f6fc"/><stop offset=".5" stop-color="#bcc7db"/><stop offset="1" stop-color="#8b97b0"/></linearGradient>
    <linearGradient id="ghWash" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ad8ff"/><stop offset="1" stop-color="#3484eb"/></linearGradient>
    <linearGradient id="ghCool" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffbad6"/><stop offset="1" stop-color="#e84b86"/></linearGradient>
    <linearGradient id="ghMulti" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffdf5a"/><stop offset="1" stop-color="#eba11c"/></linearGradient>
  </defs>
  <!-- Carrosserie (ailes + face avant) + béquille de capot -->
  <path d="M18 30 Q370 6 722 30 L704 540 Q370 554 36 540 Z" fill="${col}" stroke="${P}" stroke-width="5"/>
  <rect x="44" y="46" width="652" height="480" rx="34" fill="url(#ghBay)" stroke="${P}" stroke-width="4.5"/>
  <!-- Béquille métallique qui tient le capot ouvert -->
  <path d="M52 454 L76 58" stroke="#c9d2e3" stroke-width="7" stroke-linecap="round"/><path d="M52 454 L76 58" stroke="${P}" stroke-width="2" stroke-linecap="round"/>
  <!-- Radiateur à ailettes à l'avant -->
  <rect x="116" y="472" width="498" height="38" rx="10" fill="#7c879e" stroke="${P}" stroke-width="4"/>
  <path d="${Array.from({length:22},(_,i)=>`M${138+i*22} 476 V506`).join(' ')}" stroke="${P}" stroke-width="2.6" opacity=".55"/>
  <!-- Durites et courroie -->
  <path d="M276 286 Q216 384 226 472" fill="none" stroke="#181c28" stroke-width="18" stroke-linecap="round"/>
  <path d="M276 286 Q216 384 226 472" fill="none" stroke="#4c546e" stroke-width="6" stroke-linecap="round"/>
  <path d="M472 396 Q510 436 516 472" fill="none" stroke="#181c28" stroke-width="16" stroke-linecap="round"/>
  <path d="M472 396 Q510 436 516 472" fill="none" stroke="#4c546e" stroke-width="5" stroke-linecap="round"/>

  <!-- BATTERIE 12 V (haut gauche) : bornes + (116,178) et - (206,178) -->
  <g data-p="batt" class="hp">
    <rect x="74" y="76" width="174" height="136" rx="16" fill="#2b3044" stroke="${P}" stroke-width="4.5"/>
    <rect x="86" y="88" width="150" height="40" rx="10" fill="#434b66"/>
    <text x="161" y="114" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">12 V · BATTERIE</text>
    <g id="gaPostP" data-post="+"><circle cx="118" cy="172" r="22" fill="#e2263e" stroke="#fff" stroke-width="3.5"/><text x="118" y="180" text-anchor="middle" font-size="26" font-weight="900" fill="#fff">+</text></g>
    <g id="gaPostM" data-post="-"><circle cx="204" cy="172" r="22" fill="#2f62c2" stroke="#fff" stroke-width="3.5"/><text x="204" y="180" text-anchor="middle" font-size="26" font-weight="900" fill="#fff">−</text></g>
  </g>

  <!-- FILTRE À AIR (milieu gauche) -->
  <g data-p="air" class="hp">
    <rect x="74" y="246" width="160" height="136" rx="20" fill="#1e2230" stroke="${P}" stroke-width="4.5"/>
    <rect x="90" y="264" width="128" height="72" rx="10" fill="#32384d" stroke="#5c6582" stroke-width="2.5"/>
    <path d="M102 282 H206 M102 300 H206 M102 318 H206" stroke="#8a96ad" stroke-width="5" stroke-linecap="round"/>
    <text x="154" y="366" text-anchor="middle" font-size="14" font-weight="900" fill="#b8c4de">FILTRE À AIR</text>
  </g>

  <!-- LIQUIDE DE FREIN (haut centre) -->
  <g data-p="frein" class="hp">
    <rect x="280" y="70" width="96" height="82" rx="14" fill="#fff3c4" stroke="${P}" stroke-width="4"/>
    <rect x="286" y="102" width="84" height="44" rx="9" fill="#f3b63a" opacity=".75"/>
    <circle cx="328" cy="68" r="15" fill="#d98a1a" stroke="${P}" stroke-width="3.5"/>
    <text x="328" y="132" text-anchor="middle" font-size="13" font-weight="900" fill="${P}">FREIN</text>
  </g>

  <!-- BLOC MOTEUR 4 CYLINDRES (centre) -->
  <g data-p="moteur" class="hp">
    <rect x="268" y="180" width="234" height="248" rx="26" fill="url(#ghMet)" stroke="${P}" stroke-width="4.8"/>
    <rect x="292" y="202" width="186" height="58" rx="14" fill="#4e566e" stroke="${P}" stroke-width="3.5"/>
    <circle cx="326" cy="231" r="13" fill="#262b3d" stroke="#9aa6bf" stroke-width="3"/>
    <circle cx="368" cy="231" r="13" fill="#262b3d" stroke="#9aa6bf" stroke-width="3"/>
    <circle cx="410" cy="231" r="13" fill="#262b3d" stroke="#9aa6bf" stroke-width="3"/>
    <circle cx="452" cy="231" r="13" fill="#262b3d" stroke="#9aa6bf" stroke-width="3"/>
    <path d="M294 282 H476 M294 300 H476" stroke="#7d89a6" stroke-width="5" stroke-linecap="round"/>
    <text x="385" y="408" text-anchor="middle" font-size="20" font-weight="900" fill="${P}">MOTEUR</text>
  </g>

  <!-- BOUCHON HUILE + JAUGE D'HUILE JAUNE À TIRER VERS LE HAUT -->
  <g data-p="huile" class="hp">
    <circle cx="332" cy="346" r="34" fill="#3a4052" stroke="${P}" stroke-width="4"/>
    <circle cx="332" cy="346" r="24" fill="#ffd23a" stroke="${P}" stroke-width="3"/>
    <path d="M318 352 H336 L345 344 L343 341 L334 347 H323 V344 H318 Z" fill="${P}"/>
  </g>
  <g id="gaDipTube" transform="translate(454 0)">
    <rect x="-9" y="330" width="18" height="44" rx="6" fill="#2d3448" stroke="${P}" stroke-width="3.5"/>
    <rect id="gaDipRod" x="-4" y="330" width="8" height="0" fill="#e6ecf7" stroke="${P}" stroke-width="2.4"/>
    <rect id="gaDipOil" x="-3.2" y="330" width="6.4" height="0" fill="#d98a1a" opacity="0"/>
    <g id="gaDipMarks" opacity="0">
      <line id="gaDipMax" x1="-12" y1="260" x2="12" y2="260" stroke="#4dc46a" stroke-width="3.5"/>
      <line id="gaDipMin" x1="-12" y1="300" x2="12" y2="300" stroke="#ff4949" stroke-width="3.5"/>
      <rect id="gaDipCard" x="16" y="250" width="64" height="58" rx="11" fill="#fff" stroke="${P}" stroke-width="3"/>
      <text id="gaDipT1" x="48" y="269" text-anchor="middle" font-size="11" font-weight="900" fill="#35a349">MAX</text>
      <text id="gaDipSt" x="48" y="285" text-anchor="middle" font-size="11" font-weight="900" fill="#e83b3b">BAS</text>
      <text id="gaDipT2" x="48" y="300" text-anchor="middle" font-size="11" font-weight="900" fill="#e83b3b">MIN</text>
    </g>
    <g id="gaDipHandle" data-p="huile" style="cursor:grab" transform="translate(0 326)">
      <circle cx="0" cy="0" r="21" fill="none" stroke="${P}" stroke-width="12"/>
      <circle cx="0" cy="0" r="21" fill="none" stroke="#ffd23a" stroke-width="7"/>
      <path id="gaDipArr" d="M0 -38 L-9 -27 H9 Z" fill="#ffd23a" stroke="${P}" stroke-width="2.4" opacity="0"/>
      <circle cx="0" cy="0" r="36" fill="transparent"/>
    </g>
  </g>

  <!-- BOCAL LAVE-GLACE BLEU (haut droite) -->
  <g data-p="lave" class="hp">
    <rect x="546" y="84" width="114" height="162" rx="22" fill="#e6f5ff" stroke="${P}" stroke-width="4.5"/>
    <rect id="gaLave" x="552" y="200" width="102" height="40" rx="14" fill="url(#ghWash)"/>
    <circle cx="603" cy="82" r="22" fill="#3484eb" stroke="${P}" stroke-width="4"/>
    <path d="M585 156 A20 20 0 0 1 621 156 L614 142 A10 10 0 0 0 592 142 Z" fill="#fff" stroke="${P}" stroke-width="2.6" opacity=".88"/>
    <line x1="603" y1="158" x2="612" y2="140" stroke="${P}" stroke-width="3" stroke-linecap="round"/>
    <text x="603" y="232" text-anchor="middle" font-size="14" font-weight="900" fill="${P}">LAVE-GLACE</text>
  </g>
  <!-- Jet bleu quand on verse le lave-glace -->
  <path id="gaPour" d="M686 22 Q634 40 603 82" fill="none" stroke="#4ca8ff" stroke-width="12" stroke-linecap="round" stroke-dasharray="16 10" opacity="0"/>

  <!-- BOCAL REFROIDISSEMENT ROSE (bas droite) -->
  <g data-p="refroid" class="hp">
    <rect x="546" y="286" width="114" height="162" rx="22" fill="#fff0f6" stroke="${P}" stroke-width="4.5"/>
    <rect id="gaCoolF" x="552" y="394" width="102" height="48" rx="14" fill="url(#ghCool)"/>
    <circle cx="603" cy="284" r="22" fill="#e84b86" stroke="${P}" stroke-width="4"/>
    <text x="603" y="434" text-anchor="middle" font-size="12" font-weight="900" fill="${P}">REFROID.</text>
    <g id="gaHeat" opacity="0"><path d="M578 264 q-6 -10 0 -20 M603 262 q-6 -10 0 -20 M628 264 q-6 -10 0 -20" fill="none" stroke="#ff6a3c" stroke-width="4" stroke-linecap="round"/></g>
  </g>
  <g id="gaSteam" opacity="0"><circle cx="585" cy="240" r="24" fill="#fff" stroke="${P}" stroke-width="3"/><circle cx="614" cy="224" r="30" fill="#fff" stroke="${P}" stroke-width="3"/><circle cx="634" cy="250" r="20" fill="#fff" stroke="${P}" stroke-width="3"/></g>

  <!-- MULTIMÈTRE DIGITAL À 2 POINTES (sous la batterie, 0 recouvrement sur le moteur ni la jauge) -->
  <g id="gaMulti" style="display:none">
    <g transform="translate(88 232)">
      <rect x="0" y="0" width="146" height="176" rx="20" fill="url(#ghMulti)" stroke="${P}" stroke-width="4.5"/>
      <rect id="gaMultiScr" x="14" y="14" width="118" height="48" rx="10" fill="#d6e3d2" stroke="${P}" stroke-width="3.2"/>
      <text id="gaMultiV" x="73" y="47" text-anchor="middle" font-size="25" font-weight="900" fill="#1d2b20" font-family="ui-monospace,monospace">--.- V</text>
      <circle cx="73" cy="104" r="26" fill="#3a4052" stroke="${P}" stroke-width="3.8"/>
      <line x1="73" y1="104" x2="58" y2="87" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
      <circle cx="44" cy="154" r="9" fill="#e2263e" stroke="${P}" stroke-width="2.8"/>
      <circle cx="102" cy="154" r="9" fill="#222738" stroke="${P}" stroke-width="2.8"/>
    </g>
    <path id="gaWireR" d="M132 386 Q96 446 118 448" fill="none" stroke="#e2263e" stroke-width="6" stroke-linecap="round"/>
    <path id="gaWireB" d="M190 386 Q224 446 204 448" fill="none" stroke="#222738" stroke-width="6" stroke-linecap="round"/>
    <g id="gaProbeRed" style="cursor:grab" transform="translate(118 430)">
      <path d="M0 -28 L5 -8 H-5 Z" fill="#e6ecf7" stroke="${P}" stroke-width="2.5"/>
      <rect x="-9" y="-8" width="18" height="40" rx="6" fill="#e2263e" stroke="${P}" stroke-width="3.4"/>
      <circle cx="0" cy="6" r="34" fill="transparent"/>
    </g>
    <g id="gaProbeBlk" style="cursor:grab" transform="translate(204 430)">
      <path d="M0 -28 L5 -8 H-5 Z" fill="#e6ecf7" stroke="${P}" stroke-width="2.5"/>
      <rect x="-9" y="-8" width="18" height="40" rx="6" fill="#2d3448" stroke="${P}" stroke-width="3.4"/>
      <circle cx="0" cy="6" r="34" fill="transparent"/>
    </g>
  </g>
  <text x="370" y="576" text-anchor="middle" font-size="16" font-weight="900" fill="${P}">${T('Avant de la voiture','Avant de la voiture (radiateur)')}</text></svg>`;
}

function hoodTab(){
  const A=isA(),H={ask:A?shuf(['batt','lave','huile','moteur']):null,i:0,lave:.18,oil:.18,dip:0,dipDone:0,temp:95,cool:.25,task:null,tasks:{},drag:null,rx:118,ry:430,bx:204,by:430,redOn:0,blkOn:0};GA.h=H;
  $('gaWork').innerHTML=`<div class="ghood"><div class="ghoodL">${hoodSVG()}</div><div class="ghoodR" id="gaHR"></div></div>`;
  const setLave=()=>{const h=Math.round(146*H.lave);const el=$('gaLave');if(el){el.setAttribute('y',240-h);el.setAttribute('height',h);}};
  const setCool=()=>{const h=Math.round(142*H.cool);const el=$('gaCoolF');if(el){el.setAttribute('y',442-h);el.setAttribute('height',h);}const ht=$('gaHeat');if(ht)ht.setAttribute('opacity',H.task==='refroid'&&H.temp>50?'1':'0');};
  const syncDip=()=>{
    const y=326-H.dip*158;
    const hnd=$('gaDipHandle'),rod=$('gaDipRod'),oil=$('gaDipOil'),mk=$('gaDipMarks'),arr=$('gaDipArr');
    if(hnd)hnd.setAttribute('transform',`translate(0 ${y.toFixed(1)})`);
    const rodH=Math.max(0,334-(y+20));
    if(rod){rod.setAttribute('y',(y+20).toFixed(1));rod.setAttribute('height',rodH.toFixed(1));}
    const show=H.dip>.42;
    if(mk)mk.setAttribute('opacity',show?'1':'0');
    if(arr)arr.setAttribute('opacity',(!A&&H.task==='huile'&&!H.dipDone)?'1':'0');
    if(oil){
      const oh=Math.round(52*H.oil),oy=y+118+(52-oh);
      oil.setAttribute('y',oy.toFixed(1));oil.setAttribute('height',oh);oil.setAttribute('opacity',show?'.92':'0');
    }
    if(show){
      const base=y+118;
      const mx=$('gaDipMax'),mn=$('gaDipMin'),cd=$('gaDipCard'),t1=$('gaDipT1'),st=$('gaDipSt'),t2=$('gaDipT2');
      if(mx){mx.setAttribute('y1',base+10);mx.setAttribute('y2',base+10);}
      if(mn){mn.setAttribute('y1',base+34);mn.setAttribute('y2',base+34);}
      if(cd)cd.setAttribute('y',base-4);
      if(t1)t1.setAttribute('y',base+12);
      if(st){st.setAttribute('y',base+28);const ok=H.oil>=.35&&H.oil<=.8;st.textContent=H.oil>.8?'TROP':ok?'OK !':'BAS';st.setAttribute('fill',ok?'#2e9a47':'#e83b3b');}
      if(t2)t2.setAttribute('y',base+44);
    }
  };
  const syncMulti=()=>{
    const m=$('gaMulti');if(!m)return;
    m.style.display=(!A&&H.task==='batt')?'':'none';
    const pr=$('gaProbeRed'),pb=$('gaProbeBlk'),wr=$('gaWireR'),wb=$('gaWireB'),sc=$('gaMultiScr'),vt=$('gaMultiV');
    if(pr)pr.setAttribute('transform',`translate(${H.rx.toFixed(0)} ${H.ry.toFixed(0)})`);
    if(pb)pb.setAttribute('transform',`translate(${H.bx.toFixed(0)} ${H.by.toFixed(0)})`);
    if(wr)wr.setAttribute('d',`M132 386 Q${Math.min(H.rx,132)-44} ${((386+H.ry)/2+26).toFixed(0)} ${H.rx.toFixed(0)} ${(H.ry+28).toFixed(0)}`);
    if(wb)wb.setAttribute('d',`M190 386 Q${Math.max(H.bx,190)+44} ${((386+H.by)/2+26).toFixed(0)} ${H.bx.toFixed(0)} ${(H.by+28).toFixed(0)}`);
    const ok=H.redOn==='+'&&H.blkOn==='-',rev=H.redOn==='-'&&H.blkOn==='+';
    if(vt)vt.textContent=ok?'12,6 V':rev?'-12,6 V':(H.redOn||H.blkOn)?' 0,0 V':'--.- V';
    if(sc)sc.setAttribute('fill',ok?'#b8f5b8':rev?'#ffe3b8':'#d6e3d2');
  };
  setLave();setCool();syncDip();syncMulti();
  const R=$('gaHR');
  const jugHTML=(nudge)=>`<button class="btn b-blue ${nudge?'cnudge':''}" data-k="lave+" id="gaJugBtn" style="height:82px;border:3px solid ${GA_P}"><svg class="gjug" id="gaJug" width="52" height="52" viewBox="0 0 52 52"><rect x="12" y="14" width="28" height="32" rx="7" fill="#7cc8ff" stroke="${GA_P}" stroke-width="3"/><path d="M16 14 V8 H28 V14" fill="#2f62c2" stroke="${GA_P}" stroke-width="2.8"/><path d="M36 20 H44 V36 H36" fill="none" stroke="${GA_P}" stroke-width="3.2" stroke-linejoin="round"/><path d="M16 30 q10 -4 20 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg><span>${T('Verser le lave-glace','Pencher & verser')}</span></button>`;

  const nanaAsk=()=>{H.lock=0;const k=H.ask[H.i];R.innerHTML=`<div class="gbig">${GA_IC(HOOD[k].ic)}</div><div class="gmh">Où est ${HOOD[k].n} ?</div><div class="gmx" style="display:flex;justify-content:center;gap:10px">${H.ask.map((_,j)=>GA_IC(j<H.i?'check':j===H.i?'qmark':'dot')).join('')}</div>`;say(`Où est ${HOOD[k].n} ? ${HOOD[k].x}`);};
  const rafList=()=>{const L=[['huile','oil','Niveau d\'huile'],['refroid','temp','Refroidissement'],['lave','wash','Lave-glace'],['batt','batt','Batterie (multimètre)']];
    R.innerHTML=`<div class="gmh">Révision du garagiste</div><div class="gchk">${L.map(([k,ic,n])=>`<button class="gchki ${H.tasks[k]?'ok':''} ${H.task===k?'on':''}" data-k="${k}">${GA_IC(ic)}<span>${n}</span>${H.tasks[k]?'<b class="gok">✓</b>':''}</button>`).join('')}</div><div id="gaTask"></div>`;};
  if(A)nanaAsk();else{rafList();say('Révision : contrôle les 4 points. Touche une pièce ou une ligne de la liste.');}

  const checkAll=()=>{if(['huile','refroid','lave','batt'].every(k=>H.tasks[k])){const st=gaDone('capot','g_capot',true);sfx.fanfare();burst($('gaHood'),['✨','⭐'],8,200);
    const D=$('gaTask');if(D)D.innerHTML=`<div class="gmx">Révision terminée !${st?' +1 étoile.':''} Les garagistes font ce contrôle à chaque entretien.</div>`;say('Révision terminée, bravo mécano !');}};

  const task=k=>{H.task=k;rafList();syncDip();syncMulti();setCool();const D=$('gaTask');
    if(k==='huile'){
      const lvl=()=>`<svg viewBox="0 0 300 76" class="gstick"><rect x="10" y="34" width="280" height="14" rx="7" fill="#e8edf5" stroke="${GA_P}" stroke-width="2.5"/><rect x="12" y="36" width="${Math.round(276*H.oil)}" height="10" rx="5" fill="#d98a1a"/><line x1="${10+280*.35}" y1="22" x2="${10+280*.35}" y2="60" stroke="#e83b3b" stroke-width="3"/><line x1="${10+280*.8}" y1="22" x2="${10+280*.8}" y2="60" stroke="#35a349" stroke-width="3"/><text x="${10+280*.35}" y="16" text-anchor="middle" font-size="13" font-weight="900" fill="#e83b3b">MIN</text><text x="${10+280*.8}" y="16" text-anchor="middle" font-size="13" font-weight="900" fill="#35a349">MAX</text></svg>`;
      if(!H.dipDone){D.innerHTML=`<div class="gmx">Tire l'anneau jaune de la jauge d'huile vers le haut pour lire le niveau !</div>`;say('Tire l\'anneau jaune de la jauge d\'huile vers le haut !',false);}
      else{D.innerHTML=`<div class="gmx">Niveau lu : mets l'huile entre MIN et MAX.</div>${lvl()}<div class="frow"><button class="btn b-orange" data-k="oil+">${GA_IC('plus')}<span>Ajouter</span></button><button class="btn b-grey" data-k="oil-">${GA_IC('minus')}<span>Retirer</span></button></div>`;}
    }
    if(k==='refroid'){
      const pct=Math.round((H.temp-25)/75*100);
      D.innerHTML=H.tasks.refroid?`<div class="gmx">Moteur froid : bouchon ouvert sans danger, liquide au MAX.</div>`:`<div class="gmx">Moteur : <b id="gaTmpV">${Math.round(H.temp)} °C</b>. Le niveau est bas.<div class="gtempbar"><i id="gaTmpB" style="width:${pct}%;background:${H.temp>50?'#ff5a5a':'#4dc46a'}"></i></div></div><div class="frow" style="margin-top:8px"><button class="btn b-orange" data-k="open">Ouvrir</button><button class="btn b-blue" data-k="wait">${GA_IC('wait')}<span>Refroidir</span></button></div>`;
    }
    if(k==='lave'){D.innerHTML=H.tasks.lave?`<div class="gmx">Plein ! En hiver, on met du lave-glace antigel pour qu'il ne gèle pas.</div>`:`<div class="gmx">Le lave-glace est presque vide : penche le bidon !</div><div class="frow" style="margin-top:8px">${jugHTML(1)}</div>`;}
    if(k==='batt'){
      const ok=H.redOn==='+'&&H.blkOn==='-';
      D.innerHTML=H.tasks.batt?`<div class="gmx"><b>12,6 V</b> : batterie en forme ! C'est presque 3 fois la pile du labo (4,5 V).</div>`:`<div class="gmx">Glisse la pointe <b>rouge</b> sur <b>+</b> et la <b>noire</b> sur <b>−</b> (ou touche les bornes).</div>${ok?'':''}`;
      if(!H.tasks.batt)say('Pose la pointe rouge du multimètre sur + et la noire sur −.',false);
    }
  };

  const pourLave=()=>{
    H.lave=Math.min(1,H.lave+.28);gsnd.pour();setLave();
    const j=$('gaJug'),pr=$('gaPour');
    if(j)j.classList.add('pour');if(pr)pr.setAttribute('opacity','1');
    gaLater(()=>{const j2=$('gaJug'),pr2=$('gaPour');if(j2)j2.classList.remove('pour');if(pr2)pr2.setAttribute('opacity','0');},420);
    if(A){
      if(H.lave>=.95&&!H.ok){H.ok=1;const st=gaDone('capot','g_capot',true);sfx.fanfare();burst($('gaHood'),['✨','⭐'],8,200);R.innerHTML=`<div class="gbig">${GA_IC('trophy')}</div><div class="gmh">Bravo, mécano !</div>`;say('Bravo, mécano ! Tout est prêt.'+(st?' Une étoile !':''));}
    }else if(H.lave>=.95&&!H.tasks.lave){H.tasks.lave=1;task('lave');checkAll();}
  };

  const checkVolt=()=>{
    syncMulti();
    if(H.redOn==='+'&&H.blkOn==='-'&&!H.tasks.batt){
      sfx.ding();H.tasks.batt=1;task('batt');say('12,6 volts ! La batterie est en forme !',false);checkAll();
    }else if(H.redOn==='-'&&H.blkOn==='+'){
      sfx.click();say('−12,6 V : tu as inversé les pointes ! Rouge sur + et noire sur − pour un chiffre positif.',false);
    }
  };

  /* Gestes réels : tirer jauge d'huile + glisser pointes multimètre */
  GA.down=e=>{
    if(!A&&e.target.closest('#gaDipHandle')){
      H.drag='dip';H.dragMoved=0;
      if(H.task!=='huile')task('huile');
      try{e.target.setPointerCapture(e.pointerId);}catch(_){}
      return;
    }
    if(!A&&H.task==='batt'&&e.target.closest('#gaProbeRed')){H.drag='red';try{e.target.setPointerCapture(e.pointerId);}catch(_){}return;}
    if(!A&&H.task==='batt'&&e.target.closest('#gaProbeBlk')){H.drag='blk';try{e.target.setPointerCapture(e.pointerId);}catch(_){}return;}
  };
  GA.move=e=>{
    if(!H.drag)return;
    const svg=$('gaHood');if(!svg)return;
    const pt=svgPt(svg,e);
    if(H.drag==='dip'){
      const d=Math.max(0,Math.min(1,(326-pt.y)/158));
      if(Math.abs(d-H.dip)>.04)H.dragMoved=1;
      H.dip=d;syncDip();
      if(H.dip>.74&&!H.dipDone){H.dipDone=1;H.dip=.92;syncDip();sfx.pop();task('huile');say('Niveau trop bas ! Ajoute de l\'huile entre MIN et MAX.',false);}
    }else if(H.drag==='red'){
      H.rx=Math.max(70,Math.min(680,pt.x));H.ry=Math.max(55,Math.min(520,pt.y));
      if(Math.hypot(H.rx-118,(H.ry-24)-172)<38){H.rx=118;H.ry=198;H.redOn='+';sfx.stick();}
      else if(Math.hypot(H.rx-204,(H.ry-24)-172)<38){H.rx=204;H.ry=198;H.redOn='-';sfx.click();}
      else H.redOn=0;
      checkVolt();
    }else if(H.drag==='blk'){
      H.bx=Math.max(70,Math.min(680,pt.x));H.by=Math.max(55,Math.min(520,pt.y));
      if(Math.hypot(H.bx-204,(H.by-24)-172)<38){H.bx=204;H.by=198;H.blkOn='-';sfx.stick();}
      else if(Math.hypot(H.bx-118,(H.by-24)-172)<38){H.bx=118;H.by=198;H.blkOn='+';sfx.click();}
      else H.blkOn=0;
      checkVolt();
    }
  };
  GA.up=()=>{
    if(H.drag==='dip'&&!H.dragMoved&&!H.dipDone){/* tap sur l'anneau jaune → sort la jauge */
      H.dip=.92;H.dipDone=1;syncDip();sfx.pop();task('huile');say('Niveau trop bas ! Ajoute de l\'huile entre MIN et MAX.',false);
    }
    H.drag=null;
  };

  GA.tap=e=>{
    if(A){
      const p=e.target.closest('[data-p]');
      if(H.i>=H.ask.length){if((p&&p.dataset.p==='lave')||e.target.closest('[data-k="lave+"]'))pourLave();return;}
      if(!p||H.lock)return;const k=p.dataset.p,want=H.ask[H.i];
      if(k!==want){sfx.click();say('Ça, c\'est '+HOOD[k].n+'.');return;}
      H.lock=1;sfx.ding();burst(p,['✨','⭐'],4,60);H.i++;
      if(H.i>=H.ask.length){H.lock=0;R.innerHTML=`<div class="gbig">${GA_IC('wash')}</div><div class="gmh">Le lave-glace est presque vide !</div>${jugHTML(1)}`;say('Bravo ! Le lave-glace est presque vide : penche le bidon bleu pour verser.');}
      else gaLater(nanaAsk,900);return;
    }
    /* Tap direct sur borne + ou − pendant la tâche multimètre → pose la pointe correspondante */
    const post=e.target.closest('[data-post]');
    if(post&&H.task==='batt'&&!H.tasks.batt){
      if(post.dataset.post==='+'){H.rx=118;H.ry=198;H.redOn='+';sfx.stick();}
      else{H.bx=204;H.by=198;H.blkOn='-';sfx.stick();}
      checkVolt();return;
    }
    const p=e.target.closest('[data-p]');
    if(p){const k=p.dataset.p;if(['huile','refroid','lave','batt'].includes(k))return task(k);say(HOOD[k].n.charAt(0).toUpperCase()+HOOD[k].n.slice(1)+' : '+HOOD[k].x,false);return;}
    const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;
    if(['huile','refroid','lave','batt'].includes(k))return task(k);
    if(k==='oil+'||k==='oil-'){H.oil=Math.max(0,Math.min(1,H.oil+(k==='oil+'?.12:-.12)));gsnd.pour();syncDip();task('huile');
      if(H.oil>.8)say('Trop d\'huile ! Au-dessus du MAX, elle mousse et le moteur est moins bien protégé. Retire-en un peu.',false);
      else if(H.oil>=.35&&!H.tasks.huile){H.tasks.huile=1;task('huile');say('Parfait, entre MIN et MAX. Sans huile, les pièces en métal frotteraient, chaufferaient et casseraient.',false);checkAll();}return;}
    if(k==='open'){if(H.temp>50){sfx.splash();noise(1.2,.3,'highpass',2500);const st=$('gaSteam');if(st){st.setAttribute('opacity','1');gaLater(()=>{const st2=$('gaSteam');if(st2)st2.setAttribute('opacity','0');},1100);}say('Pschhh ! Moteur chaud, le liquide est sous pression à plus de 100 °C : il jaillit et peut brûler. On n\'ouvre jamais ce bouchon moteur chaud !','Pschhh !');}
      else{H.cool=1;setCool();H.tasks.refroid=1;sfx.pop();task('refroid');checkAll();}return;}
    if(k==='wait'){if(H.waitIv)return;H.waitIv=gaEvery(()=>{H.temp=Math.max(30,H.temp-6);setCool();const v=$('gaTmpV'),bar=$('gaTmpB');if(v&&H.task==='refroid'&&!H.tasks.refroid){v.textContent=Math.round(H.temp)+' °C';if(bar){bar.style.width=Math.round((H.temp-25)/75*100)+'%';bar.style.background=H.temp>50?'#ff5a5a':'#4dc46a';}}if(H.temp<=30){clearInterval(H.waitIv);H.waitIv=null;say('30 °C : le moteur a refroidi. Tu peux ouvrir sans danger.',false);}},120);return;}
    if(k==='lave+'){pourLave();return;}
  };
}

/* =========================================================================
 * 4. LES LUMIÈRES : CODE DE LA ROUTE ILLUSTRÉ #3b2f5c + APPEL DE PHARES
 * ========================================================================= */
const LUMS=[
  {id:'gauche',n:1,need:{bl:-1},ask:['On va chez Wanji : à gauche !','Tu vas tourner à gauche.'],x:['Le clignotant gauche dit aux autres : je tourne à gauche !','Le clignotant prévient AVANT de tourner : les autres peuvent ralentir ou attendre.']},
  {id:'droite',n:1,need:{bl:1},ask:['On va au parc : à droite !','Tu vas tourner à droite.'],x:['Le clignotant droit dit aux autres : je tourne à droite !','Clignotant droit : bras du commodo vers le haut dans une vraie voiture.']},
  {id:'nuit',n:1,need:{ph:1},ask:['Il fait nuit ! On n\'y voit rien.','Il fait nuit, en ville.'],x:['Les phares éclairent la route !','Feux de croisement : ils éclairent la route sans éblouir ceux d\'en face.']},
  {id:'pluie',n:1,need:{wip:1},rneed:{wip:1,ph:1},ask:['Il pleut fort !','Il pleut fort et on voit mal.'],x:['Les essuie-glaces chassent l\'eau !','Essuie-glaces ET feux de croisement : pour voir, mais aussi pour être vu.']},
  {id:'panne',n:1,need:{bl:2},ask:['Oh non, la voiture est en panne !','Panne au bord de la route !'],x:['Le warning : tout clignote, attention !','Warning, puis gilet jaune avant de sortir et triangle posé à 30 mètres derrière.']},
  {id:'croiser',need:{ph:1},ask:['','La nuit, une voiture arrive en face.'],x:['','Feux de croisement : les feux de route éblouiraient le conducteur d\'en face.']},
  {id:'route',need:{ph:2},ask:['','La nuit, sur une petite route de campagne, personne en vue.'],x:['','Feux de route : ils éclairent très loin, utiles quand personne n\'arrive en face.']},
  {id:'brouillard',need:{fog:1},ask:['','Brouillard épais : on voit à peine à 50 mètres.'],x:['','Antibrouillard : un feu rouge très fort à l\'arrière, pour que la voiture de derrière te voie.']},
  {id:'feu',need:{brk:1},ask:['','Le feu passe au rouge devant toi.'],x:['','Tu freines : les feux stop s\'allument en rouge vif derrière pour prévenir la voiture qui suit.']},
  {id:'recul',need:{rev:1},ask:['','Tu recules pour te garer.'],x:['','Marche arrière : des feux blancs s\'allument derrière, ils éclairent et préviennent les piétons.']}
];
function lumList(){return LUMS.filter(l=>!isA()||l.n);}
function lumSVG(L,st){
  const P=GA_P,night=['nuit','croiser','route'].includes(L.id),fog=L.id==='brouillard',rain=L.id==='pluie',c=CAR_().col,plate=carPlate();
  const beam=st.ph===2?'M230 398 L314 148 h132 L530 398 Z':st.ph===1?'M232 398 L316 254 h128 L528 398 Z':'';
  const dazzled=L.id==='croiser'&&st.ph===2;
  const sign=(dir)=>{
    const x=dir==='gauche'?146:486;
    const ico=dir==='gauche'
      ?`<path d="M40 28 H22 V21 L10 31 L22 41 V34 H40 Z" fill="#fff"/><g transform="translate(52 12)"><rect x="6" y="18" width="26" height="20" rx="3" fill="#fff4dc" stroke="${P}" stroke-width="2.2"/><path d="M2 20 L19 5 L36 20 Z" fill="#ff7a59" stroke="${P}" stroke-width="2.2" stroke-linejoin="round"/></g>`
      :`<g transform="translate(14 10)"><rect x="13" y="24" width="6" height="14" fill="#8a5a36"/><circle cx="16" cy="18" r="13" fill="#6bd062" stroke="${P}" stroke-width="2.2"/></g><path d="M56 28 H74 V21 L86 31 L74 41 V34 H56 Z" fill="#fff"/>`;
    return `<g transform="translate(${x} 138)"><rect x="44" y="48" width="12" height="100" rx="4" fill="#8a96ad" stroke="${P}" stroke-width="3"/><rect x="0" y="0" width="102" height="62" rx="14" fill="#4c8dff" stroke="#fff" stroke-width="4"/><rect x="0" y="0" width="102" height="62" rx="14" fill="none" stroke="${P}" stroke-width="2.5"/>${ico}</g>`;
  };
  const oncoming=L.id==='croiser'?`<g transform="translate(380 242)">
    <path d="M-34 8 L-26 -10 Q-18 -18 0 -18 Q18 -18 26 -10 L34 8 V22 H-34 Z" fill="#434b66" stroke="${P}" stroke-width="3"/>
    <path d="M-20 -6 H20 L16 -14 H-16 Z" fill="#8fa6c9"/>
    <circle cx="-22" cy="12" r="${dazzled?10:6.5}" fill="#fff8b0" stroke="${P}" stroke-width="2"/>
    <circle cx="22" cy="12" r="${dazzled?10:6.5}" fill="#fff8b0" stroke="${P}" stroke-width="2"/>
    ${dazzled?`<g class="onflash">
      <circle cx="-22" cy="12" r="32" fill="#fff9b8" opacity=".68"/>
      <circle cx="22" cy="12" r="32" fill="#fff9b8" opacity=".68"/>
      <path d="M-22 -24 V48 M-58 12 H14 M22 -24 V48 M-14 12 H58" stroke="#fff9c4" stroke-width="4.5" stroke-linecap="round"/>
      <rect x="-86" y="-56" width="172" height="32" rx="12" fill="#ffd23a" stroke="${P}" stroke-width="3"/>
      <text x="0" y="-34" text-anchor="middle" font-size="14" font-weight="900" fill="${P}">APPELS DE PHARES !</text>
    </g>`:''}
  </g>`:'';
  const tree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="0" width="12" height="34" rx="3" fill="#6f4b32" stroke="${P}" stroke-width="2.5"/><circle cx="0" cy="-14" r="28" fill="${night?'#1f4d36':'#52b84d'}" stroke="${P}" stroke-width="3"/></g>`;

  return `<rect width="760" height="622" fill="${night?'#17214a':fog?'#cdd6e2':rain?'#7d92ad':'#94d2ff'}"/>
  ${night?`<path d="M664 56 A28 28 0 1 0 664 112 A18 28 0 1 1 664 56 Z" fill="#fff6b8" stroke="${P}" stroke-width="2.5"/>`+Array.from({length:16},(_,i)=>`<circle cx="${26+(i*97)%710}" cy="${22+(i*53)%170}" r="${1.8+(i%2)}" fill="#fff" opacity=".85"/>`).join(''):`<g fill="#fff" opacity="${rain?.45:.85}"><ellipse cx="148" cy="76" rx="48" ry="19"/><ellipse cx="186" cy="70" rx="32" ry="16"/><ellipse cx="606" cy="84" rx="52" ry="20"/></g>`}
  <!-- Collines & route de campagne -->
  <path d="M0 248 Q190 218 380 242 Q570 216 760 244 V622 H0 Z" fill="${night?'#1e3a29':'#89cc5a'}" stroke="${P}" stroke-width="3.5"/>
  ${tree(94,228,1.1)}${tree(668,224,1.15)}${tree(218,236,.72)}${tree(562,234,.75)}
  <path d="M326 242 H434 L710 622 H50 Z" fill="${night?'#383c4c':'#7b8090'}" stroke="${P}" stroke-width="3.5"/>
  <path d="M376 254 h8 l6 40 h-20z M371 324 h18 l10 68 h-38z" fill="#fff" opacity=".75"/>
  ${L.id==='gauche'||L.id==='droite'?sign(L.id):''}
  ${L.id==='feu'?`<g transform="translate(572 114)"><rect x="13" y="92" width="12" height="106" rx="4" fill="#5d6c8c" stroke="${P}" stroke-width="3"/><rect width="38" height="98" rx="10" fill="#2b2350" stroke="${P}" stroke-width="3.5"/><circle cx="19" cy="21" r="12" fill="#ff3b3b"/><circle cx="19" cy="21" r="18" fill="#ff3b3b" opacity=".28"/><circle cx="19" cy="49" r="11" fill="#5a4a20"/><circle cx="19" cy="77" r="11" fill="#1f4a2a"/></g>`:''}
  ${L.id==='recul'?`<rect x="64" y="556" width="632" height="10" rx="4" fill="#fff" opacity=".88"/><rect x="348" y="574" width="64" height="36" rx="8" fill="#4c8dff" stroke="#fff" stroke-width="3"/><text x="380" y="600" text-anchor="middle" font-size="24" font-weight="900" fill="#fff">P</text>`:''}
  ${beam?`<path d="${beam}" fill="#fff6a8" opacity="${night?(st.ph===2?.58:.42):.25}"/>`:''}
  ${oncoming}
  <!-- VOITURE VUE ¾ ARRIÈRE ILLUSTRÉE #3b2f5c -->
  <g transform="translate(0 30)">
    <ellipse cx="380" cy="526" rx="196" ry="22" fill="${P}" opacity=".24"/>
    <rect x="212" y="484" width="72" height="54" rx="14" fill="#262a38" stroke="${P}" stroke-width="4"/>
    <rect x="476" y="484" width="72" height="54" rx="14" fill="#262a38" stroke="${P}" stroke-width="4"/>
    <path d="M228 360 q12 -64 62 -70 h180 q50 6 62 70 Z" fill="${c}" stroke="${P}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M262 354 q12 -46 44 -50 h148 q32 4 44 50 Z" fill="#2c3754" stroke="${P}" stroke-width="3.5"/>
    <path d="M276 346 q14 -30 42 -36" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".25"/>
    <rect x="196" y="354" width="368" height="148" rx="32" fill="${c}" stroke="${P}" stroke-width="4.5"/>
    <rect x="196" y="354" width="368" height="148" rx="32" fill="url(#car3Shade)"/>
    <rect x="196" y="354" width="368" height="148" rx="32" fill="none" stroke="${P}" stroke-width="4.5"/>
    <!-- Plaque personnalisée -->
    <rect x="308" y="438" width="144" height="38" rx="8" fill="#fff" stroke="${P}" stroke-width="3.5"/>
    <rect x="308" y="438" width="18" height="38" rx="6" fill="#2f62c2"/>
    <text x="386" y="464" text-anchor="middle" font-size="19" font-weight="900" fill="${P}" letter-spacing="1">${plate}</text>
    <!-- Essuie-glace arrière & 3e feu stop -->
    <line x1="380" y1="352" x2="300" y2="322" stroke="#181c28" stroke-width="5.5" stroke-linecap="round">${st.wip?'<animateTransform attributeName="transform" type="rotate" values="0 380 352;75 380 352;0 380 352" dur="1.15s" repeatCount="indefinite"/>':''}</line>
    <rect x="348" y="293" width="64" height="9" rx="4.5" fill="${st.brk?'#ff2a2a':'#7a2a2a'}" stroke="${P}" stroke-width="2"/>
    <!-- Blocs optiques arrière (clignotants basculés par classe CSS, 0 innerHTML en boucle) -->
    ${[0,1].map(i=>{const x=i?492:212,side=i?'blR':'blL';return `<rect x="${x}" y="376" width="56" height="60" rx="12" fill="#3a1d24" stroke="${P}" stroke-width="3.5"/>
      <rect class="${side}-lamp" x="${x+4}" y="380" width="48" height="16" rx="5" fill="#7a5a2a"/><g class="${side}-on"><circle cx="${x+28}" cy="388" r="32" fill="#ffb020" opacity=".42"/></g>
      <rect x="${x+4}" y="399" width="48" height="16" rx="5" fill="${st.brk?'#ff2a2a':(st.ph?'#d4323c':'#6a2a30')}"/>${st.brk?`<circle cx="${x+28}" cy="407" r="32" fill="#ff2a2a" opacity=".4"/>`:''}
      <rect x="${x+4}" y="418" width="22" height="14" rx="4" fill="${st.rev?'#ffffff':'#8a8a99'}"/>${st.rev?`<circle cx="${x+15}" cy="425" r="24" fill="#fff" opacity=".5"/>`:''}
      <rect x="${x+30}" y="418" width="22" height="14" rx="4" fill="${st.fog&&!i?'#ff1a1a':'#6a2a30'}"/>${st.fog&&!i?`<circle cx="${x+41}" cy="425" r="28" fill="#ff1a1a" opacity=".5"/>`:''}`;}).join('')}
  </g>
  ${rain&&!st.wip?Array.from({length:38},(_,i)=>`<line x1="${(i*53)%760}" y1="${(i*97)%600}" x2="${(i*53)%760-8}" y2="${(i*97)%600+24}" stroke="#dff1ff" stroke-width="3" stroke-linecap="round" opacity=".82"/>`).join(''):rain?Array.from({length:16},(_,i)=>`<line x1="${(i*53)%760}" y1="${(i*97)%250}" x2="${(i*53)%760-8}" y2="${(i*97)%250+24}" stroke="#dff1ff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`).join(''):''}
  ${fog?`<g opacity="${st.fog?.48:.78}" pointer-events="none"><ellipse cx="180" cy="240" rx="280" ry="90" fill="#eef3f8"/><ellipse cx="580" cy="260" rx="260" ry="86" fill="#e6edf5"/><ellipse cx="380" cy="360" rx="390" ry="110" fill="#eef3f8"/><rect width="760" height="622" fill="#eef1f5" opacity=".32"/></g>`:''}`;
}
function lumTab(){
  const A=isA(),Q={st:{bl:0,ph:0,wip:0,fog:0,brk:0,rev:0,blOn:true},cur:null,honk:0,lock:0};GA.q=Q;
  const next=()=>{const g=GAD(),left=lumList().filter(l=>!g.lum[l.id]&&l!==Q.cur);const pool=left.length?left:lumList().filter(l=>l!==Q.cur);Q.cur=left.length?left[0]:pool[Math.floor(Math.random()*pool.length)];
    Q.st={bl:0,ph:0,wip:0,fog:0,brk:0,rev:0,blOn:true};Q.lock=0;draw();say(T(Q.cur.ask[0],Q.cur.ask[1]+' Que fais-tu ?'));};
  const ctl=A?[['bl-1','blL','Gauche'],['bl1','blR','Droite'],['bl2','warn','Warning'],['ph','lights','Phares'],['wip','wip','Essuie-glaces'],['klax','horn','Klaxon']]
    :[['bl-1','blL','Clignotant G'],['bl1','blR','Clignotant D'],['bl2','warn','Warning'],['ph','lights','Phares'],['fog','fog','Antibrouillard'],['wip','wip','Essuie-glaces'],['brk','brake','Frein'],['rev','rev','Marche arr.'],['klax','horn','Klaxon']];
  $('gaWork').innerHTML=`<div class="glum"><svg viewBox="0 0 760 622" id="gaLum"></svg><div class="glumR"><div class="gmh" id="gaLq"></div><div class="glctl ${A?'big':''}">${ctl.map(([k,ic,n])=>`<button class="gbtn" data-l="${k}" id="gl_${k.replace('-','m')}">${GA_IC(ic)}<span class="glt">${n}</span></button>`).join('')}</div><div class="gmx glprog" id="gaLx"></div></div></div>`;
  const phName=['éteints','croisement','route'];
  const syncBlink=()=>{const svg=$('gaLum'),s=Q.st;if(!svg)return;svg.classList.toggle('bl-l',!!(s.blOn&&(s.bl===-1||s.bl===2)));svg.classList.toggle('bl-r',!!(s.blOn&&(s.bl===1||s.bl===2)));};
  const draw=()=>{$('gaLum').innerHTML=lumSVG(Q.cur,Q.st);syncBlink();const s=Q.st;$('gaLq').textContent=T(Q.cur.ask[0],Q.cur.ask[1]);
    const set=(k,on)=>{const b=$('gl_'+k);if(b)b.classList.toggle('on',!!on);};set('blm1',s.bl===-1);set('bl1',s.bl===1);set('bl2',s.bl===2);set('ph',s.ph);set('wip',s.wip);set('fog',s.fog);set('brk',s.brk);set('rev',s.rev);
    const pb=$('gl_ph');if(pb&&!A){const t=pb.querySelector('.glt');if(t)t.textContent='Phares : '+phName[s.ph];}
    const g=GAD(),list=lumList(),n=list.filter(l=>g.lum[l.id]).length;
    $('gaLx').innerHTML=list.map((_,i)=>GA_IC(i<n?'starFull':'starEmpty')).join('');};
  const check=()=>{const L=Q.cur,need=(!A&&L.rneed)||L.need,s=Q.st;
    const ok=Object.entries(need).every(([k,v])=>k==='bl'||k==='ph'?(A&&k==='ph'?s.ph>=1:s[k]===v):!!s[k]===!!v);
    if(ok){Q.lock=1;sfx.ding();burst($('gaLum'),['✨','⭐'],6,160);const g=GAD();const first=!g.lum[L.id];g.lum[L.id]=1;saveDB();
      if(L.need.bl===-1||L.need.bl===1)award('g_clignotant');
      say(T(L.x[0],L.x[1]),T(undefined,'Bravo !'));draw();
      if(lumList().every(l=>g.lum[l.id])&&first){award('g_lumieres');const st=firstStar('ga_lum'+AB());gaLater(()=>{sfx.fanfare();say(T('Tu connais toutes les lumières ! '+(st?'Une étoile !':''),'Toutes les situations réussies !'+(st?' +1 étoile.':'')));},2600);gaLater(next,6000);}
      else gaLater(next,3200);return;}
    if(L.id==='croiser'&&s.ph===2){gsnd.clic();say('Appels de phares ! La voiture d\'en face est éblouie par tes feux de route : passe en feux de croisement.',false);return;}
    if((L.need.bl===-1&&s.bl===1)||(L.need.bl===1&&s.bl===-1)){say(T('Oups, c\'est l\'autre côté !','C\'est l\'autre côté !'));return;}};
  GA.tap=e=>{const b=e.target.closest('[data-l]');if(!b||Q.lock)return;const k=b.dataset.l,s=Q.st;
    if(k==='klax'){gsnd.honk();Q.honk++;if(Q.honk===3)say(T('Le klaxon, c\'est seulement en cas de danger !','Le klaxon ne règle rien ici : il sert seulement à prévenir d\'un danger.'));if(Q.honk>=10)award('g_klaxon');return;}
    sfx.click();if(k.startsWith('bl')){const v=+k.slice(2);s.bl=s.bl===v?0:v;s.blOn=true;}
    else if(k==='ph')s.ph=A?(s.ph?0:1):(s.ph+1)%3;else s[k]=s[k]?0:1;
    if(k==='wip')gsnd.swish();draw();check();};
  gaEvery(()=>{if(!Q.st.bl)return;Q.st.blOn=!Q.st.blOn;gsnd.tic(Q.st.blOn);syncBlink();},380);
  Q.cur=null;next();
}

/* =========================================================================
 * 5. LE PNEU CREVÉ : CLÉ EN CROIX ROTATIVE + CRIC 3 COUPS + GLISSER ROUE
 * ========================================================================= */
const NUTS=5;
function tyreTab(){
  const A=isA(),P=GA_P;
  const Y={step:A?'clou':'savon',nuts:Array(NUTS).fill('t'),jack:0,lift:0,wheel:'flat',pres:1.1,found:0,tight:[],tool:A?null:'eponge',soap:[],errs:0,spinLock:0,dragWh:0,whDx:0,dragSp:0,spX:386,spY:260};
  GA.y=Y;
  const nailA=205+Math.random()*115;Y.nail=nailA;
  const nutPos=i=>{const a=i/NUTS*2*Math.PI-Math.PI/2;return [240+Math.cos(a)*74,244+Math.sin(a)*74];};

  const car=()=>{
    const c=CAR_(),liftPx=Y.jack*14;
    const jackY=426,topY=384-liftPx,midY=(jackY+topY)/2;
    return `<rect width="600" height="560" fill="#eef3fa"/>
    <rect x="0" y="422" width="600" height="138" fill="#cfd6e4"/><line x1="0" y1="422" x2="600" y2="422" stroke="${P}" stroke-width="3.5"/>
    <!-- Voiture qui se lève progressivement avec le cric (3 coups) -->
    <g transform="translate(0 ${-liftPx})">
      ${nestSVG(carSVG(c,{scale:1.18,driver:false,id:'tyre'}),22,150,554,306)}
      ${Y.wheel==='flat'?'<ellipse cx="448" cy="396" rx="40" ry="12" fill="#232632"/>':Y.wheel==='off'?`<circle cx="448" cy="370" r="36" fill="#cfd6e4" stroke="${P}" stroke-width="3"/><circle cx="448" cy="370" r="14" fill="#9aa6bf" stroke="${P}" stroke-width="2.5"/>`:''}
    </g>
    <!-- Cric losange rouge interactif posé juste sous le bas de caisse (0 recouvrement plaque) -->
    <g id="gaJack" data-y="cric" style="cursor:pointer" transform="translate(342 0)">
      <rect x="-56" y="${topY-12}" width="112" height="${jackY+52-(topY-12)}" fill="transparent"/>
      <path d="M-32 ${jackY} H32" stroke="${P}" stroke-width="8" stroke-linecap="round"/>
      <path d="M-20 ${jackY-4} L-42 ${midY} L0 ${topY} L42 ${midY} L20 ${jackY-4} Z" fill="none" stroke="#ff5a5a" stroke-width="9" stroke-linejoin="round"/>
      <path d="M-20 ${jackY-4} L-42 ${midY} L0 ${topY} L42 ${midY} L20 ${jackY-4} Z" fill="none" stroke="${P}" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="-22" y="${topY-5}" width="44" height="9" rx="4" fill="#3a4052" stroke="${P}" stroke-width="2.6"/>
      <rect x="-54" y="${jackY+14}" width="108" height="34" rx="14" fill="${Y.step==='cric'?'#ff7a59':Y.step==='baisser'?'#4c8dff':Y.jack>=3?'#4dc46a':'#8a96ad'}" stroke="${P}" stroke-width="3"/>
      <text x="0" y="${jackY+36}" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">${Y.step==='cric'?`Pomper ${Y.jack}/3`:Y.step==='baisser'?`Baisser ${3-Y.jack}/3`:Y.jack>=3?'Levée ✓':'Cric'}</text>
    </g>
    <circle cx="448" cy="${370-liftPx}" r="52" fill="none" stroke="#ffb020" stroke-width="5.5" stroke-dasharray="9 7"/>`;
  };

  const wheel=()=>{
    const cx=240,cy=244,R=Y.wheel==='flat'?[178,150]:[178,178];
    if(Y.wheel==='off'){
      const hcx=146;
      const hubOff=`<circle cx="${hcx}" cy="${cy}" r="60" fill="#9aa6bf" stroke="${P}" stroke-width="4"/>${Array.from({length:NUTS},(_,i)=>{const a=i/NUTS*2*Math.PI-Math.PI/2;return `<circle cx="${(hcx+Math.cos(a)*40).toFixed(1)}" cy="${(cy+Math.sin(a)*40).toFixed(1)}" r="8" fill="#4e556e" stroke="${P}" stroke-width="2.5"/>`;}).join('')}`;
      const sp=`<g id="gaSpare" data-y="secours" style="cursor:grab" transform="translate(${Y.spX} ${Y.spY})">
        <circle cx="0" cy="0" r="76" fill="#323542" stroke="${P}" stroke-width="4.5"/>
        <circle cx="0" cy="0" r="44" fill="#e6ecf7" stroke="${P}" stroke-width="3.8"/>
        <circle cx="0" cy="0" r="14" fill="#ff7a59" stroke="${P}" stroke-width="3"/>
        <text x="0" y="98" text-anchor="middle" font-size="15" font-weight="900" fill="${P}">Glisse ici</text>
      </g>`;
      return `<rect width="480" height="450" fill="transparent"/>${hubOff}
      <circle cx="${hcx}" cy="${cy}" r="96" fill="none" stroke="#4dc46a" stroke-width="5" stroke-dasharray="10 8"/>
      <path d="M294 244 H254 M268 230 L252 244 L268 258" fill="none" stroke="#4dc46a" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
      ${sp}`;
    }
    const fy=Y.wheel==='flat'?24:0;
    const allOut=Y.step==='enlever'&&Y.nuts.every(x=>x==='o');
    const nx=cx+Math.cos(Y.nail*Math.PI/180)*150,ny=cy+Math.sin(Y.nail*Math.PI/180)*140;
    return `<rect x="0" y="${Y.wheel==='flat'?cy+164:cy+178}" width="480" height="28" rx="8" fill="#cfd6e4"/>
    <g id="gaFlatWh" transform="translate(${Y.whDx} 0)" style="${allOut||(A&&Y.step==='enlever')?'cursor:grab':''}">
      <ellipse cx="${cx}" cy="${cy+fy/2}" rx="${R[0]+(Y.wheel==='flat'?14:0)}" ry="${R[1]}" fill="url(#car3Tyre)" stroke="${P}" stroke-width="4.5"/>
      ${Y.wheel==='flat'?`<path d="M${cx-144} ${cy+140} q144 36 288 0 l16 24 h-320 Z" fill="#1e212c"/>`:''}
      <circle cx="${cx}" cy="${cy}" r="114" fill="#e6ecf7" stroke="${P}" stroke-width="4.5"/>
      <circle cx="${cx}" cy="${cy}" r="28" fill="#9aa6bf" stroke="${P}" stroke-width="3.5"/>
      ${Y.wheel==='flat'?`<g data-y="clou" class="${A&&Y.step==='clou'?'cnudge':''}" style="${!A&&!Y.found?'opacity:0':''}">
        <circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="${A?22:16}" fill="#e9edf3" stroke="${P}" stroke-width="4"/>
        <circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="${A?6:4.5}" fill="#5d6c8c"/>
        <circle cx="${(nx-5).toFixed(1)}" cy="${(ny-5).toFixed(1)}" r="4" fill="#fff"/>
        ${A&&Y.step==='clou'?`<g fill="none" stroke="#4ca8ff" stroke-width="3.5" stroke-linecap="round"><path d="M${nx+22} ${ny-14} q14 -12 24 -4"/><path d="M${nx+26} ${ny-2} q14 -4 24 4"/></g>`:''}
        <circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="44" fill="transparent"/>
      </g>`:''}
      <!-- Vraies bulles de savon SVG qui grossissent au-dessus du clou -->
      ${Y.soap.map(([x,y,b,sz])=>b
        ?`<g><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${sz}" fill="#dff4ff" fill-opacity=".55" stroke="${P}" stroke-width="2.4"/><circle cx="${(x-sz*.32).toFixed(1)}" cy="${(y-sz*.32).toFixed(1)}" r="${(sz*.24).toFixed(1)}" fill="#fff"/></g>`
        :`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10" fill="#fff" opacity=".4"/>`).join('')}
      ${Y.nuts.map((n,i)=>{if(n==='o')return '';const [x,y]=nutPos(i),nx2=A&&((Y.step==='desserrer'&&n==='t')||(Y.step==='serrer'&&n!=='t'));
        return `<g data-y="n${i}" class="nut ${nx2?'cnudge':''}">
          <polygon points="${Array.from({length:6},(_,j)=>`${(x+Math.cos(j*Math.PI/3)*19).toFixed(1)},${(y+Math.sin(j*Math.PI/3)*19).toFixed(1)}`).join(' ')}" fill="${n==='t'?'#6a7692':'#ffd23a'}" stroke="${P}" stroke-width="3.2"/>
          ${!A&&Y.tight.includes(i)?`<text x="${x.toFixed(1)}" y="${(y+6).toFixed(1)}" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">${Y.tight.indexOf(i)+1}</text>`:''}
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="36" fill="transparent"/>
        </g>`;}).join('')}
      ${allOut?`<g pointer-events="none"><path d="M292 244 H424 M404 226 L426 244 L404 262" fill="none" stroke="#ff7a59" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`:''}
    </g>
    <!-- Clé en croix SVG animée sur le boulon en cours (0 innerHTML pendant rotation) -->
    <g id="gaWrench" opacity="0" pointer-events="none">
      <line x1="-58" y1="0" x2="58" y2="0" stroke="${P}" stroke-width="13" stroke-linecap="round"/>
      <line x1="-58" y1="0" x2="58" y2="0" stroke="#e6ecf7" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="0" y1="-58" x2="0" y2="58" stroke="${P}" stroke-width="13" stroke-linecap="round"/>
      <line x1="0" y1="-58" x2="0" y2="58" stroke="#e6ecf7" stroke-width="6.5" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="10" fill="#ff7a59" stroke="${P}" stroke-width="3"/>
    </g>`;
  };

  const gauge=()=>{const a=-135+Math.min(4,Y.pres)/4*270;return `<svg viewBox="0 0 200 140" class="gman"><path d="M30 120 A80 80 0 1 1 170 120" fill="none" stroke="#e8edf5" stroke-width="16" stroke-linecap="round"/><path d="${(()=>{const p=v=>{const t=(-225+v/4*270)*Math.PI/180;return [100+Math.cos(t)*80,110+Math.sin(t)*80];};const [x0,y0]=p(2),[x1,y1]=p(2.4);return `M${x0.toFixed(1)} ${y0.toFixed(1)} A80 80 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;})()}" fill="none" stroke="#3fbf55" stroke-width="16" stroke-linecap="round"/><g transform="rotate(${a.toFixed(1)} 100 110)"><line x1="100" y1="110" x2="100" y2="40" stroke="#e2263e" stroke-width="5.5" stroke-linecap="round"/></g><circle cx="100" cy="110" r="9" fill="${P}"/><text x="100" y="136" text-anchor="middle" font-size="20" font-weight="900" fill="${P}">${Y.pres.toFixed(1).replace('.',',')} bar</text></svg>`;};
  const tools=A?[]:[['eponge','sponge','Savon'],['cle','wrench','Clé en croix'],['cric','jack','Cric'],['secours','wheel','Secours']];
  const STEPS={
    clou:['Le pneu est tout plat ! Trouve le clou.',''],
    savon:['','Le pneu se dégonfle. Frotte l\'éponge savonneuse dessus : des bulles sortent à la fuite !'],
    desserrer:['Touche chaque boulon pour tourner la clé en croix !','Desserre les 5 boulons à la clé en croix (roue au sol, sinon elle tourne dans le vide).'],
    cric:['Pompe le cric 3 fois pour lever la voiture !','Pompe le cric 3 fois pour soulever la roue crevée.'],
    enlever:['Glisse ou touche la roue crevée pour l\'enlever !','Retire les 5 boulons puis glisse la roue crevée hors du moyeu.'],
    secours:['Glisse ou touche la roue de secours !','Glisse la roue de secours sur le moyeu !'],
    serrer:['Revisse les 5 boulons !','Serre les boulons en étoile : chaque fois celui presque en face.'],
    baisser:['Pompe le cric pour redescendre la voiture !','Redescends la voiture avec le cric.'],
    gonfler:['Garde le doigt sur la pompe jusqu\'au vert !','Gonfle à 2,2 bar (regarde l\'étiquette dans la portière).'],
    fini:['Bravo, la roue est changée !','Roue changée et gonflée à la bonne pression !']
  };
  const btn=(k,ic,n,nx)=>`<button class="gbtn ${nx?'cnudge':''}" data-y="${k}">${GA_IC(ic)}<span>${n}</span></button>`;
  const draw=()=>{const st=Y.step;
    $('gaWork').innerHTML=`<div class="gtyre"><div class="gtyreL"><svg viewBox="0 0 600 560" id="gaTyC">${car()}</svg>${A?'':'<div class="glabel">Étiquette portière : <b>2,2 bar</b></div>'}</div>
      <div class="gtyreR"><div class="gmh">${T(STEPS[st][0],STEPS[st][1])}</div><svg viewBox="0 0 480 450" id="gaWh" class="gwh">${wheel()}</svg>
      <div class="gyb">${A?(st==='cric'||st==='baisser'?btn('cric','jack',st==='cric'?`Pomper (${Y.jack}/3)`:`Baisser (${3-Y.jack}/3)`,1):st==='secours'?btn('secours','wheel','Roue de secours',1):st==='gonfler'?`<span id="gaGauge">${gauge()}</span><button class="gbtn cnudge" data-y="pompe" id="gPump">${GA_IC('pump')}<span>Pompe</span></button>`:st==='fini'?btn('again','replay','Encore !',0):'')
        :(st==='gonfler'||st==='fini'?'':tools.map(([k,ic,n])=>`<button class="gbtn sm ${Y.tool===k?'on':''}" data-y="t_${k}">${GA_IC(ic)}<span>${n}</span></button>`).join(''))+(st==='gonfler'?`<span id="gaGauge">${gauge()}</span><button class="gbtn" data-y="pompe" id="gPump">${GA_IC('pump')}<span>Gonfler</span></button><button class="gbtn sm" data-y="degonfle">Dégonfler</button><button class="gbtn sm" data-y="okp">Vérifier</button>`:'')+(st==='fini'?btn('again','replay','Encore une crevaison',0):'')}</div></div></div>`;};
  const go2=(s,msg)=>{Y.step=s;Y.whDx=0;Y.spX=386;Y.spY=260;draw();say(msg||T(STEPS[s][0],STEPS[s][1]),T(undefined,false));};
  draw();say(T(STEPS[Y.step][0],STEPS[Y.step][1]));

  /* Animation réelle quart de tour de la clé en croix sur le boulon i (0 innerHTML) */
  const spinWrench=(i,dir,done)=>{
    const w=$('gaWrench');if(!w){done();return;}
    const [bx,by]=nutPos(i),t0=performance.now();Y.spinLock=1;
    w.setAttribute('opacity','1');
    const step=now=>{
      const k=Math.min(1,(now-t0)/220);
      w.setAttribute('transform',`translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${(dir*k*95).toFixed(1)})`);
      if(k<1)GA.raf=requestAnimationFrame(step);
      else{Y.spinLock=0;w.setAttribute('opacity','0');done();}
    };
    GA.raf=requestAnimationFrame(step);
  };

  const pumpJack=()=>{
    if(Y.step==='cric'){
      Y.jack=Math.min(3,Y.jack+1);Y.lift=Y.jack>=3?1:0;
      tone(220+Y.jack*95,310+Y.jack*110,.11,'triangle',.16);
      if(Y.jack>=3){go2('enlever');}else{draw();}
      return;
    }
    if(Y.step==='baisser'){
      Y.jack=Math.max(0,Y.jack-1);Y.lift=Y.jack>0?1:0;
      tone(420- (3-Y.jack)*70,220,.1,'sine',.14);
      if(Y.jack<=0){go2('gonfler');}else{draw();}
      return;
    }
    if(Y.step==='desserrer'){
      if(Y.jack<3){Y.jack=3;Y.lift=1;sfx.squish();draw();say('Voiture levée… Essaie maintenant de desserrer les boulons.',false);}
      else{Y.jack=0;Y.lift=0;sfx.squish();draw();say('Voiture redescendue : la roue touche le sol, les boulons peuvent se desserrer.',false);}
    }else say('Pas maintenant : la voiture doit rester levée.',false);
  };

  const nutTap=i=>{
    if(Y.spinLock)return;
    const n=Y.nuts[i];
    if(Y.step==='desserrer'){
      if(Y.lift){sfx.whine();Y.errs++;say('La roue tourne dans le vide ! Desserre les boulons quand la roue touche encore le sol, puis lève la voiture.',false);return;}
      if(!A&&Y.tool!=='cle'){say('Prends la clé en croix.',false);return;}
      if(n==='t'){sfx.click();noise(.15,.2,'bandpass',800);spinWrench(i,-1,()=>{Y.nuts[i]='l';draw();if(Y.nuts.every(x=>x==='l'))go2('cric');});}return;
    }
    if(Y.step==='enlever'){
      if(!A&&Y.tool!=='cle'){say('Avec la clé en croix.',false);return;}
      if(n==='o')return;
      sfx.pop();spinWrench(i,-1,()=>{Y.nuts[i]='o';draw();if(Y.nuts.every(x=>x==='o'))say(T('Glisse ou touche la roue crevée !','Les 5 boulons sont retirés : glisse la roue crevée hors du moyeu !'),false);});return;
    }
    if(Y.step==='serrer'){
      if(!A&&Y.tool!=='cle'){say('Prends la clé en croix.',false);return;}
      if(n==='t')return;
      if(!A&&Y.tight.length){const last=Y.tight[Y.tight.length-1],ok=[(last+2)%NUTS,(last+3)%NUTS].includes(i);
        if(!ok){sfx.whine();Y.errs++;Y.star=0;Y.tight=[];Y.nuts=Y.nuts.map(x=>x==='o'?'o':'l');draw();say('Pas celui d\'à côté ! On serre en étoile, presque en face, pour que la roue se plaque bien droite. On recommence.',false);return;}}
      sfx.click();noise(.15,.2,'bandpass',600);
      spinWrench(i,1,()=>{Y.nuts[i]='t';Y.tight.push(i);draw();if(Y.nuts.every(x=>x==='t')){if(!A&&Y.star!==0)award('g_etoile');go2('baisser');}});return;
    }
  };

  const takeOffWheel=()=>{Y.nuts=Y.nuts.map(()=>'o');Y.wheel='off';sfx.pop();go2('secours');};
  const putSpareWheel=()=>{Y.wheel='ok';Y.nuts=Y.nuts.map(()=>'l');Y.tight=[];sfx.stick();go2('serrer');};

  GA.tap=e=>{
    if(Y.spinLock)return;
    if(Y.step==='enlever'&&(A||Y.nuts.every(x=>x==='o'))&&e.target.closest('#gaFlatWh')){takeOffWheel();return;}
    const b=e.target.closest('[data-y]');if(!b)return;const k=b.dataset.y;
    if(k.startsWith('t_')){Y.tool=k.slice(2);sfx.click();draw();
      if(Y.tool==='cric'){pumpJack();}
      if(Y.tool==='secours'){if(Y.step==='secours'){putSpareWheel();}else say('Pas encore : il faut d\'abord enlever la roue crevée.',false);}
      return;}
    if(k==='clou'&&Y.step==='clou'&&!Y.clLock){Y.clLock=1;sfx.ding();burst(b,['✨'],4,40);say('Un clou ! L\'air s\'échappe par le petit trou. On change la roue.');gaLater(()=>go2('desserrer'),2200);return;}
    if(k[0]==='n'&&k.length===2)return nutTap(+k[1]);
    if(k==='cric'){pumpJack();return;}
    if(k==='secours'&&Y.step==='secours'){putSpareWheel();return;}
    if(k==='degonfle'){Y.pres=Math.max(0,Y.pres-.2);noise(.3,.12,'highpass',3000);const gg=$('gaGauge');if(gg)gg.innerHTML=gauge();return;}
    if(k==='okp'){if(Y.pres>2.6)say('Trop gonflé : le pneu devient dur, il touche moins la route et glisse plus. Dégonfle un peu.',false);else if(Y.pres<1.9)say('Pas assez gonflé : le pneu s\'écrase, chauffe et s\'use vite. Continue.',false);else finish();return;}
    if(k==='again')tyreTab();
  };

  GA.down=e=>{
    const p=e.target.closest('#gPump');if(p&&Y.step==='gonfler'){Y.pump=1;return;}
    if(!A&&Y.step==='savon'&&Y.tool==='eponge'&&e.target.closest('#gaWh')){Y.sp=1;GA.move(e);return;}
    if(Y.step==='enlever'&&(A||Y.nuts.every(x=>x==='o'))&&e.target.closest('#gaFlatWh')){
      const sv=$('gaWh');if(!sv)return;Y.dragWh=1;Y.whStart=svgPt(sv,e).x;try{e.target.setPointerCapture(e.pointerId);}catch(_){}return;
    }
    if(Y.step==='secours'&&e.target.closest('#gaSpare')){Y.dragSp=1;try{e.target.setPointerCapture(e.pointerId);}catch(_){}return;}
  };
  GA.move=e=>{
    const sv=$('gaWh');if(!sv)return;
    if(Y.dragWh){
      const pt=svgPt(sv,e);Y.whDx=Math.max(-140,Math.min(180,pt.x-Y.whStart));
      const fw=$('gaFlatWh');if(fw)fw.setAttribute('transform',`translate(${Y.whDx.toFixed(1)} 0)`);
      if(Math.abs(Y.whDx)>85){Y.dragWh=0;takeOffWheel();}
      return;
    }
    if(Y.dragSp){
      const pt=svgPt(sv,e);Y.spX=Math.max(90,Math.min(410,pt.x));Y.spY=Math.max(90,Math.min(360,pt.y));
      const sp=$('gaSpare');if(sp)sp.setAttribute('transform',`translate(${Y.spX.toFixed(1)} ${Y.spY.toFixed(1)})`);
      if(Math.hypot(Y.spX-146,Y.spY-244)<88){Y.dragSp=0;putSpareWheel();}
      return;
    }
    if(!Y.sp)return;
    const p=svgPt(sv,e),d=Math.hypot(p.x-240,p.y-244);if(d<110||d>195)return;
    const nx=240+Math.cos(Y.nail*Math.PI/180)*150,ny=244+Math.sin(Y.nail*Math.PI/180)*140,near=Math.hypot(p.x-nx,p.y-ny)<46;
    Y.soap.push([p.x,p.y,near,near?Math.round(9+Math.random()*11):10]);if(Y.soap.length>54)Y.soap.shift();if(Math.random()<.3)noise(.06,.05,'highpass',3000);
    if(near&&!Y.found){Y.found=1;Y.sp=0;sfx.ding();draw();say('Des bulles de savon ! L\'air sort par là : un clou est planté dans le pneu. C\'est comme ça que les garagistes trouvent les fuites.',false);gaLater(()=>{Y.soap=[];go2('desserrer');Y.tool='cle';draw();},2600);return;}
    if(Math.random()<.5)sv.innerHTML=wheel();
  };
  GA.up=()=>{
    Y.pump=0;Y.sp=0;
    if(Y.dragWh){Y.dragWh=0;Y.whDx=0;const fw=$('gaFlatWh');if(fw)fw.setAttribute('transform','translate(0 0)');}
    if(Y.dragSp){Y.dragSp=0;Y.spX=386;Y.spY=260;const sp=$('gaSpare');if(sp)sp.setAttribute('transform','translate(386 260)');}
  };
  gaEvery(()=>{if(!Y.pump||Y.step!=='gonfler')return;Y.pres=Math.min(A?2.2:4,Y.pres+.06);gsnd.pump();const gg=$('gaGauge');if(gg)gg.innerHTML=gauge();if(A&&Y.pres>=2.2)finish();},100);
  const finish=()=>{if(Y.step==='fini')return;Y.pump=0;sfx.fanfare();burst($('gaWork'),['⭐','✨'],10,220);const st=gaDone('pneu','g_pneu',true);
    Y.step='fini';draw();say(T('Bravo, la roue est changée et bien gonflée !'+(st?' Une étoile !':''),'Roue changée, '+Y.pres.toFixed(1).replace('.',',')+' bar : parfait !'+(st?' +1 étoile.':'')+' Pense à faire réparer le pneu crevé : la roue de secours est faite pour dépanner.'));};
}

/* =========================================================================
 * 6. PEINTURE AU PISTOLET + POCHOIRS + PLAQUE + VOITURE DEVANT LA MAISON
 * ========================================================================= */
const STENCILS=[['stripe','Bandes'],['star','Étoiles'],['paw','Wanji'],['flower','Fleurs']];
function stencilSVG(c){
  const P=GA_P;
  return (c.stencils||[]).map(s=>{
    const col=s.col||'#ffd23a';
    if(s.t==='stripe')return `<g opacity=".92"><path d="M46 154 H406 M46 168 H406" stroke="${col}" stroke-width="8"/><path d="M180 82 H290" stroke="${col}" stroke-width="9"/></g>`;
    if(s.t==='star')return [[128,150,15],[220,152,18],[308,150,15]].map(([x,y,r])=>`<path d="M${x} ${y-r} l${r*.3} ${r*.65} l${r*.7} ${r*.1} l${-r*.52} ${r*.48} l${r*.14} ${r*.68} l${-r*.62} ${-r*.34} l${-r*.62} ${r*.34} l${r*.14} ${-r*.68} l${-r*.52} ${-r*.48} l${r*.7} ${-r*.1} Z" fill="${col}" stroke="${P}" stroke-width="2" stroke-linejoin="round"/>`).join('');
    if(s.t==='paw')return [[136,154,.9],[228,152,1.05],[312,155,.9]].map(([x,y,sc])=>`<g transform="translate(${x} ${y}) scale(${sc})"><ellipse cx="0" cy="5" rx="9" ry="7" fill="${col}" stroke="${P}" stroke-width="2"/><circle cx="-10" cy="-4" r="3.8" fill="${col}" stroke="${P}" stroke-width="1.8"/><circle cx="-3.5" cy="-9" r="3.8" fill="${col}" stroke="${P}" stroke-width="1.8"/><circle cx="3.5" cy="-9" r="3.8" fill="${col}" stroke="${P}" stroke-width="1.8"/><circle cx="10" cy="-4" r="3.8" fill="${col}" stroke="${P}" stroke-width="1.8"/></g>`).join('');
    if(s.t==='flower')return [[132,154,.88],[222,152,1],[314,154,.88]].map(([x,y,sc])=>`<g transform="translate(${x} ${y}) scale(${sc})">${[0,72,144,216,288].map(a=>`<circle cx="${(Math.cos(a*Math.PI/180)*9).toFixed(1)}" cy="${(Math.sin(a*Math.PI/180)*9).toFixed(1)}" r="6" fill="${col}" stroke="${P}" stroke-width="1.8"/>`).join('')}<circle r="5.5" fill="#ffd23a" stroke="${P}" stroke-width="1.8"/></g>`).join('');
    return '';
  }).join('');
}

function paintTab(){
  const P=GA_P;
  $('gaWork').innerHTML=`<div id="gaCar"></div><div id="gaPanel"></div>`;
  const gunHTML=()=>`<svg id="gaGun" viewBox="0 0 110 110">
    <path id="gaMist" d="M22 44 L0 26 V62 Z" fill="${GA.color}" opacity=".45"/>
    <rect x="24" y="34" width="44" height="22" rx="7" fill="#dfe6f2" stroke="${P}" stroke-width="3.5"/>
    <rect x="18" y="39" width="10" height="12" rx="3" fill="#ff7a59" stroke="${P}" stroke-width="2.5"/>
    <rect x="34" y="10" width="22" height="26" rx="6" fill="${GA.color}" stroke="${P}" stroke-width="3.2"/>
    <path d="M56 54 L66 86 H50 L44 54 Z" fill="#4e556e" stroke="${P}" stroke-width="3.2" stroke-linejoin="round"/>
  </svg>`;
  const render=()=>{
    const c=CAR_();
    $('gaCar').innerHTML=carSVG(c,{scale:1.46,id:'big'})+gunHTML();
    $('gaPanel').innerHTML=`<div class="paints">${PAINTS.map(col=>`<button class="pcol ${GA.color===col?'sel':''}" data-col="${col}" style="background:${col}" aria-label="Couleur"></button>`).join('')}</div>
      <div class="pstencils">${STENCILS.map(([k,n])=>`<button class="pst ${(c.stencils||[]).some(s=>s.t===k)?'on':''}" data-st="${k}">${GA_IC(k)}<span>${n}</span></button>`).join('')}</div>
      <div class="ghint">${T('Choisis une couleur et peins ta voiture ! Elle sera garée devant la maison.','Pistolet, pot entier ou pochoirs : ta voiture peinte t\'attendra devant le garage !')}</div>
      <div class="frow"><button class="btn b-blue" id="gaFill">${GA_IC('bucket')}<span>Tout peindre</span></button><button class="btn b-grey" id="gaErase">${GA_IC('sponge')}<span>Effacer</span></button></div>`;
  };
  render();say(T('Peins ta voiture ! Elle t\'attendra devant la maison.','Peinture & pochoirs : personnalise ta voiture, tu la retrouveras garée devant le garage !'));
  let spr=0;
  GA.tap=e=>{
    const c=CAR_(),col=e.target.closest('[data-col]');
    if(col){GA.color=col.dataset.col;sfx.pop();render();return;}
    const st=e.target.closest('[data-st]');
    if(st){
      const k=st.dataset.st,idx=c.stencils.findIndex(x=>x.t===k);
      if(idx>=0)c.stencils.splice(idx,1);else c.stencils.push({t:k,col:GA.color===c.col?'#ffffff':GA.color});
      sfx.stick();saveDB();render();award('g_peinture');return;
    }
    if(e.target.closest('#gaFill')){c.col=GA.color;c.dots=[];sfx.splash();saveDB();render();return;}
    if(e.target.closest('#gaErase')){c.dots=[];c.stencils=[];sfx.squish();saveDB();render();}
  };
  const spray=e=>{
    const box=$('gaCar'),svg=box&&box.querySelector('svg:not(#gaGun)'),gun=$('gaGun');if(!svg)return;
    const r=svg.getBoundingClientRect(),br=box.getBoundingClientRect(),c=CAR_();
    const gx=e.clientX-br.left-12,gy=e.clientY-br.top-44;
    if(gun){gun.classList.add('show');gun.style.transform=`translate(${gx.toFixed(0)}px,${gy.toFixed(0)}px)`;}
    const x=-40+(e.clientX-r.left)/r.width*470,y=(e.clientY-r.top)/r.height*260;
    if(c.dots.length>600)c.dots.shift();
    const rad=Math.round(rnd(6,13));
    c.dots.push([Math.round(x),Math.round(y),GA.color,rad]);
    if(Math.random()<.3)noise(.05,.05,'highpass',4000);
    const g=svg.querySelector('g[data-dots]');if(g)g.insertAdjacentHTML('beforeend',`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad}" fill="${GA.color}" opacity=".88"/>`);
    if(c.dots.length>=40)award('g_peinture');
  };
  GA.down=e=>{if(e.target.closest('#gaCar')){spr=1;spray(e);}};
  GA.move=e=>{if(spr)spray(e);};
  GA.up=()=>{if(spr){spr=0;const gun=$('gaGun');if(gun)gun.classList.remove('show');saveDB();}};
}

function bodyPath(){return 'M50 160 q0 -26 30 -30 l60 -8 q30 -40 80 -40 h50 q40 0 66 40 l40 8 q24 4 24 30 v30 h-350z';}
function carSVG(c,{scale=1,driver=true,id='car'}={}){
  const P=GA_P,bp=bodyPath(),plate=carPlate();
  const wheel=x=>`<g class="wheel" transform="translate(${x} 186)"><g class="wspin"><circle r="30" fill="url(#car3Tyre)" stroke="${P}" stroke-width="3.8"/><circle r="18" fill="#dfe6f2" stroke="${P}" stroke-width="2.8"/><line x1="-14" y1="0" x2="14" y2="0" stroke="${P}" stroke-width="3.5"/><line x1="0" y1="-14" x2="0" y2="14" stroke="${P}" stroke-width="3.5"/><circle r="6" fill="#ff7a59" stroke="${P}" stroke-width="2.2"/></g></g>`;
  const drv=driver?`<g transform="translate(206 70) scale(.36)">${avatar(S.player||'anna').replace('<svg viewBox="0 0 200 200">','<svg viewBox="0 0 200 200" width="200" height="200">').replace(/<circle cx="100" cy="100" r="99"[^>]*\/>/,'')}</g>`:'';
  const win=`<path d="M150 124 q24 -32 66 -32 h40 q30 0 52 32 Z" fill="#bfe3ff" stroke="${P}" stroke-width="3.5"/>`;
  return `<svg viewBox="-40 0 470 250" style="width:${Math.round(470*scale)}px;height:${Math.round(250*scale)}px;overflow:visible"><defs><clipPath id="cl_${id}"><path d="${bp}"/></clipPath><clipPath id="wl_${id}"><path d="M150 124 q24 -32 66 -32 h40 q30 0 52 32 Z"/></clipPath></defs>
  <ellipse cx="224" cy="216" rx="164" ry="12" fill="${P}" opacity=".14"/>
  <g><path d="${bp}" fill="${c.col}" stroke="${P}" stroke-width="4.5" stroke-linejoin="round"/>
  <g clip-path="url(#cl_${id})" data-dots="1">${(c.dots||[]).map(d=>`<circle cx="${d[0]}" cy="${d[1]}" r="${d[3]||9}" fill="${d[2]}" opacity=".88"/>`).join('')}${stencilSVG(c)}</g>
  <path d="${bp}" fill="url(#car3Shade)"/><path d="${bp}" fill="none" stroke="${P}" stroke-width="4.5" stroke-linejoin="round"/>
  <!-- Phare avant, feu arrière, poignée & plaque personnalisée -->
  <ellipse cx="390" cy="156" rx="10" ry="7" fill="#fff6b0" stroke="${P}" stroke-width="2.8"/>
  <rect x="52" y="148" width="12" height="16" rx="4" fill="#ff4949" stroke="${P}" stroke-width="2.4"/>
  <rect x="210" y="138" width="18" height="6" rx="3" fill="#e6ecf7" stroke="${P}" stroke-width="2"/>
  <g transform="translate(186 158)"><rect x="0" y="0" width="76" height="22" rx="5" fill="#fff" stroke="${P}" stroke-width="2.4"/><rect x="0" y="0" width="10" height="22" rx="4" fill="#2f62c2"/><text x="42" y="15.5" text-anchor="middle" font-size="11.5" font-weight="900" fill="${P}">${plate}</text></g>
  ${win}<g clip-path="url(#wl_${id})">${drv}</g><path d="M150 124 q24 -32 66 -32 h40 q30 0 52 32 Z" fill="#bfe3ff" opacity=".25" stroke="${P}" stroke-width="3.5"/></g>
  ${wheel(110)}${wheel(320)}</svg>`;
}

/* Miniature de la voiture peinte garée devant le garage sur la Maison (hubSVG) */
function hubCarSVG(){
  if(!S.player||typeof roomOpen!=='function'||!roomOpen('garage'))return '';
  const c=CAR_(),P=GA_P,bp=bodyPath(),plate=carPlate();
  return `<g id="hubCar" transform="translate(932 536) scale(.43)">
    <defs><clipPath id="cl_hubcar"><path d="${bp}"/></clipPath></defs>
    <ellipse cx="225" cy="214" rx="166" ry="15" fill="${P}" opacity=".22"/>
    <path d="${bp}" fill="${c.col}" stroke="${P}" stroke-width="6.5" stroke-linejoin="round"/>
    <g clip-path="url(#cl_hubcar)">${(c.dots||[]).slice(-80).map(d=>`<circle cx="${d[0]}" cy="${d[1]}" r="${d[3]||9}" fill="${d[2]}" opacity=".9"/>`).join('')}${stencilSVG(c)}</g>
    <path d="${bp}" fill="url(#car3Shade)"/><path d="${bp}" fill="none" stroke="${P}" stroke-width="6.5" stroke-linejoin="round"/>
    <path d="M150 124 q24 -32 66 -32 h40 q30 0 52 32 Z" fill="#dff3ff" stroke="${P}" stroke-width="5.5"/>
    <ellipse cx="388" cy="156" rx="10" ry="7" fill="#fff6b0" stroke="${P}" stroke-width="3.5"/>
    <rect x="53" y="148" width="12" height="16" rx="4" fill="#ff4949" stroke="${P}" stroke-width="3"/>
    <rect x="176" y="152" width="96" height="28" rx="6" fill="#fff" stroke="${P}" stroke-width="4"/><text x="224" y="172" text-anchor="middle" font-size="17" font-weight="900" fill="${P}">${plate}</text>
    <g transform="translate(110 186)"><circle r="30" fill="#303442" stroke="${P}" stroke-width="5.5"/><circle r="14" fill="#dfe6f2" stroke="${P}" stroke-width="3.5"/></g>
    <g transform="translate(320 186)"><circle r="30" fill="#303442" stroke="${P}" stroke-width="5.5"/><circle r="14" fill="#dfe6f2" stroke="${P}" stroke-width="3.5"/></g>
  </g>`;
}

/* =========================================================================
 * 7. FICHE DE RÉVISION / CONTRÔLE TECHNIQUE (fil conducteur optionnel)
 * ========================================================================= */
function ctTab(){
  const g=GAD(),c=CAR_(),list=lumList(),lumN=list.filter(l=>g.lum[l.id]).length,lumNeed=isA()?2:3;
  const items=[
    {k:'start',ic:'lights',n:'Voyants & Démarrage',ok:!!g.done.start,sub:g.done.start?'Moteur OK':'Démarre la voiture'},
    {k:'capot',ic:'oil',n:'Sous le capot',ok:!!g.done.capot,sub:g.done.capot?'Niveaux vérifiés':'Fais la révision'},
    {k:'pneu',ic:'wheel',n:'Pneu & Pression',ok:!!g.done.pneu,sub:g.done.pneu?'Roue prête':'Change et gonfle le pneu'},
    {k:'lum',ic:'blR',n:`Feux & Lumières (${Math.min(lumN,lumNeed)}/${lumNeed})`,ok:lumN>=lumNeed,sub:lumN>=lumNeed?'Feux validés':'Teste les feux'}
  ];
  const allOk=items.every(x=>x.ok);
  $('gaWork').innerHTML=`<div class="gctwrap">
    <div class="gctcar">
      ${carSVG(c,{scale:.84,id:'ct'})}
      <div class="gctplate">${carPlate()}</div>
      <div class="gmx" style="text-align:center">${T('Prépare ta voiture pour livrer les bonnes choses au Marché !','Contrôle Technique : vérifie ces 4 points pour préparer la voiture à livrer au Marché.')}</div>
    </div>
    <div class="gctboard">
      <div class="gctclip"></div>
      <div class="gmh">Fiche de Révision · Contrôle Technique</div>
      ${items.map(it=>`<div class="gctrow ${it.ok?'ok':''}">
        ${GA_IC(it.ok?'check':it.ic)}
        <div><div>${it.n}</div><div style="font-size:14px;font-weight:700;opacity:.72">${it.sub}</div></div>
        <button class="btn ${it.ok?'b-grey':'b-orange'}" data-go="${it.k}">${it.ok?'Revoir':'Y aller'}</button>
      </div>`).join('')}
      ${allOk?`<div class="gctstamp">PRÊTE POUR LE MARCHÉ !</div><button class="btn b-green" id="gaDeliver" style="margin-top:8px;height:64px;font-size:22px">Livrer au Marché !</button>`:''}
    </div>
  </div>`;
  if(allOk){
    const st=firstStar('ga_ct'+AB());
    if(st){sfx.fanfare();burst($('gaWork'),['✨','⭐'],10,200);}
    say(T('Bravo ! Ta voiture a son tampon vert : touche le bouton vert pour livrer au Marché !'+(st?' Une étoile !':''),'Contrôle technique validé ! Ta voiture est prête : livre tes fromages et ton miel au Marché !'+(st?' +1 étoile.':'')),T(undefined,'Prête !'));
  }else{
    const next=items.find(x=>!x.ok);
    say(T('Regarde la fiche : commence par '+next.n+' !','Fiche de révision : valide les 4 points pour obtenir le tampon vert « Prête ! ».'));
  }
  GA.tap=e=>{
    if(e.target.closest('#gaDeliver')){
      const carBox=$('gaWork').querySelector('.gctcar');
      const v=V_(),f=F_();
      const chKey=Object.keys(f.stock||{}).find(k=>f.stock[k]>0);
      let cargo='un panier de produits frais';
      let gain=0;/* la livraison remplit la tirelire de l'étal (v70) */
      const et=k=>isA()?ETP[k].a*100:ETP[k].p;
      if(chKey){f.stock[chKey]--;cargo='un '+CH[chKey].n;gain=et('ch_'+chKey);}
      else if(v.honey>0){v.honey--;cargo='un pot de miel du rucher';gain=et('miel');}
      if(gain)v.tire=(v.tire||0)+gain;
      v.served=(v.served||0)+2;P().deliveries=(P().deliveries||0)+1;saveDB();
      gsnd.honk();sfx.fanfare();
      if(carBox)carBox.animate([{transform:'translateX(0)'},{transform:'translateX(90px)'},{transform:'translateX(0)'}],{duration:900,easing:'ease-in-out'});
      burst($('gaWork'),['✨','⭐','🧺'],12,200);
      const st2=firstStar('ga_deliver'+AB());
      if(vOpen('marche'))award('m_client');
      say(T(`Vroum ! Tu as livré ${cargo} au Marché !`+(st2?' Une étoile !':''),`Livraison réussie : ${cargo} livré au Marché (+2 clients servis${gain?', + '+euroS(gain)+' dans ta tirelire':''} !)`+(st2?' +1 étoile !':'')),T('Livré !','Livraison réussie !'));
      return;
    }
    const b=e.target.closest('[data-go]');if(!b)return;
    sfx.click();GA.tab=b.dataset.go;renderGaTabs();openGaTab(GA.tab);
  };
}

