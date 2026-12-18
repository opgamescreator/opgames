import React, { useEffect, useRef, useState } from 'react';
import {
  Disc3,
  Film,
  Gamepad2,
  Music,
  Pause,
  Play,
  Shuffle,
  Swords
} from 'lucide-react';
import {
  EngineProps,
  dailySeedIndex,
  loadStaticBank,
  normalizeGuessText
} from './shared';

/* ============================================================================
   BANK INTERFACES
   ============================================================================ */
interface MediaMovie {
  title: string;
  year: number;
  director: string;
  genre: string;
  rating: string;
  poster: string;
  clues: string[];
}

interface MediaGame {
  title: string;
  year: number;
  genre: string;
  platforms: string;
  img: string;
  clues: string[];
}

interface MediaPopBank {
  movies: MediaMovie[];
  games: MediaGame[];
}

interface BandleSong {
  title: string;
  artist: string;
  album: string;
  year: number;
  genre: string;
  bpm: number;
  rootMidi: number;
  motifSeed: number;
  art: string;
  previewUrl: string;
}

interface SpotleArtist {
  name: string;
  debut: number;
  members: string;
  popRank: number;
  genre: string;
  country: string;
  img: string;
}

interface MusicPopBank {
  songs: BandleSong[];
  artists: SpotleArtist[];
}

interface PokeEntry {
  id: number;
  name: string;
  gen: number;
  region: string;
  types: string[];
  stats: [number, number, number, number, number, number];
  bst: number;
  wt: number;
  ht: number;
  stage: string;
  dualType: boolean;
}

interface PokeGridCriterion {
  id: string;
  label: string;
}

interface PokeGridPuzzle {
  id: number;
  rows: PokeGridCriterion[];
  cols: PokeGridCriterion[];
  counts: number[];
}

interface PokeBank {
  pokemon: PokeEntry[];
  grids: PokeGridPuzzle[];
}

interface LoLSpell {
  key: 'Q' | 'W' | 'E' | 'R';
  name: string;
  desc: string;
  icon: string;
}

interface LoLChamp {
  id: string;
  name: string;
  title: string;
  gender: string;
  role: string;
  roles: string[];
  species: string;
  resource: string;
  range: string;
  region: string;
  year: number;
  hp: number;
  icon: string;
  splash: string;
  passive: string;
  spells: LoLSpell[];
  blurb: string;
}

interface LoLRound {
  id: number;
  champId: string;
  mode: string;
  spellKey: 'Q' | 'W' | 'E' | 'R';
}

interface LoLBank {
  version: string;
  champions: LoLChamp[];
  rounds: LoLRound[];
}

/* ============================================================================
   RESILIENT ARTWORK & HELPERS
   ============================================================================ */
const SafeArtwork: React.FC<{
  src?: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  imgClassName?: string;
  imgStyle?: React.CSSProperties;
}> = ({ src, alt, fallbackLabel, className = '', imgClassName = '', imgStyle }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-black text-center p-4 select-none ${className}`}
      >
        <Film className="w-7 h-7 text-slate-500 mb-2 opacity-70" />
        <span className="text-xs font-semibold text-slate-400 max-w-xs leading-snug line-clamp-3">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-black ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-all duration-300 ${imgClassName}`}
        style={imgStyle}
      />
    </div>
  );
};

function midiToHz(m: number): number {
  return 440 * Math.pow(2, (m - 69) / 12);
}

function playSeededBandleStems(
  song: BandleSong,
  unlockedLevel: number,
  activeCtxRef: React.MutableRefObject<AudioContext | null>
) {
  try {
    if (activeCtxRef.current) {
      try {
        activeCtxRef.current.close();
      } catch {}
      activeCtxRef.current = null;
    }
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    activeCtxRef.current = ctx;

    const bpm = Math.max(76, Math.min(176, song.bpm || 118));
    const stepSec = 60 / bpm / 2;
    const totalSteps = 16;
    const now = ctx.currentTime + 0.04;
    const root = Math.max(40, Math.min(62, song.rootMidi || 48));
    const scale = [0, 2, 3, 5, 7, 8, 10, 12];

    const seededVal = (step: number) => {
      const x = Math.sin((song.motifSeed || 17) * 0.001 + step * 12.9898) * 43758.5453;
      return x - Math.floor(x);
    };

    for (let i = 0; i < totalSteps; i++) {
      const t0 = now + i * stepSec;
      const deg = scale[Math.floor(seededVal(i) * scale.length)];
      const bassDeg = scale[Math.floor(seededVal(Math.floor(i / 4) * 7) * 5)];

      // Ch 1: Drums
      if (unlockedLevel >= 1) {
        if (i % 4 === 0 || (i % 8 === 6 && seededVal(i + 2) > 0.45)) {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(140, t0);
          osc.frequency.exponentialRampToValueAtTime(40, t0 + 0.13);
          g.gain.setValueAtTime(0.32, t0);
          g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.15);
          osc.connect(g).connect(ctx.destination);
          osc.start(t0);
          osc.stop(t0 + 0.16);
        }
        if (i % 4 === 2) {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(215, t0);
          g.gain.setValueAtTime(0.16, t0);
          g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.09);
          osc.connect(g).connect(ctx.destination);
          osc.start(t0);
          osc.stop(t0 + 0.1);
        }
      }

      // Ch 2: Bass
      if (unlockedLevel >= 2 && i % 2 === 0) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(midiToHz(root - 12 + bassDeg), t0);
        g.gain.setValueAtTime(0.1, t0);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + stepSec * 1.75);
        osc.connect(g).connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + stepSec * 1.85);
      }

      // Ch 3: Keys / Chords
      if (unlockedLevel >= 3 && i % 4 === 0) {
        const base = root + bassDeg;
        for (const interval of [0, 3, 7]) {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(midiToHz(base + interval), t0);
          g.gain.setValueAtTime(0.065, t0);
          g.gain.exponentialRampToValueAtTime(0.001, t0 + stepSec * 3.5);
          osc.connect(g).connect(ctx.destination);
          osc.start(t0);
          osc.stop(t0 + stepSec * 3.6);
        }
      }

      // Ch 4: Guitar Arpeggio
      if (unlockedLevel >= 4 && (i % 2 === 0 || seededVal(i + 11) > 0.5)) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(midiToHz(root + 12 + deg), t0);
        g.gain.setValueAtTime(0.08, t0);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + stepSec * 1.3);
        osc.connect(g).connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + stepSec * 1.4);
      }

      // Ch 5: Synth Lead Hook
      if (unlockedLevel >= 5 && i % 2 === 0) {
        const leadNote = root + 24 + scale[(Math.floor(seededVal(i + 31) * scale.length))];
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(midiToHz(leadNote), t0);
        g.gain.setValueAtTime(0.045, t0);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + stepSec * 1.5);
        osc.connect(g).connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + stepSec * 1.6);
      }
    }
  } catch {}
}

