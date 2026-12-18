import React, { useEffect, useMemo, useState } from 'react';
import {
  Compass,
  Globe,
  Heart,
  MapPin,
  RotateCcw,
  Shuffle,
  Utensils
} from 'lucide-react';
import {
  EngineProps,
  compassBearingArrow,
  dailySeedIndex,
  haversineKm,
  loadStaticBank,
  normalizeGuessText
} from './shared';

// Simplified authentic equirectangular World Map SVG overlay + click-to-pin widget
interface WorldPinMapProps {
  pin: { lat: number; lng: number } | null;
  target?: { lat: number; lng: number } | null;
  onPin?: (lat: number, lng: number) => void;
  heatDots?: Array<{ lat: number; lng: number; color: string; label?: string }>;
  dark?: boolean;
}

const WorldPinMap: React.FC<WorldPinMapProps> = ({ pin, target, onPin, heatDots, dark = false }) => {
  const handleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!onPin) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / Math.max(1, rect.width);
    const yPct = (e.clientY - rect.top) / Math.max(1, rect.height);
    const lng = xPct * 360 - 180;
    const lat = 90 - yPct * 180;
    onPin(Number(lat.toFixed(2)), Number(lng.toFixed(2)));
  };

  const toXY = (lat: number, lng: number) => ({
    x: ((lng + 180) / 360) * 360,
    y: ((90 - lat) / 180) * 180
  });

  const pinPt = pin ? toXY(pin.lat, pin.lng) : null;
  const targetPt = target ? toXY(target.lat, target.lng) : null;

  return (
    <div className={`relative rounded-2xl overflow-hidden border ${dark ? 'border-slate-700 bg-[#071526]' : 'border-slate-300 bg-[#DCECF9]'}`}>
      <svg
        viewBox="0 0 360 180"
        onClick={handleClick}
        className={`w-full h-52 sm:h-64 block select-none ${onPin ? 'cursor-crosshair' : ''}`}
      >
        {/* Subtle latitude/longitude grid */}
        {[-60, -30, 0, 30, 60].map((lat) => (
          <line key={lat} x1="0" x2="360" y1={90 - lat} y2={90 - lat} stroke={dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.07)'} strokeWidth="0.5" />
        ))}
        {[-120, -60, 0, 60, 120].map((lng) => (
          <line key={lng} y1="0" y2="180" x1={180 + lng} x2={180 + lng} stroke={dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.07)'} strokeWidth="0.5" />
        ))}

        {/* Clean Stylized Continents Polygons */}
        <g fill={dark ? '#1E3A5F' : '#94C49B'} stroke={dark ? '#38BDF8' : '#477C56'} strokeWidth="0.4" opacity="0.9">
          {/* North America */}
          <path d="M18,22 L72,18 L92,38 L78,56 L66,64 L62,78 L54,82 L46,66 L32,54 L20,38 Z" />
          {/* Greenland */}
          <path d="M104,10 L132,8 L128,28 L108,26 Z" />
          {/* South America */}
          <path d="M68,86 L94,88 L106,106 L96,132 L82,154 L72,148 L72,118 L64,102 Z" />
          {/* Europe */}
          <path d="M158,24 L196,20 L206,36 L192,48 L170,48 L156,42 Z" />
          {/* Africa */}
          <path d="M158,54 L196,52 L214,68 L208,98 L194,126 L178,128 L172,96 L154,78 Z" />
          {/* Asia */}
          <path d="M198,20 L282,16 L316,32 L302,64 L274,78 L244,82 L222,70 L204,54 Z" />
          {/* Indonesia / Maritime SE Asia */}
          <path d="M268,88 L294,88 L298,96 L272,96 Z" />
          {/* Australia */}
          <path d="M282,112 L318,108 L326,132 L306,142 L282,134 Z" />
        </g>

        {/* Heat dots if provided (e.g. Globle) */}
        {(heatDots || []).map((d, i) => {
          const p = toXY(d.lat, d.lng);
          return <circle key={i} cx={p.x} cy={p.y} r="3.6" fill={d.color} stroke="#0f172a" strokeWidth="0.6" />;
        })}

        {/* Connection Line on Reveal */}
        {pinPt && targetPt && (
          <line x1={pinPt.x} y1={pinPt.y} x2={targetPt.x} y2={targetPt.y} stroke="#F59E0B" strokeWidth="1.2" strokeDasharray="3 2" />
        )}

        {/* User Pin */}
        {pinPt && (
          <g transform={`translate(${pinPt.x}, ${pinPt.y})`}>
            <circle r="4.5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.2" />
          </g>
        )}

        {/* Target Flag/Pin */}
        {targetPt && (
          <g transform={`translate(${targetPt.x}, ${targetPt.y})`}>
            <circle r="5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.4" />
          </g>
        )}
      </svg>
    </div>
  );
};

