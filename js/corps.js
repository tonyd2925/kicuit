/* =========================================================================
 * CORPS HUMAIN : Le Labo & Cabinet du Corps (module extrait en v53)
 * - Zéro filtre SVG, zéro innerHTML dans les boucles d'animation
 * - Compatibilité totale sauvegardes P().cb et 28 autocollants Corps
 * ========================================================================= */
const COR_P='#3b2f5c';

/* Icônes dessinées #3b2f5c pour tout l'atelier Corps humain (zéro emoji UI) */
function COR_IC(k,cls='cic'){
  const P=COR_P,m={
    xray:`<circle cx="18" cy="18" r="11" fill="#183268" stroke="${P}" stroke-width="2.8"/><path d="M18 11 V25 M13 15 H23 M14 20 H22" stroke="#dff0ff" stroke-width="2.4" stroke-linecap="round"/><line x1="26" y1="26" x2="35" y2="35" stroke="${P}" stroke-width="5" stroke-linecap="round"/><line x1="26" y1="26" x2="35" y2="35" stroke="#4c8dff" stroke-width="2.5" stroke-linecap="round"/>`,
    quiz:`<circle cx="20" cy="20" r="14" fill="#ffd23a" stroke="${P}" stroke-width="2.6"/><text x="20" y="27" text-anchor="middle" font-size="22" font-weight="900" fill="${P}">?</text>`,
    replay:`<path d="M29 15 A10 10 0 1 0 30 23" fill="none" stroke="${P}" stroke-width="3.4" stroke-linecap="round"/><path d="M24 15 H32 V7" fill="none" stroke="${P}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    apple:`<path d="M20 12 C12 9 7 15 8 23 C9 31 15 35 20 33 C25 35 31 31 32 23 C33 15 28 9 20 12 Z" fill="#ff5a5a" stroke="${P}" stroke-width="2.6"/><path d="M20 12 Q22 6 26 6" fill="none" stroke="#7a4c28" stroke-width="2.8" stroke-linecap="round"/><ellipse cx="26" cy="9" rx="5" ry="2.8" fill="#4dc46a" stroke="${P}" stroke-width="1.8" transform="rotate(-24 26 9)"/>`,
    tooth:`<path d="M11 10 Q20 6 29 10 Q32 20 27 32 Q24 35 22 27 Q20 23 18 27 Q16 35 13 32 Q8 20 11 10 Z" fill="#fff" stroke="${P}" stroke-width="2.6" stroke-linejoin="round"/>`,
    down:`<path d="M20 7 V29 M11 21 L20 31 L29 21" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>`,
    swirl:`<path d="M20 20 m0 -12 a12 12 0 1 1 -10 6 a8 8 0 1 1 7 4 a4 4 0 1 1 -3 -2" fill="none" stroke="#e2566e" stroke-width="3" stroke-linecap="round"/>`,
    lungs:`<path d="M18 12 C10 12 6 20 7 29 C8 34 14 35 18 32 Z M22 12 C30 12 34 20 33 29 C32 34 26 35 22 32 Z" fill="#ff9fb8" stroke="${P}" stroke-width="2.4"/><path d="M20 5 V16 M20 14 L14 19 M20 14 L26 19" stroke="${P}" stroke-width="2.6" stroke-linecap="round"/>`,
    heart:`<path d="M20 34 C7 24 6 13 13 9 C17 7 20 11 20 13 C20 11 23 7 27 9 C34 13 33 24 20 34 Z" fill="#ff4d6d" stroke="${P}" stroke-width="2.6" stroke-linejoin="round"/>`,
    walk:`<circle cx="21" cy="8" r="4" fill="#ffd9bf" stroke="${P}" stroke-width="2.2"/><path d="M20 13 L18 23 L13 34 M18 23 L25 33 M14 18 L20 15 L26 19" fill="none" stroke="${P}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
    run:`<circle cx="23" cy="8" r="4" fill="#ffd9bf" stroke="${P}" stroke-width="2.2"/><path d="M21 13 L17 22 L10 31 M17 22 L25 26 L28 34 M12 16 L20 14 L28 17" fill="none" stroke="#ff7a59" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    sprint:`<path d="M5 14 H13 M3 20 H11 M5 26 H12" stroke="#4c8dff" stroke-width="2.6" stroke-linecap="round"/><circle cx="26" cy="8" r="4" fill="#ffd9bf" stroke="${P}" stroke-width="2.2"/><path d="M24 13 L19 21 L12 28 M19 21 L28 24 L32 33 M15 15 L24 13 L32 16" fill="none" stroke="#e83b3b" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    sleep:`<path d="M25 8 A12 12 0 1 0 25 32 A8 12 0 1 1 25 8 Z" fill="#ffd25a" stroke="${P}" stroke-width="2.5"/><text x="27" y="18" font-size="11" font-weight="900" fill="${P}">z</text><text x="32" y="12" font-size="9" font-weight="900" fill="${P}">Z</text>`,
    check:`<circle cx="20" cy="20" r="14" fill="#4dc46a" stroke="${P}" stroke-width="2.6"/><path d="M13 20 L18 25 L28 14" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`,
    trophy:`<path d="M12 8 H28 V17 A8 8 0 0 1 12 17 Z" fill="#ffd23a" stroke="${P}" stroke-width="2.6"/><path d="M12 11 H7 A4 4 0 0 0 11 18 M28 11 H33 A4 4 0 0 1 29 18" fill="none" stroke="${P}" stroke-width="2.4"/><path d="M20 25 V31 M13 31 H27" stroke="${P}" stroke-width="3" stroke-linecap="round"/>`,
    plate:`<circle cx="20" cy="20" r="14" fill="#fff" stroke="${P}" stroke-width="2.6"/><circle cx="20" cy="20" r="9" fill="#fff4e0" stroke="#e0c8a0" stroke-width="2"/>`,
    ear:`<path d="M24 8 C14 8 11 16 13 24 C14 29 18 33 23 32 C27 31 27 26 24 25" fill="#ffd9bf" stroke="${P}" stroke-width="2.8" stroke-linecap="round"/><path d="M23 14 C18 14 17 20 20 23" fill="none" stroke="${P}" stroke-width="2.4" stroke-linecap="round"/>`,
    eye:`<path d="M5 20 Q20 7 35 20 Q20 33 5 20 Z" fill="#fff" stroke="${P}" stroke-width="2.6"/><circle cx="20" cy="20" r="7" fill="#4c8dff" stroke="${P}" stroke-width="2"/><circle cx="20" cy="20" r="3.4" fill="${P}"/><circle cx="18" cy="18" r="1.5" fill="#fff"/>`,
    tongue:`<path d="M8 14 Q20 10 32 14 Q32 33 20 34 Q8 33 8 14 Z" fill="#ff7a96" stroke="${P}" stroke-width="2.6"/><line x1="20" y1="14" x2="20" y2="29" stroke="${P}" stroke-width="2.2" stroke-linecap="round"/>`,
    hand:`<path d="M12 33 V16 C12 13 16 13 16 16 V10 C16 7 20 7 20 10 V8 C20 5 24 5 24 8 V12 C24 9 28 9 28 12 V21 L32 17 C34 15 36 18 34 21 L28 31 C26 34 16 35 12 33 Z" fill="#ffd9bf" stroke="${P}" stroke-width="2.4" stroke-linejoin="round"/>`,
    nose:`<path d="M21 8 C19 16 14 22 14 27 C14 31 19 33 25 31 C28 30 28 26 25 24" fill="#ffd9bf" stroke="${P}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
    sun:`<circle cx="20" cy="20" r="8" fill="#ffd23a" stroke="${P}" stroke-width="2.4"/>${[0,45,90,135,180,225,270,315].map(a=>`<line x1="${(20+Math.cos(a*Math.PI/180)*11).toFixed(1)}" y1="${(20+Math.sin(a*Math.PI/180)*11).toFixed(1)}" x2="${(20+Math.cos(a*Math.PI/180)*15).toFixed(1)}" y2="${(20+Math.sin(a*Math.PI/180)*15).toFixed(1)}" stroke="#ff9a3c" stroke-width="2.6" stroke-linecap="round"/>`).join('')}`,
    lamp:`<path d="M13 18 A8 8 0 1 1 27 18 C27 22 24 23 24 27 H16 C16 23 13 22 13 18 Z" fill="#fff29a" stroke="${P}" stroke-width="2.4"/><rect x="16" y="27" width="8" height="5" rx="2" fill="#9aa6bf" stroke="${P}" stroke-width="2"/>`,
    moon:`<path d="M24 9 A11 11 0 1 0 24 31 A8 11 0 1 1 24 9 Z" fill="#ffe680" stroke="${P}" stroke-width="2.4"/>`,
    speaker:`<path d="M8 15 H14 L22 9 V31 L14 25 H8 Z" fill="#fff" stroke="${P}" stroke-width="2.6" stroke-linejoin="round"/><path d="M26 14 Q31 20 26 26 M30 10 Q37 20 30 30" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>`,
    pinch:`<path d="M12 24 C10 18 14 14 18 18 L24 12 C27 10 31 13 28 17 L23 22 L28 24 C31 26 29 31 25 30 L15 28 Z" fill="#ffd9bf" stroke="${P}" stroke-width="2.6" stroke-linejoin="round"/><path d="M8 10 L14 15 M32 9 L26 14" stroke="#ff5a5a" stroke-width="2.6" stroke-linecap="round"/>`,
    paw:`<ellipse cx="20" cy="25" rx="9" ry="7" fill="#d99464" stroke="${P}" stroke-width="2.4"/><circle cx="11" cy="15" r="3.6" fill="#d99464" stroke="${P}" stroke-width="2.2"/><circle cx="17" cy="11" r="3.6" fill="#d99464" stroke="${P}" stroke-width="2.2"/><circle cx="24" cy="11" r="3.6" fill="#d99464" stroke="${P}" stroke-width="2.2"/><circle cx="29" cy="15" r="3.6" fill="#d99464" stroke="${P}" stroke-width="2.2"/>`,
    illu:`<circle cx="20" cy="20" r="6" fill="#ff8a34" stroke="${P}" stroke-width="2.2"/>${[0,60,120,180,240,300].map(a=>`<circle cx="${(20+Math.cos(a*Math.PI/180)*13).toFixed(1)}" cy="${(20+Math.sin(a*Math.PI/180)*13).toFixed(1)}" r="3.8" fill="#6cc4ff" stroke="${P}" stroke-width="1.8"/>`).join('')}`,
    back:`<path d="M25 9 L13 20 L25 31" fill="none" stroke="${P}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`
  };
  return `<svg class="${cls}" viewBox="0 0 40 40" aria-hidden="true">${m[k]||''}</svg>`;
}

