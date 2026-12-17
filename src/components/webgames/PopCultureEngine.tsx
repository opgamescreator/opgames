import React, { useMemo, useState } from 'react';
import { Check, Film, Gamepad2, Music, Play, Shuffle, Sparkles, Volume2 } from 'lucide-react';
import { EngineProps, dailySeedIndex, getThemeTokens, normalizeGuessText } from './shared';

/* ==========================================================================
   1. FRAMED / GUESSTHE.GAME / GAMEDLE
   ========================================================================== */
interface ClueMediaItem {
  title: string;
  year: number;
  creator: string;
  genre: string;
  palette: [string, string];
  clues: string[];
}

const FRAMED_MOVIES: ClueMediaItem[] = [
  { title: 'Inception', year: 2010, creator: 'Christopher Nolan', genre: 'Sci-Fi Heist', palette: ['#0f172a', '#38bdf8'], clues: ['Frame 1: A spinning pewter top on a dark wooden table beside ocean waves.', 'Frame 2: A quiet Parisian café street folding upward into a vertical glass skyline.', 'Frame 3: Zero-gravity tuxedo hallway fight inside a rotating hotel corridor.', 'Frame 4: Snow-fortress snowmobile assault on a mountain hospital complex.', 'Frame 5: Cobb waking beside a rainy window on a first-class Boeing flight.', 'Trivia: Score by Hans Zimmer built around slow Edith Piaf brass blasts.'] },
  { title: 'Spider-Man: Into the Spider-Verse', year: 2018, creator: 'Bob Persichetti / Peter Ramsey', genre: 'Animation Action', palette: ['#1e1b4b', '#f43f5e'], clues: ['Frame 1: Spray-painting halftone comic stencils beneath a Brooklyn subway tunnel.', 'Frame 2: Neon comic-book "THWIP" panels popping around a glowing particle collider.', 'Frame 3: Taking the "Leap of Faith" upside-down between Manhattan skyscrapers.', 'Frame 4: Six Spider-heroes swinging beside Alchemax laboratories.', 'Frame 5: Miles Morales in a hoodie and red sneakers over a painted spider suit.', 'Trivia: Won the 2019 Academy Award for Best Animated Feature.'] },
  { title: 'Interstellar', year: 2014, creator: 'Christopher Nolan', genre: 'Sci-Fi Drama', palette: ['#090d16', '#f59e0b'], clues: ['Frame 1: Dust storms rolling through dry golden Midwest cornfields.', 'Frame 2: A rectangular articulated robot walking across shallow icy surf.', 'Frame 3: Mountain-high tidal water wall looming on Miller’s Planet.', 'Frame 4: Ring-shaped Endurance spacecraft silhouetted against Saturn’s rings.', 'Frame 5: Warm amber Tesseract bookshelves stretching into four dimensions.', 'Trivia: Organ soundtrack driven by Hans Zimmer’s Temple Church pipe organ.'] },
  { title: 'The Dark Knight', year: 2008, creator: 'Christopher Nolan', genre: 'Crime Thriller', palette: ['#020617', '#6366f1'], clues: ['Frame 1: Clown masks shattering a downtown bank glass window via zipline.', 'Frame 2: Neon sonar phone-grid glowing across dark Gotham towers.', 'Frame 3: Upside-down 18-wheeler flipping cleanly down LaSalle Street.', 'Frame 4: Two illuminated commuter ferries drifting side-by-side at night.', 'Frame 5: Stark concrete interrogation room flickering violently to harsh white light.', 'Trivia: Heath Ledger won a posthumous Oscar for playing the Joker.'] },
  { title: 'Jurassic Park', year: 1993, creator: 'Steven Spielberg', genre: 'Sci-Fi Adventure', palette: ['#064e3b', '#facc15'], clues: ['Frame 1: Concentric ripples vibrating inside a clear plastic water cup.', 'Frame 2: Electric yellow-and-green Ford Explorers paused under massive wooden gates.', 'Frame 3: Amber-encased mosquito resting atop a white bone cane.', 'Frame 4: Rain-soaked stainless steel commercial kitchen reflecting twin claws.', 'Frame 5: Giant banner reading "WHEN DINOSAURS RULED THE EARTH" falling through fossils.', 'Trivia: Revolutionary CGI blended seamlessly with Stan Winston animatronics.'] },
  { title: 'Spirited Away', year: 2001, creator: 'Hayao Miyazaki', genre: 'Fantasy Anime', palette: ['#3b0764', '#fb7185'], clues: ['Frame 1: Moss-covered stone tunnel leading past crooked amusement ruins.', 'Frame 2: Crimson timber bridge glowing gold over dark spirit waters.', 'Frame 3: Silent masked spirit extending shimmering gold flakes from both palms.', 'Frame 4: Boiler room powered by six-armed spider-like soot sprite tender.', 'Frame 5: Quiet ocean train gliding across glass-calm twilight water.', 'Trivia: Highest-grossing film in Japanese history for 19 years.'] },
  { title: 'Parasite', year: 2019, creator: 'Bong Joon-ho', genre: 'Dark Comedy Thriller', palette: ['#0f172a', '#22c55e'], clues: ['Frame 1: Half-basement window framing street-level sidewalk pavers.', 'Frame 2: Smooth scholar’s rock resting carefully on a wooden desk.', 'Frame 3: Torrential rain flooding steep sandstone city stairways overnight.', 'Frame 4: Ultra-minimalist glass-walled living room overlooking manicured lawn.', 'Frame 5: Morsel peach fuzz floating slowly under bright garden party sun.', 'Trivia: First non-English language film to win Best Picture at the Oscars.'] },
  { title: 'Dune', year: 2021, creator: 'Denis Villeneuve', genre: 'Sci-Fi Epic', palette: ['#451a03', '#fb923c'], clues: ['Frame 1: Insectoid dragonfly-wing ornithopter banking over golden dunes.', 'Frame 2: Monolithic black brutalist transport ship rising from gray ocean mist.', 'Frame 3: Towering circular sand-mouth swirling beneath orange spice haze.', 'Frame 4: Slate bull-head trophy mounted inside warm sandstone halls.', 'Frame 5: Glowing vivid blue irises revealed behind charcoal stillsuit masks.', 'Trivia: Adapted the first half of Frank Herbert’s 1965 novel.'] }
];

