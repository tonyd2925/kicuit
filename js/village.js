/* =========================================================================
 * LE VILLAGE (v65) : dessins et jeux du marché
 * - Style « 3D douce », contour prune #3b2f5c, dégradés va* dans #g3defs (kicuit.html)
 * - VCL = clients, VP = produits (boîte 64 x 64), vfond(y) = étal et comptoir
 * - Zéro filtre SVG, zéro emoji hors particules, gestes délégués par V.tap
 * ========================================================================= */

const VK='#3b2f5c',VS=`stroke="${VK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
/* produits, boîte 64 x 64 */
const VP={
pomme:`<path d="M32 20c-6-6-22-5-23 12-1 15 10 26 17 26 3 0 4-1 6-1s3 1 6 1c7 0 18-11 17-26-1-17-17-18-23-12z" fill="url(#vaPom)" ${VS}/><path d="M32 20c0-6 2-10 5-13" fill="none" ${VS}/><path d="M36 13c4-7 12-7 16-5-2 6-9 9-16 5z" fill="#6cc04a" ${VS}/><path d="M16 28c1-4 4-6 7-6" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"/>`,
tomate:`<path d="M32 17C16 12 6 23 7 37c1 13 12 21 25 21s24-8 25-21c1-14-9-25-25-20z" fill="url(#vaTom)" ${VS}/><path d="M32 18l-13-4 8 8-3 9 8-8 8 8-3-9 8-8z" fill="#58ad3f" ${VS}/><path d="M32 17V8" ${VS}/><path d="M14 36c0-4 2-7 4-9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`,
carotte:`<path d="M26 18C20 8 26 3 30 9c1-8 8-8 7 1 5-6 11-1 4 8z" fill="#6cc04a" ${VS}/><path d="M21 19c5-5 18-5 23 0 3 5-3 29-10 41-1 2-3 2-4 0C23 48 18 24 21 19z" fill="url(#vaCar)" ${VS}/><path d="M23 29h8M35 37h6M27 45h6" stroke="#c95c12" stroke-width="2.6" stroke-linecap="round"/>`,
pain:`<path d="M9 52C4 46 8 39 14 33L40 9c7-6 15-4 17 2s-1 11-6 16L25 51c-6 5-12 6-16 1z" fill="url(#vaPain)" ${VS}/><path d="M18 34l8 7M27 26l8 7M36 18l8 7" stroke="#fff0cf" stroke-width="5" stroke-linecap="round"/><path d="M18 34l8 7M27 26l8 7M36 18l8 7" stroke="#a5642a" stroke-width="1.6" stroke-linecap="round"/>`,
fraise:`<path d="M32 18c-14-6-24 2-22 14 2 13 14 26 22 28 8-2 20-15 22-28 2-12-8-20-22-14z" fill="url(#vaFr)" ${VS}/><path d="M32 20l-14 1 7-8-4-6 11 4 11-4-4 6 7 8z" fill="#58ad3f" ${VS}/><g fill="#ffe08a"><ellipse cx="20" cy="31" rx="1.8" ry="2.6"/><ellipse cx="32" cy="33" rx="1.8" ry="2.6"/><ellipse cx="44" cy="31" rx="1.8" ry="2.6"/><ellipse cx="26" cy="42" rx="1.8" ry="2.6"/><ellipse cx="38" cy="42" rx="1.8" ry="2.6"/><ellipse cx="32" cy="51" rx="1.8" ry="2.6"/></g>`};
const vp=(k,x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-32 -32)">${VP[k]}</g>`;
/* cagette 200 x 165 : produits en tas, planches, ardoise de prix */
const VLAY={pain:[[42,54,1.15,-52],[74,50,1.15,-46],[106,54,1.15,-44],[136,50,1.15,-40],[162,56,1.15,-36]],
 carotte:[[38,52,1.05,-14],[70,44,1.05,8],[101,50,1.05,-6],[132,44,1.05,12],[163,52,1.05,16]],
 miel:[[70,36,.86,0],[130,36,.86,0],[43,60,.92,0],[100,60,.92,0],[157,60,.92,0]]};
function cagette(k,prix){const w=prix.length>4?112:72,lay=VLAY[k]||[[66,36,.88,-8],[102,31,.88,6],[137,36,.88,10],[42,62,.95,-12],[82,60,.95,4],[121,60,.95,-6],[160,62,.95,12]];
 return `<svg viewBox="0 0 200 165" aria-hidden="true"><ellipse cx="100" cy="157" rx="92" ry="7" fill="${VK}" opacity=".18"/>
 <path d="M14 66h172l-8 40H22z" fill="#8a5a30" ${VS}/>${lay.map(a=>vp(k,...a)).join('')}
 <rect x="10" y="84" width="180" height="30" rx="5" fill="url(#vaBois)" ${VS}/><rect x="14" y="120" width="172" height="32" rx="5" fill="url(#vaBois)" ${VS}/>
 <path d="M24 94h40M120 104h52M30 131h54M110 142h58" stroke="#b98249" stroke-width="2.4" stroke-linecap="round"/>
 <rect x="20" y="78" width="15" height="77" rx="4" fill="#d9a566" ${VS}/><rect x="165" y="78" width="15" height="77" rx="4" fill="#d9a566" ${VS}/>
 <g transform="rotate(-3 100 122)"><rect x="${97-w/2}" y="98" width="${w+6}" height="49" rx="9" fill="#e0ad6a" stroke="${VK}" stroke-width="2.5"/><rect x="${102-w/2}" y="103" width="${w-4}" height="39" rx="5" fill="#39424e"/><text x="100" y="131" text-anchor="middle" font-size="${w>80?prix.length>6?20:23:27}" font-weight="900" fill="#fff" font-family="inherit">${prix}</text></g></svg>`;}
/* Piquant le hérisson, 240 x 290, coupé par le comptoir */
function piquant(){
 let sp='';for(let r=0;r<2;r++){const n=17,R=r?86:103;for(let i=0;i<n;i++){const a=(-205+i*(230/(n-1))+(r?6:0))*Math.PI/180,cx=120,cy=118,w=.12,q=(d,t)=>`${(cx+Math.cos(a+t)*d).toFixed(1)} ${(cy+Math.sin(a+t)*d*.98).toFixed(1)}`;sp+=`<path d="M${q(R-34,-w)}L${q(R+8,0)}L${q(R-34,w)}z" fill="${r?'#8f6039':'#5f3d27'}" stroke="${VK}" stroke-width="2.5" stroke-linejoin="round"/>`;}}
 return `<path d="M42 290c-6-66 24-112 78-112s84 46 78 112z" fill="url(#vaPiq)" ${VS}/><path d="M74 290c0-52 16-86 46-86s46 34 46 86z" fill="url(#vaFace)" ${VS}/>
 ${sp}<ellipse cx="120" cy="118" rx="80" ry="76" fill="url(#vaPiq)"/>
 <circle cx="56" cy="92" r="17" fill="#c99462" ${VS}/><circle cx="56" cy="92" r="8" fill="#f3b9a0"/><circle cx="184" cy="92" r="17" fill="#c99462" ${VS}/><circle cx="184" cy="92" r="8" fill="#f3b9a0"/>
 <path d="M120 74c-14-16-52-12-60 20-8 34 16 80 60 80s68-46 60-80c-8-32-46-36-60-20z" fill="url(#vaFace)" ${VS}/>
 <path d="M96 66c4-10 8-14 14-17 0 5 1 8 3 10 3-7 8-11 14-13-1 5 0 9 2 12 4-3 8-4 13-4-6 6-8 12-8 18-6-2-11 0-14 6-5-8-13-12-24-12z" fill="#8f6039" ${VS}/>
 <ellipse cx="92" cy="110" rx="12" ry="14.5" fill="${VK}"/><ellipse cx="148" cy="110" rx="12" ry="14.5" fill="${VK}"/><circle cx="96" cy="104" r="5" fill="#fff"/><circle cx="152" cy="104" r="5" fill="#fff"/><circle cx="88" cy="116" r="2.4" fill="#fff" opacity=".8"/><circle cx="144" cy="116" r="2.4" fill="#fff" opacity=".8"/>
 <path d="M80 89q10-7 20-3M140 86q10-4 20 3" fill="none" stroke="#7a4e2e" stroke-width="4" stroke-linecap="round"/>
 <ellipse cx="74" cy="134" rx="12" ry="8" fill="#ff9a8a" opacity=".55"/><ellipse cx="166" cy="134" rx="12" ry="8" fill="#ff9a8a" opacity=".55"/>
 <path d="M102 148q18 20 36 0" fill="#b5384c" ${VS}/><path d="M111 154q9 6 18 0" fill="none" stroke="#ff9aa0" stroke-width="4" stroke-linecap="round"/>
 <ellipse cx="120" cy="133" rx="13" ry="9.5" fill="${VK}"/><ellipse cx="116" cy="129" rx="4" ry="2.6" fill="#fff" opacity=".8"/>
 <path d="M72 184q48 26 96 0l4 18q-52 28-104 0z" fill="#39a7a0" ${VS}/><path d="M144 200l20 4-4 38-24-8z" fill="#39a7a0" ${VS}/><path d="M142 218l18 5" stroke="#d8fff8" stroke-width="4"/><path d="M88 200l-3 12M112 207l-1 12" stroke="#d8fff8" stroke-width="4" stroke-linecap="round"/>
 <path d="M58 226c-22 8-30 26-26 40 8 6 20 2 26-8z" fill="url(#vaPiq)" ${VS}/>`;}
/* panier d'osier 240 x 190 */
const panier=inside=>`<ellipse cx="120" cy="180" rx="96" ry="9" fill="${VK}" opacity=".2"/><path d="M34 88C34-14 206-14 206 88" fill="none" stroke="${VK}" stroke-width="17"/><path d="M34 88C34-14 206-14 206 88" fill="none" stroke="#d79c57" stroke-width="11"/><path d="M34 88C34-14 206-14 206 88" fill="none" stroke="#f3cf98" stroke-width="3" stroke-dasharray="10 9"/>
 <ellipse cx="120" cy="90" rx="100" ry="22" fill="#7a4c26" ${VS}/>${inside}<path d="M20 90c2 14 42 24 100 24s98-10 100-24l-18 78c-4 9-18 13-82 13s-78-4-82-13z" fill="url(#vaOsier)" ${VS}/>
 <g fill="none" stroke="#9a622d" stroke-width="3" stroke-linecap="round"><path d="M28 118q92 20 184 0M33 138q87 18 174 0M37 157q83 16 166 0"/><path d="M58 110l8 66M89 113l4 66M120 114v66M151 113l-4 66M182 110l-8 66"/></g><path d="M20 90c2 14 42 24 100 24s98-10 100-24" fill="none" stroke="#f3cf98" stroke-width="6"/><path d="M20 90c2 14 42 24 100 24s98-10 100-24" fill="none" stroke="${VK}" stroke-width="1.5"/>`;
/* étal : place du village, store rayé, comptoir (1140 x 622) */
function etal(W=1140,H=622){
 const n=12,w=W/n;let st='';for(let i=0;i<n;i++){const x=i*w,c=i%2?'#fff8ec':'#f0605a';st+=`<path d="M${x} 0h${w}v66a${w/2} 26 0 0 1-${w} 0z" fill="${c}" ${VS}/>`;}
 const house=(x,y,w,h,c,r,win)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="#aaa4c4" stroke-width="2.5"/><path d="M${x-12} ${y}L${x+w/2} ${y-58}L${x+w+12} ${y}z" fill="${r}" stroke="#aaa4c4" stroke-width="2.5" stroke-linejoin="round"/>${win.map(([a,b])=>`<rect x="${x+a}" y="${y+b}" width="30" height="36" rx="5" fill="#fff3c4" stroke="#aaa4c4" stroke-width="2.5"/><path d="M${x+a+15} ${y+b}v36" stroke="#aaa4c4" stroke-width="2"/>`).join('')}`;
 const arbre=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="0" width="16" height="70" rx="6" fill="#a8794f"/><circle r="42" cy="-14" fill="#94cf82"/><circle r="28" cx="-28" cy="4" fill="#86c474"/><circle r="28" cx="28" cy="2" fill="#a5d994"/></g>`;
 return `<rect width="${W}" height="${H}" fill="url(#vaCiel)"/><path d="M0 330q280-70 560-20t580-20V460H0z" fill="#bfe3a4"/><rect y="372" width="${W}" height="${H-372}" fill="#efdcc0"/>
 <g>${house(330,236,130,140,'#fff0dc','#e8b3a2',[[20,30],[78,30],[20,88]])}${house(486,206,112,170,'#edf3ff','#b5c2e4',[[16,30],[66,30],[16,92],[66,92]])}${house(884,226,140,150,'#ffe9eb','#dcabb8',[[22,34],[86,34],[22,92]])}${arbre(660,306,1)}${arbre(1078,310,1.1)}${arbre(292,322,.8)}</g>
 <g fill="#fff" opacity=".9"><ellipse cx="720" cy="150" rx="48" ry="17"/><ellipse cx="744" cy="138" rx="28" ry="18"/></g>
 <rect x="16" y="50" width="20" height="${H}" fill="#c98f55" ${VS}/><rect x="${W-36}" y="50" width="20" height="${H}" fill="#c98f55" ${VS}/>
 <rect y="60" width="${W}" height="36" fill="${VK}" opacity=".08"/>${st}<rect width="${W}" height="13" fill="#fff" opacity=".25"/>`;}
