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
  X,
  Loader2
} from 'lucide-react';
import rawCatalog from '../data/cloudGamesCatalog.json';
import { ThemeConfig } from '../services/themeStore';
import { isStaticHostEnv } from '../utils/proxyUrl';
import {
  CloudRunnerKind,
  buildEmulatorSrcDoc,
  buildJsDosSrcDoc,
  buildRuffleSrcDoc,
  buildStandaloneHtml5GameSrcDoc,
  injectCdnBaseHref,
  isSafeHttpUrl,
  resolveCloudIframeUrl
} from '../utils/cloudHtmlRunners';
import { KrillionGame } from './KrillionGame';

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
  runnerKind: CloudRunnerKind;
  runnerUrl: string;
  cdnHtmlUrl?: string;
  cdnBaseUrl?: string;
  ejsCore?: string;
  romUrl?: string;
  biosUrl?: string;
  staticPlayable?: boolean;
  requiresImport?: boolean;
}

interface CloudGamesViewProps {
  activeTheme?: ThemeConfig;
}

const CLOUD_GAMES = rawCatalog as CloudGameEntry[];
const PAGE_SIZE = 48;

const CATEGORY_TABS = [
  { id: 'all', label: 'All Games' },
  { id: 'featured', label: 'Featured' },
  { id: 'gta', label: 'GTA & Crime' },
  { id: 'open-world', label: 'Open World' },
  { id: 'shooter', label: 'Shooter' },
  { id: 'platformer', label: 'Platformer' },
  { id: 'console', label: 'Console & Retro' },
  { id: 'horror', label: 'Horror' },
  { id: 'racing', label: 'Racing' },
  { id: 'sports', label: 'Sports' },
  { id: 'fighting', label: 'Fighting' },
  { id: 'sandbox', label: 'Sandbox' },
  { id: 'puzzle', label: 'Trivia & Puzzle' },
  { id: 'originals', label: 'opgames44 Originals' }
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

function getCloudSessionId(): string {
  try {
    const existing = sessionStorage.getItem('owp_proxy_sid');
    if (existing) return existing;
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID().replace(/-/g, '').slice(0, 16)
        : Math.random().toString(36).slice(2, 14);
    sessionStorage.setItem('owp_proxy_sid', generated);
    return generated;
  } catch {
    return 'cloud_ipad_1';
  }
}

function renderArtworkBackdrop(categories: string[], glow: string) {
  const cat = categories.find(c => c !== 'featured') || 'action';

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

  if (cat === 'shooter') {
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

  if (cat === 'fighting' || cat === 'horror') {
    return (
      <svg
        viewBox="0 0 320 180"
        className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <polygon
          points="160,24 185,68 232,68 194,96 208,142 160,114 112,142 126,96 88,68 135,68"
          fill="none"
          stroke={glow}
          strokeWidth="1.75"
        />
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

  if (cat === 'open-world' || cat === 'gta') {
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
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedGame, setSelectedGame] = useState<CloudGameEntry | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [cdnSrcDoc, setCdnSrcDoc] = useState<string | null>(null);
  const [cdnFallbackUrl, setCdnFallbackUrl] = useState<string | null>(null);
  const [isPreparingGame, setIsPreparingGame] = useState(false);

  const playerContainerRef = useRef<HTMLDivElement>(null);
  const sid = useMemo(() => getCloudSessionId(), []);
  const staticEnv = useMemo(() => isStaticHostEnv(), []);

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

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [searchTerm, activeCategory]);

  // Fetch CDN HTML files directly from cdn.jsdelivr.net and inject <base href> so games
  // render natively without relying on blocked .github.io domains on school iPads.
  useEffect(() => {
    if (!selectedGame || selectedGame.runnerKind !== 'cdn-html') {
      setCdnSrcDoc(null);
      setCdnFallbackUrl(null);
      setIsPreparingGame(false);
      return;
    }

    const htmlUrl = selectedGame.cdnHtmlUrl;
    const baseUrl =
      selectedGame.cdnBaseUrl ||
      (htmlUrl ? htmlUrl.slice(0, htmlUrl.lastIndexOf('/') + 1) : '');

    if (!htmlUrl || !isSafeHttpUrl(htmlUrl)) {
      setCdnSrcDoc(null);
      setCdnFallbackUrl(
        resolveCloudIframeUrl(selectedGame.runnerUrl, sid, !staticEnv)
      );
      setIsPreparingGame(false);
      return;
    }

    let cancelled = false;
    setCdnSrcDoc(null);
    setCdnFallbackUrl(null);
    setIsPreparingGame(true);

    fetch(htmlUrl)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then(rawHtml => {
        if (cancelled) return;
        const prepared = injectCdnBaseHref(rawHtml, baseUrl);
        setCdnSrcDoc(prepared);
        setIsPreparingGame(false);
      })
      .catch(() => {
        if (cancelled) return;
        const fallbackTarget = selectedGame.runnerUrl || htmlUrl;
        setCdnFallbackUrl(resolveCloudIframeUrl(fallbackTarget, sid, !staticEnv));
        setIsPreparingGame(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedGame, reloadNonce, sid, staticEnv]);

  const filteredGames = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return CLOUD_GAMES.filter(g => {
      if (g.requiresImport) return false;
      if (q) {
        const hay = `${g.title} ${g.description} ${g.engine} ${g.categories.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (activeCategory === 'all') return true;
      if (activeCategory === 'featured') return Boolean(g.featured);
      return g.categories.some(c => c.toLowerCase() === activeCategory);
    });
  }, [searchTerm, activeCategory]);

  const visibleGames = useMemo(
    () => filteredGames.slice(0, visibleCount),
    [filteredGames, visibleCount]
  );

  const handleToggleFullscreen = () => {
    if (!playerContainerRef.current) return;
    if (!document.fullscreenElement) {
      playerContainerRef.current.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const resolvedPlayer = useMemo(() => {
    if (!selectedGame) return null;

    if (selectedGame.runnerKind === 'cdn-html') {
      if (cdnSrcDoc) {
        return { mode: 'srcdoc' as const, srcDoc: cdnSrcDoc, allowSameOrigin: true };
      }
      if (cdnFallbackUrl) {
        return { mode: 'src' as const, src: cdnFallbackUrl, allowSameOrigin: true };
      }
      return { mode: 'loading' as const };
    }

    if (selectedGame.runnerKind === 'ruffle') {
      return {
        mode: 'srcdoc' as const,
        srcDoc: buildRuffleSrcDoc(selectedGame.title, selectedGame.runnerUrl),
        allowSameOrigin: true
      };
    }

    if (selectedGame.runnerKind === 'ejs') {
      return {
        mode: 'srcdoc' as const,
        srcDoc: buildEmulatorSrcDoc(selectedGame, staticEnv ? null : '', sid),
        allowSameOrigin: true
      };
    }

    if (selectedGame.runnerKind === 'jsdos') {
      return {
        mode: 'srcdoc' as const,
        srcDoc: buildJsDosSrcDoc(selectedGame, staticEnv ? null : '', sid),
        allowSameOrigin: true
      };
    }

    if (selectedGame.runnerKind === 'local-iframe' || selectedGame.runnerKind === 'iframe') {
      const url = resolveCloudIframeUrl(
        selectedGame.runnerUrl,
        sid,
        selectedGame.runnerKind === 'iframe' && !staticEnv
      );
      if (url) {
        return { mode: 'src' as const, src: url, allowSameOrigin: true };
      }
    }

    return {
      mode: 'srcdoc' as const,
      srcDoc: buildStandaloneHtml5GameSrcDoc(selectedGame.slug, selectedGame.title),
      allowSameOrigin: false
    };
  }, [selectedGame, cdnSrcDoc, cdnFallbackUrl, sid, staticEnv]);

  if (selectedGame && resolvedPlayer) {
    const sandboxAttrs = resolvedPlayer.mode !== 'loading' && resolvedPlayer.allowSameOrigin
      ? 'allow-scripts allow-same-origin allow-forms allow-downloads allow-modals allow-popups allow-pointer-lock'
      : 'allow-scripts allow-forms allow-downloads allow-modals allow-popups allow-pointer-lock';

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

          {/* Cloud Game Viewport */}
          <div
            ref={playerContainerRef}
            className="flex-1 min-h-[540px] sm:min-h-[620px] rounded-2xl border overflow-hidden relative flex flex-col bg-[#040a14]"
            style={{ borderColor: border }}
          >
            {selectedGame.id === 'real-krillion' || selectedGame.slug === 'krillion' ? (
              <div className="w-full flex-1 min-h-[540px] relative flex flex-col">
                <KrillionGame key={`cloud-krillion-${reloadNonce}`} />
              </div>
            ) : isPreparingGame || resolvedPlayer.mode === 'loading' ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-3 p-6 text-slate-300">
                <Loader2 className="w-8 h-8 animate-spin" style={{ color: accent }} />
                <span className="text-sm font-bold text-white">Loading {selectedGame.title}...</span>
              </div>
            ) : resolvedPlayer.mode === 'srcdoc' ? (
              <iframe
                key={`${selectedGame.id}-${reloadNonce}-doc`}
                srcDoc={resolvedPlayer.srcDoc}
                title={selectedGame.title}
                sandbox={sandboxAttrs}
                allow="autoplay; fullscreen; gamepad; pointer-lock"
                allowFullScreen
                className="w-full h-full flex-1 border-0"
              />
            ) : resolvedPlayer.mode === 'src' && resolvedPlayer.src ? (
              <iframe
                key={`${selectedGame.id}-${reloadNonce}-src`}
                src={resolvedPlayer.src}
                title={selectedGame.title}
                sandbox={sandboxAttrs}
                allow="autoplay; fullscreen; gamepad; pointer-lock"
                allowFullScreen
                className="w-full h-full flex-1 border-0"
              />
            ) : null}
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
              <span>opgames44 Cloud Games</span>
            </h1>
            <p className="text-sm text-slate-400 tabular-nums">
              {filteredGames.length} real PC, console, GTA, shooter, horror, and arcade ports running directly with zero file imports.
            </p>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Search GTA, Doom 3, Hollow Knight, Mario..."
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
              className="h-11 px-4 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer"
              style={{ backgroundColor: accent, color: accentText }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {visibleGames.map(game => {
                const palette = getCoverPalette(game.slug);
                const primaryTag = game.categories.find(c => c !== 'featured') || 'action';

                return (
                  <div
                    key={game.id}
                    onClick={() => {
                      setReloadNonce(n => n + 1);
                      setSelectedGame(game);
                    }}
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

            {visibleCount < filteredGames.length && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setVisibleCount(v => v + PAGE_SIZE)}
                  className="h-11 px-6 rounded-xl border text-xs font-extrabold text-white hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
                  style={{ backgroundColor: cardBg, borderColor: border }}
                >
                  Show More Games ({filteredGames.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
