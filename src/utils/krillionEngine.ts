import {
  MASCOT_CHARACTERS,
  MascotCharacter,
  OCEAN_AMBIENT,
  OCEAN_STOPS,
  TIERS,
  TIER_IDS,
  KrillionTierId
} from '../data/krillionTypes';
import { resolveAssetUrl } from '../services/gamesStore';
import { krillionAudio } from './krillionAudio';

export interface PlungePayload {
  answerText: string;
  tier: KrillionTierId | null;
  points: number;
  newScore: number;
  sub: string;
}

interface FloatingBubble {
  x: number;
  d: number;
  r: number;
  vd: number;
  wob: number;
  life: number;
  col: string;
}

interface BurstParticle {
  x: number;
  d: number;
  vx: number;
  vd: number;
  r: number;
  life: number;
  t: number;
  color: string;
  grav?: boolean;
}

interface InkBlob {
  x: number;
  d: number;
  vx: number;
  vd: number;
  r: number;
  life: number;
  t: number;
}

interface SnowFlake {
  x: number;
  y: number;
  par: number;
  r: number;
  a: number;
  ph: number;
}

interface SwimSilhouette {
  x: number;
  dOff: number;
  sp: number;
  s: number;
  ph: number;
}

interface TierLine {
  d: number;
  el: HTMLDivElement;
  tier: KrillionTierId;
  passed: boolean;
}

interface AnimationTween {
  t0: number;
  dur: number;
  ease: (t: number) => number;
  upd: (v: number) => void;
  done?: () => void;
}

const TIER_HEX: Record<KrillionTierId, string> = {
  plankton: '#8fa3c4',
  tooclever: '#ff9f43',
  schooler: '#4de3ff',
  rare: '#ff5252',
  deepcut: '#9d7bff',
  krillion: '#ffd166'
};

const TIER_TIMINGS: Record<KrillionTierId, { dur: number; ease: (t: number) => number }> = {
  plankton: { dur: 2900, ease: t => -(Math.cos(Math.PI * t) - 1) / 2 },
  tooclever: { dur: 2600, ease: t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) },
  schooler: { dur: 2700, ease: t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) },
  rare: { dur: 3000, ease: t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) },
  deepcut: { dur: 3700, ease: t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) },
  krillion: { dur: 4100, ease: t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) }
};

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}
function rand(a: number, b: number): number {
  return a + Math.random() * (b - a);
}
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function parseHexRgb(hex: string): [number, number, number] {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16)
  ];
}

function colorAtDepth(depth: number): string {
  if (depth <= OCEAN_STOPS[0][0]) return OCEAN_STOPS[0][1];
  for (let i = 0; i < OCEAN_STOPS.length - 1; i++) {
    const [d0, c0] = OCEAN_STOPS[i];
    const [d1, c1] = OCEAN_STOPS[i + 1];
    if (depth <= d1) {
      const t = (depth - d0) / (d1 - d0);
      const a = parseHexRgb(c0);
      const b = parseHexRgb(c1);
      return `rgb(${Math.round(lerp(a[0], b[0], t))},${Math.round(lerp(a[1], b[1], t))},${Math.round(lerp(a[2], b[2], t))})`;
    }
  }
  return OCEAN_STOPS[OCEAN_STOPS.length - 1][1];
}

export class KrillionDescentEngine {
  private host: HTMLElement;
  private stage!: HTMLDivElement;
  private seaCanvas!: HTMLCanvasElement;
  private foreCanvas!: HTMLCanvasElement;
  private seaCtx!: CanvasRenderingContext2D;
  private foreCtx!: CanvasRenderingContext2D;
  private world!: HTMLDivElement;
  private dimEl!: HTMLDivElement;
  private vignetteEl!: HTMLDivElement;
  private edgeEl!: HTMLDivElement;
  private flashEl!: HTMLDivElement;
  private crtEl!: HTMLDivElement;
  private depthNumEl!: HTMLDivElement;
  private scoreNumEl!: HTMLDivElement;
  private dotsEl!: HTMLDivElement;
  private promptCountEl!: HTMLDivElement;
  private mascotEl!: HTMLDivElement;
  private mascotImg!: HTMLImageElement;
  private blubEl!: HTMLSpanElement;
  private taglineEl!: HTMLDivElement;
  private sublineEl!: HTMLDivElement;

  private w = 800;
  private h = 600;
  private dpr = 1;
  private destroyed = false;
  private rafId: number | null = null;
  private resizeObs: ResizeObserver | null = null;
  private timers: number[] = [];

  // Camera & game state
  private camTarget = -45;
  private camCur = -45;
  private camJitter = -45;
  private camPrev = -45;
  private depthDisplayed = 0;
  private scoreDisplayed = 0;
  private settledDepth = 0;
  private roundStartDepth = 0;
  private completedRounds = 0;
  private chipDepth = 0;
  private chipDriftX = 0;
  private chipPlunging = false;
  private activeTier: KrillionTierId | null = null;
  private phaseState: 'intro' | 'descend' | 'round' | 'plunge' | 'landed' | 'finale' = 'intro';
  private activeCard: HTMLDivElement | null = null;
  private activeTierLines: TierLine[] | null = null;
  private mascotGold = false;
  private perchedIcon: HTMLElement | null = null;
  private lastTickSecond = -1;

  // Particle state
  private tweens: AnimationTween[] = [];
  private bgSnow: SnowFlake[] = [];
  private fgSnow: SnowFlake[] = [];
  private bubbles: FloatingBubble[] = [];
  private sparks: BurstParticle[] = [];
  private inkBlobs: InkBlob[] = [];
  private swimmers: SwimSilhouette[] = [];
  private krillSwarm: Array<{ ang: number; rad: number; w: number; ph: number; s: number }> | null = null;
  private swarmMode: 'follow' | 'hold' | null = null;
  private swarmExpand = 0;
  private krillionAnchor: { x: number; d: number } | null = null;
  private mascotOrbitCenter: { x: number; d: number } | null = null;

  // Mascot glide coords
  private mascotX = 200;
  private mascotY = 200;
  private mascotRot = 0;
  private lastIdleBubble = 0;
  private lastGoldGlitter = 0;
  private pokeTimeout: number | null = null;
  private currentBuddy: MascotCharacter = MASCOT_CHARACTERS[0];

  // Loaded images
  private imgSky = new Image();
  private imgBgTop = new Image();
  private imgBgMid = new Image();
  private imgBgTrench = new Image();
  private imgFloor = new Image();
  private imgKrill = new Image();
  private imgSchooler = new Image();

