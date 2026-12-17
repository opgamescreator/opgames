import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Calculator,
  Check,
  ChevronRight,
  HelpCircle,
  RotateCcw,
  Ruler,
  Shuffle,
  Sparkles,
  Trophy,
  X
} from 'lucide-react';
import {
  EngineProps,
  dailySeedIndex,
  formatLengthMeters,
  formatNumberCompact,
  getThemeTokens,
  loadStaticBank,
  normalizeGuessText,
  parseFlexibleNumber
} from './shared';

/* ==========================================================================
   1. MAGNITUDLE: SIZE IT UP (90 Real Puzzles / 612 Real SVG Silhouettes)
   ========================================================================== */
interface SizeShape {
  name: string;
  sub?: string;
  fact?: string;
  desc?: string;
  realM: number;
  horiz: boolean;
  nW: number;
  nH: number;
  pathData: string;
  pathOffX?: number;
  pathOffY?: number;
  pathColor?: string;
}

interface SizePuzzle {
  variant: string;
  date: string;
  puzzleId: string;
  rounds: { roundNumber: number; targetId: string; referenceId: string }[];
}

interface SizeBank {
  shapes: Record<string, SizeShape>;
  puzzles: SizePuzzle[];
}

function getBoxAspect(s: SizeShape) {
  const w = Math.max(1, s.nW || 100);
  const h = Math.max(1, s.nH || 100);
  return { w, h };
}

