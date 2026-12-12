import { resolveAssetUrl } from '../services/gamesStore';

export type KrillionTierId =
  | 'plankton'
  | 'tooclever'
  | 'schooler'
  | 'rare'
  | 'deepcut'
  | 'krillion';

export type KrillionTierCode = 'p' | 't' | 's' | 'r' | 'd' | 'k';

export const TIER_CODE_MAP: Record<KrillionTierCode, KrillionTierId> = {
  p: 'plankton',
  t: 'tooclever',
  s: 'schooler',
  r: 'rare',
  d: 'deepcut',
  k: 'krillion'
};

export interface KrillionTierInfo {
  id: KrillionTierId;
  name: string;
  score: number;
  emoji: string;
  blurb: string;
  depth: number;
  color: string;
  sprite: string;
}

export const TIERS: Record<KrillionTierId, KrillionTierInfo> = {
  plankton: {
    id: 'plankton',
    name: 'Plankton',
    score: 10,
    emoji: '🫧',
    blurb: 'The answer everyone blurts out.',
    depth: 0.08,
    color: 'var(--tier-plankton)',
    sprite: resolveAssetUrl('krillion/tiers/plankton.png')
  },
  tooclever: {
    id: 'tooclever',
    name: 'Too Clever',
    score: 15,
    emoji: '🤡',
    blurb: 'A famously “obscure” pick. Everyone reaches for it.',
    depth: 0.18,
    color: 'var(--tier-tooclever)',
    sprite: resolveAssetUrl('krillion/tiers/tooclever.png')
  },
  schooler: {
    id: 'schooler',
    name: 'Schooler',
    score: 30,
    emoji: '🐟',
    blurb: 'Solid — swims with the school.',
    depth: 0.36,
    color: 'var(--tier-schooler)',
    sprite: resolveAssetUrl('krillion/tiers/schooler.png')
  },
  rare: {
    id: 'rare',
    name: 'Rare',
    score: 60,
    emoji: '🦑',
    blurb: 'Genuinely uncommon. Nice pull.',
    depth: 0.6,
    color: 'var(--tier-rare)',
    sprite: resolveAssetUrl('krillion/tiers/rare.png')
  },
  deepcut: {
    id: 'deepcut',
    name: 'Deep Cut',
    score: 85,
    emoji: '🏮',
    blurb: 'True obscurity. Few go this deep.',
    depth: 0.82,
    color: 'var(--tier-deepcut)',
    sprite: resolveAssetUrl('krillion/tiers/deepcut.png')
  },
  krillion: {
    id: 'krillion',
    name: 'One in a Krillion',
    score: 100,
    emoji: '🌟',
    blurb: 'The designated gem. Trench floor.',
    depth: 0.97,
    color: 'var(--tier-krillion)',
    sprite: resolveAssetUrl('krillion/tiers/krillion.png')
  }
};

export const TIER_IDS: KrillionTierId[] = [
  'plankton',
  'tooclever',
  'schooler',
  'rare',
  'deepcut',
  'krillion'
];

export const SCORE_BANDS = [
  { min: 0, tier: 'plankton' as KrillionTierId, range: '0–150', verdict: 'Plankton. Plenty of ocean left down there.' },
  { min: 151, tier: 'schooler' as KrillionTierId, range: '151–250', verdict: 'Schooler. Swimming with the school.' },
  { min: 251, tier: 'rare' as KrillionTierId, range: '251–350', verdict: 'Rare. Below the thermocline. Nice.' },
  { min: 351, tier: 'deepcut' as KrillionTierId, range: '351–449', verdict: 'Deep cut. Seriously deep dive.' },
  { min: 450, tier: 'krillion' as KrillionTierId, range: '450+', verdict: 'One in a krillion. Trench dweller. Absurd.' }
];

export function bandForScore(score: number) {
  for (let i = SCORE_BANDS.length - 1; i >= 0; i--) {
    if (score >= SCORE_BANDS[i].min) return SCORE_BANDS[i];
  }
  return SCORE_BANDS[0];
}

export interface MascotCharacter {
  id: string;
  name: string;
  alt: string;
  sprite: string;
  goldSprite: string;
  color: string;
  blub: string;
  poke: 'roll' | 'dart' | 'jet' | 'chomp' | 'punch';
  unlockStreak: number;
}

