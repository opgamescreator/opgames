import { CompactAnswerTuple } from './krillionTypes';

type TierCode = CompactAnswerTuple[1];
const T = (list: string[], code: TierCode): CompactAnswerTuple[] =>
  list.map(w => [w, code]);

// Reusable high-coverage canonical knowledge banks
export const ALL_50_US_STATES: CompactAnswerTuple[] = [
  ...T(['California', 'Texas', 'Florida', 'New York'], 'p'),
  ...T(['Illinois', 'Pennsylvania', 'Ohio', 'Georgia', 'North Carolina', 'Michigan'], 't'),
  ...T([
    'New Jersey', 'Virginia', 'Washington', 'Arizona', 'Massachusetts', 'Tennessee',
    'Indiana', 'Missouri', 'Maryland', 'Wisconsin', 'Colorado', 'Minnesota',
    'South Carolina', 'Alabama', 'Louisiana', 'Kentucky', 'Oregon', 'Oklahoma',
    'Connecticut', 'Utah', 'Iowa', 'Nevada', 'Arkansas', 'Mississippi', 'Kansas'
  ], 's'),
  ...T([
    'New Mexico', 'Nebraska', 'Idaho', 'West Virginia', 'Hawaii', 'New Hampshire',
    'Maine', 'Montana', 'Rhode Island', 'Delaware', 'South Dakota', 'North Dakota',
    'Alaska', 'Vermont', 'Wyoming'
  ], 'r')
];

export const ALL_NBA_TEAMS: CompactAnswerTuple[] = [
  ...T(['Los Angeles Lakers', 'Boston Celtics', 'Golden State Warriors', 'Chicago Bulls', 'Miami Heat', 'New York Knicks'], 'p'),
  ...T(['Dallas Mavericks', 'Denver Nuggets', 'Milwaukee Bucks', 'Philadelphia 76ers', 'Phoenix Suns', 'San Antonio Spurs'], 't'),
  ...T([
    'Brooklyn Nets', 'Cleveland Cavaliers', 'Houston Rockets', 'Indiana Pacers', 'Los Angeles Clippers',
    'Memphis Grizzlies', 'Minnesota Timberwolves', 'Oklahoma City Thunder', 'Orlando Magic', 'Toronto Raptors'
  ], 's'),
  ...T([
    'Atlanta Hawks', 'Charlotte Hornets', 'Detroit Pistons', 'New Orleans Pelicans',
    'Portland Trail Blazers', 'Sacramento Kings', 'Utah Jazz', 'Washington Wizards',
    'Lakers', 'Celtics', 'Warriors', 'Bulls', 'Heat', 'Knicks', 'Mavericks', 'Nuggets', 'Bucks', 'Sixers', '76ers',
    'Suns', 'Spurs', 'Nets', 'Cavaliers', 'Cavs', 'Rockets', 'Pacers', 'Clippers', 'Grizzlies', 'Timberwolves',
    'Thunder', 'Magic', 'Raptors', 'Hawks', 'Hornets', 'Pistons', 'Pelicans', 'Blazers', 'Trail Blazers', 'Kings', 'Jazz', 'Wizards'
  ], 'r'),
  ...T(['Seattle SuperSonics', 'Vancouver Grizzlies', 'New Jersey Nets', 'Charlotte Bobcats'], 'd')
];

export const ALL_NFL_TEAMS: CompactAnswerTuple[] = [
  ...T(['Kansas City Chiefs', 'Dallas Cowboys', 'Philadelphia Eagles', 'San Francisco 49ers', 'Green Bay Packers', 'New England Patriots'], 'p'),
  ...T(['Buffalo Bills', 'Baltimore Ravens', 'Detroit Lions', 'Pittsburgh Steelers', 'Chicago Bears', 'New York Giants'], 't'),
  ...T([
    'Cincinnati Bengals', 'Miami Dolphins', 'Minnesota Vikings', 'New Orleans Saints', 'Seattle Seahawks',
    'Denver Broncos', 'Las Vegas Raiders', 'Los Angeles Rams', 'Los Angeles Chargers', 'Tampa Bay Buccaneers'
  ], 's'),
  ...T([
    'Arizona Cardinals', 'Atlanta Falcons', 'Carolina Panthers', 'Cleveland Browns', 'Houston Texans',
    'Indianapolis Colts', 'Jacksonville Jaguars', 'New York Jets', 'Tennessee Titans', 'Washington Commanders',
    'Chiefs', 'Cowboys', 'Eagles', '49ers', 'Niners', 'Packers', 'Patriots', 'Pats', 'Bills', 'Ravens', 'Lions',
    'Steelers', 'Bears', 'Giants', 'Bengals', 'Dolphins', 'Vikings', 'Saints', 'Seahawks', 'Broncos', 'Raiders',
    'Rams', 'Chargers', 'Buccaneers', 'Bucs', 'Cardinals', 'Falcons', 'Panthers', 'Browns', 'Texans', 'Colts',
    'Jaguars', 'Jags', 'Jets', 'Titans', 'Commanders'
  ], 'r'),
  ...T(['Oakland Raiders', 'San Diego Chargers', 'St. Louis Rams', 'Houston Oilers', 'Washington Redskins'], 'd')
];

export const ALL_MLB_TEAMS: CompactAnswerTuple[] = [
  ...T(['New York Yankees', 'Los Angeles Dodgers', 'Boston Red Sox', 'Chicago Cubs', 'Houston Astros'], 'p'),
  ...T(['Atlanta Braves', 'New York Mets', 'Philadelphia Phillies', 'San Francisco Giants', 'St. Louis Cardinals'], 't'),
  ...T([
    'Baltimore Orioles', 'Chicago White Sox', 'Cincinnati Reds', 'Cleveland Guardians', 'Detroit Tigers',
    'Los Angeles Angels', 'Milwaukee Brewers', 'Minnesota Twins', 'San Diego Padres', 'Seattle Mariners',
    'Texas Rangers', 'Toronto Blue Jays'
  ], 's'),
  ...T([
    'Arizona Diamondbacks', 'Colorado Rockies', 'Kansas City Royals', 'Miami Marlins', 'Athletics',
    'Oakland Athletics', 'Pittsburgh Pirates', 'Tampa Bay Rays', 'Washington Nationals',
    'Yankees', 'Dodgers', 'Red Sox', 'Cubs', 'Astros', 'Braves', 'Mets', 'Phillies', 'Giants', 'Cardinals',
    'Orioles', 'White Sox', 'Reds', 'Guardians', 'Tigers', 'Angels', 'Brewers', 'Twins', 'Padres', 'Mariners',
    'Rangers', 'Blue Jays', 'Diamondbacks', 'D-backs', 'Rockies', 'Royals', 'Marlins', 'A\'s', 'Pirates', 'Rays', 'Nationals', 'Nats'
  ], 'r'),
  ...T(['Montreal Expos', 'Brooklyn Dodgers', 'Seattle Pilots', 'Florida Marlins', 'Tampa Bay Devil Rays'], 'd')
];

export const ALL_NHL_TEAMS: CompactAnswerTuple[] = [
  ...T(['Toronto Maple Leafs', 'Boston Bruins', 'Montreal Canadiens', 'New York Rangers', 'Chicago Blackhawks', 'Detroit Red Wings'], 'p'),
  ...T(['Edmonton Oilers', 'Pittsburgh Penguins', 'Colorado Avalanche', 'Tampa Bay Lightning', 'Vegas Golden Knights', 'Florida Panthers'], 't'),
  ...T([
    'Carolina Hurricanes', 'Dallas Stars', 'Los Angeles Kings', 'Minnesota Wild', 'New Jersey Devils',
    'New York Islanders', 'Philadelphia Flyers', 'St. Louis Blues', 'Vancouver Canucks', 'Washington Capitals'
  ], 's'),
  ...T([
    'Anaheim Ducks', 'Buffalo Sabres', 'Calgary Flames', 'Columbus Blue Jackets', 'Nashville Predators',
    'Ottawa Senators', 'San Jose Sharks', 'Seattle Kraken', 'Utah Hockey Club', 'Winnipeg Jets',
    'Maple Leafs', 'Leafs', 'Bruins', 'Canadiens', 'Habs', 'Rangers', 'Blackhawks', 'Red Wings', 'Oilers',
    'Penguins', 'Pens', 'Avalanche', 'Avs', 'Lightning', 'Bolts', 'Golden Knights', 'Panthers', 'Hurricanes',
    'Canes', 'Stars', 'Kings', 'Wild', 'Devils', 'Islanders', 'Isles', 'Flyers', 'Blues', 'Canucks', 'Capitals',
    'Caps', 'Ducks', 'Sabres', 'Flames', 'Blue Jackets', 'Predators', 'Preds', 'Senators', 'Sens', 'Sharks', 'Kraken', 'Jets'
  ], 'r'),
  ...T(['Hartford Whalers', 'Quebec Nordiques', 'Minnesota North Stars', 'Atlanta Thrashers', 'Arizona Coyotes'], 'd')
];

export const STUDIO_GHIBLI_FILMS: CompactAnswerTuple[] = [
  ...T(['Spirited Away', 'My Neighbor Totoro', 'Howl\'s Moving Castle', 'Princess Mononoke', 'Kiki\'s Delivery Service'], 'p'),
  ...T(['Ponyo', 'The Boy and the Heron', 'Castle in the Sky', 'Laputa', 'Nausicaa of the Valley of the Wind', 'Nausicaa'], 't'),
  ...T(['Grave of the Fireflies', 'Porco Rosso', 'Arrietty', 'The Secret World of Arrietty', 'The Wind Rises', 'Whisper of the Heart', 'The Cat Returns'], 's'),
  ...T(['When Marnie Was There', 'From Up on Poppy Hill', 'The Tale of the Princess Kaguya', 'Princess Kaguya', 'Pom Poko', 'Only Yesterday'], 'r'),
  ...T(['Tales from Earthsea', 'My Neighbors the Yamadas', 'Ocean Waves', 'Earwig and the Witch', 'The Red Turtle'], 'd')
];

export const PIXAR_FILMS: CompactAnswerTuple[] = [
  ...T(['Toy Story', 'Finding Nemo', 'The Incredibles', 'Inside Out', 'Up', 'Coco', 'Monsters, Inc.', 'Ratatouille', 'WALL-E'], 'p'),
  ...T(['Cars', 'Toy Story 2', 'Toy Story 3', 'Finding Dory', 'Monsters University', 'Brave', 'Soul'], 't'),
  ...T(['A Bug\'s Life', 'Incredibles 2', 'Toy Story 4', 'Turning Red', 'Luca', 'Elemental', 'Inside Out 2'], 's'),
  ...T(['Cars 2', 'Cars 3', 'Onward', 'The Good Dinosaur', 'Lightyear', 'Elio'], 'r')
];

export const DREAMWORKS_FILMS: CompactAnswerTuple[] = [
  ...T(['Shrek', 'Kung Fu Panda', 'How to Train Your Dragon', 'Madagascar', 'The Prince of Egypt'], 'p'),
  ...T(['Shrek 2', 'Puss in Boots', 'Puss in Boots: The Last Wish', 'Megamind', 'Trolls', 'The Boss Baby', 'The Bad Guys'], 't'),
  ...T(['Kung Fu Panda 2', 'Kung Fu Panda 3', 'Kung Fu Panda 4', 'How to Train Your Dragon 2', 'Madagascar 2', 'Madagascar 3', 'Over the Hedge', 'Bee Movie', 'Monsters vs. Aliens', 'Wallace & Gromit: The Curse of the Were-Rabbit', 'Flushed Away', 'The Croods', 'Turbo', 'Home', 'Captain Underpants', 'The Wild Robot'], 's'),
  ...T(['Antz', 'The Road to El Dorado', 'Chicken Run', 'Spirit: Stallion of the Cimarron', 'Sinbad: Legend of the Seven Seas', 'Shark Tale', 'Rise of the Guardians', 'Mr. Peabody & Sherman', 'Abominable', 'Orion and the Dark', 'Ruby Gillman, Teenage Kraken'], 'r'),
  ...T(['Joseph: King of Dreams', 'Penguins of Madagascar', 'Spirit Untamed', 'Croods: A New Age'], 'd')
];

export const BEATLES_SONGS: CompactAnswerTuple[] = [
  ...T(['Hey Jude', 'Let It Be', 'Yesterday', 'Yellow Submarine', 'Here Comes the Sun', 'Come Together'], 'p'),
  ...T(['Twist and Shout', 'I Want to Hold Your Hand', 'Help!', 'All You Need Is Love', 'Blackbird', 'Eleanor Rigby', 'Strawberry Fields Forever', 'Penny Lane'], 't'),
  ...T([
    'A Day in the Life', 'In My Life', 'While My Guitar Gently Weeps', 'Something', 'Lucy in the Sky with Diamonds',
    'Get Back', 'Across the Universe', 'She Loves You', 'A Hard Day\'s Night', 'Can\'t Buy Me Love',
    'Eight Days a Week', 'Ticket to Ride', 'Revolution', 'Ob-La-Di, Ob-La-Da', 'Octopus\'s Garden', 'Don\'t Let Me Down'
  ], 's'),
  ...T([
    'Norwegian Wood', 'Day Tripper', 'Paperback Writer', 'Helter Skelter', 'Taxman', 'Dear Prudence',
    'Tomorrow Never Knows', 'Michelle', 'Nowhere Man', 'I Am the Walrus', 'Golden Slumbers', 'The Long and Winding Road',
    'Back in the U.S.S.R.', 'Happiness Is a Warm Gun', 'Got to Get You into My Life', 'Girl', 'Drive My Car',
    'Lady Madonna', 'Hello, Goodbye', 'Magical Mystery Tour', 'Love Me Do', 'Please Please Me', 'She Said She Said',
    'And Your Bird Can Sing', 'For No One', 'You\'ve Got to Hide Your Love Away', 'The Fool on the Hill', 'Martha My Dear'
  ], 'r'),
  ...T([
    'Rain', 'Hey Bulldog', 'Savoy Truffle', 'Long, Long, Long', 'I\'m Only Sleeping', 'Blue Jay Way',
    'It\'s All Too Much', 'Old Brown Shoe', 'The Ballad of John and Yoko', 'You Never Give Me Your Money',
    'Polythene Pam', 'Because', 'Dig a Pony', 'I\'ve Got a Feeling', 'One After 909', 'Free as a Bird', 'Now and Then'
  ], 'd')
];

export const WORLD_CITIES_EXTRA: CompactAnswerTuple[] = [
  ...T(['Tokyo', 'London', 'Paris', 'New York', 'Rome', 'Sydney', 'Dubai', 'Los Angeles'], 'p'),
  ...T(['Berlin', 'Madrid', 'Toronto', 'Seoul', 'Singapore', 'Chicago', 'Bangkok', 'Amsterdam', 'Barcelona'], 't'),
  ...T(['Istanbul', 'Cairo', 'Mumbai', 'Delhi', 'Shanghai', 'Beijing', 'Hong Kong', 'Mexico City', 'Rio de Janeiro', 'Sao Paulo', 'Buenos Aires', 'Vienna', 'Prague', 'Lisbon', 'Athens'], 's'),
  ...T(['Kyoto', 'Osaka', 'Reykjavik', 'Tallinn', 'Vilnius', 'Riga', 'Ljubljana', 'Zagreb', 'Belgrade', 'Sarajevo', 'Sofia', 'Bucharest', 'Krakow', 'Gdansk', 'Porto', 'Seville', 'Valencia', 'Lyon', 'Marseille', 'Nice', 'Munich', 'Hamburg', 'Cologne', 'Zurich', 'Geneva', 'Basel', 'Antwerp', 'Ghent', 'Bruges', 'Bergen', 'Gothenburg', 'Malmo', 'Aarhus', 'Tampere', 'Cork', 'Galway', 'Edinburgh', 'Glasgow', 'Cardiff', 'Belfast', 'Busan', 'Incheon', 'Taipei', 'Kaohsiung', 'Hanoi', 'Ho Chi Minh City', 'Chiang Mai', 'Penang', 'Yogyakarta', 'Cebu', 'Davao', 'Ulaanbaatar', 'Almaty', 'Astana', 'Tashkent', 'Samarkand', 'Baku', 'Tbilisi', 'Yerevan', 'Muscat', 'Doha', 'Manama', 'Amman', 'Beirut', 'Marrakech', 'Fes', 'Tunis', 'Algiers', 'Dakar', 'Accra', 'Nairobi', 'Mombasa', 'Kigali', 'Kampala', 'Addis Ababa', 'Lusaka', 'Harare', 'Gaborone', 'Windhoek', 'Maputo', 'Antananarivo', 'Cape Town', 'Durban', 'Johannesburg', 'Cusco', 'Arequipa', 'Medellin', 'Cartagena', 'Quito', 'Cuenca', 'Montevideo', 'Valparaiso', 'Cordoba', 'Mendoza', 'Guadalajara', 'Monterrey', 'Oaxaca', 'Merida', 'Havana', 'San Juan', 'Kingston', 'Christchurch', 'Queenstown', 'Perth', 'Adelaide', 'Hobart', 'Darwin'], 'r')
];

