import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import '../styles/krillion.css';
import {
  PACK_META,
  PREVIEW_MS,
  ROUNDS_PER_DIVE,
  ROUND_SECONDS,
  SCORE_BANDS,
  TIER_CODE_MAP,
  TIERS,
  MASCOT_CHARACTERS,
  KrillionCCBank,
  KrillionGameSet,
  KrillionModeId,
  KrillionPromptRound,
  KrillionRoundResult,
  KrillionTierId,
  bandForScore,
  buildKrillionShareText,
  matchKrillionAnswer
} from '../data/krillionTypes';
import { enrichRoundAnswers } from '../data/krillionNicheEnricher';
import { KrillionDescentEngine } from '../utils/krillionEngine';
import { krillionAudio } from '../utils/krillionAudio';
import { resolveAssetUrl } from '../services/gamesStore';
import { isStaticHostEnv, resolveKrillionApiUrl } from '../utils/proxyUrl';

interface KrillionStats {
  gamesPlayed: number;
  currentStreak: number;
  bestScore: number;
  totalScore: number;
  completedIds: Record<string, { score: number; results: KrillionRoundResult[]; completedAt: string }>;
}

const STATS_KEY = 'op44_krillion_stats_v1';
const PREFS_KEY = 'op44_krillion_prefs_v1';

interface KrillionPrefs {
  colorblind: boolean;
  answerCorrections: boolean;
  clearRejected: boolean;
  buddyId: string;
}

const DEFAULT_PREFS: KrillionPrefs = {
  colorblind: false,
  answerCorrections: true,
  clearRejected: false,
  buddyId: 'krill'
};

function loadPrefs(): KrillionPrefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PREFS;
  }
}

function loadStats(): KrillionStats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) {
      return { gamesPlayed: 0, currentStreak: 0, bestScore: 0, totalScore: 0, completedIds: {} };
    }
    const parsed = JSON.parse(raw);
    return {
      gamesPlayed: Number(parsed.gamesPlayed) || 0,
      currentStreak: Number(parsed.currentStreak) || 0,
      bestScore: Number(parsed.bestScore) || 0,
      totalScore: Number(parsed.totalScore) || 0,
      completedIds: parsed.completedIds && typeof parsed.completedIds === 'object' ? parsed.completedIds : {}
    };
  } catch {
    return { gamesPlayed: 0, currentStreak: 0, bestScore: 0, totalScore: 0, completedIds: {} };
  }
}

const CC_TIER_BY_INDEX: KrillionTierId[] = [
  'plankton',
  'tooclever',
  'schooler',
  'rare',
  'deepcut',
  'krillion'
];

interface CCPackDefinition {
  slug: string;
  name: string;
  badge: string;
  accent: string;
  cats: string[];
  mode: KrillionModeId;
}

const CC_PACKS: CCPackDefinition[] = [
  { slug: 'movies', name: 'At the Movies', badge: '🎬', accent: '#ffd166', cats: ['film', 'books-film'], mode: 'movies' },
  { slug: 'sports', name: 'Sports', badge: '🏟️', accent: '#ffb000', cats: ['sport', 'nfl', 'nba', 'soccer', 'basketball'], mode: 'sports' },
  { slug: 'geography', name: 'Geography', badge: '🧭', accent: '#ff6b3d', cats: ['geography', 'countries'], mode: 'geography' },
  { slug: 'countries', name: 'Countries', badge: '🌍', accent: '#38bdf8', cats: ['countries', 'geography'], mode: 'geography' },
  { slug: 'history', name: 'History', badge: '🏛️', accent: '#d97706', cats: ['history'], mode: 'unlimited' },
  { slug: 'science', name: 'Science', badge: '🔬', accent: '#22d3ee', cats: ['science'], mode: 'unlimited' },
  { slug: 'space', name: 'Space', badge: '🚀', accent: '#818cf8', cats: ['space'], mode: 'unlimited' },
  { slug: 'music', name: 'Music', badge: '🎵', accent: '#f472b6', cats: ['music'], mode: 'unlimited' },
  { slug: 'animals', name: 'Animals', badge: '🦊', accent: '#4ade80', cats: ['animals', 'nature'], mode: 'unlimited' },
  { slug: 'food', name: 'Food & Drink', badge: '🍜', accent: '#fb923c', cats: ['food'], mode: 'unlimited' },
  { slug: 'words', name: 'Words & Language', badge: '✒️', accent: '#7d9cff', cats: ['words'], mode: 'lexicon' },
  { slug: 'pokemon', name: 'PokéKrillion', badge: '⚡', accent: '#facc15', cats: ['pokemon'], mode: 'unlimited' },
  { slug: 'minecraft', name: 'Minellion (Minecraft)', badge: '⛏️', accent: '#34d399', cats: ['minecraft'], mode: 'unlimited' },
  { slug: 'basketball', name: 'Basketball', badge: '🏀', accent: '#f97316', cats: ['basketball', 'nba'], mode: 'sports' },
  { slug: 'nba', name: 'Curryillion (NBA)', badge: '🏆', accent: '#ef4444', cats: ['nba', 'basketball'], mode: 'sports' },
  { slug: 'nfl', name: 'NFL Gridiron', badge: '🏈', accent: '#a855f7', cats: ['nfl'], mode: 'sports' },
  { slug: 'soccer', name: 'Footbillion (Soccer)', badge: '⚽', accent: '#10b981', cats: ['soccer'], mode: 'sports' },
  { slug: 'college', name: 'Kegillion (College)', badge: '🎓', accent: '#e879f9', cats: ['college'], mode: 'unlimited' },
  { slug: 'medicine', name: 'Medical Krillion', badge: '🩺', accent: '#fb7185', cats: ['medicine'], mode: 'unlimited' },
  { slug: 'christmas', name: 'Holiday / Christmas', badge: '🎄', accent: '#f87171', cats: ['christmas'], mode: 'unlimited' }
];

function isGeometryDashPrompt(p: { id?: string; cat?: string; text?: string } | null | undefined): boolean {
  if (!p) return false;
  const id = String(p.id || '').toLowerCase();
  const cat = String(p.cat || '').toLowerCase();
  const text = String(p.text || '');
  return cat === 'geometry-dash' || id.startsWith('gd-') || /geometry\s*dash/i.test(text);
}

type ModalScreen = 'none' | 'menu' | 'settings' | 'packs' | 'archive' | 'buddies' | 'faq' | 'library';
type DivePhase = 'intro' | 'preview' | 'answering' | 'feedback' | 'done';

export interface KrillionGameProps {
  ambientFaded?: boolean;
  surroundColor?: string;
  surroundAccent?: string;
}

