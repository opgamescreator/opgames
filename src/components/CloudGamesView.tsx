import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Cloud,
  Search,
  Play,
  ArrowLeft,
  Maximize2,
  Minimize2,
  RotateCw,
  Gamepad2,
  Star,
  X
} from 'lucide-react';
import rawCatalog from '../data/cloudGamesCatalog.json';
import { ThemeConfig } from '../services/themeStore';
import { buildStandaloneHtml5GameSrcDoc } from '../utils/cloudHtmlRunners';

export interface CloudGameEntry {
  id: string;
  slug: string;
  title: string;
  description: string;
  categories: string[];
  year: number;
  rating: number;
  controls: string;
  engine: string;
  featured?: boolean;
  runnerKind: 'html5';
  runnerUrl: string;
  staticPlayable?: boolean;
}

interface CloudGamesViewProps {
  activeTheme?: ThemeConfig;
}

const CLOUD_GAMES = rawCatalog as CloudGameEntry[];

const CATEGORY_TABS = [
  { id: 'all', label: 'All Games' },
  { id: 'featured', label: 'Featured' },
  { id: 'action', label: 'Action' },
  { id: 'open-world', label: 'Open World' },
  { id: 'racing', label: 'Racing' },
  { id: 'sports', label: 'Sports' },
  { id: 'fighting', label: 'Fighting' },
  { id: 'shooter', label: 'Shooter' },
  { id: '3d', label: '3D Arcade' },
  { id: 'puzzle', label: 'Puzzle' }
] as const;

const COVER_PALETTES = [
  { bg: 'linear-gradient(135deg, #071326 0%, #064e3b 100%)', glow: '#10b981' },
  { bg: 'linear-gradient(135deg, #091229 0%, #1e3a8a 100%)', glow: '#38bdf8' },
  { bg: 'linear-gradient(135deg, #160c24 0%, #6b21a8 100%)', glow: '#c084fc' },
  { bg: 'linear-gradient(135deg, #181012 0%, #9a3412 100%)', glow: '#f97316' },
  { bg: 'linear-gradient(135deg, #081523 0%, #0e7490 100%)', glow: '#22d3ee' },
  { bg: 'linear-gradient(135deg, #1a0b1e 0%, #9d174d 100%)', glow: '#f472b6' }
];

function getCoverPalette(slug: string) {
  let sum = 0;
  for (let i = 0; i < slug.length; i++) sum += slug.charCodeAt(i) * (i + 1);
  return COVER_PALETTES[sum % COVER_PALETTES.length];
}