const VIDEO_GAMES_CLUES: ClueMediaItem[] = [
  { title: 'Minecraft', year: 2011, creator: 'Mojang Studios', genre: 'Sandbox Survival', palette: ['#14532d', '#4ade80'], clues: ['Clue 1: Blocky oak trees rising above green 1-meter voxel rolling hills.', 'Clue 2: Crafting a 3×3 wooden grid inside a glowing stone shelter at night.', 'Clue 3: Obsidian violet doorway humming softly beside flowing lava.', 'Clue 4: Inventory hotbar showing 9 numbered slots and heart/drumstick meters.', 'Clue 5: Iconic silent green four-legged creeper lurking behind birch logs.', 'Meta: Best-selling video game of all time with 300M+ copies sold.'] },
  { title: 'The Legend of Zelda: Breath of the Wild', year: 2017, creator: 'Nintendo', genre: 'Open-World Action Adventure', palette: ['#0c4a6e', '#38bdf8'], clues: ['Clue 1: Stepping onto a sunlit grassy cliff overlook as golden title music swells.', 'Clue 2: Scanning cyan sheikah stone runes to launch a glowing glider fabric.', 'Clue 3: Weapons snapping mid-swing beside metallic bokoblin camps.', 'Clue 4: Four giant mechanical titans perched on volcano, desert, sky & water.', 'Clue 5: Climbing smooth rainy cliff faces while tracking a circular green stamina wheel.', 'Meta: Nintendo Switch launch masterpiece from March 2017.'] },
  { title: 'Hollow Knight', year: 2017, creator: 'Team Cherry', genre: 'Metroidvania', palette: ['#090d16', '#94a3b8'], clues: ['Clue 1: Rain-soaked hand-drawn ruins populated by silent cloak-wearing bugs.', 'Clue 2: Smashing glowing pale Soul vessels using a sharpened nail weapon.', 'Clue 3: Resting on ornate iron park benches beside underground stag stations.', 'Clue 4: Pinning paper map charms purchased from humming cartographer Cornifer.', 'Clue 5: Exploring weeping City of Tears beneath endless subterranean drizzle.', 'Meta: Indie Aussie classic starring the silent Little Ghost knight.'] },
  { title: 'Elden Ring', year: 2022, creator: 'FromSoftware', genre: 'Action RPG', palette: ['#422006', '#eab308'], clues: ['Clue 1: Towering golden spectral Erdtree stretching into amber-lit clouds.', 'Clue 2: Summoning ghostly horned steed Torrent across rolling Limgrave hills.', 'Clue 3: Touching floating golden Sites of Grace scattered across shattered ruins.', 'Clue 4: Facing armored giant Margit atop windswept Stormveil bridge.', 'Clue 5: Rolling crimson Estus flasks while dodging two-phase demigod combos.', 'Meta: Directed by Hidetaka Miyazaki with world mythos by George R.R. Martin.'] },
  { title: 'Portal 2', year: 2011, creator: 'Valve', genre: 'First-Person Puzzle', palette: ['#0f172a', '#06b6d4'], clues: ['Clue 1: Clinical white movable test chamber panels scarred by turrets.', 'Clue 2: Linking matching blue & orange oval wall doorways across chasms.', 'Clue 3: Launching from bright blue repulsion gel across industrial underground shafts.', 'Clue 4: Spherical British-accented personality core riding ceiling tracks.', 'Clue 5: Sarcastic AI voice promising cake and testing "for science."', 'Meta: Dual-portal puzzle sequel set in Aperture Science Enrichment Center.'] },
  { title: 'Undertale', year: 2015, creator: 'Toby Fox', genre: 'Indie RPG', palette: ['#000000', '#ef4444'], clues: ['Clue 1: Pixel golden flower smiling beside monochrome battle boxes.', 'Clue 2: Steering a tiny crimson heart to dodge white bone & spear patterns.', 'Clue 3: Choosing ACT and MERCY instead of FIGHT against quirky skeletons.', 'Clue 4: Checking bright yellow four-point stars filling you with Determination.', 'Clue 5: Fighting beneath glowing blue eye flares to the song "Megalovania."', 'Meta: Created primarily by solo developer/composer Toby Fox.'] },
  { title: 'Stardew Valley', year: 2016, creator: 'ConcernedApe', genre: 'Farming Life Sim', palette: ['#065f46', '#facc15'], clues: ['Clue 1: Clearing overgrown weeds and boulders beside an inherited wooden farmhouse.', 'Clue 2: Watering parsnip squares across 28-day Spring, Summer & Fall calendars.', 'Clue 3: Dropping copper ore and quartz into glowing Pelican Town museum tables.', 'Clue 4: Catching legendary fish along wooden coastal pier planks.', 'Clue 5: Restoring dusty Community Center bundles for colorful sprite Junimos.', 'Meta: Solo-developed pixel farming phenomenon set in Pelican Town.'] },
  { title: 'Red Dead Redemption 2', year: 2018, creator: 'Rockstar Games', genre: 'Western Action Adventure', palette: ['#450a0a', '#f97316'], clues: ['Clue 1: Snowy lanterns swaying across frozen Ambarino stagecoach trails.', 'Clue 2: Tagging bandits in slow-motion amber Dead Eye aim mode.', 'Clue 3: Brushing and calming chestnut horses around smoky Van der Linde campfires.', 'Clue 4: Galloping across red desert mesas and misty Louisiana bayous.', 'Clue 5: Journaling sketches alongside Arthur Morgan in 1899 America.', 'Meta: Prequel to Rockstar’s 2010 western masterpiece.'] }
];

/* ==========================================================================
   2. BANDLE (Real Web Audio Multi-Stem Synthesizer)
   ========================================================================== */
interface BandleSong {
  title: string;
  artist: string;
  year: number;
  bpm: number;
  hint: string;
  chords: number[][]; // midi notes per bar
  bass: number[];
  lead: number[];
}

function midiToHz(m: number): number {
  return 440 * Math.pow(2, (m - 69) / 12);
}

