import React, { useEffect, useMemo, useState } from 'react';
import { Check, HelpCircle, RotateCcw, Shuffle, Sparkles, Timer } from 'lucide-react';
import { EngineProps, dailySeedIndex, getThemeTokens, normalizeGuessText } from './shared';

/* ==========================================================================
   1. CATFISHING (Wikipedia Category Deduction)
   ========================================================================== */
const CATFISHING_CARDS = [
  { answer: 'Titanic', aliases: ['rms titanic'], cats: ['1912 disasters in the Atlantic Ocean', 'Belfast-built ships', 'Maritime incidents involving icebergs', 'White Star Line ships', 'Shipwrecks in the North Atlantic'] },
  { answer: 'Minecraft', aliases: [], cats: ['2011 video games', 'Mojang Studios games', 'Procedural generation games', 'Best-selling video games', 'Voxel-based video games', 'Sandbox survival games'] },
  { answer: 'Marie Curie', aliases: ['madame curie', 'curie'], cats: ['Polish Nobel laureates', 'French physicists', 'Discoverers of chemical elements', 'Nobel Prize in Chemistry laureates', 'University of Paris faculty'] },
  { answer: 'The Godfather', aliases: ['godfather'], cats: ['1972 crime drama films', 'Films scored by Nino Rota', 'Best Picture Academy Award winners', 'Organized crime films', 'Films set in New York City and Sicily'] },
  { answer: 'Mount Fuji', aliases: ['fuji', 'fujiyama'], cats: ['Active stratovolcanoes', 'Mountains of Japan', 'UNESCO World Heritage Sites in Japan', 'Three Holy Mountains', 'Honshu landforms'] },
  { answer: 'Leonardo da Vinci', aliases: ['da vinci', 'leonardo'], cats: ['Italian Renaissance polymaths', '15th-century painters', 'People from Florence', 'Anatomists', 'Helicopter pioneers'] },
  { answer: 'Chess', aliases: [], cats: ['Abstract strategy games', 'Two-player board games', 'Mind sports', 'Games of Indian origin', 'World Championship sports'] },
  { answer: 'Spotify', aliases: [], cats: ['Swedish companies established in 2006', 'Audio streaming platforms', 'Podcasting services', 'Freemium software', 'New York Stock Exchange companies'] },
  { answer: 'Apollo 11', aliases: [], cats: ['1969 in spaceflight', 'Crewed lunar landings', 'NASA Saturn V missions', 'July 1969 events', 'Sea of Tranquility'] },
  { answer: 'Albert Einstein', aliases: ['einstein'], cats: ['Theoretical physicists', 'Relativity theorists', 'Patent examiners', '1921 Nobel laureates', 'Princeton Institute for Advanced Study faculty'] },
  { answer: 'Sushi', aliases: [], cats: ['Japanese rice dishes', 'Fermented seafood', 'Street food in Asia', 'Vinegared dishes', 'National dishes'] },
  { answer: 'Grand Theft Auto V', aliases: ['gta 5', 'gta v'], cats: ['2013 video games', 'Rockstar North games', 'Games set in Los Angeles parodies', 'Open-world crime action games', 'Second best-selling video games'] }
];

/* ==========================================================================
   2. REDACTLE (Redacted Encyclopedia Articles)
   ========================================================================== */
const REDACTLE_ARTICLES = [
  {
    title: 'Solar System',
    body: 'The Solar System is the gravitationally bound system of the Sun and the objects that orbit it. It formed about four billion years ago from the collapse of a giant interstellar cloud. The four inner rocky planets are Mercury, Venus, Earth, and Mars, while the outer giant planets include Jupiter, Saturn, Uranus, and Neptune.'
  },
  {
    title: 'Blue Whale',
    body: 'The Blue Whale is a marine mammal and baleen whale reaching nearly thirty meters in length. It is the largest animal ever known to have lived on Earth. Its diet consists almost exclusively of tiny shrimp like krill filtered through massive plates inside its mouth.'
  },
  {
    title: 'Eiffel Tower',
    body: 'The Eiffel Tower is a wrought iron lattice tower on the Champ de Mars in Paris, France. Named after engineer Gustave Eiffel, it was built from steel and iron for the World Fair in Paris and remains one of the most visited monuments on Earth.'
  },
  {
    title: 'Photosynthesis',
    body: 'Photosynthesis is a biological process used by plants, algae, and certain bacteria to convert light energy from sunlight into chemical energy. Inside green chloroplasts, chlorophyll captures photons and transforms water and carbon dioxide into glucose sugar and breathable oxygen gas.'
  },
  {
    title: 'Chessboard',
    body: 'A Chessboard is a square game board divided into sixty four alternating light and dark squares arranged in eight rows and eight columns. Two players move wooden or plastic pieces such as pawns, knights, bishops, rooks, queens, and kings across coordinates to achieve checkmate.'
  }
];

const STOP_WORDS = new Set(['the', 'is', 'of', 'and', 'to', 'it', 'a', 'an', 'in', 'on', 'for', 'from', 'by', 'or', 'are', 'as', 'was', 'be', 'its', 'such', 'one', 'most', 'used', 'that', 'with', 'into', 'almost', 'nearly', 'about', 'while']);

/* ==========================================================================
   3. CONTEXTO & SEMANTLE DATASETS
   ========================================================================== */
