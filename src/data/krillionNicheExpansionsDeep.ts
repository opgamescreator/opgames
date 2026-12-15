import { CompactAnswerTuple } from './krillionTypes';

type TierCode = CompactAnswerTuple[1];
const T = (list: string[], code: TierCode): CompactAnswerTuple[] =>
  list.map(w => [w, code]);

/**
 * Deep second-wave answer expansion covering:
 * 1) Missing aliases / common forms / omitted entries in official-bank.json prompts
 * 2) Massive expansions for under-populated (< 60) open-ended & filmography/sports/geo prompts
 */
export const NICHE_EXPANSIONS_DEEP: Record<string, CompactAnswerTuple[]> = {
  // === OFFICIAL BANK PROMPTS (missing obvious forms, variants & deep cuts) ===
  'Name a desert': [
    ...T([
      'Sahara Desert', 'Gobi Desert', 'Mojave Desert', 'Kalahari Desert', 'Atacama Desert',
      'Namib Desert', 'Negev Desert', 'Sinai Desert', 'Taklamakan Desert', 'Karakum Desert',
      'Kyzylkum Desert', 'Patagonian Desert', 'Arabian', 'Thar', 'Sonoran', 'Chihuahuan',
      'Great Basin', 'Great Victoria', 'Great Sandy', 'White Sands Desert', 'Dasht-e Kavir',
      'Lut Desert', 'Kavir Desert', 'Registan', 'Simpson', 'Gibson', 'Tanami',
      'Strzelecki', 'Rub al Khali', 'Empty Quarter', 'Syrian', 'Judean', 'Nubian',
      'Libyan', 'Western Desert', 'Eastern Desert', 'Danakil', 'Chalbi', 'Ogaden',
      'Tanezrouft', 'Tenere', 'Grand Erg Oriental', 'Grand Erg Occidental', 'Erg Chebbi',
      'Bledow Desert', 'Tabernas', 'Oleshky Sands', 'Accona', 'Deliblato Sands',
      'Tottori Sand Dunes', 'Carcross Desert', 'Chara Sands', 'Ryn', 'Betpak-Dala',
      'Muyunkum', 'Saryesik-Atyrau', 'Lop Desert', 'Kumtag Desert', 'Tengger',
      'Badain Jaran', 'Mu Us Desert', 'Kubuqi Desert', 'Gurbantunggut', 'Ulan Buh',
      'Qaidam Basin', 'Dungeness', 'Ka\'u Desert', 'Yuma Desert', 'Colorado',
      'Anza-Borrego', 'Salton Sink', 'Owyhee', 'Alvord', 'Black Rock', 'Smoke Creek',
      'Escalante Desert', 'Sevier Desert', 'Tule Desert', 'Lechuguilla Desert',
      'Vizcaino Desert', 'Altar Desert', 'Gran Desierto de Altar', 'La Guajira',
      'Tatacoa Desert', 'Sechura', 'Nazca Desert', 'Monte', 'Siloli Desert',
      'Salvador Dali Desert', 'Antarctica', 'Arctic'
    ], 's')
  ],
  'Name a country that shares a land border with Germany': [
    ...T(['Czech Republic', 'Holland', 'The Netherlands', 'Luxemburg'], 's')
  ],
  'Name a country with a J, Q, X, or Z in its name': [
    ...T([
      'Czechia', 'Azerbaijan', 'Brazil', 'Mexico', 'Iraq', 'Qatar', 'Japan', 'Jamaica',
      'Jordan', 'Djibouti', 'Fiji', 'Equatorial Guinea', 'Kazakhstan', 'Kyrgyzstan',
      'Tajikistan', 'Uzbekistan', 'Luxembourg', 'Switzerland', 'Mozambique', 'Tanzania',
      'Zambia', 'Zimbabwe', 'New Zealand', 'Belize', 'Venezuela', 'Bosnia and Herzegovina'
    ], 's')
  ],
  'Name a country whose flag includes at least one star': [
    ...T([
      'Democratic Republic of the Congo', 'DRC', 'East Timor', 'Cabo Verde',
      'United States of America', 'Burma', 'Cook Islands', 'Niue', 'Puerto Rico',
      'Hong Kong', 'Taiwan', 'Republic of China', 'Falkland Islands',
      'Federated States of Micronesia', 'Northern Mariana Islands',
      'St. Kitts and Nevis', 'Sao Tome & Principe', 'Bosnia & Herzegovina'
    ], 's')
  ],
  'Name a country whose English name contains J, K, or V': [
    ...T([
      'Cabo Verde', 'Côte d\'Ivoire', 'Vatican', 'Holy See (Vatican City)',
      'Slovak Republic', 'Republic of Korea', 'DPRK', 'Democratic People\'s Republic of Korea',
      'United Kingdom of Great Britain and Northern Ireland', 'Maldives', 'Svalbard',
      'Saint Vincent & the Grenadines', 'Saint Kitts & Nevis'
    ], 's')
  ],
  'Name an island country': [
    ...T([
      'Cape Verde', 'East Timor', 'Great Britain', 'Britain', 'England', 'Scotland',
      'Wales', 'Northern Ireland', 'São Tomé and Príncipe', 'Federated States of Micronesia',
      'St. Lucia', 'St. Vincent and the Grenadines', 'St. Kitts and Nevis', 'Papua',
      'Trinidad & Tobago', 'Antigua & Barbuda', 'UK', 'Cook Islands', 'Niue'
    ], 's')
  ],
  'Name a country in Africa': [
    ...T([
      'DRC', 'DR Congo', 'Congo', 'Congo-Kinshasa', 'Congo-Brazzaville',
      'Côte d\'Ivoire', 'Cote d\'Ivoire', 'Cape Verde', 'Swaziland', 'The Gambia',
      'São Tomé', 'Sao Tome', 'Central African Rep.', 'Somaliland', 'Reunion',
      'St. Helena', 'Zanzibar'
    ], 's')
  ],
  'Name a national capital that is not its country’s largest city': [
    ...T([
      'Washington', 'Washington DC', 'Nur-Sultan', 'Nursultan', 'Nay Pyi Taw',
      'Sri Jayawardenepura Kotte', 'Kotte', 'Den Haag', 'Brasília', 'New Delhi',
      'Santo Domingo? no', 'Port-of-Spain', 'Capital of South Africa'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a country that has won the men\'s soccer World Cup': [
    ...T(['West Germany', 'Brasil', 'U.K.? no', 'Great Britain'].filter(x => !x.includes('?')), 's')
  ],
  'Name a tennis player who has held the ATP or WTA No. 1 singles ranking (through 2025)': [
    ...T([
      'Ashleigh Barty', 'Justine Henin-Hardenne', 'Arantxa Sanchez', 'Iga Swiatek',
      'Garbine Muguruza', 'Karolina Pliskova', 'Bjorn Borg', 'Ilie Nastase',
      'Marcelo Rios', 'Carlos Moya', 'Luka? no', 'John Patrick McEnroe',
      'Chris Evert Lloyd', 'Evonne Goolagong Cawley'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a sport contested at the Winter Olympics': [
    ...T([
      'Bobsleigh', 'Hockey', 'Ice hockey', 'Snowboard', 'Alpine', 'Cross-country',
      'Freestyle', 'Moguls', 'Aerials', 'Ski cross', 'Slopestyle', 'Halfpipe',
      'Big air', 'Giant slalom', 'Slalom', 'Super-G', 'Downhill', 'Combined',
      'Figure skating', 'Ice dancing', 'Pairs', 'Short track', 'Long track speed skating',
      'Nordic combined', 'Ski jump', 'Skeleton', 'Luge', 'Biathlon', 'Curling',
      'Synchronized skating? no'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a sports trophy': [
    ...T([
      'Vince Lombardi Trophy', 'FIFA World Cup Trophy', 'UEFA Champions League Trophy',
      'Larry O\'Brien Championship Trophy', 'Commissioners Trophy', 'Commissioner Trophy',
      'World Series Trophy', 'Super Bowl Trophy', 'Heisman', 'Borg-Warner',
      'Wanemaker Trophy', 'Auld Mug', 'Paul Brown Trophy', 'George S. Halas Trophy',
      'Walter Payton Man of the Year? no', 'Lady Byng Memorial Trophy', 'Lady Byng Trophy',
      'James Norris Memorial Trophy', 'Frank J. Selke Trophy', 'Vezina', 'Art Ross',
      'Hart Memorial Trophy', 'Calder Memorial Trophy', 'Ted Lindsay Award',
      'Jack Adams Award', 'Bill Masterton Trophy', 'Stanley Cup Trophy',
      'Euro Championship Trophy', 'Europa League', 'Premier League Cup',
      'Carabao Cup', 'EFL Cup', 'Scottish Premiership Trophy', 'Copa del Rey',
      'Coppa Italia', 'Scudetto', 'Meisterschale', 'Coupe Suzanne Lenglen',
      'Coupe des Mousquetaires', 'Musketeers\' Cup', 'Norman Brookes Cup',
      'Vince Lombardi', 'Lombardi', 'O\'Brien Trophy', 'Champions Trophy'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a pitch a baseball pitcher can throw': [
    ...T([
      'Four-seamer', 'Four seam fastball', 'Four seam', '4-seam fastball', '4-seam',
      'Two-seamer', 'Two seam fastball', 'Two seam', '2-seam fastball', '2-seam',
      'Split-finger fastball', 'Split-finger', 'Split finger', 'Circle changeup',
      '12-6 curveball', '12-6 curve', 'Knuckle curveball', 'Cut fastball',
      'Sinking fastball', 'Rising fastball', 'Curve', 'Change', 'Knuckler',
      'Spitter', 'Submarine? no', 'Breaking ball', 'Off-speed pitch',
      'Vulcan change', 'Power curve', 'Slutter', 'Sweeping slider', 'Hard slider',
      'Backdoor slider', 'Frontdoor sinker', 'High cheese', 'Fast ball', 'Curve ball'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name an NBA team': [
    ...T([
      'Lakers', 'Celtics', 'Bulls', 'Warriors', 'Heat', 'Knicks', 'Nets', '76ers', 'Sixers',
      'Spurs', 'Mavericks', 'Mavs', 'Nuggets', 'Bucks', 'Suns', 'Clippers', 'Rockets',
      'Pistons', 'Cavaliers', 'Cavs', 'Raptors', 'Thunder', 'Trail Blazers', 'Blazers',
      'Jazz', 'Kings', 'Timberwolves', 'Wolves', 'Pelicans', 'Grizzlies', 'Hawks',
      'Hornets', 'Pacers', 'Magic', 'Wizards', 'SuperSonics', 'Sonics',
      'LA Lakers', 'LA Clippers', 'NY Knicks', 'GS Warriors', 'OKC Thunder',
      'San Antonio', 'Boston', 'Miami', 'Chicago', 'Golden State', 'New York',
      'New York Nets', 'Kansas City-Omaha Kings', 'Buffalo Braves', 'New Orleans Jazz',
      'Seattle SuperSonics', 'Vancouver Grizzlies'
    ], 's')
  ],
  'Name a Pixar feature film': [
    ...T([
      'Toy Story', 'A Bug\'s Life', 'Toy Story 2', 'Monsters, Inc.', 'Finding Nemo',
      'The Incredibles', 'Cars', 'Ratatouille', 'WALL-E', 'Wall E', 'Up',
      'Toy Story 3', 'Cars 2', 'Brave', 'Monsters University', 'Inside Out',
      'The Good Dinosaur', 'Finding Dory', 'Cars 3', 'Coco', 'Incredibles 2',
      'Toy Story 4', 'Onward', 'Soul', 'Luca', 'Turning Red', 'Lightyear',
      'Elemental', 'Inside Out 2', 'Elio', 'Hoppers', 'Toy Story 5'
    ], 's')
  ],
  'Name an actor who has played James Bond in an official Bond film': [
    ...T(['Connery', 'Lazenby', 'Moore', 'Dalton', 'Brosnan', 'Craig'], 'r')
  ],
  'Name a movie starring Harrison Ford': [
    ...T([
      'A New Hope', 'Star Wars: Episode IV - A New Hope', 'Star Wars Episode IV',
      'Empire Strikes Back', 'Raiders of the Lost Ark', 'Indiana Jones',
      'Indiana Jones and the Raiders of the Lost Ark', 'Dead Heat on a Merry Go Round',
      'Zabriskie Point', 'Getting Straight', 'American Graffiti', 'The Conversation',
      'Heroes', 'Force 10 from Navarone', 'Hanover Street', 'The Frisco Kid',
      'More American Graffiti', 'Apocalypse Now', 'Blade Runner', 'Witness',
      'The Mosquito Coast', 'Frantic', 'Working Girl', 'Presumed Innocent',
      'Regarding Henry', 'Patriot Games', 'The Fugitive', 'Clear and Present Danger',
      'Sabrina', 'The Devil\'s Own', 'Air Force One', 'Six Days Seven Nights',
      'Random Hearts', 'What Lies Beneath', 'K-19: The Widowmaker', 'K-19',
      'Hollywood Homicide', 'Firewall', 'Crossing Over', 'Extraordinary Measures',
      'Morning Glory', 'Cowboys and Aliens', '42', 'Ender\'s Game', 'Paranoia',
      'Anchorman 2', 'The Expendables 3', 'The Age of Adaline', 'The Secret Life of Pets 2',
      'The Call of the Wild', 'Indiana Jones 5', 'Captain America: Brave New World',
      'Thunderbolts*', 'Indiana Jones 4'
    ], 's')
  ],
  'Name a movie starring Samuel L. Jackson': [
    ...T([
      'Coming to America', 'Do the Right Thing', 'School Daze', 'Sea of Love',
      'Goodfellas', 'Mo\' Better Blues', 'Jungle Fever', 'Patriot Games', 'Juice',
      'White Sands', 'Loaded Weapon 1', 'Menace II Society', 'Jurassic Park',
      'True Romance', 'Fresh', 'Pulp Fiction', 'Losing Isaiah', 'Die Hard with a Vengeance',
      'Kiss of Death', 'The Great White Hype', 'A Time to Kill', 'Hard Eight',
      'The Long Kiss Goodnight', '187', 'Eve\'s Bayou', 'Jackie Brown', 'Sphere',
      'The Negotiator', 'The Red Violin', 'Star Wars: The Phantom Menace', 'Deep Blue Sea',
      'Rules of Engagement', 'Shaft', 'Unbreakable', 'The Caveman\'s Valentine',
      'Formula 51', 'The 51st State', 'Changing Lanes', 'xXx', 'Basic', 'S.W.A.T.',
      'Twisted', 'Kill Bill: Volume 2', 'The Incredibles', 'Coach Carter',
      'xXx: State of the Union', 'The Man', 'Freedomland', 'Snakes on a Plane',
      'Black Snake Moan', 'Home of the Brave', '1408', 'Resurrecting the Champ',
      'Jumper', 'Iron Man', 'Star Wars: The Clone Wars', 'Lakeview Terrace',
      'Soul Men', 'The Spirit', 'Inglourious Basterds', 'Iron Man 2', 'The Other Guys',
      'Thor', 'Captain America: The First Avenger', 'The Avengers', 'Meeting Evil',
      'Django Unchained', 'Turbo', 'Oldboy', 'RoboCop',
      'Captain America: The Winter Soldier', 'Kingsman: The Secret Service',
      'Big Game', 'Avengers: Age of Ultron', 'Chi-Raq', 'The Hateful Eight',
      'The Legend of Tarzan', 'Cell', 'Miss Peregrine\'s Home for Peculiar Children',
      'Kong: Skull Island', 'The Hitman\'s Bodyguard', 'Incredibles 2', 'Glass',
      'Captain Marvel', 'Avengers: Endgame', 'Spider-Man: Far From Home',
      'The Banker', 'Spiral', 'The Protege', 'Hitman\'s Wife\'s Bodyguard',
      'Paws of Fury: The Legend of Hank', 'The Marvels', 'Argylle',
      'The Garfield Movie', 'The Piano Lesson', 'Damaged', 'The Kill Room'
    ], 's')
  ],
  'Name a western movie': [
    ...T([
      'Rio Bravo', 'Rio Lobo', 'Rio Grande', 'The Cowboys', 'She Wore a Yellow Ribbon',
      'Fort Apache', 'The Quiet Man? no', 'The Ox-Bow Incident', 'The Gunfighter',
      'Johnny Guitar', 'The Treasure of the Sierra Madre', 'Winchester \'73',
      'The Naked Spur', 'Westworld', 'Blazing Saddles', 'Young Guns', 'Young Guns II',
      'Silverado', 'Tombstone', 'Wyatt Earp', 'The Quick and the Dead',
      'Bone Tomahawk', 'Hidalgo', 'The Proposition', 'The Homesman', 'Hostiles',
      'Slow West', 'Appaloosa', 'Open Range', '3:10 to Yuma', 'The Assassination of Jesse James',
      'No Country for Old Men', 'Hell or High Water', 'True Grit', 'Unforgiven',
      'Dances with Wolves', 'The Outlaw Josey Wales', 'High Plains Drifter',
      'Pale Rider', 'A Fistful of Dollars', 'For a Few Dollars More',
      'The Good the Bad and the Ugly', 'Once Upon a Time in the West',
      'The Wild Bunch', 'Butch Cassidy and the Sundance Kid', 'High Noon', 'Shane',
      'Stagecoach', 'The Searchers', 'The Man Who Shot Liberty Valance', 'Red River',
      'El Dorado', 'McLintock!', 'Chisum', 'Big Jake', 'The Shootist', 'True Grit',
      'Rooster Cogburn', 'The Sons of Katie Elder', 'Two Mules for Sister Sara',
      'Joe Kidd', 'The Missouri Breaks', 'Jeremiah Johnson', 'Little Big Man',
      'Cat Ballou', 'McCabe & Mrs. Miller', 'Pat Garrett and Billy the Kid',
      'Bad Day at Black Rock', 'Gunfight at the O.K. Corral', 'The Magnificent Seven',
      'Django', 'Django Unchained', 'The Hateful Eight', 'Killers of the Flower Moon',
      'The Power of the Dog', 'The Ballad of Buster Scruggs', 'Rango',
      'An American Tail: Fievel Goes West', 'Fievel Goes West', 'Back to the Future 3',
      'Back to the Future Part 3', 'Maverick', 'City Slickers', 'Wild Wild West',
      'Shanghai Noon', 'Cowboys & Aliens', 'Lone Ranger', 'Quigley Down Under',
      'Lightning Jack', 'Rustlers\' Rhapsody', 'Lone Star', 'Hud', 'The Misfits',
      'El Topo', 'The Great Silence', 'They Call Me Trinity', 'Trinity Is Still My Name',
      'The Long Riders', 'The Revenant', 'Horizon', 'Old Henry', 'News of the World',
      'Brimstone', 'The Missing', 'Seraphim Falls', 'Meek\'s Cutoff', 'First Cow',
      'The Harder They Fall', 'Buster Scruggs', 'A Million Ways to Die in the West',
      'Dead Man', 'Heaven\'s Gate', 'My Darling Clementine', 'Destry Rides Again',
      'Giant', 'The Big Country', 'How the West Was Won', 'The Alamo', 'Paint Your Wagon',
      'The Culpepper Cattle Co.', 'Hombre', 'Posse', 'Bad Girls', 'Cimarron'
    ].filter(x => !x.includes('?')), 's')
  ],

  // === UNDER-POPULATED CUSTOM PROMPTS (Closed + Semi-Closed + Open-Ended) ===
  'Name a country whose flag is ONLY red and white (two colors total)': [
    ...T([
      'Austria', 'Bahrain', 'Canada', 'Denmark', 'Georgia', 'Greenland',
      'Indonesia', 'Japan', 'Latvia', 'Monaco', 'Peru', 'Poland',
      'Qatar', 'Singapore', 'Switzerland', 'Tonga', 'Tunisia', 'Turkey', 'Türkiye',
      'England', 'Malta'
    ], 's')
  ],
  'Name a Pixar or Disney movie featuring talking vehicles or toys': [
    ...T([
      'Toy Story', 'Toy Story 2', 'Toy Story 3', 'Toy Story 4', 'Toy Story 5',
      'Lightyear', 'Cars', 'Cars 2', 'Cars 3', 'Planes', 'Planes: Fire & Rescue',
      'The Brave Little Toaster', 'The Brave Little Toaster Goes to Mars',
      'The Brave Little Toaster to the Rescue', 'The Love Bug', 'Herbie Rides Again',
      'Herbie Goes to Monte Carlo', 'Herbie Goes Bananas', 'Herbie: Fully Loaded',
      'Susie the Little Blue Coupe', 'Pedro', 'Casey Bats Again? no',
      'The Steadfast Tin Soldier', 'Pinocchio', 'Wreck-It Ralph', 'Ralph Breaks the Internet'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a Disney princess movie': [
    ...T([
      'Snow White and the Seven Dwarfs', 'Snow White', 'Cinderella', 'Sleeping Beauty',
      'The Little Mermaid', 'Beauty and the Beast', 'Aladdin', 'Pocahontas',
      'Mulan', 'The Princess and the Frog', 'Tangled', 'Brave', 'Frozen', 'Frozen 2',
      'Frozen II', 'Moana', 'Moana 2', 'Raya and the Last Dragon',
      'The Little Mermaid (2023)', 'Beauty and the Beast (2017)', 'Cinderella (2015)',
      'Aladdin (2019)', 'Mulan (2020)', 'Snow White (2025)', 'Enchanted',
      'Disenchanted', 'The Princess Diaries', 'The Princess Diaries 2', 'Wish', 'Encanto'
    ], 's')
  ],
  'Name a movie directed by Bong Joon-ho or Hayao Miyazaki': [
    ...T([
      'Parasite', 'Snowpiercer', 'Memories of Murder', 'The Host', 'Okja',
      'Mother', 'Barking Dogs Never Bite', 'Mickey 17', 'Gisaengchung',
      'Spirited Away', 'My Neighbor Totoro', 'Princess Mononoke',
      'Howl\'s Moving Castle', 'Kiki\'s Delivery Service', 'Ponyo',
      'Nausicaä of the Valley of the Wind', 'Nausicaa of the Valley of the Wind',
      'Castle in the Sky', 'Laputa: Castle in the Sky', 'Porco Rosso',
      'The Wind Rises', 'The Boy and the Heron', 'The Castle of Cagliostro',
      'Lupin III: The Castle of Cagliostro', 'Sen to Chihiro no Kamikakushi',
      'Mononoke-hime', 'Tonari no Totoro'
    ], 's')
  ],
  'Name a movie starring Florence Pugh or Zendaya': [
    ...T([
      'Dune', 'Dune: Part One', 'Dune: Part Two', 'Dune 2',
      'Spider-Man: Homecoming', 'Spider-Man: Far From Home', 'Spider-Man: No Way Home',
      'Challengers', 'The Greatest Showman', 'Malcolm & Marie', 'Smallfoot',
      'Space Jam: A New Legacy', 'Zapped', 'Frenemies', 'Duck Duck Goose',
      'The Drama', 'Midsommar', 'Little Women', 'Black Widow', 'Oppenheimer',
      'Don\'t Worry Darling', 'Puss in Boots: The Last Wish',
      'Fighting with My Family', 'Lady Macbeth', 'The Wonder', 'A Good Person',
      'We Live in Time', 'Thunderbolts', 'Thunderbolts*', 'Outlaw King',
      'The Falling', 'The Commuter', 'Malevolent', 'King Lear', 'Marcella'
    ], 's')
  ],
  'Name a movie starring Margot Robbie': [
    ...T([
      'Barbie', 'The Wolf of Wall Street', 'Once Upon a Time in Hollywood', 'I, Tonya',
      'Suicide Squad', 'The Suicide Squad', 'Birds of Prey', 'Bombshell',
      'Babylon', 'Asteroid City', 'Amsterdam', 'Focus', 'About Time',
      'The Big Short', 'Whiskey Tango Foxtrot', 'The Legend of Tarzan',
      'Mary Queen of Scots', 'Peter Rabbit', 'Peter Rabbit 2', 'Goodbye Christopher Robin',
      'Suite Française', 'Suite Francaise', 'Terminal', 'Dreamland', 'Z for Zachariah',
      'Violent Talent', 'Vigilante', 'I.C.U.', 'My Old Ass',
      'A Big Bold Beautiful Journey', 'Wuthering Heights', 'Saltburn? no'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a movie starring Ryan Gosling': [
    ...T([
      'La La Land', 'Barbie', 'Drive', 'Blade Runner 2049', 'The Notebook',
      'The Nice Guys', 'The Fall Guy', 'Crazy, Stupid, Love', 'Blue Valentine',
      'The Place Beyond the Pines', 'Half Nelson', 'Lars and the Real Girl',
      'The Big Short', 'First Man', 'Only God Forgives', 'The Ides of March',
      'Fracture', 'Remember the Titans', 'Stay', 'Murder by Numbers',
      'The Believer', 'The United States of Leland', 'All Good Things',
      'Gangster Squad', 'The Gray Man', 'Song to Song', 'The Slaughter Rule',
      'Project Hail Mary', 'Frankenstein\'s Castle? no'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a movie starring Leonardo DiCaprio': [
    ...T([
      'Titanic', 'Inception', 'The Wolf of Wall Street', 'The Revenant',
      'Once Upon a Time in Hollywood', 'The Departed', 'Shutter Island',
      'Catch Me If You Can', 'Django Unchained', 'The Great Gatsby',
      'Killers of the Flower Moon', 'Don\'t Look Up', 'Blood Diamond',
      'Gangs of New York', 'The Aviator', 'Revolutionary Road', 'Body of Lies',
      'The Beach', 'Romeo + Juliet', 'Romeo and Juliet', 'What\'s Eating Gilbert Grape',
      'The Basketball Diaries', 'This Boy\'s Life', 'Marvin\'s Room',
      'The Quick and the Dead', 'Total Eclipse', 'Celebrity',
      'The Man in the Iron Mask', 'J. Edgar', 'Poison Ivy', 'Critters 3',
      'One Battle After Another'
    ], 's')
  ],
  'Name a movie starring Emma Stone': [
    ...T([
      'La La Land', 'Easy A', 'Poor Things', 'Cruella', 'The Favourite',
      'Superbad', 'Zombieland', 'Zombieland: Double Tap', 'Birdman',
      'Crazy, Stupid, Love', 'The Help', 'The Amazing Spider-Man',
      'The Amazing Spider-Man 2', 'The Croods', 'The Croods: A New Age',
      'Battle of the Sexes', 'Kinds of Kindness', 'Gangster Squad',
      'Magic in the Moonlight', 'Irrational Man', 'Aloha', 'Movie 43',
      'Paper Man', 'Ghosts of Girlfriends Past', 'The House Bunny',
      'The Rocker', 'Friends with Benefits', 'Marmaduke', 'Eddington', 'Bugonia'
    ], 's')
  ],
  'Name a movie starring Joaquin Phoenix': [
    ...T([
      'Joker', 'Joker: Folie à Deux', 'Gladiator', 'Her', 'Walk the Line',
      'The Master', 'Signs', 'The Village', 'Beau Is Afraid', 'Napoleon',
      'You Were Never Really Here', 'Inherent Vice', 'The Sisters Brothers',
      'C\'mon C\'mon', 'Mary Magdalene', 'Don\'t Worry, He Won\'t Get Far on Foot',
      'Irrational Man', 'Two Lovers', 'We Own the Night', 'Reservation Road',
      'Hotel Rwanda', 'Ladder 49', 'Brother Bear', 'Buffalo Soldiers',
      'Quills', 'The Yards', '8mm', 'Return to Paradise', 'Clay Pigeons',
      'U Turn', 'Inventing the Abbotts', 'To Die For', 'Parenthood',
      'SpaceCamp', 'Russkies', 'I\'m Still Here', 'Eddington'
    ], 's')
  ],
  'Name a movie starring Anne Hathaway': [
    ...T([
      'The Princess Diaries', 'The Princess Diaries 2', 'The Devil Wears Prada',
      'Interstellar', 'Les Misérables', 'Les Miserables', 'The Dark Knight Rises',
      'Ocean\'s 8', 'Ocean\'s Eight', 'Rachel Getting Married', 'Brokeback Mountain',
      'Ella Enchanted', 'Hoodwinked!', 'Becoming Jane', 'Get Smart',
      'Bride Wars', 'Alice in Wonderland', 'Alice Through the Looking Glass',
      'Valentine\'s Day', 'Love & Other Drugs', 'Rio', 'Rio 2',
      'One Day', 'The Intern', 'Colossal', 'The Hustle', 'Serenity',
      'Dark Waters', 'The Witches', 'Locked Down', 'Armageddon Time',
      'Eileen', 'She Came to Me', 'The Idea of You', 'Mothers\' Instinct',
      'Havoc', 'Nicholas Nickleby', 'The Other Side of Heaven', 'Song One',
      'Passenger? no', 'Passengers', 'Don Jon', 'Modern Love? no', 'The Odyssey'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a movie starring Christian Bale': [
    ...T([
      'Batman Begins', 'The Dark Knight', 'The Dark Knight Rises', 'American Psycho',
      'The Prestige', 'The Fighter', 'American Hustle', 'The Big Short',
      'Ford v Ferrari', 'Vice', 'Empire of the Sun', 'Newsies', 'Little Women',
      'Swing Kids', 'Pocahontas', 'Velvet Goldmine', 'Shaft', 'Reign of Fire',
      'Equilibrium', 'Laurel Canyon', 'The Machinist', 'Howl\'s Moving Castle',
      'The New World', 'Harsh Times', 'Rescue Dawn', '3:10 to Yuma', 'I\'m Not There',
      'Terminator Salvation', 'Public Enemies', 'The Flowers of War',
      'Out of the Furnace', 'Exodus: Gods and Kings', 'Knight of Cups',
      'The Promise', 'Hostiles', 'Mowgli: Legend of the Jungle',
      'Thor: Love and Thunder', 'Amsterdam', 'The Pale Blue Eye',
      'The Boy and the Heron', 'Treasure Island', 'Henry V', 'A Midsummer Night\'s Dream'
    ], 's')
  ],
  'Name a movie starring Tom Cruise': [
    ...T([
      'Top Gun', 'Top Gun: Maverick', 'Mission: Impossible',
      'Mission: Impossible 2', 'Mission: Impossible III', 'Mission: Impossible - Ghost Protocol',
      'Mission: Impossible - Rogue Nation', 'Mission: Impossible - Fallout',
      'Mission: Impossible - Dead Reckoning', 'Mission: Impossible - The Final Reckoning',
      'Risky Business', 'Rain Man', 'Jerry Maguire', 'A Few Good Men',
      'Edge of Tomorrow', 'Minority Report', 'Collateral', 'The Last Samurai',
      'Eyes Wide Shut', 'Magnolia', 'Interview with the Vampire', 'Vanilla Sky',
      'War of the Worlds', 'Tropic Thunder', 'Jack Reacher',
      'Jack Reacher: Never Go Back', 'Oblivion', 'American Made',
      'Knight and Day', 'Valkyrie', 'Rock of Ages', 'The Mummy',
      'Cocktail', 'Days of Thunder', 'The Firm', 'Born on the Fourth of July',
      'The Color of Money', 'Far and Away', 'Legend', 'All the Right Moves',
      'The Outsiders', 'Taps', 'Endless Love', 'Losin\' It', 'Lions for Lambs', 'Austin Powers in Goldmember'
    ], 's')
  ],
  'Name a movie starring Scarlett Johansson': [
    ...T([
      'Lost in Translation', 'The Avengers', 'Avengers: Age of Ultron',
      'Avengers: Infinity War', 'Avengers: Endgame', 'Black Widow',
      'Iron Man 2', 'Captain America: The Winter Soldier', 'Captain America: Civil War',
      'Marriage Story', 'Jojo Rabbit', 'Her', 'Lucy', 'Under the Skin',
      'The Prestige', 'Match Point', 'Vicky Cristina Barcelona', 'Scoop',
      'Girl with a Pearl Earring', 'Ghost World', 'The Horse Whisperer',
      'Home Alone 3', 'Eight Legged Freaks', 'The Island', 'The Black Dahlia',
      'The Nanny Diaries', 'The Other Boleyn Girl', 'The Spirit',
      'He\'s Just Not That Into You', 'We Bought a Zoo', 'Hitchcock',
      'Don Jon', 'Chef', 'The Jungle Book', 'Hail, Caesar!', 'Sing', 'Sing 2',
      'Ghost in the Shell', 'Rough Night', 'Isle of Dogs', 'Asteroid City',
      'Fly Me to the Moon', 'Transformers One', 'Jurassic World Rebirth', 'North'
    ], 's')
  ],
  'Name a movie starring Meryl Streep': [
    ...T([
      'The Devil Wears Prada', 'Mamma Mia!', 'Mamma Mia! Here We Go Again',
      'Sophie\'s Choice', 'Kramer vs. Kramer', 'Out of Africa', 'The Iron Lady',
      'Julie & Julia', 'Doubt', 'Adaptation', 'The Bridges of Madison County',
      'Death Becomes Her', 'Postcards from the Edge', 'Silkwood', 'The Deer Hunter',
      'Manhattan', 'The French Lieutenant\'s Woman', 'A Cry in the Dark',
      'Defending Your Life', 'The River Wild', 'Marvin\'s Room', 'One True Thing',
      'Music of the Heart', 'The Hours', 'Stuck on You', 'Lemony Snicket\'s A Series of Unfortunate Events',
      'The Manchurian Candidate', 'Prime', 'A Prairie Home Companion', 'Lions for Lambs',
      'It\'s Complicated', 'Fantastic Mr. Fox', 'Hope Springs', 'August: Osage County',
      'Into the Woods', 'The Giver', 'Ricki and the Flash', 'Suffragette',
      'Florence Foster Jenkins', 'The Post', 'Mary Poppins Returns',
      'Little Women', 'The Laundromat', 'The Prom', 'Let Them All Talk', 'Don\'t Look Up'
    ], 's')
  ],
  'Name a movie starring Dwayne "The Rock" Johnson': [
    ...T([
      'Moana', 'Moana 2', 'Jumanji: Welcome to the Jungle', 'Jumanji: The Next Level',
      'Fast Five', 'Fast & Furious 6', 'Furious 7', 'The Fate of the Furious',
      'Hobbs & Shaw', 'Black Adam', 'Jungle Cruise', 'San Andreas', 'Rampage',
      'Skyscraper', 'Central Intelligence', 'Baywatch', 'The Scorpion King',
      'The Mummy Returns', 'The Rundown', 'Walking Tall', 'Be Cool', 'Doom',
      'Gridiron Gang', 'Southland Tales', 'The Game Plan', 'Get Smart',
      'Race to Witch Mountain', 'Planet 51', 'Tooth Fairy', 'The Other Guys',
      'Faster', 'Journey 2: The Mysterious Island', 'Snitch', 'G.I. Joe: Retaliation',
      'Pain & Gain', 'Empire State', 'Hercules', 'Fighting with My Family',
      'Red Notice', 'DC League of Super-Pets', 'Red One', 'The Smashing Machine'
    ], 's')
  ],
  'Name a movie starring Keanu Reeves': [
    ...T([
      'The Matrix', 'The Matrix Reloaded', 'The Matrix Revolutions', 'The Matrix Resurrections',
      'John Wick', 'John Wick: Chapter 2', 'John Wick: Chapter 3', 'John Wick: Chapter 4',
      'Speed', 'Point Break', 'Bill & Ted\'s Excellent Adventure',
      'Bill & Ted\'s Bogus Journey', 'Bill & Ted Face the Music', 'Constantine',
      'The Devil\'s Advocate', 'Bram Stoker\'s Dracula', 'My Own Private Idaho',
      'Dangerous Liaisons', 'Parenthood', 'Little Buddha', 'A Walk in the Clouds',
      'Johnny Mnemonic', 'Chain Reaction', 'The Replacements', 'The Watcher',
      'The Gift', 'Sweet November', 'Hardball', 'Something\'s Gotta Give',
      'Thumbsucker', 'A Scanner Darkly', 'The Lake House', 'Street Kings',
      'The Day the Earth Stood Still', '47 Ronin', 'Man of Tai Chi',
      'Knock Knock', 'The Neon Demon', 'Always Be My Maybe', 'Toy Story 4',
      'The SpongeBob Movie: Sponge on the Run', 'DC League of Super-Pets',
      'Sonic the Hedgehog 3', 'River\'s Edge', 'Much Ado About Nothing', 'Ballerina'
    ], 's')
  ],
  'Name a movie starring Denzel Washington': [
    ...T([
      'Training Day', 'Malcolm X', 'Glory', 'Remember the Titans', 'Man on Fire',
      'American Gangster', 'The Equalizer', 'The Equalizer 2', 'The Equalizer 3',
      'Flight', 'Fences', 'Philadelphia', 'The Hurricane', 'Crimson Tide',
      'Inside Man', 'The Book of Eli', 'Deja Vu', 'Unstoppable', '2 Guns',
      'Safe House', 'The Taking of Pelham 123', 'The Pelham 123', 'The Pelican Brief',
      'John Q', 'Antwone Fisher', 'Out of Time', 'The Manchurian Candidate',
      'The Great Debaters', 'The Magnificent Seven', 'Roman J. Israel, Esq.',
      'The Tragedy of Macbeth', 'The Little Things', 'Gladiator II', 'Gladiator 2',
      'Cry Freedom', 'The Mighty Quinn', 'Mo\' Better Blues', 'Mississippi Masala',
      'Much Ado About Nothing', 'Devil in a Blue Dress', 'Virtuosity',
      'Courage Under Fire', 'The Preacher\'s Wife', 'Fallen', 'He Got Game',
      'The Siege', 'The Bone Collector', 'Carbon Copy', 'A Soldier\'s Story', 'Power'
    ], 's')
  ],
  'Name a movie starring Tom Hanks': [
    ...T([
      'Toy Story', 'Toy Story 2', 'Toy Story 3', 'Toy Story 4', 'Forrest Gump',
      'Saving Private Ryan', 'Cast Away', 'The Green Mile', 'Apollo 13', 'Big',
      'Sleepless in Seattle', 'You\'ve Got Mail', 'Catch Me If You Can',
      'The Da Vinci Code', 'Angels & Demons', 'Inferno', 'Captain Phillips',
      'Sully', 'Philadelphia', 'A League of Their Own', 'The Terminal',
      'Road to Perdition', 'Bridge of Spies', 'The Polar Express', 'Splash',
      'Bachelor Party', 'The Man with One Red Shoe', 'Volunteers', 'The Money Pit',
      'Nothing in Common', 'Dragnet', 'Punchline', 'The \'Burbs', 'Turner & Hooch',
      'Joe Versus the Volcano', 'The Bonfire of the Vanities', 'Radio Flyer',
      'That Thing You Do!', 'Charlie Wilson\'s War', 'The Ladykillers',
      'Extremely Loud & Incredibly Close', 'Cloud Atlas', 'Saving Mr. Banks',
      'A Hologram for the King', 'The Circle', 'The Post',
      'A Beautiful Day in the Neighborhood', 'Greyhound', 'News of the World',
      'Finch', 'Elvis', 'Pinocchio', 'A Man Called Otto', 'Asteroid City', 'Here',
      'The Simpsons Movie', 'Larry Crowne'
    ], 's')
  ],
  'Name a movie directed by Martin Scorsese': [
    ...T([
      'Goodfellas', 'Taxi Driver', 'Raging Bull', 'The Departed',
      'The Wolf of Wall Street', 'Casino', 'Gangs of New York', 'Shutter Island',
      'The Irishman', 'Killers of the Flower Moon', 'The King of Comedy',
      'Mean Streets', 'After Hours', 'The Color of Money',
      'The Last Temptation of Christ', 'The Age of Innocence', 'Cape Fear',
      'Bringing Out the Dead', 'The Aviator', 'Hugo', 'Silence',
      'Alice Doesn\'t Live Here Anymore', 'New York, New York', 'Kundun',
      'The Last Waltz', 'Boxcar Bertha', 'Who\'s That Knocking at My Door',
      'Italianamerican', 'Shine a Light', 'George Harrison: Living in the Material World'
    ], 's')
  ],
  'Name a movie directed by Steven Spielberg': [
    ...T([
      'Jaws', 'Jurassic Park', 'The Lost World: Jurassic Park', 'Schindler\'s List',
      'E.T. the Extra-Terrestrial', 'E.T.', 'Saving Private Ryan',
      'Raiders of the Lost Ark', 'Indiana Jones and the Temple of Doom',
      'Indiana Jones and the Last Crusade',
      'Indiana Jones and the Kingdom of the Crystal Skull',
      'Close Encounters of the Third Kind', 'Catch Me If You Can', 'Minority Report',
      'Hook', 'A.I. Artificial Intelligence', 'The Color Purple', 'Empire of the Sun',
      'Always', '1941', 'The Sugarland Express', 'Duel', 'Amistad', 'The Terminal',
      'War of the Worlds', 'Munich', 'The Adventures of Tintin', 'War Horse',
      'Lincoln', 'Bridge of Spies', 'The BFG', 'The Post', 'Ready Player One',
      'West Side Story', 'The Fabelmans'
    ], 's')
  ],
  'Name a movie directed by Christopher Nolan': [
    ...T([
      'Following', 'Memento', 'Insomnia', 'Batman Begins', 'The Prestige',
      'The Dark Knight', 'Inception', 'The Dark Knight Rises', 'Interstellar',
      'Dunkirk', 'Tenet', 'Oppenheimer', 'The Odyssey'
    ], 's')
  ],
  'Name a movie directed by Quentin Tarantino': [
    ...T([
      'Reservoir Dogs', 'Pulp Fiction', 'Jackie Brown', 'Kill Bill: Volume 1',
      'Kill Bill: Volume 2', 'Kill Bill', 'Death Proof', 'Grindhouse',
      'Inglourious Basterds', 'Django Unchained', 'The Hateful Eight',
      'Once Upon a Time in Hollywood', 'Four Rooms'
    ], 's')
  ],
  'Name a movie directed by James Cameron': [
    ...T([
      'Piranha II: The Spawning', 'The Terminator', 'Aliens', 'The Abyss',
      'Terminator 2: Judgment Day', 'True Lies', 'Titanic', 'Avatar',
      'Avatar: The Way of Water', 'Avatar: Fire and Ash', 'Ghosts of the Abyss',
      'Aliens of the Deep'
    ], 's')
  ],
  'Name a movie directed by Alfred Hitchcock': [
    ...T([
      'Psycho', 'Vertigo', 'Rear Window', 'North by Northwest', 'The Birds',
      'Dial M for Murder', 'Rebecca', 'Notorious', 'Strangers on a Train',
      'Shadow of a Doubt', 'Rope', 'The Man Who Knew Too Much', 'To Catch a Thief',
      'The 39 Steps', 'The Lady Vanishes', 'Suspicion', 'Spellbound', 'Lifeboat',
      'Foreign Correspondent', 'Saboteur', 'Sabotage', 'Marnie', 'Frenzy',
      'Family Plot', 'Torn Curtain', 'Topaz', 'The Trouble with Harry',
      'The Wrong Man', 'I Confess', 'Stage Fright', 'Under Capricorn',
      'The Paradine Case', 'Jamaica Inn', 'Young and Innocent', 'Blackmail',
      'The Lodger', 'Murder!'
    ], 's')
  ],
  'Name a Star Wars movie (episode or anthology)': [
    ...T([
      'Star Wars', 'A New Hope', 'Star Wars: Episode IV - A New Hope',
      'The Empire Strikes Back', 'Star Wars: Episode V - The Empire Strikes Back',
      'Return of the Jedi', 'Star Wars: Episode VI - Return of the Jedi',
      'The Phantom Menace', 'Star Wars: Episode I - The Phantom Menace',
      'Attack of the Clones', 'Star Wars: Episode II - Attack of the Clones',
      'Revenge of the Sith', 'Star Wars: Episode III - Revenge of the Sith',
      'The Force Awakens', 'Star Wars: Episode VII - The Force Awakens',
      'The Last Jedi', 'Star Wars: Episode VIII - The Last Jedi',
      'The Rise of Skywalker', 'Star Wars: Episode IX - The Rise of Skywalker',
      'Rogue One', 'Rogue One: A Star Wars Story',
      'Solo', 'Solo: A Star Wars Story', 'Star Wars: The Clone Wars', 'The Clone Wars',
      'The Mandalorian and Grogu'
    ], 's')
  ],
  'Name a Marvel Cinematic Universe movie': [
    ...T([
      'Iron Man', 'The Incredible Hulk', 'Iron Man 2', 'Thor',
      'Captain America: The First Avenger', 'The Avengers', 'Iron Man 3',
      'Thor: The Dark World', 'Captain America: The Winter Soldier',
      'Guardians of the Galaxy', 'Avengers: Age of Ultron', 'Ant-Man',
      'Captain America: Civil War', 'Doctor Strange', 'Guardians of the Galaxy Vol. 2',
      'Spider-Man: Homecoming', 'Thor: Ragnarok', 'Black Panther',
      'Avengers: Infinity War', 'Ant-Man and the Wasp', 'Captain Marvel',
      'Avengers: Endgame', 'Spider-Man: Far From Home', 'Black Widow',
      'Shang-Chi and the Legend of the Ten Rings', 'Eternals',
      'Spider-Man: No Way Home', 'Doctor Strange in the Multiverse of Madness',
      'Thor: Love and Thunder', 'Black Panther: Wakanda Forever',
      'Ant-Man and the Wasp: Quantumania', 'Guardians of the Galaxy Vol. 3',
      'The Marvels', 'Deadpool & Wolverine', 'Captain America: Brave New World',
      'Thunderbolts*', 'Thunderbolts', 'The Fantastic Four: First Steps',
      'Iron Man 1', 'Iron Man 3', 'Avengers 1', 'Avengers 2', 'Avengers 3', 'Avengers 4',
      'Guardians 2', 'Guardians 3', 'Black Panther 2', 'Doctor Strange 2',
      'Captain America 2', 'Captain America 3', 'Captain America 4'
    ], 's')
  ],
  'Name a classic Disney animated movie released before 1980': [
    ...T([
      'Snow White and the Seven Dwarfs', 'Pinocchio', 'Fantasia', 'Dumbo', 'Bambi',
      'Saludos Amigos', 'The Three Caballeros', 'Make Mine Music',
      'Fun and Fancy Free', 'Melody Time', 'The Adventures of Ichabod and Mr. Toad',
      'Ichabod and Mr. Toad', 'Cinderella', 'Alice in Wonderland', 'Peter Pan',
      'Lady and the Tramp', 'Sleeping Beauty', 'One Hundred and One Dalmatians',
      '101 Dalmatians', 'The Sword in the Stone', 'The Jungle Book',
      'The Aristocats', 'Robin Hood', 'The Many Adventures of Winnie the Pooh',
      'Winnie the Pooh', 'The Rescuers'
    ], 's')
  ],
  'Name a Studio Ghibli film': [
    ...T([
      'Castle in the Sky', 'Laputa: Castle in the Sky', 'Grave of the Fireflies',
      'My Neighbor Totoro', 'Totoro', 'Kiki\'s Delivery Service', 'Only Yesterday',
      'Porco Rosso', 'Ocean Waves', 'Pom Poko', 'Whisper of the Heart',
      'Princess Mononoke', 'My Neighbors the Yamadas', 'Spirited Away',
      'The Cat Returns', 'Howl\'s Moving Castle', 'Tales from Earthsea', 'Ponyo',
      'The Secret World of Arrietty', 'Arrietty', 'From Up on Poppy Hill',
      'The Wind Rises', 'The Tale of the Princess Kaguya', 'When Marnie Was There',
      'The Red Turtle', 'Earwig and the Witch', 'The Boy and the Heron',
      'Nausicaä of the Valley of the Wind', 'Nausicaa'
    ], 's')
  ],
  'Name an animated DreamWorks film': [
    ...T([
      'Antz', 'The Prince of Egypt', 'The Road to El Dorado', 'Chicken Run',
      'Shrek', 'Spirit: Stallion of the Cimarron', 'Sinbad: Legend of the Seven Seas',
      'Shrek 2', 'Shark Tale', 'Madagascar', 'Wallace & Gromit: The Curse of the Were-Rabbit',
      'Over the Hedge', 'Flushed Away', 'Shrek the Third', 'Shrek 3', 'Bee Movie',
      'Kung Fu Panda', 'Madagascar: Escape 2 Africa', 'Monsters vs. Aliens',
      'How to Train Your Dragon', 'Shrek Forever After', 'Megamind',
      'Kung Fu Panda 2', 'Puss in Boots', 'Madagascar 3: Europe\'s Most Wanted',
      'Rise of the Guardians', 'The Croods', 'Turbo', 'Mr. Peabody & Sherman',
      'How to Train Your Dragon 2', 'Penguins of Madagascar', 'Home',
      'Kung Fu Panda 3', 'Trolls', 'The Boss Baby',
      'Captain Underpants: The First Epic Movie', 'How to Train Your Dragon: The Hidden World',
      'Abominable', 'Trolls World Tour', 'The Croods: A New Age', 'Spirit Untamed',
      'The Boss Baby: Family Business', 'The Bad Guys', 'Puss in Boots: The Last Wish',
      'Ruby Gillman, Teenage Kraken', 'Trolls Band Together', 'Orion and the Dark',
      'Kung Fu Panda 4', 'The Wild Robot', 'Dog Man'
    ], 's')
  ],
  'Name a Best Animated Feature Oscar winner': [
    ...T([
      'Shrek', 'Spirited Away', 'Finding Nemo', 'The Incredibles',
      'Wallace & Gromit: The Curse of the Were-Rabbit', 'Happy Feet', 'Ratatouille',
      'WALL-E', 'Up', 'Toy Story 3', 'Rango', 'Brave', 'Frozen', 'Big Hero 6',
      'Inside Out', 'Zootopia', 'Coco', 'Spider-Man: Into the Spider-Verse',
      'Toy Story 4', 'Soul', 'Encanto', 'Guillermo del Toro\'s Pinocchio',
      'Pinocchio', 'The Boy and the Heron', 'Flow'
    ], 's')
  ],
  'Name a fantasy movie franchise': [
    ...T([
      'Harry Potter', 'Wizarding World', 'Fantastic Beasts', 'The Lord of the Rings',
      'The Hobbit', 'Middle-earth', 'The Chronicles of Narnia', 'Narnia',
      'Pirates of the Caribbean', 'Percy Jackson', 'Twilight', 'Shrek',
      'How to Train Your Dragon', 'Kung Fu Panda', 'Frozen', 'Toy Story',
      'Wicked', 'Dungeons & Dragons', 'The NeverEnding Story', 'Conan the Barbarian',
      'Highlander', 'Underworld', 'Blade', 'Hellboy', 'The Mummy', 'Maleficent',
      'Alice in Wonderland', 'Oz', 'The Wizard of Oz', 'Willy Wonka',
      'Charlie and the Chocolate Factory', 'Peter Pan', 'Tinker Bell',
      'Descendents? no', 'Descendants', 'Avatar', 'Star Wars', 'Dune',
      'The Dark Crystal', 'Labyrinth', 'Willow', 'Eragon', 'The Golden Compass',
      'His Dark Materials', 'The Spiderwick Chronicles', 'Arthur and the Invisibles',
      'Miss Peregrine', 'Clash of the Titans', 'Warcraft', 'The Witcher',
      'Doctor Strange', 'Thor', 'Aquaman', 'Wonder Woman'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a superhero movie NOT made by Marvel or DC': [
    ...T([
      'The Incredibles', 'Incredibles 2', 'Hellboy', 'Hellboy II: The Golden Army',
      'Hellboy (2019)', 'Spawn', 'The Crow', 'The Mask', 'Darkman', 'Robocop',
      'The Shadow', 'The Phantom', 'The Rocketeer', 'Mystery Men', 'Unbreakable',
      'Split', 'Glass', 'Chronicle', 'Kick-Ass', 'Kick-Ass 2', 'Hancock',
      'Megamind', 'Sky High', 'Super', 'Brightburn', 'Dredd', 'Judge Dredd',
      'Teenage Mutant Ninja Turtles', 'TMNT', 'Mutant Mayhem',
      'Power Rangers', 'Mighty Morphin Power Rangers', 'Big Hero 6', 'The Meteor Man',
      'Blankman', 'Orgazmo', 'Defendor', 'Fast Color', 'Project Power', 'The Old Guard',
      'Bloodshot', 'Samaritan', 'The Toxic Avenger', 'Meteor Man', 'Condorman',
      'Underdog', 'Zoom', 'My Super Ex-Girlfriend', 'The Adventures of Sharkboy and Lavagirl',
      'We Can Be Heroes', 'Ultraman: Rising', 'Krrish', 'Minnal Murali', 'Kamen Rider'
    ], 's')
  ],
  'Name a movie featuring time loops (repeating the same day)': [
    ...T([
      'Groundhog Day', 'Edge of Tomorrow', 'Live Die Repeat', 'Palm Springs',
      'Happy Death Day', 'Happy Death Day 2U', 'Source Code', 'Russian Doll',
      'Before I Fall', 'Boss Level', 'The Map of Tiny Perfect Things',
      'Run Lola Run', 'ARQ', 'Triangle', 'Looper', '12:01', '12:01 PM',
      'Repeaters', 'Premature', 'Naked', 'See You Yesterday', 'Christmas Every Day',
      'Miss Peregrine\'s Home for Peculiar Children', 'Doctor Strange',
      'About Time', '50 First Dates? no', 'When We First Met', 'Two Distant Strangers',
      'Blood Punch', 'Retroactive', 'Camp Slaughter', 'The Infinite Man',
      'Haunter', 'Mine Games', 'A Day', 'The Obituary of Tunde Johnson',
      'Meet Cute', 'River (2023)', 'Beyond the Infinite Two Minutes'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a famous zombie movie': [
    ...T([
      'Night of the Living Dead', 'Dawn of the Dead', 'Day of the Dead',
      'Land of the Dead', '28 Days Later', '28 Weeks Later', '28 Years Later',
      'Shaun of the Dead', 'Zombieland', 'Zombieland: Double Tap', 'World War Z',
      'Train to Busan', 'Peninsula', 'I Am Legend', 'Warm Bodies',
      'Resident Evil', 'Resident Evil: Apocalypse', 'Re-Animator',
      'Return of the Living Dead', 'Pet Sematary', 'Evil Dead', 'Army of Darkness',
      'Braindead', 'Dead Alive', 'REC', '[REC]', 'Quarantine',
      'The Girl with All the Gifts', 'Overlord', 'One Cut of the Dead',
      'Kingdom', 'Cooties', 'Little Monsters', 'Scout\'s Guide to the Zombie Apocalypse',
      'Cockneys vs Zombies', 'Juan of the Dead', 'Fido', 'Pontypool',
      'Maggie', 'Cargo', 'Army of the Dead', 'The Crazies', 'Planet Terror',
      'White Zombie', 'I Walked with a Zombie', 'Zombie', 'Zombi 2', 'ParaNorman', 'Frankenweenie', 'Hotel Transylvania'
    ], 's')
  ],
  'Name a famous vampire movie': [
    ...T([
      'Dracula', 'Bram Stoker\'s Dracula', 'Nosferatu', 'Nosferatu (2024)',
      'Nosferatu the Vampyre', 'Interview with the Vampire', 'The Lost Boys',
      'Twilight', 'New Moon', 'Eclipse', 'Breaking Dawn', 'Blade', 'Blade II',
      'Blade: Trinity', 'From Dusk Till Dawn', 'Let the Right One In',
      'Let Me In', 'What We Do in the Shadows', 'Fright Night', '30 Days of Night',
      'Near Dark', 'Only Lovers Left Alive', 'A Girl Walks Home Alone at Night',
      'Van Helsing', 'Underworld', 'Dracula Untold', 'Renfield', 'Abigail',
      'Sinners', 'Shadow of the Vampire', 'Buffy the Vampire Slayer',
      'Vampire in Brooklyn', 'Dark Shadows', 'Hotel Transylvania',
      'Love at First Bite', 'Dracula: Dead and Loving It', 'Daybreakers',
      'Thirst', 'Cronos', 'Martin', 'The Hunger', 'Vampyr', 'Horror of Dracula',
      'Queen of the Damned', 'Abraham Lincoln: Vampire Hunter', 'Morbius',
      'Byzantium', 'Salem\'s Lot', 'The Little Vampire'
    ], 's')
  ],
  'Name a movie set on or under the ocean': [
    ...T([
      'Titanic', 'Jaws', 'Finding Nemo', 'Finding Dory', 'The Little Mermaid',
      'Luca', 'Moana', 'Moana 2', 'Avatar: The Way of Water', 'Aquaman',
      'The Abyss', 'The Hunt for Red October', 'Crimson Tide', 'Das Boot',
      'U-571', 'K-19: The Widowmaker', 'Hunter Killer', 'Greyhound',
      'Master and Commander', 'Pirates of the Caribbean', 'Life of Pi',
      'Cast Away', 'Captain Phillips', 'All Is Lost', 'Adrift', 'Open Water',
      '47 Meters Down', 'The Shallows', 'The Meg', 'Meg 2: The Trench',
      'Underwater', 'Sphere', 'Deep Blue Sea', 'Leviathan', 'DeepStar Six',
      'Waterworld', '20,000 Leagues Under the Sea', 'The Poseidon Adventure',
      'Poseidon', 'The Perfect Storm', 'In the Heart of the Sea', 'Kon-Tiki',
      'Unbroken', 'Dunkirk', 'Ponyo', 'Song of the Sea', 'SpongeBob SquarePants Movie',
      'Atlantis: The Lost Empire', 'Triangle', 'Dead Calm', 'Ghost Ship',
      'Virus', 'The Life Aquatic with Steve Zissou', 'Yellow Submarine',
      'Mutiny on the Bounty', 'A Night to Remember'
    ], 's')
  ],
  'Name a movie set mostly in a desert': [
    ...T([
      'Dune', 'Dune: Part Two', 'Lawrence of Arabia', 'Mad Max', 'Mad Max 2',
      'Mad Max: Fury Road', 'Furiosa', 'The Martian', 'Star Wars', 'A New Hope',
      'Tremors', 'Holes', 'Sahara', 'The Mummy', 'The Mummy Returns',
      'Flight of the Phoenix', 'The English Patient', 'The Sheltering Sky',
      'Three Kings', 'The Hurt Locker', 'Jarhead', 'American Sniper',
      'No Country for Old Men', 'Paris, Texas', 'The Good, the Bad and the Ugly',
      'Once Upon a Time in the West', 'The Searchers', 'Rango', 'John Carter',
      'Prince of Persia', 'Aladdin', 'The Scorpion King', 'Stargate',
      'Fear and Loathing in Las Vegas', 'The Hills Have Eyes', 'Bone Tomahawk',
      'Book of Eli', 'The Fall', 'Gerry', '127 Hours', 'Kangaroo Jack',
      'Priscilla, Queen of the Desert', 'Theeb', 'The Bad Batch', 'Revenge',
      'Ishtar', 'Three Amigos', 'Dust Devil', 'Tracking? no', 'Tracks',
      'Queen of the Desert', 'Walkabout', 'Mad Max Beyond Thunderdome'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a movie set in outer space or on another planet': [
    ...T([
      'Star Wars', 'The Empire Strikes Back', 'Return of the Jedi', 'Interstellar',
      'Gravity', 'The Martian', '2001: A Space Odyssey', '2010: The Year We Make Contact',
      'Alien', 'Aliens', 'Prometheus', 'Alien: Covenant', 'Alien: Romulus',
      'Avatar', 'Avatar: The Way of Water', 'Dune', 'Dune: Part Two',
      'Guardians of the Galaxy', 'Guardians of the Galaxy Vol. 2', 'Guardians of the Galaxy Vol. 3',
      'Avengers: Infinity War', 'Star Trek', 'Star Trek II: The Wrath of Khan',
      'Apollo 13', 'First Man', 'The Right Stuff', 'Hidden Figures',
      'WALL-E', 'Lightyear', 'Treasure Planet', 'Titan A.E.', 'Zathura',
      'Ender\'s Game', 'Moon', 'Sunshine', 'Solaris', 'Ad Astra',
      'Passengers', 'Event Horizon', 'Pandorum', 'Pitch Black',
      'The Chronicles of Riddick', 'Serenity', 'Galaxy Quest', 'Spaceballs',
      'Hitchhiker\'s Guide to the Galaxy', 'Total Recall', 'Starship Troopers',
      'The Fifth Element', 'Valerian', 'John Carter', 'Flash Gordon', 'Barbarella',
      'Forbidden Planet', 'Silent Running', 'Dark Star', 'Armageddon', 'Deep Impact',
      'Life', 'Europa Report', 'Stowaway', 'Spaceman', 'Mickey 17', 'Elio',
      'Rebel Moon', 'For All Mankind? no'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a heist or bank-robbery movie': [
    ...T([
      'Ocean\'s Eleven', 'Ocean\'s Twelve', 'Ocean\'s Thirteen', 'Ocean\'s 8',
      'Heat', 'The Italian Job', 'Inception', 'Baby Driver', 'The Town',
      'Inside Man', 'Dog Day Afternoon', 'Point Break', 'Logan Lucky',
      'Now You See Me', 'Now You See Me 2', 'Resevoir Dogs', 'Reservoir Dogs',
      'The Usual Suspects', 'Snatch', 'Lock, Stock and Two Smoking Barrels',
      'The Sting', 'Butch Cassidy and the Sundance Kid', 'Bonnie and Clyde',
      'The Thomas Crown Affair', 'Rififi', 'The Asphalt Jungle', 'The Killing',
      'Thief', 'Ronin', 'Entrapment', 'The Score', 'Heist', 'Sexy Beast',
      'Drive', 'Good Time', 'Hell or High Water', 'Widows', 'Den of Thieves',
      'Wrath of Man', 'Triple Frontier', 'Army of the Dead', 'Army of Thieves',
      'Red Notice', 'The Bank Job', 'Tower Heist', 'Set It Off', 'Dead Presidents',
      'Quick Change', 'A Fish Called Wanda', 'Three Kings', 'Kelly\'s Heroes',
      'Fast Five', 'Ant-Man', 'Solo: A Star Wars Story', 'Rogue One',
      'The Bad Guys', 'Fantastic Mr. Fox', 'Bottle Rocket', 'Ambulance', 'Lift'
    ], 's')
  ],
  'Name a movie about cooking, restaurants, or food': [
    ...T([
      'Ratatouille', 'Chef', 'The Menu', 'Julie & Julia', 'Chocolat',
      'Babette\'s Feast', 'Big Night', 'Tampopo', 'Eat Drink Man Woman',
      'Jiro Dreams of Sushi', 'Cloudy with a Chance of Meatballs', 'Cloudy with a Chance of Meatballs 2',
      'The Hundred-Foot Journey', 'Burnt', 'No Reservations', 'Mostly Martha',
      'Waitress', 'Mystic Pizza', 'Fried Green Tomatoes', 'Soul Food',
      'Like Water for Chocolate', 'Willy Wonka & the Chocolate Factory',
      'Charlie and the Chocolate Factory', 'Wonka', 'Sideways',
      'The Founder', 'Waiting...', 'Good Burger', 'Good Burger 2',
      'Sausage Party', 'Pig', 'Boiling Point', 'Hunger', 'The Taste of Things',
      'Sweet Bean', 'Ramen Girl', 'Spinning Plates', 'Today\'s Special',
      'Bella Martha', 'Woman on Top', 'Tortilla Soup', 'Simply Irresistible',
      'Dinner Rush', 'The Cook, the Thief, His Wife & Her Lover', 'La Grande Bouffe',
      'Delicatessen', 'Sweeney Todd', 'Toast', 'Eddie\'s Million Dollar Cook-Off',
      'Spanglish', 'The Slammin\' Salmon', 'Harold & Kumar Go to White Castle'
    ], 's')
  ],
  'Name a movie featuring dinosaurs': [
    ...T([
      'Jurassic Park', 'The Lost World: Jurassic Park', 'Jurassic Park III',
      'Jurassic World', 'Jurassic World: Fallen Kingdom', 'Jurassic World Dominion',
      'Jurassic World Rebirth', 'The Land Before Time', 'The Good Dinosaur',
      'Dinosaur', 'Ice Age: Dawn of the Dinosaurs', 'Toy Story', 'Toy Story 2',
      'Toy Story 3', 'Toy Story 4', 'King Kong', 'King Kong (2005)',
      'Godzilla', 'Fantasia', 'Walking with Dinosaurs', '65',
      'We\'re Back! A Dinosaur\'s Story', 'Theodore Rex', 'Tammy and the T-Rex',
      'Night at the Museum', 'Journey to the Center of the Earth',
      'The Lost World', 'One Million Years B.C.', 'When Dinosaurs Ruled the Earth',
      'The Valley of Gwangi', 'Carnosaur', 'Super Mario Bros.', 'Barney\'s Great Adventure',
      'Meet the Robinsons', 'The Flintstones', 'A Sound of Thunder', 'Prehistoric Planet? no',
      'The Mitchells vs. the Machines', 'Kung Fury'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a movie featuring giant sharks, whales, or sea monsters': [
    ...T([
      'Jaws', 'Jaws 2', 'Jaws 3-D', 'Jaws: The Revenge', 'The Meg',
      'Meg 2: The Trench', 'Deep Blue Sea', '47 Meters Down', 'The Shallows',
      'Sharknado', 'Shark Tale', 'Finding Nemo', 'Free Willy', 'Free Willy 2',
      'In the Heart of the Sea', 'Moby Dick', 'Pinocchio', 'Whale Rider',
      'Clash of the Titans', 'Wrath of the Titans', 'Pirates of the Caribbean: Dead Man\'s Chest',
      'At World\'s End', '20,000 Leagues Under the Sea', 'Godzilla', 'Pacific Rim',
      'Cloverfield', 'The Host', 'Piranha', 'Piranha 3D', 'The Beast from 20,000 Fathoms',
      'It Came from Beneath the Sea', 'Creature from the Black Lagoon', 'Orca',
      'Lake Placid', 'Crawl', 'Mega Shark Versus Giant Octopus', 'Sharktopus',
      'The Sea Beast', 'Luca', 'Ponyo', 'Aquaman', 'The Little Mermaid',
      'Star Trek IV: The Voyage Home', 'Avatar: The Way of Water', 'Blackfish', 'Big Miracle'
    ], 's')
  ],
  'Name a famous animated movie from the 1990s': [
    ...T([
      'The Lion King', 'Beauty and the Beast', 'Aladdin', 'Toy Story', 'Toy Story 2',
      'Mulan', 'Tarzan', 'Hercules', 'Pocahontas', 'The Hunchback of Notre Dame',
      'The Nightmare Before Christmas', 'The Iron Giant', 'Princess Mononoke',
      'Porco Rosso', 'Whisper of the Heart', 'A Bug\'s Life', 'Antz',
      'The Prince of Egypt', 'Anastasia', 'The Swan Princess', 'Thumbelina',
      'FernGully', 'A Goofy Movie', 'James and the Giant Peach', 'South Park: Bigger, Longer & Uncut',
      'Beavis and Butt-Head Do America', 'Ghost in the Shell', 'Perfect Blue',
      'Neon Genesis Evangelion: The End of Evangelion', 'Pokemon: The First Movie',
      'Rescuers Down Under', 'The Rescuers Down Under', 'Space Jam',
      'An American Tail: Fievel Goes West', 'Balto', 'All Dogs Go to Heaven 2',
      'Cats Don\'t Dance', 'Quest for Camelot', 'The Pebble and the Penguin',
      'We\'re Back! A Dinosaur\'s Story', 'Rock-a-Doodle', 'DuckTales the Movie',
      'Batman: Mask of the Phantasm', 'Rugrats Movie', 'The Rugrats Movie', 'Doug\'s 1st Movie'
    ], 's')
  ],
  'Name a famous stop-motion or claymation movie': [
    ...T([
      'The Nightmare Before Christmas', 'Coraline', 'Corpse Bride', 'Chicken Run',
      'Chicken Run: Dawn of the Nugget', 'Wallace & Gromit: The Curse of the Were-Rabbit',
      'Wallace & Gromit: Vengeance Most Fowl', 'Fantastic Mr. Fox', 'Isle of Dogs',
      'Kubo and the Two Strings', 'ParaNorman', 'The Boxtrolls', 'Missing Link',
      'James and the Giant Peach', 'Frankenweenie', 'Shaun the Sheep Movie',
      'A Shaun the Sheep Movie: Farmageddon', 'Guillermo del Toro\'s Pinocchio',
      'Pinocchio', 'Mary and Max', 'Memoir of a Snail', 'Anomalisa',
      'The Pirates! Band of Misfits', 'Early Man', 'Wendell & Wild',
      'Rudolph the Red-Nosed Reindeer', 'Santa Claus Is Comin\' to Town',
      'The Year Without a Santa Claus', 'Gumby: The Movie', 'A Town Called Panic',
      'My Life as a Zucchini', 'Jason and the Argonauts', 'King Kong (1933)',
      'Mad God', 'The Adventures of Mark Twain', 'Marcel the Shell with Shoes On'
    ], 's')
  ],
  'Name a famous film from the Silent Era (before 1930)': [
    ...T([
      'Metropolis', 'Nosferatu', 'The Cabinet of Dr. Caligari', 'Battleship Potemkin',
      'Sunrise', 'Sunrise: A Song of Two Humans', 'The General', 'Sherlock Jr.',
      'Steamboat Bill, Jr.', 'The Kid', 'The Gold Rush', 'The Circus',
      'Safety Last!', 'The Phantom of the Opera', 'The Hunchback of Notre Dame',
      'Wings', 'The Passion of Joan of Arc', 'Man with a Movie Camera',
      'A Trip to the Moon', 'Le Voyage dans la Lune', 'The Great Train Robbery',
      'The Birth of a Nation', 'Intolerance', 'Broken Blossoms', 'Greed',
      'The Crowd', 'The Wind', 'The Last Laugh', 'Faust', 'The Golem',
      'Nanook of the North', 'The Thief of Bagdad', 'Ben-Hur (1925)',
      'The Big Parade', '7th Heaven', 'It', 'Pandora\'s Box', 'Un Chien Andalou',
      'Napoleon', 'Häxan', 'Haxan', 'The Lost World (1925)', 'The Black Pirate',
      'Dr. Mabuse the Gambler', 'Destiny', 'The Freshman', 'Speedy', 'Our Hospitality'
    ], 's')
  ],
  'Name a famous movie about journalists or a newspaper': [
    ...T([
      'All the President\'s Men', 'Spotlight', 'Citizen Kane', 'His Girl Friday',
      'Network', 'Broadcast News', 'Zodiac', 'The Post', 'Almost Famous',
      'Good Night, and Good Luck', 'Frost/Nixon', 'Anchorman', 'Nightcrawler',
      'Shattered Glass', 'State of Play', 'She Said', 'The French Dispatch',
      'Bombshell', 'Roman Holiday', 'It Happened One Night', 'The Philadelphia Story',
      'Sweet Smell of Success', 'Ace in the Hole', 'Front Page', 'The Front Page',
      'The Paper', 'Absence of Malice', 'The Year of Living Dangerously',
      'The Killing Fields', 'Salvador', 'Veronica Guerin', 'Kill the Messenger',
      'Truth', 'Whiskey Tango Foxtrot', 'A Private War', 'Civil War',
      'Superman', 'Spider-Man', 'Groundhog Day', 'How to Lose a Guy in 10 Days',
      'Never Been Kissed', '13 Going on 30', 'The Devil Wears Prada',
      'Capote', 'Infamous', 'Live from Baghdad', 'The Insider'
    ], 's')
  ],
  'Name an NFL team that has never won the Super Bowl': [
    ...T([
      'Buffalo Bills', 'Minnesota Vikings', 'Cincinnati Bengals', 'Carolina Panthers',
      'Atlanta Falcons', 'Arizona Cardinals', 'Tennessee Titans', 'Los Angeles Chargers',
      'San Diego Chargers', 'Houston Texans', 'Jacksonville Jaguars', 'Cleveland Browns',
      'Detroit Lions', 'Bills', 'Vikings', 'Bengals', 'Panthers', 'Falcons',
      'Cardinals', 'Titans', 'Chargers', 'Texans', 'Jaguars', 'Browns', 'Lions',
      'Houston Oilers', 'St. Louis Cardinals'
    ], 's')
  ],
  'Name an NFL team named after an animal': [
    ...T([
      'Arizona Cardinals', 'Atlanta Falcons', 'Baltimore Ravens', 'Buffalo Bills',
      'Carolina Panthers', 'Chicago Bears', 'Cincinnati Bengals', 'Denver Broncos',
      'Detroit Lions', 'Indianapolis Colts', 'Jacksonville Jaguars', 'Los Angeles Rams',
      'Miami Dolphins', 'Philadelphia Eagles', 'Seattle Seahawks',
      'Cardinals', 'Falcons', 'Ravens', 'Bills', 'Panthers', 'Bears', 'Bengals',
      'Broncos', 'Lions', 'Colts', 'Rams', 'Dolphins', 'Eagles', 'Seahawks', 'Jaguars'
    ], 's')
  ],
  'Name a Super Bowl-winning NFL franchise': [
    ...T([
      'New England Patriots', 'Pittsburgh Steelers', 'San Francisco 49ers',
      'Dallas Cowboys', 'Kansas City Chiefs', 'Green Bay Packers', 'New York Giants',
      'Denver Broncos', 'Las Vegas Raiders', 'Oakland Raiders', 'Los Angeles Raiders',
      'Washington Commanders', 'Washington Redskins', 'Baltimore Ravens',
      'Tampa Bay Buccaneers', 'Los Angeles Rams', 'St. Louis Rams',
      'Indianapolis Colts', 'Baltimore Colts', 'Miami Dolphins', 'Philadelphia Eagles',
      'Seattle Seahawks', 'New York Jets', 'Chicago Bears', 'New Orleans Saints',
      'Patriots', 'Steelers', '49ers', 'Niners', 'Cowboys', 'Chiefs', 'Packers',
      'Giants', 'Broncos', 'Raiders', 'Commanders', 'Ravens', 'Buccaneers', 'Bucs',
      'Rams', 'Colts', 'Dolphins', 'Eagles', 'Seahawks', 'Jets', 'Bears', 'Saints'
    ], 's')
  ],
  'Name an NBA team that has NEVER won an NBA Championship': [
    ...T([
      'Phoenix Suns', 'Utah Jazz', 'Brooklyn Nets', 'New Jersey Nets', 'Indiana Pacers',
      'Orlando Magic', 'Minnesota Timberwolves', 'Memphis Grizzlies', 'Vancouver Grizzlies',
      'New Orleans Pelicans', 'New Orleans Hornets', 'Charlotte Hornets', 'Charlotte Bobcats',
      'Los Angeles Clippers', 'LA Clippers', 'San Diego Clippers', 'Buffalo Braves',
      'Suns', 'Jazz', 'Nets', 'Pacers', 'Magic', 'Timberwolves', 'Wolves',
      'Grizzlies', 'Pelicans', 'Hornets', 'Clippers', 'Bobcats'
    ], 's')
  ],
  'Name an NBA team that has won at least one championship': [
    ...T([
      'Boston Celtics', 'Los Angeles Lakers', 'Minneapolis Lakers', 'Golden State Warriors',
      'Philadelphia Warriors', 'Chicago Bulls', 'San Antonio Spurs', 'Philadelphia 76ers',
      'Syracuse Nationals', 'Detroit Pistons', 'Miami Heat', 'Milwaukee Bucks',
      'Houston Rockets', 'New York Knicks', 'Oklahoma City Thunder', 'Seattle SuperSonics',
      'Cleveland Cavaliers', 'Dallas Mavericks', 'Denver Nuggets', 'Toronto Raptors',
      'Washington Wizards', 'Washington Bullets', 'Portland Trail Blazers',
      'Atlanta Hawks', 'St. Louis Hawks', 'Sacramento Kings', 'Rochester Royals',
      'Baltimore Bullets', 'Celtics', 'Lakers', 'Warriors', 'Bulls', 'Spurs',
      'Sixers', '76ers', 'Pistons', 'Heat', 'Bucks', 'Rockets', 'Knicks',
      'Thunder', 'SuperSonics', 'Cavs', 'Cavaliers', 'Mavericks', 'Mavs', 'Nuggets',
      'Raptors', 'Wizards', 'Blazers', 'Trail Blazers', 'Hawks', 'Kings'
    ], 's')
  ],
  'Name an NBA city that currently has TWO NBA franchises': [
    ...T(['Los Angeles', 'New York', 'New York City', 'LA', 'NYC'], 's')
  ],
  'Name an NBA superstar who won MVP since 2000': [
    ...T([
      'Shaquille O\'Neal', 'Shaq', 'Allen Iverson', 'Tim Duncan', 'Kevin Garnett',
      'Steve Nash', 'Dirk Nowitzki', 'Kobe Bryant', 'LeBron James', 'Derrick Rose',
      'Kevin Durant', 'Stephen Curry', 'Steph Curry', 'Russell Westbrook',
      'James Harden', 'Giannis Antetokounmpo', 'Nikola Jokić', 'Nikola Jokic',
      'Joel Embiid', 'Shai Gilgeous-Alexander', 'SGA'
    ], 's')
  ],
  'Name an MLB team that plays in the American League': [
    ...T([
      'New York Yankees', 'Boston Red Sox', 'Toronto Blue Jays', 'Baltimore Orioles',
      'Tampa Bay Rays', 'Cleveland Guardians', 'Detroit Tigers', 'Kansas City Royals',
      'Minnesota Twins', 'Chicago White Sox', 'Houston Astros', 'Seattle Mariners',
      'Texas Rangers', 'Los Angeles Angels', 'Athletics', 'Oakland Athletics',
      'Sacramento Athletics', 'Yankees', 'Red Sox', 'Blue Jays', 'Orioles', 'Rays',
      'Guardians', 'Indians', 'Tigers', 'Royals', 'Twins', 'White Sox', 'Astros',
      'Mariners', 'Rangers', 'Angels', 'A\'s'
    ], 's')
  ],
  'Name a Major League Baseball stadium': [
    ...T([
      'Fenway Park', 'Wrigley Field', 'Yankee Stadium', 'Dodger Stadium', 'Oracle Park',
      'Camden Yards', 'Oriole Park at Camden Yards', 'PNC Park', 'Petco Park',
      'Coors Field', 'Busch Stadium', 'Target Field', 'T-Mobile Park',
      'Minute Maid Park', 'Daikin Park', 'Globe Life Field', 'Angel Stadium',
      'Kauffman Stadium', 'Progressive Field', 'Comerica Park', 'Guaranteed Rate Field',
      'Rate Field', 'Great American Ball Park', 'American Family Field', 'Miller Park',
      'Citizens Bank Park', 'Citi Field', 'Truist Park', 'LoanDepot Park',
      'Nationals Park', 'Rogers Centre', 'SkyDome', 'Tropicana Field', 'Chase Field',
      'Oakland Coliseum', 'Sutter Health Park', 'George M. Steinbrenner Field',
      'Kauffman', 'Fenway', 'Wrigley', 'Shea Stadium', 'Candlestick Park',
      'Ebbets Field', 'Polo Grounds', 'Tiger Stadium', 'Astrodome', 'Turner Field',
      'AT&T Park', 'Safeco Field', 'Jacobs Field', 'The Ballpark in Arlington'
    ], 's')
  ],
  'Name an NFL quarterback who has won a Super Bowl': [
    ...T([
      'Tom Brady', 'Patrick Mahomes', 'Peyton Manning', 'Eli Manning', 'Aaron Rodgers',
      'Drew Brees', 'Ben Roethlisberger', 'Joe Montana', 'Terry Bradshaw', 'Troy Aikman',
      'John Elway', 'Brett Favre', 'Steve Young', 'Kurt Warner', 'Russell Wilson',
      'Matthew Stafford', 'Jalen Hurts', 'Nick Foles', 'Joe Flacco', 'Brad Johnson',
      'Trent Dilfer', 'Phil Simms', 'Jeff Hostetler', 'Mark Rypien', 'Doug Williams',
      'Joe Theismann', 'Jim Plunkett', 'Ken Stabler', 'Roger Staubach', 'Bob Griese',
      'Len Dawson', 'Joe Namath', 'Bart Starr', 'Johnny Unitas', 'Earl Morrall',
      'Jim McMahon', 'Richard Todd? no', 'Sonny Jurgensen? no'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name an NFL city with a team currently playing there': [
    ...T([
      'Buffalo', 'Miami', 'Miami Gardens', 'Foxborough', 'Boston', 'East Rutherford',
      'New York', 'Baltimore', 'Cincinnati', 'Cleveland', 'Pittsburgh', 'Houston',
      'Indianapolis', 'Jacksonville', 'Nashville', 'Denver', 'Kansas City',
      'Las Vegas', 'Inglewood', 'Los Angeles', 'Dallas', 'Arlington', 'Philadelphia',
      'Landover', 'Washington', 'Chicago', 'Detroit', 'Green Bay', 'Minneapolis',
      'Atlanta', 'Charlotte', 'New Orleans', 'Tampa', 'Glendale', 'Phoenix',
      'Santa Clara', 'San Francisco', 'Seattle'
    ], 's')
  ],
  'Name a Grand Slam tennis tournament city': [
    ...T(['Melbourne', 'Paris', 'London', 'Wimbledon', 'New York', 'New York City', 'Flushing', 'Queens'], 's')
  ],
  'Name a Grand Slam winner in men’s or women’s tennis since 2015': [
    ...T([
      'Novak Djokovic', 'Rafael Nadal', 'Roger Federer', 'Andy Murray', 'Stan Wawrinka',
      'Marin Cilic', 'Dominic Thiem', 'Daniil Medvedev', 'Carlos Alcaraz', 'Jannik Sinner',
      'Serena Williams', 'Angelique Kerber', 'Garbiñe Muguruza', 'Garbine Muguruza',
      'Simona Halep', 'Jelena Ostapenko', 'Sloane Stephens', 'Caroline Wozniacki',
      'Naomi Osaka', 'Ashleigh Barty', 'Ash Barty', 'Bianca Andreescu',
      'Sofia Kenin', 'Iga Świątek', 'Iga Swiatek', 'Barbora Krejcikova',
      'Emma Raducanu', 'Elena Rybakina', 'Aryna Sabalenka', 'Coco Gauff',
      'Marketa Vondrousova', 'Madison Keys', 'Flavia Pennetta', 'Roberta Vinci? no'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a country with a strong cricket national team': [
    ...T([
      'India', 'Australia', 'England', 'Pakistan', 'South Africa', 'New Zealand',
      'Sri Lanka', 'West Indies', 'Bangladesh', 'Zimbabwe', 'Afghanistan', 'Ireland',
      'Netherlands', 'Scotland', 'Namibia', 'Nepal', 'United States', 'USA',
      'United Arab Emirates', 'UAE', 'Oman', 'Papua New Guinea', 'Canada', 'Kenya',
      'Hong Kong', 'Uganda', 'Bermuda', 'Jersey', 'Italy', 'Singapore', 'Malaysia',
      'Barbados', 'Jamaica', 'Trinidad and Tobago', 'Guyana', 'Antigua', 'Saint Lucia'
    ], 's')
  ],
  'Name a country that has won multiple FIFA Women’s World Cups': [
    ...T(['United States', 'USA', 'US', 'Germany', 'United States of America'], 's')
  ],
  'Name a country that has won the FIFA Men’s World Cup': [
    ...T(['Brazil', 'Germany', 'West Germany', 'Italy', 'Argentina', 'France', 'Uruguay', 'England', 'Spain'], 's')
  ],
  'Name a country that has hosted the Summer Olympics': [
    ...T([
      'Greece', 'France', 'United States', 'USA', 'United Kingdom', 'UK', 'Great Britain',
      'Sweden', 'Belgium', 'Netherlands', 'Germany', 'Finland', 'Australia', 'Italy',
      'Japan', 'Mexico', 'Soviet Union', 'USSR', 'Russia', 'South Korea', 'Korea',
      'Spain', 'China', 'Brazil', 'Canada'
    ], 's')
  ],
  'Name a famous athlete who wore #23 or #24': [
    ...T([
      'Michael Jordan', 'LeBron James', 'Kobe Bryant', 'Anthony Davis', 'Draymond Green',
      'Jimmy Butler', 'Lauri Markkanen', 'Ken Griffey Jr.', 'Willie Mays', 'Miguel Cabrera',
      'Rickey Henderson', 'Manny Ramirez', 'Barry Bonds', 'Ryne Sandberg', 'Don Mattingly',
      'David Beckham', 'Jamie Carragher', 'Christian Eriksen', 'Marshawn Lynch',
      'Devin Hester', 'Charles Woodson', 'Champ Bailey', 'Darrelle Revis', 'Chris Chelios',
      'Maya Moore', 'Sabrina Ionescu', 'Arike Ogunbowale', 'Kelsey Plum',
      'Jeff Gordon', 'Chase Elliott', 'Shane Warne', 'Lou Hudson', 'Calvin Murphy'
    ], 's')
  ],
  'Name an athlete who won Olympic gold in multiple different sports (rare!) or track distances': [
    ...T([
      'Usain Bolt', 'Carl Lewis', 'Jesse Owens', 'Paavo Nurmi', 'Michael Johnson',
      'Mo Farah', 'Allyson Felix', 'Florence Griffith-Joyner', 'Flo-Jo',
      'Fanny Blankers-Koen', 'Babe Didrikson', 'Babe Didrikson Zaharias',
      'Jim Thorpe', 'Ester Ledecka', 'Ester Ledecká', 'Eddie Eagan', 'Jacob Tullin Thams',
      'Christa Luding-Rothenburger', 'Clara Hughes', 'Lauryn Williams', 'Jorun Askersrud? no',
      'Hannes Kolehmai­nen? no', 'Hannes Kolehmainen', 'Emil Zatopek', 'Emil Zátopek',
      'Lasse Viren', 'Sifan Hassan', 'Beatrice Chebet', 'Noah Lyles', 'Shelly-Ann Fraser-Pryce',
      'Elaine Thompson-Herah', 'Wilma Rudolph', 'Bobby Morrow', 'Betty Cuthbert',
      'Irena Szewinska', 'Marie-Jose Perec', 'Cathy Freeman', 'Kenenisa Bekele',
      'Haile Gebrselassie', 'Valerie Brisco-Hooks', 'Gwen Torrence', 'Evelyn Ashford',
      'Wyomia Tyus', 'Duke Kahanamoku', 'Johnny Weissmuller'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a famous Olympic athlete with at least 8 career gold medals': [
    ...T([
      'Michael Phelps', 'Larisa Latynina', 'Paavo Nurmi', 'Mark Spitz', 'Carl Lewis',
      'Katie Ledecky', 'Caeleb Dressel', 'Marit Bjørgen', 'Marit Bjorgen',
      'Ole Einar Bjørndalen', 'Ole Einar Bjorndalen', 'Bjørn Dæhlie', 'Bjorn Daehlie',
      'Birgit Fischer', 'Sawao Kato', 'Jenny Thompson', 'Matt Biondi', 'Ryan Lochte',
      'Ray Ewry', 'Usain Bolt', 'Allyson Felix', 'Isabell Werth', 'Simone Biles',
      'Jason Kenny', 'Kristin Otto', 'Viktor Chukarin', 'Nikolai Andrianov',
      'Boris Shakhlin', 'Takashi Ono'
    ], 's')
  ],
  'Name a sport that uses a racket or paddle': [
    ...T([
      'Tennis', 'Table tennis', 'Ping pong', 'Badminton', 'Squash', 'Racquetball',
      'Pickleball', 'Padel', 'Platform tennis', 'Beach tennis', 'Frontenis',
      'Real tennis', 'Royal tennis', 'Pelota', 'Jai alai? no', 'Speedminton',
      'Crossminton', 'Racketlon', 'Stickball? no', 'Matkot', 'Frescobol',
      'Kayaking', 'Canoeing', 'Rowing', 'Crew', 'Stand-up paddleboarding', 'SUP',
      'Dragon boat', 'Rafting', 'Outrigger canoe'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name an Olympic sport using a ball or shuttlecock': [
    ...T([
      'Soccer', 'Football', 'Basketball', '3x3 basketball', 'Volleyball',
      'Beach volleyball', 'Tennis', 'Table tennis', 'Badminton', 'Water polo',
      'Handball', 'Team handball', 'Field hockey', 'Rugby sevens', 'Rugby',
      'Golf', 'Baseball', 'Softball', 'Cricket', 'Lacrosse', 'Flag football', 'Squash'
    ], 's')
  ],
  'Name a fast-food restaurant chain founded before 1960': [
    ...T([
      'McDonald\'s', 'Burger King', 'KFC', 'Kentucky Fried Chicken', 'Dairy Queen',
      'In-N-Out Burger', 'In-N-Out', 'Sonic Drive-In', 'Sonic', 'Whataburger',
      'Jack in the Box', 'Carl\'s Jr.', 'White Castle', 'A&W', 'Krispy Kreme',
      'Dunkin\'', 'Dunkin\' Donuts', 'Pizza Hut', 'Little Caesars', 'Church\'s Chicken',
      'Church\'s Texas Chicken', 'Krystal', 'Steak \'n Shake', 'Nathan\'s Famous',
      'Big Boy', 'Bob\'s Big Boy', 'Baskin-Robbins', 'Carvel', 'Orange Julius',
      'Tastee-Freez', 'Foster\'s Freeze', 'Hot Dog on a Stick', 'Friendly\'s',
      'Waffle House', 'Denny\'s', 'IHOP', 'Perkins', 'Shakey\'s Pizza', 'Sizzler',
      'Skyline Chili', 'Runza', 'Swenson\'s', 'Dick\'s Drive-In', 'Original Tommy\'s',
      'Fatburger', 'Yoshinoya', 'Nordsee', 'Greggs', 'Wimpy', 'Howard Johnson\'s',
      'White Tower', 'Milo\'s Hamburgers', 'Pal\'s Sudden Service', 'Kopp\'s',
      'Burger Chef', 'Dog n Suds', 'Arctic Circle', 'Maid-Rite', 'Ted\'s Hot Dogs'
    ], 's')
  ],
  'Name a type of breakfast food made with eggs': [
    ...T([
      'Scrambled eggs', 'Fried egg', 'Sunny-side up', 'Over easy', 'Over medium', 'Over hard',
      'Poached egg', 'Hard-boiled egg', 'Soft-boiled egg', 'Omelet', 'Omelette',
      'French omelet', 'Western omelet', 'Denver omelet', 'Frittata', 'Quiche',
      'Eggs Benedict', 'Eggs Florentine', 'Eggs Royale', 'Shakshuka', 'Huevos rancheros',
      'Huevos divorciados', 'Chilaquiles', 'Breakfast burrito', 'Breakfast sandwich',
      'Egg McMuffin', 'Bacon egg and cheese', 'Sausage egg and cheese', 'Egg bites',
      'Deviled eggs', 'Scotch egg', 'Tea egg', 'Tamagoyaki', 'Chawanmushi', 'Omurice',
      'Egg drop soup', 'Toad in the hole', 'Egg in a basket', 'Egg in a hole',
      'Menemen', 'Cilbir', 'Strata', 'Soufflé', 'Dutch baby', 'Crepe', 'Pancakes',
      'Waffles', 'French toast', 'Brioche French toast', 'Migas', 'Matzo brei',
      'Kuku sabzi', 'Bagel and egg', 'Croissant breakfast sandwich', 'Avocado toast with egg'
    ], 's')
  ],
  'Name a sandwich named after a place or person': [
    ...T([
      'Philly cheesesteak', 'Reuben', 'Cuban', 'Cubano', 'Monte Cristo',
      'French dip', 'Italian beef', 'Po\' boy', 'Muffuletta', 'Banh mi',
      'Croque monsieur', 'Croque madame', 'Jersey Mike\'s? no', 'Beef on weck',
      'Kentucky Hot Brown', 'Hot Brown', 'Horseshoe sandwich', 'St. Paul sandwich',
      'Sloppy Joe', 'Elvis sandwich', 'Dagwood', 'Rachel sandwich', 'Denver sandwich',
      'Western sandwich', 'California club', 'New York deli? no', 'Chicago Italian beef',
      'Boston cream? no', 'Nashville hot chicken sandwich', 'Hawaiian slider',
      'Swiss melt', 'Tuna melt', 'Earl of Sandwich', 'Benedict? no',
      'Coney Island hot dog', 'Francesinha', 'Bocadillo', 'Chivito', 'Choripan',
      'Panini', 'Katsu sando', 'Sabich', 'Shawarma', 'Doner kebab', 'Gyro',
      'Luther Burger', 'Jucy Lucy', 'Juicy Lucy', 'Patty melt? no', 'Spiedie',
      'Pastrami on rye', 'Corned beef on rye', 'Lobster roll', 'Maine lobster roll',
      'Connecticut lobster roll', 'Runza', 'Cemita', 'Torta', 'Pambazo', 'Medianoche'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a type of cheese commonly melted on burgers or nachos': [
    ...T([
      'Cheddar', 'Sharp cheddar', 'American cheese', 'Pepper jack', 'Monterey Jack',
      'Colby Jack', 'Swiss', 'Provolone', 'Mozzarella', 'Gouda', 'Smoked gouda',
      'Brie', 'Blue cheese', 'Gorgonzola', 'Gruyere', 'Fontina', 'Havarti',
      'Muenster', 'Queso', 'Nacho cheese', 'Cheese whiz', 'Cheez Whiz',
      'Velveeta', 'Queso fresco', 'Asadero', 'Oaxaca', 'Chihuahua cheese',
      'Manchego', 'Pimento cheese', 'Raclette', 'Edam', 'Jarlsberg', 'Feta',
      'Goat cheese', 'Beer cheese', 'Asiago', 'Parmesan', 'White American',
      'White cheddar', 'Jalapeno jack', 'Chipotle cheddar'
    ], 's')
  ],
  'Name a fruit that is bright red on the outside when ripe': [
    ...T([
      'Strawberry', 'Raspberry', 'Cherry', 'Watermelon', 'Red apple', 'Apple',
      'Pomegranate', 'Cranberry', 'Red currant', 'Red delicious', 'Honeycrisp',
      'Gala', 'Fuji', 'Pink Lady', 'Tomato', 'Cherry tomato', 'Plum', 'Blood orange',
      'Red dragon fruit', 'Dragon fruit', 'Pitaya', 'Lychee', 'Rambutan',
      'Goji berry', 'Red pepper', 'Chili pepper', 'Habanero', 'Cayenne',
      'Miracle fruit', 'Rose hip', 'Hawthorn', 'Serviceberry', 'Lingonberry',
      'Cloudberry? no', 'Red mulberry', 'Acerola', 'Barbados cherry', 'Surinam cherry',
      'Red currants', 'Jujube', 'Strawberry guava', 'Guava', 'Red banana', 'Nectarine', 'Peach'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a citrus fruit': [
    ...T([
      'Orange', 'Lemon', 'Lime', 'Grapefruit', 'Tangerine', 'Mandarin', 'Clementine',
      'Satsuma', 'Pomelo', 'Kumquat', 'Yuzu', 'Bergamot', 'Citron', 'Blood orange',
      'Navel orange', 'Valencia orange', 'Cara cara orange', 'Seville orange',
      'Key lime', 'Persian lime', 'Kaffir lime', 'Makrut lime', 'Finger lime',
      'Calamansi', 'Calamondin', 'Sudachi', 'Kabosu', 'Shikuwasa', 'Mikan',
      'Tangelo', 'Minneola', 'Ugli fruit', 'Buddha\'s hand', 'Meyer lemon',
      'Eureka lemon', 'Oroblanco', 'Sweety', 'Sumo citrus', 'Dekopon', 'Kinnow',
      'Daidai', 'Natsumikan', 'Tachibana', 'Chinotto', 'Rangpur', 'Papeda', 'Calamondin'
    ], 's')
  ],
  'Name a fruit with a pit (stone fruit)': [
    ...T([
      'Peach', 'Plum', 'Cherry', 'Nectarine', 'Apricot', 'Mango', 'Avocado',
      'Olive', 'Date', 'Lychee', 'Longan', 'Rambutan', 'Coconut', 'Pluot',
      'Aprium', 'Damson', 'Mirabelle', 'Greengage', 'Sloe', 'Loquat',
      'White peach', 'Donut peach', 'Flat peach', 'Sour cherry', 'Bing cherry',
      'Rainier cherry', 'Black cherry', 'Maraschino cherry', 'Prune', 'Jujube',
      'Nance', 'Mamey sapote', 'Black sapote? no', 'Sapodilla? no', 'Acai',
      'Coffee cherry', 'Almond', 'Walnut', 'Pecan', 'Pistachio', 'Cashew apple',
      'Miracle fruit', 'Chokecherry', 'Hackberry', 'Sea buckthorn', 'Dogwood fruit'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a type of melon': [
    ...T([
      'Watermelon', 'Cantaloupe', 'Honeydew', 'Casaba', 'Crenshaw', 'Galia',
      'Canary melon', 'Persian melon', 'Santa Claus melon', 'Piel de Sapo',
      'Charentais', 'Sugar baby', 'Moon and stars', 'Yellow watermelon',
      'Orange watermelon', 'Korean melon', 'Chamoe', 'Hami melon', 'Muskmelon',
      'Winter melon', 'Bitter melon', 'Horned melon', 'Kiwano', 'Sprite melon',
      'Honey kiss', 'Sugar kiss', 'Golden honeydew', 'Juan Canary', 'Bailan melon',
      'Yubari King', 'Gac? no', 'Pepino melon', 'Tiger melon', 'Ananas melon',
      'Ambrosia melon', 'Athena cantaloupe', 'Kajari melon', 'Tigger melon'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name an ingredient in classic guacamole': [
    ...T([
      'Avocado', 'Lime', 'Lime juice', 'Salt', 'Sea salt', 'Kosher salt',
      'Onion', 'Red onion', 'White onion', 'Yellow onion', 'Cilantro',
      'Coriander', 'Jalapeño', 'Jalapeno', 'Serrano pepper', 'Serrano',
      'Tomato', 'Roma tomato', 'Garlic', 'Black pepper', 'Cumin', 'Lemon juice',
      'Chili powder', 'Cayenne', 'Cotija cheese', 'Pomegranate seeds', 'Mango',
      'Green onion', 'Scallion', 'Shallot', 'Hot sauce', 'Olive oil', 'Habanero',
      'Poblano', 'Radish', 'Pepitas'
    ], 's')
  ],
  'Name a mammal native to Australia': [
    ...T([
      'Kangaroo', 'Red kangaroo', 'Eastern grey kangaroo', 'Koala', 'Platypus',
      'Echidna', 'Wombat', 'Tasmanian devil', 'Wallaby', 'Quokka', 'Bilby',
      'Numbat', 'Sugar glider', 'Bandicoot', 'Quoll', 'Dingo', 'Dugong',
      'Pademelon', 'Bettong', 'Potoroo', 'Possum', 'Brushtail possum',
      'Ringtail possum', 'Mountain pygmy possum', 'Tree kangaroo', 'Rock wallaby',
      'Kowari', 'Dunnart', 'Antechinus', 'Marsupial mole', 'Flying fox',
      'Ghost bat', 'Australian sea lion', 'Australian fur seal', 'Water rat',
      'Rakali', 'Spinifex hopping mouse', 'Cuscus', 'Leadbeater\'s possum',
      'Greater glider', 'Feather-tail glider', 'Thylacine', 'Tasmanian tiger',
      'Hairy-nosed wombat', 'Short-beaked echidna'
    ], 's')
  ],
  'Name a bird that cannot fly': [
    ...T([
      'Penguin', 'Emperor penguin', 'King penguin', 'Adelie penguin', 'Gentoo penguin',
      'Rockhopper penguin', 'Macaroni penguin', 'Little penguin', 'Galapagos penguin',
      'Ostrich', 'Emu', 'Cassowary', 'Kiwi', 'Rhea', 'Kakapo', 'Dodo',
      'Great auk', 'Moa', 'Elephant bird', 'Takahe', 'Weka', 'Flightless cormorant',
      'Steamer duck', 'Auckland teal', 'Campbell teal', 'Inaccessible Island rail',
      'Guam rail', 'Henderson crake', 'Junin grebe', 'Titicaca grebe',
      'Terror bird', 'Hesperornis', 'Phorusrhacos', 'Silkie chicken', 'Domestic turkey'
    ], 's')
  ],
  'Name a mammal that spends almost its entire life in the water': [
    ...T([
      'Whale', 'Blue whale', 'Humpback whale', 'Sperm whale', 'Fin whale', 'Beluga whale',
      'Narwhal', 'Bowhead whale', 'Right whale', 'Gray whale', 'Minke whale',
      'Orca', 'Killer whale', 'Dolphin', 'Bottlenose dolphin', 'Spinner dolphin',
      'River dolphin', 'Amazon river dolphin', 'Vaquita', 'Porpoise', 'Harbor porpoise',
      'Pilot whale', 'False killer whale', 'Manatee', 'Dugong', 'Sea cow',
      'Steller\'s sea cow', 'Sea otter', 'Hippopotamus? no', 'Seal? no'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a reptile or amphibian with no legs': [
    ...T([
      'Snake', 'Cobra', 'King cobra', 'Python', 'Ball python', 'Reticulated python',
      'Burmese python', 'Boa constrictor', 'Anaconda', 'Green anaconda',
      'Rattlesnake', 'Viper', 'Pit viper', 'Adder', 'Puff adder', 'Black mamba',
      'Taipan', 'Cottonmouth', 'Water moccasin', 'Copperhead', 'Coral snake',
      'Garter snake', 'Corn snake', 'Milk snake', 'King snake', 'Bullsnake',
      'Sea snake', 'Hognose snake', 'Sidewinder', 'Boomslang', 'Fer-de-lance',
      'Bushmaster', 'Legless lizard', 'Glass lizard', 'Slow worm', 'Blind snake',
      'Worm lizard', 'Amphisbaenian', 'Caecilian', 'Siren', 'Lesser siren',
      'Greater siren', 'Amphiuma', 'Olm? no'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name an animal with a famously long tongue': [
    ...T([
      'Giraffe', 'Chameleon', 'Frog', 'Bullfrog', 'Tree frog', 'Toad', 'Anteater',
      'Giant anteater', 'Sun bear', 'Okapi', 'Woodpecker', 'Hummingbird',
      'Tube-lipped nectar bat', 'Pangolin', 'Aardvark', 'Echidna', 'Sloth bear',
      'Blue whale', 'Moth', 'Hawk moth', 'Darwin\'s hawk moth', 'Butterfly',
      'Komodo dragon', 'Monitor lizard', 'Blue-tongued skink', 'Salamander',
      'Palmeless salamander', 'Hydromantes', 'Flamingo', 'Tarsier? no', 'Galago? no',
      'Honey possum', 'Aye-aye', 'Numbat', 'Tamandua', 'Silky anteater'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name an animal known for changing color': [
    ...T([
      'Chameleon', 'Octopus', 'Mimic octopus', 'Blue-ringed octopus', 'Giant Pacific octopus',
      'Squid', 'Cuttlefish', 'Flamboyant cuttlefish', 'Flounder', 'Peacock flounder',
      'Arctic fox', 'Snowshoe hare', 'Arctic hare', 'Stoat', 'Ermine', 'Ptarmigan',
      'Tree frog', 'Gray tree frog', 'Pacific tree frog', 'Anole', 'Green anole',
      'Crab spider', 'Goldenrod crab spider', 'Seahorse', 'Frogfish', 'Scorpionfish',
      'Stonefish', 'Nudibranch', 'Chromodoris', 'Pufferfish', 'Parrotfish', 'Wrasse',
      'Hogfish', 'Nautilus? no', 'Tortoise beetle', 'Golden tortoise beetle',
      'Leaf insect', 'Banded woolly bear? no', 'Peacock mantis shrimp'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name an animal that hibernates or enters torpor in winter': [
    ...T([
      'Bear', 'Black bear', 'Grizzly bear', 'Brown bear', 'Polar bear', 'Bat',
      'Little brown bat', 'Groundhog', 'Woodchuck', 'Marmot', 'Chipmunk',
      'Hedgehog', 'Dormouse', 'Hazel dormouse', 'Edible dormouse', 'Squirrel',
      'Arctic ground squirrel', 'Thirteen-lined ground squirrel', 'Prairie dog',
      'Badger', 'Skunk', 'Raccoon', 'Frog', 'Wood frog', 'Bullfrog', 'Toad',
      'Turtle', 'Box turtle', 'Painted turtle', 'Snapping turtle', 'Tortoise',
      'Desert tortoise', 'Snake', 'Garter snake', 'Rattlesnake', 'Lizard',
      'Gila monster', 'Hummingbird', 'Common poorwill', 'Bumblebee', 'Queen bee',
      'Ladybug', 'Snail', 'Fat-tailed dwarf lemur', 'Mouse lemur', 'Monito del monte',
      'Echidna', 'Pygmy possum', 'Tenrec'
    ], 's')
  ],
  'Name an animal with antlers or horns that lives in North America': [
    ...T([
      'Deer', 'White-tailed deer', 'Mule deer', 'Elk', 'Wapiti', 'Moose',
      'Caribou', 'Reindeer', 'Bison', 'American bison', 'Buffalo',
      'Bighorn sheep', 'Dall sheep', 'Mountain goat', 'Pronghorn', 'Musk ox',
      'Muskox', 'Texas longhorn', 'Cow', 'Bull', 'Goat', 'Sheep', 'Ram',
      'Oryx (introduced)', 'Gemsbok (introduced)', 'Nilgai (introduced)',
      'Axis deer', 'Fallow deer', 'Sika deer', 'Roosevelt elk', 'Tule elk',
      'Black-tailed deer', 'Coues deer', 'Stone sheep'
    ], 's')
  ],
  'Name a common piece of playground equipment': [
    ...T([
      'Swing', 'Swings', 'Tire swing', 'Bucket swing', 'Slide', 'Spiral slide',
      'Tube slide', 'Seesaw', 'Teeter-totter', 'Monkey bars', 'Jungle gym',
      'Climbing frame', 'Merry-go-round', 'Carousel', 'Roundabout', 'Sandbox',
      'Sandpit', 'Spring rider', 'Balance beam', 'Zipline', 'Zip line',
      'Climbing wall', 'Rock wall', 'Fire pole', 'Tunnels', 'Crawl tunnel',
      'Playhouse', 'Bridge', 'Rope bridge', 'Suspension bridge', 'Tetherball',
      'Four square', 'Hopscotch', 'Basketball hoop', 'Splash pad', 'Spinner',
      'Dome climber', 'Geodesic dome', 'Trampoline', 'Chin-up bar', 'Parallel bars',
      'Cargo net', 'Rope ladder', 'Glider', 'Sway fun', 'Picnic table'
    ], 's')
  ],
  'Name a planet or moon you could walk on without immediately sinking into gas': [
    ...T([
      'Mercury', 'Venus', 'Earth', 'Mars', 'Moon', 'Luna', 'Phobos', 'Deimos',
      'Io', 'Europa', 'Ganymede', 'Callisto', 'Titan', 'Enceladus', 'Mimas',
      'Tethys', 'Dione', 'Rhea', 'Iapetus', 'Hyperion', 'Phoebe', 'Miranda',
      'Ariel', 'Umbriel', 'Titania', 'Oberon', 'Triton', 'Proteus', 'Nereid',
      'Charon', 'Pluto', 'Ceres', 'Eris', 'Makemake', 'Haumea', 'Sedna',
      'Quaoar', 'Orcus', 'Gonggong', 'Amalthea'
    ], 's')
  ],
  'Name a planet, dwarf planet, or asteroid named after a Roman god': [
    ...T([
      'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Neptune', 'Pluto',
      'Ceres', 'Vesta', 'Juno', 'Flora', 'Victoria', 'Aurora', 'Bellona',
      'Concordia', 'Pomona', 'Proserpina', 'Fortuna', 'Diana', 'Minerva',
      'Fides', 'Pax', 'Virtus', 'Pietas', 'Justitia', 'Abundantia', 'Veritas',
      'Felicitas', 'Vulcan', 'Apollo', 'Bacchus', 'Janus', 'Orcus', 'Salacia',
      'Quirinus', 'Liber', 'Silvanus', 'Ops', 'Faunus', 'Picumnus', 'Portunus',
      'Terminus', 'Lavinia', 'Egeria', 'Feronia', 'Lucretia'
    ], 's')
  ],
  'Name an instrument you play with a bow': [
    ...T([
      'Violin', 'Viola', 'Cello', 'Violoncello', 'Double bass', 'Contrabass',
      'Upright bass', 'Erhu', 'Sarangi', 'Morin khuur', 'Horsehead fiddle',
      'Nyckelharpa', 'Hurdy-gurdy? no', 'Viol', 'Viola da gamba', 'Violone',
      'Rebec', 'Fiddle', 'Hardanger fiddle', 'Kemenche', 'Kamancheh', 'Rabab',
      'Rebab', 'Gusle', 'Gudok', 'Baryton', 'Arpeggione', 'Octobass',
      'Musical saw', 'Saw', 'Vibraphone', 'Marimba', 'Psaltery', 'Bowed psaltery',
      'Yayli tambur', 'Tromba marina', 'Sitar? no', 'Esraj', 'Dilruba', 'Saringda',
      'Gaohu', 'Zhonghu', 'Banhu', 'Jinghu', 'Haegum', 'Kokyu'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a musical instrument that does not require electricity and has keys': [
    ...T([
      'Piano', 'Grand piano', 'Upright piano', 'Harpsichord', 'Pipe organ', 'Organ',
      'Reed organ', 'Harmonium', 'Celesta', 'Clavichord', 'Accordion',
      'Concertina', 'Bandoneon', 'Melodica', 'Pianica', 'Flute', 'Piccolo',
      'Clarinet', 'Bass clarinet', 'Oboe', 'English horn', 'Bassoon', 'Contrabassoon',
      'Saxophone', 'Alto sax', 'Tenor sax', 'Soprano sax', 'Baritone sax',
      'Trumpet? no', 'Horn? no', 'Spinet', 'Virginal', 'Fortepiano', 'Calliope',
      'Carillon', 'Glockenspiel', 'Toy piano', 'Typewriter (used as instrument)'
    ].filter(x => !x.includes('?')), 's')
  ],
  'Name a landmark in France outside of Paris': [
    ...T([
      'Mont-Saint-Michel', 'Mont Saint-Michel', 'Palace of Versailles', 'Versailles',
      'Pont du Gard', 'Loire Valley', 'Château de Chambord', 'Chambord',
      'Château de Chenonceau', 'Chenonceau', 'Carcassonne', 'Cité de Carcassonne',
      'Millau Viaduct', 'Dune of Pilat', 'Dune du Pilat', 'Mont Blanc',
      'Omaha Beach', 'Utah Beach', 'Juno Beach', 'Normandy', 'Étretat', 'Etretat',
      'Gorges du Verdon', 'Verdon Gorge', 'Palais des Papes', 'Avignon Bridge',
      'Pont d\'Avignon', 'Notre-Dame de la Garde', 'Basilica of Fourvière',
      'Strasbourg Cathedral', 'Reims Cathedral', 'Chartres Cathedral',
      'Rouen Cathedral', 'Amiens Cathedral', 'Lascaux', 'Lascaux Caves',
      'Carnac Stones', 'Chamonix', 'Aiguille du Midi', 'Promenade des Anglais',
      'Calanques', 'Château d\'If', 'Arles Amphitheatre', 'Nîmes Arena',
      'Maison Carrée', 'Giverny', 'Monet\'s Garden', 'Puy de Dôme',
      'Fontainebleau', 'Palace of Fontainebleau', 'Vaux-le-Vicomte', 'Colmar',
      'Saint-Malo', 'Biarritz', 'Cannes', 'Saint-Tropez', 'Vimy Ridge',
      'Verdun', 'Hospice de Beaune', 'Abbey of Fontenay', 'Albi Cathedral',
      'Rocamadour', 'Le Puy-en-Velay', 'Château de Chantilly'
    ], 's')
  ],
  'Name a famous monument or memorial in Washington, D.C.': [
    ...T([
      'Washington Monument', 'Lincoln Memorial', 'Jefferson Memorial',
      'Vietnam Veterans Memorial', 'Vietnam Wall', 'Korean War Veterans Memorial',
      'World War II Memorial', 'Martin Luther King Jr. Memorial', 'MLK Memorial',
      'Franklin Delano Roosevelt Memorial', 'FDR Memorial', 'Iwo Jima Memorial',
      'Marine Corps War Memorial', 'Albert Einstein Memorial',
      'National Law Enforcement Officers Memorial', 'Eisenhower Memorial',
      'National World War I Memorial', 'District of Columbia War Memorial',
      'U.S. Navy Memorial', 'Air Force Memorial', 'Pentagon Memorial',
      'African American Civil War Memorial', 'George Mason Memorial',
      'John Ericsson National Memorial', 'Titanic Memorial', 'Ulysses S. Grant Memorial',
      'James A. Garfield Memorial', 'Columbus Fountain', 'Peace Monument',
      'Freedom Plaza', 'Tomb of the Unknown Soldier', 'Arlington House'
    ], 's')
  ],
  'Name a famous clock or bell around the world': [
    ...T([
      'Big Ben', 'Elizabeth Tower', 'Liberty Bell', 'Tsar Bell', 'Prague Astronomical Clock',
      'Prague Orloj', 'Orloj', 'Zytglogge', 'Glockenspiel', 'Rathaus-Glockenspiel',
      'Doomsday Clock', 'Grand Central Clock', 'Peace Bell', 'World Peace Bell',
      'Great Bell of Dhammazedi', 'Yongle Bell', 'Bell of King Seongdeok',
      'Emille Bell', 'Chion-in Bell', 'Mingun Bell', 'Big Joe', 'Great Paul',
      'Great Tom', 'Freedom Bell', 'Kaiserglocke', 'St. Peter\'s Bell',
      'Colgate Clock', 'Allen-Bradley Clock', 'Makkah Royal Clock Tower', 'Abraj Al Bait',
      'Strasbourg Astronomical Clock', 'Wells Cathedral Clock', 'Salisbury Cathedral Clock',
      'Oslo City Hall Clock', 'Spasskaya Tower Clock', 'Kremlin Clock',
      'Metronome (Prague)', 'Corpus Clock', '10,000 Year Clock', 'Clock of the Long Now',
      'Atomic Clock', 'Greenwich Mean Time Clock', 'Shepherd Gate Clock'
    ], 's')
  ],
  'Name a video game console made before 1995': [
    ...T([
      'NES', 'Nintendo Entertainment System', 'Famicom', 'SNES',
      'Super Nintendo', 'Super Famicom', 'Game Boy', 'Virtual Boy? 1995',
      'Sega Genesis', 'Mega Drive', 'Sega Master System', 'Master System',
      'Sega Game Gear', 'Game Gear', 'Sega CD', 'Sega 32X', 'Sega Saturn',
      'SG-1000', 'Atari 2600', 'Atari 5200', 'Atari 7800', 'Atari Lynx',
      'Atari Jaguar', 'Atari Pong', 'Magnavox Odyssey', 'Magnavox Odyssey 2',
      'Intellivision', 'ColecoVision', 'Coleco Telstar', 'Vectrex',
      'TurboGrafx-16', 'PC Engine', 'Neo Geo', 'Neo Geo AES', 'Neo Geo CD',
      '3DO', '3DO Interactive Multiplayer', 'Philips CD-i', 'Commodore 64GS',
      'Amiga CD32', 'Fairchild Channel F', 'Bally Astrocade', 'Emerson Arcadia 2001',
      'PlayStation', 'Sony PlayStation', 'PS1'
    ].filter(x => !x.includes('1995')), 's')
  ],
  'Name a famous landmark in Egypt': [
    ...T([
      'Great Pyramid of Giza', 'Pyramids of Giza', 'Great Sphinx of Giza', 'The Sphinx',
      'Sphinx', 'Karnak', 'Karnak Temple', 'Luxor Temple', 'Valley of the Kings',
      'Valley of the Queens', 'Abu Simbel', 'Philae Temple', 'Temple of Philae',
      'Temple of Hatshepsut', 'Deir el-Bahari', 'Step Pyramid of Djoser', 'Saqqara',
      'Red Pyramid', 'Bent Pyramid', 'Temple of Edfu', 'Kom Ombo', 'Dendera',
      'Temple of Dendera', 'Abydos', 'Catacombs of Kom El Shoqafa',
      'Bibliotheca Alexandrina', 'Library of Alexandria', 'Citadel of Qaitbay',
      'Cairo Citadel', 'Citadel of Saladin', 'Mosque of Muhammad Ali',
      'Al-Azhar Mosque', 'Mosque of Ibn Tulun', 'Khan el-Khalili', 'Cairo Tower',
      'Egyptian Museum', 'Grand Egyptian Museum', 'Colossi of Memnon',
      'Aswan High Dam', 'Suez Canal', 'Mount Sinai', 'St. Catherine\'s Monastery',
      'White Desert', 'Siwa Oasis', 'Unfinished Obelisk', 'Medinet Habu', 'Ramesseum'
    ], 's')
  ],
  'Name a famous cartoon character from Looney Tunes': [
    ...T([
      'Bugs Bunny', 'Daffy Duck', 'Porky Pig', 'Elmer Fudd', 'Tweety', 'Tweety Bird',
      'Sylvester', 'Sylvester the Cat', 'Wile E. Coyote', 'Road Runner',
      'Yosemite Sam', 'Tasmanian Devil', 'Taz', 'Marvin the Martian',
      'Foghorn Leghorn', 'Pepe Le Pew', 'Pepé Le Pew', 'Speedy Gonzales',
      'Lola Bunny', 'Granny', 'Gossamer', 'Michigan J. Frog', 'Sam Sheepdog',
      'Ralph Wolf', 'Barnyard Dawg', 'Henery Hawk', 'Witch Hazel',
      'Rocky and Mugsy', 'Pete Puma', 'Beaky Buzzard', 'Nasty Canasta',
      'Cecil Turtle', 'Slowpoke Rodriguez', 'Hector the Bulldog', 'Marc Antony',
      'Pussyfoot', 'Sylvester Jr.', 'Penelope Pussycat', 'Hubie and Bertie',
      'Charlie Dog', 'Claude Cat', 'Sniffles', 'Babbit and Catstello', 'Cool Cat',
      'Bosko', 'Honey', 'Buddy', 'Goopy Geer', 'K-9', 'Hugo the Abominable Snowman',
      'Playboy Penguin', 'Three Bears', 'Egghead', 'Dodo'
    ], 's')
  ]
};