const BANDLE_TRACKS: BandleSong[] = [
  { title: 'Blinding Lights', artist: 'The Weeknd', year: 2019, bpm: 171, hint: '80s synthwave synth-pop hit with iconic stadium drumbeat', chords: [[65, 68, 72], [63, 67, 70], [60, 63, 67], [67, 70, 74]], bass: [41, 39, 36, 43], lead: [77, 77, 75, 77, 79, 72, 75] },
  { title: 'Seven Nation Army', artist: 'The White Stripes', year: 2003, bpm: 124, hint: 'Distorted octave guitar stadium anthem in E minor', chords: [[64, 67, 71], [64, 67, 71], [60, 64, 67], [59, 62, 66]], bass: [40, 40, 43, 40, 38, 36, 35], lead: [64, 64, 67, 64, 62, 60, 59] },
  { title: 'Take On Me', artist: 'a-ha', year: 1985, bpm: 169, hint: 'Bright 80s synth arpeggio chase and soaring falsetto', chords: [[59, 62, 66], [64, 68, 71], [57, 61, 64], [62, 66, 69]], bass: [47, 40, 45, 50], lead: [78, 78, 74, 71, 71, 76, 76, 76, 80, 80, 81, 83] },
  { title: 'Billie Jean', artist: 'Michael Jackson', year: 1983, bpm: 117, hint: 'Unstoppable punchy kick/snare & walking F# minor synth bassline', chords: [[66, 69, 73], [68, 71, 75], [69, 73, 76], [68, 71, 75]], bass: [42, 37, 40, 42, 40, 37, 35, 37], lead: [73, 73, 71, 69, 68, 69, 66] },
  { title: 'Believer', artist: 'Imagine Dragons', year: 2017, bpm: 125, hint: 'Heavy stomping percussion march in Bb minor', chords: [[58, 61, 65], [58, 61, 65], [54, 58, 61], [53, 57, 60]], bass: [34, 34, 30, 29], lead: [70, 70, 70, 68, 70, 65] },
  { title: 'As It Was', artist: 'Harry Styles', year: 2022, bpm: 174, hint: 'Breezy up-tempo indie synth bell melody over four-on-the-floor beat', chords: [[69, 73, 76], [66, 69, 73], [62, 66, 69], [64, 68, 71]], bass: [45, 42, 38, 40], lead: [76, 73, 74, 76, 73, 74, 76, 71] },
  { title: 'Clocks', artist: 'Coldplay', year: 2002, bpm: 131, hint: 'Iconic descending Eb major piano arpeggio', chords: [[63, 67, 70], [58, 61, 65], [58, 61, 65], [56, 60, 65]], bass: [39, 34, 34, 32], lead: [75, 70, 67, 75, 70, 67, 73, 70, 65] },
  { title: 'Levitating', artist: 'Dua Lipa', year: 2020, bpm: 103, hint: 'Nu-disco handclap groove and bouncy bassline in B minor', chords: [[59, 62, 66], [66, 69, 73], [64, 67, 71], [59, 62, 66]], bass: [35, 42, 40, 35], lead: [71, 74, 78, 76, 74, 71] }
];

function playBandleAudioStems(song: BandleSong, unlockedLevel: number) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const stepSec = Math.max(0.16, 60 / song.bpm / 2);
    const totalSteps = 16;
    const now = ctx.currentTime + 0.05;

    for (let i = 0; i < totalSteps; i++) {
      const t0 = now + i * stepSec;

      // Stem 1+: Drums (kick on even, hi-hat crisp click, snare on 2 & 6)
      if (unlockedLevel >= 1) {
        if (i % 4 === 0) {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(135, t0);
          osc.frequency.exponentialRampToValueAtTime(42, t0 + 0.12);
          g.gain.setValueAtTime(0.32, t0);
          g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.15);
          osc.connect(g).connect(ctx.destination);
          osc.start(t0);
          osc.stop(t0 + 0.16);
        }
        if (i % 4 === 2) {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(220, t0);
          g.gain.setValueAtTime(0.18, t0);
          g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.09);
          osc.connect(g).connect(ctx.destination);
          osc.start(t0);
          osc.stop(t0 + 0.1);
        }
      }

      // Stem 2+: Bass
      if (unlockedLevel >= 2 && i % 2 === 0) {
        const bNote = song.bass[Math.floor(i / 2) % song.bass.length];
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(midiToHz(bNote), t0);
        g.gain.setValueAtTime(0.11, t0);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + stepSec * 1.7);
        osc.connect(g).connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + stepSec * 1.8);
      }

      // Stem 3+: Chords / Keys
      if (unlockedLevel >= 3 && i % 4 === 0) {
        const chord = song.chords[Math.floor(i / 4) % song.chords.length];
        for (const n of chord) {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(midiToHz(n), t0);
          g.gain.setValueAtTime(0.07, t0);
          g.gain.exponentialRampToValueAtTime(0.001, t0 + stepSec * 3.6);
          osc.connect(g).connect(ctx.destination);
          osc.start(t0);
          osc.stop(t0 + stepSec * 3.7);
        }
      }

      // Stem 4+: Synth / Guitar Lead Hook
      if (unlockedLevel >= 4 && i % 2 === 0) {
        const lNote = song.lead[Math.floor(i / 2) % song.lead.length];
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = unlockedLevel >= 5 ? 'square' : 'sine';
        osc.frequency.setValueAtTime(midiToHz(lNote), t0);
        g.gain.setValueAtTime(0.09, t0);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + stepSec * 1.6);
        osc.connect(g).connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + stepSec * 1.7);
      }
    }
    setTimeout(() => {
      try {
        ctx.close();
      } catch {}
    }, totalSteps * stepSec * 1000 + 500);
  } catch {}
}

/* ==========================================================================
   3. SPOTLE / POKEDOKU / STATLE / LOLDLE DATASETS
   ========================================================================== */
interface SpotleArtist {
  name: string;
  debut: number;
  members: number;
  rank: number;
  gender: 'Male' | 'Female' | 'Group';
  genre: string;
  country: string;
}