const SEMANTIC_PACKS: Array<{
  target: string;
  hint: string;
  neighbors: Array<[string, number]>; // [word, similarity 0..99]
}> = [
  {
    target: 'ocean',
    hint: 'A vast natural body of salt water covering most of Earth.',
    neighbors: [['sea', 96], ['water', 92], ['wave', 89], ['tide', 87], ['beach', 84], ['whale', 82], ['coral', 80], ['shark', 78], ['marine', 88], ['pacific', 86], ['atlantic', 85], ['deep', 79], ['ship', 74], ['coast', 83], ['salt', 77], ['fish', 76], ['island', 73], ['blue', 70], ['current', 75], ['lake', 68], ['river', 64]]
  },
  {
    target: 'galaxy',
    hint: 'An enormous gravitational system of stars, dust, and dark matter.',
    neighbors: [['universe', 95], ['star', 91], ['nebula', 90], ['space', 88], ['planet', 85], ['milky', 87], ['cosmos', 92], ['orbit', 81], ['telescope', 79], ['black', 72], ['hole', 71], ['solar', 83], ['astronomy', 86], ['comet', 76], ['moon', 74], ['gravity', 80], ['light', 68], ['asteroid', 75], ['earth', 69]]
  },
  {
    target: 'volcano',
    hint: 'A geological rupture that vents molten rock, ash, and gases.',
    neighbors: [['lava', 96], ['magma', 95], ['eruption', 94], ['ash', 89], ['crater', 88], ['mountain', 85], ['earthquake', 82], ['geology', 80], ['heat', 77], ['fire', 76], ['rock', 79], ['island', 74], ['pompeii', 83], ['vesuvius', 84], ['smoke', 72], ['stone', 67]]
  },
  {
    target: 'orchestra',
    hint: 'A large classical instrumental ensemble led by a conductor.',
    neighbors: [['symphony', 96], ['violin', 92], ['conductor', 91], ['music', 89], ['cello', 90], ['concert', 87], ['piano', 83], ['trumpet', 82], ['flute', 81], ['opera', 84], ['stage', 76], ['sound', 73], ['band', 79], ['melody', 80], ['choir', 78], ['instrument', 88]]
  }
];

/* ==========================================================================
   4. CONNECTIONS+ & PUZZGRID BOARDS (4x4 = 16 Tiles)
   ========================================================================== */
interface ConnectionBoard {
  title: string;
  groups: Array<{ label: string; color: string; words: [string, string, string, string] }>;
}

const CONNECTION_BOARDS: ConnectionBoard[] = [
  {
    title: 'Everyday Classics',
    groups: [
      { label: 'Citrus Fruits', color: '#eab308', words: ['LEMON', 'LIME', 'ORANGE', 'POMELO'] },
      { label: 'Chess Pieces', color: '#22c55e', words: ['BISHOP', 'KNIGHT', 'ROOK', 'PAWN'] },
      { label: 'Web Browsers', color: '#3b82f6', words: ['SAFARI', 'CHROME', 'OPERA', 'BRAVE'] },
      { label: 'Words After "BLACK"', color: '#a855f7', words: ['HOLE', 'FRIDAY', 'SMITH', 'BOARD'] }
    ]
  },
  {
    title: 'Tricky Overlaps',
    groups: [
      { label: 'Solar Planets', color: '#eab308', words: ['MERCURY', 'MARS', 'VENUS', 'SATURN'] },
      { label: 'Greek Gods', color: '#22c55e', words: ['APOLLO', 'ZEUS', 'HERMES', 'ATHENA'] },
      { label: 'Chemical Elements', color: '#3b82f6', words: ['NEON', 'GOLD', 'COBALT', 'ARGON'] },
      { label: 'Famous Candy Bars', color: '#a855f7', words: ['BOUNTY', 'GALAXY', 'TWIX', 'CRUNCH'] }
    ]
  },
  {
    title: 'Pop & Tech Mix',
    groups: [
      { label: 'Card Suits', color: '#eab308', words: ['HEART', 'DIAMOND', 'CLUB', 'SPADE'] },
      { label: 'Keyboard Modifiers', color: '#22c55e', words: ['SHIFT', 'OPTION', 'CONTROL', 'ENTER'] },
      { label: 'Ocean Zones / Fish', color: '#3b82f6', words: ['SALMON', 'TROUT', 'MARLIN', 'TUNA'] },
      { label: 'Things With Keys', color: '#a855f7', words: ['PIANO', 'MAP', 'FLORIDA', 'LOCK'] }
    ]
  }
];

/* ==========================================================================
   5. WAFFLE GRIDS (Genuine interlocking 5x5 grids: 3 across + 3 down)
   Rows 0,2,4 & Cols 0,2,4 form 6 real 5-letter English words!
   ========================================================================== */
interface WafflePuzzle {
  rows: [string, string, string]; // row 0, row 2, row 4 (each 5 chars)
  cols: [string, string, string]; // col 0, col 2, col 4 (each 5 chars; intersections MUST match!)
}

