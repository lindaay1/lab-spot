"use strict";
// LAB SPOT engine: 90-second clock, 3 hints, score, wrong-tap penalty,
// gold markers on both pictures, a found list, confetti celebrations,
// touch + keyboard, screenshot poses (?shot=) and a logic selftest.
const W=640,H=400,$=id=>document.getElementById(id);
let level=0,found=new Set(),score=0,hints=3,timeLeft=90,timerId=null,playing=false,paused=false,hintIdx=-1,wrong=null,cursor={x:320,y:200,panel:0,show:false},audio=null;
function beep(f,d,type){try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();const o=audio.createOscillator(),g=audio.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(.12,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+d);}catch(e){}}
function markers(panel){
 let s='';
 found.forEach(i=>{const d=DIFFS[i];s+='<div class="ring" style="left:'+(d.x/W*100)+'%;top:'+(d.y/H*100)+'%;width:'+(d.r*1.6/W*100)+'%;padding-top:'+(d.r*1.6/W*100)+'%"><span>✓</span></div>';});
 if(hintIdx>=0){const d=DIFFS[hintIdx];s+='<div class="ring hintring" style="left:'+(d.x/W*100)+'%;top:'+(d.y/H*100)+'%;width:'+(d.r*2/W*100)+'%;padding-top:'+(d.r*2/W*100)+'%"></div>';}
 if(wrong&&wrong.panel===panel)s+='<div class="wrongx" style="left:'+(wrong.x/W*100)+'%;top:'+(wrong.y/H*100)+'%">✕</div>';
 if(cursor.show&&cursor.panel===panel)s+='<div class="cursor" style="left:'+(cursor.x/W*100)+'%;top:'+(cursor.y/H*100)+'%"></div>';
 return s;
}
function render(){
 $('panelA').innerHTML='<span class="tag">ORIGINAL</span>'+sceneSVG(level,0,'a')+markers(0);
 $('panelB').innerHTML='<span class="tag">CHANGED</span>'+sceneSVG(level,1,'b')+markers(1);
 $('levelName').textContent=LEVELS[level].name;
 $('remain').innerHTML='Found <b>'+found.size+'/10</b> · '+(DIFFS.length-found.size)+' still hiding';
 $('score').textContent='Score '+score;
 $('hints').textContent='💡 Hints '+hints;
 $('timer').textContent='⏱ '+timeLeft+'s';
 $('timer').classList.toggle('low',timeLeft<=15);
 $('barFill').style.width=Math.max(0,timeLeft/90*100)+'%';
 $('pauseBtn').textContent=paused?'▶ Resume (P)':'⏸ Pause (P)';
 const list=[...found].sort((a,b)=>a-b).map(i=>'✓ '+DIFFS[i].label).join(' &nbsp;·&nbsp; ');
 $('foundList').innerHTML=found.size?('<b>Already found:</b> '+list):'';
}
function startLevel(keep){
 found=new Set();hints=3;timeLeft=90;hintIdx=-1;wrong=null;playing=true;paused=false;
 if(!keep)score=0;
 $('overlay').style.display='none';
 $('msg').textContent='Tap the 10 differences in either picture!';
 resetLabNotes();
 clearInterval(timerId);
 timerId=setInterval(()=>{if(!playing||paused)return;timeLeft--;render();if(timeLeft<=0)gameOver(false);},1000);
 render();
}

