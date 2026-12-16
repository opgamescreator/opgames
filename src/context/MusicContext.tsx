import React, { createContext, useContext, useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { REAL_MUSIC_CATALOG, MusicTrack } from '../data/musicData';
import { resolveAssetUrl } from '../utils/assetUrl';

export interface CustomTrack extends MusicTrack {
  isCustom?: boolean;
}

export type ActiveStreamSource = 'local' | 'proxy' | 'direct';

interface MusicContextType {
  currentTrack: CustomTrack;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  isShuffle: boolean;
  isLoop: boolean;
  audioError: string | null;
  activeStreamSource: ActiveStreamSource;
  allTracks: CustomTrack[];
  customTracks: CustomTrack[];
  likedTrackIds: string[];
  currentTrackIndex: number;
  isMiniPlayerOpen: boolean;
  isMiniPlayerCollapsed: boolean;
  setIsMiniPlayerOpen: (open: boolean) => void;
  setIsMiniPlayerCollapsed: (collapsed: boolean) => void;
  playTrack: (track: CustomTrack) => Promise<void>;
  togglePlay: () => Promise<void>;
  nextTrack: () => void;
  prevTrack: () => void;
  seek: (secs: number) => void;
  setVolume: (vol: number) => void;
  toggleMute: () => void;
  toggleShuffle: () => void;
  toggleLoop: () => void;
  toggleLikeTrack: (id: string) => void;
  uploadCustomFiles: (files: FileList | File[]) => void;
  deleteCustomTrack: (id: string) => void;
  setCurrentTrackIndex: (index: number) => void;
}

const MusicContext = createContext<MusicContextType | null>(null);

const CUSTOM_MUSIC_KEY = 'owen_custom_music_list';
const LIKED_MUSIC_KEY = 'owen_liked_music';
const MUSIC_VOL_KEY = 'owen_music_volume';
const CLOUD_MUSIC_ORIGIN = 'https://ais-pre-7ylqt33cxq7bzpzpildi3y-58002627990.us-east1.run.app';

function isStaticHosting(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location?.hostname || '';
  return (
    host.endsWith('github.io') ||
    host.endsWith('pages.dev') ||
    host.endsWith('netlify.app') ||
    host.endsWith('vercel.app') ||
    window.location?.protocol === 'file:'
  );
}

export const MusicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrackIdRef = useRef<string | null>(null);
  const activeTrackRef = useRef<CustomTrack | null>(null);
  const playAttemptRef = useRef<number>(0);
  const waterfallAttemptRef = useRef<number | null>(null);
  const nextTrackRef = useRef<() => void>(() => {});
  const prevTrackRef = useRef<() => void>(() => {});
  const isPlayingRef = useRef<boolean>(false);

  // Clear any legacy 30s preview caches from localStorage
  useEffect(() => {
    try {
      localStorage.removeItem('owen_music_stream_mode_v2');
      localStorage.removeItem('owen_music_stream_mode_v3');
      localStorage.removeItem('owen_apple_cdn_cache_v1');
      localStorage.removeItem('owen_apple_cdn_cache_v2');
    } catch {}
  }, []);

  const [activeStreamSource, setActiveStreamSource] = useState<ActiveStreamSource>('local');

  // Custom uploaded tracks
  const [customTracks, setCustomTracks] = useState<CustomTrack[]>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_MUSIC_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed)
        ? parsed.filter(t => t && typeof t.audioSrc === 'string' && t.audioSrc.trim().length > 0)
        : [];
    } catch {
      return [];
    }
  });

  // Liked tracks
  const [likedTrackIds, setLikedTrackIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(LIKED_MUSIC_KEY);
      return saved
        ? JSON.parse(saved)
        : ['track-tyler-see-you-again', 'track-alex-g-mary', 'track-kanye-stronger', 'track-kendrick-not-like-us'];
    } catch {
      return ['track-tyler-see-you-again', 'track-alex-g-mary', 'track-kanye-stronger'];
    }
  });

  const allTracks: CustomTrack[] = useMemo(() => {
    return [...customTracks, ...REAL_MUSIC_CATALOG];
  }, [customTracks]);

  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const currentTrack: CustomTrack = allTracks[currentTrackIndex] || REAL_MUSIC_CATALOG[0];

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  isPlayingRef.current = isPlaying;
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [volume, setVolumeState] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(MUSIC_VOL_KEY);
      return saved !== null ? Number(saved) : 0.85;
    } catch {
      return 0.85;
    }
  });
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(180);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [isLoop, setIsLoop] = useState<boolean>(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  const [isMiniPlayerOpen, setIsMiniPlayerOpen] = useState<boolean>(true);
  const [isMiniPlayerCollapsed, setIsMiniPlayerCollapsed] = useState<boolean>(false);

  const setVolume = useCallback((val: number) => {
    const clamped = Math.max(0, Math.min(1, val));
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
      audioRef.current.muted = clamped === 0;
      setIsMuted(clamped === 0);
    }
    try {
      localStorage.setItem(MUSIC_VOL_KEY, String(clamped));
    } catch {}
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted(prev => {
      const next = !prev;
      if (audioRef.current) {
        audioRef.current.muted = next;
      }
      return next;
    });
  }, []);

  const toggleShuffle = useCallback(() => {
    setIsShuffle(prev => !prev);
  }, []);

  const toggleLoop = useCallback(() => {
    setIsLoop(prev => !prev);
  }, []);

  const updateMediaSession = useCallback((track: CustomTrack) => {
    if (typeof window === 'undefined' || !('mediaSession' in navigator)) return;
    try {
      const coverUrl = resolveAssetUrl(track.cover);
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: track.artist,
        album: track.album,
        artwork: [{ src: coverUrl, sizes: '512x512', type: 'image/jpeg' }]
      });

      navigator.mediaSession.setActionHandler('play', () => {
        if (audioRef.current) {
          audioRef.current.play().catch(() => {});
          setIsPlaying(true);
        }
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        if (audioRef.current) {
          audioRef.current.pause();
          setIsPlaying(false);
        }
      });
      navigator.mediaSession.setActionHandler('previoustrack', () => {
        prevTrackRef.current();
      });
      navigator.mediaSession.setActionHandler('nexttrack', () => {
        nextTrackRef.current();
      });
      navigator.mediaSession.setActionHandler('seekto', details => {
        if (details.seekTime !== undefined && audioRef.current) {
          audioRef.current.currentTime = details.seekTime;
          setCurrentTime(details.seekTime);
        }
      });
    } catch {}
  }, []);

  const getImmediatePlayUrl = useCallback(
    (target: CustomTrack): { url: string; source: ActiveStreamSource } | null => {
      const src = target.audioSrc;
      if (!src) return null;
      if (src.startsWith('blob:') || src.startsWith('data:')) {
        return { url: src, source: 'local' };
      }
      return { url: resolveAssetUrl(src), source: 'local' };
    },
    []
  );

  const getAlternateLocalApiUrl = useCallback((target: CustomTrack): string | null => {
    const src = target.audioSrc || '';
    if (!src || src.startsWith('blob:') || src.startsWith('data:') || src.startsWith('http')) {
      return null;
    }
    const cleanFilename = src.split('/').pop()?.split('?')[0] || '';
    if (!cleanFilename) return null;
    if (isStaticHosting()) {
      return `${CLOUD_MUSIC_ORIGIN}/music/tracks/${encodeURIComponent(cleanFilename)}`;
    }
    return `/api/music/tracks/${encodeURIComponent(cleanFilename)}`;
  }, []);

  const attemptAudioUrl = useCallback(
    async (
      url: string,
      source: ActiveStreamSource,
      target: CustomTrack,
      attemptId: number
    ): Promise<'ok' | 'gesture' | 'failed'> => {
      const audio = audioRef.current;
      if (!audio || playAttemptRef.current !== attemptId) return 'failed';

      try {
        const targetHref = new URL(url, window.location.href).href;
        if (audio.src !== targetHref) {
          audio.src = targetHref;
        }
        audio.muted = isMuted;
        audio.volume = volume;
        setActiveStreamSource(source);
        currentTrackIdRef.current = target.id;
        await audio.play();
        if (playAttemptRef.current !== attemptId) return 'failed';
        setIsPlaying(true);
        setAudioError(null);
        updateMediaSession(target);
        return 'ok';
      } catch (err: any) {
        if (playAttemptRef.current !== attemptId) return 'failed';
        if (err && err.name === 'NotAllowedError') {
          setIsPlaying(false);
          return 'gesture';
        }
        return 'failed';
      }
    },
    [isMuted, volume, updateMediaSession]
  );

  const playTrack = useCallback(
    async (target: CustomTrack) => {
      if (!audioRef.current || !target || !target.audioSrc) return;
      const attemptId = ++playAttemptRef.current;
      waterfallAttemptRef.current = attemptId;
      setAudioError(null);
      activeTrackRef.current = target;

      try {
        const foundIdx = allTracks.findIndex(t => t.id === target.id);
        if (foundIdx !== -1) {
          setCurrentTrackIndex(foundIdx);
        }

        const immediate = getImmediatePlayUrl(target);
        if (immediate) {
          const result = await attemptAudioUrl(immediate.url, immediate.source, target, attemptId);
          if (playAttemptRef.current !== attemptId) return;
          if (result === 'ok') return;
          if (result === 'gesture') {
            setAudioError(`Tap Play to start "${target.title}" on your device.`);
            return;
          }
        }

        const altApiUrl = getAlternateLocalApiUrl(target);
        if (altApiUrl && immediate?.url !== altApiUrl) {
          const retryRes = await attemptAudioUrl(altApiUrl, 'local', target, attemptId);
          if (playAttemptRef.current !== attemptId) return;
          if (retryRes === 'ok') return;
          if (retryRes === 'gesture') {
            setAudioError(`Tap Play to start "${target.title}".`);
            return;
          }
        }

        setIsPlaying(false);
        setAudioError(`Could not play "${target.title}". Tap Play / Retry to try again.`);
      } finally {
        if (waterfallAttemptRef.current === attemptId) {
          waterfallAttemptRef.current = null;
        }
      }
    },
    [allTracks, getImmediatePlayUrl, getAlternateLocalApiUrl, attemptAudioUrl]
  );

  const togglePlay = useCallback(async () => {
    if (!audioRef.current || !currentTrack) return;
    setAudioError(null);
    const audio = audioRef.current;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    if (
      audio.src &&
      audio.src !== 'about:blank' &&
      !audio.error &&
      currentTrackIdRef.current === currentTrack.id
    ) {
      try {
        audio.muted = isMuted;
        audio.volume = volume;
        await audio.play();
        setIsPlaying(true);
        setAudioError(null);
        updateMediaSession(currentTrack);
        return;
      } catch (resumeErr: any) {
        if (resumeErr && resumeErr.name === 'NotAllowedError') {
          setIsPlaying(false);
          setAudioError('Tap Play once more to unlock iPad audio.');
          return;
        }
      }
    }

    await playTrack(currentTrack);
  }, [currentTrack, isPlaying, isMuted, volume, playTrack, updateMediaSession]);

  const nextTrack = useCallback(() => {
    if (allTracks.length <= 1) return;
    setAudioError(null);
    let nextIndex: number;
    if (isShuffle) {
      nextIndex = Math.floor(Math.random() * allTracks.length);
      if (nextIndex === currentTrackIndex && allTracks.length > 1) {
        nextIndex = (nextIndex + 1) % allTracks.length;
      }
    } else {
      nextIndex = (currentTrackIndex + 1) % allTracks.length;
    }
    setCurrentTrackIndex(nextIndex);
    const target = allTracks[nextIndex];
    if (target) {
      playTrack(target);
    }
  }, [allTracks, currentTrackIndex, isShuffle, playTrack]);

  const prevTrack = useCallback(() => {
    if (allTracks.length <= 1) return;
    setAudioError(null);
    const prevIndex = (currentTrackIndex - 1 + allTracks.length) % allTracks.length;
    setCurrentTrackIndex(prevIndex);
    const target = allTracks[prevIndex];
    if (target) {
      playTrack(target);
    }
  }, [allTracks, currentTrackIndex, playTrack]);

  nextTrackRef.current = nextTrack;
  prevTrackRef.current = prevTrack;

  const seek = useCallback((secs: number) => {
    setCurrentTime(secs);
    if (audioRef.current) {
      audioRef.current.currentTime = secs;
    }
  }, []);

  const toggleLikeTrack = useCallback((id: string) => {
    setLikedTrackIds(prev => {
      const next = prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id];
      try {
        localStorage.setItem(LIKED_MUSIC_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const uploadCustomFiles = useCallback(
    (files: FileList | File[]) => {
      if (!files || files.length === 0) return;

      const newTracks: CustomTrack[] = [];
      const filesArray = Array.from(files);

      for (let i = 0; i < filesArray.length; i++) {
        const file = filesArray[i];
        const blobUrl = URL.createObjectURL(file);
        const cleanName = file.name.replace(/\.[^/.]+$/, '');
        const parts = cleanName.split(' - ');
        const artist = parts.length > 1 ? parts[0].trim() : 'Downloaded Audio';
        const title = parts.length > 1 ? parts.slice(1).join(' - ').trim() : cleanName;

        const newTrack: CustomTrack = {
          id: 'custom-' + Date.now() + '-' + i,
          title,
          artist,
          album: 'My MP3 Uploads',
          year: new Date().getFullYear(),
          duration: '3:30',
          durationSec: 210,
          cover: './music/covers/tyler_flower_boy.jpg',
          genre: 'User MP3',
          audioSrc: blobUrl,
          isCustom: true,
          hasLocalAudio: true
        };
        newTracks.push(newTrack);
      }

      setCustomTracks(prev => {
        const next = [...newTracks, ...prev];
        try {
          const serialized = next.map(t => ({
            ...t,
            audioSrc: t.audioSrc.startsWith('blob:') ? '' : t.audioSrc
          }));
          localStorage.setItem(CUSTOM_MUSIC_KEY, JSON.stringify(serialized.slice(0, 10)));
        } catch {}
        return next;
      });

      if (newTracks.length > 0) {
        setCurrentTrackIndex(0);
        playTrack(newTracks[0]);
      }
    },
    [playTrack]
  );

  const deleteCustomTrack = useCallback((id: string) => {
    setCustomTracks(prev => prev.filter(t => t.id !== id));
  }, []);

  // Initialize initial audio src on mount so tapping Play immediately resumes synchronously
  useEffect(() => {
    if (!audioRef.current || !currentTrack) return;
    const audio = audioRef.current;
    if (!audio.src || audio.src === 'about:blank' || audio.src === window.location.href) {
      const pref = getImmediatePlayUrl(currentTrack);
      if (pref?.url) {
        audio.src = new URL(pref.url, window.location.href).href;
        setActiveStreamSource(pref.source);
        currentTrackIdRef.current = currentTrack.id;
      }
    }
  }, [currentTrack, getImmediatePlayUrl]);

  return (
    <MusicContext.Provider
      value={{
        currentTrack,
        isPlaying,
        isMuted,
        volume,
        currentTime,
        duration,
        isShuffle,
        isLoop,
        audioError,
        activeStreamSource,
        allTracks,
        customTracks,
        likedTrackIds,
        currentTrackIndex,
        isMiniPlayerOpen,
        isMiniPlayerCollapsed,
        setIsMiniPlayerOpen,
        setIsMiniPlayerCollapsed,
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
        deleteCustomTrack,
        setCurrentTrackIndex
      }}
    >
      <audio
        ref={audioRef}
        playsInline
        loop={isLoop}
        preload="metadata"
        onTimeUpdate={() => {
          if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
            setDuration(audioRef.current.duration || currentTrack.durationSec || 180);
          }
        }}
        onEnded={nextTrack}
        onError={async () => {
          const audio = audioRef.current;
          if (!audio || !audio.src || audio.src === 'about:blank' || audio.src === window.location.href) {
            return;
          }
          if (audio.error && audio.error.code === 1) {
            return;
          }
          if (waterfallAttemptRef.current !== null) {
            return;
          }

          const activeTrack = activeTrackRef.current || currentTrack;
          if (!activeTrack) return;

          const attemptId = playAttemptRef.current;
          const altApiUrl = getAlternateLocalApiUrl(activeTrack);
          if (
            altApiUrl &&
            !audio.src.includes('/api/music/tracks/') &&
            !audio.src.includes(CLOUD_MUSIC_ORIGIN)
          ) {
            const retryRes = await attemptAudioUrl(altApiUrl, 'local', activeTrack, attemptId);
            if (playAttemptRef.current !== attemptId) return;
            if (retryRes === 'ok') return;
          }

          setIsPlaying(false);
          setAudioError(`Could not play "${activeTrack.title}". Tap Play to retry.`);
        }}
        onPlay={() => {
          setIsPlaying(true);
          setAudioError(null);
          updateMediaSession(activeTrackRef.current || currentTrack);
        }}
        onPause={() => setIsPlaying(false)}
      />

      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return context;
};
