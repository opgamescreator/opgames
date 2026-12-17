import type express from 'express';
import dns from 'node:dns/promises';
import net from 'node:net';
import { Readable } from 'node:stream';
import zlib from 'node:zlib';

const OWP_KEY = 'op44w';
const MAX_REDIRECTS = 6;
const DOC_TIMEOUT_MS = 18_000;
const SUBRESOURCE_TIMEOUT_MS = 25_000;
const LARGE_ASSET_TIMEOUT_MS = 180_000;
const TRACKER_BLOCKED_HOSTS = new Set([
  'www.googletagmanager.com',
  'googletagmanager.com',
  'www.google-analytics.com',
  'google-analytics.com',
  'doubleclick.net',
  'pagead2.googlesyndication.com',
  'googlesyndication.com',
  'adservice.google.com',
  'connect.facebook.net',
  'www.clarity.ms',
  'clarity.ms',
  'static.hotjar.com',
  'script.hotjar.com',
  'static.ads-twitter.com'
]);
const TRANSPARENT_GIF = Buffer.from(
  'R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
  'base64'
);

function getRequestTimeoutMs(
  targetUrl: string,
  reqHeaders: express.Request['headers'],
  isLikelyDocumentNav: boolean
): number {
  const cleanPath = targetUrl.split('?')[0].toLowerCase();
  if (
    Boolean(reqHeaders.range) ||
    cleanPath.includes('/play/') ||
    cleanPath.includes('/players/') ||
    /\.(wasm|data(?:\.\d+)?|bin|pak|zip|rar|7z|iso|rom|swf|mp4|webm|m4a|mp3|ogg|br|unityweb|img|dir|txd|dff|col|ifp|raw|sdt|wav|dat|part[a-z0-9]+)$/i.test(cleanPath)
  ) {
    return LARGE_ASSET_TIMEOUT_MS;
  }
  return isLikelyDocumentNav ? DOC_TIMEOUT_MS : SUBRESOURCE_TIMEOUT_MS;
}

function isTrackerHost(rawUrl: string): boolean {
  try {
    const host = new URL(rawUrl).hostname.toLowerCase();
    for (const blocked of TRACKER_BLOCKED_HOSTS) {
      if (host === blocked || host.endsWith('.' + blocked)) return true;
    }
  } catch {}
  return false;
}

interface CookieEntry {
  name: string;
  value: string;
  domain: string;
  path: string;
  expiresAt?: number;
}

// Per-proxy-session cookie jar (prevents third-party cookies from leaking into opgames44
// and works on iPad Safari even when ITP blocks third-party cookies)
const sessionCookieJars = new Map<string, CookieEntry[]>();

function getSessionJar(sid: string): CookieEntry[] {
  const cleanSid = (sid || 'default').slice(0, 32);
  let jar = sessionCookieJars.get(cleanSid);
  if (!jar) {
    if (sessionCookieJars.size > 400) {
      const oldest = sessionCookieJars.keys().next().value;
      if (oldest) sessionCookieJars.delete(oldest);
    }
    jar = [];
    sessionCookieJars.set(cleanSid, jar);
  }
  return jar;
}

function storeResponseCookies(sid: string, targetUrl: URL, headers: Headers) {
  const setCookieList: string[] =
    typeof (headers as any).getSetCookie === 'function'
      ? (headers as any).getSetCookie()
      : headers.get('set-cookie')
      ? [headers.get('set-cookie')!]
      : [];

  if (!setCookieList.length) return;
  const jar = getSessionJar(sid);
  const now = Date.now();

  for (const raw of setCookieList) {
    const parts = raw.split(';').map(p => p.trim()).filter(Boolean);
    if (!parts.length) continue;
    const eqIdx = parts[0].indexOf('=');
    if (eqIdx <= 0) continue;
    const name = parts[0].slice(0, eqIdx).trim();
    const value = parts[0].slice(eqIdx + 1).trim();
    let domain = targetUrl.hostname.toLowerCase();
    let cookiePath = '/';
    let expiresAt: number | undefined;

    for (let i = 1; i < parts.length; i++) {
      const attr = parts[i];
      const aEq = attr.indexOf('=');
      const key = (aEq > 0 ? attr.slice(0, aEq) : attr).trim().toLowerCase();
      const val = aEq > 0 ? attr.slice(aEq + 1).trim() : '';
      if (key === 'domain' && val) {
        domain = val.replace(/^\./, '').toLowerCase();
      } else if (key === 'path' && val) {
        cookiePath = val;
      } else if (key === 'max-age' && val) {
        const secs = Number(val);
        if (Number.isFinite(secs)) expiresAt = now + secs * 1000;
      } else if (key === 'expires' && val && expiresAt === undefined) {
        const ts = Date.parse(val);
        if (!Number.isNaN(ts)) expiresAt = ts;
      }
    }

    // Only keep cookie if domain matches targetUrl.hostname
    const host = targetUrl.hostname.toLowerCase();
    if (host !== domain && !host.endsWith('.' + domain)) continue;

    const existingIdx = jar.findIndex(
      c => c.name === name && c.domain === domain && c.path === cookiePath
    );
    if (expiresAt !== undefined && expiresAt <= now) {
      if (existingIdx >= 0) jar.splice(existingIdx, 1);
      continue;
    }

    const entry: CookieEntry = { name, value, domain, path: cookiePath, expiresAt };
    if (existingIdx >= 0) jar[existingIdx] = entry;
    else {
      if (jar.length >= 120) jar.shift();
      jar.push(entry);
    }
  }
}

function getRequestCookieHeader(sid: string, targetUrl: URL): string {
  const jar = getSessionJar(sid);
  const now = Date.now();
  const host = targetUrl.hostname.toLowerCase();
  const pathname = targetUrl.pathname || '/';

  const valid = jar.filter(c => {
    if (c.expiresAt !== undefined && c.expiresAt <= now) return false;
    const domainMatch = host === c.domain || host.endsWith('.' + c.domain);
    const pathMatch = pathname.startsWith(c.path);
    return domainMatch && pathMatch;
  });

  return valid.map(c => `${c.name}=${c.value}`).join('; ');
}

export function encodeProxyTarget(url: string): string {
  const buf = Buffer.from(url, 'utf8');
  const out = Buffer.allocUnsafe(buf.length);
  for (let i = 0; i < buf.length; i++) {
    out[i] = buf[i] ^ OWP_KEY.charCodeAt(i % OWP_KEY.length);
  }
  return (
    'v1_' +
    out
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/g, '')
  );
}

export function decodeProxyTarget(token: string): string | null {
  const raw = String(token || '').trim();
  if (!raw) return null;
  if (raw.startsWith('http://') || raw.startsWith('https://')) {
    return raw;
  }
  if (!raw.startsWith('v1_')) {
    try {
      const b64 = raw.replace(/-/g, '+').replace(/_/g, '/');
      const decoded = Buffer.from(b64, 'base64').toString('utf8');
      if (decoded.startsWith('http://') || decoded.startsWith('https://')) {
        return decoded;
      }
    } catch {}
    return null;
  }

  try {
    const b64 = raw.slice(3).replace(/-/g, '+').replace(/_/g, '/');
    const pad = b64.length % 4 === 0 ? '' : '='.repeat(4 - (b64.length % 4));
    const enc = Buffer.from(b64 + pad, 'base64');
    const out = Buffer.allocUnsafe(enc.length);
    for (let i = 0; i < enc.length; i++) {
      out[i] = enc[i] ^ OWP_KEY.charCodeAt(i % OWP_KEY.length);
    }
    const decoded = out.toString('utf8');
    if (decoded.startsWith('http://') || decoded.startsWith('https://')) {
      return decoded;
    }
  } catch {}
  return null;
}

function isBlockedIpv4(ip: string): boolean {
  const parts = ip.split('.').map(n => Number(n));
  if (parts.length !== 4 || parts.some(n => Number.isNaN(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0) return true; // 0.0.0.0/8
  if (a === 10) return true; // 10.0.0.0/8
  if (a === 127) return true; // 127.0.0.0/8 loopback
  if (a === 169 && b === 254) return true; // 169.254.0.0/16 link-local & cloud metadata
  if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
  if (a === 192 && b === 168) return true; // 192.168.0.0/16
  if (a === 100 && b >= 64 && b <= 127) return true; // 100.64.0.0/10 CGNAT
  if (a >= 224) return true; // multicast / reserved
  return false;
}

function isBlockedIp(ip: string): boolean {
  const clean = ip.replace(/^\[|\]$/g, '').split('%')[0].toLowerCase();
  const ipType = net.isIP(clean);
  if (ipType === 4) return isBlockedIpv4(clean);
  if (ipType === 6) {
    if (clean === '::' || clean === '::1') return true;
    if (clean.startsWith('::ffff:')) {
      const mapped = clean.slice(7);
      if (net.isIP(mapped) === 4) return isBlockedIpv4(mapped);
    }
    if (/^f[cd]/i.test(clean)) return true; // fc00::/7 ULA
    if (/^fe[89ab]/i.test(clean)) return true; // fe80::/10 link-local
    return false;
  }
  return true;
}

async function assertSafeTargetUrl(rawUrl: string): Promise<URL> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error('Invalid URL');
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Unsupported URL scheme');
  }

  const host = parsed.hostname.toLowerCase();
  if (
    !host ||
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host.endsWith('.arpa') ||
    host.endsWith('.lan') ||
    host.endsWith('.home')
  ) {
    throw new Error('Blocked internal hostname');
  }

  if (net.isIP(host.replace(/^\[|\]$/g, ''))) {
    if (isBlockedIp(host)) {
      throw new Error('Blocked private IP');
    }
    return parsed;
  }

  const records = await dns.lookup(host, { all: true });
  if (!records || records.length === 0) {
    throw new Error('Domain could not be resolved');
  }
  for (const rec of records) {
    if (isBlockedIp(rec.address)) {
      throw new Error('Domain resolves to restricted network');
    }
  }
  return parsed;
}