/* comptoir en bois : y = hauteur du plateau */
const comptoir=(y=424,W=1140,H=622)=>`<rect x="-4" y="${y}" width="${W+8}" height="26" fill="#dba468" ${VS}/><path d="M20 ${y+9}h${W*.4}M${W*.55} ${y+16}h${W*.38}" stroke="#f3cd99" stroke-width="3" stroke-linecap="round"/><rect x="-4" y="${y+26}" width="${W+8}" height="${H-y}" fill="url(#vaCompt)" ${VS}/><rect y="${y+28}" width="${W}" height="16" fill="${VK}" opacity=".18"/><path d="M${W*.25} ${y+28}V${H}M${W*.5} ${y+28}V${H}M${W*.75} ${y+28}V${H}" stroke="#74451f" stroke-width="3" opacity=".5"/>`;
const vfond=y=>`<svg class="vfond" viewBox="0 0 1140 622" preserveAspectRatio="none" aria-hidden="true">${etal()}${comptoir(y)}</svg>`;
const veyes=(x1,x2,y,r=12)=>[x1,x2].map(x=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.2}" fill="${VK}"/><circle cx="${x+4}" cy="${y-6}" r="${r*.42}" fill="#fff"/><circle cx="${x-4}" cy="${y+6}" r="2.4" fill="#fff" opacity=".8"/>`).join('');
const vjoues=(x1,x2,y,c='#ff9a8a')=>[x1,x2].map(x=>`<ellipse cx="${x}" cy="${y}" rx="12" ry="8" fill="${c}" opacity=".55"/>`).join('');
const vbouche=(x,y,w=18)=>`<path d="M${x-w} ${y}q${w} ${w*1.15} ${w*2} 0z" fill="#b5384c" ${VS}/><path d="M${x-w/2} ${y+w*.36}q${w/2} ${w*.3} ${w} 0" fill="none" stroke="#ff9aa0" stroke-width="4" stroke-linecap="round"/>`;
const vcorps=(c,v)=>`<path d="M42 292c-6-68 24-114 78-114s84 46 78 114z" fill="${c}" ${VS}/>${v?`<path d="M74 292c0-54 16-88 46-88s46 34 46 88z" fill="${v}" ${VS}/>`:''}`;
const VCL={
piquant:piquant,
marguerite:()=>`${vcorps('url(#vaBlanc)')}<path d="M44 262c8-30 22-44 34-42 10 4 6 26-2 40-6 12-22 20-33 24z" fill="#4a4560"/><path d="M196 246c-12-6-26-2-28 12s12 26 30 26z" fill="#4a4560"/>
 <path d="M74 60C52 54 46 34 54 18c10 14 22 20 36 24zM166 60c22-6 28-26 20-42-10 14-22 20-36 24z" fill="#f5e3b8" ${VS}/><path d="M62 82C40 66 18 72 10 86c8 16 32 22 50 14z" fill="#fff" ${VS}/><path d="M178 82c22-16 44-10 52 4-8 16-32 22-50 14z" fill="#4a4560" ${VS}/><path d="M54 90c-12-6-24-6-30-2 8 8 20 10 30 6z" fill="#ffb7b0"/><path d="M186 90c12-6 24-6 30-2-8 8-20 10-30 6z" fill="#ffb7b0"/>
 <path d="M120 38c-40 0-62 26-60 62 2 40 24 82 60 82s58-42 60-82c2-36-20-62-60-62z" fill="url(#vaBlanc)" ${VS}/><path d="M124 40c34 0 56 22 55 56-2 20-10 34-22 36-20 2-34-22-36-46-1-18-2-36 3-46z" fill="#4a4560"/><path d="M104 44q8-20 18-6 10-14 16 4-10 14-18 10-10 4-16-8z" fill="#fff" ${VS}/>
 <ellipse cx="146" cy="100" rx="16" ry="19" fill="#fff"/>${veyes(94,146,100)}<ellipse cx="120" cy="152" rx="46" ry="31" fill="url(#vaRose)" ${VS}/><ellipse cx="102" cy="142" rx="5" ry="6.5" fill="#a8505e"/><ellipse cx="138" cy="142" rx="5" ry="6.5" fill="#a8505e"/>${vbouche(120,157,15)}
 <path d="M70 186q50 22 100 0l3 15q-53 24-106 0z" fill="#d6453f" ${VS}/><path d="M106 207q14-14 28 0l5 24h-38z" fill="#ffd25a" ${VS}/><circle cx="120" cy="233" r="5" fill="#c08a20" ${VS}/>`,
minou:()=>`${vcorps('url(#vaRoux)','#fff3e2')}<path d="M50 246l22 6M48 266l22 4M190 246l-22 6M192 266l-22 4" stroke="#c4671c" stroke-width="7" stroke-linecap="round"/>
 <path d="M58 84L54 16c22 6 38 20 48 34zM182 84l4-68c-22 6-38 20-48 34z" fill="url(#vaRoux)" ${VS}/><path d="M68 62l-2-28c10 5 18 12 23 19zM172 62l2-28c-10 5-18 12-23 19z" fill="#ffb7a8"/>
 <path d="M120 42c-46 0-74 28-74 66 0 40 32 68 74 68s74-28 74-68c0-38-28-66-74-66z" fill="url(#vaRoux)" ${VS}/><path d="M120 46v24M100 48l4 20M140 48l-4 20M50 112l18 4M50 130l18-1M190 112l-18 4M190 130l-18-1" stroke="#c4671c" stroke-width="7" stroke-linecap="round"/>
 <path d="M120 118c-26 0-40 14-40 30 0 18 18 26 40 26s40-8 40-26c0-16-14-30-40-30z" fill="#fff3e2"/>${[92,148].map(x=>`<ellipse cx="${x}" cy="104" rx="16" ry="18" fill="#b9e07a" ${VS}/><ellipse cx="${x}" cy="105" rx="7" ry="14" fill="${VK}"/><circle cx="${x+4}" cy="97" r="4.5" fill="#fff"/>`).join('')}
 <path d="M110 129h20l-10 11z" fill="#ff8f9c" ${VS}/><path d="M120 140v6M120 146q-9 11-19 3M120 146q9 11 19 3" fill="none" ${VS}/><path d="M74 138l-40-6M74 147l-38 6M166 138l40-6M166 147l38 6" stroke="${VK}" stroke-width="2.4" stroke-linecap="round"/>
 <path d="M120 196l-34-15v34zM120 196l34-15v34z" fill="#4c8dff" ${VS}/><circle cx="120" cy="197" r="9" fill="#2f6fe0" ${VS}/>`,
cocotte:()=>`${vcorps('url(#vaCreme)')}<path d="M46 232c-20 14-20 40-4 54 20 0 34-22 34-44zM194 232c20 14 20 40 4 54-20 0-34-22-34-44z" fill="#ffe6bd" ${VS}/><path d="M96 220q8 9 16 0 8 9 16 0 8 9 16 0M88 242q8 9 16 0 8 9 16 0 8 9 16 0 8 9 16 0M96 264q8 9 16 0 8 9 16 0 8 9 16 0" fill="none" stroke="#e8c48a" stroke-width="4" stroke-linecap="round"/>
 <path d="M84 58c-12-22 8-36 20-20 2-26 30-28 32-4 14-14 34 2 20 24z" fill="#e8403f" ${VS}/><path d="M120 46c-42 0-66 28-66 66 0 42 28 74 66 74s66-32 66-74c0-38-24-66-66-66z" fill="url(#vaCreme)" ${VS}/>
 ${veyes(90,150,104)}${vjoues(74,166,132)}<path d="M94 128q26-20 52 0l-26 14z" fill="#ffb02e" ${VS}/><path d="M97 130l23 13 23-13q-6 24-23 25-17-1-23-25z" fill="#f2921c" ${VS}/><path d="M104 156c-10 6-10 26 4 26 8 0 12-8 12-16 0 8 4 16 12 16 14 0 14-20 4-26z" fill="#e8403f" ${VS}/>
 <path d="M66 190q54 26 108 0l2 14q-56 28-112 0z" fill="#8b5fd0" ${VS}/><g fill="#fff"><circle cx="88" cy="204" r="3.5"/><circle cx="110" cy="210" r="3.5"/><circle cx="134" cy="210" r="3.5"/><circle cx="156" cy="203" r="3.5"/></g>`,
pompon:()=>`${vcorps('url(#vaGris)','#fff')}<path d="M84 74C58 36 58-20 78-30c22-4 32 46 28 92zM156 74c26-38 26-94 6-104-22-4-32 46-28 92z" fill="url(#vaGris)" ${VS}/><path d="M87 56C74 24 72-8 80-14c10 0 16 34 15 66zM153 56c13-32 15-64 7-70-10 0-16 34-15 66z" fill="#ffc4c8"/>
 <path d="M120 48c-44 0-68 28-68 64 0 40 30 66 68 66s68-26 68-66c0-36-24-64-68-64z" fill="url(#vaGris)" ${VS}/><path d="M120 122c-30-2-42 12-40 28 3 16 20 24 40 24s37-8 40-24c2-16-10-30-40-28z" fill="#fff"/>
 ${veyes(90,150,106)}${vjoues(72,168,134)}<path d="M109 128h22l-11 11z" fill="#ff8f9c" ${VS}/><path d="M120 139v6M120 145q-10 11-20 3M120 145q10 11 20 3" fill="none" ${VS}/><path d="M112 151h16v13a3 3 0 0 1-3 3h-10a3 3 0 0 1-3-3z" fill="#fff" ${VS}/><path d="M120 151v15" stroke="${VK}" stroke-width="2.4"/>
 <path d="M66 188q54 24 108 0l4 18q-58 28-116 0z" fill="#ffd048" ${VS}/><path d="M76 198l2 11M104 206l1 10M136 206l-1 10M164 198l-2 11" stroke="#f07a1c" stroke-width="4" stroke-linecap="round"/>`,
rosette:()=>`${vcorps('url(#vaCochon)','#ffe3e0')}<path d="M62 72C40 56 34 30 46 22c20-2 42 12 52 30zM178 72c22-16 28-42 16-50-20-2-42 12-52 30z" fill="url(#vaCochon)" ${VS}/><path d="M66 60C56 50 50 38 54 34c10 0 22 8 29 18z" fill="#f08a96"/><path d="M174 60c10-10 16-22 12-26-10 0-22 8-29 18z" fill="#f08a96"/>
 <path d="M120 40c-46 0-72 30-72 68 0 42 32 70 72 70s72-28 72-70c0-38-26-68-72-68z" fill="url(#vaCochon)" ${VS}/>${veyes(86,154,102)}${vjoues(68,172,132,'#f0606e')}<ellipse cx="120" cy="131" rx="31" ry="23" fill="#ff9fa8" ${VS}/><ellipse cx="109" cy="131" rx="6" ry="9" fill="#a8424f"/><ellipse cx="131" cy="131" rx="6" ry="9" fill="#a8424f"/>${vbouche(120,158,14)}
 <g transform="translate(170 52)">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-13" rx="9" ry="12" transform="rotate(${a})" fill="#fff" ${VS}/>`).join('')}<circle r="8" fill="#ffc21a" ${VS}/></g>
 <path d="M72 184q48 24 96 0l4 14q-52 26-104 0z" fill="#58ad3f" ${VS}/>`,
mamie:()=>`<path d="M36 292c-6-70 30-108 84-108s90 38 84 108z" fill="#7a5fc0" ${VS}/><path d="M86 188l34 48 34-48-12-10H98z" fill="#fff7ea" ${VS}/><path d="M58 210c14 26 38 42 62 48 24-6 48-22 62-48M46 250c16 18 34 28 50 34M194 250c-16 18-34 28-50 34" fill="none" stroke="#cbb8f5" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 11"/><circle cx="120" cy="244" r="8" fill="#ffd25a" ${VS}/>
 <circle cx="120" cy="18" r="26" fill="url(#vaCheveux)" ${VS}/><path d="M106 12q14-10 28 2" fill="none" stroke="#a9a8bd" stroke-width="3" stroke-linecap="round"/><path d="M120 32c-52 0-76 34-72 76 2 22 12 34 20 38h104c8-4 18-16 20-38 4-42-20-76-72-76z" fill="url(#vaCheveux)" ${VS}/>
 <circle cx="58" cy="116" r="12" fill="#f7c9a4" ${VS}/><circle cx="182" cy="116" r="12" fill="#f7c9a4" ${VS}/><circle cx="58" cy="132" r="5" fill="#fff" ${VS}/><circle cx="182" cy="132" r="5" fill="#fff" ${VS}/>
 <path d="M120 58c-42 0-62 22-60 58 2 38 28 68 60 68s58-30 60-68c2-36-18-58-60-58z" fill="url(#vaPeau)" ${VS}/><path d="M60 102c8-36 34-46 62-52 22 6 50 14 58 52-22-4-44-14-58-30-14 16-38 28-62 30z" fill="url(#vaCheveux)" ${VS}/>
 ${veyes(94,146,118,9)}<g fill="#dff1ff" fill-opacity=".1" stroke="#d6453f" stroke-width="5"><circle cx="94" cy="118" r="22"/><circle cx="146" cy="118" r="22"/></g><path d="M116 116q4-4 8 0" fill="none" stroke="#d6453f" stroke-width="5"/>${vjoues(78,162,148)}<path d="M114 138q6 7 12 0" fill="none" ${VS}/>${vbouche(120,154,15)}`,
martin:()=>`${vcorps('url(#vaOurs)')}<path d="M44 262q76 26 152 0l2 30H42z" fill="#d6453f" ${VS}/><path d="M78 186c-14 20-18 46-18 82l18 5c0-36 6-60 16-80zM162 186c14 20 18 46 18 82l-18 5c0-36-6-60-16-80z" fill="#d6453f" ${VS}/><circle cx="70" cy="266" r="6" fill="#ffd25a" ${VS}/><circle cx="170" cy="266" r="6" fill="#ffd25a" ${VS}/>
 <circle cx="62" cy="56" r="26" fill="url(#vaOurs)" ${VS}/><circle cx="62" cy="57" r="13" fill="#e3b184"/><circle cx="178" cy="56" r="26" fill="url(#vaOurs)" ${VS}/><circle cx="178" cy="57" r="13" fill="#e3b184"/>
 <path d="M120 36c-48 0-74 32-74 72 0 42 32 72 74 72s74-30 74-72c0-40-26-72-74-72z" fill="url(#vaOurs)" ${VS}/>${veyes(88,152,102)}${vjoues(66,174,130)}<ellipse cx="120" cy="142" rx="38" ry="30" fill="#f0cfa2" ${VS}/><ellipse cx="120" cy="127" rx="14" ry="10" fill="${VK}"/><ellipse cx="116" cy="123" rx="4.5" ry="2.8" fill="#fff" opacity=".8"/>${vbouche(120,146,16)}`};
Object.assign(VP,{
miel:`<path d="M12 24h40c4 4 5 9 5 16 0 13-5 21-10 21H17C12 61 7 53 7 40c0-7 1-12 5-16z" fill="url(#vaMiel)" ${VS}/><rect x="11" y="8" width="42" height="16" rx="5" fill="#e8584f" ${VS}/><path d="M17 13h22" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/><rect x="15" y="33" width="34" height="19" rx="5" fill="#fff8e2" ${VS}/><path d="M32 36l6 3.500v6L32 49l-6-3.500v-6z" fill="#ffb020" stroke="${VK}" stroke-width="2"/>`,
cerise:`<path d="M20 38C22 22 32 10 46 6M44 42C46 26 46 14 46 6" fill="none" ${VS}/><path d="M46 7c-10-6-20-3-24 4 8 6 18 5 24-4z" fill="#6cc04a" ${VS}/><circle cx="19" cy="46" r="13" fill="url(#vaFr)" ${VS}/><circle cx="44" cy="49" r="12" fill="url(#vaFr)" ${VS}/><path d="M12 44c1-4 3-5 6-6M37 47c1-3 3-5 6-5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`,
comte:`<path d="M5 34L46 14c8 2 13 9 13 18L5 40z" fill="#ffe08a" ${VS}/><path d="M5 38l54-7v18L5 56z" fill="#ffd25a" ${VS}/><path d="M46 14c8 2 13 9 13 18v17" fill="none" stroke="#b5793a" stroke-width="5" stroke-linecap="round"/><path d="M46 14c8 2 13 9 13 18v17" fill="none" stroke="${VK}" stroke-width="1.5"/>`,
oeuf:`<path d="M32 6c-12 0-21 19-21 32 0 13 9 21 21 21s21-8 21-21C53 25 44 6 32 6z" fill="url(#vaOeuf)" ${VS}/><path d="M22 30c1-7 4-11 7-13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`,
oeufs:`${[[17,24],[32,22],[47,24]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="8.5" ry="11" fill="url(#vaOeuf)" ${VS}/>`).join('')}${[[17,34],[32,33],[47,34]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="8.5" ry="11" fill="url(#vaOeuf)" ${VS}/>`).join('')}<path d="M4 36q7 7 14 1 7 7 14 1 7 6 14-1 7 6 14-1l-4 17c-1 3-3 4-6 4H14c-3 0-5-1-6-4z" fill="#b9b3c4" ${VS}/>`,
pasteque:`<ellipse cx="32" cy="34" rx="28" ry="23" fill="url(#vaPast)" ${VS}/><path d="M18 15c-7 12-7 26 0 38M32 11v46M46 15c7 12 7 26 0 38" fill="none" stroke="#1f7a3c" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="7 3"/><path d="M32 11c0-4 3-6 6-6" fill="none" ${VS}/><path d="M11 28c2-6 5-9 9-11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`,
potiron:`<path d="M30 16c-1-5 1-9 5-11l4 4c-3 2-4 4-3 8z" fill="#6f9a3a" ${VS}/><ellipse cx="14" cy="37" rx="12" ry="19" fill="#f28a24" ${VS}/><ellipse cx="50" cy="37" rx="12" ry="19" fill="#e87a18" ${VS}/><ellipse cx="22" cy="37" rx="12" ry="21" fill="#ff9e3a" ${VS}/><ellipse cx="42" cy="37" rx="12" ry="21" fill="#f58a22" ${VS}/><ellipse cx="32" cy="37" rx="11" ry="22" fill="#ffab4a" ${VS}/><path d="M28 24c-2 5-2 9-2 13" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`,
ananas:`<path d="M32 23C20 20 15 11 17 5c6 1 9 5 11 8-1-6 1-10 4-12 3 2 5 6 4 12 2-3 5-7 11-8 2 6-3 15-15 18z" fill="#58ad3f" ${VS}/><ellipse cx="32" cy="41" rx="17" ry="20" fill="url(#vaCar)" ${VS}/><path d="M19 32l20 25M27 23l20 24M45 32L25 57M37 23L17 47" stroke="#b8641a" stroke-width="2.4" stroke-linecap="round"/>`,
coco:`<circle cx="32" cy="35" r="24" fill="url(#vaPiq)" ${VS}/><path d="M14 28q6 4 8 12M50 26q-8 2-12 10M30 58q-1-8-6-12M46 52q-4-6-10-6M12 42q6 2 8 8" fill="none" stroke="#c99462" stroke-width="2.6" stroke-linecap="round"/><circle cx="25" cy="25" r="3.5" fill="${VK}"/><circle cx="36" cy="23" r="3.5" fill="${VK}"/><circle cx="32" cy="32" r="3.5" fill="${VK}"/>`,
meule:`<path d="M5 30v16c0 6 12 12 27 12s27-6 27-12V30z" fill="#d99a4a" ${VS}/><ellipse cx="32" cy="30" rx="27" ry="13" fill="#ffd98a" ${VS}/><ellipse cx="32" cy="29" rx="18" ry="8" fill="none" stroke="#e0ab52" stroke-width="2.6"/><path d="M12 45q20 11 40 0" fill="none" stroke="#a8692a" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 6"/>`,
melon:`<path d="M32 13c-1-4 1-7 4-9" fill="none" stroke="#6f9a3a" stroke-width="6" stroke-linecap="round"/><circle cx="32" cy="36" r="23" fill="url(#vaMelon)" ${VS}/><path d="M32 13v46M19 17c-8 12-8 26 0 38M45 17c8 12 8 26 0 38" fill="none" stroke="#6b9c4d" stroke-width="3.5" stroke-linecap="round"/><path d="M14 32c1-5 3-8 6-10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`});
const vclient=k=>`<svg viewBox="0 -40 240 326" aria-hidden="true">${VCL[k]()}</svg>`;
/* un produit seul, pour les bulles, les tickets et la caisse */
const VPI=(k,sz=40)=>`<svg class="vpi" width="${sz}" height="${sz}" viewBox="-2 -2 68 68" aria-hidden="true">${VP[k]}</svg>`;
/* balance électronique : les produits s'empilent sur le plateau */
function vbalance(k,n,kg){const it=[];let r=0,c=0;for(let i=0;i<n;i++){const w=6-r%2;it.push([36+(r%2?14:0)+c*30,112-r*25]);if(++c>=w){c=0;r++;}}
 return `<svg viewBox="0 0 230 300" aria-hidden="true"><g transform="translate(0 104)">${it.reverse().map(([x,y])=>vp(k,x,y-8,.55)).join('')}<ellipse cx="115" cy="190" rx="100" ry="8" fill="${VK}" opacity=".2"/><rect x="98" y="122" width="34" height="18" fill="#8d97aa" ${VS}/><path d="M14 112h202c4 0 6 4 4 7l-6 8H16l-6-8c-2-3 0-7 4-7z" fill="#dfe6f2" ${VS}/><path d="M34 138h162l14 44c1 5-2 8-6 8H26c-4 0-7-3-6-8z" fill="#5d6b86" ${VS}/><rect x="50" y="146" width="130" height="34" rx="7" fill="#1a1d2a" ${VS}/><text x="115" y="172" text-anchor="middle" font-size="26" font-weight="900" fill="#7dffa0" font-family="inherit">${kg} kg</text></g></svg>`;}
