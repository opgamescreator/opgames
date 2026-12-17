import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Home,
  Lock,
  Plus,
  X,
  Globe,
  Search,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { ThemeConfig } from '../services/themeStore';
import {
  buildProxyFrameUrl,
  isLikelyUrlInput,
  isStaticHostEnv,
  normalizeInputToTargetUrl
} from '../utils/proxyUrl';

interface ProxyBrowserViewProps {
  activeTheme?: ThemeConfig;
  initialUrlOrQuery?: string | null;
  onConsumeInitialUrl?: () => void;
}

interface BrowserTab {
  id: string;
  title: string;
  displayUrl: string;
  iframeSrc: string | null;
  iframeSrcDoc: string | null;
  history: {
    iframeSrc: string | null;
    iframeSrcDoc: string | null;
    displayUrl: string;
    title: string;
  }[];
  historyIndex: number;
  isLoading: boolean;
}

interface QuickBookmark {
  title: string;
  domain: string;
  url: string;
  tag: string;
}

const QUICK_BOOKMARKS: QuickBookmark[] = [
  { title: 'Krillion', domain: 'krillion.cc', url: 'https://krillion.cc/', tag: 'Daily Trivia' },
  { title: 'Size It Up', domain: 'magnitudle.com/size-it-up', url: 'https://magnitudle.com/size-it-up', tag: 'Estimation' },
  { title: 'Fermi', domain: 'fermi.gg', url: 'https://fermi.gg/', tag: 'Estimation' },
  { title: 'CoolMath Games', domain: 'coolmathgames.com', url: 'https://www.coolmathgames.com/', tag: 'Games' },
  { title: 'Poki', domain: 'poki.com', url: 'https://poki.com/', tag: 'Games' },
  { title: 'CrazyGames', domain: 'crazygames.com', url: 'https://www.crazygames.com/', tag: 'Games' },
  { title: 'YouTube', domain: 'youtube.com', url: 'https://www.youtube.com/', tag: 'Video' },
  { title: 'Wikipedia', domain: 'en.wikipedia.org', url: 'https://en.wikipedia.org/wiki/Main_Page', tag: 'Reference' },
  { title: 'GitHub', domain: 'github.com', url: 'https://github.com/', tag: 'Code' },
  { title: 'Scratch', domain: 'scratch.mit.edu', url: 'https://scratch.mit.edu/', tag: 'Create' },
  { title: 'Desmos', domain: 'desmos.com/calculator', url: 'https://www.desmos.com/calculator', tag: 'Tools' }
];

function createSessionId(): string {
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
    return 'ipad_session_1';
  }
}

