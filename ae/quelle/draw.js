const TAU=Math.PI*2,sin=(t,n=1,p=0)=>Math.sin(TAU*(t*n+p)),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
// weicher Puls um m mit Breite w (0..1), t läuft im Kreis
const pul=(t,m,w)=>{let d=Math.abs(t-m);d=Math.min(d,1-d);return d>w?0:.5+.5*Math.cos(Math.PI*d/w)};
const G=(id,a,b,x=0)=>x?`<radialGradient id="${id}" cx=".42" cy=".36" r=".72"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`:`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const eye=(x,y,r,px,py,open,lid,ir='#4a2c17')=>{const id='e'+x+'_'+y;return open<.12?`<path d="M${x-r} ${y}q${r} ${r*.7} ${r*2} 0" stroke="#2b1a12" stroke-width="9" fill="none" stroke-linecap="round"/>`:`<clipPath id="${id}"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*open}"/></clipPath><ellipse cx="${x}" cy="${y}" rx="${r+5}" ry="${r*open+5}" fill="${lid}"/><g clip-path="url(#${id})"><rect x="${x-r}" y="${y-r}" width="${2*r}" height="${2*r}" fill="#fff"/><circle cx="${x+px}" cy="${y+py}" r="${r*.62}" fill="${ir}"/><circle cx="${x+px}" cy="${y+py}" r="${r*.4}" fill="#1c100a"/><circle cx="${x+px-r*.2}" cy="${y+py-r*.24}" r="${r*.16}" fill="#fff"/></g>`};
const svg=(d,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><defs>${d}</defs>${b}</svg>`;

/* 1: Zottel mit Hörnern – heult, Mähne schwingt */
function zottel(t){
  const howl=cl(pul(t,.5,.34)*1.35),rot=sin(t)*4*(1-howl)+sin(t,6)*2.2*howl,dy=-10*howl,L=[];
  // Mähne: Strähnen fächerförmig, hinten dunkel, vorn heller
  const lock=(x,y,len,w,a,c,p)=>{const sw=sin(t,1,p)*13+sin(t,6,p)*5*howl,r=a*Math.PI/180,ex=x+Math.sin(r)*len+sw,ey=y+Math.cos(r)*len,mx=x+Math.sin(r)*len*.5+sw*.25+Math.cos(r)*w*.5,my=y+Math.cos(r)*len*.5;return `<path d="M${x} ${y-w}C${x-w*1.5} ${y-w*.2} ${mx-w*1.5} ${my} ${ex} ${ey}C${mx+w*1.3} ${my} ${x+w*1.5} ${y-w*.2} ${x} ${y-w}Z" fill="${c}"/>`};
  for(let i=0;i<=16;i++){const u=i/16*2-1;L.push(lock(256+u*146,120+Math.abs(u)*70,286-Math.abs(u)*56+(i%3)*12,36,u*21,i%2?'#33241f':'#291c18',i*.07))}
  for(let i=0;i<=11;i++){const u=i/11*2-1;if(Math.abs(u)>.42)L.push(lock(256+u*138,112+Math.abs(u)*74,262-Math.abs(u)*20+(i%2)*16,22,u*13,i%2?'#4d3830':'#402e27',i*.09+.1))}
  const back=`<path d="M256 34C140 34 84 110 76 210Q66 310 104 372H408Q446 310 436 210C428 110 372 34 256 34Z" fill="#2f211c"/>`;
  const horn=(m)=>`<g transform="${m?'translate(512 0) scale(-1 1)':''}"><path d="M176 132C140 112 116 74 130 26C137 14 150 18 152 30C156 62 186 82 224 96Z" fill="url(#h)"/><path d="M136 62q12 4 22-4M147 86q13 3 22-6M166 106q11 0 19-9" stroke="#a88a58" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
  const mo=20+44*howl,ey=1-.55*howl,bl=pul(t,.08,.05);
  const face=`<path d="M256 104C182 104 152 158 154 232C155 306 186 ${392+howl*18} 256 ${402+howl*20}C326 ${392+howl*18} 357 306 358 232C360 158 330 104 256 104Z" fill="url(#f)"/>
   <path d="M176 262Q190 318 214 344M336 262Q322 318 298 344" stroke="#b9ab92" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/><path d="M222 142q34-13 68 0M232 164q24-9 48 0" stroke="#c4b69c" stroke-width="6" fill="none" stroke-linecap="round"/>
   ${eye(210,224,25,sin(t)*7*(1-howl),-6*howl,Math.max(ey,.2)*(1-bl),'#a99a82')}${eye(302,224,25,sin(t)*7*(1-howl),-6*howl,Math.max(ey,.2)*(1-bl),'#a99a82')}
   <path d="M170 ${194+howl*4}Q198 ${168-howl*10} 240 ${182-howl*18}L238 ${196-howl*16}Q202 188 176 ${208+howl*4}ZM342 ${194+howl*4}Q314 ${168-howl*10} 272 ${182-howl*18}L274 ${196-howl*16}Q310 188 336 ${208+howl*4}Z" fill="#54443c"/>
   <path d="M242 206Q240 256 222 280Q224 302 256 304Q288 302 290 280Q272 256 270 206Z" fill="url(#n)"/><path d="M234 290q7 6 13 2M278 290q-7 6-13 2" stroke="#8c7c66" stroke-width="6" fill="none" stroke-linecap="round"/>
   <path d="M208 ${346+howl*14}Q212 318 256 318Q300 318 304 ${346+howl*14}Q296 ${336+mo} 256 ${338+mo}Q216 ${336+mo} 208 ${346+howl*14}Z" fill="#3a1714"/><path d="M230 324Q256 318 282 324L279 335Q256 330 233 335Z" fill="#f6eedb"/>${howl>.3?`<ellipse cx="256" cy="${330+mo}" rx="${26*howl}" ry="${11*howl}" fill="#b3473f"/>`:''}`;
  const white=[lock(168,128,236,21,-9,'#3d2b25',.5),lock(364,134,232,20,12,'#3d2b25',.6),lock(340,116,236,14,7,'#efe8da',.35),lock(352,122,206,8,11,'#bdb3a2',.45),lock(208,78,66,13,-24,'#4d3830',.2),lock(306,78,66,13,24,'#4d3830',.4),lock(236,66,84,17,-11,'#3d2b25',.3),lock(282,66,86,16,12,'#33241f',.7),lock(260,62,98,17,2,'#4d3830',.1),lock(246,64,74,7,-4,'#efe8da',.15)].join('');
  return svg(G('f','#fbf5e6','#d8cbb0',1)+G('n','#fffaf0','#d3c4a6')+G('h','#f6e7bf','#cda967')+G('j','#3d5488','#263558'),
   `<path d="M92 512Q96 420 190 396H322Q416 420 420 512Z" fill="url(#j)"/><path d="M206 396L256 470L306 396Z" fill="#efe5cf"/><g transform="translate(0 ${dy}) rotate(${rot} 256 400) translate(256 400) scale(.94) translate(-256 -400)">${back}${L.join('')}${face}${horn(0)}${horn(1)}${white}</g>`);
}

/* 2: Hexe – kichert mit Reißzähnen, Blätter wackeln */
function hexe(t){
  const la=cl(pul(t,.55,.36)*1.3),j=la*(.62+.38*sin(t,6)),up=la*-9*Math.abs(sin(t,3)),rot=sin(t)*5+la*2,br=pul(t,.12,.14)*-14-la*6;
  const leaf=(x,y,r,s,p)=>`<g transform="translate(${x} ${y}) rotate(${r+sin(t,2,p)*9}) scale(${s})"><path d="M0 0C-34-12-40-50-6-76C32-58 38-18 0 0Z" fill="#43a047"/><path d="M0 0C38-18 32-58-6-76L-1-40Z" fill="#2e7d32"/><path d="M0 4L-4-58M-1-22l-15-11M-1-22l15-13M-2-40l-11-9M-2-40l11-9" stroke="#1b5e20" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
  const mt=334,mb=mt+34+j*40;
  const dots=[];for(let y=0;y<4;y++)for(let x=0;x<11;x++)dots.push(`<ellipse cx="${84+x*36+(y%2)*18}" cy="${420+y*26}" rx="4" ry="6.500" transform="rotate(35 ${84+x*36+(y%2)*18} ${420+y*26})" fill="#e9f2d8"/>`);
  return svg(G('f','#f0b95c','#c27a2c',1)+G('n','#f3c98a','#a8622a')+G('s','#7a4a35','#4b2a1d')+G('g','#2f7a52','#1c5237')+`<clipPath id="b"><path d="M62 512Q70 420 180 392H332Q442 420 450 512Z"/></clipPath><clipPath id="m"><path d="M182 ${mt-6}Q256 ${mt+22} 330 ${mt-6}Q334 ${mb-6} 256 ${mb+8}Q178 ${mb-6} 182 ${mt-6}Z"/></clipPath>`,
   `<path d="M62 512Q70 420 180 392H332Q442 420 450 512Z" fill="url(#g)"/><g clip-path="url(#b)">${dots.join('')}</g>
   <g transform="translate(0 ${up}) rotate(${rot} 256 420)">
   <path d="M256 14C134 14 92 112 96 220C98 300 92 360 70 404Q150 440 208 432L256 500L304 432Q362 440 442 404C420 360 414 300 416 220C420 112 378 14 256 14Z" fill="url(#s)"/><path d="M120 330Q130 392 206 428M392 330Q382 392 306 428M256 500L240 430M150 90Q190 40 256 38" stroke="#3a1f15" stroke-width="7" fill="none" stroke-linecap="round" opacity=".55"/>
   <path d="M256 62C170 62 138 136 142 222C146 300 172 ${388+j*16} 256 ${420+j*22}C340 ${388+j*16} 366 300 370 222C374 136 342 62 256 62Z" fill="#3a1f15" opacity=".45"/>
   <path d="M256 70C178 70 148 140 152 222C156 298 184 ${382+j*16} 256 ${412+j*22}C328 ${382+j*16} 356 298 360 222C364 140 334 70 256 70Z" fill="url(#f)"/>
   <path d="M168 282Q176 314 170 340M344 282Q336 314 342 340" stroke="#94561f" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="256" cy="${394+j*20}" rx="24" ry="13" fill="#e8b25a"/><circle cx="262" cy="${392+j*20}" r="6" fill="#5d3417"/>
   ${eye(206,206,31,sin(t)*9,4-la*4,1-.35*la,'#8c5120','#5a3416')}${eye(306,206,31,sin(t)*9,4-la*4,1-.35*la,'#8c5120','#5a3416')}
   <path d="M160 ${184+br}Q182 ${136+br} 240 ${178+br*.4}Q236 ${190+br*.4} 226 ${188+br*.4}Q188 ${162+br} 166 ${194+br}ZM352 ${184+br}Q330 ${136+br} 272 ${178+br*.4}Q276 ${190+br*.4} 286 ${188+br*.4}Q324 ${162+br} 346 ${194+br}Z" fill="#40332d"/>
   <path d="M182 ${mt-6}Q256 ${mt+22} 330 ${mt-6}Q334 ${mb-6} 256 ${mb+8}Q178 ${mb-6} 182 ${mt-6}Z" fill="#4a0f14" stroke="#b3262c" stroke-width="11" stroke-linejoin="round"/><g clip-path="url(#m)"><ellipse cx="256" cy="${mb+10}" rx="46" ry="${12+j*16}" fill="#d9534f"/></g>
   <path d="M196 ${mt+1}L206 ${mt+37}L222 ${mt+7}ZM316 ${mt+1}L306 ${mt+37}L290 ${mt+7}Z" fill="#fffbe9" stroke="#d8c79a" stroke-width="2"/><path d="M226 ${mb+3}l8-22l11 24ZM286 ${mb+3}l-8-22l-11 24Z" fill="#fffbe9" stroke="#d8c79a" stroke-width="2"/>
   <path d="M238 196Q236 252 212 284Q206 304 230 308Q240 332 256 354Q272 332 282 308Q306 304 300 284Q276 252 274 196Z" fill="url(#n)" stroke="#8a4d1c" stroke-width="3"/><path d="M248 214Q246 268 250 316" stroke="#ffe3b3" stroke-width="8" fill="none" stroke-linecap="round" opacity=".75"/><circle cx="276" cy="286" r="8" fill="#8a4d1c"/>
   ${leaf(214,142,-24,.82,0)}${leaf(296,140,26,.88,.3)}${leaf(168,330,-8,.68,.5)}${leaf(346,372,16,.72,.75)}
   </g>`);
}

/* 3: Schelle – wippt, zwinkert, Glocken klingen */
function schelle(t){
  const rot=sin(t)*11,w=cl(pul(t,.25,.13)*1.5),b=sin(t,2)*15,ring=Math.max(0,sin(t,2,.12));
  const bell=(x,y,r,a)=>`<g transform="rotate(${a} ${x} ${y-r-16})"><rect x="${x-6}" y="${y-r-20}" width="12" height="24" rx="5" fill="#3b2720"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#g)" stroke="#a87b16" stroke-width="3"/><path d="M${x-r+3} ${y+5}Q${x} ${y+17} ${x+r-3} ${y+5}" stroke="#7d5a0c" stroke-width="6" fill="none"/><circle cx="${x}" cy="${y+r*.5}" r="6" fill="#5b3f06"/><ellipse cx="${x-r*.36}" cy="${y-r*.4}" rx="${r*.26}" ry="${r*.17}" fill="#fff8d0" transform="rotate(-35 ${x-r*.36} ${y-r*.4})"/></g>`;
  const wav=(x,y,m)=>`<g opacity="${ring}" stroke="#f5b400" stroke-width="8" fill="none" stroke-linecap="round" transform="translate(${x} ${y}) scale(${m} 1)"><path d="M0-20Q12 0 0 20M18-32Q36 0 18 32"/></g>`;
  const sc=[];for(let r=0;r<4;r++)for(let i=0;i<9;i++){const x=70+i*46+(r%2)*23,y=498-r*20;sc.push(`<path d="M${x-25} ${y-22}h50v14a25 25 0 01-50 0z" fill="${(i+r)%2?'#eadcb8':'#dccb9f'}" stroke="#b8a473" stroke-width="3"/>`)}
  return svg(G('f','#fbbd72','#dc7f35',1)+G('n','#ffe9a0','#c9971f',1)+G('g','#ffe680','#d9a11c',1)+G('s','#5d3f35','#35221c')+`<clipPath id="b"><path d="M58 512Q58 440 130 412H382Q454 440 454 512Z"/></clipPath>`,
   `<g clip-path="url(#b)">${sc.join('')}</g><path d="M66 474Q72 394 186 372H326Q440 394 446 474Q420 452 392 472Q364 448 334 470Q296 444 256 468Q216 444 178 470Q148 448 120 472Q92 452 66 474Z" fill="url(#s)"/>
   <g transform="translate(-14 0) rotate(${rot*.8} 256 400) translate(256 400) scale(.93) translate(-256 -400)">
   <path d="M350 90Q${402-rot*1.500} 88 ${420-rot*2.500} 30Q${430-rot*2.500} 16 ${438-rot*2.500} 34Q${442-rot*1.500} 128 392 176Z" fill="#452d25"/>
   <path d="M256 26C142 26 96 112 100 222C102 308 124 376 172 408Q256 446 340 408C388 376 410 308 412 222C416 112 370 26 256 26Z" fill="url(#s)"/><path d="M128 150Q160 62 246 50" stroke="#7d5a4c" stroke-width="9" fill="none" stroke-linecap="round" opacity=".7"/>
   <path d="M256 76C176 76 142 142 144 224C146 316 188 392 256 396C324 392 366 316 368 224C370 142 336 76 256 76Z" fill="#23140f" opacity=".5"/>
   <path d="M256 84C182 84 152 146 154 224C156 310 194 380 256 384C318 380 356 310 358 224C360 146 330 84 256 84Z" fill="url(#f)"/>
   <path d="M208 118Q256 102 304 118M216 138Q256 124 296 138" stroke="#c8702c" stroke-width="6" fill="none" stroke-linecap="round"/>
   <ellipse cx="188" cy="276" rx="25" ry="20" fill="#e8553a" opacity=".5"/><ellipse cx="326" cy="270" rx="25" ry="20" fill="#e8553a" opacity=".5"/>
   ${eye(208,212,27,4,2,1-.12*w,'#b86527')}${eye(306,212,27,4,2,1-w,'#b86527')}
   <path d="M170 184Q196 160 238 176L236 192Q200 180 176 198Z" fill="#4a2a1d"/><path d="M276 ${168+w*12}Q306 ${132+w*22} 346 ${160+w*16}L342 ${174+w*14}Q308 ${152+w*20} 280 ${184+w*10}Z" fill="#4a2a1d"/>
   <path d="M242 216Q240 248 222 266Q218 290 240 292Q256 300 272 292Q296 288 290 266Q272 248 270 216Z" fill="#e8924a"/><ellipse cx="256" cy="272" rx="25" ry="21" fill="url(#n)" stroke="#b98420" stroke-width="3"/><ellipse cx="248" cy="264" rx="8" ry="5" fill="#fffbe0"/>
   <path d="M200 316Q258 336 326 ${292-w*8}Q322 ${352+w*8} 262 356Q216 354 200 316Z" fill="#5a1a17" stroke="#b7442f" stroke-width="6" stroke-linejoin="round"/><path d="M212 321Q260 336 317 ${300-w*7}L312 ${318-w*5}Q262 350 224 335Z" fill="#fffbee"/><path d="M328 ${276-w*7}Q344 ${288-w*7} 334 ${304-w*7}" stroke="#b8602a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M236 368q20 7 40 0" stroke="#c8702c" stroke-width="6" fill="none" stroke-linecap="round"/>
   </g>
   <path d="M104 424Q256 520 408 424" stroke="#2c1b15" stroke-width="20" fill="none"/>${bell(136,462,31,b)}${bell(256,474,35,b*.9)}${bell(376,462,31,b)}${wav(438,440,1)}${wav(74,440,-1)}`);
}
module.exports={zottel,hexe,schelle};
