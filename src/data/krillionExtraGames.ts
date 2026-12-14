import { CompactAnswerTuple, KrillionGameSet } from './krillionTypes';

type RawPrompt = {
  text: string;
  note?: string;
  a: CompactAnswerTuple[];
};

function makeGame(
  id: string,
  mode: KrillionGameSet['mode'],
  gameNumber: number,
  title: string,
  prompts: RawPrompt[],
  date?: string
): KrillionGameSet {
  return {
    id,
    mode,
    gameNumber,
    title,
    date,
    rounds: prompts.map((p, i) => ({
      id: `r${i + 1}`,
      text: p.text,
      note: p.note,
      a: p.a
    }))
  };
}

export const EXTRA_ARCHIVE_GAMES: KrillionGameSet[] = [
  makeGame(
    'archive-148',
    'archive',
    148,
    'Dive #148',
    [
      {
        text: 'Name a US state that touches one of the Great Lakes',
        a: [
          ['Michigan', 'p'], ['New York', 'p'], ['Ohio', 'p'],
          ['Illinois', 't'], ['Wisconsin', 't'], ['Minnesota', 's'],
          ['Pennsylvania', 'r'], ['Indiana', 'd'],
          ['Commonwealth of Pennsylvania', 'k', 'Technically all eight bordering states touch at least one Great Lake—Indiana only gets ~45 miles of Lake Michigan shoreline.']
        ]
      },
      {
        text: 'Name a chemical element that is a gas or liquid at room temperature',
        a: [
          ['Oxygen', 'p'], ['Nitrogen', 'p'], ['Hydrogen', 'p'], ['Helium', 'p'], ['Mercury', 't'],
          ['Neon', 's'], ['Argon', 's'], ['Chlorine', 's'], ['Bromine', 's'], ['Fluorine', 's'],
          ['Krypton', 'r'], ['Xenon', 'r'], ['Radon', 'd'],
          ['Oganesson', 'k', 'Wait—relativistic effects likely make element 118 a solid, though standard tables list Bromine and Mercury as the only two room-temp liquids!']
        ]
      },
      {
        text: 'Name a board game with dice',
        a: [
          ['Monopoly', 'p'], ['Yahtzee', 'p'], ['Risk', 't'], ['Backgammon', 't'],
          ['Clue', 's'], ['Catan', 's'], ['Settlers of Catan', 's'], ['Sorry!', 's'], ['Craps', 's'], ['Boggle', 's'],
          ['Liars Dice', 'r'], ['Farkle', 'r'], ['Shut the Box', 'd'], ['Bunco', 'd'],
          ['Senet', 'k', 'Ancient Egypt played it over 5,000 years ago with throw-sticks acting as dice.']
        ]
      },
      {
        text: 'Name a Pixar character who is not a human',
        a: [
          ['Woody', 'p'], ['Buzz Lightyear', 'p'], ['Nemo', 'p'], ['Lightning McQueen', 'p'],
          ['WALL-E', 't'], ['Remy', 't'], ['Dug', 's'], ['Sully', 's'], ['Mike Wazowski', 's'], ['Dory', 's'], ['Mater', 's'],
          ['Joy', 's'], ['Sadness', 's'], ['EVE', 'r'], ['Heimlich', 'r'], ['Bruce', 'r'],
          ['Kevin', 'd'], ['Guido', 'd'], ['Hank', 'd'],
          ['BURN-E', 'k', 'The tiny welding droid locked outside the Axiom for almost an entire feature film.']
        ]
      },
      {
        text: 'Name a musical instrument in a brass band',
        a: [
          ['Trumpet', 'p'], ['Trombone', 'p'], ['Tuba', 'p'],
          ['French Horn', 't'], ['Sousaphone', 't'],
          ['Cornet', 's'], ['Baritone Horn', 's'], ['Euphonium', 'r'],
          ['Flugelhorn', 'r'], ['Mellophone', 'd'],
          ['Ophicleide', 'k', 'A keyed brass bass horn popular in 19th-century bands before the tuba replaced it.']
        ]
      },
      {
        text: 'Name a green fruit or vegetable',
        a: [
          ['Broccoli', 'p'], ['Spinach', 'p'], ['Cucumber', 'p'], ['Lettuce', 'p'], ['Apple', 'p'], ['Green Apple', 'p'], ['Avocado', 'p'],
          ['Kiwi', 't'], ['Lime', 't'], ['Peas', 's'], ['Celery', 's'], ['Zucchini', 's'], ['Green Pepper', 's'], ['Kale', 's'], ['Asparagus', 's'],
          ['Okra', 'r'], ['Artichoke', 'r'], ['Tomatillo', 'r'], ['Bok Choy', 'd'], ['Chayote', 'd'], ['Romanesco', 'd'],
          ['Feijoa', 'k', 'Also known as pineapple guava, beloved in New Zealand backyards and practically unknown elsewhere.']
        ]
      },
      {
        text: 'Name a planet or moon in our Solar System with a ring system',
        a: [
          ['Saturn', 'p'],
          ['Uranus', 't'], ['Jupiter', 's'], ['Neptune', 's'],
          ['Chariklo', 'r'], ['Haumea', 'd'], ['Rhea', 'd'],
          ['10199 Chariklo', 'k', 'A tiny asteroid-like centaur between Saturn and Uranus—first non-planet ever found with rings.']
        ]
      }
    ],
    '2026-12-10'
  ),
  makeGame(
    'archive-147',
    'archive',
    147,
    'Dive #147',
    [
      {
        text: 'Name a country shaped at least partly like a boot or peninsula',
        a: [
          ['Italy', 'p'],
          ['Greece', 't'], ['Spain', 's'], ['Denmark', 's'], ['South Korea', 's'], ['North Korea', 's'], ['India', 's'],
          ['Norway', 'r'], ['Sweden', 'r'], ['Malaysia', 'r'], ['Portugal', 'r'], ['Qatar', 'd'], ['Somalia', 'd'],
          ['Yemen', 'k', 'Occupying the rugged southwestern corner of the Arabian Peninsula along the Red Sea and Gulf of Aden.']
        ]
      },
      {
        text: 'Name an animal that lays eggs even though it is not a bird',
        a: [
          ['Turtle', 'p'], ['Snake', 'p'], ['Frog', 'p'], ['Fish', 'p'],
          ['Platypus', 't'], ['Echidna', 't'],
          ['Crocodile', 's'], ['Alligator', 's'], ['Lizard', 's'], ['Salmon', 's'], ['Octopus', 's'], ['Shark', 's'],
          ['Komodo Dragon', 'r'], ['Axolotl', 'r'], ['Tardigrade', 'd'], ['Nautilus', 'd'],
          ['Long-beaked echidna', 'k', 'One of the last surviving monotremes, hiding in the cloud forests of New Guinea.']
        ]
      },
      {
        text: 'Name a famous detective in fiction',
        a: [
          ['Sherlock Holmes', 'p'], ['Batman', 't'],
          ['Hercule Poirot', 's'], ['Nancy Drew', 's'], ['Scooby-Doo', 's'], ['Velma', 's'], ['Inspector Gadget', 's'], ['Columbo', 's'],
          ['Miss Marple', 'r'], ['Philip Marlowe', 'r'], ['Benoit Blanc', 'r'], ['Sam Spade', 'r'],
          ['C. Auguste Dupin', 'd'], ['Inspector Lestrade', 'd'], ['Father Brown', 'd'],
          ['Byomkesh Bakshi', 'k', 'Calcutta’s legendary “truth-seeker” created by Sharadindu Bandyopadhyay in 1932.']
        ]
      },
      {
        text: 'Name a spice commonly found in chai tea',
        a: [
          ['Cinnamon', 'p'], ['Ginger', 'p'],
          ['Cardamom', 't'], ['Clove', 's'], ['Cloves', 's'], ['Nutmeg', 's'], ['Black Pepper', 's'], ['Star Anise', 'r'],
          ['Fennel', 'r'], ['Allspice', 'd'], ['Coriander', 'd'],
          ['Long pepper', 'k', 'The ancient spicy cousin of black pepper used across South Asian spice blends long before chili arrived.']
        ]
      },
      {
        text: 'Name a famous ship or vessel from history or fiction',
        a: [
          ['Titanic', 'p'], ['Mayflower', 'p'], ['Black Pearl', 'p'], ['Santa Maria', 't'],
          ['USS Enterprise', 't'], ['Millennium Falcon', 's'], ['Lusitania', 's'], ['HMS Beagle', 's'],
          ['Bismarck', 's'], ['Queen Anne’s Revenge', 'r'], ['Nautilus', 'r'], ['Pequod', 'r'],
          ['Endurance', 'd'], ['Fram', 'd'], ['Vasa', 'd'],
          ['Mary Celeste', 'k', 'Found adrift in the Atlantic in 1872 with its cargo untouched and not a single soul aboard.']
        ]
      },
      {
        text: 'Name an Olympic sport added after the year 2000',
        a: [
          ['Skateboarding', 'p'], ['Breakdancing', 'p'], ['Breaking', 'p'], ['Surfing', 't'], ['Sport Climbing', 't'], ['Climbing', 't'],
          ['BMX', 's'], ['Rugby Sevens', 's'], ['Golf', 's'], ['Karate', 'r'], ['3x3 Basketball', 'r'],
          ['Kayak Cross', 'd'], ['Trampoline', 'd'],
          ['Mixed Team Skeleton', 'k', 'One of the newest sliding events slipping head-first onto the Winter program.']
        ]
      },
      {
        text: 'Name something made primarily of glass',
        a: [
          ['Window', 'p'], ['Mirror', 'p'], ['Bottle', 'p'], ['Wine Glass', 'p'],
          ['Marble', 't'], ['Hourglass', 't'],
          ['Chandelier', 's'], ['Prism', 's'], ['Vase', 's'], ['Aquarium', 's'], ['Eyeglasses', 's'], ['Lightbulb', 's'],
          ['Mason Jar', 'r'], ['Snow Globe', 'r'], ['Decanter', 'd'], ['Test Tube', 'd'], ['Alembic', 'd'],
          ['Prince Rupert’s drop', 'k', 'A teardrop bead of quenched molten glass whose bulb can withstand a hammer blow until its tail snaps.']
        ]
      }
    ],
    '2026-12-09'
  ),
  makeGame(
    'archive-146',
    'archive',
    146,
    'Dive #146',
    [
      {
        text: 'Name a cheese named after a town or region',
        a: [
          ['Cheddar', 'p'], ['Parmesan', 'p'], ['Swiss', 'p'],
          ['Brie', 't'], ['Gouda', 't'], ['Roquefort', 's'], ['Camembert', 's'], ['Feta', 's'], ['Gorgonzola', 's'],
          ['Stilton', 'r'], ['Gruyere', 'r'], ['Manchego', 'r'], ['Edam', 'r'], ['Limburger', 'd'],
          ['Cabrales', 'k', 'Aged in natural limestone caves high in Spain’s Picos de Europa mountains.']
        ]
      },
      {
        text: 'Name a Shakespeare play with a character’s name in the title',
        a: [
          ['Hamlet', 'p'], ['Romeo and Juliet', 'p'], ['Macbeth', 'p'], ['Othello', 'p'],
          ['King Lear', 't'], ['Julius Caesar', 't'],
          ['Richard III', 's'], ['Henry V', 's'], ['Antony and Cleopatra', 's'],
          ['Coriolanus', 'r'], ['Troilus and Cressida', 'r'], ['Cymbeline', 'd'], ['Timon of Athens', 'd'],
          ['Pericles, Prince of Tyre', 'k', 'A late collaborative romance barely half the world even realizes Shakespeare co-wrote.']
        ]
      },
      {
        text: 'Name a type of cloud',
        a: [
          ['Cumulus', 'p'], ['Cirrus', 'p'], ['Stratus', 't'], ['Cumulonimbus', 't'],
          ['Nimbus', 's'], ['Altostratus', 's'], ['Stratocumulus', 's'], ['Nimbostratus', 's'],
          ['Cirrocumulus', 'r'], ['Altocumulus', 'r'], ['Lenticular', 'r'],
          ['Mammatus', 'd'], ['Noctilucent', 'd'],
          ['Asperitas', 'k', 'Officially added to the International Cloud Atlas in 2017—looks like an upside-down stormy sea.']
        ]
      },
      {
        text: 'Name a video game console made before 1995',
        a: [
          ['NES', 'p'], ['SNES', 'p'], ['Sega Genesis', 'p'], ['Game Boy', 'p'],
          ['Atari 2600', 't'], ['Atari', 't'],
          ['Game Gear', 's'], ['Master System', 's'], ['Commodore 64', 's'],
          ['TurboGrafx-16', 'r'], ['Neo Geo', 'r'], ['3DO', 'd'], ['ColecoVision', 'd'], ['Intellivision', 'd'],
          ['Vectrex', 'k', 'Released in 1982 with its own built-in monochrome vector monitor and plastic screen overlays.']
        ]
      },
      {
        text: 'Name a mammal that can fly or glide long distances',
        a: [
          ['Bat', 'p'], ['Flying Squirrel', 't'],
          ['Fruit Bat', 's'], ['Vampire Bat', 's'], ['Sugar Glider', 's'],
          ['Colugo', 'r'], ['Flying Fox', 'r'],
          ['Kitti’s hog-nosed bat', 'd'], ['Feathertail glider', 'd'],
          ['Sunda colugo', 'k', 'Not a lemur and not a squirrel—it glides cleanly across Bornean rainforests on a furry cape.']
        ]
      },
      {
        text: 'Name a constellation visible from the Northern Hemisphere',
        a: [
          ['Orion', 'p'], ['Ursa Major', 'p'], ['Big Dipper', 'p'], ['Cassiopeia', 't'],
          ['Leo', 's'], ['Taurus', 's'], ['Gemini', 's'], ['Cygnus', 's'], ['Andromeda', 's'], ['Lyra', 's'],
          ['Bootes', 'r'], ['Perseus', 'r'], ['Auriga', 'r'], ['Delphinus', 'd'], ['Lacerta', 'd'],
          ['Camelopardalis', 'k', 'The faint northern giraffe meandering between Auriga and the Pole Star.']
        ]
      },
      {
        text: 'Name a classic arcade video game from the 1970s or 1980s',
        a: [
          ['Pac-Man', 'p'], ['Donkey Kong', 'p'], ['Space Invaders', 'p'], ['Galaga', 't'], ['Frogger', 't'],
          ['Asteroids', 's'], ['Centipede', 's'], ['Dig Dug', 's'], ['Q*bert', 's'], ['Joust', 's'], ['Ms. Pac-Man', 's'],
          ['Defender', 'r'], ['Tempest', 'r'], ['Tron', 'r'], ['Polybius', 'd'], ['Robotron: 2084', 'd'],
          ['Sinistar', 'k', '“Beware, I live!”—Williams Electronics’ 1982 space shooter famous for its terrifying synthesized voice.']
        ]
      }
    ],
    '2026-12-08'
  ),
  makeGame(
    'archive-145',
    'archive',
    145,
    'Dive #145',
    [
      {
        text: 'Name a song by The Beatles',
        a: [
          ['Hey Jude', 'p'], ['Let It Be', 'p'], ['Yesterday', 'p'], ['Yellow Submarine', 'p'],
          ['Come Together', 't'], ['Here Comes the Sun', 't'], ['Blackbird', 's'], ['Eleanor Rigby', 's'],
          ['Strawberry Fields Forever', 's'], ['A Day in the Life', 's'], ['Penny Lane', 's'], ['In My Life', 's'],
          ['Norwegian Wood', 'r'], ['Helter Skelter', 'r'], ['Paperback Writer', 'r'], ['Taxman', 'd'], ['Dear Prudence', 'd'],
          ['Savoy Truffle', 'k', 'George Harrison’s brassy ode to Eric Clapton’s relentless sweet tooth.']
        ]
      },
      {
        text: 'Name a currency still in circulation whose name is NOT dollar, euro, peso, or pound',
        a: [
          ['Yen', 'p'], ['Yuan', 'p'], ['Rupee', 'p'], ['Franc', 't'], ['Swiss Franc', 't'],
          ['Won', 's'], ['Ruble', 's'], ['Real', 's'], ['Krone', 's'], ['Baht', 's'], ['Lira', 's'], ['Dinar', 's'],
          ['Zloty', 'r'], ['Forint', 'r'], ['Ringgit', 'r'], ['Dirham', 'r'], ['Rand', 'r'], ['Shekel', 'r'],
          ['Quetzal', 'd'], ['Krona', 'd'], ['Tugrik', 'd'],
          ['Ngultrum', 'k', 'Bhutan’s official currency, pegged one-to-one with the Indian rupee.']
        ]
      },
      {
        text: 'Name a bone in the human arm or hand',
        a: [
          ['Humerus', 'p'], ['Radius', 'p'], ['Ulna', 't'],
          ['Carpals', 's'], ['Metacarpals', 's'], ['Phalanges', 's'],
          ['Scaphoid', 'r'], ['Lunate', 'd'], ['Hamate', 'd'], ['Trapezium', 'd'],
          ['Pisiform', 'k', 'A tiny pea-shaped sesamoid bone tucked neatly at the heel of your wrist.']
        ]
      },
      {
        text: 'Name an island country in the Caribbean',
        a: [
          ['Cuba', 'p'], ['Jamaica', 'p'], ['Bahamas', 'p'], ['Dominican Republic', 'p'], ['Haiti', 't'], ['Barbados', 't'],
          ['Trinidad and Tobago', 's'], ['Saint Lucia', 's'], ['Grenada', 's'], ['Antigua and Barbuda', 'r'],
          ['Dominica', 'r'], ['Saint Vincent and the Grenadines', 'd'],
          ['Saint Kitts and Nevis', 'k', 'Smallest sovereign nation in the entire Western Hemisphere—both in area and population.']
        ]
      },
      {
        text: 'Name a chess piece or chess move/rule',
        a: [
          ['Queen', 'p'], ['King', 'p'], ['Knight', 'p'], ['Rook', 'p'], ['Pawn', 'p'], ['Bishop', 'p'],
          ['Checkmate', 't'], ['Castling', 't'], ['En Passant', 's'], ['Stalemate', 's'], ['Promotion', 's'],
          ['Zugzwang', 'r'], ['Fianchetto', 'r'], ['Fork', 'r'], ['Pin', 'd'], ['Skewer', 'd'],
          ['Smothered mate', 'k', 'Delivering checkmate with a lone knight while the enemy king is boxed in by its own pieces.']
        ]
      },
      {
        text: 'Name a famous bridge',
        a: [
          ['Golden Gate Bridge', 'p'], ['Brooklyn Bridge', 'p'], ['London Bridge', 'p'], ['Tower Bridge', 't'],
          ['Sydney Harbour Bridge', 's'], ['George Washington Bridge', 's'], ['Mackinac Bridge', 's'],
          ['Rialto Bridge', 'r'], ['Ponte Vecchio', 'r'], ['Charles Bridge', 'r'], ['Millau Viaduct', 'd'],
          ['Akashi Kaikyo Bridge', 'k', 'Wait—until 2022 it held the longest central suspension span in the world across Japan’s Akashi Strait.']
        ]
      },
      {
        text: 'Name a famous monster or creature from Greek mythology',
        a: [
          ['Medusa', 'p'], ['Minotaur', 'p'], ['Cyclops', 'p'], ['Cerberus', 't'], ['Pegasus', 't'],
          ['Hydra', 's'], ['Centaur', 's'], ['Siren', 's'], ['Chimera', 's'], ['Sphinx', 's'], ['Harpy', 's'],
          ['Griffin', 'r'], ['Manticore', 'r'], ['Typhon', 'd'], ['Echidna', 'd'],
          ['Orthrus', 'k', 'Cerberus’s lesser-known two-headed brother who guarded the red cattle of Geryon.']
        ]
      }
    ],
    '2026-12-07'
  )
];

