import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
  Globe,
  Maximize2,
  Minimize2,
  Play,
  RotateCw,
  Search,
  Shuffle
} from 'lucide-react';
import { ThemeConfig } from '../services/themeStore';
import { buildUnblockedWebUrl } from '../utils/proxyUrl';
import { WebGameLauncher } from './webgames/WebGameLauncher';
import {
  WEB_GAME_CATEGORIES,
  WEB_GAMES_CATALOG,
  WebGameCategory,
  WebGameEntry
} from '../data/webGamesCatalog';

interface WebGamesViewProps {
  activeTheme?: ThemeConfig;
}

export const WebGamesView: React.FC<WebGamesViewProps> = ({ activeTheme }) => {
  const [selectedCategory, setSelectedCategory] = useState<WebGameCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGame, setActiveGame] = useState<WebGameEntry | null>(null);
  const [transportMode, setTransportMode] = useState<'native' | 'proxy'>('native');
  const [reloadNonce, setReloadNonce] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const accent = activeTheme?.accent || '#10b981';
  const accentText = activeTheme?.accentText || '#031b12';
  const cardBg = activeTheme?.bgCard || '#091120';
  const headerBg = activeTheme?.bgHeader || '#060c18';
  const border = activeTheme?.border || 'rgba(255, 255, 255, 0.1)';

  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WEB_GAMES_CATALOG.filter((game) => {
      if (selectedCategory !== 'All' && game.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        game.title.toLowerCase().includes(q) ||
        game.domain.toLowerCase().includes(q) ||
        game.category.toLowerCase().includes(q) ||
        game.tagline.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const featuredGames = useMemo(
    () => WEB_GAMES_CATALOG.filter((g) => g.featured),
    []
  );

  const launchGame = (game: WebGameEntry) => {
    setActiveGame(game);
    setTransportMode('native');
    setReloadNonce((n) => n + 1);
  };

  const launchRandomGame = () => {
    const pool = filteredGames.length > 0 ? filteredGames : WEB_GAMES_CATALOG;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) launchGame(pick);
  };

  const stepActiveGame = (dir: -1 | 1) => {
    if (!activeGame) return;
    const idx = WEB_GAMES_CATALOG.findIndex((g) => g.id === activeGame.id);
    if (idx === -1) return;
    const nextIdx = (idx + dir + WEB_GAMES_CATALOG.length) % WEB_GAMES_CATALOG.length;
    launchGame(WEB_GAMES_CATALOG[nextIdx]);
  };

  if (activeGame) {
    const frameSrc = buildUnblockedWebUrl(activeGame.url, 'webgames');

    return (
      <div
        className={`flex flex-col flex-1 min-h-0 w-full ${
          isFullscreen ? 'fixed inset-0 z-50 h-screen' : 'h-full'
        }`}
        style={{ backgroundColor: activeTheme?.bgPrimary || '#040a14' }}
      >
        {/* Player Top Control Bar */}
        <div
          className="h-12 px-3 sm:px-4 border-b flex items-center justify-between gap-2 shrink-0 overflow-x-auto"
          style={{ backgroundColor: headerBg, borderColor: border }}
        >
          <div className="flex items-center gap-2 min-w-0 shrink-0">
            <button
              type="button"
              onClick={() => {
                setIsFullscreen(false);
                setActiveGame(null);
              }}
              className="px-2.5 py-1.5 rounded-lg border text-xs font-bold text-slate-200 hover:text-white hover:bg-white/10 flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              style={{ borderColor: border }}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Web Games</span>
            </button>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => stepActiveGame(-1)}
                className="p-1.5 rounded-lg border text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
                style={{ borderColor: border }}
                title="Previous web game"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => stepActiveGame(1)}
                className="p-1.5 rounded-lg border text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
                style={{ borderColor: border }}
                title="Next web game"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="min-w-0 flex-1 px-2 text-center hidden sm:block">
            <div className="text-sm font-extrabold text-white truncate">{activeGame.title}</div>
            <div className="text-[11px] text-slate-400 truncate">
              {activeGame.category} · {activeGame.domain}
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                setTransportMode((m) => (m === 'native' ? 'proxy' : 'native'))
              }
              className="px-2.5 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              style={{
                borderColor: transportMode === 'native' ? accent : border,
                backgroundColor:
                  transportMode === 'native'
                    ? activeTheme?.accentBadge || 'rgba(16, 185, 129, 0.15)'
                    : 'transparent',
                color: transportMode === 'native' ? accent : '#cbd5e1'
              }}
              title="Toggle between Native Built-In Engine (never blocked) and External Live Site Proxy"
            >
              {transportMode === 'native' ? (
                <>
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Native Built-In</span>
                </>
              ) : (
                <>
                  <Globe className="w-3.5 h-3.5" />
                  <span>External Proxy</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setReloadNonce((n) => n + 1)}
              className="p-1.5 rounded-lg border text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
              style={{ borderColor: border }}
              title="Restart game"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setIsFullscreen((f) => !f)}
              className="p-1.5 rounded-lg border text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
              style={{ borderColor: border }}
              title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Native Built-In Engine OR Optional External Proxy */}
        <div className="flex-1 min-h-0 flex flex-col relative bg-[#030710]">
          {transportMode === 'native' ? (
            <WebGameLauncher
              key={`${activeGame.id}-${reloadNonce}`}
              gameId={activeGame.id}
              activeTheme={activeTheme}
            />
          ) : (
            <iframe
              key={`${activeGame.id}-proxy-${reloadNonce}`}
              src={frameSrc}
              title={activeGame.title}
              className="w-full h-full border-0 block"
              allow="autoplay; fullscreen; clipboard-write; keyboard-map *; accelerometer; gyroscope"
              allowFullScreen
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 overflow-y-auto w-full" style={{ WebkitOverflowScrolling: 'touch' }}>
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-6 pb-28 flex flex-col gap-7 text-slate-100">
      {/* Header & Controls */}
      <div
        className="rounded-2xl border p-5 md:p-6 flex flex-col gap-5"
        style={{ backgroundColor: cardBg, borderColor: border }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: accent }}>
              <Compass className="w-4 h-4 shrink-0" />
              <span>Unblocked Web Games · {WEB_GAMES_CATALOG.length} Live Titles</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white">
              Estimation, Trivia & Daily Web Games
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              Play Magnitudle Size It Up, Fermi.gg, and {WEB_GAMES_CATALOG.length - 2} more estimation, timeline, geography, trivia, and puzzle games built natively right inside the portal — instant loading, zero blocked iframes.
            </p>
          </div>

          <button
            type="button"
            onClick={launchRandomGame}
            className="px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer shadow-lg hover:brightness-110 transition-all self-start md:self-auto"
            style={{ backgroundColor: accent, color: accentText }}
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Play Random Game</span>
          </button>
        </div>

        {/* Search + Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          <div
            className="relative flex items-center rounded-xl border px-3 py-2 flex-1 min-w-0"
            style={{ backgroundColor: headerBg, borderColor: border }}
          >
            <Search className="w-4 h-4 text-slate-400 shrink-0 mr-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Filter ${WEB_GAMES_CATALOG.length} real web games (e.g. Size It Up, Fermi, TimeGuessr, GeoGrid)...`}
              className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {WEB_GAME_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className="px-3 py-2 rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? accent : headerBg,
                    borderColor: active ? accent : border,
                    color: active ? accentText : '#cbd5e1'
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Spotlight Cards for Size It Up & Fermi.gg */}
      {selectedCategory === 'All' && !searchQuery.trim() && featuredGames.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
            Featured Daily Estimation Games
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featuredGames.map((game) => (
              <button
                key={game.id}
                type="button"
                onClick={() => launchGame(game)}
                className="group rounded-2xl border p-5 text-left flex items-start gap-4 cursor-pointer transition-all hover:-translate-y-0.5"
                style={{
                  backgroundColor: cardBg,
                  borderColor: border
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg shrink-0 border"
                  style={{
                    backgroundColor: `${game.accent}1a`,
                    borderColor: `${game.accent}66`,
                    color: game.accent
                  }}
                >
                  {game.title.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    {game.category} · {game.cadence} · {game.domain}
                  </div>
                  <div className="text-lg font-extrabold text-white mt-0.5 group-hover:underline">
                    {game.title}
                  </div>
                  <p className="text-xs text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                    {game.tagline}
                  </p>
                </div>
                <span
                  className="px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1 whitespace-nowrap shrink-0 self-center"
                  style={{ backgroundColor: game.accent, color: '#030712' }}
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Play</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Full Grid */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-extrabold uppercase tracking-widest text-slate-400 tabular-nums">
            {selectedCategory === 'All' ? 'All Unblocked Web Games' : selectedCategory} ({filteredGames.length})
          </h2>
        </div>

        {filteredGames.length === 0 ? (
          <div
            className="rounded-2xl border p-10 text-center text-sm text-slate-400"
            style={{ backgroundColor: cardBg, borderColor: border }}
          >
            No web games matched &ldquo;{searchQuery}&rdquo;. Try clearing your filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredGames.map((game) => (
              <button
                key={game.id}
                type="button"
                onClick={() => launchGame(game)}
                className="group rounded-2xl border p-4 text-left flex flex-col justify-between gap-3 cursor-pointer transition-all hover:-translate-y-0.5"
                style={{
                  backgroundColor: cardBg,
                  borderColor: border
                }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shrink-0 border"
                    style={{
                      backgroundColor: `${game.accent}18`,
                      borderColor: `${game.accent}55`,
                      color: game.accent
                    }}
                  >
                    {game.title.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-base font-extrabold text-white truncate group-hover:underline">
                      {game.title}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-400 truncate mt-0.5">
                      {game.category} · {game.domain}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                  {game.tagline}
                </p>

                <div className="flex items-center justify-between pt-2 border-t text-xs" style={{ borderColor: border }}>
                  <span className="text-slate-400 font-medium truncate">{game.cadence}</span>
                  <span className="font-extrabold flex items-center gap-1 shrink-0" style={{ color: accent }}>
                    <span>Play Now</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>
      </div>
    </div>
  );
};