function evalPokeCriterion(id: string, p: PokeEntry): boolean {
  if (id.startsWith('t:')) {
    return p.types.includes(id.slice(2));
  }
  if (id.startsWith('r:')) {
    return p.region === id.slice(2);
  }
  if (id === 's:Mono') return !p.dualType;
  if (id === 's:Dual') return p.dualType;
  if (id === 's:Starter') return p.stage === 'Starter Line';
  if (id === 's:Evolved') return p.stage === 'Evolved';
  if (id === 's:Base') return p.stage === 'Unevolved Base' || p.stage === 'Base';
  if (id === 's:Leg') return p.stage === 'Legendary / Mythical' || p.stage === 'Legendary';
  if (id === 's:Heavy') return p.wt >= 80;
  if (id === 's:Fast') return p.stats[5] >= 90;
  if (id === 's:BST480') return p.bst >= 480;
  return true;
}

/* ============================================================================
   SVG HEXAGON STAT RADAR (Statle Authentic)
   ============================================================================ */
const StatRadarChart: React.FC<{
  stats: [number, number, number, number, number, number];
  revealed?: boolean;
}> = ({ stats }) => {
  const labels = ['HP', 'ATK', 'DEF', 'SPA', 'SPD', 'SPE'];
  const cx = 135;
  const cy = 128;
  const rMax = 88;
  const pts = stats.map((v, i) => {
    const angle = -Math.PI / 2 + (i * Math.PI * 2) / 6;
    const norm = Math.min(1, Math.max(0.08, v / 160));
    return {
      x: cx + Math.cos(angle) * rMax * norm,
      y: cy + Math.sin(angle) * rMax * norm,
      lx: cx + Math.cos(angle) * (rMax + 24),
      ly: cy + Math.sin(angle) * (rMax + 20),
      label: labels[i],
      val: v
    };
  });
  const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <svg viewBox="0 0 270 256" className="w-64 h-64 mx-auto select-none">
      {[0.25, 0.5, 0.75, 1].map((ring) => {
        const ringPts = labels
          .map((_, i) => {
            const angle = -Math.PI / 2 + (i * Math.PI * 2) / 6;
            return `${(cx + Math.cos(angle) * rMax * ring).toFixed(1)},${(
              cy +
              Math.sin(angle) * rMax * ring
            ).toFixed(1)}`;
          })
          .join(' ');
        return (
          <polygon
            key={ring}
            points={ringPts}
            fill="none"
            stroke="#334155"
            strokeWidth={ring === 1 ? 1.5 : 1}
          />
        );
      })}
      {labels.map((_, i) => {
        const angle = -Math.PI / 2 + (i * Math.PI * 2) / 6;
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={cx + Math.cos(angle) * rMax}
            y2={cy + Math.sin(angle) * rMax}
            stroke="#1e293b"
            strokeWidth={1}
          />
        );
      })}
      <polygon
        points={poly}
        fill="rgba(236, 72, 153, 0.34)"
        stroke="#f472b6"
        strokeWidth={2.5}
      />
      {pts.map((p) => (
        <g key={p.label}>
          <circle cx={p.x} cy={p.y} r={3.5} fill="#fbcfe8" />
          <text
            x={p.lx}
            y={p.ly}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#e2e8f0"
            fontSize={10}
            fontWeight="bold"
          >
            {p.label} {p.val}
          </text>
        </g>
      ))}
    </svg>
  );
};

/* ============================================================================
   MAIN POP CULTURE ENGINE
   ============================================================================ */