// Confetti celebration (own canvas, no library)
const confettiCanvas=$('confetti'),cctx=confettiCanvas.getContext('2d');
let confettiParts=[],confettiRaf=null;
function sizeConfetti(){confettiCanvas.width=innerWidth;confettiCanvas.height=innerHeight;}
addEventListener('resize',sizeConfetti);sizeConfetti();
function launchConfetti(amount){
  const colors=['#ffd93d','#ff5c8a','#4dd8ff','#7ce8a8','#ff8a3d','#c39bff','#ffffff'];
  for(let i=0;i<amount;i++){
    confettiParts.push({
      x:innerWidth*(0.15+Math.random()*0.7),
      y:innerHeight*(0.35+Math.random()*0.65),
      vx:(Math.random()-.5)*7,
      vy:-(10+Math.random()*9),
      w:6+Math.random()*7,h:8+Math.random()*9,
      rot:Math.random()*Math.PI,vr:(Math.random()-.5)*.35,
      color:colors[i%colors.length],
      shape:Math.random()<.3?'star':(Math.random()<.5?'circle':'rect'),
      life:150+Math.random()*70
    });
  }
  if(!confettiRaf)confettiLoop();
}
function drawStar(x,y,r,color,rot){
  cctx.save();cctx.translate(x,y);cctx.rotate(rot);cctx.fillStyle=color;cctx.beginPath();
  for(let i=0;i<10;i++){const rad=i%2?r*.45:r,a=i*Math.PI/5-Math.PI/2;const px=Math.cos(a)*rad,py=Math.sin(a)*rad;i?cctx.lineTo(px,py):cctx.moveTo(px,py);}
  cctx.closePath();cctx.fill();cctx.restore();
}
function confettiLoop(){
  cctx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
  confettiParts=confettiParts.filter(p=>p.life>0&&p.y<innerHeight+30);
  confettiParts.forEach(p=>{
    p.x+=p.vx;p.y+=p.vy;p.vy+=.22;p.vx*=.985;p.rot+=p.vr;p.life--;
    cctx.save();cctx.globalAlpha=Math.min(1,p.life/45);
    if(p.shape==='star'){cctx.restore();drawStar(p.x,p.y,p.w,p.color,p.rot);}
    else if(p.shape==='circle'){cctx.fillStyle=p.color;cctx.beginPath();cctx.arc(p.x,p.y,p.w*.55,0,7);cctx.fill();cctx.restore();}
    else{cctx.translate(p.x,p.y);cctx.rotate(p.rot);cctx.fillStyle=p.color;cctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);cctx.restore();}
  });
  if(confettiParts.length){confettiRaf=requestAnimationFrame(confettiLoop);}
  else{confettiRaf=null;cctx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);}
}
function fanfare(big){
  const notes=big?[523,659,784,1047,784,1047,1319]:[523,659,784,1047];
  notes.forEach((f,i)=>setTimeout(()=>beep(f,.22),i*130));
}
function showCelebration(emoji,title,text,scoreHtml,btnText,confettiAmount){
  $('ovEmoji').textContent=emoji;
  $('ovStars').textContent='⭐ ✨ ⭐ ✨ ⭐';
  $('ovTitle').textContent=title;
  $('ovText').textContent=text;
  const sb=$('ovScore');
  if(scoreHtml){sb.innerHTML=scoreHtml;sb.style.display='';}else sb.style.display='none';
  $('ovBtn').textContent=btnText;
  const card=$('ovCard');card.classList.remove('celebrate');void card.offsetWidth;card.classList.add('celebrate');
  $('overlay').style.display='flex';
  launchConfetti(confettiAmount);
  setTimeout(()=>launchConfetti(Math.round(confettiAmount*.6)),450);
}
function gameOver(won){
 playing=false;clearInterval(timerId);
 if(won){
   showCelebration('🏆','AMAZING!',
     'All 3 laboratory levels cleared — 30 differences found! Your eyes are sharper than a microscope!',
     'Total Score<br><b>'+score+'</b>',
     '▶ Play Again',260);
   fanfare(true);
 }else{
   $('ovEmoji').textContent='⏰';$('ovStars').textContent='';
   $('ovTitle').textContent='Time Up!';
   $('ovText').textContent='You found '+found.size+' of 10 in '+LEVELS[level].name+'. Score: '+score+'. Try again!';
   $('ovScore').style.display='none';
   $('ovBtn').textContent='Retry Level';
   $('overlay').style.display='flex';beep(220,.35,'sawtooth');
 }
}
function levelDone(){
 playing=false;clearInterval(timerId);
 const bonus=timeLeft*10;score+=bonus;
 $('msg').textContent='🎉 Level cleared! Time bonus +'+bonus;
 render();
 if(level>=LEVELS.length-1){
   setTimeout(()=>gameOver(true),650);
 }else{
   const words=['GREAT!','BRILLIANT!','AMAZING!'];
   setTimeout(()=>{
     showCelebration('🎉',words[level]||'GREAT!',
       LEVELS[level].name+' cleared! All 10 differences found!',
       'Time bonus <b>+'+bonus+'</b><br>Score so far <b>'+score+'</b>',
       'Next Level ▶',150);
     fanfare(false);
   },650);
 }
}
function doTap(x,y,panel){
 if(!playing||paused)return;
 let hit=-1,best=1e9;
 DIFFS.forEach((d,i)=>{if(found.has(i))return;const dist=Math.hypot(x-d.x,y-d.y);if(dist<d.r&&dist<best){best=dist;hit=i;}});
 if(hit>=0){found.add(hit);hintIdx=-1;wrong=null;score+=100;$('msg').textContent='✅ Found: '+DIFFS[hit].label+' (+100)';beep(880,.12);renderLabNote();render();if(found.size===DIFFS.length)levelDone();}
 else{wrong={x:x,y:y,panel:panel};timeLeft=Math.max(0,timeLeft-5);score=Math.max(0,score-25);$('msg').textContent='❌ Not there — minus 5 seconds!';beep(180,.18,'square');render();setTimeout(()=>{wrong=null;render();},550);if(timeLeft<=0)gameOver(false);}
}
function panelTap(e,panel){
 const r=e.currentTarget.getBoundingClientRect();
 doTap((e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H,panel);
}
function useHint(){
 if(!playing||paused||hints<=0)return;
 const left=DIFFS.map((d,i)=>i).filter(i=>!found.has(i));
 if(!left.length)return;
 hints--;timeLeft=Math.max(0,timeLeft-10);hintIdx=left[0];
 $('msg').textContent='💡 Look inside the dashed ring… (minus 10 seconds)';
 beep(520,.12);render();
 setTimeout(()=>{hintIdx=-1;render();},2600);
 if(timeLeft<=0)gameOver(false);
}
function togglePause(){
 if(!playing)return;
 paused=!paused;
 $('msg').textContent=paused?'⏸ Paused — press P or Resume to continue.':'▶ Go! Tap the differences!';
 render();
}
$('panelA').addEventListener('pointerdown',e=>panelTap(e,0));
$('panelB').addEventListener('pointerdown',e=>panelTap(e,1));
document.addEventListener('keydown',e=>{
 const k=e.key.toLowerCase();
 if(k==='h'){useHint();return;}
 if(k==='r'){startLevel(true);return;}
 if(k==='p'){togglePause();return;}
 const step=e.shiftKey?40:18;let used=true;
 if(e.key==='ArrowLeft')cursor.x=Math.max(10,cursor.x-step);
 else if(e.key==='ArrowRight')cursor.x=Math.min(W-10,cursor.x+step);
 else if(e.key==='ArrowUp')cursor.y=Math.max(10,cursor.y-step);
 else if(e.key==='ArrowDown')cursor.y=Math.min(H-10,cursor.y+step);
 else if(e.key==='Tab'){cursor.panel=1-cursor.panel;}
 else if(e.key==='Enter'||e.key===' '){cursor.show=true;doTap(cursor.x,cursor.y,cursor.panel);return;}
 else used=false;
 if(used){e.preventDefault();cursor.show=true;render();}
});
$('hintBtn').onclick=useHint;
$('pauseBtn').onclick=togglePause;
$('restartBtn').onclick=()=>startLevel(true);
$('ovBtn').onclick=()=>{if(found.size===DIFFS.length&&level<LEVELS.length-1){level++;startLevel(true);}else if(level>=LEVELS.length-1&&found.size===DIFFS.length){level=0;score=0;startLevel(false);}else startLevel(level>0);};

// Screenshot poses: active gameplay, markers on found differences,
// several still hiding, HUD counter visible. Timer frozen for shots.
function poseShot(name){
 clearInterval(timerId);playing=true;paused=false;
 if(name==='level2'){level=1;found=new Set([0,2,4,6,8]);score=900;timeLeft=64;hints=2;}
 else if(name==='level3'){level=2;found=new Set([1,3,5,7]);score=1750;timeLeft=71;hints=3;}
 else if(name==='hint'){level=0;found=new Set([0,1,5]);score=300;timeLeft=78;hints=2;hintIdx=8;}
 else{level=0;found=new Set([0,1,2,5]);score=400;timeLeft=87;hints=3;}
 $('msg').textContent='Tap the 10 differences in either picture!';
 resetLabNotes();
 render();
}
function selftest(){
 const out=[];
 out.push(['3 levels',LEVELS.length===3]);
 out.push(['10 differences',DIFFS.length===10]);
 out.push(['coords inside 640x400',DIFFS.every(d=>d.x>0&&d.x<640&&d.y>0&&d.y<400&&d.r>=30)]);
 let overlap=false;
 for(let i=0;i<DIFFS.length;i++)for(let j=i+1;j<DIFFS.length;j++){
   if(Math.hypot(DIFFS[i].x-DIFFS[j].x,DIFFS[i].y-DIFFS[j].y)<DIFFS[i].r+DIFFS[j].r)overlap=true;
 }
 out.push(['no hitbox overlap',!overlap]);
 const a=sceneSVG(0,0,'a'),b=sceneSVG(0,1,'b');
 out.push(['scenes differ',a!==b]);
 out.push(['scene is svg',a.startsWith('<svg')&&b.endsWith('</svg>')]);
 startLevel(false);
 DIFFS.forEach(d=>doTap(d.x,d.y,0));
 out.push(['all 10 tappable',found.size===10]);
 const pass=out.every(t=>t[1]);
 document.title='SELFTEST '+(pass?'PASS':'FAIL')+' '+out.filter(t=>t[1]).length+'/'+out.length;
 $('msg').textContent=document.title+' — '+out.map(t=>(t[1]?'✓ ':'✗ ')+t[0]).join(' · ');
 return pass;
}
const params=new URLSearchParams(location.search);
if(params.has('selftest')){selftest();}
else if(params.has('shot')){poseShot(params.get('shot'));}
else{startLevel(false);}
