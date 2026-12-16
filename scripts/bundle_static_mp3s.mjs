import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const SOURCES_PATH = path.resolve('server/trackSources.json');
const DIST_TRACKS_DIR = path.resolve('dist/music/tracks');
const TMP_DIR = '/tmp/static_mp3_build';

if (!fs.existsSync(SOURCES_PATH)) {
  console.error('Missing server/trackSources.json');
  process.exit(1);
}

fs.mkdirSync(DIST_TRACKS_DIR, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });

const trackSources = JSON.parse(fs.readFileSync(SOURCES_PATH, 'utf8'));
const entries = Object.entries(trackSources);

let activeFfmpeg = 0;
const ffmpegQueue = [];

async function transcodeToCompactMp3(rawPath, outPath) {
  while (activeFfmpeg >= 4) {
    await new Promise(resolve => ffmpegQueue.push(resolve));
  }
  activeFfmpeg++;
  try {
    await execFileAsync(
      'ffmpeg',
      [
        '-y',
        '-v',
        'error',
        '-i',
        rawPath,
        '-vn',
        '-c:a',
        'libmp3lame',
        '-b:a',
        '48k',
        '-ar',
        '32000',
        '-ac',
        '2',
        '-write_xing',
        '1',
        outPath,
      ],
      { timeout: 120000 }
    );
  } finally {
    activeFfmpeg--;
    const next = ffmpegQueue.shift();
    if (next) next();
  }
}

async function fetchBuffer(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          Accept: '*/*',
        },
        redirect: 'follow',
        signal: AbortSignal.timeout(35000),
      });
      if (!res.ok) {
        try {
          await res.body?.cancel();
        } catch {}
        await new Promise(r => setTimeout(r, 400 * (attempt + 1)));
        continue;
      }
      const arr = Buffer.from(await res.arrayBuffer());
      if (arr.byteLength >= 10000) return arr;
    } catch {
      await new Promise(r => setTimeout(r, 400 * (attempt + 1)));
    }
  }
  return null;
}

async function findFallbackArchiveUrl(artist, title) {
  const normArtist = /tyler,\s*the creator/i.test(artist)
    ? 'Tyler The Creator'
    : artist.replace(/\([^)]*\)/g, '').split(',')[0].split('&')[0].trim();
  const cleanTitle = title
    .replace(/\([^)]*feat[^)]*\)/gi, '')
    .replace(/\[[^\]]*\]/g, '')
    .replace(/\([^)]*remaster[^)]*\)/gi, '')
    .trim();
  const safeTitle = cleanTitle.replace(/["'()]/g, ' ').replace(/\s+/g, ' ').trim();
  const safeArtist = normArtist.replace(/[.,"'()]/g, ' ').replace(/\s+/g, ' ').trim();
  const titleWords = cleanTitle.toLowerCase().split(/\s+/).filter(w => w.length > 2);

  for (const q of [
    `title:("${safeTitle}") AND (${safeArtist}) AND mediatype:(audio)`,
    `(${safeTitle}) AND (${safeArtist}) AND mediatype:(audio)`,
  ]) {
    try {
      const sRes = await fetch(
        `https://archive.org/advancedsearch.php?q=${encodeURIComponent(q)}&fl[]=identifier&rows=5&output=json`,
        { signal: AbortSignal.timeout(10000) }
      );
      if (!sRes.ok) continue;
      const sJson = await sRes.json();
      for (const doc of sJson?.response?.docs || []) {
        if (!doc?.identifier) continue;
        const mRes = await fetch(`https://archive.org/metadata/${encodeURIComponent(doc.identifier)}/files`, {
          signal: AbortSignal.timeout(10000),
        });
        if (!mRes.ok) continue;
        const mJson = await mRes.json();
        const files = Array.isArray(mJson?.result) ? mJson.result : [];
        const candidates = files.filter(
          f => typeof f?.name === 'string' && /\.(mp3|m4a|ogg)$/i.test(f.name) && Number(f.size || 0) > 1000000
        );
        const match =
          candidates.find(f => titleWords.length > 0 && titleWords.every(w => f.name.toLowerCase().includes(w))) ||
          (q.startsWith('title:') ? candidates[0] : null);
        if (match?.name) {
          return `https://archive.org/download/${encodeURIComponent(doc.identifier)}/${match.name
            .split('/')
            .map(encodeURIComponent)
            .join('/')}`;
        }
      }
    } catch {}
  }
  return null;
}

async function processEntry([slug, meta]) {
  const destPath = path.join(DIST_TRACKS_DIR, slug);
  if (fs.existsSync(destPath) && fs.statSync(destPath).size > 10000) {
    return { status: 'EXISTS', bytes: fs.statSync(destPath).size };
  }

  const rawPath = path.join(TMP_DIR, `${slug}.raw`);
  const tmpOut = path.join(TMP_DIR, `${slug}.mp3`);
  try {
    let buf = await fetchBuffer(meta.url);
    if (!buf && meta.title) {
      const altUrl = await findFallbackArchiveUrl(meta.artist || '', meta.title);
      if (altUrl) buf = await fetchBuffer(altUrl);
    }
    if (!buf) return { status: 'FAILED', bytes: 0 };

    fs.writeFileSync(rawPath, buf);
    await transcodeToCompactMp3(rawPath, tmpOut);
    if (!fs.existsSync(tmpOut) || fs.statSync(tmpOut).size < 10000) {
      return { status: 'FAILED', bytes: 0 };
    }
    fs.copyFileSync(tmpOut, destPath);
    return { status: 'OK', bytes: fs.statSync(destPath).size };
  } catch {
    return { status: 'FAILED', bytes: 0 };
  } finally {
    try {
      if (fs.existsSync(rawPath)) fs.unlinkSync(rawPath);
    } catch {}
    try {
      if (fs.existsSync(tmpOut)) fs.unlinkSync(tmpOut);
    } catch {}
  }
}

(async () => {
  console.log(`Bundling ${entries.length} compact local MP3 tracks into dist/music/tracks/...`);
  let done = 0;
  let ok = 0;
  let failed = 0;
  let totalBytes = 0;
  const queue = [...entries];

  await Promise.all(
    Array.from({ length: 12 }, async () => {
      while (queue.length > 0) {
        const entry = queue.shift();
        const res = await processEntry(entry);
        done++;
        if (res.status === 'FAILED') {
          failed++;
          console.warn(`[WARN] Failed static bundle for ${entry[0]}`);
        } else {
          ok++;
          totalBytes += res.bytes;
        }
        if (done % 40 === 0 || done === entries.length) {
          console.log(
            `[STATIC MP3 PROGRESS] ${done}/${entries.length} | ok=${ok} failed=${failed} size=${(
              totalBytes /
              (1024 * 1024)
            ).toFixed(1)} MB`
          );
        }
      }
    })
  );

  console.log(
    `Finished bundling ${ok}/${entries.length} MP3s (${(totalBytes / (1024 * 1024)).toFixed(1)} MB total).`
  );
})();