export const EXTRA_UNLIMITED_GAMES: KrillionGameSet[] = [
  makeGame('unlimited-2', 'unlimited', 2, 'Unlimited #2', [
    {
      text: 'Name a sandwich named after a place or person',
      a: [
        ['Reuben', 'p'], ['Philly Cheesesteak', 'p'], ['Cuban', 'p'], ['Monte Cristo', 't'],
        ['Po’boy', 's'], ['French Dip', 's'], ['Italian Beef', 's'], ['Banh Mi', 's'],
        ['Muffuletta', 'r'], ['Croque Monsieur', 'r'], ['Dagwood', 'd'], ['Horseshoe', 'd'],
        ['Francesinha', 'k', 'Porto’s molten monster: layered meats coated in melted cheese and spicy beer-tomato sauce.']
      ]
    },
    {
      text: 'Name a shade of blue',
      a: [
        ['Navy', 'p'], ['Sky Blue', 'p'], ['Royal Blue', 'p'], ['Cobalt', 't'], ['Turquoise', 't'],
        ['Cyan', 's'], ['Teal', 's'], ['Indigo', 's'], ['Azure', 's'], ['Sapphire', 's'], ['Baby Blue', 's'],
        ['Cerulean', 'r'], ['Periwinkle', 'r'], ['Prussian Blue', 'r'], ['Ultramarine', 'r'], ['Cornflower', 'd'],
        ['YInMn Blue', 'k', 'Discovered accidentally in an Oregon State chemistry lab in 2009—the first new inorganic blue pigment in two centuries.']
      ]
    },
    {
      text: 'Name a superhero whose powers come from technology rather than genetics/magic',
      a: [
        ['Iron Man', 'p'], ['Batman', 'p'], ['Spider-Man', 'p'], ['Cyborg', 't'],
        ['Ant-Man', 's'], ['War Machine', 's'], ['Blue Beetle', 's'], ['Green Arrow', 's'], ['Falcon', 's'],
        ['Steel', 'r'], ['Booster Gold', 'r'], ['Atom', 'd'], ['Ironheart', 'd'],
        ['Rocketeer', 'k', 'Just a stunt pilot in a leather jacket strapped to an experimental backyard jetpack.']
      ]
    },
    {
      text: 'Name an animal with stripes',
      a: [
        ['Zebra', 'p'], ['Tiger', 'p'], ['Skunk', 'p'],
        ['Okapi', 't'], ['Chipmunk', 't'], ['Raccoon', 's'], ['Bee', 's'], ['Clownfish', 's'], ['Badger', 's'],
        ['Tasmanian Devil', 'r'], ['Thylacine', 'r'], ['Bongo', 'd'], ['Numbat', 'd'],
        ['Aardwolf', 'k', 'A timid striped hyena cousin that feeds almost exclusively on termites at night.']
      ]
    },
    {
      text: 'Name a landmark in France outside of Paris',
      a: [
        ['Mont Saint-Michel', 'p'], ['Palace of Versailles', 'p'], ['Versailles', 'p'],
        ['Palace of the Popes', 't'], ['Pont du Gard', 's'], ['Château de Chambord', 's'], ['Lourdes', 's'],
        ['Carcassonne', 'r'], ['Dune du Pilat', 'r'], ['Lascaux', 'd'], ['Carnac Stones', 'd'],
        ['Viaduc de Millau', 'k', 'Tallest bridge in the world—its highest pylon rises 343 metres above the Tarn gorge.']
      ]
    },
    {
      text: 'Name a dinosaur other than Tyrannosaurus Rex',
      a: [
        ['Triceratops', 'p'], ['Velociraptor', 'p'], ['Stegosaurus', 'p'], ['Brachiosaurus', 'p'],
        ['Pterodactyl', 't'], ['Ankylosaurus', 't'], ['Diplodocus', 's'], ['Spinosaurus', 's'], ['Allosaurus', 's'],
        ['Parasaurolophus', 'r'], ['Deinonychus', 'r'], ['Iguanodon', 'r'], ['Therizinosaurus', 'd'],
        ['Microraptor', 'k', 'A four-winged feathered dinosaur the size of a crow that glided between Cretaceous trees.']
      ]
    },
    {
      text: 'Name something you find in a hardware store',
      a: [
        ['Hammer', 'p'], ['Nails', 'p'], ['Screws', 'p'], ['Drill', 'p'], ['Wrench', 'p'],
        ['Allen Wrench', 't'], ['Sandpaper', 's'], ['Tape Measure', 's'], ['Level', 's'], ['Ladder', 's'],
        ['Caulk', 'r'], ['Drywall Anchor', 'r'], ['Washer', 'r'], ['Turnbuckle', 'd'], ['Stud Finder', 'd'],
        ['Escutcheon', 'k', 'The decorative metal collar shielding a keyhole or where a pipe meets the wall.']
      ]
    }
  ]),
  makeGame('unlimited-3', 'unlimited', 3, 'Unlimited #3', [
    {
      text: 'Name a type of pasta',
      a: [
        ['Spaghetti', 'p'], ['Penne', 'p'], ['Fettuccine', 'p'], ['Macaroni', 'p'], ['Ravioli', 'p'],
        ['Farfalle', 't'], ['Rigatoni', 't'], ['Linguine', 's'], ['Fusilli', 's'], ['Orzo', 's'], ['Tortellini', 's'],
        ['Orecchiette', 'r'], ['Bucatini', 'r'], ['Pappardelle', 'r'], ['Cavatappi', 'd'], ['Trofie', 'd'],
        ['Strozzapreti', 'k', 'Literally “priest-chokers”—hand-rolled twists from Emilia-Romagna with a mischievous origin myth.']
      ]
    },
    {
      text: 'Name a country whose flag is NOT a rectangle',
      a: [
        ['Nepal', 'p'],
        ['Switzerland', 't'],
        ['Vatican City', 's'],
        ['Holy See', 'r'],
        ['Ohio', 'd'],
        ['Kingdom of Nepal', 'k', 'Two stacked crimson pennants symbolizing the Himalayas, sun, and moon—the only non-quadrilateral national flag.']
      ]
    },
    {
      text: 'Name an instrument in an orchestra string section',
      a: [
        ['Violin', 'p'], ['Cello', 'p'], ['Viola', 't'], ['Double Bass', 's'], ['Harp', 's'],
        ['Contrabass', 'r'], ['Bass Viol', 'd'],
        ['Octobass', 'k', 'A 12-foot-tall bowed colossus so huge the player has to stand on a box and operate levers.']
      ]
    },
    {
      text: 'Name a fruit with a pit (stone fruit)',
      a: [
        ['Peach', 'p'], ['Cherry', 'p'], ['Plum', 'p'], ['Mango', 'p'],
        ['Apricot', 't'], ['Nectarine', 't'], ['Avocado', 's'], ['Olive', 's'], ['Date', 's'],
        ['Lychee', 'r'], ['Rambutan', 'r'], ['Longan', 'd'], ['Damson', 'd'],
        ['Mirabelle', 'k', 'A tiny golden French plum turned into tarts and eaux-de-vie across Lorraine.']
      ]
    },
    {
      text: 'Name a sea monster or mythical lake creature',
      a: [
        ['Kraken', 'p'], ['Loch Ness Monster', 'p'], ['Nessie', 'p'], ['Leviathan', 't'],
        ['Hydra', 's'], ['Charybdis', 's'], ['Scylla', 's'], ['Megalodon', 's'], ['Sirens', 's'],
        ['Ogopogo', 'r'], ['Champ', 'r'], ['Jormungandr', 'd'], ['Cetus', 'd'],
        ['Aspidochelone', 'k', 'A mythical whale-turtle so vast sailors mistook its shell for an island and built campfires on its back.']
      ]
    },
    {
      text: 'Name a famous river in Europe',
      a: [
        ['Thames', 'p'], ['Seine', 'p'], ['Danube', 'p'], ['Rhine', 't'],
        ['Volga', 's'], ['Tiber', 's'], ['Loire', 's'], ['Po', 's'], ['Rhone', 's'],
        ['Elbe', 'r'], ['Oder', 'r'], ['Vistula', 'r'], ['Tagus', 'r'], ['Shannon', 'd'], ['Douro', 'd'],
        ['Daugava', 'k', 'Carving cleanly across Belarus and Latvia down into the Gulf of Riga.']
      ]
    },
    {
      text: 'Name an activity done almost exclusively in the winter',
      a: [
        ['Skiing', 'p'], ['Snowboarding', 'p'], ['Ice Skating', 'p'], ['Sledding', 'p'],
        ['Snowshoeing', 't'], ['Ice Fishing', 't'], ['Curling', 's'], ['Bobsledding', 's'], ['Building a Snowman', 's'],
        ['Shoveling Snow', 's'], ['Skijoring', 'r'], ['Ice Climbing', 'd'],
        ['Yukigassen', 'k', 'Competitive Japanese snowball-fighting played with helmets, shields, and strict tournament rules.']
      ]
    }
  ]),
  makeGame('unlimited-4', 'unlimited', 4, 'Unlimited #4', [
    {
      text: 'Name a nut that grows underground (or is botanically not a nut)',
      a: [
        ['Peanut', 'p'], ['Almond', 't'], ['Cashew', 's'], ['Coconut', 's'], ['Walnut', 's'],
        ['Pistachio', 'r'], ['Brazil Nut', 'r'], ['Pine Nut', 'r'], ['Tiger Nut', 'd'],
        ['Bambara groundnut', 'k', 'A nitrogen-fixing West African legume grown underground just like a peanut.']
      ]
    },
    {
      text: 'Name a famous clock or timepiece',
      a: [
        ['Big Ben', 'p'], ['Rolex', 'p'], ['Sundial', 't'], ['Grandfather Clock', 's'],
        ['Casio', 's'], ['Pocket Watch', 's'], ['Atomic Clock', 'r'], ['Antikythera Mechanism', 'd'],
        ['Astronomical Clock of Prague', 'k', 'Running since 1410—still the oldest operating astronomical clock on Earth.']
      ]
    },
    {
      text: 'Name an animal known for changing color',
      a: [
        ['Chameleon', 'p'], ['Octopus', 'p'], ['Cuttlefish', 't'], ['Squid', 's'], ['Arctic Fox', 's'],
        ['Tree Frog', 's'], ['Flounder', 'r'], ['Anole', 'r'], ['Crab Spider', 'd'],
        ['Mimic octopus', 'k', 'Not only shifts color—it rearranges its arms to impersonate sea snakes, lionfish, and flatfish.']
      ]
    },
    {
      text: 'Name an invention from Ancient China',
      a: [
        ['Gunpowder', 'p'], ['Compass', 'p'], ['Paper', 'p'], ['Printing', 't'], ['Silk', 't'],
        ['Fireworks', 's'], ['Wheelbarrow', 's'], ['Kite', 's'], ['Porcelain', 's'], ['Abacus', 's'],
        ['Seismoscope', 'r'], ['Woodblock Printing', 'r'], ['Chain Pump', 'd'],
        ['Zhang Heng seismoscope', 'k', 'A bronze vessel from 132 AD surrounded by eight dragons that dropped balls to show distant quakes.']
      ]
    },
    {
      text: 'Name a sport played without a ball or puck',
      a: [
        ['Swimming', 'p'], ['Boxing', 'p'], ['Track', 'p'], ['Gymnastics', 'p'],
        ['Fencing', 't'], ['Archery', 't'], ['Rowing', 's'], ['Wrestling', 's'], ['Figure Skating', 's'],
        ['Badminton', 's'], ['Speed Skating', 'r'], ['Javelin', 'r'], ['Curling', 'r'],
        ['Biathlon', 'k', 'Cross-country skiing at full heart rate before dropping prone to shoot tiny rifle targets.']
      ]
    },
    {
      text: 'Name a capital city sitting directly on the sea/ocean',
      a: [
        ['Tokyo', 'p'], ['Lisbon', 't'], ['Reykjavik', 't'], ['Oslo', 's'], ['Copenhagen', 's'],
        ['Helsinki', 's'], ['Havana', 's'], ['Wellington', 's'], ['Dublin', 's'], ['Stockholm', 's'],
        ['Valletta', 'r'], ['Tallinn', 'r'], ['Abu Dhabi', 'r'], ['Male', 'd'],
        ['Tórshavn', 'k', 'Capital of the Faroe Islands, perched on windy North Atlantic cliffs under turf-roofed houses.']
      ]
    },
    {
      text: 'Name a spice that comes from a bark, root, or flower bud',
      a: [
        ['Cinnamon', 'p'], ['Ginger', 'p'], ['Turmeric', 't'], ['Saffron', 't'],
        ['Clove', 's'], ['Cloves', 's'], ['Horseradish', 's'], ['Wasabi', 's'], ['Galangal', 'r'], ['Cassia', 'r'],
        ['Capers', 'd'], ['Asafoetida', 'd'],
        ['Mace', 'k', 'The lacy crimson aril wrapped around a nutmeg seed—brighter and more delicate than nutmeg itself.']
      ]
    }
  ])
];