function buildProxyHref(targetUrl: string, sid: string): string {
  return `/api/webproxy?s=${encodeURIComponent(sid)}&t=${encodeURIComponent(encodeProxyTarget(targetUrl))}`;
}

function resolveMaybeUrl(raw: string, baseUrl: string): string | null {
  const cleaned = raw
    .trim()
    .replace(/&amp;/g, '&')
    .replace(/&#38;/g, '&')
    .replace(/&#x26;/gi, '&');
  if (!cleaned) return null;
  const lower = cleaned.toLowerCase();
  if (
    lower.startsWith('#') ||
    lower.startsWith('data:') ||
    lower.startsWith('blob:') ||
    lower.startsWith('javascript:') ||
    lower.startsWith('mailto:') ||
    lower.startsWith('tel:') ||
    lower.startsWith('sms:') ||
    lower.startsWith('about:') ||
    cleaned.includes('/api/webproxy')
  ) {
    return null;
  }
  try {
    const resolved = new URL(cleaned, baseUrl);
    if (resolved.protocol !== 'http:' && resolved.protocol !== 'https:') {
      return null;
    }
    return resolved.href;
  } catch {
    return null;
  }
}

function rewriteCssText(css: string, baseUrl: string, sid: string): string {
  let out = css.replace(
    /@import\s+(?:url\(\s*(['"]?)([^)'"\s]+)\1\s*\)|(['"])([^'"]+)\3)/gi,
    (full, _q1, u1, _q2, u2) => {
      const candidate = u1 || u2;
      const abs = resolveMaybeUrl(candidate, baseUrl);
      if (!abs) return full;
      return `@import url("${buildProxyHref(abs, sid)}")`;
    }
  );

  out = out.replace(/url\(\s*(['"]?)([^)'"]+)\1\s*\)/gi, (full, _q, inner) => {
    const abs = resolveMaybeUrl(inner, baseUrl);
    if (!abs) return full;
    return `url("${buildProxyHref(abs, sid)}")`;
  });

  return out;
}

function rewriteSrcsetValue(val: string, baseUrl: string, sid: string): string {
  return val
    .split(',')
    .map(part => {
      const trimmed = part.trim();
      if (!trimmed) return trimmed;
      const wsIdx = trimmed.search(/\s/);
      const urlPart = wsIdx === -1 ? trimmed : trimmed.slice(0, wsIdx);
      const descPart = wsIdx === -1 ? '' : trimmed.slice(wsIdx);
      const abs = resolveMaybeUrl(urlPart, baseUrl);
      if (!abs) return trimmed;
      return buildProxyHref(abs, sid) + descPart;
    })
    .join(', ');
}

function buildInjectedRuntime(realUrl: string, sid: string, turbopackSuffix = ''): string {
  return `<script data-owp-runtime="1">
(function(){
  if (window.__owpInitialized) return;
  window.__owpInitialized = true;

  if (typeof window.TURBOPACK_ASSET_SUFFIX === 'undefined') {
    window.TURBOPACK_ASSET_SUFFIX = ${JSON.stringify(turbopackSuffix)};
  }

  var OWP_KEY = ${JSON.stringify(OWP_KEY)};
  var SID = ${JSON.stringify(sid)};
  var REAL_URL = ${JSON.stringify(realUrl)};
  var PROXY_BASE = '';
  try {
    if (window.location && window.location.protocol && window.location.host && window.location.protocol.indexOf('http') === 0) {
      PROXY_BASE = window.location.protocol + '//' + window.location.host;
    }
  } catch(e) {}

  function utf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(str);
    var s = unescape(encodeURIComponent(str));
    var b = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    return b;
  }

  function encodeTarget(url) {
    var bytes = utf8Bytes(url);
    var out = new Uint8Array(bytes.length);
    for (var i = 0; i < bytes.length; i++) {
      out[i] = bytes[i] ^ OWP_KEY.charCodeAt(i % OWP_KEY.length);
    }
    var bin = '';
    for (var j = 0; j < out.length; j++) bin += String.fromCharCode(out[j]);
    return 'v1_' + btoa(bin).replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/g, '');
  }

  function toProxyUrl(inputUrl) {
    if (!inputUrl || typeof inputUrl !== 'string') return inputUrl;
    var trimmed = inputUrl.trim();
    if (!trimmed) return inputUrl;
    var low = trimmed.toLowerCase();
    if (
      low.indexOf('#') === 0 ||
      low.indexOf('data:') === 0 ||
      low.indexOf('blob:') === 0 ||
      low.indexOf('javascript:') === 0 ||
      low.indexOf('mailto:') === 0 ||
      low.indexOf('tel:') === 0 ||
      low.indexOf('about:') === 0 ||
      trimmed.indexOf('/api/webproxy') !== -1 ||
      trimmed.indexOf('/api/proxy/') !== -1 ||
      trimmed.indexOf('/api/swf') !== -1
    ) {
      return inputUrl;
    }
    try {
      // Relative/root URLs resolved against window.location (/api/webproxy) land on PROXY_BASE + '/...'
      if (PROXY_BASE && trimmed.indexOf(PROXY_BASE + '/') === 0) {
        var afterProxyOrigin = trimmed.slice(PROXY_BASE.length);
        if (afterProxyOrigin.indexOf('/api/') === 0) {
          var relAfterProxyApi = afterProxyOrigin.slice('/api/'.length);
          var realPath = '/';
          try { realPath = new URL(REAL_URL).pathname || '/'; } catch(ePath) {}
          var isRootRealUrl = realPath === '/' || realPath === '/index.html';
          if (
            !isRootRealUrl &&
            relAfterProxyApi.indexOf('webproxy') !== 0 &&
            relAfterProxyApi.indexOf('proxy/') !== 0 &&
            relAfterProxyApi.indexOf('swf') !== 0 &&
            relAfterProxyApi.indexOf('admin/') !== 0 &&
            relAfterProxyApi.indexOf('health') !== 0 &&
            relAfterProxyApi.indexOf('music/') !== 0
          ) {
            trimmed = relAfterProxyApi;
          } else {
            trimmed = afterProxyOrigin;
          }
        } else {
          trimmed = afterProxyOrigin;
        }
      }
      var abs = new URL(trimmed, REAL_URL).href;
      if (abs.indexOf('http://') !== 0 && abs.indexOf('https://') !== 0) return inputUrl;
      return PROXY_BASE + '/api/webproxy?s=' + encodeURIComponent(SID) + '&t=' + encodeURIComponent(encodeTarget(abs));
    } catch(e) {
      return inputUrl;
    }
  }

  function notifyParent(type, extra) {
    try {
      var payload = Object.assign({ type: type, url: REAL_URL, title: document.title || REAL_URL }, extra || {});
      window.parent.postMessage(payload, '*');
    } catch(e) {}
  }

  // Safe storage & cookie shims so opaque-origin sandboxing never throws SecurityError
  function makeMemStorage() {
    var store = Object.create(null);
    return {
      getItem: function(k) { return Object.prototype.hasOwnProperty.call(store, String(k)) ? store[String(k)] : null; },
      setItem: function(k, v) { store[String(k)] = String(v); },
      removeItem: function(k) { delete store[String(k)]; },
      clear: function() { store = Object.create(null); },
      key: function(i) { return Object.keys(store)[i] || null; },
      get length() { return Object.keys(store).length; }
    };
  }

  try {
    void window.localStorage.length;
  } catch(e) {
    try { Object.defineProperty(window, 'localStorage', { configurable: true, value: makeMemStorage() }); } catch(e2) {}
  }
  try {
    void window.sessionStorage.length;
  } catch(e) {
    try { Object.defineProperty(window, 'sessionStorage', { configurable: true, value: makeMemStorage() }); } catch(e2) {}
  }
  try {
    void document.cookie;
  } catch(e) {
    var memCookie = '';
    try {
      Object.defineProperty(document, 'cookie', {
        configurable: true,
        get: function() { return memCookie; },
        set: function(v) {
          var pair = String(v || '').split(';')[0].trim();
          if (pair) memCookie = memCookie ? (memCookie + '; ' + pair) : pair;
        }
      });
    } catch(e2) {}
  }

  // Wrap fetch
  if (window.fetch) {
    var origFetch = window.fetch.bind(window);
    window.fetch = function(input, init) {
      try {
        if (typeof input === 'string') {
          var proxied = toProxyUrl(input);
          if (proxied !== input) {
            return origFetch(proxied, init);
          }
        } else if (input && typeof input === 'object' && input.url) {
          var pUrl = toProxyUrl(input.url);
          if (pUrl !== input.url) {
            var cloned = new Request(pUrl, input);
            return origFetch(cloned, init);
          }
        }
      } catch(e) {}
      return origFetch(input, init);
    };
  }

  // Wrap XHR
  if (window.XMLHttpRequest && window.XMLHttpRequest.prototype) {
    var origOpen = window.XMLHttpRequest.prototype.open;
    window.XMLHttpRequest.prototype.open = function(method, url) {
      var args = Array.prototype.slice.call(arguments);
      try {
        if (typeof url === 'string') {
          args[1] = toProxyUrl(url);
        }
      } catch(e) {}
      return origOpen.apply(this, args);
    };
  }

  // Wrap sendBeacon
  if (navigator && typeof navigator.sendBeacon === 'function') {
    var origBeacon = navigator.sendBeacon.bind(navigator);
    navigator.sendBeacon = function(url, data) {
      try {
        return origBeacon(toProxyUrl(String(url)), data);
      } catch(e) {
        return true;
      }
    };
  }

  // Wrap Worker so module & classic workers created inside proxied pages route through /api/webproxy
  if (typeof window.Worker === 'function') {
    var OrigWorker = window.Worker;
    window.Worker = function(scriptURL, options) {
      try {
        if (typeof scriptURL === 'string') {
          scriptURL = toProxyUrl(scriptURL);
        } else if (scriptURL && typeof scriptURL === 'object' && typeof scriptURL.href === 'string') {
          scriptURL = toProxyUrl(scriptURL.href);
        }
      } catch(e) {}
      return options !== undefined ? new OrigWorker(scriptURL, options) : new OrigWorker(scriptURL);
    };
    try {
      window.Worker.prototype = OrigWorker.prototype;
    } catch(e) {}
  }

  // Wrap EventSource so SSE streams (e.g. live rooms) route through /api/webproxy
  if (typeof window.EventSource === 'function') {
    var OrigEventSource = window.EventSource;
    window.EventSource = function(url, eventSourceInitDict) {
      try {
        if (typeof url === 'string') {
          url = toProxyUrl(url);
        } else if (url && typeof url === 'object' && typeof url.href === 'string') {
          url = toProxyUrl(url.href);
        }
      } catch(e) {}
      return eventSourceInitDict !== undefined
        ? new OrigEventSource(url, eventSourceInitDict)
        : new OrigEventSource(url);
    };
    try {
      window.EventSource.prototype = OrigEventSource.prototype;
      window.EventSource.CONNECTING = OrigEventSource.CONNECTING;
      window.EventSource.OPEN = OrigEventSource.OPEN;
      window.EventSource.CLOSED = OrigEventSource.CLOSED;
    } catch(e) {}
  }

  // Prevent proxied sites from registering Service Workers on our app origin
  try {
    if (navigator && navigator.serviceWorker && typeof navigator.serviceWorker.register === 'function') {
      navigator.serviceWorker.register = function() {
        return Promise.resolve({
          scope: '/',
          active: null,
          installing: null,
          waiting: null,
          unregister: function() { return Promise.resolve(true); },
          update: function() { return Promise.resolve(); },
          addEventListener: function() {},
          removeEventListener: function() {}
        });
      };
    }
  } catch(e) {}

  var INITIAL_REAL_URL = REAL_URL;

  function toProxySrcset(val) {
    if (!val || typeof val !== 'string') return val;
    return val
      .split(',')
      .map(function(part) {
        var trimmed = part.trim();
        if (!trimmed) return trimmed;
        var wsIdx = trimmed.search(/\\s/);
        var urlPart = wsIdx === -1 ? trimmed : trimmed.slice(0, wsIdx);
        var descPart = wsIdx === -1 ? '' : trimmed.slice(wsIdx);
        return toProxyUrl(urlPart) + descPart;
      })
      .join(', ');
  }

  function getRealUrlObj() {
    try { return new URL(REAL_URL); } catch(e) { return new URL('https://example.com/'); }
  }

  function navigateProxied(nextUrl, replaceMode) {
    try {
      var str = String(nextUrl || '');
      if (!str) return;
      var dest = str.indexOf('/api/webproxy') !== -1 ? str : toProxyUrl(new URL(str, REAL_URL).href);
      if (replaceMode) {
        window.location.replace(dest);
      } else {
        window.location.href = dest;
      }
    } catch(e) {}
  }

  var owpLoc = {};
  ['href', 'origin', 'protocol', 'host', 'hostname', 'port', 'pathname', 'search', 'hash'].forEach(function(prop) {
    Object.defineProperty(owpLoc, prop, {
      configurable: true,
      enumerable: true,
      get: function() {
        return getRealUrlObj()[prop];
      },
      set: function(v) {
        try {
          if (prop === 'href') {
            navigateProxied(v, false);
            return;
          }
          var u = getRealUrlObj();
          u[prop] = String(v);
          navigateProxied(u.href, false);
        } catch(e) {}
      }
    });
  });
  Object.defineProperties(owpLoc, {
    ancestorOrigins: {
      configurable: true,
      enumerable: true,
      get: function() {
        try { return window.location.ancestorOrigins; } catch(e) { return []; }
      }
    },
    assign: {
      configurable: true,
      value: function(u) { navigateProxied(u, false); }
    },
    replace: {
      configurable: true,
      value: function(u) { navigateProxied(u, true); }
    },
    reload: {
      configurable: true,
      value: function() {
        if (REAL_URL !== INITIAL_REAL_URL) {
          navigateProxied(REAL_URL, true);
        } else {
          window.location.reload();
        }
      }
    },
    toString: {
      configurable: true,
      value: function() { return REAL_URL; }
    },
    valueOf: {
      configurable: true,
      value: function() { return REAL_URL; }
    }
  });
  if (typeof Symbol !== 'undefined' && Symbol.toPrimitive) {
    try {
      Object.defineProperty(owpLoc, Symbol.toPrimitive, {
        configurable: true,
        value: function() { return REAL_URL; }
      });
    } catch(e) {}
  }
  window.__owpLoc = owpLoc;

  // Wrap history pushState / replaceState so SPAs never throw SecurityError, leak top URL, or corrupt REAL_URL with /api/webproxy
  if (window.history) {
    var origPush = window.history.pushState.bind(window.history);
    var origReplace = window.history.replaceState.bind(window.history);
    var isProxyInternalPath = function(u) {
      return u.indexOf('/api/webproxy') !== -1 || u.indexOf('/api/proxy/') !== -1 || u.indexOf('/api/swf') !== -1;
    };
    window.history.pushState = function(state, title, url) {
      if (typeof url === 'string' && url && !isProxyInternalPath(url)) {
        try {
          REAL_URL = new URL(url, REAL_URL).href;
          notifyParent('owp:state', { url: REAL_URL, title: title || document.title });
        } catch(e) {}
      }
      try { return origPush(state, title); } catch(e) {}
    };
    window.history.replaceState = function(state, title, url) {
      if (typeof url === 'string' && url && !isProxyInternalPath(url)) {
        try {
          REAL_URL = new URL(url, REAL_URL).href;
          notifyParent('owp:state', { url: REAL_URL, title: title || document.title });
        } catch(e) {}
      }
      try { return origReplace(state, title); } catch(e) {}
    };
  }

  // Intercept window.open so iPad popup blockers never trigger
  window.open = function(url) {
    if (url && typeof url === 'string') {
      try {
        var abs = new URL(url, REAL_URL).href;
        notifyParent('owp:open', { url: abs });
      } catch(e) {}
    }
    return {
      closed: false,
      focus: function(){},
      blur: function(){},
      close: function(){ this.closed = true; },
      location: { href: '' },
      postMessage: function(){}
    };
  };

  // Rewrite dynamic setAttribute('src'|'href'|'action'|'poster'|'srcset')
  var origSetAttr = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function(name, value) {
    try {
      var lname = String(name || '').toLowerCase();
      if ((lname === 'srcset' || lname === 'data-srcset') && typeof value === 'string') {
        value = toProxySrcset(value);
      } else if ((lname === 'src' || lname === 'href' || lname === 'action' || lname === 'poster' || lname === 'data-src') && typeof value === 'string') {
        if (lname === 'href' && (this.tagName === 'A' || this.tagName === 'AREA')) {
          if (value.charAt(0) !== '#') {
            value = toProxyUrl(value);
          }
        } else if (lname !== 'href' || this.tagName === 'LINK' || this.tagName === 'BASE') {
          value = toProxyUrl(value);
        }
      }
    } catch(e) {}
    return origSetAttr.call(this, name, value);
  };

  function wrapProp(Proto, prop) {
    try {
      var desc = Object.getOwnPropertyDescriptor(Proto, prop);
      if (!desc || !desc.set || !desc.get) return;
      Object.defineProperty(Proto, prop, {
        configurable: true,
        enumerable: desc.enumerable,
        get: desc.get,
        set: function(v) {
          if (typeof v === 'string') {
            if (prop === 'srcset') {
              v = toProxySrcset(v);
            } else if (prop !== 'href' || this.tagName === 'LINK' || v.charAt(0) !== '#') {
              v = toProxyUrl(v);
            }
          }
          return desc.set.call(this, v);
        }
      });
    } catch(e) {}
  }

  wrapProp(HTMLScriptElement.prototype, 'src');
  wrapProp(HTMLImageElement.prototype, 'src');
  wrapProp(HTMLImageElement.prototype, 'srcset');
  wrapProp(HTMLIFrameElement.prototype, 'src');
  wrapProp(HTMLMediaElement.prototype, 'src');
  wrapProp(HTMLSourceElement.prototype, 'src');
  wrapProp(HTMLSourceElement.prototype, 'srcset');
  wrapProp(HTMLLinkElement.prototype, 'href');
  wrapProp(HTMLAnchorElement.prototype, 'href');
  wrapProp(HTMLFormElement.prototype, 'action');

  // Intercept anchor clicks & form submissions in capture phase
  document.addEventListener('click', function(e) {
    var target = e.target;
    while (target && target.tagName !== 'A') target = target.parentElement;
    if (!target) return;
    var rawHref = target.getAttribute('href') || '';
    if (!rawHref || rawHref.charAt(0) === '#' || rawHref.indexOf('javascript:') === 0) return;

    var wantsNewTab = target.getAttribute('data-owp-blank') === '1' || target.target === '_blank';
    if (target.target === '_top' || target.target === '_parent' || target.target === '_blank') {
      target.removeAttribute('target');
    }

    if (wantsNewTab && rawHref.indexOf('/api/webproxy') !== -1) {
      e.preventDefault();
      try {
        var realAttr = target.getAttribute('data-owp-url');
        if (realAttr) {
          notifyParent('owp:open', { url: realAttr });
          return;
        }
      } catch(err) {}
    }

    if (rawHref.indexOf('/api/webproxy') === -1) {
      var proxied = toProxyUrl(rawHref);
      if (proxied !== rawHref) {
        e.preventDefault();
        window.location.href = proxied;
      }
    }
  }, true);

  document.addEventListener('submit', function(e) {
    var form = e.target;
    if (!form || form.tagName !== 'FORM') return;
    if (form.target === '_top' || form.target === '_parent' || form.target === '_blank') {
      form.removeAttribute('target');
    }
    var realAction = form.getAttribute('data-owp-action') || form.getAttribute('action') || REAL_URL;
    var absAction = REAL_URL;
    try {
      absAction = new URL(realAction, REAL_URL).href;
    } catch(err) {}

    var method = String(form.getAttribute('method') || 'GET').toUpperCase();
    if (method === 'GET') {
      e.preventDefault();
      try {
        var targetUrl = new URL(absAction);
        var fd = new FormData(form);
        fd.forEach(function(val, key) {
          targetUrl.searchParams.append(key, String(val));
        });
        window.location.href = toProxyUrl(targetUrl.href);
      } catch(err) {}
    } else {
      origSetAttr.call(form, 'action', toProxyUrl(absAction));
    }
  }, true);

  window.addEventListener('DOMContentLoaded', function() {
    notifyParent('owp:state', { url: REAL_URL, title: document.title || REAL_URL });
  });
  window.addEventListener('load', function() {
    notifyParent('owp:state', { url: REAL_URL, title: document.title || REAL_URL });
  });
  setTimeout(function() {
    notifyParent('owp:state', { url: REAL_URL, title: document.title || REAL_URL });
  }, 1200);
  notifyParent('owp:state', { url: REAL_URL, title: document.title || REAL_URL });
})();
</script>`;
}

function escapeAttr(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function rewriteHtmlDocument(html: string, finalUrl: string, sid: string): string {
  // Check for upstream <base href="..."> before stripping it
  let baseUrl = finalUrl;
  const baseMatch = html.match(/<base\b[^>]*\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
  if (baseMatch) {
    const rawBase = (baseMatch[1] || baseMatch[2] || baseMatch[3] || '').trim();
    try {
      const candidate = new URL(rawBase, finalUrl);
      if (candidate.protocol === 'http:' || candidate.protocol === 'https:') {
        baseUrl = candidate.href;
      }
    } catch {}
  }

  // Strip CSP / Frame / Base / SRI integrity & nonce / Ad & popup telemetry scripts
  let out = html
    .replace(/<meta[^>]*http-equiv\s*=\s*["']?\s*(?:Content-Security-Policy(?:-Report-Only)?|X-Frame-Options)\s*["']?[^>]*>/gi, '')
    .replace(/<base\b[^>]*>/gi, '')
    .replace(/<script\b[^>]*src\s*=\s*["'][^"']*(?:ad-manager\.js|highrevenueformat|alwingulla|quge5|alwin|monetag|googletagmanager\.com|googlesyndication|doubleclick\.net|gg-detect\.js|adSense\.js)[^"']*["'][^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<script\b[^>]*>[\s\S]*?(?:alwingulla|highrevenueformat|monetag|quge5)[\s\S]*?<\/script>/gi, '')
    .replace(/\s+(?:integrity|nonce)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');

  // Rewrite meta refresh
  out = out.replace(
    /<meta([^>]*http-equiv\s*=\s*["']?\s*refresh\s*["']?[^>]*)>/gi,
    (full, attrs) => {
      const updated = attrs.replace(
        /(content\s*=\s*["']?\s*\d+\s*;\s*url=)([^"'>\s]+)/i,
        (_m: string, prefix: string, urlPart: string) => {
          const abs = resolveMaybeUrl(urlPart, baseUrl);
          return abs ? prefix + buildProxyHref(abs, sid) : _m;
        }
      );
      return `<meta${updated}>`;
    }
  );

  // Rewrite <style>...</style> blocks
  out = out.replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi, (_m, open, css, close) => {
    return open + rewriteCssText(css, baseUrl, sid) + close;
  });

  // Rewrite inline non-data <script>...</script> location references before injecting runtime
  out = out.replace(/(<script\b([^>]*)>)([\s\S]*?)(<\/script>)/gi, (full, open, attrs, body, close) => {
    if (/\bsrc\s*=/i.test(attrs)) return full;
    const typeMatch = attrs.match(/\btype\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    if (typeMatch) {
      const tVal = (typeMatch[1] || typeMatch[2] || typeMatch[3] || '').trim().toLowerCase();
      if (tVal && tVal !== 'text/javascript' && tVal !== 'application/javascript' && tVal !== 'module') {
        return full;
      }
    }
    if (!body || body.includes('self.__next_f')) return full;
    return open + rewriteEsModuleImports(body, baseUrl, sid) + close;
  });

  // Rewrite URL-bearing attributes inside HTML tags
  out = out.replace(
    /\b(href|src|action|poster|data-src|data-lazy-src|data-original|formaction|background|cite)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi,
    (full, attrName, dq, sq, uq) => {
      const rawVal = dq ?? sq ?? uq ?? '';
      const abs = resolveMaybeUrl(rawVal, baseUrl);
      if (!abs) return full;
      const proxied = buildProxyHref(abs, sid);
      const lowerAttr = attrName.toLowerCase();
      if (lowerAttr === 'action') {
        return `action="${escapeAttr(proxied)}" data-owp-action="${escapeAttr(abs)}"`;
      }
      if (lowerAttr === 'href') {
        return `href="${escapeAttr(proxied)}" data-owp-url="${escapeAttr(abs)}"`;
      }
      return `${attrName}="${escapeAttr(proxied)}"`;
    }
  );

  // Rewrite srcset / data-srcset
  out = out.replace(
    /\b(srcset|data-srcset)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi,
    (full, attrName, dq, sq) => {
      const rawVal = dq ?? sq ?? '';
      const rewritten = rewriteSrcsetValue(rawVal, baseUrl, sid);
      return `${attrName}="${escapeAttr(rewritten)}"`;
    }
  );

  // Rewrite inline style="...url(...)..."
  out = out.replace(
    /\bstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/gi,
    (_full, dq, sq) => {
      const rawVal = dq ?? sq ?? '';
      return `style="${escapeAttr(rewriteCssText(rawVal, baseUrl, sid))}"`;
    }
  );

  // Neutralize target="_top" / "_parent" / "_blank" so links never escape the iPad proxy frame
  out = out.replace(
    /<a\b([^>]*?)\btarget\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi,
    (full, before, dq, sq, uq) => {
      const tVal = (dq ?? sq ?? uq ?? '').toLowerCase();
      if (tVal === '_blank') {
        return `<a${before} data-owp-blank="1" target="_self"`;
      }
      if (tVal === '_top' || tVal === '_parent') {
        return `<a${before} target="_self"`;
      }
      return full;
    }
  );
  out = out.replace(
    /<form\b([^>]*?)\btarget\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi,
    '<form$1 target="_self"'
  );

  const dplMatch = html.match(/\/_next\/static\/[^"'?\s>]+\?((?:dpl|v)=[^"'&\s>]+)/i);
  const turbopackSuffix = dplMatch ? `?${dplMatch[1]}` : '';
  const runtimeScript = buildInjectedRuntime(finalUrl, sid, turbopackSuffix);
  if (/<head[^>]*>/i.test(out)) {
    out = out.replace(/(<head[^>]*>)/i, `$1\n${runtimeScript}`);
  } else if (/<html[^>]*>/i.test(out)) {
    out = out.replace(/(<html[^>]*>)/i, `$1\n<head>${runtimeScript}</head>`);
  } else {
    out = runtimeScript + '\n' + out;
  }

  return out;
}

const UA_PROFILES = [
  'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
  'opgames44-web/1.0 (https://ais-dev)'
];

function isBotChallengeHtml(status: number, html: string): boolean {
  if (status !== 403 && status !== 429 && status !== 503 && status !== 202) return false;
  const snippet = html.slice(0, 8000).toLowerCase();
  return (
    snippet.includes('just a moment...') ||
    snippet.includes('cf-browser-verification') ||
    snippet.includes('challenge-platform') ||
    snippet.includes('attention required! | cloudflare') ||
    snippet.includes('enable javascript and cookies to continue') ||
    snippet.includes('verify you are human') ||
    snippet.includes('anomaly-modal')
  );
}

function isUpstreamErrorScreenHtml(status: number, html: string): boolean {
  if (status < 400) return false;
  if (status >= 500 || status === 404 || status === 410 || status === 451) return true;
  const snippet = html.slice(0, 8000).toLowerCase();
  return (
    snippet.includes("there isn't a github pages site here") ||
    snippet.includes('404 not found') ||
    snippet.includes('page not found') ||
    snippet.includes('bad gateway') ||
    snippet.includes('service unavailable') ||
    snippet.includes('access denied') ||
    snippet.includes('the requested url was not found')
  );
}

interface SearchHit {
  title: string;
  url: string;
  domain: string;
  snippet: string;
}

function decodeBingDestination(rawHref: string): string {
  const clean = rawHref.replace(/&amp;/g, '&');
  try {
    const parsed = new URL(clean);
    if (parsed.hostname.endsWith('bing.com') && parsed.pathname.startsWith('/ck/a')) {
      const uParam = parsed.searchParams.get('u');
      if (uParam && uParam.startsWith('a1')) {
        const b64 = uParam.slice(2).replace(/-/g, '+').replace(/_/g, '/');
        const pad = b64.length % 4 === 0 ? '' : '='.repeat(4 - (b64.length % 4));
        const decoded = Buffer.from(b64 + pad, 'base64').toString('utf8');
        if (decoded.startsWith('http://') || decoded.startsWith('https://')) {
          return decoded;
        }
      }
    }
  } catch {}
  return clean;
}

function stripTags(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function runLiveSearch(query: string): Promise<SearchHit[]> {
  if (!query) return [];
  const hits: SearchHit[] = [];
  const seen = new Set<string>();

  try {
    const bingUrl = `https://www.bing.com/search?q=${encodeURIComponent(query)}&setlang=en`;
    const r = await fetch(bingUrl, {
      headers: {
        'User-Agent': UA_PROFILES[1],
        'Accept': 'text/html,application/xhtml+xml,*/*',
        'Accept-Language': 'en-US,en;q=0.9'
      },
      signal: AbortSignal.timeout(9000)
    });
    if (r.ok) {
      const html = await r.text();
      const blocks = html.split(/<li\s+class="b_algo"[^>]*>/i).slice(1, 16);
      for (const block of blocks) {
        const linkMatch = block.match(/<h2[^>]*>[\s\S]*?<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i);
        if (!linkMatch) continue;
        const destUrl = decodeBingDestination(linkMatch[1]);
        if (!destUrl.startsWith('http://') && !destUrl.startsWith('https://')) continue;
        if (seen.has(destUrl)) continue;
        seen.add(destUrl);

        const title = stripTags(linkMatch[2]) || destUrl;
        const captionMatch =
          block.match(/<div\s+class="b_caption"[^>]*>[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/i) ||
          block.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
        const snippet = captionMatch ? stripTags(captionMatch[1]) : '';
        let domain = '';
        try {
          domain = new URL(destUrl).hostname.replace(/^www\./, '');
        } catch {}

        hits.push({ title, url: destUrl, domain, snippet });
      }
    }
  } catch {}

  return hits;
}

async function lookupWaybackSnapshot(targetUrl: string): Promise<string | null> {
  try {
    const api = `https://archive.org/wayback/available?url=${encodeURIComponent(targetUrl)}`;
    const r = await fetch(api, { signal: AbortSignal.timeout(4500) });
    if (!r.ok) return null;
    const data: any = await r.json();
    const closest = data?.archived_snapshots?.closest;
    if (closest?.available && typeof closest.url === 'string') {
      return closest.url.replace(/^http:\/\//, 'https://');
    }
  } catch {}
  return null;
}

function buildSearchPageHtml(query: string, hits: SearchHit[], sid: string): string {
  const quickLinks = [
    { label: 'Krillion', url: 'https://krillion.cc/' },
    { label: 'Size It Up', url: 'https://magnitudle.com/size-it-up' },
    { label: 'Fermi', url: 'https://fermi.gg/' },
    { label: 'CoolMath Games', url: 'https://www.coolmathgames.com/' },
    { label: 'Poki', url: 'https://poki.com/' },
    { label: 'CrazyGames', url: 'https://www.crazygames.com/' },
    { label: 'YouTube', url: 'https://www.youtube.com/' },
    { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Main_Page' },
    { label: 'GitHub', url: 'https://github.com/' }
  ];

  const resultsMarkup =
    hits.length > 0
      ? hits
          .map(
            h => `
      <a class="result-card" href="${escapeAttr(buildProxyHref(h.url, sid))}" data-owp-url="${escapeAttr(h.url)}">
        <div class="result-domain">${escapeHtml(h.domain || h.url)}</div>
        <div class="result-title">${escapeHtml(h.title)}</div>
        ${h.snippet ? `<div class="result-snippet">${escapeHtml(h.snippet)}</div>` : ''}
      </a>`
          )
          .join('\n')
      : query
      ? `<div class="empty-box">
          <div class="empty-title">No direct web matches returned for "${escapeHtml(query)}"</div>
          <div class="empty-sub">Try different keywords or jump straight to a site below.</div>
        </div>`
      : `<div class="empty-box">
          <div class="empty-title">Native Web Search</div>
          <div class="empty-sub">Search any topic or pick a popular site below — every page loads directly through your server connection.</div>
        </div>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />
<title>${query ? escapeHtml(query) + ' — Web Search' : 'Native Web Search'}</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 20px 16px 48px;
    background: #040a14; color: #e2e8f0;
    font-family: -apple-system, BlinkMacSystemFont, "Plus Jakarta Sans", "Segoe UI", sans-serif;
    min-height: 100vh;
  }
  .wrap { max-width: 780px; margin: 0 auto; }
  .search-bar {
    display: flex; gap: 8px; margin-bottom: 18px;
    background: #0b1526; border: 1px solid rgba(255,255,255,0.12);
    border-radius: 14px; padding: 6px;
  }
  .search-bar input {
    flex: 1; background: transparent; border: 0; outline: none;
    color: #fff; font-size: 15px; padding: 8px 10px; min-width: 0;
  }
  .search-bar button {
    background: #10b981; color: #042016; border: 0; border-radius: 10px;
    font-weight: 800; font-size: 13px; padding: 10px 18px; cursor: pointer;
    min-height: 40px; white-space: nowrap;
  }
  .quick-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 22px; }
  .quick-btn {
    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
    color: #cbd5e1; text-decoration: none; border-radius: 10px;
    padding: 8px 12px; font-size: 12px; font-weight: 600;
  }
  .quick-btn:hover { background: rgba(16,185,129,0.16); border-color: rgba(16,185,129,0.45); color: #fff; }
  .meta-line { font-size: 12px; color: #94a3b8; margin-bottom: 14px; }
  .results { display: flex; flex-direction: column; gap: 12px; }
  .result-card {
    display: block; text-decoration: none;
    background: #0a1322; border: 1px solid rgba(255,255,255,0.08);
    border-radius: 14px; padding: 14px 16px; transition: border-color .15s, background .15s;
  }
  .result-card:hover { border-color: rgba(16,185,129,0.55); background: #0e1a2e; }
  .result-domain { font-size: 12px; color: #34d399; margin-bottom: 4px; word-break: break-all; }
  .result-title { font-size: 16px; font-weight: 700; color: #f8fafc; margin-bottom: 5px; line-height: 1.3; }
  .result-snippet { font-size: 13px; color: #94a3b8; line-height: 1.45; }
  .empty-box {
    background: #0a1322; border: 1px solid rgba(255,255,255,0.1);
    border-radius: 16px; padding: 24px; text-align: center;
  }
  .empty-title { font-size: 16px; font-weight: 700; color: #f8fafc; margin-bottom: 6px; }
  .empty-sub { font-size: 13px; color: #94a3b8; }
</style>
</head>
<body>
  <div class="wrap">
    <form class="search-bar" method="GET" action="/api/webproxy/search">
      <input type="hidden" name="s" value="${escapeAttr(sid)}" />
      <input type="text" name="q" value="${escapeAttr(query)}" placeholder="Search anything or enter a website..." autocomplete="off" />
      <button type="submit">Search</button>
    </form>
    <div class="quick-row">
      ${quickLinks
        .map(
          q =>
            `<a class="quick-btn" href="${escapeAttr(buildProxyHref(q.url, sid))}" data-owp-url="${escapeAttr(q.url)}">${escapeHtml(q.label)}</a>`
        )
        .join('')}
    </div>
    ${query ? `<div class="meta-line">Showing ${hits.length} results for "${escapeHtml(query)}"</div>` : ''}
    <div class="results">
      ${resultsMarkup}
    </div>
  </div>
  <script>
    try {
      window.parent.postMessage({
        type: 'owp:state',
        url: ${JSON.stringify(query ? `search://${query}` : '')},
        title: ${JSON.stringify(query ? `${query} — Search` : 'Web Search')}
      }, '*');
    } catch(e) {}
  </script>
</body>
</html>`;
}

function buildRecoveryPageHtml(
  targetUrl: string,
  reason: string,
  sid: string,
  snapshotUrl: string | null,
  hits: SearchHit[]
): string {
  let hostname = targetUrl;
  try {
    hostname = new URL(targetUrl).hostname;
  } catch {}

  const searchHref = `/api/webproxy/search?q=${encodeURIComponent(hostname)}&s=${encodeURIComponent(sid)}`;
  const retryHref = buildProxyHref(targetUrl, sid);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />
<title>${escapeHtml(hostname)} — Mirror View</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 24px 16px 48px;
    background: #040a14; color: #e2e8f0;
    font-family: -apple-system, BlinkMacSystemFont, "Plus Jakarta Sans", "Segoe UI", sans-serif;
  }
  .wrap { max-width: 760px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; }
  .card {
    background: #0a1322; border: 1px solid rgba(255,255,255,0.1);
    border-radius: 16px; padding: 20px;
  }
  h1 { font-size: 18px; margin: 0 0 6px; color: #f8fafc; }
  p { font-size: 13px; color: #94a3b8; margin: 0 0 16px; line-height: 1.5; }
  .actions { display: flex; flex-wrap: wrap; gap: 10px; }
  .btn {
    display: inline-flex; align-items: center; justify-content: center;
    padding: 10px 16px; border-radius: 10px; font-size: 13px; font-weight: 700;
    text-decoration: none; min-height: 42px; cursor: pointer;
  }
  .btn-primary { background: #10b981; color: #042016; }
  .btn-secondary { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); color: #f1f5f9; }
  .hit {
    display: block; text-decoration: none; padding: 12px 14px; border-radius: 12px;
    background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08);
    margin-top: 10px;
  }
  .hit:hover { border-color: rgba(16,185,129,0.5); }
  .hit-title { font-size: 14px; font-weight: 700; color: #f8fafc; margin-bottom: 3px; }
  .hit-url { font-size: 11px; color: #34d399; word-break: break-all; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="card">
      <h1>${escapeHtml(hostname)} uses strict bot verification</h1>
      <p>${escapeHtml(reason)} You can open an archived mirror, browse indexed pages from this site, or retry loading directly.</p>
      <div class="actions">
        ${
          snapshotUrl
            ? `<a class="btn btn-primary" href="${escapeAttr(buildProxyHref(snapshotUrl, sid))}">Open Archived Mirror</a>`
            : ''
        }
        <a class="btn btn-secondary" href="${escapeAttr(searchHref)}">Search ${escapeHtml(hostname)}</a>
        <a class="btn btn-secondary" href="${escapeAttr(retryHref)}">Retry Direct Load</a>
      </div>
    </div>
    ${
      hits.length > 0
        ? `<div class="card">
            <h1>Direct Pages Found for ${escapeHtml(hostname)}</h1>
            ${hits
              .slice(0, 6)
              .map(
                h => `
              <a class="hit" href="${escapeAttr(buildProxyHref(h.url, sid))}">
                <div class="hit-title">${escapeHtml(h.title)}</div>
                <div class="hit-url">${escapeHtml(h.url)}</div>
              </a>`
              )
              .join('')}
          </div>`
        : ''
    }
  </div>
  <script>
    try {
      window.parent.postMessage({ type: 'owp:state', url: ${JSON.stringify(targetUrl)}, title: ${JSON.stringify(hostname)} }, '*');
    } catch(e) {}
  </script>
</body>
</html>`;
}

async function fetchWithSafeRedirects(
  initialUrl: string,
  method: string,
  sid: string,
  ua: string,
  reqHeaders: express.Request['headers'],
  timeoutMs: number,
  rawBody?: Buffer
): Promise<{ res: Response; finalUrl: string }> {
  let currentUrl = initialUrl;
  let currentMethod = method.toUpperCase();
  let currentBody = rawBody;

  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    const safeUrl = await assertSafeTargetUrl(currentUrl);
    const headers: Record<string, string> = {
      'User-Agent': ua,
      'Accept': String(reqHeaders.accept || 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'),
      'Accept-Language': String(reqHeaders['accept-language'] || 'en-US,en;q=0.9'),
      'Referer': `${safeUrl.origin}/`
    };
    if (currentMethod !== 'GET' && currentMethod !== 'HEAD') {
      headers['Origin'] = safeUrl.origin;
    }
    if (reqHeaders.range) headers['Range'] = String(reqHeaders.range);
    if (reqHeaders['content-type'] && currentMethod !== 'GET' && currentMethod !== 'HEAD') {
      headers['Content-Type'] = String(reqHeaders['content-type']);
    }
    const forwardHeaderKeys = [
      'authorization',
      'rsc',
      'next-router-state-tree',
      'next-router-prefetch',
      'next-url',
      'next-action',
      'x-requested-with',
      'x-csrf-token'
    ];
    for (const hKey of forwardHeaderKeys) {
      const hVal = reqHeaders[hKey];
      if (typeof hVal === 'string' && hVal.trim()) {
        headers[hKey] = hVal;
      }
    }
    const cookieHeader = getRequestCookieHeader(sid, safeUrl);
    if (cookieHeader) headers['Cookie'] = cookieHeader;

    const upstream = await fetch(safeUrl.href, {
      method: currentMethod,
      headers,
      body:
        currentMethod !== 'GET' && currentMethod !== 'HEAD' && currentBody && currentBody.length > 0
          ? new Uint8Array(currentBody)
          : undefined,
      redirect: 'manual',
      signal: AbortSignal.timeout(timeoutMs)
    });

    storeResponseCookies(sid, safeUrl, upstream.headers);

    if (upstream.status >= 300 && upstream.status < 400) {
      const loc = upstream.headers.get('location');
      if (loc) {
        const nextUrl = new URL(loc, safeUrl.href).href;
        currentUrl = nextUrl;
        if (upstream.status === 301 || upstream.status === 302 || upstream.status === 303) {
          currentMethod = 'GET';
          currentBody = undefined;
        }
        try { await upstream.body?.cancel(); } catch {}
        continue;
      }
    }

    return { res: upstream, finalUrl: safeUrl.href };
  }

  throw new Error('Too many redirects');
}

function setPermissiveProxyHeaders(res: express.Response) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', '*');
  res.setHeader('Access-Control-Expose-Headers', '*');
  res.setHeader('Referrer-Policy', 'unsafe-url');
  res.setHeader('Cache-Control', 'no-store');
  res.removeHeader('X-Frame-Options');
  res.removeHeader('Content-Security-Policy');
}

const GLOBAL_LOC_RE = /\b(window|document|globalThis|self)\.location\b(?!\s*:)/g;
const STANDALONE_LOC_RE = /\blocation\.(href|pathname|search|hash|origin|host|hostname|port|protocol|assign|replace|reload|toString|ancestorOrigins)\b/g;

const REGEX_PRECEDING_KEYWORDS = new Set([
  'return',
  'typeof',
  'void',
  'delete',
  'throw',
  'await',
  'yield',
  'case',
  'in',
  'instanceof',
  'new',
  'of',
  'else',
  'do',
  'export',
  'default'
]);

const REGEX_ALLOW_CHARS = new Set([
  40, // (
  91, // [
  123, // {
  125, // }
  59, // ;
  44, // ,
  61, // =
  58, // :
  63, // ?
  33, // !
  126, // ~
  38, // &
  124, // |
  94, // ^
  43, // +
  45, // -
  42, // *
  37, // %
  60, // <
  62, // >
  47 // /
]);

function rewriteJsLocations(jsText: string): string {
  if (!jsText.includes('location')) return jsText;

  const isIdentStart = (code: number) =>
    (code >= 65 && code <= 90) ||
    (code >= 97 && code <= 122) ||
    code === 95 ||
    code === 36;

  const isIdentChar = (code: number) =>
    isIdentStart(code) || (code >= 48 && code <= 57);

  const rewriteCodeSegment = (seg: string): string => {
    if (!seg.includes('location')) return seg;
    let res = seg.replace(GLOBAL_LOC_RE, (m, _prefix, offset, str) => {
      if (offset > 0 && isIdentChar(str.charCodeAt(offset - 1))) return m;
      let k = offset - 1;
      while (k >= 0 && (str[k] === ' ' || str[k] === '\t' || str[k] === '\n' || str[k] === '\r')) k--;
      if (k >= 0 && str[k] === '.') return m;
      return 'window.__owpLoc';
    });
    res = res.replace(STANDALONE_LOC_RE, (m, prop, offset, str) => {
      if (offset > 0 && isIdentChar(str.charCodeAt(offset - 1))) return m;
      let k = offset - 1;
      while (k >= 0 && (str[k] === ' ' || str[k] === '\t' || str[k] === '\n' || str[k] === '\r')) k--;
      if (k >= 0 && str[k] === '.') return m;
      return `window.__owpLoc.${prop}`;
    });
    return res;
  };

  // Single-pass tokenizer skipping strings, regex literals, template strings (except ${...}), and comments
  const out: string[] = [];
  const len = jsText.length;
  let codeStart = 0;
  let i = 0;
  let canStartRegex = true;
  let prevWasDot = false;
  const tplBraceStack: number[] = [];

  const flushCode = (endIdx: number) => {
    if (endIdx > codeStart) {
      out.push(rewriteCodeSegment(jsText.slice(codeStart, endIdx)));
    }
  };

  while (i < len) {
    const ch = jsText.charCodeAt(i);

    // Whitespace
    if (ch === 32 || ch === 9 || ch === 10 || ch === 13 || ch === 160) {
      i++;
      continue;
    }

    // Line comment //
    if (ch === 47 && i + 1 < len && jsText.charCodeAt(i + 1) === 47) {
      flushCode(i);
      const nl = jsText.indexOf('\n', i + 2);
      const end = nl === -1 ? len : nl + 1;
      out.push(jsText.slice(i, end));
      i = end;
      codeStart = i;
      continue;
    }

    // Block comment /* ... */
    if (ch === 47 && i + 1 < len && jsText.charCodeAt(i + 1) === 42) {
      flushCode(i);
      const close = jsText.indexOf('*/', i + 2);
      const end = close === -1 ? len : close + 2;
      out.push(jsText.slice(i, end));
      i = end;
      codeStart = i;
      continue;
    }

    // Regex literal /.../flags
    if (ch === 47 && canStartRegex) {
      let j = i + 1;
      let inClass = false;
      let closedRegex = false;
      while (j < len) {
        const c = jsText.charCodeAt(j);
        if (c === 10 || c === 13) break;
        if (c === 92) {
          j += 2;
          continue;
        }
        if (c === 91) {
          inClass = true;
        } else if (c === 93 && inClass) {
          inClass = false;
        } else if (c === 47 && !inClass) {
          j++;
          while (j < len) {
            const fc = jsText.charCodeAt(j);
            if ((fc >= 97 && fc <= 122) || (fc >= 65 && fc <= 90)) j++;
            else break;
          }
          closedRegex = true;
          break;
        }
        j++;
      }
      if (closedRegex) {
        flushCode(i);
        out.push(jsText.slice(i, j));
        i = j;
        codeStart = i;
        canStartRegex = false;
        prevWasDot = false;
        continue;
      }
    }

    // Single or double quoted string
    if (ch === 39 || ch === 34) {
      flushCode(i);
      const quote = ch;
      let j = i + 1;
      while (j < len) {
        const c = jsText.charCodeAt(j);
        if (c === 92) {
          j += 2;
          continue;
        }
        if (c === quote) {
          j++;
          break;
        }
        if (c === 10 || c === 13) break;
        j++;
      }
      out.push(jsText.slice(i, j));
      i = j;
      codeStart = i;
      canStartRegex = false;
      prevWasDot = false;
      continue;
    }

    // Backtick template literal
    if (ch === 96) {
      flushCode(i);
      let j = i + 1;
      let closedCleanly = false;
      while (j < len) {
        const c = jsText.charCodeAt(j);
        if (c === 92) {
          j += 2;
          continue;
        }
        if (c === 36 && j + 1 < len && jsText.charCodeAt(j + 1) === 123) {
          out.push(jsText.slice(i, j + 2));
          tplBraceStack.push(1);
          i = j + 2;
          codeStart = i;
          canStartRegex = true;
          prevWasDot = false;
          closedCleanly = true;
          break;
        }
        if (c === 96) {
          j++;
          out.push(jsText.slice(i, j));
          i = j;
          codeStart = i;
          canStartRegex = false;
          prevWasDot = false;
          closedCleanly = true;
          break;
        }
        j++;
      }
      if (!closedCleanly) {
        out.push(jsText.slice(i));
        i = len;
        codeStart = len;
      }
      continue;
    }

    // Track braces when inside a template ${...} expression
    if (tplBraceStack.length > 0) {
      if (ch === 123) {
        tplBraceStack[tplBraceStack.length - 1]++;
      } else if (ch === 125) {
        tplBraceStack[tplBraceStack.length - 1]--;
        if (tplBraceStack[tplBraceStack.length - 1] === 0) {
          tplBraceStack.pop();
          flushCode(i);
          out.push('}');
          let j = i + 1;
          let closedTpl = false;
          while (j < len) {
            const c = jsText.charCodeAt(j);
            if (c === 92) {
              j += 2;
              continue;
            }
            if (c === 36 && j + 1 < len && jsText.charCodeAt(j + 1) === 123) {
              out.push(jsText.slice(i + 1, j + 2));
              tplBraceStack.push(1);
              i = j + 2;
              codeStart = i;
              canStartRegex = true;
              prevWasDot = false;
              closedTpl = true;
              break;
            }
            if (c === 96) {
              j++;
              out.push(jsText.slice(i + 1, j));
              i = j;
              codeStart = i;
              canStartRegex = false;
              prevWasDot = false;
              closedTpl = true;
              break;
            }
            j++;
          }
          if (!closedTpl) {
            out.push(jsText.slice(i + 1));
            i = len;
            codeStart = len;
          }
          continue;
        }
      }
    }

    // Identifier / keyword
    if (isIdentStart(ch)) {
      let j = i + 1;
      while (j < len && isIdentChar(jsText.charCodeAt(j))) j++;
      const word = jsText.slice(i, j);
      canStartRegex = !prevWasDot && REGEX_PRECEDING_KEYWORDS.has(word);
      prevWasDot = false;
      i = j;
      continue;
    }

    // Number literal
    if (ch >= 48 && ch <= 57) {
      let j = i + 1;
      while (j < len && (isIdentChar(jsText.charCodeAt(j)) || jsText.charCodeAt(j) === 46)) j++;
      canStartRegex = false;
      prevWasDot = false;
      i = j;
      continue;
    }

    // Postfix ++ / --
    if ((ch === 43 && jsText.charCodeAt(i + 1) === 43) || (ch === 45 && jsText.charCodeAt(i + 1) === 45)) {
      canStartRegex = false;
      prevWasDot = false;
      i += 2;
      continue;
    }

    if (ch === 46) {
      // Spread '...' sets canStartRegex = true, property '.' sets false
      const isSpread = jsText.charCodeAt(i + 1) === 46 && jsText.charCodeAt(i + 2) === 46;
      if (isSpread) {
        canStartRegex = true;
        prevWasDot = false;
        i += 3;
        continue;
      }
      canStartRegex = false;
      prevWasDot = true;
      i++;
      continue;
    }

    prevWasDot = false;
    canStartRegex = REGEX_ALLOW_CHARS.has(ch);
    i++;
  }

  flushCode(len);
  return out.join('');
}

function rewriteEsModuleImports(jsText: string, finalUrl: string, sid: string): string {
  const rewriteSpec = (spec: string): string => {
    const trimmed = spec.trim();
    if (
      !trimmed ||
      trimmed.startsWith('/api/webproxy') ||
      trimmed.startsWith('data:') ||
      trimmed.startsWith('blob:')
    ) {
      return spec;
    }
    if (
      !trimmed.startsWith('./') &&
      !trimmed.startsWith('../') &&
      !trimmed.startsWith('/') &&
      !trimmed.startsWith('http://') &&
      !trimmed.startsWith('https://')
    ) {
      return spec;
    }
    try {
      const abs = new URL(trimmed, finalUrl).href;
      if (!abs.startsWith('http://') && !abs.startsWith('https://')) return spec;
      return buildProxyHref(abs, sid);
    } catch {
      return spec;
    }
  };

  let out = jsText.replace(
    /(\b(?:import|export)\b[^;\n'"]*?\bfrom\s*)(['"])([^'"]+)\2/g,
    (_m, prefix, quote, spec) => `${prefix}${quote}${rewriteSpec(spec)}${quote}`
  );
  out = out.replace(
    /(\bimport\s*)(['"])([^'"]+)\2/g,
    (_m, prefix, quote, spec) => `${prefix}${quote}${rewriteSpec(spec)}${quote}`
  );
  out = out.replace(
    /(\bimport\s*\(\s*)(['"])([^'"]+)\2(\s*\))/g,
    (_m, prefix, quote, spec, suffix) => `${prefix}${quote}${rewriteSpec(spec)}${quote}${suffix}`
  );
  return rewriteJsLocations(out);
}

async function handleProxiedTargetRequest(
  req: express.Request,
  res: express.Response,
  sid: string,
  initialTargetUrl: string
) {
  let targetUrl = initialTargetUrl;
  if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://')) {
    targetUrl = 'https://' + targetUrl;
  }

  let rawBody: Buffer | undefined;
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    if (Buffer.isBuffer(req.body)) {
      rawBody = req.body;
    } else if (typeof req.body === 'string') {
      rawBody = Buffer.from(req.body, 'utf8');
    } else if (req.body && typeof req.body === 'object') {
      const ct = String(req.headers['content-type'] || '').toLowerCase();
      if (ct.includes('application/x-www-form-urlencoded')) {
        rawBody = Buffer.from(new URLSearchParams(req.body as Record<string, string>).toString(), 'utf8');
      } else if (Object.keys(req.body).length > 0 || ct.includes('application/json')) {
        rawBody = Buffer.from(JSON.stringify(req.body), 'utf8');
      }
    } else if (!req.readableEnded) {
      rawBody = await new Promise<Buffer>((resolve) => {
        const chunks: Buffer[] = [];
        req.on('data', (c: Buffer | string) => {
          chunks.push(Buffer.isBuffer(c) ? c : Buffer.from(c));
        });
        req.on('end', () => resolve(Buffer.concat(chunks)));
        req.on('error', () => resolve(Buffer.alloc(0)));
      });
    }
  }

  const isLikelyDocumentNav =
    String(req.headers['sec-fetch-dest'] || '').toLowerCase() === 'iframe' ||
    String(req.headers['sec-fetch-dest'] || '').toLowerCase() === 'document' ||
    String(req.headers.accept || '').includes('text/html');

  // Short-circuit blocked ad/analytics scripts on subresource loads so pages don't stall
  if (!isLikelyDocumentNav && isTrackerHost(targetUrl)) {
    const cleanP = targetUrl.split('?')[0].toLowerCase();
    if (cleanP.endsWith('.js') || cleanP.endsWith('.mjs')) {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      return res.status(200).send('/* skipped tracker */');
    }
    if (/\.(gif|png|jpe?g|webp|svg|ico)$/i.test(cleanP)) {
      res.setHeader('Content-Type', 'image/gif');
      return res.status(200).send(TRANSPARENT_GIF);
    }
    return res.status(204).end();
  }

  const timeoutMs = getRequestTimeoutMs(targetUrl, req.headers, isLikelyDocumentNav);
  const maxUaAttempts = isLikelyDocumentNav ? 3 : 1;

  let lastRes: Response | null = null;
  let lastFinalUrl = targetUrl;
  let lastError: string | null = null;

  for (let i = 0; i < maxUaAttempts; i++) {
    try {
      const attempt = await fetchWithSafeRedirects(
        targetUrl,
        req.method,
        sid,
        UA_PROFILES[i],
        req.headers,
        timeoutMs,
        rawBody
      );
      lastRes = attempt.res;
      lastFinalUrl = attempt.finalUrl;

      const shouldRetryDesktopFromMobile404 = isLikelyDocumentNav && i === 0 && lastRes.status === 404;
      if (lastRes.status < 400 || (lastRes.status === 404 && !shouldRetryDesktopFromMobile404)) {
        break;
      }
      // Retry alternate User-Agents on 403/406/429/503 (and mobile-UA 404 -> desktop UA) for document navigations
      if (
        lastRes.status !== 403 &&
        lastRes.status !== 406 &&
        lastRes.status !== 429 &&
        lastRes.status !== 503 &&
        !shouldRetryDesktopFromMobile404
      ) {
        break;
      }
      if (i < maxUaAttempts - 1) {
        try { await lastRes.body?.cancel(); } catch {}
      }
    } catch (err: any) {
      lastError = err?.message || 'Connection failed';
      // Only try HTTP fallback if HTTPS TLS handshake specifically failed and original started with https://
      if (i === 0 && targetUrl.startsWith('https://') && /tls|ssl|cert|protocol/i.test(lastError)) {
        targetUrl = 'http://' + targetUrl.slice(8);
      }
    }
  }

  if (!lastRes) {
    if (isLikelyDocumentNav) {
      const host = (() => {
        try { return new URL(targetUrl).hostname; } catch { return targetUrl; }
      })();
      const [snapshot, hits] = await Promise.all([
        lookupWaybackSnapshot(targetUrl),
        runLiveSearch(host)
      ]);
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.status(200).send(
        buildRecoveryPageHtml(
          targetUrl,
          lastError || 'The destination site did not respond in time.',
          sid,
          snapshot,
          hits
        )
      );
    }
    return res.status(204).end();
  }

  const contentType = (lastRes.headers.get('content-type') || '').toLowerCase();
  const isHtml = contentType.includes('text/html') || contentType.includes('application/xhtml+xml');
  const isCss = contentType.includes('text/css');
  const cleanUrlPath = lastFinalUrl.split('?')[0].toLowerCase();
  const isJs =
    contentType.includes('javascript') ||
    contentType.includes('ecmascript') ||
    cleanUrlPath.endsWith('.js') ||
    cleanUrlPath.endsWith('.mjs');

  if (isHtml) {
    const rawHtml = await lastRes.text();
    if (
      req.method === 'GET' &&
      isLikelyDocumentNav &&
      (isBotChallengeHtml(lastRes.status, rawHtml) || isUpstreamErrorScreenHtml(lastRes.status, rawHtml))
    ) {
      const host = (() => {
        try { return new URL(lastFinalUrl).hostname; } catch { return lastFinalUrl; }
      })();
      const [snapshot, hits] = await Promise.all([
        lookupWaybackSnapshot(lastFinalUrl),
        runLiveSearch(`site:${host}`)
      ]);
      const reasonMsg = isBotChallengeHtml(lastRes.status, rawHtml)
        ? `${host} presented a bot verification wall.`
        : `Upstream returned status ${lastRes.status} for ${host}. Showing mirror & search options instead of a blank error screen.`;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.status(200).send(
        buildRecoveryPageHtml(
          lastFinalUrl,
          reasonMsg,
          sid,
          snapshot,
          hits
        )
      );
    }

    const rewritten = rewriteHtmlDocument(rawHtml, lastFinalUrl, sid);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    // Always deliver HTML with HTTP 200 so browsers never replace content with generic error pages
    return res.status(200).send(rewritten);
  }

  if (isCss) {
    if (!lastRes.ok) {
      res.setHeader('Content-Type', 'text/css; charset=utf-8');
      return res.status(200).send('/* fallback empty stylesheet */');
    }
    const rawCss = await lastRes.text();
    const rewrittenCss = rewriteCssText(rawCss, lastFinalUrl, sid);
    res.setHeader('Content-Type', 'text/css; charset=utf-8');
    return res.status(200).send(rewrittenCss);
  }

  if (isJs && lastRes.ok) {
    const rawJs = await lastRes.text();
    const rewrittenJs = rewriteEsModuleImports(rawJs, lastFinalUrl, sid);
    res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    return res.status(200).send(rewrittenJs);
  }

  // Soft fallback ONLY for broken static JS/image subresources (preserve API/JSON/text HTTP status codes & payloads)
  const isApiOrStructuredData =
    req.method !== 'GET' ||
    cleanUrlPath.includes('/api/') ||
    contentType.includes('application/json') ||
    contentType.includes('problem+json') ||
    contentType.includes('text/plain') ||
    contentType.includes('text/event-stream') ||
    contentType.includes('text/x-component');

  if (!lastRes.ok && lastRes.status !== 206 && !isApiOrStructuredData) {
    if (isJs) {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      return res.status(200).send('/* fallback */');
    }
    if (contentType.includes('image/') || /\.(png|jpg|jpeg|gif|webp|ico|svg)(\?|$)/i.test(lastFinalUrl)) {
      res.setHeader('Content-Type', 'image/gif');
      return res.status(200).send(TRANSPARENT_GIF);
    }
  }

  // Binary / JSON / WASM / Media / SSE passthrough (streams cleanly & preserves HTTP status + 206 Partial Content)
  const encoding = (lastRes.headers.get('content-encoding') || '').toLowerCase();
  let cleanType = lastRes.headers.get('content-type') || 'application/octet-stream';
  if (cleanUrlPath.endsWith('.wasm')) {
    cleanType = 'application/wasm';
  }
  res.setHeader('Content-Type', cleanType);
  if (cleanType.toLowerCase().includes('text/event-stream')) {
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('X-Accel-Buffering', 'no');
  }
  if (lastRes.headers.get('accept-ranges')) {
    res.setHeader('Accept-Ranges', lastRes.headers.get('accept-ranges')!);
  }
  if (lastRes.headers.get('content-range')) {
    res.setHeader('Content-Range', lastRes.headers.get('content-range')!);
  }

  const needsManualBrotli = encoding === 'br' && cleanUrlPath.endsWith('.br');
  if (!needsManualBrotli && lastRes.body) {
    // Only forward Content-Length when response isn't compressed, since fetch() decodes gzip/br streams
    const upstreamLen = !encoding ? lastRes.headers.get('content-length') : null;
    if (upstreamLen) {
      res.setHeader('Content-Length', upstreamLen);
    }
    res.status(lastRes.status);
    res.flushHeaders?.();
    const nodeStream = Readable.fromWeb(lastRes.body as any);
    const cleanup = () => {
      try { nodeStream.destroy(); } catch {}
    };
    req.on('close', cleanup);
    nodeStream.on('error', () => {
      if (!res.headersSent) res.status(502).end();
      else res.end();
    });
    nodeStream.pipe(res);
    return;
  }

  let buf = Buffer.from(await lastRes.arrayBuffer());
  if (needsManualBrotli && buf.length > 0) {
    try {
      buf = zlib.brotliDecompressSync(buf);
    } catch {}
  }
  res.setHeader('Content-Length', String(buf.length));
  return res.status(lastRes.status).send(buf);
}

export function attachWebProxyRoutes(app: express.Express) {
  app.get('/api/webproxy/health', (_req, res) => {
    setPermissiveProxyHeaders(res);
    res.json({ ok: true });
  });

  app.options(['/api/webproxy', '/api/webproxy/search', '/api/webproxy/health'], (_req, res) => {
    setPermissiveProxyHeaders(res);
    res.status(204).end();
  });

  // Live native web search (always returns HTTP 200 HTML so zero error screens appear)
  app.get('/api/webproxy/search', async (req, res) => {
    setPermissiveProxyHeaders(res);
    const query = String(req.query.q || '').trim().slice(0, 300);
    const sid = String(req.query.s || 'default').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32) || 'default';
    const hits = query ? await runLiveSearch(query) : [];
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(buildSearchPageHtml(query, hits, sid));
  });

  // Universal native HTTP/HTTPS reverse proxy
  app.all('/api/webproxy', async (req, res) => {
    setPermissiveProxyHeaders(res);
    const sid = String(req.query.s || 'default').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32) || 'default';
    const tokenParam = String(req.query.t || req.query.url || '').trim();
    const targetUrl = decodeProxyTarget(tokenParam);

    if (!targetUrl) {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.status(200).send(buildSearchPageHtml('', [], sid));
    }

    return handleProxiedTargetRequest(req, res, sid, targetUrl);
  });

  // Referer-based resolver for relative paths (e.g., document.write links or new URL('file', import.meta.url))
  // triggered inside /api/webproxy frames that land under /api/<relative> or root-relative paths
  app.use('/api', async (req, res, next) => {
    const p = req.path || '/';
    if (
      p === '/' ||
      p.startsWith('/webproxy') ||
      p.startsWith('/proxy/') ||
      p.startsWith('/swf') ||
      p.startsWith('/admin/') ||
      p.startsWith('/health') ||
      p.startsWith('/krillion') ||
      p.startsWith('/music') ||
      p.startsWith('/lyrics') ||
      p.startsWith('/invites') ||
      p.startsWith('/groups') ||
      p.startsWith('/chats') ||
      p.startsWith('/arcade') ||
      p.startsWith('/chess')
    ) {
      return next();
    }

    const referer = String(req.headers.referer || '');
    if (!referer.includes('/api/webproxy')) {
      return next();
    }

    try {
      const refUrl = new URL(referer);
      const refToken = (refUrl.searchParams.get('t') || refUrl.searchParams.get('url') || '').trim();
      const refSid =
        refUrl.searchParams.get('s')?.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32) || 'default';
      const refTarget = decodeProxyTarget(refToken);
      if (!refTarget) return next();

      const refParsed = new URL(refTarget);
      const relPath = req.originalUrl.replace(/^\/api\//, '');
      const isRootSite = refParsed.pathname === '/' || refParsed.pathname === '';
      const resolvedUrl =
        isRootSite &&
        !relPath.startsWith('vcsky/') &&
        !relPath.startsWith('vc-assets/') &&
        !relPath.startsWith('gta3-assets/') &&
        !relPath.startsWith('players/')
          ? new URL(req.originalUrl, refTarget).href
          : new URL(relPath, refTarget).href;
      if (!resolvedUrl.startsWith('http://') && !resolvedUrl.startsWith('https://')) {
        return next();
      }
      setPermissiveProxyHeaders(res);
      return await handleProxiedTargetRequest(req, res, refSid, resolvedUrl);
    } catch {
      return next();
    }
  });

  app.use(async (req, res, next) => {
    const p = req.path || '/';
    const referer = String(req.headers.referer || '');

    // Direct origin fallback for known WebAssembly assets if Safari Web Workers strip Referer query strings
    const gtaOriginFallback =
      p.startsWith('/web-gta/')
        ? 'https://sir-teo.github.io'
        : p.startsWith('/gta3-assets/') ||
            p.startsWith('/gta3sky/') ||
            p.startsWith('/games/gta3/') ||
            p.startsWith('/vcsky/') ||
            p.startsWith('/vc-assets/') ||
            p.startsWith('/games/vice-city/') ||
            p.startsWith('/players/')
          ? 'https://wasmarcade.org'
          : null;

    if (!referer.includes('/api/webproxy') && !gtaOriginFallback) {
      return next();
    }

    const isOwnStaticGame =
      p === '/games' ||
      p === '/games/' ||
      (p.startsWith('/games/') &&
        !p.startsWith('/games/vice-city/') &&
        !p.startsWith('/games/gta3/'));

    if (
      p === '/' ||
      p === '/index.html' ||
      p.startsWith('/api/') ||
      p.startsWith('/src/') ||
      p.startsWith('/@') ||
      p.startsWith('/node_modules/') ||
      p.startsWith('/assets/') ||
      p.startsWith('/music/') ||
      p.startsWith('/thumbnails/') ||
      p.startsWith('/favicon') ||
      isOwnStaticGame
    ) {
      return next();
    }

    try {
      let refSid = 'default';
      let resolvedUrl = '';

      if (referer.includes('/api/webproxy')) {
        const refUrl = new URL(referer);
        const refToken = (refUrl.searchParams.get('t') || refUrl.searchParams.get('url') || '').trim();
        refSid =
          refUrl.searchParams.get('s')?.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32) || 'default';
        const refTarget = decodeProxyTarget(refToken);
        if (refTarget) {
          resolvedUrl = new URL(req.originalUrl, refTarget).href;
        }
      }

      if (!resolvedUrl && gtaOriginFallback) {
        resolvedUrl = new URL(req.originalUrl, gtaOriginFallback).href;
      }

      if (!resolvedUrl || (!resolvedUrl.startsWith('http://') && !resolvedUrl.startsWith('https://'))) {
        return next();
      }
      setPermissiveProxyHeaders(res);
      return await handleProxiedTargetRequest(req, res, refSid, resolvedUrl);
    } catch {
      return next();
    }
  });
}