const SPOTLE_ARTISTS: SpotleArtist[] = [
  { name: 'Taylor Swift', debut: 2006, members: 1, rank: 1, gender: 'Female', genre: 'Pop', country: 'US' },
  { name: 'The Weeknd', debut: 2011, members: 1, rank: 2, gender: 'Male', genre: 'R&B / Synth', country: 'CA' },
  { name: 'Drake', debut: 2009, members: 1, rank: 4, gender: 'Male', genre: 'Hip Hop', country: 'CA' },
  { name: 'Kendrick Lamar', debut: 2011, members: 1, rank: 7, gender: 'Male', genre: 'Hip Hop', country: 'US' },
  { name: 'Billie Eilish', debut: 2016, members: 1, rank: 3, gender: 'Female', genre: 'Alt Pop', country: 'US' },
  { name: 'Arctic Monkeys', debut: 2006, members: 4, rank: 22, gender: 'Group', genre: 'Indie Rock', country: 'UK' },
  { name: 'Tyler, The Creator', debut: 2009, members: 1, rank: 34, gender: 'Male', genre: 'Hip Hop', country: 'US' },
  { name: 'Frank Ocean', debut: 2011, members: 1, rank: 48, gender: 'Male', genre: 'R&B', country: 'US' },
  { name: 'Coldplay', debut: 2000, members: 4, rank: 6, gender: 'Group', genre: 'Pop Rock', country: 'UK' },
  { name: 'Bruno Mars', debut: 2010, members: 1, rank: 5, gender: 'Male', genre: 'Pop / Funk', country: 'US' },
  { name: 'Olivia Rodrigo', debut: 2021, members: 1, rank: 18, gender: 'Female', genre: 'Pop Rock', country: 'US' },
  { name: 'Bad Bunny', debut: 2016, members: 1, rank: 8, gender: 'Male', genre: 'Reggaeton', country: 'PR' },
  { name: 'SZA', debut: 2014, members: 1, rank: 12, gender: 'Female', genre: 'R&B', country: 'US' },
  { name: 'Radiohead', debut: 1993, members: 5, rank: 55, gender: 'Group', genre: 'Alt Rock', country: 'UK' },
  { name: 'Dua Lipa', debut: 2015, members: 1, rank: 10, gender: 'Female', genre: 'Pop', country: 'UK' },
  { name: 'J. Cole', debut: 2009, members: 1, rank: 29, gender: 'Male', genre: 'Hip Hop', country: 'US' },
  { name: 'Tame Impala', debut: 2008, members: 1, rank: 62, gender: 'Male', genre: 'Psychedelic', country: 'AU' },
  { name: 'Daft Punk', debut: 1997, members: 2, rank: 70, gender: 'Group', genre: 'Electronic', country: 'FR' }
];

interface PokemonEntry {
  name: string;
  types: string[];
  region: string;
  stage: 'Starter' | 'Evolved' | 'Legendary' | 'Single';
  ability: string;
  stats: [number, number, number, number, number, number]; // HP, Atk, Def, SpA, SpD, Spe
}

const POKEMON_POOL: PokemonEntry[] = [
  { name: 'Charizard', types: ['Fire', 'Flying'], region: 'Kanto', stage: 'Starter', ability: 'Blaze', stats: [78, 84, 78, 109, 85, 100] },
  { name: 'Blastoise', types: ['Water'], region: 'Kanto', stage: 'Starter', ability: 'Torrent', stats: [79, 83, 100, 85, 105, 78] },
  { name: 'Venusaur', types: ['Grass', 'Poison'], region: 'Kanto', stage: 'Starter', ability: 'Overgrow', stats: [80, 82, 83, 100, 100, 80] },
  { name: 'Pikachu', types: ['Electric'], region: 'Kanto', stage: 'Starter', ability: 'Static', stats: [35, 55, 40, 50, 50, 90] },
  { name: 'Gengar', types: ['Ghost', 'Poison'], region: 'Kanto', stage: 'Evolved', ability: 'Cursed Body', stats: [60, 65, 60, 130, 75, 110] },
  { name: 'Dragonite', types: ['Dragon', 'Flying'], region: 'Kanto', stage: 'Evolved', ability: 'Inner Focus', stats: [91, 134, 95, 100, 100, 80] },
  { name: 'Mewtwo', types: ['Psychic'], region: 'Kanto', stage: 'Legendary', ability: 'Pressure', stats: [106, 110, 90, 154, 90, 130] },
  { name: 'Snorlax', types: ['Normal'], region: 'Kanto', stage: 'Evolved', ability: 'Thick Fat', stats: [160, 110, 65, 65, 110, 30] },
  { name: 'Arcanine', types: ['Fire'], region: 'Kanto', stage: 'Evolved', ability: 'Intimidate', stats: [90, 110, 80, 100, 80, 95] },
  { name: 'Gyarados', types: ['Water', 'Flying'], region: 'Kanto', stage: 'Evolved', ability: 'Intimidate', stats: [95, 125, 79, 60, 100, 81] },
  { name: 'Tyranitar', types: ['Rock', 'Dark'], region: 'Johto', stage: 'Evolved', ability: 'Sand Stream', stats: [100, 134, 110, 95, 100, 61] },
  { name: 'Lugias', types: ['Psychic', 'Flying'], region: 'Johto', stage: 'Legendary', ability: 'Pressure', stats: [106, 90, 130, 90, 154, 110] },
  { name: 'Scizor', types: ['Bug', 'Steel'], region: 'Johto', stage: 'Evolved', ability: 'Technician', stats: [70, 130, 100, 55, 80, 65] },
  { name: 'Umbreon', types: ['Dark'], region: 'Johto', stage: 'Evolved', ability: 'Synchronize', stats: [95, 65, 110, 60, 130, 65] },
  { name: 'Blaziken', types: ['Fire', 'Fighting'], region: 'Hoenn', stage: 'Starter', ability: 'Blaze', stats: [80, 120, 70, 110, 70, 80] },
  { name: 'Swampert', types: ['Water', 'Ground'], region: 'Hoenn', stage: 'Starter', ability: 'Torrent', stats: [100, 110, 90, 85, 90, 60] },
  { name: 'Sceptile', types: ['Grass'], region: 'Hoenn', stage: 'Starter', ability: 'Overgrow', stats: [70, 85, 65, 105, 85, 120] },
  { name: 'Rayquaza', types: ['Dragon', 'Flying'], region: 'Hoenn', stage: 'Legendary', ability: 'Air Lock', stats: [105, 150, 90, 150, 90, 95] },
  { name: 'Metagross', types: ['Steel', 'Psychic'], region: 'Hoenn', stage: 'Evolved', ability: 'Clear Body', stats: [80, 135, 130, 95, 90, 70] },
  { name: 'Gardevoir', types: ['Psychic', 'Fairy'], region: 'Hoenn', stage: 'Evolved', ability: 'Trace', stats: [68, 65, 65, 125, 115, 80] },
  { name: 'Garchomp', types: ['Dragon', 'Ground'], region: 'Sinnoh', stage: 'Evolved', ability: 'Sand Veil', stats: [108, 130, 95, 80, 85, 102] },
  { name: 'Lucario', types: ['Fighting', 'Steel'], region: 'Sinnoh', stage: 'Evolved', ability: 'Steadfast', stats: [70, 110, 70, 115, 70, 90] },
  { name: 'Infernape', types: ['Fire', 'Fighting'], region: 'Sinnoh', stage: 'Starter', ability: 'Blaze', stats: [76, 104, 71, 104, 71, 108] },
  { name: 'Empoleon', types: ['Water', 'Steel'], region: 'Sinnoh', stage: 'Starter', ability: 'Torrent', stats: [84, 86, 88, 111, 101, 60] },
  { name: 'Greninja', types: ['Water', 'Dark'], region: 'Kalos', stage: 'Starter', ability: 'Torrent', stats: [72, 95, 67, 103, 71, 122] },
  { name: 'Mimikyu', types: ['Ghost', 'Fairy'], region: 'Alola', stage: 'Single', ability: 'Disguise', stats: [55, 90, 80, 50, 105, 96] },
  { name: 'Dragapult', types: ['Dragon', 'Ghost'], region: 'Galar', stage: 'Evolved', ability: 'Clear Body', stats: [88, 120, 75, 100, 75, 142] },
  { name: 'Tinkaton', types: ['Fairy', 'Steel'], region: 'Paldea', stage: 'Evolved', ability: 'Mold Breaker', stats: [85, 75, 77, 70, 105, 94] }
];