const vpanier=(k,n)=>`<svg viewBox="0 0 240 200" aria-hidden="true">${panier([[70,60,-10],[120,54,6],[168,62,12],[94,78,-4],[146,78,8]].slice(0,n).map(([x,y,r])=>vp(k,x,y,1.05,r)).join(''))}</svg>`;
/* vieille caisse enregistreuse */
const vregistre=`<svg viewBox="0 0 220 210" aria-hidden="true"><ellipse cx="110" cy="202" rx="102" ry="7" fill="${VK}" opacity=".2"/><rect x="58" y="6" width="104" height="44" rx="9" fill="#fff6df" ${VS}/><text x="110" y="37" text-anchor="middle" font-size="27" font-weight="900" fill="${VK}" font-family="inherit">€</text><rect x="100" y="50" width="20" height="16" fill="#c08a30" ${VS}/><path d="M42 64h136l18 82H24z" fill="#e8584f" ${VS}/><g ${VS}>${[0,1,2].map(r=>[0,1,2,3].map(c=>`<circle cx="${62+c*32}" cy="${84+r*22}" r="8" fill="${['#fff','#ffd25a','#8fd3ff'][r]}"/>`).join('')).join('')}</g><rect x="12" y="146" width="196" height="52" rx="8" fill="#c23f3a" ${VS}/><rect x="86" y="163" width="48" height="13" rx="6" fill="#ffd25a" ${VS}/></svg>`;