  constructor(host: HTMLElement, tagline = 'THE DAILY DIVE', subline = '7 prompts · 25 seconds each · rarer answers sink deeper') {
    this.host = host;
    const floorSrc = resolveAssetUrl('krillion/water-bg.webp');
    const krillSrc = resolveAssetUrl('krillion/tiers/krillion.png');
    this.imgSky.src = resolveAssetUrl('krillion/bg-sky.webp');
    this.imgBgTop.src = resolveAssetUrl('krillion/bg-top.webp');
    this.imgBgMid.src = resolveAssetUrl('krillion/bg-mid.webp');
    this.imgBgTrench.src = resolveAssetUrl('krillion/bg-trench.webp');
    this.imgFloor.src = floorSrc;
    this.imgKrill.src = krillSrc;
    this.imgSchooler.src = resolveAssetUrl('krillion/tiers/schooler.png');

    host.innerHTML = `
      <div class="ds-stage">
        <canvas class="ds-sea"></canvas>
        <div class="ds-world">
          <div class="ds-surface">
            <div class="ds-title"></div>
            <div class="ds-tagline"></div>
            <div class="ds-subline"></div>
          </div>
          <img class="ds-floor" src="${floorSrc}" alt="" onerror="this.style.display='none'" />
        </div>
        <canvas class="ds-fore"></canvas>
        <div class="ds-dim"></div>
        <div class="ds-vignette"></div>
        <div class="ds-edge"></div>
        <div class="ds-flash"></div>
        <div class="ds-hud">
          <div class="ds-pod ds-px"><div class="label">DEPTH</div><div class="ds-depth-num">0m</div></div>
          <div class="ds-hud-mid"><div class="ds-dots"></div><div class="ds-prompt-count">SURFACE</div></div>
          <div class="ds-pod ds-px ds-score-pod"><div class="label">SCORE</div><div class="ds-score-num">0</div></div>
        </div>
        <div class="ds-mascot" title="poke your krill!">
          <span class="ds-mascot-sprite">
            <img src="${krillSrc}" alt="krill" onerror="this.style.opacity='0'" />
          </span>
          <span class="ds-blub">blub!</span>
        </div>
        <div class="ds-crt"></div>
      </div>
    `;

    this.stage = host.querySelector('.ds-stage')!;
    this.seaCanvas = host.querySelector('.ds-sea')!;
    this.foreCanvas = host.querySelector('.ds-fore')!;
    this.seaCtx = this.seaCanvas.getContext('2d')!;
    this.foreCtx = this.foreCanvas.getContext('2d')!;
    this.world = host.querySelector('.ds-world')!;
    this.dimEl = host.querySelector('.ds-dim')!;
    this.vignetteEl = host.querySelector('.ds-vignette')!;
    this.edgeEl = host.querySelector('.ds-edge')!;
    this.flashEl = host.querySelector('.ds-flash')!;
    this.crtEl = host.querySelector('.ds-crt')!;
    this.depthNumEl = host.querySelector('.ds-depth-num')!;
    this.scoreNumEl = host.querySelector('.ds-score-num')!;
    this.dotsEl = host.querySelector('.ds-dots')!;
    this.promptCountEl = host.querySelector('.ds-prompt-count')!;
    this.mascotEl = host.querySelector('.ds-mascot')!;
    this.mascotImg = this.mascotEl.querySelector('img')!;
    this.blubEl = this.mascotEl.querySelector('.ds-blub')!;
    this.taglineEl = host.querySelector('.ds-tagline')!;
    this.sublineEl = host.querySelector('.ds-subline')!;

    const titleEl = host.querySelector('.ds-title')!;
    'KRILLION'.split('').forEach((ch, idx) => {
      const span = document.createElement('span');
      span.textContent = ch;
      span.style.animationDelay = `${idx * 0.18}s`;
      titleEl.appendChild(span);
    });

    const surfaceEl = host.querySelector('.ds-surface') as HTMLDivElement;
    surfaceEl.style.top = '-250px';
    this.taglineEl.textContent = tagline;
    this.sublineEl.textContent = subline;

    const floorEl = host.querySelector('.ds-floor') as HTMLImageElement;
    floorEl.style.top = '14020px';

    for (let i = 0; i < 7; i++) {
      this.dotsEl.appendChild(document.createElement('i'));
    }

    for (const [depth, text, side, major] of OCEAN_AMBIENT) {
      const amb = document.createElement('div');
      amb.className = `ds-amb ${side}${major ? ' major' : ''}`;
      amb.innerHTML = side === 'L' ? `<span class="dash">──</span> ${text}` : `${text} <span class="dash">──</span>`;
      amb.style.top = `${depth * 2 - 9}px`;
      this.world.appendChild(amb);
    }

    for (let i = 0; i < 4; i++) {
      this.swimmers.push({
        x: Math.random() * 600,
        dOff: rand(-180, 180),
        sp: rand(14, 34) * (Math.random() < 0.5 ? -1 : 1),
        s: rand(7, 14),
        ph: rand(0, 9)
      });
    }

    this.mascotEl.addEventListener('click', this.onPokeMascot);
    this.host.addEventListener('pointermove', this.onPointerMove);

    this.resize();
    this.resizeObs = new ResizeObserver(() => this.resize());
    this.resizeObs.observe(this.host);

    this.setHudCounts();
    let prevTs = performance.now();
    const tick = (now: number) => {
      if (this.destroyed) return;
      this.rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.08, Math.max(0.001, (now - prevTs) / 1000));
      prevTs = now;
      try {
        this.update(now, dt, now / 1000);
      } catch (err) {
        console.warn('Krillion frame recovery:', err);
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private schedule(fn: () => void, ms: number): number {
    const id = window.setTimeout(fn, ms);
    this.timers.push(id);
    return id;
  }

  private resize() {
    this.w = this.host.clientWidth || 800;
    this.h = this.host.clientHeight || 600;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.seaCanvas.width = Math.floor(this.w * this.dpr);
    this.seaCanvas.height = Math.floor(this.h * this.dpr);
    this.seaCanvas.style.width = `${this.w}px`;
    this.seaCanvas.style.height = `${this.h}px`;
    this.seaCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    this.foreCanvas.width = Math.floor(this.w * this.dpr);
    this.foreCanvas.height = Math.floor(this.h * this.dpr);
    this.foreCanvas.style.width = `${this.w}px`;
    this.foreCanvas.style.height = `${this.h}px`;
    this.foreCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    if (this.bgSnow.length === 0) {
      for (let i = 0; i < 65; i++) {
        this.bgSnow.push({
          x: Math.random() * this.w,
          y: Math.random() * this.h,
          par: 0.35 + 0.5 * Math.random(),
          r: 0.8 + 1.4 * Math.random(),
          a: 0.12 + 0.25 * Math.random(),
          ph: 9 * Math.random()
        });
      }
      for (let i = 0; i < 24; i++) {
        this.fgSnow.push({
          x: Math.random() * this.w,
          y: Math.random() * this.h,
          par: 1.15 + 0.45 * Math.random(),
          r: 1 + 1.8 * Math.random(),
          a: 0.18 + 0.3 * Math.random(),
          ph: 9 * Math.random()
        });
      }
    }
  }

  setModeBanner(tagline: string, subline: string) {
    this.taglineEl.textContent = tagline;
    this.sublineEl.textContent = subline;
  }

  setBuddy(buddyId: string) {
    const buddy = MASCOT_CHARACTERS.find(c => c.id === buddyId) || MASCOT_CHARACTERS[0];
    this.currentBuddy = buddy;
    this.mascotImg.src = this.mascotGold ? buddy.goldSprite : buddy.sprite;
    this.mascotImg.alt = buddy.alt;
    this.blubEl.textContent = buddy.blub;
    this.mascotEl.style.setProperty('--dsm-color', buddy.color);
    this.mascotEl.style.setProperty('--dsm-shadow', `${buddy.color}73`);
    this.mascotEl.style.setProperty('--dsm-glow', `${buddy.color}b3`);
  }

  private onPokeMascot = () => {
    krillionAudio.play('blub');
    this.triggerMascotClass(this.currentBuddy.poke, 950);
    this.blubEl.classList.remove('show');
    void this.blubEl.offsetWidth;
    this.blubEl.classList.add('show');
    for (let i = 0; i < 6; i++) {
      this.spawnBubble(this.mascotX + rand(-16, 26), this.mascotY - 16, rand(1, 4));
    }
    this.spawnBurst(this.mascotX, this.mascotY, this.mascotGold ? '#ffd166' : this.currentBuddy.color, 10, 0.5);
  };

  private onPointerMove = (e: PointerEvent) => {
    if (this.camJitter <= 450 || this.sparks.length > 220) return;
    if (Math.random() > 0.35) return;
    const rect = this.host.getBoundingClientRect();
    this.sparks.push({
      x: e.clientX - rect.left + rand(-6, 6),
      d: this.screenToDepth(e.clientY - rect.top) + rand(-4, 4),
      vx: rand(-14, 14),
      vd: rand(-5, 5),
      r: 1.6,
      life: 0.9,
      t: 0,
      color: '#4de3ff'
    });
  };

  private depthToScreenY(depth: number): number {
    return (depth - this.camJitter) * 2 + this.h / 2;
  }

  private screenToDepth(screenY: number): number {
    return this.camJitter + (screenY - this.h / 2) / 2;
  }

  private anchorX(): number {
    return this.w / 2 - (this.w < 700 ? 22 : 0);
  }

  private cardOffsetDepth(): number {
    return Math.max(20, (this.h / 2 - 190) / 2);
  }

  private triggerMascotClass(cls: string, ms?: number) {
    this.mascotImg.classList.remove('celebrate', 'faint', 'sad', 'roll', 'dart', 'jet', 'chomp', 'punch');
    void this.mascotImg.offsetWidth;
    if (cls) this.mascotImg.classList.add(cls);
    if (this.pokeTimeout) clearTimeout(this.pokeTimeout);
    if (cls && ms) {
      this.pokeTimeout = window.setTimeout(() => {
        this.mascotImg.classList.remove(cls);
      }, ms);
    }
  }

  private clearTierLines(instant = false) {
    if (!this.activeTierLines) return;
    for (const item of this.activeTierLines) {
      if (instant) {
        item.el.remove();
      } else {
        item.el.style.transition = 'opacity .6s';
        item.el.style.opacity = '0';
        setTimeout(() => item.el.remove(), 650);
      }
    }
    this.activeTierLines = null;
  }

  private setHudCounts() {
    Array.from(this.dotsEl.children).forEach((dot, idx) => {
      dot.className =
        idx < this.completedRounds
          ? 'done'
          : idx === this.completedRounds && this.phaseState !== 'intro' && this.completedRounds < 7
          ? 'cur'
          : '';
    });
    this.promptCountEl.textContent =
      this.phaseState === 'intro'
        ? 'SURFACE'
        : this.completedRounds >= 7
        ? 'DIVE COMPLETE'
        : `PROMPT ${Math.min(this.completedRounds + 1, 7)} OF 7`;
  }

  private animateScore(nextScore: number, isKrillion: boolean) {
    const startScore = this.scoreDisplayed;
    this.scoreDisplayed = nextScore;
    const dur = isKrillion ? 1100 : 700;
    const t0 = performance.now();
    const step = (now: number) => {
      if (this.destroyed) return;
      const p = Math.min((now - t0) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      this.scoreNumEl.textContent = String(Math.round(startScore + (nextScore - startScore) * (isKrillion && ease < 0.9 ? 1.06 * ease : ease)));
      if (p < 1) {
        requestAnimationFrame(step);
      } else {
        this.scoreNumEl.textContent = String(nextScore);
        if (isKrillion) {
          this.scoreNumEl.classList.add('slam');
          setTimeout(() => this.scoreNumEl.classList.remove('slam'), 520);
        }
      }
    };
    requestAnimationFrame(step);
  }

  private shakeStage() {
    this.stage.classList.remove('ds-shake');
    void this.stage.offsetWidth;
    this.stage.classList.add('ds-shake');
  }

  private zapCrt() {
    this.crtEl.classList.remove('zap');
    void this.crtEl.offsetWidth;
    this.crtEl.classList.add('zap');
  }

  private flashColor(color: string, count: number, durMs: number) {
    let n = 0;
    const run = () => {
      this.flashEl.style.transition = 'none';
      this.flashEl.style.background = color;
      this.flashEl.style.opacity = '0.42';
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          this.flashEl.style.transition = `opacity ${durMs}ms ease-out`;
          this.flashEl.style.opacity = '0';
        })
      );
      n += 1;
      if (n < count) this.schedule(run, durMs * 2.1);
    };
    run();
  }