interface LoLChamp {
  name: string;
  gender: 'Male' | 'Female' | 'Other';
  role: string;
  species: string;
  resource: 'Mana' | 'Energy' | 'Manaless' | 'Rage';
  range: 'Melee' | 'Ranged';
  region: string;
  year: number;
}

const LOL_CHAMPS: LoLChamp[] = [
  { name: 'Ahri', gender: 'Female', role: 'Middle', species: 'Vastaya', resource: 'Mana', range: 'Ranged', region: 'Ionia', year: 2011 },
  { name: 'Yasuo', gender: 'Male', role: 'Middle', species: 'Human', resource: 'Manaless', range: 'Melee', region: 'Ionia', year: 2013 },
  { name: 'Jinx', gender: 'Female', role: 'Bottom', species: 'Human', resource: 'Mana', range: 'Ranged', region: 'Zaun', year: 2013 },
  { name: 'Lux', gender: 'Female', role: 'Middle / Support', species: 'Human', resource: 'Mana', range: 'Ranged', region: 'Demacia', year: 2010 },
  { name: 'Garen', gender: 'Male', role: 'Top', species: 'Human', resource: 'Manaless', range: 'Melee', region: 'Demacia', year: 2010 },
  { name: 'Zed', gender: 'Male', role: 'Middle', species: 'Human', resource: 'Energy', range: 'Melee', region: 'Ionia', year: 2012 },
  { name: 'Lee Sin', gender: 'Male', role: 'Jungle', species: 'Human', resource: 'Energy', range: 'Melee', region: 'Ionia', year: 2011 },
  { name: 'Thresh', gender: 'Male', role: 'Support', species: 'Undead', resource: 'Mana', range: 'Ranged', region: 'Shadow Isles', year: 2013 },
  { name: 'Darius', gender: 'Male', role: 'Top', species: 'Human', resource: 'Mana', range: 'Melee', region: 'Noxus', year: 2012 },
  { name: 'Ekko', gender: 'Male', role: 'Jungle / Middle', species: 'Human', resource: 'Mana', range: 'Melee', region: 'Zaun', year: 2015 },
  { name: 'Vi', gender: 'Female', role: 'Jungle', species: 'Human', resource: 'Mana', range: 'Melee', region: 'Piltover', year: 2012 },
  { name: 'Caitlyn', gender: 'Female', role: 'Bottom', species: 'Human', resource: 'Mana', range: 'Ranged', region: 'Piltover', year: 2011 },
  { name: 'Viego', gender: 'Male', role: 'Jungle', species: 'Undead', resource: 'Manaless', range: 'Melee', region: 'Shadow Isles', year: 2021 },
  { name: 'Katarina', gender: 'Female', role: 'Middle', species: 'Human', resource: 'Manaless', range: 'Melee', region: 'Noxus', year: 2009 },
  { name: 'Ashe', gender: 'Female', role: 'Bottom', species: 'Iceborn', resource: 'Mana', range: 'Ranged', region: 'Freljord', year: 2009 },
  { name: 'Aurelion Sol', gender: 'Male', role: 'Middle', species: 'Celestial Dragon', resource: 'Mana', range: 'Ranged', region: 'Targon', year: 2016 }
];

const StatRadarChart: React.FC<{ stats: [number, number, number, number, number, number] }> = ({ stats }) => {
  const labels = ['HP', 'ATK', 'DEF', 'SPA', 'SPD', 'SPE'];
  const cx = 120;
  const cy = 120;
  const rMax = 84;
  const pts = stats.map((v, i) => {
    const angle = (-Math.PI / 2) + (i * Math.PI * 2) / 6;
    const norm = Math.min(1, v / 160);
    return {
      x: cx + Math.cos(angle) * rMax * norm,
      y: cy + Math.sin(angle) * rMax * norm,
      lx: cx + Math.cos(angle) * (rMax + 20),
      ly: cy + Math.sin(angle) * (rMax + 20),
      label: labels[i],
      val: v
    };
  });
  const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <svg viewBox="0 0 240 240" className="w-60 h-60 mx-auto">
      {[0.33, 0.66, 1].map((ring) => {
        const ringPts = labels
          .map((_, i) => {
            const angle = (-Math.PI / 2) + (i * Math.PI * 2) / 6;
            return `${(cx + Math.cos(angle) * rMax * ring).toFixed(1)},${(cy + Math.sin(angle) * rMax * ring).toFixed(1)}`;
          })
          .join(' ');
        return <polygon key={ring} points={ringPts} fill="none" stroke="#334155" strokeWidth={1} />;
      })}
      <polygon points={poly} fill="rgba(244, 114, 182, 0.35)" stroke="#f472b6" strokeWidth={2.5} />
      {pts.map((p) => (
        <g key={p.label}>
          <circle cx={p.x} cy={p.y} r={3.5} fill="#fbcfe8" />
          <text x={p.lx} y={p.ly} textAnchor="middle" dominantBaseline="middle" fill="#e2e8f0" fontSize={10} fontWeight="bold">
            {p.label} ({p.val})
          </text>
        </g>
      ))}
    </svg>
  );
};