function createEmptyTab(): BrowserTab {
  return {
    id: `btab_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    title: 'New Tab',
    displayUrl: '',
    iframeSrc: null,
    iframeSrcDoc: null,
    history: [{ iframeSrc: null, iframeSrcDoc: null, displayUrl: '', title: 'New Tab' }],
    historyIndex: 0,
    isLoading: false
  };
}

function escHtml(v: string): string {
  return v
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function decodeDuckDuckGoHref(rawHref: string): string {
  try {
    const parsed = new URL(rawHref, 'https://duckduckgo.com');
    if (parsed.hostname.endsWith('duckduckgo.com') && parsed.pathname.startsWith('/l/')) {
      const uddg = parsed.searchParams.get('uddg');
      if (uddg && (uddg.startsWith('http://') || uddg.startsWith('https://'))) {
        return uddg;
      }
    }
  } catch {}
  return rawHref;
}

function safeHttpUrl(rawUrl: string, baseUrl: string): string | null {
  const cleaned = rawUrl.trim();
  if (!cleaned) return null;
  const decoded = decodeDuckDuckGoHref(cleaned);
  try {
    const resolved = new URL(decoded, baseUrl);
    if (resolved.protocol !== 'http:' && resolved.protocol !== 'https:') {
      return null;
    }
    return resolved.href;
  } catch {
    return null;
  }
}

function buildStaticLoadingDoc(label: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  body {
    margin: 0; min-height: 100vh; display: flex; flex-direction: column;
    align-items: center; justify-content: center; background: #040a14; color: #cbd5e1;
    font-family: -apple-system, BlinkMacSystemFont, "Plus Jakarta Sans", sans-serif;
    text-align: center; padding: 24px;
  }
  .bar { width: 160px; height: 4px; background: rgba(255,255,255,0.08); border-radius: 99px; overflow: hidden; margin-top: 14px; }
  .fill { width: 55%; height: 100%; background: #10b981; animation: move 1s infinite ease-in-out; }
  @keyframes move { 0% { transform: translateX(-100%); } 100% { transform: translateX(200%); } }
</style>
</head>
<body>
  <div style="font-size:15px;font-weight:700;color:#f8fafc;">Loading ${escHtml(label)}...</div>
  <div class="bar"><div class="fill"></div></div>
</body>
</html>`;
}

function injectStaticNavBridge(html: string, baseUrl: string): string {
  const cleaned = html
    .replace(/<meta[^>]*http-equiv\s*=\s*["']?\s*(?:Content-Security-Policy(?:-Report-Only)?|X-Frame-Options)\s*["']?[^>]*>/gi, '')
    .replace(/<base\b[^>]*>/gi, '')
    .replace(/\s+(?:integrity|nonce)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');

  const bridge = `<base href="${escHtml(baseUrl)}" />
<style>
  body { background: #060d1a !important; color: #e2e8f0 !important; font-family: -apple-system, BlinkMacSystemFont, "Plus Jakarta Sans", sans-serif; padding: 16px 20px 48px; line-height: 1.6; max-width: 960px; margin: 0 auto; }
  a { color: #34d399 !important; }
  img { max-width: 100%; height: auto; border-radius: 8px; }
  table { border-color: rgba(255,255,255,0.14) !important; background: #0b1526 !important; color: #e2e8f0 !important; }
</style>
<script>
(function(){
  var BASE = ${JSON.stringify(baseUrl)};
  document.addEventListener('click', function(e) {
    var a = e.target;
    while (a && a.tagName !== 'A') a = a.parentElement;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#' || href.indexOf('javascript:') === 0) return;
    e.preventDefault();
    try {
      var abs = new URL(href, BASE).href;
      window.parent.postMessage({ type: 'owp:navigate', target: abs }, '*');
    } catch(err) {}
  }, true);
  document.addEventListener('submit', function(e) {
    var f = e.target;
    if (!f || f.tagName !== 'FORM') return;
    e.preventDefault();
    try {
      var action = f.getAttribute('action') || BASE;
      var abs = new URL(action, BASE);
      var fd = new FormData(f);
      fd.forEach(function(v, k) { abs.searchParams.append(k, String(v)); });
      window.parent.postMessage({ type: 'owp:navigate', target: abs.href }, '*');
    } catch(err) {}
  }, true);
})();
</script>`;

  if (/<head[^>]*>/i.test(cleaned)) {
    return cleaned.replace(/(<head[^>]*>)/i, `$1\n${bridge}`);
  }
  return bridge + cleaned;
}

interface StaticSearchResult {
  title: string;
  url: string;
  snippet: string;
  source: string;
}

function parseJinaDuckDuckGoMarkdown(md: string): StaticSearchResult[] {
  const results: StaticSearchResult[] = [];
  const seen = new Set<string>();
  const marker = md.indexOf('Markdown Content:');
  const body = marker >= 0 ? md.slice(marker + 17) : md;

  const headingRegex = /##\s+\[([^\]]+)\]\((https?:\/\/[^\s)]+)(?:\s+"[^"]*")?\)/g;
  const matches = [...body.matchAll(headingRegex)];

  for (let i = 0; i < matches.length; i++) {
    const m = matches[i];
    const title = m[1].replace(/\*\*/g, '').trim();
    const rawHref = m[2];
    const destUrl = safeHttpUrl(rawHref, 'https://duckduckgo.com');
    if (!destUrl) continue;
    try {
      const host = new URL(destUrl).hostname.toLowerCase();
      if (host.endsWith('duckduckgo.com')) continue;
    } catch {
      continue;
    }
    if (!title || seen.has(destUrl)) continue;
    seen.add(destUrl);

    const start = (m.index ?? 0) + m[0].length;
    const end = i + 1 < matches.length ? (matches[i + 1].index ?? body.length) : Math.min(body.length, start + 700);
    const segment = body
      .slice(start, end)
      .replace(/\[!\[[^\]]*\]\([^)]+\)\]\([^)]+\)/g, ' ')
      .replace(/!\[[^\]]*\]\([^)]+\)/g, ' ')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[*_`>#]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    let hostLabel = 'Web Result';
    try {
      hostLabel = new URL(destUrl).hostname.replace(/^www\./, '');
    } catch {}

    results.push({
      title,
      url: destUrl,
      snippet: segment.slice(0, 220),
      source: hostLabel
    });

    if (results.length >= 14) break;
  }

  return results;
}

async function fetchCorsSearchResults(query: string): Promise<StaticSearchResult[]> {
  const results: StaticSearchResult[] = [];
  const seen = new Set<string>();

  await Promise.allSettled([
    (async () => {
      const r = await fetch(
        `https://r.jina.ai/https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`,
        { signal: AbortSignal.timeout(7500) }
      );
      if (!r.ok) return;
      const md = await r.text();
      if (!md || md.trim().startsWith('{')) return;
      for (const hit of parseJinaDuckDuckGoMarkdown(md)) {
        if (!seen.has(hit.url)) {
          seen.add(hit.url);
          results.push(hit);
        }
      }
    })(),
    (async () => {
      const r = await fetch(
        `https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(query)}&limit=5&namespace=0&format=json&origin=*`,
        { signal: AbortSignal.timeout(5000) }
      );
      if (!r.ok) return;
      const data = (await r.json()) as [string, string[], string[], string[]];
      const titles = Array.isArray(data?.[1]) ? data[1] : [];
      const descs = Array.isArray(data?.[2]) ? data[2] : [];
      const urls = Array.isArray(data?.[3]) ? data[3] : [];
      for (let i = 0; i < titles.length; i++) {
        const u = urls[i];
        if (!u || seen.has(u)) continue;
        seen.add(u);
        results.push({
          title: titles[i],
          url: u,
          snippet: descs[i] || 'Wikipedia encyclopedia article',
          source: 'Wikipedia'
        });
      }
    })(),
    (async () => {
      const r = await fetch(
        `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1`,
        { signal: AbortSignal.timeout(5000) }
      );
      if (!r.ok) return;
      const data: any = await r.json();
      if (data?.AbstractURL && data?.AbstractText && !seen.has(data.AbstractURL)) {
        seen.add(data.AbstractURL);
        results.unshift({
          title: data.Heading || query,
          url: data.AbstractURL,
          snippet: data.AbstractText,
          source: data.AbstractSource || 'Instant Answer'
        });
      }
    })()
  ]);

  return results;
}