  private spawnBubble(screenX: number, screenY: number, r: number, col = '200,235,255') {
    if (this.bubbles.length > 90) return;
    this.bubbles.push({
      x: screenX + rand(-3, 3),
      d: this.screenToDepth(screenY),
      r,
      vd: 14 + 18 * Math.random(),
      wob: 9 * Math.random(),
      life: 4,
      col
    });
  }

  private spawnBurst(screenX: number, screenY: number, color: string, count: number, power: number) {
    const d = this.screenToDepth(screenY);
    for (let i = 0; i < count && this.sparks.length < 240; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (30 + 130 * Math.random()) * power;
      this.sparks.push({
        x: screenX,
        d,
        vx: Math.cos(ang) * spd,
        vd: (Math.sin(ang) * spd) / 2,
        r: 1.5 + 2.5 * Math.random(),
        life: 0.6 + 0.8 * Math.random(),
        t: 0,
        color
      });
    }
  }

  private spawnInk(screenX: number, screenY: number, count: number) {
    const d = this.screenToDepth(screenY);
    for (let i = 0; i < count && this.inkBlobs.length < 30; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = rand(6, 60);
      this.inkBlobs.push({
        x: screenX,
        d,
        vx: Math.cos(ang) * spd,
        vd: (Math.sin(ang) * spd) / 2,
        r: rand(12, 44),
        life: rand(1.2, 2.2),
        t: 0
      });
    }
  }

  private setSpotlight(x: number, y: number, r = 66) {
    this.dimEl.style.background = `radial-gradient(circle at ${x}px ${y}px, transparent ${r}px, rgba(2,4,10,.72) ${r + 90}px, rgba(2,4,10,.96) ${r + 260}px)`;
  }

  private setGold(active: boolean) {
    this.mascotGold = active;
    this.mascotEl.classList.toggle('gold', active);
    this.mascotImg.src = active ? this.currentBuddy.goldSprite : this.currentBuddy.sprite;
  }

  private mountPromptCard(roundIdx: number, promptText: string, depth: number, delaySec = 0) {
    this.activeCard?.remove();
    const card = document.createElement('div');
    card.className = 'ds-card ds-px';
    card.style.top = `${depth * 2}px`;
    if (delaySec) card.style.animationDelay = `${delaySec}s`;
    card.innerHTML = `<div class="rnd">PROMPT ${roundIdx + 1} OF 7</div><div class="prompt"></div><div class="hint">&#9660; rarer answers sink deeper &#9660;</div>`;
    card.querySelector('.prompt')!.textContent = promptText;
    this.world.appendChild(card);
    this.activeCard = card;
  }

  private mountLandedBanner(payload: PlungePayload, depth: number) {
    if (payload.tier && this.activeTierLines) {
      for (const tl of this.activeTierLines) {
        if (tl.tier === payload.tier) {
          tl.el.style.transition = 'opacity .5s';
          tl.el.style.opacity = '0';
        }
      }
    }
    const el = document.createElement('div');
    const tc = payload.tier ? `var(--tier-${payload.tier})` : 'var(--tier-miss)';
    el.className = `ds-landed${payload.tier ? '' : ' miss'}`;
    el.style.top = `${depth * 2}px`;
    el.style.setProperty('--tc', tc);
    const tierInfo = payload.tier ? TIERS[payload.tier] : null;
    el.innerHTML =
      (tierInfo ? `<img class="icon" src="${tierInfo.sprite}" alt="" onerror="this.style.display='none'" />` : '') +
      `<div class="tname">${tierInfo ? tierInfo.name.toUpperCase() : 'NOTHING LANDED'}</div>` +
      `<div class="tans"></div>` +
      `<div class="tpts"><b>+${payload.points} PTS</b>${payload.points > 0 ? ` &middot; sink ${(payload.points * 10).toLocaleString()}m` : ''}</div>` +
      `<div class="tsub"></div>`;
    el.querySelector('.tans')!.textContent = payload.answerText ? `“${payload.answerText}”` : '—';
    el.querySelector('.tsub')!.textContent = payload.sub;
    this.world.appendChild(el);
    return el;
  }