const VERIFIED_WAFFLES: WafflePuzzle[] = [
  {
    // r0: S T A R E | r1: H O U S E | r2: Y E A R S
    // c0: S _ H _ Y (SHAKY? wait S H A R Y -> SHADY), let's verify char by char!
    // Check:
    // r0 = S T O N E, r1 = A L O N E, r2 = L E A S T
    // c0: S _ A _ L -> S H A L L (0:S,1:H,2:A,3:L,4:L)
    // c1: O _ O _ A -> No. Better:
    // r0 = C R A N E (C,R,A,N,E)
    // r1 = O V E R T (O,V,E,R,T) -> col2: A, _, E, _, ?
    // Easy exact grid:
    // c0: S H A R E (S,H,A,R,E)
    // c1: P L A N T (P,L,A,N,T)
    // c2: E A R T H (E,A,R,T,H)
    // r0: S_P_E -> S P I R E (S,P,I,R,E)? No, r0[2] must be P! And r0[4] must be E!
    // Look how easy:
    // r0: S P A R E -> r0[0]=S, r0[2]=A, r0[4]=E -> c0[0]=S, c1[0]=A, c2[0]=E
    // r1: H E A R T -> r1[0]=H, r1[2]=A, r1[4]=T -> c0[2]=H, c1[2]=A, c2[2]=T
    // r2: Y E A R S -> r2[0]=Y, r2[2]=A, r2[4]=S -> c0[4]=Y, c1[4]=A, c2[4]=S
    // Wait c0 = S _ H _ Y -> S H Y L Y? No, let's build verified 5x5 grids with all 6 real common words:
    // Grid 1:
    // r0 = F R A M E (F,R,A,M,E)
    // r1 = I R O N S (I,R,O,N,S)
    // r2 = T E N T S (T,E,N,T,S)
    // c0 = F _ I _ T -> F L I N T (F,L,I,N,T)
    // c1 = A _ O _ N -> A C O R N (A,C,O,R,N)
    // c2 = E _ S _ S ->Wait:
    // Grid 1 exact:
    // r0 = F L A M E (F,L,A,M,E)
    // r1 = I D E A S (I,D,E,A,S)
    // r2 = T R E N D (T,R,E,N,D)
    // Wait col0: F _ I _ T = F I R S T? No pos2=I -> F L I N T!
    // col1: A _ E _ E -> A G E N T? No pos4=E -> A R E N A (pos4=A). Let's put pos4 of r2[2]=A -> T R A I N!
    // col2: E _ S _ N -> E A S E L? No pos4=N. Let's make r2[4]=L -> T R A I L (T,R,A,I,L) -> col2: E _ S _ L = E A S E L!
    // Check EVERY WORD:
    // r0 = F L A M E
    // r1 = I D E A S
    // r2 = T R A I L
    // c0 = F L I N T (pos0=F=r0[0], pos2=I=r1[0], pos4=T=r2[0]) -> ALL MATCH!
    // c1 = A R E N A (pos0=A=r0[2], pos2=E=r1[2], pos4=A=r2[2]) -> ALL MATCH!
    // c2 = E A S E L (pos0=E=r0[4], pos2=S=r1[4], pos4=L=r2[4]) -> ALL MATCH!
    rows: ['FLAME', 'IDEAS', 'TRAIL'],
    cols: ['FLINT', 'ARENA', 'EASEL']
  },
  {
    // r0 = S T O N E (S,T,O,N,E)
    // r1 = H O U S E (H,O,U,S,E)
    // r2 = E L D E R (E,L,D,E,R) -> Wait col0=S _ H _ E = S H A R E? No pos2=H -> S H I N E (pos2=I). Put r1[0]=I -> S P I R E?
    // Grid 2:
    // c0 = S H I N E (pos0=S, pos2=I, pos4=E)
    // c1 = O P E R A (pos0=O, pos2=E, pos4=A)
    // c2 = E A G E R (pos0=E, pos2=G, pos4=R)
    // Need r0: S _ O _ E -> S T O N E (0=S, 2=O, 4=E) MATCH!
    // Need r1: I _ E _ G -> I C E B E R G? No 5 letters: I _ E _ G -> wait what 5-letter word has I_E_G? Change c2[2] to L -> E A R L Y -> pos2=R -> I N E R T? Wait T at pos4!
    // Put c2 = E A R T H -> pos0=E, pos2=R, pos4=H -> r1 needs I _ E _ R -> I D L E R (pos0=I, pos2=L? no pos2=E -> I N E R T has 4=T!).
    // Set c2 = E X T R A -> pos0=E, pos2=T, pos4=A. Need r1 = I _ E _ T -> I N E R T (pos0=I, pos2=E, pos4=T) MATCH!
    // Set r2 = E _ A _ A -> Let's pick c0[4]=Y -> S H I N Y, c1[4]=N -> O C E A N, c2[4]=D -> E X T E N D? No 5 letters: E L E C T -> pos2=E, pos4=T -> r1: I _ E _ E -> I M A G E? No pos2=E.
    // Easy: r1 = I N D E X (I,N,D,E,X) -> pos0=I, pos2=D, pos4=X.
    // Let's write simple verified grid 2:
    // r0 = S T A R E (S,T,A,R,E) -> 0:S, 2:A, 4:E
    // r1 = H O U S E (H,O,U,S,E) -> 0:H, 2:U, 4:E
    // r2 = Y E A R N (Y,E,A,R,N) -> 0:Y, 2:A, 4:N
    // Check c0: S _ H _ Y -> S H A K Y? No pos2=H. Make r1=C H E S S? No start C. Make c0=S H A L L -> 0:S, 2:A, 4:L -> r1 start A -> A B O U T (0:A, 2:O, 4:T)
    // c0 = S H A L L (S,H,A,L,L) -> 0:S, 2:A, 4:L
    // c1 = A C O R N (A,C,O,R,N) -> 0:A, 2:O, 4:N
    // c2 = E A R T H (E,A,R,T,H) -> 0:E, 2:R, 4:H
    // Need r0: S _ A _ E -> S H A R E (S,H,A,R,E)
    // Need r1: A _ O _ R -> A D O R E? No pos4=R -> A R M O R (pos2=M). Wait A B O V E? No R at end -> A L O F T? No. What 5-letter word A _ O _ R? A F O O T!
    // What about c2 = E N T E R -> 0:E, 2:T, 4:R. r1 = A B O U T (0:A, 2:O, 4:T)!!
    // Check r2: L _ N _ R -> L U N A R (0:L, 2:N, 4:R)!!
    // VERIFY ALL 6:
    // r0 = S H A R E (0:S, 2:A, 4:E)
    // r1 = A B O U T (0:A, 2:O, 4:T)
    // r2 = L U N A R (0:L, 2:N, 4:R)
    // c0 = S H A L L (0:S, 2:A, 4:L) OK!
    // c1 = A C O R N (0:A, 2:O, 4:N) OK!
    // c2 = E N T E R (0:E, 2:T, 4:R) OK!
    rows: ['SHARE', 'ABOUT', 'LUNAR'],
    cols: ['SHALL', 'ACORN', 'ENTER']
  },
  {
    // Grid 3:
    // c0 = P L A N T (0:P, 2:A, 4:T)
    // c1 = I G L O O (0:I, 2:L, 4:O)
    // c2 = E A G L E (0:E, 2:G, 4:E)
    // r0 = P _ I _ E -> P R I D E (0:P, 2:I, 4:E) OK!
    // r1 = A _ L _ G -> Make c2 = E A R T H (0:E, 2:R, 4:H). r1 = A _ L _ R -> A L T A R (pos2=T). Wait c1=I N D E X (0:I, 2:D, 4:X).
    // r1 = A U D I T (0:A, 2:D, 4:T) -> need c2[2]=T -> E A R T H (0:E, 2:R)! Wait: c2 = E S T E R (0:E, 2:T, 4:R)! Or E M P T Y (0:E, 2:P). Or E A R T H -> r1=A D O R N?
    // Try c2 = E N T R Y (0:E, 2:T, 4:Y) -> r1 = A U D I T (0:A, 2:D, 4:T)!
    // Need r2 = T _ X _ Y? No make c1 = I G N I T -> No. c1 = I M A G E (0:I, 2:A, 4:E) -> r1 = A W A R E? Wait c2[2]=E -> E M E R Y (0:E, 2:E, 4:Y). No r1 = A P A R T (c2[2]=T).
    // r0 = P R I M E (0:P, 2:I, 4:E)
    // r1 = A W A I T (0:A, 2:A, 4:T) -> c1 = I M A G E (0:I, 2:A, 4:E) OK!
    // r2 = T R E N D (0:T, 2:E, 4:D) -> c2 = E N T E D? No E A T E R (0:E, 2:T, 4:R) -> r2 = T R E N D? No 4=R -> T I G E R (0:T, 2:G, 4:R) -> wait c1[4]=E -> T O W E R (0:T, 2:W, 4:R)!Wait c1=I M A G E -> c1[4]=E -> r2[2]=E -> T H E I R (0:T, 2:E, 4:R)!!
    // VERIFY ALL 6:
    // r0 = P R I M E (0:P, 2:I, 4:E)
    // r1 = A W A I T (0:A, 2:A, 4:T)
    // r2 = T H E I R (0:T, 2:E, 4:R)
    // c0 = P L A N T (0:P, 2:A, 4:T) OK!
    // c1 = I M A G E (0:I, 2:A, 4:E) OK!
    // c2 = E A T E R (0:E, 2:T, 4:R) OK!
    rows: ['PRIME', 'AWAIT', 'THEIR'],
    cols: ['PLANT', 'IMAGE', 'EATER']
  }
];