/* Sprites SVG dessinés #3b2f5c pour les 8 aliments du Voyage du repas (whole / chewed / chyme) */
function corFoodSVG(id,stage='whole',cls='cic'){
  const P=COR_P;
  if(stage==='chyme'){
    const col={pomme:'#f2c58a',carotte:'#f0a55a',pain:'#e2c18a',oeuf:'#f5dc82',fromage:'#f2c95a',crepe:'#e8c07a',bonbon:'#f2a8c2',chocolat:'#a87454'}[id]||'#e8c488';
    return `<svg class="${cls}" viewBox="0 0 60 60" aria-hidden="true"><path d="M14 34 Q10 18 28 16 Q46 14 48 30 Q50 46 30 46 Q16 46 14 34 Z" fill="${col}" stroke="${P}" stroke-width="3"/><circle cx="24" cy="27" r="4.5" fill="#fff" opacity=".45"/><circle cx="37" cy="34" r="3.5" fill="#fff" opacity=".35"/></svg>`;
  }
  if(stage==='chewed'){
    const col={pomme:'#ff6e6e',carotte:'#ff963a',pain:'#e5b572',oeuf:'#fff5d6',fromage:'#ffd448',crepe:'#f2c27a',bonbon:'#ff7fb0',chocolat:'#7a4c32'}[id]||'#ff9a5a';
    return `<svg class="${cls}" viewBox="0 0 60 60" aria-hidden="true">
      <circle cx="30" cy="30" r="24" fill="#d4f0ff" stroke="#7cc8ff" stroke-width="2.5" opacity=".75"/>
      <path d="M15 26 Q18 14 30 16 Q42 18 42 28 Q38 40 24 38 Q14 36 15 26 Z" fill="${col}" stroke="${P}" stroke-width="2.8"/>
      <circle cx="36" cy="36" r="8" fill="${col}" stroke="${P}" stroke-width="2.5"/>
      <circle cx="20" cy="38" r="6" fill="${col}" stroke="${P}" stroke-width="2.4"/>
      <circle cx="22" cy="18" r="3.5" fill="#fff" opacity=".85"/><circle cx="43" cy="24" r="2.8" fill="#fff" opacity=".85"/>
    </svg>`;
  }
  const m={
    pomme:`<path d="M30 17 C17 13 10 22 12 35 C14 47 22 53 30 49 C38 53 46 47 48 35 C50 22 43 13 30 17 Z" fill="#ff5a5a" stroke="${P}" stroke-width="3.2"/><path d="M30 17 Q32 8 38 7" fill="none" stroke="#7a4c28" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="40" cy="12" rx="8" ry="4.5" fill="#4dc46a" stroke="${P}" stroke-width="2.4" transform="rotate(-24 40 12)"/><ellipse cx="22" cy="27" rx="4" ry="8" fill="#fff" opacity=".32" transform="rotate(-14 22 27)"/>`,
    carotte:`<path d="M16 46 L38 14 Q46 18 46 26 L20 50 Q14 52 16 46 Z" fill="#ff8a34" stroke="${P}" stroke-width="3.2" stroke-linejoin="round"/><path d="M26 32 L34 38 M32 24 L39 29" stroke="${P}" stroke-width="2.4" stroke-linecap="round"/><path d="M40 16 L46 6 M42 18 L53 12 M44 21 L54 20" stroke="#4dc46a" stroke-width="3.6" stroke-linecap="round"/>`,
    pain:`<path d="M8 38 C8 20 18 14 30 14 C42 14 52 20 52 38 C52 45 46 47 30 47 C14 47 8 45 8 38 Z" fill="#e8b672" stroke="${P}" stroke-width="3.2"/><path d="M18 22 L24 30 M28 20 L34 29 M38 22 L43 30" stroke="#c07f34" stroke-width="3" stroke-linecap="round"/>`,
    oeuf:`<path d="M30 9 C18 9 13 24 14 37 C15 47 22 52 30 52 C38 52 45 47 46 37 C47 24 42 9 30 9 Z" fill="#fff9eb" stroke="${P}" stroke-width="3.2"/><ellipse cx="24" cy="24" rx="4" ry="8" fill="#fff" opacity=".8" transform="rotate(-14 24 24)"/>`,
    fromage:`<path d="M10 38 L34 14 L50 22 V44 H10 Z" fill="#ffd23a" stroke="${P}" stroke-width="3.2" stroke-linejoin="round"/><circle cx="24" cy="36" r="4.5" fill="#e6a61a" stroke="${P}" stroke-width="2"/><circle cx="38" cy="30" r="3.5" fill="#e6a61a" stroke="${P}" stroke-width="2"/><circle cx="42" cy="40" r="3" fill="#e6a61a"/>`,
    crepe:`<ellipse cx="30" cy="40" rx="22" ry="8" fill="#e6ad63" stroke="${P}" stroke-width="3"/><ellipse cx="30" cy="33" rx="22" ry="8" fill="#f2c47d" stroke="${P}" stroke-width="3"/><ellipse cx="30" cy="26" rx="22" ry="8" fill="#fae09e" stroke="${P}" stroke-width="3"/><rect x="24" y="19" width="12" height="8" rx="3" fill="#ffd23a" stroke="${P}" stroke-width="2.2"/>`,
    bonbon:`<path d="M10 22 L20 28 L10 38 Z M50 22 L40 28 L50 38 Z" fill="#ff9ac2" stroke="${P}" stroke-width="2.8" stroke-linejoin="round"/><circle cx="30" cy="30" r="13" fill="#ff5c93" stroke="${P}" stroke-width="3"/><path d="M23 22 Q30 30 24 38 M35 22 Q30 30 36 38" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    chocolat:`<rect x="12" y="12" width="36" height="36" rx="6" fill="#6f412a" stroke="${P}" stroke-width="3.2"/><path d="M12 24 H48 M12 36 H48 M24 12 V48 M36 12 V48" stroke="${P}" stroke-width="2.5"/><path d="M16 16 H21 M28 16 H33" stroke="#9e6446" stroke-width="2.5" stroke-linecap="round"/>`
  };
  return `<svg class="${cls}" viewBox="0 0 60 60" aria-hidden="true">${m[id]||''}</svg>`;
}

function corNutSVG(k,cls='cic'){
  const P=COR_P,m={
    s:`<path d="M23 4 L10 21 H19 L15 36 L30 17 H21 Z" fill="#ffd23a" stroke="${P}" stroke-width="2.6" stroke-linejoin="round"/>`,
    p:`<path d="M10 28 C10 18 16 13 22 14 C27 15 30 20 30 25 C30 31 24 34 17 34 C12 34 10 31 10 28 Z" fill="#ff7a8a" stroke="${P}" stroke-width="2.6"/><path d="M15 24 Q20 19 25 23" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`,
    g:`<rect x="8" y="13" width="24" height="16" rx="5" fill="#ffb84d" stroke="${P}" stroke-width="2.6"/><path d="M12 18 H28" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".65"/>`,
    w:`<path d="M20 5 C12 16 9 22 9 27 A11 11 0 0 0 31 27 C31 22 28 16 20 5 Z" fill="#6ec8ff" stroke="${P}" stroke-width="2.6"/><ellipse cx="16" cy="24" rx="2.4" ry="4.5" fill="#fff" opacity=".7" transform="rotate(-14 16 24)"/>`,
    f:`<path d="M10 31 C10 15 22 8 33 9 C32 22 25 32 10 31 Z" fill="#5cc46a" stroke="${P}" stroke-width="2.6" stroke-linejoin="round"/><path d="M10 31 L27 14" stroke="${P}" stroke-width="2.2" stroke-linecap="round"/>`
  };
  return `<svg class="${cls}" viewBox="0 0 40 40" aria-hidden="true">${m[k]||''}</svg>`;
}

function corBactSVG(i=0){
  const P=COR_P,cols=['#55d6a6','#6cc4ff','#a988f5'];
  return `<svg viewBox="0 0 56 56" style="width:52px;height:52px" aria-hidden="true">
    <path d="M16 14 L10 7 M40 14 L46 7" stroke="${P}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="9" cy="6" r="3" fill="#ffd23a" stroke="${P}" stroke-width="2"/><circle cx="47" cy="6" r="3" fill="#ffd23a" stroke="${P}" stroke-width="2"/>
    <rect x="8" y="14" width="40" height="30" rx="15" fill="${cols[i%3]}" stroke="${P}" stroke-width="3.4"/>
    <circle cx="21" cy="27" r="3.4" fill="${P}"/><circle cx="35" cy="27" r="3.4" fill="${P}"/>
    <circle cx="20" cy="26" r="1.2" fill="#fff"/><circle cx="34" cy="26" r="1.2" fill="#fff"/>
    <path d="M22 35 Q28 40 34 35" fill="none" stroke="${P}" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`;
}

function corToilSVG(){
  const P=COR_P;
  return `<svg viewBox="0 0 220 210" style="width:210px;height:200px" aria-hidden="true">
    <ellipse cx="110" cy="196" rx="64" ry="10" fill="${P}" opacity=".14"/>
    <rect x="64" y="20" width="92" height="74" rx="14" fill="#ffffff" stroke="${P}" stroke-width="4.5"/>
    <rect x="58" y="14" width="104" height="16" rx="7" fill="#eef4fc" stroke="${P}" stroke-width="4"/>
    <circle cx="110" cy="22" r="5" fill="#9aa6bf" stroke="${P}" stroke-width="2"/>
    <path d="M52 98 H168 C168 148 144 166 134 170 L142 192 H78 L86 170 C76 166 52 148 52 98 Z" fill="#ffffff" stroke="${P}" stroke-width="4.5" stroke-linejoin="round"/>
    <ellipse cx="110" cy="98" rx="58" ry="15" fill="#dff3ff" stroke="${P}" stroke-width="4"/>
    <path d="M84 98 q13 -8 26 0 t26 0" fill="none" stroke="#4ca8ff" stroke-width="4" stroke-linecap="round"/>
    <path d="M180 42 L185 52 L196 54 L188 62 L190 72 L180 67 L170 72 L172 62 L164 54 L175 52 Z" fill="#ffd23a" stroke="${P}" stroke-width="2.6"/>
  </svg>`;
}

/* =========================================================================
 * 1. SQUELETTE : SILHOUETTE DOUCE + LAMPE RAYONS X + ARTICULATIONS LUMINEUSES
 * ========================================================================= */
const BONES_RAF=[
  {id:'crane',k:'crane',n:'Crâne',x:215,y:66,w:96,h:104,info:'Il protège le cerveau.'},
  {id:'machoire',k:'machoire',n:'Mâchoire',x:215,y:134,w:66,h:30,info:'Le seul os de la tête qui bouge : pour mâcher et parler.'},
  {id:'cotes',k:'cotes',n:'Côtes',x:215,y:236,w:150,h:128,info:'Une cage qui protège le cœur et les poumons.'},
  {id:'colonne',k:'colonne',n:'Colonne vertébrale',x:215,y:290,w:24,h:200,info:'Des vertèbres empilées : elle te tient debout.'},
  {id:'bassin',k:'bassin',n:'Bassin',x:215,y:404,w:150,h:66,info:'Il porte tout le haut du corps.'},
  {id:'humerusG',k:'long',n:'Humérus',x:112,y:258,w:28,h:126,r:14,info:"L'os du bras, de l'épaule au coude."},
  {id:'humerusD',k:'long',n:'Humérus',x:318,y:258,w:28,h:126,r:-14,info:"L'os du bras, de l'épaule au coude."},
  {id:'radiusG',k:'double',n:'Radius et cubitus',x:88,y:384,w:32,h:118,r:6,info:"Deux os dans l'avant-bras : c'est grâce à eux que tu tournes la main."},
  {id:'radiusD',k:'double',n:'Radius et cubitus',x:342,y:384,w:32,h:118,r:-6,info:"Deux os dans l'avant-bras : c'est grâce à eux que tu tournes la main."},
  {id:'femurG',k:'long',n:'Fémur',x:184,y:512,w:32,h:152,r:5,info:"L'os le plus long et le plus solide du corps !"},
  {id:'femurD',k:'long',n:'Fémur',x:246,y:512,w:32,h:152,r:-5,info:"L'os le plus long et le plus solide du corps !"},
  {id:'tibiaG',k:'double',n:'Tibia et péroné',x:180,y:634,w:32,h:122,info:'Les deux os de la jambe, du genou à la cheville.'},
  {id:'tibiaD',k:'double',n:'Tibia et péroné',x:250,y:634,w:32,h:122,info:'Les deux os de la jambe, du genou à la cheville.'}
];
const BONES_NANA=[
  {id:'tete',k:'tete',n:'La tête',x:215,y:84,w:100,h:134},
  {id:'cage',k:'cage',n:'Les côtes',x:215,y:262,w:156,h:210},
  {id:'bassin',k:'bassin',n:'Le bassin',x:215,y:404,w:150,h:66},
  {id:'brasG',k:'bras',n:'Le bras',x:98,y:318,w:44,h:250,r:10},
  {id:'brasD',k:'bras',n:'Le bras',x:332,y:318,w:44,h:250,r:-10},
  {id:'jambes',k:'jambes',n:'Les jambes',x:215,y:568,w:120,h:270}
];
const BC='url(#b3Bone)',BS=COR_P;
function boneShapes(b,fillCol=BC,strokeCol=BS){
  const {w,h,k}=b,st=`fill="${fillCol}" stroke="${strokeCol}" stroke-width="3.2" stroke-linejoin="round"`;
  const longB=(x,y,ww,hh)=>`<rect x="${x+ww*.32}" y="${y+hh*.08}" width="${ww*.36}" height="${hh*.84}" rx="${ww*.18}" ${st}/><circle cx="${x+ww*.3}" cy="${y+hh*.08}" r="${ww*.22}" ${st}/><circle cx="${x+ww*.7}" cy="${y+hh*.08}" r="${ww*.22}" ${st}/><circle cx="${x+ww*.3}" cy="${y+hh*.92}" r="${ww*.22}" ${st}/><circle cx="${x+ww*.7}" cy="${y+hh*.92}" r="${ww*.22}" ${st}/><rect x="${x+ww*.34}" y="${y+hh*.06}" width="${ww*.32}" height="${hh*.88}" fill="${fillCol}"/>`;
  const dbl=(x,y,ww,hh)=>longB(x-ww*.18,y,ww*.8,hh)+longB(x+ww*.38,y,ww*.8,hh);
  const skull=(x,y,ww,hh)=>`<ellipse cx="${x+ww/2}" cy="${y+hh*.42}" rx="${ww*.46}" ry="${hh*.42}" ${st}/><ellipse cx="${x+ww*.34}" cy="${y+hh*.47}" rx="${ww*.12}" ry="${hh*.1}" fill="${strokeCol}"/><ellipse cx="${x+ww*.66}" cy="${y+hh*.47}" rx="${ww*.12}" ry="${hh*.1}" fill="${strokeCol}"/><circle cx="${x+ww*.32}" cy="${y+hh*.45}" r="3" fill="#fff"/><circle cx="${x+ww*.64}" cy="${y+hh*.45}" r="3" fill="#fff"/><path d="M${x+ww*.5} ${y+hh*.59} l-${ww*.05} ${hh*.1} h${ww*.1}z" fill="${strokeCol}"/>`;
  const jaw=(x,y,ww,hh)=>`<path d="M${x+4} ${y+4} q${ww/2-4} ${hh*1.6} ${ww-8} 0 l-${ww*.12} ${hh*.1} q-${ww*.38} ${hh} -${ww*.76} 0z" ${st}/><g fill="#fff" stroke="${strokeCol}" stroke-width="1.6">${[.3,.42,.54,.66].map(t=>`<rect x="${x+ww*t-4}" y="${y+2}" width="8" height="9" rx="2"/>`).join('')}</g>`;
  const ribs=(x,y,ww,hh)=>{let r='';for(let i=0;i<6;i++){const yy=y+12+i*(hh-24)/5,sp=ww*(.42-.03*Math.abs(i-2));r+=`<path d="M${x+ww/2} ${yy} q-${sp} 0 -${sp} ${hh*.08} M${x+ww/2} ${yy} q${sp} 0 ${sp} ${hh*.08}" fill="none" stroke="${strokeCol}" stroke-width="10" stroke-linecap="round"/><path d="M${x+ww/2} ${yy} q-${sp} 0 -${sp} ${hh*.08} M${x+ww/2} ${yy} q${sp} 0 ${sp} ${hh*.08}" fill="none" stroke="${fillCol}" stroke-width="5.2" stroke-linecap="round"/>`;}
    return r+`<rect x="${x+ww/2-7}" y="${y+6}" width="14" height="${hh*.7}" rx="6" ${st}/>`;};
  const spine=(x,y,ww,hh)=>{let r='';const n=Math.round(hh/18);for(let i=0;i<n;i++)r+=`<rect x="${x+2}" y="${y+i*hh/n+1}" width="${ww-4}" height="${hh/n-3}" rx="4" ${st}/>`;return r;};
  const pelvis=(x,y,ww,hh)=>`<path d="M${x+ww/2} ${y+hh*.2} q-${ww*.5} -${hh*.3} -${ww*.48} ${hh*.4} q${ww*.08} ${hh*.5} ${ww*.3} ${hh*.55} q${ww*.12} -${hh*.3} ${ww*.18} -${hh*.3} q${ww*.06} 0 ${ww*.18} ${hh*.3} q${ww*.22} -${hh*.05} ${ww*.3} -${hh*.55} q${ww*.02} -${hh*.7} -${ww*.48} -${hh*.4}z" ${st}/><circle cx="${x+ww*.32}" cy="${y+hh*.62}" r="${ww*.07}" fill="${strokeCol}" opacity=".35"/><circle cx="${x+ww*.68}" cy="${y+hh*.62}" r="${ww*.07}" fill="${strokeCol}" opacity=".35"/>`;
  if(k==='crane')return skull(0,0,w,h);
  if(k==='machoire')return jaw(0,0,w,h);
  if(k==='cotes')return ribs(0,0,w,h);
  if(k==='colonne')return spine(0,0,w,h);
  if(k==='bassin')return pelvis(0,0,w,h);
  if(k==='long')return longB(0,0,w,h);
  if(k==='double')return dbl(0,0,w,h);
  if(k==='tete')return skull(0,0,w,h*.78)+jaw(w*.22,h*.74,w*.56,h*.24);
  if(k==='cage')return spine(w/2-12,h*.45,24,h*.55)+ribs(0,0,w,h*.62);
  if(k==='bras')return longB(0,0,w,h*.5)+dbl(w*.05,h*.52,w*.9,h*.48);
  if(k==='jambes')return longB(w*.04,0,w*.36,h*.52)+longB(w*.6,0,w*.36,h*.52)+dbl(w*.04,h*.54,w*.36,h*.46)+dbl(w*.6,h*.54,w*.36,h*.46);
  return '';
}
function boneSVG(b){return `<svg viewBox="-12 -12 ${b.w+24} ${b.h+24}" style="width:100%;height:100%;overflow:visible">${boneShapes(b)}</svg>`;}

const CB={left:330,top:108};
const CTABS=[{id:'squelette',n:'Le squelette',ic:'bone'},{id:'voyage',n:'Le voyage du repas',ic:'apple'},{id:'coeur',n:'Cœur et souffle',ic:'heart'},{id:'sens',n:'Les 5 sens',ic:'ear'},{id:'docteur',n:'Docteur Kicuit',ic:'stetho'}];
const CS={tab:'squelette',placed:{},mode:'puzzle',quiz:null,beat:null,raf:0,xray:true,lx:86,ly:114};
const COR_SCOPE=registerRoom('s-corps',{leave(){cStop();document.querySelectorAll('#s-corps .bone').forEach(x=>x.remove());}});
Object.defineProperty(CS,'tm',{get:()=>COR_SCOPE.tm.concat(COR_SCOPE.iv)});
function C_(){const p=P();p.cb=p.cb||{};const c=p.cb;c.foods=c.foods||{};c.sens=c.sens||{};c.cured=c.cured||{};c.trips=c.trips||0;c.bon=c.bon||0;c.pat=c.pat||0;return c;}
function cLater(fn,ms){return COR_SCOPE.later(fn,ms);}
function cEvery(fn,ms){return COR_SCOPE.every(fn,ms);}
function stopBeat(){clearTimeout(CS.beat);CS.beat=null;}
function cStop(){hideAsk();COR_SCOPE.stop();cancelAnimationFrame(CS.raf);CS.raf=0;stopBeat();}
function bonesList(){return isA()?BONES_NANA:BONES_RAF;}

function enterCorps(){go('s-corps');C_();renderCTabs();openCTab(CS.tab);updGift();}
function renderCTabs(){$('cTabs').innerHTML=CTABS.map(t=>`<button class="ctab ${t.id===CS.tab?'on':''}" data-t="${t.id}"><span>${IC(t.ic)}</span>${t.n}</button>`).join('');}
onTap($('cTabs'),e=>{const b=e.target.closest('[data-t]');if(!b)return;const t=b.dataset.t;
  if(isA()){if(t!==CS.tab)askTab(b,t);return;}
  sfx.click();CS.tab=t;renderCTabs();openCTab(t);});
function hideAsk(){clearTimeout(CS.askT);const a=$('cAsk');if(a)a.remove();}
function askTab(b,t){
  hideAsk();sfx.click();b.classList.remove('wig');void b.offsetWidth;b.classList.add('wig');
  const d=document.createElement('button');d.id='cAsk';d.className='cask';d.innerHTML=`<span>${IC(CTABS.find(x=>x.id===t).ic)}</span>${IC('check')}`;
  d.style.top=($('cTabs').offsetTop+b.offsetTop+b.offsetHeight/2-55)+'px';$('s-corps').appendChild(d);
  onTap(d,()=>{hideAsk();sfx.click();CS.tab=t;renderCTabs();openCTab(t);});
  CS.askT=setTimeout(hideAsk,4000);
  say('Tu veux changer de jeu ? Touche le bouton vert.');
}
function openCTab(t){
  cStop();document.querySelectorAll('#s-corps .bone').forEach(x=>x.remove());
  $('cBoard').classList.toggle('hidden',t!=='squelette');$('cBtns').innerHTML='';
  $('cWork').classList.toggle('hidden',t==='squelette');$('cWork').innerHTML='';
  ({squelette:skelStart,voyage:voyStart,coeur:runStart,sens:sensStart,docteur:docStart})[t]();
}
onTap($('cHome'),()=>nanaGuard($('cHome'),()=>{sfx.click();cStop();document.querySelectorAll('#s-corps .bone').forEach(x=>x.remove());enterHub();}));

/* aiguillage unique #cWork */
onTap($('cWork'),e=>{
  const g=k=>e.target.closest(k);let b;
  if((b=g('[data-food]')))return voyPick(b.dataset.food);
  if((b=g('[data-vgo]')))return voyGo(b.dataset.vgo);
  if((b=g('[data-v]')))return runSpeed(+b.dataset.v);
  if(g('#rBreath'))return;
  if((b=g('[data-rgo]')))return runGo(b.dataset.rgo);
  if((b=g('[data-sens]')))return sensOpen(b.dataset.sens);
  if(g('[data-sback]')){sfx.click();return sensStart();}
  if((b=g('[data-sc]')))return sensAnswer(b.dataset.sc);
  if(g('[data-splay]'))return sensPlay();
  if((b=g('[data-light]')))return vueLight(b.dataset.light);
  if((b=g('[data-dogv]')))return vueDog(b.dataset.dogv==='1');
  if((b=g('[data-pred]')))return vuePred(b.dataset.pred);
  if(g('[data-illu]'))return vueIlluStart();
  if((b=g('[data-illuch]')))return vueIlluAnswer(b.dataset.illuch);
  if(g('[data-illuver]'))return vueIlluVerify();
  if(g('[data-vback]')){sfx.click();return vueRender();}
  if((b=g('[data-bowl]')))return goutAnswer(b.dataset.bowl);
  if(g('[data-tmap]'))return tongueMapStart();
  if((b=g('[data-tzone]')))return tongueZoneTap(b.dataset.tzone);
  if((b=g('[data-nose]')))return noseAct(b.dataset.nose);
  if((b=g('[data-cup]')))return cupPick(+b.dataset.cup);
  if((b=g('[data-tool]')))return docTool(b.dataset.tool);
  if(g('[data-dnext]')){sfx.click();return newPatient();}
});

/* Silhouette douce + couche Rayons X sur #cBoard */
const JOINTS=[[124,200],[306,200],[94,322],[336,322],[184,436],[246,436],[180,586],[250,586]];
function skelSilhouetteSVG(){
  const P=COR_P;
  return `<svg class="c-sil" viewBox="0 0 430 702" aria-hidden="true">
    <ellipse cx="215" cy="686" rx="116" ry="11" fill="${P}" opacity=".08"/>
    <!-- Silhouette enfant douce semi-transparente -->
    <g fill="#ffe4d1" fill-opacity=".55" stroke="#d8a88e" stroke-width="3" stroke-dasharray="7 6" stroke-linejoin="round">
      <ellipse cx="215" cy="86" rx="64" ry="70"/>
      <rect x="190" y="148" width="50" height="32" rx="12"/>
      <path d="M126 184 Q215 168 304 184 L322 436 Q215 456 108 436 Z"/>
      <path d="M128 190 L70 318 L48 456 Q44 476 62 478 Q78 480 86 458 L112 332 L144 236 Z"/>
      <path d="M302 190 L360 318 L382 456 Q386 476 368 478 Q352 480 344 458 L318 332 L286 236 Z"/>
      <path d="M148 430 L144 674 Q146 692 182 692 Q206 692 206 674 L208 468 H222 L224 674 Q224 692 248 692 Q284 692 286 674 L282 430 Z"/>
    </g>
    <!-- Points d'articulation qui s'illuminent quand les os sont placés -->
    <g id="cJoints">${JOINTS.map(([x,y],i)=>`<circle id="cj_${i}" cx="${x}" cy="${y}" r="10" fill="#ffd23a" stroke="${P}" stroke-width="2.5" opacity="0"/>`).join('')}</g>
  </svg>`;
}
function skelXraySVG(list){
  const P=COR_P;
  return `<svg class="c-xray" id="cXraySvg" viewBox="0 0 430 702">
    <defs><clipPath id="cXrayClip"><circle id="cXrayC" cx="${CS.lx}" cy="${CS.ly}" r="82"/></clipPath></defs>
    <g clip-path="url(#cXrayClip)">
      <rect width="430" height="702" fill="#13254c"/>
      <path d="${Array.from({length:16},(_,i)=>`M${20+i*26} 0 V702`).join(' ')} ${Array.from({length:26},(_,i)=>`M0 ${20+i*26} H430`).join(' ')}" stroke="#6cc4ff" stroke-width="1" opacity=".18"/>
      ${list.map(b=>`<g transform="translate(${b.x-b.w/2} ${b.y-b.h/2}) rotate(${b.r||0} ${b.w/2} ${b.h/2})" opacity=".96">${boneShapes(b,'#e8f4ff','#6cd2ff')}</g>`).join('')}
      ${JOINTS.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8.5" fill="#ffd23a" stroke="#fff" stroke-width="2.5"/>`).join('')}
    </g>
    <g id="cXrayLens" transform="translate(${CS.lx} ${CS.ly})">
      <circle cx="0" cy="0" r="82" fill="none" stroke="#64d2ff" stroke-width="7"/>
      <circle cx="0" cy="0" r="86" fill="none" stroke="${P}" stroke-width="4.5"/>
      <path d="M-50 -48 A64 64 0 0 1 18 -64" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity=".55"/>
      <line x1="62" y1="60" x2="104" y2="102" stroke="${P}" stroke-width="18" stroke-linecap="round"/>
      <line x1="62" y1="60" x2="104" y2="102" stroke="#4c8dff" stroke-width="10" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="86" fill="transparent"/>
    </g>
  </svg>`;
}
function updateJoints(){
  const n=Object.keys(CS.placed).length,tot=bonesList().length;
  JOINTS.forEach((_,i)=>{const el=$('cj_'+i);if(el)el.setAttribute('opacity',n>=tot?'1':(n>i?'.78':'0'));});
}

function bindXray(){
  const lens=$('cXrayLens'),xsvg=$('cXraySvg');
  if(!lens||!xsvg)return;
  let xdrag=false;
  lens.addEventListener('pointerdown',e=>{e.stopPropagation();xdrag=true;try{lens.setPointerCapture(e.pointerId);}catch(_){}});
  lens.addEventListener('pointermove',e=>{
    if(!xdrag)return;
    const r=xsvg.getBoundingClientRect();
    CS.lx=Math.max(40,Math.min(390,(e.clientX-r.left)*430/r.width));
    CS.ly=Math.max(40,Math.min(662,(e.clientY-r.top)*702/r.height));
    const c=$('cXrayC');if(c){c.setAttribute('cx',CS.lx.toFixed(1));c.setAttribute('cy',CS.ly.toFixed(1));}
    lens.setAttribute('transform',`translate(${CS.lx.toFixed(1)} ${CS.ly.toFixed(1)})`);
  });
  const xend=()=>{xdrag=false;};
  lens.addEventListener('pointerup',xend);lens.addEventListener('pointercancel',xend);
}
function skelStart(){
  CS.placed={};CS.mode='puzzle';CS.quiz=null;CS.xray=true;CS.lx=142;CS.ly=196;
  $('s-corps').classList.remove('cquiz');
  renderCorps();
  setTimeout(()=>{const el=document.querySelector('#s-corps .bone');if(!el)return;const i=bonesList().findIndex(b=>b.id===el.dataset.id);gesture(el,'drag',document.querySelectorAll('#cBoard .ghost-b')[i],'skel');},300);
  say(T('Glisse la lampe bleue Rayons X pour voir les os, puis remets-les à leur place !',"Passe la lampe Rayons X sur la silhouette pour repérer les os, puis glisse chaque os à sa place."));
}
function renderCorps(){
  const list=bonesList(),A=isA();
  $('cBtns').classList.remove('done');
  $('cBoard').innerHTML=skelSilhouetteSVG()
    +list.map(b=>`<div class="ghost-b" style="left:${b.x-b.w/2}px;top:${b.y-b.h/2}px;width:${b.w}px;height:${b.h}px;transform:rotate(${b.r||0}deg)">${boneSVG(b)}</div>`).join('')
    +(CS.xray?skelXraySVG(list):'');
  updateJoints();bindXray();
  if(Object.keys(CS.placed).length<list.length){
    $('cBtns').innerHTML=`<button class="btn ${CS.xray?'b-blue':'b-grey'}" id="cXrayBtn">${COR_IC('xray')}<span>${CS.xray?'Ranger Rayons X':'Lampe Rayons X'}</span></button>`;
  }
  document.querySelectorAll('#s-corps .bone').forEach(x=>x.remove());
  const cols=A?2:4,cw=A?184:94,ch=A?180:136,cell=A?164:90,x0=A?790:784,y0=A?136:128;
  shuf(list.filter(b=>!CS.placed[b.id])).forEach((b,i)=>{
    const el=document.createElement('div');el.className='bone';el.dataset.id=b.id;
    const sc=Math.min(1,cell/Math.max(b.w,b.h));
    el.style.cssText=`width:${b.w}px;height:${b.h}px;left:${x0+(i%cols)*cw+cw/2-b.w/2}px;top:${y0+Math.floor(i/cols)*ch+ch/2-b.h/2}px;transform:scale(${sc}) rotate(${(i*37)%20-10}deg)`;
    el.innerHTML=boneSVG(b);$('s-corps').appendChild(el);
    dragEl(el,{onDown:()=>{if(CS.mode!=='puzzle'||el.classList.contains('placed'))return false;el.style.transform='none';if(!A)say(`${b.n} : ${b.info}`,false);sfx.click();},
      onUp:()=>{
        const tx=CB.left+b.x,ty=CB.top+b.y,cx=parseFloat(el.style.left)+b.w/2,cy=parseFloat(el.style.top)+b.h/2;
        if(Math.hypot(cx-tx,cy-ty)<(A?120:60)){
          el.style.left=(tx-b.w/2)+'px';el.style.top=(ty-b.h/2)+'px';el.style.transform=`rotate(${b.r||0}deg)`;el.classList.add('placed');
          CS.placed[b.id]=1;sfx.stick();burst(el,['✨'],3,50);updateJoints();
          if(Object.keys(CS.placed).length===list.length)corpsDone();
          else if(A)say(['Bravo !','Super !','Oui !'][Object.keys(CS.placed).length%3]);
        }else{sfx.click();if(A)say("Presque ! Cherche l'ombre de la même forme.");}
      }});
  });
}
function corpsDone(){
  CS.xray=false;const xr=$('cXraySvg');if(xr)xr.remove();updateJoints();
  $('cBtns').classList.add('done');
  sfx.fanfare();award('c_squelette');const st=firstStar('squelette');
  burst($('cBoard'),['✨','⭐'],14,220);
  say(T('Bravo ! Le squelette est complet !'+(st?' Une étoile !':''),'Squelette complet : 13 os en place'+(st?', +1 étoile':'')+'. En vrai, un adulte en a 206 !'),T(undefined,'Squelette complet !'));
  $('cBtns').innerHTML=`${isA()?'':`<button class="btn b-blue" id="cQuiz">${COR_IC('quiz')}<span>Quiz des os</span></button>`}<button class="btn b-orange" id="cNextT">${COR_IC('apple')}<span>Le voyage du repas</span></button><button class="btn b-grey" id="cAgain">${COR_IC('replay')}<span>Recommencer</span></button>`;
}
onTap($('cBtns'),e=>{
  const b=e.target.closest('button');if(!b)return;sfx.click();
  if(b.id==='cXrayBtn'){CS.xray=!CS.xray;const xr=$('cXraySvg');
    if(CS.xray&&!xr){$('cBoard').insertAdjacentHTML('beforeend',skelXraySVG(bonesList()));bindXray();}
    else if(!CS.xray&&xr){xr.remove();}
    b.className=`btn ${CS.xray?'b-blue':'b-grey'}`;b.innerHTML=`${COR_IC('xray')}<span>${CS.xray?'Ranger Rayons X':'Lampe Rayons X'}</span>`;return;}
  if(b.id==='cAgain'){$('cBtns').innerHTML='';skelStart();}
  if(b.id==='cQuiz')startQuiz();
  if(b.id==='cNextT'){CS.tab='voyage';renderCTabs();openCTab('voyage');}
});
const BONE_ART={'Crâne':'le crâne','Mâchoire':'la mâchoire','Côtes':'les côtes','Colonne vertébrale':'la colonne vertébrale','Bassin':'le bassin','Humérus':"l'humérus",'Radius et cubitus':'le radius et le cubitus','Fémur':'le fémur','Tibia et péroné':'le tibia et le péroné'};
function startQuiz(){CS.mode='quiz';$('s-corps').classList.add('cquiz');CS.quiz={n:0,ok:0,ask:null,lock:0};nextQuiz();}
function nextQuiz(){const q=CS.quiz;q.lock=0;if(q.n>=5){CS.mode='done';$('s-corps').classList.remove('cquiz');sfx.fanfare();if(q.ok>=5){award('c_os');firstStar('quizos');}say(`Quiz terminé : ${q.ok}/5.${q.ok>=5?' Parfait, tu connais tes os !':' Réessaie pour faire 5/5.'}`,q.ok>=5?'Parfait !':false);return;}
  const names=[...new Set(BONES_RAF.map(b=>b.n))];q.ask=pick(names.filter(n=>n!==q.last));q.last=q.ask;say(`Question ${q.n+1}/5 : touche ${BONE_ART[q.ask]||('le '+q.ask.toLowerCase())} !`,false);}
$('s-corps').addEventListener('pointerup',e=>{
  if(CS.mode!=='quiz'||CS.tab!=='squelette')return;const el=e.target.closest('.bone.placed');if(!el)return;
  const b=BONES_RAF.find(x=>x.id===el.dataset.id),q=CS.quiz;if(!b||!q||q.lock)return;q.lock=1;q.n++;
  if(b.n===q.ask){q.ok++;sfx.ding();burst(el,['✨'],3,40);say('Oui ! '+b.n+'.',false);}else{sfx.yuck();say(`Non, ça c'est : ${b.n.toLowerCase()}.`,false);}
  cLater(nextQuiz,1100);
});

/* =========================================================================
 * 2. LE VOYAGE DU REPAS : 100 % SPRITES SVG TRANSFORMÉS À CHAQUE ORGANE
 * ========================================================================= */
const FOODS=[
  {id:'pomme',n:'Pomme',s:2,p:0,g:0,w:3,f:3,x:"La pomme : de l'eau, du sucre de fruit et plein de fibres."},
  {id:'carotte',n:'Carotte',s:1,p:0,g:0,w:2,f:4,x:"La carotte apporte beaucoup de fibres : parfait pour l'intestin."},
  {id:'pain',n:'Pain',s:3,p:1,g:0,w:0,f:1,x:"Le pain donne une énergie qui dure : son amidon devient du sucre petit à petit."},
  {id:'oeuf',n:'Œuf',s:0,p:3,g:2,w:1,f:0,x:"L'œuf est plein de protéines : elles construisent et réparent les muscles."},
  {id:'fromage',n:'Fromage',s:0,p:2,g:3,w:0,f:0,x:"Le fromage : protéines, gras, et du calcium pour les os."},
  {id:'crepe',n:'Crêpe',s:3,p:1,g:1,w:0,f:0,x:"La crêpe donne de l'énergie, mais presque pas de fibres."},
  {id:'bonbon',n:'Bonbon',s:4,p:0,g:0,w:0,f:0,sweet:1,x:"Le bonbon, c'est du sucre : énergie très rapide… et vite finie. Les bactéries des dents l'adorent !"},
  {id:'chocolat',n:'Chocolat',s:3,p:0,g:2,w:0,f:1,sweet:1,x:"Le chocolat : sucre et gras. Délicieux, mais un petit carré suffit."}
];
const NUT={s:{n:'Énergie',c:'#ffd23a'},p:{n:'Muscles',c:'#ff7a8a'},g:{n:'Réserves',c:'#ffb35a'},w:{n:'Eau',c:'#6ec8ff'},f:{n:'Fibres',c:'#5cc46a'}};
const VSTAGES=['bouche','oeso','estomac','grele','gros'];
const VLAB={bouche:'La bouche',oeso:"L'œsophage",estomac:"L'estomac",grele:"L'intestin grêle",gros:'Le gros intestin',fin:'Fini !'};
const VY={};
function bodyMap(st){
  const P=COR_P,i=VSTAGES.indexOf(st),cl=k=>{const j=VSTAGES.indexOf(k);return st==='fin'||j<i?'done':j===i?'on':'';};
  return `<svg viewBox="0 0 250 560" class="bmap"><circle cx="125" cy="72" r="54" fill="#ffe0c8" stroke="${P}" stroke-width="4"/><rect x="104" y="120" width="42" height="34" fill="#ffe0c8"/>
  <path d="M58 152 q67 -18 134 0 q24 6 24 40 v258 q0 52 -42 58 h-98 q-42 -6 -42 -58 v-258 q0 -34 24 -40z" fill="#ffe0c8" stroke="${P}" stroke-width="4"/>
  <circle cx="104" cy="60" r="6" fill="${P}"/><circle cx="146" cy="60" r="6" fill="${P}"/>
  <ellipse class="org ${cl('bouche')}" cx="125" cy="94" rx="22" ry="10" fill="#e2566e" stroke="${P}" stroke-width="2.5"/>
  <path class="org ${cl('oeso')}" d="M125 106 V222" stroke="#e98aa0" stroke-width="13" fill="none" stroke-linecap="round"/>
  <path class="org ${cl('estomac')}" d="M120 214 q50 -16 62 22 q10 46 -36 60 q-36 8 -46 -18 q22 8 36 -6 q10 -22 -16 -34z" fill="#f4a3b5" stroke="${P}" stroke-width="3"/>
  <path class="org ${cl('gros')}" d="M78 432 V306 q0 -22 22 -22 h52 q22 0 22 22 v126" stroke="#c98a5a" stroke-width="18" fill="none" stroke-linecap="round"/>
  <path class="org ${cl('grele')}" d="M148 312 q-50 0 -50 12 q0 12 50 12 q12 0 12 12 q0 12 -50 12 q-12 0 -12 12 q0 12 50 12 q12 0 12 12 q0 12 -50 12" stroke="#f2b97a" stroke-width="11" fill="none" stroke-linecap="round"/>
  </svg>`;
}
function voyFrame(st,title,inner,fact){
  $('cWork').innerHTML=`<div class="vy"><div class="vmap">${bodyMap(st)}<div class="vlab">${VLAB[st]}</div></div><div class="vscene"><div class="vtitle">${title}</div>${!isA()&&fact?`<div class="cfact">${fact}</div>`:''}<div class="vzone" id="vZone">${inner}</div><div class="cfoot" id="vFoot"></div></div></div>`;
}
function voyStart(){
  VY.st='choix';const cb=C_();
  $('cWork').innerHTML=`<div class="vhead">${T('Qu\'est-ce que tu manges ?','Choisis un aliment et suis son voyage dans ton corps.')}</div><div class="foods">${FOODS.map(f=>`<button class="food ${cb.foods[f.id]?'done':''}" data-food="${f.id}">${corFoodSVG(f.id,'whole')}<b>${f.n}</b></button>`).join('')}</div>${isA()?'':`<div class="cfact">Voyages réussis : ${cb.trips}. Aliments différents : ${Object.keys(cb.foods).length}/8.</div>`}`;
  say(T('Qu\'est-ce que tu manges ? Touche un aliment !','Le voyage du repas : choisis un aliment, puis aide ton corps à le digérer.'));
}
function voyPick(id){
  const f=FOODS.find(x=>x.id===id);sfx.pop();
  Object.assign(VY,{f,chew:0,need:isA()?6:10,hic:false,push:0,mix:0,abs:{s:0,p:0,g:0,w:0},tot:0,got:0,fibTap:0,fib:0,gas:0});
  if(id==='chocolat'){say('Le chocolat, c\'est pour toi. Jamais pour Wanji !','Jamais pour Wanji !');}
  cLater(mouthStage,id==='chocolat'?1600:200);
}
function bites(){
  const n=Math.min(1+Math.floor(VY.chew/2),5),sz=Math.round(58/Math.sqrt(n));
  const stage=VY.chew>=Math.ceil(VY.need*.6)?'chewed':'whole';
  return Array.from({length:n},()=>`<span style="width:${sz}px;height:${sz}px;display:inline-flex">${corFoodSVG(VY.f.id,stage,'cic')}</span>`).join('');
}
function mouthStage(){
  VY.st='bouche';const A=isA(),P=COR_P;
  const tooth=(x,y,h,lo)=>`<rect x="${x}" y="${y}" width="21" height="${h}" rx="7" fill="#fff" stroke="${P}" stroke-width="2.4"/><rect x="${x+4}" y="${lo?y+h-9:y+3}" width="6" height="6" rx="3" fill="#fff" opacity=".9"/>`;
  voyFrame('bouche',T('Mâche ! Touche la bouche.','Étape 1 : mâcher'),
    `<div class="mouth" id="vMouth"><svg viewBox="0 0 440 360">
    <ellipse cx="220" cy="352" rx="120" ry="10" fill="rgba(43,35,80,.12)"/>
    <circle cx="220" cy="180" r="168" fill="#ffd9bf" stroke="${P}" stroke-width="5"/>
    <ellipse cx="150" cy="70" rx="62" ry="26" fill="#fff" opacity=".45" transform="rotate(-18 150 70)"/>
    <g class="eyes-o"><ellipse cx="148" cy="122" rx="20" ry="24" fill="${P}"/><circle cx="155" cy="113" r="7" fill="#fff"/><ellipse cx="292" cy="122" rx="20" ry="24" fill="${P}"/><circle cx="299" cy="113" r="7" fill="#fff"/></g>
    <g class="eyes-c"><path d="M126 128 q22 -24 44 0" stroke="${P}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M270 128 q22 -24 44 0" stroke="${P}" stroke-width="8" fill="none" stroke-linecap="round"/></g>
    <ellipse class="ck" cx="92" cy="192" rx="32" ry="20" fill="#ff9fb0" opacity=".75"/><ellipse class="ck" cx="348" cy="192" rx="32" ry="20" fill="#ff9fb0" opacity=".75"/>
    <g class="mo"><ellipse cx="220" cy="254" rx="116" ry="68" fill="#e2566e" stroke="${P}" stroke-width="4"/><ellipse cx="220" cy="256" rx="102" ry="56" fill="#6b1830"/>
      <ellipse cx="220" cy="292" rx="66" ry="22" fill="#ff7f98"/><path d="M220 280 v20" stroke="#e2566e" stroke-width="4" stroke-linecap="round"/></g>
    <g class="tu">${[0,1,2,3,4,5].map(i=>tooth(155+i*22,198,i===0||i===5?20:26,0)).join('')}</g>
    <g class="jaw">${[0,1,2,3,4,5].map(i=>tooth(155+i*22,i===0||i===5?292:286,i===0||i===5?18:22,1)).join('')}</g>
    </svg><div class="bites" id="vBites">${bites()}</div></div>`,
    "Les dents coupent et écrasent, la salive mouille et commence déjà à transformer l'amidon en sucre.");
  $('vFoot').innerHTML=`<div class="vcount">${COR_IC('tooth')}<div class="cbar"><i id="vChew"></i></div><b id="vChewN">0/${VY.need}</b></div><button class="btn b-orange" id="vSw" data-vgo="avaler" style="display:inline-flex;align-items:center;gap:8px">${COR_IC('down')}<span>Avaler</span></button>`;
  const m=$('vMouth');
  m.addEventListener('pointerdown',()=>{if(VY.st!=='bouche')return;VY.chew++;
    m.classList.add('chomp');sfx.crunch();setTimeout(()=>m.classList.remove('chomp'),150);
    $('vBites').innerHTML=bites();
    for(let i=0;i<2;i++){const d=document.createElement('i');d.className='sal';d.style.left=(160+Math.random()*110)+'px';d.style.top=(232+Math.random()*20)+'px';d.style.animationDelay=(i*.12)+'s';m.appendChild(d);setTimeout(()=>d.remove(),900);}
    $('vChew').style.width=Math.min(100,VY.chew/VY.need*100)+'%';$('vChewN').textContent=`${Math.min(VY.chew,99)}/${VY.need}`;
    if(VY.chew===VY.need){sfx.ding();$('vSw').classList.add('cnudge');say(T('C\'est tout mou : avale ! Touche le bouton orange.','Bien mâché : tu peux avaler.'),T(undefined,false));}
  });
  say(T('Mâche bien ! Touche la bouche.','Touche la bouche pour mâcher. Conseil : au moins 10 fois.'),T(undefined,false));
}
function voyGo(k){
  sfx.click();
  if(k==='avaler'){
    if(VY.chew<VY.need/2){VY.hic=true;sfx.yuck();award('c_hoquet');const m=$('vMouth');if(m)m.animate([{transform:'translateY(0)'},{transform:'translateY(-30px)'},{transform:'translateY(0)'},{transform:'translateY(-20px)'},{transform:'none'}],{duration:900});
      say(T('Hic ! Un trop gros morceau ! Mâche encore.','Hic ! Les gros morceaux passent mal : mâche encore, la salive doit tout mouiller.'),'Hic !');return;}
    if(VY.chew>=VY.need)award('c_mache');
    return oesoStage();
  }
  if(k==='pousse')return oesoPush();
  if(k==='toil')return toilet();
  if(k==='again'){return voyStart();}
}
function oesoStage(){
  VY.st='oeso';VY.push=0;const P=COR_P;
  voyFrame('oeso',T('Pousse vers le bas !','Étape 2 : avaler'),
    `<div class="oeso" id="vOeso"><svg viewBox="0 0 180 430"><rect x="48" y="0" width="84" height="430" rx="36" fill="#f6b6c4" stroke="${P}" stroke-width="4.5"/>${[1,2,3,4].map(i=>`<ellipse class="ring" data-r="${i}" cx="90" cy="${i*90}" rx="46" ry="11" fill="none" stroke="${P}" stroke-width="4.5"/>`).join('')}</svg><div class="bolus" id="vBolus" style="top:10px">${corFoodSVG(VY.f.id,'chewed')}</div></div>`,
    "L'œsophage est un tuyau de muscles : des vagues de serrage poussent la bouchée. Ça marche même la tête en bas !");
  $('vFoot').innerHTML=`<button class="btn b-orange" data-vgo="pousse" style="display:inline-flex;align-items:center;gap:8px">${COR_IC('down')}<span>${T('Pousse !','Serrer le muscle')}</span></button>`;
  let sy=null;const z=$('vOeso');
  z.addEventListener('pointerdown',e=>{sy=stagePt(e).y;if(isA())oesoPush();});
  z.addEventListener('pointermove',e=>{if(sy==null)return;const y=stagePt(e).y;if(y-sy>(isA()?50:70)){sy=y;oesoPush();}});
  z.addEventListener('pointerup',()=>{sy=null;});
  say(T('Pousse la bouchée : glisse ton doigt vers le bas, ou touche le tuyau !','Glisse le doigt vers le bas le long du tuyau (ou touche le bouton).'),T(undefined,false));
}
function oesoPush(){
  if(VY.st!=='oeso')return;VY.push++;tone(180,90,.25,'sine',.2);
  const r=document.querySelector(`#vOeso .ring[data-r="${VY.push}"]`);if(r)r.animate([{transform:'scaleX(1)'},{transform:'scaleX(.52)'},{transform:'scaleX(1)'}],{duration:500});
  $('vBolus').style.top=(10+VY.push*92)+'px';
  if(VY.push>=4){VY.st='x';sfx.splash();cLater(stomStage,700);}
}
function stomStage(){
  VY.st='estomac';VY.mix=0;const P=COR_P;
  const stomPath='M150 30 q190 -30 230 110 q40 170 -150 220 q-150 30 -200 -80 q90 40 150 -20 q50 -80 -40 -130z';
  const sp=[[238,142],[298,154],[228,200],[286,214],[332,194],[216,256],[274,268]];
  const pcs=sp.map(([px,py])=>`<span style="left:${px}px;top:${py}px;width:44px;height:44px">${corFoodSVG(VY.f.id,'chewed')}</span>`).join('');
  voyFrame('estomac',T('Frotte le ventre pour mélanger !','Étape 3 : l\'estomac malaxe'),
    `<div class="stom" id="vStom"><svg viewBox="0 0 440 380"><defs><clipPath id="vStomCl"><path d="${stomPath}"/></clipPath></defs>
      <path id="vStomP" d="${stomPath}" fill="#f7b3c2" stroke="${P}" stroke-width="5.5"/>
      <g clip-path="url(#vStomCl)"><path id="vAcidWave" d="M0 240 Q110 226 220 240 T440 240 V400 H0 Z" fill="#ffd97a" opacity=".72"/></g>
      <path d="${stomPath}" fill="none" stroke="${P}" stroke-width="5.5"/></svg><div class="pcs" id="vPcs">${pcs}</div></div>`,
    "L'estomac malaxe le repas avec un suc très acide (pH 2) qui tue les microbes : ça devient une bouillie dorée, le chyme. Ça dure 2 à 4 heures !");
  $('vFoot').innerHTML=`<div class="vcount">${COR_IC('swirl')}<div class="cbar"><i id="vMix" style="--bc:#f4a3b5"></i></div></div>`;
  let lp=null,wv=0;const z=$('vStom');
  const updAcid=()=>{
    const w=$('vAcidWave');if(!w)return;
    const y=Math.max(132,248-VY.mix*1.1);wv+=.5;const dy=Math.sin(wv)*12;
    w.setAttribute('d',`M0 ${y.toFixed(0)} Q110 ${(y-dy).toFixed(0)} 220 ${y.toFixed(0)} T440 ${y.toFixed(0)} V400 H0 Z`);
  };
  const checkStomDone=()=>{if(VY.mix>=100&&VY.st==='estomac'){VY.st='x';sfx.ding();$('vStomP').setAttribute('fill','#ebd09e');$('vPcs').innerHTML='';say(T('Une bonne bouillie !','Le repas est devenu une bouillie dorée : direction l\'intestin.'),false);cLater(gutStage,1300);}};
  z.addEventListener('pointerdown',e=>{lp=stagePt(e);if(isA()&&VY.st==='estomac'){VY.mix+=6;updAcid();$('vMix').style.width=Math.min(100,VY.mix)+'%';checkStomDone();}});
  z.addEventListener('pointermove',e=>{if(!lp||VY.st!=='estomac')return;const p=stagePt(e),d=Math.hypot(p.x-lp.x,p.y-lp.y);lp=p;VY.mix+=d/(isA()?8:20);
    $('vMix').style.width=Math.min(100,VY.mix)+'%';updAcid();
    if(Math.random()<.25){document.querySelectorAll('#vPcs span').forEach(s=>s.style.transform=`translate(${rnd(-26,26)}px,${rnd(-18,18)}px) rotate(${rnd(-60,60)}deg) scale(${Math.max(.35,1-VY.mix/130)})`);noise(.12,.05,'lowpass',400);}
    checkStomDone();
  });
  z.addEventListener('pointerup',()=>{lp=null;});
  say(T('Frotte le ventre avec ton doigt, en rond !','Frotte l\'estomac avec le doigt pour malaxer.'),T(undefined,false));
}
const GUTD='M40 60 H540 Q580 60 580 100 Q580 140 540 140 H80 Q40 140 40 180 Q40 220 80 220 H540 Q580 220 580 260 Q580 300 540 300 H80 Q40 300 40 340 Q40 380 80 380 H570';
function gutStage(){
  VY.st='grele';const A=isA(),f=VY.f,P=COR_P;
  let list=[];['s','p','g','w'].forEach(k=>{for(let i=0;i<f[k]*2;i++)list.push(k);});list=shuf(list).slice(0,10);for(let i=0;i<f.f;i++)list.push('f');
  VY.q=shuf(list);VY.tot=list.filter(k=>k!=='f').length;VY.got=0;VY.fib=list.length-VY.tot;VY.bub=[];VY.done=0;
  voyFrame('grele',T('Attrape les billes qui brillent !','Étape 4 : l\'intestin grêle'),
    `<div class="gut"><svg viewBox="0 0 620 440" id="vGut">
      <rect x="0" y="0" width="620" height="30" rx="10" fill="#ff5468" stroke="${P}" stroke-width="3"/><text x="310" y="21" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">Le sang (les nutriments passent ici)</text>
      <path d="${GUTD}" stroke="${P}" stroke-width="66" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path id="vGutP" d="${GUTD}" stroke="#f2b97a" stroke-width="58" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Villosités ondulantes le long des parois -->
      <path d="${GUTD}" stroke="#e39954" stroke-width="46" stroke-dasharray="4 10" fill="none" stroke-linecap="round"/>
      <path d="${GUTD}" stroke="#f9dfb8" stroke-width="36" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <g id="vNb"></g></svg></div>`,
    "L'intestin grêle mesure environ 6 mètres ! Ses milliers de villosités font passer les nutriments dans le sang. Laisse passer les fibres vertes.");
  $('vFoot').innerHTML=`<div class="vcount" style="width:460px">${['s','p','g','w','f'].map(k=>corNutSVG(k)).join('')}<b id="vGot">0/${VY.tot}</b></div>`;
  const path=$('vGutP'),L=path.getTotalLength(),speed=L/(A?9000:6500),gap=A?1100:650;let last=0,t0=performance.now();VY.lastTap=performance.now();
  if(A)cEvery(()=>{if(VY.st==='grele'&&performance.now()-VY.lastTap>7000){VY.lastTap=performance.now();say('Touche les billes qui brillent !');}},1000);
  $('vGut').addEventListener('pointerdown',e=>{const nb=e.target.closest('.nb');if(!nb)return;const b=VY.bub[+nb.dataset.i];if(!b||b.out)return;
    if(b.k==='f'){if(A){tone(300,200,.1,'sine',.1);return;}VY.fibTap++;sfx.yuck();say('Non ! Les fibres ne passent pas dans le sang : elles vont vers le gros intestin.',false);return;}
    b.out=1;VY.got++;VY.abs[b.k]++;VY.lastTap=performance.now();sfx.pop();$('vGot').textContent=`${VY.got}/${VY.tot}`;
    burst(nb,['✨','⭐'],3,40);nb.style.transition='opacity .3s';nb.style.opacity=0;setTimeout(()=>nb.remove(),320);});
  const step=now=>{
    if(VY.st!=='grele')return;
    if(VY.q.length&&now-last>gap){last=now;const k=VY.q.shift(),i=VY.bub.length;VY.bub.push({k,t:0,i,stop:A&&k!=='f'?L*(.2+Math.random()*.65):0});
      const r=A?32:26;
      $('vNb').insertAdjacentHTML('beforeend',`<g class="nb ${k}" data-i="${i}">${k!=='f'?`<circle r="${r+7}" fill="${NUT[k].c}" opacity=".32"/>`:''}<circle r="${r}" fill="${NUT[k].c}" stroke="${k==='f'?'#2f8a3e':P}" stroke-width="3.6"/><g transform="translate(${-r*.65} ${-r*.65}) scale(${(r*1.3/40).toFixed(2)})">${corNutSVG(k).replace(/<svg[^>]*>|<\/svg>/g,'')}</g></g>`);}
    const dt=Math.min(50,now-t0);t0=now;
    VY.bub.forEach(b=>{if(b.out||b.end)return;b.t+=speed*dt;if(b.stop&&b.t>=b.stop){if(b.t!==b.stop||!b.w){b.w=1;const g=document.querySelector(`#vNb .nb[data-i="${b.i}"]`);g&&g.classList.add('wait');}b.t=b.stop;}const el=document.querySelector(`#vNb .nb[data-i="${b.i}"]`);if(!el)return;
      if(b.t>=L){b.end=1;el.remove();VY.done++;return;}const pt=path.getPointAtLength(b.t);b.x=pt.x;el.setAttribute('transform',`translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);});
    const left=VY.bub.filter(b=>!b.out&&!b.end).length;
    if(!VY.q.length&&!left){VY.st='x';return cLater(gutEnd,400);}
    CS.raf=requestAnimationFrame(step);
  };
  CS.raf=requestAnimationFrame(step);
  say(T('Touche les billes qui brillent : elles vont dans le sang ! Les feuilles vertes, laisse-les passer.','Touche les nutriments pour les envoyer dans le sang. Laisse passer les fibres vertes.'),T(undefined,false));
}
function gutEnd(){
  const A=isA(),r=VY.tot?VY.got/VY.tot:1;
  if(!A&&VY.tot&&VY.got===VY.tot&&!VY.fibTap){award('c_fibres');}
  say(T(r>=.6?'Miam, le sang a tout reçu !':'Bien joué !',`${VY.got} nutriments sur ${VY.tot} passés dans le sang${VY.fibTap?`, et ${VY.fibTap} fibre${VY.fibTap>1?'s':''} touchée${VY.fibTap>1?'s':''} par erreur`:''}.`),false);
  cLater(grosStage,1200);
}
function grosStage(){
  VY.st='gros';const A=isA(),nf=VY.f.f,P=COR_P;VY.ate=0;
  voyFrame('gros',T(nf?'Les bactéries amies ont faim : touche les fibres !':'Le gros intestin','Étape 5 : le gros intestin'),
    `<div style="position:relative;width:560px;height:380px" id="vGros"><svg viewBox="0 0 560 380" style="position:absolute;inset:0;width:100%;height:100%"><path d="M74 370 V132 q0 -56 56 -56 h300 q56 0 56 56 v238" stroke="${P}" stroke-width="94" fill="none" stroke-linecap="round"/><path d="M74 370 V132 q0 -56 56 -56 h300 q56 0 56 56 v238" stroke="#c98a5a" stroke-width="84" fill="none" stroke-linecap="round"/><path d="M74 370 V132 q0 -56 56 -56 h300 q56 0 56 56 v238" stroke="#ebd0a8" stroke-width="62" fill="none" stroke-linecap="round"/></svg>
    ${Array.from({length:nf},(_,i)=>{const pts=[[74,310],[74,205],[124,76],[232,76],[344,76],[466,112],[486,210],[486,310]][i%8];return `<div class="fib" data-fib="${i}" style="left:${pts[0]-23}px;top:${pts[1]-23}px">${corNutSVG('f')}</div>`;}).join('')}
    ${[0,1,2].map(i=>`<div class="bact" id="vB${i}" style="left:${164+i*104}px;top:${50+(i%2)*6}px">${corBactSVG(i)}</div>`).join('')}</div>`,
    "Ici, le corps récupère l'eau. Des milliards de bactéries amies mangent les fibres et aident l'intestin à bien travailler.");
  $('vFoot').innerHTML=nf?'':`<button class="btn b-orange ${isA()?'cnudge':''}" data-vgo="toil">${T('Aux toilettes !','Fin du voyage')}</button>`;
  if(nf)$('vGros').addEventListener('pointerdown',e=>{const fb=e.target.closest('[data-fib]');if(!fb||fb.dataset.eaten)return;fb.dataset.eaten=1;
    const bi=VY.ate%3,b=$('vB'+bi);b.style.left=fb.style.left;b.style.top=fb.style.top;sfx.crunch();
    setTimeout(()=>{fb.remove();const g=document.createElement('div');g.className='gasb';g.innerHTML=`<svg width="34" height="34" viewBox="0 0 34 34"><circle cx="17" cy="17" r="12" fill="#e0f7e6" stroke="${P}" stroke-width="2.5"/><circle cx="13" cy="13" r="3" fill="#fff"/></svg>`;g.style.left=fb.style.left;g.style.top=fb.style.top;$('vGros')&&$('vGros').appendChild(g);},450);
    VY.ate++;VY.gas++;if(VY.ate>=nf){cLater(()=>{award('c_prout');sfx.ding();burst($('vGros'),['✨','⭐'],6,160);$('vFoot').innerHTML=`<button class="btn b-orange ${isA()?'cnudge':''}" data-vgo="toil">${T('Aux toilettes !','Fin du voyage')}</button>`;say(T('Miam ! Les bactéries amies ont tout mangé. Touche le bouton !','Les bactéries amies ont mangé les fibres : elles aident l\'intestin à bien travailler.'),T(undefined,false));},700);}});
  else say(T('Pas de fibres ici… ça avance tout doucement.','Pas de fibres dans cet aliment : les bactéries ont faim et ça avance lentement. Les fruits et légumes en apportent.'),T(undefined,false));
  if(nf)say(T('Touche les feuilles vertes pour nourrir les bactéries amies !','Touche les fibres pour que les bactéries amies les mangent.'),T(undefined,false));
}
function toilet(){
  VY.st='x';$('vZone').innerHTML=`<div class="toil flush" id="vToil">${corToilSVG()}</div>`;$('vFoot').innerHTML='';noise(1.4,.35,'lowpass',700);tone(400,120,1.2,'sine',.08);
  cLater(voyResult,1400);
}
function voyResult(){
  const A=isA(),f=VY.f,cb=C_();VY.st='fin';
  cb.trips++;cb.foods[f.id]=1;cb.bon=f.sweet?cb.bon+1:0;saveDB();
  award('c_voyage');const st=firstStar('voyage'+AB());
  if(Object.keys(cb.foods).length>=5)award('c_5aliments');
  const ache=cb.bon>=3;if(ache){award('c_malventre');cb.bon=0;saveDB();}
  const v=k=>k==='f'?Math.min(100,f.f*25):Math.min(100,((k==='s'?VY.abs.s+VY.abs.g:VY.abs[k])/(A?6:8))*100);
  voyFrame('fin',ache?T('Aïe, mal au ventre !','Mal au ventre !'):T('Ton corps a reçu :','Ce que ton corps a reçu'),
    `<div style="width:100%">${ache?`<div class="cfact" style="background:#ffe3e3">${T('Trois sucreries de suite, c\'est trop pour le ventre !','Trois sucreries de suite : trop de sucre d\'un coup, le ventre proteste. Et les bactéries des dents font de l\'acide avec le sucre !')}</div>`:''}
    <div class="vres">${['s','p','w','f'].map(k=>`<div class="rb">${corNutSVG(k)}${A?'':NUT[k].n}<div class="cbar"><i style="width:${v(k)}%;--bc:${NUT[k].c}"></i></div></div>`).join('')}</div>
    <div class="cfact" style="display:flex;align-items:center;gap:12px">${corFoodSVG(f.id,'whole')}<span>${f.x}</span></div>
    ${A?'':`<table class="vtime"><tr><td>Bouche</td><td>1 minute</td></tr><tr><td>Œsophage</td><td>10 secondes</td></tr><tr><td>Estomac</td><td>2 à 4 heures</td></tr><tr><td>Intestin grêle (6 m)</td><td>4 à 6 heures</td></tr><tr><td>Gros intestin</td><td>1 à 2 jours</td></tr></table>`}</div>`);
  $('vFoot').innerHTML=`<button class="btn b-orange" data-vgo="again" style="display:inline-flex;align-items:center;gap:8px">${COR_IC('plate')}<span>${T('Encore !','Un autre aliment')}</span></button>`;
  sfx.fanfare();burst($('vFoot'),['⭐','✨'],8,160);
  say(ache?T('Aïe, trop de sucre ! Mal au ventre !','Trop de sucreries d\'affilée : mal au ventre !'):T(`Bravo, le voyage est fini !${st?' Une étoile !':''}`,`Voyage terminé${st?' : +1 étoile':''} !`),T(undefined,ache?'Mal au ventre !':'Bravo !'));
}

/* =========================================================================
 * 3. CŒUR ET SOUFFLE : COUREUR ARTICULÉ + FLUX POUMONS -> CŒUR + ECG VIVANT
 * ========================================================================= */
const RN={};
function organsSVG(){
  const P=COR_P;
  return `<svg viewBox="0 0 240 250">
    <!-- Trachée + bronches -->
    <path d="M120 44 L78 72 M120 44 L162 72" stroke="${P}" stroke-width="11" stroke-linecap="round"/>
    <path d="M120 44 L78 72 M120 44 L162 72" stroke="#dbe9ff" stroke-width="6" stroke-linecap="round"/>
    <rect x="111" y="6" width="18" height="40" rx="6" fill="#dbe9ff" stroke="${P}" stroke-width="3"/>
    <!-- Vaisseaux Poumons <-> Cœur -> Muscles -->
    <path d="M62 114 Q92 98 112 118 M178 114 Q148 98 128 118" fill="none" stroke="#ff5468" stroke-width="8" stroke-linecap="round"/>
    <path d="M120 156 V236" fill="none" stroke="#ff495c" stroke-width="10" stroke-linecap="round"/>
    <path d="M62 154 Q92 170 110 144 M178 154 Q148 170 130 144" fill="none" stroke="#5a9cff" stroke-width="6.5" stroke-linecap="round"/>
    <!-- Poumons animés -->
    <g class="lungs" id="rLungs">
      <path d="M88 68 C42 66 26 106 30 148 C34 182 62 192 86 180 C96 174 96 146 94 108 Z" fill="#ffb8cb" stroke="${P}" stroke-width="3.6"/>
      <path d="M152 68 C198 66 214 106 210 148 C206 182 178 192 154 180 C144 174 144 146 146 108 Z" fill="#ffb8cb" stroke="${P}" stroke-width="3.6"/>
      <text x="60" y="138" text-anchor="middle" font-size="13" font-weight="900" fill="${P}">O₂</text>
      <text x="180" y="138" text-anchor="middle" font-size="13" font-weight="900" fill="${P}">O₂</text>
    </g>
    <!-- Cœur pulsant -->
    <g class="heart" id="rHeart">
      <path d="M120 162 C86 138 82 106 102 96 C114 90 120 104 120 110 C120 104 126 90 138 96 C158 106 154 138 120 162 Z" fill="url(#o3Heart)" stroke="${P}" stroke-width="3.8" stroke-linejoin="round"/>
    </g>
    <!-- 6 billes d'oxygène animées (0 innerHTML) -->
    <g id="rO2Beads">
      ${[0,1,2,3,4,5].map(i=>`<circle id="o2_${i}" cx="120" cy="130" r="5.5" fill="${i<4?'#64b8ff':'#ff495c'}" stroke="#fff" stroke-width="2"/>`).join('')}
    </g>
    <rect x="64" y="218" width="112" height="24" rx="10" fill="#ffe6ea" stroke="${P}" stroke-width="2.4"/>
    <text x="120" y="234" text-anchor="middle" font-size="11.5" font-weight="900" fill="${P}">Vers les muscles</text>
  </svg>`;
}
function legsSVG(){
  const A=S.player==='anna',P=COR_P,c=A?(KF.id==='pc'?'#3aa66b':'#ff7fb0'):(KF.id==='pc'?'#a77bf3':'#4c8dff'),sk='#ffd2b0';
  return `<svg class="legs" viewBox="0 0 110 92">
    <ellipse cx="55" cy="86" rx="34" ry="6" fill="${P}" opacity=".16"/>
    <g class="ar ar1" style="transform-origin:38px 10px"><path d="M38 10 L22 36 L30 48" fill="none" stroke="${P}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><path d="M38 10 L22 36 L30 48" fill="none" stroke="${sk}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g class="lg lg1" style="transform-origin:46px 46px"><path d="M46 46 L42 78" stroke="${P}" stroke-width="15" stroke-linecap="round"/><path d="M46 46 L42 78" stroke="#3c4c78" stroke-width="9" stroke-linecap="round"/><ellipse cx="48" cy="82" rx="13" ry="6.5" fill="#ff5a5a" stroke="${P}" stroke-width="2.6"/></g>
    <g class="lg lg2" style="transform-origin:64px 46px"><path d="M64 46 L68 78" stroke="${P}" stroke-width="15" stroke-linecap="round"/><path d="M64 46 L68 78" stroke="#3c4c78" stroke-width="9" stroke-linecap="round"/><ellipse cx="74" cy="82" rx="13" ry="6.5" fill="#ff5a5a" stroke="${P}" stroke-width="2.6"/></g>
    <path d="M32 4 Q55 -4 78 4 L82 ${A?52:46} Q55 ${A?60:52} 28 ${A?52:46} Z" fill="${c}" stroke="${P}" stroke-width="3.2" stroke-linejoin="round"/>
    <g class="ar ar2" style="transform-origin:72px 10px"><path d="M72 10 L88 34 L80 46" fill="none" stroke="${P}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><path d="M72 10 L88 34 L80 46" fill="none" stroke="${sk}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>
  </svg>`;
}
function rFlowerSVG(){
  const P=COR_P;
  return `<svg class="rflw" viewBox="0 0 48 56" aria-hidden="true"><path d="M24 52 V24" stroke="#3ea84b" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="16" cy="40" rx="8" ry="4" fill="#52c45e" stroke="${P}" stroke-width="2" transform="rotate(-24 16 40)"/>${[0,72,144,216,288].map(a=>`<circle cx="${(24+Math.cos(a*Math.PI/180)*10).toFixed(1)}" cy="${(20+Math.sin(a*Math.PI/180)*10).toFixed(1)}" r="6.5" fill="#ff7fb0" stroke="${P}" stroke-width="2.2"/>`).join('')}<circle cx="24" cy="20" r="6" fill="#ffd23a" stroke="${P}" stroke-width="2.2"/></svg>`;
}
function sleepWanjiSVG(){
  const P=COR_P;
  return `<svg viewBox="0 0 180 120" style="position:absolute;right:24px;bottom:14px;width:168px;height:112px" id="rSleepWj" aria-hidden="true">
    <ellipse cx="90" cy="102" rx="68" ry="12" fill="${P}" opacity=".16"/>
    <ellipse cx="92" cy="76" rx="56" ry="30" fill="#d99464" stroke="${P}" stroke-width="3.8"/>
    <ellipse cx="76" cy="84" rx="34" ry="18" fill="#fff5e6"/>
    <path d="M132 76 Q158 58 148 44 Q134 52 126 68" fill="#d99464" stroke="${P}" stroke-width="3.4"/>
    <circle cx="56" cy="74" r="24" fill="#fff5e6" stroke="${P}" stroke-width="3.6"/>
    <path d="M36 58 L42 40 L54 52 M58 52 L70 40 L76 58" fill="#b9784a" stroke="${P}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M44 74 Q49 78 54 74 M60 74 Q65 78 70 74" fill="none" stroke="${P}" stroke-width="2.8" stroke-linecap="round"/>
    <ellipse cx="56" cy="82" rx="5" ry="3.5" fill="${P}"/>
    <text x="98" y="34" font-size="22" font-weight="900" fill="${P}">z</text>
    <text x="116" y="22" font-size="28" font-weight="900" fill="${P}">Z</text>
  </svg>`;
}
function beatLoop(){
  stopBeat();
  const f=()=>{if(S.screen!=='s-corps'||CS.tab!=='coeur')return;tone(70,45,.12,'sine',.16);tone(60,40,.1,'sine',.11,.16);RN.lastBeat=performance.now();
    ['rHeart','pHeart'].forEach(id=>{const h=$(id);if(h){h.classList.remove('b');h.getBoundingClientRect();h.classList.add('b');}});
    CS.beat=setTimeout(f,60000/Math.max(40,RN.bpm||80));};
  f();
}
function startHeartAnim(){
  cancelAnimationFrame(CS.raf);
  const step=()=>{
    if(S.screen!=='s-corps'||CS.tab!=='coeur')return;
    const bpm=Math.max(45,RN.bpm||85),freq=bpm/60;
    RN.animT=(RN.animT||0)+0.016;
    const cyc=(RN.animT*freq)%1;
    /* Flux O2 animé : poumons -> cœur -> muscles (0 innerHTML) */
    for(let i=0;i<6;i++){
      const el=$('o2_'+i);if(!el)continue;
      const u=(RN.animT*freq*.6+i/6)%1;
      let x=120,y=130;
      if(i<2){x=62+u*58;y=114+Math.sin(u*Math.PI)*-10+u*14;}
      else if(i<4){x=178-u*58;y=114+Math.sin(u*Math.PI)*-10+u*14;}
      else{x=120;y=146+u*72;}
      el.setAttribute('cx',x.toFixed(1));el.setAttribute('cy',y.toFixed(1));
    }
    /* Tracé ECG QRS glissant (0 innerHTML) */
    let v=0;
    if(cyc>.08&&cyc<.13)v=-Math.sin((cyc-.08)/.05*Math.PI)*5;
    else if(cyc>=.15&&cyc<.19)v=5;
    else if(cyc>=.19&&cyc<.24)v=-18;
    else if(cyc>=.24&&cyc<.28)v=7;
    else if(cyc>=.34&&cyc<.46)v=-Math.sin((cyc-.34)/.12*Math.PI)*6;
    RN.ecg.push(v);if(RN.ecg.length>64)RN.ecg.shift();
    const pl=$('rEcgLine');
    if(pl)pl.setAttribute('points',RN.ecg.map((val,idx)=>`${(idx*4.2).toFixed(1)},${(25+val).toFixed(1)}`).join(' '));
    const eb=$('rEcgBpm');if(eb)eb.textContent=Math.round(bpm)+' BPM';
    CS.raf=requestAnimationFrame(step);
  };
  CS.raf=requestAnimationFrame(step);
}
function runStart(){
  cStop();const A=isA();Object.assign(RN,{v:2,o2:100,bpm:88,gap:55,wv:2,wt:0,sniff:0,stop:0,lastB:0,br:[],phase:'run',hi:0,off:0,said:{},pTick:null,pEnd:null,animT:0,ecg:Array(64).fill(0)});
  $('cWork').innerHTML=`<div class="run"><div class="track" id="rTrack"><svg viewBox="0 0 840 165" style="position:absolute;left:0;top:0;width:100%;height:62%;pointer-events:none" aria-hidden="true"><circle cx="760" cy="46" r="24" fill="#ffe066" stroke="#3b2f5c" stroke-width="3"/><g fill="#fff" opacity=".88"><path d="M120 56 Q135 34 162 42 Q180 28 202 44 Q220 46 216 62 H118 Z"/><path d="M460 44 Q478 24 504 34 Q524 22 544 38 Q562 42 556 56 H456 Z"/></g></svg><div class="rground" id="rGround"></div><div class="rme" id="rMe"><div class="hd">${avatar(S.player)}</div>${legsSVG()}</div><div class="rwj hop" id="rWj">${wanjiSVG()}<span class="hidden" id="rSnif">${rFlowerSVG()}</span></div></div>
  <div class="rbot"><div class="rbody" id="rBody">${organsSVG()}</div><div class="rmid"><div class="rg">${COR_IC('lungs')}<div class="cbar"><i id="rO2" style="width:100%;--bc:#6ec8ff"></i></div></div><div class="recg"><svg viewBox="0 0 268 46" preserveAspectRatio="none"><polyline id="rEcgLine" points="" fill="none" stroke="#5ff59b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><b id="rEcgBpm">88 BPM</b></div>${A?'':'<div class="rnum" id="rNum"></div>'}<div id="rCtl"></div></div></div></div>`;
  runCtl();
  $('rBody').addEventListener('pointerdown',()=>breathe());
  say(T('Rattrape Wanji ! Touche le coureur. Et quand tu n\'as plus de souffle, touche le bouton bleu.','Rattrape Wanji ! Choisis ta vitesse et respire : regarde les billes d\'O₂ et l\'ECG.'));
  beatLoop();startHeartAnim();cEvery(runTick,100);
}
function runCtl(){
  $('rCtl').innerHTML=`<div class="rspd">${[[1,'walk','Marcher'],[2,'run','Courir'],[3,'sprint','À fond !']].map(([v,ic,n])=>`<button class="lopt ${RN.v===v?'sel':''}" data-v="${v}">${COR_IC(ic)}<span>${n}</span></button>`).join('')}</div>
  <button class="btn b-blue rbreath" id="rBreath" style="margin-top:8px;width:100%;display:flex;align-items:center;justify-content:center;gap:10px">${COR_IC('lungs')}<span>${T('Respirer !','Respirer')}</span></button>`;
  $('rBreath').addEventListener('pointerdown',()=>breathe());
}
function runSpeed(v){if(RN.phase!=='run')return;sfx.click();RN.v=v;runCtl();if(isA()){RN.lc=performance.now();say(['','Je marche. Tout doux !','Je cours !','À fond, comme une fusée !'][v]);}}
function coach(t,force){if(!isA())return;const now=performance.now();if(!force&&now-(RN.lc||0)<5500)return;RN.lc=now;say(t);}
function breathe(){
  if(RN.phase!=='run')return;const A=isA(),now=performance.now(),dt=now-RN.lastB;RN.lastB=now;RN.br.push(now);
  RN.o2=Math.min(100,RN.o2+(A?14:dt>500?8:3));noise(.35,.06,'bandpass',700);
  const l=$('rLungs');if(l){l.classList.add('in');setTimeout(()=>l.classList.remove('in'),380);}
  if(!A&&dt<300&&!RN.said.fast){RN.said.fast=1;say('Respire plus lentement et plus fort : des petites respirations rapides ne remplissent pas les poumons.',false);}
}
function runTick(){
  const A=isA(),R=RN;
  if(R.phase==='pulse'||R.phase==='rest'||R.phase==='sleep'){const tg=R.phase==='sleep'?65:A?80:95;R.bpm+=(tg-R.bpm)*(R.phase==='pulse'?.006:.03);if(R.phase==='pulse')R.samp.push(R.bpm);runNum();return;}
  if(R.phase!=='run')return;
  if(A){const bb=$('rBreath');if(bb)bb.classList.toggle('cnudge',R.o2<45);
    if(R.o2<40&&!R.said.o2l){R.said.o2l=1;coach('Tu n\'as plus de souffle ! Touche le bouton bleu pour respirer.',true);}
    else if(R.o2<40)coach('Respire ! Le bouton bleu !');
    if(R.o2>70)R.said.o2l=0;
    if(R.gap<16&&!R.said.near){R.said.near=1;coach('Presque ! Encore un peu !',true);}
    else if(R.v===1&&R.gap>45)coach('Wanji va plus vite que toi ! Touche le bouton Courir.');
    else if(R.gap>80)coach('Wanji renifle une fleur… Vite, rattrape-le !');}
  const dem=[0,.25,.75,1.7][R.v]*(A?.55:1);
  if(R.stop>0){R.stop--;R.o2=Math.min(100,R.o2+1.6);if(!R.stop)say(T('C\'est reparti !','Ça va mieux : reprends doucement.'),false);}
  else R.o2=Math.max(A?18:0,R.o2-dem);
  if(!A&&R.o2<=0&&!R.stop){R.stop=30;R.v=1;runCtl();sfx.whine();award('c_cote');say('Point de côté ! Tes muscles manquent d\'oxygène. Ralentis et respire profondément.','Point de côté !');}
  const spd=R.stop?0:[0,1,2.4,3.6][R.v]*(A&&R.o2<25?.7:1);
  if(--R.wt<=0){R.wt=15+Math.floor(Math.random()*20);R.sniff=Math.random()<.2?14:0;R.wv=1.5+Math.random()*1.2;}
  let wv=R.wv;if(R.sniff>0){R.sniff--;wv=0;}if(R.gap>108)wv=0;
  R.gap=Math.max(0,R.gap+(wv-spd)*.6);
  const tgt=R.stop?125:([0,100,145,180][R.v]+(100-R.o2)*.15)*(A?.9:1);R.bpm+=(tgt-R.bpm)*.035;
  if(R.bpm>=(A?125:150)){R.hi++;if(R.hi===10){award('c_coeur');savant('coeur',Math.round(R.bpm));if(A)coach('Écoute : boum boum ! Quand tu cours, ton cœur bat très vite.',true);else say('Plus de 150 battements par minute : ton cœur envoie plus de sang, donc plus d\'oxygène, à tes muscles.',false);}}
  if(R.bpm>140&&Math.random()<.07){const d=document.createElement('div');d.className='sweat';d.innerHTML=corNutSVG('w');d.style.left=(80+rnd(0,60))+'px';d.style.top='110px';$('rTrack').appendChild(d);setTimeout(()=>d.remove(),1000);
    if(A&&!R.said.sweat){R.said.sweat=1;coach('Tu transpires : la sueur rafraîchit ton corps !');}
    if(!A&&!R.said.sweat){R.said.sweat=1;say('Tu transpires : la sueur qui sèche sur la peau refroidit le corps.',false);}}
  R.off+=spd*5;$('rGround').style.backgroundPosition=`${-R.off}px 0`;
  const me=$('rMe');me.classList.toggle('still',!spd);me.style.setProperty('--leg',(.9/Math.max(1,spd)).toFixed(2)+'s');
  const wj=$('rWj');wj.style.left=(190+R.gap*5)+'px';wj.classList.toggle('hop',wv>0);
  $('rSnif').classList.toggle('hidden',!(R.sniff>0||R.gap>108));
  const o=$('rO2');o.style.width=R.o2+'%';o.style.setProperty('--bc',R.o2<25?'#ff6a6a':'#6ec8ff');
  runNum();
  if(R.gap<=0)runWin();
}
function runNum(){const n=$('rNum');if(!n)return;const now=performance.now(),b=RN.br.filter(t=>now-t<15000).length*4;n.innerHTML=`${Math.round(RN.bpm)} battements / min · ${RN.phase==='run'?b:Math.round(RN.phase==='sleep'?12:18)} respirations / min`;}
function runWin(){
  const A=isA();RN.phase='win';$('rMe').classList.add('still');$('rWj').classList.remove('hop');
  const w=$('rWj').querySelector('.wj');if(w)w.classList.add('happy');sfx.bark();sfx.fanfare();burst($('rWj'),['⭐','✨'],10,140);
  award('c_course');const st=firstStar('course'+AB());
  say(T(`Attrapé ! Wanji est tout content !${st?' Une étoile !':''}`,`Wanji est rattrapé${st?' : +1 étoile':''} ! Maintenant, prends ton pouls.`),T(undefined,'Attrapé !'));
  cLater(pulseStart,2200);
}
function pulseStart(){
  clearInterval(RN.pTick);clearTimeout(RN.pEnd);RN.pTick=RN.pEnd=null;
  const A=isA();RN.phase='pulse';RN.taps=0;RN.good=0;RN.samp=[];RN.t0=0;if(A)RN.bpm=80;
  $('rCtl').innerHTML=`<div class="rnum">${T('Pose ta main sur ton cœur. Tape le gros cœur en même temps : boum, boum !','Prends ton pouls : touche le cœur à chaque battement pendant 10 secondes.')}</div><button class="pheart" id="pHeart" style="display:flex;align-items:center;justify-content:center;margin:4px auto">${COR_IC('heart')}</button><div class="rnum" id="pInfo" style="text-align:center">${A?'':'Touche le cœur pour commencer'}</div>`;
  const hsvg=$('pHeart').querySelector('svg');if(hsvg){hsvg.style.width='90px';hsvg.style.height='90px';}
  $('pHeart').addEventListener('pointerdown',pulseTap);
  say(T('Pose ta main sur ton cœur. Tu le sens ? Tape le gros cœur en même temps : boum, boum !','Touche le cœur à chaque battement pendant 10 secondes. Je multiplierai par 6.'));
}
function pulseTap(){
  const A=isA(),now=performance.now();if(RN.phase!=='pulse')return;
  if(A){const ph=now-RN.lastBeat,per=60000/RN.bpm,near=Math.min(ph,per-ph)<280;RN.taps++;if(near){RN.good++;burst($('pHeart'),['✨'],2,50);}
    $('pInfo').innerHTML=Array.from({length:RN.good},()=>COR_IC('heart')).join('');if(near&&RN.good===3)say('Bravo, continue : boum, boum !');if(RN.good>=6||RN.taps>=14)pulseEnd(true);return;}
  if(!RN.t0){RN.t0=now;RN.samp=[];RN.pEnd=cLater(()=>pulseEnd(),10000);RN.pTick=cEvery(()=>{const s=Math.max(0,10-Math.floor((performance.now()-RN.t0)/1000));const i=$('pInfo');if(i)i.textContent=`${s} s · ${RN.taps} battements`;},200);}
  RN.taps++;
}
function pulseEnd(){
  clearInterval(RN.pTick);clearTimeout(RN.pEnd);RN.pTick=RN.pEnd=null;
  const A=isA();RN.phase='rest';
  let ok=true,msg;
  if(A){msg='Bravo ! Tu as senti ton cœur battre ! Tu veux faire dodo ? Touche la lune.';}
  else{const real=Math.round(RN.samp.reduce((a,b)=>a+b,0)/Math.max(1,RN.samp.length)),est=RN.taps*6;ok=Math.abs(est-real)<=Math.max(12,real*.12);
    msg=ok?`${RN.taps} battements en 10 s × 6 = ${est} par minute. Ton cœur battait à ${real} : bien compté ! Au repos, un enfant${KF.ages?' de 10 ans':''} est entre 70 et 110.`:`Tu as compté ${est} par minute, le cœur battait à ${real}. Réessaie en touchant à chaque « boum ».`;}
  if(ok){award('c_pouls');firstStar('pouls'+AB());sfx.ding();}else sfx.whine();
  $('rCtl').innerHTML=`<div class="rnum">${msg}</div><div class="rspd" style="margin-top:8px">${ok?'':`<button class="lopt" data-rgo="pulse">${COR_IC('heart')}<span>Recompter</span></button>`}<button class="lopt" data-rgo="sleep">${COR_IC('sleep')}<span>Faire dodo</span></button><button class="lopt" data-rgo="again">${COR_IC('run')}<span>Rejouer</span></button></div>`;
  say(msg,T(undefined,ok?'Bien compté !':false));
}
function runGo(k){
  sfx.click();
  if(k==='again')return runStart();
  if(k==='pulse')return pulseStart();
  if(k==='sleep'){RN.phase='sleep';const me=$('rMe');if(me)me.classList.add('still');const wj=$('rWj');if(wj)wj.style.display='none';if(!$('rSleepWj'))$('rTrack').insertAdjacentHTML('beforeend',sleepWanjiSVG());
    say(T('Chut… Wanji fait la sieste et le cœur ralentit.','Pendant le sommeil, le cœur et la respiration ralentissent : observe l\'ECG !'));
    cLater(()=>{award('c_dodo');burst($('rBody'),['⭐','✨'],5,100);say(T('Tu entends ? Le cœur bat tout doucement : il se repose. Bravo !','Au repos, le cœur est redescendu : un cœur entraîné par le sport ralentit encore plus vite.'),T(undefined,false));},6000);}
}

/* =========================================================================
 * 4. LES 5 SENS (v54 : 5 vraies expériences sensorielles, 0 emoji, 0 filtre SVG)
 * ========================================================================= */
const SENS=[{id:'ouie',ic:'ear',n:"L'ouïe",st:'c_oreille'},{id:'vue',ic:'eye',n:'La vue',st:'c_oeil'},{id:'gout',ic:'tongue',n:'Le goût',st:'c_gout'},{id:'toucher',ic:'hand',n:'Le toucher',st:'c_toucher'},{id:'odorat',ic:'nose',n:"L'odorat",st:'c_nez'}];
const SN={};

/* Illustrations SVG #3b2f5c pour l'Ouïe, le Goût et le Toucher (0 emoji) */
function corSensArtSVG(id,cls='cic'){
  const P=COR_P,m={
    /* Ouïe (9 sons) */
    chien:`<circle cx="30" cy="34" r="18" fill="#d99464" stroke="${P}" stroke-width="3"/><ellipse cx="30" cy="39" rx="11" ry="9" fill="#fff5e6"/><path d="M13 24 L17 9 L27 20 M47 24 L43 9 L33 20" fill="#b9784a" stroke="${P}" stroke-width="2.8" stroke-linejoin="round"/><circle cx="23" cy="31" r="2.8" fill="${P}"/><circle cx="37" cy="31" r="2.8" fill="${P}"/><ellipse cx="30" cy="37" rx="4.5" ry="3" fill="${P}"/><path d="M26 42 Q30 46 34 42" fill="none" stroke="${P}" stroke-width="2.4" stroke-linecap="round"/>`,
    eau:`<path d="M30 8 C19 24 15 32 15 39 A15 15 0 0 0 45 39 C45 32 41 24 30 8 Z" fill="#6ec8ff" stroke="${P}" stroke-width="3.2"/><path d="M23 36 A7 7 0 0 0 30 45" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".75"/>`,
    cloche:`<path d="M30 11 C19 11 15 21 15 32 L11 43 H49 L45 32 C45 21 41 11 30 11 Z" fill="#ffd23a" stroke="${P}" stroke-width="3.2" stroke-linejoin="round"/><circle cx="30" cy="46" r="5" fill="#e6a61a" stroke="${P}" stroke-width="2.6"/><path d="M27 11 V7 H33 V11" fill="none" stroke="${P}" stroke-width="3"/>`,
    orage:`<path d="M16 34 H45 A9 9 0 0 0 44 17 A12 12 0 0 0 21 15 A8 8 0 0 0 16 34 Z" fill="#8b9cc4" stroke="${P}" stroke-width="3"/><path d="M31 32 L23 44 H30 L26 55 L39 41 H32 Z" fill="#ffd23a" stroke="${P}" stroke-width="2.4" stroke-linejoin="round"/>`,
    abeille:`<ellipse cx="26" cy="22" rx="9" ry="7" fill="#dff6ff" stroke="${P}" stroke-width="2.4"/><ellipse cx="38" cy="22" rx="9" ry="7" fill="#dff6ff" stroke="${P}" stroke-width="2.4"/><ellipse cx="31" cy="36" rx="17" ry="12" fill="#ffd23a" stroke="${P}" stroke-width="3"/><path d="M24 25 V47 M33 24 V48 M41 27 V45" stroke="${P}" stroke-width="4"/><circle cx="19" cy="34" r="2.2" fill="${P}"/>`,
    coeur:`<path d="M30 50 C10 36 8 18 19 12 C25 9 30 15 30 18 C30 15 35 9 41 12 C52 18 50 36 30 50 Z" fill="#ff4d6d" stroke="${P}" stroke-width="3.2" stroke-linejoin="round"/><ellipse cx="21" cy="23" rx="3.5" ry="6" fill="#fff" opacity=".4" transform="rotate(-24 21 23)"/>`,
    croque:`<path d="M30 17 C17 13 10 22 12 35 C14 47 22 53 30 49 C38 53 46 47 48 35 C42 34 40 26 46 21 C42 15 36 14 30 17 Z" fill="#ff5a5a" stroke="${P}" stroke-width="3.2"/><path d="M30 17 Q32 8 38 7" fill="none" stroke="#7a4c28" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="40" cy="12" rx="7" ry="4" fill="#4dc46a" stroke="${P}" stroke-width="2.2" transform="rotate(-24 40 12)"/>`,
    papier:`<path d="M12 10 H28 L25 22 L31 32 L26 42 L29 50 H12 Z" fill="#fff" stroke="${P}" stroke-width="3" stroke-linejoin="round"/><path d="M34 10 H48 V50 H35 L32 42 L37 32 L31 22 Z" fill="#eef4fc" stroke="${P}" stroke-width="3" stroke-linejoin="round"/><path d="M16 20 H22 M16 30 H23 M38 20 H44 M38 30 H44" stroke="#9aa6bf" stroke-width="2.4" stroke-linecap="round"/>`,
    oiseau:`<ellipse cx="29" cy="35" rx="15" ry="12" fill="#59b8ff" stroke="${P}" stroke-width="3"/><circle cx="38" cy="24" r="9" fill="#59b8ff" stroke="${P}" stroke-width="3"/><path d="M46 23 L54 26 L46 29 Z" fill="#ff9a3c" stroke="${P}" stroke-width="2.2" stroke-linejoin="round"/><path d="M14 35 L7 29 L11 41 Z" fill="#3a8ee0" stroke="${P}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="40" cy="22" r="2.2" fill="${P}"/><path d="M22 33 Q30 30 34 38" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>`,
    /* Goût (12 aliments) */
    bonbon:`<path d="M8 22 L19 29 L8 38 Z M52 22 L41 29 L52 38 Z" fill="#ff9ac2" stroke="${P}" stroke-width="2.8" stroke-linejoin="round"/><circle cx="30" cy="30" r="13" fill="#ff5c93" stroke="${P}" stroke-width="3"/><path d="M23 22 Q30 30 24 38 M36 22 Q30 30 36 38" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    miel:`<rect x="16" y="18" width="28" height="32" rx="10" fill="#ffb830" stroke="${P}" stroke-width="3"/><rect x="14" y="11" width="32" height="9" rx="4" fill="#d97b24" stroke="${P}" stroke-width="2.8"/><path d="M22 20 Q25 28 28 20 Q31 30 35 20" fill="#ffd966" stroke="${P}" stroke-width="2"/>`,
    fraise:`<path d="M30 52 C17 44 12 28 16 20 C20 14 40 14 44 20 C48 28 43 44 30 52 Z" fill="#ff4d6d" stroke="${P}" stroke-width="3.2"/><path d="M18 19 L25 11 L30 17 L35 11 L42 19 L30 22 Z" fill="#4dc46a" stroke="${P}" stroke-width="2.4" stroke-linejoin="round"/><circle cx="24" cy="29" r="1.8" fill="#ffe680"/><circle cx="35" cy="28" r="1.8" fill="#ffe680"/><circle cx="30" cy="37" r="1.8" fill="#ffe680"/><circle cx="24" cy="40" r="1.8" fill="#ffe680"/><circle cx="36" cy="40" r="1.8" fill="#ffe680"/>`,
    bretzel:`<path d="M14 38 C8 22 22 10 30 24 C38 10 52 22 46 38 C42 48 28 48 30 32 C32 48 18 48 14 38 Z" fill="none" stroke="${P}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 38 C8 22 22 10 30 24 C38 10 52 22 46 38 C42 48 28 48 30 32 C32 48 18 48 14 38 Z" fill="none" stroke="#c97f36" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="22" r="2" fill="#fff"/><circle cx="40" cy="22" r="2" fill="#fff"/><circle cx="30" cy="36" r="2" fill="#fff"/>`,
    frites:`<rect x="16" y="10" width="6" height="24" rx="2" fill="#ffd23a" stroke="${P}" stroke-width="2.2"/><rect x="24" y="7" width="6" height="27" rx="2" fill="#ffdf5a" stroke="${P}" stroke-width="2.2"/><rect x="32" y="9" width="6" height="25" rx="2" fill="#ffd23a" stroke="${P}" stroke-width="2.2"/><rect x="39" y="13" width="6" height="21" rx="2" fill="#ffbe2e" stroke="${P}" stroke-width="2.2"/><path d="M12 26 H48 L43 52 H17 Z" fill="#ff5468" stroke="${P}" stroke-width="3" stroke-linejoin="round"/>`,
    olive:`<ellipse cx="30" cy="32" rx="14" ry="18" fill="#7ab83c" stroke="${P}" stroke-width="3.2" transform="rotate(-18 30 32)"/><circle cx="24" cy="22" r="4" fill="#ff5a5a" stroke="${P}" stroke-width="2"/>`,
    citron:`<path d="M10 30 C16 14 44 14 50 30 C44 46 16 46 10 30 Z" fill="#ffe63b" stroke="${P}" stroke-width="3.2"/><circle cx="10" cy="30" r="3" fill="#ffe63b" stroke="${P}" stroke-width="2.4"/><circle cx="50" cy="30" r="3" fill="#ffe63b" stroke="${P}" stroke-width="2.4"/><ellipse cx="28" cy="24" rx="8" ry="3" fill="#fff" opacity=".45"/>`,
    cornichon:`<path d="M14 44 Q18 22 42 14 Q48 16 46 24 Q28 32 24 48 Q16 50 14 44 Z" fill="#46a34a" stroke="${P}" stroke-width="3.2"/><circle cx="24" cy="36" r="2.2" fill="#2c6e2f"/><circle cx="32" cy="28" r="2.2" fill="#2c6e2f"/><circle cx="40" cy="21" r="2" fill="#2c6e2f"/>`,
    pommev:`<path d="M30 17 C17 13 10 22 12 35 C14 47 22 53 30 49 C38 53 46 47 48 35 C50 22 43 13 30 17 Z" fill="#7bd948" stroke="${P}" stroke-width="3.2"/><path d="M30 17 Q32 8 38 7" fill="none" stroke="#7a4c28" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="22" cy="28" rx="4" ry="8" fill="#fff" opacity=".35" transform="rotate(-14 22 28)"/>`,
    cafe:`<path d="M12 22 H42 V36 A13 13 0 0 1 29 49 H25 A13 13 0 0 1 12 36 Z" fill="#fff" stroke="${P}" stroke-width="3"/><path d="M42 25 H48 A5 5 0 0 1 48 37 H42" fill="none" stroke="${P}" stroke-width="3"/><ellipse cx="27" cy="22" rx="15" ry="4" fill="#5e3722" stroke="${P}" stroke-width="2.4"/><path d="M21 14 Q23 9 21 6 M31 14 Q33 9 31 6" fill="none" stroke="#9aa6bf" stroke-width="2.5" stroke-linecap="round"/>`,
    choco:`<rect x="12" y="12" width="36" height="36" rx="6" fill="#4a2818" stroke="${P}" stroke-width="3.2"/><path d="M12 24 H48 M12 36 H48 M24 12 V48 M36 12 V48" stroke="${P}" stroke-width="2.4"/><text x="30" y="34" text-anchor="middle" font-size="11" font-weight="900" fill="#ffd25a">90%</text>`,
    endive:`<path d="M30 8 C19 16 16 36 22 50 H38 C44 36 41 16 30 8 Z" fill="#f7f5c4" stroke="${P}" stroke-width="3"/><path d="M24 22 Q30 10 36 22 Q32 36 30 50 Q28 36 24 22 Z" fill="#d9ea78" stroke="${P}" stroke-width="2"/>`,
    /* Saveurs bols */
    sucre:`<circle cx="30" cy="30" r="19" fill="#ff9ac2" stroke="${P}" stroke-width="3"/><circle cx="23" cy="27" r="2.8" fill="${P}"/><circle cx="37" cy="27" r="2.8" fill="${P}"/><path d="M22 35 Q30 43 38 35" fill="none" stroke="${P}" stroke-width="3" stroke-linecap="round"/><circle cx="19" cy="33" r="3" fill="#ff5c93" opacity=".55"/><circle cx="41" cy="33" r="3" fill="#ff5c93" opacity=".55"/>`,
    sale:`<rect x="18" y="20" width="24" height="28" rx="6" fill="#eef4fc" stroke="${P}" stroke-width="3"/><rect x="20" y="12" width="20" height="9" rx="4" fill="#9aa6bf" stroke="${P}" stroke-width="2.8"/><circle cx="26" cy="32" r="2" fill="${P}"/><circle cx="34" cy="32" r="2" fill="${P}"/><circle cx="30" cy="38" r="2" fill="${P}"/>`,
    acide:`<circle cx="30" cy="30" r="19" fill="#ffe666" stroke="${P}" stroke-width="3"/><path d="M19 25 L26 28 L19 31 M41 25 L34 28 L41 31" fill="none" stroke="${P}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 38 Q27 34 30 38 Q33 42 37 38" fill="none" stroke="${P}" stroke-width="3" stroke-linecap="round"/>`,
    amer:`<circle cx="30" cy="30" r="19" fill="#a8e07a" stroke="${P}" stroke-width="3"/><circle cx="23" cy="26" r="2.8" fill="${P}"/><circle cx="37" cy="26" r="2.8" fill="${P}"/><path d="M22 37 H38" stroke="${P}" stroke-width="3" stroke-linecap="round"/><path d="M27 37 V43 A3 3 0 0 0 33 43 V37 Z" fill="#ff7a96" stroke="${P}" stroke-width="2"/>`,
    /* Toucher (9 objets) */
    peluche:`<circle cx="18" cy="18" r="7" fill="#c98e5b" stroke="${P}" stroke-width="2.8"/><circle cx="42" cy="18" r="7" fill="#c98e5b" stroke="${P}" stroke-width="2.8"/><circle cx="30" cy="30" r="16" fill="#d9a06c" stroke="${P}" stroke-width="3"/><ellipse cx="30" cy="35" rx="8" ry="6" fill="#fff2de"/><circle cx="24" cy="27" r="2.5" fill="${P}"/><circle cx="36" cy="27" r="2.5" fill="${P}"/><ellipse cx="30" cy="33" rx="3" ry="2" fill="${P}"/>`,
    cactus:`<rect x="24" y="14" width="12" height="36" rx="6" fill="#4db85c" stroke="${P}" stroke-width="3"/><path d="M24 32 H15 V22 M36 28 H45 V19" fill="none" stroke="${P}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 32 H15 V22 M36 28 H45 V19" fill="none" stroke="#4db85c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 18 L24 20 M40 16 L36 18 M12 24 L15 26 M48 21 L45 23" stroke="${P}" stroke-width="2.2" stroke-linecap="round"/>`,
    glacon:`<rect x="13" y="13" width="34" height="34" rx="8" fill="#bfeaff" stroke="${P}" stroke-width="3.2"/><path d="M19 21 L27 19 M19 29 L33 21 M27 39 L41 31" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>`,
    caillou:`<path d="M12 38 Q10 22 24 16 Q38 12 48 24 Q52 38 42 46 Q24 50 12 38 Z" fill="#9ea7b8" stroke="${P}" stroke-width="3.2"/><path d="M20 26 Q28 22 36 26" fill="none" stroke="#cfd6e3" stroke-width="3" stroke-linecap="round"/>`,
    escargot:`<path d="M10 44 H46 Q52 44 50 38 Q46 34 40 36 L14 38 Q8 40 10 44 Z" fill="#ffd9a0" stroke="${P}" stroke-width="2.8"/><circle cx="27" cy="30" r="13" fill="#c98a5a" stroke="${P}" stroke-width="3"/><path d="M27 30 m0 -7 a7 7 0 1 1 -6 4 a4 4 0 1 1 3 2" fill="none" stroke="${P}" stroke-width="2.4" stroke-linecap="round"/><path d="M44 36 L47 26 M48 37 L53 28" stroke="${P}" stroke-width="2.4" stroke-linecap="round"/>`,
    eponge:`<rect x="10" y="16" width="40" height="28" rx="8" fill="#ffe04d" stroke="${P}" stroke-width="3.2"/><circle cx="20" cy="26" r="3" fill="#e0a81a"/><circle cx="33" cy="24" r="3.5" fill="#e0a81a"/><circle cx="42" cy="34" r="2.8" fill="#e0a81a"/><circle cx="24" cy="36" r="2.4" fill="#e0a81a"/>`,
    cuillere:`<ellipse cx="22" cy="20" rx="10" ry="13" fill="#d8e2f0" stroke="${P}" stroke-width="3" transform="rotate(-35 22 20)"/><line x1="29" y1="28" x2="48" y2="48" stroke="${P}" stroke-width="7" stroke-linecap="round"/><line x1="29" y1="28" x2="48" y2="48" stroke="#d8e2f0" stroke-width="3" stroke-linecap="round"/>`,
    wanji:`<circle cx="30" cy="34" r="18" fill="#d99464" stroke="${P}" stroke-width="3"/><ellipse cx="30" cy="39" rx="11" ry="9" fill="#fff5e6"/><path d="M13 24 L17 9 L27 20 M47 24 L43 9 L33 20" fill="#b9784a" stroke="${P}" stroke-width="2.8" stroke-linejoin="round"/><circle cx="23" cy="31" r="2.8" fill="${P}"/><circle cx="37" cy="31" r="2.8" fill="${P}"/><ellipse cx="30" cy="37" rx="4.5" ry="3" fill="${P}"/><path d="M27 42 Q30 50 33 42" fill="#ff7a96" stroke="${P}" stroke-width="2"/>`,
    chataigne:`<circle cx="30" cy="30" r="16" fill="#70b848" stroke="${P}" stroke-width="2.8"/>${[0,45,90,135,180,225,270,315].map(a=>`<line x1="${(30+Math.cos(a*Math.PI/180)*15).toFixed(1)}" y1="${(30+Math.sin(a*Math.PI/180)*15).toFixed(1)}" x2="${(30+Math.cos(a*Math.PI/180)*22).toFixed(1)}" y2="${(30+Math.sin(a*Math.PI/180)*22).toFixed(1)}" stroke="${P}" stroke-width="2.6" stroke-linecap="round"/>`).join('')}<circle cx="30" cy="31" r="10" fill="#8b4e2b" stroke="${P}" stroke-width="2.4"/><ellipse cx="27" cy="27" rx="3" ry="2" fill="#fff" opacity=".4"/>`
  };
  return `<svg class="${cls}" viewBox="0 0 60 60" aria-hidden="true">${m[id]||''}</svg>`;
}

function sensStart(){COR_SCOPE.stop();cancelAnimationFrame(CS.raf);CS.raf=0;SN.q=null;
  cancelAnimationFrame(CS.raf);CS.raf=0;
  const cb=C_();SN.k=null;
  $('cWork').innerHTML=`<div class="vhead">${T('Choisis un sens !','Les 5 sens : choisis une expérience.')}</div><div class="sgrid">${SENS.map(s=>`<button class="scard ${cb.sens[s.id]?'done':''}" data-sens="${s.id}">${COR_IC(s.ic)}<span>${s.n}</span></button>`).join('')}</div>`;
  say(T('Tes oreilles, tes yeux, ta langue, tes mains, ton nez : choisis !','Choisis un sens à tester.'),T(undefined,false));
}
function sensOpen(k){sfx.click();COR_SCOPE.stop();cancelAnimationFrame(CS.raf);CS.raf=0;SN.q=null;SN.k=k;({ouie:ouieStart,vue:vueStart,gout:goutStart,toucher:touchStart,odorat:noseStart})[k]();}
function sHead(t){return `<div class="shead"><button class="sback" data-sback="1" aria-label="Retour">${COR_IC('back')}</button><span>${t}</span></div>`;}
const SFACT={ouie:"Le son est une vibration de l'air : elle fait vibrer ton tympan, et ton cerveau la reconnaît. Aigu = vibrations rapides, grave = vibrations lentes.",
  vue:"La pupille est un trou dans l'iris : elle rétrécit au soleil pour protéger l'œil, et s'agrandit dans le noir pour capter le peu de lumière.",
  gout:"La « carte de la langue » est une légende : on sent toutes les saveurs partout sur la langue. Il existe même une 5e saveur, l'umami (le goût du bouillon ou du parmesan).",
  toucher:"Le bout des doigts a des milliers de petits capteurs : pour le chaud, le froid, la pression, la douleur.",
  odorat:"Le nez fait presque tout le goût : quand on est enrhumé, tout semble fade. Et le nez de Wanji est des milliers de fois plus fin que le nôtre !"};
function sensEnd(win,score){
  cancelAnimationFrame(CS.raf);CS.raf=0;
  const k=SN.k,s=SENS.find(x=>x.id===k),A=isA();SN.q=null;if(!s)return;
  if(win){C_().sens[k]=1;saveDB();award(s.st);const st=firstStar('sens_'+k+AB());sfx.fanfare();burst($('cWork'),['⭐','✨'],10,200);
    say(T(`Bravo !${st?' Une étoile !':''}`,`${score?score+' : ':''}bravo${st?', +1 étoile':''} !`),T(undefined,'Bravo !'));}
  else{sfx.whine();say(T('Presque ! On réessaie ?',`${score} : il en faut un peu plus. Réessaie !`),false);}
  const extra=(!A&&k==='gout')?`<button class="btn b-blue" data-tmap="1" style="display:inline-flex;align-items:center;gap:8px">${COR_IC('tongue')}<span>Tester la langue</span></button>`:(!A&&k==='vue')?`<button class="btn b-blue" data-illu="1" style="display:inline-flex;align-items:center;gap:8px">${COR_IC('illu')}<span>Illusion optique</span></button>`:'';
  $('cWork').innerHTML=sHead(s.n)+`<div style="display:flex;justify-content:center;margin:14px 0">${COR_IC(win?'trophy':'replay')}</div>${A?'':`<div class="cfact">${SFACT[k]}</div>`}<div class="cfoot">${extra}<button class="btn b-orange" data-sens="${k}">${T('Encore','Rejouer')}</button><button class="btn b-grey" data-sback="1">${T('Les sens','Les 5 sens')}</button></div>`;
  const ic=$('cWork').querySelector('div[style*="justify-content:center"] .cic');if(ic){ic.style.width='92px';ic.style.height='92px';}
}

/* --- 4.1 L'OUÏE : onde sonore oscillante + tympan vibrant + 9 cartes SVG --- */
const SOUNDS=[
  {id:'chien',n:'Un chien',fr:2.6,p:()=>SND.chien()},{id:'eau',n:"De l'eau",fr:3.4,p:()=>SND.eau()},
  {id:'cloche',n:'Une cloche',fr:6.2,p:()=>SND.cloche()},{id:'orage',n:"L'orage",fr:1.2,p:()=>SND.orage()},
  {id:'abeille',n:'Une abeille',fr:7.5,p:()=>SND.abeille()},{id:'coeur',n:'Un cœur',fr:1.5,p:()=>SND.coeur()},
  {id:'croque',n:'On croque une pomme',fr:4.2,p:()=>SND.croque()},{id:'papier',n:'Du papier déchiré',fr:5.4,p:()=>SND.papier()},
  {id:'oiseau',n:'Un oiseau',fr:6.8,p:()=>SND.oiseau()}
];
function ouieWaveBoxHTML(){
  const P=COR_P;
  return `<div class="swave-box"><svg viewBox="0 0 360 100" style="flex:1"><line x1="0" y1="50" x2="360" y2="50" stroke="#2d3f6b" stroke-width="2" stroke-dasharray="6 6"/><polyline id="sWave" points="0,50 360,50" fill="none" stroke="#64e8ff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <svg viewBox="0 0 116 100" style="width:116px;flex:none" aria-hidden="true">
      <rect x="6" y="34" width="38" height="32" rx="8" fill="#ffd9bf" stroke="${P}" stroke-width="3"/>
      <g id="sDrum"><ellipse cx="52" cy="50" rx="9" ry="26" fill="#ff9fb8" stroke="${P}" stroke-width="3.2"/><path d="M58 46 L76 34 L88 48 L96 48" fill="none" stroke="#fff5e0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M58 46 L76 34 L88 48 L96 48" fill="none" stroke="${P}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>
      <circle cx="98" cy="50" r="12" fill="#ffe680" stroke="${P}" stroke-width="2.6"/><path d="M98 50 m0 -5 a5 5 0 1 1 -4 3" fill="none" stroke="${P}" stroke-width="2"/>
      <text x="58" y="94" text-anchor="middle" font-size="12" font-weight="900" fill="#a8d8ff">Tympan</text>
    </svg></div>`;
}
function animSoundWave(freq,dur=1200){
  cancelAnimationFrame(CS.raf);
  const t0=performance.now();
  const step=now=>{
    const el=$('sWave'),dr=$('sDrum');if(!el||SN.k!=='ouie')return;
    const u=Math.min(1,(now-t0)/dur),amp=Math.sin(u*Math.PI)*34;
    const pts=[];
    for(let i=0;i<=48;i++){const x=i*7.5,env=Math.sin(i/48*Math.PI);const y=50+Math.sin(i*freq*.28-now*.018)*amp*env;pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);}
    el.setAttribute('points',pts.join(' '));
    if(dr){const dx=(Math.sin(now*.04*freq)*(amp/10)).toFixed(1);dr.setAttribute('transform',`translate(${dx} 0)`);}
    if(u<1)CS.raf=requestAnimationFrame(step);
    else{el.setAttribute('points','0,50 360,50');if(dr)dr.setAttribute('transform','');CS.raf=0;}
  };
  CS.raf=requestAnimationFrame(step);
}
function ouieStart(){SN.n=0;SN.ok=0;SN.used=[];ouieRound();}
function ouieRound(){
  if(SN.k!=='ouie')return;
  const A=isA();if(SN.n>=5)return sensEnd(SN.ok>=4,`${SN.ok}/5`);
  if(!A&&SN.n===4){SN.q={pitch:1,hi:Math.random()<.5?0:1,lock:false};
    $('cWork').innerHTML=sHead('Lequel est le plus aigu ? (5/5)')+`<div class="souie-top"><button class="splay" data-splay="1" aria-label="Écouter">${COR_IC('speaker')}</button>${ouieWaveBoxHTML()}</div><div class="schoices"><button class="schoice" data-sc="0"><b class="snum">1</b><span>Le 1er son</span></button><button class="schoice" data-sc="1"><b class="snum">2</b><span>Le 2e son</span></button></div>`;}
  else{const s=pick(SOUNDS.filter(x=>!SN.used.includes(x.id)));SN.used.push(s.id);const ch=shuf([s,...shuf(SOUNDS.filter(x=>x!==s)).slice(0,2)]);SN.q={s,lock:false};
    $('cWork').innerHTML=sHead(`Quel est ce bruit ? (${SN.n+1}/5)`)+`<div class="souie-top"><button class="splay" data-splay="1" aria-label="Écouter">${COR_IC('speaker')}</button>${ouieWaveBoxHTML()}</div><div class="schoices">${ch.map(c=>`<button class="schoice" data-sc="${c.id}">${corSensArtSVG(c.id)}${A?'':`<span>${c.n}</span>`}</button>`).join('')}</div>`;}
  if(SN.n===0)say(T('Écoute bien et regarde les vagues du son ! Touche le rond bleu pour réécouter.','Écoute et observe l\'onde faire vibrer le tympan ! Le rond bleu rejoue le son.'),T(undefined,false));
  cLater(sensPlay,650);
}
function sensPlay(){
  const q=SN.q;if(!q)return;const b=document.querySelector('.splay');if(b){b.classList.add('on');setTimeout(()=>b.classList.remove('on'),1400);}
  if(SN.k==='ouie'){
    if(q.pitch){const lo=262,hi=880;tone(q.hi===0?hi:lo,0,.6,'triangle',.2);animSoundWave(q.hi===0?7.5:1.6,700);
      cLater(()=>{tone(q.hi===0?lo:hi,0,.6,'triangle',.2);animSoundWave(q.hi===0?1.6:7.5,700);},950);}
    else{q.s.p();animSoundWave(q.s.fr||3.5,1200);}
  }
  if((SN.k==='gout'||SN.k==='toucher')&&q.it)say(SN.k==='gout'?q.it[1]:q.it[2]);
}
function sensAnswer(id){
  const q=SN.q;if(!q||q.lock)return;
  if(SN.k==='toucher')return touchAnswer(id);
  q.lock=true;const ok=q.pitch?+id===q.hi:id===q.s.id;const el=document.querySelector(`[data-sc="${id}"]`);
  if(ok){SN.ok++;sfx.ding();if(el){el.classList.add('ok');burst(el,['✨'],4,80);}}
  else{sfx.yuck();if(el)el.classList.add('no');const r=q.pitch?document.querySelector(`[data-sc="${q.hi}"]`):document.querySelector(`[data-sc="${q.s.id}"]`);if(r)r.classList.add('ok');
    say(q.pitch?'Non : un son aigu fait vibrer l\'air et le tympan plus vite.':T(`C'était : ${q.s.n.toLowerCase()} !`,`C'était : ${q.s.n.toLowerCase()}.`),false);}
  SN.n++;cLater(ouieRound,1350);
}

/* --- 4.2 LA VUE : pupille + jardin humain/Wanji dichromate (0 filtre SVG) + illusion optique Raf --- */
const LIGHTS={nuit:{ic:'moon',n:'Noir',s:1.55,bg:'#1d2340'},lampe:{ic:'lamp',n:'Lampe',s:1,bg:'#fff3c4'},soleil:{ic:'sun',n:'Soleil',s:.42,bg:'#fff9d6'}};
function vueStart(){SN.vdone=0;SN.seen={};SN.light='lampe';SN.pred=null;SN.dog=false;vueRender();say(T('Change la lumière et regarde le rond noir de l\'œil !','Change la lumière, teste les yeux de Wanji et essaie l\'illusion optique !'));}
function vueGardenSVG(dog){
  const P=COR_P,sky=dog?'#d9e7ff':'#9ad4ff',sun=dog?'#f2e58a':'#ffd23a',bush=dog?'#a89d52':'#54b54a',grass=dog?'#b5a84f':'#7ecc54',rb=dog?'#a69646':'#ff495c',fl=dog?'#c4b766':'#ff6e9c';
  return `<svg viewBox="0 0 780 132" preserveAspectRatio="xMidYMid slice" style="width:100%;height:126px;display:block">
    <rect width="780" height="132" fill="${sky}"/>
    <circle cx="718" cy="28" r="18" fill="${sun}" stroke="${P}" stroke-width="2.6"/>
    <path d="M24 64 Q56 26 98 44 Q130 22 162 58 Z M590 62 Q624 24 664 42 Q700 24 734 60 Z" fill="${bush}" stroke="${P}" stroke-width="2.8"/>
    <path d="M0 54 Q390 36 780 54 V132 H0 Z" fill="${grass}" stroke="${P}" stroke-width="3"/>
    <circle cx="118" cy="88" r="7" fill="${fl}" stroke="${P}" stroke-width="2"/><circle cx="662" cy="92" r="7" fill="${fl}" stroke="${P}" stroke-width="2"/>
    <g><circle cx="270" cy="84" r="24" fill="${rb}" stroke="${P}" stroke-width="3.2"/><path d="M254 74 Q270 88 286 74" fill="none" stroke="#fff" stroke-width="2.5" opacity=".45"/><text x="270" y="122" text-anchor="middle" font-size="13" font-weight="900" fill="${P}">Balle rouge</text></g>
    <g><circle cx="510" cy="84" r="24" fill="#3f8cff" stroke="${P}" stroke-width="3.2"/><path d="M494 74 Q510 88 526 74" fill="none" stroke="#fff" stroke-width="2.5" opacity=".55"/><text x="510" y="122" text-anchor="middle" font-size="13" font-weight="900" fill="${P}">Balle bleue</text></g>
    <rect x="14" y="10" width="${dog?162:142}" height="28" rx="12" fill="#fff" opacity=".9" stroke="${P}" stroke-width="2.2"/><text x="${dog?95:85}" y="29" text-anchor="middle" font-size="13" font-weight="900" fill="${P}">${dog?'Vision de Wanji':'Vision humaine'}</text>
  </svg>`;
}
function vueRender(){
  const L=LIGHTS[SN.light],A=isA();
  $('cWork').innerHTML=sHead(T("L'œil",'La pupille et la vision de Wanji'))+`<div class="vzonew" style="background:${L.bg}"><svg class="eye" viewBox="0 0 440 250"><path d="M20 125 Q220 -40 420 125 Q220 290 20 125z" fill="#fff" stroke="${COR_P}" stroke-width="6"/><circle cx="220" cy="125" r="82" fill="#4c8dff"/><circle cx="220" cy="125" r="82" fill="none" stroke="#2f62c2" stroke-width="6" stroke-dasharray="4 8"/><g class="pup" id="vPup" style="transform:scale(${L.s})"><circle cx="220" cy="125" r="34" fill="#11111b"/></g><circle cx="196" cy="102" r="11" fill="#fff" opacity=".9"/></svg></div>
  <div class="vlight">${Object.entries(LIGHTS).map(([k,l])=>`<button class="lopt ${SN.light===k?'sel':''}" data-light="${k}">${COR_IC(l.ic)}<span>${l.n}</span></button>`).join('')}</div>
  <div class="fruits" id="vGard">${vueGardenSVG(SN.dog)}</div><div class="vlight"><button class="lopt ${!SN.dog?'sel':''}" data-dogv="0">${avatar(S.player).replace('<svg ','<svg style="width:38px;height:38px" ')}<span>Mes yeux</span></button><button class="lopt ${SN.dog?'sel':''}" data-dogv="1">${COR_IC('paw')}<span>Yeux de Wanji</span></button>${A?'':`<button class="lopt" data-illu="1">${COR_IC('illu')}<span>Illusion !</span></button>`}</div>
  <div id="vPred"></div>`;
}
function vueLight(k){
  if(k===SN.light)return;
  if(k==='soleil'&&!isA()&&SN.pred==null){SN.pred='ask';$('vPred').innerHTML=`<div class="predict">Au soleil, la pupille va… <button class="btn b-blue" data-pred="grand">Grandir</button><button class="btn b-orange" data-pred="petit">Rétrécir</button></div>`;return;}
  sfx.click();SN.light=k;SN.seen[k]=1;
  const pup=$('vPup'),bg=document.querySelector('.vzonew');
  document.querySelectorAll('[data-light]').forEach(b=>b.classList.toggle('sel',b.dataset.light===k));
  if(bg)bg.style.background=LIGHTS[k].bg;if(pup)pup.style.transform=`scale(${LIGHTS[k].s})`;
  if(k==='soleil')say(T('Oh, le rond noir devient tout petit !','La pupille rétrécit : moins de lumière entre dans l\'œil.'),false);
  if(k==='nuit')say(T('Dans le noir, il devient tout grand !','Dans le noir, la pupille s\'agrandit pour capter le peu de lumière.'),false);
  vueCheck();
}
function vuePred(v){const ok=v==='petit';SN.pred=v;$('vPred').innerHTML='';if(ok)sfx.ding();else sfx.yuck();say(ok?'Bonne prédiction !':'Non, regarde bien…',false);setTimeout(()=>vueLight('soleil'),600);}
function vueDog(on){
  sfx.click();SN.dog=on;const g=$('vGard');if(g)g.innerHTML=vueGardenSVG(on);document.querySelectorAll('[data-dogv]').forEach(b=>b.classList.toggle('sel',(b.dataset.dogv==='1')===on));
  if(on){SN.seen.dog=1;say(T('Wanji voit moins de couleurs : la balle rouge disparaît dans l\'herbe !','Un chien voit surtout le bleu et le jaune : la balle rouge se fond dans l\'herbe, alors que la bleue ressort !'),false);}
  vueCheck();
}
function vueCheck(){if(SN.seen.nuit&&SN.seen.soleil&&SN.seen.dog&&!SN.vdone){SN.vdone=1;cLater(()=>sensEnd(true),2500);}}
function vueIlluStart(){
  sfx.click();SN.illuDone=false;const P=COR_P;
  const ring=(cx,cy,dist,r,n)=>Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n;return `<circle cx="${(cx+Math.cos(a)*dist).toFixed(1)}" cy="${(cy+Math.sin(a)*dist).toFixed(1)}" r="${r}" fill="#6cc4ff" stroke="${P}" stroke-width="2.5"/>`;}).join('');
  $('cWork').innerHTML=sHead('Illusion optique : lequel est le plus grand ?')+`
    <div style="display:flex;justify-content:center;padding:8px 20px"><svg id="vIlluSvg" viewBox="0 0 640 280" style="width:640px;height:260px;background:#f7faff;border:3.5px solid ${P};border-radius:24px">
      <g id="illuRingL" style="transition:opacity .6s">${ring(180,140,78,34,6)}</g>
      <g id="illuRingR" style="transition:opacity .6s">${ring(460,140,42,12,8)}</g>
      <g id="illuGuides" opacity="0" style="transition:opacity .6s"><line x1="250" y1="118" x2="390" y2="118" stroke="#4dc46a" stroke-width="3" stroke-dasharray="6 4"/><line x1="250" y1="162" x2="390" y2="162" stroke="#4dc46a" stroke-width="3" stroke-dasharray="6 4"/></g>
      <circle id="illuC1" cx="180" cy="140" r="22" fill="#ff7a3c" stroke="${P}" stroke-width="3" style="transition:transform .8s"/>
      <circle id="illuC2" cx="460" cy="140" r="22" fill="#ff7a3c" stroke="${P}" stroke-width="3" style="transition:transform .8s"/>
    </svg></div>
    <div class="tclue" id="illuMsg">Observe les deux ronds orange : lequel paraît le plus grand ?</div>
    <div class="cfoot" id="illuBtns">
      <button class="btn b-grey" data-illuch="left">Celui de gauche</button>
      <button class="btn b-orange" data-illuch="same">Même taille !</button>
      <button class="btn b-grey" data-illuch="right">Celui de droite</button>
    </div>`;
  say("Illusion d'Ebbinghaus : lequel des deux ronds orange est le plus grand ?",false);
}
function vueIlluAnswer(ch){
  sfx.click();const ok=ch==='same';if(ok)sfx.ding();
  $('illuMsg').textContent=ok?'Bien vu ! Vérifions en enlevant les ronds bleus…':'Ton cerveau a été trompé ! Regardons en enlevant les ronds bleus…';
  $('illuBtns').innerHTML=`<button class="btn b-blue" data-illuver="1">Vérifier !</button><button class="btn b-grey" data-vback="1">Retour à l'œil</button>`;
  vueIlluVerify();
}
function vueIlluVerify(){
  const rl=$('illuRingL'),rr=$('illuRingR'),c1=$('illuC1'),c2=$('illuC2'),g=$('illuGuides');
  if(rl)rl.style.opacity='0';if(rr)rr.style.opacity='0';
  if(c1)c1.style.transform='translateX(112px)';if(c2)c2.style.transform='translateX(-112px)';
  if(g)g.setAttribute('opacity','1');
  $('illuMsg').textContent='Ils ont exactement la même taille ! Le cerveau compare toujours avec ce qui entoure.';
  say('Ils sont identiques ! Ton cerveau compare avec les ronds autour : c\'est une illusion optique.',false);
  $('illuBtns').innerHTML=`<button class="btn b-orange" data-vback="1">Retour à l'œil</button>`;
}

/* --- 4.3 LE GOÛT : visage expressif + 12 aliments SVG + carte de la langue interactive Raf --- */
const TASTES=[['bonbon','Un bonbon','sucre'],['miel','Du miel','sucre'],['fraise','Une fraise bien mûre','sucre'],['bretzel','Un bretzel','sale'],['frites','Des frites','sale'],['olive','Une olive','sale'],['citron','Un citron','acide'],['cornichon','Un cornichon','acide'],['pommev','Une pomme verte','acide'],['cafe','Du café','amer'],['choco','Du chocolat noir à 90 %','amer'],['endive','Une endive','amer']];
const TBOWLS={sucre:'Sucré',sale:'Salé',acide:'Acide',amer:'Amer'};
function tasteFaceSVG(mood='neutral'){
  const P=COR_P;
  const eyes={
    neutral:`<circle cx="52" cy="60" r="7" fill="${P}"/><circle cx="108" cy="60" r="7" fill="${P}"/><circle cx="54" cy="57" r="2.2" fill="#fff"/><circle cx="110" cy="57" r="2.2" fill="#fff"/>`,
    sucre:`<path d="M40 62 Q52 46 64 62 M96 62 Q108 46 120 62" fill="none" stroke="${P}" stroke-width="5" stroke-linecap="round"/>`,
    sale:`<circle cx="52" cy="58" r="7" fill="${P}"/><circle cx="108" cy="58" r="7" fill="${P}"/><path d="M40 46 H62 M98 46 H120" stroke="${P}" stroke-width="4" stroke-linecap="round"/>`,
    acide:`<path d="M40 52 L60 60 L40 68 M120 52 L100 60 L120 68" fill="none" stroke="${P}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
    amer:`<circle cx="52" cy="58" r="8" fill="#fff" stroke="${P}" stroke-width="3"/><circle cx="52" cy="58" r="3" fill="${P}"/><circle cx="108" cy="58" r="8" fill="#fff" stroke="${P}" stroke-width="3"/><circle cx="108" cy="58" r="3" fill="${P}"/>`
  }[mood]||`<circle cx="52" cy="60" r="7" fill="${P}"/><circle cx="108" cy="60" r="7" fill="${P}"/>`;
  const mouth={
    neutral:`<path d="M62 102 Q80 112 98 102" fill="none" stroke="${P}" stroke-width="5" stroke-linecap="round"/>`,
    sucre:`<path d="M52 94 Q80 128 108 94 Z" fill="#ff6e8a" stroke="${P}" stroke-width="4" stroke-linejoin="round"/>`,
    sale:`<path d="M56 100 Q80 116 104 100" fill="none" stroke="${P}" stroke-width="5.5" stroke-linecap="round"/><path d="M98 102 Q106 112 96 116" fill="#ff7a96" stroke="${P}" stroke-width="2.6"/>`,
    acide:`<path d="M60 104 Q70 94 80 104 Q90 114 100 104" fill="none" stroke="${P}" stroke-width="5" stroke-linecap="round"/>`,
    amer:`<path d="M58 98 H102" stroke="${P}" stroke-width="5" stroke-linecap="round"/><path d="M68 98 V120 A12 12 0 0 0 92 120 V98 Z" fill="#ff7a96" stroke="${P}" stroke-width="3.6"/>`
  }[mood];
  const bg={neutral:'#ffd9bf',sucre:'#ffdfd0',sale:'#ffd9bf',acide:'#fff0a8',amer:'#d9f0ba'}[mood]||'#ffd9bf';
  return `<svg class="gface" viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="68" fill="${bg}" stroke="${P}" stroke-width="4.5"/><ellipse cx="38" cy="84" rx="12" ry="8" fill="#ff8fa3" opacity=".6"/><ellipse cx="122" cy="84" rx="12" ry="8" fill="#ff8fa3" opacity=".6"/>${eyes}${mouth}</svg>`;
}
function goutStart(){SN.list=shuf(TASTES).slice(0,6);SN.n=0;SN.ok=0;goutRound();say(T('Goûte et choisis : sucré, salé, acide ou amer ?','Range chaque aliment dans la bonne saveur.'),T(undefined,false));}
function goutRound(){
  if(SN.n>=6)return sensEnd(SN.ok>=5,`${SN.ok}/6`);
  const it=SN.list[SN.n];SN.q={it,lock:false};
  $('cWork').innerHTML=sHead(`${T('Ça a quel goût ?','Quelle saveur ?')} (${SN.n+1}/6)`)+`
    <div class="gstage"><div id="tasteFace">${tasteFaceSVG('neutral')}</div><div class="gitem" id="tItm">${corSensArtSVG(it[0])}<b>${it[1]}</b></div></div>
    <div class="tbowls">${Object.entries(TBOWLS).map(([k,n])=>`<button class="tbowl" data-bowl="${k}">${corSensArtSVG(k)}<span>${n}</span></button>`).join('')}</div>`;
  if(isA()&&SN.n)say(it[1]);
}
function goutAnswer(k){
  const q=SN.q;if(!q||q.lock)return;q.lock=true;const ok=k===q.it[2],el=document.querySelector(`[data-bowl="${k}"]`);
  const tf=$('tasteFace');if(tf)tf.innerHTML=tasteFaceSVG(q.it[2]);
  if(ok){SN.ok++;sfx.ding();if(el)el.style.background='#e8fbe9';fly(corSensArtSVG(q.it[0]),$('tItm'),el,{size:74,dur:500});}
  else{sfx.yuck();if(el)el.style.background='#ffe3e3';const r=document.querySelector(`[data-bowl="${q.it[2]}"]`);if(r)r.style.background='#e8fbe9';say(`${q.it[1]}, c'est ${TBOWLS[q.it[2]].toLowerCase()} !`,false);}
  SN.n++;cLater(goutRound,1300);
}
function tongueMapStart(){
  sfx.click();SN.tz={};const P=COR_P;
  $('cWork').innerHTML=sHead('La légende de la carte de la langue')+`
    <div style="display:flex;align-items:center;justify-content:center;gap:28px;padding:6px 24px">
      <svg viewBox="0 0 240 280" style="width:240px;height:270px">
        <path d="M40 36 Q120 12 200 36 C214 140 194 252 120 258 C46 252 26 140 40 36 Z" fill="#ff7f9a" stroke="${P}" stroke-width="5"/>
        <line x1="120" y1="42" x2="120" y2="210" stroke="#e2566e" stroke-width="4" stroke-linecap="round"/>
        <g class="tongue-btn" data-tzone="fond"><ellipse cx="120" cy="74" rx="52" ry="26" fill="#ffd25a" opacity=".55" stroke="${P}" stroke-width="2.5"/><text x="120" y="80" text-anchor="middle" font-size="16" font-weight="900" fill="${P}">Fond</text></g>
        <g class="tongue-btn" data-tzone="bords"><ellipse cx="64" cy="144" rx="22" ry="44" fill="#6ec8ff" opacity=".55" stroke="${P}" stroke-width="2.5"/><ellipse cx="176" cy="144" rx="22" ry="44" fill="#6ec8ff" opacity=".55" stroke="${P}" stroke-width="2.5"/><text x="176" y="149" text-anchor="middle" font-size="13" font-weight="900" fill="${P}">Bords</text></g>
        <g class="tongue-btn" data-tzone="milieu"><circle cx="120" cy="148" r="28" fill="#a8e07a" opacity=".6" stroke="${P}" stroke-width="2.5"/><text x="120" y="153" text-anchor="middle" font-size="15" font-weight="900" fill="${P}">Milieu</text></g>
        <g class="tongue-btn" data-tzone="pointe"><ellipse cx="120" cy="218" rx="44" ry="24" fill="#ff9ac2" opacity=".7" stroke="${P}" stroke-width="2.5"/><text x="120" y="224" text-anchor="middle" font-size="16" font-weight="900" fill="${P}">Pointe</text></g>
      </svg>
      <div style="flex:1;display:flex;flex-direction:column;gap:14px">
        <div class="cfact" id="tMapMsg" style="margin:0;font-size:21px">Touche les 4 zones de la langue pour tester où l'on sent le sucré, le salé, l'acide et l'amer !</div>
        <div class="cfoot" style="justify-content:flex-start"><button class="btn b-orange" data-sback="1">Retour aux 5 sens</button></div>
      </div>
    </div>`;
  say('Touche les zones de la langue pour vérifier si chacune ne sent qu\'une saveur… ou toutes !',false);
}
function tongueZoneTap(z){
  sfx.pop();SN.tz[z]=1;
  const g=document.querySelector(`[data-tzone="${z}"]`);if(g){g.querySelectorAll('ellipse,circle').forEach(el=>el.setAttribute('opacity','.95'));burst(g,['✨'],4,50);}
  const n=Object.keys(SN.tz).length;
  const msg=n>=4?'Bravo ! Les 4 zones sentent TOUTES les saveurs : la « carte de la langue » est une légende !':`Zone « ${z} » : on y sent le sucré, le salé, l'acide, l'amer et même l'umami ! (${n}/4)`;
  $('tMapMsg').textContent=msg;if(n===4){sfx.ding();say(msg,false);}
}

/* --- 4.4 LE TOUCHER : vraie exploration tactile aveugle dans la boîte mystère --- */
const TOUCH=[
  ['peluche','Une peluche',"C'est tout doux et moelleux."],
  ['cactus','Un cactus',"Aïe ! Ça pique de partout."],
  ['glacon','Un glaçon',"C'est très froid, dur… et ça mouille."],
  ['caillou','Un caillou',"C'est dur, lourd et un peu rugueux."],
  ['escargot','Un escargot',"C'est gluant… et ça bouge tout doucement !"],
  ['eponge','Une éponge',"C'est mou, plein de trous, et ça se serre."],
  ['cuillere','Une cuillère',"C'est lisse, froid et dur, avec un long manche."],
  ['wanji','Wanji !',"C'est chaud, poilu… et ça te lèche la main !"],
  ['chataigne','Une châtaigne',"Une coque qui pique, et dedans c'est tout lisse."]
];
function spawnTactFx(box,x,y,id){
  const P=COR_P,fx={
    glacon:`<svg width="42" height="42" viewBox="0 0 40 40"><path d="M20 4 V36 M6 12 L34 28 M34 12 L6 28" stroke="#6ee2ff" stroke-width="3.6" stroke-linecap="round"/><circle cx="20" cy="20" r="4" fill="#fff"/></svg>`,
    cactus:`<svg width="40" height="40" viewBox="0 0 40 40"><path d="M20 4 L25 18 L36 16 L24 25 L29 36 L18 27 L8 32 L15 21 L6 12 L18 16 Z" fill="#ff8a34" stroke="${P}" stroke-width="2.4"/></svg>`,
    peluche:`<svg width="44" height="44" viewBox="0 0 40 40"><circle cx="15" cy="22" r="9" fill="#ffb8d4" stroke="${P}" stroke-width="2"/><circle cx="25" cy="20" r="10" fill="#ffd4e6" stroke="${P}" stroke-width="2"/></svg>`,
    caillou:`<svg width="38" height="38" viewBox="0 0 40 40"><polygon points="8,28 16,10 32,14 28,32" fill="#9aa6bf" stroke="${P}" stroke-width="2.4"/></svg>`,
    escargot:`<svg width="40" height="40" viewBox="0 0 40 40"><path d="M10 26 Q20 10 30 26 Q20 36 10 26 Z" fill="#9ef0b8" stroke="${P}" stroke-width="2.4"/></svg>`,
    eponge:`<svg width="40" height="40" viewBox="0 0 40 40"><circle cx="16" cy="22" r="8" fill="#ffe666" stroke="${P}" stroke-width="2.4"/><circle cx="27" cy="16" r="6" fill="#fff3a8" stroke="${P}" stroke-width="2"/></svg>`,
    cuillere:`<svg width="40" height="40" viewBox="0 0 40 40"><path d="M20 4 L23 17 L36 20 L23 23 L20 36 L17 23 L4 20 L17 17 Z" fill="#eef6ff" stroke="#5b9cff" stroke-width="2"/></svg>`,
    wanji:`<svg width="42" height="42" viewBox="0 0 40 40"><path d="M10 26 Q14 14 20 18 Q26 14 30 26" fill="none" stroke="#ff9a5a" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="26" r="6" fill="#ff7a96" stroke="${P}" stroke-width="2"/></svg>`,
    chataigne:`<svg width="40" height="40" viewBox="0 0 40 40"><path d="M8 20 L18 10 M20 6 V16 M32 20 L22 10" stroke="#4dc46a" stroke-width="3.2" stroke-linecap="round"/><circle cx="20" cy="26" r="8" fill="#8b4e2b" stroke="${P}" stroke-width="2.2"/></svg>`
  }[id]||`<svg width="34" height="34" viewBox="0 0 40 40"><circle cx="20" cy="20" r="10" fill="#ffd25a"/></svg>`;
  const d=document.createElement('div');d.className='tact-fx';d.style.left=x+'px';d.style.top=y+'px';d.innerHTML=fx;
  box.appendChild(d);setTimeout(()=>d.remove(),720);
  if(id==='glacon')tone(1180,1520,.14,'sine',.14);
  else if(id==='cactus')noise(.07,.16,'highpass',2800);
  else if(id==='peluche')tone(260,310,.18,'sine',.1);
  else if(id==='caillou')noise(.08,.18,'bandpass',520);
  else if(id==='escargot')tone(220,340,.2,'sine',.12);
  else if(id==='eponge')noise(.1,.12,'lowpass',900);
  else if(id==='cuillere')tone(980,960,.2,'triangle',.14);
  else if(id==='wanji')tone(380,460,.14,'triangle',.12);
  else noise(.08,.12,'bandpass',1600);
}
function touchStart(){SN.list=shuf(TOUCH).slice(0,5);SN.n=0;SN.ok=0;touchRound();}
function touchRound(){
  if(SN.n>=5)return sensEnd(SN.ok>=4,`${SN.ok}/5`);
  const it=SN.list[SN.n],ch=shuf([it,...shuf(TOUCH.filter(x=>x!==it)).slice(0,2)]);SN.q={it,lock:false,felt:0,lastFx:0};
  const P=COR_P;
  $('cWork').innerHTML=sHead(`La boîte mystère (${SN.n+1}/5)`)+`
    <div class="tbox" id="tBox"><svg viewBox="0 0 380 210">
      <rect x="24" y="34" width="332" height="164" rx="22" fill="#d99a64" stroke="${P}" stroke-width="5"/>
      <path d="M24 68 H356" stroke="${P}" stroke-width="3.5" opacity=".3"/>
      <ellipse cx="190" cy="116" rx="76" ry="48" fill="#2d1c14" stroke="${P}" stroke-width="4"/>
      <ellipse cx="190" cy="116" rx="58" ry="34" fill="#180e0a"/>
      <text x="190" y="25" text-anchor="middle" font-size="24" font-weight="900" fill="${P}">?</text>
    </svg><div class="tbox-hint" id="tHint">${T('Glisse ton doigt dans le trou !','Touche et frotte dans la boîte pour sentir !')}</div></div>
    <div class="tclue" id="tClue">Touche l'intérieur de la boîte mystère…</div>
    <div class="schoices dim" id="tChoices">${ch.map(c=>`<button class="schoice" data-sc="${c[0]}">${corSensArtSVG(c[0])}${isA()?'':`<span>${c[1]}</span>`}</button>`).join('')}</div>`;
  const box=$('tBox');
  const feel=e=>{
    const q=SN.q;if(!q||q.lock)return;
    const now=performance.now();if(now-q.lastFx<140)return;q.lastFx=now;
    const r=box.getBoundingClientRect(),x=Math.max(40,Math.min(340,(e.clientX-r.left)*380/r.width)),y=Math.max(40,Math.min(180,(e.clientY-r.top)*210/r.height));
    spawnTactFx(box,x,y,q.it[0]);
    q.felt++;
    if(q.felt===1){
      const cl=$('tClue'),chBox=$('tChoices'),h=$('tHint');
      if(cl)cl.textContent=`« ${q.it[2]} »`;
      if(chBox)chBox.classList.remove('dim');
      if(h)h.style.display='none';
      say(q.it[2],T(undefined,false));
    }
  };
  box.addEventListener('pointerdown',feel);
  box.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')feel(e);});
  if(SN.n===0)say(T('Mets ton doigt dans le trou noir de la boîte pour sentir ce qui se cache dedans !','Glisse ton doigt dans la boîte mystère pour ressentir la texture avant de deviner !'),T(undefined,false));
}
function touchAnswer(id){
  const q=SN.q;if(!q||q.lock)return;
  if(!q.felt){sfx.click();say(T('Touche d\'abord dans la boîte mystère !','Glisse d\'abord ton doigt dans la boîte pour sentir !'),false);
    const b=$('tBox');if(b)b.animate([{transform:'scale(1)'},{transform:'scale(1.06)'},{transform:'scale(1)'}],{duration:300});return;}
  q.lock=true;const ok=id===q.it[0],el=document.querySelector(`[data-sc="${id}"]`);
  if(ok){SN.ok++;sfx.ding();if(el)el.classList.add('ok');}else{sfx.yuck();if(el)el.classList.add('no');const r=document.querySelector(`[data-sc="${q.it[0]}"]`);if(r)r.classList.add('ok');}
  $('tBox').insertAdjacentHTML('beforeend',`<div style="position:absolute;left:134px;top:46px;width:112px;height:112px;animation:popout .5s">${corSensArtSVG(q.it[0]).replace('class="cic"','style="width:112px;height:112px"')}</div>`);
  if(q.it[0]==='wanji'){sfx.bark();}
  say(ok?T('Oui !',`Oui : ${q.it[1].toLowerCase()} !`):T(`C'était ${q.it[1].toLowerCase()} !`,`Non, c'était ${q.it[1].toLowerCase()}.`),false);
  SN.n++;cLater(touchRound,1500);
}

/* --- 4.5 L'ODORAT : fraise nez bouché (P1.1.5 .nose .face) + pistage de Wanji sans triche --- */
function noseStart(){SN.pinch=false;SN.tried={};SN.cup=0;SN.found=0;noseRender();say(T('Goûte la fraise, puis bouche ton nez et goûte encore !','Expérience : goûte la fraise nez ouvert, puis nez bouché.'));}
function noseRender(){
  $('cWork').innerHTML=sHead('Le nez et le goût')+`<div class="nose"><div class="face">${avatar(S.player).replace('<svg ','<svg style="width:200px;height:200px" ')}${SN.pinch?`<div class="clip">${COR_IC('pinch')}</div>`:''}</div><div style="width:128px;height:128px">${corSensArtSVG('fraise').replace('class="cic"','style="width:128px;height:128px"')}</div></div>
  <div class="vlight" style="margin-top:12px"><button class="lopt ${SN.pinch?'sel':''}" data-nose="pinch">${COR_IC('pinch')}<span>${SN.pinch?'Nez bouché':'Boucher le nez'}</span></button><button class="lopt" data-nose="taste">${COR_IC('tongue')}<span>Goûter</span></button></div><div class="tclue" id="nRes" style="margin-top:12px"></div>`;
}
function noseAct(k){
  sfx.click();
  if(k==='pinch'){SN.pinch=!SN.pinch;noseRender();return;}
  if(k==='taste'){sfx.crunch();SN.tried[SN.pinch?'p':'o']=1;$('nRes').textContent=SN.pinch?T('Hmm… c\'est sucré, mais quel fruit ?','Nez bouché : on sent juste « sucré »… impossible de dire que c\'est une fraise !'):T('Miam, ça a le goût de fraise !','Nez ouvert : c\'est une fraise, aucun doute !');
    say($('nRes').textContent,false);if(SN.tried.p&&SN.tried.o)cLater(cupsStart,2500);}
}
function bushSVG(){
  const P=COR_P;
  return `<svg class="bush-svg" viewBox="0 0 184 170" aria-hidden="true">
    <ellipse cx="92" cy="158" rx="68" ry="10" fill="${P}" opacity=".16"/>
    <path d="M24 148 Q12 104 42 84 Q56 44 96 52 Q132 42 146 84 Q174 102 160 148 Z" fill="#5cc46a" stroke="${P}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M46 138 Q62 114 92 120 Q122 112 140 138" fill="none" stroke="#3c9e4a" stroke-width="4" stroke-linecap="round"/>
    <circle cx="56" cy="96" r="7" fill="#ff7fb0" stroke="${P}" stroke-width="2.2"/><circle cx="128" cy="92" r="7" fill="#ffd23a" stroke="${P}" stroke-width="2.2"/>
  </svg>`;
}
function scentWispsSVG(){
  return `<svg class="scent-w" width="90" height="58" viewBox="0 0 90 58" aria-hidden="true">
    <path d="M24 52 Q14 36 26 24 Q36 14 26 4" fill="none" stroke="#ffb830" stroke-width="4.5" stroke-linecap="round" opacity=".82"/>
    <path d="M48 54 Q38 36 50 22 Q60 12 50 4" fill="none" stroke="#ffd23a" stroke-width="4.5" stroke-linecap="round" opacity=".9"/>
    <path d="M70 50 Q62 36 72 24" fill="none" stroke="#ffb830" stroke-width="4" stroke-linecap="round" opacity=".75"/>
  </svg>`;
}
function croquetteSVG(){
  const P=COR_P;
  return `<svg width="68" height="44" viewBox="0 0 68 44" aria-hidden="true">
    <rect x="14" y="14" width="40" height="16" rx="6" fill="#f7ead2" stroke="${P}" stroke-width="3.2"/>
    <circle cx="14" cy="14" r="8" fill="#f7ead2" stroke="${P}" stroke-width="3"/><circle cx="14" cy="30" r="8" fill="#f7ead2" stroke="${P}" stroke-width="3"/>
    <circle cx="54" cy="14" r="8" fill="#f7ead2" stroke="${P}" stroke-width="3"/><circle cx="54" cy="30" r="8" fill="#f7ead2" stroke="${P}" stroke-width="3"/>
    <rect x="14" y="16" width="40" height="12" fill="#f7ead2"/>
  </svg>`;
}
function cupsStart(){
  SN.cup=Math.floor(Math.random()*3);SN.q={lock:false};
  $('cWork').innerHTML=sHead(`${T('Le flair de Wanji','Le pistage de Wanji')} (${SN.found+1}/3)`)+`<div class="tclue">${T('Suis les vagues d\'odeur dorées : où est cachée la croquette ?','Une croquette est cachée sous un buisson : repère les vagues d\'odeur pour guider Wanji !')}</div>
  <div class="cups">${[0,1,2].map(i=>`<button class="tbush" data-cup="${i}">${i===SN.cup?scentWispsSVG():''}${bushSVG()}<div class="crq" id="crq_${i}"></div></button>`).join('')}</div>
  <div style="width:150px;margin:4px auto 0;transform:translateX(0px);transition:transform .6s cubic-bezier(.3,1.2,.5,1)" id="cWj">${wanjiSVG()}</div>`;
  say(T('Où sont les vagues dorées d\'odeur ? Touche le bon buisson !','Suis les vagues d\'odeur et touche le buisson pour envoyer Wanji flairer.'),T(undefined,false));
}
function cupPick(i){
  const q=SN.q;if(!q||q.lock)return;
  const wj=$('cWj');if(wj)wj.style.transform=`translateX(${(i-1)*214}px)`;
  const el=document.querySelector(`[data-cup="${i}"]`);
  if(el)el.classList.add('up');
  if(i===SN.cup){
    q.lock=true;SN.found++;
    const spot=$('crq_'+i);if(spot)spot.innerHTML=croquetteSVG();
    sfx.crunch();const w=document.querySelector('#cWj .wj');if(w)w.classList.add('happy');sfx.bark();
    burst(el,['⭐','✨'],6,100);
    if(SN.found>=3)cLater(()=>sensEnd(true),1500);else cLater(cupsStart,1500);
  }else{
    sfx.click();say(T('Vide ! Cherche les petites vagues dorées au-dessus du buisson.','Vide ! Observe bien d\'où montent les vagues d\'odeur dorées.'),false);
  }
}

/* =========================================================================
 * 5. DOCTEUR KICUIT (v54 : 16 outils SVG, mains 5 doigts + vrais micro-gestes)
 * ========================================================================= */
const DTOOLS={eau:'Eau propre',savon:'Savon',desinf:'Désinfectant',pans:'Pansement',thermo:'Thermomètre',boire:"Verre d'eau",repos:'Repos au lit',mouchoir:'Mouchoir',coude:'Dans le coude',main:'Dans la main',brosse:'Brosse à dents',pince:'Pince',veto:'Vétérinaire',medoc:'Médicament',couette:'Grosse couverture',glace:'Glaçon'};
function corDocToolSVG(k,cls='cic'){
  const P=COR_P,m={
    eau:`<path d="M16 14 H36 L44 24 H22 Z" fill="#b8c9e0" stroke="${P}" stroke-width="2.8" stroke-linejoin="round"/><path d="M16 14 V22" stroke="${P}" stroke-width="4" stroke-linecap="round"/><path d="M24 30 V42 M32 30 V46 M40 30 V42" stroke="#4cb8ff" stroke-width="3.6" stroke-linecap="round"/>`,
    savon:`<rect x="10" y="20" width="38" height="24" rx="12" fill="#ff9ec4" stroke="${P}" stroke-width="3"/><ellipse cx="29" cy="32" rx="11" ry="5" fill="#ffc4dd" stroke="${P}" stroke-width="2"/><circle cx="44" cy="14" r="5" fill="#dff6ff" stroke="${P}" stroke-width="2"/><circle cx="16" cy="13" r="3.5" fill="#dff6ff" stroke="${P}" stroke-width="2"/>`,
    desinf:`<rect x="19" y="18" width="22" height="32" rx="6" fill="#fff" stroke="${P}" stroke-width="3"/><rect x="24" y="10" width="12" height="8" rx="3" fill="#4dc46a" stroke="${P}" stroke-width="2.5"/><path d="M30 27 V41 M23 34 H37" stroke="#4dc46a" stroke-width="4.5" stroke-linecap="round"/>`,
    pans:`<g transform="rotate(-32 30 30)"><rect x="7" y="21" width="46" height="18" rx="9" fill="#ffd25a" stroke="${P}" stroke-width="3"/><rect x="22" y="21" width="16" height="18" fill="#fff5d6" stroke="${P}" stroke-width="2.4"/><circle cx="15" cy="27" r="1.6" fill="${P}"/><circle cx="15" cy="33" r="1.6" fill="${P}"/><circle cx="45" cy="27" r="1.6" fill="${P}"/><circle cx="45" cy="33" r="1.6" fill="${P}"/></g>`,
    thermo:`<g transform="rotate(-35 30 30)"><rect x="24" y="8" width="12" height="36" rx="6" fill="#fff" stroke="${P}" stroke-width="3"/><circle cx="30" cy="45" r="8" fill="#ff4d6d" stroke="${P}" stroke-width="3"/><rect x="28" y="20" width="4" height="24" fill="#ff4d6d"/></g>`,
    boire:`<path d="M16 14 H44 L40 50 H20 Z" fill="#dff4ff" stroke="${P}" stroke-width="3" stroke-linejoin="round"/><path d="M18 28 H42 L40 49 H20 Z" fill="#6ec8ff"/><path d="M34 6 L30 32" stroke="#ff5a5a" stroke-width="3.6" stroke-linecap="round"/>`,
    repos:`<rect x="8" y="28" width="44" height="16" rx="5" fill="#7aaeff" stroke="${P}" stroke-width="3"/><rect x="11" y="20" width="14" height="10" rx="4" fill="#fff" stroke="${P}" stroke-width="2.6"/><path d="M8 18 V48 M52 28 V48" stroke="${P}" stroke-width="4" stroke-linecap="round"/>`,
    mouchoir:`<rect x="10" y="28" width="40" height="22" rx="6" fill="#9bd4ff" stroke="${P}" stroke-width="3"/><path d="M22 28 C18 14 28 10 30 18 C34 10 42 14 38 28 Z" fill="#fff" stroke="${P}" stroke-width="2.6"/>`,
    coude:`<path d="M12 40 L28 22 L46 34" fill="none" stroke="${P}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 40 L28 22 L46 34" fill="none" stroke="#ffd9bf" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="34" cy="18" r="7" fill="#fff" stroke="${P}" stroke-width="2.4"/>`,
    main:`<path d="M18 49 V26 C18 22 23 22 23 26 V16 C23 12 28 12 28 16 V13 C28 9 33 9 33 13 V18 C33 14 38 14 38 18 V30 L43 25 C46 23 49 26 46 30 L38 45 C35 50 22 52 18 49 Z" fill="#ffd9bf" stroke="${P}" stroke-width="2.8" stroke-linejoin="round"/>`,
    brosse:`<line x1="10" y1="42" x2="46" y2="20" stroke="${P}" stroke-width="9" stroke-linecap="round"/><line x1="10" y1="42" x2="46" y2="20" stroke="#4c8dff" stroke-width="4.5" stroke-linecap="round"/><rect x="33" y="10" width="16" height="10" rx="3" fill="#fff" stroke="${P}" stroke-width="2.4" transform="rotate(-31 41 15)"/><path d="M34 12 Q40 6 47 11" fill="none" stroke="#6ee2ff" stroke-width="4" stroke-linecap="round"/>`,
    pince:`<path d="M12 46 L42 12 L47 17 L18 48 Z" fill="#cfd8e8" stroke="${P}" stroke-width="2.6" stroke-linejoin="round"/><path d="M16 48 L47 17" stroke="${P}" stroke-width="2.6"/>`,
    veto:`<rect x="12" y="12" width="36" height="36" rx="10" fill="#4dc46a" stroke="${P}" stroke-width="3"/><path d="M30 20 V40 M20 30 H40" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="44" cy="16" r="8" fill="#ffd25a" stroke="${P}" stroke-width="2.4"/><circle cx="44" cy="16" r="3" fill="${P}"/>`,
    medoc:`<g transform="rotate(-38 30 30)"><rect x="13" y="21" width="34" height="18" rx="9" fill="#ff5a6e" stroke="${P}" stroke-width="3"/><path d="M30 21 H38 A9 9 0 0 1 38 39 H30 Z" fill="#fff" stroke="${P}" stroke-width="2.8"/></g>`,
    couette:`<rect x="10" y="16" width="40" height="30" rx="9" fill="#ff6a5a" stroke="${P}" stroke-width="3"/><path d="M10 26 H50 M10 36 H50 M24 16 V46 M38 16 V46" stroke="#c93a2b" stroke-width="2.4" opacity=".6"/>`,
    glace:`<rect x="13" y="13" width="34" height="34" rx="8" fill="#bfeaff" stroke="${P}" stroke-width="3.2"/><path d="M19 22 L28 19 M21 32 L36 22" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`
  };
  return `<svg class="${cls}" viewBox="0 0 60 60" aria-hidden="true">${m[k]||''}</svg>`;
}
const PATIENTS=[
  {id:'genou',who:'ted',mark:['sad','knee'],x:['Nounours est tombé : il a le genou écorché.','Nounours est tombé de vélo : genou écorché, plein de poussière.'],steps:['eau','desinf','pans'],game:['kneeRinse',null,'kneeBand'],
   ok:[['On a bien rincé la plaie à l\'eau propre !','Eau propre : la terre et les microbes sont rincés.'],['Un peu de désinfectant…','Le désinfectant tue les microbes qui restent.'],['Et un beau pansement étoilé !','Le pansement protège la plaie pendant qu\'elle cicatrise.']],
   bad:{pans:'Le pansement ne colle pas sur une plaie sale : il faut d\'abord nettoyer !',medoc:'Pas besoin de médicament pour une égratignure.',glace:'Le glaçon, c\'est pour une bosse, pas pour une plaie.'},st:'c_pansement'},
  {id:'fievre',who:'ted',mark:['sad','fever'],x:['Nounours a tout chaud.','Nounours a les joues rouges et il est tout chaud.'],steps:['thermo','boire','repos'],game:['thermo',null,null],
   ok:[['Il fait 38,6 : c\'est la fièvre !','38,6 °C : au-dessus de 38 °C, c\'est de la fièvre. Le corps chauffe pour combattre les microbes.'],['Il boit de l\'eau.','Avec la fièvre on transpire : il faut boire beaucoup.'],['Et au lit !','Le repos aide le corps à guérir.']],
   bad:{couette:'Trop couvrir garde la chaleur : un drap léger suffit.',medoc:'Un médicament, c\'est seulement un adulte ou un médecin qui le donne.',glace:'Pas de glaçon : boire et se reposer suffit.'},st:'c_fievre'},
  {id:'rhume',who:'ted',mark:['drip'],x:['Nounours va éternuer… Atchoum !','Nounours est enrhumé et va éternuer !'],steps:['coude','mouchoir','savon'],
   ok:[['Atchoum… dans le coude !','Dans le coude : les microbes ne vont pas sur les mains.'],['On se mouche.','Un mouchoir, et à la poubelle tout de suite.'],['Et on se lave les mains !','On se lave les mains pour ne pas donner le rhume aux autres.']],
   bad:{main:'Dans la main, les microbes vont partout sur ce que tu touches ! Dans le coude.',medoc:'Un rhume guérit tout seul en quelques jours.'},st:'c_coude'},
  {id:'dents',who:'moi',mark:[],x:['Avant de dormir : on se brosse les dents !','Après le goûter : brossage des dents !'],steps:['brosse','eau'],game:['teeth',null],
   ok:[['',''],['On rince… tout propre !','On crache et on rince : dents propres !']],bad:{medoc:'Pas besoin, il faut brosser !',glace:'Brrr, non : on brosse !'},st:'c_dents'},
  {id:'mains',who:'moi',mark:[],x:['Tu reviens du jardin : tes mains sont pleines de terre !','Retour du jardin, avant de manger : mains pleines de terre et de microbes.'],steps:['eau','savon','eau'],game:[null,'hands',null],
   ok:[['On mouille les mains.','On mouille les mains.'],['',''],['On rince : tout propre !','On rince et on sèche : propre !']],bad:{desinf:'Le savon suffit pour les mains.',eau:'Sans savon, l\'eau seule n\'enlève pas les microbes !'},st:'c_mains'},
  {id:'ventre',who:'wanji',mark:[],x:['Wanji a mal au ventre…','Wanji a mangé quelque chose dans le jardin : il a mal au ventre.'],steps:['veto'],
   ok:[['On appelle le vétérinaire !','Le vétérinaire est le docteur des animaux : lui seul sait soigner Wanji.']],
   bad:{medoc:'STOP ! Jamais de médicament pour les humains à un chien : ça peut l\'empoisonner. On appelle le vétérinaire.'},st:'c_veto'},
  {id:'epine',who:'wanji',mark:[],x:['Wanji a une écharde en bois dans la patte.','Wanji boite : une écharde est plantée dans sa patte.'],steps:['pince','desinf'],game:['pawSplinter',null],
   ok:[['Hop, l\'écharde est retirée !','On retire l\'écharde doucement avec une pince.'],['Un peu de désinfectant.','On désinfecte la petite blessure. Si ça gonfle : vétérinaire !']],
   bad:{medoc:'Jamais de médicament pour les humains à un chien !',pans:'Un pansement ne tient pas sur une patte, et l\'écharde est encore dedans !'},st:'c_epine'}
];
const DR={p:null,i:0,err:0,last:null,busy:false};
function teddySVG(){const P=COR_P;return `<svg viewBox="0 0 240 300"><circle cx="62" cy="50" r="30" fill="url(#t3Fur)" stroke="${P}" stroke-width="3.5"/><circle cx="178" cy="50" r="30" fill="url(#t3Fur)" stroke="${P}" stroke-width="3.5"/><circle cx="62" cy="50" r="15" fill="url(#t3Muz)"/><circle cx="178" cy="50" r="15" fill="url(#t3Muz)"/>
<ellipse cx="50" cy="196" rx="20" ry="42" fill="url(#t3Fur)" stroke="${P}" stroke-width="3.5" transform="rotate(22 50 196)"/><ellipse cx="190" cy="196" rx="20" ry="42" fill="url(#t3Fur)" stroke="${P}" stroke-width="3.5" transform="rotate(-22 190 196)"/>
<ellipse cx="120" cy="200" rx="70" ry="76" fill="url(#t3Fur)" stroke="${P}" stroke-width="3.8"/><ellipse cx="120" cy="212" rx="42" ry="50" fill="url(#t3Muz)"/><ellipse cx="70" cy="272" rx="32" ry="24" fill="url(#t3Fur)" stroke="${P}" stroke-width="3.5"/><ellipse cx="170" cy="272" rx="32" ry="24" fill="url(#t3Fur)" stroke="${P}" stroke-width="3.5"/>
<circle cx="120" cy="96" r="66" fill="url(#t3Fur)" stroke="${P}" stroke-width="3.8"/><ellipse cx="120" cy="120" rx="32" ry="24" fill="url(#t3Muz)"/><ellipse cx="120" cy="108" rx="11" ry="8" fill="${P}"/><circle cx="94" cy="84" r="8" fill="${P}"/><circle cx="146" cy="84" r="8" fill="${P}"/><circle cx="91" cy="81" r="2.5" fill="#fff"/><circle cx="143" cy="81" r="2.5" fill="#fff"/>
<path class="tsmile" d="M106 126 q14 12 28 0" stroke="${P}" stroke-width="4" fill="none" stroke-linecap="round"/><path class="tsad" d="M106 134 q14 -10 28 0" stroke="${P}" stroke-width="4" fill="none" stroke-linecap="round"/>
<g class="tcheek"><circle cx="78" cy="112" r="13" fill="#ff4a4a" opacity=".55"/><circle cx="162" cy="112" r="13" fill="#ff4a4a" opacity=".55"/></g><path class="tdrip" d="M128 116 q5 12 0 20 q-7 -5 0 -20z" fill="#9fd8ff"/>
<g class="tknee"><path d="M52 262 l28 8 M56 274 l22 6 M58 252 l22 8" stroke="#d61f3a" stroke-width="5" stroke-linecap="round"/><circle cx="76" cy="280" r="4" fill="#7a5a36"/><circle cx="58" cy="268" r="3" fill="#7a5a36"/></g>
<g class="tband"><rect x="44" y="254" width="48" height="24" rx="9" fill="#ffd25a" stroke="${P}" stroke-width="2.6"/><path d="M68 258 L70 264 L76 264 L71 268 L73 274 L68 270 L63 274 L65 268 L60 264 L66 264 Z" fill="#fff"/></g><text class="tzz" x="186" y="40" font-size="30" font-weight="900" fill="${P}">Zz</text></svg>`;}
function wanjiPawSVG(withTweezers=false){
  const P=COR_P;
  return `<div class="paw-z"><svg viewBox="0 0 340 340">
    <!-- Patte de Wanji en gros plan avec coussinets -->
    <path d="M74 332 L92 192 C72 156 90 108 132 104 C150 76 196 76 212 106 C254 110 272 158 248 194 L264 332 Z" fill="#d99464" stroke="${P}" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="170" cy="204" rx="52" ry="44" fill="#ffb8c6" stroke="${P}" stroke-width="4"/>
    <ellipse cx="116" cy="146" rx="20" ry="26" fill="#ffb8c6" stroke="${P}" stroke-width="3.6" transform="rotate(-14 116 146)"/>
    <ellipse cx="152" cy="122" rx="19" ry="25" fill="#ffb8c6" stroke="${P}" stroke-width="3.6"/>
    <ellipse cx="192" cy="122" rx="19" ry="25" fill="#ffb8c6" stroke="${P}" stroke-width="3.6"/>
    <ellipse cx="226" cy="148" rx="20" ry="26" fill="#ffb8c6" stroke="${P}" stroke-width="3.6" transform="rotate(14 226 148)"/>
    <!-- Vraie écharde en bois SVG (zéro cactus !) -->
    <g id="pawSplinter" style="transition:transform .25s">
      <circle cx="196" cy="198" r="14" fill="#ff5a5a" opacity=".28"/>
      <path d="M192 200 L254 150 L264 162 L198 206 Z" fill="#8b5528" stroke="${P}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M210 190 L248 158" stroke="#c48a54" stroke-width="2.4" stroke-linecap="round"/>
      ${withTweezers?`<g id="pawTweezers"><path d="M236 168 L314 102 L322 112 L246 176 Z" fill="#cfd8e8" stroke="${P}" stroke-width="3.4" stroke-linejoin="round"/><path d="M242 172 L318 107" stroke="${P}" stroke-width="2.5"/></g>`:''}
    </g>
    ${withTweezers?`<path d="M244 128 L292 88 M276 86 L294 86 L292 104" fill="none" stroke="#ff7a59" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>`:''}
  </svg></div>`;
}
function docStart(){newPatient();}
function newPatient(){
  let p;do{p=pick(PATIENTS);}while(p.id===DR.last);DR.p=p;DR.last=p.id;DR.i=0;DR.err=0;DR.busy=false;DR.marks=new Set(p.mark);
  docRender();say(T(p.x[0],p.x[1]),T(undefined,false));
}
function patientHTML(){const p=DR.p;
  if(p.id==='epine'&&!DR.marks.has('no_thorn'))return wanjiPawSVG(false);
  if(p.who==='ted')return `<div class="ted ${[...DR.marks].join(' ')}">${teddySVG()}</div>`;
  if(p.who==='wanji')return `<div class="dwj">${wanjiSVG()}</div>`;
  return `<div class="dme">${avatar(S.player)}</div>`;}
function docRender(){
  const p=DR.p,A=isA(),next=p.steps[DR.i];let tools;
  if(A){const others=shuf(Object.keys(DTOOLS).filter(k=>!p.steps.includes(k)&&k!=='medoc'));const pool=p.bad.medoc&&Math.random()<.5?['medoc',...others]:others;tools=shuf([next,...pool.slice(0,2)]);}
  else tools=Object.keys(DTOOLS);
  $('cWork').innerHTML=`<div class="doc"><div class="dpat" id="dPat">${patientHTML()}<div class="dfx" id="dFx"></div></div><div class="dside"><div class="dcase">${T(p.x[0],p.x[1])}</div><div class="ddots">${p.steps.map((_,i)=>`<span class="${i<DR.i?'ok':i===DR.i?'on':''}"></span>`).join('')}</div><div class="dtools ${A?'big':''}">${tools.map(k=>`<button class="dtool" data-tool="${k}">${corDocToolSVG(k)}<span>${DTOOLS[k]}</span></button>`).join('')}</div></div></div>`;
}
function docTag(t){const f=$('dFx');if(f){f.innerHTML=`<div class="tag">${t}</div>`;}}
function docTool(k){
  const p=DR.p,next=p.steps[DR.i];if(DR.busy||!p||DR.i>=p.steps.length)return;
  const btn=document.querySelector(`[data-tool="${k}"]`);
  if(k===next){
    sfx.ding();if(btn)fly(corDocToolSVG(k),btn,$('dPat'),{size:66,dur:460});
    const g=p.game&&p.game[DR.i];
    if(g){DR.busy=true;const fns={teeth:teethGame,hands:handsGame,kneeRinse:kneeRinseGame,kneeBand:kneeBandageGame,thermo:thermoGame,pawSplinter:pawSplinterGame};return cLater(()=>fns[g](),480);}
    if(k==='pans')DR.marks.add('band');if(k==='thermo')cLater(()=>docTag('38,6 °C'),500);if(k==='repos')DR.marks.add('zz');
    if(k==='veto'){sfx.alert();cLater(()=>docTag('Dring dring !'),300);}if(k==='coude')cLater(()=>docTag('Atchoum !'),400);
    return docNext(p.ok[DR.i]);
  }
  DR.err++;
  const bad=p.bad[k];
  if(p.who==='wanji'&&k==='medoc'){sfx.alert();say(bad,'Stop ! Pas de médicament pour Wanji !');if(btn)btn.animate([{transform:'translateX(-10px)'},{transform:'translateX(10px)'},{transform:'none'}],{duration:300});return;}
  sfx.yuck();if(btn)btn.animate([{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'none'}],{duration:260});
  say(bad||(p.steps.slice(DR.i+1).includes(k)?T('Pas encore ! Autre chose d\'abord.','Pas encore : une autre étape vient avant.'):T('Hmm, pas ça. Essaie autre chose !',`${DTOOLS[k]} : ça n'aide pas ici.`)),false);
}
function docNext(msg){
  DR.i++;const p=DR.p;if(msg&&msg[0])say(T(msg[0],msg[1]),false);
  if(DR.i>=p.steps.length){DR.busy=true;return cLater(docCured,900);}
  cLater(()=>{const tag=$('dFx')&&$('dFx').innerHTML;docRender();if(tag)$('dFx').innerHTML=tag;},700);
}
function docCured(){
  const p=DR.p,A=isA(),cb=C_();
  ['sad','knee','fever','drip'].forEach(m=>DR.marks.delete(m));DR.marks.add('ok');DR.marks.add('no_thorn');
  const pat=$('dPat');if(pat){pat.innerHTML=patientHTML()+'<div class="dfx" id="dFx"></div>';const w=pat.querySelector('.wj');if(w)w.classList.add('happy');}
  if(p.who==='wanji')sfx.bark();sfx.fanfare();burst($('dPat'),['⭐','✨'],10,160);
  award(p.st);cb.cured[p.id]=1;cb.pat++;saveDB();if(cb.pat>=10)award('c_docteur10');
  const star=A||DR.err<=1;if(star)addStar();
  say(T(`Guéri ! Merci docteur !${star?' Une étoile !':''}`,star?'Guéri ! +1 étoile.':`Guéri, mais avec ${DR.err} erreurs : pas d'étoile cette fois.`),T(undefined,'Guéri !'));
  document.querySelector('.dside').innerHTML=`<div class="dcase">${T('Guéri !','Patient guéri !')} ${A?'':`<br><span style="font-size:18px">Patients soignés : ${cb.pat}</span>`}</div><div style="display:flex;justify-content:center;margin:14px 0">${COR_IC(star?'trophy':'check')}</div><div class="cfoot"><button class="btn b-orange" data-dnext="1">Patient suivant</button></div>`;
  const ic=document.querySelector('.dside .cic');if(ic){ic.style.width='88px';ic.style.height='88px';}
}

/* Micro-geste 1 : Rincer la terre sur le genou écorché de Nounours */
function kneeRinseGame(){
  const P=COR_P;let clean=0;const spots=[[145,155],[188,142],[214,174],[164,196],[196,204]];
  $('dPat').innerHTML=`<div style="position:relative;width:360px;height:360px"><svg viewBox="0 0 360 360" style="width:100%;height:100%">
    <path d="M114 28 Q180 12 246 28 L254 276 Q254 328 180 328 Q106 328 106 276 Z" fill="url(#t3Fur)" stroke="${P}" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="180" cy="300" rx="54" ry="20" fill="url(#t3Muz)" stroke="${P}" stroke-width="3"/>
    <ellipse cx="180" cy="172" rx="58" ry="48" fill="#ff9fb0" stroke="#d63a52" stroke-width="3.5" opacity=".75"/>
    <path d="M150 158 L202 170 M156 180 L204 190" stroke="#d61f3a" stroke-width="5" stroke-linecap="round"/>
    ${spots.map(([x,y],i)=>`<circle class="h-germ" data-dirt="${i}" cx="${x}" cy="${y}" r="11" fill="#7a5432" stroke="${P}" stroke-width="2.5"/>`).join('')}
    <g id="kneeWater" opacity="0"><path d="M0 -34 L-12 0 M0 -34 L0 6 M0 -34 L12 0" stroke="#4cb8ff" stroke-width="5" stroke-linecap="round"/></g>
  </svg></div><div class="dact-hint">${T('Frotte le genou avec l\'eau pour enlever la terre !','Frotte le genou à l\'eau propre pour rincer la terre.')}</div>`;
  say(T('Rince bien le genou avec l\'eau propre !','Frotte la plaie à l\'eau pour rincer la terre.'),false);
  const z=$('dPat');
  const scrub=e=>{
    if(!DR.busy)return;
    const r=z.firstChild.getBoundingClientRect(),x=(e.clientX-r.left)*360/r.width,y=(e.clientY-r.top)*360/r.height;
    const w=$('kneeWater');if(w){w.setAttribute('opacity','1');w.setAttribute('transform',`translate(${x.toFixed(0)} ${y.toFixed(0)})`);}
    spots.forEach(([sx,sy],i)=>{
      const el=document.querySelector(`[data-dirt="${i}"]`);
      if(el&&!el.classList.contains('gone')&&Math.hypot(x-sx,y-sy)<56){
        el.classList.add('gone');clean++;noise(.08,.07,'bandpass',1400);burst(el,['✨'],2,30);
      }
    });
    if(clean>=spots.length){DR.busy=false;z.onpointermove=null;z.onpointerdown=null;sfx.ding();cLater(()=>docNext(DR.p.ok[DR.i]),550);}
  };
  z.onpointerdown=scrub;z.onpointermove=e=>{if(e.buttons||e.pointerType==='touch')scrub(e);};
}

/* Micro-geste 2 : Glisser le pansement étoilé sur le genou de Nounours */
function kneeBandageGame(){
  const P=COR_P;let bx=180,by=292,drag=false;
  $('dPat').innerHTML=`<div style="position:relative;width:360px;height:360px"><svg id="bandSvg" viewBox="0 0 360 360" style="width:100%;height:100%">
    <path d="M114 20 Q180 8 246 20 L254 242 Q254 268 180 268 Q106 268 106 242 Z" fill="url(#t3Fur)" stroke="${P}" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="180" cy="146" rx="54" ry="42" fill="#ff9fb0" opacity=".68"/>
    <rect id="bandTarget" x="122" y="120" width="116" height="54" rx="22" fill="none" stroke="#ffd23a" stroke-width="4" stroke-dasharray="9 6"/>
    <g id="dragBand" transform="translate(${bx} ${by})" style="cursor:grab">
      <rect x="-56" y="-24" width="112" height="48" rx="20" fill="#ffd25a" stroke="${P}" stroke-width="4"/>
      <rect x="-22" y="-24" width="44" height="48" fill="#fff5d6" stroke="${P}" stroke-width="3"/>
      <path d="M0 -13 L4 -3 L14 -3 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -3 L-4 -3 Z" fill="#ff7a59"/>
    </g>
  </svg></div><div class="dact-hint">${T('Glisse le pansement sur le genou !','Pose le pansement étoilé sur le genou.')}</div>`;
  say(T('Glisse le pansement sur le bobo !','Glisse le pansement sur la plaie de Nounours.'),false);
  const z=$('dPat'),svg=$('bandSvg'),bd=$('dragBand');
  const finish=()=>{if(!DR.busy)return;DR.busy=false;DR.marks.add('band');bd.setAttribute('transform','translate(180 146)');sfx.stick();burst(z,['✨','⭐'],6,100);cLater(()=>docNext(DR.p.ok[DR.i]),650);};
  const pt=e=>{const r=svg.getBoundingClientRect();return{x:(e.clientX-r.left)*360/r.width,y:(e.clientY-r.top)*360/r.height};};
  z.onpointerdown=e=>{const p=pt(e);if(Math.hypot(p.x-180,p.y-146)<64&&isA())return finish();drag=true;};
  z.onpointermove=e=>{if(!drag||!DR.busy)return;const p=pt(e);bx=p.x;by=p.y;bd.setAttribute('transform',`translate(${bx.toFixed(0)} ${by.toFixed(0)})`);if(Math.hypot(bx-180,by-146)<56)finish();};
  z.onpointerup=()=>{drag=false;};
}

/* Micro-geste 3 : Approcher le thermomètre du front de Nounours -> mercure monte à 38,6 °C */
function thermoGame(){
  const P=COR_P;let drag=false,pct=0;
  $('dPat').innerHTML=`<div style="position:relative;width:360px;height:360px"><svg id="thSvg" viewBox="0 0 360 360" style="width:100%;height:100%">
    <circle cx="180" cy="144" r="100" fill="url(#t3Fur)" stroke="${P}" stroke-width="5"/>
    <circle cx="110" cy="70" r="34" fill="url(#t3Fur)" stroke="${P}" stroke-width="4.5"/><circle cx="250" cy="70" r="34" fill="url(#t3Fur)" stroke="${P}" stroke-width="4.5"/>
    <circle cx="142" cy="146" r="10" fill="${P}"/><circle cx="218" cy="146" r="10" fill="${P}"/>
    <circle cx="116" cy="176" r="18" fill="#ff4a4a" opacity=".55"/><circle cx="244" cy="176" r="18" fill="#ff4a4a" opacity=".55"/>
    <ellipse cx="180" cy="184" rx="34" ry="24" fill="url(#t3Muz)"/><ellipse cx="180" cy="172" rx="12" ry="8" fill="${P}"/>
    <rect x="132" y="84" width="96" height="36" rx="16" fill="none" stroke="#ff5a5a" stroke-width="3.5" stroke-dasharray="8 6"/>
    <g id="dragThermo" transform="translate(180 296)" style="cursor:grab">
      <rect x="-82" y="-18" width="164" height="36" rx="18" fill="#fff" stroke="${P}" stroke-width="4"/>
      <circle cx="-56" cy="0" r="12" fill="#ff4d6d" stroke="${P}" stroke-width="2.5"/>
      <rect id="thMerc" x="-46" y="-5" width="22" height="10" rx="5" fill="#ff4d6d"/>
      <text id="thRead" x="34" y="6" text-anchor="middle" font-size="16" font-weight="900" fill="${P}">36,5 °C</text>
    </g>
  </svg></div><div class="dact-hint">${T('Pose le thermomètre sur le front de Nounours !','Approche le thermomètre du front pour mesurer la température.')}</div>`;
  say(T('Pose le thermomètre sur le front de Nounours !','Glisse le thermomètre jusqu\'au front de Nounours.'),false);
  const z=$('dPat'),svg=$('thSvg'),th=$('dragThermo');
  const pt=e=>{const r=svg.getBoundingClientRect();return{x:(e.clientX-r.left)*360/r.width,y:(e.clientY-r.top)*360/r.height};};
  const trigger=()=>{
    if(!DR.busy||pct>0)return;pct=1;th.setAttribute('transform','translate(180 102)');
    let v=36.5;const iv=cEvery(()=>{v=Math.min(38.6,v+.35);const m=$('thMerc'),rd=$('thRead');
      if(m)m.setAttribute('width',Math.round(22+(v-36.5)/2.1*42));
      if(rd)rd.textContent=v.toFixed(1).replace('.',',')+' °C';
      if(v>=38.6){clearInterval(iv);DR.busy=false;sfx.ding();docTag('38,6 °C');cLater(()=>docNext(DR.p.ok[DR.i]),650);}
    },90);
  };
  z.onpointerdown=e=>{const p=pt(e);if(Math.hypot(p.x-180,p.y-102)<72)return trigger();drag=true;};
  z.onpointermove=e=>{if(!drag||!DR.busy||pct>0)return;const p=pt(e);th.setAttribute('transform',`translate(${p.x.toFixed(0)} ${p.y.toFixed(0)})`);if(Math.hypot(p.x-180,p.y-102)<66)trigger();};
  z.onpointerup=()=>{drag=false;};
}

/* Micro-geste 4 : Tirer la vraie écharde SVG hors de la patte de Wanji à la pince ! */
function pawSplinterGame(){
  let start=null,pull=0;
  $('dPat').innerHTML=wanjiPawSVG(true)+`<div class="dact-hint">${T('Tire la pince vers le haut pour sortir l\'écharde !','Glisse la pince vers l\'extérieur pour retirer l\'écharde doucement.')}</div>`;
  say(T('Tire doucement sur la pince pour enlever l\'écharde !','Tire l\'écharde vers le haut à droite avec la pince !'),false);
  const z=$('dPat'),sp=$('pawSplinter');
  const finish=()=>{if(!DR.busy)return;DR.busy=false;DR.marks.add('no_thorn');if(sp)sp.setAttribute('transform','translate(96 -74)');sfx.pop();sfx.bark();burst(z,['⭐','✨'],8,120);cLater(()=>docNext(DR.p.ok[DR.i]),700);};
  z.onpointerdown=e=>{start=stagePt(e);if(isA()){pull+=35;if(sp)sp.setAttribute('transform',`translate(${pull} ${-pull*.75})`);if(pull>=65)finish();}};
  z.onpointermove=e=>{if(!start||!DR.busy)return;const p=stagePt(e);const d=Math.max(0,(p.x-start.x)*.75+(start.y-p.y)*.65);
    pull=Math.min(90,Math.max(pull,d));if(sp)sp.setAttribute('transform',`translate(${pull.toFixed(0)} ${(-pull*.75).toFixed(0)})`);if(pull>=62)finish();};
  z.onpointerup=()=>{start=null;};
}

/* Micro-geste 5 : Brosse à dents SVG + microbes SVG qui brillent */
function teethGame(){
  const A=isA(),need=A?2:3,P=COR_P;DR.teeth=Array(16).fill(need);const t0=performance.now();
  const brushSVG=`<svg class="brush-svg" id="tBrush" viewBox="0 0 110 44" style="left:160px;top:140px"><line x1="8" y1="22" x2="78" y2="22" stroke="${P}" stroke-width="11" stroke-linecap="round"/><line x1="8" y1="22" x2="78" y2="22" stroke="#4c8dff" stroke-width="5.5" stroke-linecap="round"/><rect x="74" y="10" width="28" height="16" rx="5" fill="#fff" stroke="${P}" stroke-width="3"/><path d="M76 12 Q88 3 100 12" fill="none" stroke="#78e8ff" stroke-width="6" stroke-linecap="round"/></svg>`;
  $('dPat').innerHTML=`<div style="position:relative;width:350px;height:300px"><svg class="teeth" viewBox="0 0 360 300"><ellipse cx="180" cy="150" rx="172" ry="138" fill="#e2566e" stroke="${P}" stroke-width="5"/><ellipse cx="180" cy="152" rx="144" ry="104" fill="#7a1f33"/>
    ${Array.from({length:16},(_,i)=>{const top=i<8,x=40+(i%8)*36,y=top?60:180;return `<g data-th="${i}"><rect x="${x}" y="${y}" width="32" height="56" rx="10" fill="#fff9e2" stroke="${P}" stroke-width="2.4"/><g class="dirt">${Array.from({length:need},(_,k)=>`<circle cx="${x+9+k*7}" cy="${y+(top?40:16)}" r="5" fill="#7ac958" stroke="${P}" stroke-width="1.4"/>`).join('')}</g></g>`;}).join('')}</svg>
    ${brushSVG}<div class="dtimer" id="dTm">0 s · 0/16</div></div>`;
  gesture(document.querySelector('[data-th="3"]'),'rub',null,'dents');
  say(T('Frotte toutes les dents avec la brosse !','Frotte chaque dent, en haut et en bas, jusqu\'à ce qu\'elles soient toutes blanches.'));
  const z=$('dPat'),R=A?64:44;let lp=null,last=0;
  const TC=Array.from({length:16},(_,i)=>({x:40+(i%8)*36+16,y:i<8?88:208}));
  const mv=e=>{if(!DR.busy)return;const W=z.firstChild.getBoundingClientRect(),x=(e.clientX-W.left)*360/W.width,y=(e.clientY-W.top)*300/W.height;
    const br=$('tBrush');if(br){br.style.left=(x*350/360)+'px';br.style.top=(y*290/300)+'px';}
    const d=lp?Math.min(40,Math.hypot(x-lp.x,y-lp.y)):0;lp={x,y};if(!d)return;
    let hit=false;TC.forEach((c,i)=>{if(DR.teeth[i]<=0||Math.hypot(c.x-x,c.y-y)>R)return;hit=true;DR.teeth[i]-=d*(A?.034:.018);
      const g=document.querySelector(`[data-th="${i}"]`),dd=g&&g.querySelector('.dirt'),n=Math.max(0,Math.ceil(DR.teeth[i]));if(dd)while(dd.children.length>n)dd.lastChild.remove();
      if(DR.teeth[i]<=0&&g){g.querySelector('rect').setAttribute('fill','#ffffff');burst(g,['✨'],1,30);}});
    if(hit&&performance.now()-last>90){last=performance.now();noise(.06,.05,'highpass',3500);}
    const left=DR.teeth.filter(v=>v>0).length;
    $('dTm').textContent=`${Math.round((performance.now()-t0)/1000)} s · ${16-left}/16`;
    if(!left){DR.busy=false;z.onpointermove=null;sfx.ding();say(T('Toutes blanches !','Dents propres ! Les bactéries mangent le sucre et font de l\'acide qui troue les dents : on brosse 2 minutes, matin et soir.'),false);
      cLater(()=>{DR.busy=false;docNext(null);},1200);}};
  z.onpointermove=e=>{if(e.buttons||e.pointerType==='touch')mv(e);};
  z.onpointerdown=e=>{lp=null;mv(e);};z.onpointerup=()=>{lp=null;};
}

/* Micro-geste 6 : Vraies mains à 5 doigts + ongles + savon glissable + 10 microbes SVG */
function handsGame(){
  const A=isA(),P=COR_P;DR.rub=0;
  const hand5=`<path d="M-38 72 V10 C-38 -2 -24 -2 -24 10 V-36 C-24 -48 -10 -48 -10 -36 V-52 C-10 -64 4 -64 4 -52 V-44 C4 -56 18 -56 18 -44 V-22 C18 -34 32 -34 32 -22 V16 L46 -6 C54 -14 66 -4 58 8 L36 48 C28 66 12 76 -8 76 C-26 76 -38 74 -38 72 Z" fill="#ffd9bf" stroke="${P}" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="-31" cy="6" rx="4.5" ry="6" fill="#fff2ea" stroke="${P}" stroke-width="1.6"/>
    <ellipse cx="-17" cy="-38" rx="4.5" ry="6" fill="#fff2ea" stroke="${P}" stroke-width="1.6"/>
    <ellipse cx="-3" cy="-54" rx="4.5" ry="6" fill="#fff2ea" stroke="${P}" stroke-width="1.6"/>
    <ellipse cx="11" cy="-46" rx="4.5" ry="6" fill="#fff2ea" stroke="${P}" stroke-width="1.6"/>
    <ellipse cx="25" cy="-24" rx="4.5" ry="6" fill="#fff2ea" stroke="${P}" stroke-width="1.6"/>
    <path d="M-22 24 Q-4 14 14 26 M-18 42 Q-2 36 16 44" fill="none" stroke="#d8a282" stroke-width="2.6" stroke-linecap="round"/>`;
  const germs=[[82,196],[104,162],[116,222],[68,176],[134,198],[258,196],[236,162],[224,222],[272,176],[206,198]];
  const germSVG=(x,y,i)=>`<g class="h-germ" data-hg="${i}" transform="translate(${x} ${y})"><circle r="11" fill="#63d668" stroke="${P}" stroke-width="2.4"/><circle cx="-3.5" cy="-2" r="2" fill="${P}"/><circle cx="3.5" cy="-2" r="2" fill="${P}"/><path d="M-3 4 Q0 7 3 4" fill="none" stroke="${P}" stroke-width="2" stroke-linecap="round"/></g>`;
  const soapSVG=`<svg class="soap-bar" id="soapBar" viewBox="0 0 76 52" style="left:170px;top:276px"><rect x="6" y="8" width="64" height="36" rx="18" fill="#ff9ec4" stroke="${P}" stroke-width="3.6"/><ellipse cx="38" cy="26" rx="18" ry="8" fill="#ffc4dd" stroke="${P}" stroke-width="2"/></svg>`;
  $('dPat').innerHTML=`<div style="position:relative;width:340px;height:350px"><svg id="hSvg" viewBox="0 0 340 350" style="width:100%;height:100%">
    <g transform="translate(96 206) scale(.92)">${hand5}</g>
    <g transform="translate(244 206) scale(-.92 .92)">${hand5}</g>
    <g id="hFoam"></g>
    ${germs.map(([x,y],i)=>germSVG(x,y,i)).join('')}
  </svg>${soapSVG}<div class="dtimer" id="dTm">0 / 20 s</div></div>`;
  gesture($('dPat'),'rub',null,'savon');
  say(T('Frotte bien les 5 doigts avec le savon rose !','Frotte avec le savon : il faut 20 secondes, entre les doigts et sous les ongles.'));
  let lp=null,foamT=0;const z=$('dPat');
  const rubAt=e=>{
    if(!DR.busy)return;
    const r=z.firstChild.getBoundingClientRect(),x=(e.clientX-r.left)*340/r.width,y=(e.clientY-r.top)*350/r.height;
    const sb=$('soapBar');if(sb){sb.style.left=x+'px';sb.style.top=y+'px';}
    const p=stagePt(e);
    if(lp){DR.rub+=Math.hypot(p.x-lp.x,p.y-lp.y)/(A?20:28);}
    lp=p;
    const s=Math.min(20,Math.floor(DR.rub));$('dTm').textContent=`${s} / 20 s`;
    const killN=Math.min(germs.length,Math.floor(s/2));
    for(let i=0;i<killN;i++){const g=document.querySelector(`[data-hg="${i}"]`);if(g&&!g.classList.contains('gone')){g.classList.add('gone');sfx.pop();}}
    const now=performance.now();
    if(now-foamT>120){foamT=now;const f=$('hFoam');if(f&&f.children.length<18){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',(x+rnd(-18,18)).toFixed(0));c.setAttribute('cy',(y+rnd(-18,18)).toFixed(0));c.setAttribute('r',rnd(6,13));c.setAttribute('fill','#ffffff');c.setAttribute('fill-opacity','.82');c.setAttribute('stroke','#8cd4ff');c.setAttribute('stroke-width','2');f.appendChild(c);}}
    if(s>=20){DR.busy=false;z.onpointermove=null;sfx.ding();say(T('Plus de microbes !','20 secondes : le savon a décollé le gras où se cachent les microbes. Maintenant, on rince !'),false);cLater(()=>docNext(null),1100);}
  };
  z.onpointerdown=e=>{lp=stagePt(e);rubAt(e);};
  z.onpointermove=e=>{if(e.buttons||e.pointerType==='touch')rubAt(e);};
  z.onpointerup=()=>{lp=null;};
}