function buildStaticSearchDoc(query: string, hits: StaticSearchResult[]): string {
  const cards = hits.length
    ? hits
        .map(
          h => `
      <a class="card" href="${escHtml(h.url)}" data-nav="${escHtml(h.url)}">
        <div class="meta">${escHtml(h.source)} · ${escHtml(h.url)}</div>
        <div class="title">${escHtml(h.title)}</div>
        ${h.snippet ? `<div class="snip">${escHtml(h.snippet)}</div>` : ''}
      </a>`
        )
        .join('\n')
    : `<div class="card">
        <div class="title">${query ? `No web results found for "${escHtml(query)}"` : 'Native Web Search'}</div>
        <div class="snip">Enter any search keywords or website address above to browse directly.</div>
      </div>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 20px 16px 48px; background: #040a14; color: #e2e8f0;
    font-family: -apple-system, BlinkMacSystemFont, "Plus Jakarta Sans", sans-serif;
  }
  .wrap { max-width: 780px; margin: 0 auto; display: flex; flex-direction: column; gap: 12px; }
  .search-form { display: flex; gap: 8px; background: #0b1526; border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; padding: 6px; margin-bottom: 6px; }
  .search-form input { flex: 1; background: transparent; border: 0; color: #fff; font-size: 16px; padding: 8px; outline: none; min-width: 0; }
  .search-form button { background: #10b981; color: #042016; border: 0; border-radius: 9px; font-weight: 800; font-size: 13px; padding: 8px 18px; cursor: pointer; min-height: 40px; }
  .card {
    display: block; text-decoration: none; background: #0a1322; border: 1px solid rgba(255,255,255,0.08);
    border-radius: 14px; padding: 14px 16px; transition: border-color .15s;
  }
  .card:hover { border-color: rgba(16,185,129,0.55); background: #0d182b; }
  .meta { font-size: 11px; color: #34d399; margin-bottom: 4px; word-break: break-all; }
  .title { font-size: 15px; font-weight: 700; color: #f8fafc; margin-bottom: 4px; line-height: 1.35; }
  .snip { font-size: 13px; color: #94a3b8; line-height: 1.45; }
</style>
</head>
<body>
  <div class="wrap">
    <form class="search-form" id="sf">
      <input type="text" id="sq" value="${escHtml(query)}" placeholder="Search the web or enter a URL..." />
      <button type="submit">Go</button>
    </form>
    ${cards}
  </div>
  <script>
    document.getElementById('sf').addEventListener('submit', function(e) {
      e.preventDefault();
      var v = (document.getElementById('sq').value || '').trim();
      if (v) window.parent.postMessage({ type: 'owp:navigate', target: v }, '*');
    });
    document.addEventListener('click', function(e) {
      var a = e.target;
      while (a && !a.getAttribute('data-nav')) a = a.parentElement;
      if (!a) return;
      e.preventDefault();
      window.parent.postMessage({ type: 'owp:navigate', target: a.getAttribute('data-nav') }, '*');
    });
  </script>
</body>
</html>`;
}

function renderInlineMarkdown(line: string, baseUrl: string): string {
  const tokenRegex =
    /\[!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)\]\(([^)\s]+)(?:\s+"[^"]*")?\)|!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)|\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;

  let out = '';
  let lastIndex = 0;

  for (const m of line.matchAll(tokenRegex)) {
    const idx = m.index ?? 0;
    if (idx > lastIndex) {
      out += formatPlainSegment(line.slice(lastIndex, idx));
    }

    if (m[2] && m[3]) {
      // Linked image
      const imgHref = safeHttpUrl(m[2], baseUrl);
      const linkHref = safeHttpUrl(m[3], baseUrl);
      const alt = escHtml(m[1] || 'Image');
      if (linkHref && imgHref) {
        out += `<a class="inline-img-link" href="${escHtml(linkHref)}" data-nav="${escHtml(linkHref)}"><img src="${escHtml(imgHref)}" alt="${alt}" referrerpolicy="no-referrer" loading="lazy" onerror="this.style.display='none'" /></a>`;
      } else if (linkHref) {
        out += `<a href="${escHtml(linkHref)}" data-nav="${escHtml(linkHref)}">${alt || escHtml(linkHref)}</a>`;
      }
    } else if (m[5]) {
      // Standalone image
      const imgHref = safeHttpUrl(m[5], baseUrl);
      const alt = escHtml(m[4] || '');
      if (imgHref) {
        out += `<img src="${escHtml(imgHref)}" alt="${alt}" referrerpolicy="no-referrer" loading="lazy" onerror="this.style.display='none'" />`;
      }
    } else if (m[7]) {
      // Text link
      const linkHref = safeHttpUrl(m[7], baseUrl);
      const label = formatPlainSegment(m[6] || m[7]);
      if (linkHref && label.trim()) {
        out += `<a href="${escHtml(linkHref)}" data-nav="${escHtml(linkHref)}">${label}</a>`;
      }
    }

    lastIndex = idx + m[0].length;
  }

  if (lastIndex < line.length) {
    out += formatPlainSegment(line.slice(lastIndex));
  }

  return out;
}