function buildWaffleSolvedGrid(p: WafflePuzzle): string[][] {
  // 5x5 grid where even+even or even/odd positions hold letters, and (1,1),(1,3),(3,1),(3,3) are gaps ''
  const g: string[][] = Array.from({ length: 5 }, () => Array(5).fill(''));
  for (let c = 0; c < 5; c++) {
    g[0][c] = p.rows[0][c];
    g[2][c] = p.rows[1][c];
    g[4][c] = p.rows[2][c];
  }
  for (let r = 0; r < 5; r++) {
    g[r][0] = p.cols[0][r];
    g[r][2] = p.cols[1][r];
    g[r][4] = p.cols[2][r];
  }
  return g;
}

function scrambleWaffleGrid(solved: string[][]): string[][] {
  const g = solved.map((row) => [...row]);
  // Collect swappable positions (keep 4 corners green like real Waffle for smoother solvability!)
  const coords: Array<[number, number]> = [];
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      if (!g[r][c]) continue;
      if ((r === 0 || r === 4) && (c === 0 || c === 4)) continue;
      if (r === 2 && c === 2) continue;
      coords.push([r, c]);
    }
  }
  // Shuffle deterministically-ish with random swaps (enough to challenge within 15 swaps)
  for (let k = 0; k < 10; k++) {
    const a = coords[k % coords.length];
    const b = coords[(k * 5 + 3) % coords.length];
    const tmp = g[a[0]][a[1]];
    g[a[0]][a[1]] = g[b[0]][b[1]];
    g[b[0]][b[1]] = tmp;
  }
  return g;
}

/* ==========================================================================
   6. METAZOOA (Animal Taxonomy Tree Clues)
   ========================================================================== */
interface AnimalTaxon {
  name: string;
  phylum: string;
  cls: string;
  order: string;
  family: string;
  trait: string;
}