  intro() {
    this.world.querySelectorAll('.ds-landed,.ds-card,.ds-tierline,.ds-chip').forEach(el => el.remove());
    this.activeTierLines = null;
    this.activeCard = null;
    this.world.classList.remove('ds-reveal');
    this.dimEl.classList.remove('on');
    this.tweens.length = 0;
    this.krillSwarm = null;
    this.swarmMode = null;
    this.swarmExpand = 0;
    this.krillionAnchor = null;
    this.mascotOrbitCenter = null;
    this.perchedIcon = null;
    this.mascotEl.classList.remove('perched');
    this.setGold(false);
    this.settledDepth = 0;
    this.completedRounds = 0;
    this.depthDisplayed = 0;
    this.scoreDisplayed = 0;
    this.scoreNumEl.textContent = '0';
    this.phaseState = 'intro';
    this.camTarget = -45;
    this.camCur = -45;
    this.camJitter = -45;
    this.camPrev = -45;
    this.setHudCounts();
  }

  descendToRound(roundIdx: number, promptText: string, durationMs = 1700) {
    this.clearTierLines();
    this.world.classList.remove('ds-reveal');
    this.perchedIcon = null;
    this.mascotEl.classList.remove('perched');
    this.mascotOrbitCenter = null;
    this.world.querySelectorAll('.ds-landed').forEach(el => {
      const hEl = el as HTMLElement;
      hEl.style.transition = 'opacity .6s';
      hEl.style.opacity = '0';
      setTimeout(() => el.remove(), 650);
    });
    this.roundStartDepth = this.settledDepth;
    this.mountPromptCard(roundIdx, promptText, this.roundStartDepth, 0.35);
    this.phaseState = 'descend';
    this.setHudCounts();
    const startCam = this.camTarget;
    const endCam = this.roundStartDepth + this.cardOffsetDepth();
    this.tweens.push({
      t0: performance.now(),
      dur: durationMs,
      ease: easeInOutCubic,
      upd: v => {
        this.camTarget = lerp(startCam, endCam, v);
      },
      done: () => {
        this.phaseState = 'round';
        this.setHudCounts();
      }
    });
  }