/* ===== MARCHÉ ===== */
const CLIENTS=[['marguerite','Marguerite'],['minou','Minou'],['cocotte','Cocotte'],['pompon','Pompon'],['rosette','Rosette'],['mamie','Mamie Jo'],['piquant','Piquant'],['martin','Martin']].map(([k,n])=>({k,n}));
const MG_N=[{k:'pomme',n:'pomme'},{k:'carotte',n:'carotte'},{k:'tomate',n:'tomate'},{k:'pain',n:'baguette'},{k:'fraise',n:'fraise'},{k:'miel',n:'pot de miel'}];
const MG_R=[{k:'pomme',n:'pommes',pk:200,u:200},{k:'tomate',n:'tomates',pk:300,u:100},{k:'carotte',n:'carottes',pk:150,u:100},{k:'cerise',n:'cerises',pk:800,u:100,hand:1}];
const MG_X=[{k:'miel',n:'un pot de miel',p:600},{k:'pain',n:'une baguette',p:110},{k:'comte',n:'un morceau de comté',p:350},{k:'oeufs',n:'6 œufs',p:240}];
const NUMW=['zéro','une','deux','trois','quatre','cinq','six'];
const NUMM=n=>n===1?'un':NUMW[n];
const numG=(n,g)=>g.k==='miel'?NUMM(n):NUMW[n];/* « un pot de miel » mais « une pomme » */
const plur=(n,w)=>n>1?(w==='pot de miel'?'pots de miel':w+'s'):w;
VFN.marche_vendre=function(){
  const A=isA(),M={};VIL.m=M;
  const newClient=()=>{const v=V_();Object.assign(M,{cl:CLIENTS[Math.floor(Math.random()*CLIENTS.length)],step:'pick',basket:[],kp:{v:''},chg:[],tries:0});
    if(A){const pool=MG_N.filter(g=>g.k!=='miel'||v.honey>0);M.g=pool[Math.floor(Math.random()*pool.length)];M.q=1+Math.floor(Math.random()*(v.served>=5?5:3));if(M.g.k==='miel')M.q=Math.min(M.q,v.honey);}
    else{M.g=MG_R[Math.floor(Math.random()*MG_R.length)];M.kg=Math.round((M.g.hand?2+Math.floor(Math.random()*4):M.g.u===200?3+Math.floor(Math.random()*7):5+Math.floor(Math.random()*11))*M.g.u)/1000;
      M.x=Math.random()<.6?MG_X.filter(x=>x.k!=='miel'||v.honey>0)[Math.floor(Math.random()*(v.honey>0?4:3))]:null;
      M.total=Math.round(M.kg*M.g.pk)+(M.x?M.x.p:0);const bills=[500,1000,2000].filter(b=>b>=M.total);M.paid=bills[Math.random()<.4&&bills.length>1?1:0]||2000;}
    draw();
    const msg=A?`Bonjour ! Je voudrais ${M.g.k==='miel'?NUMM(M.q):NUMW[M.q]} ${plur(M.q,M.g.n)}, s'il te plaît.`:`Bonjour ! Je voudrais ${String(M.kg).replace('.',',')} kg de ${M.g.n}${M.x?' et '+M.x.n:''}, s'il vous plaît.`;
    M.msg=msg;say(msg,A?undefined:false);};
  const order=()=>A?`<div class="vord"><b>${numG(M.q,M.g)}</b>${Array(M.q).fill(VPI(M.g.k,46)).join('')}</div>`:`<div class="vord r"><span>${VPI(M.g.k,38)} ${String(M.kg).replace('.',',')} kg de ${M.g.n}</span>${M.x?`<span>${VPI(M.x.k,38)} ${M.x.n}</span>`:''}</div>`;
  const stall=()=>{const list=A?MG_N.filter(g=>g.k!=='miel'||V_().honey>0):MG_R;
    return `<div class="vstall">${list.map(g=>`<button class="vcrate" data-g="${g.k}">${cagette(g.k,A?'1 €':euroS(g.pk)+'/kg')}${g.k==='miel'?`<em>× ${V_().honey}</em>`:''}</button>`).join('')}</div>`;};
  const kgTxt=()=>(M.basket.length*(M.g.u||0)/1000).toFixed(1).replace('.',',');
  const right=()=>{
    if(A&&M.step==='pay'){const ch=shuf([M.q,M.q+1,Math.max(1,M.q-1)===M.q?M.q+2:Math.max(1,M.q-1)]);M.ch=M.ch||ch;
      return `<div class="vq">Ça coûte combien de pièces ?</div><div class="vchoices">${M.ch.map(n=>`<button class="vcho" data-n="${n}">${Array(n).fill(coinHTML(100)).join('')}</button>`).join('')}</div>`;}
    if(!A&&M.step==='price')return `<div class="vq">Le ticket</div><div class="vticket">${VPI(M.g.k,26)} ${String(M.kg).replace('.',',')} kg × ${euro(M.g.pk)} le kg${M.x?`<br>${VPI(M.x.k,26)} ${M.x.n} : ${euro(M.x.p)}`:''}<br><b>Total = ?</b></div>${keypad('mkp')}`;
    if(!A&&M.step==='change'){const s=M.chg.reduce((a,b)=>a+b,0);
      return `<div class="vq">${M.cl.n} paie avec ${coinHTML(M.paid,1)} · total ${euro(M.total)}</div><div class="vq">Rends la monnaie : <b>${euro(s)}</b></div><div class="vgive">${M.chg.map((c,i)=>`<span data-ri="${i}">${coinHTML(c)}</span>`).join('')||'<i>touche les pièces</i>'}</div>
        <div class="vcash">${EURO.filter(([c])=>c<M.paid).map(([c])=>`<button class="vcbtn" data-c="${c}">${coinHTML(c)}</button>`).join('')}</div><div class="frow"><button class="btn b-grey" data-a="clr">Effacer</button><button class="btn b-orange" data-a="give">Rendre ✔</button></div>`;}
    return `<div class="vq">${A?'Touche la bonne cagette !':'Pèse '+String(M.kg).replace('.',',')+' kg de '+M.g.n+' : touche la cagette pour en mettre sur la balance, touche la balance pour en enlever.'}</div>`;};
  const draw=()=>{const pick=M.step==='pick';vW().innerHTML=`${vfond(424)}<div class="vcle">${vclient(M.cl.k)}</div><div class="vcln">${M.cl.n}</div><div class="vbub">${order()}</div>
    <div class="vmid" data-sc="1">${A?vpanier(M.g.k,M.basket.length):vbalance(M.g.k,M.basket.length,kgTxt())}</div>${stall()}<div class="vright ${pick?'':'vfull'}" id="mR">${right()}</div><div class="vserv">${IC('basket')} ${V_().served}</div>`;
    if(A&&pick)vNudge(`[data-g="${M.g.k}"]`);};
  const success=()=>{const v=V_();v.served++;saveDB();sfx.fanfare();{const c=vW().querySelector('.vcle');if(c)c.classList.add('vjoy');}burst(vW().querySelector('.vcle'),['❤️','⭐','✨'],8,120);
    award('m_client');if(v.served>=10)award('m_10');if(M.g.k==='miel'||(M.x&&M.x.k==='miel')){v.honey=Math.max(0,v.honey-(A?M.q:1));award('m_miel');}
    let st=vStar('vendre');if(v.served%5===0){addStar();st=true;}saveDB();
    say(T('Merci ! Au revoir !'+(st?' Une étoile !':''),`Merci, au revoir !${st?' +1 étoile.':''}`),T(undefined,'Merci !'));
    vLater(newClient,2600);};
  const checkWeight=()=>{const w=M.basket.length*M.g.u;if(Math.round(w)===Math.round(M.kg*1000)){M.step='price';sfx.ding();vLater(()=>{draw();say(`${String(M.kg).replace('.',',')} kg, c'est pesé ! Calcule le prix.`,false);},500);}
    else if(w>M.kg*1000)say('Trop lourd ! Touche la balance pour en enlever.',false);};
  V.tap=e=>{
    const cr=e.target.closest('[data-g]');
    if(M.step==='pick'&&cr){const k=cr.dataset.g;
      if(k!==M.g.k){sfx.whine();say(A?`Non, des ${plur(2,M.g.n)} !`:`On t'a demandé des ${M.g.n}.`,A?undefined:false);return;}
      if(A){if(M.basket.length>=M.q){say(`Juste ${numG(M.q,M.g)} !`);return;}M.basket.push(1);sfx.pop();draw();say(String(M.basket.length));
        if(M.basket.length===M.q){M.step='pay';M.ch=null;vLater(()=>{draw();say(`Bravo ! ${numG(M.q,M.g).replace(/^./,x=>x.toUpperCase())} ${plur(M.q,M.g.n)}. ${numG(1,M.g).replace(/^u/,'U')} ${M.g.n} coûte une pièce : ça fait combien de pièces ?`);},700);}return;}
      if(M.basket.length>=22){sfx.whine();say('Le plateau est plein ! Touche la balance pour en enlever.',false);return;}M.basket.push(1);sfx.pop();draw();checkWeight();return;}
    if(M.step==='pick'&&e.target.closest('[data-sc]')&&M.basket.length){M.basket.pop();sfx.click();draw();if(!A)checkWeight();return;}
    if(A&&M.step==='pay'){const b=e.target.closest('[data-n]');if(!b)return;const n=+b.dataset.n;
      if(n!==M.q){sfx.whine();say(M.q===1?`Il y a ${numG(1,M.g)} ${M.g.n} : il faut une pièce !`:`Compte les ${plur(2,M.g.n)} : ${NUMW[M.q]}. Il faut ${NUMW[M.q]} pièces !`);return;}
      M.step='done';sfx.ding();let i=0;const cnt=()=>{if(i>=M.q){success();return;}i++;tone(900+i*60,0,.12,'sine',.2);say(NUMW[i].replace('une','un'));vLater(cnt,650);};cnt();return;}
    if(!A&&M.step==='price'){const r=kpTap(e,M.kp,'mkp','€');if(r!=='ok')return;const val=Math.round(kpVal(M.kp)*100);
      if(val===M.total){M.step='change';M.tries=0;sfx.ding();draw();say(`${euro(M.total)}, exact ! ${M.cl.n} te donne ${euroS(M.paid)}.`,false);return;}
      M.tries++;sfx.whine();M.kp.v='';$('mkpD').textContent=' ';
      say(M.tries>1?`Aide : ${String(M.kg).replace('.',',')} × ${euro(M.g.pk)} = ${euro(Math.round(M.kg*M.g.pk))}${M.x?', plus '+euro(M.x.p):''}.`:'Pas tout à fait. Recompte !',false);return;}
    if(!A&&M.step==='change'){const c=e.target.closest('[data-c]');if(c){M.chg.push(+c.dataset.c);M.chg.sort((a,b)=>b-a);sfx.pop();$('mR').innerHTML=right();return;}
      const ri=e.target.closest('[data-ri]');if(ri){M.chg.splice(+ri.dataset.ri,1);sfx.click();$('mR').innerHTML=right();return;}
      const a=e.target.closest('[data-a]');if(!a)return;if(a.dataset.a==='clr'){M.chg=[];$('mR').innerHTML=right();return;}
      const s=M.chg.reduce((x,y)=>x+y,0),need=M.paid-M.total;
      if(s===need){M.step='done';if(!M.tries){V_().perfect++;if(V_().perfect>=3)award('m_monnaie');}say(`Parfait : ${euroS(M.paid)} − ${euro(M.total)} = ${euro(need)}.`,false);success();return;}
      M.tries++;sfx.whine();say(s>need?`Trop ! Tu rends ${euro(s)}, il faut ${M.tries>1?euro(need):'moins'}.`:`Pas assez : tu rends ${euro(s)}. ${M.tries>1?'Il faut '+euro(need)+'.':'Compte à partir du total jusqu\'à '+euroS(M.paid)+'.'}`,false);}
  };
  newClient();
};
/* la balance à plateaux (Roberval) */
const BAL_OBJ=[{k:'pasteque',n:'la pastèque'},{k:'potiron',n:'le potiron'},{k:'ananas',n:'l\'ananas'},{k:'coco',n:'la noix de coco'},{k:'meule',n:'la meule'},{k:'melon',n:'le melon'}];
const vcube=(x,y,s)=>`<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s*.2}" fill="url(#vaCar)" stroke="${VK}" stroke-width="3"/><path d="M${x+s*.2} ${y+s*.42}q0-${s*.22} ${s*.24}-${s*.22}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
const MASSES=[1000,500,200,200,100,50];
VFN.marche_balance=function(){
  const A=isA(),B={round:0};VIL.b=B;
  const next=()=>{B.o=BAL_OBJ[Math.floor(Math.random()*BAL_OBJ.length)];B.right=[];B.kp={v:''};B.step='bal';B.tries=0;
    B.m=A?2+Math.floor(Math.random()*4):50*(3+Math.floor(Math.random()*38));draw();
    say(T(`Mets des cubes jusqu'à ce que la balance soit droite !`,`Combien pèse ${B.o.n} ? Pose des masses sur le plateau de droite jusqu'à l'équilibre.`));};
  const sum=()=>A?B.right.length:B.right.reduce((a,i)=>a+MASSES[i],0);
  const draw=()=>{const d=B.m-sum(),k=A?1/3:1/600,ang=Math.max(-14,Math.min(14,d*k*14)),dy=Math.sin(ang*Math.PI/180)*220;
    const avail=A?'':MASSES.map((m,i)=>B.right.includes(i)?'':`<button class="vmass" data-m="${i}"><span style="--w:${30+Math.sqrt(m)*1.5}px">${m>=1000?m/1000+' kg':m+' g'}</span></button>`).join('');
    const os=A?1.05+B.m*.14:1.7;
    vW().innerHTML=`${vfond(516)}<div class="vbal"><svg viewBox="0 0 760 622" class="vbalsvg"><g transform="translate(0 48)"><ellipse cx="380" cy="478" rx="150" ry="10" fill="${VK}" opacity=".2"/><path d="M362 160h36l10 288h-56z" fill="url(#vaBois)" ${VS}/><path d="M276 472c0-18 14-28 34-28h140c20 0 34 10 34 28z" fill="#a8693a" ${VS}/>
      <g style="transform:rotate(${-ang}deg);transform-origin:380px 150px;transition:transform .6s"><path d="M122 150q0-9 9-9h498q9 0 9 9t-9 9H131q-9 0-9-9z" fill="url(#vaLaiton)" ${VS}/><path d="M371 141l9-44 9 44z" fill="#e8584f" ${VS}/></g><circle cx="380" cy="150" r="15" fill="url(#vaLaiton)" ${VS}/><circle cx="380" cy="150" r="5" fill="${VK}"/>
      <g style="transform:translateY(${dy}px);transition:transform .6s"><path d="M68 260L130 160L192 260" fill="none" stroke="${VK}" stroke-width="3" stroke-linejoin="round"/><path d="M38 260h184q-10 32-92 32t-92-32z" fill="url(#vaPlat)" ${VS}/>${vp(B.o.k,130,262-30*os,os)}</g>
      <g style="transform:translateY(${-dy}px);transition:transform .6s" data-rp="1"><path d="M568 260L630 160L692 260" fill="none" stroke="${VK}" stroke-width="3" stroke-linejoin="round"/><path d="M538 260h184q-10 32-92 32t-92-32z" fill="url(#vaPlat)" ${VS}/>
      ${A?B.right.map((_,i)=>{const x=558+(i%4)*37,y=225-Math.floor(i/4)*37;return `<g data-rm="${i}">${vcube(x,y,34)}</g>`;}).join('')
        :B.right.map((mi,j)=>{const m=MASSES[mi],w=Math.min(50,26+Math.sqrt(m)*.9),h=w*.8,x=580+(j%3)*52,y=259-Math.floor(j/3)*52;return `<g data-rm="${j}"><rect x="${x-26}" y="${y-50}" width="52" height="50" fill="#000" opacity="0"/><rect x="${x-6}" y="${y-h-9}" width="12" height="11" rx="4" fill="url(#vaLaiton)" stroke="${VK}" stroke-width="2.5"/><rect x="${x-w/2}" y="${y-h}" width="${w}" height="${h}" rx="6" fill="url(#vaLaiton)" stroke="${VK}" stroke-width="2.5"/><text x="${x}" y="${y-h/2+5}" text-anchor="middle" font-size="14" font-weight="900" fill="${VK}">${m>=1000?'1 kg':m}</text></g>`;}).join('')}</g></g>
      <rect x="200" y="104" width="360" height="46" rx="23" fill="#fff" ${VS}/><text x="380" y="135" text-anchor="middle" font-size="24" font-weight="900" fill="${d===0?'#2b8c6f':VK}">${d===0?'Équilibre !':d>0?(A?'Plus de cubes !':'Le côté gauche est plus lourd'):(A?'Trop de cubes !':'Le côté droit est plus lourd')}</text></svg>
      <div class="vbalR">${A?`<button class="vcubebtn cnudge" data-add="1"><svg width="58" height="58" viewBox="0 0 58 58" aria-hidden="true">${vcube(4,6,48)}</svg> + 1</button><div class="vq big">${B.right.length} cube${B.right.length>1?'s':''}</div><div class="vq small">Touche un cube sur la balance pour l'enlever.</div>`
        :B.step==='bal'?`<div class="vq">Masses</div><div class="vmasses">${avail}</div><div class="vq small">Touche une masse sur le plateau pour la reprendre.</div>`
        :`<div class="vq">Combien pèse ${B.o.n} ?</div>${keypad('bkp')}<div class="vq small">en grammes</div>`}</div></div>`;};
  V.tap=e=>{
    if(B.step==='done')return;
    if(A){if(e.target.closest('[data-add]')){if(B.right.length>=12)return;B.right.push(1);sfx.pop();draw();check();return;}
      const r=e.target.closest('[data-rm]');if(r){B.right.splice(+r.dataset.rm,1);sfx.click();draw();check();}return;}
    if(B.step==='bal'){const m=e.target.closest('[data-m]');if(m){B.right.push(+m.dataset.m);sfx.pop();draw();check();return;}
      const r=e.target.closest('[data-rm]');if(r){B.right.splice(+r.dataset.rm,1);sfx.click();draw();check();}return;}
    if(B.step==='ask'){const r=kpTap(e,B.kp,'bkp','g');if(r!=='ok')return;const g=Math.round(kpVal(B.kp));
      if(g===B.m){B.step='done';sfx.ding();B.round++;say(`Oui : ${B.m} g, c'est ${String(B.m/1000).replace('.',',')} kg. 1 kg = 1 000 g.`,false);roundDone();}
      else{sfx.whine();B.kp.v='';$('bkpD').textContent=' ';say('Additionne les masses posées : '+B.right.map(i=>MASSES[i]).join(' + ')+' = ?',false);}}
  };
  const check=()=>{if(sum()!==B.m)return;sfx.ding();
    if(A){B.step='done';B.round++;say(`La balance est droite ! ${B.o.n.charAt(0).toUpperCase()+B.o.n.slice(1)} pèse autant que ${NUMW[B.m].replace('une','un')} cubes.`);roundDone();}
    else{B.step='ask';vLater(draw,700);say('Équilibre ! Les deux plateaux pèsent pareil.',false);}};
  const roundDone=()=>{if(B.round>=4){award('m_balance');const st=vStar('balance');sfx.fanfare();burst(vW(),['⚖️','⭐'],8,200);say(T('Bravo, tu sais peser !'+(st?' Une étoile !':''),'Bravo, 4 pesées réussies !'+(st?' +1 étoile.':'')));B.round=0;}vLater(next,2400);};
  next();
};
/* la caisse : compter et calculer */
VFN.marche_caisse=function(){
  const A=isA(),C={i:0,ok:0,kp:{v:''},tries:0};VIL.c=C;
  const fr=['pomme','carotte','fraise','oeuf','tomate'],rep=(k,n,c='')=>`<span class="vgrp ${c}">${VPI(k,68).repeat(n)}</span>`;
  const gen=()=>{C.tries=0;C.lock=0;C.kp={v:''};
    if(A){const e=fr[Math.floor(Math.random()*fr.length)],t=Math.random();
      if(t<.45){const a=1+Math.floor(Math.random()*3),b=1+Math.floor(Math.random()*2);C.q={pic:`${rep(e,a)}<b>+</b>${rep(e,b)}`,txt:`${NUMM(a).replace(/^./,x=>x.toUpperCase())} et encore ${NUMM(b)}, ça fait combien ?`,ans:a+b};}
      else if(t<.75){const a=3+Math.floor(Math.random()*3),b=1+Math.floor(Math.random()*2);C.q={wj:1,pic:`${rep(e,a-b)}${rep(e,b,'pris')}`,txt:`J'en avais ${NUMM(a)}, Wanji en a pris ${NUMM(b)}. Combien il en reste ?`,ans:a-b};}
      else{const a=1+Math.floor(Math.random()*5);C.q={pic:Array(a).fill(coinHTML(100,1)).join(''),txt:'Combien de pièces ?',ans:a};}
      const o=new Set([C.q.ans]);while(o.size<3){const n=C.q.ans+[-2,-1,1,2][Math.floor(Math.random()*4)];if(n>=0&&n<=6)o.add(n);}C.q.ch=shuf([...o]);}
    else{const t=Math.floor(Math.random()*6),r=n=>Math.floor(Math.random()*n);let q;
      if(t===0){const n=2+r(4),p=[150,250,350,600][r(4)];q={txt:`${n} pots de confiture à ${euro(p)} : combien ?`,ans:n*p/100,u:'€'};}
      else if(t===1){const a=110+r(30)*10,b=90+r(30)*10;q={txt:`${euro(a)} + ${euro(b)} = ?`,ans:(a+b)/100,u:'€'};}
      else if(t===2){const p=310+r(150)*10,b=p<1000?1000:2000;q={txt:`Un client paie ${euroS(b)} pour ${euro(p)}. Combien lui rends-tu ?`,ans:(b-p)/100,u:'€'};}
      else if(t===3){const k=[4,6,8,10,12][r(5)],g=[500,250,100][r(3)];q={txt:`Les cerises coûtent ${k} € le kilo. Combien pour ${g} g ?`,ans:k*g/1000,u:'€'};}
      else if(t===4){const kg=[1.25,0.75,2.5,0.3,1.8][r(5)];q={txt:`${String(kg).replace('.',',')} kg, ça fait combien de grammes ?`,ans:kg*1000,u:'g'};}
      else{const n=[3,4,5][r(3)],tot=n*[120,150,200][r(3)];q={txt:`${n} baguettes coûtent ${euro(tot)}. Combien coûte une baguette ?`,ans:tot/n/100,u:'€'};}
      C.q=q;}
    draw();say(C.q.txt,A?undefined:false);};
  const draw=()=>{vW().innerHTML=`${vfond(A?440:436)}${A?`<div class="vreg">${vregistre}</div>`:`<div class="vdeco">${cagette('pomme','2 €/kg')}${cagette('carotte','1,50 €/kg')}${cagette('cerise','8 €/kg')}</div>`}<div class="vwj ${C.q.wj?'vol':''}">${wanjiSVG()}</div>
    <div class="vcq ${A?'':'raf'}">${A?`<div class="vpic">${C.q.pic}</div>`:`<div class="vnum">${C.i+1}/10</div>`}<div class="vq big">${C.q.txt}</div></div>
    ${A?`<div class="vchoices row">${C.q.ch.map(n=>`<button class="vcho num" data-n="${n}"><b>${n}</b><small>${'●'.repeat(n)||'&nbsp;'}</small></button>`).join('')}</div>`:`<div class="vkcard">${keypad('ckp')}</div>`}${C.ok?`<div class="vscore">${IC('star').repeat(C.ok)}</div>`:''}`;};
  const nextRaf=(ms=1500)=>{C.lock=1;C.i++;
    if(C.i>=10){const good=C.ok;C.i=0;C.ok=0;if(good>=8){award('m_calcul');award('m_compte');const st=vStar('caisse');sfx.fanfare();say(`${good}/10 : ${G('champion','championne')} du calcul !${st?' +1 étoile.':''}`,false);}else say(`${good}/10. Il en faut 8 pour l'autocollant, on recommence !`,false);vLater(gen,2600);}else vLater(gen,ms);};
  V.tap=e=>{
    if(C.lock)return;
    if(A){const b=e.target.closest('[data-n]');if(!b)return;if(+b.dataset.n===C.q.ans){C.lock=1;sfx.ding();C.ok++;say(['Bravo !','Oui !','Super !'][C.ok%3]+' '+NUMW[C.q.ans].replace('une','un')+' !');
        if(C.ok>=6){award('m_compte');const st=vStar('caisse');sfx.fanfare();say(`Tu sais compter comme ${G('un vrai marchand','une vraie marchande')} !`+(st?' Une étoile !':''));C.ok=0;}vLater(gen,1800);}
      else{sfx.whine();say('Compte encore avec ton doigt !');}return;}
    const r=kpTap(e,C.kp,'ckp',C.q.u);if(r!=='ok')return;const v=kpVal(C.kp);
    if(Math.abs(v-C.q.ans)<0.001){sfx.ding();C.ok++;say('Juste ! '+String(+C.q.ans.toFixed(2)).replace('.',',')+' '+C.q.u,false);nextRaf(1500);}
    else{C.tries++;sfx.whine();C.kp.v='';$('ckpD').textContent=' ';if(C.tries>=2){say('C\'était '+String(+C.q.ans.toFixed(2)).replace('.',',')+' '+C.q.u+'.',false);nextRaf(2600);}else say('Pas tout à fait, réessaie.',false);}
  };
  gen();
};
/* ===== RUCHER (v66) ===== */
/* fleurs que les abeilles aiment vraiment (le coquelicot n'a pas de nectar, la tulipe presque pas) */
const FLW=[{k:'pommier',fruit:'pomme'},{k:'trefle'},{k:'lavande'},{k:'tournesol'},{k:'bleuet'},{k:'fraisier',fruit:'fraise'}];
const vtige=(x,y,h,b=0)=>`<path d="M${x} ${y}q${b} ${h/2} 0 ${h}" fill="none" stroke="${VK}" stroke-width="8" stroke-linecap="round"/><path d="M${x} ${y}q${b} ${h/2} 0 ${h}" fill="none" stroke="#5cab45" stroke-width="4" stroke-linecap="round"/>`;
const vfeuille=(x,y,r,s=1,c='#6cc04a')=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0c6-12 22-14 30-8-6 12-20 16-30 8z" fill="${c}" ${VS}/>`;
const vpetales=(x,y,n,rx,ry,c,co,rc,d=0)=>`<g transform="translate(${x} ${y})">${Array.from({length:n},(_,i)=>`<ellipse cy="${-ry*.95}" rx="${rx}" ry="${ry}" transform="rotate(${d+i*360/n})" fill="${c}" stroke="${VK}" stroke-width="2.4"/>`).join('')}<circle r="${rc}" fill="${co}" stroke="${VK}" stroke-width="2.4"/></g>`;
/* une plante, boîte 110 x 130, posée au sol en y = 122 */
const VFL={
pommier:f=>`<path d="M49 122c2-16 2-28-1-40h16c-3 12-3 24-1 40z" fill="#a8703f" ${VS}/><path d="M56 6c-16 0-24 10-26 18-14 2-22 14-18 28 2 16 18 24 30 20 10 6 22 6 30 0 14 4 28-6 28-22 2-14-8-24-20-26-4-10-12-18-24-18z" fill="${f?'#6cc04a':'#8bcf6a'}" ${VS}/>${f?[[32,44],[56,28],[80,44],[56,60]].map(([x,y])=>vp('pomme',x,y,.36)).join(''):[[30,40],[52,24],[78,32],[42,60],[64,48],[88,54]].map(([x,y],i)=>vpetales(x,y,5,4.6,6,i%2?'#ffd3e0':'#fff','#ffd25a',3.2,i*20)).join('')}`,
trefle:()=>`${vtige(34,56,64,6)}${vtige(58,40,80,-4)}${vtige(82,60,60,-6)}${[[20,108],[48,112],[76,110],[98,106]].map(([x,y])=>`<g transform="translate(${x} ${y})" fill="#5cab45" stroke="${VK}" stroke-width="2.4"><circle cx="-7" r="8"/><circle cx="7" r="8"/><circle cy="-9" r="8"/></g>`).join('')}${[[34,46],[58,28],[82,50]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="16" fill="url(#vaTrefle)" ${VS}/><path d="M${x-8} ${y-4}l-3-6M${x} ${y-6}v-6M${x+8} ${y-4}l3-6M${x-7} ${y+7}l-4 4M${x+7} ${y+7}l4 4M${x} ${y+4}v6" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>`).join('')}`,
lavande:()=>[[22,36,8],[40,20,5],[58,10,0],[76,22,-5],[94,38,-8]].map(([x,y,b])=>`${vtige(56+(x-56)*.7,y+44,122-y-44,b)}${[0,1,2,3].map(i=>`<ellipse cx="${x+(56-x)*i*.05}" cy="${y+44-i*12}" rx="${10-i*1.6}" ry="8" fill="${i%2?'#b18cf0':'#9168dc'}" stroke="${VK}" stroke-width="2.4"/>`).join('')}`).join('')+vfeuille(50,118,200,.8)+vfeuille(62,118,-10,.8),
tournesol:()=>`${vtige(56,56,66,4)}${vfeuille(57,98,-20,1.05)}${vfeuille(56,108,195,1.05)}${vpetales(56,40,12,7,15,'#ffd038','#8a5630',16)}<g fill="#5b3820"><circle cx="50" cy="35" r="2"/><circle cx="60" cy="34" r="2"/><circle cx="56" cy="42" r="2"/><circle cx="48" cy="44" r="2"/><circle cx="64" cy="44" r="2"/></g>`,
bleuet:()=>`${vtige(32,58,64,6)}${vtige(58,36,86,0)}${vtige(84,60,62,-6)}${vfeuille(58,100,-30,.8)}${vfeuille(56,108,205,.8)}${[[32,48],[58,26],[84,50]].map(([x,y],i)=>vpetales(x,y,8,5,10,'#4c8dff','#6a4fd0',6,i*15)).join('')}`,
fraisier:f=>`${vtige(56,80,42,0)}${vtige(30,84,38,8)}${vtige(84,84,38,-8)}${[[56,112,0],[26,106,-20],[86,106,20],[40,92,-10],[72,92,10]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})" fill="#5cab45" ${VS}><ellipse cx="-12" cy="0" rx="13" ry="10"/><ellipse cx="12" cy="0" rx="13" ry="10"/><ellipse cy="-9" rx="11" ry="13"/></g>`).join('')}${f?[[30,72],[58,58],[84,74]].map(([x,y],i)=>vp('fraise',x,y,.52,i*8-8)).join(''):[[30,68],[58,54],[84,70]].map(([x,y],i)=>vpetales(x,y,5,8,9,'#fff','#ffc21a',6,i*20)).join('')}`};
const vfleur=(k,f)=>`<svg viewBox="0 0 110 130" aria-hidden="true"><ellipse cx="56" cy="122" rx="40" ry="6" fill="${VK}" opacity=".18"/>${VFL[k](f)}</svg>`;
const vgoutte=`<svg class="vnec" viewBox="0 0 30 36" aria-hidden="true"><path d="M15 3c6 9 11 14 11 20a11 11 0 0 1-22 0c0-6 5-11 11-20z" fill="url(#vaMiel)" ${VS}/><path d="M9 22c0-3 1-5 3-7" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>`;
const vpoison=`<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M27 6q3-4 6 0l23 42q2 6-4 6H8q-6 0-4-6z" fill="#ffd25a" ${VS}/><path d="M30 22v14" stroke="${VK}" stroke-width="6" stroke-linecap="round"/><circle cx="30" cy="45" r="3.6" fill="${VK}"/></svg>`;
/* abeille : q = reine (longue, point bleu), d = faux-bourdon (gros yeux) */
function beeSVG(sc=1,q,d){const L=q?25:d?20:17,hx=q?21:d?18:14;return `<svg viewBox="-30 -24 60 48" width="${60*sc}" height="${48*sc}" aria-hidden="true"><g fill="#eaf7ff" fill-opacity=".92" stroke="${VK}" stroke-width="1.8"><ellipse cx="-7" cy="-12" rx="8" ry="11" transform="rotate(-28 -7 -12)"/><ellipse cx="4" cy="-13" rx="8" ry="11" transform="rotate(12 4 -13)"/></g>
 ${d?'':`<path d="M${-L-4} 3l6-3v6z" fill="${VK}"/>`}<ellipse cx="${q?-3:-1}" cy="3" rx="${L-2}" ry="${q?11:d?14:12}" fill="url(#vaMiel)" stroke="${VK}" stroke-width="2.2"/><path d="${q?'M-17-3q-3 6 0 12M-8-7q-4 10 0 20M2-7q-4 10 0 20':'M-10-6q-4 9 0 18M-1-8q-4 11 0 22'}" fill="none" stroke="#4a3328" stroke-width="5" stroke-linecap="round"/>
 <circle cx="${hx}" cy="1" r="${d?9:8.5}" fill="#ffd668" stroke="${VK}" stroke-width="2.2"/><path d="M${hx+1}-7q1-7 6-8M${hx+5}-6q3-5 7-5" fill="none" stroke="${VK}" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="${hx+3}" cy="0" rx="${d?4.4:2.6}" ry="${d?5.4:3.4}" fill="${VK}"/><circle cx="${hx+4}" cy="-1.4" r="1.1" fill="#fff"/><path d="M${hx+1} 5q3 2 5 0" fill="none" stroke="${VK}" stroke-width="1.5" stroke-linecap="round"/>${q?'<circle cx="7" cy="-4" r="4.6" fill="#4c8dff" stroke="#fff" stroke-width="1.8"/>':''}</svg>`;}