export const PopCultureEngine: React.FC<EngineProps> = ({ gameId }) => {
  const [mediaBank, setMediaBank] = useState<MediaPopBank | null>(null);
  const [musicBank, setMusicBank] = useState<MusicPopBank | null>(null);
  const [pokeBank, setPokeBank] = useState<PokeBank | null>(null);
  const [lolBank, setLolBank] = useState<LoLBank | null>(null);

  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');

  // Framed / Guessthe.game / Gamedle
  const [clueTries, setClueTries] = useState<string[]>([]);
  const [selectedFrame, setSelectedFrame] = useState<number>(1);

  // Bandle
  const [bandleGuesses, setBandleGuesses] = useState<string[]>([]);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const htmlAudioRef = useRef<HTMLAudioElement | null>(null);

  // Spotle
  const [spotGuesses, setSpotGuesses] = useState<SpotleArtist[]>([]);

  // Statle & PokeDoku
  const [statGuesses, setStatGuesses] = useState<PokeEntry[]>([]);
  const [pokeCell, setPokeCell] = useState<number>(0);
  const [pokeBoard, setPokeBoard] = useState<Record<number, PokeEntry>>({});
  const [pokePP, setPokePP] = useState<number>(9);
  const [pokeErr, setPokeErr] = useState<string | null>(null);

  // LoLdle
  const [lolMode, setLolMode] = useState<'Classic' | 'Quote / Lore' | 'Ability' | 'Splash'>('Classic');
  const [lolGuesses, setLolGuesses] = useState<LoLChamp[]>([]);

  useEffect(() => {
    setInput('');
    setClueTries([]);
    setSelectedFrame(1);
    setBandleGuesses([]);
    setSpotGuesses([]);
    setStatGuesses([]);
    setPokeBoard({});
    setPokePP(9);
    setPokeCell(0);
    setPokeErr(null);
    setLolGuesses([]);

    if (gameId === 'framed' || gameId === 'guessthe-game' || gameId === 'gamedle') {
      loadStaticBank<MediaPopBank>('webgames/media-pop-bank.json').then((d) => {
        setMediaBank(d);
        setIdx(dailySeedIndex(1050, gameId.length * 13));
      });
    } else if (gameId === 'bandle' || gameId === 'spotle') {
      loadStaticBank<MusicPopBank>('webgames/music-pop-bank.json').then((d) => {
        setMusicBank(d);
        setIdx(dailySeedIndex(1000, gameId === 'bandle' ? 501 : 602));
      });
    } else if (gameId === 'pokedoku' || gameId === 'statle') {
      loadStaticBank<PokeBank>('webgames/poke-bank.json').then((d) => {
        setPokeBank(d);
        setIdx(dailySeedIndex(1025, gameId === 'pokedoku' ? 707 : 809));
      });
    } else if (gameId === 'loldle') {
      loadStaticBank<LoLBank>('webgames/lol-bank.json').then((d) => {
        setLolBank(d);
        setIdx(dailySeedIndex(1200, 919));
      });
    }
  }, [gameId]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        try {
          audioCtxRef.current.close();
        } catch {}
      }
      if (htmlAudioRef.current) {
        htmlAudioRef.current.pause();
      }
    };
  }, []);

  const stopAllAudio = () => {
    if (audioCtxRef.current) {
      try {
        audioCtxRef.current.close();
      } catch {}
      audioCtxRef.current = null;
    }
    if (htmlAudioRef.current) {
      htmlAudioRef.current.pause();
      htmlAudioRef.current = null;
    }
    setIsPlayingPreview(false);
  };

  /* --------------------------------------------------------------------------
     1. FRAMED / GUESSTHE.GAME / GAMEDLE
     -------------------------------------------------------------------------- */
  if (gameId === 'framed' || gameId === 'guessthe-game' || gameId === 'gamedle') {
    if (!mediaBank) {
      return (
        <div className="p-8 text-center text-slate-400 text-sm">
          Loading 2,250+ verified films & video games...
        </div>
      );
    }

    const isMovie = gameId === 'framed';
    const items = isMovie ? mediaBank.movies : mediaBank.games;
    const item = items[idx % items.length];
    const won = clueTries.some((g) => normalizeGuessText(g) === normalizeGuessText(item.title));
    const lost = !won && clueTries.length >= 6;
    const maxUnlocked = won || lost ? 6 : Math.min(6, clueTries.length + 1);
    const activeFrame = Math.min(maxUnlocked, Math.max(1, selectedFrame));

    const imgSrc = isMovie ? (item as MediaMovie).poster : (item as MediaGame).img;
    const blurPx = won || lost ? 0 : Math.max(0, (6 - activeFrame) * 3.5);
    const scaleZoom = won || lost ? 1 : 1 + Math.max(0, (5 - activeFrame) * 0.14);

    const submitTitle = (e: React.FormEvent) => {
      e.preventDefault();
      if (won || lost) return;
      const g = input.trim();
      if (!g) return;
      const next = [...clueTries, g];
      setClueTries(next);
      setInput('');
      setSelectedFrame(Math.min(6, next.length + 1));
    };

    const skipFrame = () => {
      if (won || lost) return;
      const next = [...clueTries, '(Skipped)'];
      setClueTries(next);
      setSelectedFrame(Math.min(6, next.length + 1));
    };

    const nextChallenge = (random = false) => {
      setIdx(random ? Math.floor(Math.random() * items.length) : idx + 1);
      setClueTries([]);
      setSelectedFrame(1);
      setInput('');
    };

    const bgTheme =
      gameId === 'framed'
        ? 'bg-[#0F0F12] text-white'
        : gameId === 'gamedle'
        ? 'bg-[#120D24] text-white'
        : 'bg-[#16181D] text-white';

    return (
      <div className={`flex-1 min-h-0 overflow-y-auto p-4 md:p-6 ${bgTheme}`}>
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          {/* Authentic Top Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <div className="flex items-center gap-2">
                {isMovie ? (
                  <Film className="w-5 h-5 text-red-500" />
                ) : (
                  <Gamepad2 className="w-5 h-5 text-violet-400" />
                )}
                <span className="text-xl font-black tracking-tight">
                  {gameId === 'framed'
                    ? 'FRAMED'
                    : gameId === 'gamedle'
                    ? 'GAMEDLE'
                    : 'GUESSTHE.GAME'}
                </span>
              </div>
              <div className="text-xs text-slate-400 tabular-nums mt-0.5">
                {isMovie
                  ? `${mediaBank.movies.length.toLocaleString()} Films · Challenge #${(idx % items.length) + 1}`
                  : `${mediaBank.games.length.toLocaleString()} Video Games · Challenge #${(idx % items.length) + 1}`}
              </div>
            </div>
            <button
              type="button"
              onClick={() => nextChallenge(true)}
              className="px-3.5 py-2 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Random</span>
            </button>
          </div>

          {/* Center Theater Viewport */}
          <div className="rounded-xl border border-white/10 bg-black/50 overflow-hidden shadow-xl">
            <div className="relative h-56 sm:h-64 w-full overflow-hidden">
              <SafeArtwork
                src={imgSrc}
                alt={won || lost ? item.title : 'Mystery frame'}
                fallbackLabel={item.clues[activeFrame - 1] || `${item.genre} · ${item.year}`}
                className="w-full h-full"
                imgStyle={{
                  filter: `blur(${blurPx}px)`,
                  transform: `scale(${scaleZoom})`
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent flex flex-col justify-end p-5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1 tabular-nums">
                  {gameId === 'framed' ? `Frame ${activeFrame} of 6` : `Clue Stage ${activeFrame} of 6`}
                </div>
                <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
                  {item.clues[activeFrame - 1] || item.clues[0]}
                </p>
              </div>
            </div>

            {/* Frame Tabs [1][2][3][4][5][6] */}
            <div className="grid grid-cols-6 gap-1.5 p-3 bg-black/40 border-t border-white/10">
              {[1, 2, 3, 4, 5, 6].map((n) => {
                const unlocked = n <= maxUnlocked;
                const active = n === activeFrame;
                return (
                  <button
                    key={n}
                    type="button"
                    disabled={!unlocked}
                    onClick={() => unlocked && setSelectedFrame(n)}
                    className={`py-2 rounded-lg text-xs font-black tabular-nums transition-colors cursor-pointer ${
                      active
                        ? 'bg-red-600 text-white'
                        : unlocked
                        ? 'bg-white/10 text-slate-200 hover:bg-white/20'
                        : 'bg-white/5 text-slate-600 cursor-not-allowed'
                    }`}
                  >
                    {n}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Guess Input & Skip */}
          <form onSubmit={submitTitle} className="flex gap-2">
            <input
              list="pop-media-titles"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={won || lost}
              placeholder={
                isMovie
                  ? 'Search any film title...'
                  : 'Search any video game title...'
              }
              className="flex-1 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
            />
            <button
              type="button"
              onClick={skipFrame}
              disabled={won || lost}
              className="px-4 py-2.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-bold cursor-pointer disabled:opacity-40"
            >
              Skip
            </button>
            <button
              type="submit"
              disabled={won || lost}
              className="px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-black cursor-pointer disabled:opacity-40"
            >
              Submit
            </button>
          </form>
          <datalist id="pop-media-titles">
            {items.slice(0, 1200).map((it) => (
              <option key={it.title} value={it.title} />
            ))}
          </datalist>

          {/* Guess History List */}
          {clueTries.length > 0 && (
            <div className="flex flex-col gap-1.5">
              {clueTries.map((g, i) => {
                const isCorrect =
                  normalizeGuessText(g) === normalizeGuessText(item.title);
                return (
                  <div
                    key={i}
                    className={`rounded-lg border px-3.5 py-2 text-xs font-bold flex items-center justify-between ${
                      isCorrect
                        ? 'bg-emerald-950/60 border-emerald-500/60 text-emerald-200'
                        : 'bg-white/5 border-white/10 text-slate-300'
                    }`}
                  >
                    <span>{g}</span>
                    <span>{isCorrect ? '✓ Match' : '✕ Miss'}</span>
                  </div>
                );
              })}
            </div>
          )}

          {(won || lost) && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/40 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm">
                <span className="font-black text-emerald-300">
                  {won ? 'Spot on!' : 'Out of frames!'}
                </span>{' '}
                Answer: <strong className="text-white">{item.title}</strong> ({item.year})
              </div>
              <button
                type="button"
                onClick={() => nextChallenge(false)}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black cursor-pointer"
              >
                Next Challenge →
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* --------------------------------------------------------------------------
     2. BANDLE (bandle.app) — Authentic 6-Channel Multitrack Synth + iTunes Preview
     -------------------------------------------------------------------------- */
  if (gameId === 'bandle') {
    if (!musicBank) {
      return (
        <div className="p-8 text-center text-slate-400 text-sm">
          Loading 1,050+ verified songs for Bandle...
        </div>
      );
    }

    const song = musicBank.songs[idx % musicBank.songs.length];
    const won = bandleGuesses.some(
      (g) => normalizeGuessText(g) === normalizeGuessText(song.title)
    );
    const lost = !won && bandleGuesses.length >= 6;
    const unlockedCh = won || lost ? 6 : Math.min(6, bandleGuesses.length + 1);

    const tracks = [
      { id: 1, name: 'Drums', color: '#8b5cf6' },
      { id: 2, name: 'Bass', color: '#3b82f6' },
      { id: 3, name: 'Keys', color: '#06b6d4' },
      { id: 4, name: 'Guitar', color: '#10b981' },
      { id: 5, name: 'Lead Synth', color: '#f59e0b' },
      { id: 6, name: 'Real Preview', color: '#ec4899' }
    ];

    const playLevel = (level: number) => {
      if (level >= 6 && song.previewUrl) {
        stopAllAudio();
        const audio = new Audio(song.previewUrl);
        htmlAudioRef.current = audio;
        setIsPlayingPreview(true);
        audio.onended = () => setIsPlayingPreview(false);
        audio.onerror = () => {
          setIsPlayingPreview(false);
          playSeededBandleStems(song, 5, audioCtxRef);
        };
        audio.play().catch(() => {
          setIsPlayingPreview(false);
          playSeededBandleStems(song, 5, audioCtxRef);
        });
      } else {
        playSeededBandleStems(song, Math.min(5, level), audioCtxRef);
      }
    };

    const submitBandle = (e: React.FormEvent) => {
      e.preventDefault();
      if (won || lost) return;
      const g = input.trim();
      if (!g) return;
      setBandleGuesses((prev) => [...prev, g]);
      setInput('');
    };

    const nextSong = (random = false) => {
      stopAllAudio();
      setIdx(random ? Math.floor(Math.random() * musicBank.songs.length) : idx + 1);
      setBandleGuesses([]);
      setInput('');
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-[#11131C] text-white p-4 md:p-6">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <Music className="w-5 h-5 text-purple-400" />
                <span className="text-xl font-black tracking-tight text-purple-300">
                  BANDLE
                </span>
              </div>
              <div className="text-xs text-slate-400 tabular-nums mt-0.5">
                {musicBank.songs.length.toLocaleString()} Songs · Song #{(idx % musicBank.songs.length) + 1} · {song.bpm} BPM
              </div>
            </div>
            <button
              type="button"
              onClick={() => nextSong(true)}
              className="px-3.5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Random Track</span>
            </button>
          </div>

          {/* Authentic Multitrack Console */}
          <div className="rounded-xl border border-white/10 bg-[#191C2B] p-5 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => (isPlayingPreview ? stopAllAudio() : playLevel(unlockedCh))}
                className="px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-black flex items-center gap-2 cursor-pointer shadow-lg"
              >
                {isPlayingPreview ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>
                  {isPlayingPreview
                    ? 'Stop Audio'
                    : unlockedCh >= 6
                    ? 'Play Track Preview'
                    : `Play Stem Mix (${unlockedCh}/5)`}
                </span>
              </button>
              <div className="text-xs text-slate-300 tabular-nums">
                {bandleGuesses.length >= 2 && <span>{song.genre}</span>}
                {bandleGuesses.length >= 3 && <span> · {song.year}</span>}
                {bandleGuesses.length >= 4 && <span> · Album: {song.album}</span>}
              </div>
            </div>

            {/* 6 Vertical Multitrack Channels */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {tracks.map((tr) => {
                const open = tr.id <= unlockedCh;
                return (
                  <button
                    key={tr.id}
                    type="button"
                    disabled={!open}
                    onClick={() => open && playLevel(tr.id)}
                    className={`rounded-xl border p-3 flex flex-col items-center gap-2 transition-all cursor-pointer ${
                      open
                        ? 'bg-black/40 border-white/15 hover:border-purple-400'
                        : 'bg-black/20 border-white/5 opacity-40 cursor-not-allowed'
                    }`}
                  >
                    <div className="w-full h-14 rounded-lg bg-black/50 flex items-end justify-center gap-1 p-1.5">
                      {[0.45, 0.85, 0.65].map((h, k) => (
                        <div
                          key={k}
                          className="w-2 rounded-t"
                          style={{
                            height: open ? `${Math.round(h * 100)}%` : '18%',
                            backgroundColor: open ? tr.color : '#334155'
                          }}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-bold text-center whitespace-nowrap">
                      {tr.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={submitBandle} className="flex gap-2">
            <input
              list="bandle-song-list"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={won || lost}
              placeholder="Guess song title..."
              className="flex-1 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-400"
            />
            <button
              type="button"
              onClick={() => {
                if (!won && !lost) setBandleGuesses((p) => [...p, '(Skipped Step)']);
              }}
              disabled={won || lost}
              className="px-4 py-2.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-bold cursor-pointer disabled:opacity-40"
            >
              +1 Stem
            </button>
            <button
              type="submit"
              disabled={won || lost}
              className="px-5 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-black cursor-pointer disabled:opacity-40"
            >
              Guess
            </button>
          </form>
          <datalist id="bandle-song-list">
            {musicBank.songs.map((s, k) => (
              <option key={`${s.title}-${k}`} value={s.title} />
            ))}
          </datalist>

          {bandleGuesses.length > 0 && (
            <div className="flex flex-col gap-1.5">
              {bandleGuesses.map((g, k) => {
                const ok = normalizeGuessText(g) === normalizeGuessText(song.title);
                return (
                  <div
                    key={k}
                    className={`rounded-lg border px-3.5 py-2 text-xs font-bold flex items-center justify-between ${
                      ok
                        ? 'bg-emerald-950/60 border-emerald-500/60 text-emerald-200'
                        : 'bg-white/5 border-white/10 text-slate-300'
                    }`}
                  >
                    <span>{g}</span>
                    <span>{ok ? '✓ Correct' : '✕ Miss'}</span>
                  </div>
                );
              })}
            </div>
          )}

          {(won || lost) && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/40 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <SafeArtwork
                  src={song.art}
                  alt={song.title}
                  fallbackLabel={song.artist}
                  className="w-14 h-14 rounded-lg shrink-0"
                />
                <div className="text-sm">
                  <div className="font-black text-white">{song.title}</div>
                  <div className="text-xs text-slate-300">
                    {song.artist} · {song.album} ({song.year})
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => nextSong(false)}
                className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-black cursor-pointer"
              >
                Next Track →
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* --------------------------------------------------------------------------
     3. SPOTLE (spotle.io) — #121212 Dark Spotify Matrix
     -------------------------------------------------------------------------- */
  if (gameId === 'spotle') {
    if (!musicBank) {
      return (
        <div className="p-8 text-center text-slate-400 text-sm">
          Loading 1,006+ recording artists for Spotle...
        </div>
      );
    }

    const artists = musicBank.artists;
    const target = artists[idx % artists.length];
    const won = spotGuesses.some((g) => g.name === target.name);
    const lost = !won && spotGuesses.length >= 10;

    const submitSpotle = (e: React.FormEvent) => {
      e.preventDefault();
      if (won || lost) return;
      const norm = normalizeGuessText(input);
      if (!norm) return;
      const match =
        artists.find((a) => normalizeGuessText(a.name) === norm) ||
        artists.find((a) => normalizeGuessText(a.name).includes(norm));
      if (match && !spotGuesses.some((g) => g.name === match.name)) {
        setSpotGuesses((prev) => [match, ...prev]);
        setInput('');
      }
    };

    const nextArtist = (random = false) => {
      setIdx(random ? Math.floor(Math.random() * artists.length) : idx + 1);
      setSpotGuesses([]);
      setInput('');
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-[#121212] text-white p-4 md:p-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <Disc3 className="w-5 h-5 text-[#1DB954]" />
                <span className="text-xl font-black tracking-tight text-[#1DB954]">
                  SPOTLE
                </span>
              </div>
              <div className="text-xs text-neutral-400 tabular-nums mt-0.5">
                {artists.length.toLocaleString()} Artists · Guess #{spotGuesses.length}/10
              </div>
            </div>
            <button
              type="button"
              onClick={() => nextArtist(true)}
              className="px-3.5 py-2 rounded-full bg-[#1DB954] hover:bg-[#1ed760] text-black text-xs font-black cursor-pointer"
            >
              Random Artist
            </button>
          </div>

          <form onSubmit={submitSpotle} className="flex gap-2">
            <input
              list="spotle-artists-list"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={won || lost}
              placeholder="Search artist (e.g. MF DOOM, Taylor Swift, Drake)..."
              className="flex-1 rounded-full border border-neutral-700 bg-[#181818] px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#1DB954]"
            />
            <button
              type="submit"
              disabled={won || lost}
              className="px-6 py-2.5 rounded-full bg-[#1DB954] hover:bg-[#1ed760] text-black text-xs font-black cursor-pointer disabled:opacity-40"
            >
              Guess
            </button>
          </form>
          <datalist id="spotle-artists-list">
            {artists.map((a) => (
              <option key={a.name} value={a.name} />
            ))}
          </datalist>

          <div className="grid grid-cols-6 gap-1.5 text-[11px] font-extrabold text-neutral-400 text-center uppercase px-2">
            <span>Artist</span>
            <span>Debut</span>
            <span>Act</span>
            <span>Pop Rank</span>
            <span>Genre</span>
            <span>Country</span>
          </div>

          <div className="flex flex-col gap-2">
            {spotGuesses.map((g) => {
              const cellStyle = (exact: boolean, close = false) =>
                exact
                  ? 'bg-[#1DB954] text-black border-[#1ed760]'
                  : close
                  ? 'bg-amber-400 text-black border-amber-300'
                  : 'bg-[#282828] text-neutral-200 border-white/10';
              return (
                <div
                  key={g.name}
                  className="grid grid-cols-6 gap-1.5 text-xs font-bold text-center items-stretch"
                >
                  <div className="rounded-lg bg-[#181818] border border-white/10 p-2 flex flex-col items-center justify-center gap-1">
                    {g.img ? (
                      <img
                        src={g.img}
                        alt={g.name}
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    ) : null}
                    <span className="truncate w-full text-[11px]">{g.name}</span>
                  </div>
                  <div
                    className={`rounded-lg border p-2 flex items-center justify-center tabular-nums ${cellStyle(
                      g.debut === target.debut,
                      Math.abs(g.debut - target.debut) <= 4
                    )}`}
                  >
                    {g.debut} {g.debut < target.debut ? '↑' : g.debut > target.debut ? '↓' : ''}
                  </div>
                  <div
                    className={`rounded-lg border p-2 flex items-center justify-center ${cellStyle(
                      g.members === target.members
                    )}`}
                  >
                    {g.members}
                  </div>
                  <div
                    className={`rounded-lg border p-2 flex items-center justify-center tabular-nums ${cellStyle(
                      g.popRank === target.popRank,
                      Math.abs(g.popRank - target.popRank) <= 50
                    )}`}
                  >
                    #{g.popRank} {g.popRank < target.popRank ? '↓' : g.popRank > target.popRank ? '↑' : ''}
                  </div>
                  <div
                    className={`rounded-lg border p-2 flex items-center justify-center ${cellStyle(
                      g.genre === target.genre
                    )}`}
                  >
                    {g.genre}
                  </div>
                  <div
                    className={`rounded-lg border p-2 flex items-center justify-center ${cellStyle(
                      g.country === target.country
                    )}`}
                  >
                    {g.country}
                  </div>
                </div>
              );
            })}
          </div>

          {(won || lost) && (
            <div className="rounded-xl border border-[#1DB954]/50 bg-[#181818] p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {target.img && (
                  <img
                    src={target.img}
                    alt={target.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover"
                  />
                )}
                <div className="text-sm">
                  <span className="font-black text-[#1DB954]">
                    {won ? 'Spot on!' : 'Answer:'}
                  </span>{' '}
                  <strong>{target.name}</strong> ({target.debut} · {target.genre})
                </div>
              </div>
              <button
                type="button"
                onClick={() => nextArtist(false)}
                className="px-4 py-2 rounded-full bg-[#1DB954] text-black text-xs font-black cursor-pointer"
              >
                Next Artist →
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* --------------------------------------------------------------------------
     4. STATLE (statle.gg) — SVG Hexagon Stat Radar
     -------------------------------------------------------------------------- */
  if (gameId === 'statle') {
    if (!pokeBank) {
      return (
        <div className="p-8 text-center text-slate-400 text-sm">
          Loading all 1,025 Pokemon base stats...
        </div>
      );
    }

    const pool = pokeBank.pokemon;
    const target = pool[idx % pool.length];
    const won = statGuesses.some((g) => g.id === target.id);
    const lost = !won && statGuesses.length >= 8;

    const submitStatle = (e: React.FormEvent) => {
      e.preventDefault();
      if (won || lost) return;
      const norm = normalizeGuessText(input);
      const match =
        pool.find((p) => normalizeGuessText(p.name) === norm) ||
        pool.find((p) => normalizeGuessText(p.name).includes(norm));
      if (match && !statGuesses.some((g) => g.id === match.id)) {
        setStatGuesses((prev) => [match, ...prev]);
        setInput('');
      }
    };

    const nextMon = (random = false) => {
      setIdx(random ? Math.floor(Math.random() * pool.length) : idx + 1);
      setStatGuesses([]);
      setInput('');
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-[#0F172A] text-white p-4 md:p-6">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <div className="text-xl font-black tracking-tight text-pink-400">
                STATLE
              </div>
              <div className="text-xs text-slate-400 tabular-nums mt-0.5">
                All {pool.length.toLocaleString()} Pokemon · BST {target.bst} · Gen {target.gen} ({target.region})
              </div>
            </div>
            <button
              type="button"
              onClick={() => nextMon(true)}
              className="px-3.5 py-2 rounded-lg bg-pink-600 hover:bg-pink-500 text-xs font-black cursor-pointer"
            >
              Random Pokemon
            </button>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 flex flex-col items-center gap-3">
            <StatRadarChart stats={target.stats} />
            <div className="text-xs text-slate-300 text-center tabular-nums">
              Types: {statGuesses.length >= 1 || won || lost ? target.types.join(' / ') : 'Unlocked after Guess 1'}
              {' · '}
              Stage: {statGuesses.length >= 2 || won || lost ? target.stage : 'Unlocked after Guess 2'}
            </div>
          </div>

          <form onSubmit={submitStatle} className="flex gap-2">
            <input
              list="poke-all-names"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={won || lost}
              placeholder="Guess Pokemon (all 1,025)..."
              className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-pink-400"
            />
            <button
              type="submit"
              disabled={won || lost}
              className="px-5 py-2.5 rounded-lg bg-pink-600 hover:bg-pink-500 text-white text-xs font-black cursor-pointer disabled:opacity-40"
            >
              Guess
            </button>
          </form>
          <datalist id="poke-all-names">
            {pool.map((p) => (
              <option key={p.id} value={p.name} />
            ))}
          </datalist>

          {statGuesses.length > 0 && (
            <div className="flex flex-col gap-1.5">
              {statGuesses.map((g) => (
                <div
                  key={g.id}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-bold flex flex-wrap items-center justify-between gap-2 tabular-nums ${
                    g.id === target.id
                      ? 'bg-emerald-950/60 border-emerald-500/60 text-emerald-200'
                      : 'bg-slate-900 border-slate-800 text-slate-300'
                  }`}
                >
                  <span className="font-black text-white">{g.name}</span>
                  <span>
                    {g.region} {g.region === target.region ? '✓' : '·'} {g.types.join('/')}{' '}
                    {g.types.some((t) => target.types.includes(t)) ? '✓' : ''}
                    {' · '}BST {g.bst} {g.bst < target.bst ? '↑' : g.bst > target.bst ? '↓' : '✓'}
                  </span>
                </div>
              ))}
            </div>
          )}

          {(won || lost) && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/40 p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${target.id}.png`}
                  alt={target.name}
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 object-contain"
                />
                <div className="text-sm">
                  <strong className="text-white">#{target.id} {target.name}</strong>
                  <div className="text-xs text-slate-300">
                    {target.types.join(' / ')} · {target.region} · BST {target.bst}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => nextMon(false)}
                className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-black cursor-pointer"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* --------------------------------------------------------------------------
     5. POKEDOKU (pokedoku.com) — Crimson Pokeball-Header 3x3 Matrix
     -------------------------------------------------------------------------- */
  if (gameId === 'pokedoku') {
    if (!pokeBank) {
      return (
        <div className="p-8 text-center text-slate-400 text-sm">
          Loading 1,200 PokeDoku grids across all 1,025 Pokemon...
        </div>
      );
    }

    const grid = pokeBank.grids[idx % pokeBank.grids.length];
    const pool = pokeBank.pokemon;
    const solvedCount = Object.keys(pokeBoard).length;

    const submitPokeCell = (e: React.FormEvent) => {
      e.preventDefault();
      if (pokePP <= 0 || pokeBoard[pokeCell]) return;
      const norm = normalizeGuessText(input);
      const match =
        pool.find((p) => normalizeGuessText(p.name) === norm) ||
        pool.find((p) => normalizeGuessText(p.name).startsWith(norm));
      if (!match) {
        setPokeErr('Select a valid Pokemon name from the Pokédex list.');
        return;
      }
      if (Object.values(pokeBoard).some((p) => p.id === match.id)) {
        setPokeErr(`${match.name} is already placed in this grid!`);
        return;
      }
      const r = Math.floor(pokeCell / 3);
      const c = pokeCell % 3;
      setPokePP((pp) => Math.max(0, pp - 1));
      if (
        !evalPokeCriterion(grid.rows[r].id, match) ||
        !evalPokeCriterion(grid.cols[c].id, match)
      ) {
        setPokeErr(
          `${match.name} (${match.types.join('/')}, ${match.region}, ${match.stage}) misses "${grid.rows[r].label}" + "${grid.cols[c].label}".`
        );
        return;
      }
      setPokeBoard((prev) => ({ ...prev, [pokeCell]: match }));
      setInput('');
      setPokeErr(null);
      for (let k = 0; k < 9; k++) {
        if (k !== pokeCell && !pokeBoard[k]) {
          setPokeCell(k);
          break;
        }
      }
    };

    const nextGrid = (random = false) => {
      setIdx(random ? Math.floor(Math.random() * pokeBank.grids.length) : idx + 1);
      setPokeBoard({});
      setPokePP(9);
      setPokeCell(0);
      setPokeErr(null);
      setInput('');
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-[#F8FAFC] text-slate-900 p-4 md:p-6">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          {/* Authentic Crimson Pokeball Banner */}
          <div className="rounded-xl bg-[#DC2626] text-white px-5 py-3.5 flex items-center justify-between shadow-sm">
            <div>
              <div className="text-xl font-black tracking-tight">POKÉDOKU</div>
              <div className="text-xs text-red-100 tabular-nums">
                Puzzle #{(idx % pokeBank.grids.length) + 1} · {solvedCount}/9 Filled · PP Remaining: {pokePP}
              </div>
            </div>
            <button
              type="button"
              onClick={() => nextGrid(true)}
              className="px-3.5 py-2 rounded-lg bg-white text-[#DC2626] text-xs font-black cursor-pointer"
            >
              New Grid
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-4 sm:p-5 flex flex-col gap-4">
            <div className="grid grid-cols-4 gap-2">
              <div className="flex items-center justify-center">
                <div className="w-10 h-10 rounded-full border-4 border-slate-900 bg-gradient-to-b from-red-600 via-slate-900 to-white" />
              </div>
              {grid.cols.map((c) => (
                <div
                  key={c.id}
                  className="text-center text-xs font-black text-slate-700 flex items-center justify-center p-1"
                >
                  {c.label}
                </div>
              ))}
              {grid.rows.map((r, rIdx) => (
                <React.Fragment key={r.id}>
                  <div className="text-right text-xs font-black text-slate-700 flex items-center justify-end pr-2">
                    {r.label}
                  </div>
                  {[0, 1, 2].map((cIdx) => {
                    const cellId = rIdx * 3 + cIdx;
                    const filled = pokeBoard[cellId];
                    const selected = pokeCell === cellId;
                    return (
                      <button
                        key={cellId}
                        type="button"
                        onClick={() => {
                          setPokeCell(cellId);
                          setPokeErr(null);
                        }}
                        className={`h-24 rounded-xl border-2 p-1.5 flex flex-col items-center justify-center transition-all cursor-pointer ${
                          filled
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                            : selected
                            ? 'bg-red-50 border-[#DC2626] text-[#DC2626]'
                            : 'bg-slate-50 border-slate-200 hover:border-slate-400 text-slate-400'
                        }`}
                      >
                        {filled ? (
                          <>
                            <img
                              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${filled.id}.png`}
                              alt={filled.name}
                              referrerPolicy="no-referrer"
                              className="w-14 h-14 object-contain"
                            />
                            <span className="text-[11px] font-black leading-none truncate w-full text-center">
                              {filled.name}
                            </span>
                          </>
                        ) : (
                          <div className="text-[11px] font-bold tabular-nums">
                            {grid.counts[cellId]} valid
                          </div>
                        )}
                      </button>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>

            {pokeErr && (
              <div className="text-xs font-bold text-red-600 text-center">{pokeErr}</div>
            )}

            <form onSubmit={submitPokeCell} className="flex gap-2">
              <input
                list="pokedoku-dex"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={pokePP <= 0 || solvedCount === 9}
                placeholder={`Enter Pokemon for cell #${pokeCell + 1}...`}
                className="flex-1 rounded-xl border-2 border-slate-300 focus:border-[#DC2626] px-3.5 py-2.5 text-sm font-bold focus:outline-none"
              />
              <button
                type="submit"
                disabled={pokePP <= 0 || solvedCount === 9}
                className="px-5 py-2.5 rounded-xl bg-[#DC2626] hover:bg-red-500 text-white text-xs font-black cursor-pointer disabled:opacity-40"
              >
                Place
              </button>
            </form>
            <datalist id="pokedoku-dex">
              {pool.map((p) => (
                <option key={p.id} value={p.name} />
              ))}
            </datalist>
          </div>
        </div>
      </div>
    );
  }

  /* --------------------------------------------------------------------------
     6. LOLDLE (loldle.net) — Hextech #091428 Gold #C8AA6E 4-Mode Champion Suite
     -------------------------------------------------------------------------- */
  if (gameId === 'loldle') {
    if (!lolBank) {
      return (
        <div className="p-8 text-center text-slate-400 text-sm">
          Loading League of Legends DataDragon champions (1,200 rounds)...
        </div>
      );
    }

    const round = lolBank.rounds[idx % lolBank.rounds.length];
    const target =
      lolBank.champions.find((c) => c.id === round.champId) || lolBank.champions[0];
    const won = lolGuesses.some((g) => g.id === target.id);
    const spell =
      target.spells.find((s) => s.key === round.spellKey) || target.spells[0];

    const submitLoL = (e: React.FormEvent) => {
      e.preventDefault();
      if (won) return;
      const norm = normalizeGuessText(input);
      if (!norm) return;
      const match =
        lolBank.champions.find((c) => normalizeGuessText(c.name) === norm) ||
        lolBank.champions.find((c) => normalizeGuessText(c.name).includes(norm));
      if (match && !lolGuesses.some((g) => g.id === match.id)) {
        setLolGuesses((prev) => [match, ...prev]);
        setInput('');
      }
    };

    const nextLol = (random = false) => {
      setIdx(random ? Math.floor(Math.random() * lolBank.rounds.length) : idx + 1);
      setLolGuesses([]);
      setInput('');
    };

    const hexCell = (exact: boolean, partial = false) =>
      exact
        ? 'bg-emerald-600 border-emerald-400 text-white'
        : partial
        ? 'bg-amber-600 border-amber-400 text-white'
        : 'bg-rose-900/70 border-rose-500/40 text-slate-100';

    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-[#091428] text-[#F0E6D2] p-4 md:p-6">
        <div className="max-w-4xl mx-auto flex flex-col gap-4">
          {/* Ornate Hextech Header */}
          <div className="rounded-xl border border-[#C8AA6E]/50 bg-[#0A1428] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Swords className="w-5 h-5 text-[#C8AA6E]" />
                <span className="text-xl font-black tracking-wide text-[#C8AA6E]">
                  LOLDLE
                </span>
              </div>
              <div className="text-xs text-[#A09B8C] tabular-nums mt-0.5">
                {lolBank.champions.length} Champions · Round #{(idx % lolBank.rounds.length) + 1} of {lolBank.rounds.length.toLocaleString()}
              </div>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-black/40 border border-[#C8AA6E]/30">
              {(['Classic', 'Quote / Lore', 'Ability', 'Splash'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setLolMode(m)}
                  className={`px-3 py-1.5 rounded text-xs font-bold whitespace-nowrap cursor-pointer ${
                    lolMode === m
                      ? 'bg-[#C8AA6E] text-[#091428]'
                      : 'text-[#C8AA6E]/80 hover:text-white'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => nextLol(true)}
              className="px-3.5 py-2 rounded-lg border border-[#C8AA6E]/50 text-[#C8AA6E] hover:bg-[#C8AA6E]/10 text-xs font-bold cursor-pointer"
            >
              Random Champ
            </button>
          </div>

          {/* Active Clue Box for Non-Classic Modes */}
          {lolMode === 'Quote / Lore' && (
            <div className="rounded-xl border border-[#C8AA6E]/40 bg-[#0E1E3A] p-5 text-center">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#C8AA6E] mb-2">
                Title: &ldquo;{target.title}&rdquo;
              </div>
              <p className="text-sm leading-relaxed text-[#F0E6D2]">{target.blurb}</p>
            </div>
          )}

          {lolMode === 'Ability' && spell && (
            <div className="rounded-xl border border-[#C8AA6E]/40 bg-[#0E1E3A] p-5 flex flex-col items-center gap-3 text-center">
              <img
                src={spell.icon}
                alt="Mystery ability"
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-xl border-2 border-[#C8AA6E]"
                style={{
                  filter: won ? 'none' : 'grayscale(65%)'
                }}
              />
              <div className="text-sm font-black text-[#C8AA6E]">
                Key {spell.key} · Passive: {target.passive}
              </div>
              {lolGuesses.length >= 2 && (
                <p className="text-xs text-slate-300 max-w-lg">{spell.desc}</p>
              )}
            </div>
          )}

          {lolMode === 'Splash' && (
            <div className="rounded-xl border border-[#C8AA6E]/40 bg-black overflow-hidden">
              <SafeArtwork
                src={target.splash}
                alt={won ? target.name : 'Mystery Splash'}
                fallbackLabel={target.title}
                className="w-full h-56 sm:h-64"
                imgStyle={{
                  transform: won ? 'scale(1)' : `scale(${Math.max(1.2, 2.8 - lolGuesses.length * 0.25)})`,
                  filter: won ? 'none' : `blur(${Math.max(0, 6 - lolGuesses.length * 1.2)}px)`
                }}
              />
            </div>
          )}

          <form onSubmit={submitLoL} className="flex gap-2">
            <input
              list="loldle-champs-list"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={won}
              placeholder="Type League champion name..."
              className="flex-1 rounded-lg border border-[#C8AA6E]/50 bg-[#0E1E3A] px-4 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#C8AA6E]"
            />
            <button
              type="submit"
              disabled={won}
              className="px-6 py-2.5 rounded-lg bg-[#C8AA6E] hover:bg-[#d9be83] text-[#091428] text-xs font-black cursor-pointer disabled:opacity-40"
            >
              Lock In
            </button>
          </form>
          <datalist id="loldle-champs-list">
            {lolBank.champions.map((c) => (
              <option key={c.id} value={c.name} />
            ))}
          </datalist>

          <div className="grid grid-cols-8 gap-1.5 text-[11px] font-extrabold text-[#C8AA6E] text-center uppercase px-1">
            <span>Champ</span>
            <span>Gender</span>
            <span>Role</span>
            <span>Species</span>
            <span>Resource</span>
            <span>Range</span>
            <span>Region</span>
            <span>Year</span>
          </div>

          <div className="flex flex-col gap-1.5">
            {lolGuesses.map((g) => (
              <div
                key={g.id}
                className="grid grid-cols-8 gap-1.5 text-[11px] font-bold text-center"
              >
                <div className="rounded-lg border border-[#C8AA6E]/30 bg-[#0E1E3A] p-1.5 flex flex-col items-center justify-center gap-1">
                  <img
                    src={g.icon}
                    alt={g.name}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded"
                  />
                  <span className="truncate w-full">{g.name}</span>
                </div>
                <div className={`rounded-lg border p-2 flex items-center justify-center ${hexCell(g.gender === target.gender)}`}>
                  {g.gender}
                </div>
                <div
                  className={`rounded-lg border p-2 flex items-center justify-center ${hexCell(
                    g.role === target.role,
                    g.roles.some((r) => target.roles.includes(r))
                  )}`}
                >
                  {g.role}
                </div>
                <div className={`rounded-lg border p-2 flex items-center justify-center ${hexCell(g.species === target.species)}`}>
                  {g.species}
                </div>
                <div className={`rounded-lg border p-2 flex items-center justify-center ${hexCell(g.resource === target.resource)}`}>
                  {g.resource}
                </div>
                <div className={`rounded-lg border p-2 flex items-center justify-center ${hexCell(g.range === target.range)}`}>
                  {g.range}
                </div>
                <div className={`rounded-lg border p-2 flex items-center justify-center ${hexCell(g.region === target.region)}`}>
                  {g.region}
                </div>
                <div className={`rounded-lg border p-2 flex items-center justify-center tabular-nums ${hexCell(g.year === target.year)}`}>
                  {g.year} {g.year < target.year ? '↑' : g.year > target.year ? '↓' : ''}
                </div>
              </div>
            ))}
          </div>

          {won && (
            <div className="rounded-xl border border-emerald-500/50 bg-emerald-950/50 p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={target.icon}
                  alt={target.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-lg border border-[#C8AA6E]"
                />
                <div className="text-sm">
                  <strong className="text-white">{target.name}</strong>, {target.title} ({target.region})
                </div>
              </div>
              <button
                type="button"
                onClick={() => nextLol(false)}
                className="px-4 py-2 rounded-lg bg-[#C8AA6E] text-[#091428] text-xs font-black cursor-pointer"
              >
                Next Champion →
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 text-center text-slate-400 text-sm">
      Select any pop-culture game from the catalog to play.
    </div>
  );
};
