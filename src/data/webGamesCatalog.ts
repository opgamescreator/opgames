export type WebGameCategory =
  | 'All'
  | 'Estimation & Scale'
  | 'History & Time'
  | 'Geography & Maps'
  | 'Trivia & Logic'
  | 'Numbers & Price'
  | 'Pop Culture';

export interface WebGameEntry {
  id: string;
  title: string;
  url: string;
  domain: string;
  category: Exclude<WebGameCategory, 'All'>;
  cadence: string;
  tagline: string;
  accent: string;
  featured?: boolean;
}

export const WEB_GAME_CATEGORIES: WebGameCategory[] = [
  'All',
  'Estimation & Scale',
  'History & Time',
  'Geography & Maps',
  'Numbers & Price',
  'Trivia & Logic',
  'Pop Culture'
];

export const WEB_GAMES_CATALOG: WebGameEntry[] = [
  {
    id: 'magnitudle-size-it-up',
    title: 'Magnitudle: Size It Up',
    url: 'https://magnitudle.com/size-it-up',
    domain: 'magnitudle.com/size-it-up',
    category: 'Estimation & Scale',
    cadence: 'Daily Scale Puzzle',
    tagline: 'Compare everyday objects, landmarks, and cosmic giants to guess their true physical size order.',
    accent: '#38bdf8',
    featured: true
  },
  {
    id: 'fermi-gg',
    title: 'Fermi.gg',
    url: 'https://fermi.gg/',
    domain: 'fermi.gg',
    category: 'Estimation & Scale',
    cadence: 'Daily Fermi Estimate',
    tagline: 'Solve wild real-world order-of-magnitude estimation questions in four calibrated rounds.',
    accent: '#a78bfa',
    featured: true
  },
  {
    id: 'magnitudle-hub',
    title: 'Magnitudle',
    url: 'https://magnitudle.com/',
    domain: 'magnitudle.com',
    category: 'Estimation & Scale',
    cadence: 'Daily Estimation Suite',
    tagline: 'Full suite of daily measurement, weight, distance, speed, and duration guessing puzzles.',
    accent: '#22d3ee'
  },
  {
    id: 'higher-lower',
    title: 'The Higher Lower Game',
    url: 'https://www.higherlowergame.com/',
    domain: 'higherlowergame.com',
    category: 'Numbers & Price',
    cadence: 'Endless Streak',
    tagline: 'Guess which real-world search topic gets more monthly Google searches to keep your streak alive.',
    accent: '#34d399'
  },
  {
    id: 'more-or-less',
    title: 'More or Less',
    url: 'https://moreorless.io/',
    domain: 'moreorless.io',
    category: 'Numbers & Price',
    cadence: 'Multiple Modes',
    tagline: 'Compare populations, salaries, box office grosses, and heights in rapid higher-or-lower duels.',
    accent: '#10b981'
  },
  {
    id: 'costcodle',
    title: 'Costcodle',
    url: 'https://costcodle.com/',
    domain: 'costcodle.com',
    category: 'Numbers & Price',
    cadence: 'Daily Price Guess',
    tagline: 'Pinpoint the exact retail warehouse price of today’s mystery bulk item within six tries.',
    accent: '#ef4444'
  },
  {
    id: 'housle',
    title: 'Housle',
    url: 'https://housle.house/',
    domain: 'housle.house',
    category: 'Numbers & Price',
    cadence: 'Daily Real Estate',
    tagline: 'Inspect room-by-room listing photos and estimate the asking price of a real house on the market.',
    accent: '#f59e0b'
  },
  {
    id: 'rankle',
    title: 'Rankle',
    url: 'https://www.rankle.app/',
    domain: 'rankle.app',
    category: 'Numbers & Price',
    cadence: 'Daily Ranking',
    tagline: 'Arrange five surprising contenders in exact order from highest to lowest across fresh daily topics.',
    accent: '#818cf8'
  },
  {
    id: 'listed',
    title: 'Listed',
    url: 'https://listed.fun/',
    domain: 'listed.fun',
    category: 'Numbers & Price',
    cadence: 'Daily Top-10 Rank',
    tagline: 'Uncover and order top-ten global rankings from fewest clues before running out of guesses.',
    accent: '#fb923c'
  },
  {
    id: 'timeguessr',
    title: 'TimeGuessr',
    url: 'https://timeguessr.com/',
    domain: 'timeguessr.com',
    category: 'History & Time',
    cadence: 'Daily 5-Round Challenge',
    tagline: 'Study historical photographs to pinpoint both the exact year and map location around the globe.',
    accent: '#f43f5e'
  },
  {
    id: 'chronophoto',
    title: 'Chronophoto',
    url: 'https://www.chronophoto.app/',
    domain: 'chronophoto.app',
    category: 'History & Time',
    cadence: 'Daily Photo Timeline',
    tagline: 'Inspect fashion, tech, and architecture clues in archival photos to nail the exact year taken.',
    accent: '#ec4899'
  },
  {
    id: 'wikitrivia',
    title: 'WikiTrivia',
    url: 'https://wikitrivia.tomjwatson.com/',
    domain: 'wikitrivia.tomjwatson.com',
    category: 'History & Time',
    cadence: 'Endless Timeline',
    tagline: 'Place historical events, inventions, and famous births onto a growing chronological timeline.',
    accent: '#60a5fa'
  },
  {
    id: 'whentaken',
    title: 'WhenTaken',
    url: 'https://whentaken.com/',
    domain: 'whentaken.com',
    category: 'History & Time',
    cadence: 'Daily Photo Hunt',
    tagline: 'Combine geographic detective work with historical year estimation across five curated scenes.',
    accent: '#fb7185'
  },
  {
    id: 'tradle',
    title: 'Tradle',
    url: 'https://oec.world/en/games/tradle',
    domain: 'oec.world/en/games/tradle',
    category: 'Geography & Maps',
    cadence: 'Daily Trade Puzzle',
    tagline: 'Identify the mystery country strictly from an interactive treemap breakdown of its top exports.',
    accent: '#14b8a6'
  },
  {
    id: 'travle',
    title: 'Travle',
    url: 'https://travle.earth/',
    domain: 'travle.earth',
    category: 'Geography & Maps',
    cadence: 'Daily Border Route',
    tagline: 'Chart the shortest overland route of neighboring countries connecting two destinations.',
    accent: '#2dd4bf'
  },
  {
    id: 'worldle',
    title: 'Worldle',
    url: 'https://worldle.teuteuf.fr/',
    domain: 'worldle.teuteuf.fr',
    category: 'Geography & Maps',
    cadence: 'Daily Map Silhouette',
    tagline: 'Guess the country or territory from its silhouette using distance and compass bearing hints.',
    accent: '#4ade80'
  },
  {
    id: 'globle',
    title: 'Globle',
    url: 'https://globle-game.com/',
    domain: 'globle-game.com',
    category: 'Geography & Maps',
    cadence: 'Daily 3D Globe',
    tagline: 'Hunt down the mystery country on a spinning 3D globe guided by proximity heat colors.',
    accent: '#f97316'
  },
  {
    id: 'flagle',
    title: 'Flagle',
    url: 'https://www.flagle.io/',
    domain: 'flagle.io',
    category: 'Geography & Maps',
    cadence: 'Daily Flag Grid',
    tagline: 'Reveal six hidden grid tiles of a world flag piece by piece and name the nation.',
    accent: '#06b6d4'
  },
  {
    id: 'geogrid',
    title: 'GeoGrid',
    url: 'https://www.geogridgame.com/',
    domain: 'geogridgame.com',
    category: 'Geography & Maps',
    cadence: 'Daily 3x3 Matrix',
    tagline: 'Fill a 3x3 grid of geographic constraints with countries matching borders, capitals, and stats.',
    accent: '#3b82f6'
  },
  {
    id: 'countryle',
    title: 'Countryle',
    url: 'https://www.countryle.com/',
    domain: 'countryle.com',
    category: 'Geography & Maps',
    cadence: 'Daily Atlas Deduction',
    tagline: 'Narrow down the secret nation by comparing hemisphere, continent, population, and climate.',
    accent: '#22c55e'
  },
  {
    id: 'openguessr',
    title: 'OpenGuessr',
    url: 'https://openguessr.com/',
    domain: 'openguessr.com',
    category: 'Geography & Maps',
    cadence: 'Free Street View',
    tagline: 'Drop straight into global street panoramas and drop your pin as close to reality as possible.',
    accent: '#38bdf8'
  },
  {
    id: 'foodguessr',
    title: 'FoodGuessr',
    url: 'https://www.foodguessr.com/',
    domain: 'foodguessr.com',
    category: 'Geography & Maps',
    cadence: 'Daily Culinary Map',
    tagline: 'Examine traditional dishes and ingredient clues to trace cuisines back to their home country.',
    accent: '#f59e0b'
  },
  {
    id: 'factle',
    title: 'Factle',
    url: 'https://frontofficesports.com/trivia/factle/',
    domain: 'frontofficesports.com',
    category: 'Trivia & Logic',
    cadence: 'Daily Top-5 Trivia',
    tagline: 'Predict the top five answers to surprising statistical trivia prompts within five attempts.',
    accent: '#eab308'
  },
  {
    id: 'catfishing',
    title: 'Catfishing',
    url: 'https://catfishing.net/',
    domain: 'catfishing.net',
    category: 'Trivia & Logic',
    cadence: 'Daily Wikipedia Categories',
    tagline: 'Deduce hidden Wikipedia articles using only the real category tags at the bottom of their pages.',
    accent: '#6366f1'
  },
  {
    id: 'redactle',
    title: 'Redactle',
    url: 'https://redactle.net/',
    domain: 'redactle.net',
    category: 'Trivia & Logic',
    cadence: 'Daily Redacted Article',
    tagline: 'Uncover a completely blacked-out encyclopedia article word by word until you reveal its title.',
    accent: '#94a3b8'
  },
  {
    id: 'contexto',
    title: 'Contexto',
    url: 'https://contexto.me/',
    domain: 'contexto.me',
    category: 'Trivia & Logic',
    cadence: 'Daily Semantic Search',
    tagline: 'Find the secret word in unlimited guesses ranked by how closely an AI links your guess in context.',
    accent: '#2dd4bf'
  },
  {
    id: 'semantle',
    title: 'Semantle',
    url: 'https://semantle.com/',
    domain: 'semantle.com',
    category: 'Trivia & Logic',
    cadence: 'Daily Word Vector',
    tagline: 'Chase semantic similarity scores through meaning space to track down today’s secret word.',
    accent: '#34d399'
  },
  {
    id: 'puzzgrid',
    title: 'PuzzGrid',
    url: 'https://www.puzzgrid.com/',
    domain: 'puzzgrid.com',
    category: 'Trivia & Logic',
    cadence: 'Connecting Walls',
    tagline: 'Untangle 16 tricky clues into four hidden thematic groups against a ticking three-minute clock.',
    accent: '#c084fc'
  },
  {
    id: 'connections-plus',
    title: 'Connections+',
    url: 'https://connectionsplus.io/',
    domain: 'connectionsplus.io',
    category: 'Trivia & Logic',
    cadence: 'Unlimited Connections',
    tagline: 'Solve thousands of community-built and archival four-by-four word association boards.',
    accent: '#a855f7'
  },
  {
    id: 'waffle',
    title: 'Waffle',
    url: 'https://wafflegame.net/',
    domain: 'wafflegame.net',
    category: 'Trivia & Logic',
    cadence: 'Daily Swap Puzzle',
    tagline: 'Rearrange letters across a six-word waffle grid in fifteen swaps or fewer to solve every row.',
    accent: '#fbbf24'
  },
  {
    id: 'metazooa',
    title: 'Metazooa',
    url: 'https://metazooa.com/',
    domain: 'metazooa.com',
    category: 'Trivia & Logic',
    cadence: 'Daily Taxonomy Tree',
    tagline: 'Guess animals and climb the evolutionary tree of life using shared taxonomic ancestor clues.',
    accent: '#4ade80'
  },
  {
    id: 'framed',
    title: 'Framed',
    url: 'https://framed.wtf/',
    domain: 'framed.wtf',
    category: 'Pop Culture',
    cadence: 'Daily Movie Stills',
    tagline: 'Name the mystery movie from six progressively clearer still frames pulled straight from the film.',
    accent: '#f87171'
  },
  {
    id: 'guessthe-game',
    title: 'GuessThe.Game',
    url: 'https://guessthe.game/',
    domain: 'guessthe.game',
    category: 'Pop Culture',
    cadence: 'Daily Video Game',
    tagline: 'Identify iconic video games from cropped screenshots and release clues in six guesses.',
    accent: '#38bdf8'
  },
  {
    id: 'gamedle',
    title: 'Gamedle',
    url: 'https://www.gamedle.wtf/',
    domain: 'gamedle.wtf',
    category: 'Pop Culture',
    cadence: 'Classic & Artwork Modes',
    tagline: 'Test your gaming memory across blurred cover art, screenshots, keywords, and spec clues.',
    accent: '#818cf8'
  },
  {
    id: 'bandle',
    title: 'Bandle',
    url: 'https://bandle.app/',
    domain: 'bandle.app',
    category: 'Pop Culture',
    cadence: 'Daily Audio Stems',
    tagline: 'Identify a hit song starting with just the drums and adding bass, keys, guitar, and vocals.',
    accent: '#c084fc'
  },
  {
    id: 'spotle',
    title: 'Spotle',
    url: 'https://spotle.io/',
    domain: 'spotle.io',
    category: 'Pop Culture',
    cadence: 'Daily Music Artist',
    tagline: 'Deduce the mystery recording artist from debut year, genre, group size, and listener rank.',
    accent: '#22c55e'
  },
  {
    id: 'pokedoku',
    title: 'PokeDoku',
    url: 'https://pokedoku.com/',
    domain: 'pokedoku.com',
    category: 'Pop Culture',
    cadence: 'Daily 3x3 Grid',
    tagline: 'Fill a daily 3x3 intersection grid of types, regions, evolutions, and rarity scores.',
    accent: '#facc15'
  },
  {
    id: 'statle',
    title: 'Statle',
    url: 'https://statle.gg/',
    domain: 'statle.gg',
    category: 'Pop Culture',
    cadence: 'Daily Stat Radar',
    tagline: 'Read base-stat radar charts, abilities, and type hints to identify each mystery Pokemon.',
    accent: '#f472b6'
  },
  {
    id: 'loldle',
    title: 'LoLdle',
    url: 'https://loldle.net/',
    domain: 'loldle.net',
    category: 'Pop Culture',
    cadence: 'Daily Champion Quiz',
    tagline: 'Pinpoint League of Legends champions across classic stats, quotes, ability icons, and splashes.',
    accent: '#60a5fa'
  }
];
