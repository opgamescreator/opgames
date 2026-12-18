import React, { useEffect, useMemo, useState } from 'react';
import {
  Dices,
  Eye,
  Heart,
  RotateCcw,
  Shuffle,
  Sparkles,
  Timer
} from 'lucide-react';
import {
  EngineProps,
  dailySeedIndex,
  loadStaticBank,
  normalizeGuessText
} from './shared';

// ============================================================================
// CONNECTIONS+ (connectionsplus.io) & PUZZGRID (puzzgrid.com)
// ============================================================================
interface ConnGroup {
  level: number;
  color: string;
  title: string;
  words: string[];
}
interface ConnBoard {
  id: number;
  date?: string;
  groups: ConnGroup[];
}
interface ConnectionsBank {
  boards: ConnBoard[];
}

// ============================================================================
// WAFFLE (wafflegame.net)
// ============================================================================
interface WafflePuzzle {
  id: number;
  words: string[];
  sol: string; // 25-char string ('.' at holes)
  start: string; // 25-char scrambled string
}
interface WaffleBank {
  waffles: WafflePuzzle[];
}

// ============================================================================
// CATFISHING (catfishing.net) & REDACTLE (redactle.net)
// ============================================================================
interface WikiArticle {
  title: string;
  categories: string[];
  text: string;
}
interface WikiBank {
  articles: WikiArticle[];
}

// ============================================================================
// CONTEXTO (contexto.me) & SEMANTLE (semantle.com)
// ============================================================================
interface SemanticWord {
  word: string;
  neighbors: string[];
}
interface SemanticBank {
  words: SemanticWord[];
}

// ============================================================================
// METAZOOA (metazooa.com)
// ============================================================================
interface ZooAnimal {
  name: string;
  sci: string;
  phylum: string;
  cls: string;
  order: string;
  family: string;
  genus: string;
  img?: string;
}
interface ZooBank {
  animals: ZooAnimal[];
}

const NYT_BANNER_COLORS = [
  'bg-[#F9DF6D] text-slate-950',
  'bg-[#A0C35A] text-slate-950',
  'bg-[#B0C4EF] text-slate-950',
  'bg-[#BA81C5] text-slate-950'
];

const STOP_WORDS = new Set([
  'the','a','an','and','or','but','of','in','on','at','to','for','with','by','from','as','is','are','was','were','be','been','it','its','that','this','which','who','he','she','they','his','her','their','had','have','has'
]);