export const MASCOT_CHARACTERS: MascotCharacter[] = [
  { id: 'krill', name: 'The Krill', alt: 'krill', sprite: resolveAssetUrl('krillion/tiers/krillion.png'), goldSprite: resolveAssetUrl('krillion/tiers/krillion-gold.png'), color: '#ff5d8f', blub: 'blub!', poke: 'roll', unlockStreak: 0 },
  { id: 'schooler', name: 'Schooler', alt: 'schooler fish', sprite: resolveAssetUrl('krillion/tiers/schooler.png'), goldSprite: resolveAssetUrl('krillion/tiers/schooler-gold.png'), color: '#4de3ff', blub: 'glub!', poke: 'dart', unlockStreak: 5 },
  { id: 'rare', name: 'Rare Squid', alt: 'rare squid', sprite: resolveAssetUrl('krillion/tiers/rare.png'), goldSprite: resolveAssetUrl('krillion/tiers/rare-gold.png'), color: '#ff5252', blub: 'blorp!', poke: 'jet', unlockStreak: 14 },
  { id: 'deepcut', name: 'Deep Cut Angler', alt: 'deep cut angler', sprite: resolveAssetUrl('krillion/tiers/deepcut.png'), goldSprite: resolveAssetUrl('krillion/tiers/deepcut-gold.png'), color: '#9d7bff', blub: 'chomp!', poke: 'chomp', unlockStreak: 30 },
  { id: 'evil-krill', name: 'Evil Krill', alt: 'evil krill', sprite: resolveAssetUrl('krillion/tiers/evil-krill-white-v2.png'), goldSprite: resolveAssetUrl('krillion/tiers/evil-krill-gold-v2.png'), color: '#ff303b', blub: 'mwahaha!', poke: 'roll', unlockStreak: 45 },
  { id: 'hackmanite', name: 'Hackmanite', alt: 'hackmanite krill', sprite: resolveAssetUrl('krillion/tiers/hackmanite-v2.png'), goldSprite: resolveAssetUrl('krillion/tiers/hackmanite-gold-v2.png'), color: '#dfefee', blub: 'glimmer!', poke: 'roll', unlockStreak: 60 },
  { id: 'fossil-krill', name: 'Fossil Krill', alt: 'fossil krill', sprite: resolveAssetUrl('krillion/tiers/fossil-krill.png'), goldSprite: resolveAssetUrl('krillion/tiers/fossil-krill-gold.png'), color: '#e8cfa4', blub: 'rattle!', poke: 'roll', unlockStreak: 75 },
  { id: 'mantis-shrimp', name: 'Mantis Shrimp', alt: 'mantis shrimp', sprite: resolveAssetUrl('krillion/tiers/tiger-mantis.png'), goldSprite: resolveAssetUrl('krillion/tiers/tiger-mantis-gold.png'), color: '#ed9359', blub: 'pow!', poke: 'punch', unlockStreak: 100 },
  { id: 'leviathan', name: 'Leviathan', alt: 'leviathan', sprite: resolveAssetUrl('krillion/tiers/leviathan.png'), goldSprite: resolveAssetUrl('krillion/tiers/leviathan-gold.png'), color: '#b4f542', blub: 'grrrblub!', poke: 'roll', unlockStreak: 150 }
];

export const OCEAN_STOPS: Array<[number, string]> = [
  [0, '#1d5580'],
  [150, '#123a5e'],
  [350, '#0b1526'],
  [800, '#081020'],
  [1400, '#050a14'],
  [2600, '#03070f'],
  [5200, '#02050b']
];

export const OCEAN_AMBIENT: Array<[number, string, 'L' | 'R', boolean?]> = [
  [60, 'light begins to fade', 'L'],
  [200, 'most sunlight stops here', 'R'],
  [332, 'deepest scuba dive ever — 332m', 'R'],
  [385, 'sperm whales hunt below here', 'L'],
  [535, 'emperor penguins dive this deep', 'R'],
  [660, 'pressure: 67x the surface', 'L'],
  [800, 'siphonophore drift zone', 'R'],
  [1040, 'THE MIDNIGHT ZONE', 'L', true],
  [1240, 'anglerfish territory', 'R'],
  [1550, 'sperm whales duel giant squid here', 'L'],
  [1850, 'giant squid territory', 'R'],
  [2150, 'colossal squid eyes: football-sized', 'L'],
  [2500, 'the water is 2°C and utterly black', 'R'],
  [3000, 'THE ABYSSAL ZONE', 'L', true],
  [3800, 'the Titanic rests here — 3,800m', 'R'],
  [4400, 'cusk eels patrol the plain', 'L'],
  [4900, 'the abyssal plain stretches out', 'R'],
  [5500, 'deeper than most submarines survive', 'L'],
  [6000, 'THE HADAL ZONE', 'R', true],
  [6500, 'named for Hades. fitting.', 'L'],
  [7000, 'the trench floor — a perfect dive ends here', 'R', true]
];

