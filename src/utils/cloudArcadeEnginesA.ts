// Original HTML5 Canvas standalone game builders (Action, Racing, Fighting, 3D Raycaster, Sports, Open World)
// Self-contained srcDoc HTML documents with keyboard + multi-touch iPad controls & Web Audio SFX.

function wrapGameHtml(title: string, accent: string, cssExtra: string, bodyMarkup: string, scriptCode: string): string {
  const safeTitle = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>${safeTitle}</title>
<style>
  * { box-sizing: border-box; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
  html, body {
    margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden;
    background: #040914; color: #f8fafc;
    font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif;
  }
  .shell { display: flex; flex-direction: column; width: 100%; height: 100%; }
  .hud {
    height: 46px; padding: 0 14px; display: flex; align-items: center; justify-content: space-between;
    background: #081122; border-bottom: 1px solid rgba(255,255,255,0.09); font-size: 13px; font-weight: 700;
    flex-shrink: 0; gap: 10px;
  }
  .hud-metrics { display: flex; align-items: center; gap: 16px; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .hud-actions { display: flex; align-items: center; gap: 8px; }
  .btn {
    border: 1px solid rgba(255,255,255,0.14); background: #101e36; color: #f8fafc;
    border-radius: 9px; padding: 6px 12px; font-size: 12px; font-weight: 700; cursor: pointer;
    min-height: 32px;
  }
  .btn.pri { background: ${accent}; color: #04150e; border: 0; font-weight: 800; }
  .stage { position: relative; flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; background: #030712; }
  canvas { display: block; max-width: 100%; max-height: 100%; touch-action: none; }
  .touch-bar {
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
    padding: 8px 12px; background: #070e1c; border-top: 1px solid rgba(255,255,255,0.08); flex-shrink: 0;
  }
  .t-group { display: flex; gap: 6px; align-items: center; }
  .tbtn {
    min-width: 48px; min-height: 42px; padding: 0 12px; border-radius: 10px;
    background: #12213b; border: 1px solid rgba(255,255,255,0.14); color: #f8fafc;
    font-size: 12px; font-weight: 800; cursor: pointer; touch-action: manipulation;
  }
  .tbtn:active { background: ${accent}; color: #04150e; }
  .tbtn.act { background: ${accent}; color: #04150e; border: 0; }
  ${cssExtra}
</style>
</head>
<body>
<div class="shell">
${bodyMarkup}
</div>
<script>
const SFX = (() => {
  let ctx = null, muted = false;
  function ensure() {
    if (muted) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }
  return {
    toggleMute() { muted = !muted; return muted; },
    tone(freq, dur, type, vol) {
      const c = ensure(); if (!c) return;
      try {
        const o = c.createOscillator(), g = c.createGain();
        o.type = type || 'triangle';
        o.frequency.setValueAtTime(freq, c.currentTime);
        g.gain.setValueAtTime(vol || 0.08, c.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + (dur || 0.1));
        o.connect(g); g.connect(c.destination);
        o.start(); o.stop(c.currentTime + (dur || 0.1));
      } catch(e) {}
    }
  };
})();
function bindHold(id, onSet) {
  const el = document.getElementById(id); if (!el) return;
  const start = (e) => { e.preventDefault(); onSet(true); };
  const end = (e) => { e.preventDefault(); onSet(false); };
  el.addEventListener('pointerdown', start);
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  el.addEventListener('pointerleave', end);
}
${scriptCode}
</script>
</body>
</html>`;
}

export function buildEngineGroupA(slug: string, title: string): string | null {
  if (slug === 'neon-grid-drift') {
    return wrapGameHtml(
      title,
      '#10b981',
      '',
      `<div class="hud">
        <div class="hud-metrics"><span>Score: <b id="sc">0</b></span><span>Speed: <b id="sp">0</b> mph</span><span>Nitro: <b id="nt">100</b>%</span></div>
        <div class="hud-actions"><button class="btn" id="muteBtn">Sound</button><button class="btn pri" onclick="resetGame()">Restart</button></div>
      </div>
      <div class="stage"><canvas id="c" width="760" height="440"></canvas></div>
      <div class="touch-bar">
        <div class="t-group"><button class="tbtn" id="tl">Left</button><button class="tbtn" id="tr">Right</button></div>
        <div class="t-group"><button class="tbtn act" id="tn">Nitro</button><button class="tbtn" id="tb">Brake</button></div>
      </div>`,
      `const C=document.getElementById('c'),X=C.getContext('2d');
      let px=0,speed=120,score=0,nitro=100,best=0,state='TITLE',curve=0,curveT=0,dist=0,cars=[],keys={};
      function resetGame(){px=0;speed=135;score=0;nitro=100;cars=[];dist=0;state='PLAYING';spawnWave();}
      function spawnWave(){for(let i=0;i<6;i++)cars.push({lane:(Math.floor(Math.random()*3)-1)*0.65,z:180+i*150,col:['#38bdf8','#f59e0b','#ec4899','#a855f7'][i%4],sp:75+Math.random()*35});}
      document.addEventListener('keydown',e=>{keys[e.key]=true;if(e.key===' '&&state!=='PLAYING')resetGame();});
      document.addEventListener('keyup',e=>{keys[e.key]=false;});
      bindHold('tl',v=>keys.ArrowLeft=v); bindHold('tr',v=>keys.ArrowRight=v); bindHold('tn',v=>keys.Shift=v); bindHold('tb',v=>keys.ArrowDown=v);
      document.getElementById('muteBtn').onclick=()=>{document.getElementById('muteBtn').textContent=SFX.toggleMute()?'Muted':'Sound';};
      C.addEventListener('pointerdown',()=>{if(state!=='PLAYING')resetGame();});
      let last=performance.now();
      function loop(now){
        const dt=Math.min(0.05,(now-last)/1000); last=now;
        if(state==='PLAYING'){
          const boost=(keys.Shift||keys.ArrowUp||keys.w)&&nitro>4;
          const brake=keys.ArrowDown||keys.s;
          if(boost){speed=Math.min(285,speed+180*dt);nitro=Math.max(0,nitro-34*dt);}
          else if(brake){speed=Math.max(70,speed-220*dt);nitro=Math.min(100,nitro+18*dt);}
          else{speed+=(165-speed)*1.5*dt;nitro=Math.min(100,nitro+12*dt);}
          if(keys.ArrowLeft||keys.a)px-=1.65*dt;
          if(keys.ArrowRight||keys.d)px+=1.65*dt;
          px=Math.max(-1.12,Math.min(1.12,px));
          if(Math.abs(px)>0.96)speed=Math.max(85,speed-90*dt);
          dist+=speed*dt; score+=Math.floor(speed*dt*0.45);
          if(Math.floor(dist/600)>Math.floor((dist-speed*dt)/600))curveT=(Math.random()-0.5)*1.4;
          curve+=(curveT-curve)*dt;
          px-=curve*0.28*dt*(speed/160);
          for(const cr of cars){
            cr.z-=(speed-cr.sp)*dt*1.4;
            if(cr.z<14&&cr.z>-12&&Math.abs(cr.lane-px)<0.38){SFX.tone(110,0.25,'sawtooth',0.14);best=Math.max(best,score);state='OVER';}
            if(cr.z<-25){cr.z=680+Math.random()*240;cr.lane=(Math.floor(Math.random()*3)-1)*0.65;score+=45;SFX.tone(520,0.06,'sine',0.04);}
          }
        }
        document.getElementById('sc').textContent=score;
        document.getElementById('sp').textContent=Math.round(speed);
        document.getElementById('nt').textContent=Math.round(nitro);
        X.fillStyle='#050814';X.fillRect(0,0,760,440);
        const sky=X.createLinearGradient(0,0,0,210);sky.addColorStop(0,'#060b1d');sky.addColorStop(1,'#1e1b4b');X.fillStyle=sky;X.fillRect(0,0,760,210);
        X.fillStyle='#f59e0b';X.beginPath();X.arc(380+curve*40,145,44,0,Math.PI*2);X.fill();
        X.fillStyle='#060b16';X.fillRect(0,210,760,230);
        for(let y=210;y<440;y+=4){
          const p=(y-210)/230, w=85+p*480, cx=380+curve*140*(1-p)*(1-p)-px*180*p;
          const stripe=Math.floor(dist*0.18+280/(y-206))%2===0;
          X.fillStyle=stripe?'#0b1628':'#0e1b30';X.fillRect(cx-w/2,y,w,4);
          X.fillStyle=stripe?'#10b981':'#0f766e';X.fillRect(cx-w/2-10,y,10,4);X.fillRect(cx+w/2,y,10,4);
          if(stripe){X.fillStyle='rgba(255,255,255,0.45)';X.fillRect(cx-w*0.17,y,3,4);X.fillRect(cx+w*0.17,y,3,4);}
        }
        cars.slice().sort((a,b)=>b.z-a.z).forEach(cr=>{
          if(cr.z<=4||cr.z>720)return;
          const p=Math.max(0.05,1-cr.z/720), sy=212+p*p*205, sc=0.22+p*0.95;
          const sx=380+(cr.lane-px)*230*p*p+curve*120*(1-p)*(1-p);
          const cw=76*sc, ch=40*sc;
          X.fillStyle=cr.col;X.fillRect(sx-cw/2,sy-ch,cw,ch);
          X.fillStyle='#091326';X.fillRect(sx-cw*0.36,sy-ch*0.86,cw*0.72,ch*0.36);
          X.fillStyle='#ef4444';X.fillRect(sx-cw*0.42,sy-ch*0.3,cw*0.2,ch*0.18);X.fillRect(sx+cw*0.22,sy-ch*0.3,cw*0.2,ch*0.18);
        });
        const pcx=380, pcy=392;
        X.fillStyle='#10b981';X.fillRect(pcx-42,pcy-34,84,34);
        X.fillStyle='#064e3b';X.fillRect(pcx-30,pcy-30,60,14);
        X.fillStyle='#fef08a';X.fillRect(pcx-36,pcy-14,16,8);X.fillRect(pcx+20,pcy-14,16,8);
        if(state!=='PLAYING'){
          X.fillStyle='rgba(4,9,20,0.78)';X.fillRect(0,0,760,440);
          X.fillStyle='#fff';X.font='800 32px sans-serif';X.textAlign='center';
          X.fillText(state==='TITLE'?'NEON GRID DRIFT':'CRASHED — BEST '+best,380,195);
          X.fillStyle='#94a3b8';X.font='600 15px sans-serif';
          X.fillText('Arrow Keys / A-D to steer · Shift / Nitro for boost · Tap to Race',380,235);
        }
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);`
    );
  }

  if (slug === 'iron-fist-arena') {
    return wrapGameHtml(
      title,
      '#f59e0b',
      '',
      `<div class="hud">
        <div class="hud-metrics"><span>P1 HP: <b id="p1h">100</b></span><span>Round Wins: <b id="rw">0</b></span><span>CPU HP: <b id="p2h">100</b></span></div>
        <div class="hud-actions"><button class="btn" id="muteBtn">Sound</button><button class="btn pri" onclick="resetMatch()">New Match</button></div>
      </div>
      <div class="stage"><canvas id="c" width="760" height="420"></canvas></div>
      <div class="touch-bar">
        <div class="t-group"><button class="tbtn" id="tl">Left</button><button class="tbtn" id="tr">Right</button><button class="tbtn" id="tj">Jump</button></div>
        <div class="t-group"><button class="tbtn act" id="tp">Punch</button><button class="tbtn act" id="tk">Kick</button><button class="tbtn" id="tg">Guard</button></div>
      </div>`,
      `const C=document.getElementById('c'),X=C.getContext('2d');
      let p1,p2,wins=0,state='TITLE',keys={},particles=[],aiTimer=0;
      function makeFighter(x,dir,col){return{x,y:330,vx:0,vy:0,dir,hp:100,energy:40,act:'idle',timer:0,guard:false,col,hitDone:false};}
      function resetMatch(){p1=makeFighter(210,1,'#38bdf8');p2=makeFighter(550,-1,'#ef4444');particles=[];state='PLAYING';}
      p1=makeFighter(210,1,'#38bdf8');p2=makeFighter(550,-1,'#ef4444');
      document.addEventListener('keydown',e=>{keys[e.key]=true;if(e.key===' '&&state!=='PLAYING')resetMatch();if(state==='PLAYING'){if(e.key==='j'||e.key==='z')attack(p1,'punch');if(e.key==='k'||e.key==='x')attack(p1,'kick');if(e.key==='ArrowUp'||e.key==='w')jump(p1);}});
      document.addEventListener('keyup',e=>{keys[e.key]=false;});
      bindHold('tl',v=>keys.ArrowLeft=v); bindHold('tr',v=>keys.ArrowRight=v); bindHold('tg',v=>keys.ArrowDown=v);
      document.getElementById('tj').addEventListener('pointerdown',()=>{if(state!=='PLAYING')resetMatch();else jump(p1);});
      document.getElementById('tp').addEventListener('pointerdown',()=>{if(state!=='PLAYING')resetMatch();else attack(p1,'punch');});
      document.getElementById('tk').addEventListener('pointerdown',()=>{if(state!=='PLAYING')resetMatch();else attack(p1,'kick');});
      document.getElementById('muteBtn').onclick=()=>{document.getElementById('muteBtn').textContent=SFX.toggleMute()?'Muted':'Sound';};
      C.addEventListener('pointerdown',()=>{if(state!=='PLAYING')resetMatch();});
      function jump(f){if(f.y>=329){f.vy=-470;SFX.tone(260,0.08,'sine',0.06);}}
      function attack(f,kind){if(f.timer>0)return;f.act=kind;f.timer=kind==='punch'?0.22:0.32;f.hitDone=false;SFX.tone(kind==='punch'?340:210,0.07,'square',0.05);}
      function spawnSparks(x,y,col){for(let i=0;i<10;i++)particles.push({x,y,vx:(Math.random()-0.5)*260,vy:(Math.random()-0.5)*220,life:0.3,col});}
      let last=performance.now();
      function loop(now){
        const dt=Math.min(0.05,(now-last)/1000); last=now;
        if(state==='PLAYING'){
          p1.guard=Boolean(keys.ArrowDown||keys.s);
          if(p1.timer<=0&&!p1.guard){p1.vx=((keys.ArrowRight||keys.d)?1:0)*240-((keys.ArrowLeft||keys.a)?1:0)*240;}else p1.vx*=0.82;
          p1.dir=p2.x>=p1.x?1:-1; p2.dir=p1.x>=p2.x?1:-1;
          aiTimer-=dt;
          const dist=Math.abs(p2.x-p1.x);
          p2.guard=p1.timer>0&&dist<115&&Math.random()<0.45;
          if(p2.timer<=0){
            if(dist>105)p2.vx=p2.dir*185;
            else if(aiTimer<=0){p2.vx=0;attack(p2,Math.random()<0.55?'punch':'kick');aiTimer=0.45+Math.random()*0.4;}
            else p2.vx=(Math.random()-0.5)*90;
          }
          for(const [atk,def] of [[p1,p2],[p2,p1]]){
            atk.x=Math.max(60,Math.min(700,atk.x+atk.vx*dt));
            atk.vy+=1150*dt; atk.y=Math.min(330,atk.y+atk.vy*dt); if(atk.y>=330)atk.vy=0;
            if(atk.timer>0){atk.timer-=dt;if(!atk.hitDone&&atk.timer<0.15){const reach=atk.act==='kick'?105:85;if(Math.abs(def.x-atk.x)<reach&&Math.abs(def.y-atk.y)<75){atk.hitDone=true;const dmg=def.guard?3:(atk.act==='kick'?14:10);def.hp=Math.max(0,def.hp-dmg);def.vx=atk.dir*(def.guard?90:210);spawnSparks(def.x,def.y-55,def.guard?'#94a3b8':'#facc15');SFX.tone(def.guard?180:95,0.12,'sawtooth',0.12);}}if(atk.timer<=0)atk.act='idle';}
          }
          if(p1.hp<=0){state='LOST';} else if(p2.hp<=0){wins++;state='WON';}
        }
        particles=particles.filter(pt=>{pt.x+=pt.vx*dt;pt.y+=pt.vy*dt;pt.life-=dt;return pt.life>0;});
        document.getElementById('p1h').textContent=p1.hp;document.getElementById('p2h').textContent=p2.hp;document.getElementById('rw').textContent=wins;
        X.fillStyle='#090d1a';X.fillRect(0,0,760,420);
        X.fillStyle='#131e36';X.fillRect(0,330,760,90);
        X.strokeStyle='rgba(245,158,11,0.35)';X.lineWidth=2;X.beginPath();X.moveTo(0,330);X.lineTo(760,330);X.stroke();
        // Health bars
        X.fillStyle='#1e293b';X.fillRect(40,24,270,16);X.fillRect(450,24,270,16);
        X.fillStyle='#38bdf8';X.fillRect(40,24,270*(p1.hp/100),16);
        X.fillStyle='#ef4444';X.fillRect(450+270*(1-p2.hp/100),24,270*(p2.hp/100),16);
        for(const f of [p1,p2]){
          X.fillStyle=f.col;X.fillRect(f.x-18,f.y-74,36,52);
          X.fillStyle='#fde68a';X.beginPath();X.arc(f.x,f.y-88,14,0,Math.PI*2);X.fill();
          X.fillStyle=f.col;X.fillRect(f.x-16,f.y-22,12,22);X.fillRect(f.x+4,f.y-22,12,22);
          if(f.guard){X.strokeStyle='#e2e8f0';X.lineWidth=4;X.beginPath();X.moveTo(f.x+f.dir*20,f.y-75);X.lineTo(f.x+f.dir*20,f.y-35);X.stroke();}
          else if(f.act==='punch'){X.fillStyle='#facc15';X.fillRect(f.x+f.dir*14,f.y-64,f.dir*42,12);}
          else if(f.act==='kick'){X.fillStyle='#f97316';X.fillRect(f.x+f.dir*14,f.y-38,f.dir*52,14);}
        }
        particles.forEach(pt=>{X.fillStyle=pt.col;X.fillRect(pt.x-3,pt.y-3,6,6);});
        if(state!=='PLAYING'){
          X.fillStyle='rgba(4,9,20,0.75)';X.fillRect(0,0,760,420);
          X.fillStyle='#fff';X.font='800 32px sans-serif';X.textAlign='center';
          X.fillText(state==='TITLE'?'IRON FIST ARENA':state==='WON'?'KNOCKOUT VICTORY!':'DEFEATED',380,185);
          X.fillStyle='#94a3b8';X.font='600 14px sans-serif';
          X.fillText('A/D Move · W Jump · S Guard · J/Z Punch · K/X Kick · Tap to Fight',380,225);
        }
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);`
    );
  }

  if (slug === 'starfall-raycaster') {
    return wrapGameHtml(
      title,
      '#38bdf8',
      '',
      `<div class="hud">
        <div class="hud-metrics"><span>Wave: <b id="wv">1</b></span><span>HP: <b id="hp">100</b></span><span>Kills: <b id="kl">0</b></span></div>
        <div class="hud-actions"><button class="btn" id="muteBtn">Sound</button><button class="btn pri" onclick="resetGame()">Restart</button></div>
      </div>
      <div class="stage"><canvas id="c" width="640" height="360"></canvas></div>
      <div class="touch-bar">
        <div class="t-group"><button class="tbtn" id="tl">Turn L</button><button class="tbtn" id="tf">Fwd</button><button class="tbtn" id="tb">Back</button><button class="tbtn" id="tr">Turn R</button></div>
        <div class="t-group"><button class="tbtn act" id="tfir">FIRE</button></div>
      </div>`,
      `const C=document.getElementById('c'),X=C.getContext('2d');
      const MAP=[
        [1,1,1,1,1,1,1,1,1,1],
        [1,0,0,0,0,0,2,0,0,1],
        [1,0,2,0,0,0,0,0,0,1],
        [1,0,0,0,1,1,0,2,0,1],
        [1,0,0,0,0,0,0,0,0,1],
        [1,0,2,0,0,2,0,0,0,1],
        [1,0,0,0,0,0,0,1,0,1],
        [1,1,1,1,1,1,1,1,1,1]
      ];
      let px=1.5,py=1.5,pa=0,hp=100,kills=0,wave=1,flash=0,droids=[],keys={},state='TITLE',cooldown=0;
      function spawnWave(){droids=[];for(let i=0;i<3+wave*2;i++){let ex,ey;do{ex=1.5+Math.floor(Math.random()*8);ey=1.5+Math.floor(Math.random()*6);}while(MAP[Math.floor(ey)][Math.floor(ex)]||Math.hypot(ex-px,ey-py)<2.2);droids.push({x:ex,y:ey,hp:2+Math.floor(wave/2)});}}
      function resetGame(){px=1.5;py=1.5;pa=0.3;hp=100;kills=0;wave=1;state='PLAYING';spawnWave();}
      function fire(){if(state!=='PLAYING'||cooldown>0)return;cooldown=0.22;flash=0.14;SFX.tone(680,0.08,'sawtooth',0.09);
        let best=null,bestD=99;
        for(const d of droids){const dx=d.x-px,dy=d.y-py,dist=Math.hypot(dx,dy);let diff=Math.atan2(dy,dx)-pa;while(diff>Math.PI)diff-=Math.PI*2;while(diff<-Math.PI)diff+=Math.PI*2;if(Math.abs(diff)<0.16&&dist<bestD){bestD=dist;best=d;}}
        if(best){best.hp--;SFX.tone(240,0.1,'square',0.09);if(best.hp<=0){kills++;droids=droids.filter(x=>x!==best);if(!droids.length){wave++;hp=Math.min(100,hp+25);spawnWave();}}}
      }
      document.addEventListener('keydown',e=>{keys[e.key]=true;if(e.key===' '){if(state!=='PLAYING')resetGame();else fire();}});
      document.addEventListener('keyup',e=>{keys[e.key]=false;});
      bindHold('tl',v=>keys.ArrowLeft=v);bindHold('tr',v=>keys.ArrowRight=v);bindHold('tf',v=>keys.ArrowUp=v);bindHold('tb',v=>keys.ArrowDown=v);
      document.getElementById('tfir').addEventListener('pointerdown',()=>{if(state!=='PLAYING')resetGame();else fire();});
      C.addEventListener('pointerdown',()=>{if(state!=='PLAYING')resetGame();else fire();});
      document.getElementById('muteBtn').onclick=()=>{document.getElementById('muteBtn').textContent=SFX.toggleMute()?'Muted':'Sound';};
      let last=performance.now();
      function loop(now){
        const dt=Math.min(0.05,(now-last)/1000); last=now;
        if(cooldown>0)cooldown-=dt; if(flash>0)flash-=dt;
        if(state==='PLAYING'){
          if(keys.ArrowLeft||keys.a)pa-=2.3*dt;
          if(keys.ArrowRight||keys.d)pa+=2.3*dt;
          const mv=((keys.ArrowUp||keys.w)?1:0)-((keys.ArrowDown||keys.s)?1:0);
          if(mv){const nx=px+Math.cos(pa)*mv*3.1*dt, ny=py+Math.sin(pa)*mv*3.1*dt;
            if(!MAP[Math.floor(py)][Math.floor(nx)])px=nx;
            if(!MAP[Math.floor(ny)][Math.floor(px)])py=ny;
          }
          for(const d of droids){
            const dist=Math.hypot(px-d.x,py-d.y), ang=Math.atan2(py-d.y,px-d.x);
            if(dist>0.55){const nx=d.x+Math.cos(ang)*1.05*dt,ny=d.y+Math.sin(ang)*1.05*dt;if(!MAP[Math.floor(ny)][Math.floor(nx)]){d.x=nx;d.y=ny;}}
            else{hp-=28*dt;if(hp<=0){hp=0;state='OVER';SFX.tone(90,0.3,'sawtooth',0.14);}}
          }
        }
        document.getElementById('wv').textContent=wave;document.getElementById('hp').textContent=Math.ceil(hp);document.getElementById('kl').textContent=kills;
        X.fillStyle='#091326';X.fillRect(0,0,640,180);
        X.fillStyle='#13203b';X.fillRect(0,180,640,180);
        const zBuf=new Float32Array(160);
        for(let i=0;i<160;i++){
          const ra=pa-0.55+(i/160)*1.1; let dist=0.05,hit=0;
          while(dist<12){dist+=0.05;const mx=Math.floor(px+Math.cos(ra)*dist),my=Math.floor(py+Math.sin(ra)*dist);if(MAP[my]&&MAP[my][mx]){hit=MAP[my][mx];break;}}
          const corr=dist*Math.cos(ra-pa); zBuf[i]=corr;
          const h=Math.min(340,260/Math.max(0.2,corr)), shade=Math.max(0.2,1-corr/11);
          X.fillStyle=hit===2?'rgba(56,189,248,'+shade+')':'rgba(16,185,129,'+shade+')';
          X.fillRect(i*4,180-h/2,4,h);
        }
        droids.map(d=>({d,dist:Math.hypot(d.x-px,d.y-py)})).sort((a,b)=>b.dist-a.dist).forEach(({d,dist})=>{
          let ang=Math.atan2(d.y-py,d.x-px)-pa; while(ang>Math.PI)ang-=Math.PI*2; while(ang<-Math.PI)ang+=Math.PI*2;
          if(Math.abs(ang)<0.7){const sx=320+(ang/0.55)*320, sz=Math.min(200,190/Math.max(0.3,dist)), col=Math.floor(sx/4);
            if(col>=0&&col<160&&dist<zBuf[col]){X.fillStyle='#ef4444';X.fillRect(sx-sz/2,180-sz/2,sz,sz);X.fillStyle='#fef08a';X.fillRect(sx-sz*0.25,180-sz*0.15,sz*0.5,sz*0.2);}
          }
        });
        // Weapon HUD
        X.fillStyle='#334155';X.fillRect(298,275+(flash>0?10:0),44,85);
        if(flash>0){X.fillStyle='#38bdf8';X.beginPath();X.arc(320,270,22,0,Math.PI*2);X.fill();}
        X.strokeStyle='rgba(255,255,255,0.5)';X.beginPath();X.moveTo(312,180);X.lineTo(328,180);X.moveTo(320,172);X.lineTo(320,188);X.stroke();
        if(state!=='PLAYING'){
          X.fillStyle='rgba(4,9,20,0.8)';X.fillRect(0,0,640,360);
          X.fillStyle='#fff';X.font='800 30px sans-serif';X.textAlign='center';
          X.fillText(state==='TITLE'?'STARFALL RAYCASTER':'DEFEATED AT WAVE '+wave,320,165);
          X.fillStyle='#94a3b8';X.font='600 14px sans-serif';
          X.fillText('WASD / Arrows Move · Space / FIRE Shoot · Tap to Deploy',320,205);
        }
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);`
    );
  }

  if (slug === 'skyline-parkour') {
    return wrapGameHtml(
      title,
      '#ec4899',
      '',
      `<div class="hud">
        <div class="hud-metrics"><span>Distance: <b id="ds">0</b>m</span><span>Best: <b id="bs">0</b>m</span><span>Combo: <b id="cb">x1</b></span></div>
        <div class="hud-actions"><button class="btn" id="muteBtn">Sound</button><button class="btn pri" onclick="resetGame()">Restart</button></div>
      </div>
      <div class="stage"><canvas id="c" width="760" height="400"></canvas></div>
      <div class="touch-bar">
        <div class="t-group"><button class="tbtn act" id="tj">Jump (x2)</button></div>
        <div class="t-group"><button class="tbtn" id="ts">Slide</button></div>
      </div>`,
      `const C=document.getElementById('c'),X=C.getContext('2d');
      let py=230,vy=0,jumps=2,sliding=0,speed=290,dist=0,best=0,combo=1,state='TITLE',roofs=[],hazards=[];
      function resetGame(){py=230;vy=0;jumps=2;sliding=0;speed=290;dist=0;combo=1;roofs=[{x:0,w:420,y:280},{x:490,w:340,y:255},{x:910,w:360,y:290}];hazards=[];state='PLAYING';}
      function doJump(){if(state!=='PLAYING'){resetGame();return;}if(jumps>0){vy=-520;jumps--;sliding=0;SFX.tone(jumps?420:580,0.08,'sine',0.08);}}
      function doSlide(){if(state==='PLAYING'){sliding=0.45;if(vy<0)vy=180;SFX.tone(220,0.06,'triangle',0.05);}}
      document.addEventListener('keydown',e=>{if(e.key===' '||e.key==='ArrowUp'||e.key==='w')doJump();if(e.key==='ArrowDown'||e.key==='s')doSlide();});
      document.getElementById('tj').addEventListener('pointerdown',doJump);
      document.getElementById('ts').addEventListener('pointerdown',doSlide);
      C.addEventListener('pointerdown',doJump);
      document.getElementById('muteBtn').onclick=()=>{document.getElementById('muteBtn').textContent=SFX.toggleMute()?'Muted':'Sound';};
      let last=performance.now();
      function loop(now){
        const dt=Math.min(0.05,(now-last)/1000); last=now;
        if(state==='PLAYING'){
          speed=Math.min(540,speed+7*dt); dist+=speed*dt*0.08;
          if(sliding>0)sliding-=dt;
          const prevY=py; vy+=1320*dt; py+=vy*dt;
          roofs.forEach(r=>r.x-=speed*dt);
          hazards.forEach(h=>h.x-=speed*dt);
          if(roofs[roofs.length-1].x+roofs[roofs.length-1].w<900){
            const lastR=roofs[roofs.length-1], gap=85+Math.random()*95, ny=Math.max(190,Math.min(330,lastR.y+(Math.random()-0.5)*75)), nw=240+Math.random()*220;
            const nx=lastR.x+lastR.w+gap; roofs.push({x:nx,w:nw,y:ny});
            if(Math.random()<0.65)hazards.push({x:nx+nw*0.5,y:ny-(Math.random()<0.5?36:65),hi:Math.random()<0.45});
          }
          roofs=roofs.filter(r=>r.x+r.w>-100); hazards=hazards.filter(h=>h.x>-60);
          const runnerX=150, hgt=sliding>0?24:44;
          for(const r of roofs){
            if(runnerX+12>r.x&&runnerX-12<r.x+r.w&&prevY<=r.y+6&&py>=r.y&&vy>=0){py=r.y;vy=0;jumps=2;combo=Math.min(8,combo);}
          }
          for(const h of hazards){
            if(Math.abs(h.x-runnerX)<20&&py>h.y-14&&py-hgt<h.y+14){best=Math.max(best,Math.floor(dist));SFX.tone(110,0.22,'sawtooth',0.12);state='OVER';}
          }
          if(py>430){best=Math.max(best,Math.floor(dist));SFX.tone(95,0.25,'sawtooth',0.12);state='OVER';}
        }
        document.getElementById('ds').textContent=Math.floor(dist);document.getElementById('bs').textContent=best;document.getElementById('cb').textContent='x'+combo;
        const sky=X.createLinearGradient(0,0,0,400);sky.addColorStop(0,'#090d1e');sky.addColorStop(1,'#3b0764');X.fillStyle=sky;X.fillRect(0,0,760,400);
        for(const r of roofs){X.fillStyle='#13203b';X.fillRect(r.x,r.y,r.w,400-r.y);X.fillStyle='#ec4899';X.fillRect(r.x,r.y,r.w,4);}
        for(const h of hazards){X.fillStyle='#f43f5e';X.fillRect(h.x-14,h.y-14,28,28);}
        const hgt=sliding>0?24:44;
        X.fillStyle='#38bdf8';X.fillRect(136,py-hgt,28,hgt);
        if(state!=='PLAYING'){
          X.fillStyle='rgba(4,9,20,0.78)';X.fillRect(0,0,760,400);
          X.fillStyle='#fff';X.font='800 30px sans-serif';X.textAlign='center';
          X.fillText(state==='TITLE'?'SKYLINE PARKOUR':'WIPED OUT — '+Math.floor(dist)+'m',380,180);
          X.fillStyle='#cbd5e1';X.font='600 14px sans-serif';
          X.fillText('Space / Up Double Jump · Down Slide · Tap to Run',380,220);
        }
        requestAnimationFrame(loop);
      }
      resetGame(); state='TITLE'; requestAnimationFrame(loop);`
    );
  }

  if (slug === 'apex-turbo-kart') {
    return wrapGameHtml(
      title,
      '#10b981',
      '',
      `<div class="hud">
        <div class="hud-metrics"><span>Lap: <b id="lp">1/3</b></span><span>Place: <b id="pl">1st</b></span><span>Time: <b id="tm">0.0</b>s</span></div>
        <div class="hud-actions"><button class="btn" id="muteBtn">Sound</button><button class="btn pri" onclick="resetRace()">Restart</button></div>
      </div>
      <div class="stage"><canvas id="c" width="760" height="440"></canvas></div>
      <div class="touch-bar">
        <div class="t-group"><button class="tbtn" id="tl">Left</button><button class="tbtn" id="tr">Right</button></div>
        <div class="t-group"><button class="tbtn act" id="tg">Gas</button><button class="tbtn" id="tb">Brake</button></div>
      </div>`,
      `const C=document.getElementById('c'),X=C.getContext('2d');
      const WPT=[{x:380,y:85},{x:640,y:105},{x:670,y:220},{x:630,y:350},{x:380,y:365},{x:120,y:345},{x:95,y:220},{x:130,y:100}];
      let pk,ai=[],keys={},elapsed=0,state='TITLE',skids=[];
      function resetRace(){pk={x:340,y:85,a:0,sp:0,lap:1,wp:1};ai=[{x:300,y:72,a:0,sp:165,wp:1,col:'#f59e0b',lap:1},{x:300,y:98,a:0,sp:155,wp:1,col:'#ec4899',lap:1}];elapsed=0;skids=[];state='PLAYING';}
      resetRace(); state='TITLE';
      document.addEventListener('keydown',e=>{keys[e.key]=true;if(e.key===' '&&state!=='PLAYING')resetRace();});
      document.addEventListener('keyup',e=>{keys[e.key]=false;});
      bindHold('tl',v=>keys.ArrowLeft=v);bindHold('tr',v=>keys.ArrowRight=v);bindHold('tg',v=>keys.ArrowUp=v);bindHold('tb',v=>keys.ArrowDown=v);
      C.addEventListener('pointerdown',()=>{if(state!=='PLAYING')resetRace();});
      document.getElementById('muteBtn').onclick=()=>{document.getElementById('muteBtn').textContent=SFX.toggleMute()?'Muted':'Sound';};
      let last=performance.now();
      function loop(now){
        const dt=Math.min(0.05,(now-last)/1000); last=now;
        if(state==='PLAYING'){
          elapsed+=dt;
          const acc=keys.ArrowUp||keys.w, brk=keys.ArrowDown||keys.s;
          if(acc)pk.sp=Math.min(255,pk.sp+230*dt);else if(brk)pk.sp=Math.max(-80,pk.sp-260*dt);else pk.sp*=0.97;
          const turn=((keys.ArrowRight||keys.d)?1:0)-((keys.ArrowLeft||keys.a)?1:0);
          pk.a+=turn*2.9*dt*(0.5+Math.abs(pk.sp)/250);
          pk.x=Math.max(40,Math.min(720,pk.x+Math.cos(pk.a)*pk.sp*dt));
          pk.y=Math.max(40,Math.min(400,pk.y+Math.sin(pk.a)*pk.sp*dt));
          if(Math.abs(turn)&&Math.abs(pk.sp)>150)skids.push({x:pk.x,y:pk.y});
          if(skids.length>140)skids.shift();
          const tgt=WPT[pk.wp];
          if(Math.hypot(tgt.x-pk.x,tgt.y-pk.y)<75){pk.wp=(pk.wp+1)%WPT.length;if(pk.wp===1){pk.lap++;SFX.tone(640,0.12,'triangle',0.08);if(pk.lap>3){state='WON';}}}
          for(const k of ai){
            const t=WPT[k.wp], ta=Math.atan2(t.y-k.y,t.x-k.x);
            let diff=ta-k.a; while(diff>Math.PI)diff-=Math.PI*2; while(diff<-Math.PI)diff+=Math.PI*2;
            k.a+=Math.max(-3*dt,Math.min(3*dt,diff)); k.x+=Math.cos(k.a)*k.sp*dt; k.y+=Math.sin(k.a)*k.sp*dt;
            if(Math.hypot(t.x-k.x,t.y-k.y)<55){k.wp=(k.wp+1)%WPT.length;if(k.wp===1)k.lap++;}
          }
        }
        const ahead=ai.filter(k=>(k.lap*10+k.wp)>(pk.lap*10+pk.wp)).length;
        document.getElementById('lp').textContent=Math.min(3,pk.lap)+'/3';
        document.getElementById('pl').textContent=['1st','2nd','3rd'][ahead]||'1st';
        document.getElementById('tm').textContent=elapsed.toFixed(1);
        X.fillStyle='#06281e';X.fillRect(0,0,760,440);
        X.strokeStyle='#1e293b';X.lineWidth=96;X.lineCap='round';X.lineJoin='round';X.beginPath();WPT.forEach((p,i)=>i?X.lineTo(p.x,p.y):X.moveTo(p.x,p.y));X.closePath();X.stroke();
        X.strokeStyle='rgba(255,255,255,0.22)';X.lineWidth=2;X.setLineDash([12,12]);X.stroke();X.setLineDash([]);
        X.fillStyle='#fff';X.fillRect(376,38,8,94);
        X.fillStyle='rgba(15,23,42,0.5)';skids.forEach(s=>X.fillRect(s.x-2,s.y-2,4,4));
        for(const k of [...ai,{...pk,col:'#10b981'}]){
          X.save();X.translate(k.x,k.y);X.rotate(k.a);X.fillStyle=k.col;X.fillRect(-15,-9,30,18);X.fillStyle='#091326';X.fillRect(2,-6,8,12);X.restore();
        }
        if(state!=='PLAYING'){
          X.fillStyle='rgba(4,9,20,0.78)';X.fillRect(0,0,760,440);
          X.fillStyle='#fff';X.font='800 30px sans-serif';X.textAlign='center';
          X.fillText(state==='TITLE'?'APEX TURBO KART':'FINISHED IN '+elapsed.toFixed(1)+'s!',380,190);
          X.fillStyle='#cbd5e1';X.font='600 14px sans-serif';X.fillText('Arrow Keys / WASD to Drive · Tap to Start',380,230);
        }
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);`
    );
  }

  if (slug === 'metro-drift-city') {
    return wrapGameHtml(
      title,
      '#f97316',
      '',
      `<div class="hud">
        <div class="hud-metrics"><span>Cash: $<b id="sc">0</b></span><span>Heat: <b id="ht">0</b>*</span><span>Combo: <b id="cb">x1</b></span></div>
        <div class="hud-actions"><button class="btn" id="muteBtn">Sound</button><button class="btn pri" onclick="resetCity()">Reset</button></div>
      </div>
      <div class="stage"><canvas id="c" width="760" height="440"></canvas></div>
      <div class="touch-bar">
        <div class="t-group"><button class="tbtn" id="tl">Left</button><button class="tbtn" id="tr">Right</button></div>
        <div class="t-group"><button class="tbtn act" id="tg">Drive</button><button class="tbtn" id="tb">Brake</button></div>
      </div>`,
      `const C=document.getElementById('c'),X=C.getContext('2d');
      let car={x:600,y:600,a:0,sp:0},cash=0,heat=0,combo=1,state='TITLE',keys={},pkgs=[],cops=[];
      function resetCity(){car={x:600,y:600,a:0,sp:0};cash=0;heat=0;combo=1;pkgs=[];for(let i=0;i<6;i++)pkgs.push({x:180+Math.random()*840,y:180+Math.random()*840});cops=[{x:220,y:220,a:0},{x:980,y:980,a:0}];state='PLAYING';}
      resetCity(); state='TITLE';
      document.addEventListener('keydown',e=>{keys[e.key]=true;if(e.key===' '&&state!=='PLAYING')resetCity();});
      document.addEventListener('keyup',e=>{keys[e.key]=false;});
      bindHold('tl',v=>keys.ArrowLeft=v);bindHold('tr',v=>keys.ArrowRight=v);bindHold('tg',v=>keys.ArrowUp=v);bindHold('tb',v=>keys.ArrowDown=v);
      C.addEventListener('pointerdown',()=>{if(state!=='PLAYING')resetCity();});
      document.getElementById('muteBtn').onclick=()=>{document.getElementById('muteBtn').textContent=SFX.toggleMute()?'Muted':'Sound';};
      let last=performance.now();
      function loop(now){
        const dt=Math.min(0.05,(now-last)/1000); last=now;
        if(state==='PLAYING'){
          if(keys.ArrowUp||keys.w)car.sp=Math.min(310,car.sp+260*dt);else if(keys.ArrowDown||keys.s)car.sp=Math.max(-90,car.sp-280*dt);else car.sp*=0.96;
          const turn=((keys.ArrowRight||keys.d)?1:0)-((keys.ArrowLeft||keys.a)?1:0);
          car.a+=turn*3.1*dt*(0.4+Math.abs(car.sp)/290);
          car.x=Math.max(40,Math.min(1160,car.x+Math.cos(car.a)*car.sp*dt));
          car.y=Math.max(40,Math.min(1160,car.y+Math.sin(car.a)*car.sp*dt));
          if(Math.abs(turn)&&Math.abs(car.sp)>210)cash+=Math.floor(40*dt);
          for(const p of pkgs){if(Math.hypot(p.x-car.x,p.y-car.y)<30){cash+=250*combo;combo=Math.min(5,combo+1);heat=Math.min(5,Math.floor(cash/500));SFX.tone(720,0.09,'sine',0.08);p.x=150+Math.random()*900;p.y=150+Math.random()*900;}}
          for(const cp of cops){const ta=Math.atan2(car.y-cp.y,car.x-cp.x);cp.x+=Math.cos(ta)*(95+heat*24)*dt;cp.y+=Math.sin(ta)*(95+heat*24)*dt;cp.a=ta;if(Math.hypot(cp.x-car.x,cp.y-car.y)<24){SFX.tone(110,0.28,'sawtooth',0.12);state='BUSTED';}}
        }
        document.getElementById('sc').textContent=cash;document.getElementById('ht').textContent=heat;document.getElementById('cb').textContent='x'+combo;
        X.fillStyle='#09111f';X.fillRect(0,0,760,440);
        X.save();X.translate(380-car.x,220-car.y);
        for(let gx=0;gx<1200;gx+=200)for(let gy=0;gy<1200;gy+=200){X.fillStyle='#13223b';X.fillRect(gx+36,gy+36,128,128);X.strokeStyle='rgba(249,115,22,0.22)';X.strokeRect(gx+36,gy+36,128,128);}
        pkgs.forEach(p=>{X.fillStyle='#10b981';X.beginPath();X.arc(p.x,p.y,11,0,Math.PI*2);X.fill();});
        cops.forEach(cp=>{X.save();X.translate(cp.x,cp.y);X.rotate(cp.a);X.fillStyle='#ef4444';X.fillRect(-14,-8,28,16);X.fillStyle='#38bdf8';X.fillRect(-3,-8,6,16);X.restore();});
        X.save();X.translate(car.x,car.y);X.rotate(car.a);X.fillStyle='#f97316';X.fillRect(-16,-9,32,18);X.fillStyle='#091326';X.fillRect(2,-6,8,12);X.restore();
        X.restore();
        if(state!=='PLAYING'){
          X.fillStyle='rgba(4,9,20,0.8)';X.fillRect(0,0,760,440);
          X.fillStyle='#fff';X.font='800 30px sans-serif';X.textAlign='center';
          X.fillText(state==='TITLE'?'METRO DRIFT CITY':'BUSTED — $'+cash+' EARNED',380,190);
          X.fillStyle='#cbd5e1';X.font='600 14px sans-serif';X.fillText('Collect Green Stashes · Drift Corners · Evade Patrols · Tap to Drive',380,230);
        }
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);`
    );
  }

  return null;
}
