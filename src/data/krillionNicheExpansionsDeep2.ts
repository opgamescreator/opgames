import { CompactAnswerTuple } from './krillionTypes';

type TierCode = CompactAnswerTuple[1];
const T = (list: string[], code: TierCode): CompactAnswerTuple[] =>
  list.map(w => [w, code]);

export const NICHE_EXPANSIONS_DEEP_2: Record<string, CompactAnswerTuple[]> = {
  'Name a famous bridge in New York City': [
    ...T([
      'Brooklyn Bridge', 'Manhattan Bridge', 'Williamsburg Bridge', 'Queensboro Bridge',
      'Ed Koch Queensboro Bridge', '59th Street Bridge', 'George Washington Bridge',
      'Verrazzano-Narrows Bridge', 'Verrazano Bridge', 'Triborough Bridge',
      'RFK Bridge', 'Robert F. Kennedy Bridge', 'Hell Gate Bridge', 'Whitestone Bridge',
      'Bronx-Whitestone Bridge', 'Throgs Neck Bridge', 'Henry Hudson Bridge',
      'Washington Bridge', 'High Bridge', 'Alexander Hamilton Bridge', 'Macombs Dam Bridge',
      '145th Street Bridge', 'Madison Avenue Bridge', 'Third Avenue Bridge',
      'Willis Avenue Bridge', 'University Heights Bridge', 'Broadway Bridge',
      'Kosciuszko Bridge', 'Pulaski Bridge', 'Greenpoint Avenue Bridge',
      'Marine Parkway-Gil Hodges Memorial Bridge', 'Cross Bay Veterans Memorial Bridge',
      'Bayonne Bridge', 'Goethals Bridge', 'Outerbridge Crossing', 'Roosevelt Island Bridge',
      'Spuyten Duyvil Bridge', 'Ward\'s Island Bridge'
    ], 's')
  ],
  'Name a type of cloud': [
    ...T([
      'Cumulus', 'Stratus', 'Cirrus', 'Nimbus', 'Cumulonimbus', 'Nimbostratus',
      'Stratocumulus', 'Altocumulus', 'Altostratus', 'Cirrocumulus', 'Cirrostratus',
      'Lenticular', 'Lenticular cloud', 'Mammatus', 'Mammatus cloud', 'Shelf cloud',
      'Wall cloud', 'Roll cloud', 'Arcus', 'Pileus', 'Kelvin-Helmholtz',
      'Noctilucent', 'Nacreous', 'Polar stratospheric', 'Contrail', 'Fog',
      'Pyrocumulus', 'Flammagenitus', 'Asperitas', 'Undulatus asperitas', 'Virga',
      'Fallstreak hole', 'Hole punch cloud', 'Morning glory cloud', 'Banner cloud',
      'Funnel cloud', 'Supercell', 'Anvil cloud', 'Fractostratus', 'Fractocumulus',
      'Castellanus', 'Humilis', 'Mediocris', 'Congestus', 'Pannus', 'Scud'
    ], 's')
  ],
  'Name a type of extreme weather or storm': [
    ...T([
      'Hurricane', 'Tornado', 'Twister', 'Typhoon', 'Cyclone', 'Blizzard',
      'Thunderstorm', 'Supercell', 'Derecho', 'Haboob', 'Dust storm', 'Sandstorm',
      'Ice storm', 'Freezing rain', 'Hailstorm', 'Monsoon', 'Heat wave', 'Heatwave',
      'Cold snap', 'Polar vortex', 'Bomb cyclone', 'Nor\'easter', 'Squall',
      'Microburst', 'Downburst', 'Waterspout', 'Dust devil', 'Fire whirl', 'Firenado',
      'Atmospheric river', 'Pineapple Express', 'Flash flood', 'Gale', 'Tropical storm',
      'Tropical depression', 'Sleet storm', 'Snow squall', 'Lake-effect snow',
      'Thundersnow', 'Dry thunderstorm', 'Lightning storm', 'Windstorm', 'Chinook', 'Santa Ana winds'
    ], 's')
  ],
  'Name a type of natural disaster': [
    ...T([
      'Earthquake', 'Tsunami', 'Hurricane', 'Tornado', 'Volcanic eruption', 'Volcano',
      'Wildfire', 'Forest fire', 'Bushfire', 'Flood', 'Flash flood', 'Drought',
      'Landslide', 'Mudslide', 'Avalanche', 'Rockslide', 'Sinkhole', 'Blizzard',
      'Ice storm', 'Hailstorm', 'Cyclone', 'Typhoon', 'Heat wave', 'Cold wave',
      'Famine', 'Limnic eruption', 'Lahar', 'Pyroclastic flow', 'Storm surge',
      'Tidal wave', 'Dust storm', 'Sandstorm', 'Permafrost thaw', 'Glacial lake outburst',
      'Solar storm', 'Geomagnetic storm', 'Meteor impact', 'Asteroid impact', 'Epidemic', 'Pandemic'
    ], 's')
  ],
  'Name a type of pasta shaped like tubes or spirals': [
    ...T([
      'Penne', 'Rigatoni', 'Macaroni', 'Elbow macaroni', 'Ziti', 'Fusilli',
      'Rotini', 'Cavatappi', 'Tortiglioni', 'Paccheri', 'Cannelloni', 'Manicotti',
      'Bucatini', 'Penne rigate', 'Mezzi rigatoni', 'Mostaccioli', 'Gemelli',
      'Casarecce', 'Trottole', 'Radiatori', 'Campanelle', 'Gigli', 'Garganelli',
      'Sedanini', 'Chifferi', 'Lumache', 'Lumaconi', 'Calamarata', 'Ditalini',
      'Ditali', 'Cellentani', 'Scoobi doo', 'Spirale', 'Fusilli lunghi',
      'Gramigna', 'Maccheroncini', 'Mezze maniche', 'Pici? no', 'Pennoni', 'Tufoli'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a type of pasta that is filled or stuffed': [
    ...T([
      'Ravioli', 'Tortellini', 'Tortelloni', 'Cannelloni', 'Manicotti',
      'Agnolotti', 'Cappelletti', 'Mezzaluna', 'Mezzelune', 'Pelmeni',
      'Pierogi', 'Varenyky', 'Wonton', 'Gyoza', 'Dumpling', 'Manti', 'Khinkali',
      'Culurgiones', 'Fagottini', 'Sacchettini', 'Cappellacci', 'Pansoti',
      'Anolini', 'Tordelli', 'Marubini', 'Casoncelli', 'Caramelle', 'Balanzoni',
      'Conchiglioni', 'Jumbo shells', 'Stuffed shells', 'Kreplech', 'Kreplach',
      'Samosas? no', 'Bao? no', 'Momo', 'Buuz'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a spice or herb commonly used in Italian cooking': [
    ...T([
      'Basil', 'Sweet basil', 'Oregano', 'Rosemary', 'Thyme', 'Sage', 'Parsley',
      'Flat-leaf parsley', 'Garlic', 'Garlic powder', 'Red pepper flakes',
      'Crushed red pepper', 'Chili flakes', 'Fennel', 'Fennel seed', 'Fennel pollen',
      'Bay leaf', 'Bay leaves', 'Marjoram', 'Tarragon', 'Mint', 'Nutmeg',
      'Black pepper', 'White pepper', 'Saffron', 'Juniper', 'Juniper berry',
      'Coriander', 'Cinnamon', 'Cloves', 'Borage', 'Chives', 'Savory',
      'Summer savory', 'Winter savory', 'Lovage', 'Nepitella', 'Caper', 'Capers',
      'Anise', 'Star anise', 'Paprika', 'Shallot', 'Onion powder', 'Lemon zest'
    ], 's')
  ],
  'Name a spice that comes from a bark, root, or flower bud': [
    ...T([
      'Cinnamon', 'Cassia', 'Ceylon cinnamon', 'Ginger', 'Turmeric', 'Galangal',
      'Horseradish', 'Wasabi', 'Licorice root', 'Sassafras', 'Cloves', 'Clove',
      'Saffron', 'Capers', 'Caper', 'Asafoetida', 'Hing', 'Mace? no',
      'Orris root', 'Angelica root', 'Burdock root', 'Dandelion root',
      'Sarsaparilla', 'Chicory root', 'Ginseng', 'Astragalus', 'hibiscus',
      'Hibiscus', 'Rose petal', 'Lavender', 'Chamomile', 'Marigold', 'Calendula',
      'Nasturtium', 'Elderflower', 'Orange blossom', 'Jasmine', 'Ylang-ylang',
      'Cinchona bark', 'Canella bark', 'Mastic? no', 'Zedoary', 'Fingerroot', 'Krachai'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a spice commonly found in chai tea': [
    ...T([
      'Cardamom', 'Green cardamom', 'Black cardamom', 'Cinnamon', 'Ginger',
      'Dried ginger', 'Cloves', 'Clove', 'Black pepper', 'Peppercorn',
      'Star anise', 'Fennel', 'Fennel seed', 'Nutmeg', 'Mace', 'Allspice',
      'Coriander', 'Coriander seed', 'Vanilla', 'Bay leaf', 'Saffron',
      'Caraway', 'Anise', 'Aniseed', 'Rose petals', 'Lemongrass', 'Tulsi',
      'Holy basil', 'Turmeric', 'Long pepper', 'Pippali', 'Licorice root', 'Ajwain'
    ], 's')
  ],
  'Name a famous dog or cat breed originally from Asia': [
    ...T([
      'Shiba Inu', 'Akita', 'Akita Inu', 'Shih Tzu', 'Pug', 'Chow Chow',
      'Pekingese', 'Shar Pei', 'Chinese Shar-Pei', 'Lhasa Apso', 'Tibetan Mastiff',
      'Tibetan Terrier', 'Tibetan Spaniel', 'Japanese Chin', 'Japanese Spitz',
      'Tosa', 'Tosa Inu', 'Kishu', 'Kai Ken', 'Shikoku', 'Hokkaido',
      'Korean Jindo', 'Jindo', 'Sapsali', 'Pungsan', 'Phu Quoc Ridgeback',
      'Thai Ridgeback', 'Formosan Mountain Dog', 'Canaan Dog', 'Saluki',
      'Afghan Hound', 'Central Asian Shepherd', 'Kangal', 'Anatolian Shepherd',
      'Siamese', 'Persian', 'Birman', 'Burmese', 'Tonkinese', 'Balinese',
      'Japanese Bobtail', 'Kurilian Bobtail', 'Korat', 'Singapura', 'Turkish Angora',
      'Turkish Van', 'Thai', 'Khao Manee', 'Bengal? hybrid US', 'Dragon Li'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a dog breed that originated in Germany': [
    ...T([
      'German Shepherd', 'Dachshund', 'Doberman', 'Doberman Pinscher', 'Rottweiler',
      'Boxer', 'Poodle', 'Great Dane', 'Schnauzer', 'Miniature Schnauzer',
      'Giant Schnauzer', 'Standard Schnauzer', 'Weimaraner', 'German Shorthaired Pointer',
      'German Wirehaired Pointer', 'German Longhaired Pointer', 'Pomeranian',
      'Miniature Pinscher', 'Min Pin', 'Affenpinscher', 'German Pinscher',
      'American Eskimo Dog', 'German Spitz', 'Keeshond', 'Leonberger',
      'Hovawart', 'Munsterlander', 'Large Munsterlander', 'Small Munsterlander',
      'Eurasier', 'Jagdterrier', 'Bavarian Mountain Hound', 'Hanoverian Hound',
      'Kromfohrlander', 'Landseer', 'Pudelpointer', 'Wirehaired Pointing Griffon? no'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a chess piece or chess move/rule': [
    ...T([
      'King', 'Queen', 'Rook', 'Castle', 'Bishop', 'Knight', 'Horse', 'Pawn',
      'Castling', 'Castles', 'Kingside castle', 'Queenside castle', 'En passant',
      'Promotion', 'Pawn promotion', 'Underpromotion', 'Check', 'Checkmate', 'Mate',
      'Stalemate', 'Draw', 'Threefold repetition', 'Fifty-move rule',
      'Insufficient material', 'Perpetual check', 'Resignation', 'Resign',
      'Fork', 'Pin', 'Skewer', 'Discovered attack', 'Discovered check',
      'Double check', 'Capture', 'Exchange', 'Sacrifice', 'Gambit',
      'Zugzwang', 'Fianchetto', 'Touch-move', 'Touch move', 'Flagfall',
      'Back-rank mate', 'Smothered mate', 'Fool\'s mate', 'Scholar\'s mate',
      'Opening', 'Middlegame', 'Endgame', 'Dead position', 'Fifty move rule'
    ], 's')
  ],
  'Name a card or tile game from Asia': [
    ...T([
      'Mahjong', 'Riichi Mahjong', 'Go', 'Weiqi', 'Baduk', 'Igo', 'Shogi',
      'Xiangqi', 'Chinese Chess', 'Janggi', 'Korean Chess', 'Makruk',
      'Hanafuda', 'Koi-Koi', 'Go-Stop', 'Hwatu', 'Karuta', 'Uta-garuta',
      'Dou Dizhu', 'Big Two', 'Tien Len', 'Thirteen', 'Pusoy Dos',
      'President', 'Daifugo', 'Daihinmin', 'Teen Patti', 'Andar Bahar',
      'Rummy', 'Indian Rummy', 'Ganjifa', 'Pai Gow', 'Dominoes', 'Tien Gow',
      'Tichu', 'Oicho-Kabu', 'Kabufuda', 'Menko', 'Dobutsu Shogi', 'Chaturanga',
      'Carrom', 'Ludo', 'Pachisi', 'Snakes and Ladders', 'Mancala'
    ], 's')
  ],
  'Name a board game that uses a hexagonal grid or tiles': [
    ...T([
      'Catan', 'Settlers of Catan', 'Settlers', 'Terraforming Mars', 'Hive',
      'Twilight Imperium', 'Gloomhaven', 'Frosthaven', 'Jaws of the Lion',
      'Carcassonne? square', 'Azul? square', 'Hex', 'Chinese Checkers',
      'Abalone', 'Scythe', 'Eclipse', 'Terra Mystica', 'Gaia Project',
      'Castles of Burgundy', 'Spirit Island', 'Dune: Imperium? no', 'Mage Knight',
      'Heroscape', 'Memoir \'44', 'Command & Colors', 'BattleLore',
      'Taluva', 'Tsuro? square', 'Cascadia', 'Calico', 'Akropolis', 'Dorfromantik',
      'Brass? no', 'Barrage? no', 'Neuroshima Hex!', 'Catan: Cities & Knights',
      'Catan: Seafarers', 'Root? no', 'Tikal', 'Java', 'Mexica', 'Isla Dorada',
      'Suburbia', 'Castles of Mad King Ludwig', 'Takenoko', 'Hey, That\'s My Fish!',
      'Qwirkle? square', 'Khet? square', 'Through the Desert', 'Samurai', 'Tigris & Euphrates? square'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a famous board game invented before 1950': [
    ...T([
      'Chess', 'Checkers', 'Draughts', 'Backgammon', 'Go', 'Monopoly', 'Scrabble',
      'Clue', 'Cluedo', 'Candy Land', 'Chutes and Ladders', 'Snakes and Ladders',
      'Parcheesi', 'Ludo', 'Sorry!', 'Chinese Checkers', 'Mahjong', 'Dominoes',
      'Mancala', 'Nine Men\'s Morris', 'Senet', 'Royal Game of Ur', 'Hnefatafl',
      'Shogi', 'Xiangqi', 'Battleship', 'Stratego', 'Risk? 1957', 'The Game of Life',
      'Checkered Game of Life', 'Ouija', 'Rummikub? 1940s-50s', 'Pictionary? 1985',
      'Cribbage', 'Liar\'s Dice', 'Pachisi', 'Fox and Geese', 'Halma', 'Reversi',
      'Othello', 'Shut the Box', 'Carrom', 'Crokinole', 'Tiddlywinks', 'Pinochle',
      'Yacht', 'Monopoly (The Landlord\'s Game)', 'Anagrams', 'Lexicon', 'Careers? 1955'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a classic board game involving properties, money, or trading': [
    ...T([
      'Monopoly', 'The Game of Life', 'Life', 'Catan', 'Settlers of Catan',
      'Acquire', 'Pay Day', 'Payday', 'Careers', 'Stocks & Bonds', 'Pit',
      'Chinatown', 'Bohnanza', 'Power Grid', 'Brass: Birmingham', 'Brass: Lancashire',
      'Ticket to Ride', 'Lords of Vegas', 'Modern Art', 'For Sale', 'High Society',
      'Cashflow', 'Anti-Monopoly', 'Hotel', 'Hotel Tycoon', 'Hotels', 'Suburbia',
      'Machi Koro', 'Splendor', '7 Wonders', 'Puerto Rico', 'Concordia', 'Agricola',
      'Pan Am', 'Container', '18XX', '1830', 'Age of Steam', 'Raccoon Tycoon',
      'Stockpile', 'Sheriff of Nottingham', 'Jaipur', 'Istanbul', 'Century: Spice Road',
      'Food Chain Magnate', 'Le Havre', 'Estates', 'The Estates'
    ], 's')
  ],
  'Name a kind of shellfish or crustacean people eat': [
    ...T([
      'Shrimp', 'Prawn', 'Prawns', 'Lobster', 'Maine lobster', 'Spiny lobster',
      'Crab', 'King crab', 'Snow crab', 'Dungeness crab', 'Blue crab', 'Soft-shell crab',
      'Crawfish', 'Crayfish', 'Crawdad', 'Langoustine', 'Scampi', 'Clam', 'Clams',
      'Littleneck clam', 'Razor clam', 'Geoduck', 'Mussel', 'Mussels', 'Oyster', 'Oysters',
      'Scallop', 'Scallops', 'Bay scallop', 'Sea scallop', 'Conch', 'Abalone',
      'Periwinkle', 'Whelk', 'Cockle', 'Cockles', 'Sea urchin', 'Uni', 'Barnacle',
      'Gooseneck barnacle', 'Mantis shrimp', 'Krill', 'Snail', 'Escargot', 'Squid', 'Octopus'
    ], 's')
  ],
  'Name a sea creature that has a shell': [
    ...T([
      'Crab', 'Hermit crab', 'Horseshoe crab', 'Lobster', 'Clam', 'Giant clam',
      'Oyster', 'Mussel', 'Scallop', 'Conch', 'Nautilus', 'Chambered nautilus',
      'Sea turtle', 'Green sea turtle', 'Loggerhead turtle', 'Hawksbill turtle',
      'Leatherback? soft', 'Sea snail', 'Abalone', 'Whelk', 'Periwinkle', 'Cowrie',
      'Cone snail', 'Limpet', 'Chiton', 'Barnacle', 'Acorn barnacle', 'Sea urchin',
      'Sand dollar', 'Shrimp', 'Prawn', 'Krill', 'Crayfish', 'Cockle', 'Geoduck',
      'Razor clam', 'Trilobite', 'Ammonite', 'Brachiopod', 'Foraminifera', 'Cuttlefish (internal shell)'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a moon of Jupiter or Saturn': [
    ...T([
      'Io', 'Europa', 'Ganymede', 'Callisto', 'Amalthea', 'Himalia', 'Elara',
      'Pasiphae', 'Metis', 'Adrastea', 'Thebe', 'Carme', 'Ananke', 'Leda',
      'Sinope', 'Lysithea', 'Themisto', 'Titan', 'Enceladus', 'Mimas', 'Tethys',
      'Dione', 'Rhea', 'Iapetus', 'Hyperion', 'Phoebe', 'Janus', 'Epimetheus',
      'Helene', 'Telesto', 'Calypso', 'Atlas', 'Prometheus', 'Pandora', 'Pan',
      'Daphnis', 'Methone', 'Pallene', 'Polydeuces', 'Anthe', 'Aegaeon', 'Ymir', 'Siarnaq'
    ], 's')
  ],
  'Name a bone in the human arm or hand': [
    ...T([
      'Humerus', 'Radius', 'Ulna', 'Carpals', 'Carpal', 'Metacarpals', 'Metacarpal',
      'Phalanges', 'Phalanx', 'Proximal phalanges', 'Middle phalanges', 'Distal phalanges',
      'Scaphoid', 'Lunate', 'Triquetrum', 'Pisiform', 'Trapezium', 'Trapezoid',
      'Capitate', 'Hamate', 'Clavicle', 'Collarbone', 'Scapula', 'Shoulder blade',
      'Sesamoid', 'Thumb bone', 'Wrist bone', 'Finger bone', 'Funny bone? humerus'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a bone in the human skull or face': [
    ...T([
      'Cranium', 'Mandible', 'Jawbone', 'Lower jaw', 'Maxilla', 'Upper jaw',
      'Frontal bone', 'Parietal bone', 'Temporal bone', 'Occipital bone',
      'Sphenoid', 'Sphenoid bone', 'Ethmoid', 'Ethmoid bone', 'Nasal bone',
      'Zygomatic bone', 'Cheekbone', 'Malar bone', 'Lacrimal bone', 'Palatine bone',
      'Vomer', 'Inferior nasal concha', 'Hyoid? neck', 'Malleus', 'Incus', 'Stapes',
      'Hammer', 'Anvil', 'Stirrup', 'Ear ossicles', 'Brow ridge'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name an organelle inside a eukaryotic cell': [
    ...T([
      'Nucleus', 'Nucleolus', 'Mitochondria', 'Mitochondrion', 'Ribosome',
      'Endoplasmic reticulum', 'Rough ER', 'Smooth ER', 'Golgi apparatus',
      'Golgi body', 'Lysosome', 'Peroxisome', 'Vacuole', 'Central vacuole',
      'Chloroplast', 'Plastid', 'Chromoplast', 'Leucoplast', 'Amyloplast',
      'Centrosome', 'Centriole', 'Cytoskeleton', 'Microtubule', 'Microfilament',
      'Intermediate filament', 'Cell membrane', 'Plasma membrane', 'Nuclear membrane',
      'Nuclear envelope', 'Cytoplasm', 'Cytosol', 'Cilia', 'Flagellum', 'Flagella',
      'Vesicle', 'Proteasome', 'Melanosome', 'Glyoxysome', 'Hydrogenosome',
      'Spliceosome', 'Secretory vesicle', 'Endosome', 'Cell wall', 'Plasmodesmata'
    ], 's')
  ],
  'Name an essential vitamin for the human body': [
    ...T([
      'Vitamin A', 'Retinol', 'Beta-carotene', 'Vitamin B1', 'Thiamine',
      'Vitamin B2', 'Riboflavin', 'Vitamin B3', 'Niacin', 'Vitamin B5',
      'Pantothenic acid', 'Vitamin B6', 'Pyridoxine', 'Vitamin B7', 'Biotin',
      'Vitamin B9', 'Folate', 'Folic acid', 'Vitamin B12', 'Cobalamin',
      'Vitamin C', 'Ascorbic acid', 'Vitamin D', 'Vitamin D2', 'Vitamin D3',
      'Calciferol', 'Vitamin E', 'Tocopherol', 'Vitamin K', 'Vitamin K1', 'Vitamin K2',
      'Phylloquinone', 'Menaquinone', 'Choline', 'B vitamins', 'Vitamin B'
    ], 's')
  ],
  'Name an instrument in a marching band': [
    ...T([
      'Trumpet', 'Cornet', 'Mellophone', 'French horn', 'Trombone', 'Baritone',
      'Euphonium', 'Tuba', 'Sousaphone', 'Flute', 'Piccolo', 'Clarinet',
      'Bass clarinet', 'Alto saxophone', 'Tenor saxophone', 'Baritone saxophone',
      'Saxophone', 'Snare drum', 'Bass drum', 'Tenor drums', 'Quads', 'Quints',
      'Cymbals', 'Crash cymbals', 'Marimba', 'Xylophone', 'Vibraphone',
      'Glockenspiel', 'Bells', 'Bell lyre', 'Chimes', 'Timpani', 'Gong',
      'Tambourine', 'Triangle', 'Cowbell', 'Flugelhorn', 'Oboe', 'Bassoon', 'Drum major mace'
    ], 's')
  ],
  'Name a musical instrument in a brass band': [
    ...T([
      'Trumpet', 'Cornet', 'Soprano cornet', 'Flugelhorn', 'Tenor horn',
      'Alto horn', 'French horn', 'Mellophone', 'Baritone horn', 'Baritone',
      'Euphonium', 'Trombone', 'Tenor trombone', 'Bass trombone', 'Alto trombone',
      'Tuba', 'BBb bass', 'Eb bass', 'Sousaphone', 'Helicon', 'Ophicleide',
      'Serpent', 'Cimbasso', 'Wagner tuba', 'Sackbut', 'Bugle', 'Snare drum',
      'Bass drum', 'Tenor drum', 'Cymbals', 'Timpani', 'Glockenspiel', 'Xylophone', 'Tubular bells'
    ], 's')
  ],
  'Name an instrument in an orchestra string section': [
    ...T([
      'Violin', 'First violin', 'Second violin', 'Viola', 'Cello', 'Violoncello',
      'Double bass', 'Contrabass', 'Upright bass', 'Bass', 'Harp', 'Concert harp',
      'Viola da gamba', 'Octobass', 'Harpsichord? keyboard'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a musical instrument typically played in a rock band': [
    ...T([
      'Electric guitar', 'Guitar', 'Acoustic guitar', 'Bass guitar', 'Bass',
      'Drums', 'Drum kit', 'Drum set', 'Snare drum', 'Bass drum', 'Cymbals',
      'Keyboard', 'Synthesizer', 'Synth', 'Piano', 'Electric piano', 'Organ',
      'Hammond organ', 'Keytar', 'Tambourine', 'Cowbell', 'Harmonica',
      'Saxophone', 'Trumpet', 'Trombone', 'Violin', 'Cello', 'Bongo', 'Congas',
      'Vocals? no', 'Turntable', 'Sampler', 'Drum machine', 'Mandolin', 'Banjo', 'Pedal steel guitar'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name an activity done almost exclusively in the winter': [
    ...T([
      'Skiing', 'Downhill skiing', 'Cross-country skiing', 'Snowboarding', 'Sledding',
      'Tobogganing', 'Tubing', 'Snow tubing', 'Ice skating', 'Figure skating',
      'Ice fishing', 'Snowshoeing', 'Ice climbing', 'Snowmobiling', 'Building a snowman',
      'Snowball fight', 'Making snow angels', 'Shoveling snow', 'Snowblowing',
      'Ice hockey', 'Pond hockey', 'Curling', 'Bobsledding', 'Luge', 'Skeleton',
      'Biathlon', 'Ski jumping', 'Polar plunge', 'Dog sledding', 'Mushing',
      'Sleigh riding', 'Ski touring', 'Heli-skiing', 'Ice boating', 'Ice sailing',
      'Speed skating', 'Snow sculpting', 'Igloo building', 'Ice carving', 'Salting driveways'
    ], 's')
  ],
  'Name a Winter Olympic sport': [
    ...T([
      'Alpine skiing', 'Biathlon', 'Bobsled', 'Bobsleigh', 'Cross-country skiing',
      'Curling', 'Figure skating', 'Freestyle skiing', 'Ice hockey', 'Hockey',
      'Luge', 'Nordic combined', 'Short track speed skating', 'Skeleton',
      'Ski jumping', 'Ski mountaineering', 'Snowboarding', 'Speed skating',
      'Moguls', 'Aerials', 'Halfpipe', 'Slopestyle', 'Big air', 'Downhill',
      'Slalom', 'Giant slalom', 'Super-G', 'Ice dance', 'Pairs figure skating',
      'Ski cross', 'Snowboard cross', 'Parallel giant slalom', 'Skiing', 'Skating'
    ], 's')
  ],
  'Name a winter sport involving skis or a snowboard': [
    ...T([
      'Alpine skiing', 'Downhill skiing', 'Slalom', 'Giant slalom', 'Super-G',
      'Alpine combined', 'Cross-country skiing', 'Nordic skiing', 'Ski jumping',
      'Ski flying', 'Nordic combined', 'Biathlon', 'Freestyle skiing', 'Moguls',
      'Aerials', 'Ski cross', 'Ski halfpipe', 'Ski slopestyle', 'Ski big air',
      'Telemark skiing', 'Backcountry skiing', 'Ski mountaineering', 'Skimo',
      'Heli-skiing', 'Speed skiing', 'Skijoring', 'Ski ballet', 'Snowboarding',
      'Halfpipe', 'Slopestyle', 'Big air', 'Snowboard cross', 'Boardercross',
      'Parallel giant slalom', 'Freeride snowboarding', 'Splitboarding', 'Monoskiing'
    ], 's')
  ],
  'Name a sport or game played on ice': [
    ...T([
      'Ice hockey', 'Hockey', 'Pond hockey', 'Bandy', 'Broomball', 'Ringette',
      'Curling', 'Ice stock sport', 'Bavarian curling', 'Figure skating', 'Ice dancing',
      'Synchronized skating', 'Speed skating', 'Short track speed skating',
      'Ice cross downhill', 'Crashed Ice', 'Sledge hockey', 'Para ice hockey',
      'Ice yachting', 'Ice sailing', 'Ice golf', 'Ice polo', 'Ice cricket',
      'Ice speedway', 'Ice racing', 'Kicksledding', 'Snow snake? snow'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a sport played in water': [
    ...T([
      'Swimming', 'Artistic swimming', 'Synchronized swimming', 'Water polo',
      'Diving', 'High diving', 'Cliff diving', 'Open water swimming', 'Surfing',
      'Bodyboarding', 'Windsurfing', 'Kitesurfing', 'Wakeboarding', 'Waterskiing',
      'Rowing', 'Crew', 'Kayaking', 'Canoeing', 'Stand-up paddleboarding', 'SUP',
      'Sailing', 'Yachting', 'Freediving', 'Scuba diving', 'Snorkeling',
      'Underwater hockey', 'Octopush', 'Underwater rugby', 'Dragon boat racing',
      'Whitewater rafting', 'Rafting', 'Jet skiing', 'Triathlon (swim leg)', 'Aquathlon',
      'Water basketball', 'Water volleyball', 'Skimboarding'
    ], 's')
  ],
  'Name a team sport played with a net or goal': [
    ...T([
      'Soccer', 'Football', 'Basketball', 'Ice hockey', 'Field hockey', 'Roller hockey',
      'Lacrosse', 'Box lacrosse', 'Water polo', 'Handball', 'Team handball',
      'Volleyball', 'Beach volleyball', 'Tennis', 'Doubles tennis', 'Badminton',
      'Table tennis', 'Pickleball', 'Padel', 'Sepak takraw', 'Netball', 'Korfball',
      'Polo', 'Water basketball', 'Bandy', 'Floorball', 'Hurling', 'Camogie',
      'Gaelic football', 'Australian rules football', 'Rugby', 'Ultimate frisbee? no net/goal',
      'Futsal', 'Beach soccer', 'Quidditch', 'Quadball', 'Ringette', 'Canoe polo', 'Cycle ball'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a team sport played indoors on a hardwood court': [
    ...T([
      'Basketball', '3x3 basketball', 'Wheelchair basketball', 'Volleyball',
      'Netball', 'Handball', 'Team handball', 'Futsal', 'Indoor soccer',
      'Korfball', 'Racquetball', 'Squash', 'Badminton', 'Pickleball',
      'Floorball', 'Sepak takraw', 'Dodgeball', 'Wallyball', 'Roller derby? concrete/wood'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a position on a soccer (football) pitch': [
    ...T([
      'Goalkeeper', 'Goalie', 'Keeper', 'Center back', 'Centre back', 'CB',
      'Fullback', 'Full-back', 'Left back', 'LB', 'Right back', 'RB',
      'Wingback', 'Wing-back', 'Left wingback', 'Right wingback', 'Sweeper', 'Libero',
      'Defender', 'Defensive midfielder', 'CDM', 'Holding midfielder',
      'Central midfielder', 'CM', 'Box-to-box midfielder', 'Attacking midfielder',
      'CAM', 'Playmaker', 'Number 10', 'Left midfielder', 'Right midfielder',
      'Midfielder', 'Winger', 'Left winger', 'LW', 'Right winger', 'RW',
      'Striker', 'Center forward', 'Centre forward', 'CF', 'Forward', 'Second striker',
      'Shadow striker', 'False 9', 'Target man', 'Poacher', 'Inverted winger', 'Stopper'
    ], 's')
  ],
  'Name a position in American football (offense, defense, or special teams)': [
    ...T([
      'Quarterback', 'QB', 'Running back', 'RB', 'Halfback', 'HB', 'Fullback', 'FB',
      'Wide receiver', 'WR', 'Tight end', 'TE', 'Slot receiver', 'Offensive tackle', 'OT',
      'Left tackle', 'Right tackle', 'Offensive guard', 'Guard', 'OG', 'Center', 'C',
      'Offensive lineman', 'OL', 'Defensive end', 'DE', 'Defensive tackle', 'DT',
      'Nose tackle', 'NT', 'Defensive lineman', 'DL', 'Edge rusher', 'EDGE',
      'Linebacker', 'LB', 'Middle linebacker', 'MLB', 'Inside linebacker', 'ILB',
      'Outside linebacker', 'OLB', 'Cornerback', 'CB', 'Nickelback', 'Dimeback',
      'Safety', 'Free safety', 'FS', 'Strong safety', 'SS', 'Defensive back', 'DB',
      'Kicker', 'Placekicker', 'Punter', 'Long snapper', 'Kick returner', 'Punt returner', 'Gunner', 'Holder'
    ], 's')
  ],
  'Name a position on an ice hockey rink': [
    ...T([
      'Center', 'Centre', 'Left wing', 'Left winger', 'Right wing', 'Right winger',
      'Forward', 'Winger', 'Defenseman', 'Defenceman', 'Left defenseman',
      'Right defenseman', 'Goalie', 'Goaltender', 'Goalkeeper', 'Netminder',
      'Enforcer? role', 'Two-way forward', 'Power forward', 'Sniper? role', 'Grinder? role'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name an equipment item used in golf': [
    ...T([
      'Golf club', 'Driver', 'Wood', 'Fairway wood', 'Hybrid', 'Iron', 'Wedge',
      'Pitching wedge', 'Sand wedge', 'Lob wedge', 'Gap wedge', 'Putter',
      'Golf ball', 'Ball', 'Tee', 'Golf tee', 'Golf bag', 'Golf cart', 'Push cart',
      'Golf glove', 'Glove', 'Golf shoes', 'Cleats', 'Ball marker', 'Divot tool',
      'Divot repair tool', 'Rangefinder', 'Yardage book', 'Scorecard', 'Pencil',
      'Towel', 'Golf towel', 'Umbrella', 'Headcover', 'Iron cover', 'Brush',
      'Club brush', 'Alignment stick', 'Swing weight', 'Ball retriever', 'Flagstick', 'Pin'
    ], 's')
  ],
  'Name a piece of protective gear worn in sports': [
    ...T([
      'Helmet', 'Batting helmet', 'Football helmet', 'Bike helmet', 'Mouthguard',
      'Gumshield', 'Shin guards', 'Shinpads', 'Shoulder pads', 'Elbow pads',
      'Knee pads', 'Wrist guards', 'Athletic cup', 'Jockstrap', 'Groin protector',
      'Chest protector', 'Catcher\'s mask', 'Facemask', 'Face shield', 'Visor',
      'Goggles', 'Ear guards', 'Headgear', 'Scrum cap', 'Gloves', 'Batting gloves',
      'Goalie gloves', 'Boxing gloves', 'Neck roll', 'Rib protector', 'Hip pads',
      'Thigh pads', 'Tailbone pad', 'Cleats? footwear', 'Ankle brace', 'Knee brace',
      'Hand wraps', 'Padded shorts', 'Jock', 'Mask', 'Breezers', 'Goalie pads', 'Blocker'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name an actor who has played Batman or Spider-Man in live action': [
    ...T([
      'Adam West', 'Michael Keaton', 'Val Kilmer', 'George Clooney', 'Christian Bale',
      'Ben Affleck', 'Robert Pattinson', 'Lewis Wilson', 'Robert Lowery',
      'David Mazouz', 'Iain Glen', 'Warren Christie', 'Kevin Conroy',
      'Tobey Maguire', 'Andrew Garfield', 'Tom Holland', 'Nicholas Hammond',
      'Shinji Todo', 'Danny Seagren', 'West', 'Keaton', 'Kilmer', 'Clooney',
      'Bale', 'Affleck', 'Pattinson', 'Maguire', 'Garfield', 'Holland'
    ], 's')
  ],
  'Name a US national park west of the Mississippi River': [
    ...T([
      'Yellowstone', 'Yosemite', 'Grand Canyon', 'Zion', 'Bryce Canyon', 'Arches',
      'Canyonlands', 'Capitol Reef', 'Glacier', 'Grand Teton', 'Rocky Mountain',
      'Olympic', 'Mount Rainier', 'North Cascades', 'Crater Lake', 'Redwood',
      'Sequoia', 'Kings Canyon', 'Joshua Tree', 'Death Valley', 'Pinnacles',
      'Channel Islands', 'Lassen Volcanic', 'Saguaro', 'Petrified Forest',
      'Mesa Verde', 'Black Canyon of the Gunnison', 'Great Sand Dunes',
      'Badlands', 'Wind Cave', 'Theodore Roosevelt', 'Voyageurs', 'Hot Springs',
      'Big Bend', 'Guadalupe Mountains', 'Carlsbad Caverns', 'White Sands',
      'Great Basin', 'Denali', 'Kenai Fjords', 'Glacier Bay', 'Katmai',
      'Wrangell-St. Elias', 'Lake Clark', 'Gates of the Arctic', 'Kobuk Valley',
      'Hawaii Volcanoes', 'Haleakala', 'Haleakalā', 'National Park of American Samoa'
    ], 's')
  ],
  'Name a national park in the United States east of the Mississippi': [
    ...T([
      'Great Smoky Mountains', 'Acadia', 'Shenandoah', 'Everglades', 'Biscayne',
      'Dry Tortugas', 'Mammoth Cave', 'Cuyahoga Valley', 'Indiana Dunes',
      'Isle Royale', 'New River Gorge', 'Congaree', 'Virgin Islands'
    ], 's')
  ],
  'Name a famous mountain peak in Europe': [
    ...T([
      'Mont Blanc', 'Matterhorn', 'Mount Elbrus', 'Elbrus', 'Mount Olympus',
      'Mount Etna', 'Etna', 'Mount Vesuvius', 'Vesuvius', 'Eiger', 'Jungfrau',
      'Monch', 'Mönch', 'Monte Rosa', 'Dufourspitze', 'Gran Paradiso', 'Grossglockner',
      'Zugspitze', 'Ben Nevis', 'Snowdon', 'Yr Wyddfa', 'Scafell Pike', 'Carrauntoohil',
      'Galdhopiggen', 'Kebnekaise', 'Halti', 'Mount Teide? Africa/Canary Islands',
      'Mulhacen', 'Aneto', 'Picos de Europa', 'Gran Sasso', 'Corno Grande',
      'Marmolada', 'Tre Cime di Lavaredo', 'Mont Ventoux', 'Puy de Dôme',
      'Aiguille du Midi', 'Kazbek', 'Mount Kazbek', 'Dykh-Tau', 'Shkhara',
      'Rysy', 'Gerlachovsky Stit', 'Musala', 'Vihren', 'Moldoveanu', 'Triglav',
      'Stromboli', 'Mount Parnassus', 'Mount Athos', 'Hvannadalshnukur', 'Snaefellsjokull',
      'Dom', 'Weisshorn', 'Lyskamm', 'Finsteraarhorn', 'Ortler', 'Piz Bernina'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a famous museum in Europe': [
    ...T([
      'Louvre', 'The Louvre', 'Musée d\'Orsay', 'Musee d\'Orsay', 'British Museum',
      'Tate Modern', 'Tate Britain', 'National Gallery', 'Victoria and Albert Museum',
      'V&A', 'Natural History Museum', 'Science Museum', 'Prado', 'Museo del Prado',
      'Reina Sofia', 'Thyssen-Bornemisza', 'Uffizi', 'Uffizi Gallery',
      'Vatican Museums', 'Accademia', 'Galleria Borghese', 'Rijksmuseum',
      'Van Gogh Museum', 'Anne Frank House', 'Stedelijk Museum', 'Hermitage',
      'State Hermitage Museum', 'Pergamon Museum', 'Neues Museum', 'Altes Museum',
      'Gemaldegalerie', 'Alte Pinakothek', 'Deutsches Museum', 'Kunsthistorisches Museum',
      'Belvedere', 'Albertina', 'Centre Pompidou', 'Musée Rodin', 'Orangerie',
      'Picasso Museum', 'Guggenheim Bilbao', 'Dalí Theatre-Museum', 'Acropolis Museum',
      'National Archaeological Museum', 'Vasa Museum', 'Nobel Prize Museum',
      'Louisiana Museum of Modern Art', 'Munch Museum', 'Viking Ship Museum'
    ], 's')
  ],
  'Name a famous painting in the Louvre or MoMA': [
    ...T([
      'Mona Lisa', 'The Starry Night', 'Starry Night', 'Liberty Leading the People',
      'The Raft of the Medusa', 'Winged Victory? sculpture', 'Coronation of Napoleon',
      'The Wedding at Cana', 'The Lacemaker', 'The Astronomer', 'Death of the Virgin',
      'Oath of the Horatii', 'The Sabine Women', 'Grande Odalisque',
      'Turkish Bath', 'Bathsheba at Her Bath', 'Cheats? The Cheat with the Ace of Diamonds',
      'Les Demoiselles d\'Avignon', 'The Persistence of Memory', 'Campbell\'s Soup Cans',
      'The Dance', 'Dance', 'Water Lilies', 'Les Nymphéas', 'Christina\'s World',
      'The Sleeping Gypsy', 'The Dream', 'Broadway Boogie Woogie', 'Gold Marilyn Monroe',
      'One: Number 31, 1950', 'Three Musicians', 'Girl Before a Mirror',
      'The Scream? Oslo', 'I and the Village', 'Self-Portrait with Cropped Hair',
      'The Two Fridas? Mexico', 'House by the Railroad', 'Gas', 'Portrait of Joseph Roulin',
      'The Olive Trees', 'Echo of a Scream', 'Drowning Girl', 'Flag', 'Target with Four Faces',
      'Composition II in Red, Blue, and Yellow'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a famous canyon, gorge, or cliff': [
    ...T([
      'Grand Canyon', 'Antelope Canyon', 'Bryce Canyon', 'Zion Canyon', 'Black Canyon of the Gunnison',
      'Palo Duro Canyon', 'Kings Canyon', 'Waimea Canyon', 'Glen Canyon', 'Red Rock Canyon',
      'Horseshoe Bend', 'Copper Canyon', 'Colca Canyon', 'Cotahuasi Canyon', 'Fish River Canyon',
      'Blyde River Canyon', 'Todgha Gorge', 'Dades Gorge', 'Verdon Gorge', 'Samaria Gorge',
      'Vikos Gorge', 'Tara River Canyon', 'Iron Gates', 'Tiger Leaping Gorge', 'Three Gorges',
      'Kali Gandaki Gorge', 'Yarlung Tsangpo Grand Canyon', 'Capertee Valley', 'Cheddar Gorge',
      'White Cliffs of Dover', 'Cliffs of Moher', 'Preikestolen', 'Pulpit Rock', 'Kjerag',
      'Trolltunga', 'El Capitan', 'Half Dome', 'Beachy Head', 'Slieve League', 'Cabo Girao'
    ], 's')
  ],
  'Name a famous volcano in Europe or Asia': [
    ...T([
      'Mount Vesuvius', 'Vesuvius', 'Mount Etna', 'Etna', 'Stromboli', 'Vulcano', 'Santorini',
      'Thera', 'Eyjafjallajökull', 'Eyjafjallajokull', 'Hekla', 'Katla', 'Krafla', 'Laki',
      'Surtsey', 'Askja', 'Grimsvotn', 'Fagradalsfjall', 'Mount Fuji', 'Fuji',
      'Mount Aso', 'Sakurajima', 'Mount Unzen', 'Mount Ontake', 'Mount Usu', 'Krakatoa',
      'Krakatau', 'Mount Tambora', 'Mount Merapi', 'Mount Bromo', 'Mount Agung', 'Rinjani',
      'Sinabung', 'Mount Pinatubo', 'Mayon', 'Mayon Volcano', 'Taal Volcano', 'Taal',
      'Mount Apo', 'Mount Baekdu', 'Paektu Mountain', 'Hallasan', 'Mount Damavand',
      'Mount Ararat', 'Mount Elbrus', 'Klyuchevskaya Sopka', 'Beerenberg', 'Teide? Atlantic/Africa'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a strait or channel between two countries': [
    ...T([
      'English Channel', 'Strait of Dover', 'Strait of Gibraltar', 'Bering Strait',
      'Strait of Malacca', 'Strait of Hormuz', 'Bosporus', 'Dardanelles', 'Strait of Magellan',
      'Beagle Channel', 'Torres Strait', 'Palk Strait', 'Korea Strait', 'Taiwan Strait',
      'Formosa Strait', 'Luzon Strait', 'Davis Strait', 'Denmark Strait', 'Nares Strait',
      'Strait of Juan de Fuca', 'Strait of Georgia', 'Florida Straits', 'Yucatan Channel',
      'Windward Passage', 'Mona Passage', 'Bab-el-Mandeb', 'Bab el-Mandeb',
      'Strait of Sicily', 'Strait of Otranto', 'Strait of Bonifacio', 'Oresund', 'Øresund',
      'Kattegat', 'Skagerrak', 'North Channel', 'St. George\'s Channel', 'Irish Sea? sea',
      'Singapore Strait', 'Sunda Strait? single country', 'La Perouse Strait', 'Kerch Strait',
      'Tsushima Strait', 'Formosa'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name an island in the Mediterranean Sea': [
    ...T([
      'Sicily', 'Sardinia', 'Corsica', 'Crete', 'Cyprus', 'Malta', 'Gozo', 'Comino',
      'Mallorca', 'Majorca', 'Menorca', 'Minorca', 'Ibiza', 'Formentera', 'Rhodes',
      'Corfu', 'Santorini', 'Mykonos', 'Naxos', 'Paros', 'Lesbos', 'Lesvos', 'Chios',
      'Samos', 'Kos', 'Zakynthos', 'Kefalonia', 'Ithaca', 'Lefkada', 'Skiathos', 'Skopelos',
      'Milos', 'Ios', 'Aegina', 'Hydra', 'Capri', 'Ischia', 'Elba', 'Stromboli', 'Lipari',
      'Vulcano', 'Pantelleria', 'Lampedusa', 'Hvar', 'Korcula', 'Brač', 'Brac', 'Krk', 'Cres',
      'Djerba', 'Tabarca'
    ], 's')
  ],
  'Name a famous NBA player who played for the Chicago Bulls': [
    ...T([
      'Michael Jordan', 'Scottie Pippen', 'Dennis Rodman', 'Derrick Rose', 'Jimmy Butler',
      'Joakim Noah', 'Luol Deng', 'Pau Gasol', 'Zach LaVine', 'DeMar DeRozan', 'Lonzo Ball',
      'Alex Caruso', 'Coby White', 'Josh Giddey', 'Nikola Vucevic', 'Lauri Markkanen',
      'Toni Kukoc', 'Toni Kukoč', 'Horace Grant', 'B.J. Armstrong', 'Steve Kerr',
      'Ron Harper', 'Luc Longley', 'John Paxson', 'Bill Cartwright', 'Artis Gilmore',
      'Jerry Sloan', 'Bob Love', 'Chet Walker', 'Norm Van Lier', 'Reggie Theus',
      'Orlando Woolridge', 'Charles Oakley', 'Ben Gordon', 'Kirk Hinrich', 'Ben Wallace',
      'Carlos Boozer', 'Kyle Korver', 'Taj Gibson', 'Nate Robinson', 'Rajon Rondo',
      'Dwyane Wade', 'Carmelo Anthony', 'George Gervin', 'Robert Parish', 'Jalen Rose',
      'Tyson Chandler', 'Eddy Curry', 'Elton Brand', 'Ron Artest', 'Metta World Peace', 'Jamal Crawford'
    ], 's')
  ],
  'Name a way a batter can get out in baseball': [
    ...T([
      'Strikeout', 'Strike out', 'Swinging strikeout', 'Looking strikeout', 'Called third strike',
      'Groundout', 'Ground out', 'Flyout', 'Fly out', 'Popout', 'Pop out', 'Lineout', 'Line out',
      'Foul out', 'Foul tip strikeout', 'Force out', 'Forceout', 'Tag out', 'Tagged out',
      'Double play', 'Triple play', 'Fielder\'s choice', 'Sacrifice fly', 'Sac fly',
      'Sacrifice bunt', 'Sac bunt', 'Infield fly', 'Infield fly rule', 'Out of the baseline',
      'Running out of the baseline', 'Batter interference', 'Interference', 'Hit by batted ball',
      'Batting out of order', 'Dropped third strike (thrown out)', 'Bunted foul with two strikes',
      'Thrown out on the basepaths', 'Out at first', 'Out at home', 'Catch', 'Caught out'
    ], 's')
  ],
  'Name a combat sport or martial art featured in the Olympics': [
    ...T([
      'Boxing', 'Wrestling', 'Freestyle wrestling', 'Greco-Roman wrestling',
      'Judo', 'Taekwondo', 'Fencing', 'Foil', 'Epee', 'Épée', 'Sabre', 'Saber',
      'Karate', 'Kata', 'Kumite', 'Pankration (ancient)', 'Tug of war? not combat'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name an Olympic summer sport involving a boat or watercraft': [
    ...T([
      'Rowing', 'Single sculls', 'Double sculls', 'Quadruple sculls', 'Coxless pair',
      'Coxless four', 'Eight', 'Canoeing', 'Canoe sprint', 'Canoe slalom',
      'Kayaking', 'Kayak', 'Kayak cross', 'Canoe', 'Sailing', 'Yachting',
      'Windsurfing', 'iQFoil', 'Kitesurfing', 'Formula Kite', '470', '49er', 'Laser', 'ILCA', 'Nacra 17'
    ], 's')
  ],
  'Name an Olympic swimming stroke or event': [
    ...T([
      'Freestyle', 'Backstroke', 'Breaststroke', 'Butterfly', 'Individual medley', 'IM',
      'Medley relay', 'Freestyle relay', '50m freestyle', '100m freestyle', '200m freestyle',
      '400m freestyle', '800m freestyle', '1500m freestyle', '100m backstroke',
      '200m backstroke', '100m breaststroke', '200m breaststroke', '100m butterfly',
      '200m butterfly', '200m individual medley', '400m individual medley',
      '4x100m freestyle relay', '4x200m freestyle relay', '4x100m medley relay',
      'Mixed 4x100m medley relay', '10km open water', 'Open water swimming', 'Marathon swimming'
    ], 's')
  ],
  'Name a famous sports documentary or docuseries': [
    ...T([
      'The Last Dance', 'Hoop Dreams', 'O.J.: Made in America', 'Free Solo',
      'Icarus', 'Senna', 'Formula 1: Drive to Survive', 'Drive to Survive',
      'Welcome to Wrexham', 'Sunderland \'Til I Die', 'Cheer', 'Last Chance U',
      'Quarterback', 'Receiver', 'Hard Knocks', 'All or Nothing', 'Break Point',
      'Full Swing', 'Tour de France: Unchained', 'Sprint', 'Six Nations: Full Contact',
      'When We Were Kings', 'The Two Escobars', 'Once Brothers', 'Catching Hell',
      'Four Days in October', '30 for 30', 'Murderball', 'Pumping Iron',
      'Riding Giants', 'Dogtown and Z-Boys', 'Touching the Void', 'The Dawn Wall',
      '14 Peaks', 'My Octopus Teacher? no', 'Gleason', 'Beckham', 'The Redeem Team',
      'Untold', 'King of Kong', 'Fittest on Earth', 'A Sunday in Hell', 'Fire in Babylon',
      'Olympia', 'Tokyo Olympiad', 'The Battered Bastards of Baseball', 'Undefeated'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a shape in geometry that has more than 4 sides': [
    ...T([
      'Pentagon', 'Hexagon', 'Heptagon', 'Septagon', 'Octagon', 'Nonagon', 'Enneagon',
      'Decagon', 'Hendecagon', 'Undecagon', 'Dodecagon', 'Tridecagon', 'Tetradecagon',
      'Pentadecagon', 'Hexadecagon', 'Heptadecagon', 'Octadecagon', 'Enneadecagon',
      'Icosagon', 'Triacontagon', 'Tetracontagon', 'Pentacontagon', 'Hexacontagon',
      'Hectogon', 'Chiliagon', 'Myriagon', 'Megagon', 'Apeirogon', 'Polygon',
      'Star polygon', 'Pentagram', 'Hexagram', 'Octagram', 'Cube', 'Tetrahedron? 4 faces',
      'Pentahedron', 'Hexahedron', 'Octahedron', 'Dodecahedron', 'Icosahedron',
      'Prism', 'Pentagonal prism', 'Hexagonal prism', 'Pyramid', 'Pentagonal pyramid',
      'Cylinder? 2 flat circles', 'Cuboid'
    ].filter(x => !x.includes('?')), 's')
  ]
};

