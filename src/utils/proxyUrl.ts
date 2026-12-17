// Shared URL obfuscation and normalization helpers for Web Proxy & Game Cloud.
// Encoding target URLs keeps blocked domain names out of query strings on school iPads.

const OWP_KEY = 'op44w';

function utf8ToBytes(str: string): Uint8Array {
  if (typeof TextEncoder !== 'undefined') {
    return new TextEncoder().encode(str);
  }
  const utf8 = unescape(encodeURIComponent(str));
  const out = new Uint8Array(utf8.length);
  for (let i = 0; i < utf8.length; i++) {
    out[i] = utf8.charCodeAt(i);
  }
  return out;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(bytes)
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/g, '');
  }
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export function encodeProxyTarget(url: string): string {
  const bytes = utf8ToBytes(url);
  const out = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i++) {
    out[i] = bytes[i] ^ OWP_KEY.charCodeAt(i % OWP_KEY.length);
  }
  return 'v1_' + bytesToBase64Url(out);
}

export function isLikelyUrlInput(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || /\s/.test(trimmed)) return false;
  if (/^https?:\/\//i.test(trimmed)) return true;
  if (/^[a-z0-9-]+(\.[a-z0-9-]+)+([/:?#].*)?$/i.test(trimmed)) return true;
  return false;
}

export function isStaticHostEnv(): boolean {
  if (typeof window === 'undefined') return false;
  const host = (window.location?.hostname || '').toLowerCase();
  const proto = window.location?.protocol || '';
  return proto === 'file:' || host.endsWith('github.io');
}

export function normalizeInputToTargetUrl(
  raw: string,
  sid: string,
  originPrefix = ''
): { iframeSrc: string; displayUrl: string; isSearch: boolean; query?: string } {
  const trimmed = raw.trim();
  const base = originPrefix.replace(/\/+$/, '');
  if (!trimmed) {
    return {
      iframeSrc: `${base}/api/webproxy/search?q=&s=${encodeURIComponent(sid)}`,
      displayUrl: '',
      isSearch: true,
      query: ''
    };
  }

  if (isLikelyUrlInput(trimmed)) {
    const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    return {
      iframeSrc: `${base}/api/webproxy?s=${encodeURIComponent(sid)}&t=${encodeURIComponent(encodeProxyTarget(normalized))}`,
      displayUrl: normalized,
      isSearch: false
    };
  }

  return {
    iframeSrc: `${base}/api/webproxy/search?q=${encodeURIComponent(trimmed)}&s=${encodeURIComponent(sid)}`,
    displayUrl: `search://${trimmed}`,
    isSearch: true,
    query: trimmed
  };
}

export const CLOUD_PROXY_ORIGIN = 'https://ais-pre-7ylqt33cxq7bzpzpildi3y-58002627990.us-east1.run.app';

export function buildProxyFrameUrl(targetUrl: string, sid: string, originPrefix = ''): string {
  const base = originPrefix.replace(/\/+$/, '');
  return `${base}/api/webproxy?s=${encodeURIComponent(sid)}&t=${encodeURIComponent(encodeProxyTarget(targetUrl))}`;
}

export function buildUnblockedWebUrl(targetUrl: string, sid = 'webgames'): string {
  const originPrefix = isStaticHostEnv() ? CLOUD_PROXY_ORIGIN : '';
  return buildProxyFrameUrl(targetUrl, sid, originPrefix);
}

export function resolveKrillionApiUrl(endpointPath: string): string {
  const clean = endpointPath.startsWith('/') ? endpointPath : `/${endpointPath}`;
  if (isStaticHostEnv()) {
    return `${CLOUD_PROXY_ORIGIN}${clean}`;
  }
  return clean;
}

