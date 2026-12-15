"use strict";
// LAB SPOT scene: one cozy science laboratory drawn as SVG.
// sceneSVG(level, variant, idPrefix): variant 0 = original picture,
// variant 1 = changed picture. Only the ten DIFFS elements differ;
// every decoration is identical in both panels.
const R=(x,y,w,h,f,rx,o)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(rx||0)+'" fill="'+f+'"'+(o!==undefined?' opacity="'+o+'"':'')+'/>';
const C=(x,y,r,f,o)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(o!==undefined?' opacity="'+o+'"':'')+'/>';
const E=(x,y,rx,ry,f,o)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"'+(o!==undefined?' opacity="'+o+'"':'')+'/>';
const P=(d,f,o)=>'<path d="'+d+'" fill="'+f+'"'+(o!==undefined?' opacity="'+o+'"':'')+'/>';
const L=(x1,y1,x2,y2,s,w,o)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+s+'" stroke-width="'+(w||2)+'" stroke-linecap="round"'+(o!==undefined?' opacity="'+o+'"':'')+'/>';
const T=(x,y,txt,size,fill,anchor)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+fill+'" font-family="system-ui,sans-serif" font-weight="700" text-anchor="'+(anchor||'middle')+'">'+txt+'</text>';

function bottle(x,y,c,h){h=h||34;return R(x-4,y-h-8,8,10,'#8a6d4b',2)+P('M'+(x-10)+' '+y+' L'+(x-10)+' '+(y-h+10)+' Q'+(x-10)+' '+(y-h)+' '+x+' '+(y-h)+' Q'+(x+10)+' '+(y-h)+' '+(x+10)+' '+(y-h+10)+' L'+(x+10)+' '+y+' Z',c)+E(x-4,y-h+14,3,7,'rgba(255,255,255,.55)')+R(x-7,y-13,14,9,'rgba(255,255,255,.85)',2);}
function tube(x,y,c){return P('M'+(x-7)+' '+(y-38)+' L'+(x-7)+' '+(y-7)+' A7 7 0 0 0 '+(x+7)+' '+(y-7)+' L'+(x+7)+' '+(y-38)+' Z','rgba(220,245,255,.85)')+P('M'+(x-5)+' '+(y-20)+' L'+(x-5)+' '+(y-7)+' A5 5 0 0 0 '+(x+5)+' '+(y-7)+' L'+(x+5)+' '+(y-20)+' Z',c)+C(x-2,y-14,2,'rgba(255,255,255,.8)');}
function book(x,y,c,h){return R(x,y-h,13,h,c,2)+R(x+2,y-h+4,9,3,'rgba(255,255,255,.7)',1);}
function plant(x,y){return P('M'+(x-16)+' '+y+' L'+(x+16)+' '+y+' L'+(x+11)+' '+(y+24)+' L'+(x-11)+' '+(y+24)+' Z','#c96f4a')+R(x-17,y-5,34,8,'#a85638',3)
 +'<path d="M'+x+' '+(y-4)+' Q'+(x-20)+' '+(y-26)+' '+(x-26)+' '+(y-40)+'" fill="none" stroke="#2e9e4f" stroke-width="5" stroke-linecap="round"/>'
 +'<path d="M'+x+' '+(y-4)+' Q'+x+' '+(y-30)+' '+(x+2)+' '+(y-48)+'" fill="none" stroke="#2e9e4f" stroke-width="5" stroke-linecap="round"/>'
 +'<path d="M'+x+' '+(y-4)+' Q'+(x+20)+' '+(y-24)+' '+(x+27)+' '+(y-36)+'" fill="none" stroke="#2e9e4f" stroke-width="5" stroke-linecap="round"/>'
 +E(x-27,y-42,11,6,'#4fbf67')+E(x+3,y-50,12,6,'#7ce8a8')+E(x+28,y-38,11,6,'#4fbf67');}

