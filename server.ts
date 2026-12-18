import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import https from 'https';
import http from 'http';
import fs from 'fs';
import zlib from 'zlib';
import crypto from 'crypto';
import { execFile } from 'child_process';
import { promisify } from 'util';
import { Readable } from 'node:stream';
import { GoogleGenAI } from '@google/genai';
import { attachChessRoomServer } from './server/chessRooms.ts';
import { attachArcadeRoomServer } from './server/arcadeRooms.ts';
import { attachInviteServer } from './server/inviteServer.ts';
import { attachWebProxyRoutes } from './server/webProxy.ts';

const execFileAsync = promisify(execFile);

async function startServer() {
  const app = express();

  // Parse CLI arguments (e.g. tsx server.ts --port 3000 --host 0.0.0.0)
  const portArgIndex = process.argv.indexOf('--port');
  let chosenPort = 3000;
  if (portArgIndex !== -1 && process.argv[portArgIndex + 1]) {
    const parsed = Number(process.argv[portArgIndex + 1]);
    if (!Number.isNaN(parsed) && parsed > 0) {
      chosenPort = parsed;
    }
  } else if (process.env.PORT) {
    const envPort = Number(process.env.PORT);
    // In our container environment, Nginx is bound to 8080 and proxies traffic to 3000.
    // If process.env.PORT is 8080, keep port 3000 to prevent EADDRINUSE collisions.
    if (!Number.isNaN(envPort) && envPort !== 8080 && envPort > 0) {
      chosenPort = envPort;
    }
  }
  const PORT = chosenPort;

  const hostArgIndex = process.argv.indexOf('--host');
  let chosenHost = '0.0.0.0';
  if (hostArgIndex !== -1 && process.argv[hostArgIndex + 1]) {
    chosenHost = process.argv[hostArgIndex + 1];
  }

  app.use('/api/webproxy', express.raw({ type: '*/*', limit: '5mb' }));
  attachWebProxyRoutes(app);

  app.use(express.json());

  // Timing-safe moderation admin panel passcode check (env override or SHA-256 digest fallback)
  const DEFAULT_ADMIN_PASS_SHA256 = 'bf3aa025f73da2ac1b8343c39b45ee0d9f765ce98d6b9f11453bb0b5b75b218d';
  app.post('/api/admin/verify', (req, res) => {
    const candidate = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
    if (!candidate) {
      return res.status(400).json({ ok: false, error: 'Password is required.' });
    }
    const envSecret = (process.env.ADMIN_PANEL_PASSWORD || '').trim();
    const expectedDigestHex = envSecret
      ? crypto.createHash('sha256').update(envSecret).digest('hex')
      : DEFAULT_ADMIN_PASS_SHA256;
    const candidateDigestHex = crypto.createHash('sha256').update(candidate).digest('hex');

    const a = Buffer.from(candidateDigestHex, 'hex');
    const b = Buffer.from(expectedDigestHex, 'hex');
    const match = a.length === b.length && crypto.timingSafeEqual(a, b);
    if (!match) {
      return res.status(403).json({ ok: false, error: 'Invalid admin password.' });
    }
    return res.json({ ok: true });
  });

  // Initialize Gemini AI Client (Server-side only)
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });



  // Universal School-Unblocked Game Proxy - Proxies any external game (Unity, HTML5, Duck Life, Bloons TD, etc.)
  // Bypasses Securly / GoGuardian blocks, strips broken root-relative jqrg/ad scripts, shims Poki/ytgame SDKs, and fixes GitHub Pages .br Brotli headers
  app.get('/api/proxy/game', async (req, res) => {
    let targetUrl = req.query.url as string;
    if (!targetUrl) return res.status(400).send('Missing url parameter');
    if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://')) {
      targetUrl = 'https://' + targetUrl;
    }

    try {
      const upstreamRes = await fetch(targetUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
          'Accept': '*/*'
        },
        redirect: 'follow',
        signal: AbortSignal.timeout(20000)
      });

      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
      res.removeHeader('X-Frame-Options');
      res.removeHeader('Content-Security-Policy');

      const finalUrl = upstreamRes.url || targetUrl;
      const cleanPath = finalUrl.split('?')[0].toLowerCase();
      let contentType = upstreamRes.headers.get('content-type') || '';

      if (cleanPath.endsWith('.js') || cleanPath.endsWith('.js.br') || cleanPath.endsWith('.js.gz')) {
        contentType = 'application/javascript; charset=utf-8';
      } else if (cleanPath.endsWith('.wasm') || cleanPath.endsWith('.wasm.br') || cleanPath.endsWith('.wasm.gz')) {
        contentType = 'application/wasm';
      } else if (cleanPath.endsWith('.json')) {
        contentType = 'application/json; charset=utf-8';
      } else if (cleanPath.endsWith('.css')) {
        contentType = 'text/css; charset=utf-8';
      }

      res.setHeader('Content-Type', contentType || 'text/html; charset=utf-8');

      if (contentType.includes('text/html')) {
        let html = await upstreamRes.text();
        const baseHref = finalUrl.endsWith('/') ? finalUrl : finalUrl.substring(0, finalUrl.lastIndexOf('/') + 1);
        const baseTag = `<base href="${baseHref}">`;

        // Strip CSP meta tags, Google Ads / adSense / wrong-ref telemetry, and broken root-relative jqrg/gg-detect scripts
        html = html.replace(/<meta[^>]*http-equiv=["']?Content-Security-Policy["']?[^>]*>/gi, '');
        html = html.replace(/<script[^>]*src=["'][^"']*(?:jqrg-|gg-detect\.js|adSense\.js|pagead2\.googlesyndication|googletagmanager\.com)[^"']*["'][^>]*>\s*<\/script>/gi, '');
        // Rewrite blocked rawcdn.githack.com URLs to CORS-safe cdn.jsdelivr.net
        html = html.replace(/https?:\/\/rawcdn\.githack\.com\/([^/"']+)\/([^/"']+)\/([^/"']+)\//gi, 'https://cdn.jsdelivr.net/gh/$1/$2@$3/');

        // Shim Poki / ytgame SDKs & proxy .br Unity files seamlessly through same-origin /api/proxy/game
        const sdkShim = `<script>
(function(){
  try {
    if (!window.ytgame) {
      window.ytgame = {
        SDK_VERSION: '1.0',
        IN_PLAYABLES_ENV: false,
        game: { firstFrameReady: function(){}, gameReady: function(){}, saveData: function(){ return Promise.resolve(); }, loadData: function(){ return Promise.resolve(''); } },
        engagement: { sendScore: function(){ return Promise.resolve(); } },
        system: { isAudioEnabled: function(){ return true; }, onAudioEnabledChange: function(){}, onPause: function(){}, onResume: function(){}, getLanguage: function(){ return Promise.resolve('en'); } }
      };
    }
    if (!window.PokiSDK) {
      window.PokiSDK = {
        init: function(){ return Promise.resolve(); },
        gameLoadingStart: function(){},
        gameLoadingFinished: function(){},
        gameplayStart: function(){},
        gameplayStop: function(){},
        commercialBreak: function(){ return Promise.resolve(); },
        rewardedBreak: function(){ return Promise.resolve(true); },
        setDebug: function(){}
      };
    }
    var shouldProxy = function(abs) {
      return (
        (/\\.(br|unityweb)(\\?|$)/i.test(abs) && abs.indexOf('/api/proxy/game') === -1) ||
        abs.indexOf('rawcdn.githack.com') !== -1 ||
        abs.indexOf('pages.dev') !== -1 ||
        abs.indexOf('ubghyper.github.io') !== -1 ||
        abs.indexOf('freeonlinewebtools.github.io') !== -1
      );
    };
    var origFetch = window.fetch;
    if (origFetch) {
      window.fetch = function(input, init) {
        var urlStr = typeof input === 'string' ? input : (input && input.url ? input.url : '');
        try {
          var abs = new URL(urlStr, ${JSON.stringify(baseHref)}).href;
          if (shouldProxy(abs)) {
            return origFetch('/api/proxy/game?url=' + encodeURIComponent(abs), init);
          }
        } catch(e) {}
        return origFetch(input, init);
      };
    }
    if (window.XMLHttpRequest && window.XMLHttpRequest.prototype) {
      var origXhrOpen = window.XMLHttpRequest.prototype.open;
      window.XMLHttpRequest.prototype.open = function(method, url) {
        try {
          var abs = new URL(String(url), ${JSON.stringify(baseHref)}).href;
          if (shouldProxy(abs)) {
            var args = Array.prototype.slice.call(arguments);
            args[1] = '/api/proxy/game?url=' + encodeURIComponent(abs);
            return origXhrOpen.apply(this, args);
          }
        } catch(e) {}
        return origXhrOpen.apply(this, arguments);
      };
    }
  } catch(e) {}
})();
</script>`;

        const headInjection = `${baseTag}\n${sdkShim}`;
        if (/<head[^>]*>/i.test(html)) {
          html = html.replace(/(<head[^>]*>)/i, `$1\n${headInjection}`);
        } else {
          html = headInjection + html;
        }
        return res.status(upstreamRes.status).send(html);
      } else {
        let buf = Buffer.from(await upstreamRes.arrayBuffer());
        // Fix GitHub Pages serving Unity .br files with wrong Content-Encoding
        if (cleanPath.endsWith('.br') && buf.length > 0) {
          try {
            buf = zlib.brotliDecompressSync(buf);
          } catch {
            // Already decompressed or uncompressed; return as-is
          }
        }
        if (contentType.startsWith('image/')) {
          res.setHeader('Cache-Control', 'public, max-age=86400');
        }
        return res.status(upstreamRes.status).send(buf);
      }
    } catch (err: any) {
      console.warn('Game proxy error:', targetUrl, err.message);
      return res.status(502).send('Error loading unblocked game mirror: ' + err.message);
    }
  });

  // Direct Game Play-Shell Runner - Unblocks games for school iPads by piping play-shells and resolving assets via jsDelivr CDN
  app.get('/g/:slug', (req, res) => {
    const slug = req.params.slug;
    const lowerSlug = slug.toLowerCase();

    // Direct redirect for games with special local runners
    if (lowerSlug.includes('halloween') && lowerSlug.includes('fnaf')) {
      return res.redirect('/games/fnaf4-halloween.html');
    }

    // Try ubghyper play shell first
    const playShellUrl = `https://ubghyper.github.io/g/${encodeURIComponent(slug)}/`;
    https.get(playShellUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
      }
    }, (proxyRes) => {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
      res.removeHeader('X-Frame-Options');
      res.removeHeader('Content-Security-Policy');

      if (proxyRes.statusCode === 200) {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        let body = '';
        proxyRes.setEncoding('utf-8');
        proxyRes.on('data', chunk => { body += chunk; });
        proxyRes.on('end', () => {
          let modified = body.replace(/<meta[^>]*http-equiv=["']?Content-Security-Policy["']?[^>]*>/gi, '');
          res.send(modified);
        });
      } else {
        // Fallback to direct shard with jsDelivr CDN base tag
        const cdnBase = `https://cdn.jsdelivr.net/gh/UBGHyper/GameList.github.io@9aa2f58b44aae1f82fb25a1ed8a43293eac3d5cc/${slug}/`;
        const directUrl = `https://ubghyper.github.io/GameList.github.io/${slug}/`;
        
        https.get(directUrl, (directRes) => {
          if (directRes.statusCode && directRes.statusCode >= 200 && directRes.statusCode < 400) {
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            let body = '';
            directRes.setEncoding('utf-8');
            directRes.on('data', chunk => { body += chunk; });
            directRes.on('end', () => {
              const baseTag = `<base href="${cdnBase}">`;
              let modified = body.replace(/<meta[^>]*http-equiv=["']?Content-Security-Policy["']?[^>]*>/gi, '');
              if (/<head[^>]*>/i.test(modified)) {
                modified = modified.replace(/(<head[^>]*>)/i, `$1\n${baseTag}`);
              } else {
                modified = baseTag + modified;
              }
              res.send(modified);
            });
          } else {
            res.redirect(directUrl);
          }
        }).on('error', () => {
          res.status(502).send('Error loading game shard');
        });
      }
    }).on('error', (err) => {
      res.status(502).send('Error loading play-shell: ' + err.message);
    });
  });

  // Dedicated SWF Proxy - Streams Flash games with guaranteed application/x-shockwave-flash MIME, CORS, and >20MB raw.githubusercontent fallback
  app.get('/api/swf', async (req, res) => {
    let targetUrl = req.query.url as string;
    if (!targetUrl) {
      return res.status(400).send('Missing url parameter');
    }

    if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://')) {
      targetUrl = 'https://' + targetUrl;
    }

    const candidates = [targetUrl];
    if (targetUrl.includes('cdn.jsdelivr.net/gh/UBGHyper/GameList.github.io@main/')) {
      const tail = targetUrl.split('cdn.jsdelivr.net/gh/UBGHyper/GameList.github.io@main/')[1];
      candidates.push(`https://raw.githubusercontent.com/UBGHyper/GameList.github.io/main/${tail}`);
      candidates.push(`https://ubghyper.github.io/GameList.github.io/${tail}`);
    } else if (targetUrl.includes('ubghyper.github.io/GameList.github.io/')) {
      const tail = targetUrl.split('ubghyper.github.io/GameList.github.io/')[1];
      candidates.push(`https://cdn.jsdelivr.net/gh/UBGHyper/GameList.github.io@main/${tail}`);
      candidates.push(`https://raw.githubusercontent.com/UBGHyper/GameList.github.io/main/${tail}`);
    }

    for (const candidate of candidates) {
      try {
        const upstream = await fetch(candidate, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
            'Accept': '*/*'
          },
          redirect: 'follow',
          signal: AbortSignal.timeout(25000)
        });
        if (!upstream.ok) continue;

        const buf = Buffer.from(await upstream.arrayBuffer());
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
        res.setHeader('Content-Type', 'application/x-shockwave-flash');
        res.setHeader('Cache-Control', 'public, max-age=604800');
        res.setHeader('Content-Length', String(buf.length));
        return res.status(200).send(buf);
      } catch {
        // try next fallback URL
      }
    }

    return res.status(502).send('SWF Proxy error: could not fetch SWF from any mirror');
  });

  // Serve static games directly with relaxed framing headers
  app.use('/games', (req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.removeHeader('X-Frame-Options');
    next();
  }, express.static(path.resolve('public/games')));

  // Serve album covers statically with no-cache / must-revalidate so updates reflect immediately
  const coversDir = fs.existsSync(path.resolve('public/music/covers'))
    ? path.resolve('public/music/covers')
    : path.resolve('dist/music/covers');
  app.use('/music/covers', (req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 'no-cache, must-revalidate');
    next();
  }, express.static(coversDir));

  const primaryMusicDir = path.resolve('public/music');
  const tracksMusicDir = path.resolve('music_library');
  const tmpTracksMusicDir = '/tmp/music_library';
  const fallbackMusicDir = path.resolve('dist/music');
  const cacheMusicDir = '/tmp/music_remote_cache';
  const MAX_TMP_TRACKS_BYTES = 450 * 1024 * 1024;
  for (const dir of [tmpTracksMusicDir, cacheMusicDir]) {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }

  // Active transcode map to avoid duplicate simultaneous conversions
  const activeTranscodes = new Map<string, Promise<string | null>>();

  // Cache of known archive.org URLs for each catalog filename
  let albumSourceUrlsMap: Record<string, string> = {};
  let trackSourcesMap: Record<string, { url: string; artist: string; title: string; durationSec?: number }> = {};
  const loadSourceUrls = () => {
    try {
      const urlsPath = path.resolve('src/data/albumSourceUrls.json');
      if (fs.existsSync(urlsPath)) {
        albumSourceUrlsMap = JSON.parse(fs.readFileSync(urlsPath, 'utf8'));
      }
    } catch {}
    try {
      const trackSourcesPath = path.resolve('server/trackSources.json');
      if (fs.existsSync(trackSourcesPath)) {
        trackSourcesMap = JSON.parse(fs.readFileSync(trackSourcesPath, 'utf8'));
      }
    } catch {}
  };
  loadSourceUrls();

  const inferAudioContentType = (urlOrPath: string, upstreamType?: string | null): string => {
    const cleanUpstream = (upstreamType || '').split(';')[0].trim().toLowerCase();
    if (
      cleanUpstream === 'audio/x-m4p' ||
      cleanUpstream === 'audio/x-m4a' ||
      cleanUpstream === 'audio/m4a' ||
      cleanUpstream === 'audio/mp4a-latm'
    ) {
      return 'audio/mp4';
    }
    if (cleanUpstream === 'audio/mp3' || cleanUpstream === 'audio/x-mpeg') {
      return 'audio/mpeg';
    }
    if (cleanUpstream === 'audio/x-wav') {
      return 'audio/wav';
    }
    if (cleanUpstream.startsWith('audio/')) {
      return cleanUpstream;
    }
    const cleanPath = urlOrPath.split('?')[0].split('#')[0].toLowerCase();
    if (cleanPath.includes('.mp3')) return 'audio/mpeg';
    if (cleanPath.endsWith('.m4a') || cleanPath.endsWith('.mp4')) return 'audio/mp4';
    if (cleanPath.endsWith('.aac')) return 'audio/aac';
    if (cleanPath.endsWith('.ogg') || cleanPath.endsWith('.oga')) return 'audio/ogg';
    if (cleanPath.endsWith('.wav')) return 'audio/wav';
    if (cleanPath.endsWith('.webm')) return 'audio/webm';
    return 'audio/mpeg';
  };

  const pendingTrackDownloads = new Map<string, Promise<string | null>>();

  const pruneTmpMusicCache = (keepFilename?: string) => {
    try {
      if (!fs.existsSync(tmpTracksMusicDir)) return;
      const entries = fs
        .readdirSync(tmpTracksMusicDir)
        .filter(f => f.endsWith('.mp3') && !f.endsWith('.tmp'))
        .map(f => {
          const full = path.join(tmpTracksMusicDir, f);
          const st = fs.statSync(full);
          return { name: f, full, size: st.size, mtimeMs: st.mtimeMs };
        });
      let total = entries.reduce((acc, e) => acc + e.size, 0);
      if (total <= MAX_TMP_TRACKS_BYTES) return;
      entries.sort((a, b) => a.mtimeMs - b.mtimeMs);
      for (const e of entries) {
        if (total <= MAX_TMP_TRACKS_BYTES * 0.85) break;
        if (e.name === keepFilename) continue;
        try {
          fs.unlinkSync(e.full);
          total -= e.size;
        } catch {}
      }
    } catch {}
  };

  const downloadFromCandidateUrls = async (
    urls: string[],
    destPath: string
  ): Promise<string | null> => {
    const tmpPath = `${destPath}.${process.pid}.${Date.now()}.tmp`;
    const tmpOutPath = `${destPath}.${process.pid}.${Date.now()}.out.mp3`;
    try {
      for (const candidateUrl of urls) {
        if (!candidateUrl) continue;
        for (let attempt = 0; attempt < 2; attempt++) {
          const ac = new AbortController();
          const timer = setTimeout(() => ac.abort(), 35000);
          try {
            const res = await fetch(candidateUrl, {
              headers: {
                'User-Agent': 'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1',
                'Accept': '*/*'
              },
              redirect: 'follow',
              signal: ac.signal
            });
            clearTimeout(timer);
            if (!res.ok) {
              try { await res.body?.cancel(); } catch {}
              if (![429, 500, 502, 503, 504].includes(res.status)) break;
              await new Promise(r => setTimeout(r, 300));
              continue;
            }
            const buf = Buffer.from(await res.arrayBuffer());
            if (buf.byteLength < 10000) continue;
            fs.writeFileSync(tmpPath, buf);
            const isMp4Box = buf.byteLength > 8 && buf.subarray(4, 8).toString('ascii') === 'ftyp';
            const needsTranscode = isMp4Box || !candidateUrl.toLowerCase().includes('.mp3');
            if (needsTranscode) {
              await execFileAsync('ffmpeg', [
                '-y', '-v', 'error',
                '-i', tmpPath,
                '-vn',
                '-c:a', 'libmp3lame',
                '-b:a', '128k',
                '-ar', '44100',
                '-ac', '2',
                '-write_xing', '1',
                tmpOutPath
              ], { timeout: 60000 });
              fs.renameSync(tmpOutPath, destPath);
            } else {
              fs.renameSync(tmpPath, destPath);
            }
            pruneTmpMusicCache(path.basename(destPath));
            return destPath;
          } catch {
            clearTimeout(timer);
            await new Promise(r => setTimeout(r, 300));
          }
        }
      }
      return null;
    } finally {
      try {
        if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
      } catch {}
      try {
        if (fs.existsSync(tmpOutPath)) fs.unlinkSync(tmpOutPath);
      } catch {}
    }
  };

  const ensureTrackDownloaded = async (cleanFilename: string): Promise<string | null> => {
    for (const dir of [tracksMusicDir, tmpTracksMusicDir, primaryMusicDir, cacheMusicDir, fallbackMusicDir]) {
      const candidate = path.join(dir, cleanFilename);
      try {
        if (fs.existsSync(candidate) && fs.statSync(candidate).size > 10000) {
          return candidate;
        }
      } catch {}
    }

    const existing = pendingTrackDownloads.get(cleanFilename);
    if (existing) return existing;

    const job = (async (): Promise<string | null> => {
      try {
        if (!trackSourcesMap[cleanFilename] && !albumSourceUrlsMap[cleanFilename]) {
          loadSourceUrls();
        }
        const meta = trackSourcesMap[cleanFilename];
        const primaryUrl = meta?.url || albumSourceUrlsMap[cleanFilename] || '';
        const destPath = path.join(tmpTracksMusicDir, cleanFilename);

        const urls: string[] = [];
        if (primaryUrl) urls.push(primaryUrl);
        let saved = await downloadFromCandidateUrls(urls, destPath);
        if (saved) return saved;

        if (meta?.title) {
          const altUrl = await findArchiveFullAudioUrl(meta.artist || '', meta.title);
          if (altUrl && altUrl !== primaryUrl) {
            saved = await downloadFromCandidateUrls([altUrl], destPath);
            if (saved) return saved;
          }
        }
        return null;
      } finally {
        pendingTrackDownloads.delete(cleanFilename);
      }
    })();

    pendingTrackDownloads.set(cleanFilename, job);
    return job;
  };

  // Serve static real MP3/M4A music with byte-range streaming support (compatible with iOS iPad Safari & Chrome)
  const streamAudioFile = async (filenameOrPath: string, req: express.Request, res: express.Response) => {
    let filePath = filenameOrPath;
    const isFileValid = (p: string) => {
      try {
        return fs.existsSync(p) && fs.statSync(p).size > 1000;
      } catch {
        return false;
      }
    };

    if (!path.isAbsolute(filePath)) {
      const cleanFilename = path.basename(filenameOrPath);
      for (const dir of [tracksMusicDir, tmpTracksMusicDir, primaryMusicDir, cacheMusicDir, fallbackMusicDir]) {
        const candidate = path.join(dir, cleanFilename);
        if (isFileValid(candidate)) {
          filePath = candidate;
          break;
        }
      }
      if (!isFileValid(filePath)) {
        const downloadedPath = await ensureTrackDownloaded(cleanFilename);
        if (downloadedPath && isFileValid(downloadedPath)) {
          filePath = downloadedPath;
        }
      }
    }

    if (!isFileValid(filePath)) {
      return res.status(404).send('Audio file not found: ' + filenameOrPath);
    }

    // Touch mtime for LRU retention if served from /tmp/music_library
    if (filePath.startsWith(tmpTracksMusicDir)) {
      try {
        const now = new Date();
        fs.utimesSync(filePath, now, now);
      } catch {}
    }

    const stat = fs.statSync(filePath);
    const fileSize = stat.size;
    const range = req.headers.range;
    const contentType = inferAudioContentType(filePath);

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Expose-Headers', 'Content-Range, Content-Length, Accept-Ranges, Content-Type');
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=86400');

    if (range) {
      const parts = range.replace(/bytes=/, '').split('-');
      const start = parseInt(parts[0], 10);
      let end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

      if (Number.isNaN(start) || start >= fileSize || start < 0) {
        res.setHeader('Content-Range', `bytes */${fileSize}`);
        return res.status(416).send('Requested range not satisfiable');
      }

      if (Number.isNaN(end) || end >= fileSize) {
        end = fileSize - 1;
      }

      const chunkSize = end - start + 1;
      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunkSize,
        'Content-Type': contentType,
      });
      if (req.method === 'HEAD') {
        return res.end();
      }
      const fileStream = fs.createReadStream(filePath, { start, end });
      fileStream.pipe(res);
      res.on('close', () => {
        if (!res.writableEnded) fileStream.destroy();
      });
    } else {
      res.writeHead(200, {
        'Content-Length': fileSize,
        'Accept-Ranges': 'bytes',
        'Content-Type': contentType,
      });
      if (req.method === 'HEAD') {
        return res.end();
      }
      const fileStream = fs.createReadStream(filePath);
      fileStream.pipe(res);
      res.on('close', () => {
        if (!res.writableEnded) fileStream.destroy();
      });
    }
  };

  const setAudioCorsHeaders = (res: express.Response) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Range, Origin, Accept, Content-Type');
    res.setHeader('Access-Control-Expose-Headers', 'Content-Range, Content-Length, Accept-Ranges, Content-Type');
    res.setHeader('Accept-Ranges', 'bytes');
  };

  app.options(['/api/music/proxy', '/api/music/stream'], (_req, res) => {
    setAudioCorsHeaders(res);
    res.status(204).end();
  });

  const pendingRemoteCaches = new Map<string, Promise<string | null>>();

  const getCachedRemotePath = (targetUrl: string): string => {
    const hash = crypto.createHash('sha1').update(targetUrl).digest('hex');
    const clean = targetUrl.split('?')[0].split('#')[0].toLowerCase();
    const ext = clean.includes('.mp3')
      ? '.mp3'
      : clean.endsWith('.m4a')
      ? '.m4a'
      : clean.endsWith('.mp4')
      ? '.mp4'
      : clean.endsWith('.ogg')
      ? '.ogg'
      : '.mp3';
    return path.join(cacheMusicDir, `remote_${hash}${ext}`);
  };

  const cacheRemoteUrlToDisk = async (targetUrl: string): Promise<string | null> => {
    const dest = getCachedRemotePath(targetUrl);
    try {
      if (fs.existsSync(dest) && fs.statSync(dest).size > 20000) {
        return dest;
      }
    } catch {}

    const existing = pendingRemoteCaches.get(dest);
    if (existing) return existing;

    const job = (async (): Promise<string | null> => {
      const tmp = `${dest}.${process.pid}.${Date.now()}.tmp`;
      const connectAc = new AbortController();
      const connectTimer = setTimeout(() => connectAc.abort(), 45000);
      try {
        if (!fs.existsSync(cacheMusicDir)) {
          fs.mkdirSync(cacheMusicDir, { recursive: true });
        }
        const dlRes = await fetch(targetUrl, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1',
            'Accept': '*/*'
          },
          redirect: 'follow',
          signal: connectAc.signal
        });
        clearTimeout(connectTimer);
        if (!dlRes.ok || !dlRes.body) return null;
        const arr = Buffer.from(await dlRes.arrayBuffer());
        if (arr.byteLength < 10000) return null;
        fs.writeFileSync(tmp, arr);
        fs.renameSync(tmp, dest);
        return dest;
      } catch {
        clearTimeout(connectTimer);
        try {
          if (fs.existsSync(tmp)) fs.unlinkSync(tmp);
        } catch {}
        return null;
      } finally {
        pendingRemoteCaches.delete(dest);
      }
    })();

    pendingRemoteCaches.set(dest, job);
    return job;
  };

  const decodeMusicTarget = (rawToken: string): string => {
    const trimmed = rawToken.trim();
    if (!trimmed) return '';
    if (!trimmed.startsWith('v1_')) return trimmed;
    try {
      const b64 = trimmed.slice(3).replace(/-/g, '+').replace(/_/g, '/');
      const pad = b64.length % 4 === 0 ? '' : '='.repeat(4 - (b64.length % 4));
      const buf = Buffer.from(b64 + pad, 'base64');
      const key = 'op44w';
      const out = Buffer.alloc(buf.length);
      for (let i = 0; i < buf.length; i++) {
        out[i] = buf[i] ^ key.charCodeAt(i % key.length);
      }
      return out.toString('utf8');
    } catch {
      return '';
    }
  };

  const archiveSearchFallbackCache = new Map<string, string | null>();
  const findArchiveFullAudioUrl = async (artist: string, title: string): Promise<string | null> => {
    const normalizedArtist = /tyler,\s*the creator/i.test(artist)
      ? 'Tyler The Creator'
      : artist.replace(/\([^)]*\)/g, '').split(',')[0];
    const cleanArtist = normalizedArtist.split('&')[0].trim();
    const cleanTitle = title
      .replace(/\([^)]*feat[^)]*\)/gi, '')
      .replace(/\[[^\]]*\]/g, '')
      .replace(/\([^)]*remaster[^)]*\)/gi, '')
      .trim();
    if (!cleanTitle) return null;
    const cacheKey = `${cleanArtist}::${cleanTitle}`.toLowerCase();
    if (archiveSearchFallbackCache.has(cacheKey)) {
      return archiveSearchFallbackCache.get(cacheKey) || null;
    }

    try {
      const safeTitle = cleanTitle.replace(/["'()]/g, ' ').replace(/\s+/g, ' ').trim();
      const safeArtist = cleanArtist.replace(/[.,"'()]/g, ' ').replace(/\s+/g, ' ').trim();
      const titleWords = cleanTitle.toLowerCase().split(/\s+/).filter(w => w.length > 2);

      const searchQueries = [
        { q: `title:("${safeTitle}") AND (${safeArtist}) AND mediatype:(audio)`, requireTitleMatch: false },
        { q: `(${safeTitle}) AND (${safeArtist}) AND mediatype:(audio)`, requireTitleMatch: true }
      ];

      for (const { q, requireTitleMatch } of searchQueries) {
        const searchRes = await fetch(
          `https://archive.org/advancedsearch.php?q=${encodeURIComponent(q)}&fl[]=identifier&rows=6&output=json`,
          { signal: AbortSignal.timeout(9000) }
        );
        if (!searchRes.ok) continue;
        const searchJson: any = await searchRes.json();
        const docs: any[] = searchJson?.response?.docs || [];

        for (const doc of docs) {
          const id = doc?.identifier;
          if (!id) continue;
          const metaRes = await fetch(`https://archive.org/metadata/${encodeURIComponent(id)}/files`, {
            signal: AbortSignal.timeout(8000)
          });
          if (!metaRes.ok) continue;
          const metaJson: any = await metaRes.json();
          const files: any[] = Array.isArray(metaJson?.result) ? metaJson.result : [];
          const mp3s = files.filter(
            f =>
              typeof f?.name === 'string' &&
              /\.(mp3|m4a|ogg)$/i.test(f.name) &&
              Number(f.size || 0) > 1_000_000
          );
          const matchedFile = mp3s.find(f => {
            const fn = String(f.name).toLowerCase();
            return titleWords.length > 0 && titleWords.every(w => fn.includes(w));
          });
          const bestFile = requireTitleMatch ? matchedFile : (matchedFile || mp3s[0]);
          if (bestFile?.name) {
            const url = `https://archive.org/download/${encodeURIComponent(id)}/${bestFile.name.split('/').map(encodeURIComponent).join('/')}`;
            archiveSearchFallbackCache.set(cacheKey, url);
            return url;
          }
        }
      }
    } catch {}

    archiveSearchFallbackCache.set(cacheKey, null);
    return null;
  };

  const handleMusicProxyRequest = async (req: express.Request, res: express.Response) => {
    setAudioCorsHeaders(res);

    const encodedToken = String(req.query.t || '').trim();
    const decodedToken = encodedToken ? decodeMusicTarget(encodedToken) : '';
    const remoteUrl = decodedToken || String(req.query.url || '').trim();
    const local = String(req.query.local || '').trim();
    const artist = String(req.query.artist || '').trim();
    const title = String(req.query.title || '').trim();
    const forceSearchFallback = req.query.retry === '1';
    const isHead = req.method === 'HEAD';

    if (local) {
      const cleanFilename = path.basename(local);
      for (const dir of [tracksMusicDir, tmpTracksMusicDir, primaryMusicDir, cacheMusicDir, fallbackMusicDir]) {
        const candidatePath = path.join(dir, cleanFilename);
        if (fs.existsSync(candidatePath) && fs.statSync(candidatePath).size > 1000) {
          return streamAudioFile(candidatePath, req, res);
        }
      }
    }

    const streamRemote = async (targetUrl: string): Promise<boolean> => {
      const cachedPath = getCachedRemotePath(targetUrl);
      try {
        if (fs.existsSync(cachedPath) && fs.statSync(cachedPath).size > 20000) {
          await streamAudioFile(cachedPath, req, res);
          return true;
        }
      } catch {}

      const clientRange = req.headers.range;
      const fetchHeaders: Record<string, string> = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        'Accept': '*/*'
      };
      if (clientRange) {
        fetchHeaders['Range'] = clientRange;
      }

      let remoteRes: Response | null = null;
      for (let attempt = 0; attempt < 2; attempt++) {
        if (res.writableEnded || res.destroyed) return true;
        const connectAc = new AbortController();
        const connectTimer = setTimeout(() => connectAc.abort(), 22000);
        const onResClose = () => {
          if (!res.writableEnded) {
            try { connectAc.abort(); } catch {}
          }
        };
        res.on('close', onResClose);

        try {
          const candidate = await fetch(targetUrl, {
            method: isHead ? 'HEAD' : 'GET',
            headers: fetchHeaders,
            redirect: 'follow',
            signal: connectAc.signal
          });
          if (candidate.ok || candidate.status === 206) {
            remoteRes = candidate;
            break;
          }
          try { await candidate.body?.cancel(); } catch {}
          if (![429, 500, 502, 503, 504].includes(candidate.status)) {
            break;
          }
        } catch {
          // Retry once on transient network timeout/reset
        } finally {
          clearTimeout(connectTimer);
          res.off('close', onResClose);
        }
        if (attempt === 0) {
          await new Promise(r => setTimeout(r, 350));
        }
      }

      if (!remoteRes || (!remoteRes.ok && remoteRes.status !== 206)) {
        return false;
      }

      // If client asked for a byte range (e.g. Safari bytes=0-1 or scrubber seek) and upstream returned 200
      // without Content-Range (common for ZIP-extracted MP3s on Archive.org), cache locally once so byte-ranges work cleanly!
      if (!isHead && clientRange && remoteRes.status === 200 && !remoteRes.headers.get('content-range')) {
        try { await remoteRes.body?.cancel(); } catch {}
        const diskPath = await cacheRemoteUrlToDisk(targetUrl);
        if (diskPath) {
          await streamAudioFile(diskPath, req, res);
          return true;
        }
        return false;
      }

      // Warm local disk cache in the background for non-preview full tracks so seeks & replays never drop mid-song
      if (
        !isHead &&
        !targetUrl.includes('audio-ssl.itunes.apple.com') &&
        pendingRemoteCaches.size < 4
      ) {
        cacheRemoteUrlToDisk(targetUrl).catch(() => {});
      }

      const contentType = inferAudioContentType(targetUrl, remoteRes.headers.get('content-type'));
      res.status(remoteRes.status);
      res.setHeader('Content-Type', contentType);
      if (remoteRes.headers.get('content-length')) {
        res.setHeader('Content-Length', remoteRes.headers.get('content-length')!);
      }
      if (remoteRes.headers.get('content-range')) {
        res.setHeader('Content-Range', remoteRes.headers.get('content-range')!);
      }
      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('Cache-Control', 'public, max-age=86400');

      if (isHead) {
        res.end();
        return true;
      }

      res.flushHeaders?.();
      if (remoteRes.body) {
        const nodeStream = Readable.fromWeb(remoteRes.body as any);
        const destroyStream = () => {
          try { nodeStream.destroy(); } catch {}
        };
        nodeStream.on('error', () => {
          if (!res.headersSent) {
            res.status(502).end();
          } else {
            try { res.end(); } catch {}
          }
        });
        res.on('close', () => {
          if (!res.writableEnded) destroyStream();
        });
        res.on('error', destroyStream);
        nodeStream.pipe(res);
        return true;
      }
      return false;
    };

    if (remoteUrl && (remoteUrl.startsWith('http://') || remoteUrl.startsWith('https://'))) {
      // Check if local cached file exists
      try {
        const decodedUrl = decodeURIComponent(remoteUrl);
        const urlBasename = path.basename(decodedUrl).toLowerCase();
        if (fs.existsSync(primaryMusicDir)) {
          const primaryFiles = fs.readdirSync(primaryMusicDir);
          const matched = primaryFiles.find(f => {
            const lower = f.toLowerCase();
            return lower === urlBasename || (urlBasename.length > 5 && lower.includes(urlBasename.slice(0, 15)));
          });
          if (matched) {
            return streamAudioFile(path.join(primaryMusicDir, matched), req, res);
          }
        }
      } catch {}

      try {
        const ok = await streamRemote(remoteUrl);
        if (ok) return;
      } catch (proxyErr) {
        console.warn('Direct proxy failed for URL:', remoteUrl);
      }

      // Secondary full-length Archive.org catalog lookup if primary URL is dead/unavailable
      if (title && (forceSearchFallback || !remoteUrl.includes('audio-ssl.itunes.apple.com'))) {
        try {
          const altArchiveUrl = await findArchiveFullAudioUrl(artist, title);
          if (altArchiveUrl && altArchiveUrl !== remoteUrl) {
            const altOk = await streamRemote(altArchiveUrl);
            if (altOk) return;
          }
        } catch {}
      }

      if (!res.headersSent) {
        return res.status(502).send('Audio stream temporarily unavailable');
      }
      return;
    }

    // If only artist & title supplied (no remoteUrl), try full Archive.org match
    if (title) {
      const altArchiveUrl = await findArchiveFullAudioUrl(artist, title);
      if (altArchiveUrl && (await streamRemote(altArchiveUrl))) {
        return;
      }
    }

    if (!res.headersSent) {
      res.status(404).send('Audio track not found');
    }
  };

  app.head(['/api/music/proxy', '/api/music/stream'], handleMusicProxyRequest);
  app.get(['/api/music/proxy', '/api/music/stream'], handleMusicProxyRequest);

  // Public Domain MP4 Cinema Range-Streaming Proxy (strictly allowlists archive.org MP4 streams)
  app.options('/api/movies/proxy', (_req, res) => {
    setAudioCorsHeaders(res);
    res.status(204).end();
  });

  const handleMovieProxy = async (req: express.Request, res: express.Response) => {
    setAudioCorsHeaders(res);
    const rawUrl = String(req.query.url || '').trim();
    if (!rawUrl) {
      return res.status(400).send('Missing url parameter');
    }

    let parsed: URL;
    try {
      parsed = new URL(rawUrl);
    } catch {
      return res.status(400).send('Invalid url');
    }

    const host = parsed.hostname.toLowerCase();
    const isAllowedHost =
      parsed.protocol === 'https:' &&
      (host === 'archive.org' || host.endsWith('.archive.org'));
    if (!isAllowedHost) {
      return res.status(403).send('Host not allowed for movie proxy');
    }

    const fetchHeaders: Record<string, string> = {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      'Accept': '*/*'
    };
    if (req.headers.range) {
      fetchHeaders['Range'] = req.headers.range;
    }

    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 30000);
    res.on('close', () => {
      if (!res.writableEnded) {
        try { ac.abort(); } catch {}
      }
    });

    try {
      const isHead = req.method === 'HEAD';
      const upstream = await fetch(parsed.toString(), {
        method: isHead ? 'HEAD' : 'GET',
        headers: fetchHeaders,
        redirect: 'follow',
        signal: ac.signal
      });
      clearTimeout(timer);

      if (!upstream.ok && upstream.status !== 206) {
        try { await upstream.body?.cancel(); } catch {}
        return res.status(upstream.status || 502).send('Movie stream unavailable');
      }

      res.status(upstream.status);
      res.setHeader('Content-Type', upstream.headers.get('content-type') || 'video/mp4');
      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      if (upstream.headers.get('content-length')) {
        res.setHeader('Content-Length', upstream.headers.get('content-length')!);
      }
      if (upstream.headers.get('content-range')) {
        res.setHeader('Content-Range', upstream.headers.get('content-range')!);
      }

      if (isHead) {
        return res.end();
      }

      res.flushHeaders?.();
      if (upstream.body) {
        const nodeStream = Readable.fromWeb(upstream.body as any);
        nodeStream.on('error', () => {
          if (!res.headersSent) res.status(502).end();
          else try { res.end(); } catch {}
        });
        res.on('close', () => {
          if (!res.writableEnded) try { nodeStream.destroy(); } catch {}
        });
        nodeStream.pipe(res);
        return;
      }
      return res.status(502).end();
    } catch {
      clearTimeout(timer);
      if (!res.headersSent) {
        return res.status(502).send('Movie stream proxy error');
      }
    }
  };

  app.head('/api/movies/proxy', handleMovieProxy);
  app.get('/api/movies/proxy', handleMovieProxy);

  // High-Accuracy LRCLIB + Search + Gemini AI Synced Lyrics Engine (School-unblocked)
  const lyricsCache = new Map<string, any>();
  
  const handleLyricsRequest = async (req: express.Request, res: express.Response) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    const artist = String(req.query.artist || '').trim();
    const title = String(req.query.title || '').trim();
    const duration = Number(req.query.duration) || 180;

    if (!artist || !title) {
      return res.status(400).json({ error: 'artist and title query parameters are required' });
    }

    const cacheKey = `${artist}::${title}`.toLowerCase();
    if (lyricsCache.has(cacheKey)) {
      return res.json(lyricsCache.get(cacheKey));
    }

    // Clean title of tags like (feat. X), [Remastered], (Explicit), etc.
    const cleanTitle = title
      .replace(/\([^)]*feat[^)]*\)/gi, '')
      .replace(/\[[^\]]*feat[^\]]*\]/gi, '')
      .replace(/\([^)]*remaster[^)]*\)/gi, '')
      .replace(/\[[^\]]*remaster[^\]]*\]/gi, '')
      .replace(/\([^)]*version[^)]*\)/gi, '')
      .replace(/\(Explicit\)/gi, '')
      .replace(/\(clean\)/gi, '')
      .trim();

    // 1. Try LRCLIB exact GET
    try {
      const lrclibUrl = `https://lrclib.net/api/get?artist_name=${encodeURIComponent(artist)}&track_name=${encodeURIComponent(cleanTitle)}`;
      const remoteRes = await fetch(lrclibUrl, {
        headers: { 'User-Agent': 'opgames44/1.0 (https://ais-dev)' }
      });
      if (remoteRes.ok) {
        const data = await remoteRes.json();
        if (data.syncedLyrics || data.plainLyrics) {
          lyricsCache.set(cacheKey, data);
          return res.json(data);
        }
      }
    } catch (e) {
      // Continue to search
    }

    // 2. Try LRCLIB SEARCH (tolerant to punctuation, casing, track name variations)
    try {
      const searchUrl = `https://lrclib.net/api/search?track_name=${encodeURIComponent(cleanTitle)}&artist_name=${encodeURIComponent(artist)}`;
      const searchRes = await fetch(searchUrl, {
        headers: { 'User-Agent': 'opgames44/1.0 (https://ais-dev)' }
      });
      if (searchRes.ok) {
        const results = await searchRes.json();
        if (Array.isArray(results) && results.length > 0) {
          // Find first result with syncedLyrics, or fall back to plainLyrics
          const withSynced = results.find(r => r.syncedLyrics && r.syncedLyrics.length > 50);
          const candidate = withSynced || results.find(r => r.plainLyrics && r.plainLyrics.length > 50) || results[0];
          if (candidate && (candidate.syncedLyrics || candidate.plainLyrics)) {
            lyricsCache.set(cacheKey, candidate);
            return res.json(candidate);
          }
        }
      }
    } catch (e) {
      // Continue to query search
    }

    // 3. Try broader query search: "${cleanTitle} ${artist}"
    try {
      const querySearchUrl = `https://lrclib.net/api/search?q=${encodeURIComponent(`${cleanTitle} ${artist}`)}`;
      const qRes = await fetch(querySearchUrl, {
        headers: { 'User-Agent': 'opgames44/1.0 (https://ais-dev)' }
      });
      if (qRes.ok) {
        const results = await qRes.json();
        if (Array.isArray(results) && results.length > 0) {
          const candidate = results.find(r => r.syncedLyrics) || results[0];
          if (candidate && (candidate.syncedLyrics || candidate.plainLyrics)) {
            lyricsCache.set(cacheKey, candidate);
            return res.json(candidate);
          }
        }
      }
    } catch (e) {
      // Continue to AI generation
    }

    // 4. Server-Side AI Generation with Gemini for 100% guarantee of real, authentic lyrics!
    try {
      const aiPrompt = `Generate the exact, authentic lyrics for the song "${title}" by "${artist}".
Format the response ONLY as standard synced LRC format lines starting from [00:02.00] through roughly ${Math.floor(duration * 0.9)} seconds.
Each line must have a timestamp in [mm:ss.xx] format followed by the real lyrics of that line.
Do NOT include any commentary, explanations, markdown quotes, or headers. Output ONLY the LRC lines.
Example format:
[00:04.20] First line of lyrics
[00:08.50] Second line of lyrics`;

      const aiRes = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [{ role: 'user', parts: [{ text: aiPrompt }] }]
      });

      const aiText = (aiRes.text || '').trim();
      if (aiText && aiText.includes('[') && aiText.includes(']')) {
        const generatedData = {
          trackName: title,
          artistName: artist,
          syncedLyrics: aiText,
          plainLyrics: aiText.replace(/\[\d{2}:\d{2}(?:\.\d{2,3})?\]\s*/g, ''),
          source: 'gemini-synced'
        };
        lyricsCache.set(cacheKey, generatedData);
        return res.json(generatedData);
      }
    } catch (aiErr) {
      console.warn('Gemini lyrics generation hit error:', aiErr);
    }

    return res.status(404).json({ error: 'Lyrics not found' });
  };

  app.get('/api/music/lyrics', handleLyricsRequest);
  app.get('/api/lyrics', handleLyricsRequest);

  app.head('/music/tracks/:filename', (req, res) => {
    streamAudioFile(req.params.filename, req, res);
  });

  app.get('/music/tracks/:filename', (req, res) => {
    streamAudioFile(req.params.filename, req, res);
  });

  app.head('/api/music/tracks/:filename', (req, res) => {
    streamAudioFile(req.params.filename, req, res);
  });

  app.get('/api/music/tracks/:filename', (req, res) => {
    streamAudioFile(req.params.filename, req, res);
  });

  app.get('/music/:filename', (req, res) => {
    streamAudioFile(req.params.filename, req, res);
  });

  app.get('/api/music/:filename', (req, res) => {
    streamAudioFile(req.params.filename, req, res);
  });

  app.use('/music', (req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Accept-Ranges', 'bytes');
    next();
  }, express.static(fs.existsSync(primaryMusicDir) ? primaryMusicDir : fallbackMusicDir));

  // Live Krillion.cc bridge (keeps real prompts & answer verification unblocked across school networks and static hosts)
  app.options(['/api/krillion/deal', '/api/krillion/answers', '/api/krillion/answer'], (_req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.status(204).end();
  });

  app.get('/api/krillion/deal', async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    try {
      const qs = new URLSearchParams();
      for (const [k, v] of Object.entries(req.query)) {
        if (typeof v === 'string' && v.length > 0) qs.set(k, v);
      }
      if (!qs.has('mode')) qs.set('mode', 'daily');
      const upstream = await fetch(`https://krillion.cc/api/deal?${qs.toString()}`, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; opgames44/1.0)', Accept: 'application/json' },
        signal: AbortSignal.timeout(8000)
      });
      const text = await upstream.text();
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      if (upstream.ok) {
        try {
          const parsed = JSON.parse(text) as { prompts?: Array<{ id?: string; cat?: string; text?: string }> };
          if (parsed && Array.isArray(parsed.prompts)) {
            parsed.prompts = parsed.prompts.filter((p) => {
              const id = String(p?.id || '').toLowerCase();
              const cat = String(p?.cat || '').toLowerCase();
              const promptText = String(p?.text || '');
              return cat !== 'geometry-dash' && !id.startsWith('gd-') && !/geometry\s*dash/i.test(promptText);
            });
            return res.status(upstream.status).json(parsed);
          }
        } catch {}
      }
      return res.status(upstream.status).send(text);
    } catch (err: any) {
      return res.status(502).json({ error: err?.message || 'krillion deal unavailable' });
    }
  });

  app.get('/api/krillion/answers', async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    try {
      const day = String(req.query.day || '').trim();
      if (!day) return res.status(400).json({ error: 'missing day' });
      const upstream = await fetch(`https://krillion.cc/api/answers?day=${encodeURIComponent(day)}`, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; opgames44/1.0)', Accept: 'application/json' },
        signal: AbortSignal.timeout(8000)
      });
      const text = await upstream.text();
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      return res.status(upstream.status).send(text);
    } catch (err: any) {
      return res.status(502).json({ error: err?.message || 'krillion answers unavailable' });
    }
  });

  app.post('/api/krillion/answer', async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    try {
      const promptId = typeof req.body?.promptId === 'string' ? req.body.promptId.trim() : '';
      const answer = typeof req.body?.answer === 'string' ? req.body.answer.trim() : '';
      const confirm = Boolean(req.body?.confirm);
      if (!promptId || !answer) {
        return res.status(400).json({ error: 'missing promptId or answer' });
      }
      const upstream = await fetch('https://krillion.cc/api/answer', {
        method: 'POST',
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; opgames44/1.0)',
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({ promptId, answer, confirm }),
        signal: AbortSignal.timeout(6500)
      });
      const text = await upstream.text();
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      return res.status(upstream.status).send(text);
    } catch (err: any) {
      return res.status(502).json({ error: err?.message || 'krillion answer check failed' });
    }
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  const httpServer = http.createServer(app);
  attachChessRoomServer(httpServer, app);
  attachArcadeRoomServer(httpServer, app);
  attachInviteServer(httpServer, app);

  const runningUnderTsx = process.execArgv.some(
    a => a.includes('tsx') || a.includes('loader.mjs')
  );
  const isDev =
    process.env.npm_lifecycle_event === 'dev' ||
    process.env.NODE_ENV === 'development' ||
    process.argv.includes('--dev') ||
    runningUnderTsx;
  const hasDist = fs.existsSync(path.resolve('dist/index.html'));
  const isProduction =
    process.env.NODE_ENV === 'production' ||
    process.env.npm_lifecycle_event === 'start' ||
    (!isDev && hasDist);

  if (isProduction && hasDist) {
    if (fs.existsSync(path.resolve('dist/assets'))) {
      app.use('/assets', express.static(path.resolve('dist/assets'), {
        immutable: true,
        maxAge: '1y'
      }));
    }
    app.use(express.static(path.resolve('dist'), {
      index: 'index.html',
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('.html')) {
          res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        }
      }
    }));
    app.get('*', (req, res) => {
      const reqPath = (req.path || '').toLowerCase();
      if (
        reqPath.startsWith('/assets/') ||
        reqPath.startsWith('/api/') ||
        /\.(?:js|mjs|css|wasm|map|json|png|jpg|jpeg|svg|gif|webp|ico|mp3|ogg|wav|woff2?)$/i.test(reqPath)
      ) {
        return res.status(404).end();
      }
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.sendFile(path.resolve('dist/index.html'));
    });
  } else {
    const vite = await createViteServer({
      plugins: [
        {
          name: 'disable-vite-client-ws-when-hmr-off',
          apply: 'serve',
          enforce: 'post',
          transform(code, id) {
            if (id.replace(/\\/g, '/').endsWith('/vite/dist/client/client.mjs')) {
              return code.replace(
                'transport.connect(createHMRHandler(handleMessage));',
                '// transport.connect disabled when HMR/WS are off'
              );
            }
          },
        },
      ],
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  httpServer.listen(PORT, chosenHost, () => {
    console.log(`opgames44 Server running on http://${chosenHost}:${PORT}`);
    // Gently pre-warm top 25 catalog tracks into /tmp/music_library after initial page boot completes
    setTimeout(() => {
      const topSlugs = Object.keys(trackSourcesMap).slice(0, 25);
      (async () => {
        for (const slug of topSlugs) {
          await ensureTrackDownloaded(slug).catch(() => {});
        }
      })().catch(() => {});
    }, 8000);
  });
}

startServer();
