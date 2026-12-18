import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Film,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Search,
  Trash2,
  Upload,
  Volume2,
  VolumeX
} from 'lucide-react';
import moviesCatalog from '../data/moviesData.json';
import { ThemeConfig } from '../services/themeStore';
import { CLOUD_PROXY_ORIGIN, isStaticHostEnv } from '../utils/proxyUrl';

interface MovieEntry {
  id: string;
  title: string;
  year: number;
  genre: string;
  director: string;
  durationSec: number;
  mp4Url: string;
  poster: string;
  license: string;
  isLocal?: boolean;
}

interface MoviesViewProps {
  activeTheme: ThemeConfig;
}

function formatDuration(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return 'Feature';
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

function buildMovieStreamUrl(mp4Url: string, mode: 'same-origin' | 'cloud-proxy' | 'direct'): string {
  if (mp4Url.startsWith('blob:') || mp4Url.startsWith('data:')) return mp4Url;
  if (mode === 'direct') return mp4Url;
  if (mode === 'cloud-proxy') {
    return `${CLOUD_PROXY_ORIGIN}/api/movies/proxy?url=${encodeURIComponent(mp4Url)}`;
  }
  return `./api/movies/proxy?url=${encodeURIComponent(mp4Url)}`;
}

const MoviePoster: React.FC<{
  src: string;
  title: string;
  className?: string;
}> = ({ src, title, className = '' }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-black text-center p-4 select-none ${className}`}
      >
        <Film className="w-8 h-8 text-slate-400 mb-2 opacity-80" />
        <span className="text-xs font-bold text-slate-200 line-clamp-2 leading-snug">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={title}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
};

export const MoviesView: React.FC<MoviesViewProps> = ({ activeTheme }) => {
  const [localMovies, setLocalMovies] = useState<MovieEntry[]>([]);
  const [selectedId, setSelectedId] = useState<string>(() => (moviesCatalog[0]?.id || ''));
  const [search, setSearch] = useState('');
  const [genreFilter, setGenreFilter] = useState<string>('All');
  const [streamMode, setStreamMode] = useState<'same-origin' | 'cloud-proxy' | 'direct'>(() =>
    isStaticHostEnv() ? 'direct' : 'same-origin'
  );
  const [videoError, setVideoError] = useState<string | null>(null);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const createdBlobUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    return () => {
      for (const u of createdBlobUrlsRef.current) {
        try {
          URL.revokeObjectURL(u);
        } catch {}
      }
    };
  }, []);

  const allMovies = useMemo<MovieEntry[]>(() => {
    return [...localMovies, ...(moviesCatalog as MovieEntry[])];
  }, [localMovies]);

  const activeMovie = useMemo<MovieEntry | null>(() => {
    return allMovies.find((m) => m.id === selectedId) || allMovies[0] || null;
  }, [allMovies, selectedId]);

  const genres = useMemo(() => {
    const base = ['All', 'Animation', 'Horror', 'Comedy', 'Action'];
    if (localMovies.length > 0) base.push('Local Files');
    return base;
  }, [localMovies.length]);

  const filteredMovies = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allMovies.filter((m) => {
      if (genreFilter === 'Local Files' && !m.isLocal) return false;
      if (genreFilter !== 'All' && genreFilter !== 'Local Files') {
        const g = (m.genre || '').toLowerCase();
        if (!g.includes(genreFilter.toLowerCase())) return false;
      }
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.director.toLowerCase().includes(q) ||
        String(m.year).includes(q)
      );
    });
  }, [allMovies, genreFilter, search]);

  useEffect(() => {
    setVideoError(null);
    setStreamMode(isStaticHostEnv() ? 'direct' : 'same-origin');
    setIsPlaying(false);
  }, [selectedId]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, selectedId, streamMode]);

  const handleUploadLocalMp4 = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const added: MovieEntry[] = [];
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      const url = URL.createObjectURL(f);
      createdBlobUrlsRef.current.push(url);
      const cleanName = f.name.replace(/\.(mp4|webm|mov|m4v)$/i, '').replace(/[._]+/g, ' ').trim();
      added.push({
        id: `local_${Date.now()}_${i}`,
        title: cleanName || f.name,
        year: new Date().getFullYear(),
        genre: 'Local MP4',
        director: `${(f.size / (1024 * 1024)).toFixed(1)} MB local file`,
        durationSec: 0,
        mp4Url: url,
        poster: '',
        license: 'Your Local Video File',
        isLocal: true
      });
    }
    if (added.length > 0) {
      setLocalMovies((prev) => [...added, ...prev]);
      setSelectedId(added[0].id);
    }
    e.target.value = '';
  };

  const removeLocalMovie = (id: string) => {
    const target = localMovies.find((m) => m.id === id);
    if (target?.mp4Url.startsWith('blob:')) {
      try {
        URL.revokeObjectURL(target.mp4Url);
      } catch {}
    }
    setLocalMovies((prev) => prev.filter((m) => m.id !== id));
    if (selectedId === id && moviesCatalog[0]) {
      setSelectedId(moviesCatalog[0].id);
    }
  };

  const handleVideoError = () => {
    if (!activeMovie || activeMovie.isLocal) {
      setVideoError('Could not play this video file in the browser.');
      return;
    }
    if (streamMode === 'same-origin') {
      setStreamMode('direct');
      return;
    }
    if (streamMode === 'direct' && isStaticHostEnv()) {
      setStreamMode('cloud-proxy');
      return;
    }
    setVideoError('Stream unavailable from archive mirror right now. Try another film or upload a local MP4.');
  };

  const seekBy = (deltaSec: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.max(0, (v.currentTime || 0) + deltaSec);
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const enterFullscreen = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.requestFullscreen) {
      v.requestFullscreen().catch(() => {});
    }
  };

  const activeSrc = activeMovie ? buildMovieStreamUrl(activeMovie.mp4Url, streamMode) : '';

  return (
    <div
      className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6 lg:p-8 text-slate-100"
      style={{ backgroundColor: activeTheme.bgPrimary }}
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        {/* Top Cinema Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-white flex items-center gap-2.5">
              <Film className="w-6 h-6" style={{ color: activeTheme.accent }} />
              <span>Cinema Theater</span>
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              {allMovies.length} MP4 films ready · Curated Public Domain & Open Cinema plus your own local MP4 uploads
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <input
              ref={fileInputRef}
              type="file"
              accept="video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov,.m4v"
              multiple
              onChange={handleUploadLocalMp4}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 cursor-pointer transition-transform hover:scale-[1.02] whitespace-nowrap"
              style={{
                backgroundColor: activeTheme.accent,
                color: activeTheme.accentText || '#031b12'
              }}
            >
              <Upload className="w-4 h-4" />
              <span>Load Local MP4 / WebM</span>
            </button>
          </div>
        </div>

        {/* Active Theater Screening Stage */}
        {activeMovie && (
          <div
            className="rounded-2xl border overflow-hidden shadow-xl"
            style={{ backgroundColor: activeTheme.bgCard, borderColor: activeTheme.border }}
          >
            <div className="relative bg-black aspect-video max-h-[540px] w-full flex items-center justify-center">
              <video
                key={`${activeMovie.id}-${streamMode}`}
                ref={videoRef}
                src={activeSrc}
                poster={activeMovie.poster || undefined}
                controls
                playsInline
                preload="metadata"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onError={handleVideoError}
                className="w-full h-full object-contain bg-black"
              />
              {videoError && (
                <div className="absolute inset-0 bg-black/85 flex flex-col items-center justify-center p-6 text-center gap-3">
                  <Film className="w-10 h-10 text-slate-500" />
                  <p className="text-sm font-bold text-slate-200 max-w-md">{videoError}</p>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 rounded-xl bg-white text-black text-xs font-black cursor-pointer"
                  >
                    Load a Local MP4 File
                  </button>
                </div>
              )}
            </div>

            <div className="p-4 md:p-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
              <div>
                <h2 className="text-lg font-black text-white">{activeMovie.title}</h2>
                <div className="text-xs text-slate-400 flex flex-wrap items-center gap-2 mt-0.5 tabular-nums">
                  <span>{activeMovie.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeMovie.director}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeMovie.genre}</span>
                  {activeMovie.durationSec > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{formatDuration(activeMovie.durationSec)}</span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span>{activeMovie.license}</span>
                </div>
              </div>

              {/* Transport Controls */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => seekBy(-10)}
                  className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/15 text-xs font-bold text-slate-200 flex items-center gap-1 cursor-pointer tabular-nums"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>10s</span>
                </button>
                <button
                  type="button"
                  onClick={() => seekBy(10)}
                  className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/15 text-xs font-bold text-slate-200 flex items-center gap-1 cursor-pointer tabular-nums"
                >
                  <span>10s</span>
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
                <select
                  value={playbackRate}
                  onChange={(e) => setPlaybackRate(Number(e.target.value))}
                  aria-label="Playback speed"
                  className="px-2.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-slate-200 tabular-nums cursor-pointer focus:outline-none"
                >
                  {[0.75, 1, 1.25, 1.5, 2].map((r) => (
                    <option key={r} value={r} className="bg-slate-900">
                      {r}x Speed
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-200 cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={enterFullscreen}
                  aria-label="Fullscreen"
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-200 cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10 overflow-x-auto">
            {genres.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGenreFilter(g)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  genreFilter === g
                    ? 'bg-white text-slate-900'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search titles, directors, years..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-white/10 bg-white/5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-white/30"
            />
          </div>
        </div>

        {/* Film Poster Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredMovies.map((m) => {
            const active = activeMovie?.id === m.id;
            return (
              <div
                key={m.id}
                onClick={() => setSelectedId(m.id)}
                className={`group rounded-2xl border overflow-hidden cursor-pointer transition-all flex flex-col ${
                  active ? 'ring-2 shadow-xl' : 'hover:-translate-y-0.5'
                }`}
                style={{
                  backgroundColor: activeTheme.bgCard,
                  borderColor: active ? activeTheme.accent : activeTheme.border,
                  boxShadow: active ? `0 0 0 1px ${activeTheme.accent}` : undefined
                }}
              >
                <div className="relative aspect-[3/4] bg-slate-900 overflow-hidden">
                  <MoviePoster src={m.poster} title={m.title} className="w-full h-full group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-xs font-black text-white flex items-center gap-1">
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Watch Now</span>
                    </span>
                  </div>
                  {m.isLocal && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeLocalMovie(m.id);
                      }}
                      title="Remove local video"
                      className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/70 text-slate-300 hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="p-3 flex flex-col gap-0.5">
                  <h3 className="text-xs font-black text-white truncate">{m.title}</h3>
                  <div className="text-[11px] text-slate-400 truncate tabular-nums">
                    {m.year} · {m.durationSec > 0 ? formatDuration(m.durationSec) : m.genre}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