const HIVE=`<svg viewBox="0 0 150 160" aria-hidden="true"><ellipse cx="75" cy="153" rx="62" ry="6" fill="${VK}" opacity=".2"/><path d="M34 128l-6 24M116 128l6 24" stroke="${VK}" stroke-width="13" stroke-linecap="round"/><path d="M34 128l-6 24M116 128l6 24" stroke="#b97b45" stroke-width="7" stroke-linecap="round"/><rect x="24" y="40" width="102" height="44" rx="5" fill="#ffe3a3" ${VS}/><rect x="20" y="84" width="110" height="46" rx="5" fill="#ffcf6b" ${VS}/><path d="M32 54h40M80 70h34M30 100h30M92 96h28" stroke="#e0a840" stroke-width="3" stroke-linecap="round"/><rect x="62" y="56" width="26" height="8" rx="4" fill="#b97b45" ${VS}/><path d="M50 118h50v12H50z" fill="#4a3328" ${VS}/><rect x="40" y="128" width="70" height="8" rx="3" fill="#b97b45" ${VS}/><path d="M12 40L28 14h94l16 26z" fill="#e8584f" ${VS}/><path d="M34 22h76" stroke="#ff9d92" stroke-width="4" stroke-linecap="round"/></svg>`;
/* la prairie (h = hauteur de l'horizon) */
const vpre=(h=216)=>`<svg class="vfond" viewBox="0 0 1140 622" preserveAspectRatio="none" aria-hidden="true"><rect width="1140" height="622" fill="url(#vaCiel)"/><circle cx="1036" cy="64" r="66" fill="#ffe27a" opacity=".45"/><circle cx="1036" cy="64" r="42" fill="#ffd25a" stroke="#f2a92a" stroke-width="3"/>
 <g fill="#fff"><ellipse cx="300" cy="74" rx="58" ry="19"/><ellipse cx="326" cy="58" rx="32" ry="22"/><ellipse cx="700" cy="108" rx="46" ry="15"/><ellipse cx="682" cy="96" rx="25" ry="17"/></g>
 <path d="M0 ${h}q200-90 430-34t420-20 290 20V622H0z" fill="#c6e8ab"/>${[[90,h-34,.8],[520,h-30,.7],[836,h-40,.85],[900,h-28,.62]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-7" y="10" width="14" height="50" rx="5" fill="#a8794f"/><circle r="36" cy="-12" fill="#94cf82"/><circle r="24" cx="-24" cy="6" fill="#86c474"/><circle r="24" cx="24" cy="4" fill="#a5d994"/></g>`).join('')}
 <path d="M0 ${h+16}q300-34 600 0t540-6V622H0z" fill="#a6db80"/><path d="M0 ${h+150}q320-40 640 0t500-10V622H0z" fill="#93cf6c"/><g fill="none" stroke="#6fb04b" stroke-width="4" stroke-linecap="round">${[[210,300],[500,290],[640,420],[790,300],[1080,330],[250,440],[540,560],[810,560],[1070,520],[380,570],[60,560],[930,300]].map(([x,y])=>`<path d="M${x} ${y}l-6-13M${x+7} ${y}v-17M${x+14} ${y}l6-13"/>`).join('')}</g></svg>`;
/* la miellerie : murs de planches, étagère, table */
const vmiellerie=(y=500,f=y<500?100:140)=>`<svg class="vfond" viewBox="0 0 1140 622" preserveAspectRatio="none" aria-hidden="true"><rect width="1140" height="622" fill="#ffeccb"/><g stroke="#f0d3a2" stroke-width="4">${Array.from({length:11},(_,i)=>`<path d="M${i*110+20} 0V622"/>`).join('')}</g>
 <g transform="translate(0 ${f-96})"><rect x="40" y="96" width="170" height="150" rx="12" fill="#fff" ${VS}/><rect x="52" y="108" width="146" height="126" rx="6" fill="url(#vaCiel)"/><path d="M52 190q70-34 146-6v50H52z" fill="#a6db80"/><path d="M125 108v126M52 170h146" stroke="#fff" stroke-width="8"/><rect x="52" y="108" width="146" height="126" rx="6" fill="none" ${VS}/></g>
 <g><rect x="920" y="206" width="190" height="14" rx="5" fill="#c98f55" ${VS}/>${[950,1010,1070].map(x=>vp('miel',x+4,176,.92)).join('')}<path d="M940 220v20M1092 220v20" stroke="${VK}" stroke-width="5" stroke-linecap="round"/></g>
 <rect x="-4" y="${y}" width="1148" height="26" fill="#dba468" ${VS}/><rect x="-4" y="${y+26}" width="1148" height="${622-y}" fill="url(#vaCompt)" ${VS}/><rect y="${y+28}" width="1140" height="14" fill="${VK}" opacity=".18"/></svg>`;
const vhexa=(x,y,r)=>Array.from({length:6},(_,i)=>{const a=Math.PI/180*(60*i+30);return `${(x+Math.cos(a)*r).toFixed(1)},${(y+Math.sin(a)*r).toFixed(1)}`;}).join(' ');
/* cadre de ruche 240 x 160 : ok = operculé, brood = couvain, unripe = miel liquide */
function frameSVG(k,w=240){let s='';for(let r=0;r<6;r++)for(let c=0;c<11;c++){const x=30+c*18+(r%2)*9,y=34+r*19,n=(r*7+c*5)%9;if(x>216)continue;
  const f=k==='ok'?(n<3?'#f7dfa2':'#efcd84'):k==='brood'?(n<2?'#fff8ea':'#c98a4a'):(n<3?'#ffd84a':'#ffc21a');
  s+=`<polygon points="${vhexa(x,y,10.6)}" fill="${f}" stroke="${k==='unripe'?'#d98f1c':'#b0793a'}" stroke-width="2"/>`+(k==='brood'&&n<2?`<path d="M${x-4} ${y+2}a4.500 4.500 0 1 1 5 4" fill="none" stroke="#d9c9a8" stroke-width="3" stroke-linecap="round"/>`:k==='unripe'?`<path d="M${x-5} ${y-2}q1-4 5-5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".85"/>`:k==='ok'?`<path d="M${x-4} ${y+3}q4 3 8 0" fill="none" stroke="#cf9f50" stroke-width="1.8" stroke-linecap="round"/>`:'');}
 return `<svg viewBox="0 0 240 160" width="${w}" height="${w*2/3}" aria-hidden="true"><rect x="16" y="18" width="208" height="132" rx="6" fill="#e2ad5c"/>${s}<path d="M4 6h232v16H4z" fill="#c98f55" ${VS}/><path d="M12 22h12v120h192V22h12v134H12z" fill="#c98f55" ${VS}/><path d="M20 13h80M130 13h60" stroke="#eac08a" stroke-width="3" stroke-linecap="round"/></svg>`;}