function formatPlainSegment(raw: string): string {
  let escaped = escHtml(raw);
  escaped = escaped.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  escaped = escaped.replace(/`([^`]+)`/g, '<code>$1</code>');
  return escaped;
}

function renderJinaPageToHtml(
  markdownText: string,
  normalizedUrl: string,
  waybackUrl: string | null
): string {
  const titleMatch = markdownText.match(/^Title:\s*(.+)$/m);
  const pageTitle = titleMatch ? titleMatch[1].trim() : normalizedUrl;
  const marker = markdownText.indexOf('Markdown Content:');
  const rawBody = marker >= 0 ? markdownText.slice(marker + 17).trim() : markdownText.trim();

  const lines = rawBody.split('\n').slice(0, 650);
  const blocks: string[] = [];
  let inList = false;

  const closeList = () => {
    if (inList) {
      blocks.push('</ul>');
      inList = false;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      closeList();
      continue;
    }
    if (/^={3,}$|^-{3,}$/.test(line)) {
      closeList();
      blocks.push('<hr />');
      continue;
    }
    if (line.startsWith('### ')) {
      closeList();
      blocks.push(`<h3>${renderInlineMarkdown(line.slice(4), normalizedUrl)}</h3>`);
      continue;
    }
    if (line.startsWith('## ')) {
      closeList();
      blocks.push(`<h2>${renderInlineMarkdown(line.slice(3), normalizedUrl)}</h2>`);
      continue;
    }
    if (line.startsWith('# ')) {
      closeList();
      blocks.push(`<h1>${renderInlineMarkdown(line.slice(2), normalizedUrl)}</h1>`);
      continue;
    }
    if (line.startsWith('* ') || line.startsWith('- ') || line.startsWith('+ ')) {
      if (!inList) {
        blocks.push('<ul>');
        inList = true;
      }
      blocks.push(`<li>${renderInlineMarkdown(line.slice(2), normalizedUrl)}</li>`);
      continue;
    }
    closeList();
    blocks.push(`<p>${renderInlineMarkdown(line, normalizedUrl)}</p>`);
  }
  closeList();

  let hostLabel = normalizedUrl;
  try {
    hostLabel = new URL(normalizedUrl).hostname.replace(/^www\./, '');
  } catch {}

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escHtml(pageTitle)}</title>
<style>
  * { box-sizing: border-box; }
  body {
    margin: 0; background: #040a14; color: #e2e8f0;
    font-family: -apple-system, BlinkMacSystemFont, "Plus Jakarta Sans", sans-serif;
    line-height: 1.55; padding-bottom: 56px;
  }
  .topbar {
    position: sticky; top: 0; z-index: 20;
    display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
    background: rgba(8, 15, 29, 0.95); backdrop-filter: blur(8px);
    border-bottom: 1px solid rgba(255,255,255,0.1); padding: 10px 16px;
  }
  .site-meta { font-size: 12px; color: #94a3b8; font-weight: 600; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .site-meta strong { color: #f8fafc; }
  .top-actions { display: flex; gap: 8px; flex-shrink: 0; }
  .tbtn {
    border: 1px solid rgba(255,255,255,0.14); background: #0f1e36; color: #f8fafc;
    border-radius: 9px; padding: 7px 12px; font-size: 12px; font-weight: 700; cursor: pointer;
    min-height: 36px;
  }
  .tbtn.pri { background: #10b981; color: #042016; border: 0; font-weight: 800; }
  .content { max-width: 920px; margin: 0 auto; padding: 20px 18px; overflow-wrap: break-word; }
  h1 { font-size: 24px; color: #f8fafc; margin: 14px 0 10px; line-height: 1.25; }
  h2 { font-size: 19px; color: #f8fafc; margin: 20px 0 8px; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 6px; }
  h3 { font-size: 16px; color: #cbd5e1; margin: 14px 0 6px; }
  p { margin: 8px 0; color: #cbd5e1; font-size: 14px; }
  a { color: #34d399; text-decoration: none; font-weight: 600; }
  a:hover { text-decoration: underline; }
  ul { margin: 8px 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px; }
  li { color: #cbd5e1; font-size: 14px; }
  img { max-width: 100%; max-height: 220px; object-fit: cover; border-radius: 10px; margin: 6px 6px 6px 0; vertical-align: middle; background: #0b1526; }
  .inline-img-link { display: inline-block; }
  code { background: #0b1526; padding: 2px 6px; border-radius: 5px; font-size: 12px; color: #38bdf8; }
  hr { border: 0; border-top: 1px solid rgba(255,255,255,0.1); margin: 16px 0; }
</style>
</head>
<body>
  <div class="topbar">
    <div class="site-meta"><strong>${escHtml(hostLabel)}</strong> · ${escHtml(pageTitle)}</div>
    <div class="top-actions">
      ${
        waybackUrl
          ? `<button type="button" class="tbtn pri" id="wbBtn">Visual Archive View</button>`
          : ''
      }
      <button type="button" class="tbtn" id="srchBtn">Web Search</button>
    </div>
  </div>
  <div class="content">
    ${blocks.join('\n') || `<p>Loaded ${escHtml(normalizedUrl)}.</p>`}
  </div>
  <script>
    var wb = document.getElementById('wbBtn');
    if (wb) wb.addEventListener('click', function() {
      window.parent.postMessage({
        type: 'owp:open-wayback',
        url: ${JSON.stringify(waybackUrl || '')},
        displayUrl: ${JSON.stringify(normalizedUrl)},
        title: ${JSON.stringify(pageTitle)}
      }, '*');
    });
    document.getElementById('srchBtn').addEventListener('click', function() {
      window.parent.postMessage({ type: 'owp:navigate', target: ${JSON.stringify(hostLabel.split('.')[0] || hostLabel)} }, '*');
    });
    document.addEventListener('click', function(e) {
      var a = e.target;
      while (a && !a.getAttribute('data-nav')) a = a.parentElement;
      if (!a) return;
      e.preventDefault();
      window.parent.postMessage({ type: 'owp:navigate', target: a.getAttribute('data-nav') }, '*');
    });
  </script>
</body>
</html>`;
}