function sceneSVG(lv,v,p){
 const L0=LEVELS[lv];let s='';
 s+='<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A cute science laboratory">';
 s+='<defs><linearGradient id="wall'+p+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+L0.wall[0]+'"/><stop offset="1" stop-color="'+L0.wall[1]+'"/></linearGradient></defs>';
 s+=R(0,0,640,322,'url(#wall'+p+')');
 for(let i=0;i<8;i++)s+=L(i*80,0,i*80,322,'rgba(255,255,255,.10)',2);
 s+=L(0,160,640,160,'rgba(255,255,255,.08)',2);
 s+=R(0,322,640,78,L0.floor);
 for(let i=0;i<6;i++)s+=L(0,334+i*12,640,334+i*12,L0.floor2,3);
 s+=E(320,352,240,26,'rgba(255,255,255,.10)');

 // hanging lamp (difference: colour)
 const lamp=v===0?'#ffd93d':'#ff5c8a';
 s+=L(205,0,205,30,'#3b3b4f',4)+P('M182 52 L228 52 L214 28 L196 28 Z',lamp)+C(205,56,9,'#fff3c4')+E(205,66,34,10,'rgba(255,240,170,.35)');

 // left shelf with potion bottles (difference: one bottle colour)
 s+=R(34,118,150,10,L0.shelf,4)+R(34,168,150,10,L0.shelf,4);
 s+=L(48,128,48,140,L0.shelf,6)+L(170,128,170,140,L0.shelf,6)+L(48,178,48,190,L0.shelf,6)+L(170,178,170,190,L0.shelf,6);
 const shelfCols=['#4dd8ff',v===0?'#9b5de5':'#00c853','#ff8fb8','#ffd93d','#00b8c9'];
 shelfCols.forEach((c,i)=>{s+=bottle(58+i*26,118,c,30+(i%3)*7);});
 const shelfCols2=['#ff9f68','#7ce8a8','#ff5c5c','#c39bff'];
 shelfCols2.forEach((c,i)=>{s+=bottle(64+i*30,168,c,26+(i%2)*8);});
 s+=book(168,168,'#2e9be6',34);

 // chalkboard (difference: star missing)
 s+=R(232,44,176,104,'#8a6d4b',8)+R(240,52,160,88,L0.board,5);
 s+=T(320,76,'E = mc²',19,'#eafff3')+T(282,102,'H₂O + CO₂',15,'#bff3d9')+T(352,102,'a²+b²',15,'#ffe9a8')
   +'<path d="M262 122 Q300 112 338 122 T392 120" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="2.6" stroke-linecap="round"/>';
 if(v===0)s+=P('M320 80 l4 8.1 9 1.3 -6.5 6.3 1.5 8.9 -8-4.2 -8 4.2 1.5-8.9 -6.5-6.3 9-1.3 Z','#ffd93d');
 s+=R(372,132,22,7,'#f4f7ff',3);

 // wall clock (difference: hands move)
 s+=C(438,72,27,'#ffffff')+'<circle cx="438" cy="72" r="27" fill="none" stroke="#8a6d4b" stroke-width="6"/>';
 for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=C(438+Math.sin(a)*20,72-Math.cos(a)*20,1.8,'#5a4632');}
 if(v===0){s+=L(438,72,438,54,'#263238',4)+L(438,72,452,80,'#263238',4);}
 else{s+=L(438,72,424,62,'#263238',4)+L(438,72,438,90,'#263238',4);}
 s+=C(438,72,4,'#ff5c5c');

 // window with night sky (difference: moon missing)
 s+=R(478,36,124,118,'#8a6d4b',8)+R(486,44,108,102,'#14264d',5);
 const starPts=[[500,62],[522,52],[566,58],[584,84],[506,96],[576,122],[530,132],[498,128]];
 starPts.forEach(pt=>{s+=C(pt[0],pt[1],2.4,'#ffe98a');});
 if(v===0)s+=C(540,88,17,'#fff3c4')+C(533,82,4,'rgba(210,180,110,.7)')+C(547,95,3,'rgba(210,180,110,.6)');
 s+=L(540,44,540,146,'#8a6d4b',6)+L(486,95,594,95,'#8a6d4b',6);
 s+=P('M478 36 L500 36 L492 154 L478 154 Z','#ff8fb8')+P('M602 36 L580 36 L588 154 L602 154 Z','#ff8fb8');

 // periodic chart poster (decoration)
 s+=R(196,86,30,42,'#ffffff',4)+R(200,92,9,9,'#ff8a3d',2)+R(212,92,9,9,'#4dd8ff',2)+R(200,104,9,9,'#7ce8a8',2)+R(212,104,9,9,'#ffd93d',2)+R(200,116,21,4,'#b8c4d4',2);

 // lab table
 s+=R(36,292,568,16,L0.table,6)+R(56,308,16,52,L0.floor2,4)+R(568,308,16,52,L0.floor2,4)+R(300,308,14,52,L0.floor2,4);
 s+=E(320,366,270,10,'rgba(0,0,0,.18)');

 // microscope (difference: colour)
 const micro=v===0?'#2e9be6':'#ff5c8a';
 s+=E(110,292,42,7,'rgba(0,0,0,.18)');
 s+=R(78,282,64,10,micro,5)+P('M92 282 Q92 238 122 222 L134 236 Q112 248 110 282 Z',micro);
 s+='<g transform="rotate(32 128 222)"><rect x="118" y="196" width="20" height="52" rx="8" fill="'+micro+'"/><rect x="121" y="188" width="14" height="14" rx="5" fill="#263238"/><rect x="122" y="244" width="12" height="12" rx="4" fill="#263238"/></g>';
 s+=R(96,256,52,8,'#263238',4)+C(122,252,7,'#ffd93d')+C(100,270,8,'#263238');

 // test tube rack (difference: middle tube missing)
 s+=R(158,282,76,10,'#8a6d4b',4)+R(164,262,64,8,'#a8845c',4);
 s+=tube(172,290,'#ff5c5c');
 if(v===0)s+=tube(195,290,'#00c853');
 s+=tube(218,290,'#4dd8ff');

 // Erlenmeyer flask (difference: liquid colour)
 const liquid=v===0?'#00c853':'#9b5de5';
 s+=E(268,292,44,7,'rgba(0,0,0,.18)');
 s+=P('M256 196 L280 196 L280 224 L306 286 Q308 292 300 292 L236 292 Q228 292 230 286 L256 224 Z','rgba(220,245,255,.75)');
 s+=P('M244 254 L292 254 L306 286 Q308 292 300 292 L236 292 Q228 292 230 286 Z',liquid);
 s+=C(254,272,6,'rgba(255,255,255,.75)')+C(276,264,4.5,'rgba(255,255,255,.7)')+C(286,280,5,'rgba(255,255,255,.65)')+C(264,282,3.4,'rgba(255,255,255,.8)');
 s+=R(252,188,32,10,'#8a6d4b',4);
 s+=C(258,172,9,'rgba(255,255,255,.75)')+C(276,158,12,'rgba(255,255,255,.65)')+C(262,140,8,'rgba(255,255,255,.55)')+C(284,128,6,'rgba(255,255,255,.5)');

 // round flask and books (decoration)
 s+=C(338,268,24,'rgba(220,245,255,.75)')+P('M318 276 A24 24 0 0 0 358 276 Z','#ff9f68')+R(332,232,12,16,'rgba(220,245,255,.85)',3)+C(330,272,4,'rgba(255,255,255,.8)');
 s+=book(372,292,'#ff5c5c',38)+book(386,292,'#2e9be6',44)+book(400,292,'#ffd93d',34);

 // robot assistant (difference: chest light colour)
 const chest=v===0?'#ffd93d':'#ff5c5c';
 s+=E(448,352,42,8,'rgba(0,0,0,.18)');
 s+=R(424,332,15,20,'#c7d2fe',5)+R(458,332,15,20,'#c7d2fe',5)+E(431,355,14,6,'#ff5c8a')+E(465,355,14,6,'#ff5c8a');
 s+='<path d="M424 272 Q402 284 400 306" fill="none" stroke="#a5f3fc" stroke-width="11" stroke-linecap="round"/>'
   +'<path d="M474 272 Q496 258 498 236" fill="none" stroke="#a5f3fc" stroke-width="11" stroke-linecap="round"/>'
   +C(399,310,9,'#e0e7ff')+C(499,231,9,'#e0e7ff');
 s+=R(422,258,54,78,'#7c6bff',14)+R(434,282,30,30,'rgba(255,255,255,.25)',8)+C(449,297,10,chest)+C(445,293,3,'rgba(255,255,255,.9)');
 s+=R(420,204,58,52,'#a5f3fc',14)+R(428,212,42,32,'#123a5e',9)
   +C(441,226,4.5,'#7ce8a8')+C(457,226,4.5,'#7ce8a8')
   +'<path d="M441 236 Q449 242 457 236" fill="none" stroke="#ffd93d" stroke-width="3" stroke-linecap="round"/>'
   +L(449,204,449,188,'#e0e7ff',4)+C(449,183,7,L0.accent)
   +C(416,230,7,'#ff8fb8')+C(482,230,7,'#ff8fb8');

 // anatomy skull model, kid-safe (decoration)
 s+=L(512,292,512,268,'#8a6d4b',5)+R(494,290,36,6,'#8a6d4b',3);
 s+=E(512,246,20,23,'#f7f0dc')+R(500,262,24,14,'#f7f0dc',5)
   +C(504,246,5.5,'#3b3b4f')+C(520,246,5.5,'#3b3b4f')+P('M512 252 L507 262 L517 262 Z','#3b3b4f')
   +L(504,270,504,276,'#cbbfa3',3)+L(512,270,512,276,'#cbbfa3',3)+L(520,270,520,276,'#cbbfa3',3);

 // lab cat with safety goggles (difference: collar bell missing)
 s+=E(558,352,46,8,'rgba(0,0,0,.18)');
 s+='<path d="M586 330 Q616 318 610 288" fill="none" stroke="#f2a65a" stroke-width="13" stroke-linecap="round"/>'
   +'<path d="M602 300 Q610 296 612 290" fill="none" stroke="#c96f2e" stroke-width="5" stroke-linecap="round"/>';
 s+=E(556,322,36,27,'#f2a65a')+E(556,330,22,16,'#ffe3c2');
 s+=R(530,336,13,16,'#f2a65a',6)+R(568,336,13,16,'#f2a65a',6)+E(536,354,12,5,'#ffffff')+E(574,354,12,5,'#ffffff');
 s+=P('M524 272 L516 244 L542 260 Z','#f2a65a')+P('M576 272 L584 244 L558 260 Z','#f2a65a')
   +P('M527 266 L523 252 L537 261 Z','#ffb3c9')+P('M573 266 L577 252 L563 261 Z','#ffb3c9');
 s+=C(550,284,30,'#f7b267')+E(550,296,17,12,'#ffe3c2');
 s+=C(538,282,3.6,'#263238')+C(562,282,3.6,'#263238')
   +P('M545 292 L555 292 L550 298 Z','#ff5c8a')
   +'<path d="M550 298 Q544 304 537 301 M550 298 Q556 304 563 301" fill="none" stroke="#8a4b1f" stroke-width="2.4" stroke-linecap="round"/>'
   +L(516,290,534,293,'#8a4b1f',2)+L(584,290,566,293,'#8a4b1f',2)
   +C(528,294,6,'rgba(255,150,180,.65)')+C(572,294,6,'rgba(255,150,180,.65)');
 s+='<circle cx="536" cy="264" r="11" fill="rgba(165,243,252,.8)" stroke="#2e9be6" stroke-width="4"/><circle cx="564" cy="264" r="11" fill="rgba(165,243,252,.8)" stroke="#2e9be6" stroke-width="4"/>'+L(547,264,553,264,'#2e9be6',4);
 s+='<path d="M528 306 Q550 318 572 306" fill="none" stroke="#ff5c5c" stroke-width="7" stroke-linecap="round"/>';
 if(v===0)s+=C(550,316,8,'#ffd93d')+C(550,319,2.6,'#8a6d00')+L(544,313,556,313,'#c79a00',2.4);

 // floor plant (decoration)
 s+=plant(52,330);
 s+=E(616,344,20,6,'rgba(0,0,0,.15)');
 s+='</svg>';
 return s;
}