  plunge(payload: PlungePayload, onDone: () => void) {
    if (payload.tier !== null) {
      this.clearTierLines(true);
      this.activeTierLines = [];
      for (const tid of TIER_IDS) {
        const tier = TIERS[tid];
        const d = this.roundStartDepth + tier.score * 10;
        const line = document.createElement('div');
        line.className = 'ds-tierline';
        line.style.top = `${d * 2}px`;
        line.style.setProperty('--tc', `var(--tier-${tid})`);
        line.innerHTML = `<div class="tag"><img src="${tier.sprite}" alt="" onerror="this.style.display='none'" />${tier.name.toUpperCase()} &middot; ${tier.score}</div>`;
        line.style.opacity = '0';
        this.world.appendChild(line);
        const delay = 85 * this.activeTierLines.length;
        requestAnimationFrame(() => {
          line.style.transition = `opacity .55s ease-out ${delay}ms`;
          line.style.opacity = '1';
        });
        this.activeTierLines.push({ d, el: line, tier: tid, passed: false });
      }
    }

    this.phaseState = 'plunge';
    this.world.classList.add('ds-reveal');
    const baseD = this.roundStartDepth;
    const tierKey = payload.tier;
    this.activeTier = tierKey;

    if (this.activeCard) {
      const c = this.activeCard;
      this.spawnBurst(this.anchorX(), this.depthToScreenY(baseD + 60), '#4de3ff', 12, 0.6);
      c.classList.add('gone');
      setTimeout(() => c.remove(), 650);
      this.activeCard = null;
    }

    if (!tierKey) {
      const missD = baseD + 40;
      this.shakeStage();
      this.zapCrt();
      krillionAudio.play('miss');
      this.flashColor('rgba(61,79,110,.5)', 1, 200);
      this.triggerMascotClass('sad', 2600);
      this.schedule(() => {
        this.mountLandedBanner(payload, missD);
        this.settledDepth = baseD;
        this.completedRounds += 1;
        this.camTarget = missD + 30;
        this.depthDisplayed = baseD;
        this.animateScore(payload.newScore, false);
        this.phaseState = 'landed';
        this.setHudCounts();
        this.schedule(() => this.world.classList.remove('ds-reveal'), 900);
        onDone();
      }, 900);
      return;
    }

    const tierInfo = TIERS[tierKey];
    const timing = TIER_TIMINGS[tierKey];
    const targetD = baseD + tierInfo.score * 10;
    const chip = document.createElement('div');
    chip.className = 'ds-chip ds-px';
    chip.style.setProperty('--cc', `var(--tier-${tierKey})`);
    chip.textContent = `“${payload.answerText.toUpperCase()}”`;
    this.world.appendChild(chip);

    const startChipD = baseD + 90;
    const startDisplayD = this.depthDisplayed;
    this.chipDepth = startChipD;
    this.chipPlunging = true;
    krillionAudio.play('sink');

    if (tierKey === 'plankton') {
      this.triggerMascotClass('sad', timing.dur + 800);
    } else if (tierKey === 'tooclever') {
      this.flashColor('rgba(255,159,67,.7)', 3, 130);
      this.shakeStage();
      this.triggerMascotClass('faint', 2400);
      this.spawnFishSwarm(timing.dur);
    } else if (tierKey === 'rare') {
      this.flashColor('rgba(255,82,82,.4)', 1, 220);
      this.spawnInk(this.anchorX(), this.depthToScreenY(startChipD), 10);
    } else if (tierKey === 'deepcut') {
      this.setSpotlight(this.anchorX(), this.depthToScreenY(startChipD));
      this.dimEl.classList.add('on');
    } else if (tierKey === 'krillion') {
      this.flashColor('rgba(255,209,102,.45)', 1, 180);
      chip.classList.add('gold');
      this.swarmMode = 'follow';
      this.swarmExpand = 0;
      const count = this.w < 700 ? 14 : 20;
      this.krillSwarm = Array.from({ length: count }, () => ({
        ang: Math.random() * Math.PI * 2,
        rad: 30 + 48 * Math.random(),
        w: (0.7 + 1.5 * Math.random()) * (Math.random() < 0.5 ? -1 : 1),
        ph: 9 * Math.random(),
        s: 16 + 14 * Math.random()
      }));
    }

    let plungeCompleted = false;
    const finishPlunge = () => {
      if (plungeCompleted || this.destroyed || this.phaseState !== 'plunge') return;
      plungeCompleted = true;
      this.chipPlunging = false;
      chip.remove();
      this.phaseState = 'landed';
      krillionAudio.play(
        tierKey === 'krillion'
          ? 'krillion'
          : tierKey === 'plankton' || tierKey === 'tooclever'
          ? 'land_small'
          : 'land_big'
      );
      const landed = this.mountLandedBanner(payload, targetD);
      this.settledDepth = targetD;
      this.completedRounds += 1;
      this.camTarget = targetD + 30;

      const lx = this.anchorX();
      const ly = this.depthToScreenY(targetD);
      const hex = TIER_HEX[tierKey];

      if (tierKey === 'plankton') {
        this.spawnBurst(lx, ly, '#8fa3c4', 8, 0.4);
        this.depthDisplayed = targetD;
        this.animateScore(payload.newScore, false);
      } else if (tierKey === 'tooclever') {
        this.flashColor('rgba(255,159,67,.6)', 2, 130);
        this.shakeStage();
        this.spawnBurst(lx, ly, hex, 18, 0.7);
        this.depthDisplayed = targetD;
        this.animateScore(payload.newScore, false);
      } else if (tierKey === 'schooler') {
        this.spawnBurst(lx, ly, hex, 22, 0.8);
        this.depthDisplayed = targetD;
        this.animateScore(payload.newScore, false);
      } else if (tierKey === 'rare') {
        this.spawnInk(lx, ly, 22);
        this.spawnBurst(lx, ly, hex, 26, 0.9);
        this.shakeStage();
        this.flashColor('rgba(255,82,82,.45)', 1, 240);
        this.depthDisplayed = targetD;
        this.animateScore(payload.newScore, false);
      } else if (tierKey === 'deepcut') {
        this.setSpotlight(lx, ly, 200);
        this.spawnBurst(lx, ly, hex, 18, 0.7);
        this.depthDisplayed = targetD;
        this.animateScore(payload.newScore, false);
        this.schedule(() => this.dimEl.classList.remove('on'), 2200);
      } else if (tierKey === 'krillion') {
        this.swarmMode = 'hold';
        this.krillionAnchor = { x: lx, d: targetD };
        landed.classList.add('perched');
        this.flashColor('rgba(255,209,102,.35)', 1, 220);
        this.triggerMascotClass('celebrate', 1250);
        this.mascotOrbitCenter = { x: lx, d: targetD };
        this.schedule(() => {
          this.setGold(true);
          this.tweens.push({
            t0: performance.now(),
            dur: 1400,
            ease: easeOutCubic,
            upd: v => {
              this.swarmExpand = v;
            },
            done: () => {
              this.krillSwarm = null;
              this.swarmMode = null;
              this.swarmExpand = 0;
            }
          });
          this.animateScore(payload.newScore, true);
          this.schedule(() => {
            const startD = this.depthDisplayed;
            let stepIdx = 0;
            const iv = window.setInterval(() => {
              stepIdx += 1;
              this.depthDisplayed = Math.round(startD + (targetD - startD) * (1 - Math.pow(1 - stepIdx / 8, 2)));
              this.depthNumEl.classList.remove('crank');
              void this.depthNumEl.offsetWidth;
              this.depthNumEl.classList.add('crank');
              if (stepIdx >= 8) {
                clearInterval(iv);
                this.depthDisplayed = targetD;
              }
            }, 105);
            this.timers.push(iv);
          }, 300);
          this.schedule(() => {
            this.mascotOrbitCenter = null;
            if (this.phaseState === 'landed') {
              this.perchedIcon = landed.querySelector('.icon');
            }
          }, 850);
        }, 900);
      }

      this.setHudCounts();
      this.clearTierLines();
      this.world.classList.remove('ds-reveal');
      onDone();
    };

    const failsafeId = this.schedule(() => {
      if (!plungeCompleted) {
        this.chipDepth = targetD;
        finishPlunge();
      }
    }, timing.dur + 1200);

    this.tweens.push({
      t0: performance.now(),
      dur: timing.dur,
      ease: timing.ease,
      upd: v => {
        this.chipDepth = lerp(startChipD, targetD, v);
        let rot = 0;
        if (tierKey === 'plankton') {
          this.chipDriftX = 36 * Math.sin(7 * v) * (1 - 0.25 * v);
          rot = 0.55 * this.chipDriftX;
        } else if (tierKey === 'tooclever') {
          this.chipDriftX = 7 * Math.sin(42 * v) + rand(-2, 2);
          rot = rand(-3, 3);
        } else if (tierKey === 'krillion') {
          this.chipDriftX = Math.sin(24 * v) * (1 - v) * 26;
          rot = 0.5 * this.chipDriftX;
        } else {
          this.chipDriftX = Math.sin(16 * v) * (1 - v) * 14;
          rot = 0.4 * this.chipDriftX;
        }
        chip.style.transform = `translate3d(calc(-50% + ${this.chipDriftX}px), ${this.chipDepth * 2}px, 0) rotate(${rot}deg)`;
        this.camTarget = this.chipDepth + 30;
        if (tierKey !== 'krillion') {
          this.depthDisplayed = lerp(startDisplayD, targetD, v);
        }

        const cx = this.anchorX() + this.chipDriftX;
        const cy = this.depthToScreenY(this.chipDepth);
        if (tierKey === 'plankton' && Math.random() < 0.25) {
          this.spawnBubble(cx + rand(-30, 30), cy, 1.5, '143,163,196');
        } else if (tierKey === 'rare' && Math.random() < 0.09) {
          this.spawnInk(cx + rand(-20, 20), cy - 10, 3);
        } else if (tierKey === 'deepcut') {
          this.setSpotlight(cx, cy);
          if (Math.random() < 0.3) this.spawnBubble(cx + rand(-20, 20), cy, rand(1, 3));
        } else if (Math.random() < 0.55) {
          this.spawnBubble(cx + rand(-30, 30), cy, rand(1.5, 4));
        }

        if (this.activeTierLines) {
          for (const tl of this.activeTierLines) {
            if (!tl.passed && this.chipDepth > tl.d - 4) {
              tl.passed = true;
              tl.el.classList.add('passed');
              krillionAudio.play('tierline');
              if (tl.tier !== tierKey) {
                this.spawnBurst(this.anchorX(), this.depthToScreenY(tl.d), TIER_HEX[tl.tier], 7, 0.5);
              }
            }
          }
        }
      },
      done: () => {
        clearTimeout(failsafeId);
        finishPlunge();
      }
    });
  }

  private spawnFishSwarm(durMs: number) {
    const n = this.w < 700 ? 8 : 11;
    const schoolerSrc = resolveAssetUrl('krillion/tiers/schooler.png');
    for (let i = 0; i < n; i++) {
      const fish = document.createElement('img');
      fish.src = schoolerSrc;
      fish.alt = '';
      fish.className = 'ds-swarm-fish';
      fish.onerror = () => {
        fish.style.display = 'none';
      };
      this.stage.appendChild(fish);
      const fromLeft = i % 2 === 0;
      const x0 = fromLeft ? -70 : this.w + 70;
      const x1 = fromLeft ? this.w + 70 : -70;
      const yBase = 0.42 * this.h + rand(-130, 130);
      const delay = 110 * i;
      const animDur = rand(1200, 1900);
      fish.animate(
        [
          { transform: `translate(${x0}px,${yBase}px) scaleX(${fromLeft ? 1 : -1})` },
          {
            transform: `translate(${(x0 + x1) / 2}px,${0.42 * this.h + rand(-30, 30)}px) scaleX(${fromLeft ? 1 : -1}) rotate(${rand(-14, 14)}deg)`,
            offset: 0.5
          },
          { transform: `translate(${x1}px,${yBase + rand(-60, 60)}px) scaleX(${fromLeft ? 1 : -1})` }
        ],
        { duration: animDur, delay, easing: 'cubic-bezier(.45,.05,.55,.95)', fill: 'both' }
      );
      setTimeout(() => fish.remove(), Math.min(delay + animDur + 100, durMs + 1400));
    }
  }