async function lookupWaybackCors(targetUrl: string): Promise<string | null> {
  try {
    const r = await fetch(
      `https://archive.org/wayback/available?url=${encodeURIComponent(targetUrl)}`,
      { signal: AbortSignal.timeout(5000) }
    );
    if (!r.ok) return null;
    const data: any = await r.json();
    const closest = data?.archived_snapshots?.closest;
    if (closest?.available && typeof closest.url === 'string') {
      return closest.url.replace(/^http:\/\//, 'https://');
    }
  } catch {}
  return null;
}

export const ProxyBrowserView: React.FC<ProxyBrowserViewProps> = ({
  activeTheme,
  initialUrlOrQuery,
  onConsumeInitialUrl
}) => {
  const [sid] = useState<string>(() => createSessionId());
  const [tabs, setTabs] = useState<BrowserTab[]>(() => [createEmptyTab()]);
  const [activeTabId, setActiveTabId] = useState<string>(() => tabs[0]?.id || '');
  const [addressInput, setAddressInput] = useState('');
  const [startSearchInput, setStartSearchInput] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [backendAvailable, setBackendAvailable] = useState<boolean | null>(() =>
    isStaticHostEnv() ? false : null
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const activeTab = tabs.find(t => t.id === activeTabId) || tabs[0];
  const accent = activeTheme?.accent || '#10b981';
  const accentText = activeTheme?.accentText || '#032016';
  const cardBg = activeTheme?.bgCard || '#080f1d';
  const headerBg = activeTheme?.bgHeader || '#040a14';
  const bgPrimary = activeTheme?.bgPrimary || '#020810';
  const border = activeTheme?.border || 'rgba(255, 255, 255, 0.1)';

  const checkBackend = useCallback(async (): Promise<boolean> => {
    if (isStaticHostEnv()) {
      setBackendAvailable(false);
      return false;
    }
    try {
      const r = await fetch('/api/webproxy/health', {
        cache: 'no-store',
        signal: AbortSignal.timeout(3500)
      });
      const ct = (r.headers.get('content-type') || '').toLowerCase();
      if (!r.ok || !ct.includes('application/json')) {
        setBackendAvailable(false);
        return false;
      }
      const data = await r.json();
      const ok = Boolean(data?.ok);
      setBackendAvailable(ok);
      return ok;
    } catch {
      setBackendAvailable(false);
      return false;
    }
  }, []);

  useEffect(() => {
    void checkBackend();
  }, [checkBackend]);

  useEffect(() => {
    setAddressInput(activeTab?.displayUrl || '');
  }, [activeTab?.id, activeTab?.displayUrl]);

  const loadStaticBrowserContent = useCallback(
    async (tabId: string, rawInput: string) => {
      const trimmed = rawInput.trim();
      const isUrl = isLikelyUrlInput(trimmed);
      const normalizedUrl = isUrl
        ? /^https?:\/\//i.test(trimmed)
          ? trimmed
          : `https://${trimmed}`
        : '';

      const displayUrl = isUrl ? normalizedUrl : `search://${trimmed}`;
      const title = isUrl
        ? (() => {
            try {
              return new URL(normalizedUrl).hostname.replace(/^www\./, '');
            } catch {
              return normalizedUrl;
            }
          })()
        : trimmed
        ? `${trimmed} — Search`
        : 'Web Search';

      const loadingDoc = buildStaticLoadingDoc(title);
      setTabs(prev =>
        prev.map(tab => {
          if (tab.id !== tabId) return tab;
          const nextHist = tab.history.slice(0, tab.historyIndex + 1).concat({
            iframeSrc: null,
            iframeSrcDoc: loadingDoc,
            displayUrl,
            title
          });
          return {
            ...tab,
            title,
            displayUrl,
            iframeSrc: null,
            iframeSrcDoc: loadingDoc,
            history: nextHist,
            historyIndex: nextHist.length - 1,
            isLoading: true
          };
        })
      );
      setAddressInput(displayUrl);

      if (!isUrl) {
        const hits = trimmed ? await fetchCorsSearchResults(trimmed) : [];
        const finalDoc = buildStaticSearchDoc(trimmed, hits);
        setTabs(prev =>
          prev.map(tab => {
            if (tab.id !== tabId) return tab;
            const updatedHist = tab.history.map((h, i) =>
              i === tab.historyIndex ? { ...h, iframeSrcDoc: finalDoc } : h
            );
            return {
              ...tab,
              iframeSrcDoc: finalDoc,
              history: updatedHist,
              isLoading: false
            };
          })
        );
        return;
      }

      // 1. Wikipedia REST API over CORS
      try {
        const parsed = new URL(normalizedUrl);
        if (parsed.hostname.endsWith('wikipedia.org') && parsed.pathname.startsWith('/wiki/')) {
          const slug = parsed.pathname.slice(6);
          const wr = await fetch(
            `https://${parsed.hostname}/api/rest_v1/page/html/${encodeURIComponent(slug)}`,
            { signal: AbortSignal.timeout(6500) }
          );
          if (wr.ok) {
            const finalDoc = injectStaticNavBridge(await wr.text(), normalizedUrl);
            setTabs(prev =>
              prev.map(tab => {
                if (tab.id !== tabId) return tab;
                const updatedHist = tab.history.map((h, i) =>
                  i === tab.historyIndex ? { ...h, iframeSrcDoc: finalDoc } : h
                );
                return {
                  ...tab,
                  iframeSrcDoc: finalDoc,
                  history: updatedHist,
                  isLoading: false
                };
              })
            );
            return;
          }
        }
      } catch {}

      // 2. Parallel keyless reader fetch + archive snapshot lookup
      const [jinaRes, waybackUrl] = await Promise.all([
        (async () => {
          try {
            const r = await fetch(`https://r.jina.ai/${normalizedUrl}`, {
              signal: AbortSignal.timeout(9000)
            });
            if (!r.ok) return null;
            const txt = await r.text();
            if (!txt || txt.trim().startsWith('{') || txt.length < 60) return null;
            return txt;
          } catch {
            return null;
          }
        })(),
        lookupWaybackCors(normalizedUrl)
      ]);

      if (jinaRes) {
        const finalDoc = renderJinaPageToHtml(jinaRes, normalizedUrl, waybackUrl);
        setTabs(prev =>
          prev.map(tab => {
            if (tab.id !== tabId) return tab;
            const updatedHist = tab.history.map((h, i) =>
              i === tab.historyIndex ? { ...h, iframeSrcDoc: finalDoc } : h
            );
            return {
              ...tab,
              iframeSrcDoc: finalDoc,
              history: updatedHist,
              isLoading: false
            };
          })
        );
        return;
      }

      if (waybackUrl) {
        setTabs(prev =>
          prev.map(tab => {
            if (tab.id !== tabId) return tab;
            const updatedHist = tab.history.map((h, i) =>
              i === tab.historyIndex ? { ...h, iframeSrc: waybackUrl, iframeSrcDoc: null } : h
            );
            return {
              ...tab,
              iframeSrc: waybackUrl,
              iframeSrcDoc: null,
              history: updatedHist,
              isLoading: true
            };
          })
        );
        return;
      }

      // 3. Fallback: live web search index for that site's topic/domain
      const hostQuery = (() => {
        try {
          return new URL(normalizedUrl).hostname.replace(/^www\./, '').split('.')[0];
        } catch {
          return trimmed;
        }
      })();
      const hits = await fetchCorsSearchResults(hostQuery);
      const fallbackDoc = buildStaticSearchDoc(hostQuery, hits);
      setTabs(prev =>
        prev.map(tab => {
          if (tab.id !== tabId) return tab;
          const updatedHist = tab.history.map((h, i) =>
            i === tab.historyIndex ? { ...h, iframeSrcDoc: fallbackDoc } : h
          );
          return {
            ...tab,
            iframeSrcDoc: fallbackDoc,
            history: updatedHist,
            isLoading: false
          };
        })
      );
    },
    []
  );

  const navigateTab = useCallback(
    async (tabId: string, rawInput: string) => {
      let hasBackend = backendAvailable;
      if (hasBackend === null) {
        hasBackend = await checkBackend();
      }

      if (!hasBackend) {
        void loadStaticBrowserContent(tabId, rawInput);
        return;
      }

      const resolved = normalizeInputToTargetUrl(rawInput, sid, '');
      const nextTitle = resolved.isSearch
        ? resolved.query
          ? `${resolved.query} — Search`
          : 'Web Search'
        : (() => {
            try {
              return new URL(resolved.displayUrl).hostname.replace(/^www\./, '');
            } catch {
              return resolved.displayUrl;
            }
          })();

      setTabs(prev =>
        prev.map(tab => {
          if (tab.id !== tabId) return tab;
          const baseHistory = tab.history.slice(0, tab.historyIndex + 1);
          const nextEntry = {
            iframeSrc: resolved.iframeSrc,
            iframeSrcDoc: null,
            displayUrl: resolved.displayUrl,
            title: nextTitle
          };
          const nextHistory = [...baseHistory, nextEntry];
          return {
            ...tab,
            title: nextTitle,
            displayUrl: resolved.displayUrl,
            iframeSrc: resolved.iframeSrc,
            iframeSrcDoc: null,
            history: nextHistory,
            historyIndex: nextHistory.length - 1,
            isLoading: true
          };
        })
      );
      setAddressInput(resolved.displayUrl);
    },
    [backendAvailable, checkBackend, loadStaticBrowserContent, sid]
  );

  useEffect(() => {
    if (!initialUrlOrQuery || !activeTab) return;
    void navigateTab(activeTab.id, initialUrlOrQuery);
    onConsumeInitialUrl?.();
  }, [initialUrlOrQuery, activeTab, navigateTab, onConsumeInitialUrl]);

  const openNewTab = useCallback(
    (initialTarget?: string) => {
      const fresh = createEmptyTab();
      setTabs(prev => [...prev, fresh]);
      setActiveTabId(fresh.id);
      if (initialTarget) {
        setTimeout(() => {
          void navigateTab(fresh.id, initialTarget);
        }, 0);
      }
    },
    [navigateTab]
  );

  const closeTab = (tabId: string) => {
    if (tabs.length <= 1) {
      const reset = createEmptyTab();
      setTabs([reset]);
      setActiveTabId(reset.id);
      return;
    }
    const idx = tabs.findIndex(t => t.id === tabId);
    const nextTabs = tabs.filter(t => t.id !== tabId);
    setTabs(nextTabs);
    if (activeTabId === tabId) {
      const nextActive = nextTabs[Math.max(0, idx - 1)] || nextTabs[0];
      setActiveTabId(nextActive.id);
    }
  };

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (!iframeRef.current || event.source !== iframeRef.current.contentWindow) {
        return;
      }
      const data = event.data;
      if (!data || typeof data !== 'object') return;

      if (
        data.type === 'owp:open-wayback' &&
        typeof data.url === 'string' &&
        data.url.startsWith('https://web.archive.org/') &&
        activeTab
      ) {
        const display = typeof data.displayUrl === 'string' ? data.displayUrl : data.url;
        const nextTitle = typeof data.title === 'string' && data.title.trim() ? data.title.trim() : activeTab.title;
        setTabs(prev =>
          prev.map(tab => {
            if (tab.id !== activeTab.id) return tab;
            const nextHistory = tab.history.slice(0, tab.historyIndex + 1).concat({
              iframeSrc: data.url,
              iframeSrcDoc: null,
              displayUrl: display,
              title: nextTitle
            });
            return {
              ...tab,
              title: nextTitle,
              displayUrl: display,
              iframeSrc: data.url,
              iframeSrcDoc: null,
              history: nextHistory,
              historyIndex: nextHistory.length - 1,
              isLoading: true
            };
          })
        );
        return;
      }

      if (data.type === 'owp:navigate' && typeof data.target === 'string' && activeTab) {
        void navigateTab(activeTab.id, data.target);
        return;
      }

      if (data.type === 'owp:open' && typeof data.url === 'string' && data.url.startsWith('http')) {
        openNewTab(data.url);
        return;
      }

      if (data.type === 'owp:state' && backendAvailable !== false) {
        const nextUrl = typeof data.url === 'string' ? data.url : '';
        const nextTitle = typeof data.title === 'string' && data.title.trim() ? data.title.trim() : nextUrl;
        setTabs(prev =>
          prev.map(tab => {
            if (tab.id !== activeTab?.id) return tab;
            const currentEntry = tab.history[tab.historyIndex];
            const urlChanged = Boolean(nextUrl && nextUrl !== tab.displayUrl && nextUrl !== currentEntry?.displayUrl);
            if (!urlChanged) {
              return {
                ...tab,
                title: nextTitle || tab.title,
                isLoading: false
              };
            }
            const nextSrc = nextUrl.startsWith('search://')
              ? `/api/webproxy/search?q=${encodeURIComponent(nextUrl.slice(9))}&s=${encodeURIComponent(sid)}`
              : buildProxyFrameUrl(nextUrl, sid, '');
            const nextHistory = tab.history.slice(0, tab.historyIndex + 1).concat({
              iframeSrc: nextSrc,
              iframeSrcDoc: null,
              displayUrl: nextUrl,
              title: nextTitle
            });
            return {
              ...tab,
              title: nextTitle,
              displayUrl: nextUrl,
              history: nextHistory,
              historyIndex: nextHistory.length - 1,
              isLoading: false
            };
          })
        );
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [activeTab, backendAvailable, navigateTab, openNewTab, sid]);

  useEffect(() => {
    if (!activeTab?.isLoading) return;
    const stalledTabId = activeTab.id;
    const timer = window.setTimeout(() => {
      setTabs(prev =>
        prev.map(t => (t.id === stalledTabId && t.isLoading ? { ...t, isLoading: false } : t))
      );
    }, 12000);
    return () => window.clearTimeout(timer);
  }, [activeTab?.id, activeTab?.isLoading]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const canGoBack = (activeTab?.historyIndex || 0) > 0;
  const canGoForward = activeTab ? activeTab.historyIndex < activeTab.history.length - 1 : false;

  const handleBack = () => {
    if (!activeTab || !canGoBack) return;
    const nextIdx = activeTab.historyIndex - 1;
    const target = activeTab.history[nextIdx];
    setTabs(prev =>
      prev.map(t =>
        t.id === activeTab.id
          ? {
              ...t,
              historyIndex: nextIdx,
              iframeSrc: target.iframeSrc,
              iframeSrcDoc: target.iframeSrcDoc,
              displayUrl: target.displayUrl,
              title: target.title,
              isLoading: Boolean(target.iframeSrc)
            }
          : t
      )
    );
  };

  const handleForward = () => {
    if (!activeTab || !canGoForward) return;
    const nextIdx = activeTab.historyIndex + 1;
    const target = activeTab.history[nextIdx];
    setTabs(prev =>
      prev.map(t =>
        t.id === activeTab.id
          ? {
              ...t,
              historyIndex: nextIdx,
              iframeSrc: target.iframeSrc,
              iframeSrcDoc: target.iframeSrcDoc,
              displayUrl: target.displayUrl,
              title: target.title,
              isLoading: Boolean(target.iframeSrc)
            }
          : t
      )
    );
  };

  const handleGoHome = () => {
    if (!activeTab) return;
    setTabs(prev =>
      prev.map(t => {
        if (t.id !== activeTab.id) return t;
        const baseHistory = t.history.slice(0, t.historyIndex + 1);
        const homeEntry = { iframeSrc: null, iframeSrcDoc: null, displayUrl: '', title: 'New Tab' };
        const nextHistory = [...baseHistory, homeEntry];
        return {
          ...t,
          title: 'New Tab',
          displayUrl: '',
          iframeSrc: null,
          iframeSrcDoc: null,
          history: nextHistory,
          historyIndex: nextHistory.length - 1,
          isLoading: false
        };
      })
    );
    setAddressInput('');
  };

  const handleReload = () => {
    if (!activeTab) return;
    if (activeTab.iframeSrc) {
      setTabs(prev => prev.map(t => (t.id === activeTab.id ? { ...t, isLoading: true } : t)));
      setReloadNonce(n => n + 1);
    } else if (activeTab.displayUrl) {
      void navigateTab(activeTab.id, activeTab.displayUrl);
    }
  };

  const handleToggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const handleSubmitOmnibar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTab) return;
    void navigateTab(activeTab.id, addressInput);
  };

  const handleSubmitStartSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTab || !startSearchInput.trim()) return;
    void navigateTab(activeTab.id, startSearchInput);
    setStartSearchInput('');
  };

  const hasActivePage = Boolean(activeTab?.iframeSrc || activeTab?.iframeSrcDoc);

  return (
    <div
      ref={containerRef}
      className="flex-1 flex flex-col h-full min-h-[calc(100vh-4.5rem)] w-full overflow-hidden select-text"
      style={{ backgroundColor: bgPrimary }}
    >
      {/* Tab Strip */}
      <div
        className="flex items-center gap-1.5 px-3 pt-2.5 pb-1.5 border-b overflow-x-auto scrollbar-none shrink-0"
        style={{ backgroundColor: headerBg, borderColor: border }}
      >
        {tabs.map(tab => {
          const isCurrent = tab.id === activeTab?.id;
          return (
            <div
              key={tab.id}
              onClick={() => setActiveTabId(tab.id)}
              className={`group flex items-center gap-2 px-3 h-10 rounded-xl border text-xs font-semibold cursor-pointer transition-colors shrink-0 max-w-[190px] ${
                isCurrent ? 'text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
              style={{
                backgroundColor: isCurrent ? cardBg : 'transparent',
                borderColor: isCurrent ? activeTheme?.borderActive || accent : border
              }}
            >
              <Globe className="w-3.5 h-3.5 shrink-0" style={{ color: isCurrent ? accent : undefined }} />
              <span className="truncate whitespace-nowrap">{tab.title}</span>
              <button
                type="button"
                onClick={e => {
                  e.stopPropagation();
                  closeTab(tab.id);
                }}
                className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/10 shrink-0 cursor-pointer"
                aria-label="Close tab"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          );
        })}

        <button
          type="button"
          onClick={() => openNewTab()}
          className="h-10 w-10 rounded-xl border flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          style={{ borderColor: border, backgroundColor: cardBg }}
          title="New Proxy Tab"
          aria-label="New Proxy Tab"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation & Address Bar */}
      <div
        className="flex items-center gap-2 px-3 py-2 border-b shrink-0"
        style={{ backgroundColor: headerBg, borderColor: border }}
      >
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleBack}
            disabled={!canGoBack}
            className="h-11 w-11 rounded-xl border flex items-center justify-center text-slate-200 hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            style={{ borderColor: border, backgroundColor: cardBg }}
            title="Back"
            aria-label="Back"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleForward}
            disabled={!canGoForward}
            className="h-11 w-11 rounded-xl border flex items-center justify-center text-slate-200 hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            style={{ borderColor: border, backgroundColor: cardBg }}
            title="Forward"
            aria-label="Forward"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleReload}
            disabled={!hasActivePage}
            className="h-11 w-11 rounded-xl border flex items-center justify-center text-slate-200 hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            style={{ borderColor: border, backgroundColor: cardBg }}
            title="Reload"
            aria-label="Reload"
          >
            <RotateCw className={`w-4 h-4 ${activeTab?.isLoading ? 'animate-spin' : ''}`} />
          </button>
          <button
            type="button"
            onClick={handleGoHome}
            className="h-11 w-11 rounded-xl border flex items-center justify-center text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
            style={{ borderColor: border, backgroundColor: cardBg }}
            title="Browser Home"
            aria-label="Browser Home"
          >
            <Home className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmitOmnibar} className="flex-1 min-w-0">
          <div
            className="flex items-center h-11 rounded-xl border px-3 gap-2"
            style={{ backgroundColor: cardBg, borderColor: border }}
          >
            <Lock className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} />
            <input
              type="text"
              value={addressInput}
              onChange={e => setAddressInput(e.target.value)}
              onFocus={e => e.currentTarget.select()}
              placeholder="Search the web or enter any URL (e.g. poki.com, youtube.com)..."
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              className="flex-1 min-w-0 bg-transparent text-[16px] sm:text-sm text-white placeholder-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer"
              style={{ backgroundColor: accent, color: accentText }}
            >
              Go
            </button>
          </div>
        </form>

        <button
          type="button"
          onClick={handleToggleFullscreen}
          className="h-11 w-11 rounded-xl border flex items-center justify-center text-slate-200 hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          style={{ borderColor: border, backgroundColor: cardBg }}
          title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen Browser'}
          aria-label="Toggle Fullscreen"
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>

      {activeTab?.isLoading && (
        <div className="h-0.5 w-full bg-white/5 overflow-hidden shrink-0">
          <div className="h-full w-1/2 animate-pulse" style={{ backgroundColor: accent }} />
        </div>
      )}

      {/* Viewport */}
      <div className="flex-1 min-h-0 relative flex flex-col overflow-hidden">
        {activeTab?.iframeSrcDoc ? (
          <iframe
            key={`${activeTab.id}-doc-${reloadNonce}`}
            ref={iframeRef}
            srcDoc={activeTab.iframeSrcDoc}
            title={activeTab.title || 'Web Browser Viewport'}
            onLoad={() => {
              setTabs(prev =>
                prev.map(t => (t.id === activeTab.id ? { ...t, isLoading: false } : t))
              );
            }}
            sandbox="allow-scripts allow-forms allow-downloads allow-modals allow-popups allow-presentation"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            allowFullScreen
            className="w-full h-full flex-1 border-0 bg-[#040a14]"
          />
        ) : activeTab?.iframeSrc ? (
          <iframe
            key={`${activeTab.id}-${reloadNonce}`}
            ref={iframeRef}
            src={activeTab.iframeSrc}
            title={activeTab.title || 'Web Browser Viewport'}
            onLoad={() => {
              setTabs(prev =>
                prev.map(t => (t.id === activeTab.id ? { ...t, isLoading: false } : t))
              );
            }}
            sandbox="allow-scripts allow-forms allow-downloads allow-modals allow-popups allow-presentation"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            allowFullScreen
            className="w-full h-full flex-1 border-0 bg-[#040a14]"
          />
        ) : (
          <div className="flex-1 overflow-y-auto p-6 md:p-10 flex flex-col items-center justify-center">
            <div className="w-full max-w-3xl flex flex-col gap-8">
              <div className="flex flex-col items-center text-center gap-3">
                <div
                  className="w-14 h-14 rounded-2xl border flex items-center justify-center"
                  style={{
                    backgroundColor: activeTheme?.accentBadge || 'rgba(16, 185, 129, 0.14)',
                    borderColor: activeTheme?.borderActive || accent,
                    color: accent
                  }}
                >
                  <Globe className="w-7 h-7" />
                </div>
                <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                  Private Server Web Browser
                </h1>
                <p className="text-sm text-slate-400 max-w-lg leading-relaxed">
                  Browse websites and search the web cleanly inside your app with encoded links built for restricted iPad networks.
                </p>
              </div>

              <form onSubmit={handleSubmitStartSearch} className="w-full">
                <div
                  className="flex items-center rounded-2xl border p-2 gap-2 shadow-xl"
                  style={{ backgroundColor: cardBg, borderColor: border }}
                >
                  <Search className="w-5 h-5 text-slate-400 ml-2 shrink-0" />
                  <input
                    type="text"
                    value={startSearchInput}
                    onChange={e => setStartSearchInput(e.target.value)}
                    placeholder="Search the web or type a website address..."
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    className="flex-1 min-w-0 bg-transparent py-2 px-1 text-[16px] sm:text-sm text-white placeholder-slate-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer"
                    style={{ backgroundColor: accent, color: accentText }}
                  >
                    Browse
                  </button>
                </div>
              </form>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                  <span className="font-semibold text-slate-300">Quick Launch Sites</span>
                  <span>Runs directly inside your browser</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {QUICK_BOOKMARKS.map(item => (
                    <button
                      key={item.url}
                      type="button"
                      onClick={() => activeTab && void navigateTab(activeTab.id, item.url)}
                      className="p-4 rounded-2xl border text-left transition-colors hover:bg-white/5 flex flex-col gap-1.5 cursor-pointer min-h-[76px]"
                      style={{ backgroundColor: cardBg, borderColor: border }}
                    >
                      <span className="text-sm font-bold text-white truncate">{item.title}</span>
                      <span className="text-xs text-slate-400 truncate">
                        {item.domain} · {item.tag}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
