import { buildProxyFrameUrl } from './proxyUrl';
import { buildEngineGroupA } from './cloudArcadeEnginesA';
import { buildEngineGroupB } from './cloudArcadeEnginesB';

export type CloudRunnerKind =
  | 'cdn-html'
  | 'iframe'
  | 'local-iframe'
  | 'ruffle'
  | 'ejs'
  | 'jsdos'
  | 'html5';

export interface CloudGameHtmlTarget {
  slug: string;
  title: string;
  runnerKind: CloudRunnerKind;
  runnerUrl: string;
  cdnHtmlUrl?: string;
  cdnBaseUrl?: string;
  ejsCore?: string;
  romUrl?: string;
  biosUrl?: string;
  staticPlayable?: boolean;
}

function escapeHtml(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function isSafeHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function resolveLocalGamePath(relPath: string): string {
  const cleanRel = relPath.replace(/^\/+/, '');
  const metaEnv =
    typeof import.meta !== 'undefined'
      ? (import.meta as unknown as { env?: { BASE_URL?: string } }).env
      : undefined;
  const base = metaEnv?.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${cleanRel}`;
}

export function resolveCloudIframeUrl(
  runnerUrl: string,
  sid: string,
  useExpressProxy: boolean
): string | null {
  if (!runnerUrl) return null;
  if (runnerUrl.startsWith('/') || runnerUrl.startsWith('games/')) {
    return resolveLocalGamePath(runnerUrl);
  }
  if (!isSafeHttpUrl(runnerUrl)) return null;
  if (useExpressProxy) {
    return buildProxyFrameUrl(runnerUrl, sid, '');
  }
  return runnerUrl;
}

export function injectCdnBaseHref(html: string, fallbackBaseUrl: string): string {
  let sourceHtml = html;
  if (/^\s*<\?xml/i.test(sourceHtml) && /<Content\b[^>]*type=["']html["'][^>]*>/i.test(sourceHtml)) {
    const cdataMatch = sourceHtml.match(/<!\[CDATA\[([\s\S]*?)\]\]>/i);
    if (cdataMatch && cdataMatch[1]) {
      sourceHtml = cdataMatch[1]
        .replace(/<div\s+id=["']ad-container["'][\s\S]*?<\/script>/gi, '')
        .trim();
    }
  }

  // Strip embedded mobile devtools widgets if present in source HTML
  sourceHtml = sourceHtml
    .replace(/<script\b[^>]*src=["'][^"']*eruda[^"']*["'][^>]*><\/script>\s*(?:<script>\s*eruda\.init\(\)\s*;?\s*<\/script>)?/gi, '');

  if (!isSafeHttpUrl(fallbackBaseUrl)) return sourceHtml;
  const cleanBase = fallbackBaseUrl.endsWith('/') ? fallbackBaseUrl : `${fallbackBaseUrl}/`;

  // Unity WebGL's loader calls `new URL(config.streamingAssetsUrl, document.URL)`, which throws
  // TypeError inside about:srcdoc when streamingAssetsUrl/buildUrl is relative. Resolve it to cleanBase.
  sourceHtml = sourceHtml.replace(
    /(\b(?:var|let|const)\s+buildUrl\s*=\s*)(["'])(Build|TemplateData(?:\/[^"']*)?)\2(\s*;)(?![\s\S]{0,160}\bversionFolder\b)/g,
    (_m, prefix: string, _q: string, folder: string, semi: string) => {
      const resolved = `${cleanBase}${folder.replace(/^\/+/, '')}`;
      return `${prefix}${JSON.stringify(resolved)}${semi}`;
    }
  );
  sourceHtml = sourceHtml.replace(
    /(\bvar\s+versionFolder\s*=\s*)(["'])([^"']+)\2\s*;/g,
    (_m, prefix: string, _q: string, folder: string) => {
      const resolved = /^https?:\/\//i.test(folder)
        ? folder
        : `${cleanBase}${folder.replace(/^\/+/, '')}`;
      return `${prefix}${JSON.stringify(resolved)};`;
    }
  );
  sourceHtml = sourceHtml.replace(
    /(streamingAssetsUrl\s*:\s*)(["'])StreamingAssets\2/g,
    (_m, prefix: string) => `${prefix}${JSON.stringify(`${cleanBase}StreamingAssets`)}`
  );
  sourceHtml = sourceHtml.replace(
    /(streamingAssetsUrl\s*:\s*)versionFolder\s*\+\s*(["'])StreamingAssets\2/g,
    (_m, prefix: string) =>
      `${prefix}(/^https?:\\/\\//i.test(versionFolder) ? versionFolder : ${JSON.stringify(cleanBase)} + versionFolder) + "StreamingAssets"`
  );

  // Strip empty or relative <base href> tags (common in Construct/Unity exports like <base href>)
  let hasAbsoluteBase = false;
  const cleanedHtml = sourceHtml.replace(/<base\b[^>]*>/gi, match => {
    const hrefMatch = match.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    const hrefVal = (hrefMatch?.[1] || hrefMatch?.[2] || hrefMatch?.[3] || '').trim();
    if (/^https?:\/\//i.test(hrefVal)) {
      hasAbsoluteBase = true;
      return match;
    }
    return '';
  });

  if (hasAbsoluteBase) {
    return cleanedHtml;
  }

  const baseTag = `<base href="${escapeHtml(cleanBase)}">`;
  if (/<head\b[^>]*>/i.test(cleanedHtml)) {
    return cleanedHtml.replace(/<head\b([^>]*)>/i, `<head$1>${baseTag}`);
  }
  if (/<html\b[^>]*>/i.test(cleanedHtml)) {
    return cleanedHtml.replace(/<html\b([^>]*)>/i, `<html$1><head>${baseTag}</head>`);
  }
  return `<head>${baseTag}</head>${cleanedHtml}`;
}

export function buildRuffleSrcDoc(title: string, swfUrl: string): string {
  const safeSwf = isSafeHttpUrl(swfUrl) ? swfUrl : '';
  const ruffleScript = 'https://cdn.jsdelivr.net/npm/@ruffle-rs/ruffle/ruffle.js';
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>${escapeHtml(title)}</title>
<style>
  html, body {
    margin: 0; padding: 0; width: 100%; height: 100%;
    background: #020810; overflow: hidden;
    display: flex; align-items: center; justify-content: center;
  }
  #player { width: 100%; height: 100%; }
  ruffle-player { width: 100%; height: 100%; display: block; }
</style>
<script src="${escapeHtml(ruffleScript)}"></script>
</head>
<body>
  <div id="player"></div>
  <script>
    window.addEventListener('DOMContentLoaded', function () {
      var ruffle = window.RufflePlayer && window.RufflePlayer.newest();
      if (!ruffle) return;
      var player = ruffle.createPlayer();
      document.getElementById('player').appendChild(player);
      player.load({
        url: ${JSON.stringify(safeSwf)},
        autoplay: 'on',
        unmuteOverlay: 'visible',
        backgroundColor: '#020810'
      });
    });
  </script>
</body>
</html>`;
}

function isJsDelivrUrl(rawUrl: string): boolean {
  try {
    return new URL(rawUrl).hostname === 'cdn.jsdelivr.net';
  } catch {
    return false;
  }
}

function resolveEjsCorePackage(ejsCore?: string): string {
  switch ((ejsCore || 'gba').toLowerCase()) {
    case 'gb':
    case 'gbc':
    case 'gambatte':
      return 'gambatte';
    case 'nes':
    case 'fceumm':
      return 'fceumm';
    case 'nestopia':
      return 'nestopia';
    case 'snes':
    case 'snes9x':
      return 'snes9x';
    case 'n64':
    case 'mupen64plus_next':
      return 'mupen64plus_next';
    case 'nds':
    case 'melonds':
      return 'melonds';
    case 'psx':
    case 'pcsx_rearmed':
      return 'pcsx_rearmed';
    case 'gba':
    case 'mgba':
    default:
      return 'mgba';
  }
}

export function buildEmulatorSrcDoc(
  game: CloudGameHtmlTarget,
  proxyOrigin: string | null,
  sid: string
): string {
  const romSrc =
    proxyOrigin !== null && game.romUrl && isSafeHttpUrl(game.romUrl) && !isJsDelivrUrl(game.romUrl)
      ? buildProxyFrameUrl(game.romUrl, sid, proxyOrigin)
      : game.romUrl || '';
  const biosSrc =
    proxyOrigin !== null && game.biosUrl && isSafeHttpUrl(game.biosUrl) && !isJsDelivrUrl(game.biosUrl)
      ? buildProxyFrameUrl(game.biosUrl, sid, proxyOrigin)
      : game.biosUrl || '';
  const dataPath = 'https://cdn.jsdelivr.net/npm/@emulatorjs/emulatorjs@4.2.3/data/';
  const loaderUrl = `${dataPath}loader.js`;
  const corePkg = resolveEjsCorePackage(game.ejsCore);
  const coreBase = `https://cdn.jsdelivr.net/npm/@emulatorjs/core-${corePkg}@4.2.3/`;
  const corePaths: Record<string, string> = {
    [`${corePkg}-wasm.data`]: `${coreBase}${corePkg}-wasm.data`,
    [`${corePkg}-legacy-wasm.data`]: `${coreBase}${corePkg}-legacy-wasm.data`
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>${escapeHtml(game.title)}</title>
<style>
  html, body {
    margin: 0; padding: 0; width: 100%; height: 100%;
    background: #020810; color: #f8fafc; overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, "Plus Jakarta Sans", sans-serif;
  }
  #game-wrap { width: 100%; height: 100%; }
</style>
</head>
<body>
  <div id="game-wrap"></div>
  <script>
    window.EJS_player = '#game-wrap';
    window.EJS_gameName = ${JSON.stringify(game.title)};
    window.EJS_gameUrl = ${JSON.stringify(romSrc)};
    window.EJS_core = ${JSON.stringify(game.ejsCore || 'gba')};
    ${biosSrc ? `window.EJS_biosUrl = ${JSON.stringify(biosSrc)};` : ''}
    window.EJS_pathtodata = ${JSON.stringify(dataPath)};
    window.EJS_paths = ${JSON.stringify(corePaths)};
    window.EJS_threads = false;
    window.EJS_startOnLoaded = true;
    window.EJS_color = '#10b981';
  </script>
  <script src="${escapeHtml(loaderUrl)}"></script>
</body>
</html>`;
}

export function buildJsDosSrcDoc(
  game: CloudGameHtmlTarget,
  proxyOrigin: string | null,
  sid: string
): string {
  const bundleSrc =
    proxyOrigin !== null && game.romUrl && isSafeHttpUrl(game.romUrl)
      ? buildProxyFrameUrl(game.romUrl, sid, proxyOrigin)
      : game.romUrl || '';
  const jsDosCss = 'https://js-dos.com/v7/build/releases/latest/js-dos/js-dos.css';
  const jsDosScript = 'https://js-dos.com/v7/build/releases/latest/js-dos/js-dos.js';
  const pathPrefix = 'https://js-dos.com/v7/build/releases/latest/js-dos/';

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>${escapeHtml(game.title)}</title>
<link rel="stylesheet" href="${escapeHtml(jsDosCss)}" />
<style>
  html, body, #dos-root {
    margin: 0; padding: 0; width: 100%; height: 100%;
    background: #020810; overflow: hidden;
  }
</style>
</head>
<body>
  <div id="dos-root"></div>
  <script src="${escapeHtml(jsDosScript)}"></script>
  <script>
    window.addEventListener('load', function () {
      if (typeof Dos !== 'function') return;
      Dos(document.getElementById('dos-root'), {
        wdosboxUrl: ${JSON.stringify(pathPrefix + 'wdosbox.js')}
      }).run(${JSON.stringify(bundleSrc)});
    });
  </script>
</body>
</html>`;
}

export function buildStandaloneHtml5GameSrcDoc(slug: string, title: string): string {
  const originalEngine = buildEngineGroupA(slug, title) || buildEngineGroupB(slug, title);
  if (originalEngine) {
    return originalEngine;
  }

  if (slug === 'tetris') {
    return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"/>
<title>${escapeHtml(title)}</title>
<style>
*{box-sizing:border-box;user-select:none;-webkit-user-select:none}
body{margin:0;background:#040a14;color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;padding:12px;gap:10px}
.hud{display:flex;gap:18px;font-weight:800;font-size:14px}
canvas{background:#091326;border:2px solid rgba(16,185,129,.45);border-radius:12px;max-height:70vh;width:auto}
.pad{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
button{background:#0f1e36;color:#fff;border:1px solid rgba(255,255,255,.15);border-radius:10px;padding:10px 14px;font-weight:700;font-size:14px;min-width:52px;cursor:pointer}
button.pri{background:#10b981;color:#031b12;border:none}
</style></head><body>
<div class="hud"><span>Score: <b id="sc">0</b></span><span>Lines: <b id="ln">0</b></span><button class="pri" onclick="reset()">New</button></div>
<canvas id="c" width="240" height="480"></canvas>
<div class="pad">
<button onclick="move(-1)">Left</button><button onclick="rot()">Rotate</button><button onclick="move(1)">Right</button><button onclick="drop()">Down</button><button onclick="hardDrop()">Drop</button>
</div>
<script>
const C=document.getElementById('c'),X=C.getContext('2d'),W=10,H=20,S=24;
const P=[[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]],[[0,1,1],[1,1,0]],[[1,1,0],[0,1,1]]];
const COL=['#38bdf8','#facc15','#c084fc','#f97316','#3b82f6','#10b981','#ef4444'];
let board,cur,cx,cy,ci,score=0,lines=0,over=false,tm;
function reset(){board=Array.from({length:H},()=>Array(W).fill(0));score=0;lines=0;over=false;upHud();spawn();}
function upHud(){document.getElementById('sc').textContent=score;document.getElementById('ln').textContent=lines;}
function spawn(){ci=Math.floor(Math.random()*P.length);cur=P[ci].map(r=>[...r]);cx=Math.floor((W-cur[0].length)/2);cy=0;if(hit(cx,cy,cur))over=true;}
function hit(nx,ny,m){for(let y=0;y<m.length;y++)for(let x=0;x<m[y].length;x++)if(m[y][x]&&(nx+x<0||nx+x>=W||ny+y>=H||(ny+y>=0&&board[ny+y][nx+x])))return true;return false;}
function lock(){for(let y=0;y<cur.length;y++)for(let x=0;x<cur[y].length;x++)if(cur[y][x]&&cy+y>=0)board[cy+y][cx+x]=ci+1;
let cl=0;for(let y=H-1;y>=0;y--)if(board[y].every(Boolean)){board.splice(y,1);board.unshift(Array(W).fill(0));cl++;y++;}
if(cl){lines+=cl;score+=[0,100,300,500,800][cl]||1000;upHud();}spawn();}
function move(dx){if(!over&&!hit(cx+dx,cy,cur)){cx+=dx;draw();}}
function rot(){if(over)return;const r=cur[0].map((_,i)=>cur.map(row=>row[i]).reverse());if(!hit(cx,cy,r)){cur=r;draw();}}
function drop(){if(over)return;if(!hit(cx,cy+1,cur))cy++;else lock();draw();}
function hardDrop(){if(over)return;while(!hit(cx,cy+1,cur))cy++;lock();draw();}
function draw(){X.fillStyle='#091326';X.fillRect(0,0,C.width,C.height);
for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(board[y][x]){X.fillStyle=COL[board[y][x]-1];X.fillRect(x*S+1,y*S+1,S-2,S-2);}
if(!over)for(let y=0;y<cur.length;y++)for(let x=0;x<cur[y].length;x++)if(cur[y][x]){X.fillStyle=COL[ci];X.fillRect((cx+x)*S+1,(cy+y)*S+1,S-2,S-2);}
else if(over){X.fillStyle='rgba(0,0,0,.65)';X.fillRect(0,190,240,90);X.fillStyle='#fff';X.font='bold 20px sans-serif';X.textAlign='center';X.fillText('GAME OVER',120,240);}}
document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')move(-1);else if(e.key==='ArrowRight')move(1);else if(e.key==='ArrowUp'||e.key===' ')rot();else if(e.key==='ArrowDown')drop();});
reset();draw();setInterval(drop,520);
</script></body></html>`;
  }

  if (slug === 'snake') {
    return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"/>
<title>${escapeHtml(title)}</title>
<style>
*{box-sizing:border-box;user-select:none;-webkit-user-select:none}
body{margin:0;background:#040a14;color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;padding:12px;gap:10px}
.hud{display:flex;gap:18px;font-weight:800;font-size:15px}
canvas{background:#091326;border:2px solid rgba(16,185,129,.45);border-radius:12px;max-width:92vw;height:auto}
.dpad{display:grid;grid-template-columns:repeat(3,56px);gap:6px}
button{background:#0f1e36;color:#fff;border:1px solid rgba(255,255,255,.15);border-radius:10px;padding:10px;font-weight:700;font-size:13px;cursor:pointer}
button.pri{background:#10b981;color:#031b12;border:none;padding:6px 14px}
</style></head><body>
<div class="hud"><span>Score: <b id="sc">0</b></span><span>Best: <b id="bs">0</b></span><button class="pri" onclick="reset()">Restart</button></div>
<canvas id="c" width="360" height="360"></canvas>
<div class="dpad">
<div></div><button onclick="dir(0,-1)">Up</button><div></div>
<button onclick="dir(-1,0)">Left</button><button onclick="dir(0,1)">Down</button><button onclick="dir(1,0)">Right</button>
</div>
<script>
const C=document.getElementById('c'),X=C.getContext('2d'),G=18,S=20;
let sn,dx,dy,fd,sc=0,bs=0,over=false;
function reset(){sn=[{x:9,y:9},{x:8,y:9},{x:7,y:9}];dx=1;dy=0;sc=0;over=false;placeFood();up();}
function placeFood(){do{fd={x:Math.floor(Math.random()*G),y:Math.floor(Math.random()*G)}}while(sn.some(s=>s.x===fd.x&&s.y===fd.y));}
function dir(nx,ny){if(nx===-dx&&ny===-dy)return;dx=nx;dy=ny;}
function up(){document.getElementById('sc').textContent=sc;bs=Math.max(bs,sc);document.getElementById('bs').textContent=bs;}
function tick(){if(over)return;const h={x:sn[0].x+dx,y:sn[0].y+dy};
if(h.x<0||h.x>=G||h.y<0||h.y>=G||sn.some(s=>s.x===h.x&&s.y===h.y)){over=true;draw();return;}
sn.unshift(h);if(h.x===fd.x&&h.y===fd.y){sc+=10;up();placeFood();}else sn.pop();draw();}
function draw(){X.fillStyle='#091326';X.fillRect(0,0,360,360);
X.fillStyle='#ef4444';X.fillRect(fd.x*S+3,fd.y*S+3,S-6,S-6);
sn.forEach((p,i)=>{X.fillStyle=i===0?'#34d399':'#10b981';X.fillRect(p.x*S+1,p.y*S+1,S-2,S-2);});
if(over){X.fillStyle='rgba(0,0,0,.65)';X.fillRect(0,145,360,70);X.fillStyle='#fff';X.font='bold 22px sans-serif';X.textAlign='center';X.fillText('GAME OVER',180,188);}}
document.addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='w')dir(0,-1);else if(e.key==='ArrowDown'||e.key==='s')dir(0,1);else if(e.key==='ArrowLeft'||e.key==='a')dir(-1,0);else if(e.key==='ArrowRight'||e.key==='d')dir(1,0);});
reset();draw();setInterval(tick,130);
</script></body></html>`;
  }

  if (slug === '2048') {
    return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"/>
<title>${escapeHtml(title)}</title>
<style>
*{box-sizing:border-box;user-select:none;-webkit-user-select:none}
body{margin:0;background:#040a14;color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;padding:12px;gap:14px}
.top{display:flex;align-items:center;gap:16px;font-weight:800}
.grid{display:grid;grid-template-columns:repeat(4,72px);grid-template-rows:repeat(4,72px);gap:8px;background:#0b1628;padding:10px;border-radius:14px;border:1px solid rgba(255,255,255,.12)}
.cell{display:flex;align-items:center;justify-content:center;border-radius:10px;font-weight:900;font-size:22px;background:#13223b;color:#f8fafc}
.pad{display:flex;gap:8px}
button{background:#0f1e36;color:#fff;border:1px solid rgba(255,255,255,.15);border-radius:10px;padding:10px 14px;font-weight:700;cursor:pointer}
button.pri{background:#10b981;color:#031b12;border:none}
</style></head><body>
<div class="top"><span>Score: <b id="sc">0</b></span><button class="pri" onclick="init()">New Game</button></div>
<div class="grid" id="g"></div>
<div class="pad"><button onclick="mv('L')">Left</button><button onclick="mv('U')">Up</button><button onclick="mv('D')">Down</button><button onclick="mv('R')">Right</button></div>
<script>
let b=[],sc=0,tx=0,ty=0;
const BG={0:'#13223b',2:'#1e3a5f',4:'#0f4c5c',8:'#10b981',16:'#059669',32:'#f59e0b',64:'#ea580c',128:'#ec4899',256:'#a855f7',512:'#6366f1',1024:'#3b82f6',2048:'#facc15'};
function init(){b=Array.from({length:4},()=>Array(4).fill(0));sc=0;add();add();render();}
function add(){const e=[];for(let r=0;r<4;r++)for(let c=0;c<4;c++)if(!b[r][c])e.push([r,c]);if(e.length){const[r,c]=e[Math.floor(Math.random()*e.length)];b[r][c]=Math.random()<.9?2:4;}}
function slide(row){let arr=row.filter(Boolean),out=[];for(let i=0;i<arr.length;i++){if(arr[i]===arr[i+1]){out.push(arr[i]*2);sc+=arr[i]*2;i++;}else out.push(arr[i]);}while(out.length<4)out.push(0);return out;}
function mv(d){const prev=JSON.stringify(b);
if(d==='L')b=b.map(slide);
else if(d==='R')b=b.map(r=>slide([...r].reverse()).reverse());
else{for(let c=0;c<4;c++){let col=[b[0][c],b[1][c],b[2][c],b[3][c]];col=d==='U'?slide(col):slide([...col].reverse()).reverse();for(let r=0;r<4;r++)b[r][c]=col[r];}}
if(JSON.stringify(b)!==prev){add();render();}}
function render(){document.getElementById('sc').textContent=sc;const g=document.getElementById('g');g.innerHTML='';
for(let r=0;r<4;r++)for(let c=0;c<4;c++){const v=b[r][c],d=document.createElement('div');d.className='cell';d.style.background=BG[v]||'#facc15';d.style.color=(v===8||v===2048)?'#031b12':'#fff';d.textContent=v||'';g.appendChild(d);}}
document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')mv('L');else if(e.key==='ArrowRight')mv('R');else if(e.key==='ArrowUp')mv('U');else if(e.key==='ArrowDown')mv('D');});
document.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY;});
document.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.max(Math.abs(dx),Math.abs(dy))>28){if(Math.abs(dx)>Math.abs(dy))mv(dx>0?'R':'L');else mv(dy>0?'D':'U');}});
init();
</script></body></html>`;
  }

  if (slug === 'minesweeper') {
    return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"/>
<title>${escapeHtml(title)}</title>
<style>
*{box-sizing:border-box;user-select:none;-webkit-user-select:none}
body{margin:0;background:#040a14;color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;padding:12px;gap:12px}
.top{display:flex;align-items:center;gap:12px;font-weight:800;font-size:14px}
button.pri{background:#10b981;color:#031b12;border:0;border-radius:10px;padding:8px 14px;font-weight:800;cursor:pointer}
button.tog{background:#0f1e36;color:#fff;border:1px solid rgba(255,255,255,.18);border-radius:10px;padding:8px 14px;font-weight:700;cursor:pointer}
.grid{display:grid;grid-template-columns:repeat(10,32px);gap:3px;background:#0a1426;padding:10px;border-radius:14px;border:1px solid rgba(255,255,255,.12)}
.sq{width:32px;height:32px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;background:#1a2944;cursor:pointer}
.sq.open{background:#0c172b;cursor:default}
.sq.mine{background:#991b1b}
</style></head><body>
<div class="top"><span id="st">Mines: 12</span><button class="tog" id="fm" onclick="flagMode=!flagMode;this.textContent=flagMode?'Flag: ON':'Flag: OFF'">Flag: OFF</button><button class="pri" onclick="init()">New</button></div>
<div class="grid" id="g"></div>
<script>
const N=10,M=12;let g=[],flagMode=false,over=false;
function init(){over=false;document.getElementById('st').textContent='Mines: '+M;
g=Array.from({length:N},()=>Array.from({length:N},()=>({m:false,o:false,f:false,c:0})));
let p=0;while(p<M){const r=Math.floor(Math.random()*N),c=Math.floor(Math.random()*N);if(!g[r][c].m){g[r][c].m=true;p++;}}
for(let r=0;r<N;r++)for(let c=0;c<N;c++){if(g[r][c].m)continue;let cnt=0;for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++)if(g[r+dr]?.[c+dc]?.m)cnt++;g[r][c].c=cnt;}
render();}
function openCell(r,c){if(over)return;const cell=g[r][c];if(flagMode){if(!cell.o)cell.f=!cell.f;render();return;}
if(cell.f||cell.o)return;cell.o=true;if(cell.m){over=true;document.getElementById('st').textContent='Boom — Try Again';g.flat().forEach(x=>{if(x.m)x.o=true;});render();return;}
if(cell.c===0)for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++)if(g[r+dr]?.[c+dc])openCell(r+dr,c+dc);
if(g.flat().filter(x=>!x.m&&!x.o).length===0){over=true;document.getElementById('st').textContent='Cleared!';}render();}
function render(){const el=document.getElementById('g');el.innerHTML='';
for(let r=0;r<N;r++)for(let c=0;c<N;c++){const x=g[r][c],d=document.createElement('div');
d.className='sq'+(x.o?(x.m?' mine':' open'):'');
d.textContent=x.o?(x.m?'💣':(x.c||'')):(x.f?'🚩':'');
d.onclick=()=>openCell(r,c);d.oncontextmenu=e=>{e.preventDefault();if(!x.o&&!over){x.f=!x.f;render();}};el.appendChild(d);}}
init();
</script></body></html>`;
  }

  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"/>
<title>${escapeHtml(title)}</title>
<style>
*{box-sizing:border-box;user-select:none;-webkit-user-select:none}
body{margin:0;background:#040a14;color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;gap:10px}
canvas{background:linear-gradient(#071c36,#0a2d4d);border:2px solid rgba(16,185,129,.45);border-radius:14px;max-width:94vw;cursor:pointer}
.hud{display:flex;gap:18px;font-weight:800;font-size:15px}
</style></head><body>
<div class="hud"><span>Score: <b id="sc">0</b></span><span>Best: <b id="bs">0</b></span></div>
<canvas id="c" width="360" height="500"></canvas>
<script>
const C=document.getElementById('c'),X=C.getContext('2d');
let by=240,vy=0,pipes=[],sc=0,bs=0,alive=true,started=false;
function flap(){if(!alive){by=240;vy=0;pipes=[];sc=0;alive=true;started=true;document.getElementById('sc').textContent=0;return;}started=true;vy=-6.8;}
C.addEventListener('pointerdown',flap);document.addEventListener('keydown',e=>{if(e.code==='Space'||e.key==='ArrowUp')flap();});
function step(){
X.clearRect(0,0,360,500);
if(started&&alive){
vy+=0.34;by+=vy;
if(pipes.length===0||pipes[pipes.length-1].x<190)pipes.push({x:370,top:70+Math.random()*210,passed:false});
for(const p of pipes){
p.x-=2.4;
if(p.x<92&&p.x+52>64&&(by-13<p.top||by+13>p.top+135))alive=false;
if(!p.passed&&p.x+52<64){p.passed=true;sc++;bs=Math.max(bs,sc);document.getElementById('sc').textContent=sc;document.getElementById('bs').textContent=bs;}
}
pipes=pipes.filter(p=>p.x>-60);
if(by>488||by<12)alive=false;
}
X.fillStyle='#10b981';for(const p of pipes){X.fillRect(p.x,0,52,p.top);X.fillRect(p.x,p.top+135,52,500);}
X.fillStyle='#facc15';X.beginPath();X.arc(78,by,13,0,Math.PI*2);X.fill();
if(!started||!alive){X.fillStyle='rgba(0,0,0,.55)';X.fillRect(40,210,280,74);X.fillStyle='#fff';X.font='bold 18px sans-serif';X.textAlign='center';X.fillText(!started?'Tap or Press Space to Fly':'Game Over — Tap to Retry',180,252);}
requestAnimationFrame(step);
}
requestAnimationFrame(step);
</script></body></html>`;
}