  finale() {
    this.world.querySelectorAll('.ds-landed,.ds-card,.ds-tierline,.ds-chip').forEach(el => el.remove());
    this.activeTierLines = null;
    this.activeCard = null;
    this.world.classList.remove('ds-reveal');
    this.dimEl.classList.remove('on');
    this.tweens.length = 0;
    this.krillSwarm = null;
    this.swarmMode = null;
    this.swarmExpand = 0;
    this.krillionAnchor = null;
    this.mascotOrbitCenter = null;
    this.perchedIcon = null;
    this.mascotEl.classList.remove('perched');
    this.phaseState = 'finale';
    const startCam = this.camTarget;
    this.tweens.push({
      t0: performance.now(),
      dur: Math.min(5000, Math.max(2000, startCam * 2)),
      ease: easeOutCubic,
      upd: v => {
        this.camTarget = lerp(startCam, -45, v);
      }
    });
    krillionAudio.play('surface');
    this.setHudCounts();
  }

  setUrgency(ratio: number) {
    this.host.style.setProperty('--ds-urgency', ratio.toFixed(3));
    this.edgeEl.classList.toggle('danger', ratio > 0.8);
    if (ratio > 0.8 && ratio < 1) {
      const sec = Math.ceil((1 - ratio) * 15);
      if (sec !== this.lastTickSecond) {
        this.lastTickSecond = sec;
        krillionAudio.play('tick');
      }
    } else {
      this.lastTickSecond = -1;
    }
  }

  typeFx(screenX: number, screenY: number) {
    const rect = this.host.getBoundingClientRect();
    const x = screenX - rect.left;
    const y = screenY - rect.top;
    this.spawnBubble(x, y, rand(1, 3));
  }

  submitFx(rect: DOMRect) {
    krillionAudio.play('submit');
    const hostRect = this.host.getBoundingClientRect();
    for (let i = 0; i < 12; i++) {
      this.spawnBubble(
        rect.left - hostRect.left + rand(0, rect.width),
        rect.top - hostRect.top + rand(0, rect.height),
        rand(2, 5)
      );
    }
    this.edgeEl.classList.remove('danger');
    this.host.style.setProperty('--ds-urgency', '0');
  }

  rejectFx() {
    this.zapCrt();
    krillionAudio.play('reject');
    this.spawnBubble(this.anchorX() + rand(-40, 40), this.h - 120, 2.2, '143,163,196');
  }

  private drawParallaxBand(img: HTMLImageElement, d0: number, d1: number, alpha: number) {
    if (!img.complete || !img.naturalWidth) return;
    const y0 = this.depthToScreenY(d0);
    const y1 = this.depthToScreenY(d1);
    if (y1 < -60 || y0 > this.h + 60) return;
    const bandH = (this.w * img.naturalHeight) / img.naturalWidth;
    this.seaCtx.save();
    this.seaCtx.globalAlpha = alpha;
    this.seaCtx.beginPath();
    this.seaCtx.rect(0, y0, this.w, y1 - y0);
    this.seaCtx.clip();
    const startY = y0 + Math.floor(Math.max(0, -y0) / bandH) * bandH;
    for (let y = startY; y < Math.min(y1, this.h); y += bandH) {
      this.seaCtx.drawImage(img, 0, y, this.w, bandH + 1);
    }
    this.seaCtx.restore();
    this.seaCtx.globalAlpha = 1;
  }

  private drawFish(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, dir: number) {
    ctx.beginPath();
    ctx.ellipse(x, y, s, 0.45 * s, 0, 0, 7);
    ctx.moveTo(x - dir * s, y);
    ctx.lineTo(x - dir * s * 1.7, y - 0.5 * s);
    ctx.lineTo(x - dir * s * 1.7, y + 0.5 * s);
    ctx.closePath();
    ctx.fill();
  }

  private depthVisible(d: number, margin: number): boolean {
    const sy = this.depthToScreenY(d);
    return sy > -margin && sy < this.h + margin;
  }

