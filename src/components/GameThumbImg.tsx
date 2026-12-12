import React, { useEffect, useState } from 'react';
import { resolveAssetUrl, getFallbackThumbnailUrl } from '../services/gamesStore';

const LOADED_IMAGE_CACHE = new Set<string>();

interface GameThumbImgProps {
  src?: string | null;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallback?: React.ReactNode;
  onStatusChange?: (status: { loaded: boolean; error: boolean }) => void;
}

export const GameThumbImg: React.FC<GameThumbImgProps> = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  fallback = null,
  onStatusChange
}) => {
  const resolved = src ? resolveAssetUrl(src) : '';
  const [activeSrc, setActiveSrc] = useState(resolved);
  const [triedFallback, setTriedFallback] = useState(false);
  const [failed, setFailed] = useState(!resolved);
  const [loaded, setLoaded] = useState(Boolean(resolved && LOADED_IMAGE_CACHE.has(resolved)));

  useEffect(() => {
    const next = src ? resolveAssetUrl(src) : '';
    setActiveSrc(next);
    setTriedFallback(false);
    setFailed(!next);
    const cached = Boolean(next && LOADED_IMAGE_CACHE.has(next));
    setLoaded(cached);
    onStatusChange?.({ loaded: cached, error: !next });
  }, [src]);

  if (failed || !activeSrc) {
    return <>{fallback}</>;
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onLoad={() => {
        LOADED_IMAGE_CACHE.add(activeSrc);
        setLoaded(true);
        setFailed(false);
        onStatusChange?.({ loaded: true, error: false });
      }}
      onError={() => {
        if (!triedFallback) {
          const nextFallback = getFallbackThumbnailUrl(activeSrc);
          if (nextFallback && nextFallback !== activeSrc) {
            setTriedFallback(true);
            setActiveSrc(nextFallback);
            setLoaded(LOADED_IMAGE_CACHE.has(nextFallback));
            return;
          }
        }
        setFailed(true);
        setLoaded(false);
        onStatusChange?.({ loaded: false, error: true });
      }}
      className={className}
      data-loaded={loaded ? 'true' : 'false'}
    />
  );
};