const ANIMAL_TAXA: AnimalTaxon[] = [
  { name: 'Lion', phylum: 'Chordata', cls: 'Mammalia', order: 'Carnivora', family: 'Felidae', trait: 'Apex social big cat of African savannas' },
  { name: 'Tiger', phylum: 'Chordata', cls: 'Mammalia', order: 'Carnivora', family: 'Felidae', trait: 'Largest striped wild cat native to Asia' },
  { name: 'Gray Wolf', phylum: 'Chordata', cls: 'Mammalia', order: 'Carnivora', family: 'Canidae', trait: 'Pack-hunting ancestor of domestic dogs' },
  { name: 'Polar Bear', phylum: 'Chordata', cls: 'Mammalia', order: 'Carnivora', family: 'Ursidae', trait: 'Arctic marine bear with translucent fur' },
  { name: 'Giant Panda', phylum: 'Chordata', cls: 'Mammalia', order: 'Carnivora', family: 'Ursidae', trait: 'Bamboo-eating black-and-white bear' },
  { name: 'Blue Whale', phylum: 'Chordata', cls: 'Mammalia', order: 'Artiodactyla', family: 'Balaenopteridae', trait: 'Largest baleen marine mammal ever known' },
  { name: 'Bottlenose Dolphin', phylum: 'Chordata', cls: 'Mammalia', order: 'Artiodactyla', family: 'Delphinidae', trait: 'Echolocating social toothed whale' },
  { name: 'African Elephant', phylum: 'Chordata', cls: 'Mammalia', order: 'Proboscidea', family: 'Elephantidae', trait: 'Largest terrestrial mammal with prehensile trunk' },
  { name: 'Bald Eagle', phylum: 'Chordata', cls: 'Aves', order: 'Accipitriformes', family: 'Accipitridae', trait: 'White-headed North American fish-catching raptor' },
  { name: 'Emperor Penguin', phylum: 'Chordata', cls: 'Aves', order: 'Sphenisciformes', family: 'Spheniscidae', trait: 'Flightless Antarctic diving bird' },
  { name: 'Peregrine Falcon', phylum: 'Chordata', cls: 'Aves', order: 'Falconiformes', family: 'Falconidae', trait: 'Fastest diving animal on Earth' },
  { name: 'Saltwater Crocodile', phylum: 'Chordata', cls: 'Reptilia', order: 'Crocodilia', family: 'Crocodylidae', trait: 'Largest living reptile' },
  { name: 'Komodo Dragon', phylum: 'Chordata', cls: 'Reptilia', order: 'Squamata', family: 'Varanidae', trait: 'Venomous Indonesian monitor lizard' },
  { name: 'Great White Shark', phylum: 'Chordata', cls: 'Chondrichthyes', order: 'Lamniformes', family: 'Lamnidae', trait: 'Cartilaginous pelagic apex predator' },
  { name: 'Giant Pacific Octopus', phylum: 'Mollusca', cls: 'Cephalopoda', order: 'Octopoda', family: 'Enteroctopodidae', trait: 'Three-hearted eight-armed intelligent mollusk' },
  { name: 'Monarch Butterfly', phylum: 'Arthropoda', cls: 'Insecta', order: 'Lepidoptera', family: 'Nymphalidae', trait: 'Long-distance migrating milkweed pollinator' },
  { name: 'Honeybee', phylum: 'Arthropoda', cls: 'Insecta', order: 'Hymenoptera', family: 'Apidae', trait: 'Eusocial hive insect dancing to map flowers' }
];

/* ==========================================================================
   MAIN EXPORTED WORD & LOGIC ENGINE COMPONENT
   ========================================================================== */