/* Kicuit s'habille en apiculteur : la tenue se pose sur son dessin */
function kicuitApi(h={}){let s=kicuitSVG0();if(h.voile)s=s.replace(/<g class="kc-toque">[\s\S]*?<\/g>/,'').replace(/<line x1="158"[^>]*>/,'').replace(/<circle class="kc-ant"[^>]*><circle[^>]*>/,'');
 const combi=`<path d="M58 172c-10-2-24 4-30 16l10 14c8-4 14-6 20-6zM142 172c10-2 24 4 30 16l-10 14c-8-4-14-6-20-6z" fill="#fff" ${VS}/><path d="M60 160h80c4 6 6 14 6 24v44c0 6-4 8-9 8h-26l-11-10-11 10H63c-5 0-9-2-9-8v-44c0-10 2-18 6-24z" fill="url(#vaBlanc)" ${VS}/><path d="M100 162v62" stroke="${VK}" stroke-width="2.6"/><path d="M66 196h22v16H66zM112 196h22v16h-22z" fill="#fff" stroke="${VK}" stroke-width="2.4"/><path d="M96 172h8M96 182h8M96 192h8M96 202h8" stroke="#f0981a" stroke-width="3" stroke-linecap="round"/>`;
 const voile=`<path d="M22 62h156l-8 84c-2 14-20 24-70 24s-68-10-70-24z" fill="#fff" fill-opacity=".34" stroke="${VK}" stroke-width="2.6"/><path d="M52 64l6 100M100 64v106M148 64l-6 100M26 98h148M28 132h144" stroke="${VK}" stroke-width="1.2" opacity=".28"/><path d="M58 58c0-34 14-52 42-52s42 18 42 52z" fill="#f6d58c" ${VS}/><path d="M58 44q42 12 84 0l1 14H57z" fill="#e8584f" ${VS}/><ellipse cx="100" cy="62" rx="88" ry="14" fill="#f6d58c" ${VS}/><path d="M26 61q74 15 148 0" fill="none" stroke="#d9a648" stroke-width="3" stroke-linecap="round"/>`;
 const gant=m=>`<g transform="${m?'translate(200 0) scale(-1 1)':''}"><path d="M40 186l-12 14c-6 0-14 4-14 12 0 6 6 8 10 4 0 8 10 12 18 6 6-4 8-14 8-22l8-6z" fill="#ffb45a" ${VS}/><path d="M36 184l22 12-6 9-21-13z" fill="#fff" ${VS}/></g>`;
 return s.replace(/<\/g><\/svg>\s*$/,(h.combi?combi:'')+(h.voile?voile:'')+(h.gants?gant(0)+gant(1):'')+'</g></svg>');}
const VTEN={combi:`<svg width="92" height="92" viewBox="0 0 92 92" aria-hidden="true"><path d="M32 8h28l20 12-8 18-10-5v24l4 29H50l-4-24-4 24H26l4-29V33l-10 5-8-18z" fill="url(#vaBlanc)" ${VS}/><path d="M34 8q12 10 24 0M46 14v44" fill="none" ${VS}/><path d="M52 34h9v9h-9z" fill="#ffd25a" ${VS}/></svg>`,
 voile:`<svg width="92" height="92" viewBox="0 0 92 92" aria-hidden="true"><path d="M12 38h68l-6 40q-28 12-56 0z" fill="#dfe6f2" fill-opacity=".7" ${VS}/><path d="M30 40l4 42M46 40v44M62 40l-4 42M14 54h64M16 68h60" stroke="${VK}" stroke-width="1.4" opacity=".4"/><path d="M26 34c0-16 6-26 20-26s20 10 20 26z" fill="#f6d58c" ${VS}/><path d="M26 28q20 7 40 0l1 7H25z" fill="#e8584f" ${VS}/><ellipse cx="46" cy="37" rx="42" ry="8" fill="#f6d58c" ${VS}/></svg>`,
 gants:`<svg width="92" height="92" viewBox="0 0 92 92" aria-hidden="true">${[0,1].map(m=>`<g transform="${m?'translate(94 4) scale(-1 1)':'translate(-2 0)'}"><path d="M14 58V30c0-7 9-7 9 0V18c0-7 9-7 9 0v-3c0-7 9-7 9 0v18c4-6 11-3 9 3l-8 22z" fill="#ffb45a" ${VS}/><path d="M12 58h33v20H12z" fill="#fff" ${VS}/></g>`).join('')}</svg>`,
 skip:`<svg width="92" height="92" viewBox="0 0 92 92" aria-hidden="true"><circle cx="46" cy="46" r="36" fill="#ffd25a" ${VS}/><path d="M12 36h68l-5 14c-3 9-20 9-24 0l-2-6h-6l-2 6c-4 9-21 9-24 0z" fill="${VK}"/><path d="M34 64q14 9 24-2" fill="none" ${VS}/></svg>`};
const venfumoir=`<svg viewBox="0 0 170 160" aria-hidden="true"><path d="M96 58h52c8 0 12 5 12 12v62c0 7-4 12-12 12H96z" fill="#a8693a" ${VS}/><path d="M108 58v86M122 58v86M136 58v86" stroke="#7b4825" stroke-width="4"/><rect x="26" y="52" width="70" height="96" rx="8" fill="url(#vaPlat)" ${VS}/><path d="M36 64v72" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/><path d="M26 76h70M26 124h70" stroke="${VK}" stroke-width="2.4"/><path d="M28 52c2-20 14-26 26-28l-22-12 10-10 38 20c10 6 14 16 14 30z" fill="url(#vaPlat)" ${VS}/></svg>`;
const vfumee=n=>`<svg viewBox="0 0 260 180" aria-hidden="true"><g fill="#f4f1fa" stroke="#c3bcd6" stroke-width="3">${[[226,140,18],[186,112,28],[140,86,34],[88,72,38],[44,96,30],[110,124,30]].slice(0,Math.max(0,n)*1.5|0).map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g></svg>`;
const vfourche=`<svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true"><path d="M58 62l46 46" stroke="${VK}" stroke-width="22" stroke-linecap="round"/><path d="M58 62l46 46" stroke="#e8584f" stroke-width="15" stroke-linecap="round"/><g stroke="${VK}" stroke-width="7" stroke-linecap="round">${[0,1,2,3,4].map(i=>`<path d="M${30+i*9} ${66-i*9}l-24-24"/>`).join('')}</g><g stroke="#dfe6f2" stroke-width="3.4" stroke-linecap="round">${[0,1,2,3,4].map(i=>`<path d="M${30+i*9} ${66-i*9}l-24-24"/>`).join('')}</g><path d="M24 70L70 24" stroke="${VK}" stroke-width="15" stroke-linecap="round"/><path d="M24 70L70 24" stroke="#b9c3d6" stroke-width="9" stroke-linecap="round"/></svg>`;
/* extracteur vu de dessus : la cage tourne, le miel monte au fond */
const vextracteur=a=>`<svg viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="206" r="186" fill="${VK}" opacity=".2"/><circle cx="200" cy="200" r="184" fill="url(#vaPlat)" ${VS}/><circle cx="200" cy="200" r="162" fill="#8d97aa" ${VS}/><circle cx="200" cy="200" r="158" fill="url(#vaMiel)" class="vfondm" opacity="0"/>
 <g class="vrot" style="transform:rotate(${a}deg);transform-origin:200px 200px"><circle cx="200" cy="200" r="130" fill="none" stroke="${VK}" stroke-width="9"/><circle cx="200" cy="200" r="130" fill="none" stroke="#dfe6f2" stroke-width="4"/>${[0,90,180,270].map(r=>`<g transform="rotate(${r} 200 200)"><path d="M200 200V74" stroke="${VK}" stroke-width="9"/><path d="M200 200V74" stroke="#dfe6f2" stroke-width="4"/><g transform="rotate(45 200 200)"><rect x="142" y="98" width="116" height="24" rx="5" fill="#c98f55" ${VS}/><rect x="152" y="103" width="96" height="14" rx="3" fill="#ffc21a" stroke="${VK}" stroke-width="2"/></g></g>`).join('')}<circle cx="200" cy="200" r="20" fill="url(#vaLaiton)" ${VS}/><path d="M200 200L292 246" stroke="${VK}" stroke-width="20" stroke-linecap="round"/><path d="M200 200L292 246" stroke="#e8584f" stroke-width="13" stroke-linecap="round"/><circle cx="292" cy="246" r="19" fill="#ff9d92" ${VS}/></g></svg>`;