// Core prompt niche expansion dictionary (Prompts 1–310)
export const NICHE_EXPANSIONS_CORE: Record<string, CompactAnswerTuple[]> = {
  'Name a US state that touches one of the Great Lakes': [
    ...T(['Michigan', 'Ohio', 'Illinois', 'Wisconsin', 'New York', 'Minnesota', 'Indiana', 'Pennsylvania'], 'p'),
    ...T(['MI', 'OH', 'IL', 'WI', 'NY', 'MN', 'IN', 'PA'], 's')
  ],
  'Name a chemical element that is a gas or liquid at room temperature': [
    ...T(['Oxygen', 'Nitrogen', 'Hydrogen', 'Helium', 'Mercury', 'Neon', 'Argon', 'Chlorine', 'Bromine', 'Fluorine', 'Krypton', 'Xenon', 'Radon'], 's'),
    ...T(['Gallium', 'Cesium', 'Francium', 'Rubidium'], 'r')
  ],
  'Name a board game with dice': [
    ...T(['Monopoly', 'Yahtzee', 'Risk', 'Backgammon', 'Life', 'The Game of Life', 'Clue', 'Cluedo', 'Catan', 'Settlers of Catan', 'Sorry!', 'Trouble', 'Parcheesi', 'Ludo', 'Craps', 'Boggle', 'Scattergories', 'Trivial Pursuit', 'Cranium', 'Dungeons & Dragons'], 's'),
    ...T(['Liars Dice', 'Farkle', 'Shut the Box', 'Bunco', 'King of Tokyo', 'Zombie Dice', 'Sagrada', 'Azul: Summer Pavilion', 'Roll for the Galaxy', 'Bang! The Dice Game', 'Can\'t Stop', 'Perudo', 'Yacht', 'Qwixx', 'Yahtzee', 'Twilight Imperium', 'Axis & Allies', 'Betrayal at House on the Hill', 'Eldritch Horror', 'Camel Up', 'Las Vegas', 'Root', 'Senet', 'Royal Game of Ur', 'Pachisi', 'Snakes and Ladders', 'Chutes and Ladders', 'Mousetrap', 'Payday', 'Uno Attack'], 'r'),
    ...T(['Ashtapada', 'Tabula', 'Tsuro of the Seas', 'Castles of Burgundy', 'Marco Polo', 'Ra', 'Quantum'], 'd')
  ],
  'Name a Pixar character who is not a human': [
    ...T(['Buzz Lightyear', 'Woody', 'Nemo', 'Dory', 'Lightning McQueen', 'Mater', 'Wall-E', 'Eve', 'Mike Wazowski', 'Sulley', 'Remy', 'Dug', 'Rex', 'Hamm', 'Slinky Dog'], 's'),
    ...T(['Joy', 'Sadness', 'Anger', 'Disgust', 'Fear', 'Anxiety', 'Envy', 'Embarrassment', 'Ennui', 'Bing Bong', 'Kevin', 'Alpha', 'Marlin', 'Crush', 'Squirt', 'Bruce', 'Gill', 'Hank', 'Destiny', 'Bailey', 'Sally Carrera', 'Doc Hudson', 'Luigi', 'Guido', 'Chick Hicks', 'Jackson Storm', 'Randall', 'Roz', 'Celia Mae', 'Flik', 'Heimlich', 'Hopper', 'Francis', 'Dot', 'Emile', 'Django', 'M-O', 'AUTO', 'Dante', 'Pepita', 'Hector', 'Imelda', '22', 'Joe Gardner', 'Mei Lee', 'Ember Lumen', 'Wade Ripple', 'Barley Lightfoot', 'Ian Lightfoot', 'Arlo', 'Spot', 'Forky', 'Bo Peep', 'Jessie', 'Bullseye', 'Mr. Potato Head', 'Mrs. Potato Head', 'Aliens', 'Lotso', 'Ducky', 'Bunny', 'Duke Caboom', 'Giggle McDimples', 'Elio', 'Glordon'], 'r'),
    ...T(['Benson', 'Geri', 'Luxo Jr.', 'Tinny', 'Knick', 'Presto', 'Alec Azam', 'Burn-E', 'Chuckles', 'Buttercup', 'Trixie', 'Mr. Pricklepants', 'Tuck and Roll'], 'd')
  ],
  'Name a musical instrument in a brass band': [
    ...T(['Trumpet', 'Trombone', 'Tuba', 'French Horn', 'Cornet', 'Sousaphone', 'Baritone', 'Euphonium', 'Flugelhorn', 'Mellophone', 'Bugle', 'Horn', 'Snare Drum', 'Bass Drum', 'Cymbals', 'Glockenspiel', 'Tenor Horn', 'Eb Bass', 'Bb Bass'], 's'),
    ...T(['Bass Trombone', 'Alto Horn', 'Piccolo Trumpet', 'Pocket Trumpet', 'Helicon', 'Ophicleide', 'Serpent', 'Sackbut', 'Wagner Tuba', 'Cimbasso', 'Cavalry Trumpet', 'Soprano Cornet', 'Flugabone', 'Marching Baritone'], 'r')
  ],
  'Name a green fruit or vegetable': [
    ...T(['Broccoli', 'Spinach', 'Lettuce', 'Cucumber', 'Green Apple', 'Lime', 'Avocado', 'Kiwi', 'Peas', 'Green Beans', 'Celery', 'Cabbage', 'Kale', 'Zucchini', 'Asparagus', 'Brussels Sprouts', 'Green Pepper', 'Bell Pepper', 'Jalapeno', 'Honeydew', 'Edamame', 'Okra', 'Artichoke', 'Leek', 'Scallion', 'Green Onion', 'Arugula', 'Watercress', 'Pear', 'Green Grape', 'Starfruit', 'Guava', 'Feijoa', 'Tomatillo', 'Poblano', 'Serrano', 'Chayote', 'Bok Choy', 'Collard Greens', 'Mustard Greens', 'Swiss Chard', 'Endive', 'Fennel', 'Kohlrabi', 'Romanesco', 'Nopales', 'Bitter Melon', 'Breadfruit', 'Soursop', 'Jackfruit', 'Custard Apple', 'gooseberry', 'fig'], 's'),
    ...T(['Fiddlehead Fern', 'Samphire', 'Sea Beans', 'Water Spinach', 'Yu Choy', 'Gai Lan', 'Tatsoi', 'Mache', 'Sorrel', 'Purslane', 'Dandelion Greens', 'Ramps', 'Broccolini', 'Broccoli Rabe', 'Rapini', 'Cardoon', 'Tindora', 'Pattypan Squash', 'Calamansi', 'Yuzu', 'Finger Lime', 'Horned Melon', 'Luffa', 'Winged Bean', 'Yardlong Bean'], 'r')
  ],
  'Name a planet or moon in our Solar System with a ring system': [
    ...T(['Saturn', 'Jupiter', 'Uranus', 'Neptune', 'Chariklo', 'Chiron', 'Haumea', 'Quaoar', 'Rhea', 'Iapetus', 'Phoebe'], 's')
  ],
  'Name a country shaped at least partly like a boot or peninsula': [
    ...T(['Italy', 'Spain', 'Portugal', 'Greece', 'Denmark', 'Norway', 'Sweden', 'South Korea', 'North Korea', 'India', 'Saudi Arabia', 'Oman', 'Yemen', 'Qatar', 'United Arab Emirates', 'Thailand', 'Malaysia', 'Vietnam', 'Turkey', 'Mexico', 'Somalia', 'Croatia', 'Panama', 'Costa Rica'], 's'),
    ...T(['Bahrain', 'Kuwait', 'Eritrea', 'Djibouti', 'Albania', 'Montenegro', 'Gambia', 'Belize', 'Estonia', 'Monaco', 'Vatican City'], 'r')
  ],
  'Name an animal that lays eggs even though it is not a bird': [
    ...T(['Turtle', 'Tortoise', 'Snake', 'Crocodile', 'Alligator', 'Lizard', 'Iguana', 'Gecko', 'Chameleon', 'Frog', 'Toad', 'Salamander', 'Newt', 'Axolotl', 'Fish', 'Salmon', 'Shark', 'Platypus', 'Echidna', 'Octopus', 'Squid', 'Cuttlefish', 'Crab', 'Lobster', 'Shrimp', 'Spider', 'Scorpion', 'Ant', 'Bee', 'Butterfly', 'Beetle', 'Ladybug', 'Dragonfly', 'Grasshopper', 'Mosquito', 'Snail', 'Slug', 'Clam', 'Oyster', 'Jellyfish', 'Starfish', 'Sea Turtle', 'Komodo Dragon', 'Cobra', 'Python', 'Rattlesnake', 'Stingray', 'Seahorse', 'Dinosaur', 'T-Rex', 'Pterodactyl'], 's'),
    ...T(['Tuatara', 'Caecilian', 'Gharial', 'Caiman', 'Gila Monster', 'Monitor Lizard', 'Clownfish', 'Betta', 'Manta Ray', 'Hammerhead Shark', 'Dogfish', 'Coelacanth', 'Hagfish', 'Lamprey', 'Nautilus', 'Horseshoe Crab', 'Praying Mantis', 'Cicada', 'Termite', 'Wasp', 'Earwig', 'Silverfish', 'Earthworm', 'Leech', 'Tardigrade', 'Sea Urchin', 'Coral', 'Sponge', 'Short-beaked Echidna', 'Long-beaked Echidna'], 'r')
  ],
  'Name a famous detective in fiction': [
    ...T(['Sherlock Holmes', 'Batman', 'Bruce Wayne', 'Hercule Poirot', 'Nancy Drew', 'Velma', 'Scooby-Doo', 'Inspector Gadget', 'Benoit Blanc', 'Columbo', 'Dick Tracy', 'Miss Marple', 'Sam Spade', 'Philip Marlowe', 'Perry Mason', 'Jessica Fletcher', 'Adrian Monk', 'Shawn Spencer', 'Rust Cohle', 'Dale Cooper', 'Fox Mulder', 'Dana Scully', 'L', 'Conan Edogawa', 'Jimmy Kudo', 'Detective Pikachu', 'Nick Valentine', 'Cole Phelps', 'Harry Du Bois', 'Connor', 'Prof. Layton', 'Professor Layton', 'Phoenix Wright'], 's'),
    ...T(['Encyclopedia Brown', 'Hardy Boys', 'Frank Hardy', 'Joe Hardy', 'Tintin', 'C. Auguste Dupin', 'Inspector Clouseau', 'Chief Inspector Dreyfus', 'Lisbeth Salander', 'Mikael Blomkvist', 'Harry Bosch', 'Jack Reacher', 'Alex Cross', 'Cormoran Strike', 'Harry Hole', 'Kurt Wallander', 'Inspector Morse', 'Endeavour Morse', 'DCI Barnaby', 'Luther', 'John Luther', 'Veronica Mars', 'Jessica Jones', 'Eddie Valiant', 'Jake Gittes', 'Marge Gunderson', 'Axel Foley', 'Clarice Starling', 'Will Graham', 'Jules Maigret', 'Father Brown', 'Lord Peter Wimsey', 'Nero Wolfe', 'Archie Goodwin', 'Easy Rawlins', 'Kinsey Millhone', 'V.I. Warshawski', 'Dirk Gently', 'Inspector Lestrade', 'Mycroft Holmes', 'Basil of Baker Street', 'Carmen Sandiego', 'Darkwing Duck', 'Sam & Max', 'Bigby Wolf', 'Max Payne'], 'r')
  ],
  'Name a spice commonly found in chai tea': [
    ...T(['Cinnamon', 'Cardamom', 'Ginger', 'Cloves', 'Clove', 'Black Pepper', 'Star Anise', 'Fennel', 'Nutmeg', 'Allspice', 'Vanilla', 'Mace', 'Coriander', 'Bay Leaf', 'Saffron', 'Turmeric', 'Lemongrass', 'Rose Petals', 'Tulsi', 'Licorice Root', 'Black Cardamom', 'Green Cardamom', 'Ceylon Cinnamon', 'Cassia', 'Long Pepper', 'Ajwain'], 's')
  ],
  'Name a famous ship or vessel from history or fiction': [
    ...T(['Titanic', 'Mayflower', 'Black Pearl', 'Millennium Falcon', 'USS Enterprise', 'Noah\'s Ark', 'Flying Dutchman', 'Santa Maria', 'Nina', 'Pinta', 'USS Arizona', 'USS Missouri', 'Bismarck', 'Lusitania', 'HMS Victory', 'HMS Beagle', 'Queen Mary', 'Nautilus', 'Pequod', 'Serenity', 'Normandy', 'Going Merry', 'Thousand Sunny', 'Jackdaw', 'Queen Anne\'s Revenge', 'Endeavour', 'Discovery', 'Voyager', 'Nostromo', 'Sulaco', 'Rocinate', 'Rocinante', 'Bebop', 'TARDIS', 'Heart of Gold', 'Red October', 'Poseidon', 'Moby Dick'], 's'),
    ...T(['Endurance', 'Fram', 'Kon-Tiki', 'Cutty Sark', 'USS Constitution', 'Old Ironsides', 'CSS Hunley', 'HMS Dreadnought', 'HMHS Britannic', 'SS Andrea Doria', 'SS Edmund Fitzgerald', 'Vasa', 'Mary Rose', 'Golden Hind', 'HMS Bounty', 'USS Intrepid', 'USS Midway', 'SS United States', 'Hispaniola', 'Argo', 'Dawn Treader', 'Galactica', 'Pillar of Autumn', 'UNSC Infinity', 'Planet Express Ship', 'Yellow Submarine', 'Kobayashi Maru', 'Event Horizon', 'X-Wing', 'TIE Fighter', 'Slave I', 'Executor'], 'r')
  ],
  'Name an Olympic sport added after the year 2000': [
    ...T(['Skateboarding', 'Surfing', 'Sport Climbing', 'Climbing', 'Breakdancing', 'Breaking', 'BMX', 'BMX Freestyle', 'BMX Racing', 'Rugby Sevens', 'Golf', 'Karate', '3x3 Basketball', 'Trampoline', 'Snowboard Cross', 'Slopestyle', 'Big Air', 'Ski Mountaineering', 'Mixed Triathlon', 'Kiteboarding', 'Women\'s Boxing', 'Women\'s Wrestling', 'Flag Football', 'Squash', 'Lacrosse', 'Cricket', 'Baseball/Softball'], 's')
  ],
  'Name something made primarily of glass': [
    ...T(['Window', 'Mirror', 'Wine Glass', 'Bottle', 'Jar', 'Lightbulb', 'Light Bulb', 'Vase', 'Cup', 'Drinking Glass', 'Mug', 'Bowl', 'Pitcher', 'Aquarium', 'Fishbowl', 'Eyeglasses', 'Glasses', 'Sunglasses', 'Magnifying Glass', 'Microscope Slide', 'Beaker', 'Test Tube', 'Flask', 'Hourglass', 'Marble', 'Ornaments', 'Christmas Ornament', 'Chandelier', 'Windshield', 'Screen Protector', 'Camera Lens', 'Telescope Lens', 'Prism', 'Crystal Ball', 'Snow Globe', 'Terrarium', 'Greenhouse', 'Mason Jar', 'Wine Bottle', 'Beer Bottle', 'Perfume Bottle', 'Shot Glass', 'Martini Glass', 'Champagne Flute', 'Pint Glass', 'Mason Jar', 'Candle Holder', 'Stained Glass', 'Paperweight', 'Decanter', 'Carafe', 'French Press', 'Teapot', 'Oven Door', 'Shower Door', 'Glass Table', 'Coffee Table'], 's'),
    ...T(['Petri Dish', 'Pipette', 'Burette', 'Graduated Cylinder', 'Erlenmeyer Flask', 'Alembic', 'Cruet', 'Syringe', 'Ampoule', 'Vacuum Tube', 'Neon Sign', 'Fiber Optic Cable', 'Glass Harmonica', 'Murano Glass', 'Kaleidoscope', 'Monocle', 'Opera Glasses', 'Sandglass', 'Barometer', 'Thermometer', 'Siphon', 'Percolator', 'Bong', 'Hookah Base', 'Glass Slipper', 'Sunroof', 'Skylight', 'Revolving Door', 'Display Case', 'Porthole'], 'r')
  ],
  'Name a cheese named after a town or region': [
    ...T(['Cheddar', 'Brie', 'Parmesan', 'Parmigiano-Reggiano', 'Gouda', 'Roquefort', 'Camembert', 'Gruyere', 'Emmental', 'Edam', 'Gorgonzola', 'Feta', 'Asiago', 'Provolone', 'Manchego', 'Muenster', 'Munster', 'Havarti', 'Monterey Jack', 'Colby', 'Limburger', 'Stilton', 'Wensleydale', 'Cheshire', 'Lancashire', 'Red Leicester', 'Caerphilly', 'Cornish Yarg', 'Gloucester', 'Double Gloucester', 'Cotswold', 'Shropshire Blue'], 's'),
    ...T(['Comte', 'Cantal', 'Saint-Nectaire', 'Reblochon', 'Beaufort', 'Abondance', 'Morbier', 'Epoisses', 'Maroilles', 'Livarot', 'Pont-l\'Eveque', 'Neufchatel', 'Valencay', 'Crottin de Chavignol', 'Pecorino Romano', 'Pecorino Toscano', 'Taleggio', 'Fontina', 'Piave', 'Grana Padano', 'Mozzarella di Bufala', 'Burrata', 'Caciocavallo', 'Cabrales', 'Idiazabal', 'Mahon', 'Tetilla', 'Torta del Casar', 'Roncal', 'Zamorano', 'Sao Jorge', 'Serra da Estrela', 'Appenzeller', 'Tilsit', 'Tete de Moine', 'Sbrinz', 'Raclette', 'Vacherin Mont d\'Or', 'Oscypek', 'Halloumi', 'Kefalotyri', 'Graviera', 'Bryndza', 'Danablu', 'Esrom', 'Jarlsberg', 'Norvegia', 'Brunost', 'Vasterbotten', 'Svecia', 'Oaxaca', 'Cotija', 'Chihuahua', 'Tillamook', 'Humboldt Fog', 'Point Reyes Blue', 'Maytag Blue'], 'r')
  ],
  'Name a Shakespeare play with a character’s name in the title': [
    ...T(['Hamlet', 'Macbeth', 'Romeo and Juliet', 'Othello', 'King Lear', 'Julius Caesar', 'Antony and Cleopatra', 'Richard III', 'Richard II', 'Henry V', 'Henry IV', 'Henry VI', 'Henry VIII', 'King John', 'Coriolanus', 'Titus Andronicus', 'Timon of Athens', 'Troilus and Cressida', 'Cymbeline', 'Pericles'], 's')
  ],
  'Name a type of cloud': [
    ...T(['Cumulus', 'Stratus', 'Cirrus', 'Nimbus', 'Cumulonimbus', 'Altocumulus', 'Altostratus', 'Cirrocumulus', 'Cirrostratus', 'Stratocumulus', 'Nimbostratus', 'Mammatus', 'Lenticular', 'Fog', 'Contrail', 'Shelf Cloud', 'Wall Cloud', 'Roll Cloud', 'Anvil Cloud', 'Funnel Cloud', 'Pileus', 'Virga', 'Kelvin-Helmholtz', 'Asperitas', 'Noctilucent', 'Polar Stratospheric', 'Nacreous', 'Pyrocumulus', 'Pyrocumulonimbus', 'Morning Glory', 'Actinoform', 'Fractus', 'Humilis', 'Mediocris', 'Congestus', 'Castellanus', 'Undulatus', 'Lacunosus'], 's')
  ],
  'Name a video game console made before 1995': [
    ...T(['NES', 'Nintendo Entertainment System', 'SNES', 'Super Nintendo', 'Sega Genesis', 'Mega Drive', 'Game Boy', 'Atari 2600', 'Atari 5200', 'Atari 7800', 'Atari Jaguar', 'Atari Lynx', 'Master System', 'Sega Master System', 'Game Gear', 'Sega CD', 'Sega 32X', 'Sega Saturn', 'PlayStation', 'PS1', 'PSX', 'Commodore 64', 'Amiga', 'TurboGrafx-16', 'PC Engine', 'Neo Geo', '3DO', 'ColecoVision', 'Intellivision', 'Odyssey', 'Magnavox Odyssey', 'Magnavox Odyssey 2', 'Vectrex', 'Virtual Boy', 'Philips CD-i', 'Fairchild Channel F', 'Bally Astrocade', 'SG-1000', 'MSX', 'Famicom', 'Super Famicom', 'Amiga CD32', 'FM Towns Marty', 'Apple Pippin', 'WonderSwan'], 's')
  ],
  'Name a mammal that can fly or glide long distances': [
    ...T(['Bat', 'Flying Fox', 'Fruit Bat', 'Vampire Bat', 'Bumblebee Bat', 'Little Brown Bat', 'Flying Squirrel', 'Sugar Glider', 'Colugo', 'Sunda Colugo', 'Philippine Colugo', 'Flying Lemur', 'Feathertail Glider', 'Greater Glider', 'Squirrel Glider', 'Mahogany Glider', 'Yellow-bellied Glider', 'Southern Flying Squirrel', 'Northern Flying Squirrel', 'Japanese Giant Flying Squirrel', 'Red Giant Flying Squirrel', 'Anomalure', 'Scaly-tailed Squirrel'], 's')
  ],
  'Name a constellation visible from the Northern Hemisphere': [
    ...T(['Orion', 'Ursa Major', 'Big Dipper', 'Ursa Minor', 'Little Dipper', 'Cassiopeia', 'Leo', 'Taurus', 'Gemini', 'Cygnus', 'Andromeda', 'Lyra', 'Aries', 'Cancer', 'Virgo', 'Libra', 'Scorpius', 'Sagittarius', 'Capricornus', 'Aquarius', 'Pisces', 'Pegasus', 'Perseus', 'Draco', 'Hercules', 'Aquila', 'Bootes', 'Auriga', 'Canis Major', 'Canis Minor', 'Cepheus', 'Ophiuchus', 'Corona Borealis', 'Delphinus', 'Serpens', 'Cetus', 'Eridanus', 'Hydra', 'Monoceros', 'Triangulum', 'Lepus', 'Corvus', 'Crater', 'Coma Berenices', 'Lacerta', 'Lynx', 'Vulpecula', 'Sagitta', 'Scutum', 'Equuleus', 'Camelopardalis', 'Canes Venatici', 'Leo Minor', 'Sextans', 'Puppis'], 's')
  ],
  'Name a classic arcade video game from the 1970s or 1980s': [
    ...T(['Pac-Man', 'Ms. Pac-Man', 'Donkey Kong', 'Donkey Kong Jr.', 'Space Invaders', 'Galaga', 'Galaxian', 'Frogger', 'Asteroids', 'Centipede', 'Millipede', 'Dig Dug', 'Q*bert', 'Joust', 'Defender', 'Stargate', 'Tempest', 'Tron', 'Pong', 'Breakout', 'Missile Command', 'Paperboy', 'Marble Madness', 'Gauntlet', 'BurgerTime', 'Tapper', 'Dragon\'s Lair', 'Space Ace', 'Out Run', 'After Burner', 'Hang-On', 'Pole Position', 'Spy Hunter', 'Elevator Action', 'Track & Field', 'Punch-Out!!', 'Double Dragon', 'Golden Axe', 'Altered Beast', 'Street Fighter', 'Final Fight', 'Contra', 'Ghosts \'n Goblins', 'Bubble Bobble', 'Arkanoid', 'Tetris', 'R-Type', 'Gradius', '1942', 'Xevious', 'Zaxxon', 'Sinistar', 'Robotron: 2084', 'Berzerk', 'Tempest', 'Battlezone', 'Lunar Lander', 'Moon Patrol', 'Kung-Fu Master', 'Shinobi', 'Strider', 'Rampage', 'Smash TV', 'Polybius'], 's')
  ],
  'Name a song by The Beatles': BEATLES_SONGS,
  'Name a currency still in circulation whose name is NOT dollar, euro, peso, or pound': [
    ...T(['Yen', 'Yuan', 'Renminbi', 'Rupee', 'Franc', 'Swiss Franc', 'Won', 'Ruble', 'Rouble', 'Real', 'Krone', 'Krona', 'Baht', 'Lira', 'Dinar', 'Dirham', 'Riyal', 'Shekel', 'Zloty', 'Forint', 'Koruna', 'Rand', 'Naira', 'Shilling', 'Cedis', 'Cedi', 'Birr', 'Kwacha', 'Kwanza', 'Dong', 'Ringgit', 'Rupiah', 'Baht', 'Kip', 'Kyat', 'Taka', 'Afghani', 'Dram', 'Lari', 'Manat', 'Tenge', 'Som', 'Somoni', 'Lev', 'Leu', 'Denar', 'Lek', 'Hryvnia', 'Kuna', 'Kwanza', 'Ouguiya', 'Ariary', 'Metical', 'Lilangeni', 'Loti', 'Pula', 'Nakfa', 'Pataca', 'Rufiyaa', 'Ngultrum', 'Tugrik', 'Kina', 'Tala', 'Paanga', 'Vatu', 'Quetzal', 'Lempira', 'Cordoba', 'Colon', 'Balboa', 'Guarani', 'Sol', 'Boliviano', 'Bolivar', 'Gourde', 'Florin', 'Guilder', 'Kroon'], 's')
  ],
  'Name a bone in the human arm or hand': [
    ...T(['Humerus', 'Radius', 'Ulna', 'Carpals', 'Metacarpals', 'Phalanges', 'Scaphoid', 'Lunate', 'Triquetrum', 'Pisiform', 'Trapezium', 'Trapezoid', 'Capitate', 'Hamate', 'Clavicle', 'Scapula', 'Shoulder Blade', 'Collarbone', 'Proximal Phalanx', 'Middle Phalanx', 'Distal Phalanx', 'Thumb Bone'], 's')
  ],
  'Name an island country in the Caribbean': [
    ...T(['Jamaica', 'Cuba', 'Bahamas', 'The Bahamas', 'Dominican Republic', 'Haiti', 'Barbados', 'Trinidad and Tobago', 'Saint Lucia', 'St. Lucia', 'Grenada', 'Antigua and Barbuda', 'Saint Kitts and Nevis', 'St. Kitts and Nevis', 'Saint Vincent and the Grenadines', 'St. Vincent and the Grenadines', 'Dominica'], 's')
  ],
  'Name a chess piece or chess move/rule': [
    ...T(['King', 'Queen', 'Rook', 'Bishop', 'Knight', 'Pawn', 'Castle', 'Castling', 'En Passant', 'Check', 'Checkmate', 'Stalemate', 'Promotion', 'Pawn Promotion', 'Underpromotion', 'Fork', 'Pin', 'Skewer', 'Discovered Check', 'Double Check', 'Zugzwang', 'Gambit', 'Fianchetto', 'Touch Move', 'Fifty-Move Rule', 'Threefold Repetition', 'Perpetual Check', 'Smothered Mate', 'Back Rank Mate', 'Scholar\'s Mate', 'Fool\'s Mate', 'Passed Pawn', 'Outpost', 'Zwischenzug', 'Intermezzo', 'Desperado', 'Deflection', 'Decoy', 'Sacrifice', 'Exchange', 'Kingside Castle', 'Queenside Castle', 'Opening', 'Endgame', 'Middlegame', 'Draw', 'Resign'], 's')
  ],
  'Name a famous bridge': [
    ...T(['Golden Gate Bridge', 'Brooklyn Bridge', 'Tower Bridge', 'London Bridge', 'Sydney Harbour Bridge', 'George Washington Bridge', 'Manhattan Bridge', 'San Francisco-Oakland Bay Bridge', 'Bay Bridge', 'Mackinac Bridge', 'Verrazzano-Narrows Bridge', 'Tacoma Narrows Bridge', 'Rialto Bridge', 'Ponte Vecchio', 'Charles Bridge', 'Chain Bridge', 'Szechenyi Chain Bridge', 'Millau Viaduct', 'Oresund Bridge', 'Forth Bridge', 'Clifton Suspension Bridge', 'Akashi Kaikyo Bridge', 'Rainbow Bridge', 'Kintai Bridge', 'Pont du Gard', 'Alcantara Bridge', 'Ponte 25 de Abril', 'Dom Luis I Bridge', 'Bosphorus Bridge', 'Vasco da Gama Bridge', 'Lake Pontchartrain Causeway', 'Chesapeake Bay Bridge', 'Seven Mile Bridge', 'Ambassador Bridge', 'Bixby Creek Bridge', 'Coronado Bridge', 'Lions Gate Bridge', 'Confederation Bridge', 'Danyang-Kunshan Grand Bridge', 'Hong Kong-Zhuhai-Macau Bridge', 'Banpo Bridge', 'Helix Bridge', 'Si-o-se-pol', 'Stari Most', 'Bridge of Sighs', 'Kapellbrücke', 'Chapel Bridge', 'Humber Bridge', 'Tappan Zee Bridge', 'Queensboro Bridge', 'Williamsburg Bridge', 'Sunshine Skyway Bridge', 'New River Gorge Bridge', 'Royal Gorge Bridge', 'Hoover Dam Bypass'], 's')
  ],
  'Name a famous monster or creature from Greek mythology': [
    ...T(['Medusa', 'Minotaur', 'Cyclops', 'Cerberus', 'Pegasus', 'Hydra', 'Lernaean Hydra', 'Centaur', 'Siren', 'Chimera', 'Sphinx', 'Harpy', 'Griffin', 'Manticore', 'Kraken', 'Scylla', 'Charybdis', 'Typhon', 'Echidna', 'Nemean Lion', 'Erymanthian Boar', 'Ceryneian Hind', 'Stymphalian Birds', 'Cretan Bull', 'Gorgon', 'Stheno', 'Euryale', 'Satyr', 'Faun', 'Nymph', 'Dryad', 'Naiad', 'Phoenix', 'Basilisk', 'Pygmy', 'Ouroboros', 'Talos', 'Python', 'Ladon', 'Orthrus', 'Hecatoncheires', 'Giants', 'Titans', 'Polyphemus', 'Pegasus', 'Chiron', 'Calydonian Boar', 'Geryon', 'Empusa', 'Lamia', 'Graeae'], 's')
  ],
  'Name a sandwich named after a place or person': [
    ...T(['Reuben', 'Philly Cheesesteak', 'Cheesesteak', 'Cuban', 'Cubano', 'Monte Cristo', 'Po\'boy', 'French Dip', 'Italian Beef', 'Banh Mi', 'Muffuletta', 'Croque Monsieur', 'Croque Madame', 'Dagwood', 'Horseshoe', 'Francesinha', 'Sloppy Joe', 'Elvis', 'Fool\'s Gold Loaf', 'Rachel', 'Kentucky Hot Brown', 'Hot Brown', 'St. Paul Sandwich', 'Coney Dog', 'Chicago Dog', 'Nashville Hot Chicken', 'Buffalo Chicken Sandwich', 'Jambon-Beurre', 'Pan Bagnat', 'Katsu Sando', 'Chivito', 'Choripan', 'Cemita', 'Torta', 'Pambazo', 'Bocadillo', 'Smørrebrød', 'Runza', 'Italian Sub', 'New England Lobster Roll', 'Maine Lobster Roll', 'Connecticut Lobster Roll', 'Denver Sandwich', 'Western Sandwich', 'Patty Melt', 'club sandwich'], 's')
  ],
  'Name a shade of blue': [
    ...T(['Navy', 'Navy Blue', 'Sky Blue', 'Royal Blue', 'Baby Blue', 'Cobalt', 'Cobalt Blue', 'Turquoise', 'Cyan', 'Teal', 'Indigo', 'Azure', 'Sapphire', 'Cerulean', 'Periwinkle', 'Prussian Blue', 'Ultramarine', 'Cornflower', 'Cornflower Blue', 'Midnight Blue', 'Powder Blue', 'Steel Blue', 'Slate Blue', 'Robin Egg Blue', 'Tiffany Blue', 'Carolina Blue', 'Duke Blue', 'Dodger Blue', 'Electric Blue', 'Neon Blue', 'Ice Blue', 'Denim', 'Aqua', 'Aquamarine', 'Peacock Blue', 'Aegean', 'Arctic Blue', 'Delft Blue', 'Egyptian Blue', 'Klein Blue', 'International Klein Blue', 'Maya Blue', 'Oxford Blue', 'Persian Blue', 'Phthalo Blue', 'Woad', 'Zaffre', 'Beryl', 'Cadet Blue', 'Glaucous', 'Iris', 'Lapis', 'Steel', 'Wedgwood Blue', 'YInMn Blue'], 's')
  ],
  'Name a superhero whose powers come from technology rather than genetics/magic': [
    ...T(['Iron Man', 'Tony Stark', 'Batman', 'Bruce Wayne', 'Cyborg', 'Ant-Man', 'Wasp', 'War Machine', 'Falcon', 'Blue Beetle', 'Steel', 'Ironheart', 'Booster Gold', 'Green Arrow', 'Hawkeye', 'Black Widow', 'Rescue', 'Iron Patriot', 'Atom', 'Ray Palmer', 'Ryan Choi', 'Mister Terrific', 'Batgirl', 'Nightwing', 'Robin', 'Red Hood', 'Punisher', 'Nick Fury', 'Star-Lord', 'Rocket Raccoon', 'Inspector Gadget', 'Mega Man', 'Samus Aran', 'Master Chief', 'Blue Falcon', 'Darkwing Duck', 'Robocop', 'Max Steel', 'Generator Rex', 'Tech Jacket', 'Big Hero 6', 'Hiro Hamada', 'GoGo Tomago', 'Wasabi', 'Honey Lemon', 'Hardware', 'Rocket Red', 'Batwing', 'Azrael', 'Huntress', 'Oracle', 'Spoiler', 'Prowler', 'Spider-Man 2099'], 's')
  ],
  'Name an animal with stripes': [
    ...T(['Tiger', 'Zebra', 'Skunk', 'Bee', 'Bumblebee', 'Wasp', 'Hornet', 'Chipmunk', 'Badger', 'Clownfish', 'Hyena', 'Striped Hyena', 'Raccoon', 'Lemur', 'Ring-tailed Lemur', 'Okapi', 'Bongo', 'Tasmanian Tiger', 'Thylacine', 'Numbat', 'Tiger Shark', 'Zebra Shark', 'Lionfish', 'Angelfish', 'Sergeant Major', 'Coral Snake', 'King Snake', 'Garter Snake', 'Milk Snake', 'Monarch Caterpillar', 'Zebra Finch', 'Tiger Beetle', 'Striped Bass', 'Marlin', 'Wahoo', 'Mackerel', 'Tapir', 'Baby Tapir', 'Wild Boar Piglet', 'Kudu', 'Siberian Tiger', 'Bengal Tiger', 'White Tiger', 'Tabby Cat', 'Ocelot', 'Serval', 'Banded Mongoose', 'Striped Dolphin', 'Zebra Danio', 'Goliath Tigerfish', 'Honey Badger', 'Red-eared Slider', 'Box Turtle', 'Eastern Box Turtle', 'Zebra Mussel', 'Tiger Salamander'], 's')
  ],
  'Name a landmark in France outside of Paris': [
    ...T(['Mont-Saint-Michel', 'Palace of Versailles', 'Versailles', 'Chateau de Chambord', 'Chambord', 'Pont du Gard', 'Carcassonne', 'Dune of Pilat', 'Palace of the Popes', 'Palais des Papes', 'Omaha Beach', 'Utah Beach', 'D-Day Beaches', 'Normandy Beaches', 'Millau Viaduct', 'Chateau de Chenonceau', 'Chenonceau', 'Verdon Gorge', 'Mont Blanc', 'Chamonix', 'Aiguille du Midi', 'Strasbourg Cathedral', 'Chartres Cathedral', 'Reims Cathedral', 'Notre-Dame de la Garde', 'Basilica of Fourviere', 'Roman Theatre of Orange', 'Arena of Nimes', 'Maison Carree', 'Chateau d\'If', 'Lascaux Caves', 'Fontainebleau', 'Giverny', 'Monet\'s Garden', 'Carnac Stones', 'Etretat Cliffs', 'Rocamadour', 'Colmar', 'Annecy', 'Marseille Old Port', 'Promenade des Anglais', 'Cannes Film Festival', 'Lourdes Sanctuary', 'Puy de Dome', 'Bordeaux', 'Viaduct de Garabit'], 's')
  ],
  'Name a dinosaur other than Tyrannosaurus Rex': [
    ...T(['Triceratops', 'Velociraptor', 'Stegosaurus', 'Brachiosaurus', 'Brontosaurus', 'Spinosaurus', 'Diplodocus', 'Ankylosaurus', 'Allosaurus', 'Apatosaurus', 'Parasaurolophus', 'Pachycephalosaurus', 'Iguanodon', 'Carnotaurus', 'Deinonychus', 'Utahraptor', 'Dilophosaurus', 'Gallimimus', 'Giganotosaurus', 'Compsognathus', 'Corythosaurus', 'Protoceratops', 'Oviraptor', 'Baryonyx', 'Styracosaurus', 'Archaeopteryx', 'Argentinosaurus', 'Dreadnoughtus', 'Patagotitan', 'Megalosaurus', 'Maiasaura', 'Edmontosaurus', 'Hadrosaurus', 'Plateosaurus', 'Coelophysis', 'Ceratosaurus', 'Acrocanthosaurus', 'Carcharodontosaurus', 'Therizinosaurus', 'Kentrosaurus', 'Euoplocephalus', 'Pachyrhinosaurus', 'Pentaceratops', 'Torosaurus', 'Psittacosaurus', 'Microraptor', 'Troodon', 'Ornithomimus', 'Struthiomimus', 'Dromaeosaurus', 'Irritator', 'Suchomimus', 'Amargasaurus', 'Camarasaurus', 'Mamenchisaurus', 'Shunosaurus', 'Nigersaurus', 'Sinoceratops', 'Nasutoceratops', 'Kosmoceratops', 'Yutyrannus', 'Gorgosaurus', 'Albertosaurus', 'Tarbosaurus', 'Daspletosaurus', 'Mapusaurus', 'Sauroposeidon', 'Giraffatitan', 'Titanosaurus', 'Alamosaurus', 'Herrerasaurus', 'Eoraptor', 'Concavenator', 'Cryolophosaurus', 'Dracorex', 'Stygimoloch', 'Muttaburrasaurus', 'Minmi', 'Lambeosaurus', 'Ouranosaurus', 'Tsintaosaurus', 'Sinosauropteryx', 'Anchiornis', 'Gigantoraptor', 'Citipati'], 's')
  ],
  'Name something you find in a hardware store': [
    ...T(['Hammer', 'Screwdriver', 'Nails', 'Screws', 'Drill', 'Power Drill', 'Saw', 'Circular Saw', 'Tape Measure', 'Level', 'Wrench', 'Pliers', 'Paint', 'Paintbrush', 'Roller', 'Sandpaper', 'Lumber', 'Wood', 'Plywood', 'Drywall', 'Ladder', 'Step Ladder', 'Wheelbarrow', 'Shovel', 'Rake', 'Hose', 'Garden Hose', 'Lightbulb', 'Extension Cord', 'Power Strip', 'Duct Tape', 'Masking Tape', 'Wood Glue', 'Super Glue', 'Caulk', 'Nuts', 'Bolts', 'Washers', 'Padlock', 'Door Knob', 'Hinges', 'Chainsaw', 'Lawnmower', 'Leaf Blower', 'Work Gloves', 'Safety Glasses', 'Hard Hat', 'Flashlight', 'Socket Wrench', 'Allen Wrench', 'Hex Key', 'Wire Cutters', 'Stud Finder', 'Chisel', 'Clamp', 'Vise', 'Toolbox', 'PVC Pipe', 'Faucet', 'Toilet', 'Sink', 'Tarp', 'Rope', 'Chain', 'Bungee Cord', 'Batteries', 'Smoke Detector', 'Carbon Monoxide Detector', 'Air Filter', 'Fertilizer', 'Mulch', 'Grass Seed', 'Mulch', 'Potting Soil', 'Wheelbarrow', 'Spade', 'Hoe', 'Pruning Shears', 'Axe', 'Hatchet', 'Crowbar', 'Sledgehammer', 'Mallet', 'Utility Knife', 'Box Cutter', 'Putty Knife', 'Trowel', 'Mortar', 'Concrete Mix', 'Grout', 'Tile', 'Insulation', 'Thermostat', 'Outlet', 'Light Switch', 'Circuit Breaker', 'Sand', 'Gravel', 'Zip Ties', 'WD-40'], 's')
  ],
  'Name a type of pasta': [
    ...T(['Spaghetti', 'Penne', 'Fettuccine', 'Linguine', 'Macaroni', 'Rigatoni', 'Ravioli', 'Lasagna', 'Tortellini', 'Fusilli', 'Rotini', 'Farfalle', 'Bowtie', 'Angel Hair', 'Capellini', 'Orzo', 'Gnocchi', 'Ziti', 'Pappardelle', 'Tagliatelle', 'Bucatini', 'Orecchiette', 'Cavatappi', 'Manicotti', 'Cannelloni', 'Conchiglie', 'Shells', 'Campanelle', 'Ditalini', 'Gemelli', 'Tortelloni', 'Agnolotti', 'Cappelletti', 'Mezzaluna', 'Paccheri', 'Vermicelli', 'Spaghettini', 'Fettuccelle', 'Bavette', 'Bigoli', 'Pici', 'Strozzapreti', 'Trofie', 'Cavatelli', 'Malloreddus', 'Fregola', 'Garganelli', 'Casarecce', 'Mafaldine', 'Reginette', 'Radiatori', 'Rotelle', 'Wagon Wheels', 'Anelli', 'Acini di Pepe', 'Pastina', 'Stelline', 'Alphabet Pasta', 'Fideua', 'Spaetzle', 'Haluski', 'Pierogi', 'Pansoti', 'Culurgiones', 'Testaroli', 'Scialatielli', 'Stringozzi', 'Tajarin', 'Gramigna', 'Chifferi', 'Lumache', 'Pipe Rigate', 'Mezzi Rigatoni', 'Torchietti', 'Quadrefiore', 'Sagnarelli'], 's')
  ],
  'Name a country whose flag is NOT a rectangle': [
    ...T(['Nepal', 'Switzerland', 'Vatican City', 'Holy See', 'Federal Democratic Republic of Nepal', 'Swiss Confederation'], 's')
  ],
  'Name an instrument in an orchestra string section': [
    ...T(['Violin', 'Viola', 'Cello', 'Violoncello', 'Double Bass', 'Contrabass', 'Upright Bass', 'Harp', 'Concert Harp', 'First Violin', 'Second Violin', 'Bass'], 's')
  ],
  'Name a fruit with a pit (stone fruit)': [
    ...T(['Peach', 'Plum', 'Cherry', 'Apricot', 'Nectarine', 'Mango', 'Avocado', 'Olive', 'Date', 'Lychee', 'Longan', 'Rambutan', 'Coconut', 'Pluot', 'Aprium', 'Damson', 'Mirabelle', 'Greengage', 'Sloe', 'Jujube', 'Acai', 'Coffee Cherry', 'Almond', 'Walnut', 'Pecan', 'Pistachio', 'Cashew', 'Sour Cherry', 'Bing Cherry', 'Rainier Cherry', 'Maraschino Cherry', 'White Peach', 'Donut Peach', 'Black Plum', 'Damson Plum', 'Prune', 'Loquat', 'Mamey Sapote', 'Ambarella', 'Hog Plum', 'Marula', 'Nance', 'Ackee', 'Sea Buckthorn'], 's')
  ],
  'Name a sea monster or mythical lake creature': [
    ...T(['Loch Ness Monster', 'Nessie', 'Kraken', 'Leviathan', 'Scylla', 'Charybdis', 'Jormungandr', 'Midgard Serpent', 'Cthulhu', 'Mermaid', 'Siren', 'Champ', 'Ogopogo', 'Hydra', 'Sea Serpent', 'Megalodon', 'Cetus', 'Umibozu', 'Kappa', 'Kelpie', 'Nuckelavee', 'Charybdis', 'Aspidochelone', 'Hafgufa', 'Lusca', 'Mokele-mbembe', 'Chessie', 'Tahoe Tessie', 'Bessie', 'Memphre', 'Storsjoodjuret', 'Selma', 'Lagarfljotsormur', 'Bunyip', 'Taniwha', 'Bakunawa', 'Makara', 'Tiamat', 'Dagon', 'Yacumama', 'Nahuelito', 'Issie', 'Kussie', 'Globster', 'Ningen', 'Finfolk', 'Selkie', 'Vodyanoy', 'Rusalka', 'Nixie', 'Triton', 'Proteus'], 's')
  ],
  'Name a famous river in Europe': [
    ...T(['Danube', 'Rhine', 'Seine', 'Thames', 'Volga', 'Loire', 'Elbe', 'Po', 'Tiber', 'Rhone', 'Dnieper', 'Dnipro', 'Don', 'Vistula', 'Oder', 'Tagus', 'Douro', 'Ebro', 'Guadalquivir', 'Guadiana', 'Garonne', 'Moselle', 'Main', 'Neckar', 'Inn', 'Isar', 'Weser', 'Spree', 'Havel', 'Saone', 'Dordogne', 'Meuse', 'Scheldt', 'Sava', 'Drava', 'Tisza', 'Morava', 'Prut', 'Dniester', 'Bug', 'Neman', 'Daugava', 'Neva', 'Northern Dvina', 'Pechora', 'Ural', 'Kama', 'Oka', 'Severn', 'Trent', 'Mersey', 'Tyne', 'Clyde', 'Forth', 'Tay', 'Tweed', 'Avon', 'Shannon', 'Liffey', 'Lee', 'Boyne', 'Klaralven', 'Gota Alv', 'Glomma', 'Kemijoki', 'Arno', 'Adige', 'Piave', 'Struma', 'Maritsa', 'Vardar', 'Drin', 'Neretva', 'Vltava', 'Moldau', 'Warta'], 's')
  ],
  'Name an activity done almost exclusively in the winter': [
    ...T(['Skiing', 'Snowboarding', 'Ice Skating', 'Sledding', 'Snowball Fight', 'Building a Snowman', 'Ice Fishing', 'Snowshoeing', 'Ice Hockey', 'Curling', 'Bobsledding', 'Luge', 'Skeleton', 'Cross-Country Skiing', 'Nordic Skiing', 'Ski Jumping', 'Biathlon', 'Snowmobiling', 'Shoveling Snow', 'Ice Climbing', 'Dog Sledding', 'Mushing', 'Polar Plunge', 'Figure Skating', 'Speed Skating', 'Snow Tubing', 'Tobogganing', 'Making Snow Angels', 'Igloo Building', 'Heli-Skiing', 'Skijoring', 'Broomball', 'Pond Hockey', 'Snowkiting', 'Ice Yachting', 'Bandy', 'Sled Dog Racing', 'Iditarod', 'Freestyle Skiing', 'Apres-Ski'], 's')
  ],
  'Name a nut that grows underground (or is botanically not a nut)': [
    ...T(['Peanut', 'Almond', 'Walnut', 'Cashew', 'Pistachio', 'Pecan', 'Brazil Nut', 'Macadamia', 'Macadamia Nut', 'Pine Nut', 'Coconut', 'Tiger Nut', 'Bambara Groundnut', 'Groundnut', 'Ginkgo Nut', 'Nutmeg', 'Soy Nut', 'Water Chestnut', 'Bunya Nut', 'Monkey Puzzle Nut', 'Betel Nut', 'Areca Nut', 'Candlenut', 'Shea Nut', 'Kola Nut', 'Mongongo Nut', 'Pili Nut', 'Sacha Inchi', 'Chufa'], 's')
  ],
  'Name a famous clock or timepiece': [
    ...T(['Big Ben', 'Elizabeth Tower', 'Doomsday Clock', 'Prague Astronomical Clock', 'Orloj', 'Rolex', 'Grand Central Clock', 'Zytglogge', 'Glockenspiel', 'Abraj Al Bait', 'Makkah Royal Clock Tower', 'Cuckoo Clock', 'Grandfather Clock', 'Sundial', 'Atomic Clock', 'Omega Speedmaster', 'Patek Philippe', 'Audemars Piguet', 'Cartier Tank', 'Tag Heuer Monaco', 'Seiko', 'Casio F-91W', 'G-Shock', 'Apple Watch', 'Strasbourg Astronomical Clock', 'Wells Cathedral Clock', 'Salisbury Cathedral Clock', 'Rathaus-Glockenspiel', 'Floral Clock', 'Colgate Clock', 'Allen-Bradley Clock Tower', 'Corpus Clock', 'Clock of the Long Now', '10,000 Year Clock', 'Antikythera Mechanism', 'Marine Chronometer', 'H4', 'Water Clock', 'Clepsydra', 'Hourglass', 'Breguet Marie Antoinette'], 's')
  ],
  'Name an animal known for changing color': [
    ...T(['Chameleon', 'Octopus', 'Squid', 'Cuttlefish', 'Arctic Fox', 'Snowshoe Hare', 'Flounder', 'Peacock Flounder', 'Tree Frog', 'Pacific Tree Frog', 'Gray Tree Frog', 'Anole', 'Green Anole', 'Crab Spider', 'Goldenrod Crab Spider', 'Mimic Octopus', 'Veiled Chameleon', 'Panther Chameleon', 'Jackson\'s Chameleon', 'Parson\'s Chameleon', 'Pygmy Chameleon', 'Flamboyant Cuttlefish', 'Blue-ringed Octopus', 'Coconut Octopus', 'Wunderpus', 'Humboldt Squid', 'Firefly Squid', 'Caribbean Reef Squid', 'Ptarmigan', 'Rock Ptarmigan', 'Willow Ptarmigan', 'Stoat', 'Ermine', 'Peary Caribou', 'Siberian Hamster', 'Dwarf Winter White Hamster', 'Nudibranch', 'Sea Slug', 'Seahorse', 'Pipefish', 'Scorpionfish', 'Frogfish', 'Sargassum Fish', 'Pufferfish', 'Nassau Grouper', 'Mahi-Mahi', 'Golden Tortoise Beetle', 'Hogfish', 'Horned Lizard'], 's')
  ],
  'Name an invention from Ancient China': [
    ...T(['Paper', 'Compass', 'Gunpowder', 'Printing', 'Woodblock Printing', 'Movable Type', 'Silk', 'Wheelbarrow', 'Seismoscope', 'Seismograph', 'Crossbow', 'Kite', 'Porcelain', 'Umbrella', 'Chopsticks', 'Abacus', 'Fireworks', 'Rockets', 'Magnetic Compass', 'Paper Money', 'Banknotes', 'Cast Iron', 'Blast Furnace', 'Steel', 'Tea', 'Tofu', 'Noodles', 'Acupuncture', 'Lacquer', 'Bronze Mirrors', 'Suspension Bridge', 'Canal Lock', 'Pound Lock', 'Sternpost Rudder', 'Waterwheel', 'Chain Pump', 'Seed Drill', 'Moldboard Plow', 'Stirrup', 'Horse Collar', 'Playing Cards', 'Dominoes', 'Mahjong', 'Matches', 'Toothbrush', 'Toilet Paper', 'Folded Fan', 'Hot Air Lantern', 'Kongming Lantern', 'Oil Well', 'Natural Gas Pipe', 'Clockwork Escapement'], 's')
  ],
  'Name a sport played without a ball or puck': [
    ...T(['Swimming', 'Running', 'Track and Field', 'Gymnastics', 'Boxing', 'Wrestling', 'MMA', 'Judo', 'Karate', 'Taekwondo', 'Fencing', 'Archery', 'Shooting', 'Cycling', 'Rowing', 'Sailing', 'Kayaking', 'Canoeing', 'Surfing', 'Skateboarding', 'Snowboarding', 'Skiing', 'Alpine Skiing', 'Cross-Country Skiing', 'Ski Jumping', 'Figure Skating', 'Speed Skating', 'Bobsled', 'Luge', 'Skeleton', 'Curling', 'Badminton', 'Diving', 'Synchronized Swimming', 'Artistic Swimming', 'Weightlifting', 'Powerlifting', 'Bodybuilding', 'CrossFit', 'Rock Climbing', 'Sport Climbing', 'Bouldering', 'Horse Racing', 'Equestrian', 'Show Jumping', 'Dressage', 'Rodeo', 'Bull Riding', 'Auto Racing', 'Formula 1', 'NASCAR', 'IndyCar', 'Motocross', 'Marathon', 'Triathlon', 'Decathlon', 'Heptathlon', 'High Jump', 'Long Jump', 'Triple Jump', 'Pole Vault', 'Javelin', 'Discus', 'Hammer Throw', 'Hurdles', 'Steeplechase', 'Race Walking', 'Darts', 'Bowling', 'Axe Throwing', 'Cornhole', 'Horseshoes', 'Frisbee', 'Ultimate Frisbee', 'Disc Golf', 'Arm Wrestling', 'Sumo', 'Muay Thai', 'Kickboxing', 'Jiu-Jitsu', 'Parkour', 'Breakdancing', 'Chess', 'Tug of War'], 's')
  ],
  'Name a capital city sitting directly on the sea/ocean': [
    ...T(['Tokyo', 'Lisbon', 'Athens', 'Copenhagen', 'Stockholm', 'Oslo', 'Helsinki', 'Dublin', 'Reykjavik', 'Tallinn', 'Riga', 'Valletta', 'Monaco', 'Singapore', 'Jakarta', 'Manila', 'Bangkok', 'Hanoi', 'Seoul', 'Taipei', 'Wellington', 'Suva', 'Apia', 'Nuku\'alofa', 'Port Moresby', 'Honiara', 'Port Vila', 'Funafuti', 'Majuro', 'Tarawa', 'Palikir', 'Ngerulmud', 'Havana', 'Kingston', 'Nassau', 'Santo Domingo', 'Port-au-Prince', 'San Juan', 'Bridgetown', 'Port of Spain', 'Castries', 'St. George\'s', 'Kingstown', 'Roseau', 'St. John\'s', 'Basseterre', 'Panama City', 'Lima', 'Montevideo', 'Buenos Aires', 'Georgetown', 'Paramaribo', 'Dakar', 'Banjul', 'Bissau', 'Conakry', 'Freetown', 'Monrovia', 'Abidjan', 'Accra', 'Lome', 'Porto-Novo', 'Malabo', 'Libreville', 'Luanda', 'Maputo', 'Victoria', 'Port Louis', 'Moroni', 'Djibouti', 'Mogadishu', 'Dar es Salaam', 'Tunis', 'Algiers', 'Rabat', 'Tripoli', 'Beirut', 'Tel Aviv', 'Muscat', 'Abu Dhabi', 'Doha', 'Manama', 'Kuwait City', 'Male', 'Colombo', 'Bandar Seri Begawan', 'Dili', 'Baku', 'Rome', 'Amsterdam'], 's')
  ],
  'Name a spice that comes from a bark, root, or flower bud': [
    ...T(['Cinnamon', 'Cassia', 'Ginger', 'Turmeric', 'Cloves', 'Clove', 'Saffron', 'Garlic', 'Onion', 'Galangal', 'Horseradish', 'Wasabi', 'Licorice', 'Asafoetida', 'Caper', 'Capers', 'Chamomile', 'Lavender', 'Hibiscus', 'Rose', 'Marigold', 'Elderflower', 'Angelica', 'Burdock', 'Sassafras', 'Sarsaparilla', 'Orris Root', 'Valerian', 'Chicory', 'Gentian', 'Zedoary', 'Arrowroot', 'Ceylon Cinnamon'], 's')
  ],
  'Name a movie set mostly in space': [
    ...T(['Interstellar', 'Gravity', 'The Martian', 'Star Wars', '2001: A Space Odyssey', 'Alien', 'Aliens', 'Apollo 13', 'WALL-E', 'Guardians of the Galaxy', 'Star Trek', 'Rogue One', 'Ad Astra', 'First Man', 'Moon', 'Sunshine', 'Solaris', 'Event Horizon', 'Armageddon', 'Deep Impact', 'Passenger', 'Passengers', 'The Right Stuff', 'Hidden Figures', 'Lightyear', 'Spaceballs', 'Galaxy Quest', 'Titan A.E.', 'Treasure Planet', 'Zathura', 'Ender\'s Game', 'Dune', 'The Fifth Element', 'Serenity', 'Starship Troopers', 'Total Recall', 'Pitch Black', 'The Chronicles of Riddick', 'Pandorum', 'Life', 'Aniara', 'High Life', 'Silent Running', 'Dark Star', 'Barbarella', 'Forbidden Planet', 'Cargo', 'Cloverfield Paradox', 'Europa Report', 'Stowaway', 'Spaceman', 'Project Hail Mary', 'The Wandering Earth', 'Space Jam', 'Jason X', 'Leprechaun 4: In Space', 'Critters 4', 'Hellraiser: Bloodline'], 's')
  ],
  'Name a Studio Ghibli film': STUDIO_GHIBLI_FILMS,
  'Name an actor who has played James Bond': [
    ...T(['Sean Connery', 'Roger Moore', 'Pierce Brosnan', 'Daniel Craig', 'Timothy Dalton', 'George Lazenby', 'David Niven', 'Barry Nelson'], 's')
  ],
  'Name a movie where a car is practically a main character': [
    ...T(['Cars', 'Cars 2', 'Cars 3', 'Back to the Future', 'Herbie', 'The Love Bug', 'Fast & Furious', 'Baby Driver', 'Drive', 'Mad Max', 'Mad Max: Fury Road', 'Christine', 'Transformers', 'Bumblebee', 'Ford v Ferrari', 'Gran Turismo', 'Rush', 'Bullitt', 'Gone in 60 Seconds', 'The Italian Job', 'Chitty Chitty Bang Bang', 'Knight Rider', 'Duel', 'Death Proof', 'Vanishing Point', 'Smokey and the Bandit', 'Cannonball Run', 'Days of Thunder', 'Talladega Nights', 'Speed Racer', 'Taxi Driver', 'Driver', 'The French Connection', 'Ronin', 'Blues Brothers', 'The Blues Brothers', 'Ferris Bueller\'s Day Off', 'Wayne\'s World', 'Ghostbusters', 'Batman', 'The Batman', 'Goldfinger', 'The Spy Who Loved Me', 'The Wraith', 'Maximum Overdrive', 'Titane', 'Crash', 'Repo Man', 'American Graffiti', 'Dazed and Confused', 'Tucker: The Man and His Dream', 'Le Mans', 'Grand Prix', 'Senna', 'Ferrari', 'Lamborghini', 'Two-Lane Blacktop', 'Dirty Mary Crazy Larry', 'Mad Max 2', 'The Road Warrior', 'Furiosa', 'Need for Speed'], 's')
  ],
  'Name a villain from a Disney animated film': [
    ...T(['Maleficent', 'Scar', 'Ursula', 'Jafar', 'Hades', 'Cruella de Vil', 'Gaston', 'Evil Queen', 'Captain Hook', 'Yzma', 'Dr. Facilier', 'Mother Gothel', 'Hans', 'Prince Hans', 'Shere Khan', 'Lady Tremaine', 'Queen of Hearts', 'Frollo', 'Judge Claude Frollo', 'Shan Yu', 'Clayton', 'Governor Ratcliffe', 'Oogie Boogie', 'Chernabog', 'Kronk', 'Syndrome', 'Lotso', 'Hopper', 'Randall', 'Auto', 'Waternoose', 'Tamatoa', 'Te Ka', 'King Candy', 'Turbo', 'Bellwether', 'Dawn Bellwether', 'Ernesto de la Cruz', 'Namaari', 'King Magnifico', 'Madam Mim', 'Horned King', 'Professor Ratigan', 'Bill Sykes', 'McLeach', 'Percival McLeach', 'Alameda Slim', 'Commander Rourke', 'Lyle Rourke', 'Dr. Jumba', 'Gantu', 'Captain Gantu', 'Bowler Hat Guy', 'Doris', 'Edgar', 'Si and Am', 'Stromboli', 'Honest John', 'Monstro', 'Coachman', 'Big Bad Wolf', 'Pete', 'Black Pete', 'Headless Horseman'], 's')
  ],
  'Name a famous film composer': [
    ...T(['John Williams', 'Hans Zimmer', 'Danny Elfman', 'Howard Shore', 'Ennio Morricone', 'Alan Silvestri', 'James Horner', 'Michael Giacchino', 'Alexandre Desplat', 'Ludwig Goransson', 'Trent Reznor', 'Atticus Ross', 'Joe Hisaishi', 'Ramin Djawadi', 'Thomas Newman', 'Randy Newman', 'John Powell', 'Jerry Goldsmith', 'Bernard Herrmann', 'Max Steiner', 'Erich Wolfgang Korngold', 'Miklos Rozsa', 'Elmer Bernstein', 'Henry Mancini', 'Lalo Schifrin', 'John Barry', 'Nino Rota', 'Vangelis', 'Philip Glass', 'Clint Mansell', 'Carter Burwell', 'Jon Brion', 'Johnny Greenwood', 'Jonny Greenwood', 'Justin Hurwitz', 'Nicholas Britell', 'Kris Bowers', 'Max Richter', 'Jóhann Jóhannsson', 'Hildur Guðnadóttir', 'Ryuichi Sakamoto', 'Tan Dun', 'A.R. Rahman', 'Gustavo Santaolalla', 'Dario Marianelli', 'Alberto Iglesias', 'Gabriel Yared', 'Rachel Portman', 'Debbie Wiseman', 'Wendy Carlos', 'Giorgio Moroder', 'Harold Faltermeyer', 'Brad Fiedel', 'Basil Poledouris', 'James Newton Howard', 'Mark Mothersbaugh', 'Christophe Beck', 'Brian Tyler', 'Bear McCreary', 'Lornee Balfe', 'Lorne Balfe', 'junkie xl', 'Tom Holkenborg', 'Marco Beltrami', 'Tyler Bates', 'Patrick Doyle', 'David Arnold', 'Harry Gregson-Williams', 'Rupert Gregson-Williams', 'Trevor Rabin', 'Graeme Revell', 'Elliot Goldenthal', 'Marc Shaiman', 'Alan Menken', 'Lin-Manuel Miranda', 'Stephen Schwartz', 'Kristen Anderson-Lopez', 'Robert Lopez'], 's')
  ],
  'Name a Best Picture Oscar winner from the 2000s or 2010s': [
    ...T(['Gladiator', 'A Beautiful Mind', 'Chicago', 'The Lord of the Rings: The Return of the King', 'Return of the King', 'Million Dollar Baby', 'Crash', 'The Departed', 'No Country for Old Men', 'Slumdog Millionaire', 'The Hurt Locker', 'The King\'s Speech', 'The Artist', 'Argo', '12 Years a Slave', 'Birdman', 'Spotlight', 'Moonlight', 'The Shape of Water', 'Green Book', 'Parasite'], 's')
  ],
  'Name an NFL team that has never won the Super Bowl': [
    ...T(['Buffalo Bills', 'Minnesota Vikings', 'Cincinnati Bengals', 'Cleveland Browns', 'Detroit Lions', 'Houston Texans', 'Jacksonville Jaguars', 'Tennessee Titans', 'Los Angeles Chargers', 'San Diego Chargers', 'Arizona Cardinals', 'Atlanta Falcons', 'Carolina Panthers', 'Bills', 'Vikings', 'Bengals', 'Browns', 'Lions', 'Texans', 'Jaguars', 'Titans', 'Chargers', 'Cardinals', 'Falcons', 'Panthers'], 's')
  ],
  'Name a Tour de France or Olympic cycling discipline/winner': [
    ...T(['Tadej Pogacar', 'Jonas Vingegaard', 'Lance Armstrong', 'Chris Froome', 'Eddy Merckx', 'Bernard Hinault', 'Miguel Indurain', 'Jacques Anquetil', 'Greg LeMond', 'Alberto Contador', 'Marco Pantani', 'Bradley Wiggins', 'Geraint Thomas', 'Egan Bernal', 'Vincenzo Nibali', 'Cadel Evans', 'Andy Schleck', 'Carlos Sastre', 'Oscar Pereiro', 'Jan Ullrich', 'Bjarne Riis', 'Stephen Roche', 'Laurent Fignon', 'Joop Zoetemelk', 'Luis Ocana', 'Louison Bobet', 'Fausto Coppi', 'Gino Bartali', 'Mark Cavendish', 'Peter Sagan', 'Mathieu van der Poel', 'Wout van Aert', 'Remco Evenepoel', 'Julian Alaphilippe', 'Marianne Vos', 'Annemiek van Vleuten', 'Kristin Armstrong', 'Chris Hoy', 'Jason Kenny', 'Laura Kenny', 'Victoria Pendleton', 'BMX Racing', 'BMX Freestyle', 'Road Race', 'Time Trial', 'Track Cycling', 'Keirin', 'Omnium', 'Madison', 'Team Pursuit', 'Sprint', 'Mountain Bike', 'Cross-Country'], 's')
  ],
  'Name a Major League Baseball stadium': [
    ...T(['Fenway Park', 'Wrigley Field', 'Yankee Stadium', 'Dodger Stadium', 'Oracle Park', 'Camden Yards', 'Oriole Park at Camden Yards', 'Petco Park', 'PNC Park', 'Busch Stadium', 'Coors Field', 'Minute Maid Park', 'Daikin Park', 'Globe Life Field', 'Truist Park', 'Citi Field', 'Citizens Bank Park', 'Nationals Park', 'LoanDepot Park', 'American Family Field', 'Great American Ball Park', 'Progressive Field', 'Comerica Park', 'Kauffman Stadium', 'Target Field', 'Guaranteed Rate Field', 'Rate Field', 'Rogers Centre', 'Tropicana Field', 'Angel Stadium', 'T-Mobile Park', 'Chase Field', 'Oakland Coliseum', 'Sutter Health Park', 'George M. Steinbrenner Field'], 's')
  ],
  'Name an athlete who won Olympic gold in multiple different sports (rare!) or track distances': [
    ...T(['Usain Bolt', 'Carl Lewis', 'Jesse Owens', 'Paavo Nurmi', 'Jim Thorpe', 'Michael Phelps', 'Simone Biles', 'Katie Ledecky', 'Ester Ledecka', 'Eddie Eagan', 'Jacob Tullin Thams', 'Christa Luding-Rothenburger', 'Clara Hughes', 'Lauryn Williams', 'Allyson Felix', 'Michael Johnson', 'Mo Farah', 'Haile Gebrselassie', 'Kenenisa Bekele', 'Emil Zatopek', 'Hannes Kolehmainen', 'Lasse Viren', 'Fanny Blankers-Koen', 'Betty Cuthbert', 'Wilma Rudolph', 'Florence Griffith Joyner', 'Elaine Thompson-Herah', 'Shelly-Ann Fraser-Pryce', 'Sifan Hassan', 'Jakob Ingebrigtsen', 'Noah Lyles', 'Bobby Morrow', 'Archie Hahn', 'Ray Ewry', 'Alvin Kraenzlein', 'Duke Kahanamoku', 'Johnny Weissmuller', 'Karch Kiraly', 'Charlotte Cooper', 'Anfisa Reztsova', 'Thorleif Haug', 'Johan Grottumsbraten', 'Gillis Grafstrom', 'Connolly', 'Valerie Adams', 'Ryan Crouser'], 's')
  ],
  'Name an NHL team originally part of the Original Six': [
    ...T(['Boston Bruins', 'Chicago Blackhawks', 'Detroit Red Wings', 'Montreal Canadiens', 'New York Rangers', 'Toronto Maple Leafs', 'Bruins', 'Blackhawks', 'Red Wings', 'Canadiens', 'Habs', 'Rangers', 'Maple Leafs', 'Leafs'], 's')
  ],
  'Name a Grand Slam tennis tournament city': [
    ...T(['Melbourne', 'Paris', 'London', 'Wimbledon', 'New York', 'New York City', 'Queens', 'Flushing', 'NYC'], 's')
  ],
  'Name a country that has won the FIFA Men’s World Cup': [
    ...T(['Brazil', 'Germany', 'West Germany', 'Italy', 'Argentina', 'France', 'Uruguay', 'England', 'Spain', 'United Kingdom'], 's')
  ],
  'Name a landlocked country in Europe': [
    ...T(['Switzerland', 'Austria', 'Hungary', 'Czechia', 'Czech Republic', 'Slovakia', 'Luxembourg', 'Liechtenstein', 'Andorra', 'San Marino', 'Vatican City', 'Serbia', 'Belarus', 'Moldova', 'North Macedonia', 'Kosovo', 'Holy See'], 's')
  ],
  'Name a volcano that erupted in historic times': [
    ...T(['Mount Vesuvius', 'Vesuvius', 'Mount St. Helens', 'Mount Fuji', 'Krakatoa', 'Mount Etna', 'Etna', 'Kilauea', 'Mauna Loa', 'Mount Tambora', 'Eyjafjallajokull', 'Mount Pinatubo', 'Mount Pelee', 'Stromboli', 'Santorini', 'Thera', 'Sakurajima', 'Mount Merapi', 'Hunga Tonga', 'Cumbre Vieja', 'Fagradalsfjall', 'Grimsvotn', 'Laki', 'Katla', 'Hekla', 'Paricutin', 'Popocatepetl', 'Nevado del Ruiz', 'Cotopaxi', 'Tungurahua', 'Mount Nyiragongo', 'Mount Unzen', 'Mount Rainier', 'Lassen Peak', 'Novarupta', 'Katmai', 'Mount Redoubt', 'Augustine', 'Taal', 'Mayon', 'Semeru', 'Sinabung', 'Kelud', 'Agung', 'Rinjani', 'Toba', 'White Island', 'Whakaari', 'Mount Tarawera', 'Mount Ruapehu', 'Mount Erebus', 'Mount Pelée', 'Soufriere Hills', 'La Soufriere', 'Villarrica', 'Calbuco', 'Puyehue', 'Chaiten', 'Mount Yasur', 'Ambrym'], 's')
  ],
  'Name a US national park west of the Mississippi River': [
    ...T(['Yellowstone', 'Yosemite', 'Grand Canyon', 'Zion', 'Bryce Canyon', 'Arches', 'Canyonlands', 'Capitol Reef', 'Glacier', 'Grand Teton', 'Olympic', 'Mount Rainier', 'North Cascades', 'Crater Lake', 'Redwood', 'Joshua Tree', 'Death Valley', 'Sequoia', 'Kings Canyon', 'Lassen Volcanic', 'Channel Islands', 'Pinnacles', 'Rocky Mountain', 'Mesa Verde', 'Great Sand Dunes', 'Black Canyon of the Gunnison', 'Badlands', 'Wind Cave', 'Theodore Roosevelt', 'Carlsbad Caverns', 'White Sands', 'Big Bend', 'Guadalupe Mountains', 'Petrified Forest', 'Saguaro', 'Great Basin', 'Denali', 'Kenai Fjords', 'Glacier Bay', 'Katmai', 'Wrangell-St. Elias', 'Lake Clark', 'Kobuk Valley', 'Gates of the Arctic', 'Hawaii Volcanoes', 'Haleakala', 'Hot Springs', 'Gateway Arch'], 's')
  ],
  'Name a country crossed by the Equator': [
    ...T(['Ecuador', 'Colombia', 'Brazil', 'Sao Tome and Principe', 'Gabon', 'Republic of the Congo', 'Congo', 'Democratic Republic of the Congo', 'DR Congo', 'Uganda', 'Kenya', 'Somalia', 'Maldives', 'Indonesia', 'Kiribati'], 's')
  ],
  'Name a strait or canal connecting two major bodies of water': [
    ...T(['Panama Canal', 'Suez Canal', 'Strait of Gibraltar', 'Bering Strait', 'English Channel', 'Strait of Dover', 'Strait of Hormuz', 'Strait of Malacca', 'Bosphorus', 'Bosporus', 'Dardanelles', 'Strait of Magellan', 'Drake Passage', 'Bab-el-Mandeb', 'Torres Strait', 'Bass Strait', 'Cook Strait', 'Denmark Strait', 'Davis Strait', 'Hudson Strait', 'Florida Straits', 'Strait of Florida', 'Windward Passage', 'Mona Passage', 'Yucatan Channel', 'Korea Strait', 'Taiwan Strait', 'Tsugaru Strait', 'Kerch Strait', 'Oresund', 'Kattegat', 'Skagerrak', 'Kiel Canal', 'Corinth Canal', 'Erie Canal', 'Welland Canal', 'Grand Canal', 'Palk Strait', 'Strait of Messina', 'Strait of Bonifacio', 'Strait of Otranto', 'Strait of Tartary', 'La Perouse Strait', 'Sunda Strait', 'Lombok Strait', 'Makassar Strait', 'Bering', 'Hormuz', 'Gibraltar', 'Malacca', 'Mozambique Channel', 'Beagle Channel'], 's')
  ],
  'Name a mountain range other than the Himalayas, Rockies, or Andes': [
    ...T(['Alps', 'Appalachians', 'Appalachian Mountains', 'Sierra Nevada', 'Cascades', 'Cascade Range', 'Ural Mountains', 'Urals', 'Caucasus', 'Pyrenees', 'Atlas Mountains', 'Atlas', 'Apennines', 'Carpathians', 'Dinaric Alps', 'Balkan Mountains', 'Scandinavian Mountains', 'Dolomites', 'Pennines', 'Scottish Highlands', 'Grampians', 'Tian Shan', 'Kunlun Mountains', 'Altai Mountains', 'Pamir Mountains', 'Hindu Kush', 'Karakoram', 'Zagros Mountains', 'Taurus Mountains', 'Pontic Mountains', 'Eastern Ghats', 'Western Ghats', 'Japanese Alps', 'Southern Alps', 'Great Dividing Range', 'Drakensberg', 'Ethiopian Highlands', 'Rwenzori', 'Blue Ridge Mountains', 'Smoky Mountains', 'Great Smoky Mountains', 'Adirondacks', 'Catskills', 'White Mountains', 'Green Mountains', 'Ozarks', 'Ouachita Mountains', 'Brooks Range', 'Alaska Range', 'Coast Mountains', 'Sierra Madre', 'Transantarctic Mountains', 'Vindhya', 'Satpura', 'Aravalli', 'Stanovoy', 'Verkhoyansk'], 's')
  ],
  'Name an island in the Mediterranean Sea': [
    ...T(['Sicily', 'Sardinia', 'Corsica', 'Crete', 'Cyprus', 'Mallorca', 'Majorca', 'Menorca', 'Ibiza', 'Formentera', 'Malta', 'Gozo', 'Comino', 'Rhodes', 'Santorini', 'Thera', 'Mykonos', 'Corfu', 'Naxos', 'Paros', 'Lesbos', 'Chios', 'Samos', 'Zakynthos', 'Kefalonia', 'Ithaca', 'Kos', 'Crete', 'Evia', 'Euboea', 'Lemnos', 'Skiathos', 'Skopelos', 'Milos', 'Hydra', 'Capri', 'Ischia', 'Elba', 'Stromboli', 'Lipari', 'Vulcano', 'Pantelleria', 'Lampedusa', 'Djerba', 'Hvar', 'Korcula', 'Brac', 'Krk', 'Vis', 'Mljet', 'Pag', 'Cres'], 's')
  ],
  'Name a planet in our Solar System with at least one confirmed moon': [
    ...T(['Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto', 'Eris', 'Haumea', 'Makemake', 'Ceres', 'Orcus', 'Quaoar', 'Gonggong'], 's')
  ],
  'Name a famous painting in the Louvre or MoMA': [
    ...T(['Mona Lisa', 'The Starry Night', 'Starry Night', 'Liberty Leading the People', 'Raft of the Medusa', 'Coronation of Napoleon', 'Les Demoiselles d\'Avignon', 'The Persistence of Memory', 'Campbell\'s Soup Cans', 'Water Lilies', 'The Sleeping Gypsy', 'Christina\'s World', 'One: Number 31, 1950', 'No. 5, 1948', 'The Dream', 'Oath of the Horatii', 'Wedding at Cana', 'The Lacemaker', 'The Astronomer', 'Death of Sardanapalus', 'Grande Odalisque', 'Winged Victory', 'Venus de Milo', 'Virgin of the Rocks', 'Broadwater', 'Broadway Boogie Woogie', 'The Dance', 'Self-Portrait with Bandaged Ear', 'Drowning Girl', 'Flag', 'Three Musicians', 'Guernica', 'Portrait of Joseph Roulin', 'I and the Village', 'Golconda', 'The Lovers', 'The False Mirror', 'Echo of a Scream', 'The Physical Impossibility of Death'], 's')
  ],
  'Name a type of pizza topping other than cheese or pepperoni': [
    ...T(['Mushroom', 'Mushrooms', 'Sausage', 'Italian Sausage', 'Onions', 'Red Onion', 'Bell Pepper', 'Green Pepper', 'Olives', 'Black Olives', 'Kalamata Olives', 'Bacon', 'Ham', 'Canadian Bacon', 'Pineapple', 'Spinach', 'Garlic', 'Basil', 'Tomato', 'Cherry Tomatoes', 'Sun-dried Tomatoes', 'Jalapeno', 'Banana Peppers', 'Anchovies', 'Artichoke', 'Artichoke Hearts', 'Broccoli', 'Corn', 'Chicken', 'BBQ Chicken', 'Buffalo Chicken', 'Meatball', 'Meatballs', 'Salami', 'Prosciutto', 'Soppressata', 'Capicola', 'Chorizo', 'Ground Beef', 'Steak', 'Philly Steak', 'Shrimp', 'Clams', 'Arugula', 'Kale', 'Eggplant', 'Zucchini', 'Pesto', 'Ricotta', 'Feta', 'Goat Cheese', 'Blue Cheese', 'Gorgonzola', 'Parmesan', 'Egg', 'Truffle', 'Hot Honey', 'Pickles', 'French Fries', 'Potato', 'Rosemary', 'Capers', 'Fig', 'Pear', 'Caramelized Onions', 'Roasted Garlic', 'Peperoncini', 'Tofu'], 's')
  ],
  'Name an animal that hibernates or enters torpor in winter': [
    ...T(['Bear', 'Black Bear', 'Brown Bear', 'Grizzly Bear', 'Hedgehog', 'Groundhog', 'Woodchuck', 'Marmot', 'Chipmunk', 'Bat', 'Little Brown Bat', 'Dormouse', 'Frog', 'Wood Frog', 'Toad', 'Turtle', 'Box Turtle', 'Painted Turtle', 'Snapping Turtle', 'Snake', 'Garter Snake', 'Rattlesnake', 'Lizard', 'Skunk', 'Badger', 'Raccoon', 'Hamster', 'Prairie Dog', 'Ground Squirrel', 'Poorwill', 'Common Poorwill', 'Hummingbird', 'Fat-tailed Dwarf Lemur', 'Tenrec', 'Echidna', 'Bumblebee', 'Queen Bumblebee', 'Ladybug', 'Snail', 'Lungfish', 'Newt', 'Salamander', 'Monarch Butterfly', 'Mourning Cloak'], 's')
  ],
  'Name a musical instrument that does not require electricity and has keys': [
    ...T(['Piano', 'Grand Piano', 'Upright Piano', 'Harpsichord', 'Accordion', 'Pipe Organ', 'Organ', 'Clavichord', 'Celesta', 'Melodica', 'Harmonium', 'Concertina', 'Bandoneon', 'Spinet', 'Virginal', 'Fortepiano', 'Toy Piano', 'Kalimba', 'Hurdy-Gurdy', 'Nyckelharpa', 'Calliope', 'Carillon', 'Glockenspiel', 'Flute', 'Clarinet', 'Oboe', 'Bassoon', 'Saxophone', 'Piccolo', 'Recorder'], 's')
  ],
  'Name a board game that uses a hexagonal grid or tiles': [
    ...T(['Catan', 'Settlers of Catan', 'Twilight Imperium', 'Terraforming Mars', 'Hive', 'Hex', 'Gloomhaven', 'Frosthaven', 'Chinese Checkers', 'Abalone', 'Scythe', 'Cascadia', 'Mage Knight', 'Eclipse', 'Dune: Imperium', 'Tsuro', 'Takenoko', 'Heroscape', 'Memoir \'44', 'Command & Colors', 'BattleLore', 'Castles of Burgundy', 'Terra Mystica', 'Gaia Project', 'Brass', 'Root', 'Spirit Island', 'Neuroshima Hex!', 'Tikal', 'Java', 'Mexica', 'Qwirkle', 'Blokus Trigon', 'Agricola', 'Carcassonne', 'Catan: Cities & Knights'], 's')
  ],
  'Name a mammal native to Australia': [
    ...T(['Kangaroo', 'Koala', 'Platypus', 'Wombat', 'Tasmanian Devil', 'Wallaby', 'Echidna', 'Dingo', 'Sugar Glider', 'Quokka', 'Quoll', 'Bilby', 'Bandicoot', 'Numbat', 'Possum', 'Brushtail Possum', 'Ringtail Possum', 'Potoroo', 'Bettong', 'Pademelon', 'Tree Kangaroo', 'Red Kangaroo', 'Eastern Grey Kangaroo', 'Western Grey Kangaroo', 'Rock Wallaby', 'Dugong', 'Australian Sea Lion', 'Flying Fox', 'Ghost Bat', 'Rakali', 'Water Rat', 'Dunnart', 'Antechinus', 'Kowari', 'Mulgara', 'Marsupial Mole', 'Hairy-nosed Wombat', 'Common Wombat', 'Short-beaked Echidna', 'Cuscus', 'Greater Glider', 'Feathertail Glider', 'Leadbeater\'s Possum', 'Woylie', 'Thylacine', 'Tasmanian Tiger'], 's')
  ],
  'Name a fast-food restaurant chain founded before 1960': [
    ...T(['McDonald\'s', 'White Castle', 'In-N-Out', 'In-N-Out Burger', 'KFC', 'Kentucky Fried Chicken', 'Burger King', 'Dairy Queen', 'Sonic', 'Sonic Drive-In', 'Carl\'s Jr.', 'Dunkin\'', 'Dunkin\' Donuts', 'Baskin-Robbins', 'Church\'s Chicken', 'A&W', 'Jack in the Box', 'Whataburger', 'Little Caesars', 'Pizza Hut', 'Domino\'s', 'Krystal', 'Steak \'n Shake', 'Bob\'s Big Boy', 'Big Boy', 'Nathan\'s Famous', 'Wienerschnitzel', 'Checkers', 'Culver\'s', 'Tastee-Freez', 'Foster\'s Freeze', 'Orange Julius', 'Long John Silver\'s', 'Arthur Treacher\'s', 'Friendly\'s', 'Bojangles', 'Del Taco', 'Hardee\'s', 'IHOP', 'Denny\'s', 'Waffle House'], 's')
  ],
  'Name a chemical element that is liquid at or near room temperature': [
    ...T(['Mercury', 'Bromine', 'Gallium', 'Cesium', 'Caesium', 'Francium', 'Rubidium', 'Copernicium'], 's')
  ],
  'Name a classic arcade video game released before 1985': [
    ...T(['Pac-Man', 'Ms. Pac-Man', 'Donkey Kong', 'Donkey Kong Jr.', 'Space Invaders', 'Galaga', 'Galaxian', 'Frogger', 'Asteroids', 'Centipede', 'Millipede', 'Dig Dug', 'Q*bert', 'Joust', 'Defender', 'Stargate', 'Tempest', 'Tron', 'Pong', 'Breakout', 'Super Breakout', 'Missile Command', 'Paperboy', 'BurgerTime', 'Tapper', 'Dragon\'s Lair', 'Pole Position', 'Spy Hunter', 'Elevator Action', 'Track & Field', 'Punch-Out!!', 'Mario Bros.', 'Kung-Fu Master', '1942', 'Xevious', 'Zaxxon', 'Sinistar', 'Robotron: 2084', 'Berzerk', 'Battlezone', 'Lunar Lander', 'Moon Patrol', 'Computer Space', 'Night Driver', 'Sprint 2', 'Star Castle', 'Phoenix', 'Gorf', 'Wizard of Wor', 'Venture', 'Tutankham', 'Time Pilot', 'Pooyan', 'Congo Bongo', 'Mappy', 'Crystal Castles', 'I, Robot', 'Star Wars', 'Marble Madness', 'Karate Champ', 'Bagman'], 's')
  ],
  'Name a famous scientist who won a Nobel Prize': [
    ...T(['Albert Einstein', 'Marie Curie', 'Pierre Curie', 'Richard Feynman', 'Niels Bohr', 'Max Planck', 'Werner Heisenberg', 'Erwin Schrodinger', 'Paul Dirac', 'Alexander Fleming', 'James Watson', 'Francis Crick', 'Maurice Wilkins', 'Linus Pauling', 'Guglielmo Marconi', 'Wilhelm Rontgen', 'J.J. Thomson', 'Ernest Rutherford', 'Enrico Fermi', 'Max Born', 'Wolfgang Pauli', 'John Bardeen', 'Murray Gell-Mann', 'Peter Higgs', 'Kip Thorne', 'Roger Penrose', 'Andrea Ghez', 'Donna Strickland', 'Jennifer Doudna', 'Emmanuelle Charpentier', 'Katalin Kariko', 'Drew Weissman', 'Tu Youyou', 'Barbara McClintock', 'Rita Levi-Montalcini', 'Rosalyn Yalow', 'Dorothy Hodgkin', 'Irene Joliot-Curie', 'Maria Goeppert Mayer', 'Chien-Shiung Wu', 'Subrahmanyan Chandrasekhar', 'Abdus Salam', 'C.V. Raman', 'Hideki Yukawa', 'Sin-Itiro Tomonaga', 'Shinya Yamanaka', 'Yoshinori Ohsumi', 'Ivan Pavlov', 'Santiago Ramon y Cajal', 'Robert Koch', 'Emil von Behring', 'Paul Ehrlich', 'Fritz Haber', 'Otto Hahn', 'Lise Meitner', 'Svante Arrhenius', 'Otto Warburg', 'Hans Krebs', 'Frederick Sanger', 'Kary Mullis', 'Ahmed Zewail', 'Mario Molina', 'Paul Crutzen', 'Syukuro Manabe', 'Geoffrey Hinton', 'John Hopfield', 'Demis Hassabis', 'David Baker'], 's')
  ],
  'Name something found inside a standard deck of playing cards (rank or suit)': [
    ...T(['Ace', 'King', 'Queen', 'Jack', 'Joker', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Hearts', 'Diamonds', 'Clubs', 'Spades', 'Heart', 'Diamond', 'Club', 'Spade', 'Ace of Spades', 'Queen of Hearts', 'King of Hearts', 'Suicide King', 'One-Eyed Jack', 'Deuce', 'Trey', 'Pip'], 's')
  ],
  'Name a volcano or mountain with snow at its summit year-round': [
    ...T(['Mount Everest', 'Everest', 'K2', 'Mount Kilimanjaro', 'Kilimanjaro', 'Mount Fuji', 'Mont Blanc', 'Matterhorn', 'Mount Rainier', 'Denali', 'Mount McKinley', 'Kangchenjunga', 'Lhotse', 'Makalu', 'Cho Oyu', 'Dhaulagiri', 'Manaslu', 'Nanga Parbat', 'Annapurna', 'Aconcagua', 'Ojos del Salado', 'Chimborazo', 'Cotopaxi', 'Huascaran', 'Mount Kenya', 'Mount Elbrus', 'Elbrus', 'Mount Blanc', 'Eiger', 'Jungfrau', 'Monte Rosa', 'Grossglockner', 'Mount Olympus', 'Mount Shasta', 'Mount Hood', 'Mount Baker', 'Mount Adams', 'Glacier Peak', 'Popocatepetl', 'Pico de Orizaba', 'Iztaccihuatl', 'Mauna Kea', 'Mount Erebus', 'Mount Sidley', 'Vinson Massif', 'Aoraki', 'Mount Cook', 'Mount Taranaki', 'Puncak Jaya', 'Carstensz Pyramid', 'Mount Logan', 'Mount Saint Elias', 'Mount Foraker', 'Mount Fairweather', 'Mount Ararat', 'Mount Damavand', 'Mount Kazbek'], 's')
  ],
  'Name a type of cloud storage, email, or messaging app': [
    ...T(['Gmail', 'Outlook', 'iCloud', 'Google Drive', 'Dropbox', 'OneDrive', 'WhatsApp', 'iMessage', 'Messages', 'Telegram', 'Signal', 'Discord', 'Slack', 'Microsoft Teams', 'Zoom', 'Facebook Messenger', 'Messenger', 'Snapchat', 'Instagram', 'WeChat', 'LINE', 'KakaoTalk', 'Viber', 'Skype', 'ProtonMail', 'Proton Drive', 'Yahoo Mail', 'AOL Mail', 'Apple Mail', 'Thunderbird', 'Box', 'Mega', 'MEGA', 'pCloud', 'Sync.com', 'Backblaze', 'Amazon S3', 'AWS', 'Google Cloud', 'Azure', 'Nextcloud', 'OwnCloud', 'Fastmail', 'Zoho Mail', 'GMX', 'Tutanota', 'Tuta', 'GroupMe', 'Kik', 'Threema', 'Element', 'Matrix', 'IRC', 'Guilded', 'Revolt', 'Threads', 'X', 'Twitter'], 's')
  ],
  'Name an animal with hooves': [
    ...T(['Horse', 'Cow', 'Pig', 'Deer', 'Moose', 'Elk', 'Goat', 'Sheep', 'Giraffe', 'Zebra', 'Hippo', 'Hippopotamus', 'Rhino', 'Rhinoceros', 'Camel', 'Llama', 'Alpaca', 'Donkey', 'Mule', 'Bison', 'Buffalo', 'Water Buffalo', 'Antelope', 'Gazelle', 'Impala', 'Wildebeest', 'Gnu', 'Reindeer', 'Caribou', 'Ox', 'Yak', 'Bull', 'Pony', 'Wild Boar', 'Warthog', 'Tapir', 'Okapi', 'Bighorn Sheep', 'Mountain Goat', 'Ibex', 'Chamois', 'Pronghorn', 'Muskox', 'Kudu', 'Eland', 'Oryx', 'Springbok', 'Sable Antelope', 'Dik-dik', 'Vicuna', 'Guanaco', 'Tapir', 'Babirusa', 'Peccary', 'Javelina', 'Capybara', 'Chevrotain', 'Mouse Deer', 'Saiga', 'Takins', 'Gaur', 'Banteng', 'Onager', 'Wild Ass', 'Przewalski\'s Horse'], 's')
  ],
  'Name a musical genre that originated in the United States': [
    ...T(['Jazz', 'Blues', 'Rock', 'Rock and Roll', 'Hip Hop', 'Rap', 'Country', 'Bluegrass', 'Soul', 'R&B', 'Funk', 'Gospel', 'Disco', 'House', 'Techno', 'Grunge', 'Punk', 'Punk Rock', 'Heavy Metal', 'Ragtime', 'Swing', 'Bebop', 'Doo-Wop', 'Motown', 'Folk', 'Americana', 'Zydeco', 'Cajun', 'Tejano', 'Surf Rock', 'Psychedelic Rock', 'Pop', 'Trap', 'Drill', 'Bounce', 'Crunk', 'Hyphy', 'G-Funk', 'Boom Bap', 'Emo', 'Pop Punk', 'Hardcore', 'Nu Metal', 'Post-Rock', 'Math Rock', 'Shoegaze', 'Lo-Fi', 'Synthwave', 'Vaporwave', 'Ambient', 'Minimalism', 'Barbershop', 'Sacred Harp', 'Honky-Tonk', 'Outlaw Country', 'Western Swing', 'Go-Go', 'Miami Bass', 'Detroit Techno', 'Chicago House', 'Footwork', 'Juke', 'Jersey Club', 'Philly Soul', 'Neo-Soul', 'Quiet Storm', 'New Jack Swing', 'Southern Rock', 'Stoner Rock', 'Sludge Metal', 'Thrash Metal', 'Death Metal', 'Dixieland', 'Cool Jazz', 'Hard Bop', 'Free Jazz', 'Jazz Fusion'], 's')
  ],
  'Name a US state that borders Mexico': [
    ...T(['California', 'Arizona', 'New Mexico', 'Texas', 'CA', 'AZ', 'NM', 'TX'], 's')
  ],
  'Name something commonly worn on your feet besides regular sneakers': [
    ...T(['Boots', 'Sandals', 'Flip-Flops', 'Slippers', 'High Heels', 'Heels', 'Loafers', 'Socks', 'Crocs', 'Cleats', 'Ice Skates', 'Roller Skates', 'Rollerblades', 'Clogs', 'Moccasins', 'Ballet Flats', 'Flats', 'Oxfords', 'Brogues', 'Dress Shoes', 'Wedges', 'Espadrilles', 'Birkenstocks', 'Uggs', 'Rain Boots', 'Snow Boots', 'Hiking Boots', 'Cowboy Boots', 'Combat Boots', 'Chelsea Boots', 'Work Boots', 'Steel-Toe Boots', 'Slides', 'Mules', 'Mary Janes', 'Platform Shoes', 'Pointe Shoes', 'Tap Shoes', 'Climbing Shoes', 'Cycling Shoes', 'Bowling Shoes', 'Golf Shoes', 'Flippers', 'Fins', 'Snowshoes', 'Aqua Socks', 'Water Shoes', 'Galoshes', 'Spurs', 'Anklets', 'Toe Rings', 'Ski Boots', 'Snowboard Boots', 'Waders', 'Geta', 'Tabi', 'Zori', 'Huaraches'], 's')
  ],
  'Name a moon of Jupiter or Saturn': [
    ...T(['Europa', 'Io', 'Ganymede', 'Callisto', 'Titan', 'Enceladus', 'Mimas', 'Rhea', 'Iapetus', 'Dione', 'Tethys', 'Hyperion', 'Phoebe', 'Miranda', 'Amalthea', 'Thebe', 'Metis', 'Adrastea', 'Himalia', 'Elara', 'Pasiphae', 'Sinope', 'Carme', 'Ananke', 'Leda', 'Pan', 'Atlas', 'Prometheus', 'Pandora', 'Epimetheus', 'Janus', 'Helene', 'Telesto', 'Calypso', 'Daphnis', 'Methone', 'Pallene', 'Polydeuces', 'Siarnaq', 'Albiorix', 'Paaliaq', 'Kiviuq', 'Ijiraq', 'Ymir'], 's')
  ],
  'Name a famous detective or crime novel author': [
    ...T(['Agatha Christie', 'Arthur Conan Doyle', 'Sir Arthur Conan Doyle', 'Raymond Chandler', 'Dashiell Hammett', 'Gillian Flynn', 'Stephen King', 'Dan Brown', 'John Grisham', 'James Patterson', 'Michael Connelly', 'Harlan Coben', 'Lee Child', 'Stieg Larsson', 'Patricia Highsmith', 'Daphne du Maurier', 'Wilkie Collins', 'Edgar Allan Poe', 'G.K. Chesterton', 'Dorothy L. Sayers', 'Ngaio Marsh', 'Margery Allingham', 'Georges Simenon', 'P.D. James', 'Ruth Rendell', 'Ian Rankin', 'Val McDermid', 'Tana French', 'Louise Penny', 'Anthony Horowitz', 'Richard Osman', 'Karin Slaughter', 'Tess Gerritsen', 'Kathy Reichs', 'Patricia Cornwell', 'Sue Grafton', 'Sara Paretsky', 'Walter Mosley', 'Dennis Lehane', 'Elmore Leonard', 'James Ellroy', 'Ross Macdonald', 'Erle Stanley Gardner', 'Rex Stout', 'Ellery Queen', 'Mickey Spillane', 'Robert B. Parker', 'Lawrence Block', 'Henning Mankell', 'Jo Nesbo', 'Camilla Lackberg', 'Keigo Higashino', 'Seicho Matsumoto', 'Edogawa Ranpo', 'Soji Shimada', 'Yukito Ayatsuji', 'Umberto Eco', 'Carlos Ruiz Zafon', 'Donna Tartt', 'Paula Hawkins', 'Alex Michaelides', 'Lucy Foley', 'Lisa Jewell', 'Shari Lapena', 'Freida McFadden', 'R.L. Stine', 'Carolyn Keene', 'Franklin W. Dixon', 'Donald J. Sobol', 'Maj Sjowall', 'Per Wahloo', 'Andrea Camilleri'], 's')
  ],
  'Name a spice or herb commonly used in Italian cooking': [
    ...T(['Basil', 'Oregano', 'Garlic', 'Rosemary', 'Thyme', 'Parsley', 'Sage', 'Red Pepper Flakes', 'Chili Flakes', 'Bay Leaf', 'Fennel', 'Fennel Seed', 'Marjoram', 'Nutmeg', 'Saffron', 'Black Pepper', 'Tarragon', 'Mint', 'Dill', 'Chives', 'Juniper', 'Coriander', 'Anise', 'Clove', 'Cinnamon', 'Flat-leaf Parsley', 'Italian Parsley', 'Sweet Basil', 'Genovese Basil', 'Lemon Balm', 'Savory', 'Summer Savory', 'Nepitella', 'Calamint', 'Peperoncino', 'Calabrian Chili'], 's')
  ],
  'Name a Disney princess who does NOT come from Europe': [
    ...T(['Mulan', 'Jasmine', 'Moana', 'Pocahontas', 'Tiana', 'Raya', 'Kida', 'Elena', 'Mirabel', 'Asha', 'Fa Mulan', 'Princess Jasmine', 'Moana Waialiki'], 's')
  ],
  'Name a tool used by a carpenter or woodworker': [
    ...T(['Hammer', 'Saw', 'Hand Saw', 'Circular Saw', 'Table Saw', 'Miter Saw', 'Jigsaw', 'Band Saw', 'Drill', 'Power Drill', 'Screwdriver', 'Tape Measure', 'Level', 'Spirit Level', 'Chisel', 'Wood Chisel', 'Plane', 'Hand Plane', 'Block Plane', 'Jack Plane', 'Sander', 'Orbital Sander', 'Belt Sander', 'Sandpaper', 'Clamps', 'Bar Clamp', 'C-Clamp', 'Square', 'Speed Square', 'Combination Square', 'Carpenter\'s Square', 'Mallet', 'Rubber Mallet', 'Wooden Mallet', 'Router', 'Lathe', 'Jointer', 'Planer', 'Thickness Planer', 'Nail Gun', 'Framing Hammer', 'Pry Bar', 'Crowbar', 'Cat\'s Paw', 'Nail Set', 'Awl', 'Scratch Awl', 'Marking Gauge', 'Dovetail Saw', 'Coping Saw', 'Back Saw', 'Tenon Saw', 'Rasp', 'File', 'Spokeshave', 'Drawknife', 'Adze', 'Biscuit Joiner', 'Pocket Hole Jig', 'Dovetail Jig', 'Mitre Box', 'Workbench', 'Vise', 'Sawhorse', 'Plumb Bob', 'Chalk Line', 'Pencil', 'Carpenter Pencil', 'Calipers', 'Bevel Gauge', 'Sliding Bevel', 'T-Bevel', 'Mortiser', 'Forstner Bit', 'Paddle Bit', 'Countersink', 'Oscillating Multi-Tool', 'Dremel'], 's')
  ],
  'Name a famous Ancient Greek philosopher, playwright, or mathematician': [
    ...T(['Socrates', 'Plato', 'Aristotle', 'Pythagoras', 'Euclid', 'Archimedes', 'Sophocles', 'Euripides', 'Aeschylus', 'Aristophanes', 'Epicurus', 'Diogenes', 'Zeno', 'Zeno of Citium', 'Zeno of Elea', 'Thales', 'Heraclitus', 'Parmenides', 'Democritus', 'Anaxagoras', 'Anaximander', 'Anaximenes', 'Empedocles', 'Protagoras', 'Gorgias', 'Hypatia', 'Eratosthenes', 'Hipparchus', 'Ptolemy', 'Apollonius', 'Diophantus', 'Hero of Alexandria', 'Heron', 'Pappus', 'Hippocrates', 'Hippocrates of Chios', 'Eudoxus', 'Theophrastus', 'Chrysippus', 'Epictetus', 'Plotinus', 'Pyrrho', 'Menander', 'Xenophon', 'Thucydides', 'Herodotus', 'Plutarch', 'Aristarchus', 'Nicomachus', 'Proclus', 'Simplicius', 'Iamblichus', 'Philo', 'Sappho'], 's')
  ],
  'Name a flavor of ice cream traditionally sold in a classic parlor': [
    ...T(['Vanilla', 'Chocolate', 'Strawberry', 'Mint Chocolate Chip', 'Mint Chip', 'Cookies and Cream', 'Oreo', 'Rocky Road', 'Butter Pecan', 'Cookie Dough', 'Chocolate Chip Cookie Dough', 'Neapolitan', 'Pistachio', 'Coffee', 'Mocha', 'Rum Raisin', 'Cherry Garcia', 'French Vanilla', 'Chocolate Chip', 'Peanut Butter Cup', 'Moose Tracks', 'Salted Caramel', 'Caramel', 'Fudge Ripple', 'Chocolate Fudge Brownie', 'Bubblegum', 'Cotton Candy', 'Birthday Cake', 'Cake Batter', 'Superman', 'Blue Moon', 'Black Raspberry', 'Raspberry Ripple', 'Peach', 'Banana', 'Mango', 'Coconut', 'Pralines and Cream', 'Tin Roof Sundae', 'Maple Walnut', 'Black Walnut', 'Teaberry', 'Spumoni', 'Tutti Frutti', 'Peppermint Stick', 'Eggnog', 'Pumpkin', 'Cinnamon', 'Ginger', 'Green Tea', 'Matcha', 'Black Sesame', 'Ube', 'Red Bean', 'Lavender', 'Honey', 'Lemon', 'Lemon Custard', 'Orange Sherbet', 'Rainbow Sherbet', 'Lime Sherbet', 'Raspberry Sorbet', 'Dark Chocolate', 'Dutch Chocolate', 'Milk Chocolate', 'Brownie Batter', 'S\'mores', 'Graham Central Station', 'Chunky Monkey', 'Half Baked', 'Phish Food', 'Americone Dream'], 's')
  ],
  'Name a planet, dwarf planet, or asteroid named after a Roman god': [
    ...T(['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Neptune', 'Pluto', 'Ceres', 'Juno', 'Vesta', 'Flora', 'Iris', 'Metis', 'Hebe', 'Victoria', 'Egeria', 'Fortuna', 'Proserpina', 'Bellona', 'Pomona', 'Fides', 'Concordia', 'Salacia', 'Orcus', 'Vanth', 'Quaoar', 'Sedna', 'Vulcan', 'Janus', 'Cupid'], 's')
  ],
  'Name a famous racehorse or fictional horse': [
    ...T(['Secretariat', 'Seabiscuit', 'Black Beauty', 'Pegasus', 'Shadowfax', 'Spirit', 'BoJack Horseman', 'Epona', 'Rapidash', 'Bullseye', 'Maximus', 'Artax', 'Roach', 'Torrent', 'Agro', 'Ponyta', 'Mudsdale', 'Keldeo', 'Mr. Ed', 'Trigger', 'Silver', 'Scout', 'Tornado', 'Rocinante', 'Bucephalus', 'Incitatus', 'Sleipnir', 'Red Hare', 'Marengo', 'Traveller', 'Comanche', 'Man o\' War', 'War Admiral', 'American Pharoah', 'Justify', 'Citation', 'Affirmed', 'Seattle Slew', 'Count Fleet', 'Whirlaway', 'Assault', 'Gallant Fox', 'Omaha', 'Sir Barton', 'Zenyatta', 'Black Caviar', 'Winx', 'Frankel', 'Kincsem', 'Eclipse', 'Phar Lap', 'Red Rum', 'Shergar', 'Ruffian', 'Rachel Alexandra', 'Barbaro', 'Smarty Jones', 'California Chrome', 'Bold Ruler', 'Native Dancer', 'kelso', 'Spectacular Bid', 'Sunday Silence', 'Deep Impact', 'Orfevre', 'Equinox', 'Gold Ship', 'Haru Urara', 'Flicka', 'Joey', 'War Horse', 'Pie', 'National Velvet', 'Khan', 'Achilles', 'Samson', 'Frou-Frou', 'Horace Horsecollar', 'Fluttershy', 'Twilight Sparkle', 'Rainbow Dash', 'Applejack', 'Pinkie Pie', 'Rarity', 'Boxer', 'Clover', 'Mollie', 'Hidalgo', 'Cisco', 'Angus', 'Binky', 'Bill the Pony', 'Brego', 'Hasufel', 'Arod', 'Asfaloth', 'Strider'], 's')
  ],
  'Name a country whose official or primary language is Spanish': [
    ...T(['Spain', 'Mexico', 'Colombia', 'Argentina', 'Peru', 'Venezuela', 'Chile', 'Ecuador', 'Guatemala', 'Cuba', 'Bolivia', 'Dominican Republic', 'Honduras', 'Paraguay', 'El Salvador', 'Nicaragua', 'Costa Rica', 'Panama', 'Uruguay', 'Equatorial Guinea', 'Puerto Rico'], 's')
  ],
  'Name a breakfast food traditionally served warm': [
    ...T(['Pancakes', 'Waffles', 'Scrambled Eggs', 'Omelette', 'Fried Egg', 'Poached Egg', 'Bacon', 'Sausage', 'Oatmeal', 'Porridge', 'French Toast', 'Hash Browns', 'Home Fries', 'Breakfast Burrito', 'Breakfast Sandwich', 'Egg McMuffin', 'Toast', 'Buttered Toast', 'Bagel', 'English Muffin', 'Biscuits and Gravy', 'Grits', 'Cream of Wheat', 'Huevos Rancheros', 'Chilaquiles', 'Shakshuka', 'Frittata', 'Quiche', 'Eggs Benedict', 'Steak and Eggs', 'Cornded Beef Hash', 'Corned Beef Hash', 'Crepes', 'Dutch Baby', 'Blintzes', 'Latkes', 'Cinnamon Roll', 'Croissant', 'Scone', 'Muffin', 'Pop-Tart', 'Toaster Strudel', 'Congee', 'Jook', 'Miso Soup', 'Tamagoyaki', 'Dim Sum', 'Baozi', 'Banh Mi', 'Arepa', 'Pupusa', 'Gallo Pinto', 'Full English Breakfast', 'Black Pudding', 'Baked Beans', 'Kippers', 'Kedgeree', 'Menemen', 'Ful Medames', 'Idli', 'Dosa', 'Upma', 'Poha', 'Paratha', 'Aloo Paratha', 'Halwa Puri', 'Chana Masala', 'Nihari', 'Tacos', 'Breakfast Tacos', 'Migas', 'Kolache', 'Beignet', 'Churros', 'Hot Chocolate', 'Coffee'], 's')
  ],
  'Name a reptile': [
    ...T(['Snake', 'Turtle', 'Tortoise', 'Crocodile', 'Alligator', 'Lizard', 'Iguana', 'Gecko', 'Chameleon', 'Komodo Dragon', 'Cobra', 'King Cobra', 'Python', 'Ball Python', 'Reticulated Python', 'Anaconda', 'Boa Constrictor', 'Rattlesnake', 'Viper', 'Black Mamba', 'Taipan', 'Cottonmouth', 'Copperhead', 'Coral Snake', 'Garter Snake', 'Corn Snake', 'Milk Snake', 'King Snake', 'Sea Snake', 'Sea Turtle', 'Leatherback', 'Loggerhead', 'Green Sea Turtle', 'Hawksbill', 'Snapping Turtle', 'Alligator Snapping Turtle', 'Box Turtle', 'Painted Turtle', 'Red-eared Slider', 'Galapagos Tortoise', 'Sulcata Tortoise', 'Caiman', 'Gharial', 'Bearded Dragon', 'Blue-tongued Skink', 'Skink', 'Monitor Lizard', 'Nile Monitor', 'Savannah Monitor', 'Gila Monster', 'Mexican Beaded Lizard', 'Anole', 'Green Anole', 'Basilisk', 'Jesus Christ Lizard', 'Thorny Devil', 'Frilled Lizard', 'Horned Lizard', 'Uromastyx', 'Tegu', 'Marine Iguana', 'Chuckwalla', 'Glass Lizard', 'Slow Worm', 'Legless Lizard', 'Amphisbaenian', 'Tuatara', 'Leopard Gecko', 'Crested Gecko', 'Tokay Gecko', 'Day Gecko', 'Veiled Chameleon', 'Panther Chameleon'], 's')
  ],
  'Name a famous landmark in London': [
    ...T(['Big Ben', 'Buckingham Palace', 'Tower Bridge', 'Tower of London', 'London Eye', 'Westminster Abbey', 'St. Paul\'s Cathedral', 'British Museum', 'Trafalgar Square', 'Piccadilly Circus', 'Hyde Park', 'Kensington Palace', 'Globe Theatre', 'Shakespeare\'s Globe', 'The Shard', 'Shard', 'Tate Modern', 'National Gallery', 'Natural History Museum', 'Victoria and Albert Museum', 'V&A', 'Science Museum', 'Covent Garden', 'Borough Market', 'Camden Market', 'Harrods', 'Abbey Road', '221B Baker Street', 'Sherlock Holmes Museum', '10 Downing Street', 'Houses of Parliament', 'Palace of Westminster', 'Elizabeth Tower', 'Millennium Bridge', 'London Bridge', 'Waterloo Bridge', 'HMS Belfast', 'Cutty Sark', 'Royal Observatory Greenwich', 'Greenwich Observatory', 'Kew Gardens', 'Hampton Court Palace', 'Wembley Stadium', 'Lord\'s Cricket Ground', 'Wimbledon', 'O2 Arena', 'Royal Albert Hall', 'Madame Tussauds', 'St. James\'s Park', 'Regent\'s Park', 'Primrose Hill', 'Hampstead Heath', 'Highgate Cemetery', 'King\'s Cross', 'Platform 9 3/4', 'Battersea Power Station', '30 St Mary Axe', 'The Gherkin', 'Walkie-Talkie', 'Sky Garden', 'Barbican', 'Leadenhall Market', 'Temple Church', 'Monument to the Great Fire', 'Nelson\'s Column', 'Cleopatra\'s Needle', 'Marble Arch', 'Wellington Arch', 'Speaker\'s Corner', 'Notting Hill', 'Portobello Road'], 's')
  ],
  'Name a video game character who wears a hat or helmet': [
    ...T(['Mario', 'Luigi', 'Link', 'Master Chief', 'Samus', 'Samus Aran', 'Doomguy', 'Doom Slayer', 'Captain Falcon', 'Wario', 'Waluigi', 'Toad', 'Toadette', 'Princess Peach', 'Daisy', 'Rosalina', 'Red', 'Ash Ketchum', 'Ness', 'Lucas', 'Professor Layton', 'Arthur Morgan', 'John Marston', 'Cassidy', 'Reinhardt', 'Mega Man', 'Proto Man', 'Knight', 'Hollow Knight', 'Shovel Knight', 'Raiden', 'Kung Lao', 'Stryker', 'M. Bison', 'Terry Bogard', 'Diddy Kong', 'Funky Kong', 'Cranky Kong', 'Dixie Kong', 'Parappa', 'PaRappa the Rapper', 'Isaac Clarke', 'Big Daddy', 'Subject Delta', 'NCR Ranger', 'Dovahkiin', 'Dragonborn', 'Solaire of Astora', 'Siegmeyer', 'Onion Knight', 'Let Me Solo Her', 'Ghost', 'Simon Riley', 'Captain Price', 'Ezio Auditore', 'Altair', 'Connor Kenway', 'Edward Kenway', '9S', 'Chun-Li', 'Cammy', 'Vivi', 'Black Mage', 'Dr. Eggman', 'Hat Kid', 'Scout', 'Soldier', 'Pyro', 'Demoman', 'Engineer', 'Sniper', 'Spy', 'Captain Olimar', 'Meta Knight', 'King Dedede', 'Bandana Waddle Dee', 'Bowser Jr.', 'Shy Guy', 'Kamek', 'Paper Mario', 'Geno', 'Fox McCloud', 'Falco Lombardi', 'Peppy Hare', 'Slippy Toad', 'Inkling', 'Callie', 'Marie', 'Jin Sakai', 'Scorpion', 'Sub-Zero', 'Shao Kahn', 'Noob Saibot', 'Smoke', 'Reptile', 'Ermac', 'Erron Black', 'Teemo', 'Veigar', 'Caitlyn', 'Twisted Fate', 'Miss Fortune', 'Jhin', 'Braum', 'Jax', 'Kled', 'Tristana', 'Heimerdinger', 'Corki', 'Pantheon', 'Kayle', 'Mordekaiser', 'Sion', 'Nautilus', 'Zero', 'Quote', 'Curly Brace', 'Klonoa', 'Toadsworth', 'Cappy', 'Pauline', 'Crazy Dave', 'Peppino', 'The Noise', 'Guy Spelunky', 'Ana Spelunky', 'Monokuma', 'Frank West', 'Chuck Greene', 'Viewtiful Joe', 'Maxwell', 'Scribblenauts Maxwell', 'Sly Cooper', 'Carmelita Fox', 'Garrett', 'Corvo Attano', 'Clementine', 'Kenny', 'B.J. Blazkowicz', 'Duke Nukem', 'Richter Belmont', 'Alucard', 'Simon Belmont', 'Gordon Freeman'], 's'),
    ...T(['Plague Knight', 'Specter Knight', 'King Knight', 'Shield Knight', 'Toadsworth', 'Goombella', 'Admiral Bobbery', 'Professor E. Gadd', 'Tingle', 'Vaati', 'Skull Kid', 'Midna', 'Zant', 'Meta Ridley', 'Dark Samus', 'Sir Arthur', 'Ghouls \'n Ghosts Arthur', 'Bomberman', 'Dig Dug', 'Taizo Hori', 'Q*bert', 'Captain Commando', 'Strider Hiryu', 'Bionic Commando', 'Ryu Hayabusa', 'Joe Musashi', 'Shinobi', 'Commander Keen', 'Caleb', 'Lo Wang', 'Postal Dude', 'Heavy', 'Medic', 'Courier Six', 'Joshua Graham', 'Ulysses', 'Malenia', 'Blaidd', 'Ranni', 'Radahn', 'Vyke', 'Yhorm', 'Artorius', 'Artorias', 'Ornstein', 'Smough', 'Lautrec', 'Patches', 'Havel the Rock', 'Gundyr', 'Genichiro', 'Isshin', 'Owl', 'Lady Maria', 'Hunter', 'Gehrman', 'Eileen the Crow', 'Micolash', 'Alfred'], 'r')
  ]};