function renderArtworkBackdrop(categories: string[], glow: string) {
  const cat = categories.find(c => c !== 'featured') || 'arcade';

  if (cat === 'racing') {
    return (
      <svg
        viewBox="0 0 320 180"
        className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M120 70 L200 70 L290 180 L30 180 Z" fill="none" stroke={glow} strokeWidth="2" />
        <line x1="160" y1="70" x2="160" y2="180" stroke={glow} strokeWidth="2" strokeDasharray="8 8" />
        <circle cx="160" cy="48" r="24" fill="none" stroke={glow} strokeWidth="1.5" />
      </svg>
    );
  }

  if (cat === 'shooter' || cat === '3d') {
    return (
      <svg
        viewBox="0 0 320 180"
        className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <circle cx="190" cy="76" r="42" fill="none" stroke={glow} strokeWidth="1.5" />
        <circle cx="190" cy="76" r="18" fill="none" stroke={glow} strokeWidth="1.5" />
        <line x1="130" y1="76" x2="250" y2="76" stroke={glow} strokeWidth="1.5" />
        <line x1="190" y1="20" x2="190" y2="132" stroke={glow} strokeWidth="1.5" />
      </svg>
    );
  }

  if (cat === 'fighting') {
    return (
      <svg
        viewBox="0 0 320 180"
        className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <polygon points="160,24 185,68 232,68 194,96 208,142 160,114 112,142 126,96 88,68 135,68" fill="none" stroke={glow} strokeWidth="1.75" />
      </svg>
    );
  }

  if (cat === 'sports') {
    return (
      <svg
        viewBox="0 0 320 180"
        className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <rect x="24" y="20" width="272" height="140" rx="8" fill="none" stroke={glow} strokeWidth="1.5" />
        <line x1="160" y1="20" x2="160" y2="160" stroke={glow} strokeWidth="1.5" />
        <circle cx="160" cy="90" r="30" fill="none" stroke={glow} strokeWidth="1.5" />
      </svg>
    );
  }

  if (cat === 'open-world') {
    return (
      <svg
        viewBox="0 0 320 180"
        className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 45 H320 M0 90 H320 M0 135 H320 M80 0 V180 M160 0 V180 M240 0 V180" stroke={glow} strokeWidth="1" />
        <rect x="92" y="54" width="56" height="28" rx="4" fill="none" stroke={glow} strokeWidth="1.8" />
        <rect x="172" y="98" width="56" height="28" rx="4" fill="none" stroke={glow} strokeWidth="1.8" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 180"
      className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <rect x="44" y="28" width="44" height="44" rx="8" fill="none" stroke={glow} strokeWidth="1.5" />
      <rect x="100" y="28" width="44" height="44" rx="8" fill="none" stroke={glow} strokeWidth="1.5" />
      <rect x="156" y="28" width="44" height="44" rx="8" fill="none" stroke={glow} strokeWidth="1.5" />
      <rect x="100" y="84" width="44" height="44" rx="8" fill="none" stroke={glow} strokeWidth="1.5" />
    </svg>
  );
}

export const CloudGamesView: React.FC<CloudGamesViewProps> = ({ activeTheme }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedGame, setSelectedGame] = useState<CloudGameEntry | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const playerContainerRef = useRef<HTMLDivElement>(null);

  const accent = activeTheme?.accent || '#10b981';
  const accentText = activeTheme?.accentText || '#031b12';
  const cardBg = activeTheme?.bgCard || '#080f1d';
  const bgPrimary = activeTheme?.bgPrimary || '#020810';
  const border = activeTheme?.border || 'rgba(255, 255, 255, 0.1)';

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const filteredGames = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return CLOUD_GAMES.filter(g => {
      if (q) {
        const hay = `${g.title} ${g.description} ${g.engine} ${g.categories.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (activeCategory === 'all') return true;
      if (activeCategory === 'featured') return Boolean(g.featured);
      return g.categories.some(c => c.toLowerCase() === activeCategory);
    });
  }, [searchTerm, activeCategory]);

  const handleToggleFullscreen = () => {
    if (!playerContainerRef.current) return;
    if (!document.fullscreenElement) {
      playerContainerRef.current.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const playerSrcDoc = useMemo(() => {
    if (!selectedGame) return null;
    return buildStandaloneHtml5GameSrcDoc(selectedGame.slug, selectedGame.title);
  }, [selectedGame]);

  if (selectedGame && playerSrcDoc) {
    return (
      <div
        className="flex-1 flex flex-col min-h-[calc(100vh-4.5rem)] p-3 md:p-6 gap-4"
        style={{ backgroundColor: bgPrimary }}
      >
        <div className="max-w-7xl mx-auto w-full flex flex-col gap-3 flex-1 min-h-0">
          {/* Player Top Bar */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl border"
            style={{ backgroundColor: cardBg, borderColor: border }}
          >
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setSelectedGame(null)}
                className="px-3.5 h-11 rounded-xl border text-xs font-bold text-slate-200 hover:text-white hover:bg-white/10 flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                style={{ borderColor: border }}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Catalog</span>
              </button>
              <div className="min-w-0">
                <h2 className="text-base md:text-lg font-extrabold text-white truncate">
                  {selectedGame.title}
                </h2>
                <p className="text-xs text-slate-400 truncate">
                  {selectedGame.engine} · {selectedGame.controls}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setReloadNonce(n => n + 1)}
                className="h-11 px-3.5 rounded-xl border text-xs font-bold text-slate-200 hover:text-white hover:bg-white/10 flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                style={{ borderColor: border }}
              >
                <RotateCw className="w-4 h-4" />
                <span className="hidden sm:inline">Restart</span>
              </button>
              <button
                type="button"
                onClick={handleToggleFullscreen}
                className="h-11 px-4 rounded-xl text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                style={{ backgroundColor: accent, color: accentText }}
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                <span>{isFullscreen ? 'Exit' : 'Fullscreen'}</span>
              </button>
            </div>
          </div>

          {/* Standalone HTML5 Viewport */}
          <div
            ref={playerContainerRef}
            className="flex-1 min-h-[480px] sm:min-h-[540px] rounded-2xl border overflow-hidden relative flex flex-col bg-[#040a14]"
            style={{ borderColor: border }}
          >
            <iframe
              key={`${selectedGame.id}-${reloadNonce}`}
              srcDoc={playerSrcDoc}
              title={selectedGame.title}
              sandbox="allow-scripts allow-forms allow-downloads allow-modals allow-popups allow-pointer-lock"
              allow="autoplay; fullscreen; gamepad; pointer-lock"
              allowFullScreen
              className="w-full h-full flex-1 border-0"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full text-slate-100 p-4 md:p-6 lg:p-8 pb-28"
      style={{ backgroundColor: bgPrimary }}
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col gap-6">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl md:text-3xl font-extrabold text-white flex items-center gap-2.5 tracking-tight">
              <Cloud className="w-7 h-7 shrink-0" style={{ color: accent }} />
              <span>opgames44 Cloud Arcade</span>
            </h1>
            <p className="text-sm text-slate-400">
              {filteredGames.length} original HTML5 arcade games crafted for instant zero-lag play on iPad and desktop.
            </p>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Search Drift, Iron Fist, Starfall..."
                className="w-full h-11 pl-10 pr-8 rounded-xl border text-[16px] sm:text-sm text-white placeholder-slate-500 focus:outline-none"
                style={{ backgroundColor: cardBg, borderColor: border }}
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORY_TABS.map(cat => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`h-11 px-4 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  active ? 'font-extrabold' : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
                style={{
                  backgroundColor: active ? accent : cardBg,
                  borderColor: active ? accent : border,
                  color: active ? accentText : undefined
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Cloud Catalog Grid */}
        {filteredGames.length === 0 ? (
          <div
            className="p-10 rounded-2xl border text-center flex flex-col items-center gap-3"
            style={{ backgroundColor: cardBg, borderColor: border }}
          >
            <Gamepad2 className="w-8 h-8 text-slate-400" />
            <span className="text-base font-bold text-white">No matching cloud games found</span>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setActiveCategory('all');
              }}
              className="h-11 px-4 rounded-xl text-xs font-extrabold cursor-pointer"
              style={{ backgroundColor: accent, color: accentText }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredGames.map(game => {
              const palette = getCoverPalette(game.slug);
              const primaryTag = game.categories.find(c => c !== 'featured') || 'arcade';

              return (
                <div
                  key={game.id}
                  onClick={() => setSelectedGame(game)}
                  className="group rounded-2xl border overflow-hidden flex flex-col justify-between cursor-pointer transition-colors hover:border-white/25"
                  style={{ backgroundColor: cardBg, borderColor: border }}
                >
                  <div>
                    <div
                      className="aspect-video w-full relative overflow-hidden flex items-end p-4"
                      style={{ background: palette.bg }}
                    >
                      {renderArtworkBackdrop(game.categories, palette.glow)}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                      <div className="relative z-10 flex flex-col gap-1 pr-3 min-w-0">
                        <span className="text-[11px] font-mono text-white/75 uppercase tracking-wider">
                          {primaryTag} · {game.year}
                        </span>
                        <span className="text-base font-extrabold text-white line-clamp-2 leading-snug">
                          {game.title}
                        </span>
                      </div>
                      <div
                        className="relative z-10 ml-auto w-11 h-11 rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-105 shrink-0"
                        style={{ backgroundColor: accent, color: accentText }}
                      >
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </div>
                    </div>

                    <div className="p-4 flex flex-col gap-2">
                      <h3 className="text-sm font-bold text-white truncate">{game.title}</h3>
                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                        {game.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-1 flex items-center justify-between text-xs text-slate-400">
                    <span className="truncate max-w-[180px]">{game.engine}</span>
                    <span className="flex items-center gap-1 tabular-nums text-amber-300 shrink-0">
                      <Star className="w-3.5 h-3.5 fill-amber-300" />
                      {game.rating.toFixed(1)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