export const PopCultureEngine: React.FC<EngineProps> = ({ gameId, activeTheme }) => {
  const t = getThemeTokens(activeTheme);
  const [seed, setSeed] = useState(() => dailySeedIndex(25, gameId.length + 3));
  const [input, setInput] = useState('');

  // Framed / GuessTheGame / Gamedle
  const [clueTries, setClueTries] = useState<string[]>([]);

  // Bandle
  const [bandleGuesses, setBandleGuesses] = useState<string[]>([]);

  // Spotle & LoLdle
  const [spotGuesses, setSpotGuesses] = useState<SpotleArtist[]>([]);
  const [lolGuesses, setLolGuesses] = useState<LoLChamp[]>([]);

  // Statle & PokeDoku
  const [statGuesses, setStatGuesses] = useState<PokemonEntry[]>([]);
  const [pokeCell, setPokeCell] = useState<number>(0);
  const [pokeBoard, setPokeBoard] = useState<Record<number, string>>({});
  const [pokeErr, setPokeErr] = useState<string | null>(null);

  // --- FRAMED / GUESSTHE.GAME / GAMEDLE ---
  if (gameId === 'framed' || gameId === 'guessthe-game' || gameId === 'gamedle') {
    const pool = gameId === 'framed' ? FRAMED_MOVIES : VIDEO_GAMES_CLUES;
    const item = pool[seed % pool.length];
    const won = clueTries.some((g) => normalizeGuessText(g) === normalizeGuessText(item.title));
    const lost = !won && clueTries.length >= 6;
    const visibleStage = won || lost ? 6 : Math.min(6, clueTries.length + 1);

    const submitTitle = (e: React.FormEvent) => {
      e.preventDefault();
      if (won || lost) return;
      const g = input.trim();
      if (!g) return;
      setClueTries((prev) => [...prev, g]);
      setInput('');
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          <div className="rounded-2xl border p-6 flex flex-col gap-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-widest" style={{ color: t.accent }}>
                {gameId === 'framed' ? 'Framed · Film Frame Clue' : gameId === 'gamedle' ? 'Gamedle · Game Intel' : 'GuessThe.Game · Visual Clues'} ({clueTries.length}/6)
              </span>
              <button
                type="button"
                onClick={() => {
                  setSeed((s) => s + 1);
                  setClueTries([]);
                  setInput('');
                }}
                className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 cursor-pointer"
                style={{ borderColor: t.border }}
              >
                Next Challenge
              </button>
            </div>

            <div
              className="rounded-2xl border border-slate-700 p-6 flex flex-col justify-between min-h-[180px]"
              style={{
                background: `linear-gradient(135deg, ${item.palette[0]}, ${item.palette[1]}33)`
              }}
            >
              <div className="text-[11px] font-bold uppercase tracking-widest text-slate-300">
                Clue Frame {visibleStage} / 6 · {item.genre} {clueTries.length >= 2 ? `· ${item.year}` : ''}
              </div>
              <p className="text-base sm:text-lg font-black text-white my-3">
                {item.clues[visibleStage - 1]}
              </p>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <span
                    key={n}
                    className={`px-2 py-0.5 rounded text-[11px] font-black ${
                      n <= visibleStage ? 'bg-white text-slate-900' : 'bg-slate-800/80 text-slate-500'
                    }`}
                  >
                    #{n}
                  </span>
                ))}
              </div>
            </div>

            <form onSubmit={submitTitle} className="flex gap-2">
              <input
                list="media-title-list"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={won || lost}
                placeholder={`Enter ${gameId === 'framed' ? 'movie' : 'video game'} title...`}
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

            <datalist id="media-title-list">
              {pool.map((p) => (
                <option key={p.title} value={p.title} />
              ))}
            </datalist>

            {(won || lost) && (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-white flex items-center justify-between">
                <div>
                  {won ? 'Spot on!' : 'Out of frames!'} Answer: <strong className="text-emerald-300">{item.title}</strong> ({item.year}, {item.creator})
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSeed((s) => s + 1);
                    setClueTries([]);
                    setInput('');
                  }}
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
  }

  // --- BANDLE (Live Web Audio Stems) ---
  if (gameId === 'bandle') {
    const song = BANDLE_TRACKS[seed % BANDLE_TRACKS.length];
    const won = bandleGuesses.some((g) => normalizeGuessText(g) === normalizeGuessText(song.title));
    const lost = !won && bandleGuesses.length >= 6;
    const stemLevel = won || lost ? 5 : Math.min(5, bandleGuesses.length + 1);
    const stemNames = ['Drums', '+ Bass', '+ Keys/Chords', '+ Synth Lead', '+ Full Hook'];

    const submitBandle = (e: React.FormEvent) => {
      e.preventDefault();
      if (won || lost) return;
      const g = input.trim();
      if (!g) return;
      setBandleGuesses((prev) => [...prev, g]);
      setInput('');
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          <div className="rounded-2xl border p-6 flex flex-col gap-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-widest text-purple-400">
                Bandle · Audio Stem Synth ({bandleGuesses.length}/6)
              </span>
              <button
                type="button"
                onClick={() => {
                  setSeed((s) => s + 1);
                  setBandleGuesses([]);
                  setInput('');
                }}
                className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 cursor-pointer"
                style={{ borderColor: t.border }}
              >
                Next Song
              </button>
            </div>

            <div className="rounded-2xl border border-purple-500/30 bg-purple-500/10 p-5 flex flex-col items-center gap-3 text-center">
              <button
                type="button"
                onClick={() => playBandleAudioStems(song, stemLevel)}
                className="px-6 py-3 rounded-2xl font-black text-sm flex items-center gap-2 cursor-pointer shadow-lg hover:brightness-110"
                style={{ backgroundColor: t.accent, color: t.accentText }}
              >
                <Volume2 className="w-5 h-5" />
                <span>Play Unlocked Stems (Level {stemLevel})</span>
              </button>
              <div className="flex flex-wrap justify-center gap-1.5">
                {stemNames.map((name, idx) => (
                  <span
                    key={name}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                      idx + 1 <= stemLevel ? 'bg-purple-500 text-white' : 'bg-slate-800 text-slate-500'
                    }`}
                  >
                    {name}
                  </span>
                ))}
              </div>
              {bandleGuesses.length >= 2 && (
                <div className="text-xs text-purple-200">
                  Year: {song.year} · Clue: {song.hint}
                </div>
              )}
            </div>

            <form onSubmit={submitBandle} className="flex gap-2">
              <input
                list="bandle-songs"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={won || lost}
                placeholder="Type song title..."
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
            <datalist id="bandle-songs">
              {BANDLE_TRACKS.map((tr) => (
                <option key={tr.title} value={tr.title} />
              ))}
            </datalist>

            {(won || lost) && (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-white">
                {won ? 'You got the groove!' : 'Out of stems!'} Song:{' '}
                <strong className="text-emerald-300">{song.title}</strong> by {song.artist} ({song.year})
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- SPOTLE ---
  if (gameId === 'spotle') {
    const target = SPOTLE_ARTISTS[seed % SPOTLE_ARTISTS.length];
    const won = spotGuesses.some((g) => g.name === target.name);
    const submitSpotle = (e: React.FormEvent) => {
      e.preventDefault();
      if (won) return;
      const norm = normalizeGuessText(input);
      const match = SPOTLE_ARTISTS.find((a) => normalizeGuessText(a.name) === norm || normalizeGuessText(a.name).includes(norm));
      if (match && !spotGuesses.some((g) => g.name === match.name)) {
        setSpotGuesses((prev) => [match, ...prev]);
      }
      setInput('');
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          <div className="rounded-2xl border p-5 flex flex-col gap-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">
                Spotle · Recording Artist Deduction
              </span>
              <button
                type="button"
                onClick={() => {
                  setSeed((s) => s + 1);
                  setSpotGuesses([]);
                }}
                className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 cursor-pointer"
                style={{ borderColor: t.border }}
              >
                New Artist
              </button>
            </div>
            <form onSubmit={submitSpotle} className="flex gap-2">
              <input
                list="spotle-artists"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={won}
                placeholder="Type an artist name (e.g. Taylor Swift, The Weeknd, Coldplay)..."
                className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white focus:outline-none"
              />
              <button type="submit" disabled={won} className="px-5 py-2.5 rounded-xl text-xs font-black cursor-pointer" style={{ backgroundColor: t.accent, color: t.accentText }}>
                Guess
              </button>
            </form>
            <datalist id="spotle-artists">
              {SPOTLE_ARTISTS.map((a) => (
                <option key={a.name} value={a.name} />
              ))}
            </datalist>
            <div className="flex flex-col gap-2">
              {spotGuesses.map((g) => (
                <div key={g.name} className="rounded-xl border border-slate-700 bg-slate-900/80 p-3 grid grid-cols-3 sm:grid-cols-6 gap-2 text-xs text-center">
                  <div className="font-black text-white">{g.name}</div>
                  <div className={g.debut === target.debut ? 'text-emerald-300 font-bold' : Math.abs(g.debut - target.debut) <= 4 ? 'text-amber-300' : 'text-slate-400'}>
                    {g.debut} {g.debut < target.debut ? '↑' : g.debut > target.debut ? '↓' : '✓'}
                  </div>
                  <div className={g.members === target.members ? 'text-emerald-300 font-bold' : 'text-slate-400'}>
                    {g.members} mem
                  </div>
                  <div className={g.gender === target.gender ? 'text-emerald-300 font-bold' : 'text-slate-400'}>
                    {g.gender}
                  </div>
                  <div className={g.genre === target.genre ? 'text-emerald-300 font-bold' : 'text-slate-400'}>
                    {g.genre}
                  </div>
                  <div className={g.country === target.country ? 'text-emerald-300 font-bold' : 'text-slate-400'}>
                    {g.country}
                  </div>
                </div>
              ))}
            </div>
            {won && <div className="text-sm font-black text-emerald-300">Spot On! Artist was {target.name}.</div>}
          </div>
        </div>
      </div>
    );
  }

  // --- STATLE ---
  if (gameId === 'statle') {
    const target = POKEMON_POOL[seed % POKEMON_POOL.length];
    const won = statGuesses.some((g) => g.name === target.name);

    const submitStatle = (e: React.FormEvent) => {
      e.preventDefault();
      if (won) return;
      const norm = normalizeGuessText(input);
      const match = POKEMON_POOL.find((p) => normalizeGuessText(p.name) === norm || normalizeGuessText(p.name).includes(norm));
      if (match && !statGuesses.some((g) => g.name === match.name)) {
        setStatGuesses((prev) => [match, ...prev]);
      }
      setInput('');
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          <div className="rounded-2xl border p-5 flex flex-col gap-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-widest text-pink-400">
                Statle · Base Stat Radar Challenge
              </span>
              <button
                type="button"
                onClick={() => {
                  setSeed((s) => s + 1);
                  setStatGuesses([]);
                }}
                className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 cursor-pointer"
                style={{ borderColor: t.border }}
              >
                New Pokemon
              </button>
            </div>

            <StatRadarChart stats={target.stats} />

            <div className="flex flex-wrap justify-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300">Region: {target.region}</span>
              {statGuesses.length >= 1 && (
                <span className="px-2.5 py-1 rounded-lg bg-pink-500/20 text-pink-200">
                  Types: {target.types.join(' / ')}
                </span>
              )}
              {statGuesses.length >= 2 && (
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-200">
                  Ability: {target.ability}
                </span>
              )}
            </div>

            <form onSubmit={submitStatle} className="flex gap-2">
              <input
                list="poke-list"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={won}
                placeholder="Guess the Pokemon..."
                className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white focus:outline-none"
              />
              <button type="submit" disabled={won} className="px-5 py-2.5 rounded-xl text-xs font-black cursor-pointer" style={{ backgroundColor: t.accent, color: t.accentText }}>
                Guess
              </button>
            </form>
            <datalist id="poke-list">
              {POKEMON_POOL.map((p) => (
                <option key={p.name} value={p.name} />
              ))}
            </datalist>
            {won && <div className="text-sm font-black text-emerald-300 text-center">Captured! {target.name}</div>}
          </div>
        </div>
      </div>
    );
  }

  // --- POKEDOKU ---
  if (gameId === 'pokedoku') {
    const rows = [
      { label: 'Fire OR Dragon', test: (p: PokemonEntry) => p.types.includes('Fire') || p.types.includes('Dragon') },
      { label: 'Water OR Psychic', test: (p: PokemonEntry) => p.types.includes('Water') || p.types.includes('Psychic') },
      { label: 'Steel OR Ghost', test: (p: PokemonEntry) => p.types.includes('Steel') || p.types.includes('Ghost') }
    ];
    const cols = [
      { label: 'Kanto Region', test: (p: PokemonEntry) => p.region === 'Kanto' },
      { label: 'Starter Line', test: (p: PokemonEntry) => p.stage === 'Starter' },
      { label: 'Hoenn / Sinnoh / Galar', test: (p: PokemonEntry) => ['Hoenn', 'Sinnoh', 'Galar'].includes(p.region) }
    ];

    const submitPokeCell = (e: React.FormEvent) => {
      e.preventDefault();
      const norm = normalizeGuessText(input);
      const match = POKEMON_POOL.find((p) => normalizeGuessText(p.name) === norm);
      if (!match) {
        setPokeErr('Pick a Pokemon from the dropdown list.');
        return;
      }
      if (Object.values(pokeBoard).includes(match.name)) {
        setPokeErr(`${match.name} is already placed!`);
        return;
      }
      const r = Math.floor(pokeCell / 3);
      const c = pokeCell % 3;
      if (!rows[r].test(match) || !cols[c].test(match)) {
        setPokeErr(`${match.name} (${match.region}, ${match.types.join('/')}) doesn’t match both clues.`);
        return;
      }
      setPokeBoard((prev) => ({ ...prev, [pokeCell]: match.name }));
      setPokeErr(null);
      setInput('');
    };

    return (
      <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          <div className="rounded-2xl border p-5 flex flex-col gap-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-widest text-yellow-400">
                PokeDoku · 3×3 Pokemon Matrix ({Object.keys(pokeBoard).length}/9)
              </span>
              <button
                type="button"
                onClick={() => {
                  setPokeBoard({});
                  setPokeErr(null);
                }}
                className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 cursor-pointer"
                style={{ borderColor: t.border }}
              >
                Reset Grid
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              <div />
              {cols.map((c) => (
                <div key={c.label} className="rounded-xl border border-slate-700 bg-slate-900 p-2 text-center text-xs font-black text-yellow-300">
                  {c.label}
                </div>
              ))}
              {rows.map((r, ri) => (
                <React.Fragment key={r.label}>
                  <div className="rounded-xl border border-slate-700 bg-slate-900 p-2 text-center text-xs font-black text-sky-300 flex items-center justify-center">
                    {r.label}
                  </div>
                  {cols.map((_, ci) => {
                    const idx = ri * 3 + ci;
                    const val = pokeBoard[idx];
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setPokeCell(idx)}
                        className={`h-20 rounded-xl border text-xs font-black p-2 cursor-pointer ${
                          val
                            ? 'bg-emerald-500/20 border-emerald-500/60 text-emerald-200'
                            : pokeCell === idx
                            ? 'bg-yellow-500/15 border-yellow-400 text-white'
                            : 'bg-slate-900/70 border-slate-700 text-slate-400'
                        }`}
                      >
                        {val || 'Select'}
                      </button>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
            <form onSubmit={submitPokeCell} className="flex gap-2">
              <input
                list="poke-list"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a matching Pokemon..."
                className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white focus:outline-none"
              />
              <button type="submit" className="px-5 py-2.5 rounded-xl text-xs font-black cursor-pointer" style={{ backgroundColor: t.accent, color: t.accentText }}>
                Place
              </button>
            </form>
            {pokeErr && <div className="text-xs font-bold text-rose-400">{pokeErr}</div>}
            <datalist id="poke-list">
              {POKEMON_POOL.map((p) => (
                <option key={p.name} value={p.name} />
              ))}
            </datalist>
          </div>
        </div>
      </div>
    );
  }

  // --- LOLDLE ---
  const targetChamp = LOL_CHAMPS[seed % LOL_CHAMPS.length];
  const wonLol = lolGuesses.some((g) => g.name === targetChamp.name);
  const submitLol = (e: React.FormEvent) => {
    e.preventDefault();
    if (wonLol) return;
    const norm = normalizeGuessText(input);
    const match = LOL_CHAMPS.find((c) => normalizeGuessText(c.name) === norm || normalizeGuessText(c.name).includes(norm));
    if (match && !lolGuesses.some((g) => g.name === match.name)) {
      setLolGuesses((prev) => [match, ...prev]);
    }
    setInput('');
  };

  return (
    <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
      <div className="max-w-4xl mx-auto flex flex-col gap-4">
        <div className="rounded-2xl border p-5 flex flex-col gap-4" style={{ backgroundColor: t.cardBg, borderColor: t.border }}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-400">
              LoLdle · Champion Attribute Table
            </span>
            <button
              type="button"
              onClick={() => {
                setSeed((s) => s + 1);
                setLolGuesses([]);
              }}
              className="px-3 py-1.5 rounded-xl border text-xs font-bold text-slate-200 hover:bg-white/10 cursor-pointer"
              style={{ borderColor: t.border }}
            >
              New Champion
            </button>
          </div>
          <form onSubmit={submitLol} className="flex gap-2">
            <input
              list="lol-champs"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={wonLol}
              placeholder="Guess Champion (e.g. Ahri, Yasuo, Jinx, Zed)..."
              className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white focus:outline-none"
            />
            <button type="submit" disabled={wonLol} className="px-5 py-2.5 rounded-xl text-xs font-black cursor-pointer" style={{ backgroundColor: t.accent, color: t.accentText }}>
              Guess
            </button>
          </form>
          <datalist id="lol-champs">
            {LOL_CHAMPS.map((c) => (
              <option key={c.name} value={c.name} />
            ))}
          </datalist>
          <div className="flex flex-col gap-2">
            {lolGuesses.map((g) => (
              <div key={g.name} className="rounded-xl border border-slate-700 bg-slate-900/80 p-3 grid grid-cols-4 sm:grid-cols-7 gap-2 text-xs text-center">
                <div className="font-black text-white">{g.name}</div>
                <div className={g.gender === targetChamp.gender ? 'text-emerald-300 font-bold' : 'text-slate-400'}>{g.gender}</div>
                <div className={g.role === targetChamp.role ? 'text-emerald-300 font-bold' : 'text-slate-400'}>{g.role}</div>
                <div className={g.species === targetChamp.species ? 'text-emerald-300 font-bold' : 'text-slate-400'}>{g.species}</div>
                <div className={g.resource === targetChamp.resource ? 'text-emerald-300 font-bold' : 'text-slate-400'}>{g.resource}</div>
                <div className={g.range === targetChamp.range ? 'text-emerald-300 font-bold' : 'text-slate-400'}>{g.range}</div>
                <div className={g.region === targetChamp.region ? 'text-emerald-300 font-bold' : 'text-slate-400'}>
                  {g.region} ({g.year}{g.year < targetChamp.year ? '↑' : g.year > targetChamp.year ? '↓' : '✓'})
                </div>
              </div>
            ))}
          </div>
          {wonLol && <div className="text-sm font-black text-emerald-300">Victory! Champion was {targetChamp.name}.</div>}
        </div>
      </div>
    </div>
  );
};