export const KrillionGame: React.FC<KrillionGameProps> = ({
  ambientFaded = false,
  surroundColor,
  surroundAccent
}) => {
  const stageHostRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<KrillionDescentEngine | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [ccBank, setCcBank] = useState<KrillionCCBank | null>(null);
  const [liveToday, setLiveToday] = useState<KrillionCCBank['today'] | null>(null);
  const [liveApiReachable, setLiveApiReachable] = useState<boolean>(() => !isStaticHostEnv());
  const [bankLoading, setBankLoading] = useState(true);
  const [prefs, setPrefs] = useState<KrillionPrefs>(loadPrefs);
  const [stats, setStats] = useState<KrillionStats>(loadStats);
  const [muted, setMuted] = useState(() => krillionAudio.isMuted());

  const [activeGame, setActiveGame] = useState<KrillionGameSet | null>(null);
  const [phase, setPhase] = useState<DivePhase>('intro');
  const [roundIdx, setRoundIdx] = useState(0);
  const [results, setResults] = useState<KrillionRoundResult[]>([]);
  const [totalScore, setTotalScore] = useState(0);

  // Answering timer & feedback states
  const [previewLeft, setPreviewLeft] = useState(3);
  const [timeLeftMs, setTimeLeftMs] = useState(ROUND_SECONDS * 1000);
  const [inputVal, setInputVal] = useState('');
  const [isCheckingAnswer, setIsCheckingAnswer] = useState(false);
  const [correction, setCorrection] = useState<{ from: string; to: string; tier: KrillionTierId; score: number; quip?: string; ccConfirm?: boolean } | null>(null);
  const [rejectMsg, setRejectMsg] = useState<string | null>(null);
  const [rejectShake, setRejectShake] = useState(false);
  const [plungeSettled, setPlungeSettled] = useState(false);

  // Done screen interactions
  const [copiedShare, setCopiedShare] = useState(false);
  const [expandedCatchId, setExpandedCatchId] = useState<string | null>(null);
  const [answerSearchByRound, setAnswerSearchByRound] = useState<Record<string, string>>({});

  // Modals & Q&A Library
  const [modal, setModal] = useState<ModalScreen>('none');
  const [libraryFilter, setLibraryFilter] = useState<'all' | KrillionModeId>('all');
  const [libraryQuery, setLibraryQuery] = useState('');
  const [expandedLibKey, setExpandedLibKey] = useState<string | null>(null);
  const [archiveShowLimit, setArchiveShowLimit] = useState(24);
  const [unlimitedShowLimit, setUnlimitedShowLimit] = useState(24);

  const roundResolvedRef = useRef(false);
  const checkingRef = useRef(false);
  const roundIdxRef = useRef(0);
  const resultsRef = useRef<KrillionRoundResult[]>([]);
  const scoreRef = useRef(0);
  const inputValRef = useRef('');
  const seenCcIdsRef = useRef<string[]>([]);
  const liveApiReachableRef = useRef<boolean>(!isStaticHostEnv());

  roundIdxRef.current = roundIdx;
  resultsRef.current = results;
  scoreRef.current = totalScore;
  inputValRef.current = inputVal;
  liveApiReachableRef.current = liveApiReachable;

  // Load complete krillion.cc bank + refresh live daily dive when API backend returns JSON
  useEffect(() => {
    let cancelled = false;

    const loadCcBank = fetch(resolveAssetUrl('krillion/cc-bank.json'))
      .then(r => (r.ok ? r.json() : null))
      .then((data: KrillionCCBank | null) => {
        if (!cancelled && data && Array.isArray(data.prompts)) {
          setCcBank({
            ...data,
            prompts: data.prompts.filter(p => !isGeometryDashPrompt(p))
          });
        }
      })
      .catch(() => {});

    const loadLiveDaily = fetch(resolveKrillionApiUrl('/api/krillion/deal?mode=daily'), {
      signal: AbortSignal.timeout(3500)
    })
      .then(async r => {
        const ct = (r.headers.get('content-type') || '').toLowerCase();
        if (!r.ok || !ct.includes('json')) return null;
        return (await r.json()) as KrillionCCBank['today'] | null;
      })
      .then(data => {
        if (cancelled) return;
        if (data && Array.isArray(data.prompts) && data.prompts.length > 0) {
          liveApiReachableRef.current = true;
          setLiveApiReachable(true);
          setLiveToday({
            ...data,
            prompts: data.prompts.filter(p => !isGeometryDashPrompt(p))
          });
        } else if (isStaticHostEnv()) {
          liveApiReachableRef.current = false;
          setLiveApiReachable(false);
        }
      })
      .catch(() => {
        if (!cancelled && isStaticHostEnv()) {
          liveApiReachableRef.current = false;
          setLiveApiReachable(false);
        }
      });

    Promise.allSettled([loadCcBank, loadLiveDaily]).finally(() => {
      if (!cancelled) setBankLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const catToMode = useCallback((cat: string, source?: string): KrillionModeId => {
    const c = (cat || '').toLowerCase();
    const s = (source || '').toLowerCase();
    if (c === 'film' || c === 'books-film' || s.includes('movies')) return 'movies';
    if (['sport', 'nfl', 'nba', 'soccer', 'basketball'].includes(c) || s.includes('sports') || s.includes('nfl') || s.includes('nba') || s.includes('soccer') || s.includes('basketball')) return 'sports';
    if (c === 'geography' || c === 'countries' || s.includes('geography') || s.includes('countries')) return 'geography';
    if (c === 'words' || s.includes('words')) return 'lexicon';
    return 'unlimited';
  }, []);

  // Lookup map of krillion.cc prompts by id for attaching stored answers to live daily deals
  const ccPromptById = useMemo(() => {
    const map = new Map<string, KrillionCCBank['prompts'][number]>();
    if (ccBank?.prompts) {
      for (const p of ccBank.prompts) map.set(p.id, p);
    }
    return map;
  }, [ccBank]);

  // Build unified catalog of playable 7-round games exclusively from krillion.cc data
  const allGames = useMemo<KrillionGameSet[]>(() => {
    const list: KrillionGameSet[] = [];
    if (!ccBank) return list;

    const toRound = (p: { id: string; cat?: string; text: string; source?: string; a?: KrillionPromptRound['a'] }, idx: number): KrillionPromptRound => {
      const bankEntry = ccPromptById.get(p.id);
      const rawA = p.a && p.a.length > 0 ? p.a : bankEntry?.a || [];
      return {
        id: `${p.id}-${idx}`,
        ccId: p.id,
        ccCat: p.cat || bankEntry?.cat || 'general',
        ccSource: p.source || bankEntry?.source,
        text: p.text,
        a: enrichRoundAnswers(p.text, rawA)
      };
    };

    const todaySrc = liveToday || ccBank.today;
    if (todaySrc && Array.isArray(todaySrc.prompts) && todaySrc.prompts.length > 0) {
      list.push({
        id: `daily-${todaySrc.dive}`,
        mode: 'daily',
        gameNumber: todaySrc.dive,
        title: `Dive #${todaySrc.dive}`,
        date: todaySrc.day,
        rounds: todaySrc.prompts.slice(0, ROUNDS_PER_DIVE).map((p, i) => toRound(p, i))
      });
    }

    // All finished Archive Dives from krillion.cc (newest first)
    const sortedArchive = [...(ccBank.archive || [])].sort((a, b) => b.dive - a.dive);
    for (const d of sortedArchive) {
      if (!Array.isArray(d.prompts) || d.prompts.length === 0) continue;
      list.push({
        id: `archive-${d.dive}`,
        mode: 'archive',
        gameNumber: d.dive,
        title: `Dive #${d.dive}`,
        date: d.day,
        rounds: d.prompts.slice(0, ROUNDS_PER_DIVE).map((p, i) => toRound(p, i))
      });
    }

    // Chunk playable krillion.cc prompts into 7-prompt Unlimited & Themed dives
    // When offline/static-host (liveApiReachable === false), prioritize prompts with offline answers
    const bucketByMode: Record<'unlimited' | 'movies' | 'sports' | 'geography' | 'lexicon', KrillionCCBank['prompts']> = {
      unlimited: [],
      movies: [],
      sports: [],
      geography: [],
      lexicon: []
    };
    const playablePrompts = liveApiReachable
      ? ccBank.prompts
      : ccBank.prompts.filter(p => enrichRoundAnswers(p.text, p.a || []).length > 0);

    for (const p of playablePrompts) {
      const m = catToMode(p.cat, p.source);
      if (m === 'movies' || m === 'sports' || m === 'geography' || m === 'lexicon') {
        bucketByMode[m].push(p);
      } else {
        bucketByMode.unlimited.push(p);
      }
    }

    const prefixMap: Record<'unlimited' | 'movies' | 'sports' | 'geography' | 'lexicon', string> = {
      unlimited: 'Unlimited',
      movies: 'At the Movies',
      sports: 'Sports',
      geography: 'Geography',
      lexicon: 'Words & Language'
    };

    (['unlimited', 'movies', 'sports', 'geography', 'lexicon'] as const).forEach(m => {
      const items = bucketByMode[m];
      let num = 1;
      for (let i = 0; i + ROUNDS_PER_DIVE <= items.length; i += ROUNDS_PER_DIVE) {
        const chunk = items.slice(i, i + ROUNDS_PER_DIVE);
        list.push({
          id: `cc-${m}-${num}`,
          mode: m,
          gameNumber: num,
          title: `${prefixMap[m]} #${num}`,
          rounds: chunk.map((p, rIdx) => toRound(p, rIdx))
        });
        num++;
      }
    });

    return list;
  }, [ccBank, liveToday, liveApiReachable, ccPromptById, catToMode]);

  // Flat unique Q&A list across all krillion.cc prompts
  const allPromptsFlat = useMemo(() => {
    const out: Array<{ key: string; mode: KrillionModeId; gameTitle: string; round: KrillionPromptRound }> = [];
    if (!ccBank) return out;
    for (let i = 0; i < ccBank.prompts.length; i++) {
      const p = ccBank.prompts[i];
      const mode = p.source === 'daily-archive' ? 'archive' : catToMode(p.cat, p.source);
      const packLabel = p.cat ? p.cat.replace(/-/g, ' ') : 'krillion.cc';
      out.push({
        key: `cc-${p.id}-${i}`,
        mode,
        gameTitle: `krillion.cc · ${packLabel}`,
        round: {
          id: p.id,
          ccId: p.id,
          ccCat: p.cat,
          ccSource: p.source,
          text: p.text,
          a: enrichRoundAnswers(p.text, p.a || [])
        }
      });
    }
    return out;
  }, [ccBank, catToMode]);

  const promptsByMode = useMemo(() => {
    const map: Record<KrillionModeId, Array<{ key: string; mode: KrillionModeId; gameTitle: string; round: KrillionPromptRound }>> = {
      daily: [],
      unlimited: [],
      archive: [],
      movies: [],
      sports: [],
      geography: [],
      lexicon: []
    };
    const todaySrc = liveToday || ccBank?.today;
    if (todaySrc?.prompts) {
      todaySrc.prompts.forEach((p, idx) => {
        const found = ccPromptById.get(p.id);
        const rawA = (p.a && p.a.length > 0 ? p.a : found?.a) || [];
        map.daily.push({
          key: `today-${p.id}-${idx}`,
          mode: 'daily',
          gameTitle: `Daily Dive #${todaySrc.dive}`,
          round: {
            id: p.id,
            ccId: p.id,
            ccCat: p.cat,
            text: p.text,
            a: enrichRoundAnswers(p.text, rawA)
          }
        });
      });
    }
    for (const item of allPromptsFlat) {
      map[item.mode].push(item);
    }
    return map;
  }, [allPromptsFlat, liveToday, ccBank, ccPromptById]);

  const filteredLibraryPrompts = useMemo(() => {
    if (modal !== 'library') return [];
    const base = libraryFilter === 'all' ? allPromptsFlat : promptsByMode[libraryFilter];
    const q = libraryQuery.trim().toLowerCase();
    if (!q) return base.slice(0, 80);

    const matched: typeof base = [];
    for (let i = 0; i < base.length && matched.length < 100; i++) {
      const item = base[i];
      if (
        item.round.text.toLowerCase().includes(q) ||
        (item.round.ccCat && item.round.ccCat.toLowerCase().includes(q)) ||
        item.round.a.some(ans => ans[0].toLowerCase().includes(q))
      ) {
        matched.push(item);
      }
    }
    return matched;
  }, [modal, libraryFilter, libraryQuery, allPromptsFlat, promptsByMode]);

  // Select Daily Dive once loaded
  useEffect(() => {
    if (!activeGame && allGames.length > 0) {
      const daily = allGames.find(g => g.mode === 'daily') || allGames[0];
      setActiveGame(daily);
    }
  }, [allGames, activeGame]);

  // Save prefs
  useEffect(() => {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {}
    engineRef.current?.setBuddy(prefs.buddyId);
  }, [prefs]);

  useEffect(() => {
    return krillionAudio.subscribeMute(() => setMuted(krillionAudio.isMuted()));
  }, []);

  // Ensure VT323 font loads cleanly even under relative base paths
  useEffect(() => {
    const id = 'kr-vt323-font-override';
    if (typeof document === 'undefined' || document.getElementById(id)) return;
    const style = document.createElement('style');
    style.id = id;
    style.textContent = `@font-face{font-family:'VT323Krillion';src:url('${resolveAssetUrl('krillion/fonts/vt323.woff2')}') format('woff2');font-weight:400;font-style:normal;font-display:swap;}`;
    document.head.appendChild(style);
  }, []);

  // Guarantee plunge always settles so feedback screen can never freeze
  useEffect(() => {
    if (phase !== 'feedback' || plungeSettled) return;
    const id = window.setTimeout(() => setPlungeSettled(true), 5600);
    return () => clearTimeout(id);
  }, [phase, plungeSettled]);

  // Mount Canvas Descent Engine once
  useEffect(() => {
    if (!stageHostRef.current) return;
    const eng = new KrillionDescentEngine(stageHostRef.current);
    eng.setBuddy(prefs.buddyId);
    engineRef.current = eng;
    return () => {
      eng.destroy();
      engineRef.current = null;
    };
  }, []);

  // Sync mode banner with engine
  useEffect(() => {
    if (!activeGame || !engineRef.current) return;
    const meta = PACK_META[activeGame.mode];
    const sub =
      activeGame.mode === 'daily'
        ? '7 prompts · 25 seconds each · rarer answers sink deeper'
        : `${activeGame.title} · 7 prompts · 25 seconds each`;
    engineRef.current.setModeBanner(meta.tagline, sub);
  }, [activeGame]);

  const hydrateRound = useCallback(
    (r: KrillionPromptRound): KrillionPromptRound => r,
    []
  );

  const startGameObject = useCallback(
    (game: KrillionGameSet) => {
      const hydrated: KrillionGameSet = {
        ...game,
        rounds: game.rounds.map(hydrateRound)
      };
      setActiveGame(hydrated);
      setModal('none');
      setPhase('intro');
      setRoundIdx(0);
      setResults([]);
      setTotalScore(0);
      setInputVal('');
      setCorrection(null);
      setRejectMsg(null);
      setPlungeSettled(false);
      setExpandedCatchId(null);
      engineRef.current?.intro();
    },
    [hydrateRound]
  );

  const launchCcPackDive = useCallback(
    async (pack: CCPackDefinition) => {
      let rounds: KrillionPromptRound[] = [];
      if (liveApiReachableRef.current) {
        try {
          const recent = seenCcIdsRef.current.slice(-200).join(',');
          const url = resolveKrillionApiUrl(
            `/api/krillion/deal?mode=pack&pack=${encodeURIComponent(pack.slug)}${recent ? `&recent=${encodeURIComponent(recent)}` : ''}`
          );
          const r = await fetch(url, { signal: AbortSignal.timeout(3500) });
          const ct = (r.headers.get('content-type') || '').toLowerCase();
          if (r.ok && ct.includes('json')) {
            const data = await r.json();
            if (Array.isArray(data?.prompts) && data.prompts.length >= ROUNDS_PER_DIVE) {
              rounds = data.prompts.slice(0, ROUNDS_PER_DIVE).map((p: any, i: number) => {
                const found = ccPromptById.get(p.id);
                if (!seenCcIdsRef.current.includes(p.id)) seenCcIdsRef.current.push(p.id);
                const rawA = (Array.isArray(p.a) && p.a.length > 0 ? p.a : found?.a) || [];
                return {
                  id: `${p.id}-${i}`,
                  ccId: p.id,
                  ccCat: p.cat || found?.cat || pack.slug,
                  text: p.text,
                  a: enrichRoundAnswers(p.text, rawA)
                };
              });
            }
          } else if (isStaticHostEnv()) {
            liveApiReachableRef.current = false;
            setLiveApiReachable(false);
          }
        } catch {}
      }

      if (rounds.length < ROUNDS_PER_DIVE && ccBank?.prompts) {
        const catSet = new Set(pack.cats);
        const allInPack = ccBank.prompts.filter(
          p => catSet.has((p.cat || '').toLowerCase()) || p.source === `pack:${pack.slug}`
        );
        const withAnswers = allInPack
          .map(p => ({ p, a: enrichRoundAnswers(p.text, p.a || []) }))
          .filter(x => x.a.length > 0);
        const chosen = withAnswers.length >= ROUNDS_PER_DIVE
          ? [...withAnswers].sort(() => Math.random() - 0.5).slice(0, ROUNDS_PER_DIVE)
          : [
              ...withAnswers,
              ...allInPack
                .filter(p => !withAnswers.some(w => w.p.id === p.id))
                .map(p => ({ p, a: enrichRoundAnswers(p.text, p.a || []) }))
            ]
              .sort(() => Math.random() - 0.5)
              .slice(0, ROUNDS_PER_DIVE);

        rounds = chosen.map(({ p, a }, i) => ({
          id: `${p.id}-${i}`,
          ccId: p.id,
          ccCat: p.cat,
          text: p.text,
          a
        }));
      }

      if (rounds.length > 0) {
        const num = Math.floor(1 + Math.random() * 999);
        startGameObject({
          id: `ccpack-${pack.slug}-${Date.now()}`,
          mode: pack.mode,
          gameNumber: num,
          title: `${pack.name} #${num}`,
          ccPackSlug: pack.slug,
          rounds
        });
      }
    },
    [ccBank, ccPromptById, startGameObject]
  );

  const launchModeShuffle = useCallback(
    async (modeId: KrillionModeId | 'all' = 'all') => {
      if ((modeId === 'all' || modeId === 'unlimited') && liveApiReachableRef.current) {
        try {
          const recent = seenCcIdsRef.current.slice(-200).join(',');
          const url = resolveKrillionApiUrl(
            `/api/krillion/deal?mode=unlimited${recent ? `&recent=${encodeURIComponent(recent)}` : ''}`
          );
          const r = await fetch(url, { signal: AbortSignal.timeout(3500) });
          const ct = (r.headers.get('content-type') || '').toLowerCase();
          if (r.ok && ct.includes('json')) {
            const data = await r.json();
            if (Array.isArray(data?.prompts)) {
              const cleanPrompts = data.prompts.filter((p: any) => !isGeometryDashPrompt(p));
              if (cleanPrompts.length >= ROUNDS_PER_DIVE) {
                const num = Math.floor(100 + Math.random() * 899);
                startGameObject({
                  id: `shuffle-cc-${Date.now()}`,
                  mode: 'unlimited',
                  gameNumber: num,
                  title: `Unlimited #${num}`,
                  rounds: cleanPrompts.slice(0, ROUNDS_PER_DIVE).map((p: any, rIdx: number) => {
                    const found = ccPromptById.get(p.id);
                    if (!seenCcIdsRef.current.includes(p.id)) seenCcIdsRef.current.push(p.id);
                    const rawA = (Array.isArray(p.a) && p.a.length > 0 ? p.a : found?.a) || [];
                    return {
                      id: `${p.id}-${rIdx}`,
                      ccId: p.id,
                      ccCat: p.cat || found?.cat,
                      text: p.text,
                      a: enrichRoundAnswers(p.text, rawA)
                    };
                  })
                });
                return;
              }
            }
          } else if (isStaticHostEnv()) {
            liveApiReachableRef.current = false;
            setLiveApiReachable(false);
          }
        } catch {}
      }

      const rawSource = modeId === 'all' ? allPromptsFlat : promptsByMode[modeId];
      const populatedSource = rawSource.filter(item => item.round.a.length > 0);
      const source = populatedSource.length >= ROUNDS_PER_DIVE ? populatedSource : rawSource;
      if (source.length < ROUNDS_PER_DIVE) return;
      const pickedIdx = new Set<number>();
      while (pickedIdx.size < ROUNDS_PER_DIVE) {
        pickedIdx.add(Math.floor(Math.random() * source.length));
      }
      const picked = Array.from(pickedIdx).map((idx, rIdx) => ({
        ...source[idx].round,
        id: `${source[idx].round.id}-${rIdx}`
      }));
      const num = Math.floor(100 + Math.random() * 899);
      const targetMode: KrillionModeId = modeId === 'all' ? 'unlimited' : modeId;
      startGameObject({
        id: `shuffle-${targetMode}-${Date.now()}`,
        mode: targetMode,
        gameNumber: num,
        title: modeId === 'all' ? `Shuffle #${num}` : `${PACK_META[targetMode].name} Shuffle #${num}`,
        rounds: picked
      });
    },
    [allPromptsFlat, promptsByMode, ccPromptById, startGameObject]
  );

  const launchShuffleDive = useCallback(() => {
    void launchModeShuffle('all');
  }, [launchModeShuffle]);

  const launchRound = useCallback((idx: number, game: KrillionGameSet) => {
    const prompt = game.rounds[idx];
    if (!prompt) return;
    roundResolvedRef.current = false;
    checkingRef.current = false;
    setIsCheckingAnswer(false);
    setRoundIdx(idx);
    setPhase('preview');
    setPreviewLeft(2);
    setTimeLeftMs(ROUND_SECONDS * 1000);
    setInputVal('');
    setCorrection(null);
    setRejectMsg(null);
    setPlungeSettled(false);
    engineRef.current?.setUrgency(0);
    engineRef.current?.descendToRound(idx, prompt.text, idx === 0 ? 1800 : 1500);
  }, []);

  const handleBeginDescent = () => {
    if (!activeGame) return;
    krillionAudio.unlock();
    krillionAudio.play('begin');
    setResults([]);
    setTotalScore(0);
    launchRound(0, activeGame);
  };

  // Preview countdown -> Answering
  useEffect(() => {
    if (phase !== 'preview') return;
    const start = performance.now();
    const iv = window.setInterval(() => {
      const elapsed = performance.now() - start;
      const rem = Math.max(0, PREVIEW_MS - elapsed);
      setPreviewLeft(Math.max(1, Math.ceil(rem / 1000)));
      if (elapsed >= PREVIEW_MS) {
        clearInterval(iv);
        setPhase('answering');
        setTimeLeftMs(ROUND_SECONDS * 1000);
        requestAnimationFrame(() => inputRef.current?.focus());
      }
    }, 80);
    return () => clearInterval(iv);
  }, [phase]);

  const finishRoundWithOutcome = useCallback(
    (outcome: KrillionRoundResult) => {
      if (roundResolvedRef.current) return;
      roundResolvedRef.current = true;
      const nextScore = scoreRef.current + outcome.score;
      const nextResults = [...resultsRef.current, outcome];
      setResults(nextResults);
      setTotalScore(nextScore);
      setPhase('feedback');
      setPlungeSettled(false);
      setCorrection(null);
      setRejectMsg(null);
      engineRef.current?.setUrgency(0);

      const tierInfo = outcome.tier ? TIERS[outcome.tier] : null;
      const subText =
        outcome.quip ??
        (tierInfo
          ? tierInfo.blurb
          : outcome.rawAnswer
          ? 'never made it onto the reef.'
          : 'the clock beat you to it.');

      engineRef.current?.plunge(
        {
          answerText: outcome.answer ?? outcome.rawAnswer ?? '',
          tier: outcome.tier,
          points: outcome.score,
          newScore: nextScore,
          sub: subText
        },
        () => {
          setPlungeSettled(true);
        }
      );

      // Persist stats if this was the final round
      if (activeGame && nextResults.length >= activeGame.rounds.length) {
        setStats(prev => {
          const already = Boolean(prev.completedIds[activeGame.id]);
          const next: KrillionStats = {
            gamesPlayed: already ? prev.gamesPlayed : prev.gamesPlayed + 1,
            currentStreak: already ? prev.currentStreak : prev.currentStreak + 1,
            bestScore: Math.max(prev.bestScore, nextScore),
            totalScore: already ? prev.totalScore : prev.totalScore + nextScore,
            completedIds: {
              ...prev.completedIds,
              [activeGame.id]: {
                score: Math.max(prev.completedIds[activeGame.id]?.score || 0, nextScore),
                results: nextResults,
                completedAt: new Date().toISOString()
              }
            }
          };
          try {
            localStorage.setItem(STATS_KEY, JSON.stringify(next));
          } catch {}
          return next;
        });
      }
    },
    [activeGame]
  );

  const checkLiveKrillionAnswer = useCallback(
    async (
      ccId: string,
      answerText: string,
      confirm: boolean
    ): Promise<
      | { kind: 'scored'; display: string; tier: KrillionTierId; score: number; quip?: string }
      | { kind: 'suggest'; suggestion: string }
      | { kind: 'refused'; reason: string }
      | { kind: 'unavailable' }
    > => {
      if (!liveApiReachableRef.current) return { kind: 'unavailable' };
      try {
        const res = await fetch(resolveKrillionApiUrl('/api/krillion/answer'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ promptId: ccId, answer: answerText, confirm }),
          signal: AbortSignal.timeout(4500)
        });
        const ct = (res.headers.get('content-type') || '').toLowerCase();
        if (!res.ok || !ct.includes('json')) {
          if (isStaticHostEnv() || !ct.includes('json')) {
            liveApiReachableRef.current = false;
            setLiveApiReachable(false);
          }
          return { kind: 'unavailable' };
        }
        const data = await res.json();
        if (data?.status === 'scored') {
          const tier = CC_TIER_BY_INDEX[Number(data.tier)] ?? 'schooler';
          const score = typeof data.points === 'number' ? data.points : TIERS[tier].score;
          const quip =
            typeof data.others === 'number'
              ? data.others === 0
                ? 'first diver on krillion.cc to land this!'
                : `${data.others.toLocaleString()} krillion.cc diver${data.others === 1 ? '' : 's'} gave this`
              : undefined;
          return {
            kind: 'scored',
            display: String(data.display || answerText),
            tier,
            score,
            quip
          };
        }
        if (data?.status === 'suggest' && typeof data.suggestion === 'string') {
          return { kind: 'suggest', suggestion: data.suggestion };
        }
        if (data?.status === 'refused') {
          return { kind: 'refused', reason: String(data.reason || "didn't register — try another answer") };
        }
      } catch {}
      return { kind: 'unavailable' };
    },
    []
  );

  // Answering timer countdown
  useEffect(() => {
    if (phase !== 'answering' || !activeGame) return;
    const t0 = performance.now();
    const total = ROUND_SECONDS * 1000;
    const iv = window.setInterval(() => {
      if (roundResolvedRef.current) {
        clearInterval(iv);
        return;
      }
      const elapsed = performance.now() - t0;
      const rem = Math.max(0, total - elapsed);
      setTimeLeftMs(rem);
      engineRef.current?.setUrgency(Math.min(1, elapsed / total));

      if (rem <= 0) {
        clearInterval(iv);
        const curIdx = roundIdxRef.current;
        const prompt = activeGame.rounds[curIdx];
        const trimmed = inputValRef.current.trim();
        if (!trimmed) {
          finishRoundWithOutcome({
            promptId: prompt.id,
            promptText: prompt.text,
            rawAnswer: '',
            answer: null,
            tier: null,
            score: 0
          });
          return;
        }
        // Check last typed text at buzzer via live krillion.cc (if reachable) or offline bank
        (async () => {
          if (prompt.ccId && liveApiReachableRef.current) {
            const live = await checkLiveKrillionAnswer(prompt.ccId, trimmed, true);
            if (roundResolvedRef.current || roundIdxRef.current !== curIdx) return;
            if (live.kind === 'scored') {
              finishRoundWithOutcome({
                promptId: prompt.id,
                promptText: prompt.text,
                rawAnswer: trimmed,
                answer: live.display,
                tier: live.tier,
                score: live.score,
                quip: live.quip
              });
              return;
            }
            if (live.kind === 'suggest') {
              const confirmed = await checkLiveKrillionAnswer(prompt.ccId, trimmed, true);
              if (roundResolvedRef.current || roundIdxRef.current !== curIdx) return;
              if (confirmed.kind === 'scored') {
                finishRoundWithOutcome({
                  promptId: prompt.id,
                  promptText: prompt.text,
                  rawAnswer: trimmed,
                  answer: confirmed.display,
                  tier: confirmed.tier,
                  score: confirmed.score,
                  quip: confirmed.quip
                });
                return;
              }
            }
          }
          if (roundResolvedRef.current || roundIdxRef.current !== curIdx) return;
          const match = matchKrillionAnswer(trimmed, prompt.a, true, {
            id: prompt.id,
            ccId: prompt.ccId,
            text: prompt.text,
            cat: prompt.ccCat
          });
          if (match) {
            finishRoundWithOutcome({
              promptId: prompt.id,
              promptText: prompt.text,
              rawAnswer: trimmed,
              answer: match.answer,
              tier: match.tier,
              score: match.score,
              quip: match.quip
            });
          } else {
            finishRoundWithOutcome({
              promptId: prompt.id,
              promptText: prompt.text,
              rawAnswer: trimmed,
              answer: null,
              tier: null,
              score: 0
            });
          }
        })();
      }
    }, 50);
    return () => clearInterval(iv);
  }, [phase, activeGame, finishRoundWithOutcome, checkLiveKrillionAnswer]);

  const handleSubmitAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phase !== 'answering' || !activeGame || roundResolvedRef.current || checkingRef.current) return;
    const curIdx = roundIdx;
    const prompt = activeGame.rounds[curIdx];
    const trimmed = inputVal.trim();
    if (!trimmed) {
      setRejectMsg('type an answer first!');
      setRejectShake(true);
      setTimeout(() => setRejectShake(false), 450);
      engineRef.current?.rejectFx();
      return;
    }

    const isConfirming = Boolean(correction && correction.from.toLowerCase() === trimmed.toLowerCase());

    // Confirm local offline correction if not a krillion.cc suggest confirm
    if (isConfirming && correction && !correction.ccConfirm) {
      if (inputRef.current) {
        engineRef.current?.submitFx(inputRef.current.getBoundingClientRect());
      }
      finishRoundWithOutcome({
        promptId: prompt.id,
        promptText: prompt.text,
        rawAnswer: trimmed,
        answer: correction.to,
        tier: correction.tier,
        score: correction.score,
        quip: correction.quip
      });
      return;
    }

    // Check offline/enriched bank immediately if live API is unreachable, or after live API if live refuses/unavailable
    let refusedReason: string | null = null;
    if (prompt.ccId && liveApiReachableRef.current) {
      checkingRef.current = true;
      setIsCheckingAnswer(true);
      try {
        const live = await checkLiveKrillionAnswer(
          prompt.ccId,
          trimmed,
          isConfirming || !prefs.answerCorrections
        );
        if (roundResolvedRef.current || roundIdxRef.current !== curIdx) return;

        if (live.kind === 'scored') {
          if (inputRef.current) {
            engineRef.current?.submitFx(inputRef.current.getBoundingClientRect());
          }
          finishRoundWithOutcome({
            promptId: prompt.id,
            promptText: prompt.text,
            rawAnswer: trimmed,
            answer: live.display,
            tier: live.tier,
            score: live.score,
            quip: live.quip
          });
          return;
        }

        if (live.kind === 'suggest') {
          if (!prefs.answerCorrections) {
            const auto = await checkLiveKrillionAnswer(prompt.ccId, trimmed, true);
            if (roundResolvedRef.current || roundIdxRef.current !== curIdx) return;
            if (auto.kind === 'scored') {
              if (inputRef.current) {
                engineRef.current?.submitFx(inputRef.current.getBoundingClientRect());
              }
              finishRoundWithOutcome({
                promptId: prompt.id,
                promptText: prompt.text,
                rawAnswer: trimmed,
                answer: auto.display,
                tier: auto.tier,
                score: auto.score,
                quip: auto.quip
              });
              return;
            }
          }
          setCorrection({
            from: trimmed,
            to: live.suggestion,
            tier: 'schooler',
            score: 30,
            ccConfirm: true
          });
          krillionAudio.play('submit_soft');
          return;
        }

        if (live.kind === 'refused') {
          // Record refusal reason, but still check local answer bank before rejecting!
          refusedReason = live.reason;
        }
      } finally {
        checkingRef.current = false;
        setIsCheckingAnswer(false);
      }
    }

    // Offline & enriched krillion.cc answer bank verification
    if (roundResolvedRef.current || roundIdxRef.current !== curIdx) return;
    const match = matchKrillionAnswer(
      trimmed,
      prompt.a,
      refusedReason ? false : prefs.answerCorrections,
      {
        id: prompt.id,
        ccId: prompt.ccId,
        text: prompt.text,
        cat: prompt.ccCat
      }
    );
    if (!match) {
      setRejectMsg(
        refusedReason ? `“${trimmed}”: ${refusedReason}` : `“${trimmed}” didn’t register — try another answer!`
      );
      setRejectShake(true);
      setTimeout(() => setRejectShake(false), 450);
      engineRef.current?.rejectFx();
      if (prefs.clearRejected) setInputVal('');
      return;
    }

    if (match.correctedFrom && prefs.answerCorrections) {
      setCorrection({
        from: match.correctedFrom,
        to: match.answer,
        tier: match.tier,
        score: match.score,
        quip: match.quip
      });
      krillionAudio.play('submit_soft');
      return;
    }

    if (inputRef.current) {
      engineRef.current?.submitFx(inputRef.current.getBoundingClientRect());
    }
    finishRoundWithOutcome({
      promptId: prompt.id,
      promptText: prompt.text,
      rawAnswer: trimmed,
      answer: match.answer,
      tier: match.tier,
      score: match.score,
      quip: match.quip
    });
  };

  const handleGiveUpRound = () => {
    if (phase !== 'answering' || !activeGame || roundResolvedRef.current) return;
    const prompt = activeGame.rounds[roundIdx];
    finishRoundWithOutcome({
      promptId: prompt.id,
      promptText: prompt.text,
      rawAnswer: inputVal.trim(),
      answer: null,
      tier: null,
      score: 0
    });
  };

  const handleNextOrSurface = () => {
    if (!activeGame) return;
    const nextIdx = roundIdx + 1;
    if (nextIdx >= activeGame.rounds.length) {
      setPhase('done');
      engineRef.current?.finale();
    } else {
      krillionAudio.play('descend');
      launchRound(nextIdx, activeGame);
    }
  };

  const handleCopyResult = async () => {
    if (!activeGame) return;
    const text = buildKrillionShareText(
      activeGame.mode === 'daily' ? `Krillion #${activeGame.gameNumber}` : `Krillion ${activeGame.title}`,
      totalScore,
      results
    );
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2200);
  };

  const secLeft = Math.ceil(timeLeftMs / 1000);
  const timerHot = secLeft <= 6;
  const fuseScale = Math.max(0, Math.min(1, timeLeftMs / (ROUND_SECONDS * 1000)));
  const avgScore = stats.gamesPlayed > 0 ? Math.round(stats.totalScore / stats.gamesPlayed) : 0;

  return (
    <div
      className={`kr-shell${prefs.colorblind ? ' colorblind' : ''}${ambientFaded ? ' kr-faded' : ''}`}
      style={
        ambientFaded
          ? ({
              '--kr-surround': surroundColor || '#050a14',
              '--kr-surround-accent': surroundAccent || '#4de3ff'
            } as React.CSSProperties)
          : undefined
      }
    >
      <div className="ds-root" data-phase={phase === 'done' ? 'done' : phase}>
        {/* Deep-sea Engine Mount */}
        <div ref={stageHostRef} style={{ position: 'absolute', inset: 0 }} />
        {ambientFaded && <div className="kr-surround-fade" aria-hidden="true" />}

        {/* Hamburger Menu Button */}
        <button
          type="button"
          className="kr-menu-trigger"
          data-diving={phase !== 'intro' && phase !== 'done' ? 'true' : 'false'}
          aria-label="Open Krillion Menu"
          onClick={() => setModal('menu')}
        >
          <svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
            <path d="M2 3h16v3H2zm0 6h16v3H2zm0 6h16v3H2z" />
          </svg>
        </button>

        {/* Mute Toggle Button */}
        <button
          type="button"
          className={`ds-mute${muted ? ' off' : ''}`}
          aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
          onClick={() => krillionAudio.toggleMuted()}
          title={muted ? 'Sound OFF' : 'Sound ON'}
        >
          {muted ? (
            <svg viewBox="0 0 20 16" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
              <path d="M2 6h3l4-4v12l-4-4H2z" />
              <rect x="11" y="5" width="2" height="2" />
              <rect x="13" y="7" width="2" height="2" />
              <rect x="15" y="9" width="2" height="2" />
              <rect x="15" y="5" width="2" height="2" />
              <rect x="11" y="9" width="2" height="2" />
            </svg>
          ) : (
            <svg viewBox="0 0 20 16" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
              <path d="M2 6h3l4-4v12l-4-4H2z" />
              <rect x="11" y="6" width="2" height="4" />
              <rect x="15" y="3" width="2" height="10" />
            </svg>
          )}
        </button>

        {/* Quick Q&A Library top-right button when in Intro or Done */}
        {(phase === 'intro' || phase === 'done') && (
          <button
            type="button"
            onClick={() => setModal('library')}
            className="btn-quiet"
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
              zIndex: 30,
              fontSize: 15,
              padding: '6px 12px 4px'
            }}
          >
            Q&amp;A ANSWERS ({allPromptsFlat.length.toLocaleString()})
          </button>
        )}

        {/* Intro Phase Bottom Sheet */}
        {phase === 'intro' && activeGame && (
          <div className="ds-intro">
            <div className="ds-intro-inner">
              <details className="ds-howto">
                <summary>how to play</summary>
                <ul>
                  <li>7 prompts per dive. type one valid answer.</li>
                  <li>25 seconds per prompt.</li>
                  <li>rare answers score big. obvious ones float.</li>
                  <li>the pick that feels clever? everyone reached for it too.</li>
                  <li>every point sinks you 10 metres. 700m is the trench.</li>
                </ul>
              </details>

              <button
                type="button"
                className="ds-begin-btn"
                onClick={handleBeginDescent}
                disabled={bankLoading && !activeGame}
              >
                {bankLoading ? 'SOUNDING THE DEPTHS…' : '▼ BEGIN DESCENT ▼'}
              </button>

              <div className="ds-intro-meta">
                <span>
                  {activeGame.title.toLowerCase()} · streak {stats.currentStreak}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button type="button" onClick={() => setModal('archive')}>ARCHIVE ⟲</button>
                  <button type="button" onClick={() => setModal('packs')}>THEMED PACKS</button>
                  <button type="button" onClick={launchShuffleDive}>SHUFFLE ∞</button>
                  <button type="button" onClick={() => setModal('library')}>ALL Q&amp;As</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Preview Phase Pill */}
        {phase === 'preview' && (
          <div className="ds-preview-pill ds-px">
            ready your answer · dive in <b>{previewLeft}</b>
          </div>
        )}

        {/* Answering Phase Sonar & Input Dock */}
        {phase === 'answering' && (
          <>
            {correction && (
              <div className="ds-correction" role="status" aria-live="polite">
                <div className="ds-preview-pill ds-px ds-correction-panel">
                  <span>
                    “{correction.from}”
                    <span className="ds-correction-arrow"> → </span>
                    <b>“{correction.to}”</b>
                  </span>
                  <span className="ds-correction-hint">submit again to confirm · or edit</span>
                </div>
              </div>
            )}

            {rejectMsg && (
              <div className={`ds-reject${rejectShake ? ' ds-reject-shake' : ''}`}>
                {rejectMsg}
              </div>
            )}

            <div className={`ds-dock${timerHot ? ' hot' : ''}`}>
              <form className="ds-dock-inner" onSubmit={handleSubmitAnswer}>
                <div className="ds-sonar-wrap">
                  <div className="ds-sonar-scope">
                    <div className="ds-sweep" />
                    <div className={`ds-time-digits${timerHot ? ' hot' : ''}`}>{secLeft}</div>
                  </div>
                </div>

                <div className="ds-input-col">
                  <input
                    ref={inputRef}
                    type="text"
                    className="ds-input"
                    value={inputVal}
                    maxLength={120}
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck={false}
                    placeholder="type a rare answer…"
                    onChange={ev => {
                      setInputVal(ev.target.value);
                      if (correction) setCorrection(null);
                      if (rejectMsg) setRejectMsg(null);
                      if (inputRef.current) {
                        const r = inputRef.current.getBoundingClientRect();
                        engineRef.current?.typeFx(r.left + Math.min(r.width - 10, 12 + ev.target.value.length * 10), r.top);
                      }
                    }}
                  />
                  <div className="ds-fuse">
                    <div className="ds-fuse-fill" style={{ transform: `scaleX(${fuseScale})` }} />
                  </div>
                </div>

                <button type="submit" className="ds-dive-btn" disabled={isCheckingAnswer}>
                  {isCheckingAnswer ? '…' : 'DIVE'}
                </button>
                <button
                  type="button"
                  onClick={handleGiveUpRound}
                  className="btn-quiet"
                  style={{ fontSize: 15, padding: '10px 10px 8px' }}
                  title="Skip / Reveal Round"
                >
                  PASS
                </button>
              </form>
            </div>
          </>
        )}

        {/* Feedback Next Round / Surface Button */}
        {phase === 'feedback' && plungeSettled && activeGame && (
          <div className="ds-next-wrap">
            <button type="button" className="ds-next-btn" onClick={handleNextOrSurface}>
              {roundIdx + 1 >= activeGame.rounds.length ? 'SURFACE →' : 'DESCEND FURTHER →'}
            </button>
          </div>
        )}

        {/* Done / Summary Screen */}
        {phase === 'done' && activeGame && (
          <div className="ds-done">
            <div className="ds-done-inner flex flex-col gap-7 pb-10">
              <div>
                <div className="flex items-baseline justify-between">
                  <span className="ds-done-krill">KRILLION</span>
                  <span className="text-[16px] tracking-[0.12em] text-[#7d93b8] uppercase">
                    {activeGame.title} complete
                  </span>
                </div>

                <div className="flex items-baseline gap-3 mt-3">
                  <span className="text-[64px] leading-none text-[#e8f1ff] tabular-nums">{totalScore}</span>
                  <span className="text-[20px] text-[#4de3ff] tabular-nums">
                    -{(totalScore * 10).toLocaleString()}m
                  </span>
                </div>

                <p className="text-[18px] text-[#7d93b8] mt-1">
                  {bandForScore(totalScore).verdict}
                </p>
              </div>

              {/* Dive Log Vertical Chart */}
              <div>
                <p className="fathom mb-3">
                  <span>dive log</span>
                  <span className="fathom-depth">deeper = rarer</span>
                </p>
                <div className="relative h-56">
                  {[0, 0.25, 0.5, 0.75, 1].map(lvl => (
                    <div key={lvl}>
                      <div
                        className="absolute left-8 right-0 border-t border-dashed"
                        style={{ top: `${lvl * 100}%`, borderColor: 'var(--hairline)', opacity: lvl === 0 ? 1 : 0.5 }}
                      />
                      <span
                        className="absolute left-0 text-[13px] text-[#7d93b8]/70 tabular-nums -translate-y-1/2"
                        style={{ top: `${lvl * 100}%` }}
                      >
                        {lvl === 0 ? '0m' : `-${Math.round(lvl * 100)}`}
                      </span>
                    </div>
                  ))}
                  <div className="absolute inset-y-0 left-10 right-0 grid grid-cols-7">
                    {results.map((r, i) => {
                      const tier = r.tier ? TIERS[r.tier] : null;
                      const d = tier ? tier.depth : 0.04;
                      const color = tier ? tier.color : 'var(--tier-miss)';
                      return (
                        <div key={`${r.promptId}-${i}`} className="relative">
                          <div
                            className="absolute left-1/2 -translate-x-1/2 w-px"
                            style={{
                              top: 0,
                              height: `calc(${d * 100}% - 10px)`,
                              background: `linear-gradient(180deg, transparent, ${color})`,
                              opacity: 0.55
                            }}
                          />
                          <div
                            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
                            style={{ top: `${d * 100}%` }}
                            title={`Round ${i + 1}: ${r.answer ?? r.rawAnswer ?? 'miss'} (+${r.score})`}
                          >
                            {tier ? (
                              <img
                                src={tier.sprite}
                                alt={tier.name}
                                style={{ width: 22, height: 22 }}
                                onError={e => {
                                  e.currentTarget.style.display = 'none';
                                }}
                              />
                            ) : (
                              <span className="inline-block w-3.5 h-3.5 bg-[#3d4f6e]" />
                            )}
                          </div>
                          <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[14px] text-[#7d93b8]">
                            {i + 1}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="h-4" />
              </div>

              {/* The Bearing (Score Bands) */}
              <section>
                <p className="fathom mb-1"><span>the bearing</span></p>
                <ul>
                  {SCORE_BANDS.map(b => {
                    const active = bandForScore(totalScore).min === b.min;
                    return (
                      <li
                        key={b.min}
                        className="flex items-center gap-3 px-1.5 py-1.5 border-b last:border-b-0"
                        style={{ borderColor: 'var(--hairline)' }}
                      >
                        <img
                          src={TIERS[b.tier].sprite}
                          alt={b.tier}
                          style={{ width: 18, height: 18 }}
                          onError={e => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                        <span className="text-[16px] w-16 shrink-0 tabular-nums" style={{ color: TIERS[b.tier].color }}>
                          {b.range}
                        </span>
                        <span className={`text-[17px] flex-1 ${active ? 'text-[#e8f1ff]' : 'text-[#7d93b8]/70'}`}>
                          {b.verdict}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </section>

              {/* Actions */}
              <div className="flex flex-col gap-3">
                <div className="flex gap-3">
                  <button type="button" onClick={handleCopyResult} className="btn-descend flex-1">
                    {copiedShare ? 'COPIED ✓' : 'COPY RESULT'}
                  </button>
                  <button type="button" onClick={() => startGameObject(activeGame)} className="btn-quiet">
                    REPLAY ↺
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={launchShuffleDive} className="btn-quiet">SHUFFLE ∞</button>
                  <button type="button" onClick={() => setModal('archive')} className="btn-quiet">ARCHIVE ⟲</button>
                  <button type="button" onClick={() => setModal('packs')} className="btn-quiet">THEMED PACKS →</button>
                  <button type="button" onClick={() => setModal('library')} className="btn-quiet">ALL Q&amp;As</button>
                </div>
              </div>

              {/* The Catch: Tap any round for EVERY ANSWER */}
              <section>
                <p className="fathom mb-1">
                  <span>the catch</span>
                  <span className="fathom-depth">tap a round for every answer</span>
                </p>
                <ul>
                  {activeGame.rounds.map((prompt, idx) => {
                    const res = results[idx];
                    const isOpen = expandedCatchId === prompt.id;
                    const q = (answerSearchByRound[prompt.id] || '').trim().toLowerCase();
                    const sortedAnswers = [...prompt.a].sort((a, b) => {
                      const order = { k: 0, d: 1, r: 2, s: 3, t: 4, p: 5 };
                      return order[a[1]] - order[b[1]];
                    });
                    const filteredAnswers = q
                      ? sortedAnswers.filter(a => a[0].toLowerCase().includes(q))
                      : sortedAnswers.slice(0, 120);

                    return (
                      <li key={prompt.id} className="py-2.5 border-b last:border-b-0" style={{ borderColor: 'var(--hairline)' }}>
                        <button
                          type="button"
                          onClick={() => setExpandedCatchId(isOpen ? null : prompt.id)}
                          className="flex items-center gap-3 w-full text-left cursor-pointer"
                        >
                          <span className="text-[15px] text-[#7d93b8]/70 w-4 shrink-0">{idx + 1}</span>
                          {res?.tier ? (
                            <img
                              src={TIERS[res.tier].sprite}
                              alt=""
                              style={{ width: 20, height: 20 }}
                              onError={e => {
                                e.currentTarget.style.display = 'none';
                              }}
                            />
                          ) : (
                            <span className="w-5 h-5 inline-block bg-[#3d4f6e]" />
                          )}
                          <div className="min-w-0 flex-1">
                            <p className="text-[15px] text-[#7d93b8] truncate uppercase tracking-[0.04em]">
                              {prompt.text}
                            </p>
                            <p className="text-[20px] text-[#e8f1ff] truncate">
                              {res?.answer ?? (res?.rawAnswer ? `“${res.rawAnswer}” (miss)` : '—')}
                            </p>
                          </div>
                          <span
                            className="text-[18px] tabular-nums"
                            style={{ color: res?.tier ? TIERS[res.tier].color : 'var(--tier-miss)' }}
                          >
                            {res?.score ?? 0}
                          </span>
                          <span className="text-[16px] text-[#7d93b8] w-4 text-center">{isOpen ? '−' : '+'}</span>
                        </button>

                        {isOpen && (
                          <div className="mt-2 ml-7 p-3 bg-[#0b1526]/90 border border-[#1b3050]">
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className="text-[14px] text-[#4de3ff] uppercase">
                                {prompt.a.length > 0
                                  ? `${prompt.a.length.toLocaleString()} archived krillion.cc answers`
                                  : 'Live krillion.cc answer bank'}
                              </span>
                              {prompt.a.length > 0 && (
                                <input
                                  type="text"
                                  value={answerSearchByRound[prompt.id] || ''}
                                  onChange={ev => setAnswerSearchByRound(prev => ({ ...prev, [prompt.id]: ev.target.value }))}
                                  placeholder="filter answers…"
                                  className="bg-[#050a14] border border-[#1b3050] px-2 py-0.5 text-[15px] text-[#e8f1ff] outline-none w-36"
                                />
                              )}
                            </div>
                            {prompt.a.length > 0 ? (
                              <div className="flex flex-wrap gap-1.5 max-h-56 overflow-y-auto pr-1">
                                {filteredAnswers.map(([ans, code, quip], ai) => {
                                  const tid = TIER_CODE_MAP[code];
                                  const t = TIERS[tid];
                                  return (
                                    <span
                                      key={`${ans}-${ai}`}
                                      title={quip || `${t.name} (+${t.score})`}
                                      className="px-2 py-0.5 text-[15px] border bg-[#101d33]"
                                      style={{ borderColor: t.color, color: t.color }}
                                    >
                                      {t.emoji} {ans}
                                    </span>
                                  );
                                })}
                                {!q && sortedAnswers.length > 120 && (
                                  <span className="text-[14px] text-[#7d93b8] px-1">
                                    + {(sortedAnswers.length - 120).toLocaleString()} more (type to search all)
                                  </span>
                                )}
                              </div>
                            ) : (
                              <p className="text-[15px] text-[#7d93b8]">
                                Every answer for this prompt is verified live directly against krillion.cc&apos;s official rarity engine.
                              </p>
                            )}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>

              {/* Logbook */}
              <section>
                <p className="fathom mb-2"><span>logbook</span></p>
                <p className="text-[17px] tracking-[0.08em] text-[#7d93b8] uppercase tabular-nums">
                  streak <span className="text-[#e8f1ff]">{stats.currentStreak}</span> · played{' '}
                  <span className="text-[#e8f1ff]">{stats.gamesPlayed}</span> · avg{' '}
                  <span className="text-[#e8f1ff]">{avgScore}</span> · best{' '}
                  <span className="text-[#e8f1ff]">{stats.bestScore}</span>
                </p>
              </section>
            </div>
          </div>
        )}

        {/* KRILLION DIALOGS (SiteMenu, Packs, Archive, Buddies, Settings, FAQ, All Q&A Library) */}
        {modal !== 'none' && (
          <div
            className="kr-modal-backdrop"
            onClick={e => {
              if (e.target === e.currentTarget) setModal('none');
            }}
          >
            <div className="kr-modal-box">
              <header className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <p className="text-[14px] tracking-[0.22em] text-[#4de3ff] uppercase">KRILLION</p>
                  <h2 className="text-[34px] leading-none uppercase text-[#e8f1ff]" style={{ textShadow: '-2px 1px #ff5d8fcc, 2px -1px #4de3ffb3' }}>
                    {modal === 'menu' && 'Menu'}
                    {modal === 'packs' && 'Themed Packs'}
                    {modal === 'archive' && 'Archive'}
                    {modal === 'buddies' && 'My Krillion'}
                    {modal === 'settings' && 'Settings'}
                    {modal === 'faq' && 'FAQ'}
                    {modal === 'library' && 'Questions & Answers'}
                  </h2>
                </div>
                <button type="button" className="kr-menu-close" aria-label="Close" onClick={() => setModal('none')}>
                  ×
                </button>
              </header>

              {modal !== 'menu' && (
                <button
                  type="button"
                  onClick={() => setModal('menu')}
                  className="mb-4 text-[16px] uppercase tracking-[0.12em] underline text-[#7d93b8] hover:text-[#4de3ff] cursor-pointer"
                >
                  ← Back to menu
                </button>
              )}

              {/* MENU */}
              {modal === 'menu' && (
                <div className="flex flex-col gap-4">
                  <p className="fathom"><span>Dive in</span></p>
                  <nav className="kr-menu-grid">
                    <button
                      type="button"
                      className="kr-menu-tile"
                      aria-current={activeGame?.mode === 'daily' ? 'page' : undefined}
                      onClick={() => {
                        const d = allGames.find(g => g.mode === 'daily');
                        if (d) startGameObject(d);
                      }}
                    >
                      <span className="text-[22px]">🦐</span>
                      <span>Daily dive</span>
                    </button>

                    <button
                      type="button"
                      className="kr-menu-tile"
                      aria-current={activeGame?.mode === 'unlimited' ? 'page' : undefined}
                      onClick={() => {
                        const u = allGames.find(g => g.mode === 'unlimited');
                        if (u) startGameObject(u);
                      }}
                    >
                      <span className="text-[22px]">∞</span>
                      <span>Unlimited</span>
                    </button>

                    <button
                      type="button"
                      className="kr-menu-tile"
                      aria-current={activeGame?.mode === 'archive' ? 'page' : undefined}
                      onClick={() => setModal('archive')}
                    >
                      <span className="text-[22px]">⟲</span>
                      <span>Archive</span>
                    </button>

                    <button
                      type="button"
                      className="kr-menu-tile"
                      aria-current={activeGame && ['movies', 'sports', 'geography'].includes(activeGame.mode) ? 'page' : undefined}
                      onClick={() => setModal('packs')}
                    >
                      <span className="text-[22px]">🎬</span>
                      <span>Themed packs</span>
                    </button>

                    <button type="button" className="kr-menu-tile" onClick={() => setModal('library')}>
                      <span className="text-[22px]">📖</span>
                      <span>All Q&amp;As ({allPromptsFlat.length.toLocaleString()})</span>
                    </button>

                    <button type="button" className="kr-menu-tile" onClick={() => setModal('buddies')}>
                      <span className="text-[22px]">🐡</span>
                      <span>My Krillion</span>
                    </button>

                    <button type="button" className="kr-menu-tile" onClick={() => setModal('settings')}>
                      <span className="text-[22px]">⚙️</span>
                      <span>Settings</span>
                    </button>

                    <button type="button" className="kr-menu-tile" onClick={() => setModal('faq')}>
                      <span className="text-[22px]">?</span>
                      <span>FAQ</span>
                    </button>
                  </nav>

                  <footer className="border-t border-dashed border-[#7d93b8]/30 pt-3 text-[15px] text-[#7d93b8]">
                    one in a krillion · {allPromptsFlat.length.toLocaleString()} prompts &amp; all answers unlocked.
                  </footer>
                </div>
              )}

              {/* ARCHIVE & UNLIMITED PICKER */}
              {modal === 'archive' && (() => {
                const archiveGames = allGames.filter(g => g.mode === 'archive' || g.mode === 'daily');
                const unlimitedGames = allGames.filter(g => g.mode === 'unlimited');
                return (
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                      <p className="fathom">
                        <span>Daily Archive</span>
                        <span className="fathom-depth">{archiveGames.length} dives</span>
                      </p>
                      <button type="button" onClick={() => launchModeShuffle('archive')} className="btn-quiet w-full text-[16px]">
                        🎲 RANDOM ARCHIVE 7-PROMPT DIVE
                      </button>
                      <div className="grid grid-cols-2 gap-2">
                        {archiveGames.slice(0, archiveShowLimit).map(g => (
                          <button
                            key={g.id}
                            type="button"
                            onClick={() => startGameObject(g)}
                            className="p-2.5 bg-[#0d1830] border border-[#1b3050] hover:border-[#4de3ff] text-left cursor-pointer"
                          >
                            <div className="text-[18px] text-[#e8f1ff]">{g.title}</div>
                            <div className="text-[14px] text-[#7d93b8]">
                              {g.date || 'Archive'} {stats.completedIds[g.id] ? `· ★ ${stats.completedIds[g.id].score}` : ''}
                            </div>
                          </button>
                        ))}
                      </div>
                      {archiveGames.length > archiveShowLimit && (
                        <button
                          type="button"
                          onClick={() => setArchiveShowLimit(n => n + 40)}
                          className="btn-quiet text-[15px]"
                        >
                          SHOW MORE ARCHIVE DIVES ({archiveGames.length - archiveShowLimit} MORE)
                        </button>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <p className="fathom">
                        <span>Unlimited &amp; Shuffle</span>
                        <span className="fathom-depth">{allPromptsFlat.length.toLocaleString()} prompts</span>
                      </p>
                      <button type="button" onClick={launchShuffleDive} className="btn-descend w-full">
                        🎲 RANDOM 7-PROMPT SHUFFLE ∞ ({allPromptsFlat.length.toLocaleString()})
                      </button>
                      <div className="grid grid-cols-2 gap-2 mt-1">
                        {unlimitedGames.slice(0, unlimitedShowLimit).map(g => (
                          <button
                            key={g.id}
                            type="button"
                            onClick={() => startGameObject(g)}
                            className="p-2.5 bg-[#0d1830] border border-[#1b3050] hover:border-[#4de3ff] text-left cursor-pointer"
                          >
                            <div className="text-[18px] text-[#e8f1ff]">{g.title}</div>
                            <div className="text-[14px] text-[#7d93b8]">7 prompts</div>
                          </button>
                        ))}
                      </div>
                      {unlimitedGames.length > unlimitedShowLimit && (
                        <button
                          type="button"
                          onClick={() => setUnlimitedShowLimit(n => n + 40)}
                          className="btn-quiet text-[15px]"
                        >
                          SHOW MORE UNLIMITED ({unlimitedGames.length - unlimitedShowLimit} MORE)
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()}

              {/* THEMED PACKS (All 21 Official krillion.cc Packs) */}
              {modal === 'packs' && (
                <div className="flex flex-col gap-3">
                  <p className="text-[15px] text-[#7d93b8]">
                    All 21 official krillion.cc packs — dealt fresh with live krillion.cc rarity grading.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {CC_PACKS.map(pack => {
                      const catSet = new Set(pack.cats);
                      const count = ccBank?.prompts.filter(
                        p => catSet.has((p.cat || '').toLowerCase()) || p.source === `pack:${pack.slug}`
                      ).length || 0;
                      return (
                        <button
                          key={pack.slug}
                          type="button"
                          onClick={() => void launchCcPackDive(pack)}
                          className="p-3 bg-[#0b1526] border-2 text-left cursor-pointer hover:brightness-125 transition-all flex items-center justify-between gap-3"
                          style={{ borderColor: pack.accent }}
                        >
                          <div className="min-w-0">
                            <div className="text-[20px] text-[#e8f1ff] truncate">
                              {pack.badge} {pack.name}
                            </div>
                            <div className="text-[14px] text-[#7d93b8]">
                              {count} prompts · 7-round dive
                            </div>
                          </div>
                          <span
                            className="text-[14px] px-2 py-0.5 border shrink-0"
                            style={{ borderColor: pack.accent, color: pack.accent }}
                          >
                            DIVE →
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ALL QUESTIONS & ANSWERS COMPENDIUM */}
              {modal === 'library' && (
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {(['all', 'daily', 'archive', 'unlimited', 'movies', 'sports', 'geography', 'lexicon'] as const).map(f => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setLibraryFilter(f)}
                        className="px-2.5 py-1 text-[15px] uppercase border cursor-pointer"
                        style={{
                          backgroundColor: libraryFilter === f ? '#4de3ff' : '#0d1830',
                          color: libraryFilter === f ? '#050a14' : '#e8f1ff',
                          borderColor: libraryFilter === f ? '#4de3ff' : '#1b3050'
                        }}
                      >
                        {f} ({f === 'all' ? allPromptsFlat.length.toLocaleString() : promptsByMode[f].length.toLocaleString()})
                      </button>
                    ))}
                  </div>

                  <input
                    type="text"
                    value={libraryQuery}
                    onChange={e => setLibraryQuery(e.target.value)}
                    placeholder={`Search ${(libraryFilter === 'all' ? allPromptsFlat.length : promptsByMode[libraryFilter].length).toLocaleString()} krillion.cc prompts or answers…`}
                    className="w-full px-3 py-2 bg-[#050a14] border border-[#1b3050] text-[18px] text-[#e8f1ff] outline-none"
                  />

                  <div className="flex flex-col gap-2 max-h-[340px] overflow-y-auto pr-1">
                    {filteredLibraryPrompts.map(item => {
                      const open = expandedLibKey === item.key;
                      const ansCount = item.round.a.length;
                      const q = libraryQuery.trim().toLowerCase();
                      const answers = open ? item.round.a : [];
                      const sorted = open
                        ? [...answers].sort((a, b) => {
                            const order = { k: 0, d: 1, r: 2, s: 3, t: 4, p: 5 };
                            return order[a[1]] - order[b[1]];
                          })
                        : [];
                      const shown = q
                        ? sorted.filter(a => a[0].toLowerCase().includes(q) || item.round.text.toLowerCase().includes(q)).slice(0, 120)
                        : sorted.slice(0, 80);
                      return (
                        <div key={item.key} className="bg-[#0b1526] border border-[#1b3050] p-2.5">
                          <button
                            type="button"
                            onClick={() => setExpandedLibKey(open ? null : item.key)}
                            className="w-full text-left flex items-center justify-between gap-2 cursor-pointer"
                          >
                            <div className="min-w-0">
                              <div className="text-[13px] text-[#ff5d8f] uppercase">{item.gameTitle}</div>
                              <div className="text-[19px] text-[#e8f1ff] leading-tight">{item.round.text}</div>
                            </div>
                            <span className="text-[15px] text-[#4de3ff] shrink-0">
                              {ansCount > 0 ? `${ansCount} ans` : 'Live'} {open ? '−' : '+'}
                            </span>
                          </button>

                          {open && (
                            <div className="mt-2 pt-2 border-t border-dashed border-[#7d93b8]/25 flex flex-wrap gap-1.5 max-h-48 overflow-y-auto">
                              {shown.length > 0 ? (
                                shown.map(([ans, code, quip], ai) => {
                                  const tid = TIER_CODE_MAP[code];
                                  const t = TIERS[tid];
                                  return (
                                    <span
                                      key={`${ans}-${ai}`}
                                      title={quip || `${t.name} (+${t.score})`}
                                      className="px-2 py-0.5 text-[15px] border bg-[#101d33]"
                                      style={{ borderColor: t.color, color: t.color }}
                                    >
                                      {t.emoji} {ans}
                                    </span>
                                  );
                                })
                              ) : (
                                <span className="text-[15px] text-[#7d93b8]">
                                  Live verified against krillion.cc — launch Shuffle or Themed Packs to play this prompt.
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* MY KRILLION BUDDIES */}
              {modal === 'buddies' && (
                <div className="flex flex-col gap-3">
                  <p className="text-[16px] text-[#7d93b8]">
                    Pick your dive companion (all buddies unlocked for instant use!):
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {MASCOT_CHARACTERS.map(b => {
                      const active = prefs.buddyId === b.id;
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setPrefs(p => ({ ...p, buddyId: b.id }))}
                          className="p-2.5 flex flex-col items-center gap-1 bg-[#0d1830] border-2 cursor-pointer"
                          style={{ borderColor: active ? b.color : '#1b3050' }}
                        >
                          <img
                            src={b.sprite}
                            alt={b.name}
                            style={{ width: 42, height: 42 }}
                            onError={e => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                          <span className="text-[15px] text-[#e8f1ff]">{b.name}</span>
                          <span className="text-[13px]" style={{ color: b.color }}>“{b.blub}”</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* SETTINGS */}
              {modal === 'settings' && (
                <div className="flex flex-col gap-3 text-[18px]">
                  <label className="flex items-center justify-between p-2.5 bg-[#0b1526] border border-[#1b3050] cursor-pointer">
                    <span>High-Contrast / Colorblind Mode</span>
                    <input
                      type="checkbox"
                      checked={prefs.colorblind}
                      onChange={e => setPrefs(p => ({ ...p, colorblind: e.target.checked }))}
                    />
                  </label>
                  <label className="flex items-center justify-between p-2.5 bg-[#0b1526] border border-[#1b3050] cursor-pointer">
                    <span>Typo / Answer Correction Preview</span>
                    <input
                      type="checkbox"
                      checked={prefs.answerCorrections}
                      onChange={e => setPrefs(p => ({ ...p, answerCorrections: e.target.checked }))}
                    />
                  </label>
                  <label className="flex items-center justify-between p-2.5 bg-[#0b1526] border border-[#1b3050] cursor-pointer">
                    <span>Clear Input on Rejected Guess</span>
                    <input
                      type="checkbox"
                      checked={prefs.clearRejected}
                      onChange={e => setPrefs(p => ({ ...p, clearRejected: e.target.checked }))}
                    />
                  </label>
                  <label className="flex items-center justify-between p-2.5 bg-[#0b1526] border border-[#1b3050] cursor-pointer">
                    <span>Sound Effects</span>
                    <input
                      type="checkbox"
                      checked={!muted}
                      onChange={() => krillionAudio.toggleMuted()}
                    />
                  </label>
                </div>
              )}

              {/* FAQ */}
              {modal === 'faq' && (
                <div className="flex flex-col gap-3 text-[17px] text-[#7d93b8] leading-snug">
                  <div>
                    <h3 className="text-[#4de3ff] text-[19px]">How does rarity scoring work?</h3>
                    <p>Every prompt accepts hundreds to thousands of answers ranked across six depth tiers: Plankton (10), Too Clever (15), Schooler (30), Rare (60), Deep Cut (85), and One in a Krillion (100).</p>
                  </div>
                  <div>
                    <h3 className="text-[#4de3ff] text-[19px]">What is “Too Clever”?</h3>
                    <p>The famously “obscure” pick that everybody reaches for first—like typing Platypus for mammals that lay eggs—so the school catches up and caps it at 15 pts.</p>
                  </div>
                  <div>
                    <h3 className="text-[#4de3ff] text-[19px]">Where can I see every question and answer?</h3>
                    <p>Tap any round in “The Catch” on your dive summary, or open “All Q&amp;As” from the Menu or top corner to search and view every prompt and accepted answer.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