export type CompactAnswerTuple = [string, KrillionTierCode] | [string, KrillionTierCode, string];

export interface KrillionPromptRound {
  id: string;
  text: string;
  note?: string;
  a: CompactAnswerTuple[];
  packed?: string;
}

export interface KrillionGameSet {
  id: string;
  mode: KrillionModeId;
  gameNumber: number;
  title: string;
  date?: string;
  rounds: KrillionPromptRound[];
}

export type KrillionModeId = 'daily' | 'unlimited' | 'archive' | 'movies' | 'sports' | 'geography' | 'lexicon';

export type KrillionMegaModeCode = 'u' | 'a' | 'm' | 's' | 'g' | 'l';

export const MEGA_MODE_MAP: Record<KrillionMegaModeCode, KrillionModeId> = {
  u: 'unlimited',
  a: 'archive',
  m: 'movies',
  s: 'sports',
  g: 'geography',
  l: 'lexicon'
};

export interface KrillionMegaBank {
  pool: string[];
  prompts: Array<[KrillionMegaModeCode, number, string, string]>;
}

export function decodePackedAnswers(packed: string | undefined, pool: string[]): CompactAnswerTuple[] {
  if (!packed || pool.length === 0) return [];
  const parts = packed.split(',');
  const out: CompactAnswerTuple[] = [];
  for (let i = 0; i < parts.length; i++) {
    const seg = parts[i];
    const colon = seg.indexOf(':');
    if (colon <= 0) continue;
    const idx = Number(seg.slice(0, colon));
    const code = seg.slice(colon + 1) as KrillionTierCode;
    const word = pool[idx];
    if (word && TIER_CODE_MAP[code]) {
      out.push([word, code]);
    }
  }
  return out;
}

export function countPackedAnswers(round: KrillionPromptRound): number {
  if (round.a.length > 0) return round.a.length;
  if (!round.packed) return 0;
  let count = 1;
  for (let i = 0; i < round.packed.length; i++) {
    if (round.packed.charCodeAt(i) === 44) count++;
  }
  return count;
}

export interface KrillionRoundResult {
  promptId: string;
  promptText: string;
  rawAnswer: string;
  answer: string | null;
  tier: KrillionTierId | null;
  score: number;
  quip?: string;
}

export interface KrillionOfficialBank {
  today: {
    date: string;
    dayNumber: number;
    rounds: Array<{ text: string; note?: string; a: CompactAnswerTuple[] }>;
  };
  unlimited: Array<{ game: number; rounds: Array<{ text: string; note?: string; a: CompactAnswerTuple[] }> }>;
  movies: Array<{ game: number; rounds: Array<{ text: string; note?: string; a: CompactAnswerTuple[] }> }>;
  sports: Array<{ game: number; rounds: Array<{ text: string; note?: string; a: CompactAnswerTuple[] }> }>;
  geography: Array<{ game: number; rounds: Array<{ text: string; note?: string; a: CompactAnswerTuple[] }> }>;
  lexicon: Array<{ game: number; rounds: Array<{ text: string; note?: string; a: CompactAnswerTuple[] }> }>;
}

export const ROUNDS_PER_DIVE = 7;
export const ROUND_SECONDS = 25;
export const PREVIEW_MS = 2400;

export const PACK_META: Record<
  KrillionModeId,
  {
    name: string;
    tagline: string;
    subline: string;
    badge: string;
    accent: string;
    diveLabel: string;
    art?: string;
  }
