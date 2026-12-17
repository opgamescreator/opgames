import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronRight,
  Clock,
  Compass,
  Flag,
  Globe2,
  MapPin,
  Package,
  Route,
  Shuffle,
  Utensils
} from 'lucide-react';
import {
  EngineProps,
  compassBearingArrow,
  dailySeedIndex,
  getThemeTokens,
  haversineKm,
  normalizeGuessText
} from './shared';
import { CountryInfo, WORLD_COUNTRIES } from './worldData';

/* ==========================================================================
   SHARED INTERACTIVE SVG WORLD MAP (Self-contained, offline, crisp)
   ========================================================================== */
function projectEquirect(lat: number, lng: number, w = 800, h = 400): { x: number; y: number } {
  const x = ((lng + 180) / 360) * w;
  const y = ((90 - lat) / 180) * h;
  return { x, y };
}

function unprojectEquirect(x: number, y: number, w = 800, h = 400): { lat: number; lng: number } {
  const lng = (x / w) * 360 - 180;
  const lat = 90 - (y / h) * 180;
  return { lat, lng };
}

const CONTINENT_SILHOUETTES = [
  // Simplified recognizable continental landmass outlines (800x400 equirectangular)
  'M 80,55 L 185,48 L 235,88 L 210,130 L 175,155 L 155,148 L 135,120 L 95,105 Z', // North America
  'M 218,175 L 282,190 L 308,238 L 270,318 L 242,360 L 232,315 L 214,240 Z', // South America
  'M 368,62 L 455,52 L 485,82 L 460,118 L 395,125 L 365,108 Z', // Europe
  'M 362,135 L 448,132 L 495,175 L 480,260 L 438,312 L 405,270 L 385,205 L 352,175 Z', // Africa
  'M 465,55 L 690,52 L 730,105 L 685,175 L 605,205 L 540,185 L 480,145 Z', // Asia
  'M 642,248 L 725,252 L 745,308 L 695,328 L 642,298 Z', // Australia
  'M 755,310 L 775,305 L 772,340 L 750,342 Z' // New Zealand
];