  private update(now: number, dt: number, elapsedSec: number) {
    for (let i = this.tweens.length - 1; i >= 0; i--) {
      const tw = this.tweens[i];
      const p = (now - tw.t0) / tw.dur;
      if (p >= 1) {
        tw.upd(tw.ease(1));
        this.tweens.splice(i, 1);
        tw.done?.();
      } else {
        tw.upd(tw.ease(Math.max(0, p)));
      }
    }

    this.camCur += (this.camTarget - this.camCur) * (1 - Math.exp(-6 * dt));
    this.camPrev = this.camJitter;
    this.camJitter = this.camCur + 2.2 * Math.sin(0.45 * elapsedSec);
    this.world.style.transform = `translate3d(0, ${this.h / 2 - 2 * this.camJitter}px, 0)`;

    const dispText = `${Math.round(this.depthDisplayed).toLocaleString()}m`;
    if (this.depthNumEl.textContent !== dispText) {
      this.depthNumEl.textContent = dispText;
    }

    this.vignetteEl.style.opacity = Math.min(0.72, 0.25 + Math.max(0, this.camJitter) / 2400).toFixed(3);

    // Draw background canvas
    const g = this.seaCtx;
    const grad = g.createLinearGradient(0, 0, 0, this.h);
    grad.addColorStop(0, colorAtDepth(Math.max(0, this.camJitter - this.h / 4)));
    grad.addColorStop(0.5, colorAtDepth(Math.max(0, this.camJitter)));
    grad.addColorStop(1, colorAtDepth(Math.max(0, this.camJitter + this.h / 4)));
    g.fillStyle = grad;
    g.fillRect(0, 0, this.w, this.h);

    this.drawParallaxBand(this.imgBgTop, 40, 470, 0.45);
    this.drawParallaxBand(this.imgBgMid, 480, 2620, 0.5);
    this.drawParallaxBand(this.imgBgTrench, 2950, 7060, 0.55);

    const surfaceY = this.depthToScreenY(0);
    if (surfaceY > -40) {
      if (this.imgSky.complete && this.imgSky.naturalWidth) {
        const skyH = (this.w * this.imgSky.naturalHeight) / this.imgSky.naturalWidth;
        const skyY = surfaceY + 6 - skyH;
        if (skyY > 0) {
          g.fillStyle = '#81cbe8';
          g.fillRect(0, 0, this.w, skyY + 1);
        }
        g.drawImage(this.imgSky, 0, skyY, this.w, skyH);
      } else {
        const sg = g.createLinearGradient(0, surfaceY - 400, 0, surfaceY);
        sg.addColorStop(0, '#8fd0f0');
        sg.addColorStop(1, '#d8f0ff');
        g.fillStyle = sg;
        g.fillRect(0, 0, this.w, Math.max(0, surfaceY));
      }

      // Ocean waves at 0m
      g.beginPath();
      g.moveTo(0, surfaceY);
      for (let x = 0; x <= this.w; x += 8) {
        g.lineTo(x, surfaceY + 3 * Math.sin(0.02 * x + 1.6 * elapsedSec) + 2.4 * Math.sin(0.011 * x - elapsedSec));
      }
      g.lineTo(this.w, surfaceY + 30);
      g.lineTo(0, surfaceY + 30);
      g.closePath();
      g.fillStyle = colorAtDepth(0);
      g.fill();

      g.beginPath();
      for (let x = 0; x <= this.w; x += 8) {
        const y = surfaceY + 3 * Math.sin(0.02 * x + 1.6 * elapsedSec) + 2.4 * Math.sin(0.011 * x - elapsedSec);
        if (x === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.strokeStyle = 'rgba(232,241,255,.6)';
      g.lineWidth = 2;
      g.stroke();
    }

    const camDelta = (this.camJitter - this.camPrev) * 2;
    for (const s of this.bgSnow) {
      s.y -= camDelta * s.par - 7.2 * dt;
      s.x += 9 * Math.sin(0.6 * elapsedSec + s.ph) * dt;
      if (s.y > this.h + 10) s.y -= this.h + 20;
      if (s.y < -10) s.y += this.h + 20;
      if (s.x > this.w + 10) s.x = -10;
      if (s.x < -10) s.x = this.w + 10;
      g.fillStyle = `rgba(200,220,255,${s.a})`;
      g.fillRect(s.x, s.y, s.r, s.r);
    }

    // Sea silhouettes + Titanic
    const silColor = 'rgba(4,9,18,0.85)';
    if (this.depthVisible(85, 80)) {
      g.fillStyle = silColor;
      for (let i = 0; i < 9; i++) {
        this.drawFish(
          g,
          ((26 * elapsedSec + 46 * i + i * i * 7) % (this.w + 360)) - 180,
          this.depthToScreenY(85) + 12 * Math.sin(2 * elapsedSec + i) + (i % 3) * 14,
          8,
          1
        );
      }
    }
    if (this.depthVisible(800, 120)) {
      for (let i = 0; i < 22; i++) {
        const x = (0.12 + 0.034 * i) * this.w;
        const y = this.depthToScreenY(800) + 22 * Math.sin(0.7 * elapsedSec + 0.55 * i);
        const a = Math.max(0.06, 0.25 + 0.2 * Math.sin(3 * elapsedSec + i));
        g.fillStyle = `rgba(77,227,255,${a})`;
        g.beginPath();
        g.arc(x, y, 2.2, 0, Math.PI * 2);
        g.fill();
      }
    }
    if (this.depthVisible(3800, 160)) {
      const tx = 0.5 * this.w;
      const ty = this.depthToScreenY(3800);
      g.fillStyle = 'rgba(4,9,18,0.9)';
      g.save();
      g.translate(tx, ty);
      g.rotate(0.06);
      g.fillRect(-110, -8, 140, 22);
      g.beginPath();
      g.moveTo(-110, -8);
      g.lineTo(-132, 14);
      g.lineTo(-110, 14);
      g.closePath();
      g.fill();
      for (let k = 0; k < 3; k++) g.fillRect(-92 + 34 * k, -22, 8, 14);
      g.fillRect(58, -4, 60, 18);
      g.restore();
    }
    g.fillStyle = 'rgba(4,9,18,0.7)';
    for (const sw of this.swimmers) {
      sw.x += sw.sp * dt;
      if (sw.sp > 0 && sw.x > this.w + 60) {
        sw.x = -60;
        sw.dOff = rand(-200, 200);
      }
      if (sw.sp < 0 && sw.x < -60) {
        sw.x = this.w + 60;
        sw.dOff = rand(-200, 200);
      }
      const d = this.camJitter + sw.dOff;
      if (d > 20) {
        this.drawFish(g, sw.x, this.depthToScreenY(d) + 10 * Math.sin(elapsedSec + sw.ph), sw.s, Math.sign(sw.sp));
      }
    }

    // Foreground canvas
    const fg = this.foreCtx;
    fg.clearRect(0, 0, this.w, this.h);

    for (const s of this.fgSnow) {
      s.y -= camDelta * s.par - 12 * dt;
      s.x += 13.2 * Math.sin(0.5 * elapsedSec + s.ph) * dt;
      if (s.y > this.h + 12) s.y -= this.h + 24;
      if (s.y < -12) s.y += this.h + 24;
      if (s.x > this.w + 12) s.x = -12;
      if (s.x < -12) s.x = this.w + 12;
      fg.fillStyle = `rgba(220,235,255,${s.a})`;
      fg.fillRect(s.x, s.y, s.r, s.r);
    }

    if (this.chipPlunging) {
      const cx = this.anchorX() + this.chipDriftX;
      const cy = this.depthToScreenY(this.chipDepth);
      if (Number.isFinite(cx) && Number.isFinite(cy)) {
        const rg = fg.createRadialGradient(cx, cy - 32, 6, cx, cy - 32, 80);
        rg.addColorStop(0, 'rgba(77,227,255,.14)');
        rg.addColorStop(1, 'rgba(77,227,255,0)');
        fg.fillStyle = rg;
        fg.beginPath();
        fg.arc(cx, cy - 32, 80, 0, Math.PI * 2);
        fg.fill();
      }

      if (this.activeTier === 'schooler') {
        const schoolerReady = this.imgSchooler.complete && this.imgSchooler.naturalWidth > 0;
        const offsets = [[-64, -26], [-88, 10], [64, -18], [88, 18], [-40, 34], [44, 38]];
        for (let i = 0; i < offsets.length; i++) {
          const fx = cx + offsets[i][0];
          const fy = cy + offsets[i][1] + 6 * Math.sin(4 * elapsedSec + i);
          fg.save();
          fg.translate(fx, fy);
          fg.scale(offsets[i][0] > 0 ? -1 : 1, 1);
          if (schoolerReady) {
            fg.drawImage(this.imgSchooler, -16, -16, 32, 32);
          } else {
            fg.fillStyle = '#4de3ff';
            this.drawFish(fg, 0, 0, 10, 1);
          }
          fg.restore();
        }
      }
    }

    if (this.krillSwarm) {
      const krillReady = this.imgKrill.complete && this.imgKrill.naturalWidth > 0;
      let sx = this.anchorX();
      let sy = this.h / 2;
      if (this.swarmMode === 'follow' && this.chipPlunging) {
        sx = this.anchorX() + this.chipDriftX;
        sy = this.depthToScreenY(this.chipDepth);
      } else if (this.krillionAnchor) {
        sx = this.krillionAnchor.x;
        sy = this.depthToScreenY(this.krillionAnchor.d);
      }
      const squeeze = this.swarmMode === 'hold' ? 0.62 : 1;
      for (const k of this.krillSwarm) {
        const rad = k.rad * squeeze * (1 + 7 * this.swarmExpand);
        const kx = sx + Math.cos(k.ang + elapsedSec * k.w) * rad * 1.12;
        const ky = sy + Math.sin(k.ang + elapsedSec * k.w) * rad * 0.62 + 4 * Math.sin(2.2 * elapsedSec + k.ph);
        const dir = -Math.sin(k.ang + elapsedSec * k.w) * k.w > 0 ? 1 : -1;
        fg.globalAlpha = Math.max(0, 0.92 - 1.15 * this.swarmExpand);
        fg.save();
        fg.translate(kx, ky);
        fg.scale(dir, 1);
        if (krillReady) {
          fg.drawImage(this.imgKrill, -k.s / 2, -k.s / 2, k.s, k.s);
        } else {
          fg.fillStyle = '#ffd166';
          this.drawFish(fg, 0, 0, k.s * 0.45, 1);
        }
        fg.restore();
      }
      fg.globalAlpha = 1;
    }

    for (let i = this.bubbles.length - 1; i >= 0; i--) {
      const b = this.bubbles[i];
      b.d -= b.vd * dt;
      b.life -= dt;
      const by = this.depthToScreenY(b.d);
      if (b.life <= 0 || by < -30 || by > this.h + 60) {
        this.bubbles.splice(i, 1);
        continue;
      }
      const bx = b.x + 3 * Math.sin(3 * elapsedSec + b.wob);
      const a = Math.min(0.7, 0.5 * b.life);
      fg.strokeStyle = `rgba(${b.col},${a})`;
      fg.lineWidth = 1.2;
      fg.beginPath();
      fg.arc(bx, by, b.r, 0, Math.PI * 2);
      fg.stroke();
    }

    for (let i = this.inkBlobs.length - 1; i >= 0; i--) {
      const ib = this.inkBlobs[i];
      ib.t += dt;
      const p = ib.t / ib.life;
      if (p >= 1) {
        this.inkBlobs.splice(i, 1);
        continue;
      }
      ib.vx *= 1 - 1.6 * dt;
      ib.vd *= 1 - 1.6 * dt;
      ib.x += ib.vx * dt;
      ib.d += ib.vd * dt;
      const iy = this.depthToScreenY(ib.d);
      const rad = ib.r * (0.4 + p);
      fg.globalAlpha = 0.55 * (1 - p);
      const ig = fg.createRadialGradient(ib.x, iy, 0, ib.x, iy, rad);
      ig.addColorStop(0, 'rgba(60,4,14,.95)');
      ig.addColorStop(1, 'rgba(20,0,6,0)');
      fg.fillStyle = ig;
      fg.beginPath();
      fg.arc(ib.x, iy, rad, 0, Math.PI * 2);
      fg.fill();
    }
    fg.globalAlpha = 1;

    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const sp = this.sparks[i];
      sp.t += dt;
      if (sp.t > sp.life) {
        this.sparks.splice(i, 1);
        continue;
      }
      sp.x += sp.vx * dt;
      sp.d += sp.vd * dt;
      sp.vx *= 1 - 2.4 * dt;
      sp.vd *= 1 - 2.4 * dt;
      sp.vd += (sp.grav ? 26 : -8) * dt;
      fg.globalAlpha = 1 - sp.t / sp.life;
      fg.fillStyle = sp.color;
      fg.fillRect(sp.x - sp.r / 2, this.depthToScreenY(sp.d) - sp.r / 2, sp.r, sp.r);
    }
    fg.globalAlpha = 1;

    // Depth Ruler on Right Edge
    const dMin = this.camJitter - this.h / 4;
    const dMax = this.camJitter + this.h / 4;
    const rx = this.w - 14;
    fg.strokeStyle = 'rgba(125,147,184,.55)';
    fg.lineWidth = 2;
    fg.font = '14px VT323Krillion, monospace';
    fg.textAlign = 'right';
    const topY = Math.max(0, this.depthToScreenY(0));
    if (topY < this.h) {
      fg.beginPath();
      fg.moveTo(rx, topY);
      fg.lineTo(rx, this.h);
      fg.stroke();
    }
    const youY = this.depthToScreenY(this.completedRounds > 0 ? this.settledDepth : -100);
    for (let m = Math.max(0, 10 * Math.floor(dMin / 10)); m <= dMax; m += 10) {
      const ty = this.depthToScreenY(m);
      if (ty < -4 || ty > this.h + 4) continue;
      const tickW = m % 100 === 0 ? 16 : m % 50 === 0 ? 10 : 5;
      fg.beginPath();
      fg.moveTo(rx - tickW, ty);
      fg.lineTo(rx, ty);
      fg.stroke();
      if (m % 100 === 0 && !(this.completedRounds > 0 && Math.abs(ty - youY) < 14)) {
        fg.fillStyle = 'rgba(125,147,184,.95)';
        fg.fillText(m === 0 ? '0m' : `-${m.toLocaleString()}m`, rx - tickW - 5, ty + 4);
      }
    }
    if (youY > -20 && youY < this.h + 20 && this.completedRounds > 0) {
      fg.fillStyle = '#ff5d8f';
      fg.beginPath();
      fg.moveTo(rx + 4, youY);
      fg.lineTo(rx + 12, youY - 5);
      fg.lineTo(rx + 12, youY + 5);
      fg.closePath();
      fg.fill();
      fg.strokeStyle = 'rgba(255,93,143,.85)';
      fg.beginPath();
      fg.moveTo(rx - 20, youY);
      fg.lineTo(rx + 4, youY);
      fg.stroke();
      fg.font = '13px VT323Krillion, monospace';
      fg.fillText('YOU', rx - 24, youY + 4);
    }

    // Mascot Smooth Orbit/Glide
    if (this.perchedIcon && !this.perchedIcon.isConnected) {
      this.perchedIcon = null;
      this.mascotEl.classList.remove('perched');
    }
    let targetPos: { x: number; y: number; rot: number };
    if (this.mascotOrbitCenter) {
      targetPos = {
        x: this.mascotOrbitCenter.x + 44 * Math.cos(1.5 * elapsedSec) * (1 + 3.5 * this.swarmExpand),
        y: this.depthToScreenY(this.mascotOrbitCenter.d) + 24 * Math.sin(1.5 * elapsedSec) * (1 + 3.5 * this.swarmExpand),
        rot: 18 * Math.sin(1.5 * elapsedSec)
      };
    } else if (this.perchedIcon) {
      const iconRect = this.perchedIcon.getBoundingClientRect();
      const hostRect = this.host.getBoundingClientRect();
      targetPos = {
        x: iconRect.left - hostRect.left + iconRect.width / 2,
        y: iconRect.top - hostRect.top + iconRect.height / 2,
        rot: 0
      };
      this.mascotEl.classList.add('perched');
    } else if (this.phaseState === 'intro') {
      targetPos = { x: 0.74 * this.w, y: this.depthToScreenY(0) + 90, rot: 0 };
    } else if (this.phaseState === 'plunge') {
      targetPos = { x: Math.min(this.anchorX() + 95, this.w - 44), y: this.depthToScreenY(this.chipDepth) - 14, rot: 24 };
    } else if (this.phaseState === 'landed') {
      targetPos = { x: 0.16 * this.w, y: 0.28 * this.h, rot: -8 };
    } else if (this.phaseState === 'round') {
      targetPos = { x: 48, y: this.h - 168, rot: 0 };
    } else if (this.phaseState === 'finale') {
      targetPos = { x: 0.82 * this.w, y: 0.16 * this.h, rot: -6 };
    } else {
      targetPos = { x: 0.72 * this.w, y: 0.4 * this.h, rot: 6 };
    }

    const glideK = 1 - Math.exp((this.mascotOrbitCenter ? -4.6 : this.perchedIcon ? -3.4 : -2.6) * dt);
    this.mascotX += (targetPos.x - this.mascotX) * glideK;
    this.mascotY += (targetPos.y - this.mascotY) * glideK;
    this.mascotRot += (targetPos.rot - this.mascotRot) * glideK;

    const bob = Math.sin(1.7 * elapsedSec) * (this.perchedIcon ? 3 : 6);
    const half = (this.mascotEl.offsetWidth || 72) / 2;
    this.mascotEl.style.transform = `translate3d(${this.mascotX - half}px, ${this.mascotY - half + bob}px, 0) rotate(${this.mascotRot + Math.sin(1.1 * elapsedSec) * (this.perchedIcon ? 1.5 : 4)}deg)`;

    if (elapsedSec - this.lastIdleBubble > 2.2 + Math.random()) {
      this.lastIdleBubble = elapsedSec;
      this.spawnBubble(this.mascotX + 20, this.mascotY + bob - 8, 1.5 + 2 * Math.random());
    }
    if (this.mascotGold && elapsedSec - this.lastGoldGlitter > 0.55 && this.sparks.length < 200) {
      this.lastGoldGlitter = elapsedSec;
      this.sparks.push({
        x: this.mascotX + rand(-10, 10),
        d: this.screenToDepth(this.mascotY + bob + rand(-4, 12)),
        vx: rand(-10, 10),
        vd: rand(-7, 3),
        r: 1.2 + 1.6 * Math.random(),
        life: 0.6 + 0.5 * Math.random(),
        t: 0,
        color: Math.random() < 0.5 ? '#ffd166' : '#ffe9a8'
      });
    }
  }

  destroy() {
    this.destroyed = true;
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    this.resizeObs?.disconnect();
    this.timers.forEach(id => {
      clearTimeout(id);
      clearInterval(id);
    });
    if (this.pokeTimeout) clearTimeout(this.pokeTimeout);
    this.mascotEl.removeEventListener('click', this.onPokeMascot);
    this.host.removeEventListener('pointermove', this.onPointerMove);
    this.host.innerHTML = '';
  }
}