// Safe Photo Card for History / Dish images with vintage / culinary fallback
const SafeFeaturePhoto: React.FC<{ src?: string; alt: string; fallbackLabel: string; className?: string }> = ({
  src,
  alt,
  fallbackLabel,
  className = 'h-60 w-full'
}) => {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  if (!src || failed) {
    return (
      <div className={`${className} bg-gradient-to-br from-stone-800 via-stone-900 to-neutral-950 flex flex-col items-center justify-center p-6 text-center text-stone-200 border border-stone-700`}>
        <div className="text-xs font-extrabold uppercase tracking-widest text-amber-400 mb-1">Archival Dispatch</div>
        <div className="text-base font-bold max-w-md leading-snug">{fallbackLabel}</div>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} object-cover bg-stone-950`}
    />
  );
};

// ============================================================================
// HISTORY GAMES ENGINE: TimeGuessr, Chronophoto, WhenTaken, WikiTrivia
// ============================================================================
interface HistoryEventItem {
  id: string;
  year: number;
  title: string;
  description: string;
  img?: string;
  place: string;
  country: string;
  lat: number;
  lng: number;
  category: string;
}
interface HistoryBank {
  events: HistoryEventItem[];
}

export const HistoryGamesEngine: React.FC<EngineProps> = ({ gameId }) => {
  const [bank, setBank] = useState<HistoryBank | null>(null);
  const [idx, setIdx] = useState(0);
  const [yearGuess, setYearGuess] = useState(1965);
  const [pin, setPin] = useState<{ lat: number; lng: number } | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [roundNum, setRoundNum] = useState(1);

  // WikiTrivia timeline state
  const [timeline, setTimeline] = useState<HistoryEventItem[]>([]);
  const [deckIdx, setDeckIdx] = useState(1);
  const [lives, setLives] = useState(3);
  const [wikiStreak, setWikiStreak] = useState(0);
  const [wikiFeedback, setWikiFeedback] = useState<string | null>(null);

  useEffect(() => {
    loadStaticBank<HistoryBank>('webgames/history-bank.json').then((d) => {
      setBank(d);
      if (d.events?.length) {
        const start = dailySeedIndex(d.events.length, 707);
        setIdx(start);
        setTimeline([d.events[start % d.events.length]]);
        setDeckIdx((start + 1) % d.events.length);
      }
    });
  }, []);

  const photoPool = useMemo(() => {
    if (!bank?.events) return [];
    if (gameId === 'wikitrivia') return bank.events;
    const withPhotos = bank.events.filter((e) => Boolean(e.img) && e.year >= 1860);
    return withPhotos.length >= 1000 ? withPhotos : bank.events.filter((e) => e.year >= 1840);
  }, [bank, gameId]);

  if (!bank || !photoPool.length) {
    return <div className="p-8 text-center text-slate-400 text-sm">Loading 1,385 real historical records...</div>;
  }

  // --- WIKITRIVIA (wikitrivia.tomjwatson.com) ---
  if (gameId === 'wikitrivia') {
    const activeCard = bank.events[deckIdx % bank.events.length];
    const placeCardAt = (pos: number) => {
      if (lives <= 0) return;
      const before = pos > 0 ? timeline[pos - 1].year : -Infinity;
      const after = pos < timeline.length ? timeline[pos].year : Infinity;
      const correct = activeCard.year >= before && activeCard.year <= after;
      const nextList = [...timeline, activeCard].sort((a, b) => a.year - b.year);
      setTimeline(nextList);
      if (correct) {
        setWikiStreak((s) => s + 1);
        setWikiFeedback(`✓ Correct! ${activeCard.title} (${activeCard.year})`);
      } else {
        setLives((l) => l - 1);
        setWikiFeedback(`✕ ${activeCard.title} actually happened in ${activeCard.year}`);
      }
      setDeckIdx((i) => (i + 7) % bank.events.length);
    };

    const resetWiki = () => {
      const start = Math.floor(Math.random() * bank.events.length);
      setTimeline([bank.events[start]]);
      setDeckIdx((start + 5) % bank.events.length);
      setLives(3);
      setWikiStreak(0);
      setWikiFeedback(null);
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-[#F5F2EB] text-slate-900 p-4 md:p-6">
        <div className="max-w-5xl mx-auto flex flex-col gap-5">
          {/* WikiTrivia Cream Header */}
          <div className="bg-white rounded-2xl border border-stone-200 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="text-2xl font-serif font-black text-stone-900 tracking-tight">WikiTrivia</div>
              <span className="text-xs font-bold text-stone-500 tabular-nums">
                {bank.events.length.toLocaleString()} Historical Cards
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-xs font-black text-emerald-700 tabular-nums">Streak: {wikiStreak}</div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Heart key={i} className={`w-4 h-4 ${i < lives ? 'text-rose-600 fill-rose-600' : 'text-stone-300'}`} />
                ))}
              </div>
              <button
                type="button"
                onClick={resetWiki}
                className="px-3 py-1.5 rounded-lg bg-stone-900 text-white text-xs font-bold cursor-pointer"
              >
                New Deck
              </button>
            </div>
          </div>

          {/* Active Card to Place */}
          {lives > 0 ? (
            <div className="bg-white rounded-2xl border-2 border-stone-800 shadow-lg p-5 max-w-lg mx-auto w-full text-center flex flex-col gap-2">
              <div className="text-[11px] font-black uppercase tracking-widest text-amber-700">
                Place This Card on the Timeline · {activeCard.category}
              </div>
              <h2 className="text-xl font-black text-stone-900">{activeCard.title}</h2>
              <p className="text-xs text-stone-600 leading-relaxed">{activeCard.description}</p>
            </div>
          ) : (
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5 text-center max-w-md mx-auto">
              <div className="text-lg font-black text-rose-900">Game Over · Final Streak: {wikiStreak}</div>
              <button type="button" onClick={resetWiki} className="mt-2 px-5 py-2 rounded-xl bg-rose-600 text-white text-xs font-black cursor-pointer">
                Play Again
              </button>
            </div>
          )}

          {wikiFeedback && (
            <div className="text-center text-xs font-extrabold text-stone-700">{wikiFeedback}</div>
          )}

          {/* Chronological Timeline Cards with + Place Here slots */}
          <div className="flex items-stretch gap-2.5 overflow-x-auto pb-4 px-1">
            <button
              type="button"
              disabled={lives <= 0}
              onClick={() => placeCardAt(0)}
              className="shrink-0 w-24 rounded-2xl border-2 border-dashed border-amber-500 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-black p-2 cursor-pointer disabled:opacity-40"
            >
              + Earlier ({`< ${timeline[0]?.year}`})
            </button>

            {timeline.map((ev, i) => (
              <React.Fragment key={ev.id + '-' + i}>
                <div className="shrink-0 w-48 bg-white rounded-2xl border border-stone-300 shadow-sm overflow-hidden flex flex-col">
                  <div className="bg-stone-900 text-white px-3 py-1.5 text-sm font-black text-center tabular-nums">
                    {ev.year}
                  </div>
                  <div className="p-3 flex flex-col gap-1 flex-1">
                    <div className="text-xs font-black text-stone-900 line-clamp-2">{ev.title}</div>
                    <div className="text-[11px] text-stone-600 line-clamp-3 leading-snug">{ev.description}</div>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={lives <= 0}
                  onClick={() => placeCardAt(i + 1)}
                  className="shrink-0 w-24 rounded-2xl border-2 border-dashed border-amber-500 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-black p-2 cursor-pointer disabled:opacity-40"
                >
                  + Place Here
                </button>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // --- TIMEGUESSR, CHRONOPHOTO, WHENTAKEN ---
  const ev = photoPool[idx % photoPool.length];
  const needsLocation = gameId === 'timeguessr' || gameId === 'whentaken';
  const yearDiff = Math.abs(yearGuess - ev.year);
  const yearScore = Math.max(0, Math.round(5000 - yearDiff * 140));
  const distKm = pin ? Math.round(haversineKm(pin.lat, pin.lng, ev.lat, ev.lng)) : 0;
  const geoScore = needsLocation && pin ? Math.max(0, Math.round(5000 * Math.exp(-distKm / 1800))) : 0;
  const roundPoints = needsLocation ? yearScore + geoScore : yearScore;

  const submitRound = () => {
    if (submitted) return;
    if (needsLocation && !pin) return;
    setSubmitted(true);
    setTotalScore((s) => s + roundPoints);
  };

  const nextScene = () => {
    if (roundNum >= 5) {
      setRoundNum(1);
      setTotalScore(0);
    } else {
      setRoundNum((r) => r + 1);
    }
    setIdx((i) => (i + 13) % photoPool.length);
    setSubmitted(false);
    setPin(null);
  };

  const isTimeGuessr = gameId === 'timeguessr';
  const isChrono = gameId === 'chronophoto';

  return (
    <div className={`flex-1 min-h-0 overflow-y-auto p-4 md:p-6 ${isTimeGuessr ? 'bg-[#FAF5F5] text-slate-900' : isChrono ? 'bg-[#121318] text-white' : 'bg-[#111827] text-white'}`}>
      <div className="max-w-5xl mx-auto flex flex-col gap-4">
        {/* Authentic Brand Header */}
        <div className={`rounded-2xl border px-5 py-3 flex items-center justify-between ${isTimeGuessr ? 'bg-white border-rose-200' : 'bg-slate-900 border-white/10'}`}>
          <div className="flex items-center gap-3">
            <span className={`text-xl font-black tracking-tight ${isTimeGuessr ? 'text-rose-700' : isChrono ? 'text-pink-400' : 'text-rose-400'}`}>
              {isTimeGuessr ? 'TimeGuessr' : isChrono ? 'CHRONOPHOTO' : 'WhenTaken'}
            </span>
            <span className="text-xs font-bold opacity-65 tabular-nums">
              Round {roundNum}/5 · Archive ({photoPool.length.toLocaleString()} scenes)
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-black tabular-nums">Score: {totalScore.toLocaleString()}</span>
            <button
              type="button"
              onClick={() => {
                setIdx(Math.floor(Math.random() * photoPool.length));
                setSubmitted(false);
                setPin(null);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${isTimeGuessr ? 'bg-rose-600 text-white' : 'bg-white text-slate-950'}`}
            >
              Skip Scene
            </button>
          </div>
        </div>

        <div className={`grid grid-cols-1 ${needsLocation ? 'lg:grid-cols-2' : ''} gap-4`}>
          {/* Archival Photograph + Scene Frame */}
          <div className={`rounded-2xl border overflow-hidden flex flex-col ${isTimeGuessr ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-900 border-white/10'}`}>
            <SafeFeaturePhoto
              src={ev.img}
              alt={ev.title}
              fallbackLabel={ev.description}
              className="w-full h-64 sm:h-72"
            />
            <div className="p-4 flex flex-col gap-1.5">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-rose-500">
                Historical Dispatch
              </div>
              <p className="text-sm font-semibold leading-relaxed">
                {submitted ? `${ev.title} — ${ev.description}` : ev.description}
              </p>
            </div>
          </div>

          {/* Interactive World Map for TimeGuessr & WhenTaken */}
          {needsLocation && (
            <div className={`rounded-2xl border p-4 flex flex-col gap-3 ${isTimeGuessr ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-900 border-white/10'}`}>
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-rose-500" /> Click anywhere on map to place pin</span>
                <span className="tabular-nums opacity-70">{pin ? `${pin.lat}°, ${pin.lng}°` : 'No pin placed'}</span>
              </div>
              <WorldPinMap
                pin={pin}
                target={submitted ? { lat: ev.lat, lng: ev.lng } : null}
                onPin={submitted ? undefined : (lat, lng) => setPin({ lat, lng })}
                dark={!isTimeGuessr}
              />
            </div>
          )}
        </div>

        {/* Bottom Year Scrubber Control Bar */}
        <div className={`rounded-2xl border p-5 flex flex-col gap-3 ${isTimeGuessr ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-900 border-white/10'}`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider opacity-75">Pinpoint Exact Year</span>
            <span className="text-2xl font-black text-rose-500 tabular-nums">{yearGuess}</span>
          </div>
          <input
            type="range"
            min={1850}
            max={2025}
            disabled={submitted}
            value={yearGuess}
            onChange={(e) => setYearGuess(Number(e.target.value))}
            className="w-full h-3 accent-rose-600 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] font-bold opacity-55 tabular-nums">
            <span>1850</span><span>1900</span><span>1950</span><span>2000</span><span>2025</span>
          </div>

          {!submitted ? (
            <button
              type="button"
              onClick={submitRound}
              disabled={needsLocation && !pin}
              className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-black cursor-pointer disabled:opacity-40"
            >
              {needsLocation && !pin ? 'Place a Map Pin Above First' : 'Make Guess'}
            </button>
          ) : (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm font-bold tabular-nums">
                Actual: <strong>{ev.year}</strong> ({ev.place}) · Year off by <strong>{yearDiff} yrs</strong>
                {needsLocation && <> · Distance: <strong>{distKm.toLocaleString()} km</strong></>}
                <div className="text-emerald-500 font-black">+{roundPoints.toLocaleString()} pts</div>
              </div>
              <button
                type="button"
                onClick={nextScene}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-black cursor-pointer"
              >
                {roundNum >= 5 ? 'New 5-Round Game →' : 'Next Photo →'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// GEOGRAPHY GAMES ENGINE (Tradle, Travle, Worldle, Globle, Flagle, GeoGrid, Countryle, OpenGuessr, FoodGuessr)
// ============================================================================
interface GeoCountry {
  code: string;
  name: string;
  capital: string;
  continent: string;
  lat: number;
  lng: number;
  areaK: number;
  landlocked: boolean;
  island: boolean;
  hemisphere: 'Northern' | 'Southern';
  langs: string;
  neighbors: string[];
  flagUrl: string;
  svgPath: string;
  exports: Array<{ label: string; color: string; pct: number }>;
}
interface WorldleChallenge {
  id: number;
  name: string;
  region: string;
  path: string;
  lat: number;
  lng: number;
}
interface TravleRoute {
  from: string;
  to: string;
  optimal: number;
  samplePath: string[];
}
interface GeoGridBoard {
  id: number;
  rows: Array<{ id: string; label: string }>;
  cols: Array<{ id: string; label: string }>;
}
interface OpenGuessrLoc {
  city: string;
  country: string;
  lat: number;
  lng: number;
  clue: string;
}
interface FoodDish {
  dish: string;
  country: string;
  category: string;
  img?: string;
  clue: string;
}
interface GeoBank {
  countries: GeoCountry[];
  worldleChallenges: WorldleChallenge[];
  travleRoutes: TravleRoute[];
  geogrids: GeoGridBoard[];
  openguessrLocs: OpenGuessrLoc[];
  foodDishes: FoodDish[];
}

function evalGeoCriterion(id: string, c: GeoCountry): boolean {
  if (id === 'c:EU') return c.continent === 'Europe';
  if (id === 'c:AS') return c.continent === 'Asia';
  if (id === 'c:AF') return c.continent === 'Africa';
  if (id === 'c:NA') return c.continent === 'North America';
  if (id === 'c:SA') return c.continent === 'South America';
  if (id === 'c:OC') return c.continent === 'Oceania';
  if (id === 'l:LL') return c.landlocked;
  if (id === 'l:CS') return !c.landlocked;
  if (id === 'l:IS') return c.island;
  if (id === 'h:NH') return c.hemisphere === 'Northern';
  if (id === 'h:SH') return c.hemisphere === 'Southern';
  if (id === 'b:1') return c.neighbors.length >= 1;
  if (id === 'b:2') return c.neighbors.length >= 2;
  if (id === 'b:4') return c.neighbors.length >= 4;
  if (id === 'a:100k') return c.areaK >= 100000;
  if (id === 'a:small') return c.areaK < 100000;
  if (id === 's:AM') return /^[A-M]/i.test(c.name);
  if (id === 's:NZ') return /^[N-Z]/i.test(c.name);
  return true;
}

export const GeoGamesEngine: React.FC<EngineProps> = ({ gameId }) => {
  const [bank, setBank] = useState<GeoBank | null>(null);
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [countryGuesses, setCountryGuesses] = useState<GeoCountry[]>([]);
  const [pin, setPin] = useState<{ lat: number; lng: number } | null>(null);
  const [submittedPin, setSubmittedPin] = useState(false);

  // Globle rotation center
  const [globeRot, setGlobeRot] = useState({ lng: 10, lat: 20 });

  // GeoGrid 3x3 board state
  const [gridCell, setGridCell] = useState(0);
  const [gridBoard, setGridBoard] = useState<Record<number, string>>({});
  const [gridErr, setGridErr] = useState<string | null>(null);

  useEffect(() => {
    loadStaticBank<GeoBank>('webgames/geo-bank.json').then((d) => {
      setBank(d);
      setIdx(dailySeedIndex(1000, 808));
    });
  }, []);

  const resetRound = (nextIdx?: number) => {
    if (nextIdx !== undefined) setIdx(nextIdx);
    setCountryGuesses([]);
    setInput('');
    setPin(null);
    setSubmittedPin(false);
    setGridBoard({});
    setGridErr(null);
  };

  if (!bank) {
    return <div className="p-8 text-center text-slate-400 text-sm">Loading Geo & Atlas datasets (1,000+ challenges)...</div>;
  }

  const countries = bank.countries;

  // --------------------------------------------------------------------------
  // TRADLE (oec.world/en/games/tradle) — Crisp OEC Export Treemap
  // --------------------------------------------------------------------------
  if (gameId === 'tradle') {
    const target = countries[idx % countries.length];
    const won = countryGuesses.some((g) => g.name === target.name);
    const lost = !won && countryGuesses.length >= 6;
    const submit = (e: React.FormEvent) => {
      e.preventDefault();
      if (won || lost) return;
      const norm = normalizeGuessText(input);
      const match = countries.find((c) => normalizeGuessText(c.name) === norm);
      if (match && !countryGuesses.some((g) => g.name === match.name)) {
        setCountryGuesses((prev) => [...prev, match]);
        setInput('');
      }
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-[#F8FAFC] text-slate-900 p-4 md:p-6">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          <div className="bg-white rounded-2xl border border-teal-200 px-5 py-3.5 flex items-center justify-between shadow-xs">
            <div>
              <div className="text-xl font-black tracking-tight text-teal-700">TRADLE · OEC</div>
              <div className="text-xs font-semibold text-slate-500 tabular-nums">Round #{idx + 1} · Identify country by export treemap</div>
            </div>
            <button type="button" onClick={() => resetRound(Math.floor(Math.random() * 1200))} className="px-3.5 py-2 rounded-xl bg-teal-600 text-white text-xs font-extrabold cursor-pointer">
              Random Economy
            </button>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-5 flex flex-col gap-4">
            {/* Authentic OEC Treemap Mosaic */}
            <div className="grid grid-cols-6 grid-rows-4 gap-1 h-56 rounded-2xl overflow-hidden bg-slate-100 p-1">
              {target.exports.map((ex, i) => {
                const spanCls = i === 0 ? 'col-span-3 row-span-4' : i === 1 ? 'col-span-3 row-span-2' : i === 2 ? 'col-span-2 row-span-2' : 'col-span-1 row-span-2';
                return (
                  <div key={ex.label} className={`${spanCls} rounded-lg p-2.5 flex flex-col justify-between text-white shadow-xs`} style={{ backgroundColor: ex.color }}>
                    <span className="text-xs font-black leading-tight">{ex.label}</span>
                    <span className="text-lg font-black tabular-nums">{ex.pct}%</span>
                  </div>
                );
              })}
            </div>

            <form onSubmit={submit} className="flex gap-2">
              <input list="geo-countries-list" value={input} onChange={(e) => setInput(e.target.value)} disabled={won || lost} placeholder="Guess exporting country..." className="flex-1 rounded-xl border-2 border-slate-300 focus:border-teal-600 px-3.5 py-2 text-sm font-bold focus:outline-none" />
              <button type="submit" disabled={won || lost} className="px-5 py-2 rounded-xl bg-teal-600 text-white text-xs font-black cursor-pointer">Guess</button>
            </form>
            <datalist id="geo-countries-list">{countries.map((c) => <option key={c.code} value={c.name} />)}</datalist>

            <div className="flex flex-col gap-1.5">
              {countryGuesses.map((g) => {
                const km = Math.round(haversineKm(g.lat, g.lng, target.lat, target.lng));
                const pct = Math.max(0, Math.round(100 - (km / 18000) * 100));
                return (
                  <div key={g.name} className={`rounded-xl border px-3.5 py-2 flex items-center justify-between text-xs font-black tabular-nums ${g.name === target.name ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-slate-100 border-slate-200 text-slate-800'}`}>
                    <span>{g.name}</span>
                    <span>{g.name === target.name ? '✓ 100%' : `${km.toLocaleString()} km ${compassBearingArrow(g.lat, g.lng, target.lat, target.lng)} (${pct}%)`}</span>
                  </div>
                );
              })}
            </div>
            {(won || lost) && (
              <div className="text-sm font-black text-teal-800 bg-teal-50 border border-teal-200 rounded-xl p-3 flex items-center justify-between">
                <span>Answer: {target.name} ({target.continent})</span>
                <button type="button" onClick={() => resetRound(idx + 1)} className="px-3.5 py-1.5 rounded-lg bg-teal-700 text-white text-xs cursor-pointer">Next →</button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // TRAVLE (travle.earth) — Shortest Overland Route Chain
  // --------------------------------------------------------------------------
  if (gameId === 'travle') {
    const route = bank.travleRoutes[idx % bank.travleRoutes.length];
    const startObj = countries.find((c) => c.name === route.from);
    const goalObj = countries.find((c) => c.name === route.to);
    const wonTravle = (() => {
      if (!startObj || !goalObj) return false;
      const unlocked = new Set([route.from, ...countryGuesses.map((g) => g.name)]);
      const q = [route.from];
      const vis = new Set([route.from]);
      while (q.length) {
        const cur = q.shift()!;
        const cObj = countries.find((c) => c.name === cur);
        for (const nb of cObj?.neighbors || []) {
          if (nb === route.to) return true;
          if (unlocked.has(nb) && !vis.has(nb)) {
            vis.add(nb);
            q.push(nb);
          }
        }
      }
      return false;
    })();

    const submit = (e: React.FormEvent) => {
      e.preventDefault();
      if (wonTravle) return;
      const norm = normalizeGuessText(input);
      const match = countries.find((c) => normalizeGuessText(c.name) === norm);
      if (match && match.name !== route.from && match.name !== route.to && !countryGuesses.some((g) => g.name === match.name)) {
        setCountryGuesses((prev) => [...prev, match]);
        setInput('');
      }
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-[#F4FBF7] text-slate-900 p-4 md:p-6">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          <div className="bg-white rounded-2xl border border-emerald-200 px-5 py-3.5 flex items-center justify-between shadow-xs">
            <div>
              <div className="text-xl font-black tracking-tight text-emerald-700">TRAVLE</div>
              <div className="text-xs font-semibold text-slate-500 tabular-nums">
                Route #{idx + 1} of {bank.travleRoutes.length.toLocaleString()} · Optimal: {route.optimal} hops
              </div>
            </div>
            <button type="button" onClick={() => resetRound(Math.floor(Math.random() * bank.travleRoutes.length))} className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold cursor-pointer">
              New Route
            </button>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 flex flex-col gap-4">
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-center justify-between gap-2 text-center">
              <div className="flex-1 font-black text-base text-slate-900">{route.from}</div>
              <div className="text-xs font-black uppercase text-emerald-700 px-3 py-1 rounded-full bg-white border border-emerald-200 tabular-nums">
                ➔ {route.optimal} borders ➔
              </div>
              <div className="flex-1 font-black text-base text-slate-900">{route.to}</div>
            </div>

            <form onSubmit={submit} className="flex gap-2">
              <input list="geo-countries-list" value={input} onChange={(e) => setInput(e.target.value)} disabled={wonTravle} placeholder="Type a bordering country on the path..." className="flex-1 rounded-xl border-2 border-slate-300 focus:border-emerald-600 px-3.5 py-2 text-sm font-bold focus:outline-none" />
              <button type="submit" disabled={wonTravle} className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-black cursor-pointer">Add Stop</button>
            </form>
            <datalist id="geo-countries-list">{countries.map((c) => <option key={c.code} value={c.name} />)}</datalist>

            <div className="flex flex-wrap gap-2">
              {countryGuesses.map((g) => {
                const onSample = route.samplePath.includes(g.name);
                return (
                  <span key={g.name} className={`px-3 py-1.5 rounded-xl border text-xs font-black ${onSample ? 'bg-emerald-600 border-emerald-700 text-white' : 'bg-amber-100 border-amber-300 text-amber-900'}`}>
                    {onSample ? '✓ ' : '• '} {g.name}
                  </span>
                );
              })}
            </div>

            {wonTravle && (
              <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 flex items-center justify-between">
                <span className="text-sm font-black text-emerald-900">
                  Connected in {countryGuesses.length} guesses! ({route.samplePath.join(' → ')})
                </span>
                <button type="button" onClick={() => resetRound(idx + 1)} className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-black cursor-pointer">
                  Next Route →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // WORLDLE (worldle.teuteuf.fr) — Genuine Polygon Silhouette + 5-Square % Bar
  // --------------------------------------------------------------------------
  if (gameId === 'worldle') {
    const ch = bank.worldleChallenges[idx % bank.worldleChallenges.length];
    const allTargets = bank.worldleChallenges;
    const won = countryGuesses.some((g) => g.name === ch.name);
    const lost = !won && countryGuesses.length >= 6;
    const submit = (e: React.FormEvent) => {
      e.preventDefault();
      if (won || lost) return;
      const norm = normalizeGuessText(input);
      const matchCountry = countries.find((c) => normalizeGuessText(c.name) === norm);
      const matchTarget = allTargets.find((w) => normalizeGuessText(w.name) === norm || normalizeGuessText(w.name.replace(/\s*\(US State\)/, '')) === norm);
      if (matchTarget && !countryGuesses.some((g) => g.name === matchTarget.name)) {
        setCountryGuesses((prev) => [...prev, { ...(matchCountry || countries[0]), name: matchTarget.name, lat: matchTarget.lat, lng: matchTarget.lng }]);
        setInput('');
      }
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-[#FAFAFA] text-slate-900 p-4 md:p-6">
        <div className="max-w-lg mx-auto flex flex-col gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 px-5 py-3 flex items-center justify-between shadow-xs">
            <div className="text-2xl font-black tracking-tight">WOR<span className="text-emerald-600">L</span>DLE</div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500 tabular-nums">#{idx + 1} / {allTargets.length.toLocaleString()}</span>
              <button type="button" onClick={() => resetRound(Math.floor(Math.random() * allTargets.length))} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-black cursor-pointer">
                Random Map
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 flex flex-col items-center gap-4">
            <div className="w-full h-52 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center p-4">
              <svg viewBox="0 0 180 120" className="w-full h-full max-w-[260px]">
                <path d={ch.path} fill="#0F172A" />
              </svg>
            </div>

            <form onSubmit={submit} className="w-full flex gap-2">
              <input list="worldle-pool" value={input} onChange={(e) => setInput(e.target.value)} disabled={won || lost} placeholder="Guess country, US state, or territory..." className="flex-1 rounded-xl border-2 border-slate-300 focus:border-emerald-600 px-3.5 py-2 text-sm font-bold focus:outline-none" />
              <button type="submit" disabled={won || lost} className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-black cursor-pointer">Guess</button>
            </form>
            <datalist id="worldle-pool">{Array.from(new Set(allTargets.map((w) => w.name))).map((n) => <option key={n} value={n} />)}</datalist>

            <div className="w-full flex flex-col gap-1.5">
              {countryGuesses.map((g) => {
                const km = Math.round(haversineKm(g.lat, g.lng, ch.lat, ch.lng));
                const pct = g.name === ch.name ? 100 : Math.max(0, Math.round(100 - (km / 18000) * 100));
                const greens = Math.floor(pct / 20);
                const squares = Array.from({ length: 5 }).map((_, i) => (i < greens ? '🟩' : pct % 20 >= 10 && i === greens ? '🟨' : '⬜')).join('');
                return (
                  <div key={g.name} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 flex items-center justify-between text-xs font-black tabular-nums">
                    <span className="truncate max-w-[40%]">{g.name}</span>
                    <span>{squares}</span>
                    <span>{g.name === ch.name ? '🎉 100%' : `${km.toLocaleString()} km ${compassBearingArrow(g.lat, g.lng, ch.lat, ch.lng)}`}</span>
                  </div>
                );
              })}
            </div>
            {(won || lost) && (
              <div className="w-full rounded-xl bg-emerald-50 border border-emerald-200 p-3 flex items-center justify-between text-xs font-black text-emerald-950">
                <span>Answer: {ch.name} ({ch.region})</span>
                <button type="button" onClick={() => resetRound(idx + 1)} className="px-4 py-1.5 rounded-lg bg-emerald-600 text-white cursor-pointer">Next Map →</button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // GLOBLE (globle-game.com) — Interactive Spinning Orthographic Heat Globe
  // --------------------------------------------------------------------------
  if (gameId === 'globle') {
    const target = countries[idx % countries.length];
    const won = countryGuesses.some((g) => g.name === target.name);
    const submit = (e: React.FormEvent) => {
      e.preventDefault();
      if (won) return;
      const norm = normalizeGuessText(input);
      const match = countries.find((c) => normalizeGuessText(c.name) === norm);
      if (match && !countryGuesses.some((g) => g.name === match.name)) {
        setCountryGuesses((prev) => [match, ...prev]);
        setGlobeRot({ lng: match.lng, lat: match.lat });
        setInput('');
      }
    };

    const projectOrtho = (lat: number, lng: number) => {
      const toRad = (d: number) => (d * Math.PI) / 180;
      const phi = toRad(lat), lam = toRad(lng);
      const phi0 = toRad(globeRot.lat), lam0 = toRad(globeRot.lng);
      const cosC = Math.sin(phi0) * Math.sin(phi) + Math.cos(phi0) * Math.cos(phi) * Math.cos(lam - lam0);
      if (cosC < 0) return null;
      const x = 110 + 95 * Math.cos(phi) * Math.sin(lam - lam0);
      const y = 110 - 95 * (Math.cos(phi0) * Math.sin(phi) - Math.sin(phi0) * Math.cos(phi) * Math.cos(lam - lam0));
      return { x, y };
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-[#070E1A] text-white p-4 md:p-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          <div className="bg-[#0F1B2E] rounded-2xl border border-orange-500/30 px-5 py-3.5 flex items-center justify-between">
            <div>
              <div className="text-xl font-black tracking-wide text-orange-400">GLOBLE</div>
              <div className="text-xs text-slate-400 tabular-nums">Target #{idx + 1} · Warmer color = closer on Earth</div>
            </div>
            <button type="button" onClick={() => resetRound(Math.floor(Math.random() * 1200))} className="px-3.5 py-2 rounded-xl bg-orange-500 text-slate-950 text-xs font-black cursor-pointer">
              New Mystery Country
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center bg-[#0F1B2E] rounded-3xl border border-white/10 p-5">
            {/* Spinning 3D Orthographic SVG Globe */}
            <div className="flex flex-col items-center gap-3">
              <svg viewBox="0 0 220 220" className="w-60 h-60 drop-shadow-2xl">
                <defs>
                  <radialGradient id="oceanGrad" cx="38%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#1D4ED8" />
                    <stop offset="100%" stopColor="#08142B" />
                  </radialGradient>
                </defs>
                <circle cx="110" cy="110" r="95" fill="url(#oceanGrad)" stroke="#38BDF8" strokeWidth="1.2" />
                {countries.map((c) => {
                  const pt = projectOrtho(c.lat, c.lng);
                  if (!pt) return null;
                  const guessed = countryGuesses.find((g) => g.name === c.name);
                  let fill = 'rgba(148,196,155,0.45)';
                  let r = 3;
                  if (guessed) {
                    const km = haversineKm(c.lat, c.lng, target.lat, target.lng);
                    fill = c.name === target.name ? '#10B981' : km < 1500 ? '#DC2626' : km < 4000 ? '#F97316' : '#FDE047';
                    r = 6;
                  }
                  return <circle key={c.code} cx={pt.x} cy={pt.y} r={r} fill={fill} stroke="#0B1324" strokeWidth="0.6" />;
                })}
              </svg>
              <div className="flex items-center gap-1.5 text-xs font-bold">
                <button type="button" onClick={() => setGlobeRot((r) => ({ ...r, lng: r.lng - 35 }))} className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer">◀ Spin W</button>
                <button type="button" onClick={() => setGlobeRot((r) => ({ ...r, lat: Math.min(60, r.lat + 20) }))} className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer">▲ N</button>
                <button type="button" onClick={() => setGlobeRot((r) => ({ ...r, lat: Math.max(-60, r.lat - 20) }))} className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer">▼ S</button>
                <button type="button" onClick={() => setGlobeRot((r) => ({ ...r, lng: r.lng + 35 }))} className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer">Spin E ▶</button>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <form onSubmit={submit} className="flex gap-2">
                <input list="geo-countries-list" value={input} onChange={(e) => setInput(e.target.value)} disabled={won} placeholder="Type country name..." className="flex-1 rounded-xl border border-slate-600 bg-slate-900 px-3.5 py-2.5 text-sm text-white focus:outline-none" />
                <button type="submit" disabled={won} className="px-5 py-2.5 rounded-xl bg-orange-500 text-slate-950 text-xs font-black cursor-pointer">Guess</button>
              </form>
              <datalist id="geo-countries-list">{countries.map((c) => <option key={c.code} value={c.name} />)}</datalist>

              <div className="flex flex-col gap-1.5 max-h-56 overflow-y-auto">
                {countryGuesses.map((g) => {
                  const km = Math.round(haversineKm(g.lat, g.lng, target.lat, target.lng));
                  const hot = g.name === target.name ? 'bg-emerald-600 text-white' : km < 1500 ? 'bg-red-600 text-white' : km < 4000 ? 'bg-orange-500 text-slate-950' : 'bg-yellow-300 text-slate-950';
                  return (
                    <div key={g.name} className={`rounded-xl px-3.5 py-2 flex items-center justify-between text-xs font-black tabular-nums ${hot}`}>
                      <span>{g.name}</span>
                      <span>{g.name === target.name ? '✓ FOUND' : `${km.toLocaleString()} km`}</span>
                    </div>
                  );
                })}
              </div>
              {won && <div className="text-sm font-black text-emerald-400">Victory! Mystery country was {target.name}.</div>}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // FLAGLE (flagle.io) — 6-Tile Flag Reveal
  // --------------------------------------------------------------------------
  if (gameId === 'flagle') {
    const target = countries[idx % countries.length];
    const won = countryGuesses.some((g) => g.name === target.name);
    const lost = !won && countryGuesses.length >= 6;
    const revealedTiles = won || lost ? 6 : Math.min(6, countryGuesses.length + 1);

    const submit = (e: React.FormEvent) => {
      e.preventDefault();
      if (won || lost) return;
      const norm = normalizeGuessText(input);
      const match = countries.find((c) => normalizeGuessText(c.name) === norm);
      if (match && !countryGuesses.some((g) => g.name === match.name)) {
        setCountryGuesses((prev) => [...prev, match]);
        setInput('');
      }
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-[#F1F5F9] text-slate-900 p-4 md:p-6">
        <div className="max-w-lg mx-auto flex flex-col gap-4">
          <div className="bg-white rounded-2xl border border-cyan-200 px-5 py-3 flex items-center justify-between">
            <div className="text-2xl font-black text-cyan-700">FLAGLE</div>
            <button type="button" onClick={() => resetRound(Math.floor(Math.random() * 1200))} className="px-3.5 py-1.5 rounded-lg bg-cyan-600 text-white text-xs font-extrabold cursor-pointer">
              Random Flag
            </button>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-5 flex flex-col gap-4">
            <div className="relative rounded-2xl overflow-hidden border-2 border-slate-300 h-52 bg-slate-900">
              <img src={target.flagUrl} alt="Mystery flag" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-2">
                {Array.from({ length: 6 }).map((_, ti) => (
                  <div
                    key={ti}
                    className={`border border-white/25 transition-opacity duration-300 ${
                      ti < revealedTiles ? 'opacity-0' : 'bg-slate-900 opacity-100 flex items-center justify-center text-white/40 font-black text-xl'
                    }`}
                  >
                    {ti + 1}
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={submit} className="flex gap-2">
              <input list="geo-countries-list" value={input} onChange={(e) => setInput(e.target.value)} disabled={won || lost} placeholder="Name the country..." className="flex-1 rounded-xl border-2 border-slate-300 px-3.5 py-2 text-sm font-bold focus:outline-none" />
              <button type="submit" disabled={won || lost} className="px-5 py-2 rounded-xl bg-cyan-600 text-white text-xs font-black cursor-pointer">Guess</button>
            </form>
            <datalist id="geo-countries-list">{countries.map((c) => <option key={c.code} value={c.name} />)}</datalist>

            <div className="flex flex-col gap-1.5">
              {countryGuesses.map((g) => (
                <div key={g.name} className={`rounded-xl px-3 py-2 text-xs font-black flex items-center justify-between ${g.name === target.name ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-800'}`}>
                  <span>{g.name}</span>
                  <span>{g.name === target.name ? '✓ EXACT MATCH' : `${Math.round(haversineKm(g.lat, g.lng, target.lat, target.lng)).toLocaleString()} km ${compassBearingArrow(g.lat, g.lng, target.lat, target.lng)}`}</span>
                </div>
              ))}
            </div>
            {(won || lost) && (
              <div className="text-sm font-black text-cyan-800 flex items-center justify-between">
                <span>Flag: {target.name}</span>
                <button type="button" onClick={() => resetRound(idx + 1)} className="px-4 py-1.5 rounded-lg bg-cyan-600 text-white text-xs cursor-pointer">Next →</button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // GEOGRID (geogridgame.com) — Dark-Navy 3x3 Verified Matrix
  // --------------------------------------------------------------------------
  if (gameId === 'geogrid') {
    const board = bank.geogrids[idx % bank.geogrids.length];
    const submitCell = (e: React.FormEvent) => {
      e.preventDefault();
      const norm = normalizeGuessText(input);
      const match = countries.find((c) => normalizeGuessText(c.name) === norm);
      if (!match) { setGridErr('Pick a valid country from dropdown.'); return; }
      if (Object.values(gridBoard).includes(match.name)) { setGridErr(`${match.name} already used.`); return; }
      const r = Math.floor(gridCell / 3), c = gridCell % 3;
      if (!evalGeoCriterion(board.rows[r].id, match) || !evalGeoCriterion(board.cols[c].id, match)) {
        setGridErr(`${match.name} does not match both row & column rules.`);
        return;
      }
      setGridBoard((prev) => ({ ...prev, [gridCell]: match.name }));
      setGridErr(null);
      setInput('');
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-[#081222] text-white p-4 md:p-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          <div className="bg-[#0F1E36] rounded-2xl border border-blue-500/30 px-5 py-3.5 flex items-center justify-between">
            <div>
              <div className="text-xl font-black text-blue-400">GEOGRID · 3×3</div>
              <div className="text-xs text-slate-400 tabular-nums">Board #{idx + 1} of {bank.geogrids.length.toLocaleString()} · Solved: {Object.keys(gridBoard).length}/9</div>
            </div>
            <button type="button" onClick={() => resetRound(Math.floor(Math.random() * bank.geogrids.length))} className="px-3.5 py-2 rounded-xl bg-blue-600 text-white text-xs font-black cursor-pointer">
              Random Board
            </button>
          </div>

          <div className="bg-[#0F1E36] rounded-3xl border border-white/10 p-5 flex flex-col gap-4">
            <div className="grid grid-cols-4 gap-2">
              <div />
              {board.cols.map((c) => (
                <div key={c.id} className="rounded-xl bg-slate-900 border border-slate-700 p-2 text-center text-xs font-black text-blue-300 flex items-center justify-center">
                  {c.label}
                </div>
              ))}
              {board.rows.map((r, ri) => (
                <React.Fragment key={r.id}>
                  <div className="rounded-xl bg-slate-900 border border-slate-700 p-2 text-center text-xs font-black text-emerald-300 flex items-center justify-center">
                    {r.label}
                  </div>
                  {board.cols.map((_, ci) => {
                    const cellId = ri * 3 + ci;
                    const val = gridBoard[cellId];
                    return (
                      <button
                        key={cellId}
                        type="button"
                        onClick={() => setGridCell(cellId)}
                        className={`h-20 rounded-xl border p-2 text-xs font-black cursor-pointer ${
                          val ? 'bg-emerald-600/25 border-emerald-400 text-emerald-200' : gridCell === cellId ? 'bg-blue-600/30 border-blue-400 text-white' : 'bg-slate-900/70 border-slate-700 text-slate-400'
                        }`}
                      >
                        {val || 'Select'}
                      </button>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>

            <form onSubmit={submitCell} className="flex gap-2">
              <input list="geo-countries-list" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type matching country for highlighted cell..." className="flex-1 rounded-xl border border-slate-600 bg-slate-900 px-3.5 py-2.5 text-sm text-white focus:outline-none" />
              <button type="submit" className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-black cursor-pointer">Place</button>
            </form>
            <datalist id="geo-countries-list">{countries.map((c) => <option key={c.code} value={c.name} />)}</datalist>
            {gridErr && <div className="text-xs font-bold text-rose-400">{gridErr}</div>}
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // COUNTRYLE (countryle.com) — Wordle Column Stat Comparison Table
  // --------------------------------------------------------------------------
  if (gameId === 'countryle') {
    const target = countries[idx % countries.length];
    const won = countryGuesses.some((g) => g.name === target.name);
    const submit = (e: React.FormEvent) => {
      e.preventDefault();
      if (won) return;
      const norm = normalizeGuessText(input);
      const match = countries.find((c) => normalizeGuessText(c.name) === norm);
      if (match && !countryGuesses.some((g) => g.name === match.name)) {
        setCountryGuesses((prev) => [match, ...prev]);
        setInput('');
      }
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-[#F8FAFC] text-slate-900 p-4 md:p-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          <div className="bg-white rounded-2xl border border-emerald-200 px-5 py-3.5 flex items-center justify-between">
            <div className="text-xl font-black text-emerald-700">COUNTRYLE</div>
            <button type="button" onClick={() => resetRound(Math.floor(Math.random() * 1200))} className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-black cursor-pointer">
              Random Country
            </button>
          </div>
          <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-5 flex flex-col gap-4">
            <form onSubmit={submit} className="flex gap-2">
              <input list="geo-countries-list" value={input} onChange={(e) => setInput(e.target.value)} disabled={won} placeholder="Type any country to compare attributes..." className="flex-1 rounded-xl border-2 border-slate-300 px-3.5 py-2.5 text-sm font-bold focus:outline-none" />
              <button type="submit" disabled={won} className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-black cursor-pointer">Compare</button>
            </form>
            <datalist id="geo-countries-list">{countries.map((c) => <option key={c.code} value={c.name} />)}</datalist>

            <div className="grid grid-cols-5 gap-2 text-[11px] font-extrabold uppercase text-center text-slate-500">
              <div>Country</div><div>Hemisphere</div><div>Continent</div><div>Coastline</div><div>Area (km²)</div>
            </div>
            <div className="flex flex-col gap-2">
              {countryGuesses.map((g) => (
                <div key={g.name} className="grid grid-cols-5 gap-2 text-xs font-black text-center">
                  <div className="rounded-xl bg-slate-100 p-2 truncate">{g.name}</div>
                  <div className={`rounded-xl p-2 ${g.hemisphere === target.hemisphere ? 'bg-emerald-600 text-white' : 'bg-slate-200'}`}>{g.hemisphere}</div>
                  <div className={`rounded-xl p-2 ${g.continent === target.continent ? 'bg-emerald-600 text-white' : 'bg-slate-200'}`}>{g.continent}</div>
                  <div className={`rounded-xl p-2 ${g.landlocked === target.landlocked ? 'bg-emerald-600 text-white' : 'bg-slate-200'}`}>{g.landlocked ? 'Landlocked' : 'Coastal'}</div>
                  <div className={`rounded-xl p-2 tabular-nums ${g.name === target.name ? 'bg-emerald-600 text-white' : 'bg-amber-100'}`}>
                    {g.areaK.toLocaleString()} {g.areaK < target.areaK ? '↑' : g.areaK > target.areaK ? '↓' : '✓'}
                  </div>
                </div>
              ))}
            </div>
            {won && <div className="text-sm font-black text-emerald-700">Found it! Mystery country was {target.name}.</div>}
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // OPENGUESSR (openguessr.com) & FOODGUESSR (foodguessr.com)
  // --------------------------------------------------------------------------
  const isFood = gameId === 'foodguessr';
  const dish = bank.foodDishes[idx % bank.foodDishes.length];
  const cityLoc = bank.openguessrLocs[idx % bank.openguessrLocs.length];
  const dishCountry = countries.find((c) => c.name === dish.country) || countries[0];
  const targetLat = isFood ? dishCountry.lat : cityLoc.lat;
  const targetLng = isFood ? dishCountry.lng : cityLoc.lng;
  const pinDistKm = pin ? Math.round(haversineKm(pin.lat, pin.lng, targetLat, targetLng)) : 0;
  const pinPts = Math.max(0, Math.round(5000 * Math.exp(-pinDistKm / 1900)));

  return (
    <div className={`flex-1 min-h-0 overflow-y-auto p-4 md:p-6 ${isFood ? 'bg-[#FFFBF2] text-slate-900' : 'bg-[#091322] text-white'}`}>
      <div className="max-w-5xl mx-auto flex flex-col gap-4">
        <div className={`rounded-2xl border px-5 py-3.5 flex items-center justify-between ${isFood ? 'bg-white border-amber-200' : 'bg-[#0F1E36] border-sky-500/30'}`}>
          <div className="flex items-center gap-2.5">
            {isFood ? <Utensils className="w-5 h-5 text-amber-600" /> : <Compass className="w-5 h-5 text-sky-400" />}
            <div>
              <div className={`text-xl font-black ${isFood ? 'text-amber-700' : 'text-sky-400'}`}>
                {isFood ? 'FoodGuessr' : 'OpenGuessr'}
              </div>
              <div className="text-xs opacity-65 tabular-nums">
                {isFood ? `${bank.foodDishes.length.toLocaleString()} World Dishes` : `${bank.openguessrLocs.length.toLocaleString()} Global Cities`} · Pin # {(idx % (isFood ? bank.foodDishes.length : bank.openguessrLocs.length)) + 1}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => resetRound(Math.floor(Math.random() * 1200))}
            className={`px-3.5 py-2 rounded-xl text-xs font-black cursor-pointer ${isFood ? 'bg-amber-600 text-white' : 'bg-sky-500 text-slate-950'}`}
          >
            Next Round
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className={`rounded-3xl border overflow-hidden flex flex-col ${isFood ? 'bg-white border-slate-200 shadow-sm' : 'bg-[#0F1E36] border-white/10'}`}>
            {isFood && (
              <SafeFeaturePhoto
                src={dish.img}
                alt={dish.dish}
                fallbackLabel={`${dish.dish} (${dish.category})`}
                className="w-full h-56"
              />
            )}
            <div className="p-5 flex flex-col gap-2">
              <div className={`text-xs font-extrabold uppercase tracking-wider ${isFood ? 'text-amber-700' : 'text-sky-400'}`}>
                {isFood ? `${dish.category} Specialty` : 'Street Dispatch & Latitude Telemetry'}
              </div>
              <h2 className="text-2xl font-black">{isFood ? dish.dish : (submittedPin ? `${cityLoc.city}, ${cityLoc.country}` : 'Mystery City Horizon')}</h2>
              <p className="text-sm opacity-85 leading-relaxed">{isFood ? dish.clue : cityLoc.clue}</p>
            </div>
          </div>

          <div className={`rounded-3xl border p-4 flex flex-col gap-3 ${isFood ? 'bg-white border-slate-200 shadow-sm' : 'bg-[#0F1E36] border-white/10'}`}>
            <div className="flex items-center justify-between text-xs font-extrabold">
              <span className="flex items-center gap-1.5"><Globe className="w-4 h-4" /> Click Map to Drop Pin</span>
              <span className="tabular-nums opacity-70">{pin ? `${pin.lat}°, ${pin.lng}°` : 'No pin dropped'}</span>
            </div>
            <WorldPinMap
              pin={pin}
              target={submittedPin ? { lat: targetLat, lng: targetLng } : null}
              onPin={submittedPin ? undefined : (lat, lng) => setPin({ lat, lng })}
              dark={!isFood}
            />
            {!submittedPin ? (
              <button
                type="button"
                disabled={!pin}
                onClick={() => setSubmittedPin(true)}
                className={`w-full py-2.5 rounded-xl text-xs font-black cursor-pointer disabled:opacity-40 ${isFood ? 'bg-amber-600 text-white' : 'bg-sky-500 text-slate-950'}`}
              >
                {pin ? 'Lock Location Guess' : 'Click Map First'}
              </button>
            ) : (
              <div className="rounded-xl bg-emerald-500/15 border border-emerald-500/40 p-3 flex items-center justify-between text-xs font-black">
                <span>
                  {isFood ? `${dish.country}` : `${cityLoc.city}, ${cityLoc.country}`} · {pinDistKm.toLocaleString()} km away · +{pinPts.toLocaleString()} pts
                </span>
                <button type="button" onClick={() => resetRound(idx + 1)} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white cursor-pointer">
                  Next →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
