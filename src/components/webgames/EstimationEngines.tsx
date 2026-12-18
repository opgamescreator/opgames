import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Heart,
  RotateCcw,
  Shuffle,
  TrendingDown,
  TrendingUp,
  X
} from 'lucide-react';
import {
  EngineProps,
  dailySeedIndex,
  formatLengthMeters,
  formatNumberCompact,
  loadStaticBank,
  normalizeGuessText,
  parseFlexibleNumber
} from './shared';

// ============================================================================
// 1. MAGNITUDLE: SIZE IT UP (magnitudle.com/size-it-up)
// ============================================================================
interface SizeShape {
  name: string;
  sub?: string;
  fact?: string;
  desc?: string;
  realM: number;
  horiz?: boolean;
  nW: number;
  nH: number;
  pathData: string;
}
interface SizePuzzle {
  id?: string;
  date?: string;
  rounds: Array<{ target: string; ref: string }>;
}
interface SizeBank {
  shapes: Record<string, SizeShape>;
  puzzles: SizePuzzle[];
}

export const SizeItUpEngine: React.FC<EngineProps> = () => {
  const [bank, setBank] = useState<SizeBank | null>(null);
  const [loadErr, setLoadErr] = useState<string | null>(null);
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [roundIdx, setRoundIdx] = useState(0);
  const [scaleRatio, setScaleRatio] = useState(1.0); // target displayed ratio vs ref
  const [submitted, setSubmitted] = useState(false);
  const [scores, setScores] = useState<number[]>([]);

  useEffect(() => {
    loadStaticBank<SizeBank>('webgames/size-it-up-bank.json')
      .then((d) => {
        setBank(d);
        if (d.puzzles?.length) {
          setPuzzleIdx(dailySeedIndex(d.puzzles.length, 101));
        }
      })
      .catch((e) => setLoadErr(String(e)));
  }, []);

  const puzzle = bank?.puzzles?.[puzzleIdx % Math.max(1, bank?.puzzles?.length || 1)];
  const currentRound = useMemo(() => {
    if (!puzzle || !bank) return null;
    const raw = puzzle.rounds?.[roundIdx] as any;
    const tKey = raw?.target || raw?.a || Object.keys(bank.shapes)[0];
    const rKey = raw?.ref || raw?.b || Object.keys(bank.shapes)[1];
    const target = bank.shapes[tKey];
    const ref = bank.shapes[rKey];
    if (!target || !ref) return null;
    return { target, ref };
  }, [puzzle, bank, roundIdx]);

  if (loadErr) {
    return <div className="p-8 text-center text-rose-400 text-sm">Failed to load Size It Up dataset: {loadErr}</div>;
  }
  if (!bank || !currentRound) {
    return <div className="p-8 text-center text-slate-400 text-sm">Loading Magnitudle Size It Up (612 silhouettes · 1,200 puzzles)...</div>;
  }

  const { target, ref } = currentRound;
  const trueRatio = target.realM / Math.max(1e-9, ref.realM);
  // Slider works on log10 scale from -1.8 to +1.8 (0.016x to 63x) clamped around trueRatio's decade
  const logMin = Math.floor(Math.log10(trueRatio)) - 1.5;
  const logMax = Math.ceil(Math.log10(trueRatio)) + 1.5;
  const currentLog = Math.max(logMin, Math.min(logMax, Math.log10(Math.max(1e-6, scaleRatio))));

  const calcRoundScore = () => {
    const errDecades = Math.abs(Math.log10(scaleRatio) - Math.log10(trueRatio));
    return Math.max(0, Math.round(1000 * Math.exp(-errDecades * 2.1)));
  };

  const lockGuess = () => {
    if (submitted) return;
    setSubmitted(true);
    setScores((prev) => [...prev, calcRoundScore()]);
  };

  const nextRound = () => {
    if (roundIdx < 4) {
      setRoundIdx((r) => r + 1);
      setSubmitted(false);
      setScaleRatio(1);
    } else {
      setPuzzleIdx((p) => (p + 1) % bank.puzzles.length);
      setRoundIdx(0);
      setSubmitted(false);
      setScaleRatio(1);
      setScores([]);
    }
  };

  // Visual heights in SVG stage
  const refPx = 110;
  const displayRatio = submitted ? trueRatio : scaleRatio;
  const targetPx = Math.max(14, Math.min(230, refPx * Math.pow(displayRatio / Math.max(0.05, Math.min(20, trueRatio > 0 ? 1 : 1)), 0.55)));
  const finalTargetPx = Math.max(18, Math.min(220, 95 * Math.pow(displayRatio, 0.35)));

  const totalScore = scores.reduce((a, b) => a + b, 0);

  return (
    <div
      className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6 text-slate-900"
      style={{
        backgroundColor: '#F4F7FB',
        backgroundImage:
          'linear-gradient(to right, rgba(14,165,233,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,165,233,0.08) 1px, transparent 1px)',
        backgroundSize: '28px 28px'
      }}
    >
      <div className="max-w-4xl mx-auto flex flex-col gap-4">
        {/* Magnitudle Top Wordmark Bar */}
        <div className="bg-white rounded-2xl border border-sky-200 shadow-sm px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-600 text-white font-black flex items-center justify-center text-sm shadow-sm">
              📏
            </div>
            <div>
              <div className="text-lg font-black tracking-tight text-slate-900 flex items-center gap-2">
                <span>MAGNITUDLE</span>
                <span className="text-sky-600 font-extrabold">SIZE IT UP</span>
              </div>
              <div className="text-xs font-semibold text-slate-500 tabular-nums">
                Puzzle #{puzzleIdx + 1} of {bank.puzzles.length.toLocaleString()} · Round {roundIdx + 1}/5
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right tabular-nums">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Score</div>
              <div className="text-base font-black text-sky-700">{totalScore.toLocaleString()} / 5,000</div>
            </div>
            <button
              type="button"
              onClick={() => {
                setPuzzleIdx(Math.floor(Math.random() * bank.puzzles.length));
                setRoundIdx(0);
                setSubmitted(false);
                setScaleRatio(1);
                setScores([]);
              }}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Random Puzzle</span>
            </button>
          </div>
        </div>

        {/* Interactive Blueprint Comparison Stage */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-5 md:p-6 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-sky-600">
                Scale Comparison Challenge
              </span>
              <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-0.5">
                Resize <span className="text-sky-600">{target.name}</span> relative to{' '}
                <span className="text-slate-700">{ref.name}</span>
              </h2>
            </div>
            <div className="text-xs font-bold text-slate-500 tabular-nums">
              Known reference: {formatLengthMeters(ref.realM)}
            </div>
          </div>

          {/* Ground-Line Silhouette Comparison Canvas */}
          <div
            className="relative rounded-2xl border border-sky-100 bg-gradient-to-b from-sky-50/70 to-slate-50 p-6 min-h-[270px] flex items-end justify-around gap-6 overflow-hidden"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(2,132,199,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(2,132,199,0.06) 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }}
          >
            {/* Reference Object */}
            <div className="flex flex-col items-center gap-2 z-10 max-w-[44%]">
              <div className="h-[210px] flex items-end justify-center">
                <svg
                  viewBox={`0 0 ${ref.nW || 100} ${ref.nH || 100}`}
                  style={{ height: `${refPx}px`, maxWidth: '180px' }}
                  className="drop-shadow-sm"
                >
                  <path d={ref.pathData} fill="#334155" />
                </svg>
              </div>
              <div className="text-center">
                <div className="text-xs font-black text-slate-800">{ref.name}</div>
                <div className="text-xs font-extrabold text-slate-500 tabular-nums">
                  {formatLengthMeters(ref.realM)} (1.00×)
                </div>
              </div>
            </div>

            {/* Resizable Mystery Object */}
            <div className="flex flex-col items-center gap-2 z-10 max-w-[44%]">
              <div className="h-[210px] flex items-end justify-center">
                <svg
                  viewBox={`0 0 ${target.nW || 100} ${target.nH || 100}`}
                  style={{
                    height: `${submitted ? Math.max(18, Math.min(210, 95 * Math.pow(trueRatio, 0.35))) : finalTargetPx}px`,
                    maxWidth: '210px',
                    transition: 'height 120ms ease-out'
                  }}
                  className="drop-shadow-md"
                >
                  <path d={target.pathData} fill={submitted ? '#059669' : '#0284c7'} />
                </svg>
              </div>
              <div className="text-center">
                <div className="text-xs font-black text-sky-900">{target.name}</div>
                <div className="text-xs font-extrabold tabular-nums text-sky-700">
                  {submitted
                    ? `${formatLengthMeters(target.realM)} (${trueRatio >= 10 ? trueRatio.toFixed(1) : trueRatio.toPrecision(3)}×)`
                    : `Your guess: ${formatLengthMeters(ref.realM * scaleRatio)} (${scaleRatio >= 10 ? scaleRatio.toFixed(1) : scaleRatio.toPrecision(3)}×)`}
                </div>
              </div>
            </div>

            {/* Ground Baseline */}
            <div className="absolute bottom-[54px] left-4 right-4 h-0.5 bg-slate-300" />
          </div>

          {/* Interactive Logarithmic Scale Slider */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-600 tabular-nums">
              <span>Smaller ({Math.pow(10, logMin).toPrecision(2)}×)</span>
              <span className="text-sm font-black text-sky-700">
                Current Scale: {scaleRatio >= 100 ? Math.round(scaleRatio).toLocaleString() : scaleRatio.toPrecision(3)}× reference
              </span>
              <span>Larger ({Math.pow(10, logMax).toPrecision(2)}×)</span>
            </div>

            <input
              type="range"
              min={logMin}
              max={logMax}
              step={0.01}
              disabled={submitted}
              value={currentLog}
              onChange={(e) => setScaleRatio(Math.pow(10, Number(e.target.value)))}
              className="w-full h-3 rounded-lg accent-sky-600 cursor-pointer"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-1.5">
                {[0.25, 0.5, 1, 2, 5, 10].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    disabled={submitted}
                    onClick={() => setScaleRatio(preset)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-sky-50 text-xs font-bold text-slate-700 cursor-pointer disabled:opacity-40 tabular-nums"
                  >
                    {preset}×
                  </button>
                ))}
              </div>

              {!submitted ? (
                <button
                  type="button"
                  onClick={lockGuess}
                  className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-black cursor-pointer shadow-sm"
                >
                  Lock Size Guess
                </button>
              ) : (
                <button
                  type="button"
                  onClick={nextRound}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-black cursor-pointer shadow-sm"
                >
                  {roundIdx < 4 ? 'Next Object →' : 'Start New 5-Round Puzzle →'}
                </button>
              )}
            </div>
          </div>

          {submitted && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 flex flex-col gap-1 text-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-sm font-black text-emerald-800">
                  Round Score: +{calcRoundScore()} pts
                </span>
                <span className="text-xs font-extrabold text-emerald-700 tabular-nums">
                  True size: {formatLengthMeters(target.realM)}
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                {target.fact || target.desc}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 2. FERMI.GG (fermi.gg)
// ============================================================================
interface FermiQuestion {
  id: string;
  prompt: string;
  unit: string;
  answer: number;
  math: [string, string][];
  napkin: string;
  source?: string;
}
interface FermiBank {
  questions: FermiQuestion[];
}

export const FermiEngine: React.FC<EngineProps> = () => {
  const [bank, setBank] = useState<FermiBank | null>(null);
  const [qIdx, setQIdx] = useState(0);
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showNapkin, setShowNapkin] = useState(false);
  const [history, setHistory] = useState<number[]>([]);

  useEffect(() => {
    loadStaticBank<FermiBank>('webgames/fermi-bank.json').then((d) => {
      setBank(d);
      if (d.questions?.length) setQIdx(dailySeedIndex(d.questions.length, 202));
    });
  }, []);

  if (!bank) {
    return <div className="p-8 text-center text-slate-400 text-sm">Loading Fermi.gg (1,170 estimation questions)...</div>;
  }

  const q = bank.questions[qIdx % bank.questions.length];
  const parsed = parseFlexibleNumber(input);
  const calcPoints = (guess: number, ans: number) => {
    if (!Number.isFinite(guess) || guess <= 0 || ans <= 0) return 0;
    const decadesOff = Math.abs(Math.log10(guess) - Math.log10(ans));
    return Math.max(0, Math.round(1000 * Math.max(0, 1 - decadesOff / 2.2)));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (parsed === null || parsed <= 0 || submitted) return;
    setSubmitted(true);
    setShowNapkin(true);
    setHistory((prev) => [...prev, calcPoints(parsed, q.answer)]);
  };

  const nextQ = () => {
    setQIdx((i) => (i + 1) % bank.questions.length);
    setInput('');
    setSubmitted(false);
    setShowNapkin(false);
  };

  const lastScore = parsed && submitted ? calcPoints(parsed, q.answer) : 0;
  const avgScore = history.length ? Math.round(history.reduce((a, b) => a + b, 0) / history.length) : 0;

  return (
    <div
      className="flex-1 min-h-0 overflow-y-auto p-4 md:p-8 text-slate-900"
      style={{ backgroundColor: '#F5F3FF' }}
    >
      <div className="max-w-2xl mx-auto flex flex-col gap-5">
        {/* Fermi.gg Clean Editorial Header */}
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-violet-600 text-white font-black flex items-center justify-center text-base shadow-sm">
              10ⁿ
            </div>
            <div>
              <div className="text-xl font-black tracking-tight text-violet-950">fermi.gg</div>
              <div className="text-xs font-semibold text-violet-700/80 tabular-nums">
                Question #{qIdx + 1} of {bank.questions.length.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {history.length > 0 && (
              <div className="text-right tabular-nums">
                <div className="text-[10px] font-bold uppercase text-violet-500">Session Avg</div>
                <div className="text-sm font-black text-violet-900">{avgScore} / 1,000</div>
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                setQIdx(Math.floor(Math.random() * bank.questions.length));
                setInput('');
                setSubmitted(false);
                setShowNapkin(false);
              }}
              className="px-3.5 py-2 rounded-xl bg-white border border-violet-200 hover:bg-violet-50 text-violet-900 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Random</span>
            </button>
          </div>
        </div>

        {/* Main White Studio Card */}
        <div className="bg-white rounded-3xl border border-violet-100 shadow-lg p-6 md:p-8 flex flex-col gap-5">
          <div className="text-xs font-extrabold uppercase tracking-widest text-violet-600">
            Order-of-Magnitude Estimate · Answer in {q.unit}
          </div>

          <h2 className="text-2xl md:text-3xl font-black text-slate-900 leading-snug">
            {q.prompt}
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="flex items-center gap-2 rounded-2xl border-2 border-violet-200 focus-within:border-violet-600 bg-violet-50/30 px-4 py-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={submitted}
                placeholder="Type number (e.g. 250000, 1.5M, 4B)..."
                className="flex-1 bg-transparent text-lg font-extrabold text-slate-900 placeholder-slate-400 focus:outline-none tabular-nums"
              />
              <span className="text-xs font-extrabold uppercase tracking-wider text-violet-700 bg-violet-100 px-2.5 py-1 rounded-lg">
                {q.unit}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {['100', '1K', '10K', '1M', '1B'].map((btn) => (
                  <button
                    key={btn}
                    type="button"
                    disabled={submitted}
                    onClick={() => setInput(btn)}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-violet-100 text-xs font-bold text-slate-700 cursor-pointer disabled:opacity-40"
                  >
                    {btn}
                  </button>
                ))}
              </div>

              {!submitted ? (
                <button
                  type="submit"
                  disabled={parsed === null || parsed <= 0}
                  className="px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-black cursor-pointer disabled:opacity-40 shadow-sm"
                >
                  Submit Estimate
                </button>
              ) : (
                <button
                  type="button"
                  onClick={nextQ}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-black cursor-pointer shadow-sm"
                >
                  Next Question →
                </button>
              )}
            </div>
          </form>

          {submitted && (
            <div className="rounded-2xl border border-violet-200 bg-violet-50 p-5 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold uppercase text-violet-600">Verified Exact Answer</div>
                  <div className="text-2xl font-black text-slate-900 tabular-nums">
                    {formatNumberCompact(q.answer)} {q.unit}
                  </div>
                </div>
                <div className="text-right tabular-nums">
                  <div className="text-xs font-bold uppercase text-violet-600">Calibration Score</div>
                  <div className="text-2xl font-black text-emerald-700">{lastScore} / 1,000</div>
                </div>
              </div>

              <div className="h-3 rounded-full bg-violet-200 overflow-hidden">
                <div
                  className="h-full bg-violet-600 transition-all"
                  style={{ width: `${Math.min(100, (lastScore / 1000) * 100)}%` }}
                />
              </div>

              <div className="flex flex-col gap-2 bg-white rounded-xl border border-violet-100 p-4">
                <button
                  type="button"
                  onClick={() => setShowNapkin((s) => !s)}
                  className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-violet-700 cursor-pointer"
                >
                  <span>Back-of-the-Napkin Math Breakdown</span>
                  {showNapkin ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {showNapkin && (
                  <>
                    <p className="text-xs text-slate-600 leading-relaxed">{q.napkin}</p>
                    <div className="divide-y divide-slate-100 text-xs mt-1">
                      {(q.math || []).map(([label, val], idx) => (
                        <div key={idx} className="py-1.5 flex items-center justify-between">
                          <span className="text-slate-600 font-medium">{label}</span>
                          <span className="font-black text-slate-900 tabular-nums">{val}</span>
                        </div>
                      ))}
                    </div>
                    {q.source && <div className="text-[11px] text-slate-400">Source: {q.source}</div>}
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 3. MAGNITUDLE SUITE HUB (magnitudle.com)
// ============================================================================
interface MagItem {
  id: string;
  mode: string;
  title: string;
  subtitle: string;
  unit: string;
  value: number;
  hint: string;
}
interface MagBank {
  items: MagItem[];
}

export const MagnitudleSuiteEngine: React.FC<EngineProps> = () => {
  const [bank, setBank] = useState<MagBank | null>(null);
  const [modeFilter, setModeFilter] = useState<string>('All');
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [guesses, setGuesses] = useState<number[]>([]);

  useEffect(() => {
    loadStaticBank<MagBank>('webgames/magnitudle-hub-bank.json').then((d) => {
      setBank(d);
      if (d.items?.length) setIdx(dailySeedIndex(d.items.length, 303));
    });
  }, []);

  const pool = useMemo(() => {
    if (!bank?.items) return [];
    return modeFilter === 'All' ? bank.items : bank.items.filter((x) => x.mode === modeFilter);
  }, [bank, modeFilter]);

  if (!bank || !pool.length) {
    return <div className="p-8 text-center text-slate-400 text-sm">Loading Magnitudle Suite (1,389 items)...</div>;
  }

  const target = pool[idx % pool.length];
  const won = guesses.some((g) => Math.abs(g - target.value) <= Math.max(0.05, Math.abs(target.value) * 0.05));
  const lost = !won && guesses.length >= 6;

  const submitGuess = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFlexibleNumber(input);
    if (num === null || won || lost) return;
    setGuesses((prev) => [num, ...prev]);
    setInput('');
  };

  return (
    <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6 bg-[#F8FAFC] text-slate-900">
      <div className="max-w-3xl mx-auto flex flex-col gap-4">
        {/* Clean Light Header */}
        <div className="bg-white rounded-2xl border border-slate-200 px-5 py-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div>
            <div className="text-xl font-black tracking-tight text-slate-900">MAGNITUDLE</div>
            <div className="text-xs font-semibold text-slate-500 tabular-nums">
              {pool.length.toLocaleString()} real-world measurement challenges · Guess within ±5%
            </div>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={modeFilter}
              onChange={(e) => {
                setModeFilter(e.target.value);
                setIdx(0);
                setGuesses([]);
              }}
              className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800"
            >
              {['All', 'Length / Height', 'Mass / Weight', 'Area', 'Speed', 'Duration', 'Temperature'].map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {
                setIdx(Math.floor(Math.random() * pool.length));
                setGuesses([]);
              }}
              className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-extrabold cursor-pointer"
            >
              Random ({idx + 1}/{pool.length})
            </button>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700">
              {target.mode} · Unit: {target.unit}
            </span>
            <span className="text-xs font-bold text-slate-400 tabular-nums">{guesses.length}/6 Tries</span>
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900">{target.title}</h2>
            <p className="text-sm text-slate-600 mt-1">{target.subtitle}</p>
            {guesses.length >= 2 && (
              <p className="text-xs font-semibold text-cyan-700 mt-2 bg-cyan-50 border border-cyan-100 rounded-lg px-3 py-1.5">
                Clue: {target.hint}
              </p>
            )}
          </div>

          <form onSubmit={submitGuess} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={won || lost}
              placeholder={`Estimate in ${target.unit} (e.g. 120, 4.5k, 2M)...`}
              className="flex-1 rounded-xl border-2 border-slate-200 focus:border-cyan-600 px-4 py-2.5 text-sm font-bold text-slate-900 focus:outline-none tabular-nums"
            />
            <button
              type="submit"
              disabled={won || lost}
              className="px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-black cursor-pointer disabled:opacity-40"
            >
              Guess
            </button>
          </form>

          <div className="flex flex-col gap-2">
            {guesses.map((g, i) => {
              const ratio = Math.abs(g - target.value) / Math.max(0.01, Math.abs(target.value));
              const cls =
                ratio <= 0.05
                  ? 'bg-emerald-500 border-emerald-600 text-white'
                  : ratio <= 0.25
                  ? 'bg-amber-400 border-amber-500 text-slate-950'
                  : 'bg-slate-200 border-slate-300 text-slate-800';
              return (
                <div key={i} className={`rounded-xl border px-4 py-2.5 flex items-center justify-between text-sm font-black tabular-nums ${cls}`}>
                  <span>{formatNumberCompact(g)} {target.unit}</span>
                  <span>
                    {ratio <= 0.05 ? '✓ EXACT WINDOW' : g < target.value ? '▲ HIGHER' : '▼ LOWER'}
                  </span>
                </div>
              );
            })}
          </div>

          {(won || lost) && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 flex items-center justify-between">
              <div className="text-sm font-black text-slate-900 tabular-nums">
                {won ? 'Solved!' : 'Out of guesses!'} Answer: {formatNumberCompact(target.value)} {target.unit}
              </div>
              <button
                type="button"
                onClick={() => {
                  setIdx((i) => (i + 1) % pool.length);
                  setGuesses([]);
                }}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-black cursor-pointer"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 4. HIGHER LOWER GAME & MORE OR LESS (higherlowergame.com / moreorless.io)
// ============================================================================
interface HLItem {
  title: string;
  subtitle: string;
  value: number;
  unit: string;
}
interface HLBank {
  items: HLItem[];
}

export const HigherLowerEngine: React.FC<EngineProps> = ({ gameId }) => {
  const [hlBank, setHlBank] = useState<HLBank | null>(null);
  const [mode, setMode] = useState<string>('All Topics');
  const [pair, setPair] = useState<[number, number]>([0, 1]);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState<number>(() => {
    try { return Number(localStorage.getItem(`webgame_best_${gameId}`) || '0'); } catch { return 0; }
  });
  const [resultState, setResultState] = useState<'idle' | 'win' | 'loss'>('idle');

  useEffect(() => {
    loadStaticBank<HLBank>('webgames/higher-lower-bank.json').then((d) => {
      setHlBank(d);
      if (d.items?.length > 2) {
        const a = Math.floor(Math.random() * d.items.length);
        const b = (a + 1 + Math.floor(Math.random() * 15)) % d.items.length;
        setPair([a, b]);
      }
    });
  }, []);

  if (!hlBank?.items?.length) {
    return <div className="p-8 text-center text-slate-400 text-sm">Loading 1,399 real comparison topics...</div>;
  }

  const items = hlBank.items;
  const left = items[pair[0] % items.length];
  const right = items[pair[1] % items.length];

  const handleChoice = (dir: 'higher' | 'lower') => {
    if (resultState !== 'idle') return;
    const isCorrect =
      dir === 'higher' ? right.value >= left.value : right.value <= left.value;

    if (isCorrect) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      if (nextStreak > best) {
        setBest(nextStreak);
        try { localStorage.setItem(`webgame_best_${gameId}`, String(nextStreak)); } catch {}
      }
      setResultState('win');
      setTimeout(() => {
        let nextIdx = Math.floor(Math.random() * items.length);
        if (nextIdx === pair[1]) nextIdx = (nextIdx + 7) % items.length;
        setPair([pair[1], nextIdx]);
        setResultState('idle');
      }, 1100);
    } else {
      setResultState('loss');
    }
  };

  const resetGame = () => {
    const a = Math.floor(Math.random() * items.length);
    const b = (a + 3) % items.length;
    setPair([a, b]);
    setStreak(0);
    setResultState('idle');
  };

  const isMoreOrLess = gameId === 'more-or-less';

  return (
    <div className="flex-1 min-h-0 flex flex-col relative bg-[#0c0e14] text-white overflow-hidden">
      {/* Top Floating Score Strip */}
      <div className="z-20 px-5 py-3 flex items-center justify-between bg-black/50 backdrop-blur-md border-b border-white/10">
        <div className="text-xs font-black tracking-widest uppercase text-slate-300">
          {isMoreOrLess ? 'MORE OR LESS · 1,399 REAL TOPICS' : 'THE HIGHER LOWER GAME · WIKIPEDIA TRAFFIC'}
        </div>
        {isMoreOrLess && (
          <div className="hidden sm:flex items-center gap-1.5">
            {['All Topics', 'Pop Culture', 'Global'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                  mode === m ? 'bg-emerald-500 text-slate-950' : 'bg-white/10 text-slate-300'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center gap-4 text-xs font-extrabold tabular-nums">
          <span className="text-slate-300">High Score: <strong className="text-white">{best}</strong></span>
          <span className="text-emerald-400">Streak: <strong>{streak}</strong></span>
        </div>
      </div>

      {/* Iconic Full-Bleed Split Screen Duel */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 relative">
        {/* Left Panel (Known Value) */}
        <div
          className="relative flex flex-col items-center justify-center p-8 text-center border-b md:border-b-0 md:border-r border-white/15"
          style={{
            background: 'radial-gradient(circle at center, rgba(16,185,129,0.22) 0%, #101622 75%)'
          }}
        >
          <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
            {left.subtitle}
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white max-w-md leading-tight">
            &ldquo;{left.title}&rdquo;
          </h2>
          <div className="text-sm text-slate-300 mt-4">has</div>
          <div className="text-5xl md:text-6xl font-black text-amber-300 mt-1 tabular-nums tracking-tight">
            {left.value.toLocaleString()}
          </div>
          <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mt-2">
            {left.unit}
          </div>
        </div>

        {/* Center VS Badge */}
        <div className="hidden md:flex items-center justify-center absolute inset-y-0 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
          <div
            className={`w-16 h-16 rounded-full border-4 border-white/20 flex items-center justify-center font-black text-xl shadow-2xl transition-colors duration-300 ${
              resultState === 'win'
                ? 'bg-emerald-500 text-slate-950'
                : resultState === 'loss'
                ? 'bg-rose-600 text-white'
                : 'bg-white text-slate-950'
            }`}
          >
            {resultState === 'win' ? <Check className="w-8 h-8" /> : resultState === 'loss' ? <X className="w-8 h-8" /> : 'VS'}
          </div>
        </div>

        {/* Right Panel (Challenger) */}
        <div
          className="relative flex flex-col items-center justify-center p-8 text-center"
          style={{
            background: 'radial-gradient(circle at center, rgba(59,130,246,0.20) 0%, #0b101b 75%)'
          }}
        >
          <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
            {right.subtitle}
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white max-w-md leading-tight">
            &ldquo;{right.title}&rdquo;
          </h2>

          {resultState === 'idle' ? (
            <div className="mt-6 flex flex-col items-center gap-3 w-full max-w-xs">
              <div className="text-xs text-slate-300 font-semibold">
                {right.unit} compared to <strong className="text-white">{left.title}</strong>:
              </div>
              <button
                type="button"
                onClick={() => handleChoice('higher')}
                className="w-full py-3.5 px-6 rounded-full border-2 border-white bg-transparent hover:bg-white hover:text-slate-950 text-white font-black text-base flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Higher</span>
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </button>
              <button
                type="button"
                onClick={() => handleChoice('lower')}
                className="w-full py-3.5 px-6 rounded-full border-2 border-white bg-transparent hover:bg-white hover:text-slate-950 text-white font-black text-base flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Lower</span>
                <TrendingDown className="w-4 h-4 text-rose-400" />
              </button>
            </div>
          ) : (
            <div className="mt-5 flex flex-col items-center gap-3">
              <div className={`text-5xl md:text-6xl font-black tabular-nums ${resultState === 'win' ? 'text-emerald-400' : 'text-rose-400'}`}>
                {right.value.toLocaleString()}
              </div>
              <div className="text-xs font-bold uppercase tracking-widest text-slate-400">
                {right.unit}
              </div>
              {resultState === 'loss' && (
                <button
                  type="button"
                  onClick={resetGame}
                  className="mt-2 px-6 py-3 rounded-full bg-white text-slate-950 font-black text-sm hover:bg-slate-200 cursor-pointer flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Play Again (Scored {streak})</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 5. COSTCODLE (costcodle.com) & HOUSLE (housle.house)
// ============================================================================
interface CostcoItem {
  id?: string | number;
  name: string;
  price: number | string;
  image?: string;
}
interface CostcoBank {
  items: CostcoItem[];
}
interface HousleItem {
  id: string;
  city: string;
  neighborhood: string;
  style: string;
  archDesc: string;
  accent: string;
  beds: number;
  baths: number;
  sqft: number;
  lotSqft: number;
  year: number;
  price: number;
  clues: string[];
}
interface HousleBank {
  listings: HousleItem[];
}

export const PriceGuessEngine: React.FC<EngineProps> = ({ gameId }) => {
  const [costcoBank, setCostcoBank] = useState<CostcoBank | null>(null);
  const [housleBank, setHousleBank] = useState<HousleBank | null>(null);
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [guesses, setGuesses] = useState<number[]>([]);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (gameId === 'costcodle') {
      loadStaticBank<CostcoBank>('webgames/costcodle-bank.json').then((d) => {
        setCostcoBank(d);
        if (d.items?.length) setIdx(dailySeedIndex(d.items.length, 404));
      });
    } else {
      loadStaticBank<HousleBank>('webgames/housle-bank.json').then((d) => {
        setHousleBank(d);
        if (d.listings?.length) setIdx(dailySeedIndex(d.listings.length, 505));
      });
    }
  }, [gameId]);

  if (gameId === 'costcodle') {
    if (!costcoBank?.items?.length) {
      return <div className="p-8 text-center text-slate-400 text-sm">Loading Costcodle (3,399 Costco warehouse items)...</div>;
    }
    const item = costcoBank.items[idx % costcoBank.items.length];
    const targetPrice = Number(String(item.price).replace(/[^0-9.]/g, '')) || 19.99;
    const won = guesses.some((g) => Math.abs(g - targetPrice) / targetPrice <= 0.05);
    const lost = !won && guesses.length >= 6;

    const submitCostco = (e: React.FormEvent) => {
      e.preventDefault();
      const val = parseFlexibleNumber(input);
      if (val === null || val <= 0 || won || lost) return;
      setGuesses((prev) => [...prev, val]);
      setInput('');
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-[#F3F4F6] text-slate-900 p-4 md:p-6">
        <div className="max-w-lg mx-auto flex flex-col gap-4">
          {/* Authentic Costco Wordmark Header */}
          <div className="bg-white rounded-2xl border border-slate-200 px-5 py-3 flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-1.5 font-black italic text-2xl tracking-tight">
              <span style={{ color: '#E31837' }}>COSTCO</span>
              <span style={{ color: '#005DAA' }}>DLE</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold text-slate-500 tabular-nums">
                #{idx + 1} / {costcoBank.items.length.toLocaleString()}
              </span>
              <button
                type="button"
                onClick={() => {
                  setIdx(Math.floor(Math.random() * costcoBank.items.length));
                  setGuesses([]);
                  setImgFailed(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#005DAA] text-white text-xs font-extrabold cursor-pointer hover:brightness-110"
              >
                Random Item
              </button>
            </div>
          </div>

          {/* Warehouse Product Tag Card */}
          <div className="bg-white rounded-2xl border-2 border-[#005DAA]/20 shadow-md p-5 flex flex-col items-center text-center gap-3">
            <div className="w-full h-48 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center overflow-hidden p-3">
              {item.image && !imgFailed ? (
                <img
                  src={item.image}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="max-h-full max-w-full object-contain"
                />
              ) : (
                <div className="flex flex-col items-center gap-1 text-slate-500">
                  <div className="text-3xl font-black" style={{ color: '#005DAA' }}>KIRKLAND</div>
                  <div className="text-xs font-bold uppercase tracking-widest">Warehouse Item #{idx + 1}</div>
                </div>
              )}
            </div>

            <div className="bg-[#FEF08A] border-2 border-black px-5 py-2 rounded-md w-full flex items-center justify-between">
              <span className="text-xs font-black uppercase text-black text-left line-clamp-2 flex-1 pr-3">
                {item.name}
              </span>
              <span className="text-xl font-black text-black tabular-nums shrink-0">
                {(won || lost) ? `$${targetPrice.toFixed(2)}` : '$??.??'}
              </span>
            </div>

            {/* 6 Wordle-style Guess Slots */}
            <div className="w-full flex flex-col gap-2 mt-1">
              {Array.from({ length: 6 }).map((_, r) => {
                const g = guesses[r];
                if (g === undefined) {
                  return (
                    <div
                      key={r}
                      className="h-10 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center text-xs font-bold text-slate-300"
                    >
                      Guess {r + 1}
                    </div>
                  );
                }
                const diffPct = Math.abs(g - targetPrice) / targetPrice;
                const exact = diffPct <= 0.05;
                const close = diffPct <= 0.25;
                return (
                  <div
                    key={r}
                    className={`h-10 rounded-lg px-4 flex items-center justify-between font-black text-sm tabular-nums ${
                      exact
                        ? 'bg-[#16A34A] text-white'
                        : close
                        ? 'bg-[#FACC15] text-slate-950'
                        : 'bg-[#475569] text-white'
                    }`}
                  >
                    <span>${g.toFixed(2)}</span>
                    <span>{exact ? '✓ SPOT ON!' : g < targetPrice ? '↑ GO HIGHER' : '↓ GO LOWER'}</span>
                  </div>
                );
              })}
            </div>

            <form onSubmit={submitCostco} className="w-full flex gap-2 mt-1">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={won || lost}
                placeholder="Enter price (e.g. 24.99)..."
                className="flex-1 rounded-xl border-2 border-slate-300 focus:border-[#005DAA] px-3.5 py-2.5 text-sm font-black text-slate-900 focus:outline-none tabular-nums"
              />
              <button
                type="submit"
                disabled={won || lost}
                className="px-5 py-2.5 rounded-xl bg-[#E31837] hover:brightness-110 text-white text-xs font-black cursor-pointer disabled:opacity-40"
              >
                SUBMIT
              </button>
            </form>

            {(won || lost) && (
              <button
                type="button"
                onClick={() => {
                  setIdx((i) => (i + 1) % costcoBank.items.length);
                  setGuesses([]);
                  setImgFailed(false);
                }}
                className="w-full py-2.5 rounded-xl bg-[#005DAA] text-white text-xs font-black cursor-pointer"
              >
                {won ? 'Exact Match!' : `Answer: $${targetPrice.toFixed(2)}`} · Next Item →
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- HOUSLE (housle.house) ---
  if (!housleBank?.listings?.length) {
    return <div className="p-8 text-center text-slate-400 text-sm">Loading Housle (1,140 real-estate listings)...</div>;
  }
  const listing = housleBank.listings[idx % housleBank.listings.length];
  const wonHousle = guesses.some((g) => Math.abs(g - listing.price) / listing.price <= 0.05);
  const lostHousle = !wonHousle && guesses.length >= 6;

  const submitHousle = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFlexibleNumber(input);
    if (val === null || val <= 0 || wonHousle || lostHousle) return;
    setGuesses((prev) => [...prev, val]);
    setInput('');
  };

  return (
    <div className="flex-1 min-h-0 overflow-y-auto bg-[#FAF7F2] text-slate-900 p-4 md:p-6">
      <div className="max-w-2xl mx-auto flex flex-col gap-4">
        <div className="bg-white rounded-2xl border border-amber-200 px-5 py-3.5 flex items-center justify-between shadow-xs">
          <div>
            <div className="text-xl font-black tracking-tight text-slate-900">HOUSLE 🏠</div>
            <div className="text-xs font-semibold text-slate-500 tabular-nums">
              Listing #{idx + 1} of {housleBank.listings.length.toLocaleString()} · Guess Asking Price within 5%
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setIdx(Math.floor(Math.random() * housleBank.listings.length));
              setGuesses([]);
            }}
            className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-extrabold cursor-pointer"
          >
            New Property
          </button>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-md overflow-hidden flex flex-col">
          {/* Architectural Property Visual Card */}
          <div className="p-6 bg-gradient-to-br from-slate-800 to-slate-900 text-white flex flex-col sm:flex-row items-center gap-5">
            <svg viewBox="0 0 180 120" className="w-44 h-28 shrink-0 rounded-xl bg-sky-950/60 border border-white/10 p-2">
              <rect x="20" y="54" width="140" height="56" fill={listing.accent} opacity="0.88" rx="3" />
              <polygon points="10,56 90,14 170,56" fill="#0f172a" stroke="#f8fafc" strokeWidth="2" />
              <rect x="78" y="76" width="24" height="34" fill="#fef3c7" rx="2" />
              <rect x="34" y="68" width="26" height="22" fill="#bae6fd" rx="2" />
              <rect x="120" y="68" width="26" height="22" fill="#bae6fd" rx="2" />
            </svg>
            <div className="min-w-0 flex-1 text-center sm:text-left">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                {listing.neighborhood} · {listing.city}
              </div>
              <h2 className="text-2xl font-black text-white mt-0.5">{listing.style}</h2>
              <p className="text-xs text-slate-300 mt-1">{listing.archDesc}</p>
              <div className="grid grid-cols-4 gap-2 mt-3 bg-white/10 rounded-xl p-2 text-center text-xs font-bold tabular-nums">
                <div><div className="text-slate-400 text-[10px]">BEDS</div>{listing.beds}</div>
                <div><div className="text-slate-400 text-[10px]">BATHS</div>{listing.baths}</div>
                <div><div className="text-slate-400 text-[10px]">SQ FT</div>{listing.sqft.toLocaleString()}</div>
                <div><div className="text-slate-400 text-[10px]">BUILT</div>{listing.year}</div>
              </div>
            </div>
          </div>

          {/* Progressive Interior / Lot Clues */}
          <div className="p-5 flex flex-col gap-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {listing.clues.map((c, i) => {
                const unlocked = guesses.length >= i || wonHousle || lostHousle;
                return (
                  <div
                    key={i}
                    className={`rounded-xl border p-2.5 text-xs ${
                      unlocked
                        ? 'border-amber-200 bg-amber-50/70 text-slate-800 font-semibold'
                        : 'border-slate-200 bg-slate-50 text-slate-400'
                    }`}
                  >
                    <div className="text-[10px] font-black uppercase text-amber-700 mb-0.5">
                      Room Clue #{i + 1}
                    </div>
                    {unlocked ? c : `Unlocks after guess ${i}`}
                  </div>
                );
              })}
            </div>

            <form onSubmit={submitHousle} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={wonHousle || lostHousle}
                placeholder="Asking price (e.g. 685k, 1.2M)..."
                className="flex-1 rounded-xl border-2 border-slate-300 focus:border-amber-600 px-4 py-2.5 text-sm font-black text-slate-900 focus:outline-none tabular-nums"
              />
              <button
                type="submit"
                disabled={wonHousle || lostHousle}
                className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-black cursor-pointer disabled:opacity-40"
              >
                Appraise
              </button>
            </form>

            <div className="flex flex-col gap-2">
              {guesses.map((g, i) => {
                const diff = Math.abs(g - listing.price) / listing.price;
                const exact = diff <= 0.05;
                const close = diff <= 0.15;
                return (
                  <div
                    key={i}
                    className={`rounded-xl px-4 py-2.5 flex items-center justify-between text-sm font-black tabular-nums ${
                      exact ? 'bg-emerald-600 text-white' : close ? 'bg-amber-400 text-slate-950' : 'bg-slate-200 text-slate-800'
                    }`}
                  >
                    <span>${Math.round(g).toLocaleString()}</span>
                    <span>{exact ? '✓ SOLD!' : g < listing.price ? '↑ HIGHER' : '↓ LOWER'}</span>
                  </div>
                );
              })}
            </div>

            {(wonHousle || lostHousle) && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 flex items-center justify-between">
                <span className="text-sm font-black text-slate-900 tabular-nums">
                  Asking Price: ${listing.price.toLocaleString()}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setIdx((i) => (i + 1) % housleBank.listings.length);
                    setGuesses([]);
                  }}
                  className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-black cursor-pointer"
                >
                  Next House →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 6. RANKLE (rankle.app), LISTED (listed.fun), FACTLE (frontofficesports)
// ============================================================================
interface RankEntry {
  name: string;
  val: number;
  display: string;
}
interface RankTopic {
  topic: string;
  unit: string;
  items: RankEntry[];
}
interface RankingBank {
  rankings: RankTopic[];
}

export const RankingEngine: React.FC<EngineProps> = ({ gameId }) => {
  const [bank, setBank] = useState<RankingBank | null>(null);
  const [idx, setIdx] = useState(0);
  const [userOrder, setUserOrder] = useState<RankEntry[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [guessInput, setGuessInput] = useState('');
  const [revealedNames, setRevealedNames] = useState<string[]>([]);
  const [lives, setLives] = useState(4);
  const [factleRows, setFactleRows] = useState<Array<Array<{ name: string; status: 'green' | 'yellow' | 'gray' }>>>([]);
  const [factlePick, setFactlePick] = useState<string[]>([]);

  useEffect(() => {
    loadStaticBank<RankingBank>('webgames/ranking-bank.json').then((d) => {
      setBank(d);
      if (d.rankings?.length) setIdx(dailySeedIndex(d.rankings.length, 606));
    });
  }, []);

  const topicPool = useMemo(() => {
    if (!bank?.rankings) return [];
    if (gameId === 'listed') return bank.rankings.filter((r) => r.items.length >= 10);
    return bank.rankings.filter((r) => r.items.length >= 5);
  }, [bank, gameId]);

  const current = topicPool[idx % Math.max(1, topicPool.length)];

  useEffect(() => {
    if (!current) return;
    const base = current.items.slice(0, gameId === 'listed' ? 10 : 5);
    // Deterministic scramble for Rankle
    const copy = [...base];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (idx * 17 + i * 31) % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setUserOrder(copy);
    setSubmitted(false);
    setRevealedNames([]);
    setLives(4);
    setFactleRows([]);
    setFactlePick([]);
  }, [current, idx, gameId]);

  if (!bank || !current) {
    return <div className="p-8 text-center text-slate-400 text-sm">Loading 1,300+ verified ranking challenges...</div>;
  }

  // --- RANKLE (rankle.app) ---
  if (gameId === 'rankle') {
    const expected = current.items.slice(0, 5);
    const move = (i: number, dir: -1 | 1) => {
      if (submitted) return;
      const target = i + dir;
      if (target < 0 || target >= userOrder.length) return;
      setUserOrder((prev) => {
        const next = [...prev];
        [next[i], next[target]] = [next[target], next[i]];
        return next;
      });
    };
    const exactCount = userOrder.filter((item, i) => item.name === expected[i]?.name).length;

    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-[#F4F5F8] text-slate-900 p-4 md:p-6">
        <div className="max-w-xl mx-auto flex flex-col gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 px-5 py-3.5 flex items-center justify-between shadow-xs">
            <div>
              <div className="text-xl font-black tracking-tight text-indigo-700">RANKLE</div>
              <div className="text-xs font-semibold text-slate-500 tabular-nums">
                Topic #{idx + 1} of {topicPool.length.toLocaleString()}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIdx(Math.floor(Math.random() * topicPool.length))}
              className="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-extrabold cursor-pointer"
            >
              Random Topic
            </button>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 flex flex-col gap-4">
            <h2 className="text-xl font-black text-slate-900 leading-snug">{current.topic}</h2>
            <p className="text-xs font-semibold text-slate-500">Order from #1 (Highest) down to #5 (Lowest).</p>

            <div className="flex flex-col gap-2">
              {userOrder.map((item, i) => {
                const correctPos = expected[i]?.name === item.name;
                return (
                  <div
                    key={item.name}
                    className={`rounded-xl border px-4 py-3 flex items-center justify-between gap-3 transition-colors ${
                      submitted
                        ? correctPos
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                          : 'bg-rose-50 border-rose-300 text-rose-950'
                        : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white text-xs font-black flex items-center justify-center shrink-0 tabular-nums">
                        #{i + 1}
                      </span>
                      <span className="font-black text-sm truncate">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {submitted && (
                        <span className="text-xs font-extrabold tabular-nums text-slate-600">
                          {item.display}
                        </span>
                      )}
                      {!submitted && (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => move(i, -1)}
                            disabled={i === 0}
                            className="p-1.5 rounded-lg bg-white border border-slate-300 hover:bg-indigo-50 disabled:opacity-30 cursor-pointer"
                          >
                            <ChevronUp className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => move(i, 1)}
                            disabled={i === userOrder.length - 1}
                            className="p-1.5 rounded-lg bg-white border border-slate-300 hover:bg-indigo-50 disabled:opacity-30 cursor-pointer"
                          >
                            <ChevronDown className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {!submitted ? (
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-black cursor-pointer"
              >
                Check Order
              </button>
            ) : (
              <div className="flex items-center justify-between bg-slate-100 rounded-xl p-3">
                <span className="text-sm font-black text-slate-900 tabular-nums">
                  Score: {exactCount} / 5 Exact Positions
                </span>
                <button
                  type="button"
                  onClick={() => setIdx((i) => (i + 1) % topicPool.length)}
                  className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-black cursor-pointer"
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- LISTED (listed.fun) ---
  if (gameId === 'listed') {
    const top10 = current.items.slice(0, 10);
    const submitListed = (e: React.FormEvent) => {
      e.preventDefault();
      if (lives <= 0 || revealedNames.length >= 10) return;
      const norm = normalizeGuessText(guessInput);
      const match = top10.find((x) => normalizeGuessText(x.name) === norm || (norm.length >= 4 && normalizeGuessText(x.name).includes(norm)));
      if (match && !revealedNames.includes(match.name)) {
        setRevealedNames((prev) => [...prev, match.name]);
      } else if (!match) {
        setLives((l) => l - 1);
      }
      setGuessInput('');
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-[#0F172A] text-white p-4 md:p-6">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          <div className="bg-[#1E293B] rounded-2xl border border-orange-500/30 px-5 py-3.5 flex items-center justify-between">
            <div>
              <div className="text-xl font-black tracking-tight text-orange-400">LISTED.FUN · TOP 10</div>
              <div className="text-xs text-slate-400 tabular-nums">
                Board #{idx + 1} of {topicPool.length.toLocaleString()} · Reveal all 10 entries
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Heart key={i} className={`w-4 h-4 ${i < lives ? 'text-rose-500 fill-rose-500' : 'text-slate-600'}`} />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setIdx(Math.floor(Math.random() * topicPool.length))}
                className="px-3 py-1.5 rounded-lg bg-orange-500 text-slate-950 text-xs font-black cursor-pointer"
              >
                New List
              </button>
            </div>
          </div>

          <div className="bg-[#1E293B] rounded-3xl border border-white/10 p-6 flex flex-col gap-4">
            <h2 className="text-xl font-black text-white">{current.topic}</h2>
            <form onSubmit={submitListed} className="flex gap-2">
              <input
                type="text"
                value={guessInput}
                onChange={(e) => setGuessInput(e.target.value)}
                disabled={lives <= 0}
                placeholder="Type an item in this Top 10..."
                className="flex-1 rounded-xl border border-slate-600 bg-slate-900 px-4 py-2.5 text-sm text-white focus:outline-none"
              />
              <button type="submit" disabled={lives <= 0} className="px-5 py-2.5 rounded-xl bg-orange-500 text-slate-950 text-xs font-black cursor-pointer">
                Check
              </button>
            </form>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {top10.map((entry, i) => {
                const shown = revealedNames.includes(entry.name) || lives <= 0;
                return (
                  <div
                    key={entry.name}
                    className={`rounded-xl border px-3.5 py-2.5 flex items-center justify-between text-xs font-bold ${
                      revealedNames.includes(entry.name)
                        ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200'
                        : 'border-slate-700 bg-slate-900/70 text-slate-400'
                    }`}
                  >
                    <span className="truncate">
                      #{i + 1} · {shown ? entry.name : `${entry.name[0]}___ (${entry.name.length} chars)`}
                    </span>
                    <span className="tabular-nums shrink-0">{shown ? entry.display : '???'}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- FACTLE (frontofficesports.com/factle) ---
  const top5 = current.items.slice(0, 5);
  const candidatePool = current.items.slice(0, Math.min(10, current.items.length));
  const toggleFactleWord = (name: string) => {
    if (factleRows.length >= 5) return;
    setFactlePick((prev) =>
      prev.includes(name) ? prev.filter((x) => x !== name) : prev.length < 5 ? [...prev, name] : prev
    );
  };
  const submitFactleRow = () => {
    if (factlePick.length !== 5) return;
    const row = factlePick.map((name, i) => {
      if (top5[i]?.name === name) return { name, status: 'green' as const };
      if (top5.some((t) => t.name === name)) return { name, status: 'yellow' as const };
      return { name, status: 'gray' as const };
    });
    setFactleRows((prev) => [...prev, row]);
    setFactlePick([]);
  };

  return (
    <div className="flex-1 min-h-0 overflow-y-auto bg-[#111827] text-white p-4 md:p-6">
      <div className="max-w-2xl mx-auto flex flex-col gap-4">
        <div className="bg-[#1F2937] rounded-2xl border border-yellow-500/30 px-5 py-3.5 flex items-center justify-between">
          <div>
            <div className="text-xl font-black tracking-wider text-yellow-400">FACTLE</div>
            <div className="text-xs text-slate-400 tabular-nums">
              Top 5 Statistical Trivia · Question #{idx + 1} of {topicPool.length.toLocaleString()}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIdx(Math.floor(Math.random() * topicPool.length))}
            className="px-3.5 py-2 rounded-xl bg-yellow-400 text-slate-950 text-xs font-black cursor-pointer"
          >
            New Factle
          </button>
        </div>

        <div className="bg-[#1F2937] rounded-3xl border border-white/10 p-6 flex flex-col gap-4">
          <h2 className="text-lg font-black text-white">{current.topic}</h2>

          {/* 5x5 Matrix Board */}
          <div className="flex flex-col gap-2">
            {Array.from({ length: 5 }).map((_, r) => {
              const row = factleRows[r];
              const isCurrent = r === factleRows.length;
              return (
                <div key={r} className="grid grid-cols-5 gap-2">
                  {Array.from({ length: 5 }).map((__, c) => {
                    const cell = row?.[c];
                    const draft = isCurrent ? factlePick[c] : '';
                    const bg =
                      cell?.status === 'green'
                        ? 'bg-emerald-600 border-emerald-400 text-white'
                        : cell?.status === 'yellow'
                        ? 'bg-yellow-500 border-yellow-300 text-slate-950'
                        : cell?.status === 'gray'
                        ? 'bg-slate-700 border-slate-600 text-slate-300'
                        : draft
                        ? 'bg-slate-800 border-yellow-400 text-white'
                        : 'bg-slate-900/70 border-slate-700 text-slate-500';
                    return (
                      <div key={c} className={`h-14 rounded-xl border p-1.5 flex items-center justify-center text-center text-[11px] font-black leading-tight ${bg}`}>
                        {cell?.name || draft || `#${c + 1}`}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {candidatePool.map((item) => {
              const selected = factlePick.includes(item.name);
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => toggleFactleWord(item.name)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                    selected
                      ? 'bg-yellow-400 border-yellow-300 text-slate-950'
                      : 'bg-slate-800 border-slate-600 text-slate-200 hover:bg-slate-700'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={factlePick.length !== 5}
            onClick={submitFactleRow}
            className="w-full py-2.5 rounded-xl bg-yellow-400 text-slate-950 text-xs font-black cursor-pointer disabled:opacity-40"
          >
            Submit Row ({factlePick.length}/5 selected)
          </button>
        </div>
      </div>
    </div>
  );
};