export const EXTRA_PACK_GAMES: KrillionGameSet[] = [
  makeGame('movies-2', 'movies', 2, 'At the Movies #2', [
    {
      text: 'Name a movie set mostly in space',
      a: [
        ['Star Wars', 'p'], ['Interstellar', 'p'], ['Gravity', 't'], ['The Martian', 't'],
        ['2001: A Space Odyssey', 's'], ['Alien', 's'], ['WALL-E', 's'], ['Apollo 13', 's'],
        ['Moon', 'r'], ['Solaris', 'r'], ['Sunshine', 'd'], ['Silent Running', 'd'],
        ['Dark Star', 'k', 'John Carpenter’s 1974 shoestring student sci-fi featuring a philosophical beach-ball alien.']
      ]
    },
    {
      text: 'Name a Studio Ghibli film',
      a: [
        ['Spirited Away', 'p'], ['My Neighbor Totoro', 'p'], ['Howl’s Moving Castle', 'p'],
        ['Princess Mononoke', 't'], ['Kiki’s Delivery Service', 't'], ['Ponyo', 's'], ['The Boy and the Heron', 's'],
        ['Grave of the Fireflies', 's'], ['Porco Rosso', 'r'], ['Whisper of the Heart', 'r'], ['Nausicaa', 'r'],
        ['Only Yesterday', 'd'], ['Pom Poko', 'd'],
        ['Ocean Waves', 'k', 'A quiet 1993 television film directed by Tomomi Mochizuki—often overlooked even by Ghibli diehards.']
      ]
    },
    {
      text: 'Name an actor who has played James Bond',
      a: [
        ['Daniel Craig', 'p'], ['Sean Connery', 'p'], ['Pierce Brosnan', 'p'],
        ['Roger Moore', 't'], ['Timothy Dalton', 's'], ['George Lazenby', 'r'],
        ['David Niven', 'd'],
        ['Barry Nelson', 'k', 'The first screen James Bond of all—in a 1954 live CBS television broadcast of Casino Royale.']
      ]
    },
    {
      text: 'Name a movie where a car is practically a main character',
      a: [
        ['Cars', 'p'], ['Back to the Future', 'p'], ['Fast & Furious', 'p'], ['Herbie', 't'],
        ['Ghostbusters', 's'], ['Mad Max', 's'], ['Christine', 's'], ['Baby Driver', 's'], ['Drive', 's'],
        ['Bullitt', 'r'], ['Smokey and the Bandit', 'r'], ['Duel', 'd'],
        ['Vanishing Point', 'k', 'One white 1970 Dodge Challenger tearing straight across the American Southwest.']
      ]
    },
    {
      text: 'Name a villain from a Disney animated film',
      a: [
        ['Scar', 'p'], ['Maleficent', 'p'], ['Ursula', 'p'], ['Jafar', 'p'],
        ['Hades', 't'], ['Gaston', 't'], ['Cruella de Vil', 's'], ['Captain Hook', 's'], ['Yzma', 's'],
        ['Dr. Facilier', 'r'], ['Frollo', 'r'], ['Judge Claude Frollo', 'r'], ['Shan Yu', 'd'], ['Ratigan', 'd'],
        ['Horned King', 'k', 'So terrifying in 1985’s The Black Cauldron that Disney quietly locked it in a vault for years.']
      ]
    },
    {
      text: 'Name a famous film composer',
      a: [
        ['John Williams', 'p'], ['Hans Zimmer', 'p'],
        ['Danny Elfman', 't'], ['Alan Silvestri', 's'], ['Howard Shore', 's'], ['Ennio Morricone', 's'], ['Michael Giacchino', 's'],
        ['Ludwig Goransson', 'r'], ['Joe Hisaishi', 'r'], ['Bernard Herrmann', 'r'], ['Alexandre Desplat', 'd'], ['Max Steiner', 'd'],
        ['Wendy Carlos', 'k', 'Fused Moog synthesizers with Beethoven for A Clockwork Orange and scored the neon grid of Tron.']
      ]
    },
    {
      text: 'Name a Best Picture Oscar winner from the 2000s or 2010s',
      a: [
        ['Parasite', 'p'], ['Gladiator', 'p'], ['The Lord of the Rings', 'p'], ['The Departed', 't'],
        ['No Country for Old Men', 's'], ['Moonlight', 's'], ['Slumdog Millionaire', 's'], ['Chicago', 's'],
        ['Spotlight', 'r'], ['Birdman', 'r'], ['The Hurt Locker', 'r'], ['Argo', 'd'],
        ['The Artist', 'k', 'A nearly silent black-and-white French love letter to 1927 Hollywood that swept the 2012 Oscars.']
      ]
    }
  ]),
  makeGame('sports-2', 'sports', 2, 'Sports #2', [
    {
      text: 'Name an NFL team that has never won the Super Bowl',
      a: [
        ['Detroit Lions', 'p'], ['Cleveland Browns', 'p'], ['Buffalo Bills', 'p'],
        ['Minnesota Vikings', 't'], ['Cincinnati Bengals', 't'],
        ['Los Angeles Chargers', 's'], ['Arizona Cardinals', 's'], ['Tennessee Titans', 's'], ['Carolina Panthers', 's'],
        ['Atlanta Falcons', 's'], ['Houston Texans', 'r'], ['Jacksonville Jaguars', 'r'],
        ['Tennessee Oilers', 'k', 'Came one heartbreaking yard short in Super Bowl XXXIV as the Titans and have never lifted the Lombardi Trophy.']
      ]
    },
    {
      text: 'Name a Tour de France or Olympic cycling discipline/winner',
      a: [
        ['Lance Armstrong', 'p'], ['Tadej Pogacar', 'p'], ['Track Cycling', 't'], ['BMX', 's'],
        ['Jonas Vingegaard', 's'], ['Chris Froome', 's'], ['Eddy Merckx', 's'],
        ['Miguel Indurain', 'r'], ['Greg LeMond', 'r'], ['Keirin', 'd'], ['Madison', 'd'],
        ['Omnium', 'k', 'A multi-race track cycling gauntlet combining scratch, tempo, elimination, and points races.']
      ]
    },
    {
      text: 'Name a Major League Baseball stadium',
      a: [
        ['Fenway Park', 'p'], ['Wrigley Field', 'p'], ['Yankee Stadium', 'p'], ['Dodger Stadium', 't'],
        ['Oracle Park', 's'], ['Camden Yards', 's'], ['PNC Park', 's'], ['Petco Park', 's'], ['Coors Field', 's'],
        ['Kauffman Stadium', 'r'], ['Tropicana Field', 'r'], ['Target Field', 'r'], ['Comerica Park', 'd'],
        ['Polo Grounds', 'k', 'Famous horseshoe ballpark in Upper Manhattan where Willie Mays made “The Catch.”']
      ]
    },
    {
      text: 'Name an athlete who won Olympic gold in multiple different sports (rare!) or track distances',
      a: [
        ['Usain Bolt', 'p'], ['Carl Lewis', 'p'], ['Michael Phelps', 'p'],
        ['Jesse Owens', 't'], ['Jim Thorpe', 't'], ['Simone Biles', 's'], ['Paavo Nurmi', 'r'],
        ['Eddie Eagan', 'k', 'The only athlete ever to win gold in both the Summer (boxing) and Winter (bobsled) Olympics.']
      ]
    },
    {
      text: 'Name an NHL team originally part of the Original Six',
      a: [
        ['Boston Bruins', 'p'], ['Chicago Blackhawks', 'p'], ['Detroit Red Wings', 'p'],
        ['Montreal Canadiens', 't'], ['New York Rangers', 't'], ['Toronto Maple Leafs', 's'],
        ['Les Canadiens', 'k', 'Founded in 1909—older than the NHL itself—with 24 Stanley Cups in the rafters.']
      ]
    },
    {
      text: 'Name a Grand Slam tennis tournament city',
      a: [
        ['Paris', 'p'], ['London', 'p'], ['New York', 'p'], ['Melbourne', 't'],
        ['Wimbledon', 'p'], ['Flushing Meadows', 's'], ['Roland Garros', 's'],
        ['Kooyong', 'k', 'Hosted the Australian Open on grass for decades before moving downtown to Melbourne Park in 1988.']
      ]
    },
    {
      text: 'Name a country that has won the FIFA Men’s World Cup',
      a: [
        ['Brazil', 'p'], ['Argentina', 'p'], ['France', 'p'], ['Germany', 'p'],
        ['Italy', 't'], ['Spain', 's'], ['England', 's'], ['Uruguay', 'r'],
        ['West Germany', 'd'],
        ['Oriental Republic of Uruguay', 'k', 'Wait—just “Uruguay” works, though their 1930 inaugural win still feels ancient and mythic.']
      ]
    }
  ]),
  makeGame('geography-2', 'geography', 2, 'Geography #2', [
    {
      text: 'Name a landlocked country in Europe',
      a: [
        ['Switzerland', 'p'], ['Austria', 'p'], ['Hungary', 't'], ['Czechia', 's'], ['Czech Republic', 's'],
        ['Luxembourg', 's'], ['Serbia', 's'], ['Slovakia', 's'], ['Belarus', 'r'], ['North Macedonia', 'r'],
        ['Andorra', 'r'], ['San Marino', 'd'], ['Vatican City', 'd'],
        ['Liechtenstein', 'k', 'One of only two doubly landlocked countries on Earth—you have to cross two borders to reach salt water.']
      ]
    },
    {
      text: 'Name a volcano that erupted in historic times',
      a: [
        ['Mount Vesuvius', 'p'], ['Mount St. Helens', 'p'], ['Krakatoa', 't'], ['Mount Etna', 's'],
        ['Mount Fuji', 's'], ['Kilauea', 's'], ['Eyjafjallajokull', 's'], ['Pinatubo', 'r'],
        ['Tambora', 'r'], ['Stromboli', 'r'], ['Mauna Loa', 'd'],
        ['Mount Pelée', 'k', 'Its 1902 pyroclastic blast wiped out Saint-Pierre in Martinique in mere minutes.']
      ]
    },
    {
      text: 'Name a US national park west of the Mississippi River',
      a: [
        ['Yellowstone', 'p'], ['Yosemite', 'p'], ['Grand Canyon', 'p'], ['Zion', 't'],
        ['Rocky Mountain', 's'], ['Glacier', 's'], ['Joshua Tree', 's'], ['Arches', 's'], ['Olympic', 's'],
        ['Sequoia', 'r'], ['Bryce Canyon', 'r'], ['Crater Lake', 'r'], ['Badlands', 'd'], ['Mesa Verde', 'd'],
        ['Lassen Volcanic', 'k', 'Tucked in northern California with boiling mud pots and every volcano type on Earth.']
      ]
    },
    {
      text: 'Name a country crossed by the Equator',
      a: [
        ['Brazil', 'p'], ['Ecuador', 'p'], ['Kenya', 't'], ['Colombia', 's'], ['Indonesia', 's'],
        ['Uganda', 's'], ['Somalia', 'r'], ['Gabon', 'r'], ['Republic of the Congo', 'r'],
        ['Maldives', 'd'], ['Kiribati', 'd'],
        ['São Tomé and Príncipe', 'k', 'Wait—the Equator passes right across its tiny southern islet Ilhéu das Rolas!']
      ]
    },
    {
      text: 'Name a strait or canal connecting two major bodies of water',
      a: [
        ['Panama Canal', 'p'], ['Suez Canal', 'p'], ['Strait of Gibraltar', 't'], ['Bering Strait', 's'],
        ['English Channel', 's'], ['Strait of Hormuz', 's'], ['Bosphorus', 'r'], ['Strait of Malacca', 'r'],
        ['Dardanelles', 'd'], ['Kiel Canal', 'd'],
        ['Torres Strait', 'k', 'Threading hundreds of coral islands between northern Australia and Papua New Guinea.']
      ]
    },
    {
      text: 'Name a mountain range other than the Himalayas, Rockies, or Andes',
      a: [
        ['Alps', 'p'], ['Appalachians', 'p'], ['Appalachian Mountains', 'p'],
        ['Pyrenees', 't'], ['Urals', 's'], ['Atlas Mountains', 's'], ['Sierra Nevada', 's'], ['Caucasus', 's'],
        ['Carpathians', 'r'], ['Dolomites', 'r'], ['Apennines', 'r'], ['Drakensberg', 'd'],
        ['Altai', 'k', 'Where Russia, China, Mongolia, and Kazakhstan meet in glacier-carved wilderness.']
      ]
    },
    {
      text: 'Name an island in the Mediterranean Sea',
      a: [
        ['Sicily', 'p'], ['Sardinia', 'p'], ['Crete', 't'], ['Cyprus', 't'],
        ['Corsica', 's'], ['Ibiza', 's'], ['Mallorca', 's'], ['Malta', 's'], ['Rhodes', 's'],
        ['Santorini', 'r'], ['Corfu', 'r'], ['Elba', 'r'], ['Capri', 'd'], ['Menorca', 'd'],
        ['Pantelleria', 'k', 'A volcanic wind-swept Italian island closer to Tunisia than to Sicily itself.']
      ]
    }
  ])
];
