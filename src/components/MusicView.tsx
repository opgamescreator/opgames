import React, { useState, useRef, useMemo, useEffect, useCallback } from 'react';
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  VolumeX,
  Heart,
  Search,
  Shuffle,
  Repeat,
  Upload,
  ChevronLeft,
  ChevronRight,
  Mic2,
  Disc3,
  Trash2,
  X
} from 'lucide-react';
import { POPULAR_ARTISTS, POPULAR_ALBUMS, MusicAlbum, MusicTrack } from '../data/musicData';
import { ThemeConfig } from '../services/themeStore';
import { resolveAssetUrl } from '../utils/assetUrl';
import { useMusic, CustomTrack } from '../context/MusicContext';
import { SyncedLyricsView } from './SyncedLyricsView';

interface MusicViewProps {
  activeTheme?: ThemeConfig;
}

interface CoverImageProps {
  src: string;
  alt: string;
  className?: string;
}

const CoverImage: React.FC<CoverImageProps> = ({ src, alt, className = '' }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-black text-slate-400 select-none ${className}`}
        aria-label={alt}
      >
        <Disc3 className="w-14 h-14 opacity-40" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      draggable={false}
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const MusicView: React.FC<MusicViewProps> = ({ activeTheme }) => {
  const {
    currentTrack,
    isPlaying,
    isMuted,
    volume,
    currentTime,
    duration,
    isShuffle,
    isLoop,
    audioError,
    allTracks,
    customTracks,
    likedTrackIds,
    playTrack,
    togglePlay,
    nextTrack,
    prevTrack,
    seek,
    setVolume,
    toggleMute,
    toggleShuffle,
    toggleLoop,
    toggleLikeTrack,
    uploadCustomFiles,
    deleteCustomTrack
  } = useMusic();

  const [selectedArtist, setSelectedArtist] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeDeckIndex, setActiveDeckIndex] = useState<number>(0);
  const [dragOffsetX, setDragOffsetX] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [showLyrics, setShowLyrics] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const swipeStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const wheelCooldownRef = useRef<number>(0);
  const suppressClickRef = useRef<boolean>(false);

  const accent = activeTheme?.accent || '#10b981';
  const bgPrimary = activeTheme?.bgPrimary || '#020810';
  const cardBg = activeTheme?.bgCard || '#0b1220';
  const border = activeTheme?.border || 'rgba(255, 255, 255, 0.08)';

  // Build album deck (includes virtual "My Uploads" album if user uploaded local files)
  const allAlbumsDeck: MusicAlbum[] = useMemo(() => {
    if (customTracks.length === 0) return POPULAR_ALBUMS;
    const uploadsAlbum: MusicAlbum = {
      id: 'album-my-uploads',
      title: 'My Uploaded MP3s',
      artist: 'My Uploads',
      year: new Date().getFullYear(),
      cover: customTracks[0]?.cover || './music/covers/mf_doom_madvillainy.jpg',
      genre: 'Personal Library',
      tracksCount: customTracks.length,
      description: 'Audio files loaded directly from your device.'
    };
    return [uploadsAlbum, ...POPULAR_ALBUMS];
  }, [customTracks]);

  // Filter albums by selected artist + search query (including matching track titles!)
  const deckAlbums = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allAlbumsDeck.filter((album) => {
      if (selectedArtist === 'My Uploads') {
        if (album.id !== 'album-my-uploads') return false;
      } else if (selectedArtist !== 'All') {
        if (!album.artist.toLowerCase().includes(selectedArtist.toLowerCase())) {
          return false;
        }
      }

      if (!q) return true;
      if (
        album.title.toLowerCase().includes(q) ||
        album.artist.toLowerCase().includes(q) ||
        album.genre.toLowerCase().includes(q)
      ) {
        return true;
      }
      return allTracks.some(
        (t) =>
          (t.albumId === album.id || t.album.toLowerCase() === album.title.toLowerCase()) &&
          t.title.toLowerCase().includes(q)
      );
    });
  }, [allAlbumsDeck, selectedArtist, searchQuery, allTracks]);

  // Keep activeDeckIndex clamped inside deckAlbums
  const safeIndex = deckAlbums.length > 0 ? Math.min(activeDeckIndex, deckAlbums.length - 1) : 0;
  const focusedAlbum = deckAlbums[safeIndex] || null;

  // Tracks belonging to the currently swiped album
  const focusedAlbumTracks: CustomTrack[] = useMemo(() => {
    if (!focusedAlbum) return [];
    if (focusedAlbum.id === 'album-my-uploads') return customTracks;

    const list = allTracks.filter(
      (t) =>
        !t.isCustom &&
        (t.albumId === focusedAlbum.id || t.album.toLowerCase() === focusedAlbum.title.toLowerCase())
    );
    return [...list].sort((a, b) => (a.trackNumber || 0) - (b.trackNumber || 0));
  }, [focusedAlbum, allTracks, customTracks]);

  // Artist pills list (clean minimal text tabs)
  const artistList = useMemo(() => {
    return [
      'All',
      ...(customTracks.length > 0 ? ['My Uploads'] : []),
      ...POPULAR_ARTISTS.filter((a) => a !== 'All')
    ];
  }, [customTracks]);

  // Snap to index smoothly
  const goToIndex = useCallback(
    (nextIdx: number) => {
      if (deckAlbums.length === 0) return;
      const clamped = Math.max(0, Math.min(deckAlbums.length - 1, nextIdx));
      setActiveDeckIndex(clamped);
    },
    [deckAlbums.length]
  );

  const stepAlbum = useCallback(
    (delta: number) => {
      if (deckAlbums.length === 0) return;
      const next = (safeIndex + delta + deckAlbums.length) % deckAlbums.length;
      setActiveDeckIndex(next);
    },
    [safeIndex, deckAlbums.length]
  );

  // Reset to first matching album when artist or search changes
  useEffect(() => {
    setActiveDeckIndex(0);
  }, [selectedArtist, searchQuery]);

  // Keyboard arrow swipe navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepAlbum(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepAlbum(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stepAlbum]);

  // Touch & pointer swipe handlers on big album cover stage
  const startSwipe = (clientX: number, clientY: number) => {
    swipeStartRef.current = { x: clientX, y: clientY, time: Date.now() };
    suppressClickRef.current = false;
    setIsDragging(true);
  };

  const moveSwipe = (clientX: number) => {
    if (!swipeStartRef.current) return;
    const dx = clientX - swipeStartRef.current.x;
    if (Math.abs(dx) > 10) {
      suppressClickRef.current = true;
    }
    const maxPull = 220;
    const damped = Math.max(-maxPull, Math.min(maxPull, dx));
    setDragOffsetX(damped);
  };

  const endSwipe = (clientX: number) => {
    if (!swipeStartRef.current) return;
    const dx = clientX - swipeStartRef.current.x;
    const elapsed = Math.max(1, Date.now() - swipeStartRef.current.time);
    const velocity = Math.abs(dx) / elapsed;

    if (dx < -45 || (dx < -20 && velocity > 0.35)) {
      stepAlbum(1);
    } else if (dx > 45 || (dx > 20 && velocity > 0.35)) {
      stepAlbum(-1);
    }

    swipeStartRef.current = null;
    setIsDragging(false);
    setDragOffsetX(0);
    setTimeout(() => {
      suppressClickRef.current = false;
    }, 60);
  };

  // Trackpad / horizontal mouse wheel support on cover stage
  const handleWheelSwipe = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 18) return;
    const now = Date.now();
    if (now - wheelCooldownRef.current < 260) return;
    wheelCooldownRef.current = now;
    stepAlbum(e.deltaX > 0 ? 1 : -1);
  };

  const handlePlayFocusedAlbum = () => {
    if (suppressClickRef.current || focusedAlbumTracks.length === 0) return;
    const isPlayingFocused = focusedAlbumTracks.some((t) => t.id === currentTrack.id);
    if (isPlayingFocused) {
      togglePlay();
    } else {
      playTrack(focusedAlbumTracks[0]);
    }
  };

  const handleJumpToPlayingAlbum = () => {
    const idx = deckAlbums.findIndex(
      (a) => a.id === currentTrack.albumId || a.title.toLowerCase() === currentTrack.album.toLowerCase()
    );
    if (idx !== -1) {
      goToIndex(idx);
    } else if (selectedArtist !== 'All' || searchQuery) {
      setSelectedArtist('All');
      setSearchQuery('');
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      uploadCustomFiles(files);
      setSelectedArtist('All');
      setSearchQuery('');
      setActiveDeckIndex(0);
    }
  };

  const formatTime = (secs: number) => {
    if (!Number.isFinite(secs) || secs < 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // Neighboring albums for clean 3-card swipeable cover stage
  const prevAlbum =
    deckAlbums.length > 1 ? deckAlbums[(safeIndex - 1 + deckAlbums.length) % deckAlbums.length] : null;
  const nextAlbum =
    deckAlbums.length > 1 ? deckAlbums[(safeIndex + 1) % deckAlbums.length] : null;

  const isFocusedPlaying =
    isPlaying && focusedAlbumTracks.some((t) => t.id === currentTrack.id);

  const uniqueArtistCount = POPULAR_ARTISTS.filter((a) => a !== 'All').length;

  return (
    <div
      className="flex-1 flex flex-col min-h-screen text-slate-100 px-4 py-5 md:px-8 md:py-7 pb-12"
      style={{ backgroundColor: bgPrimary }}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileInputChange}
        accept="audio/*,.mp3,.wav,.m4a,.ogg"
        multiple
        className="hidden"
      />

      <div className="max-w-6xl mx-auto w-full flex flex-col gap-6">
        {/* Clean Header Bar */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-baseline gap-3 flex-wrap">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              Music
            </h1>
            <span className="text-xs md:text-sm text-slate-400 tabular-nums">
              {uniqueArtistCount} artists · {POPULAR_ALBUMS.length} albums · {allTracks.length} tracks
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search artists, albums, tracks"
                className="w-full min-h-[44px] pl-10 pr-9 rounded-xl border text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                style={{ backgroundColor: cardBg, borderColor: border }}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center text-slate-400 hover:text-white cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="min-h-[44px] px-3.5 rounded-xl border text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/5 flex items-center gap-2 transition-colors cursor-pointer shrink-0"
              style={{ backgroundColor: cardBg, borderColor: border }}
              title="Upload MP3 files from your device"
            >
              <Upload className="w-4 h-4" style={{ color: accent }} />
              <span className="hidden sm:inline">Upload MP3</span>
            </button>
          </div>
        </header>

        {/* Clean Horizontal Artist Scroller */}
        <nav
          aria-label="Filter by artist"
          className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none border-b"
          style={{ borderColor: border }}
        >
          {artistList.map((artist) => {
            const active = selectedArtist === artist;
            return (
              <button
                key={artist}
                type="button"
                onClick={() => setSelectedArtist(artist)}
                className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                  active ? 'text-white' : 'text-slate-400 border-transparent hover:text-slate-200'
                }`}
                style={{
                  borderBottomColor: active ? accent : 'transparent',
                  color: active ? accent : undefined
                }}
              >
                {artist}
              </button>
            );
          })}
        </nav>

        {/* HERO: Big Swipeable Album Cover Stage */}
        {focusedAlbum ? (
          <section
            aria-label="Swipeable album covers"
            className="relative rounded-3xl border overflow-hidden select-none touch-pan-y"
            style={{ backgroundColor: cardBg, borderColor: border }}
            onWheel={handleWheelSwipe}
            onTouchStart={(e) => startSwipe(e.touches[0].clientX, e.touches[0].clientY)}
            onTouchMove={(e) => moveSwipe(e.touches[0].clientX)}
            onTouchEnd={(e) => endSwipe(e.changedTouches[0].clientX)}
            onPointerDown={(e) => {
              if (e.pointerType === 'mouse' && e.button === 0) {
                (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                startSwipe(e.clientX, e.clientY);
              }
            }}
            onPointerMove={(e) => {
              if (e.pointerType === 'mouse' && isDragging) {
                moveSwipe(e.clientX);
              }
            }}
            onPointerUp={(e) => {
              if (e.pointerType === 'mouse' && isDragging) {
                endSwipe(e.clientX);
              }
            }}
          >
            {/* Subtle Ambient Artwork Glow */}
            <div
              className="pointer-events-none absolute inset-0 opacity-20 blur-3xl scale-110 transition-opacity duration-500"
              style={{
                backgroundImage: `url("${resolveAssetUrl(focusedAlbum.cover)}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: `linear-gradient(180deg, rgba(2,8,16,0.28) 0%, ${cardBg} 94%)`
              }}
            />

            <div className="relative z-10 px-4 py-7 sm:px-8 sm:py-9 flex flex-col items-center gap-6">
              {/* Top Minimal Album Counter */}
              <div className="w-full flex items-center justify-between text-xs text-slate-400">
                <span>Swipe or drag covers</span>
                <span className="font-mono tabular-nums text-slate-300">
                  {safeIndex + 1} / {deckAlbums.length}
                </span>
              </div>

              {/* Coverflow Swipe Carousel */}
              <div className="relative w-full flex items-center justify-center gap-4 sm:gap-8 cursor-grab active:cursor-grabbing py-2">
                {/* Prev Arrow Button */}
                {deckAlbums.length > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      stepAlbum(-1);
                    }}
                    className="hidden sm:flex min-w-[44px] min-h-[44px] rounded-full items-center justify-center bg-black/50 hover:bg-black/75 border border-white/15 text-white transition-transform hover:scale-105 cursor-pointer z-20 shrink-0"
                    aria-label="Previous album"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                )}

                {/* Left Neighbor Cover */}
                {prevAlbum && deckAlbums.length > 2 && (
                  <button
                    type="button"
                    onClick={() => !suppressClickRef.current && stepAlbum(-1)}
                    className="hidden md:block w-44 h-44 lg:w-56 lg:h-56 rounded-2xl overflow-hidden shadow-xl border border-white/10 opacity-45 hover:opacity-75 scale-90 transition-all duration-300 shrink-0 cursor-pointer"
                    style={{
                      transform: `translateX(${dragOffsetX * 0.35}px) scale(0.92)`
                    }}
                    aria-label={`Swipe to ${prevAlbum.title}`}
                  >
                    <CoverImage
                      src={resolveAssetUrl(prevAlbum.cover)}
                      alt={prevAlbum.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                )}

                {/* BIG CENTER HERO ALBUM COVER */}
                <div
                  onClick={handlePlayFocusedAlbum}
                  className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-[340px] md:h-[340px] rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.7)] border border-white/15 shrink-0 group cursor-pointer"
                  style={{
                    transform: `translateX(${dragOffsetX}px) rotate(${dragOffsetX * 0.025}deg)`,
                    transition: isDragging ? 'none' : 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)'
                  }}
                >
                  <CoverImage
                    src={resolveAssetUrl(focusedAlbum.cover)}
                    alt={`${focusedAlbum.artist} - ${focusedAlbum.title}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />

                  {/* Subtle center play hover affordance */}
                  <div
                    className={`absolute inset-0 bg-black/30 flex items-center justify-center transition-opacity duration-200 ${
                      isFocusedPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    <span
                      className="w-16 h-16 rounded-full flex items-center justify-center text-black shadow-2xl"
                      style={{ backgroundColor: accent }}
                    >
                      {isFocusedPlaying ? (
                        <Pause className="w-7 h-7 fill-black" />
                      ) : (
                        <Play className="w-7 h-7 fill-black ml-0.5" />
                      )}
                    </span>
                  </div>
                </div>

                {/* Right Neighbor Cover */}
                {nextAlbum && (
                  <button
                    type="button"
                    onClick={() => !suppressClickRef.current && stepAlbum(1)}
                    className="hidden md:block w-44 h-44 lg:w-56 lg:h-56 rounded-2xl overflow-hidden shadow-xl border border-white/10 opacity-45 hover:opacity-75 scale-90 transition-all duration-300 shrink-0 cursor-pointer"
                    style={{
                      transform: `translateX(${dragOffsetX * 0.35}px) scale(0.92)`
                    }}
                    aria-label={`Swipe to ${nextAlbum.title}`}
                  >
                    <CoverImage
                      src={resolveAssetUrl(nextAlbum.cover)}
                      alt={nextAlbum.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                )}

                {/* Next Arrow Button */}
                {deckAlbums.length > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      stepAlbum(1);
                    }}
                    className="hidden sm:flex min-w-[44px] min-h-[44px] rounded-full items-center justify-center bg-black/50 hover:bg-black/75 border border-white/15 text-white transition-transform hover:scale-105 cursor-pointer z-20 shrink-0"
                    aria-label="Next album"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* Clean Album Metadata & Primary Action */}
              <div className="flex flex-col items-center text-center gap-2 max-w-xl">
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {focusedAlbum.title}
                </h2>
                <p className="text-sm font-medium text-slate-300">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedArtist(
                        focusedAlbum.artist === 'My Uploads' ? 'My Uploads' : focusedAlbum.artist
                      )
                    }
                    className="hover:underline cursor-pointer font-semibold"
                    style={{ color: accent }}
                  >
                    {focusedAlbum.artist}
                  </button>
                  {' · '}
                  <span className="text-slate-400">
                    {focusedAlbum.year} · {focusedAlbum.genre} · {focusedAlbumTracks.length} tracks
                  </span>
                </p>

                <div className="flex items-center justify-center gap-3 mt-2">
                  {deckAlbums.length > 1 && (
                    <button
                      type="button"
                      onClick={() => stepAlbum(-1)}
                      className="sm:hidden min-w-[44px] min-h-[44px] rounded-full border border-white/15 bg-black/40 flex items-center justify-center text-white cursor-pointer"
                      aria-label="Previous album"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handlePlayFocusedAlbum}
                    className="min-h-[44px] px-7 rounded-full font-semibold text-sm text-black flex items-center gap-2 shadow-lg hover:brightness-110 transition-all cursor-pointer"
                    style={{ backgroundColor: accent }}
                  >
                    {isFocusedPlaying ? (
                      <>
                        <Pause className="w-4 h-4 fill-black" />
                        <span>Pause Album</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-black" />
                        <span>Play Album</span>
                      </>
                    )}
                  </button>

                  {deckAlbums.length > 1 && (
                    <button
                      type="button"
                      onClick={() => stepAlbum(1)}
                      className="sm:hidden min-w-[44px] min-h-[44px] rounded-full border border-white/15 bg-black/40 flex items-center justify-center text-white cursor-pointer"
                      aria-label="Next album"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>
        ) : (
          <div
            className="rounded-3xl border p-12 text-center flex flex-col items-center gap-3"
            style={{ backgroundColor: cardBg, borderColor: border }}
          >
            <p className="text-base font-semibold text-white">No albums match "{searchQuery}"</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedArtist('All');
              }}
              className="min-h-[44px] px-5 rounded-full text-xs font-semibold text-black cursor-pointer"
              style={{ backgroundColor: accent }}
            >
              Show All Albums
            </button>
          </div>
        )}

        {/* Active Playback Controller + Focused Album Tracklist */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left / Top: Clean Now Playing Console */}
          <section
            aria-label="Audio playback controls"
            className="lg:col-span-5 rounded-2xl border p-5 flex flex-col gap-4 lg:sticky lg:top-6"
            style={{ backgroundColor: cardBg, borderColor: border }}
          >
            <div
              onClick={handleJumpToPlayingAlbum}
              className="flex items-center gap-3.5 cursor-pointer group"
              title="Jump cover stage to playing album"
            >
              <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-white/10 bg-slate-900">
                <CoverImage
                  src={resolveAssetUrl(currentTrack.cover)}
                  alt={currentTrack.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
                  Now Playing
                </p>
                <h3 className="text-base font-bold text-white truncate group-hover:underline">
                  {currentTrack.title}
                </h3>
                <p className="text-xs text-slate-400 truncate">
                  {currentTrack.artist} · {currentTrack.album}
                </p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleLikeTrack(currentTrack.id);
                }}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-400 hover:text-rose-400 cursor-pointer shrink-0"
                aria-label="Favorite current track"
              >
                <Heart
                  className={`w-5 h-5 ${
                    likedTrackIds.includes(currentTrack.id)
                      ? 'fill-rose-500 text-rose-500'
                      : ''
                  }`}
                />
              </button>
            </div>

            {audioError && (
              <div className="flex items-center justify-between gap-2 text-xs text-amber-300 bg-amber-500/10 border border-amber-500/25 rounded-xl px-3 py-2">
                <span className="truncate">{audioError}</span>
                <button
                  type="button"
                  onClick={() => playTrack(currentTrack)}
                  className="font-semibold underline shrink-0 cursor-pointer"
                >
                  Retry
                </button>
              </div>
            )}

            {/* Scrubber */}
            <div className="flex flex-col gap-1.5">
              <input
                type="range"
                min={0}
                max={duration || 180}
                step={0.5}
                value={currentTime}
                onChange={(e) => seek(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                style={{ accentColor: accent }}
                aria-label="Track progress"
              />
              <div className="flex justify-between text-[11px] font-mono tabular-nums text-slate-400">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Transport Buttons */}
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={toggleShuffle}
                className={`min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center cursor-pointer transition-colors ${
                  isShuffle ? 'bg-white/10' : 'text-slate-400 hover:text-white'
                }`}
                style={{ color: isShuffle ? accent : undefined }}
                title="Shuffle"
                aria-label="Shuffle"
              >
                <Shuffle className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevTrack}
                  className="min-w-[44px] min-h-[44px] rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white cursor-pointer"
                  aria-label="Previous track"
                >
                  <SkipBack className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={togglePlay}
                  className="w-12 h-12 rounded-full text-black flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer"
                  style={{ backgroundColor: accent }}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5 fill-black" />
                  ) : (
                    <Play className="w-5 h-5 fill-black ml-0.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={nextTrack}
                  className="min-w-[44px] min-h-[44px] rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white cursor-pointer"
                  aria-label="Next track"
                >
                  <SkipForward className="w-5 h-5" />
                </button>
              </div>

              <button
                type="button"
                onClick={toggleLoop}
                className={`min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center cursor-pointer transition-colors ${
                  isLoop ? 'bg-white/10' : 'text-slate-400 hover:text-white'
                }`}
                style={{ color: isLoop ? accent : undefined }}
                title="Repeat"
                aria-label="Repeat"
              >
                <Repeat className="w-4 h-4" />
              </button>
            </div>

            {/* Volume + Lyrics Row */}
            <div className="flex items-center justify-between gap-3 pt-2 border-t" style={{ borderColor: border }}>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-400 hover:text-white cursor-pointer"
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="w-24 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  style={{ accentColor: accent }}
                  aria-label="Volume"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowLyrics(true)}
                className="min-h-[40px] px-3.5 rounded-xl border border-white/10 hover:bg-white/5 text-xs font-semibold text-slate-200 flex items-center gap-1.5 cursor-pointer"
              >
                <Mic2 className="w-3.5 h-3.5" style={{ color: accent }} />
                <span>Lyrics</span>
              </button>
            </div>
          </section>

          {/* Right / Bottom: Tracklist for the Swiped Big Album */}
          {focusedAlbum && (
            <section
              aria-label="Album tracklist"
              className="lg:col-span-7 rounded-2xl border overflow-hidden"
              style={{ backgroundColor: cardBg, borderColor: border }}
            >
              <div
                className="px-5 py-4 border-b flex items-center justify-between gap-2"
                style={{ borderColor: border }}
              >
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-white truncate">
                    {focusedAlbum.title}
                  </h3>
                  <p className="text-xs text-slate-400 truncate">
                    {focusedAlbum.artist} · {focusedAlbumTracks.length} songs
                  </p>
                </div>
              </div>

              <div className="divide-y" style={{ borderColor: border }}>
                {focusedAlbumTracks.map((track, idx) => {
                  const isSelected = track.id === currentTrack.id;
                  const isLiked = likedTrackIds.includes(track.id);
                  const trackNum = track.trackNumber || idx + 1;

                  return (
                    <div
                      key={track.id}
                      onClick={() => playTrack(track)}
                      className={`px-4 sm:px-5 min-h-[54px] py-2.5 flex items-center justify-between gap-3 cursor-pointer transition-colors group ${
                        isSelected ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'
                      }`}
                      style={{ borderColor: border }}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className="w-6 text-right text-xs font-mono tabular-nums shrink-0"
                          style={{ color: isSelected ? accent : '#64748b' }}
                        >
                          {isSelected && isPlaying ? '▶' : trackNum}
                        </span>

                        <div className="min-w-0 flex flex-col">
                          <span
                            className="text-sm font-medium truncate"
                            style={{ color: isSelected ? accent : '#f8fafc' }}
                          >
                            {track.title}
                          </span>
                          <span className="text-xs text-slate-400 truncate">{track.artist}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs font-mono tabular-nums text-slate-500">
                          {track.duration}
                        </span>

                        {track.isCustom ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteCustomTrack(track.id);
                            }}
                            className="min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-500 hover:text-rose-400 cursor-pointer"
                            aria-label="Remove uploaded track"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleLikeTrack(track.id);
                            }}
                            className="min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-500 hover:text-rose-400 cursor-pointer"
                            aria-label={`Favorite ${track.title}`}
                          >
                            <Heart
                              className={`w-4 h-4 ${
                                isLiked ? 'fill-rose-500 text-rose-500' : ''
                              }`}
                            />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>

      {showLyrics && (
        <SyncedLyricsView onClose={() => setShowLyrics(false)} activeTheme={activeTheme} />
      )}
    </div>
  );
};
