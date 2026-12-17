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
  ccId?: string;
  ccCat?: string;
  ccSource?: string;
}

export interface KrillionCCPromptEntry {
  id: string;
  cat: string;
  text: string;
  source?: string;
  a?: CompactAnswerTuple[];
}

export interface KrillionCCBank {
  version: number;
  source: string;
  fetchedAt: string;
  today: {
    day: string;
    dive: number;
    prompts: KrillionCCPromptEntry[];
  };
  archive: Array<{
    dive: number;
    day: string;
    prompts: KrillionCCPromptEntry[];
  }>;
  prompts: KrillionCCPromptEntry[];
}

export interface KrillionGameSet {
  id: string;
  mode: KrillionModeId;
  gameNumber: number;
  title: string;
  date?: string;
  ccPackSlug?: string;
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
    .replace(/&/g, ' and ')
    .replace(/[’'`".,!?;:()\-–—/]/g, ' ')
    .replace(/^(the|a|an)\s+/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const ROMAN_TO_NUM: Record<string, string> = {
  ii: '2',
  iii: '3',
  iv: '4',
  v: '5',
  vi: '6',
  vii: '7',
  viii: '8',
  ix: '9',
  x: '10'
};

const NUM_TO_ROMAN: Record<string, string> = {
  '2': 'ii',
  '3': 'iii',
  '4': 'iv',
  '5': 'v',
  '6': 'vi',
  '7': 'vii',
  '8': 'viii',
  '9': 'ix',
  '10': 'x'
};

const WORD_TO_NUM: Record<string, string> = {
  zero: '0',
  one: '1',
  two: '2',
  three: '3',
  four: '4',
  five: '5',
  six: '6',
  seven: '7',
  eight: '8',
  nine: '9',
  ten: '10',
  eleven: '11',
  twelve: '12',
  thirteen: '13',
  fourteen: '14',
  fifteen: '15',
  sixteen: '16',
  seventeen: '17',
  eighteen: '18',
  nineteen: '19',
  twenty: '20',
  first: '1st',
  second: '2nd',
  third: '3rd',
  fourth: '4th',
  fifth: '5th',
  sixth: '6th',
  seventh: '7th',
  eighth: '8th',
  ninth: '9th',
  tenth: '10th',
  eleventh: '11th',
  twelfth: '12th',
  thirteenth: '13th',
  twentieth: '20th'
};

const NUM_TO_WORD: Record<string, string> = {
  '0': 'zero',
  '1': 'one',
  '2': 'two',
  '3': 'three',
  '4': 'four',
  '5': 'five',
  '6': 'six',
  '7': 'seven',
  '8': 'eight',
  '9': 'nine',
  '10': 'ten',
  '11': 'eleven',
  '12': 'twelve',
  '13': 'thirteen',
  '14': 'fourteen',
  '15': 'fifteen',
  '16': 'sixteen',
  '17': 'seventeen',
  '18': 'eighteen',
  '19': 'nineteen',
  '20': 'twenty',
  '1st': 'first',
  '2nd': 'second',
  '3rd': 'third',
  '4th': 'fourth',
  '5th': 'fifth',
  '6th': 'sixth',
  '7th': 'seventh',
  '8th': 'eighth',
  '9th': 'ninth',
  '10th': 'tenth',
  '11th': 'eleventh',
  '12th': 'twelfth',
  '13th': 'thirteenth',
  '20th': 'twentieth'
};

// Canonicalize US/UK & common spelling variants to a shared form
const SPELLING_CANON: Record<string, string> = {
  colour: 'color', colours: 'colors', coloured: 'colored',
  flavour: 'flavor', flavours: 'flavors', flavoured: 'flavored',
  humour: 'humor', humours: 'humors',
  honour: 'honor', honours: 'honors',
  favourite: 'favorite', favourites: 'favorites',
  neighbour: 'neighbor', neighbours: 'neighbors',
  harbour: 'harbor', harbours: 'harbors',
  armour: 'armor', armours: 'armors',
  labour: 'labor', labours: 'labors',
  behaviour: 'behavior', behaviours: 'behaviors',
  vapour: 'vapor', odour: 'odor', rumour: 'rumor',
  saviour: 'savior', parlour: 'parlor', splendour: 'splendor',
  glamour: 'glamor', vigour: 'vigor', valour: 'valor',
  grey: 'gray', greys: 'grays',
  theatre: 'theater', theatres: 'theaters',
  centre: 'center', centres: 'centers',
  metre: 'meter', metres: 'meters',
  kilometre: 'kilometer', kilometres: 'kilometers',
  centimetre: 'centimeter', centimetres: 'centimeters',
  millimetre: 'millimeter', millimetres: 'millimeters',
  litre: 'liter', litres: 'liters',
  fibre: 'fiber', fibres: 'fibers',
  spectre: 'specter', sombre: 'somber', calibre: 'caliber',
  sabre: 'saber', lustre: 'luster',
  doughnut: 'donut', doughnuts: 'donuts',
  catsup: 'ketchup',
  yoghurt: 'yogurt', yoghurts: 'yogurts',
  aeroplane: 'airplane', aeroplanes: 'airplanes',
  pyjamas: 'pajamas', pyjama: 'pajama',
  jewellery: 'jewelry',
  aluminium: 'aluminum',
  tyre: 'tire', tyres: 'tires',
  axe: 'ax',
  catalogue: 'catalog', catalogues: 'catalogs',
  dialogue: 'dialog', dialogues: 'dialogs',
  programme: 'program', programmes: 'programs',
  plough: 'plow', ploughs: 'plows',
  mould: 'mold', moulds: 'molds',
  moustache: 'mustache', moustaches: 'mustaches',
  cheque: 'check', cheques: 'checks',
  defence: 'defense', offence: 'offense',
  licence: 'license', practise: 'practice',
  analyse: 'analyze', organise: 'organize',
  realise: 'realize', recognise: 'recognize',
  marvellous: 'marvelous', woollen: 'woolen',
  ageing: 'aging', judgement: 'judgment',
  acknowledgement: 'acknowledgment',
  storey: 'story', storeys: 'stories',
  kerb: 'curb', draught: 'draft', gaol: 'jail',
  sulphur: 'sulfur', manoeuvre: 'maneuver',
  traveller: 'traveler', travellers: 'travelers'
};

const IRREGULAR_SINGULAR: Record<string, string> = {
  teeth: 'tooth', tooth: 'teeth',
  mice: 'mouse', mouse: 'mice',
  geese: 'goose', goose: 'geese',
  men: 'man', man: 'men',
  women: 'woman', woman: 'women',
  children: 'child', child: 'children',
  feet: 'foot', foot: 'feet',
  leaves: 'leaf', leaf: 'leaves',
  knives: 'knife', knife: 'knives',
  wolves: 'wolf', wolf: 'wolves',
  wives: 'wife', wife: 'wives',
  lives: 'life', life: 'lives',
  loaves: 'loaf', loaf: 'loaves',
  halves: 'half', half: 'halves',
  scarves: 'scarf', scarf: 'scarves',
  elves: 'elf', elf: 'elves',
  calves: 'calf', calf: 'calves',
  shelves: 'shelf', shelf: 'shelves',
  thieves: 'thief', thief: 'thieves',
  cacti: 'cactus', cactus: 'cacti',
  octopi: 'octopus', octopus: 'octopi',
  octopuses: 'octopus',
  fungi: 'fungus', fungus: 'fungi',
  radii: 'radius', radius: 'radii',
  nuclei: 'nucleus', nucleus: 'nuclei',
  antennae: 'antenna', antenna: 'antennae',
  larvae: 'larva', larva: 'larvae',
  phenomena: 'phenomenon', phenomenon: 'phenomena',
  criteria: 'criterion', criterion: 'criteria',
  people: 'person', person: 'people',
  dice: 'die', die: 'dice',
  oxen: 'ox', ox: 'oxen',
  fries: 'fry', fry: 'fries'
};

function canonicalizeSpellings(norm: string): string {
  const words = norm.split(' ');
  let changed = false;
  const out = words.map(w => {
    const rep = SPELLING_CANON[w];
    if (rep) {
      changed = true;
      return rep;
    }
    return w;
  });
  return changed ? out.join(' ') : norm;
}

function collectRawSurfaceForms(raw: string): string[] {
  const forms = new Set<string>();
  const addRaw = (s: string) => {
    const n = normalizeAnswerText(s);
    if (n) forms.add(n);
  };

  addRaw(raw);

  // Strip parenthetical disambiguation notes: e.g. "Sapphire Tower (Ramat Gan)" -> "Sapphire Tower"
  if (raw.includes('(')) {
    const stripped = raw.replace(/\s*\([^)]*\)/g, ' ').trim();
    if (stripped.length >= 2) addRaw(stripped);
  }

  // Handle possessives without inserting a space: "McDonald's" -> "McDonalds" & "McDonald"
  if (/['’]/.test(raw)) {
    addRaw(raw.replace(/['’]/g, ''));
    addRaw(raw.replace(/['’]s\b/gi, ''));
  }

  // Handle slash alternatives like "KXTV/KOVR Tower" -> "KXTV Tower", "KOVR Tower"
  if (raw.includes('/')) {
    const slashParts = raw.split(/\s*\/\s*/);
    if (slashParts.length === 2 && slashParts[0].length >= 2 && slashParts[1].length >= 2) {
      // Case 1: full phrase A / full phrase B
      addRaw(slashParts[0]);
      addRaw(slashParts[1]);
      // Case 2: "Prefix1/Prefix2 Rest" -> "Prefix1 Rest" & "Prefix2 Rest"
      const leftWords = slashParts[0].trim().split(/\s+/);
      const rightWords = slashParts[1].trim().split(/\s+/);
      if (rightWords.length > 1) {
        const rest = rightWords.slice(1).join(' ');
        addRaw(`${slashParts[0]} ${rest}`);
      }
      if (leftWords.length > 1) {
        const prefix = leftWords.slice(0, -1).join(' ');
        addRaw(`${prefix} ${slashParts[1]}`);
      }
    }
  }

  return Array.from(forms);
}

function expandAnswerVariants(norm: string, rawSurface?: string): string[] {
  const set = new Set<string>([norm]);
  const add = (v: string) => {
    const clean = v.replace(/\s+/g, ' ').trim();
    if (clean) set.add(clean);
  };

  const seeds = rawSurface ? collectRawSurfaceForms(rawSurface) : [norm];
  const baseList: string[] = [];

  for (const s of seeds) {
    baseList.push(s);
    const canon = canonicalizeSpellings(s);
    if (canon !== s) baseList.push(canon);
  }

  for (const s of [...baseList]) {
    if (s.startsWith('mt ')) baseList.push('mount ' + s.slice(3));
    if (s.startsWith('mount ')) baseList.push('mt ' + s.slice(6));
    if (s.startsWith('st ')) baseList.push('saint ' + s.slice(3));
    if (s.startsWith('saint ')) baseList.push('st ' + s.slice(6));
    if (s.startsWith('ft ')) baseList.push('fort ' + s.slice(3));
    if (s.startsWith('fort ')) baseList.push('ft ' + s.slice(5));
    if (s.startsWith('pt ')) baseList.push('point ' + s.slice(3));
    if (s.startsWith('point ')) baseList.push('pt ' + s.slice(6));
    if (s.startsWith('dr ')) baseList.push('doctor ' + s.slice(3));
    if (s.startsWith('doctor ')) baseList.push('dr ' + s.slice(7));
    if (s.startsWith('mr ')) baseList.push('mister ' + s.slice(3));
    if (s.startsWith('mister ')) baseList.push('mr ' + s.slice(7));

    if (s === 'usa' || s === 'us' || s === 'u s' || s === 'u s a' || s === 'united states of america') {
      baseList.push('united states', 'usa', 'us');
    }
    if (s === 'uk' || s === 'u k' || s === 'great britain' || s === 'britain') {
      baseList.push('united kingdom', 'uk');
    }
    if (s === 'uae') baseList.push('united arab emirates');
    if (s === 'united arab emirates') baseList.push('uae');
    if (s === 'nyc') baseList.push('new york city', 'new york');
    if (s === 'sf') baseList.push('san francisco');
    if (s === 'dc' || s === 'washington dc' || s === 'washington d c') {
      baseList.push('washington d c', 'washington dc');
    }
    if (s === 't rex') baseList.push('tyrannosaurus rex', 'tyrannosaurus');
    if (s === 'tyrannosaurus rex' || s === 'tyrannosaurus') baseList.push('t rex');
    if (s.includes(' n ')) baseList.push(s.replace(/ n /g, ' and '));
    if (s.includes(' and ')) baseList.push(s.replace(/ and /g, ' n '));
    if (s.includes(' vs ')) baseList.push(s.replace(/ vs /g, ' versus '));
    if (s.includes(' versus ')) baseList.push(s.replace(/ versus /g, ' vs '));
    if (s.includes(' bros')) baseList.push(s.replace(/\bbros\b/g, 'brothers'));
    if (s.includes(' brothers')) baseList.push(s.replace(/\bbrothers\b/g, 'bros'));
  }

function wordsToCompoundNumberString(norm: string): string | null {
  const SMALL: Record<string, number> = {
    zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
    ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16,
    seventeen: 17, eighteen: 18, nineteen: 19
  };
  const TENS: Record<string, number> = {
    twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90
  };
  const tokens = norm.split(' ');
  const out: string[] = [];
  let i = 0;
  let changed = false;

  while (i < tokens.length) {
    let val = 0;
    let hasNum = false;
    let j = i;

    if (SMALL[tokens[j]] !== undefined && tokens[j + 1] === 'hundred') {
      val += SMALL[tokens[j]] * 100;
      hasNum = true;
      j += 2;
      if (tokens[j] === 'and') j++;
    } else if (tokens[j] === 'a' && tokens[j + 1] === 'hundred') {
      val += 100;
      hasNum = true;
      j += 2;
      if (tokens[j] === 'and') j++;
    } else if (tokens[j] === 'hundred') {
      val += 100;
      hasNum = true;
      j += 1;
      if (tokens[j] === 'and') j++;
    }

    if (j < tokens.length && TENS[tokens[j]] !== undefined) {
      val += TENS[tokens[j]];
      hasNum = true;
      j++;
      if (j < tokens.length && SMALL[tokens[j]] !== undefined && SMALL[tokens[j]] < 10) {
        val += SMALL[tokens[j]];
        j++;
      }
    } else if (hasNum && j < tokens.length && SMALL[tokens[j]] !== undefined) {
      val += SMALL[tokens[j]];
      j++;
    }

    if (hasNum && j > i + 1) {
      out.push(String(val));
      changed = true;
      i = j;
    } else {
      out.push(tokens[i]);
      i++;
    }
  }

  return changed ? out.join(' ') : null;
}

  for (const item of baseList) {
    add(item);
    // Compact hyphen/space collapsed form (e.g. "spider man" <-> "spiderman")
    if (item.includes(' ')) add(item.replace(/\s+/g, ''));

    const words = item.split(' ');

    // Compound English numbers (e.g. "one hundred one dalmatians" -> "101 dalmatians")
    const compoundNum = wordsToCompoundNumberString(item);
    if (compoundNum) add(compoundNum);

    // Roman <-> Arabic <-> Word numeral variants
    const romanReplaced = words.map(w => ROMAN_TO_NUM[w] || w).join(' ');
    if (romanReplaced !== item) add(romanReplaced);
    const numToRoman = words.map(w => NUM_TO_ROMAN[w] || w).join(' ');
    if (numToRoman !== item) add(numToRoman);
    const wordToNum = words.map(w => WORD_TO_NUM[w] || w).join(' ');
    if (wordToNum !== item) {
      add(wordToNum);
      if (wordToNum.includes(' ')) add(wordToNum.replace(/\s+/g, ''));
    }
    const numToWord = words.map(w => NUM_TO_WORD[w] || w).join(' ');
    if (numToWord !== item) add(numToWord);

    // Strip trailing Jr / Sr / II / III
    if (words.length > 1 && (words[words.length - 1] === 'jr' || words[words.length - 1] === 'sr')) {
      add(words.slice(0, -1).join(' '));
    }

    // Safe title / geographic prefix omission ("Mount Fuji" <-> "Fuji", "President Lincoln" <-> "Lincoln")
    const STRIP_PREFIXES = new Set([
      'mount', 'mt', 'lake', 'river', 'cape', 'port', 'saint', 'st', 'fort', 'ft',
      'king', 'queen', 'prince', 'princess', 'lord', 'lady', 'sir', 'president',
      'dr', 'doctor', 'general', 'gen', 'captain', 'capt', 'mr', 'mrs', 'ms'
    ]);
    if (words.length >= 2 && STRIP_PREFIXES.has(words[0])) {
      const rest = words.slice(1).join(' ');
      if (rest.length >= 4) add(rest);
    }

    // Irregular plural toggling on whole string or trailing word
    if (IRREGULAR_SINGULAR[item]) {
      add(IRREGULAR_SINGULAR[item]);
    } else if (words.length > 1) {
      const last = words[words.length - 1];
      if (IRREGULAR_SINGULAR[last]) {
        add([...words.slice(0, -1), IRREGULAR_SINGULAR[last]].join(' '));
      }
    }

    // Safe singular / plural variations (apples <-> apple, cherries <-> cherry, boxes <-> box, tomatoes <-> tomato)
    if (item.length >= 4) {
      if (item.endsWith('ies')) add(item.slice(0, -3) + 'y');
      else if (item.endsWith('es') && /(ch|sh|x|z|s|o)es$/.test(item)) add(item.slice(0, -2));
      else if (item.endsWith('s') && !item.endsWith('ss') && !item.endsWith('us')) add(item.slice(0, -1));
      else {
        add(item + 's');
        if (/(ch|sh|x|z|s|o)$/.test(item)) add(item + 'es');
        if (item.endsWith('y') && !/[aeiou]y$/.test(item)) add(item.slice(0, -1) + 'ies');
      }
    }
  }

  return Array.from(set);
}

function levenshtein(a: string, b: string, limit = 3): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  const maxLen = Math.max(a.length, b.length);
  if (Math.abs(a.length - b.length) > limit) return maxLen;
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

export interface KrillionPromptMeta {
  id?: string;
  ccId?: string;
  text?: string;
  cat?: string;
}

export interface AnswerLookupOutcome {
  matched: boolean;
  correctedFrom?: string;
  answer: string;
  tier: KrillionTierId;
  score: number;
  quip?: string;
}

function hasPlausibleWordShape(word: string): boolean {
  if (word.length < 3 || word.length > 32) return false;
  if (!/^[a-z]+$/.test(word)) return false;
  if (/(.)\1\1/.test(word)) return false;
  if (!/[aeiouy]/.test(word)) return false;
  return true;
}

function toDisplayWord(raw: string): string {
  const clean = raw.trim().replace(/\s+/g, ' ');
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

function matchDynamicNicheRule(
  rawInput: string,
  promptMeta?: KrillionPromptMeta
): AnswerLookupOutcome | null {
  if (!promptMeta) return null;
  const id = (promptMeta.ccId || promptMeta.id || '').toLowerCase();
  const text = (promptMeta.text || '').toLowerCase();
  const single = rawInput
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’-]/g, '')
    .trim();

  if (!single || !/^[a-z]+$/.test(single)) return null;

  let ruleMatched = false;

  if (id === 'wda-starts-poly' || text.includes('starts with "poly-"')) {
    ruleMatched = /^poly[a-z]{3,}$/.test(single) && hasPlausibleWordShape(single);
  } else if (id === 'wda-starts-tri' || text.includes('starts with "tri-"')) {
    ruleMatched = /^tri[a-z]{3,}$/.test(single) && hasPlausibleWordShape(single);
  } else if (id === 'wda-starts-tele' || text.includes('starts with "tele-"')) {
    ruleMatched = /^tele[a-z]{3,}$/.test(single) && hasPlausibleWordShape(single);
  } else if (id === 'wda-starts-auto' || text.includes('starts with "auto-"')) {
    ruleMatched = /^auto[a-z]{3,}$/.test(single) && hasPlausibleWordShape(single);
  } else if (id === 'wda-starts-x' || text.includes('starts with x')) {
    ruleMatched = /^x[a-z]{3,}$/.test(single) && hasPlausibleWordShape(single);
  } else if (id === 'word-starts-boo' || text.includes('starts with "boo"')) {
    ruleMatched = /^boo[a-z]+$/.test(single) && hasPlausibleWordShape(single);
  } else if (id === 'wda-ends-cide' || text.includes('ending in -cide')) {
    ruleMatched = /^[a-z]{3,}cide$/.test(single) && hasPlausibleWordShape(single);
  } else if (id === 'wda-ends-phile' || text.includes('ending in -phile')) {
    ruleMatched = /^[a-z]{3,}phile$/.test(single) && hasPlausibleWordShape(single);
  } else if (id === 'wda-ends-mancy' || text.includes('ending in -mancy')) {
    ruleMatched = /^[a-z]{3,}mancy$/.test(single) && hasPlausibleWordShape(single);
  } else if (id === 'wda-ends-scope' || text.includes('ending in -scope')) {
    ruleMatched = /^[a-z]{3,}scope$/.test(single) && hasPlausibleWordShape(single);
  } else if (id === 'wda-ends-gram' || text.includes('ending in -gram')) {
    ruleMatched = /^[a-z]{3,}gram$/.test(single) && hasPlausibleWordShape(single);
  } else if (id === 'wda-ends-cracy-archy' || text.includes('-cracy or -archy')) {
    ruleMatched = /^[a-z]{3,}(cracy|archy)$/.test(single) && hasPlausibleWordShape(single);
  } else if (id === 'wda-ends-esque' || text.includes('ending in -esque')) {
    ruleMatched = /^[a-z]{3,}esque$/.test(single) && hasPlausibleWordShape(single);
  } else if (id === 'wda-ends-ectomy' || text.includes('ending in -ectomy')) {
    ruleMatched = /^[a-z]{3,}ectomy$/.test(single) && hasPlausibleWordShape(single);
  } else if (id === 'wda-ends-arium-orium' || text.includes('-arium or -orium')) {
    ruleMatched = /^[a-z]{3,}(arium|orium)$/.test(single) && hasPlausibleWordShape(single);
  } else if (id === 'field-ends-ology' || text.includes('ending in -ology')) {
    ruleMatched = /^[a-z]{3,}ology$/.test(single) && hasPlausibleWordShape(single);
  } else if (id === 'wda-ough-word' || text.includes('containing "ough"')) {
    ruleMatched = /^[a-z]*ough[a-z]*$/.test(single) && single.length >= 5 && hasPlausibleWordShape(single);
  } else if (id === 'wda-q-not-u' || text.includes('q without u')) {
    ruleMatched = /q/.test(single) && !/qu/.test(single) && hasPlausibleWordShape(single);
  } else if (id === 'wda-no-vowel-word' || text.includes('no a, e, i, o or u')) {
    ruleMatched = /^[bcdfghjklmnpqrstvwxyz]+$/.test(single) && /y/.test(single) && single.length >= 2 && single.length <= 12 && !/(.)\1\1/.test(single);
  } else if (id === 'wda-rhymes-cat' || text.includes('rhymes with "cat"')) {
    ruleMatched = /^[a-z]{1,12}at$/.test(single) && single.length >= 3 && hasPlausibleWordShape(single);
  } else if (id === 'wda-silent-b' || text.includes('silent b')) {
    ruleMatched = /^[a-z]+(mb|bt)[a-z]*$/.test(single) && hasPlausibleWordShape(single);
  } else if (id === 'wda-silent-g' || text.includes('silent g')) {
    ruleMatched = (/^gn[aeiouy][a-z]+$/.test(single) || /[aeiouy]gn[a-z]*$/.test(single)) && hasPlausibleWordShape(single);
  } else if (id === 'wda-silent-w' || text.includes('silent w')) {
    ruleMatched = (/^wr[aeiouy][a-z]{2,}$/.test(single) || /wright$/.test(single)) && hasPlausibleWordShape(single);
  } else if (id === 'wda-silent-k' || text.includes('silent k')) {
    ruleMatched = /^kn[aeiouy][a-z]+$/.test(single) && hasPlausibleWordShape(single);
  } else if (id === 'wda-compound-water' || text.includes('starts with "water"')) {
    ruleMatched = /^water[a-z]{3,}$/.test(single) && hasPlausibleWordShape(single);
  } else if (id === 'xmasa-snow-word') {
    ruleMatched = (/^snow[a-z]{3,}$/.test(single) || /^[a-z]{3,}snow$/.test(single)) && hasPlausibleWordShape(single);
  } else if (id === 'xmasa-ice-word') {
    ruleMatched = (/^ice[a-z]{3,}$/.test(single) || /^[a-z]{3,}ice$/.test(single)) && hasPlausibleWordShape(single);
  } else if (id === 'xmasa-winter-word') {
    ruleMatched = /^winter[a-z]{3,}$/.test(single) && hasPlausibleWordShape(single);
  }

  if (!ruleMatched) return null;

  return {
    matched: true,
    answer: toDisplayWord(rawInput),
    tier: 'krillion',
    score: TIERS.krillion.score,
    quip: 'deep cut — one in a krillion!'
  };
}

export function matchKrillionAnswer(
  rawInput: string,
  candidates: CompactAnswerTuple[],
  allowFuzzyCorrection: boolean,
  promptMeta?: KrillionPromptMeta
): AnswerLookupOutcome | null {
  const normInput = normalizeAnswerText(rawInput);
  if (!normInput) return null;

  const exactNoArticle = rawInput
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[’'`".,!?;:()\-–—/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const inputVariantList = expandAnswerVariants(normInput, rawInput);
  const inputVariants = new Set(inputVariantList);
  inputVariants.add(exactNoArticle);

  const cachedLabelVariants: string[][] = [];

  // 1. Exact, plural, parenthetical, slash, possessive, US/UK spelling, number, abbreviation, prefix match
  for (let i = 0; i < candidates.length; i++) {
    const [label, code, quip] = candidates[i];
    const normLabel = normalizeAnswerText(label);
    const fullLabel = label
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/&/g, ' and ')
      .replace(/[’'`".,!?;:()\-–—/]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (normLabel === normInput || fullLabel === exactNoArticle || inputVariants.has(normLabel)) {
      const tier = TIER_CODE_MAP[code];
      return {
        matched: true,
        answer: label,
        tier,
        score: TIERS[tier].score,
        quip
      };
    }

    const labelVariants = expandAnswerVariants(normLabel, label);
    cachedLabelVariants.push(labelVariants);
    if (labelVariants.some(v => inputVariants.has(v))) {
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

  // 2. Dynamic rule-based lexical/structural niche validation (rewards valid deep cuts even if uncurated)
  const dynamicHit = matchDynamicNicheRule(rawInput, promptMeta);
  if (dynamicHit) return dynamicHit;

  // 3. Fuzzy typo match across all normalized/expanded variants (distance 1-3 scaled by length)
  if (!allowFuzzyCorrection || normInput.length < 4) return null;

  let best: { item: CompactAnswerTuple; dist: number } | null = null;
  const fuzzyInputList = inputVariantList.slice(0, 6);

  for (let i = 0; i < candidates.length; i++) {
    const item = candidates[i];
    const lVars = cachedLabelVariants[i];
    const primaryLabel = lVars[0];
    const maxDist = primaryLabel.length >= 14 ? 3 : primaryLabel.length >= 7 ? 2 : 1;

    for (let a = 0; a < fuzzyInputList.length; a++) {
      const iv = fuzzyInputList[a];
      if (iv.length < 4) continue;
      for (let b = 0; b < lVars.length && b < 4; b++) {
        const lv = lVars[b];
        if (Math.abs(lv.length - iv.length) > maxDist) continue;
        const d = levenshtein(iv, lv, maxDist);
        if (d <= maxDist && (d < 3 || iv[0] === lv[0])) {
          if (!best || d < best.dist) {
            best = { item, dist: d };
            if (d === 1) break;
          }
        }
      }
      if (best && best.dist === 1) break;
    }
    if (best && best.dist === 1) break;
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
