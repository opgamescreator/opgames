import { ThemeConfig } from '../../services/themeStore';

export interface EngineProps {
  gameId: string;
  activeTheme?: ThemeConfig;
}

export function getThemeTokens(activeTheme?: ThemeConfig) {
  return {
    accent: activeTheme?.accent || '#10b981',
    accentText: activeTheme?.accentText || '#031b12',
    cardBg: activeTheme?.bgCard || '#0b1424',
    headerBg: activeTheme?.bgHeader || '#070e1b',
    surfaceBg: activeTheme?.bgPrimary || '#050b16',
    border: activeTheme?.border || 'rgba(255, 255, 255, 0.1)'
  };
}

export function resolveStaticBankUrl(relPath: string): string {
  const clean = relPath.replace(/^\/+/, '');
  if (typeof window !== 'undefined') {
    try {
      return new URL(`./${clean}`, window.location.href).href;
    } catch {}
  }
  return `./${clean}`;
}

export async function loadStaticBank<T>(relPath: string): Promise<T> {
  const candidates = [
    resolveStaticBankUrl(relPath),
    `./${relPath.replace(/^\/+/, '')}`,
    `/${relPath.replace(/^\/+/, '')}`
  ];
  let lastErr: unknown;
  for (const url of candidates) {
    try {
      const res = await fetch(url);
      if (res.ok) {
        return (await res.json()) as T;
      }
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr || new Error(`Could not load ${relPath}`);
}

export function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function dailySeedIndex(length: number, salt = 0): number {
  if (length <= 0) return 0;
  const iso = getTodayIso();
  let hash = 2166136261 ^ salt;
  for (let i = 0; i < iso.length; i++) {
    hash ^= iso.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) % length;
}

export function formatLengthMeters(meters: number): string {
  if (!Number.isFinite(meters) || meters <= 0) return '0 m';
  if (meters >= 1e9) return `${(meters / 1e9).toFixed(2).replace(/\.00$/, '')} billion m`;
  if (meters >= 1e6) return `${(meters / 1000).toLocaleString(undefined, { maximumFractionDigits: 0 })} km`;
  if (meters >= 1000) return `${(meters / 1000).toLocaleString(undefined, { maximumFractionDigits: 2 })} km`;
  if (meters >= 1) return `${meters.toLocaleString(undefined, { maximumFractionDigits: 2 })} m`;
  if (meters >= 0.01) return `${(meters * 100).toFixed(1).replace(/\.0$/, '')} cm`;
  return `${(meters * 1000).toFixed(1).replace(/\.0$/, '')} mm`;
}

export function formatNumberCompact(num: number): string {
  if (!Number.isFinite(num)) return '0';
  const abs = Math.abs(num);
  if (abs >= 1e12) return `${(num / 1e12).toFixed(2).replace(/\.?0+$/, '')}T`;
  if (abs >= 1e9) return `${(num / 1e9).toFixed(2).replace(/\.?0+$/, '')}B`;
  if (abs >= 1e6) return `${(num / 1e6).toFixed(2).replace(/\.?0+$/, '')}M`;
  if (abs >= 1e4) return Math.round(num).toLocaleString();
  if (abs >= 1) return num.toLocaleString(undefined, { maximumFractionDigits: 2 });
  return num.toPrecision(3);
}

export function parseFlexibleNumber(raw: string): number | null {
  const cleaned = raw.trim().toLowerCase().replace(/[,$\s_]/g, '');
  if (!cleaned) return null;
  const suffixMatch = cleaned.match(/^([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(k|m|b|t|thousand|million|billion|trillion)?$/i);
  if (!suffixMatch) return null;
  const base = Number(suffixMatch[1]);
  if (!Number.isFinite(base)) return null;
  const unit = (suffixMatch[2] || '').toLowerCase();
  const mult =
    unit === 'k' || unit === 'thousand'
      ? 1e3
      : unit === 'm' || unit === 'million'
      ? 1e6
      : unit === 'b' || unit === 'billion'
      ? 1e9
      : unit === 't' || unit === 'trillion'
      ? 1e12
      : 1;
  return base * mult;
}

export function normalizeGuessText(raw: string): string {
  return raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

export function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
}

export function compassBearingArrow(lat1: number, lon1: number, lat2: number, lon2: number): string {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const toDeg = (rad: number) => (rad * 180) / Math.PI;
  const y = Math.sin(toRad(lon2 - lon1)) * Math.cos(toRad(lat2));
  const x =
    Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) -
    Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(toRad(lon2 - lon1));
  const deg = (toDeg(Math.atan2(y, x)) + 360) % 360;
  const arrows = ['⬆️', '↗️', '➡️', '↘️', '⬇️', '↙️', '⬅️', '↖️'];
  return arrows[Math.round(deg / 45) % 8];
}