/* pot en verre : le rectangle .vjh monte avec le miel (y de 138 à 34) */
const vjarY=p=>138-Math.max(0,Math.min(1,p))*104;
const vbocal=(i,p)=>`<svg class="vjar" viewBox="0 0 120 150" aria-hidden="true"><clipPath id="vjc${i}"><path d="M22 34h76c8 6 10 14 10 24v66c0 10-5 16-14 16H26c-9 0-14-6-14-16V58c0-10 2-18 10-24z"/></clipPath><path d="M22 34h76c8 6 10 14 10 24v66c0 10-5 16-14 16H26c-9 0-14-6-14-16V58c0-10 2-18 10-24z" fill="#eef7ff" ${VS}/><g clip-path="url(#vjc${i})"><rect class="vjh" x="8" y="${vjarY(p)}" width="104" height="112" fill="url(#vaMiel)"/></g><path d="M22 34h76c8 6 10 14 10 24v66c0 10-5 16-14 16H26c-9 0-14-6-14-16V58c0-10 2-18 10-24z" fill="none" ${VS}/><rect x="20" y="20" width="80" height="15" rx="5" fill="#dcecfa" ${VS}/><path d="M24 60v44" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/></svg>`;
const vmaturateur=`<svg viewBox="0 0 170 210" aria-hidden="true"><rect x="14" y="10" width="142" height="138" rx="12" fill="url(#vaPlat)" ${VS}/><rect x="8" y="4" width="154" height="16" rx="7" fill="#dfe6f2" ${VS}/><path d="M30 36v92" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/><path d="M85 48l22 13v26L85 100 63 87V61z" fill="url(#vaMiel)" ${VS}/><path d="M70 148h30v20H70z" fill="url(#vaLaiton)" ${VS}/><path d="M64 156h42" stroke="${VK}" stroke-width="12" stroke-linecap="round"/><path d="M64 156h42" stroke="#e8584f" stroke-width="6" stroke-linecap="round"/><path class="vfilet" d="M85 168v92" stroke="#f5a81c" stroke-width="11" stroke-linecap="round" opacity="0"/></svg>`;
const vlarve=(sz,plein=1)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 80 80" aria-hidden="true"><polygon points="${vhexa(40,40,36)}" fill="#ffe3a3" ${VS}/><g opacity="${plein?1:.25}"><path d="M26 50a17 17 0 1 1 24 8" fill="none" stroke="${VK}" stroke-width="21" stroke-linecap="round"/><path d="M26 50a17 17 0 1 1 24 8" fill="none" stroke="#fffdf5" stroke-width="15" stroke-linecap="round"/><circle cx="24" cy="48" r="2.4" fill="${VK}"/><circle cx="31" cy="50" r="2.4" fill="${VK}"/><path d="M25 54q3 2 5 1" fill="none" stroke="${VK}" stroke-width="1.8" stroke-linecap="round"/></g></svg>`;
const vreine=sz=>`<div class="vreine">${beeSVG(sz,1)}<svg width="${26*sz}" height="${20*sz}" viewBox="0 0 52 40" aria-hidden="true"><path d="M5 34L2 8l14 12L26 3l10 17L50 8l-3 26z" fill="#ffd25a" ${VS}/><circle cx="26" cy="26" r="4" fill="#e8584f"/></svg></div>`;
const vmassif=(x,y,c)=>`<g transform="translate(${x} ${y})">${[[-13,7],[13,7],[0,-12]].map(([a,b])=>vpetales(a,b,5,5.4,6.4,c,'#ffd25a',4)).join('')}</g>`;
const vetoiles=n=>`<span class="vet">${IC('star').repeat(n)}</span>`;
VFN.ruche_butiner=function(){
  const A=isA(),R={nec:0,pol:0,vis:new Set(),busy:0,trip:0,dance:0,phase:'fleurs'};VIL.r=R;
  const pos=[[300,330],[440,230],[580,360],[720,250],[860,370],[1000,240],[380,470],[660,480],[940,480]];
  R.fl=pos.map((p,i)=>({x:p[0],y:p[1],f:FLW[i%FLW.length],nec:true,pol:false,poison:!A&&i===8}));
  const draw=()=>{vW().innerHTML=`<div class="vmead" id="rMead">${vpre()}
    <div class="vhive" data-h="1"><div class="vhivebox">${HIVE}</div></div>
    ${R.fl.map((f,i)=>`<div class="vflw ${f.pol?'pol':''} ${f.nec?'':'empty'}" data-f="${i}" style="left:${f.x}px;top:${f.y}px"><span>${vfleur(f.f.k,f.pol&&f.done)}</span>${vgoutte}${f.poison&&f.seen?`<em>${vpoison}</em>`:''}</div>`).join('')}
    <div class="vbee" id="rBee" style="left:120px;top:300px">${beeSVG(1.4)}<div class="vpol">${'<i></i>'.repeat(Math.min(6,R.pol))}</div></div>
    <div class="vgauge"><b>${T('Nectar','Nectar')}</b><div class="cbar"><i style="width:${Math.min(100,R.nec*20)}%"></i></div><span>${VPI('miel',40)} ${V_().honey}</span></div></div>`;
    R.bx=120;R.by=300;};
  draw();say(T('Touche les fleurs : l\'abeille va chercher le nectar !','Butine : touche les fleurs pour récolter le nectar, puis rentre à la ruche.'));
  const flyTo=(x,y,done)=>{const b=$('rBee');if(!b)return;R.busy=1;b.style.transition='left .9s ease-in-out, top .9s ease-in-out';b.style.left=x+'px';b.style.top=y+'px';SND.abeille();vLater(()=>{R.busy=0;done&&done();},950);};
  V.tap=e=>{if(R.busy)return;
    if(R.phase==='dance')return danceTap(e);
    const f=e.target.closest('[data-f]');
    if(f){const i=+f.dataset.f,F=R.fl[i];if(R.nec>=5){say(T('Le sac est plein ! Rentre à la ruche.','Jabot plein : retourne à la ruche.'));vNudge('.vhive');return;}
      flyTo(F.x-10,F.y-50,()=>{
        if(F.poison){F.seen=1;sfx.whine();R.nec=Math.max(0,R.nec-1);say('Ce champ a été traité aux pesticides : l\'abeille rentre malade ! Les pesticides sont une des causes de la disparition des abeilles.','Pesticides !');award('u_pesticide');draw();return;}
        if(!F.nec){say(T('Cette fleur est vide, essaie une autre !','Plus de nectar ici : une fleur se recharge en quelques heures.'));return;}
        F.nec=false;R.nec++;R.pol++;const first=!F.pol;F.pol=true;R.vis.add(F.f.k);sfx.pop();draw();
        $('rBee').style.left=(F.x-10)+'px';$('rBee').style.top=(F.y-50)+'px';R.bx=F.x;
        if(first&&F.f.fruit){vLater(()=>{F.done=1;if(R.phase!=='fleurs')return;const sp=document.querySelector(`#rMead [data-f="${i}"] span`);if(sp){sp.innerHTML=vfleur(F.f.k,1);sp.classList.add('vjoy');}},2500);
          if(!R.saidFruit){R.saidFruit=1;say(T('Du pollen colle sur l\'abeille ! Grâce à elle, la fleur deviendra un fruit.','Pollinisation : le pollen collé à l\'abeille féconde la fleur, qui deviendra un fruit. Sans abeilles, pas de pommes ni de fraises !'));}}
        else if(R.nec===5)say(T('Le sac est plein ! Rentre à la ruche.','Jabot plein : retourne à la ruche.'));
        if(R.nec===5)vNudge('.vhive');});return;}
    if(e.target.closest('[data-h]')){if(!R.nec){say(T('Va d\'abord butiner les fleurs !','Il faut d\'abord du nectar.'));return;}
      flyTo(160,250,()=>{const v=V_();R.trip++;const got=R.nec;R.nec=0;R.pol=0;R.fl.forEach(f=>f.nec=true);
        if(got>=3){v.honey++;saveDB();}sfx.ding();burst(vW().querySelector('.vhive'),['🍯','✨'],5,90);
        award('u_butine');const st=vStar('butiner');
        say(T(`Miam ! Les abeilles transforment le nectar en miel.${got>=3?' Un pot de miel !':''}${st?' Une étoile !':''}`,`Nectar déposé : les abeilles l'épaississent en miel en faisant évaporer l'eau.${got>=3?' +1 pot de miel.':''}${st?' +1 étoile.':''} Pour un seul pot, les abeilles visitent des millions de fleurs !`));
        draw();if(!A&&R.trip>=1&&!R.danced)vLater(startDance,3200);});}};
  /* Raf : la danse frétillante */
  const startDance=()=>{if(R.busy){vLater(startDance,300);return;}/* l'abeille vole encore : la prairie se redessinerait par-dessus la danse */R.phase='dance';R.danced=1;R.dn=0;R.dok=0;nextDance();};
  const PATCH=[{a:0,d:'près'},{a:60,d:'loin'},{a:-90,d:'près'},{a:150,d:'loin'},{a:-40,d:'loin'},{a:110,d:'près'}];
  const nextDance=()=>{R.dlock=0;const P2=shuf(PATCH).slice(0,4);R.ans=Math.floor(Math.random()*4);R.pt=P2;const t=P2[R.ans];
    vW().innerHTML=`<div class="vdance"><div class="vcomb"><svg class="vray" viewBox="0 0 400 470" aria-hidden="true">${Array.from({length:84},(_,i)=>`<polygon points="${vhexa((i%7)*62+(Math.floor(i/7)%2)*31,Math.floor(i/7)*46-10,29)}" fill="${i%4?'#ffc85a':'#f7b63c'}" stroke="#d99a34" stroke-width="3"/>`).join('')}</svg><div class="vcombt">Dans la ruche, sur le rayon</div><div class="vdbee" style="--a:${t.a}deg;--dur:${t.d==='loin'?'1.6s':'.7s'}"><div class="vwag">${beeSVG(1.3)}</div><div class="vwline"></div></div><div class="vup"><svg width="30" height="34" viewBox="0 0 30 34" aria-hidden="true"><path d="M15 3l12 14h-7v14H10V17H3z" fill="#fff" ${VS}/></svg>haut</div></div>
      <div class="vdmap"><div class="vmapt">Vue du ciel : où sont les fleurs ?</div><svg viewBox="-200 -200 400 400"><circle r="190" fill="#b5e08f" ${VS}/><g fill="#a3d47a"><ellipse cx="-90" cy="70" rx="60" ry="34"/><ellipse cx="80" cy="-40" rx="66" ry="30"/><ellipse cx="50" cy="120" rx="50" ry="26"/></g><path d="M0-24V-140" stroke="${VK}" stroke-width="3" stroke-dasharray="7 8" opacity=".45"/><circle cy="-168" r="20" fill="#ffd25a" ${VS}/><g transform="translate(-27 -30) scale(.36)">${HIVE.replace('<svg ','<svg width="150" height="160" ')}</g>
      ${P2.map((p,i)=>{const r=p.d==='loin'?150:80,x=Math.sin(p.a*Math.PI/180)*r,y=-Math.cos(p.a*Math.PI/180)*r;return `<g data-pt="${i}" class="vpt"><circle cx="${x}" cy="${y}" r="34" fill="#fff" ${VS}/>${vmassif(x,y,['#ff9fc0','#ffd038','#b18cf0','#ff8a6a'][i])}</g>`;}).join('')}</svg></div>
      <div class="vq">${vetoiles(R.dok)} Danse ${R.dn+1}/3</div></div>`;
    say('Une éclaireuse danse pour dire où sont les fleurs. L\'angle de sa ligne frétillante avec le haut = l\'angle des fleurs avec le soleil. Plus elle frétille longtemps, plus c\'est loin. Touche les bonnes fleurs !',false);};
  const danceTap=e=>{if(R.dlock)return;const g=e.target.closest('[data-pt]');if(!g)return;R.dlock=1;const i=+g.dataset.pt;R.dn++;
    if(i===R.ans){R.dok++;sfx.ding();say('Bien lu ! Les abeilles ont toutes compris le chemin.',false);}else{sfx.whine();say('Non : regarde l\'angle de la ligne par rapport au haut du rayon, et la durée du frétillement.',false);}
    if(R.dn>=3){if(R.dok>=2){award('u_danse');const st=vStar('danse');say(`${R.dok}/3 : tu parles abeille !${st?' +1 étoile.':''} C'est Karl von Frisch qui a découvert cette danse (prix Nobel 1973).`,false);}
      R.phase='fleurs';vLater(()=>{R.fl.forEach(f=>f.nec=true);draw();},3600);return;}
    vLater(nextDance,1800);};
};
/* dans la ruche : le rayon de cire */
const CELLS={oeuf:{n:'un œuf',c:'#fff3d6'},larve:{n:'une larve',c:'#fff3d6'},couvain:{n:'du couvain operculé (une nymphe dort dessous)',c:'#d9a54a'},pollen:{n:'du pollen',c:'#ff9a3c'},miel:{n:'du miel',c:'#ffc21a'},operc:{n:'du miel operculé (fermé avec de la cire)',c:'#f2dca0'}};
VFN.ruche_ruche=function(){
  const A=isA(),H={phase:A?'reine':'reine',q:{x:300,y:250,vx:1.4,vy:.9},fed:0,qn:0,ok:0};VIL.h=H;
  const W=13,Hh=8;H.cells=[];for(let r=0;r<Hh;r++)for(let c=0;c<W;c++){const x=66+c*62+(r%2)*31,y=60+r*54;const dx=(c-6)/6,dy=(r-3.5)/3.5,d=Math.hypot(dx,dy);
    H.cells.push({x,y,d});}
  {const ctr=shuf(H.cells.filter(c=>c.d<.5)),mid=shuf(H.cells.filter(c=>c.d>=.5&&c.d<.8)),out=H.cells.filter(c=>c.d>=.8);ctr.forEach((c,i)=>c.t=['larve','couvain','oeuf'][i%3]);mid.forEach((c,i)=>c.t=['pollen','miel'][i%2]);out.forEach((c,i)=>c.t=Math.random()<.55?'operc':'miel');}
  const cellSVG=(c,i)=>{const t=c.t,x=c.x,y=c.y,hl=H.hl===i;return `<g data-c="${i}"><polygon points="${vhexa(x,y,30)}" fill="${CELLS[t].c}" stroke="#b0793a" stroke-width="3"/>${t==='oeuf'?`<ellipse cx="${x}" cy="${y}" rx="4.6" ry="10" fill="#fff" stroke="${VK}" stroke-width="2" transform="rotate(16 ${x} ${y})"/>`
    :t==='larve'?`<path d="M${x-11} ${y+7}a13 13 0 1 1 18 5" fill="none" stroke="${VK}" stroke-width="15" stroke-linecap="round"/><path d="M${x-11} ${y+7}a13 13 0 1 1 18 5" fill="none" stroke="#fffdf5" stroke-width="10.500" stroke-linecap="round"/><circle cx="${x-13}" cy="${y+6}" r="1.7" fill="${VK}"/><circle cx="${x-8}" cy="${y+7}" r="1.7" fill="${VK}"/>${c.fed?`<ellipse cx="${x}" cy="${y+3}" rx="6" ry="5" fill="#ffe27a" stroke="${VK}" stroke-width="1.6"/>`:''}`
    :t==='couvain'?`<polygon points="${vhexa(x,y-1,23)}" fill="#dba25c"/><path d="M${x-12} ${y-6}q12-9 24 0" fill="none" stroke="#f0c48a" stroke-width="4" stroke-linecap="round"/><g fill="#a8713a"><circle cx="${x-7}" cy="${y+6}" r="1.800"/><circle cx="${x+3}" cy="${y+10}" r="1.800"/><circle cx="${x+9}" cy="${y+2}" r="1.800"/></g>`
    :t==='pollen'?`<circle cx="${x}" cy="${y}" r="20" fill="#e8741f"/>${[[-8,-6,'#ffd25a'],[6,-9,'#ffb347'],[10,5,'#ffd25a'],[-3,7,'#ff9a3c'],[-12,6,'#ffe27a'],[1,-1,'#ffe27a']].map(p=>`<circle cx="${x+p[0]}" cy="${y+p[1]}" r="6" fill="${p[2]}" stroke="${VK}" stroke-width="1.2"/>`).join('')}`
    :t==='miel'?`<polygon points="${vhexa(x,y,23)}" fill="#ffb51a"/><path d="M${x-14} ${y+2}q0-14 14-16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/><circle cx="${x+9}" cy="${y+9}" r="3" fill="#fff" opacity=".6"/>`
    :`<polygon points="${vhexa(x,y-1,24)}" fill="#fff3d0"/><path d="M${x-13} ${y-4}q7 5 13 0t13 0M${x-10} ${y+7}q5 4 10 0t10 0" fill="none" stroke="#dcb765" stroke-width="2.6" stroke-linecap="round"/>`}${hl?`<polygon points="${vhexa(x,y,31)}" fill="none" stroke="#fff" stroke-width="13"/><polygon points="${vhexa(x,y,31)}" fill="none" stroke="#e2263e" stroke-width="7"/>`:''}</g>`;};
  const draw=()=>{vW().innerHTML=`<div class="vframe"><svg viewBox="0 0 900 500" id="hSvg"><rect x="2" y="2" width="896" height="496" rx="20" fill="#c98f55" ${VS}/><rect x="24" y="24" width="852" height="452" rx="10" fill="#e2ad5c" ${VS}/><path d="M50 13h300M420 13h180M80 487h260M480 487h300" stroke="#eac08a" stroke-width="5" stroke-linecap="round"/>
    ${H.cells.map(cellSVG).join('')}${H.hl!=null?cellSVG(H.cells[H.hl],H.hl):''}<g id="hBees"></g></svg><div class="vframeR" id="hR"></div></div>`;panel();};
  const bees=Array.from({length:14},()=>({x:100+Math.random()*700,y:80+Math.random()*340,a:Math.random()*6}));
  const beeMarkup=beeSVG(.8).replace('<svg ','<svg x="-24" y="-19" '),qMarkup=beeSVG(1.3,1).replace('<svg ','<svg x="-39" y="-31" ');
  const mountBees=g=>{g.innerHTML=bees.map((_,i)=>`<g id="hb_${i}" pointer-events="none">${beeMarkup}</g>`).join('')+`<g id="hb_q" data-q="1"><circle r="44" fill="transparent"/>${qMarkup}</g>`;};
  const animBees=()=>{vRaf(()=>{const g=$('hBees');if(!g)return false;
    if(!g.firstChild)mountBees(g);
    bees.forEach((b,i)=>{b.a+=(Math.random()-.5)*.3;b.x=Math.max(60,Math.min(840,b.x+Math.cos(b.a)*1.2));b.y=Math.max(60,Math.min(440,b.y+Math.sin(b.a)*1.2));
      const el=$('hb_'+i);if(el)el.setAttribute('transform',`translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${(b.a*57).toFixed(1)})`);});
    const qe=$('hb_q');
    if(H.phase==='reine'){const q=H.q;q.x+=q.vx*.6;q.y+=q.vy*.6;if(q.x<120||q.x>780)q.vx*=-1;if(q.y<100||q.y>400)q.vy*=-1;
      if(qe){qe.style.display='';qe.setAttribute('transform',`translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})`);}}
    else if(qe)qe.style.display='none';});};
  const panel=()=>{const R=$('hR');if(!R)return;
    if(H.phase==='reine')R.innerHTML=`${vreine(2.4)}<div class="vq">${T('Trouve la reine ! Elle est plus grande, avec un point bleu.','Trouve la reine (plus longue, marquée d\'un point bleu par l\'apiculteur).')}</div>`;
    else if(H.phase==='larves')R.innerHTML=`<div class="vbig">${vlarve(120)}</div><div class="vq">Donne à manger aux bébés abeilles : touche les larves blanches !</div><div class="vq"><div class="vrang">${[0,1,2,3,4].map(i=>vlarve(40,i<H.fed)).join('')}</div></div>`;
    else if(H.phase==='quiz'){const ops=['oeuf','larve','couvain','pollen','miel','operc'];R.innerHTML=`<div class="vq">Qu'y a-t-il dans l'alvéole entourée de rouge ?</div><div class="vopts">${ops.map(o=>`<button class="vopt" data-o="${o}">${CELLS[o].n.split(' (')[0]}</button>`).join('')}</div><div class="vq">${vetoiles(H.ok)} ${H.qn}/6</div>`;}
    else if(H.phase==='roles'){const Q=ROLES[H.ri];R.innerHTML=`<div class="vq">Qui fait ça ?</div><div class="vq big">«&nbsp;${Q.t}&nbsp;»</div><div class="vopts">${['reine','ouvrière','faux-bourdon'].map(o=>`<button class="vopt" data-ro="${o}">${{reine:beeSVG(1.1,1)+'La reine','ouvrière':beeSVG(1)+'L\'ouvrière','faux-bourdon':beeSVG(1.1,0,1)+'Le faux-bourdon'}[o]}</button>`).join('')}</div>`;}
    else R.innerHTML=`<div class="vbig"><svg width="158" height="140" viewBox="-4 0 158 140" aria-hidden="true">${[[49,38],[101,38],[75,83],[23,83],[127,83]].map(([x,y],i)=>`<polygon points="${vhexa(x,y,29)}" fill="${i%2?'#ffd84a':'#ffb51a'}" ${VS}/><path d="M${x-13} ${y}q1-11 12-13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`).join('')}</svg></div><div class="vq">${T('Bravo ! La ruche va bien.','Pourquoi des hexagones&nbsp;? C\'est la forme qui remplit tout l\'espace avec le moins de cire possible.')}</div><button class="btn b-orange" data-again="1">${IC('cycle')} Encore</button>`;};
  const ROLES=[{t:'Je ponds jusqu\'à 2 000 œufs par jour',a:'reine'},{t:'Je nettoie, je nourris les larves, je fabrique la cire et je butine',a:'ouvrière'},{t:'Je n\'ai pas de dard et je ne fais pas de miel',a:'faux-bourdon'},{t:'Je vis jusqu\'à 4 ou 5 ans',a:'reine'},{t:'En été, je vis environ 6 semaines',a:'ouvrière'}];
  const quizNext=()=>{H.lock=0;H.qn++;const types=['oeuf','larve','couvain','pollen','miel','operc'];const want=types[(H.qn-1)%6];const idx=H.cells.map((c,i)=>c.t===want?i:-1).filter(i=>i>=0);H.hl=idx[Math.floor(Math.random()*idx.length)];draw();};
  draw();animBees();say(T('Voici l\'intérieur de la ruche. Trouve la reine !','Un cadre de la ruche. Trouve d\'abord la reine.'));
  V.tap=e=>{
    if(e.target.closest('[data-again]')){vOpenTab('ruche','ruche');return;}
    if(H.phase==='reine'){if(e.target.closest('[data-q]')){sfx.ding();award('u_reine');say(T('C\'est la reine ! Elle pond tous les œufs de la ruche.','La reine ! Une seule par ruche ; elle pond tous les œufs.'));H.phase=A?'larves':'quiz';H.lock=1;vLater(()=>{H.lock=0;if(A){draw();}else{H.qn=0;quizNext();}},1800);}
      else if(e.target.closest('svg'))say(T('Non, c\'est une ouvrière. La reine est plus grande !','Ça, c\'est une ouvrière.'));return;}
    if(H.phase==='larves'){const c=e.target.closest('[data-c]');if(!c)return;const C=H.cells[+c.dataset.c];
      if(C.t!=='larve'){say(C.t==='oeuf'?'C\'est un œuf, il est trop petit pour manger.':'Cherche les petits vers blancs : ce sont les larves.');return;}
      if(C.fed)return;C.fed=1;H.fed++;sfx.pop();c.outerHTML=cellSVG(C,+c.dataset.c);panel();
      if(H.fed>=5){award('u_larves');const st=vStar('ruche');sfx.fanfare();say('Bravo, nounou des abeilles ! Dans deux ou trois semaines, ces larves seront des abeilles.'+(st?' Une étoile !':''));H.phase='fin';vLater(()=>{draw();},1500);}return;}
    if(H.phase==='quiz'){if(H.lock)return;const o=e.target.closest('[data-o]');if(!o)return;H.lock=1;const C=H.cells[H.hl];
      if(o.dataset.o===C.t){H.ok++;sfx.ding();say('Oui : '+CELLS[C.t].n+'.',false);}else{sfx.whine();say('Non : c\'est '+CELLS[C.t].n+'.',false);}
      if(H.qn>=6){H.hl=null;if(H.ok>=5)award('u_cellules');H.phase='roles';H.ri=0;H.rok=0;vLater(()=>{H.lock=0;draw();},1600);}else vLater(quizNext,1400);return;}
    if(H.phase==='roles'){if(H.lock)return;const o=e.target.closest('[data-ro]');if(!o)return;H.lock=1;const Q=ROLES[H.ri];if(o.dataset.ro===Q.a){H.rok++;sfx.ding();}else sfx.whine();
      say((o.dataset.ro===Q.a?'Oui, ':'Non, ')+'c\'est '+(Q.a==='reine'?'la reine':Q.a==='ouvrière'?'l\'ouvrière':'le faux-bourdon')+'.',false);H.ri++;
      if(H.ri>=ROLES.length){award('u_larves');const st=vStar('ruche');say(`Bravo, ${H.rok}/5 !${st?' +1 étoile.':''} Une ruche en été : 1 reine, des centaines de faux-bourdons et jusqu'à 50 000 ouvrières.`,false);H.phase='fin';vLater(()=>{H.lock=0;draw();},2200);}else vLater(()=>{H.lock=0;panel();},1200);}
  };
};
/* la récolte du miel */
VFN.ruche_miel=function(){
  const A=isA(),Y={step:'tenue',suit:0,smoke:0,unc:0,spin:0,jars:0,lp:null,ang:0};VIL.y=Y;
  const STEP={tenue:['Mets ta tenue d\'apiculteur !','Équipe-toi : combinaison, voile et gants.'],enfumoir:['Fais un peu de fumée : les abeilles se calment.','L\'enfumoir : la fumée masque l\'odeur d\'alarme des abeilles, elles restent calmes.'],cadre:['Choisis le cadre plein de miel doré !','Choisis le cadre à récolter.'],desop:['Gratte la cire avec la fourchette : frotte le cadre !','Désoperculer : retire la fine couche de cire qui ferme les alvéoles.'],extract:['Tourne la manivelle : fais des ronds avec ton doigt !','L\'extracteur : en tournant vite, la force centrifuge fait sortir le miel des alvéoles.'],pots:['Remplis les pots : garde le doigt sur le robinet !','Filtre et mets en pots : maintiens le robinet.'],fin:['Bravo, voilà ton miel !','Récolte terminée !']};
  const frames=shuf([{k:'ok',d:'Doré et fermé de cire'},{k:'brood',d:'Plein de couvain'},{k:'unripe',d:'Miel encore liquide, pas fermé'}]);Y.frames=frames;
  const draw=()=>{const s=Y.step;
    let mid='';
    if(s==='tenue'){const H2=Y.has||{};mid=`<div class="vkc">${kicuitApi(H2)}</div><div class="vpicts">${[['combi','Combinaison'],['voile','Chapeau à voile'],['gants','Gants']].map(([k,n],i)=>pict('data-s',k,[VTEN[k],n],(H2[k]?'ok ':'')+(A&&i===Y.suit?'cnudge':''))).join('')}${A?'':pict('data-s','skip',[VTEN.skip,'Pas besoin'])}</div>`;}
    else if(s==='enfumoir')mid=`<div class="vhive2"><div class="vhivebig">${HIVE}</div>${[[20,30,0],[330,10,1],[390,90,1],[10,130,0],[300,170,1],[70,0,0],[80,190,0],[360,220,1]].slice(0,Math.max(0,8-Y.smoke*2)).map(([x,y,f],i)=>`<div class="vab" style="left:${x}px;top:${y}px;animation-delay:${-i*.37}s"><div style="transform:scaleX(${f?-1:1})">${beeSVG(1.1)}</div></div>`).join('')}<div class="vsmoke">${vfumee(Y.smoke)}</div></div><button class="vopt venf cnudge" data-s="puff">${venfumoir}<b>Enfumoir</b></button>`;
    else if(s==='cadre')mid=`<div class="vfrs">${Y.frames.map((f,i)=>`<button class="vfr" data-fr="${i}">${frameSVG(f.k,270)}${A?'':`<small>${f.d}</small>`}</button>`).join('')}</div>`;
    else if(s==='desop')mid=`<div class="vdesop" id="yDes"><div class="vdesf">${frameSVG('unripe',480)}<div class="vcap" style="clip-path:inset(0 0 0 ${Y.unc}%)">${frameSVG('ok',480)}</div></div><div class="vfork" id="yFork">${vfourche}</div></div><div class="cbar wide"><i style="width:${Y.unc}%"></i></div>`;
    else if(s==='extract')mid=`<div class="vextr" id="yEx">${vextracteur(Y.ang)}</div><div class="cbar wide"><i style="width:${Y.spin}%"></i></div>`;
    else if(s==='pots')mid=`<div class="vpots"><button class="vtank cnudge" id="yTap">${vmaturateur}</button><div class="vjars">${Array.from({length:4},(_,i)=>vbocal(i,Y.jars-i)).join('')}</div></div>`;
    else mid=`<div class="vrang">${VPI('miel',120).repeat(4)}</div><div class="vq vfinq">${T('Tu as 4 pots de miel ! Tu peux les vendre au marché.','4 pots de 500 g. On laisse toujours assez de miel aux abeilles pour l\'hiver (environ 15 kg par ruche).')}</div><button class="btn b-orange" data-again="1">${IC('cycle')} Encore une récolte</button>`;
    vW().innerHTML=`<div class="vmiel">${s==='enfumoir'||s==='tenue'?vpre(250):vmiellerie(s==='cadre'?430:s==='desop'?500:520)}<div class="vsteps">${Object.keys(STEP).slice(0,6).map((k,i)=>`<span class="${k===s?'on':Object.keys(STEP).indexOf(s)>i?'ok':''}">${i+1}</span>`).join('')}</div><div class="vq big">${T(STEP[s][0],STEP[s][1])}</div><div class="vmielm">${mid}</div></div>`;};
  const go2=s=>{Y.step=s;draw();say(T(STEP[s][0],STEP[s][1]),T(undefined,false));if(s==='desop')gesture($('yDes'),'rub',null,'desop');if(s==='extract')gesture($('yEx'),'circle',null,'extr');if(s==='pots')rang();};
  /* le pot à remplir vient tout seul sous le robinet */
  const rang=()=>{const j=vW().querySelector('.vjars'),f=vW().querySelector('.vfilet');if(j)j.style.transform=`translateX(${225-150*Math.min(3,Math.floor(Y.jars+.001))}px)`;if(f)f.setAttribute('opacity',Y.pour?1:0);};
  go2('tenue');
  V.tap=e=>{const b=e.target.closest('[data-s],[data-fr],[data-again]');if(!b)return;
    if(b.dataset.again){if(performance.now()-(Y.finT||0)>1500)vOpenTab('ruche','miel');return;}
    const s=b.dataset.s;
    if(Y.step==='tenue'){if(s==='skip'){award('u_pique');sfx.whine();burst(vW().querySelector('.vkc'),['🐝','💥'],8,90);say(`Aïe ! ${G('Piqué','Piquée')} ! Sans tenue, les abeilles défendent leur ruche. Une abeille qui pique meurt souvent : elle perd son dard.`,'Aïe !');return;}
      const ord=['combi','voile','gants'];if(A&&s!==ord[Y.suit]){say('D\'abord : '+['la combinaison','le voile','les gants'][Y.suit]+' !');return;}
      Y.has=Y.has||{};if(Y.has[s])return;Y.has[s]=1;Y.suit=Object.keys(Y.has).length;sfx.pop();draw();if(Y.suit>=3)vLater(()=>go2('enfumoir'),900);return;}
    if(Y.step==='enfumoir'&&s==='puff'){if(Y.smoke>=4)return;Y.smoke++;noise(.5,.2,'lowpass',600);draw();if(Y.smoke>=4)vLater(()=>go2('cadre'),900);return;}
    if(Y.step==='cadre'&&b.dataset.fr!=null){const f=Y.frames[+b.dataset.fr];
      if(f.k==='ok'){sfx.ding();go2('desop');return;}sfx.whine();
      say(f.k==='brood'?T('Non, il y a les bébés abeilles dedans !','Jamais : ce cadre contient le couvain, les futures abeilles.'):T('Pas encore, le miel n\'est pas prêt.','Pas mûr : le miel non fermé contient trop d\'eau (plus de 18 %) et fermenterait dans le pot.'));}};
  V.down=e=>{Y.lp=stagePt(e);if(Y.step==='pots'&&e.target.closest('#yTap')){Y.pour=1;rang();}};
  V.move=e=>{if(!Y.lp)return;const p=stagePt(e),d=Math.hypot(p.x-Y.lp.x,p.y-Y.lp.y);
    if(Y.step==='desop'&&e.target.closest('#yDes')){Y.unc=Math.min(100,Y.unc+d/(A?9:14));const f=$('yFork'),r=$('yDes').getBoundingClientRect();if(f){f.style.left=((e.clientX-r.left)/SCALE-40)+'px';f.style.top=((e.clientY-r.top)/SCALE-40)+'px';}
      const c=vW().querySelector('.vcap');if(c)c.style.clipPath=`inset(0 0 0 ${Y.unc}%)`;const g=vW().querySelector('.cbar i');if(g)g.style.width=Y.unc+'%';if(Math.random()<.2)noise(.05,.08,'highpass',2500);
      if(Y.unc>=100){Y.lp=null;sfx.ding();vLater(()=>go2('extract'),600);}}
    if(Y.step==='extract'&&e.target.closest('#yEx')){const r=$('yEx').getBoundingClientRect(),cx=(r.left+r.width/2),cy=(r.top+r.height/2);      const ang=Math.atan2(e.clientY-cy,e.clientX-cx);if(Y.la!=null){let da=ang-Y.la;if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;Y.ang+=Math.abs(da)*57*3;Y.spin=Math.min(100,Y.spin+Math.abs(da)*(A?9:6));
        const ro=vW().querySelector('.vrot');if(ro)ro.style.transform=`rotate(${Y.ang}deg)`;const g=vW().querySelector('.cbar i');if(g)g.style.width=Y.spin+'%';const fm=vW().querySelector('.vfondm');if(fm)fm.setAttribute('opacity',(Y.spin/100).toFixed(2));if(Math.random()<.15)tone(120+Y.spin*3,0,.08,'sawtooth',.05);
        if(Y.spin>=100){Y.lp=null;Y.la=null;sfx.splash();vLater(()=>go2('pots'),600);}}Y.la=ang;}
    Y.lp=p;};
  V.up=()=>{Y.lp=null;Y.la=null;Y.pour=0;if(Y.step==='pots')rang();};
  vEvery(()=>{if(!Y.pour||Y.step!=='pots')return;Y.jars=Math.min(4,Y.jars+.07);if(Math.random()<.4)noise(.12,.06,'bandpass',500);vW().querySelectorAll('.vjh').forEach((j,i)=>j.setAttribute('y',vjarY(Y.jars-i)));rang();
    if(Y.jars>=4){Y.pour=0;Y.finT=performance.now();const v=V_();v.honey+=4;saveDB();award('u_miel');const st=vStar('miel');sfx.fanfare();go2('fin');if(st)say(T('Bravo ! Une étoile !','Récolte terminée ! +1 étoile.'));}},100);
};