export const WordLogicEngine: React.FC<EngineProps> = ({ gameId }) => {
  const [connBank, setConnBank] = useState<ConnectionsBank | null>(null);
  const [waffleBank, setWaffleBank] = useState<WaffleBank | null>(null);
  const [wikiBank, setWikiBank] = useState<WikiBank | null>(null);
  const [semBank, setSemBank] = useState<SemanticBank | null>(null);
  const [zooBank, setZooBank] = useState<ZooBank | null>(null);

  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');

  // Connections / PuzzGrid state
  const [tiles, setTiles] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [solvedGroups, setSolvedGroups] = useState<ConnGroup[]>([]);
  const [mistakes, setMistakes] = useState(4);
  const [connMsg, setConnMsg] = useState<string | null>(null);
  const [timerSec, setTimerSec] = useState(180);

  // Waffle state
  const [waffleGrid, setWaffleGrid] = useState<string[]>([]);
  const [waffleSel, setWaffleSel] = useState<number | null>(null);
  const [swapsLeft, setSwapsLeft] = useState(15);

  // Wiki (Catfishing / Redactle) state
  const [catGuesses, setCatGuesses] = useState<string[]>([]);
  const [redactWords, setRedactWords] = useState<string[]>([]);
  const [redactSolved, setRedactSolved] = useState(false);

  // Semantic (Contexto / Semantle) state
  const [semGuesses, setSemGuesses] = useState<Array<{ word: string; rank: number; sim: number }>>([]);

  // Metazooa state
  const [zooGuesses, setZooGuesses] = useState<ZooAnimal[]>([]);

  useEffect(() => {
    if (gameId === 'connections-plus' || gameId === 'puzzgrid') {
      loadStaticBank<ConnectionsBank>('webgames/connections-bank.json').then((d) => {
        setConnBank(d);
        setIdx(dailySeedIndex(d.boards?.length || 1, gameId === 'puzzgrid' ? 912 : 911));
      });
    } else if (gameId === 'waffle') {
      loadStaticBank<WaffleBank>('webgames/waffle-bank.json').then((d) => {
        setWaffleBank(d);
        setIdx(dailySeedIndex(d.waffles?.length || 1, 913));
      });
    } else if (gameId === 'catfishing' || gameId === 'redactle') {
      loadStaticBank<WikiBank>('webgames/wiki-word-bank.json').then((d) => {
        setWikiBank(d);
        setIdx(dailySeedIndex(d.articles?.length || 1, 914));
      });
    } else if (gameId === 'contexto' || gameId === 'semantle') {
      loadStaticBank<SemanticBank>('webgames/semantic-word-bank.json').then((d) => {
        setSemBank(d);
        setIdx(dailySeedIndex(d.words?.length || 1, 915));
      });
    } else if (gameId === 'metazooa') {
      loadStaticBank<ZooBank>('webgames/metazooa-bank.json').then((d) => {
        setZooBank(d);
        setIdx(dailySeedIndex(d.animals?.length || 1, 916));
      });
    }
  }, [gameId]);

  // Initialize Connections / PuzzGrid board when idx changes
  const activeConnBoard = connBank?.boards?.[idx % Math.max(1, connBank?.boards?.length || 1)];
  useEffect(() => {
    if (!activeConnBoard) return;
    const flat = activeConnBoard.groups.flatMap((g) => g.words);
    const shuffled = [...flat];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = (idx * 37 + i * 53) % (i + 1);
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setTiles(shuffled);
    setSelected([]);
    setSolvedGroups([]);
    setMistakes(gameId === 'puzzgrid' ? 3 : 4);
    setConnMsg(null);
    setTimerSec(180);
  }, [activeConnBoard, idx, gameId]);

  // PuzzGrid 3:00 timer
  useEffect(() => {
    if (gameId !== 'puzzgrid' || solvedGroups.length >= 4 || timerSec <= 0) return;
    const timer = window.setInterval(() => setTimerSec((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [gameId, solvedGroups.length, timerSec]);

  // Initialize Waffle board
  const activeWaffle = waffleBank?.waffles?.[idx % Math.max(1, waffleBank?.waffles?.length || 1)];
  useEffect(() => {
    if (!activeWaffle) return;
    setWaffleGrid(activeWaffle.start.split(''));
    setWaffleSel(null);
    setSwapsLeft(15);
  }, [activeWaffle]);

  // --------------------------------------------------------------------------
  // CONNECTIONS+ & PUZZGRID
  // --------------------------------------------------------------------------
  if (gameId === 'connections-plus' || gameId === 'puzzgrid') {
    if (!activeConnBoard) {
      return <div className="p-8 text-center text-slate-400 text-sm">Loading 1,279 real connecting boards...</div>;
    }
    const isWall = gameId === 'puzzgrid';
    const remainingWords = tiles.filter((w) => !solvedGroups.some((g) => g.words.includes(w)));
    const lost = (mistakes <= 0 || (isWall && timerSec <= 0)) && solvedGroups.length < 4;
    const won = solvedGroups.length === 4;

    const toggleTile = (w: string) => {
      if (won || lost) return;
      setConnMsg(null);
      setSelected((prev) =>
        prev.includes(w) ? prev.filter((x) => x !== w) : prev.length < 4 ? [...prev, w] : prev
      );
    };

    const submitConn = () => {
      if (selected.length !== 4 || won || lost) return;
      const match = activeConnBoard.groups.find(
        (g) => !solvedGroups.includes(g) && g.words.every((w) => selected.includes(w))
      );
      if (match) {
        setSolvedGroups((prev) => [...prev, match]);
        setSelected([]);
        setConnMsg(null);
      } else {
        const almost = activeConnBoard.groups.some(
          (g) => !solvedGroups.includes(g) && g.words.filter((w) => selected.includes(w)).length === 3
        );
        setMistakes((m) => Math.max(0, m - 1));
        setConnMsg(almost ? 'One away!' : 'Not quite a group.');
      }
    };

    const shuffleRemaining = () => {
      setTiles((prev) => {
        const next = [...prev];
        for (let i = next.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [next[i], next[j]] = [next[j], next[i]];
        }
        return next;
      });
    };

    return (
      <div className={`flex-1 min-h-0 overflow-y-auto p-4 md:p-6 ${isWall ? 'bg-[#091A4A] text-white' : 'bg-[#FFFFFF] text-slate-900'}`}>
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          {/* Authentic Brand Strip */}
          <div className={`rounded-2xl border px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 ${isWall ? 'bg-[#0F2A73] border-cyan-400/40' : 'bg-[#FAF9F5] border-slate-200'}`}>
            <div>
              <div className={`text-2xl font-serif font-black tracking-tight ${isWall ? 'text-cyan-300' : 'text-slate-900'}`}>
                {isWall ? 'PUZZGRID · Only Connect' : 'Connections+'}
              </div>
              <div className="text-xs opacity-70 tabular-nums">
                Board #{activeConnBoard.id} ({activeConnBoard.date || 'Archive'}) of {connBank!.boards.length.toLocaleString()}
              </div>
            </div>
            <div className="flex items-center gap-3">
              {isWall && (
                <div className="px-3 py-1 rounded-lg bg-cyan-950 border border-cyan-400/40 text-xs font-black text-cyan-300 flex items-center gap-1.5 tabular-nums">
                  <Timer className="w-3.5 h-3.5" />
                  <span>{Math.floor(timerSec / 60)}:{String(timerSec % 60).padStart(2, '0')}</span>
                </div>
              )}
              <button
                type="button"
                onClick={() => setIdx(Math.floor(Math.random() * connBank!.boards.length))}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${isWall ? 'bg-cyan-400 text-slate-950' : 'bg-slate-900 text-white'}`}
              >
                Random Board
              </button>
            </div>
          </div>

          {isWall && (
            <div className="h-2 rounded-full bg-blue-950 overflow-hidden">
              <div className="h-full bg-cyan-400 transition-all" style={{ width: `${(timerSec / 180) * 100}%` }} />
            </div>
          )}

          {/* Solved Banners */}
          <div className="flex flex-col gap-2">
            {(lost ? activeConnBoard.groups : solvedGroups).map((g) => (
              <div key={g.title} className={`rounded-xl px-4 py-3 text-center shadow-xs ${NYT_BANNER_COLORS[g.level % 4]}`}>
                <div className="text-xs font-black uppercase tracking-wider">{g.title}</div>
                <div className="text-xs font-bold mt-0.5">{g.words.join(' · ')}</div>
              </div>
            ))}
          </div>

          {/* 4x4 Word Tiles */}
          {!lost && remainingWords.length > 0 && (
            <div className="grid grid-cols-4 gap-2.5">
              {remainingWords.map((w) => {
                const isSel = selected.includes(w);
                return (
                  <button
                    key={w}
                    type="button"
                    onClick={() => toggleTile(w)}
                    className={`min-h-[68px] rounded-xl px-2 py-2 text-xs sm:text-sm font-black uppercase tracking-tight transition-all cursor-pointer select-none flex items-center justify-center text-center leading-tight ${
                      isWall
                        ? isSel
                          ? 'bg-cyan-400 text-slate-950 border-2 border-white shadow-lg'
                          : 'bg-[#17398C] hover:bg-[#1E47AD] text-white border border-cyan-300/30'
                        : isSel
                        ? 'bg-[#5A594E] text-white shadow-inner'
                        : 'bg-[#EFEFE6] hover:bg-[#E5E5D8] text-slate-900'
                    }`}
                  >
                    {w}
                  </button>
                );
              })}
            </div>
          )}

          {connMsg && (
            <div className="text-center text-xs font-black text-amber-500">{connMsg}</div>
          )}

          {/* Remaining Mistakes + Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2 text-xs font-bold">
              <span>{isWall ? 'Lives:' : 'Mistakes remaining:'}</span>
              <div className="flex items-center gap-1.5">
                {Array.from({ length: isWall ? 3 : 4 }).map((_, i) => (
                  <span
                    key={i}
                    className={`w-3.5 h-3.5 rounded-full ${
                      i < mistakes ? (isWall ? 'bg-cyan-400' : 'bg-[#5A594E]') : 'bg-slate-300/40'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={shuffleRemaining}
                className={`px-4 py-2 rounded-full border text-xs font-bold cursor-pointer ${isWall ? 'border-cyan-300/40 text-white' : 'border-slate-300 text-slate-800 hover:bg-slate-100'}`}
              >
                Shuffle
              </button>
              <button
                type="button"
                onClick={() => setSelected([])}
                className={`px-4 py-2 rounded-full border text-xs font-bold cursor-pointer ${isWall ? 'border-cyan-300/40 text-white' : 'border-slate-300 text-slate-800 hover:bg-slate-100'}`}
              >
                Deselect all
              </button>
              <button
                type="button"
                disabled={selected.length !== 4 || won || lost}
                onClick={submitConn}
                className={`px-5 py-2 rounded-full text-xs font-black cursor-pointer disabled:opacity-35 ${isWall ? 'bg-cyan-400 text-slate-950' : 'bg-slate-900 text-white'}`}
              >
                Submit
              </button>
            </div>
          </div>

          {(won || lost) && (
            <button
              type="button"
              onClick={() => setIdx((i) => (i + 1) % connBank!.boards.length)}
              className="w-full py-3 rounded-xl bg-emerald-600 text-white text-sm font-black cursor-pointer"
            >
              {won ? 'Perfect Board!' : 'Revealed Answers'} · Next Board →
            </button>
          )}
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // WAFFLE (wafflegame.net) — Warm Cream Beveled 5x5 Letter Swap Grid
  // --------------------------------------------------------------------------
  if (gameId === 'waffle') {
    if (!activeWaffle || waffleGrid.length !== 25) {
      return <div className="p-8 text-center text-slate-400 text-sm">Loading 1,200 verified Waffle puzzles...</div>;
    }
    const sol = activeWaffle.sol.split('');
    const won = waffleGrid.every((ch, i) => ch === sol[i]);
    const lost = !won && swapsLeft <= 0;

    // Determine authentic Waffle colors (green = exact position, amber = belongs to that intersecting row/col word, gray = elsewhere)
    const getTileColor = (index: number, ch: string) => {
      if (ch === '.') return '';
      if (sol[index] === ch) return 'bg-[#6AAA64] text-white border-[#528D4E]';
      const r = Math.floor(index / 5), c = index % 5;
      // Check if char appears in an unsolved slot along row r or col c
      let inLine = false;
      if (r % 2 === 0) {
        for (let cc = 0; cc < 5; cc++) {
          const ti = r * 5 + cc;
          if (sol[ti] === ch && waffleGrid[ti] !== sol[ti]) inLine = true;
        }
      }
      if (c % 2 === 0) {
        for (let rr = 0; rr < 5; rr++) {
          const ti = rr * 5 + c;
          if (sol[ti] === ch && waffleGrid[ti] !== sol[ti]) inLine = true;
        }
      }
      return inLine ? 'bg-[#C9B458] text-white border-[#B29D42]' : 'bg-[#787C7E] text-white border-[#64686A]';
    };

    const handleWaffleTap = (index: number) => {
      if (won || lost || waffleGrid[index] === '.' || waffleGrid[index] === sol[index]) return;
      if (waffleSel === null) {
        setWaffleSel(index);
      } else if (waffleSel === index) {
        setWaffleSel(null);
      } else {
        setWaffleGrid((prev) => {
          const next = [...prev];
          [next[waffleSel], next[index]] = [next[index], next[waffleSel]];
          return next;
        });
        setSwapsLeft((s) => Math.max(0, s - 1));
        setWaffleSel(null);
      }
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-[#FAF8F1] text-slate-900 p-4 md:p-6">
        <div className="max-w-md mx-auto flex flex-col items-center gap-4">
          <div className="w-full bg-white rounded-2xl border border-amber-200 px-5 py-3 flex items-center justify-between shadow-xs">
            <div className="text-2xl font-black tracking-widest text-slate-900">WAFFLE</div>
            <button
              type="button"
              onClick={() => setIdx(Math.floor(Math.random() * waffleBank!.waffles.length))}
              className="px-3.5 py-1.5 rounded-xl bg-amber-500 text-white text-xs font-black cursor-pointer"
            >
              Random #{idx + 1}
            </button>
          </div>

          <div className="text-xs font-extrabold uppercase tracking-widest text-slate-600 tabular-nums">
            <strong className="text-base text-slate-900">{swapsLeft}</strong> SWAPS REMAINING
          </div>

          <div className="grid grid-cols-5 gap-2 p-4 bg-white rounded-3xl border border-amber-200/80 shadow-md">
            {waffleGrid.map((ch, i) => {
              if (ch === '.') return <div key={i} className="w-14 h-14 sm:w-16 sm:h-16" />;
              const isSel = waffleSel === i;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleWaffleTap(i)}
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl border-b-4 text-2xl font-black flex items-center justify-center cursor-pointer transition-transform ${getTileColor(i, ch)} ${
                    isSel ? 'ring-4 ring-slate-900 scale-105' : ''
                  }`}
                >
                  {ch}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-500 text-center">
            Tap any two unlocked letters to swap them into all 6 horizontal & vertical English words.
          </p>

          {(won || lost) && (
            <div className="w-full rounded-2xl border border-emerald-300 bg-emerald-50 p-4 flex items-center justify-between text-xs font-black text-emerald-950">
              <span>{won ? `Solved with ${swapsLeft} swaps left!` : `Out of swaps! Words: ${activeWaffle.words.join(', ')}`}</span>
              <button
                type="button"
                onClick={() => setIdx((i) => (i + 1) % waffleBank!.waffles.length)}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white cursor-pointer"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // CATFISHING (catfishing.net) & REDACTLE (redactle.net)
  // --------------------------------------------------------------------------
  if (gameId === 'catfishing' || gameId === 'redactle') {
    if (!wikiBank?.articles?.length) {
      return <div className="p-8 text-center text-slate-400 text-sm">Loading 1,082 Wikipedia puzzles...</div>;
    }
    const art = wikiBank.articles[idx % wikiBank.articles.length];

    if (gameId === 'catfishing') {
      const won = catGuesses.some((g) => normalizeGuessText(g) === normalizeGuessText(art.title));
      const lost = !won && catGuesses.length >= 6;
      const submitCat = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || won || lost) return;
        setCatGuesses((prev) => [...prev, input.trim()]);
        setInput('');
      };

      return (
        <div className="flex-1 min-h-0 overflow-y-auto bg-[#F0F7F4] text-slate-900 p-4 md:p-6">
          <div className="max-w-2xl mx-auto flex flex-col gap-4">
            <div className="bg-white rounded-2xl border border-indigo-200 px-5 py-3.5 flex items-center justify-between">
              <div>
                <div className="text-xl font-black text-indigo-700">catfishing.net</div>
                <div className="text-xs text-slate-500 tabular-nums">Article #{idx + 1} of {wikiBank.articles.length.toLocaleString()}</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIdx(Math.floor(Math.random() * wikiBank.articles.length));
                  setCatGuesses([]);
                }}
                className="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-black cursor-pointer"
              >
                New Page
              </button>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 flex flex-col gap-4">
              <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
                Wikipedia Categories on this mystery page:
              </div>
              <div className="bg-[#F8F9FA] border border-[#A2A9B1] rounded-xl p-4 flex flex-wrap gap-2">
                {art.categories.map((c) => (
                  <span key={c} className="px-2.5 py-1 bg-white border border-slate-300 rounded text-xs font-bold text-[#0645AD]">
                    {c}
                  </span>
                ))}
              </div>

              <div className="text-xs font-bold text-slate-500">
                First Letter Hint: <strong className="text-slate-900">{art.title[0]}___ ({art.title.length} chars)</strong>
              </div>

              <form onSubmit={submitCat} className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={won || lost}
                  placeholder="Name the Wikipedia article title..."
                  className="flex-1 rounded-xl border-2 border-slate-300 px-4 py-2.5 text-sm font-bold focus:outline-none"
                />
                <button type="submit" disabled={won || lost} className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-black cursor-pointer">
                  Guess
                </button>
              </form>

              <div className="flex flex-wrap gap-1.5">
                {catGuesses.map((g, i) => (
                  <span key={i} className={`px-3 py-1 rounded-lg text-xs font-bold ${normalizeGuessText(g) === normalizeGuessText(art.title) ? 'bg-emerald-600 text-white' : 'bg-rose-100 text-rose-800'}`}>
                    {g}
                  </span>
                ))}
              </div>

              {(won || lost) && (
                <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 flex flex-col gap-2">
                  <div className="text-sm font-black text-indigo-950">Article: {art.title}</div>
                  <p className="text-xs text-slate-700 leading-relaxed">{art.text.slice(0, 260)}...</p>
                  <button type="button" onClick={() => { setIdx((i) => (i + 1) % wikiBank.articles.length); setCatGuesses([]); }} className="self-start px-4 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-black cursor-pointer">
                    Next Article →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    // --- REDACTLE (redactle.net) ---
    const tokens = `${art.title}\n\n${art.text}`.split(/([A-Za-z0-9]+)/);
    const titleWords = art.title.toLowerCase().match(/[a-z0-9]+/g) || [];
    const wonRedact = redactSolved || titleWords.every((w) => redactWords.includes(w) || STOP_WORDS.has(w));

    const submitRedact = (e: React.FormEvent) => {
      e.preventDefault();
      const w = input.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
      if (!w || wonRedact) return;
      if (!redactWords.includes(w)) setRedactWords((prev) => [...prev, w]);
      setInput('');
    };

    const countHits = (w: string) => tokens.filter((t) => t.toLowerCase() === w).length;

    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-[#F9FAFB] text-slate-900 p-4 md:p-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="text-xl font-serif font-black text-slate-900">Redactle · Wikipedia #{idx + 1}</div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRedactSolved(true)}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold cursor-pointer flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" /> Reveal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIdx(Math.floor(Math.random() * wikiBank.articles.length));
                    setRedactWords([]);
                    setRedactSolved(false);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold cursor-pointer"
                >
                  New Article
                </button>
              </div>
            </div>

            <div className="font-serif text-base leading-8 text-slate-900 select-text whitespace-pre-wrap">
              {tokens.map((tok, i) => {
                if (!/^[A-Za-z0-9]+$/.test(tok)) return <span key={i}>{tok}</span>;
                const low = tok.toLowerCase();
                const visible = wonRedact || STOP_WORDS.has(low) || redactWords.includes(low);
                return visible ? (
                  <span key={i} className={redactWords.includes(low) ? 'bg-amber-200/70 px-0.5 rounded' : ''}>{tok}</span>
                ) : (
                  <span key={i} className="inline-block bg-slate-900 text-slate-900 rounded-xs mx-0.5 select-none leading-5">
                    {'█'.repeat(tok.length)}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-col gap-3 h-fit sticky top-4">
            <form onSubmit={submitRedact} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={wonRedact}
                placeholder="Guess word..."
                className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold focus:outline-none"
              />
              <button type="submit" disabled={wonRedact} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-black cursor-pointer">
                Guess
              </button>
            </form>
            <div className="text-xs font-extrabold uppercase text-slate-400">
              Guessed Words ({redactWords.length})
            </div>
            <div className="flex flex-col gap-1 max-h-80 overflow-y-auto text-xs font-bold">
              {redactWords.map((w, i) => (
                <div key={w} className="flex items-center justify-between px-2.5 py-1.5 rounded bg-slate-50 border border-slate-100 tabular-nums">
                  <span>#{i + 1} · {w}</span>
                  <span className={countHits(w) > 0 ? 'text-emerald-700 font-black' : 'text-slate-400'}>{countHits(w)} hits</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // CONTEXTO (contexto.me) & SEMANTLE (semantle.com)
  // --------------------------------------------------------------------------
  if (gameId === 'contexto' || gameId === 'semantle') {
    if (!semBank?.words?.length) {
      return <div className="p-8 text-center text-slate-400 text-sm">Loading 1,116 semantic word spaces...</div>;
    }
    const target = semBank.words[idx % semBank.words.length];
    const won = semGuesses.some((g) => g.word === target.word);
    const isContexto = gameId === 'contexto';

    const scoreWord = (w: string) => {
      if (w === target.word) return { rank: 1, sim: 100 };
      const ni = target.neighbors.indexOf(w);
      if (ni !== -1) {
        const rank = ni + 2;
        const sim = Number((94 - ni * 0.95).toFixed(2));
        return { rank, sim };
      }
      // Sub-word character overlap heuristic for any arbitrary English word
      let shared = 0;
      const setT = new Set(target.word.split(''));
      for (const ch of new Set(w.split(''))) if (setT.has(ch)) shared++;
      const sim = Number((Math.min(28, shared * 4.5 + (w[0] === target.word[0] ? 6 : 0))).toFixed(2));
      const rank = Math.round(1200 + (30 - sim) * 180);
      return { rank, sim };
    };

    const submitSem = (e: React.FormEvent) => {
      e.preventDefault();
      const w = input.trim().toLowerCase().replace(/[^a-z]/g, '');
      if (!w || won || semGuesses.some((g) => g.word === w)) return;
      const { rank, sim } = scoreWord(w);
      setSemGuesses((prev) => [...prev, { word: w, rank, sim }].sort((a, b) => a.rank - b.rank));
      setInput('');
    };

    const giveHint = () => {
      const nextHint = target.neighbors.find((n) => !semGuesses.some((g) => g.word === n));
      if (nextHint) {
        const { rank, sim } = scoreWord(nextHint);
        setSemGuesses((prev) => [...prev, { word: nextHint, rank, sim }].sort((a, b) => a.rank - b.rank));
      }
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto bg-[#F4F3EF] text-slate-900 p-4 md:p-6">
        <div className="max-w-lg mx-auto flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-black tracking-tight uppercase">{isContexto ? 'CONTEXTO' : 'SEMANTLE'}</div>
              <div className="text-xs font-bold text-slate-500 tabular-nums">
                Word #{idx + 1} of {semBank.words.length.toLocaleString()} · Guesses: {semGuesses.length}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={giveHint} className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold cursor-pointer">
                Hint
              </button>
              <button
                type="button"
                onClick={() => {
                  setIdx(Math.floor(Math.random() * semBank.words.length));
                  setSemGuesses([]);
                }}
                className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold cursor-pointer"
              >
                New Word
              </button>
            </div>
          </div>

          <form onSubmit={submitSem} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={won}
              placeholder="Type a word..."
              className="flex-1 rounded-xl border-2 border-slate-900 bg-white px-4 py-3 text-base font-bold text-slate-900 focus:outline-none"
            />
            <button type="submit" disabled={won} className="px-5 py-3 rounded-xl bg-slate-900 text-white text-xs font-black cursor-pointer">
              Enter
            </button>
          </form>

          {won && (
            <div className="rounded-xl bg-emerald-600 text-white p-4 font-black text-sm flex items-center justify-between">
              <span>Solved in {semGuesses.length} guesses! Secret word: {target.word}</span>
              <button type="button" onClick={() => { setIdx((i) => (i + 1) % semBank.words.length); setSemGuesses([]); }} className="px-3.5 py-1.5 rounded-lg bg-white text-slate-950 text-xs cursor-pointer">
                Next →
              </button>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            {semGuesses.map((g) => {
              const barPct = Math.max(6, Math.min(100, Math.round(g.sim)));
              const barColor =
                g.rank === 1 ? 'bg-emerald-500' : g.rank <= 25 ? 'bg-emerald-400' : g.rank <= 100 ? 'bg-amber-400' : 'bg-rose-400';
              return (
                <div key={g.word} className="relative rounded-xl bg-white border border-slate-200 h-11 overflow-hidden flex items-center justify-between px-4 text-sm font-black">
                  <div className={`absolute inset-y-0 left-0 opacity-30 ${barColor}`} style={{ width: `${barPct}%` }} />
                  <span className="relative z-10">{g.word}</span>
                  <span className="relative z-10 tabular-nums text-xs">
                    {isContexto ? `#${g.rank}` : `${g.sim.toFixed(1)}% sim`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // METAZOOA (metazooa.com) — Interactive Evolutionary SVG Phylogenetic Tree
  // --------------------------------------------------------------------------
  if (!zooBank?.animals?.length) {
    return <div className="p-8 text-center text-slate-400 text-sm">Loading 1,400+ iNaturalist species taxonomy tree...</div>;
  }
  const targetAnimal = zooBank.animals[idx % zooBank.animals.length];
  const wonZoo = zooGuesses.some((g) => g.name === targetAnimal.name);
  const submitZoo = (e: React.FormEvent) => {
    e.preventDefault();
    if (wonZoo) return;
    const norm = normalizeGuessText(input);
    const match = zooBank.animals.find((a) => normalizeGuessText(a.name) === norm);
    if (match && !zooGuesses.some((g) => g.name === match.name)) {
      setZooGuesses((prev) => [match, ...prev]);
      setInput('');
    }
  };

  // Compute deepest matched taxonomy levels unlocked across all guesses
  const matchedPhylum = zooGuesses.some((g) => g.phylum === targetAnimal.phylum);
  const matchedClass = zooGuesses.some((g) => g.cls === targetAnimal.cls);
  const matchedOrder = zooGuesses.some((g) => g.order === targetAnimal.order);
  const matchedFamily = zooGuesses.some((g) => g.family === targetAnimal.family);

  return (
    <div className="flex-1 min-h-0 overflow-y-auto bg-[#F1F8F4] text-slate-900 p-4 md:p-6">
      <div className="max-w-3xl mx-auto flex flex-col gap-4">
        <div className="bg-white rounded-2xl border border-emerald-200 px-5 py-3.5 flex items-center justify-between shadow-xs">
          <div>
            <div className="text-xl font-black text-emerald-700">METAZOOA</div>
            <div className="text-xs text-slate-500 tabular-nums">
              Phylogenetic Tree of Life · {zooBank.animals.length.toLocaleString()} Real Species
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setIdx(Math.floor(Math.random() * zooBank.animals.length));
              setZooGuesses([]);
            }}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-black cursor-pointer"
          >
            New Mystery Animal
          </button>
        </div>

        {/* Interactive SVG Evolutionary Branch Diagram */}
        <div className="bg-white rounded-3xl border border-emerald-200 shadow-md p-5 flex flex-col gap-4">
          <div className="rounded-2xl bg-[#ECFDF5] border border-emerald-200 p-4 overflow-x-auto">
            <div className="flex items-center justify-between gap-2 min-w-[520px]">
              {[
                { rank: 'Kingdom', val: 'Animalia', unlocked: true },
                { rank: 'Phylum', val: matchedPhylum || wonZoo ? targetAnimal.phylum : '???', unlocked: matchedPhylum || wonZoo },
                { rank: 'Class', val: matchedClass || wonZoo ? targetAnimal.cls : '???', unlocked: matchedClass || wonZoo },
                { rank: 'Order', val: matchedOrder || wonZoo ? targetAnimal.order : '???', unlocked: matchedOrder || wonZoo },
                { rank: 'Family', val: matchedFamily || wonZoo ? targetAnimal.family : '???', unlocked: matchedFamily || wonZoo },
                { rank: 'Species', val: wonZoo ? targetAnimal.name : 'Mystery Animal', unlocked: wonZoo }
              ].map((node, i, arr) => (
                <React.Fragment key={node.rank}>
                  <div className={`flex-1 rounded-xl border p-2.5 text-center ${node.unlocked ? 'bg-emerald-600 border-emerald-700 text-white' : 'bg-white border-slate-300 text-slate-500'}`}>
                    <div className="text-[10px] font-extrabold uppercase opacity-80">{node.rank}</div>
                    <div className="text-xs font-black mt-0.5 truncate">{node.val}</div>
                  </div>
                  {i < arr.length - 1 && <div className="w-4 h-0.5 bg-emerald-400 shrink-0" />}
                </React.Fragment>
              ))}
            </div>
          </div>

          <form onSubmit={submitZoo} className="flex gap-2">
            <input
              list="metazooa-species"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={wonZoo}
              placeholder="Guess any animal species (e.g. Gray Wolf, Barn Owl, Monarch Butterfly)..."
              className="flex-1 rounded-xl border-2 border-slate-300 focus:border-emerald-600 px-4 py-2.5 text-sm font-bold focus:outline-none"
            />
            <button type="submit" disabled={wonZoo} className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-black cursor-pointer">
              Guess
            </button>
          </form>
          <datalist id="metazooa-species">
            {zooBank.animals.map((a) => <option key={a.name} value={a.name} />)}
          </datalist>

          {wonZoo && (
            <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-black text-emerald-950">Found {targetAnimal.name}! ({targetAnimal.sci})</div>
                <div className="text-xs text-emerald-800">{targetAnimal.phylum} → {targetAnimal.cls} → {targetAnimal.order} → {targetAnimal.family}</div>
              </div>
              <button type="button" onClick={() => { setIdx((i) => (i + 1) % zooBank.animals.length); setZooGuesses([]); }} className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-black cursor-pointer">
                Next →
              </button>
            </div>
          )}

          <div className="flex flex-col gap-2">
            {zooGuesses.map((g) => (
              <div key={g.name} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-black text-slate-900">{g.name}</span>
                <div className="flex flex-wrap gap-1.5 font-bold">
                  <span className={`px-2 py-0.5 rounded ${g.cls === targetAnimal.cls ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'}`}>{g.cls}</span>
                  <span className={`px-2 py-0.5 rounded ${g.order === targetAnimal.order ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'}`}>{g.order}</span>
                  <span className={`px-2 py-0.5 rounded ${g.family === targetAnimal.family ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'}`}>{g.family}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
