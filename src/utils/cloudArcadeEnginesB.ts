// Original HTML5 Canvas standalone game builders (Sports, Dungeon, Shooter, Skate, Defense, Tower, Classics)
// Zero external URLs or third-party dependencies — 100% playable offline/iPad/GitHub Pages.

function wrapHtml(title: string, accent: string, body: string, script: string): string {
  const safe = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"/>
<title>${safe}</title>
<style>
  *{box-sizing:border-box;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
  html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden;background:#040914;color:#f8fafc;font-family:"Plus Jakarta Sans",-apple-system,sans-serif}
  .shell{display:flex;flex-direction:column;width:100%;height:100%}
  .hud{height:46px;padding:0 14px;display:flex;align-items:center;justify-content:space-between;background:#081122;border-bottom:1px solid rgba(255,255,255,.09);font-size:13px;font-weight:700;flex-shrink:0}
  .hud-m{display:flex;gap:14px;font-variant-numeric:tabular-nums;white-space:nowrap}
  .btn{border:1px solid rgba(255,255,255,.14);background:#101e36;color:#f8fafc;border-radius:9px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;min-height:32px}
  .btn.pri{background:${accent};color:#04150e;border:0;font-weight:800}
  .stage{position:relative;flex:1;min-height:0;display:flex;align-items:center;justify-content:center;background:#030712}
  canvas{display:block;max-width:100%;max-height:100%;touch-action:none}
  .tbar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;background:#070e1c;border-top:1px solid rgba(255,255,255,.08);flex-shrink:0}
  .tg{display:flex;gap:6px}
  .tb{min-width:46px;min-height:42px;padding:0 12px;border-radius:10px;background:#12213b;border:1px solid rgba(255,255,255,.14);color:#f8fafc;font-size:12px;font-weight:800;cursor:pointer}
  .tb.act{background:${accent};color:#04150e;border:0}
</style></head><body>
<div class="shell">${body}</div>
<script>
const SFX=(()=>{let c=null,m=false;function e(){if(m)return null;if(!c){const A=window.AudioContext||window.webkitAudioContext;if(A)c=new A();}if(c&&c.state==='suspended')c.resume().catch(()=>{});return c;}
return{toggle(){m=!m;return m;},tone(f,d,t,v){const x=e();if(!x)return;try{const o=x.createOscillator(),g=x.createGain();o.type=t||'triangle';o.frequency.setValueAtTime(f,x.currentTime);g.gain.setValueAtTime(v||.07,x.currentTime);g.gain.exponentialRampToValueAtTime(.001,x.currentTime+(d||.1));o.connect(g);g.connect(x.destination);o.start();o.stop(x.currentTime+(d||.1));}catch(err){}}};})();
function bindHold(id,fn){const el=document.getElementById(id);if(!el)return;el.addEventListener('pointerdown',e=>{e.preventDefault();fn(true)});['pointerup','pointercancel','pointerleave'].forEach(ev=>el.addEventListener(ev,e=>{e.preventDefault();fn(false)}));}
${script}
</script></body></html>`;
}

export function buildEngineGroupB(slug: string, title: string): string | null {
  if (slug === 'cyber-striker-2d') {
    return wrapHtml(title, '#10b981',
      `<div class="hud"><div class="hud-m"><span>Blue: <b id="s1">0</b></span><span>Time: <b id="tm">90</b>s</span><span>Red: <b id="s2">0</b></span></div><button class="btn pri" onclick="resetMatch()">New Match</button></div>
      <div class="stage"><canvas id="c" width="760" height="420"></canvas></div>
      <div class="tbar"><div class="tg"><button class="tb" id="tl">Left</button><button class="tb" id="tu">Up</button><button class="tb" id="td">Down</button><button class="tb" id="tr">Right</button></div><button class="tb act" id="tk">Kick Boost</button></div>`,
      `const C=document.getElementById('c'),X=C.getContext('2d');
      let p,cpu,ball,s1=0,s2=0,tm=90,state='TITLE',keys={};
      function resetPos(){p={x:180,y:210,vx:0,vy:0};cpu={x:580,y:210,vx:0,vy:0};ball={x:380,y:210,vx:0,vy:0};}
      function resetMatch(){s1=0;s2=0;tm=90;resetPos();state='PLAYING';}
      resetPos();
      document.addEventListener('keydown',e=>{keys[e.key]=true;if(e.key===' '&&state!=='PLAYING')resetMatch();});
      document.addEventListener('keyup',e=>{keys[e.key]=false;});
      bindHold('tl',v=>keys.ArrowLeft=v);bindHold('tr',v=>keys.ArrowRight=v);bindHold('tu',v=>keys.ArrowUp=v);bindHold('td',v=>keys.ArrowDown=v);bindHold('tk',v=>keys.Shift=v);
      C.addEventListener('pointerdown',()=>{if(state!=='PLAYING')resetMatch();});
      let last=performance.now();
      function loop(now){
        const dt=Math.min(0.05,(now-last)/1000); last=now;
        if(state==='PLAYING'){
          tm-=dt;if(tm<=0){tm=0;state='OVER';}
          const sp=keys.Shift?320:220;
          p.vx=((keys.ArrowRight||keys.d)?1:0)-((keys.ArrowLeft||keys.a)?1:0);
          p.vy=((keys.ArrowDown||keys.s)?1:0)-((keys.ArrowUp||keys.w)?1:0);
          p.x=Math.max(40,Math.min(720,p.x+p.vx*sp*dt));p.y=Math.max(40,Math.min(380,p.y+p.vy*sp*dt));
          const tx=ball.x>340?ball.x+16:590, ty=ball.y;
          const ca=Math.atan2(ty-cpu.y,tx-cpu.x);cpu.x+=Math.cos(ca)*175*dt;cpu.y+=Math.sin(ca)*175*dt;
          ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;ball.vx*=0.985;ball.vy*=0.985;
          if(ball.y<26||ball.y>394){ball.vy*=-0.85;ball.y=Math.max(26,Math.min(394,ball.y));}
          if(ball.x<26){if(ball.y>145&&ball.y<275){s2++;SFX.tone(180,0.2,'sawtooth',0.1);resetPos();}else{ball.vx*=-0.85;ball.x=26;}}
          if(ball.x>734){if(ball.y>145&&ball.y<275){s1++;SFX.tone(620,0.2,'triangle',0.1);resetPos();}else{ball.vx*=-0.85;ball.x=734;}}
          for(const pl of [p,cpu]){const d=Math.hypot(ball.x-pl.x,ball.y-pl.y);if(d<26){const a=Math.atan2(ball.y-pl.y,ball.x-pl.x),pow=pl===p&&keys.Shift?440:300;ball.vx=Math.cos(a)*pow;ball.vy=Math.sin(a)*pow;SFX.tone(360,0.06,'sine',0.06);}}
        }
        document.getElementById('s1').textContent=s1;document.getElementById('s2').textContent=s2;document.getElementById('tm').textContent=Math.ceil(tm);
        X.fillStyle='#064e3b';X.fillRect(0,0,760,420);
        X.strokeStyle='rgba(255,255,255,0.35)';X.lineWidth=3;X.strokeRect(20,20,720,380);
        X.beginPath();X.moveTo(380,20);X.lineTo(380,400);X.stroke();X.beginPath();X.arc(380,210,55,0,Math.PI*2);X.stroke();
        X.fillStyle='rgba(255,255,255,0.2)';X.fillRect(6,145,14,130);X.fillRect(740,145,14,130);
        X.fillStyle='#38bdf8';X.beginPath();X.arc(p.x,p.y,15,0,Math.PI*2);X.fill();
        X.fillStyle='#ef4444';X.beginPath();X.arc(cpu.x,cpu.y,15,0,Math.PI*2);X.fill();
        X.fillStyle='#fff';X.beginPath();X.arc(ball.x,ball.y,10,0,Math.PI*2);X.fill();
        if(state!=='PLAYING'){X.fillStyle='rgba(4,9,20,0.78)';X.fillRect(0,0,760,420);X.fillStyle='#fff';X.font='800 30px sans-serif';X.textAlign='center';X.fillText(state==='TITLE'?'CYBER STRIKER 2D':'FINAL: BLUE '+s1+' - '+s2+' RED',380,190);X.fillStyle='#cbd5e1';X.font='600 14px sans-serif';X.fillText('WASD / Arrows Move · Shift Power Kick · Tap to Kick Off',380,228);}
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);`
    );
  }

  if (slug === 'blacktop-hoops') {
    return wrapHtml(title, '#f59e0b',
      `<div class="hud"><div class="hud-m"><span>Score: <b id="sc">0</b></span><span>Streak: <b id="st">0</b></span><span>Time: <b id="tm">60</b>s</span></div><button class="btn pri" onclick="resetGame()">New Game</button></div>
      <div class="stage"><canvas id="c" width="760" height="420"></canvas></div>
      <div class="tbar"><div class="tg"><button class="tb" id="tl">Left</button><button class="tb" id="tr">Right</button></div><button class="tb act" id="sh">Hold & Release Shoot</button></div>`,
      `const C=document.getElementById('c'),X=C.getContext('2d');
      let px=180,py=350,charge=0,charging=false,ball={x:180,y:320,vx:0,vy:0,live:false},sc=0,st=0,tm=60,state='TITLE',keys={};
      function resetGame(){px=180;sc=0;st=0;tm=60;ball={x:180,y:320,vx:0,vy:0,live:false};state='PLAYING';}
      function releaseShot(){if(state!=='PLAYING'){resetGame();return;}if(ball.live||!charging)return;charging=false;const pwr=480+charge*420;ball={x:px+16,y:py-36,vx:Math.cos(-1.02)*pwr,vy:Math.sin(-1.02)*pwr,live:true};SFX.tone(420,0.08,'sine',0.06);}
      document.addEventListener('keydown',e=>{keys[e.key]=true;if(e.key===' '){if(state!=='PLAYING')resetGame();else if(!ball.live)charging=true;}});
      document.addEventListener('keyup',e=>{keys[e.key]=false;if(e.key===' ')releaseShot();});
      bindHold('tl',v=>keys.ArrowLeft=v);bindHold('tr',v=>keys.ArrowRight=v);
      const sb=document.getElementById('sh');sb.addEventListener('pointerdown',e=>{e.preventDefault();if(state!=='PLAYING')resetGame();else if(!ball.live)charging=true;});
      sb.addEventListener('pointerup',e=>{e.preventDefault();releaseShot();});
      C.addEventListener('pointerdown',()=>{if(state!=='PLAYING')resetGame();});
      let last=performance.now();
      function loop(now){
        const dt=Math.min(0.05,(now-last)/1000); last=now;
        if(state==='PLAYING'){
          tm-=dt;if(tm<=0){tm=0;state='OVER';}
          if(!ball.live){px=Math.max(80,Math.min(540,px+(((keys.ArrowRight||keys.d)?1:0)-((keys.ArrowLeft||keys.a)?1:0))*210*dt));if(charging)charge=Math.min(1,charge+1.25*dt);else charge=0;}
          else{ball.vy+=980*dt;ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
            if(ball.vy>0&&Math.abs(ball.x-650)<24&&Math.abs(ball.y-175)<16){st++;sc+=(px<250?3:2)+Math.min(3,st-1);SFX.tone(720,0.14,'triangle',0.1);ball.live=false;px=110+Math.random()*360;}
            if(ball.x>760||ball.y>400){st=0;ball.live=false;SFX.tone(160,0.1,'sawtooth',0.06);}
          }
        }
        document.getElementById('sc').textContent=sc;document.getElementById('st').textContent=st;document.getElementById('tm').textContent=Math.ceil(tm);
        X.fillStyle='#0c1528';X.fillRect(0,0,760,420);X.fillStyle='#78350f';X.fillRect(0,350,760,70);
        X.fillStyle='#475569';X.fillRect(685,115,10,235);X.fillStyle='#fff';X.fillRect(678,110,12,72);
        X.strokeStyle='#f97316';X.lineWidth=5;X.beginPath();X.moveTo(626,175);X.lineTo(678,175);X.stroke();
        X.fillStyle='#38bdf8';X.fillRect(px-14,py-52,28,52);
        if(charging){X.fillStyle='#1e293b';X.fillRect(px-24,py-72,48,8);X.fillStyle='#10b981';X.fillRect(px-24,py-72,48*charge,8);}
        X.fillStyle='#f97316';X.beginPath();X.arc(ball.live?ball.x:px+16,ball.live?ball.y:py-36,12,0,Math.PI*2);X.fill();
        if(state!=='PLAYING'){X.fillStyle='rgba(4,9,20,0.78)';X.fillRect(0,0,760,420);X.fillStyle='#fff';X.font='800 30px sans-serif';X.textAlign='center';X.fillText(state==='TITLE'?'BLACKTOP HOOPS':'FINAL SCORE: '+sc,380,185);X.fillStyle='#cbd5e1';X.font='600 14px sans-serif';X.fillText('A/D Position · Hold & Release Space to Shoot · Tap to Start',380,225);}
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);`
    );
  }

  if (slug === 'vortex-dungeon') {
    return wrapHtml(title, '#a855f7',
      `<div class="hud"><div class="hud-m"><span>Floor: <b id="fl">1</b></span><span>HP: <b id="hp">100</b></span><span>Gems: <b id="gm">0</b></span></div><button class="btn pri" onclick="resetGame()">New Run</button></div>
      <div class="stage"><canvas id="c" width="760" height="420"></canvas></div>
      <div class="tbar"><div class="tg"><button class="tb" id="tl">Left</button><button class="tb" id="tu">Up</button><button class="tb" id="td">Down</button><button class="tb" id="tr">Right</button></div><button class="tb act" id="atk">Slash</button></div>`,
      `const C=document.getElementById('c'),X=C.getContext('2d');
      let pl,foes=[],gems=[],floor=1,sc=0,state='TITLE',keys={},slash=0;
      function spawnFloor(){foes=[];gems=[];for(let i=0;i<3+floor*2;i++)foes.push({x:160+Math.random()*540,y:60+Math.random()*300,hp:2+Math.floor(floor/2)});for(let i=0;i<4;i++)gems.push({x:100+Math.random()*600,y:60+Math.random()*300});}
      function resetGame(){pl={x:90,y:210,hp:100,dir:0};floor=1;sc=0;slash=0;spawnFloor();state='PLAYING';}
      resetGame(); state='TITLE';
      function doSlash(){if(state!=='PLAYING'){resetGame();return;}slash=0.22;SFX.tone(440,0.08,'square',0.06);
        foes.forEach(f=>{if(Math.hypot(f.x-pl.x,f.y-pl.y)<62){f.hp--;SFX.tone(180,0.09,'sawtooth',0.08);}});
        foes=foes.filter(f=>f.hp>0);
        if(!foes.length){floor++;pl.hp=Math.min(100,pl.hp+20);SFX.tone(680,0.16,'triangle',0.09);spawnFloor();}
      }
      document.addEventListener('keydown',e=>{keys[e.key]=true;if(e.key===' ')doSlash();});
      document.addEventListener('keyup',e=>{keys[e.key]=false;});
      bindHold('tl',v=>keys.ArrowLeft=v);bindHold('tr',v=>keys.ArrowRight=v);bindHold('tu',v=>keys.ArrowUp=v);bindHold('td',v=>keys.ArrowDown=v);
      document.getElementById('atk').addEventListener('pointerdown',doSlash);
      C.addEventListener('pointerdown',()=>{if(state!=='PLAYING')resetGame();else doSlash();});
      let last=performance.now();
      function loop(now){
        const dt=Math.min(0.05,(now-last)/1000); last=now;
        if(slash>0)slash-=dt;
        if(state==='PLAYING'){
          const vx=((keys.ArrowRight||keys.d)?1:0)-((keys.ArrowLeft||keys.a)?1:0), vy=((keys.ArrowDown||keys.s)?1:0)-((keys.ArrowUp||keys.w)?1:0);
          pl.x=Math.max(28,Math.min(732,pl.x+vx*215*dt));pl.y=Math.max(28,Math.min(392,pl.y+vy*215*dt));
          if(vx||vy)pl.dir=Math.atan2(vy,vx);
          gems=gems.filter(g=>{if(Math.hypot(g.x-pl.x,g.y-pl.y)<24){sc++;SFX.tone(760,0.06,'sine',0.06);return false;}return true;});
          for(const f of foes){const a=Math.atan2(pl.y-f.y,pl.x-f.x);f.x+=Math.cos(a)*(78+floor*10)*dt;f.y+=Math.sin(a)*(78+floor*10)*dt;if(Math.hypot(f.x-pl.x,f.y-pl.y)<22){pl.hp-=28*dt;if(pl.hp<=0){pl.hp=0;state='OVER';}}}
        }
        document.getElementById('fl').textContent=floor;document.getElementById('hp').textContent=Math.ceil(pl.hp);document.getElementById('gm').textContent=sc;
        X.fillStyle='#0b0918';X.fillRect(0,0,760,420);
        X.strokeStyle='rgba(168,85,247,0.28)';X.lineWidth=4;X.strokeRect(14,14,732,392);
        gems.forEach(g=>{X.fillStyle='#38bdf8';X.fillRect(g.x-6,g.y-6,12,12);});
        foes.forEach(f=>{X.fillStyle='#ef4444';X.beginPath();X.arc(f.x,f.y,13,0,Math.PI*2);X.fill();});
        if(slash>0){X.strokeStyle='#facc15';X.lineWidth=5;X.beginPath();X.arc(pl.x,pl.y,48,pl.dir-0.9,pl.dir+0.9);X.stroke();}
        X.fillStyle='#a855f7';X.beginPath();X.arc(pl.x,pl.y,14,0,Math.PI*2);X.fill();
        if(state!=='PLAYING'){X.fillStyle='rgba(4,9,20,0.8)';X.fillRect(0,0,760,420);X.fillStyle='#fff';X.font='800 30px sans-serif';X.textAlign='center';X.fillText(state==='TITLE'?'VORTEX DUNGEON':'FALLEN ON FLOOR '+floor,380,185);X.fillStyle='#cbd5e1';X.font='600 14px sans-serif';X.fillText('WASD / Arrows Move · Space / Slash Attack · Tap to Enter',380,225);}
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);`
    );
  }

  if (slug === 'orbital-assault') {
    return wrapHtml(title, '#38bdf8',
      `<div class="hud"><div class="hud-m"><span>Score: <b id="sc">0</b></span><span>Wave: <b id="wv">1</b></span><span>Shield: <b id="sh">100</b>%</span></div><button class="btn pri" onclick="resetGame()">Restart</button></div>
      <div class="stage"><canvas id="c" width="760" height="420"></canvas></div>
      <div class="tbar"><div class="tg"><button class="tb" id="tl">Left</button><button class="tb" id="tu">Thrust</button><button class="tb" id="tr">Right</button></div><button class="tb act" id="tf">Fire Plasma</button></div>`,
      `const C=document.getElementById('c'),X=C.getContext('2d');
      let ship,shots=[],rocks=[],sc=0,wv=1,state='TITLE',keys={},cd=0;
      function spawn(){for(let i=0;i<4+wv*2;i++){const a=Math.random()*Math.PI*2;rocks.push({x:380+Math.cos(a)*320,y:210+Math.sin(a)*220,vx:Math.cos(a+2.5)*(60+wv*12),vy:Math.sin(a+2.5)*(60+wv*12),r:22});}}
      function resetGame(){ship={x:380,y:210,vx:0,vy:0,a:-Math.PI/2,sh:100};shots=[];rocks=[];sc=0;wv=1;spawn();state='PLAYING';}
      resetGame(); state='TITLE';
      document.addEventListener('keydown',e=>{keys[e.key]=true;if(e.key===' '&&state!=='PLAYING')resetGame();});
      document.addEventListener('keyup',e=>{keys[e.key]=false;});
      bindHold('tl',v=>keys.ArrowLeft=v);bindHold('tr',v=>keys.ArrowRight=v);bindHold('tu',v=>keys.ArrowUp=v);bindHold('tf',v=>keys[' ']=v);
      C.addEventListener('pointerdown',()=>{if(state!=='PLAYING')resetGame();});
      let last=performance.now();
      function loop(now){
        const dt=Math.min(0.05,(now-last)/1000); last=now;
        if(cd>0)cd-=dt;
        if(state==='PLAYING'){
          if(keys.ArrowLeft||keys.a)ship.a-=3.5*dt;if(keys.ArrowRight||keys.d)ship.a+=3.5*dt;
          if(keys.ArrowUp||keys.w){ship.vx+=Math.cos(ship.a)*340*dt;ship.vy+=Math.sin(ship.a)*340*dt;}
          ship.vx*=0.985;ship.vy*=0.985;ship.x=(ship.x+ship.vx*dt+760)%760;ship.y=(ship.y+ship.vy*dt+420)%420;
          if(keys[' ']&&cd<=0){cd=0.16;shots.push({x:ship.x+Math.cos(ship.a)*16,y:ship.y+Math.sin(ship.a)*16,vx:Math.cos(ship.a)*480,vy:Math.sin(ship.a)*480,life:1.1});SFX.tone(620,0.05,'square',0.05);}
          shots=shots.filter(s=>{s.x=(s.x+s.vx*dt+760)%760;s.y=(s.y+s.vy*dt+420)%420;s.life-=dt;return s.life>0;});
          for(let i=rocks.length-1;i>=0;i--){
            const r=rocks[i];r.x=(r.x+r.vx*dt+760)%760;r.y=(r.y+r.vy*dt+420)%420;
            if(Math.hypot(r.x-ship.x,r.y-ship.y)<r.r+12){ship.sh-=35*dt;if(ship.sh<=0){ship.sh=0;state='OVER';}}
            for(let j=shots.length-1;j>=0;j--){if(Math.hypot(r.x-shots[j].x,r.y-shots[j].y)<r.r){shots.splice(j,1);rocks.splice(i,1);sc+=25;SFX.tone(240,0.08,'sawtooth',0.06);if(r.r>14){rocks.push({x:r.x,y:r.y,vx:r.vy,vy:-r.vx,r:12},{x:r.x,y:r.y,vx:-r.vy,vy:r.vx,r:12});}break;}}
          }
          if(!rocks.length){wv++;ship.sh=Math.min(100,ship.sh+25);spawn();}
        }
        document.getElementById('sc').textContent=sc;document.getElementById('wv').textContent=wv;document.getElementById('sh').textContent=Math.ceil(ship.sh);
        X.fillStyle='#030712';X.fillRect(0,0,760,420);
        rocks.forEach(r=>{X.strokeStyle='#94a3b8';X.lineWidth=2.5;X.beginPath();X.arc(r.x,r.y,r.r,0,Math.PI*2);X.stroke();});
        shots.forEach(s=>{X.fillStyle='#38bdf8';X.fillRect(s.x-3,s.y-3,6,6);});
        X.save();X.translate(ship.x,ship.y);X.rotate(ship.a);X.strokeStyle='#10b981';X.lineWidth=3;X.beginPath();X.moveTo(16,0);X.lineTo(-12,-10);X.lineTo(-8,0);X.lineTo(-12,10);X.closePath();X.stroke();X.restore();
        if(state!=='PLAYING'){X.fillStyle='rgba(4,9,20,0.8)';X.fillRect(0,0,760,420);X.fillStyle='#fff';X.font='800 30px sans-serif';X.textAlign='center';X.fillText(state==='TITLE'?'ORBITAL ASSAULT':'SHIELDS DOWN — SCORE '+sc,380,185);X.fillStyle='#cbd5e1';X.font='600 14px sans-serif';X.fillText('Left/Right Rotate · Up Thrust · Space Fire · Tap to Launch',380,225);}
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);`
    );
  }

  if (slug === 'skateyard-pro') {
    return wrapHtml(title, '#ec4899',
      `<div class="hud"><div class="hud-m"><span>Score: <b id="sc">0</b></span><span>Tricks: <b id="tr">0</b></span><span>Best: <b id="bs">0</b></span></div><button class="btn pri" onclick="resetGame()">Restart</button></div>
      <div class="stage"><canvas id="c" width="760" height="400"></canvas></div>
      <div class="tbar"><button class="tb act" id="ol">Ollie</button><button class="tb" id="fl">Kickflip</button></div>`,
      `const C=document.getElementById('c'),X=C.getContext('2d');
      let py=310,vy=0,rot=0,sc=0,tr=0,bs=0,obs=[],rails=[],sp=270,state='TITLE';
      function resetGame(){py=310;vy=0;rot=0;sc=0;tr=0;sp=270;obs=[{x:560,w:26,h:28}];rails=[{x:840,w:170,y:255}];state='PLAYING';}
      function ollie(){if(state!=='PLAYING'){resetGame();return;}if(py>=308||rails.some(r=>150>r.x&&150<r.x+r.w&&Math.abs(py-r.y)<10)){vy=-480;SFX.tone(380,0.08,'sine',0.06);}}
      function kickflip(){if(state==='PLAYING'&&py<295){rot=Math.PI*2;sc+=120;tr++;SFX.tone(680,0.08,'triangle',0.07);}}
      document.addEventListener('keydown',e=>{if(e.key===' '||e.key==='ArrowUp'||e.key==='w')ollie();if(e.key==='f'||e.key==='k'||e.key==='ArrowRight')kickflip();});
      document.getElementById('ol').addEventListener('pointerdown',ollie);
      document.getElementById('fl').addEventListener('pointerdown',kickflip);
      C.addEventListener('pointerdown',ollie);
      let last=performance.now();
      function loop(now){
        const dt=Math.min(0.05,(now-last)/1000); last=now;
        if(state==='PLAYING'){
          sp=Math.min(480,sp+6*dt);sc+=Math.floor(sp*dt*0.2);rot=Math.max(0,rot-14*dt);
          const prev=py;vy+=1180*dt;py+=vy*dt;
          if(py>=310){py=310;vy=0;}
          obs.forEach(o=>o.x-=sp*dt);rails.forEach(r=>r.x-=sp*dt);
          if(obs[obs.length-1].x<480)obs.push({x:780+Math.random()*220,w:26+Math.random()*16,h:28+Math.random()*18});
          if(rails[rails.length-1].x<420)rails.push({x:840+Math.random()*260,w:150+Math.random()*80,y:250});
          obs=obs.filter(o=>o.x>-60);rails=rails.filter(r=>r.x+r.w>-60);
          for(const r of rails){if(150>r.x&&150<r.x+r.w&&prev<=r.y+8&&py>=r.y&&vy>=0){py=r.y;vy=0;sc+=Math.floor(140*dt);}}
          for(const o of obs){if(Math.abs(o.x-150)<o.w*0.6&&py>310-o.h){bs=Math.max(bs,sc);SFX.tone(110,0.2,'sawtooth',0.1);state='OVER';}}
        }
        document.getElementById('sc').textContent=sc;document.getElementById('tr').textContent=tr;document.getElementById('bs').textContent=bs;
        X.fillStyle='#091124';X.fillRect(0,0,760,400);X.fillStyle='#1e293b';X.fillRect(0,310,760,90);
        rails.forEach(r=>{X.fillStyle='#38bdf8';X.fillRect(r.x,r.y,r.w,6);});
        obs.forEach(o=>{X.fillStyle='#f43f5e';X.fillRect(o.x-o.w/2,310-o.h,o.w,o.h);});
        X.save();X.translate(150,py-6);X.rotate(rot);X.fillStyle='#ec4899';X.fillRect(-20,-4,40,7);X.restore();
        X.fillStyle='#f8fafc';X.fillRect(142,py-36,16,28);
        if(state!=='PLAYING'){X.fillStyle='rgba(4,9,20,0.8)';X.fillRect(0,0,760,400);X.fillStyle='#fff';X.font='800 30px sans-serif';X.textAlign='center';X.fillText(state==='TITLE'?'SKATEYARD PRO':'BAILED — SCORE '+sc,380,180);X.fillStyle='#cbd5e1';X.font='600 14px sans-serif';X.fillText('Space / Up Ollie · F / Kickflip in Mid-Air · Grind Blue Rails',380,220);}
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);`
    );
  }

  if (slug === 'trench-mech-defense' || slug === 'tower-siege-tactics') {
    const isTower = slug === 'tower-siege-tactics';
    return wrapHtml(title, '#10b981',
      `<div class="hud"><div class="hud-m"><span>Credits: $<b id="cr">150</b></span><span>Wave: <b id="wv">1</b></span><span>Base HP: <b id="hp">100</b></span></div><button class="btn pri" onclick="resetGame()">Restart</button></div>
      <div class="stage"><canvas id="c" width="760" height="400"></canvas></div>
      <div class="tbar"><button class="tb act" onclick="deploy(0)">Pulse Unit ($50)</button><button class="tb" onclick="deploy(1)">Heavy Mech ($100)</button><button class="tb" onclick="repairBase()">Repair ($40)</button></div>`,
      `const C=document.getElementById('c'),X=C.getContext('2d');
      let cr=150,wv=1,hp=100,allies=[],foes=[],shots=[],state='TITLE',spawnT=0;
      function resetGame(){cr=150;wv=1;hp=100;allies=[];foes=[];shots=[];state='PLAYING';}
      function deploy(kind){if(state!=='PLAYING'){resetGame();return;}const cost=kind===0?50:100;if(cr<cost)return;cr-=cost;
        const slot=allies.length%6;
        allies.push({x:${isTower ? '170+slot*85' : '110+(slot%2)*45'},y:${isTower ? 'slot%2?120:280' : '90+slot*45'},hp:kind===0?80:220,dmg:kind===0?14:28,cd:0,col:kind===0?'#38bdf8':'#10b981',isMobile:${!isTower}});
        SFX.tone(480,0.08,'sine',0.07);
      }
      function repairBase(){if(state==='PLAYING'&&cr>=40){cr-=40;hp=Math.min(100,hp+25);SFX.tone(600,0.1,'triangle',0.06);}}
      C.addEventListener('pointerdown',()=>{if(state!=='PLAYING')resetGame();});
      let last=performance.now();
      function loop(now){
        const dt=Math.min(0.05,(now-last)/1000); last=now;
        if(state==='PLAYING'){
          cr+=8*dt; spawnT-=dt;
          if(spawnT<=0){spawnT=Math.max(0.8,2.5-wv*0.15);foes.push({x:760,y:80+Math.random()*240,hp:35+wv*14,sp:42+wv*4});if(Math.random()<0.15)wv++;}
          for(const a of allies){
            if(a.isMobile&&a.x<420)a.x+=18*dt;
            a.cd-=dt;if(a.cd<=0&&foes.length){const t=foes[0];a.cd=0.55;shots.push({x:a.x+14,y:a.y,vx:340,vy:(t.y-a.y)*0.8,dmg:a.dmg});SFX.tone(540,0.04,'square',0.03);}
          }
          shots=shots.filter(s=>{s.x+=s.vx*dt;s.y+=s.vy*dt;for(const f of foes){if(Math.hypot(f.x-s.x,f.y-s.y)<18){f.hp-=s.dmg;return false;}}return s.x<770;});
          for(let i=foes.length-1;i>=0;i--){const f=foes[i];if(f.hp<=0){cr+=20;foes.splice(i,1);continue;}f.x-=f.sp*dt;if(f.x<38){hp-=15;foes.splice(i,1);SFX.tone(110,0.15,'sawtooth',0.09);if(hp<=0){hp=0;state='OVER';}}}
        }
        document.getElementById('cr').textContent=Math.floor(cr);document.getElementById('wv').textContent=wv;document.getElementById('hp').textContent=Math.ceil(hp);
        X.fillStyle='#070f1d';X.fillRect(0,0,760,400);
        X.fillStyle='#10b981';X.fillRect(10,30,24,340);
        allies.forEach(a=>{X.fillStyle=a.col;X.fillRect(a.x-14,a.y-14,28,28);});
        foes.forEach(f=>{X.fillStyle='#ef4444';X.beginPath();X.arc(f.x,f.y,13,0,Math.PI*2);X.fill();});
        shots.forEach(s=>{X.fillStyle='#facc15';X.fillRect(s.x-4,s.y-3,8,6);});
        if(state!=='PLAYING'){X.fillStyle='rgba(4,9,20,0.8)';X.fillRect(0,0,760,400);X.fillStyle='#fff';X.font='800 30px sans-serif';X.textAlign='center';X.fillText(state==='TITLE'?${JSON.stringify(title.toUpperCase())}:'BASE OVERRUN AT WAVE '+wv,380,180);X.fillStyle='#cbd5e1';X.font='600 14px sans-serif';X.fillText('Tap Canvas to Start · Deploy Pulse Units & Heavy Mechs Below',380,220);}
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);`
    );
  }

  if (slug === 'prism-breakout') {
    return wrapHtml(title, '#38bdf8',
      `<div class="hud"><div class="hud-m"><span>Score: <b id="sc">0</b></span><span>Lives: <b id="lv">3</b></span></div><button class="btn pri" onclick="resetGame()">Restart</button></div>
      <div class="stage"><canvas id="c" width="760" height="420"></canvas></div>`,
      `const C=document.getElementById('c'),X=C.getContext('2d');
      let pad=380,ball={x:380,y:340,vx:220,vy:-250},bricks=[],sc=0,lv=3,state='TITLE',keys={};
      function resetGame(){pad=380;ball={x:380,y:340,vx:220,vy:-260};sc=0;lv=3;bricks=[];const cols=['#ec4899','#f59e0b','#10b981','#38bdf8','#a855f7'];for(let r=0;r<5;r++)for(let c=0;c<10;c++)bricks.push({x:58+c*66,y:50+r*28,w:58,h:18,col:cols[r]});state='PLAYING';}
      resetGame(); state='TITLE';
      document.addEventListener('keydown',e=>{keys[e.key]=true;if(e.key===' '&&state!=='PLAYING')resetGame();});
      document.addEventListener('keyup',e=>{keys[e.key]=false;});
      C.addEventListener('pointermove',e=>{const r=C.getBoundingClientRect();pad=Math.max(55,Math.min(705,(e.clientX-r.left)*(760/r.width)));});
      C.addEventListener('pointerdown',()=>{if(state!=='PLAYING')resetGame();});
      let last=performance.now();
      function loop(now){
        const dt=Math.min(0.05,(now-last)/1000); last=now;
        if(state==='PLAYING'){
          pad=Math.max(55,Math.min(705,pad+(((keys.ArrowRight||keys.d)?1:0)-((keys.ArrowLeft||keys.a)?1:0))*420*dt));
          ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
          if(ball.x<12||ball.x>748){ball.vx*=-1;SFX.tone(320,0.04,'sine',0.04);}
          if(ball.y<12){ball.vy*=-1;SFX.tone(320,0.04,'sine',0.04);}
          if(ball.y>376&&ball.y<396&&Math.abs(ball.x-pad)<60&&ball.vy>0){ball.vy=-Math.abs(ball.vy);ball.vx=(ball.x-pad)*6.2;SFX.tone(480,0.05,'triangle',0.06);}
          for(let i=bricks.length-1;i>=0;i--){const b=bricks[i];if(ball.x>b.x&&ball.x<b.x+b.w&&ball.y>b.y&&ball.y<b.y+b.h){bricks.splice(i,1);ball.vy*=-1;sc+=50;SFX.tone(620,0.06,'sine',0.06);if(!bricks.length)state='WON';break;}}
          if(ball.y>430){lv--;if(lv<=0)state='OVER';else ball={x:pad,y:340,vx:220,vy:-260};}
        }
        document.getElementById('sc').textContent=sc;document.getElementById('lv').textContent=lv;
        X.fillStyle='#050a18';X.fillRect(0,0,760,420);
        bricks.forEach(b=>{X.fillStyle=b.col;X.fillRect(b.x,b.y,b.w,b.h);});
        X.fillStyle='#38bdf8';X.fillRect(pad-55,382,110,12);
        X.fillStyle='#fff';X.beginPath();X.arc(ball.x,ball.y,8,0,Math.PI*2);X.fill();
        if(state!=='PLAYING'){X.fillStyle='rgba(4,9,20,0.8)';X.fillRect(0,0,760,420);X.fillStyle='#fff';X.font='800 30px sans-serif';X.textAlign='center';X.fillText(state==='TITLE'?'PRISM BREAKOUT':state==='WON'?'STAGE CLEARED!':'GAME OVER — '+sc,380,190);X.fillStyle='#cbd5e1';X.font='600 14px sans-serif';X.fillText('Drag or Arrow Keys to Move Paddle · Tap to Start',380,228);}
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);`
    );
  }

  if (slug === 'gravity-flip-runner') {
    return wrapHtml(title, '#a855f7',
      `<div class="hud"><div class="hud-m"><span>Score: <b id="sc">0</b></span><span>Best: <b id="bs">0</b></span></div><button class="btn pri" onclick="resetGame()">Restart</button></div>
      <div class="stage"><canvas id="c" width="760" height="400"></canvas></div>`,
      `const C=document.getElementById('c'),X=C.getContext('2d');
      let py=300,grav=1,sc=0,bs=0,gates=[],sp=290,state='TITLE';
      function resetGame(){py=300;grav=1;sc=0;sp=290;gates=[{x:540,top:true},{x:780,top:false}];state='PLAYING';}
      function flip(){if(state!=='PLAYING'){resetGame();return;}grav*=-1;SFX.tone(grav<0?560:320,0.07,'sine',0.06);}
      document.addEventListener('keydown',e=>{if(e.key===' '||e.key==='ArrowUp'||e.key==='ArrowDown')flip();});
      C.addEventListener('pointerdown',flip);
      let last=performance.now();
      function loop(now){
        const dt=Math.min(0.05,(now-last)/1000); last=now;
        if(state==='PLAYING'){
          sp=Math.min(540,sp+7*dt);sc+=Math.floor(sp*dt*0.18);
          py=Math.max(70,Math.min(330,py+grav*490*dt));
          gates.forEach(g=>g.x-=sp*dt);
          if(gates[gates.length-1].x<480)gates.push({x:780+Math.random()*140,top:Math.random()<0.5});
          gates=gates.filter(g=>g.x>-40);
          for(const g of gates){if(Math.abs(g.x-160)<20){if((g.top&&py<195)||(!g.top&&py>205)){bs=Math.max(bs,sc);SFX.tone(100,0.22,'sawtooth',0.1);state='OVER';}}}
        }
        document.getElementById('sc').textContent=sc;document.getElementById('bs').textContent=bs;
        X.fillStyle='#080b18';X.fillRect(0,0,760,400);
        X.fillStyle='#1e1b4b';X.fillRect(0,0,760,55);X.fillRect(0,345,760,55);
        gates.forEach(g=>{X.fillStyle='#f43f5e';X.fillRect(g.x-12,g.top?55:210,24,135);});
        X.fillStyle='#a855f7';X.fillRect(146,py-16,28,32);
        if(state!=='PLAYING'){X.fillStyle='rgba(4,9,20,0.8)';X.fillRect(0,0,760,400);X.fillStyle='#fff';X.font='800 30px sans-serif';X.textAlign='center';X.fillText(state==='TITLE'?'GRAVITY FLIP RUNNER':'CRASHED — '+sc,380,180);X.fillStyle='#cbd5e1';X.font='600 14px sans-serif';X.fillText('Tap or Press Space to Flip Gravity',380,220);}
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);`
    );
  }

  if (slug === 'cyber-pong-overdrive') {
    return wrapHtml(title, '#10b981',
      `<div class="hud"><div class="hud-m"><span>You: <b id="s1">0</b></span><span>CPU: <b id="s2">0</b></span></div><button class="btn pri" onclick="resetGame()">Restart</button></div>
      <div class="stage"><canvas id="c" width="760" height="400"></canvas></div>`,
      `const C=document.getElementById('c'),X=C.getContext('2d');
      let p1=200,p2=200,b={x:380,y:200,vx:310,vy:170},s1=0,s2=0,state='TITLE',keys={};
      function resetGame(){p1=200;p2=200;b={x:380,y:200,vx:320,vy:160};s1=0;s2=0;state='PLAYING';}
      document.addEventListener('keydown',e=>{keys[e.key]=true;if(e.key===' '&&state!=='PLAYING')resetGame();});
      document.addEventListener('keyup',e=>{keys[e.key]=false;});
      C.addEventListener('pointermove',e=>{const r=C.getBoundingClientRect();p1=Math.max(45,Math.min(355,(e.clientY-r.top)*(400/r.height)));});
      C.addEventListener('pointerdown',()=>{if(state!=='PLAYING')resetGame();});
      let last=performance.now();
      function loop(now){
        const dt=Math.min(0.05,(now-last)/1000); last=now;
        if(state==='PLAYING'){
          p1=Math.max(45,Math.min(355,p1+(((keys.ArrowDown||keys.s)?1:0)-((keys.ArrowUp||keys.w)?1:0))*360*dt));
          p2+=Math.max(-290*dt,Math.min(290*dt,b.y-p2));
          b.x+=b.vx*dt;b.y+=b.vy*dt;
          if(b.y<12||b.y>388){b.vy*=-1;b.y=Math.max(12,Math.min(388,b.y));}
          if(b.x<42&&b.x>24&&Math.abs(b.y-p1)<52&&b.vx<0){b.vx=-b.vx*1.06;b.vy=(b.y-p1)*6;SFX.tone(480,0.05,'sine',0.06);}
          if(b.x>718&&b.x<736&&Math.abs(b.y-p2)<52&&b.vx>0){b.vx=-b.vx*1.06;b.vy=(b.y-p2)*6;SFX.tone(360,0.05,'sine',0.06);}
          if(b.x<0){s2++;b={x:380,y:200,vx:300,vy:140};if(s2>=7)state='OVER';}
          if(b.x>760){s1++;b={x:380,y:200,vx:-300,vy:140};if(s1>=7)state='WON';}
        }
        document.getElementById('s1').textContent=s1;document.getElementById('s2').textContent=s2;
        X.fillStyle='#040a14';X.fillRect(0,0,760,400);
        X.strokeStyle='rgba(255,255,255,0.12)';X.setLineDash([10,10]);X.beginPath();X.moveTo(380,0);X.lineTo(380,400);X.stroke();X.setLineDash([]);
        X.fillStyle='#10b981';X.fillRect(26,p1-45,14,90);
        X.fillStyle='#ef4444';X.fillRect(720,p2-45,14,90);
        X.fillStyle='#fff';X.beginPath();X.arc(b.x,b.y,9,0,Math.PI*2);X.fill();
        if(state!=='PLAYING'){X.fillStyle='rgba(4,9,20,0.8)';X.fillRect(0,0,760,400);X.fillStyle='#fff';X.font='800 30px sans-serif';X.textAlign='center';X.fillText(state==='TITLE'?'CYBER PONG OVERDRIVE':state==='WON'?'VICTORY 7!':'CPU WINS',380,180);X.fillStyle='#cbd5e1';X.font='600 14px sans-serif';X.fillText('Drag or Up/Down Arrows to Move · First to 7 Wins · Tap to Play',380,220);}
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);`
    );
  }

  return null;
}