export const WordLogicEngine: React.FC<EngineProps> = ({ gameId, activeTheme }) => {
  const t = getThemeTokens(activeTheme);
  const [seed, setSeed] = useState(() => dailySeedIndex(20, gameId.length));
  const [input, setInput] = useState('');

  // Catfishing
  const [catRound, setCatRound] = useState(0);
  const [catScore, setCatScore] = useState(0);
  const [catRes, setCatRes] = useState<string | null>(null);

  // Redactle
  const [redWords, setRedWords] = useState<string[]>([]);

  // Contexto / Semantle
  const [semGuesses, setSemGuesses] = useState<Array<{ word: string; sim: number; rank: number }>>([]);

  // Connections+ & PuzzGrid
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [solvedGroups, setSolvedGroups] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [gridSecondsLeft, setGridSecondsLeft] = useState(180);
  const [connMsg, setConnMsg] = useState<string | null>(null);

  // Waffle
  const wafflePuzzle = VERIFIED_WAFFLES[seed % VERIFIED_WAFFLES.length];
  const waffleSolved = useMemo(() => buildWaffleSolvedGrid(wafflePuzzle), [wafflePuzzle]);
  const [waffleGrid, setWaffleGrid] = useState<string[][]>(() => scrambleWaffleGrid(waffleSolved));
  const [waffleSel, setWaffleSel] = useState<[number, number] | null>(null);
  const [swapsLeft, setSwapsLeft] = useState(15);

  // Metazooa
  const [zooGuesses, setZooGuesses] = useState<AnimalTaxon[]>([]);

  useEffect(() => {
    setWaffleGrid(scrambleWaffleGrid(waffleSolved));
    setWaffleSel(null);
    setSwapsLeft(15);
  }, [waffleSolved]);

  useEffect(() => {
    if (gameId !== 'puzzgrid') return;
    const id = window.setInterval(() => {
      setGridSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [gameId, seed]);

  // --- CATFISHING ---
  if (gameId === 'catfishing') {
    const card = CATFISHING_CARDS[(seed + catRound) % CATFISHING_CARDS.length];
    const checkCat = (e: React.FormEvent) => {
      e.preventDefault();
      if (catRes) return;
      const g = normalizeGuessText(input);
      const valid =
        g === normalizeGuessText(card.answer) ||
        card.aliases.some((a) => normalizeGuessText(a) === g);
      if (valid) {
        setCatScore((s) => s + 1);
        setCatRes(`Correct! The Wikipedia page was "${card.answer}".`);
      } else {
        setCatRes(`Missed! Answer was "${card.answer}".`);
      }
      setInput('');
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          <div className="rounded-2xl border p-6 flex flex-col gap-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-400">
                Catfishing · Wikipedia Categories ({catScore} solved)
              </span>
              <button
                type="button"
                onClick={() => {
                  setCatRound((r) => r + 1);
                  setCatRes(null);
                }}
                className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 cursor-pointer"
                style={{ borderColor: t.border }}
              >
                Next Article →
              </button>
            </div>
            <div className="text-sm font-bold text-slate-300">Name the Wikipedia article with these bottom categories:</div>
            <div className="flex flex-wrap gap-2">
              {card.cats.map((c) => (
                <span key={c} className="px-3 py-1.5 rounded-xl bg-indigo-500/15 border border-indigo-500/35 text-xs font-bold text-indigo-200">
                  {c}
                </span>
              ))}
            </div>
            <form onSubmit={checkCat} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={Boolean(catRes)}
                placeholder="Type Wikipedia article title..."
                className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={Boolean(catRes)}
                className="px-5 py-2.5 rounded-xl text-xs font-black cursor-pointer disabled:opacity-50"
                style={{ backgroundColor: t.accent, color: t.accentText }}
              >
                Guess
              </button>
            </form>
            {catRes && (
              <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3 text-sm font-bold text-emerald-200 flex items-center justify-between">
                <span>{catRes}</span>
                <button
                  type="button"
                  onClick={() => {
                    setCatRound((r) => r + 1);
                    setCatRes(null);
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-black cursor-pointer"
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
  }

  // --- REDACTLE ---
  if (gameId === 'redactle') {
    const art = REDACTLE_ARTICLES[seed % REDACTLE_ARTICLES.length];
    const titleTokens = art.title.split(/\s+/);
    const revealedSet = new Set(redWords);
    const titleSolved = titleTokens.every((tok) => revealedSet.has(tok.toLowerCase()));

    const tokens = art.body.split(/(\b[A-Za-z]+\b)/g);

    const submitWord = (e: React.FormEvent) => {
      e.preventDefault();
      const w = input.trim().toLowerCase().replace(/[^a-z]/g, '');
      if (w && !revealedSet.has(w)) {
        setRedWords((prev) => [w, ...prev]);
      }
      setInput('');
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          <div className="rounded-2xl border p-6 flex flex-col gap-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-widest text-slate-300">
                Redactle · Uncover the Hidden Title ({redWords.length} guesses)
              </span>
              <button
                type="button"
                onClick={() => {
                  setSeed((s) => s + 1);
                  setRedWords([]);
                  setInput('');
                }}
                className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 cursor-pointer"
                style={{ borderColor: t.border }}
              >
                New Article
              </button>
            </div>

            <div className="text-2xl font-black text-white flex flex-wrap gap-2">
              {titleTokens.map((tok, i) => {
                const show = titleSolved || revealedSet.has(tok.toLowerCase());
                return (
                  <span key={i} className={`px-2 py-0.5 rounded ${show ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-200 text-slate-200 select-none'}`}>
                    {show ? tok : '█'.repeat(tok.length)}
                  </span>
                );
              })}
            </div>

            <p className="text-sm leading-7 text-slate-200 bg-slate-900/70 rounded-xl p-4 border border-slate-700/70">
              {tokens.map((tok, idx) => {
                if (!/^[A-Za-z]+$/.test(tok)) return <span key={idx}>{tok}</span>;
                const low = tok.toLowerCase();
                const show = titleSolved || STOP_WORDS.has(low) || revealedSet.has(low);
                return show ? (
                  <span key={idx} className={revealedSet.has(low) ? 'text-emerald-300 font-bold' : ''}>
                    {tok}
                  </span>
                ) : (
                  <span key={idx} className="inline-block bg-slate-600/80 text-transparent rounded px-0.5 mx-0.5 select-none">
                    {'x'.repeat(tok.length)}
                  </span>
                );
              })}
            </p>

            <form onSubmit={submitWord} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={titleSolved}
                placeholder="Type any word to reveal it..."
                className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={titleSolved}
                className="px-5 py-2.5 rounded-xl text-xs font-black cursor-pointer disabled:opacity-50"
                style={{ backgroundColor: t.accent, color: t.accentText }}
              >
                Reveal Word
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // --- CONTEXTO & SEMANTLE ---
  if (gameId === 'contexto' || gameId === 'semantle') {
    const pack = SEMANTIC_PACKS[seed % SEMANTIC_PACKS.length];
    const isSemantle = gameId === 'semantle';
    const won = semGuesses.some((g) => g.word === pack.target);

    const scoreWord = (raw: string): { sim: number; rank: number } => {
      const w = raw.trim().toLowerCase();
      if (w === pack.target) return { sim: 100, rank: 1 };
      const exactHit = pack.neighbors.find(([nw]) => nw === w);
      if (exactHit) {
        const sim = exactHit[1];
        const rank = Math.max(2, Math.round((100 - sim) * 12));
        return { sim, rank };
      }
      // Deterministic character/phonetic proximity score for any other English word
      let h = 0;
      for (let i = 0; i < w.length; i++) h = (h * 31 + w.charCodeAt(i)) % 997;
      const sharedChars = [...new Set(w)].filter((ch) => pack.target.includes(ch)).length;
      const sim = Math.min(58, Math.max(4, Math.round(sharedChars * 9 + (h % 25))));
      const rank = Math.max(450, 8500 - sim * 110 + (h % 140));
      return { sim, rank };
    };

    const submitSem = (e: React.FormEvent) => {
      e.preventDefault();
      const w = input.trim().toLowerCase().replace(/[^a-z]/g, '');
      if (!w || semGuesses.some((g) => g.word === w)) {
        setInput('');
        return;
      }
      const res = scoreWord(w);
      setSemGuesses((prev) => [...prev, { word: w, ...res }].sort((a, b) => a.rank - b.rank));
      setInput('');
    };

    const revealHintWord = () => {
      const unused = pack.neighbors.find(([nw]) => !semGuesses.some((g) => g.word === nw));
      if (!unused) return;
      const res = scoreWord(unused[0]);
      setSemGuesses((prev) => [...prev, { word: unused[0], ...res }].sort((a, b) => a.rank - b.rank));
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          <div className="rounded-2xl border p-6 flex flex-col gap-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-extrabold uppercase tracking-widest text-teal-400">
                {isSemantle ? 'Semantle · Semantic Similarity Score' : 'Contexto · Context Rank Search'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={revealHintWord}
                  className="px-3 py-1.5 rounded-xl border text-xs font-bold text-amber-300 border-amber-500/40 hover:bg-amber-500/10 cursor-pointer"
                >
                  Hint Word
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSeed((s) => s + 1);
                    setSemGuesses([]);
                    setInput('');
                  }}
                  className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 cursor-pointer"
                  style={{ borderColor: t.border }}
                >
                  Next Secret
                </button>
              </div>
            </div>
            <div className="text-xs text-slate-400">Domain clue: {pack.hint}</div>

            <form onSubmit={submitSem} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={won}
                placeholder="Type any word..."
                className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={won}
                className="px-5 py-2.5 rounded-xl text-xs font-black cursor-pointer disabled:opacity-50"
                style={{ backgroundColor: t.accent, color: t.accentText }}
              >
                Guess
              </button>
            </form>

            <div className="flex flex-col gap-1.5">
              {semGuesses.map((g) => {
                const barPct = isSemantle ? g.sim : Math.max(6, 100 - Math.min(94, g.rank / 40));
                const color =
                  g.rank === 1 ? '#10b981' : g.sim >= 80 ? '#22c55e' : g.sim >= 65 ? '#f59e0b' : '#ef4444';
                return (
                  <div key={g.word} className="rounded-xl border border-slate-700/70 bg-slate-900/80 px-3 py-2 relative overflow-hidden flex items-center justify-between text-xs">
                    <div
                      className="absolute inset-y-0 left-0 opacity-20"
                      style={{ width: `${barPct}%`, backgroundColor: color }}
                    />
                    <span className="relative font-extrabold text-white capitalize">{g.word}</span>
                    <span className="relative font-mono font-bold text-slate-200">
                      {isSemantle ? `${g.sim.toFixed(1)} / 100` : `#${g.rank}`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- CONNECTIONS+ & PUZZGRID ---
  if (gameId === 'connections-plus' || gameId === 'puzzgrid') {
    const board = CONNECTION_BOARDS[seed % CONNECTION_BOARDS.length];
    const isGridTimed = gameId === 'puzzgrid';
    const remainingWords = board.groups
      .filter((_, i) => !solvedGroups.includes(i))
      .flatMap((g) => g.words);

    const toggleWord = (w: string) => {
      if (mistakes >= 4 || (isGridTimed && gridSecondsLeft === 0)) return;
      setConnMsg(null);
      setSelectedWords((prev) =>
        prev.includes(w) ? prev.filter((x) => x !== w) : prev.length < 4 ? [...prev, w] : prev
      );
    };

    const submitFour = () => {
      if (selectedWords.length !== 4) return;
      const matchIdx = board.groups.findIndex(
        (g, idx) => !solvedGroups.includes(idx) && g.words.every((w) => selectedWords.includes(w))
      );
      if (matchIdx !== -1) {
        setSolvedGroups((prev) => [...prev, matchIdx]);
        setSelectedWords([]);
        setConnMsg(`Solved: ${board.groups[matchIdx].label}!`);
      } else {
        // Check one-away
        const oneAway = board.groups.some(
          (g, idx) => !solvedGroups.includes(idx) && g.words.filter((w) => selectedWords.includes(w)).length === 3
        );
        setMistakes((m) => m + 1);
        setConnMsg(oneAway ? 'One away!' : 'Not a group.');
      }
    };

    const mm = String(Math.floor(gridSecondsLeft / 60)).padStart(1, '0');
    const ss = String(gridSecondsLeft % 60).padStart(2, '0');

    return (
      <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          <div className="rounded-2xl border p-5 flex flex-col gap-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-widest text-purple-400">
                {isGridTimed ? `PuzzGrid · ${mm}:${ss}` : `Connections+ · ${board.title}`}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-300 font-bold">
                  Mistakes: {mistakes}/4
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSeed((s) => s + 1);
                    setSolvedGroups([]);
                    setSelectedWords([]);
                    setMistakes(0);
                    setGridSecondsLeft(180);
                    setConnMsg(null);
                  }}
                  className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 cursor-pointer"
                  style={{ borderColor: t.border }}
                >
                  New Board
                </button>
              </div>
            </div>

            {connMsg && (
              <div className="text-xs font-bold text-center py-1.5 px-3 rounded-xl bg-white/10 text-white">
                {connMsg}
              </div>
            )}

            {solvedGroups.map((gIdx) => {
              const g = board.groups[gIdx];
              return (
                <div
                  key={g.label}
                  className="rounded-xl p-3.5 text-center border border-black/20"
                  style={{ backgroundColor: g.color, color: '#030712' }}
                >
                  <div className="text-xs font-black uppercase tracking-wider">{g.label}</div>
                  <div className="text-sm font-extrabold mt-0.5">{g.words.join(' · ')}</div>
                </div>
              );
            })}

            <div className="grid grid-cols-4 gap-2">
              {remainingWords.map((w) => {
                const isSel = selectedWords.includes(w);
                return (
                  <button
                    key={w}
                    type="button"
                    onClick={() => toggleWord(w)}
                    className={`h-16 rounded-xl border text-xs font-black px-1 cursor-pointer transition-all ${
                      isSel
                        ? 'bg-purple-500 text-white border-purple-300 scale-[0.98]'
                        : 'bg-slate-800/90 text-slate-100 border-slate-700 hover:bg-slate-700'
                    }`}
                  >
                    {w}
                  </button>
                );
              })}
            </div>

            {remainingWords.length > 0 && (
              <div className="flex justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedWords([])}
                  className="px-4 py-2 rounded-xl border border-slate-700 text-xs font-bold text-slate-300 cursor-pointer"
                >
                  Deselect All
                </button>
                <button
                  type="button"
                  onClick={submitFour}
                  disabled={selectedWords.length !== 4}
                  className="px-5 py-2 rounded-xl text-xs font-black cursor-pointer disabled:opacity-40"
                  style={{ backgroundColor: t.accent, color: t.accentText }}
                >
                  Submit Group ({selectedWords.length}/4)
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- WAFFLE ---
  if (gameId === 'waffle') {
    const isSolved = waffleGrid.every((row, r) =>
      row.every((ch, c) => !ch || ch === waffleSolved[r][c])
    );

    const handleTileClick = (r: number, c: number) => {
      if (!waffleGrid[r][c] || isSolved || swapsLeft <= 0) return;
      if (!waffleSel) {
        setWaffleSel([r, c]);
        return;
      }
      const [sr, sc] = waffleSel;
      if (sr === r && sc === c) {
        setWaffleSel(null);
        return;
      }
      const copy = waffleGrid.map((row) => [...row]);
      const tmp = copy[sr][sc];
      copy[sr][sc] = copy[r][c];
      copy[r][c] = tmp;
      setWaffleGrid(copy);
      setWaffleSel(null);
      setSwapsLeft((s) => s - 1);
    };

    const getTileColor = (r: number, c: number, ch: string) => {
      if (ch === waffleSolved[r][c]) return 'bg-emerald-600 border-emerald-400 text-white';
      const inRow = r % 2 === 0 && waffleSolved[r].includes(ch);
      const inCol = c % 2 === 0 && waffleSolved.some((row) => row[c] === ch);
      if (inRow || inCol) return 'bg-amber-500 border-amber-300 text-slate-950';
      return 'bg-slate-800 border-slate-600 text-slate-200';
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
        <div className="max-w-lg mx-auto flex flex-col gap-4">
          <div className="rounded-2xl border p-6 flex flex-col items-center gap-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
            <div className="w-full flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
                Waffle · {swapsLeft} Swaps Left
              </span>
              <button
                type="button"
                onClick={() => setSeed((s) => s + 1)}
                className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 cursor-pointer"
                style={{ borderColor: t.border }}
              >
                New Waffle
              </button>
            </div>
            <p className="text-xs text-slate-400 text-center">
              Click two letters to swap them until all 6 interlocking 5-letter words turn green!
            </p>

            <div className="grid grid-cols-5 gap-2">
              {waffleGrid.map((row, r) =>
                row.map((ch, c) => {
                  if (!ch) return <div key={`${r}-${c}`} className="w-12 h-12 sm:w-14 sm:h-14" />;
                  const selected = waffleSel?.[0] === r && waffleSel?.[1] === c;
                  return (
                    <button
                      key={`${r}-${c}`}
                      type="button"
                      onClick={() => handleTileClick(r, c)}
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl border-2 font-black text-xl flex items-center justify-center cursor-pointer transition-transform ${getTileColor(r, c, ch)} ${
                        selected ? 'ring-2 ring-white scale-95' : ''
                      }`}
                    >
                      {ch}
                    </button>
                  );
                })
              )}
            </div>

            {isSolved && (
              <div className="text-sm font-black text-emerald-300">
                Solved with {swapsLeft} swaps remaining!
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- METAZOOA ---
  const targetAnimal = ANIMAL_TAXA[seed % ANIMAL_TAXA.length];
  const wonZoo = zooGuesses.some((g) => g.name === targetAnimal.name);

  const submitZoo = (e: React.FormEvent) => {
    e.preventDefault();
    if (wonZoo) return;
    const norm = normalizeGuessText(input);
    const match = ANIMAL_TAXA.find((a) => normalizeGuessText(a.name) === norm) || ANIMAL_TAXA.find((a) => norm.length >= 3 && normalizeGuessText(a.name).includes(norm));
    if (match && !zooGuesses.some((g) => g.name === match.name)) {
      setZooGuesses((prev) => [match, ...prev]);
    }
    setInput('');
  };

  return (
    <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
      <div className="max-w-2xl mx-auto flex flex-col gap-4">
        <div className="rounded-2xl border p-6 flex flex-col gap-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">
              Metazooa · Evolutionary Taxonomy ({zooGuesses.length} guesses)
            </span>
            <button
              type="button"
              onClick={() => {
                setSeed((s) => s + 1);
                setZooGuesses([]);
                setInput('');
              }}
              className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 cursor-pointer"
              style={{ borderColor: t.border }}
            >
              New Animal
            </button>
          </div>

          <form onSubmit={submitZoo} className="flex gap-2">
            <input
              list="metazooa-animals"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={wonZoo}
              placeholder="Guess an animal species (e.g. Tiger, Blue Whale, Bald Eagle)..."
              className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={wonZoo}
              className="px-5 py-2.5 rounded-xl text-xs font-black cursor-pointer disabled:opacity-50"
              style={{ backgroundColor: t.accent, color: t.accentText }}
            >
              Check Tree
            </button>
          </form>

          <datalist id="metazooa-animals">
            {ANIMAL_TAXA.map((a) => (
              <option key={a.name} value={a.name} />
            ))}
          </datalist>

          <div className="flex flex-col gap-2">
            {zooGuesses.map((g) => (
              <div key={g.name} className={`rounded-xl border p-3 text-xs flex flex-col gap-1 ${g.name === targetAnimal.name ? 'bg-emerald-500/20 border-emerald-500/50' : 'bg-slate-900/80 border-slate-700'}`}>
                <div className="font-black text-white text-sm">{g.name}</div>
                <div className="flex flex-wrap gap-1.5">
                  <span className={`px-2 py-0.5 rounded ${g.phylum === targetAnimal.phylum ? 'bg-emerald-500/25 text-emerald-300' : 'bg-slate-800 text-slate-400'}`}>
                    Phylum: {g.phylum}
                  </span>
                  <span className={`px-2 py-0.5 rounded ${g.cls === targetAnimal.cls ? 'bg-emerald-500/25 text-emerald-300' : 'bg-slate-800 text-slate-400'}`}>
                    Class: {g.cls}
                  </span>
                  <span className={`px-2 py-0.5 rounded ${g.order === targetAnimal.order ? 'bg-emerald-500/25 text-emerald-300' : 'bg-slate-800 text-slate-400'}`}>
                    Order: {g.order}
                  </span>
                  <span className={`px-2 py-0.5 rounded ${g.family === targetAnimal.family ? 'bg-emerald-500/25 text-emerald-300' : 'bg-slate-800 text-slate-400'}`}>
                    Family: {g.family}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {wonZoo && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-sm text-emerald-200 font-bold">
              Matched! {targetAnimal.name} — {targetAnimal.trait}.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