export const SizeItUpEngine: React.FC<EngineProps> = ({ activeTheme }) => {
  const t = getThemeTokens(activeTheme);
  const [bank, setBank] = useState<SizeBank | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [variant, setVariant] = useState<'regular' | 'geography'>('regular');
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [roundIdx, setRoundIdx] = useState(0);
  const [scaleLog, setScaleLog] = useState(0); // -1.25 to +1.25 -> 10^scaleLog multiplier relative to reference's major axis
  const [submittedRounds, setSubmittedRounds] = useState<
    Array<{ guessM: number; actualM: number; score: number; targetName: string; fact: string }>
  >([]);
  const [showRuler, setShowRuler] = useState(true);

  useEffect(() => {
    let alive = true;
    loadStaticBank<SizeBank>('webgames/size-it-up-bank.json')
      .then((data) => {
        if (!alive) return;
        setBank(data);
        const regCount = data.puzzles.filter((p) => p.variant === 'regular').length;
        if (regCount > 0) setPuzzleIdx(dailySeedIndex(regCount, 11));
      })
      .catch((e) => {
        if (alive) setErr(String(e));
      });
    return () => {
      alive = false;
    };
  }, []);

  const filteredPuzzles = useMemo(() => {
    if (!bank) return [];
    const list = bank.puzzles.filter((p) => p.variant === variant);
    return list.length > 0 ? list : bank.puzzles;
  }, [bank, variant]);

  const activePuzzle = filteredPuzzles[puzzleIdx % Math.max(1, filteredPuzzles.length)];
  const currentRound = activePuzzle?.rounds[roundIdx];
  const refShape = currentRound && bank ? bank.shapes[currentRound.referenceId] : undefined;
  const targetShape = currentRound && bank ? bank.shapes[currentRound.targetId] : undefined;
  const isFinished = activePuzzle ? submittedRounds.length >= activePuzzle.rounds.length : false;
  const currentLocked = submittedRounds[roundIdx];

  const multiplier = Math.pow(10, scaleLog); // estimated ratio of target realM / reference realM
  const estimatedTargetM = refShape ? refShape.realM * multiplier : 1;

  const pickPuzzle = (nextIdx: number, nextVar?: 'regular' | 'geography') => {
    if (nextVar) setVariant(nextVar);
    setPuzzleIdx(nextIdx);
    setRoundIdx(0);
    setScaleLog(0);
    setSubmittedRounds([]);
  };

  const lockEstimate = () => {
    if (!refShape || !targetShape || currentLocked) return;
    const actualM = Math.max(1e-9, targetShape.realM);
    const ratio = Math.max(estimatedTargetM / actualM, actualM / Math.max(1e-9, estimatedTargetM));
    const logErr = Math.abs(Math.log10(ratio));
    const pts = Math.max(0, Math.min(100, Math.round(100 * Math.exp(-2.1 * logErr))));
    setSubmittedRounds((prev) => [
      ...prev,
      {
        guessM: estimatedTargetM,
        actualM,
        score: pts,
        targetName: targetShape.name,
        fact: targetShape.fact || targetShape.desc || ''
      }
    ]);
  };

  const advanceRound = () => {
    if (!activePuzzle) return;
    if (roundIdx + 1 < activePuzzle.rounds.length) {
      setRoundIdx((r) => r + 1);
      setScaleLog(0);
    }
  };

  if (err) {
    return (
      <div className="p-8 text-center text-rose-400 text-sm">
        Failed to load Size It Up dataset: {err}
      </div>
    );
  }

  if (!bank || !activePuzzle || !refShape || !targetShape) {
    return (
      <div className="flex-1 flex items-center justify-center p-10 text-slate-300 text-sm">
        Loading 450 real Magnitudle Size It Up comparisons...
      </div>
    );
  }

  // Compute proportional pixel display on stage so neither exceeds box
  const displayMultiplier = currentLocked ? currentLocked.actualM / refShape.realM : multiplier;
  const maxRefPx = 150;
  const refBox = getBoxAspect(refShape);
  const tgtBox = getBoxAspect(targetShape);
  const refMajor = refShape.horiz ? refBox.w : refBox.h;
  const tgtMajor = targetShape.horiz ? tgtBox.w : tgtBox.h;

  // Normalize major axes proportionally, auto-fitting stage cleanly
  const rawTgtMajorPx = maxRefPx * displayMultiplier;
  const stageScale = Math.min(1, 210 / Math.max(maxRefPx, rawTgtMajorPx));
  const refPxScale = (maxRefPx * stageScale) / refMajor;
  const tgtPxScale = (rawTgtMajorPx * stageScale) / tgtMajor;

  const refDrawW = Math.max(12, Math.round(refBox.w * refPxScale));
  const refDrawH = Math.max(12, Math.round(refBox.h * refPxScale));
  const tgtDrawW = Math.max(10, Math.round(tgtBox.w * tgtPxScale));
  const tgtDrawH = Math.max(10, Math.round(tgtBox.h * tgtPxScale));

  const totalScore = submittedRounds.reduce((a, b) => a + b.score, 0);

  return (
    <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
      <div className="max-w-4xl mx-auto flex flex-col gap-4">
        {/* Top Bar */}
        <div
          className="rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3"
          style={{ backgroundColor: t.cardBg, borderColor: t.border }}
        >
          <div className="flex items-center gap-2">
            {(['regular', 'geography'] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => pickPuzzle(0, v)}
                className="px-3 py-1.5 rounded-xl text-xs font-bold border capitalize cursor-pointer"
                style={{
                  backgroundColor: variant === v ? t.accent : t.headerBg,
                  borderColor: variant === v ? t.accent : t.border,
                  color: variant === v ? t.accentText : '#cbd5e1'
                }}
              >
                {v === 'regular' ? 'Everything Pack' : 'Geography Pack'}
              </button>
            ))}
            <span className="text-xs text-slate-400 font-semibold px-2">
              Puzzle {activePuzzle.date} · Round {roundIdx + 1}/{activePuzzle.rounds.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowRuler((r) => !r)}
              className="px-2.5 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 flex items-center gap-1 cursor-pointer"
              style={{ borderColor: t.border }}
            >
              <Ruler className="w-3.5 h-3.5" />
              <span>{showRuler ? 'Hide Ruler' : 'Show Ruler'}</span>
            </button>
            <button
              type="button"
              onClick={() => pickPuzzle(Math.floor(Math.random() * filteredPuzzles.length))}
              className="px-3 py-1.5 rounded-xl border text-xs font-bold text-white hover:bg-white/10 flex items-center gap-1.5 cursor-pointer"
              style={{ borderColor: t.border }}
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>New Puzzle</span>
            </button>
            <div className="px-3 py-1.5 rounded-xl text-xs font-black bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 tabular-nums">
              {totalScore} / 500 pts
            </div>
          </div>
        </div>

        {/* Finish Summary */}
        {isFinished && currentLocked && roundIdx === activePuzzle.rounds.length - 1 ? (
          <div
            className="rounded-2xl border p-6 flex flex-col gap-4"
            style={{ backgroundColor: t.cardBg, borderColor: t.border }}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                  Size It Up Complete
                </div>
                <h2 className="text-2xl font-black text-white mt-0.5">
                  Final Score: {totalScore} / 500
                </h2>
              </div>
              <button
                type="button"
                onClick={() => pickPuzzle((puzzleIdx + 1) % filteredPuzzles.length)}
                className="px-4 py-2.5 rounded-xl text-xs font-black cursor-pointer"
                style={{ backgroundColor: t.accent, color: t.accentText }}
              >
                Play Next Puzzle
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
              {submittedRounds.map((rd, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border p-3 flex flex-col gap-1"
                  style={{ backgroundColor: t.headerBg, borderColor: t.border }}
                >
                  <div className="text-[11px] font-bold text-slate-400">Round {idx + 1}</div>
                  <div className="text-sm font-extrabold text-white truncate">{rd.targetName}</div>
                  <div className="text-xs text-sky-300 font-mono">
                    Actual: {formatLengthMeters(rd.actualM)}
                  </div>
                  <div className="text-xs font-black text-emerald-400">{rd.score} / 100</div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Interactive Blueprint Stage */}
        <div
          className="rounded-2xl border p-5 flex flex-col gap-5 relative overflow-hidden"
          style={{ backgroundColor: '#040a17', borderColor: t.border }}
        >
          {showRuler && (
            <div
              className="absolute inset-0 pointer-events-none opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(56,189,248,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.22) 1px, transparent 1px)',
                backgroundSize: '28px 28px'
              }}
            />
          )}

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-sky-400">
                Round {roundIdx + 1} of {activePuzzle.rounds.length}
              </div>
              <h2 className="text-xl font-black text-white">
                Resize <span style={{ color: targetShape.pathColor || '#38bdf8' }}>{targetShape.name}</span> beside{' '}
                <span className="text-slate-300">{refShape.name}</span>
              </h2>
              {targetShape.desc && (
                <p className="text-xs text-slate-400 mt-0.5">{targetShape.desc}</p>
              )}
            </div>
            <div className="text-right shrink-0">
              <div className="text-[11px] uppercase tracking-wider text-slate-400">Reference Size</div>
              <div className="text-sm font-black text-white font-mono">
                {formatLengthMeters(refShape.realM)}
              </div>
            </div>
          </div>

          {/* Silhouette Comparison Floor */}
          <div className="relative z-10 min-h-[260px] flex items-end justify-center gap-6 sm:gap-14 px-4 pt-6 pb-4 border-b border-sky-400/20">
            {/* Reference Object */}
            <div className="flex flex-col items-center gap-2 shrink-0">
              <svg
                width={refDrawW}
                height={refDrawH}
                viewBox={`${refShape.pathOffX || 0} ${refShape.pathOffY || 0} ${refBox.w} ${refBox.h}`}
                className="overflow-visible drop-shadow-[0_6px_18px_rgba(0,0,0,0.65)]"
              >
                <path
                  d={refShape.pathData}
                  fill={refShape.pathColor || '#94a3b8'}
                  fillOpacity={0.92}
                  stroke="#ffffff33"
                  strokeWidth={Math.max(refBox.w, refBox.h) * 0.006}
                />
              </svg>
              <div className="text-center">
                <div className="text-xs font-extrabold text-slate-200">{refShape.name}</div>
                <div className="text-[11px] font-mono text-slate-400">
                  {formatLengthMeters(refShape.realM)}
                </div>
              </div>
            </div>

            {/* Target Object (Player Resizable!) */}
            <div className="flex flex-col items-center gap-2 shrink-0">
              <svg
                width={tgtDrawW}
                height={tgtDrawH}
                viewBox={`${targetShape.pathOffX || 0} ${targetShape.pathOffY || 0} ${tgtBox.w} ${tgtBox.h}`}
                className="overflow-visible drop-shadow-[0_6px_22px_rgba(56,189,248,0.28)] transition-all duration-75"
              >
                <path
                  d={targetShape.pathData}
                  fill={targetShape.pathColor || '#38bdf8'}
                  fillOpacity={0.95}
                  stroke="#ffffff55"
                  strokeWidth={Math.max(tgtBox.w, tgtBox.h) * 0.006}
                />
              </svg>
              <div className="text-center">
                <div className="text-xs font-extrabold text-white">{targetShape.name}</div>
                <div className="text-[11px] font-mono text-sky-300">
                  {currentLocked
                    ? `Actual: ${formatLengthMeters(currentLocked.actualM)}`
                    : `Est: ${formatLengthMeters(estimatedTargetM)}`}
                </div>
              </div>
            </div>
          </div>

          {/* Controls or Result */}
          {!currentLocked ? (
            <div className="relative z-10 flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs text-slate-300 font-semibold">
                <span>Smaller (0.04×)</span>
                <span className="font-mono text-sky-300 font-bold">
                  {multiplier.toFixed(2)}× of {refShape.name} ({formatLengthMeters(estimatedTargetM)})
                </span>
                <span>Larger (25×)</span>
              </div>
              <input
                type="range"
                min={-1.4}
                max={1.4}
                step={0.01}
                value={scaleLog}
                onChange={(e) => setScaleLog(Number(e.target.value))}
                className="w-full accent-sky-400 cursor-pointer h-2.5"
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={lockEstimate}
                  className="px-5 py-2.5 rounded-xl text-sm font-black cursor-pointer shadow-lg hover:brightness-110"
                  style={{ backgroundColor: t.accent, color: t.accentText }}
                >
                  Lock In Size
                </button>
              </div>
            </div>
          ) : (
            <div className="relative z-10 rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/75 border-slate-700/70">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-black text-emerald-400 tabular-nums">
                    +{currentLocked.score} / 100 pts
                  </span>
                  <span className="text-xs text-slate-400">
                    Your guess: {formatLengthMeters(currentLocked.guessM)} · True:{' '}
                    <strong className="text-white">{formatLengthMeters(currentLocked.actualM)}</strong>
                  </span>
                </div>
                {currentLocked.fact && <p className="text-xs text-slate-300">{currentLocked.fact}</p>}
              </div>
              {roundIdx + 1 < activePuzzle.rounds.length && (
                <button
                  type="button"
                  onClick={advanceRound}
                  className="px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 shrink-0 cursor-pointer"
                  style={{ backgroundColor: t.accent, color: t.accentText }}
                >
                  <span>Next Comparison</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ==========================================================================
   2. FERMI.GG ENGINE (638 Real Fermi Questions + 143 Daily Schedules)
   ========================================================================== */
interface FermiQuestion {
  id: string;
  prompt: string;
  unit: string;
  answer: number;
  math: [string, string][];
  napkin?: string;
  source?: string;
  topics?: string[];
}

interface FermiBank {
  questions: FermiQuestion[];
  schedule: Record<string, { dateStr: string; questions: string[] }>;
}

function scoreFermiEstimate(guess: number, answer: number): { score: number; mult: string; dir: string } {
  const safeGuess = Math.max(1e-9, Math.abs(guess));
  const safeAns = Math.max(1e-9, Math.abs(answer));
  const ratio = safeGuess >= safeAns ? safeGuess / safeAns : safeAns / safeGuess;
  let pts = 0;
  if (ratio <= 1.2) pts = 5;
  else if (ratio <= 1.5) pts = 4;
  else if (ratio <= 2) pts = 3;
  else if (ratio <= 5) pts = 2;
  else if (ratio <= 10) pts = 1;
  const dir = ratio <= 1.05 ? 'Spot On' : safeGuess > safeAns ? 'Too High' : 'Too Low';
  return { score: pts, mult: ratio.toFixed(2), dir };
}

export const FermiEngine: React.FC<EngineProps> = ({ activeTheme }) => {
  const t = getThemeTokens(activeTheme);
  const [bank, setBank] = useState<FermiBank | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [setQuestions, setSetQuestions] = useState<FermiQuestion[]>([]);
  const [puzzleLabel, setPuzzleLabel] = useState("Today's Daily 3");
  const [qIdx, setQIdx] = useState(0);
  const [guessText, setGuessText] = useState('');
  const [results, setResults] = useState<
    Array<{ guess: number; score: number; mult: string; dir: string }>
  >([]);
  const [showCalc, setShowCalc] = useState(false);
  const [calcExpr, setCalcExpr] = useState('');
  const [calcOut, setCalcOut] = useState<string>('');

  useEffect(() => {
    let alive = true;
    loadStaticBank<FermiBank>('webgames/fermi-bank.json')
      .then((data) => {
        if (!alive) return;
        setBank(data);
        const schedKeys = Object.keys(data.schedule || {});
        if (schedKeys.length > 0) {
          const dayKey = schedKeys[dailySeedIndex(schedKeys.length, 42)];
          const entry = data.schedule[dayKey];
          const map = new Map(data.questions.map((q) => [q.id, q]));
          const qs = (entry?.questions || []).map((id) => map.get(id)).filter(Boolean) as FermiQuestion[];
          if (qs.length > 0) {
            setSetQuestions(qs);
            setPuzzleLabel(entry.dateStr || `Daily Archive (${dayKey})`);
            return;
          }
        }
        setSetQuestions(data.questions.slice(0, 3));
      })
      .catch((e) => {
        if (alive) setErr(String(e));
      });
    return () => {
      alive = false;
    };
  }, []);

  const loadRandomTrio = () => {
    if (!bank) return;
    const pool = [...bank.questions];
    const picked: FermiQuestion[] = [];
    while (picked.length < 3 && pool.length > 0) {
      const idx = Math.floor(Math.random() * pool.length);
      picked.push(pool.splice(idx, 1)[0]);
    }
    setSetQuestions(picked);
    setPuzzleLabel(`Random 3-Question Set (${bank.questions.length} Real Questions Pool)`);
    setQIdx(0);
    setGuessText('');
    setResults([]);
  };

  const evalCalc = () => {
    try {
      const sanitized = calcExpr.replace(/[^0-9+\-*/().^eE\s]/g, '').replace(/\^/g, '**');
      if (!sanitized.trim()) return;
      const val = Function(`"use strict"; return (${sanitized})`)();
      if (typeof val === 'number' && Number.isFinite(val)) {
        setCalcOut(formatNumberCompact(val));
      } else {
        setCalcOut('Invalid');
      }
    } catch {
      setCalcOut('Invalid');
    }
  };

  if (err) return <div className="p-8 text-center text-rose-400 text-sm">{err}</div>;
  if (!bank || setQuestions.length === 0) {
    return <div className="p-8 text-center text-slate-300 text-sm">Loading 638 real Fermi.gg puzzles...</div>;
  }

  const q = setQuestions[qIdx];
  const currentResult = results[qIdx];
  const totalScore = results.reduce((s, r) => s + r.score, 0);

  const handleLock = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentResult) return;
    const num = parseFlexibleNumber(guessText);
    if (num === null || num <= 0) return;
    const sc = scoreFermiEstimate(num, q.answer);
    setResults((prev) => [...prev, { guess: num, ...sc }]);
  };

  return (
    <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
      <div className="max-w-3xl mx-auto flex flex-col gap-4">
        <div
          className="rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3"
          style={{ backgroundColor: t.cardBg, borderColor: t.border }}
        >
          <div>
            <div className="text-xs font-extrabold uppercase tracking-widest text-violet-400">
              Fermi.gg · {puzzleLabel}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              Question {qIdx + 1} of {setQuestions.length} · Order-of-magnitude napkin estimation
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowCalc((c) => !c)}
              className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 flex items-center gap-1.5 cursor-pointer"
              style={{ borderColor: t.border }}
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Calculator</span>
            </button>
            <button
              type="button"
              onClick={loadRandomTrio}
              className="px-3 py-1.5 rounded-xl border text-xs font-bold text-white hover:bg-white/10 flex items-center gap-1.5 cursor-pointer"
              style={{ borderColor: t.border }}
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>New Random 3</span>
            </button>
            <div className="px-3 py-1.5 rounded-xl text-xs font-black bg-violet-500/15 text-violet-300 border border-violet-500/30">
              {totalScore} / {setQuestions.length * 5}
            </div>
          </div>
        </div>

        {showCalc && (
          <div
            className="rounded-2xl border p-4 flex flex-col gap-2"
            style={{ backgroundColor: t.headerBg, borderColor: t.border }}
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={calcExpr}
                onChange={(e) => setCalcExpr(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && evalCalc()}
                placeholder="Napkin math (e.g. 330e6 * 0.4 * 365)"
                className="flex-1 bg-slate-900/90 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white font-mono focus:outline-none"
              />
              <button
                type="button"
                onClick={evalCalc}
                className="px-3 py-2 rounded-xl text-xs font-bold bg-violet-600 text-white cursor-pointer"
              >
                =
              </button>
              {calcOut && calcOut !== 'Invalid' && (
                <button
                  type="button"
                  onClick={() => setGuessText(calcOut)}
                  className="px-3 py-2 rounded-xl text-xs font-bold bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 cursor-pointer"
                >
                  Use {calcOut}
                </button>
              )}
            </div>
            {calcOut && <div className="text-xs font-mono text-violet-300">Result: {calcOut}</div>}
          </div>
        )}

        <div
          className="rounded-2xl border p-6 flex flex-col gap-5"
          style={{ backgroundColor: t.cardBg, borderColor: t.border }}
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>Q{qIdx + 1} / {setQuestions.length}</span>
            {q.unit && <span className="uppercase tracking-wider text-violet-300">Unit: {q.unit}</span>}
          </div>

          <h2 className="text-xl md:text-2xl font-black text-white leading-snug">{q.prompt}</h2>

          {!currentResult ? (
            <form onSubmit={handleLock} className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={guessText}
                onChange={(e) => setGuessText(e.target.value)}
                placeholder={`Enter estimate in ${q.unit || 'units'} (e.g. 45000, 1.2M, 3B)...`}
                className="flex-1 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-base text-white font-mono focus:outline-none focus:border-violet-400"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl text-sm font-black cursor-pointer shrink-0"
                style={{ backgroundColor: t.accent, color: t.accentText }}
              >
                Lock It In
              </button>
            </form>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl border border-slate-700/70 bg-slate-900/80 p-3.5">
                  <div className="text-[11px] uppercase text-slate-400">Your Guess</div>
                  <div className="text-lg font-black text-white font-mono">
                    {formatNumberCompact(currentResult.guess)}
                  </div>
                </div>
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5">
                  <div className="text-[11px] uppercase text-emerald-300">Real Answer</div>
                  <div className="text-lg font-black text-emerald-300 font-mono">
                    {formatNumberCompact(q.answer)} {q.unit}
                  </div>
                </div>
                <div className="rounded-xl border border-violet-500/40 bg-violet-500/10 p-3.5">
                  <div className="text-[11px] uppercase text-violet-300">Calibration Score</div>
                  <div className="text-lg font-black text-white">
                    {currentResult.score}/5 · {currentResult.mult}× {currentResult.dir}
                  </div>
                </div>
              </div>

              {q.napkin && <p className="text-sm text-slate-200 leading-relaxed">{q.napkin}</p>}

              {q.math && q.math.length > 0 && (
                <div className="rounded-xl border border-slate-700/60 bg-slate-900/60 p-4">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2">
                    Napkin Math Breakdown
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {q.math.map(([label, step], i) => (
                      <div key={i} className="flex items-center justify-between text-xs border-b border-slate-800 pb-1 last:border-0">
                        <span className="text-slate-300">{label}</span>
                        <span className="font-mono font-bold text-violet-300">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {q.source && <div className="text-xs text-slate-400">Source: {q.source}</div>}

              <div className="flex justify-end gap-2">
                {qIdx + 1 < setQuestions.length ? (
                  <button
                    type="button"
                    onClick={() => {
                      setQIdx((i) => i + 1);
                      setGuessText('');
                    }}
                    className="px-5 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer"
                    style={{ backgroundColor: t.accent, color: t.accentText }}
                  >
                    <span>Next Question</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={loadRandomTrio}
                    className="px-5 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer"
                    style={{ backgroundColor: t.accent, color: t.accentText }}
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>Play Another 3 Questions</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ==========================================================================
   3. MAGNITUDLE HUB ENGINE (Measurement / Speed / Weight / Duration)
   ========================================================================== */
interface MagnitudleItem {
  prompt: string;
  category: string;
  unit: string;
  answer: number;
  hint: string;
}

const MAGNITUDLE_ITEMS: MagnitudleItem[] = [
  { prompt: 'Cruise speed of a Boeing 747-400', category: 'Speed', unit: 'km/h', answer: 917, hint: 'Subsonic jetliner cruising around Mach 0.85' },
  { prompt: 'Weight of an adult African Bush Elephant (male)', category: 'Weight', unit: 'kg', answer: 6000, hint: 'Largest living terrestrial mammal' },
  { prompt: 'Distance from New York City to London (great circle)', category: 'Distance', unit: 'km', answer: 5570, hint: 'Transatlantic flight spans ~7 hours' },
  { prompt: 'Depth of the Challenger Deep in the Mariana Trench', category: 'Depth', unit: 'meters', answer: 10935, hint: 'Deeper than Mount Everest is tall' },
  { prompt: 'Surface temperature of the Sun (photosphere)', category: 'Temp', unit: '°C', answer: 5500, hint: 'About 5,778 Kelvin' },
  { prompt: 'Total runtime of all 3 extended Lord of the Rings films', category: 'Duration', unit: 'minutes', answer: 682, hint: 'Over 11 hours total' },
  { prompt: 'Top dive speed of a Peregrine Falcon', category: 'Speed', unit: 'km/h', answer: 389, hint: 'Fastest animal on Earth in a hunting stoop' },
  { prompt: 'Mass of one International Space Station', category: 'Weight', unit: 'kg', answer: 420000, hint: 'Roughly 420 metric tons in orbit' },
  { prompt: 'Height of the Burj Khalifa spire tip', category: 'Height', unit: 'meters', answer: 828, hint: 'Tallest structure on Earth since 2009' },
  { prompt: 'Average distance from Earth to the Moon', category: 'Distance', unit: 'km', answer: 384400, hint: 'Takes light ~1.28 seconds to cross' },
  { prompt: 'Total length of the Great Wall of China (all branches)', category: 'Distance', unit: 'km', answer: 21196, hint: 'Includes Ming & pre-Ming wall surveys' },
  { prompt: 'Weight of a Blue Whale heart alone', category: 'Weight', unit: 'kg', answer: 180, hint: 'About the size of a small golf cart' },
  { prompt: 'Age of the Universe according to Planck satellite data', category: 'Time', unit: 'billion years', answer: 13.8, hint: 'Just under 14 billion years' },
  { prompt: 'Escape velocity from Earth’s surface', category: 'Speed', unit: 'km/h', answer: 40270, hint: 'About 11.186 km per second' },
  { prompt: 'Volume of Lake Superior', category: 'Volume', unit: 'km³', answer: 12100, hint: 'Holds ~10% of Earth’s surface fresh water' }
];

export const MagnitudleSuiteEngine: React.FC<EngineProps> = ({ activeTheme }) => {
  const t = getThemeTokens(activeTheme);
  const [roundIdx, setRoundIdx] = useState(() => dailySeedIndex(MAGNITUDLE_ITEMS.length, 7));
  const [guesses, setGuesses] = useState<Array<{ val: number; dir: string; pctOff: number }>>([]);
  const [input, setInput] = useState('');
  const [won, setWon] = useState(false);

  const item = MAGNITUDLE_ITEMS[roundIdx % MAGNITUDLE_ITEMS.length];

  const submitGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (won || guesses.length >= 6) return;
    const val = parseFlexibleNumber(input);
    if (val === null) return;
    const pctOff = Math.abs(val - item.answer) / Math.max(1e-9, Math.abs(item.answer));
    const dir = pctOff <= 0.05 ? 'Exact' : val > item.answer ? 'Lower' : 'Higher';
    setGuesses((prev) => [...prev, { val, dir, pctOff }]);
    if (pctOff <= 0.05) setWon(true);
    setInput('');
  };

  const nextPuzzle = () => {
    setRoundIdx((i) => (i + 1) % MAGNITUDLE_ITEMS.length);
    setGuesses([]);
    setWon(false);
    setInput('');
  };

  return (
    <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
      <div className="max-w-2xl mx-auto flex flex-col gap-4">
        <div className="rounded-2xl border p-6 flex flex-col gap-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-400">
              Magnitudle · {item.category}
            </span>
            <button
              type="button"
              onClick={nextPuzzle}
              className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 cursor-pointer flex items-center gap-1.5"
              style={{ borderColor: t.border }}
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Next Challenge</span>
            </button>
          </div>
          <h2 className="text-2xl font-black text-white">{item.prompt}</h2>
          <div className="text-xs text-slate-400">Hint: {item.hint} · Target within ±5% wins!</div>

          <form onSubmit={submitGuess} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={won || guesses.length >= 6}
              placeholder={`Enter guess in ${item.unit}...`}
              className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-white font-mono focus:outline-none"
            />
            <button
              type="submit"
              disabled={won || guesses.length >= 6}
              className="px-5 py-2.5 rounded-xl text-xs font-black cursor-pointer disabled:opacity-50"
              style={{ backgroundColor: t.accent, color: t.accentText }}
            >
              Guess ({guesses.length}/6)
            </button>
          </form>

          <div className="flex flex-col gap-2">
            {guesses.map((g, i) => {
              const badgeColor =
                g.pctOff <= 0.05
                  ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                  : g.pctOff <= 0.2
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                  : 'bg-slate-800 border-slate-700 text-slate-200';
              return (
                <div key={i} className={`rounded-xl border px-4 py-2.5 flex items-center justify-between text-sm ${badgeColor}`}>
                  <span className="font-mono font-bold">
                    {formatNumberCompact(g.val)} {item.unit}
                  </span>
                  <span className="font-extrabold flex items-center gap-1.5 text-xs">
                    {g.dir === 'Exact' ? (
                      <>
                        <Check className="w-4 h-4" /> Spot On!
                      </>
                    ) : g.dir === 'Higher' ? (
                      <>
                        <ArrowUp className="w-4 h-4" /> Go Higher
                      </>
                    ) : (
                      <>
                        <ArrowDown className="w-4 h-4" /> Go Lower
                      </>
                    )}
                  </span>
                </div>
              );
            })}
          </div>

          {(won || guesses.length >= 6) && (
            <div className="rounded-xl border border-cyan-500/40 bg-cyan-500/10 p-4 flex items-center justify-between">
              <div className="text-sm text-white">
                {won ? 'Locked in!' : 'Out of guesses!'} Exact value:{' '}
                <strong className="text-cyan-300 font-mono">
                  {formatNumberCompact(item.answer)} {item.unit}
                </strong>
              </div>
              <button
                type="button"
                onClick={nextPuzzle}
                className="px-4 py-2 rounded-xl text-xs font-black cursor-pointer"
                style={{ backgroundColor: t.accent, color: t.accentText }}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ==========================================================================
   4. HIGHER LOWER & MORE OR LESS ENGINE
   ========================================================================== */
interface HLItem {
  label: string;
  sub: string;
  value: number;
  unit: string;
}

const SEARCH_VOLUME_DATA: HLItem[] = [
  { label: 'YouTube', sub: 'Video Platform', value: 185000000, unit: 'monthly searches' },
  { label: 'Weather', sub: 'Daily Forecast', value: 151000000, unit: 'monthly searches' },
  { label: 'Minecraft', sub: 'Sandbox Game', value: 45500000, unit: 'monthly searches' },
  { label: 'Amazon', sub: 'E-Commerce', value: 166000000, unit: 'monthly searches' },
  { label: 'Taylor Swift', sub: 'Music Artist', value: 30400000, unit: 'monthly searches' },
  { label: 'Roblox', sub: 'Gaming Platform', value: 55600000, unit: 'monthly searches' },
  { label: 'ChatGPT', sub: 'AI Tool', value: 92400000, unit: 'monthly searches' },
  { label: 'Fortnite', sub: 'Battle Royale', value: 24900000, unit: 'monthly searches' },
  { label: 'Netflix', sub: 'Streaming', value: 83100000, unit: 'monthly searches' },
  { label: 'Premier League', sub: 'Football League', value: 37200000, unit: 'monthly searches' },
  { label: 'Spotify', sub: 'Music Streaming', value: 68000000, unit: 'monthly searches' },
  { label: 'Lionel Messi', sub: 'Footballer', value: 20400000, unit: 'monthly searches' },
  { label: 'Wikipedia', sub: 'Encyclopedia', value: 61200000, unit: 'monthly searches' },
  { label: 'Pokemon', sub: 'Franchise', value: 16500000, unit: 'monthly searches' },
  { label: 'NBA', sub: 'Basketball League', value: 49500000, unit: 'monthly searches' },
  { label: 'Pizza', sub: 'Food', value: 13600000, unit: 'monthly searches' },
  { label: 'Instagram', sub: 'Social Media', value: 124000000, unit: 'monthly searches' },
  { label: 'Grand Theft Auto VI', sub: 'Video Game', value: 11100000, unit: 'monthly searches' },
  { label: 'NASA', sub: 'Space Agency', value: 9140000, unit: 'monthly searches' },
  { label: 'chess.com', sub: 'Online Chess', value: 27400000, unit: 'monthly searches' }
];

const MORE_OR_LESS_MODES: Record<string, HLItem[]> = {
  Populations: [
    { label: 'India', sub: 'South Asia', value: 1441000000, unit: 'people' },
    { label: 'China', sub: 'East Asia', value: 1425000000, unit: 'people' },
    { label: 'United States', sub: 'North America', value: 341000000, unit: 'people' },
    { label: 'Indonesia', sub: 'Southeast Asia', value: 279000000, unit: 'people' },
    { label: 'Brazil', sub: 'South America', value: 217000000, unit: 'people' },
    { label: 'Japan', sub: 'East Asia', value: 123000000, unit: 'people' },
    { label: 'Germany', sub: 'Europe', value: 84000000, unit: 'people' },
    { label: 'United Kingdom', sub: 'Europe', value: 68000000, unit: 'people' },
    { label: 'South Korea', sub: 'East Asia', value: 51700000, unit: 'people' },
    { label: 'Canada', sub: 'North America', value: 41000000, unit: 'people' },
    { label: 'Australia', sub: 'Oceania', value: 27000000, unit: 'people' },
    { label: 'Nigeria', sub: 'West Africa', value: 229000000, unit: 'people' }
  ],
  'Box Office': [
    { label: 'Avatar (2009)', sub: 'Sci-Fi', value: 2923706026, unit: 'USD gross' },
    { label: 'Avengers: Endgame', sub: 'Action', value: 2799439100, unit: 'USD gross' },
    { label: 'Titanic (1997)', sub: 'Drama', value: 2264743305, unit: 'USD gross' },
    { label: 'Inside Out 2', sub: 'Animation', value: 1698765616, unit: 'USD gross' },
    { label: 'Top Gun: Maverick', sub: 'Action', value: 1495696292, unit: 'USD gross' },
    { label: 'Barbie (2023)', sub: 'Comedy', value: 1445638421, unit: 'USD gross' },
    { label: 'Super Mario Bros. Movie', sub: 'Animation', value: 1361976691, unit: 'USD gross' },
    { label: 'Spider-Man: No Way Home', sub: 'Action', value: 1921847111, unit: 'USD gross' },
    { label: 'Jurassic World', sub: 'Sci-Fi', value: 1671537444, unit: 'USD gross' },
    { label: 'The Dark Knight', sub: 'Action', value: 1008486720, unit: 'USD gross' }
  ],
  Heights: [
    { label: 'Mount Everest', sub: 'Himalayas', value: 8849, unit: 'meters' },
    { label: 'Burj Khalifa', sub: 'Dubai', value: 828, unit: 'meters' },
    { label: 'Eiffel Tower', sub: 'Paris', value: 330, unit: 'meters' },
    { label: 'Empire State Building', sub: 'New York', value: 443, unit: 'meters' },
    { label: 'Statue of Liberty', sub: 'Including pedestal', value: 93, unit: 'meters' },
    { label: 'K2', sub: 'Karakoram', value: 8611, unit: 'meters' },
    { label: 'CN Tower', sub: 'Toronto', value: 553, unit: 'meters' },
    { label: 'Golden Gate Bridge Tower', sub: 'San Francisco', value: 227, unit: 'meters' },
    { label: 'Great Pyramid of Giza', sub: 'Original height', value: 146, unit: 'meters' }
  ]
};

export const HigherLowerEngine: React.FC<EngineProps> = ({ gameId, activeTheme }) => {
  const t = getThemeTokens(activeTheme);
  const isMoreOrLess = gameId === 'more-or-less';
  const [mode, setMode] = useState<string>(isMoreOrLess ? 'Populations' : 'Google Searches');
  const pool = isMoreOrLess ? MORE_OR_LESS_MODES[mode] || MORE_OR_LESS_MODES.Populations : SEARCH_VOLUME_DATA;

  const [deck, setDeck] = useState<HLItem[]>(() => [...pool].sort(() => Math.random() - 0.5));
  const [idx, setIdx] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [revealed, setRevealed] = useState<'win' | 'lose' | null>(null);

  const resetDeck = (nextMode: string) => {
    setMode(nextMode);
    const src = isMoreOrLess ? MORE_OR_LESS_MODES[nextMode] || MORE_OR_LESS_MODES.Populations : SEARCH_VOLUME_DATA;
    setDeck([...src].sort(() => Math.random() - 0.5));
    setIdx(0);
    setStreak(0);
    setRevealed(null);
  };

  const left = deck[idx % deck.length];
  const right = deck[(idx + 1) % deck.length];

  const handleChoice = (choice: 'higher' | 'lower') => {
    if (revealed) return;
    const isCorrect =
      (choice === 'higher' && right.value >= left.value) ||
      (choice === 'lower' && right.value <= left.value);
    if (isCorrect) {
      setRevealed('win');
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setBest((b) => Math.max(b, nextStreak));
      setTimeout(() => {
        setIdx((i) => i + 1);
        setRevealed(null);
      }, 950);
    } else {
      setRevealed('lose');
    }
  };

  return (
    <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
      <div className="max-w-4xl mx-auto flex flex-col gap-4">
        <div
          className="rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3"
          style={{ backgroundColor: t.cardBg, borderColor: t.border }}
        >
          <div className="flex items-center gap-2 flex-wrap">
            {isMoreOrLess ? (
              Object.keys(MORE_OR_LESS_MODES).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => resetDeck(m)}
                  className="px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer"
                  style={{
                    backgroundColor: mode === m ? t.accent : t.headerBg,
                    borderColor: mode === m ? t.accent : t.border,
                    color: mode === m ? t.accentText : '#cbd5e1'
                  }}
                >
                  {m}
                </button>
              ))
            ) : (
              <span className="text-sm font-black text-white">Monthly Google Search Duels</span>
            )}
          </div>
          <div className="flex items-center gap-3 text-xs font-black">
            <span className="px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Streak: {streak}
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 border border-slate-700">
              Best: {best}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            className="rounded-2xl border p-8 flex flex-col items-center justify-center text-center gap-2 min-h-[260px]"
            style={{ backgroundColor: t.cardBg, borderColor: t.border }}
          >
            <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">{left.sub}</span>
            <h2 className="text-2xl md:text-3xl font-black text-white">{left.label}</h2>
            <div className="text-xs text-slate-400 mt-2">has</div>
            <div className="text-3xl font-black text-emerald-400 font-mono">
              {formatNumberCompact(left.value)}
            </div>
            <div className="text-xs text-slate-400">{left.unit}</div>
          </div>

          <div
            className="rounded-2xl border p-8 flex flex-col items-center justify-center text-center gap-3 min-h-[260px]"
            style={{
              backgroundColor:
                revealed === 'win' ? '#052e1c' : revealed === 'lose' ? '#2c0b16' : t.cardBg,
              borderColor: revealed === 'win' ? '#10b981' : revealed === 'lose' ? '#f43f5e' : t.border
            }}
          >
            <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">{right.sub}</span>
            <h2 className="text-2xl md:text-3xl font-black text-white">{right.label}</h2>

            {revealed ? (
              <>
                <div className="text-3xl font-black font-mono text-white">
                  {formatNumberCompact(right.value)}
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  {revealed === 'win' ? 'Correct! Next up...' : `Game Over! Streak: ${streak}`}
                </div>
                {revealed === 'lose' && (
                  <button
                    type="button"
                    onClick={() => resetDeck(mode)}
                    className="mt-2 px-5 py-2.5 rounded-xl text-xs font-black cursor-pointer"
                    style={{ backgroundColor: t.accent, color: t.accentText }}
                  >
                    Play Again
                  </button>
                )}
              </>
            ) : (
              <div className="flex flex-col sm:flex-row gap-2.5 mt-2 w-full max-w-xs">
                <button
                  type="button"
                  onClick={() => handleChoice('higher')}
                  className="flex-1 py-3 px-4 rounded-xl bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 font-black text-sm hover:bg-emerald-500/30 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4" />
                  <span>Higher</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleChoice('lower')}
                  className="flex-1 py-3 px-4 rounded-xl bg-rose-500/20 border border-rose-500/50 text-rose-300 font-black text-sm hover:bg-rose-500/30 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ArrowDown className="w-4 h-4" />
                  <span>Lower</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ==========================================================================
   5. COSTCODLE (3,399 Real Bulk Items) & HOUSLE ENGINE
   ========================================================================== */
interface CostcoItem {
  id: string;
  name: string;
  price: number;
  priceStr: string;
  image?: string;
}

interface HouseListing {
  city: string;
  style: string;
  beds: number;
  baths: number;
  sqft: number;
  year: number;
  highlights: string[];
  price: number;
}

const HOUSLE_LISTINGS: HouseListing[] = [
  { city: 'Austin, TX (Zilker)', style: 'Modern Craftsman', beds: 4, baths: 3, sqft: 2650, year: 2019, highlights: ['Pool & covered patio', 'White oak floors', 'Walk to Barton Springs'], price: 1295000 },
  { city: 'Columbus, OH (German Village)', style: 'Brick Victorian', beds: 3, baths: 2.5, sqft: 2100, year: 1898, highlights: ['Exposed brick walls', 'Slate roof', 'Carriage house garage'], price: 685000 },
  { city: 'Seattle, WA (Ballard)', style: 'Pacific Contemporary', beds: 3, baths: 2.5, sqft: 1980, year: 2021, highlights: ['Rooftop deck', 'Olympic Mountain views', 'Heat pump HVAC'], price: 965000 },
  { city: 'Boise, ID (North End)', style: 'Bungalow', beds: 3, baths: 2, sqft: 1750, year: 1934, highlights: ['Mature tree-lined street', 'Finished basement', 'Detached studio'], price: 590000 },
  { city: 'Denver, CO (Wash Park)', style: 'Tudor Revival', beds: 4, baths: 3.5, sqft: 3120, year: 2017, highlights: ['Chef kitchen island', 'Mountain sunset deck', 'Finished rec room'], price: 1480000 },
  { city: 'Charlotte, NC (Dilworth)', style: 'Colonial Porch', beds: 4, baths: 3, sqft: 2800, year: 2014, highlights: ['Wraparound front porch', 'Fenced yard', 'Bonus loft'], price: 890000 },
  { city: 'Minneapolis, MN (Linden Hills)', style: 'Prairie Four-Square', beds: 4, baths: 2.5, sqft: 2420, year: 1922, highlights: ['Wood-burning fireplace', 'Sunroom', '2 blocks from Lake Harriet'], price: 725000 },
  { city: 'Phoenix, AZ (Arcadia)', style: 'Mid-Century Ranch', beds: 4, baths: 3, sqft: 2580, year: 1966, highlights: ['Camelback Mountain view', 'Saltwater pool', 'Citrus orchard yard'], price: 1150000 },
  { city: 'Buffalo, NY (Elmwood Village)', style: 'Classic Colonial', beds: 4, baths: 2, sqft: 2240, year: 1918, highlights: ['Original chestnut trim', '2-car garage', 'Updated quartz kitchen'], price: 379000 },
  { city: 'San Diego, CA (North Park)', style: 'Spanish Revival', beds: 3, baths: 2, sqft: 1620, year: 1929, highlights: ['Terracotta courtyard', 'ADU studio potential', 'Walkable cafes'], price: 1120000 },
  { city: 'Pittsburgh, PA (Squirrel Hill)', style: 'Stone Brick Colonial', beds: 4, baths: 2.5, sqft: 2350, year: 1938, highlights: ['Hardwood throughout', 'Private tiered garden', 'Near Frick Park'], price: 545000 },
  { city: 'Miami, FL (Coral Gables)', style: 'Mediterranean Villa', beds: 4, baths: 3.5, sqft: 2950, year: 2016, highlights: ['Impact glass windows', 'Plunge pool', 'Summer outdoor kitchen'], price: 1690000 }
];

export const PriceGuessEngine: React.FC<EngineProps> = ({ gameId, activeTheme }) => {
  const t = getThemeTokens(activeTheme);
  const isCostco = gameId === 'costcodle';
  const [costcoItems, setCostcoItems] = useState<CostcoItem[]>([]);
  const [idx, setIdx] = useState(0);
  const [guesses, setGuesses] = useState<Array<{ val: number; status: 'win' | 'close' | 'far'; dir: 'up' | 'down' | 'ok' }>>([]);
  const [input, setInput] = useState('');
  const [imgErr, setImgErr] = useState(false);

  useEffect(() => {
    if (!isCostco) {
      setIdx(dailySeedIndex(HOUSLE_LISTINGS.length, 33));
      return;
    }
    let alive = true;
    loadStaticBank<{ items: CostcoItem[] }>('webgames/costcodle-bank.json')
      .then((d) => {
        if (!alive) return;
        setCostcoItems(d.items || []);
        if (d.items?.length) setIdx(dailySeedIndex(d.items.length, 99));
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [isCostco]);

  const currentCostco = costcoItems[idx % Math.max(1, costcoItems.length)];
  const currentHouse = HOUSLE_LISTINGS[idx % HOUSLE_LISTINGS.length];
  const targetPrice = isCostco ? currentCostco?.price || 19.99 : currentHouse.price;

  const won = guesses.some((g) => g.status === 'win');
  const lost = !won && guesses.length >= 6;

  const submitGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (won || lost) return;
    const val = parseFlexibleNumber(input);
    if (!val || val <= 0) return;
    const pct = Math.abs(val - targetPrice) / targetPrice;
    const status = pct <= 0.05 ? 'win' : pct <= 0.2 ? 'close' : 'far';
    const dir = status === 'win' ? 'ok' : val < targetPrice ? 'up' : 'down';
    setGuesses((prev) => [...prev, { val, status, dir }]);
    setInput('');
  };

  const nextItem = () => {
    const len = isCostco ? costcoItems.length : HOUSLE_LISTINGS.length;
    setIdx(Math.floor(Math.random() * Math.max(1, len)));
    setGuesses([]);
    setInput('');
    setImgErr(false);
  };

  if (isCostco && !currentCostco) {
    return <div className="p-8 text-center text-slate-300 text-sm">Loading 3,399 real Costcodle items...</div>;
  }

  return (
    <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
      <div className="max-w-2xl mx-auto flex flex-col gap-4">
        <div className="rounded-2xl border p-6 flex flex-col gap-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-widest" style={{ color: t.accent }}>
              {isCostco ? `Costcodle · ${costcoItems.length.toLocaleString()} Bulk Products` : 'Housle · Real Estate Pricing'}
            </span>
            <button
              type="button"
              onClick={nextItem}
              className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 flex items-center gap-1.5 cursor-pointer"
              style={{ borderColor: t.border }}
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>{isCostco ? 'Next Item' : 'Next House'}</span>
            </button>
          </div>

          {isCostco && currentCostco ? (
            <div className="rounded-2xl border p-5 bg-slate-900/70 border-slate-700/60 flex flex-col sm:flex-row items-center gap-5">
              {currentCostco.image && !imgErr ? (
                <img
                  src={currentCostco.image}
                  alt={currentCostco.name}
                  onError={() => setImgErr(true)}
                  className="w-28 h-28 rounded-xl object-contain bg-white p-2 shrink-0"
                />
              ) : (
                <div className="w-28 h-28 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-center p-2 text-xs font-black text-rose-300 shrink-0">
                  WAREHOUSE CLUB ITEM
                </div>
              )}
              <div>
                <div className="text-xs text-slate-400 font-semibold uppercase">Guess Retail Price (±5% wins)</div>
                <h2 className="text-lg sm:text-xl font-black text-white mt-1">{currentCostco.name}</h2>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border p-5 bg-slate-900/70 border-slate-700/60 flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-black text-white">{currentHouse.city}</h2>
                <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  {currentHouse.style}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="rounded-xl bg-slate-800/80 p-2">
                  <div className="text-sm font-black text-white">{currentHouse.beds}</div>
                  <div className="text-[10px] text-slate-400">BEDS</div>
                </div>
                <div className="rounded-xl bg-slate-800/80 p-2">
                  <div className="text-sm font-black text-white">{currentHouse.baths}</div>
                  <div className="text-[10px] text-slate-400">BATHS</div>
                </div>
                <div className="rounded-xl bg-slate-800/80 p-2">
                  <div className="text-sm font-black text-white">{currentHouse.sqft.toLocaleString()}</div>
                  <div className="text-[10px] text-slate-400">SQ FT</div>
                </div>
                <div className="rounded-xl bg-slate-800/80 p-2">
                  <div className="text-sm font-black text-white">{currentHouse.year}</div>
                  <div className="text-[10px] text-slate-400">BUILT</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {currentHouse.highlights.map((h) => (
                  <span key={h} className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700">
                    {h}
                  </span>
                ))}
              </div>
            </div>
          )}

          <form onSubmit={submitGuess} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={won || lost}
              placeholder={isCostco ? 'Enter price (e.g. 14.99)' : 'Enter asking price (e.g. 850k or 1.2M)'}
              className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-base text-white font-mono focus:outline-none"
            />
            <button
              type="submit"
              disabled={won || lost}
              className="px-5 py-3 rounded-xl text-xs font-black cursor-pointer disabled:opacity-50"
              style={{ backgroundColor: t.accent, color: t.accentText }}
            >
              Guess ({guesses.length}/6)
            </button>
          </form>

          <div className="flex flex-col gap-2">
            {guesses.map((g, i) => (
              <div
                key={i}
                className={`rounded-xl border px-4 py-2.5 flex items-center justify-between text-sm ${
                  g.status === 'win'
                    ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                    : g.status === 'close'
                    ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                    : 'bg-slate-800/80 border-slate-700 text-slate-200'
                }`}
              >
                <span className="font-mono font-bold">
                  ${isCostco ? g.val.toFixed(2) : Math.round(g.val).toLocaleString()}
                </span>
                <span className="text-xs font-extrabold flex items-center gap-1.5">
                  {g.status === 'win' ? (
                    <>
                      <Check className="w-4 h-4" /> Within 5% — Winner!
                    </>
                  ) : g.dir === 'up' ? (
                    <>
                      <ArrowUp className="w-4 h-4" /> Higher {g.status === 'close' ? '(Getting Close!)' : '(Way Higher)'}
                    </>
                  ) : (
                    <>
                      <ArrowDown className="w-4 h-4" /> Lower {g.status === 'close' ? '(Getting Close!)' : '(Way Lower)'}
                    </>
                  )}
                </span>
              </div>
            ))}
          </div>

          {(won || lost) && (
            <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 flex items-center justify-between">
              <div className="text-sm text-white">
                Actual Price:{' '}
                <strong className="font-mono text-emerald-300">
                  ${isCostco ? targetPrice.toFixed(2) : targetPrice.toLocaleString()}
                </strong>
              </div>
              <button
                type="button"
                onClick={nextItem}
                className="px-4 py-2 rounded-xl text-xs font-black cursor-pointer"
                style={{ backgroundColor: t.accent, color: t.accentText }}
              >
                Play Another
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ==========================================================================
   6. RANKLE, LISTED & FACTLE ENGINE
   ========================================================================== */
interface RankedTopic {
  title: string;
  metric: string;
  items: Array<{ name: string; stat: string }>; // sorted #1 highest to #N lowest
}

const RANKED_TOPICS: RankedTopic[] = [
  {
    title: 'Most Spoken Languages Globally (Total Speakers)',
    metric: 'Speakers',
    items: [
      { name: 'English', stat: '1.5B' },
      { name: 'Mandarin Chinese', stat: '1.14B' },
      { name: 'Hindi', stat: '609M' },
      { name: 'Spanish', stat: '559M' },
      { name: 'French', stat: '310M' },
      { name: 'Arabic', stat: '274M' },
      { name: 'Bengali', stat: '273M' },
      { name: 'Portuguese', stat: '264M' },
      { name: 'Russian', stat: '255M' },
      { name: 'Urdu', stat: '232M' }
    ]
  },
  {
    title: 'Largest Countries by Total Land Area',
    metric: 'Area',
    items: [
      { name: 'Russia', stat: '17.1M km²' },
      { name: 'Canada', stat: '9.98M km²' },
      { name: 'China', stat: '9.60M km²' },
      { name: 'United States', stat: '9.53M km²' },
      { name: 'Brazil', stat: '8.52M km²' },
      { name: 'Australia', stat: '7.69M km²' },
      { name: 'India', stat: '3.29M km²' },
      { name: 'Argentina', stat: '2.78M km²' },
      { name: 'Kazakhstan', stat: '2.72M km²' },
      { name: 'Algeria', stat: '2.38M km²' }
    ]
  },
  {
    title: 'Best-Selling Video Games of All Time',
    metric: 'Copies Sold',
    items: [
      { name: 'Minecraft', stat: '300M+' },
      { name: 'Grand Theft Auto V', stat: '205M+' },
      { name: 'Tetris (EA)', stat: '100M' },
      { name: 'Wii Sports', stat: '82.9M' },
      { name: 'PUBG: Battlegrounds', stat: '75M' },
      { name: 'Mario Kart 8 Deluxe', stat: '72M' },
      { name: 'Red Dead Redemption 2', stat: '67M' },
      { name: 'Terraria', stat: '60M' },
      { name: 'The Witcher 3', stat: '50M' },
      { name: 'Human: Fall Flat', stat: '50M' }
    ]
  },
  {
    title: 'Planets Ranked by Diameter (Largest to Smallest)',
    metric: 'Diameter',
    items: [
      { name: 'Jupiter', stat: '139,820 km' },
      { name: 'Saturn', stat: '116,460 km' },
      { name: 'Uranus', stat: '50,724 km' },
      { name: 'Neptune', stat: '49,244 km' },
      { name: 'Earth', stat: '12,742 km' },
      { name: 'Venus', stat: '12,104 km' },
      { name: 'Mars', stat: '6,779 km' },
      { name: 'Mercury', stat: '4,879 km' }
    ]
  },
  {
    title: 'Tallest Mountains on Earth',
    metric: 'Elevation',
    items: [
      { name: 'Mount Everest', stat: '8,849 m' },
      { name: 'K2', stat: '8,611 m' },
      { name: 'Kangchenjunga', stat: '8,586 m' },
      { name: 'Lhotse', stat: '8,516 m' },
      { name: 'Makalu', stat: '8,485 m' },
      { name: 'Cho Oyu', stat: '8,188 m' },
      { name: 'Dhaulagiri', stat: '8,167 m' },
      { name: 'Manaslu', stat: '8,163 m' },
      { name: 'Nanga Parbat', stat: '8,125 m' },
      { name: 'Annapurna I', stat: '8,091 m' }
    ]
  },
  {
    title: 'Most Visited Cities in the World',
    metric: 'Annual Tourists',
    items: [
      { name: 'Bangkok', stat: '32.4M' },
      { name: 'Istanbul', stat: '23.0M' },
      { name: 'London', stat: '21.7M' },
      { name: 'Hong Kong', stat: '20.5M' },
      { name: 'Mecca', stat: '19.3M' },
      { name: 'Antalya', stat: '19.3M' },
      { name: 'Dubai', stat: '18.2M' },
      { name: 'Macau', stat: '18.0M' },
      { name: 'Paris', stat: '17.4M' },
      { name: 'Kuala Lumpur', stat: '16.5M' }
    ]
  }
];

export const RankingEngine: React.FC<EngineProps> = ({ gameId, activeTheme }) => {
  const t = getThemeTokens(activeTheme);
  const [topicIdx, setTopicIdx] = useState(() => dailySeedIndex(RANKED_TOPICS.length, gameId.length));
  const topic = RANKED_TOPICS[topicIdx % RANKED_TOPICS.length];

  // Rankle: reorder 5 contenders
  const top5 = useMemo(() => topic.items.slice(0, 5), [topic]);
  const [order, setOrder] = useState<string[]>(() => [...top5.map((x) => x.name)].sort(() => Math.random() - 0.5));
  const [attempts, setAttempts] = useState<Array<{ order: string[]; exact: boolean[] }>>([]);

  // Listed / Factle state
  const targetLen = gameId === 'factle' ? Math.min(5, topic.items.length) : Math.min(10, topic.items.length);
  const [foundIndices, setFoundIndices] = useState<number[]>([]);
  const [strikes, setStrikes] = useState(0);
  const [guessInput, setGuessInput] = useState('');

  useEffect(() => {
    setOrder([...top5.map((x) => x.name)].sort(() => Math.random() - 0.5));
    setAttempts([]);
    setFoundIndices([]);
    setStrikes(0);
    setGuessInput('');
  }, [topicIdx, top5]);

  const nextTopic = () => setTopicIdx((i) => (i + 1) % RANKED_TOPICS.length);

  if (gameId === 'rankle') {
    const won = attempts.some((a) => a.exact.every(Boolean));
    const swap = (i: number, j: number) => {
      if (won || attempts.length >= 4 || j < 0 || j >= order.length) return;
      const copy = [...order];
      [copy[i], copy[j]] = [copy[j], copy[i]];
      setOrder(copy);
    };
    const submitRankle = () => {
      if (won || attempts.length >= 4) return;
      const exact = order.map((name, i) => top5[i].name === name);
      setAttempts((prev) => [...prev, { order: [...order], exact }]);
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          <div className="rounded-2xl border p-6 flex flex-col gap-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-400">
                Rankle · Order #1 Highest → #5 Lowest
              </span>
              <button
                type="button"
                onClick={nextTopic}
                className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 cursor-pointer flex items-center gap-1"
                style={{ borderColor: t.border }}
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Next Topic</span>
              </button>
            </div>
            <h2 className="text-xl font-black text-white">{topic.title}</h2>
            <div className="flex flex-col gap-2">
              {order.map((name, i) => {
                const lastAttempt = attempts[attempts.length - 1];
                const isRight = lastAttempt?.exact[i];
                return (
                  <div
                    key={name}
                    className={`rounded-xl border px-4 py-3 flex items-center justify-between ${
                      isRight
                        ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-200'
                        : 'bg-slate-900/80 border-slate-700 text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-xs font-black">
                        #{i + 1}
                      </span>
                      <span className="font-bold text-sm">{name}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => swap(i, i - 1)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => swap(i, i + 1)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">Attempt {attempts.length} / 4</span>
              <button
                type="button"
                onClick={submitRankle}
                disabled={won || attempts.length >= 4}
                className="px-5 py-2.5 rounded-xl text-xs font-black cursor-pointer disabled:opacity-50"
                style={{ backgroundColor: t.accent, color: t.accentText }}
              >
                Check Order
              </button>
            </div>
            {(won || attempts.length >= 4) && (
              <div className="rounded-xl border border-indigo-500/40 bg-indigo-500/10 p-4 text-xs text-slate-200">
                <div className="font-black text-white mb-1">{won ? 'Perfect Order!' : 'Correct Ranking:'}</div>
                {top5.map((x, i) => `${i + 1}. ${x.name} (${x.stat})`).join(' · ')}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Listed / Factle
  const boardItems = topic.items.slice(0, targetLen);
  const won = foundIndices.length === boardItems.length;
  const maxStrikes = gameId === 'factle' ? 5 : 4;
  const lost = !won && strikes >= maxStrikes;

  const submitListGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (won || lost) return;
    const norm = normalizeGuessText(guessInput);
    if (!norm) return;
    const hitIdx = boardItems.findIndex((item, idx) => {
      if (foundIndices.includes(idx)) return false;
      const itemNorm = normalizeGuessText(item.name);
      return itemNorm === norm || (norm.length >= 4 && itemNorm.includes(norm));
    });
    if (hitIdx !== -1) {
      setFoundIndices((prev) => [...prev, hitIdx]);
    } else {
      setStrikes((s) => s + 1);
    }
    setGuessInput('');
  };

  return (
    <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
      <div className="max-w-2xl mx-auto flex flex-col gap-4">
        <div className="rounded-2xl border p-6 flex flex-col gap-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
              {gameId === 'factle' ? 'Factle · Top 5 Trivia' : 'Listed · Top 10 Deduction'}
            </span>
            <button
              type="button"
              onClick={nextTopic}
              className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 cursor-pointer flex items-center gap-1"
              style={{ borderColor: t.border }}
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Next List</span>
            </button>
          </div>
          <h2 className="text-xl font-black text-white">{topic.title}</h2>
          <div className="text-xs text-slate-400">
            Found {foundIndices.length}/{boardItems.length} · Mistakes: {strikes}/{maxStrikes}
          </div>

          <form onSubmit={submitListGuess} className="flex gap-2">
            <input
              type="text"
              value={guessInput}
              onChange={(e) => setGuessInput(e.target.value)}
              disabled={won || lost}
              placeholder="Type an item on this list..."
              className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={won || lost}
              className="px-5 py-2.5 rounded-xl text-xs font-black cursor-pointer disabled:opacity-50"
              style={{ backgroundColor: t.accent, color: t.accentText }}
            >
              Submit
            </button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {boardItems.map((item, idx) => {
              const shown = foundIndices.includes(idx) || won || lost;
              const isMissed = !foundIndices.includes(idx) && lost;
              return (
                <div
                  key={idx}
                  className={`rounded-xl border px-3.5 py-2.5 flex items-center justify-between text-xs ${
                    foundIndices.includes(idx)
                      ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-200'
                      : isMissed
                      ? 'bg-rose-500/15 border-rose-500/40 text-rose-200'
                      : 'bg-slate-900/70 border-slate-800 text-slate-500'
                  }`}
                >
                  <span className="font-bold">
                    #{idx + 1}. {shown ? item.name : '••••••••••••'}
                  </span>
                  <span className="font-mono">{shown ? item.stat : ''}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