const WorldPinMap: React.FC<{
  pin?: { lat: number; lng: number } | null;
  targetPin?: { lat: number; lng: number } | null;
  markers?: Array<{ lat: number; lng: number; color: string; label?: string; radius?: number }>;
  onSelectCoord?: (lat: number, lng: number) => void;
  interactive?: boolean;
}> = ({ pin, targetPin, markers = [], onSelectCoord, interactive = true }) => {
  const handleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!interactive || !onSelectCoord) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 800;
    const y = ((e.clientY - rect.top) / rect.height) * 400;
    const { lat, lng } = unprojectEquirect(x, y, 800, 400);
    onSelectCoord(lat, lng);
  };

  const pXY = pin ? projectEquirect(pin.lat, pin.lng) : null;
  const tXY = targetPin ? projectEquirect(targetPin.lat, targetPin.lng) : null;

  return (
    <div className="w-full rounded-xl overflow-hidden border border-slate-700/70 bg-[#041024] relative">
      <svg
        viewBox="0 0 800 400"
        onClick={handleClick}
        className={`w-full h-auto block select-none ${interactive ? 'cursor-crosshair' : ''}`}
      >
        {/* Grid lines */}
        {[-60, -30, 0, 30, 60].map((lat) => {
          const { y } = projectEquirect(lat, 0);
          return <line key={lat} x1={0} y1={y} x2={800} y2={y} stroke="#1e293b" strokeWidth={1} strokeDasharray="4 4" />;
        })}
        {[-120, -60, 0, 60, 120].map((lng) => {
          const { x } = projectEquirect(0, lng);
          return <line key={lng} x1={x} y1={0} x2={x} y2={400} stroke="#1e293b" strokeWidth={1} strokeDasharray="4 4" />;
        })}
        {CONTINENT_SILHOUETTES.map((d, idx) => (
          <path key={idx} d={d} fill="#13294b" stroke="#2563eb44" strokeWidth={1.5} />
        ))}

        {/* Country markers */}
        {markers.map((m, i) => {
          const pt = projectEquirect(m.lat, m.lng);
          return (
            <g key={i}>
              <circle cx={pt.x} cy={pt.y} r={m.radius || 7} fill={m.color} stroke="#ffffffaa" strokeWidth={1.5} />
              {m.label && (
                <text x={pt.x} y={pt.y - 10} textAnchor="middle" fill="#e2e8f0" fontSize={10} fontWeight="bold">
                  {m.label}
                </text>
              )}
            </g>
          );
        })}

        {pXY && tXY && (
          <line x1={pXY.x} y1={pXY.y} x2={tXY.x} y2={tXY.y} stroke="#facc15" strokeWidth={2} strokeDasharray="6 4" />
        )}

        {pXY && (
          <g transform={`translate(${pXY.x}, ${pXY.y})`}>
            <circle r={7} fill="#38bdf8" stroke="#ffffff" strokeWidth={2} />
            <text y={-11} textAnchor="middle" fill="#38bdf8" fontSize={11} fontWeight="bold">
              YOU
            </text>
          </g>
        )}

        {tXY && (
          <g transform={`translate(${tXY.x}, ${tXY.y})`}>
            <circle r={8} fill="#10b981" stroke="#ffffff" strokeWidth={2} />
            <text y={-12} textAnchor="middle" fill="#34d399" fontSize={11} fontWeight="bold">
              ACTUAL
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

/* ==========================================================================
   1. HISTORY & TIME GAMES (TimeGuessr, Chronophoto, WikiTrivia, WhenTaken)
   ========================================================================== */
interface HistoricalScene {
  title: string;
  year: number;
  location: string;
  country: string;
  lat: number;
  lng: number;
  visualClue: string;
  eraHints: string[];
}

const HISTORICAL_SCENES: HistoricalScene[] = [
  { title: 'First Powered Flight at Kitty Hawk', year: 1903, location: 'Kill Devil Hills, NC', country: 'United States', lat: 36.0, lng: -75.7, visualClue: 'Biplane glider crafted of spruce wood & muslin fabric skimming windy coastal dunes with two brothers watching.', eraHints: ['Early Edwardian coats & flat caps', 'Double-wing Wright Flyer I', 'Soft sepia glass-plate negative grain'] },
  { title: 'Construction of the Golden Gate Bridge Towers', year: 1935, location: 'San Francisco, CA', country: 'United States', lat: 37.8, lng: -122.5, visualClue: 'Art-Deco steel towers rising in red-lead primer above foggy Pacific strait with wooden scaffolding and suspension cables.', eraHints: ['Great Depression WPA public works', 'Steelworkers on open catwalks without harnesses', 'Pre-WWII sedan silhouettes on marina road'] },
  { title: 'Breaking the Sound Barrier (Bell X-1)', year: 1947, location: 'Mojave Desert, CA', country: 'United States', lat: 34.9, lng: -117.9, visualClue: 'Bright orange bullet-shaped rocket research plane dropped beneath a B-29 Superfortress over dry desert lakebed.', eraHints: ['Chuck Yeager experimental flight test', 'Post-WWII propeller bomber mothership', 'Matte black-and-white newsreel stills'] },
  { title: 'First Ascent of Mount Everest Summit Photo', year: 1953, location: 'Khumbu / Himalaya Border', country: 'Nepal', lat: 27.99, lng: 86.93, visualClue: 'High-altitude mountaineer in bulky canvas down suit holding an ice axe with fluttering Union Jack & Nepali flags.', eraHints: ['Edmund Hillary & Tenzing Norgay expedition', 'Oxygen cylinders strapped with leather harnesses', 'Kodachrome early color mountaineering print'] },
  { title: 'First Beatlemania Arrival at JFK Airport', year: 1964, location: 'Queens, New York', country: 'United States', lat: 40.64, lng: -73.78, visualClue: 'Four mop-top musicians waving from Pan Am airplane stairs while thousands of screaming teenagers hold cardboard signs.', eraHints: ['Pan Am Boeing 707 jetliner staircase', 'Narrow lapelled 1960s mod suits', 'Bulk flashbulb press cameras'] },
  { title: 'Apollo 11 Lunar Module on Sea of Tranquility', year: 1969, location: 'Launch Control: Cape Canaveral, FL', country: 'United States', lat: 28.57, lng: -80.65, visualClue: 'Gold-foil-wrapped lander descending onto powdery grey regolith with crisp long shadows and Hasselblad chest camera.', eraHints: ['White A7L Apollo pressure suit', 'High-contrast monochrome TV broadcast overlay', 'Gold Kapton foil thermal insulation'] },
  { title: 'Opening of the Sydney Opera House Forecourt', year: 1973, location: 'Sydney Harbour, NSW', country: 'Australia', lat: -33.85, lng: 151.21, visualClue: 'Interlocking white sail-shaped concrete shells beside steel arch bridge as ferries cross sunlit blue harbor.', eraHints: ['Flared trousers & wide collar 70s fashion', 'Warm Kodak Ektachrome teal-blue harbor color', 'Architectural concrete shell debut'] },
  { title: 'First Apple Macintosh Desktop Debut', year: 1984, location: 'Cupertino, CA', country: 'United States', lat: 37.33, lng: -122.03, visualClue: 'Beige all-in-one cube computer with 9-inch monochrome CRT screen and 3.5-inch floppy slot sitting on dark auditorium table.', eraHints: ['1980s double-breasted blazer & striped tie', 'Original crisp bitmap "hello" cursive screen', 'Floppy disk drive without CD tray'] },
  { title: 'Crowds Climbing Atop the Berlin Wall', year: 1989, location: 'Brandenburg Gate, Berlin', country: 'Germany', lat: 52.52, lng: 13.38, visualClue: 'Thousands gathered beside graffiti-covered concrete wall panels in November frost with Trabant cars honking nearby.', eraHints: ['Puffy neon 80s parkas & denim jackets', 'Brandenburg Gate visible behind spray-painted wall', 'November evening floodlight glow'] },
  { title: 'Nelson Mandela Inauguration Speech', year: 1994, location: 'Pretoria, Gauteng', country: 'South Africa', lat: -25.74, lng: 28.21, visualClue: 'Packed amphitheater steps at the Union Buildings under sunny skies with new six-color geometric flag flying overhead.', eraHints: ['Mid-1990s CRT news broadcast badges', 'Union Buildings sandstone colonnade', 'Early 90s boxy official sedans'] },
  { title: 'Opening Ceremony of the Beijing Bird’s Nest Stadium', year: 2008, location: 'Chaoyang, Beijing', country: 'China', lat: 39.99, lng: 116.39, visualClue: 'Monumental steel-lattice stadium glowing crimson as synchronized drummers illuminate LED Fou drums beneath fireworks.', eraHints: ['Early HD widescreen broadcast clarity', 'Heartbeat illuminated percussive arrays', 'Modern smartphone-free audience glow'] },
  { title: 'James Webb Space Telescope Deep Field Reveal', year: 2022, location: 'Goddard Space Flight Center, MD', country: 'United States', lat: 38.99, lng: -76.85, visualClue: 'Six-pointed golden diffraction spikes bursting across galaxies warped into gravitational arcs on an auditorium wall.', eraHints: ['Modern 4K digital press hall', '18 hexagonal beryllium-gold mirror signature', 'Clean sans-serif NASA briefing banners'] },
  { title: 'Inaugural Bullet Train (Shinkansen) Departure', year: 1964, location: 'Tokyo Station, Tokyo', country: 'Japan', lat: 35.68, lng: 139.77, visualClue: 'Sleek cream-and-blue bullet nose train draped with paper confetti ribbons along crowded Tokyo platform.', eraHints: ['0 Series Shinkansen streamlined nose', '1960s Tokyo Olympics infrastructure debut', 'Black-and-white & early color film mix'] },
  { title: 'Channel Tunnel Breakthrough Handshake', year: 1990, location: 'English Channel (Dover/Calais)', country: 'United Kingdom', lat: 51.05, lng: 1.4, visualClue: 'Two hard-hatted tunnelers shaking hands through a jagged chalk limestone opening deep beneath the seabed.', eraHints: ['Late 80s/1990 yellow hard hats & coveralls', 'British & French national flags side by side', 'Chalk marl boring tunnel ring wall'] },
  { title: 'First Concorde Supersonic Passenger Flight', year: 1976, location: 'Heathrow / Charles de Gaulle', country: 'France', lat: 49.01, lng: 2.55, visualClue: 'Needle-nosed delta-wing white jet tilting its drooping visor cockpit over wet European tarmac.', eraHints: ['Delta wing & drooped Concorde nose', '1970s wide-lapel airline uniforms', 'Grainy Kodachrome airport tarmac'] }
];

export const HistoryGamesEngine: React.FC<EngineProps> = ({ gameId, activeTheme }) => {
  const t = getThemeTokens(activeTheme);

  // WikiTrivia mode: chronological card timeline
  const [timeline, setTimeline] = useState<HistoricalScene[]>(() => {
    const shuffled = [...HISTORICAL_SCENES].sort(() => Math.random() - 0.5);
    return [shuffled[0]];
  });
  const [deck, setDeck] = useState<HistoricalScene[]>(() =>
    [...HISTORICAL_SCENES].sort(() => Math.random() - 0.5).slice(1)
  );
  const [lives, setLives] = useState(3);
  const [wikiStreak, setWikiStreak] = useState(0);
  const [wikiFeedback, setWikiFeedback] = useState<string | null>(null);

  // TimeGuessr / Chronophoto / WhenTaken state
  const [sceneIdx, setSceneIdx] = useState(() => dailySeedIndex(HISTORICAL_SCENES.length, gameId.length));
  const [yearGuess, setYearGuess] = useState(1975);
  const [pin, setPin] = useState<{ lat: number; lng: number } | null>(null);
  const [locked, setLocked] = useState<Array<{ title: string; yearDiff: number; km: number | null; pts: number }>>([]);

  if (gameId === 'wikitrivia') {
    const currentCard = deck[0];
    const placeCard = (insertIdx: number) => {
      if (!currentCard || lives <= 0) return;
      const prevYear = insertIdx > 0 ? timeline[insertIdx - 1].year : -Infinity;
      const nextYear = insertIdx < timeline.length ? timeline[insertIdx].year : Infinity;
      const correct = currentCard.year >= prevYear && currentCard.year <= nextYear;

      const nextTimeline = [...timeline, currentCard].sort((a, b) => a.year - b.year);
      setTimeline(nextTimeline);
      setDeck((d) => d.slice(1));

      if (correct) {
        setWikiStreak((s) => s + 1);
        setWikiFeedback(`Spot on! "${currentCard.title}" was in ${currentCard.year}.`);
      } else {
        setLives((l) => l - 1);
        setWikiFeedback(`Missed! "${currentCard.title}" actually happened in ${currentCard.year}.`);
      }
    };

    const restartWiki = () => {
      const s = [...HISTORICAL_SCENES].sort(() => Math.random() - 0.5);
      setTimeline([s[0]]);
      setDeck(s.slice(1));
      setLives(3);
      setWikiStreak(0);
      setWikiFeedback(null);
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
        <div className="max-w-4xl mx-auto flex flex-col gap-4">
          <div className="rounded-2xl border p-4 flex items-center justify-between" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-widest text-sky-400">
                WikiTrivia · Chronological Timeline
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                Streak: {wikiStreak} · Lives Remaining: {'❤️'.repeat(Math.max(0, lives))}
              </div>
            </div>
            <button
              type="button"
              onClick={restartWiki}
              className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 cursor-pointer"
              style={{ borderColor: t.border }}
            >
              New Timeline
            </button>
          </div>

          {wikiFeedback && (
            <div className="rounded-xl border border-sky-500/35 bg-sky-500/10 px-4 py-2.5 text-xs font-bold text-sky-200">
              {wikiFeedback}
            </div>
          )}

          {currentCard && lives > 0 ? (
            <div className="rounded-2xl border p-5 text-center" style={{ backgroundColor: t.cardBg, borderColor: t.accent }}>
              <div className="text-xs uppercase font-bold text-slate-400">Place This Event On Your Timeline</div>
              <h2 className="text-xl font-black text-white mt-1">{currentCard.title}</h2>
              <p className="text-xs text-slate-300 mt-1">{currentCard.location}</p>
            </div>
          ) : (
            <div className="rounded-2xl border p-6 text-center" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
              <h2 className="text-2xl font-black text-white">
                {lives <= 0 ? 'Out of Lives!' : 'Timeline Cleared!'} Final Streak: {wikiStreak}
              </h2>
              <button
                type="button"
                onClick={restartWiki}
                className="mt-3 px-5 py-2.5 rounded-xl text-xs font-black cursor-pointer"
                style={{ backgroundColor: t.accent, color: t.accentText }}
              >
                Play Again
              </button>
            </div>
          )}

          <div className="flex flex-col gap-2">
            {currentCard && lives > 0 && (
              <button
                type="button"
                onClick={() => placeCard(0)}
                className="py-2 rounded-xl border border-dashed border-sky-500/40 text-xs font-bold text-sky-300 hover:bg-sky-500/10 cursor-pointer"
              >
                ↑ Place BEFORE {timeline[0].year}
              </button>
            )}
            {timeline.map((item, idx) => (
              <React.Fragment key={item.title}>
                <div className="rounded-xl border p-3.5 flex items-center justify-between bg-slate-900/80 border-slate-700/70">
                  <div>
                    <div className="text-sm font-extrabold text-white">{item.title}</div>
                    <div className="text-xs text-slate-400">{item.location}</div>
                  </div>
                  <span className="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 font-mono font-black text-sm">
                    {item.year}
                  </span>
                </div>
                {currentCard && lives > 0 && (
                  <button
                    type="button"
                    onClick={() => placeCard(idx + 1)}
                    className="py-2 rounded-xl border border-dashed border-sky-500/40 text-xs font-bold text-sky-300 hover:bg-sky-500/10 cursor-pointer"
                  >
                    + Place {idx + 1 < timeline.length ? `BETWEEN ${item.year} and ${timeline[idx + 1].year}` : `AFTER ${item.year}`}
                  </button>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // TimeGuessr / WhenTaken / Chronophoto
  const needsMap = gameId !== 'chronophoto';
  const scene = HISTORICAL_SCENES[sceneIdx % HISTORICAL_SCENES.length];
  const currentDone = locked[locked.length - 1]?.title === scene.title ? locked[locked.length - 1] : null;
  const totalPts = locked.reduce((a, b) => a + b.pts, 0);

  const submitHistoryGuess = () => {
    if (currentDone) return;
    const yearDiff = Math.abs(yearGuess - scene.year);
    const yearPts = Math.max(0, Math.round(5000 * Math.exp(-yearDiff / 14)));
    let km: number | null = null;
    let mapPts = 0;
    if (needsMap && pin) {
      km = Math.round(haversineKm(pin.lat, pin.lng, scene.lat, scene.lng));
      mapPts = Math.max(0, Math.round(5000 * Math.exp(-km / 1800)));
    }
    setLocked((prev) => [...prev, { title: scene.title, yearDiff, km, pts: yearPts + mapPts }]);
  };

  const nextScene = () => {
    setSceneIdx((i) => (i + 1) % HISTORICAL_SCENES.length);
    setPin(null);
    setYearGuess(1970);
  };

  return (
    <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
      <div className="max-w-4xl mx-auto flex flex-col gap-4">
        <div className="rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-2" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
          <div>
            <div className="text-xs font-extrabold uppercase tracking-widest text-rose-400">
              {gameId === 'chronophoto' ? 'Chronophoto · Exact Year Deduction' : gameId === 'whentaken' ? 'WhenTaken · Place & Year' : 'TimeGuessr · Historical Time + Place'}
            </div>
            <div className="text-xs text-slate-400">Rounds Completed: {locked.length} · Score: {totalPts.toLocaleString()}</div>
          </div>
          <button
            type="button"
            onClick={nextScene}
            className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 flex items-center gap-1.5 cursor-pointer"
            style={{ borderColor: t.border }}
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Skip / Next Scene</span>
          </button>
        </div>

        <div className="rounded-2xl border p-5 flex flex-col gap-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 flex flex-col gap-2">
            <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300">Historical Scene Clues</div>
            <p className="text-base font-bold text-white leading-relaxed">{scene.visualClue}</p>
            <div className="flex flex-wrap gap-2 mt-1">
              {scene.eraHints.map((h) => (
                <span key={h} className="text-xs px-2.5 py-1 rounded-lg bg-slate-800/90 text-slate-300 border border-slate-700">
                  {h}
                </span>
              ))}
            </div>
          </div>

          {needsMap && (
            <div className="flex flex-col gap-1.5">
              <div className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                <span>{pin ? `Pinned (${pin.lat.toFixed(1)}°, ${pin.lng.toFixed(1)}°)` : 'Click anywhere on the world map to place your pin'}</span>
              </div>
              <WorldPinMap
                pin={pin}
                targetPin={currentDone ? { lat: scene.lat, lng: scene.lng } : null}
                onSelectCoord={(lat, lng) => !currentDone && setPin({ lat, lng })}
                interactive={!currentDone}
              />
            </div>
          )}

          <div className="rounded-xl border border-slate-700/70 bg-slate-900/70 p-4 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400">1900</span>
              <span className="text-2xl font-black text-white font-mono">{yearGuess}</span>
              <span className="text-xs font-bold text-slate-400">2025</span>
            </div>
            <input
              type="range"
              min={1900}
              max={2025}
              value={yearGuess}
              disabled={Boolean(currentDone)}
              onChange={(e) => setYearGuess(Number(e.target.value))}
              className="w-full accent-rose-400 cursor-pointer"
            />
          </div>

          {!currentDone ? (
            <button
              type="button"
              onClick={submitHistoryGuess}
              disabled={needsMap && !pin}
              className="py-3 px-6 rounded-xl text-sm font-black cursor-pointer disabled:opacity-50 self-end"
              style={{ backgroundColor: t.accent, color: t.accentText }}
            >
              {needsMap && !pin ? 'Drop a Pin on the Map First' : 'Lock In Guess'}
            </button>
          ) : (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-sm font-black text-emerald-300">
                  {scene.title} ({scene.year}) · {scene.location}
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  Off by {currentDone.yearDiff} years
                  {currentDone.km !== null ? ` · ${currentDone.km.toLocaleString()} km away` : ''} ·{' '}
                  <strong className="text-white">+{currentDone.pts.toLocaleString()} pts</strong>
                </div>
              </div>
              <button
                type="button"
                onClick={nextScene}
                className="px-4 py-2 rounded-xl text-xs font-black cursor-pointer shrink-0"
                style={{ backgroundColor: t.accent, color: t.accentText }}
              >
                Next Scene →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ==========================================================================
   2. ALL 9 GEOGRAPHY GAMES ENGINE
   (Tradle, Travle, Worldle, Globle, Flagle, GeoGrid, Countryle, OpenGuessr, FoodGuessr)
   ========================================================================== */
const SvgFlag: React.FC<{ flag: CountryInfo['flag']; revealedCount?: number }> = ({
  flag,
  revealedCount = 6
}) => {
  const [c1, c2, c3] = flag.colors;
  const tiles = [0, 1, 2, 3, 4, 5];

  return (
    <div className="relative w-full max-w-sm mx-auto aspect-[3/2] rounded-xl overflow-hidden border border-slate-600 shadow-lg bg-slate-900">
      <svg viewBox="0 0 300 200" className="w-full h-full block">
        {flag.type === 'h3' && (
          <>
            <rect width="300" height="67" y="0" fill={c1} />
            <rect width="300" height="67" y="66.5" fill={c2} />
            <rect width="300" height="67" y="133" fill={c3} />
          </>
        )}
        {flag.type === 'v3' && (
          <>
            <rect width="100" height="200" x="0" fill={c1} />
            <rect width="100" height="200" x="100" fill={c2} />
            <rect width="100" height="200" x="200" fill={c3} />
          </>
        )}
        {flag.type === 'h2' && (
          <>
            <rect width="300" height="100" y="0" fill={c1} />
            <rect width="300" height="100" y="100" fill={c2} />
          </>
        )}
        {flag.type === 'cross' && (
          <>
            <rect width="300" height="200" fill={c1} />
            <rect x="85" y="0" width="42" height="200" fill={c2} />
            <rect x="0" y="79" width="300" height="42" fill={c2} />
            {c3 !== c1 && (
              <>
                <rect x="94" y="0" width="24" height="200" fill={c3} />
                <rect x="0" y="88" width="300" height="24" fill={c3} />
              </>
            )}
          </>
        )}
        {flag.type === 'circle' && (
          <>
            <rect width="300" height="200" fill={c1} />
            <circle cx="150" cy="100" r="52" fill={c2} />
            {c3 !== c1 && <circle cx="150" cy="100" r="24" fill={c3} />}
          </>
        )}
        {flag.type === 'canton' && (
          <>
            <rect width="300" height="200" fill={c1} />
            <rect width="300" height="40" y="40" fill={c2} />
            <rect width="300" height="40" y="120" fill={c2} />
            <rect width="130" height="105" x="0" y="0" fill={c3} />
            <circle cx="65" cy="52" r="20" fill={c2} fillOpacity={0.9} />
          </>
        )}
      </svg>

      {revealedCount < 6 && (
        <div className="absolute inset-0 grid grid-cols-3 grid-rows-2">
          {tiles.map((tileIdx) => (
            <div
              key={tileIdx}
              className={`border border-slate-700/40 transition-opacity duration-300 flex items-center justify-center text-xs font-black ${
                tileIdx < revealedCount
                  ? 'opacity-0 pointer-events-none'
                  : 'bg-slate-900/95 text-slate-600'
              }`}
            >
              {tileIdx + 1}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

function findCountryMatch(raw: string): CountryInfo | undefined {
  const norm = normalizeGuessText(raw);
  if (!norm) return undefined;
  if (norm === 'usa' || norm === 'us' || norm === 'america') {
    return WORLD_COUNTRIES.find((c) => c.code === 'US');
  }
  if (norm === 'uk' || norm === 'britain' || norm === 'england') {
    return WORLD_COUNTRIES.find((c) => c.code === 'GB');
  }
  return (
    WORLD_COUNTRIES.find((c) => normalizeGuessText(c.name) === norm) ||
    WORLD_COUNTRIES.find((c) => norm.length >= 4 && normalizeGuessText(c.name).includes(norm))
  );
}

interface GeoGridRule {
  label: string;
  test: (c: CountryInfo) => boolean;
}

const GEOGRID_PAIRS: Array<{ rows: [GeoGridRule, GeoGridRule, GeoGridRule]; cols: [GeoGridRule, GeoGridRule, GeoGridRule] }> = [
  {
    rows: [
      { label: 'Europe', test: (c) => c.continent === 'Europe' },
      { label: 'Asia', test: (c) => c.continent === 'Asia' },
      { label: 'South America', test: (c) => c.continent === 'South America' }
    ],
    cols: [
      { label: 'Population > 40M', test: (c) => c.popM > 40 },
      { label: 'Area > 400k km²', test: (c) => c.areaK > 400 },
      { label: 'Speaks Spanish / Portuguese / French', test: (c) => /Spanish|Portuguese|French/i.test(c.officialLang) }
    ]
  },
  {
    rows: [
      { label: 'Southern Hemisphere', test: (c) => c.hemisphere === 'Southern' },
      { label: 'Northern Hemisphere', test: (c) => c.hemisphere === 'Northern' },
      { label: 'Island OR Cold Climate', test: (c) => c.island || c.climate === 'Cold' }
    ],
    cols: [
      { label: 'English Official', test: (c) => /English/i.test(c.officialLang) },
      { label: 'Population > 25M', test: (c) => c.popM > 25 },
      { label: 'Borders ≥ 2 Countries', test: (c) => c.neighbors.length >= 2 }
    ]
  }
];

export const GeoGamesEngine: React.FC<EngineProps> = ({ gameId, activeTheme }) => {
  const t = getThemeTokens(activeTheme);
  const [targetIdx, setTargetIdx] = useState(() => dailySeedIndex(WORLD_COUNTRIES.length, gameId.length + 5));
  const target = WORLD_COUNTRIES[targetIdx % WORLD_COUNTRIES.length];

  const [input, setInput] = useState('');
  const [guessed, setGuessed] = useState<CountryInfo[]>([]);
  const [pin, setPin] = useState<{ lat: number; lng: number } | null>(null);
  const [openDone, setOpenDone] = useState<{ km: number; pts: number } | null>(null);

  // Travle pairs (guaranteed reachable in WORLD_COUNTRIES graph)
  const travlePairs = useMemo(
    () => [
      { start: 'Portugal', end: 'Germany' },
      { start: 'Chile', end: 'Colombia' },
      { start: 'Spain', end: 'Poland' },
      { start: 'Mexico', end: 'Canada' },
      { start: 'Greece', end: 'China' },
      { start: 'Uruguay', end: 'Peru' }
    ],
    []
  );
  const [travleIdx, setTravleIdx] = useState(0);

  // GeoGrid state
  const [gridIdx, setGridIdx] = useState(0);
  const [selectedCell, setSelectedCell] = useState<number | null>(0);
  const [gridCells, setGridCells] = useState<Record<number, string>>({});
  const [gridErr, setGridErr] = useState<string | null>(null);

  const resetRound = () => {
    setTargetIdx(Math.floor(Math.random() * WORLD_COUNTRIES.length));
    setGuessed([]);
    setInput('');
    setPin(null);
    setOpenDone(null);
  };

  // --- GEOGRID ---
  if (gameId === 'geogrid') {
    const board = GEOGRID_PAIRS[gridIdx % GEOGRID_PAIRS.length];
    const usedNames = new Set(Object.values(gridCells));

    const handleGridSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (selectedCell === null) return;
      const country = findCountryMatch(input);
      if (!country) {
        setGridErr('Select a valid country from the list.');
        return;
      }
      if (usedNames.has(country.name)) {
        setGridErr(`${country.name} is already placed on this board.`);
        return;
      }
      const r = Math.floor(selectedCell / 3);
      const c = selectedCell % 3;
      const rowOk = board.rows[r].test(country);
      const colOk = board.cols[c].test(country);
      if (!rowOk || !colOk) {
        setGridErr(`${country.name} doesn’t match both "${board.rows[r].label}" and "${board.cols[c].label}".`);
        return;
      }
      setGridCells((prev) => ({ ...prev, [selectedCell]: country.name }));
      setGridErr(null);
      setInput('');
    };

    const filledCount = Object.keys(gridCells).length;

    return (
      <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          <div className="rounded-2xl border p-4 flex items-center justify-between" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-widest text-blue-400">
                GeoGrid · 3×3 Geography Matrix
              </div>
              <div className="text-xs text-slate-400">Solved {filledCount} / 9 squares</div>
            </div>
            <button
              type="button"
              onClick={() => {
                setGridIdx((i) => i + 1);
                setGridCells({});
                setGridErr(null);
              }}
              className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 cursor-pointer"
              style={{ borderColor: t.border }}
            >
              Switch Board
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2">
            <div />
            {board.cols.map((col) => (
              <div key={col.label} className="rounded-xl border border-slate-700 bg-slate-900/90 p-2.5 text-center text-xs font-black text-sky-300 flex items-center justify-center">
                {col.label}
              </div>
            ))}
            {board.rows.map((row, r) => (
              <React.Fragment key={row.label}>
                <div className="rounded-xl border border-slate-700 bg-slate-900/90 p-2.5 text-center text-xs font-black text-emerald-300 flex items-center justify-center">
                  {row.label}
                </div>
                {board.cols.map((_, c) => {
                  const cellIdx = r * 3 + c;
                  const val = gridCells[cellIdx];
                  const isSel = selectedCell === cellIdx;
                  return (
                    <button
                      key={cellIdx}
                      type="button"
                      onClick={() => setSelectedCell(cellIdx)}
                      className={`h-20 rounded-xl border text-xs font-black p-2 cursor-pointer transition-all ${
                        val
                          ? 'bg-emerald-500/20 border-emerald-500/60 text-emerald-200'
                          : isSel
                          ? 'bg-sky-500/15 border-sky-400 text-white'
                          : 'bg-slate-900/60 border-slate-700 text-slate-400 hover:border-slate-500'
                      }`}
                    >
                      {val || (isSel ? 'Type Answer Below' : 'Click to Fill')}
                    </button>
                  );
                })}
              </React.Fragment>
            ))}
          </div>

          <form onSubmit={handleGridSubmit} className="flex gap-2">
            <input
              list="geo-countries-list"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                selectedCell !== null
                  ? `Country for "${board.rows[Math.floor(selectedCell / 3)].label}" + "${board.cols[selectedCell % 3].label}"...`
                  : 'Select a grid cell first...'
              }
              className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white focus:outline-none"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl text-xs font-black cursor-pointer"
              style={{ backgroundColor: t.accent, color: t.accentText }}
            >
              Fill Cell
            </button>
          </form>
          {gridErr && <div className="text-xs font-bold text-rose-400">{gridErr}</div>}

          <datalist id="geo-countries-list">
            {WORLD_COUNTRIES.map((c) => (
              <option key={c.code} value={c.name} />
            ))}
          </datalist>
        </div>
      </div>
    );
  }

  // --- TRAVLE ---
  if (gameId === 'travle') {
    const pair = travlePairs[travleIdx % travlePairs.length];
    const visited = new Set([pair.start, ...guessed.map((g) => g.name)]);
    // BFS from pair.start using neighbors inside WORLD_COUNTRIES
    const byName = new Map(WORLD_COUNTRIES.map((c) => [c.name, c]));
    const isConnectedToEnd = (() => {
      const queue = [pair.start];
      const seen = new Set<string>([pair.start]);
      while (queue.length > 0) {
        const cur = queue.shift()!;
        if (cur === pair.end) return true;
        const info = byName.get(cur);
        for (const n of info?.neighbors || []) {
          if ((visited.has(n) || n === pair.end) && !seen.has(n)) {
            if (visited.has(cur)) {
              seen.add(n);
              queue.push(n);
            }
          }
        }
      }
      return false;
    })();

    const addBorderCountry = (e: React.FormEvent) => {
      e.preventDefault();
      if (isConnectedToEnd) return;
      const c = findCountryMatch(input);
      if (!c || c.name === pair.start || c.name === pair.end || guessed.some((g) => g.name === c.name)) {
        setInput('');
        return;
      }
      setGuessed((prev) => [...prev, c]);
      setInput('');
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          <div className="rounded-2xl border p-5 flex flex-col gap-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-widest text-teal-400">
                Travle · Land Border Route
              </span>
              <button
                type="button"
                onClick={() => {
                  setTravleIdx((i) => i + 1);
                  setGuessed([]);
                  setInput('');
                }}
                className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 cursor-pointer"
                style={{ borderColor: t.border }}
              >
                Next Route
              </button>
            </div>
            <h2 className="text-xl font-black text-white">
              Travel from <span className="text-teal-300">{pair.start}</span> to{' '}
              <span className="text-emerald-300">{pair.end}</span>
            </h2>
            <p className="text-xs text-slate-400">Name connecting countries along a valid border chain.</p>

            <form onSubmit={addBorderCountry} className="flex gap-2">
              <input
                list="geo-countries-list"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isConnectedToEnd}
                placeholder="Type a bordering country..."
                className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={isConnectedToEnd}
                className="px-5 py-2.5 rounded-xl text-xs font-black cursor-pointer disabled:opacity-50"
                style={{ backgroundColor: t.accent, color: t.accentText }}
              >
                Add Stop
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1.5 rounded-xl bg-teal-500/20 border border-teal-500/50 text-teal-200 text-xs font-black">
                START: {pair.start}
              </span>
              {guessed.map((g) => (
                <span key={g.code} className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-600 text-white text-xs font-bold">
                  {g.name}
                </span>
              ))}
              <span
                className={`px-3 py-1.5 rounded-xl border text-xs font-black ${
                  isConnectedToEnd
                    ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                    : 'bg-slate-900 border-slate-700 text-slate-400'
                }`}
              >
                TARGET: {pair.end}
              </span>
            </div>

            {isConnectedToEnd && (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm font-black text-emerald-300">
                Route Complete in {guessed.length} stop{guessed.length === 1 ? '' : 's'}!
              </div>
            )}
            <datalist id="geo-countries-list">
              {WORLD_COUNTRIES.map((c) => (
                <option key={c.code} value={c.name} />
              ))}
            </datalist>
          </div>
        </div>
      </div>
    );
  }

  // --- OPENGUESSR ---
  if (gameId === 'openguessr') {
    const lockPin = () => {
      if (!pin || openDone) return;
      const km = Math.round(haversineKm(pin.lat, pin.lng, target.lat, target.lng));
      const pts = Math.max(0, Math.round(5000 * Math.exp(-km / 1800)));
      setOpenDone({ km, pts });
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
        <div className="max-w-4xl mx-auto flex flex-col gap-4">
          <div className="rounded-2xl border p-5 flex flex-col gap-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-widest text-sky-400">
                OpenGuessr · Street Clue Detective
              </span>
              <button
                type="button"
                onClick={resetRound}
                className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 cursor-pointer"
                style={{ borderColor: t.border }}
              >
                New Drop
              </button>
            </div>
            <div className="rounded-xl border border-sky-500/30 bg-sky-500/5 p-4">
              <div className="text-xs uppercase font-bold text-sky-300 mb-1">Roadside Observation</div>
              <p className="text-base font-bold text-white">{target.streetClue}</p>
            </div>
            <WorldPinMap
              pin={pin}
              targetPin={openDone ? { lat: target.lat, lng: target.lng } : null}
              onSelectCoord={(lat, lng) => !openDone && setPin({ lat, lng })}
              interactive={!openDone}
            />
            {!openDone ? (
              <button
                type="button"
                onClick={lockPin}
                disabled={!pin}
                className="px-5 py-2.5 rounded-xl text-xs font-black self-end cursor-pointer disabled:opacity-50"
                style={{ backgroundColor: t.accent, color: t.accentText }}
              >
                {pin ? 'Confirm Map Guess' : 'Click Map to Drop Pin'}
              </button>
            ) : (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex items-center justify-between">
                <div className="text-sm text-white">
                  Actual Country: <strong className="text-emerald-300">{target.name}</strong> ({openDone.km.toLocaleString()} km away · {openDone.pts.toLocaleString()} pts)
                </div>
                <button
                  type="button"
                  onClick={resetRound}
                  className="px-4 py-2 rounded-xl text-xs font-black cursor-pointer"
                  style={{ backgroundColor: t.accent, color: t.accentText }}
                >
                  Next Location
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- TRADLE / WORLDLE / GLOBLE / FLAGLE / COUNTRYLE / FOODGUESSR ---
  const won = guessed.some((g) => g.code === target.code);
  const unlimited = gameId === 'globle' || gameId === 'countryle';
  const maxTries = unlimited ? 99 : 6;
  const lost = !won && guessed.length >= maxTries;

  const submitCountryGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (won || lost) return;
    const match = findCountryMatch(input);
    if (!match || guessed.some((g) => g.code === match.code)) {
      setInput('');
      return;
    }
    setGuessed((prev) => [match, ...prev]);
    setInput('');
  };

  return (
    <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
      <div className="max-w-3xl mx-auto flex flex-col gap-4">
        <div className="rounded-2xl border p-5 flex flex-col gap-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-widest" style={{ color: t.accent }}>
              {gameId.toUpperCase()} · {unlimited ? `${guessed.length} guesses` : `${guessed.length}/${maxTries} guesses`}
            </span>
            <button
              type="button"
              onClick={resetRound}
              className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 flex items-center gap-1.5 cursor-pointer"
              style={{ borderColor: t.border }}
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>New Country</span>
            </button>
          </div>

          {/* Game-specific visual clue */}
          {gameId === 'tradle' && (
            <div className="flex flex-col gap-2">
              <div className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Package className="w-4 h-4 text-teal-400" />
                <span>National Export Breakdown (Guess the exporting country)</span>
              </div>
              <div className="w-full h-24 rounded-xl overflow-hidden flex border border-slate-700">
                {target.exports.map((ex) => (
                  <div
                    key={ex.label}
                    style={{ width: `${ex.pct}%`, backgroundColor: ex.color }}
                    className="h-full p-2 flex flex-col justify-between text-white border-r border-black/25 last:border-0 overflow-hidden"
                    title={`${ex.label}: ${ex.pct}%`}
                  >
                    <span className="text-[11px] font-black leading-tight line-clamp-2">{ex.label}</span>
                    <span className="text-xs font-mono font-bold">{ex.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {gameId === 'flagle' && (
            <SvgFlag flag={target.flag} revealedCount={won || lost ? 6 : Math.min(6, guessed.length + 1)} />
          )}

          {gameId === 'foodguessr' && (
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 flex flex-col gap-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <Utensils className="w-4 h-4" />
                <span>Traditional National Cuisine Clues</span>
              </div>
              {target.dishes.map((d) => (
                <div key={d.name} className="text-sm text-white">
                  <strong>{d.name}:</strong> <span className="text-slate-300">{d.clue}</span>
                </div>
              ))}
            </div>
          )}

          {gameId === 'globle' && (
            <WorldPinMap
              interactive={false}
              markers={guessed.map((g) => {
                const km = haversineKm(g.lat, g.lng, target.lat, target.lng);
                const color =
                  g.code === target.code
                    ? '#10b981'
                    : km < 1500
                    ? '#ef4444'
                    : km < 3500
                    ? '#f97316'
                    : km < 6500
                    ? '#facc15'
                    : '#e2e8f0';
                return { lat: g.lat, lng: g.lng, color, label: g.code };
              })}
            />
          )}

          {gameId === 'worldle' && (
            <div className="rounded-xl border border-slate-700 bg-slate-900/70 p-4 flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-400">Territory Intel</div>
                <div className="text-sm font-bold text-white mt-0.5">
                  Hemisphere: {target.hemisphere} · Climate: {target.climate} · Area: ~{target.areaK.toLocaleString()}k km²
                </div>
              </div>
              <Globe2 className="w-8 h-8 text-emerald-400 shrink-0" />
            </div>
          )}

          <form onSubmit={submitCountryGuess} className="flex gap-2">
            <input
              list="geo-countries-list"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={won || lost}
              placeholder="Type a country name..."
              className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={won || lost}
              className="px-5 py-2.5 rounded-xl text-xs font-black cursor-pointer disabled:opacity-50"
              style={{ backgroundColor: t.accent, color: t.accentText }}
            >
              Guess
            </button>
          </form>

          <datalist id="geo-countries-list">
            {WORLD_COUNTRIES.map((c) => (
              <option key={c.code} value={c.name} />
            ))}
          </datalist>

          <div className="flex flex-col gap-2">
            {guessed.map((g) => {
              const km = Math.round(haversineKm(g.lat, g.lng, target.lat, target.lng));
              const arrow = compassBearingArrow(g.lat, g.lng, target.lat, target.lng);
              const prox = Math.max(0, Math.round((1 - km / 20000) * 100));
              const isMatch = g.code === target.code;

              if (gameId === 'countryle') {
                return (
                  <div
                    key={g.code}
                    className={`rounded-xl border p-3 grid grid-cols-2 sm:grid-cols-6 gap-2 text-xs text-center ${
                      isMatch ? 'bg-emerald-500/20 border-emerald-500/50' : 'bg-slate-900/80 border-slate-700'
                    }`}
                  >
                    <div className="font-black text-white">{g.name}</div>
                    <div className={g.continent === target.continent ? 'text-emerald-300 font-bold' : 'text-slate-400'}>
                      {g.continent}
                    </div>
                    <div className={g.hemisphere === target.hemisphere ? 'text-emerald-300 font-bold' : 'text-slate-400'}>
                      {g.hemisphere}
                    </div>
                    <div className="text-slate-200 font-mono">
                      {g.popM}M {g.popM < target.popM ? '↑' : g.popM > target.popM ? '↓' : '✓'}
                    </div>
                    <div className="text-slate-200 font-mono">
                      {g.areaK}k {g.areaK < target.areaK ? '↑' : g.areaK > target.areaK ? '↓' : '✓'}
                    </div>
                    <div className={g.climate === target.climate ? 'text-emerald-300 font-bold' : 'text-slate-400'}>
                      {g.climate}
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={g.code}
                  className={`rounded-xl border px-4 py-2.5 flex items-center justify-between text-xs ${
                    isMatch
                      ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-200'
                      : 'bg-slate-900/80 border-slate-700 text-slate-200'
                  }`}
                >
                  <span className="font-extrabold">{g.name}</span>
                  <div className="flex items-center gap-3 font-mono font-bold">
                    {isMatch ? (
                      <span className="text-emerald-300 flex items-center gap-1">
                        <Check className="w-4 h-4" /> Correct!
                      </span>
                    ) : (
                      <>
                        <span>{km.toLocaleString()} km</span>
                        <span>{arrow}</span>
                        <span className="text-sky-300">{prox}%</span>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {(won || lost) && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex items-center justify-between">
              <span className="text-sm font-bold text-white">
                {won ? 'Nailed it!' : 'Out of guesses!'} Answer:{' '}
                <strong className="text-emerald-300">{target.name}</strong> ({target.continent})
              </span>
              <button
                type="button"
                onClick={resetRound}
                className="px-4 py-2 rounded-xl text-xs font-black cursor-pointer"
                style={{ backgroundColor: t.accent, color: t.accentText }}
              >
                Play Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
