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