> = {
  daily: {
    name: 'Daily Dive',
    tagline: 'THE DAILY DIVE',
    subline: '7 prompts · 25 seconds each · rarer answers sink deeper',
    badge: '🦐',
    accent: '#ff5d8f',
    diveLabel: 'dive'
  },
  unlimited: {
    name: 'Unlimited Classic',
    tagline: 'UNLIMITED',
    subline: '7 prompts · 25 seconds each · endless dives whenever you want',
    badge: '∞',
    accent: '#4de3ff',
    diveLabel: 'dive'
  },
  archive: {
    name: 'Archive',
    tagline: 'THE ARCHIVE',
    subline: '7 prompts · revisit past daily dives',
    badge: '⟲',
    accent: '#9d7bff',
    diveLabel: 'day'
  },
  movies: {
    name: 'At the Movies',
    tagline: 'AT THE MOVIES',
    subline: 'a night drive down the boulevard · 7 prompts',
    badge: '🎬',
    accent: '#ffd166',
    diveLabel: 'reel',
    art: resolveAssetUrl('krillion/cards/movies.webp')
  },
  sports: {
    name: 'Sports',
    tagline: 'SPORTS',
    subline: 'enter the arena · rarer answers go deeper',
    badge: '🏟️',
    accent: '#ffb000',
    diveLabel: 'game',
    art: resolveAssetUrl('krillion/cards/sports.webp')
  },
  geography: {
    name: 'Geography',
    tagline: 'GEOGRAPHY',
    subline: 'around the world in seven answers',
    badge: '🧭',
    accent: '#ff6b3d',
    diveLabel: 'expedition',
    art: resolveAssetUrl('krillion/cards/geography.webp')
  },
  lexicon: {
    name: 'Words & Language',
    tagline: 'THE LEXICON',
    subline: '3,000+ chapters · complete wordplay & answers',
    badge: '✒️',
    accent: '#7d9cff',
    diveLabel: 'chapter',
    art: resolveAssetUrl('krillion/cards/lexicon.webp')
  }
};

export function normalizeAnswerText(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[’'`".,!?;:()\-–—/]/g, ' ')
    .replace(/^(the|a|an)\s+/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  const maxLen = Math.max(a.length, b.length);
  if (Math.abs(a.length - b.length) > 2) return maxLen;
  const v0 = new Array<number>(b.length + 1);
  const v1 = new Array<number>(b.length + 1);
  for (let i = 0; i <= b.length; i++) v0[i] = i;
  for (let i = 0; i < a.length; i++) {
    v1[0] = i + 1;
    for (let j = 0; j < b.length; j++) {
      const cost = a[i] === b[j] ? 0 : 1;
      v1[j + 1] = Math.min(v1[j] + 1, v0[j + 1] + 1, v0[j] + cost);
    }
    for (let j = 0; j <= b.length; j++) v0[j] = v1[j];
  }
  return v0[b.length];
}

export interface AnswerLookupOutcome {
  matched: boolean;
  correctedFrom?: string;
  answer: string;
  tier: KrillionTierId;
  score: number;
  quip?: string;
}

export function matchKrillionAnswer(
  rawInput: string,
  candidates: CompactAnswerTuple[],
  allowFuzzyCorrection: boolean
): AnswerLookupOutcome | null {
  const normInput = normalizeAnswerText(rawInput);
  if (!normInput) return null;

  const exactNoArticle = rawInput
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[’'`".,!?;:()\-–—/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // 1. Exact normalized match
  for (const item of candidates) {
    const [label, code, quip] = item;
    const normLabel = normalizeAnswerText(label);
    const fullLabel = label
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[’'`".,!?;:()\-–—/]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (normLabel === normInput || fullLabel === exactNoArticle) {
      const tier = TIER_CODE_MAP[code];
      return {
        matched: true,
        answer: label,
        tier,
        score: TIERS[tier].score,
        quip
      };
    }
  }

  // 2. Fuzzy typo match (edit distance 1-2 for words >= 4 chars)
  if (!allowFuzzyCorrection || normInput.length < 4) return null;

  let best: { item: CompactAnswerTuple; dist: number } | null = null;
  const maxDist = normInput.length >= 7 ? 2 : 1;

  for (const item of candidates) {
    const normLabel = normalizeAnswerText(item[0]);
    if (Math.abs(normLabel.length - normInput.length) > maxDist) continue;
    const d = levenshtein(normInput, normLabel);
    if (d <= maxDist) {
      if (!best || d < best.dist) {
        best = { item, dist: d };
        if (d === 1) break;
      }
    }
  }

  if (best) {
    const [label, code, quip] = best.item;
    const tier = TIER_CODE_MAP[code];
    return {
      matched: true,
      correctedFrom: rawInput.trim(),
      answer: label,
      tier,
      score: TIERS[tier].score,
      quip
    };
  }

  return null;
}

export function buildKrillionShareText(
  modeLabel: string,
  score: number,
  results: KrillionRoundResult[]
): string {
  const squares = results
    .map(r => (r.tier ? TIERS[r.tier].emoji : '⬛'))
    .join('');
  return `${modeLabel} 🦐${score}\n${squares}`;
}
