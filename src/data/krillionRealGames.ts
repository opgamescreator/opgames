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

export const REAL_ARCHIVE_GAMES: KrillionGameSet[] = [
  makeGame('archive-144', 'archive', 144, 'Dive #144', [
    {
      text: 'Name a planet in our Solar System with at least one confirmed moon',
      a: [
        ['Earth', 'p'], ['Jupiter', 'p'], ['Saturn', 'p'], ['Mars', 't'],
        ['Neptune', 's'], ['Uranus', 's'], ['Pluto', 'r'], ['Eris', 'd'], ['Haumea', 'd'],
        ['Makemake', 'd'], ['Orcus', 'k', 'Even tiny Kuiper Belt dwarf planets carry moons—Orcus shares a binary dance with Vanth.']
      ]
    },
    {
      text: 'Name a famous painting in the Louvre or MoMA',
      a: [
        ['Mona Lisa', 'p'], ['Starry Night', 'p'], ['The Starry Night', 'p'],
        ['Liberty Leading the People', 't'], ['Venus de Milo', 't'], ['Water Lilies', 's'],
        ['The Raft of the Medusa', 's'], ['Les Demoiselles d’Avignon', 's'], ['The Persistence of Memory', 's'],
        ['Campbell’s Soup Cans', 's'], ['Christina’s World', 'r'], ['Wedding at Cana', 'r'],
        ['The Lacemaker', 'd'], ['The Fortune Teller', 'd'],
        ['Gabrielle d’Estrées and One of Her Sisters', 'k', 'Hanging quietly in the Louvre—famous for one of art history’s strangest pinches.']
      ]
    },
    {
      text: 'Name a type of pizza topping other than cheese or pepperoni',
      a: [
        ['Mushroom', 'p'], ['Mushrooms', 'p'], ['Sausage', 'p'], ['Pineapple', 'p'], ['Pepper', 'p'], ['Green Peppers', 'p'],
        ['Onion', 't'], ['Olives', 't'], ['Black Olives', 't'], ['Ham', 't'], ['Bacon', 's'], ['Basil', 's'],
        ['Spinach', 's'], ['Jalapeno', 's'], ['Anchovies', 's'], ['Salami', 's'], ['Garlic', 's'], ['Chicken', 's'],
        ['Artichoke', 'r'], ['Prosciutto', 'r'], ['Arugula', 'r'], ['Sun-Dried Tomatoes', 'd'], ['Ricotta', 'd'],
        ['Nduja', 'k', 'Calabria’s fiery spreadable pork paste that melts into crimson puddles over blistering crust.']
      ]
    },
    {
      text: 'Name an animal that hibernates or enters torpor in winter',
      a: [
        ['Bear', 'p'], ['Black Bear', 'p'], ['Grizzly Bear', 'p'], ['Hedgehog', 't'], ['Groundhog', 't'],
        ['Bat', 's'], ['Chipmunk', 's'], ['Squirrel', 's'], ['Frog', 's'], ['Turtle', 's'], ['Snake', 's'],
        ['Badger', 'r'], ['Dormouse', 'r'], ['Marmot', 'r'], ['Woodchuck', 'r'], ['Box Turtle', 'd'], ['Garter Snake', 'd'],
        ['Common Poorwill', 'k', 'The only bird known to enter true seasonal hibernation for weeks at a time in desert rock crevices.']
      ]
    },
    {
      text: 'Name a musical instrument that does not require electricity and has keys',
      a: [
        ['Piano', 'p'], ['Grand Piano', 'p'], ['Harpsichord', 't'], ['Accordion', 't'],
        ['Organ', 's'], ['Pipe Organ', 's'], ['Celesta', 'r'], ['Clavichord', 'r'], ['Melodica', 'r'], ['Concertina', 'd'],
        ['Hurdy-Gurdy', 'd'], ['Harmonium', 'd'],
        ['Virginal', 'k', 'A rectangular Elizabethan cousin of the harpsichord small enough to rest across a table or lap.']
      ]
    },
    {
      text: 'Name a board game that uses a hexagonal grid or tiles',
      a: [
        ['Catan', 'p'], ['Settlers of Catan', 'p'], ['Chinese Checkers', 't'],
        ['Twilight Imperium', 's'], ['Terraforming Mars', 's'], ['Gloomhaven', 's'], ['Carcassonne', 's'],
        ['Hive', 'r'], ['Scythe', 'r'], ['Cascadia', 'r'], ['Eclipse', 'd'], ['Mage Knight', 'd'],
        ['Heroscape', 'k', 'Snap-together plastic hex hills that turned every living room floor into a miniature battlefield in 2004.']
      ]
    },
    {
      text: 'Name a mammal native to Australia',
      a: [
        ['Kangaroo', 'p'], ['Koala', 'p'], ['Platypus', 'p'], ['Wombat', 't'], ['Tasmanian Devil', 't'],
        ['Wallaby', 's'], ['Echidna', 's'], ['Dingo', 's'], ['Sugar Glider', 's'], ['Quokka', 's'],
        ['Bandicoot', 'r'], ['Bilby', 'r'], ['Quoll', 'r'], ['Numbat', 'd'], ['Tree-Kangaroo', 'd'],
        ['Rakali', 'k', 'Australia’s sleek semi-aquatic water rat with webbed hind feet and a white-tipped tail.']
      ]
    }
  ], '2026-12-06'),

  makeGame('archive-143', 'archive', 143, 'Dive #143', [
    {
      text: 'Name a fast-food restaurant chain founded before 1960',
      a: [
        ['McDonald’s', 'p'], ['Burger King', 'p'], ['KFC', 'p'], ['Dairy Queen', 't'], ['In-N-Out', 't'],
        ['White Castle', 's'], ['Sonic', 's'], ['A&W', 's'], ['Pizza Hut', 's'], ['Dunkin’', 's'], ['Little Caesars', 's'],
        ['Whataburger', 'r'], ['Jack in the Box', 'r'], ['Carl’s Jr.', 'r'], ['Hardee’s', 'r'], ['Church’s Chicken', 'd'],
        ['Nathan’s Famous', 'k', 'Started as a five-cent Coney Island hot dog stand in 1916—older than sliced bread.']
      ]
    },
    {
      text: 'Name a chemical element that is liquid at or near room temperature',
      a: [
        ['Mercury', 'p'], ['Bromine', 'p'],
        ['Gallium', 't'], ['Cesium', 's'], ['Francium', 'r'], ['Rubidium', 'd'],
        ['Quicksilver', 'k', 'Alchemists named mercury after the swift messenger god because it darts across any tilted surface.']
      ]
    },
    {
      text: 'Name a classic arcade video game released before 1985',
      a: [
        ['Pac-Man', 'p'], ['Donkey Kong', 'p'], ['Space Invaders', 'p'], ['Pong', 'p'],
        ['Galaga', 't'], ['Asteroids', 't'], ['Frogger', 's'], ['Centipede', 's'], ['Dig Dug', 's'], ['Ms. Pac-Man', 's'],
        ['Defender', 'r'], ['Joust', 'r'], ['Q*bert', 'r'], ['Tempest', 'r'], ['Missile Command', 'r'], ['Paperboy', 'd'],
        ['Polybius', 'd'], ['Marble Madness', 'd'],
        ['Computer Space', 'k', 'Nolan Bushnell’s fiberglass-shelled 1971 pioneer—the very first commercial coin-op arcade machine.']
      ]
    },
    {
      text: 'Name a famous scientist who won a Nobel Prize',
      a: [
        ['Albert Einstein', 'p'], ['Marie Curie', 'p'], ['Richard Feynman', 't'], ['Niels Bohr', 't'],
        ['Max Planck', 's'], ['Alexander Fleming', 's'], ['Werner Heisenberg', 's'], ['Erwin Schrodinger', 's'], ['Enrico Fermi', 's'],
        ['Linus Pauling', 'r'], ['Pierre Curie', 'r'], ['Paul Dirac', 'r'], ['Jennifer Doudna', 'r'], ['Emmanuelle Charpentier', 'r'],
        ['John Bardeen', 'd'], ['Subrahmanyan Chandrasekhar', 'd'], ['Tu Youyou', 'd'],
        ['Maria Goeppert Mayer', 'k', 'Developed the nuclear shell model while working unpaid in university basements before winning the 1963 physics prize.']
      ]
    },
    {
      text: 'Name something found inside a standard deck of playing cards (rank or suit)',
      a: [
        ['Ace', 'p'], ['King', 'p'], ['Queen', 'p'], ['Jack', 'p'], ['Hearts', 'p'], ['Spades', 'p'], ['Diamonds', 'p'], ['Clubs', 'p'],
        ['Joker', 't'], ['Ace of Spades', 't'], ['Queen of Hearts', 's'], ['Deuce', 's'], ['Ten', 's'], ['Seven', 's'],
        ['Jack of Diamonds', 'r'], ['Suicide King', 'r'], ['One-Eyed Jack', 'd'],
        ['Trey', 'k', 'Card-table slang for a three—still echoed in old poker and bridge parlance.']
      ]
    },
    {
      text: 'Name a volcano or mountain with snow at its summit year-round',
      a: [
        ['Mount Everest', 'p'], ['Mount Kilimanjaro', 'p'], ['Mount Fuji', 't'], ['Matterhorn', 't'],
        ['Mont Blanc', 's'], ['Mount Rainier', 's'], ['K2', 's'], ['Denali', 's'], ['Mount Kenya', 'r'],
        ['Cotopaxi', 'r'], ['Chimborazo', 'r'], ['Aconcagua', 'r'], ['Popocatepetl', 'd'],
        ['Pico Cristóbal Colón', 'k', 'Colombia’s snow-crowned peak soaring 5,700 metres just 42 km from the warm Caribbean Sea.']
      ]
    },
    {
      text: 'Name a type of cloud storage, email, or messaging app',
      a: [
        ['Gmail', 'p'], ['WhatsApp', 'p'], ['Discord', 'p'], ['iMessage', 'p'], ['Google Drive', 'p'],
        ['Slack', 't'], ['Telegram', 't'], ['Dropbox', 's'], ['Outlook', 's'], ['Signal', 's'], ['OneDrive', 's'],
        ['Yahoo Mail', 's'], ['iCloud', 's'], ['Proton Mail', 'r'], ['Box', 'r'], ['Mattermost', 'd'],
        ['Zulip', 'k', 'Open-source team chat built around strict topic-threaded streams instead of noisy channels.']
      ]
    }
  ], '2026-12-05'),

  makeGame('archive-142', 'archive', 142, 'Dive #142', [
    {
      text: 'Name an animal with hooves',
      a: [
        ['Horse', 'p'], ['Cow', 'p'], ['Pig', 'p'], ['Deer', 'p'], ['Goat', 't'], ['Sheep', 't'],
        ['Zebra', 's'], ['Giraffe', 's'], ['Moose', 's'], ['Donkey', 's'], ['Camel', 's'], ['Hippopotamus', 's'],
        ['Rhinoceros', 'r'], ['Tapir', 'r'], ['Bison', 'r'], ['Gazelle', 'r'], ['Okapi', 'd'], ['Pronghorn', 'd'],
        ['Babirusa', 'k', 'An Indonesian wild swine whose upper tusks grow straight upward through the roof of its snout.']
      ]
    },
    {
      text: 'Name a musical genre that originated in the United States',
      a: [
        ['Jazz', 'p'], ['Rock', 'p'], ['Hip Hop', 'p'], ['Rap', 'p'], ['Country', 'p'], ['Blues', 't'],
        ['R&B', 's'], ['Gospel', 's'], ['Soul', 's'], ['Funk', 's'], ['Bluegrass', 's'], ['Disco', 's'], ['House', 's'],
        ['Techno', 'r'], ['Ragtime', 'r'], ['Grunge', 'r'], ['Bebop', 'r'], ['Zydeco', 'd'], ['Doo-Wop', 'd'],
        ['Go-go', 'k', 'Washington, D.C.’s percussive funk movement built around nonstop live conga and cowbell grooves.']
      ]
    },
    {
      text: 'Name a US state that borders Mexico',
      a: [
        ['Texas', 'p'], ['California', 'p'], ['Arizona', 'p'], ['New Mexico', 't'],
        ['State of Texas', 's'], ['State of California', 's'], ['State of Arizona', 'r'], ['State of New Mexico', 'd'],
        ['Baja Border', 'k', 'Trick check: only four US states actually touch Mexico—California, Arizona, New Mexico, and Texas!']
      ]
    },
    {
      text: 'Name something commonly worn on your feet besides regular sneakers',
      a: [
        ['Socks', 'p'], ['Boots', 'p'], ['Sandals', 'p'], ['Flip-Flops', 'p'], ['Slippers', 'p'],
        ['Crocs', 't'], ['High Heels', 't'], ['Loafers', 's'], ['Cleats', 's'], ['Ice Skates', 's'], ['Ballet Shoes', 's'],
        ['Moccasins', 'r'], ['Espadrilles', 'r'], ['Clogs', 'r'], ['Galoshes', 'd'], ['Snowshoes', 'd'],
        ['Geta', 'k', 'Traditional Japanese wooden platform sandals held on with a cloth thong between the toes.']
      ]
    },
    {
      text: 'Name a moon of Jupiter or Saturn',
      a: [
        ['Titan', 'p'], ['Europa', 'p'], ['Io', 't'], ['Ganymede', 't'], ['Callisto', 's'],
        ['Enceladus', 's'], ['Mimas', 'r'], ['Rhea', 'r'], ['Iapetus', 'r'], ['Dione', 'd'], ['Tethys', 'd'], ['Amalthea', 'd'],
        ['Hyperion', 'k', 'Saturn’s sponge-shaped moon tumbling chaotically like a cosmic pumice stone.']
      ]
    },
    {
      text: 'Name a famous detective or crime novel author',
      a: [
        ['Agatha Christie', 'p'], ['Arthur Conan Doyle', 'p'], ['Sir Arthur Conan Doyle', 'p'],
        ['Raymond Chandler', 't'], ['Dan Brown', 't'], ['James Patterson', 's'], ['John Grisham', 's'],
        ['Dashiell Hammett', 's'], ['Gillian Flynn', 's'], ['Stieg Larsson', 's'], ['Edgar Allan Poe', 'r'],
        ['Michael Connelly', 'r'], ['Tana French', 'd'], ['Dorothy L. Sayers', 'd'],
        ['Georges Simenon', 'k', 'Wrote 75 Inspector Maigret novels at blistering speed, often finishing an entire book in eleven days.']
      ]
    },
    {
      text: 'Name a spice or herb commonly used in Italian cooking',
      a: [
        ['Basil', 'p'], ['Oregano', 'p'], ['Garlic', 'p'], ['Parsley', 't'], ['Rosemary', 't'],
        ['Thyme', 's'], ['Sage', 's'], ['Red Pepper Flakes', 's'], ['Black Pepper', 's'], ['Fennel', 'r'],
        ['Bay Leaf', 'r'], ['Marjoram', 'd'], ['Saffron', 'd'],
        ['Nepitella', 'k', 'Wild Tuscan calamint tasting like a cross between mint and oregano, prized with porcini mushrooms.']
      ]
    }
  ], '2026-12-04'),

  makeGame('archive-141', 'archive', 141, 'Dive #141', [
    {
      text: 'Name a Disney princess who does NOT come from Europe',
      a: [
        ['Mulan', 'p'], ['Jasmine', 'p'], ['Moana', 'p'], ['Pocahontas', 't'], ['Tiana', 't'],
        ['Raya', 's'], ['Princess Jasmine', 's'], ['Elena of Avalor', 'r'], ['Kida', 'd'],
        ['Asha', 'k', 'From 2023’s Wish—set on the Mediterranean-inspired island kingdom of Rosas.']
      ]
    },
    {
      text: 'Name a tool used by a carpenter or woodworker',
      a: [
        ['Hammer', 'p'], ['Saw', 'p'], ['Drill', 'p'], ['Screwdriver', 'p'], ['Tape Measure', 't'],
        ['Chisel', 't'], ['Level', 's'], ['Sander', 's'], ['Plane', 's'], ['Router', 's'], ['Square', 's'],
        ['Mallet', 'r'], ['Clamp', 'r'], ['Lathe', 'r'], ['Jigsaw', 'r'], ['Awl', 'd'], ['Spokeshave', 'd'],
        ['Marking Gauge', 'k', 'Scribe-tipped wooden block that scores a dead-parallel line along a board’s edge before cutting.']
      ]
    },
    {
      text: 'Name a famous Ancient Greek philosopher, playwright, or mathematician',
      a: [
        ['Socrates', 'p'], ['Plato', 'p'], ['Aristotle', 'p'], ['Pythagoras', 'p'],
        ['Archimedes', 't'], ['Euclid', 't'], ['Homer', 's'], ['Sophocles', 's'], ['Euripides', 's'], ['Diogenes', 's'],
        ['Epicurus', 'r'], ['Heraclitus', 'r'], ['Thales', 'r'], ['Aristophanes', 'r'], ['Zeno', 'd'], ['Eratosthenes', 'd'],
        ['Hypatia', 'k', 'Alexandria’s brilliant astronomer and mathematician of the 4th century CE, celebrated across the ancient Mediterranean.']
      ]
    },
    {
      text: 'Name a flavor of ice cream traditionally sold in a classic parlor',
      a: [
        ['Vanilla', 'p'], ['Chocolate', 'p'], ['Strawberry', 'p'], ['Mint Chocolate Chip', 'p'], ['Cookies and Cream', 'p'],
        ['Cookie Dough', 't'], ['Rocky Road', 't'], ['Pistachio', 's'], ['Butter Pecan', 's'], ['Coffee', 's'],
        ['Neapolitan', 's'], ['Rum Raisin', 'r'], ['Cherry Garcia', 'r'], ['Moose Tracks', 'r'], ['Superman', 'd'], ['Teaberry', 'd'],
        ['Spumoni', 'k', 'Layered Italian molded gelato of cherry, pistachio, and chocolate dotted with candied fruit.']
      ]
    },
    {
      text: 'Name a planet, dwarf planet, or asteroid named after a Roman god',
      a: [
        ['Mars', 'p'], ['Jupiter', 'p'], ['Venus', 'p'], ['Saturn', 'p'], ['Neptune', 'p'], ['Mercury', 't'], ['Pluto', 't'],
        ['Ceres', 's'], ['Juno', 'r'], ['Vesta', 'r'], ['Flora', 'd'],
        ['Sedna', 'd'],
        ['Orcus', 'k', 'A distant Kuiper Belt plutino named for the Roman god of the underworld and broken oaths.']
      ]
    },
    {
      text: 'Name a famous racehorse or fictional horse',
      a: [
        ['Secretariat', 'p'], ['Black Beauty', 'p'], ['Pegasus', 't'], ['Seabiscuit', 't'], ['Spirit', 's'],
        ['Shadowfax', 's'], ['Epona', 's'], ['BoJack Horseman', 's'], ['Roach', 'r'], ['Artax', 'r'],
        ['Man o’ War', 'r'], ['Maximus', 'r'], ['Rocinante', 'd'], ['Bucephalus', 'd'],
        ['Incitatus', 'k', 'Caligula’s pampered stallion who supposedly got a marble stall and was nearly named a Roman consul.']
      ]
    },
    {
      text: 'Name a country whose official or primary language is Spanish',
      a: [
        ['Spain', 'p'], ['Mexico', 'p'], ['Argentina', 'p'], ['Colombia', 'p'], ['Peru', 't'], ['Chile', 't'],
        ['Cuba', 's'], ['Venezuela', 's'], ['Ecuador', 's'], ['Guatemala', 's'], ['Costa Rica', 's'], ['Dominican Republic', 's'],
        ['Bolivia', 'r'], ['Paraguay', 'r'], ['Uruguay', 'r'], ['Honduras', 'r'], ['Nicaragua', 'r'], ['El Salvador', 'd'],
        ['Equatorial Guinea', 'k', 'The only sovereign nation in mainland Africa where Spanish is an official language.']
      ]
    }
  ], '2026-12-03'),

  makeGame('archive-140', 'archive', 140, 'Dive #140', [
    {
      text: 'Name a breakfast food traditionally served warm',
      a: [
        ['Pancakes', 'p'], ['Waffles', 'p'], ['Eggs', 'p'], ['Bacon', 'p'], ['Toast', 'p'],
        ['Oatmeal', 't'], ['French Toast', 't'], ['Omelet', 's'], ['Hash Browns', 's'], ['Sausage', 's'], ['Biscuits and Gravy', 's'],
        ['Grits', 'r'], ['Crepes', 'r'], ['Shakshuka', 'r'], ['Huevos Rancheros', 'r'], ['Frittata', 'd'], ['Congee', 'd'],
        ['Khachapuri', 'k', 'Georgia’s boat-shaped cheese bread crowned with a runny golden egg yolk and melting butter.']
      ]
    },
    {
      text: 'Name a reptile',
      a: [
        ['Snake', 'p'], ['Lizard', 'p'], ['Turtle', 'p'], ['Alligator', 'p'], ['Crocodile', 'p'],
        ['Iguana', 't'], ['Gecko', 't'], ['Chameleon', 's'], ['Tortoise', 's'], ['Komodo Dragon', 's'], ['Python', 's'],
        ['Cobra', 's'], ['Rattlesnake', 's'], ['Bearded Dragon', 'r'], ['Monitor Lizard', 'r'], ['Gila Monster', 'r'],
        ['Tuatara', 'd'], ['Gharial', 'd'],
        ['Thorny Devil', 'k', 'An armored Australian desert lizard that channels morning dew straight to its mouth through skin grooves.']
      ]
    },
    {
      text: 'Name a famous landmark in London',
      a: [
        ['Big Ben', 'p'], ['London Eye', 'p'], ['Buckingham Palace', 'p'], ['Tower Bridge', 'p'], ['Tower of London', 't'],
        ['Westminster Abbey', 's'], ['British Museum', 's'], ['St. Paul’s Cathedral', 's'], ['Trafalgar Square', 's'],
        ['Hyde Park', 's'], ['Piccadilly Circus', 'r'], ['The Shard', 'r'], ['Globe Theatre', 'r'], ['Kensington Palace', 'd'],
        ['30 St Mary Axe', 'k', 'Known everywhere as The Gherkin—Norman Foster’s bullet-shaped glass tower in the financial district.']
      ]
    },
    {
      text: 'Name a video game character who wears a hat or helmet',
      a: [
        ['Mario', 'p'], ['Luigi', 'p'], ['Link', 'p'], ['Master Chief', 'p'],
        ['Samus Aran', 't'], ['Wario', 't'], ['Toad', 's'], ['Ash Ketchum', 's'], ['Doomguy', 's'], ['Scout', 's'],
        ['Captain Falcon', 'r'], ['Mega Man', 'r'], ['Arthur Morgan', 'r'], ['Professor Layton', 'r'], ['Klonoa', 'd'],
        ['Cappy', 'k', 'Not just wearing a hat—he literally IS Mario’s sentient bonnet in Super Mario Odyssey.']
      ]
    },
    {
      text: 'Name a type of bridge structure (engineering type, not a specific bridge)',
      a: [
        ['Suspension Bridge', 'p'], ['Arch Bridge', 'p'], ['Drawbridge', 't'], ['Cable-Stayed Bridge', 't'],
        ['Beam Bridge', 's'], ['Truss Bridge', 's'], ['Cantilever Bridge', 's'], ['Swing Bridge', 'r'], ['Lift Bridge', 'r'],
        ['Bascule Bridge', 'd'], ['Pontoon Bridge', 'd'],
        ['Transporter Bridge', 'k', 'Suspends a moving gondola high above the river like an aerial ferry instead of carrying traffic on the span itself.']
      ]
    },
    {
      text: 'Name a noble gas on the periodic table',
      a: [
        ['Helium', 'p'], ['Neon', 'p'], ['Argon', 't'], ['Krypton', 't'], ['Xenon', 's'], ['Radon', 'r'], ['Oganesson', 'd'],
        ['Element 118', 'k', 'Oganesson sits at the bottom of Group 18—so heavy that relativistic effects scramble its noble-gas behavior.']
      ]
    },
    {
      text: 'Name a famous ship that sank in real history',
      a: [
        ['Titanic', 'p'], ['RMS Titanic', 'p'], ['Lusitania', 't'], ['Bismarck', 's'], ['Edmund Fitzgerald', 's'],
        ['USS Arizona', 's'], ['Andrea Doria', 'r'], ['Britannic', 'r'], ['Endurance', 'r'], ['Vasa', 'd'],
        ['Empress of Ireland', 'd'],
        ['SS Sultana', 'k', 'Exploded on the Mississippi River in April 1865—still the deadliest maritime disaster in US history.']
      ]
    }
  ], '2026-12-02'),

  makeGame('archive-139', 'archive', 139, 'Dive #139', [
    {
      text: 'Name a country in Europe with NO sea coastline (landlocked)',
      a: [
        ['Switzerland', 'p'], ['Austria', 'p'], ['Hungary', 'p'], ['Czechia', 't'], ['Czech Republic', 't'],
        ['Luxembourg', 's'], ['Slovakia', 's'], ['Serbia', 's'], ['Belarus', 's'], ['Vatican City', 's'],
        ['Andorra', 'r'], ['San Marino', 'r'], ['Liechtenstein', 'r'], ['Moldova', 'r'], ['North Macedonia', 'd'],
        ['Kosovo', 'k', 'Double-check every shore—Andorra, San Marino, Liechtenstein, and Kosovo all tuck neatly between land neighbors.']
      ]
    },
    {
      text: 'Name a Pixar movie released in the 2010s',
      a: [
        ['Toy Story 3', 'p'], ['Inside Out', 'p'], ['Coco', 'p'], ['Finding Dory', 't'], ['Brave', 't'],
        ['Monsters University', 's'], ['Cars 2', 's'], ['Incredibles 2', 's'], ['Toy Story 4', 's'],
        ['Cars 3', 'r'],
        ['The Good Dinosaur', 'k', '2015’s lushly animated alternate-history asteroid miss that quietly became Pixar’s lowest-grossing film.']
      ]
    },
    {
      text: 'Name a type of bean or legume',
      a: [
        ['Black Bean', 'p'], ['Kidney Bean', 'p'], ['Pinto Bean', 'p'], ['Green Bean', 'p'], ['Peanut', 't'],
        ['Chickpea', 't'], ['Garbanzo', 't'], ['Lentil', 's'], ['Soybean', 's'], ['Lima Bean', 's'], ['Navy Bean', 's'],
        ['Cannellini', 'r'], ['Edamame', 'r'], ['Fava Bean', 'r'], ['Mung Bean', 'd'], ['Adzuki Bean', 'd'],
        ['Lupini', 'k', 'Tangy golden Mediterranean snack beans soaked for days in brine before eating straight from the peel.']
      ]
    },
    {
      text: 'Name an instrument you play with a bow',
      a: [
        ['Violin', 'p'], ['Cello', 'p'], ['Viola', 't'], ['Double Bass', 's'], ['Fiddle', 's'],
        ['Erhu', 'r'], ['Viola da Gamba', 'd'], ['Hurdy-Gurdy', 'd'], ['Morin Khuur', 'd'],
        ['Nyckelharpa', 'k', 'Sweden’s medieval keyed fiddle—wooden tangents press the strings while a short bow sings across them.']
      ]
    },
    {
      text: 'Name a major tech company founded in the 1970s or 1980s',
      a: [
        ['Apple', 'p'], ['Microsoft', 'p'], ['Oracle', 't'], ['Adobe', 't'], ['Cisco', 's'],
        ['Dell', 's'], ['Electronic Arts', 's'], ['Qualcomm', 's'], ['Sun Microsystems', 'r'], ['Atari', 'r'],
        ['Autodesk', 'r'], ['Sap', 'd'], ['Silicon Graphics', 'd'],
        ['Acorn Computers', 'k', 'Cambridge pioneer behind the BBC Micro—and the birthplace of the ARM chip in your phone today.']
      ]
    },
    {
      text: 'Name a nocturnal animal',
      a: [
        ['Owl', 'p'], ['Bat', 'p'], ['Raccoon', 'p'], ['Fox', 't'], ['Cat', 't'],
        ['Hedgehog', 's'], ['Opossum', 's'], ['Badger', 's'], ['Firefly', 's'], ['Skunk', 's'], ['Koala', 's'],
        ['Aye-Aye', 'r'], ['Tarsier', 'r'], ['Kiwi', 'r'], ['Bushbaby', 'd'], ['Pangolin', 'd'],
        ['Kakapo', 'k', 'New Zealand’s plump flightless moss-green parrot that wanders forest trails strictly after dark.']
      ]
    },
    {
      text: 'Name a US president who was NOT born in the 1700s or 1800s',
      a: [
        ['Barack Obama', 'p'], ['Donald Trump', 'p'], ['Joe Biden', 'p'], ['John F. Kennedy', 't'],
        ['Bill Clinton', 't'], ['George W. Bush', 's'], ['Ronald Reagan', 's'], ['Richard Nixon', 's'],
        ['Jimmy Carter', 's'], ['Lyndon B. Johnson', 's'], ['Gerald Ford', 'r'], ['George H. W. Bush', 'r'],
        ['JFK', 'k', 'Born in May 1917—making him the very first US president born in the 20th century.']
      ]
    }
  ], '2026-12-01'),

  makeGame('archive-138', 'archive', 138, 'Dive #138', [
    {
      text: 'Name a dessert made primarily with chocolate',
      a: [
        ['Brownie', 'p'], ['Brownies', 'p'], ['Chocolate Cake', 'p'], ['Chocolate Chip Cookie', 'p'], ['Fudge', 't'],
        ['Mousse', 't'], ['Chocolate Mousse', 't'], ['Lava Cake', 's'], ['Eclair', 's'], ['Truffle', 's'], ['Pudding', 's'],
        ['S’mores', 's'], ['Fondue', 'r'], ['Sachertorte', 'r'], ['Pot de Crème', 'd'], ['Ganache Tart', 'd'],
        ['Brigadeiro', 'k', 'Brazil’s beloved fudge ball rolled from condensed milk, butter, cocoa, and chocolate sprinkles.']
      ]
    },
    {
      text: 'Name a sea creature that has a shell',
      a: [
        ['Crab', 'p'], ['Lobster', 'p'], ['Turtle', 'p'], ['Sea Turtle', 'p'], ['Clam', 't'],
        ['Oyster', 't'], ['Snail', 's'], ['Scallop', 's'], ['Mussel', 's'], ['Conch', 's'], ['Hermit Crab', 's'],
        ['Nautilus', 'r'], ['Abalone', 'r'], ['Barnacle', 'r'], ['Horseshoe Crab', 'd'], ['Cowrie', 'd'],
        ['Giant Isopod', 'k', 'A foot-long armored deep-sea roly-poly scavenging the pitch-black ocean floor.']
      ]
    },
    {
      text: 'Name an African country whose name begins with M',
      a: [
        ['Morocco', 'p'], ['Madagascar', 'p'], ['Mali', 't'], ['Mozambique', 't'],
        ['Mauritius', 's'], ['Malawi', 's'], ['Mauritania', 'r'],
        ['Kingdom of Morocco', 'k', 'Morocco, Madagascar, Mali, Malawi, Mauritania, Mauritius, and Mozambique—all seven African M’s!']
      ]
    },
    {
      text: 'Name something you find in a chemistry lab',
      a: [
        ['Beaker', 'p'], ['Test Tube', 'p'], ['Microscope', 'p'], ['Bunsen Burner', 't'], ['Flask', 't'],
        ['Erlenmeyer Flask', 's'], ['Pipette', 's'], ['Goggles', 's'], ['Graduated Cylinder', 's'], ['Petri Dish', 's'],
        ['Burette', 'r'], ['Centrifuge', 'r'], ['Fume Hood', 'r'], ['Mortar and Pestle', 'r'], ['Crucible', 'd'], ['Spectrometer', 'd'],
        ['Separatory Funnel', 'k', 'A pear-shaped glass bulb with a stopcock at the bottom used to drain oil from water cleanly.']
      ]
    },
    {
      text: 'Name a character from Greek mythology',
      a: [
        ['Zeus', 'p'], ['Hercules', 'p'], ['Athena', 'p'], ['Poseidon', 'p'], ['Hades', 'p'],
        ['Apollo', 't'], ['Achilles', 't'], ['Medusa', 's'], ['Odysseus', 's'], ['Hermes', 's'], ['Aphrodite', 's'],
        ['Artemis', 's'], ['Perseus', 'r'], ['Icarus', 'r'], ['Prometheus', 'r'], ['Theseus', 'r'], ['Hestia', 'd'], ['Hephaestus', 'd'],
        ['Sisyphus', 'k', 'Condemned for eternity to shove a boulder uphill only to watch it roll back down every single time.']
      ]
    },
    {
      text: 'Name a type of hat',
      a: [
        ['Baseball Cap', 'p'], ['Beanie', 'p'], ['Cowboy Hat', 'p'], ['Top Hat', 'p'], ['Fedora', 't'],
        ['Beret', 't'], ['Sombrero', 's'], ['Sun Hat', 's'], ['Bucket Hat', 's'], ['Visor', 's'], ['Bowler', 'r'],
        ['Panama Hat', 'r'], ['Fez', 'r'], ['Trilby', 'r'], ['Deerstalker', 'd'], ['Ushanka', 'd'],
        ['Boater', 'k', 'Stiff flat-topped straw hat with a grosgrain ribbon—once mandatory summer wear on Venice gondolas and barber quartets.']
      ]
    },
    {
      text: 'Name a famous bridge in New York City',
      a: [
        ['Brooklyn Bridge', 'p'], ['Manhattan Bridge', 'p'], ['George Washington Bridge', 't'], ['Williamsburg Bridge', 's'],
        ['Queensboro Bridge', 's'], ['Verrazzano-Narrows Bridge', 'r'], ['Triborough Bridge', 'r'], ['RFK Bridge', 'r'],
        ['Throgs Neck Bridge', 'd'], ['Whitestone Bridge', 'd'],
        ['Hell Gate Bridge', 'k', 'Steel railway arch spanning the East River—rumored to be strong enough to stand for a thousand years unmaintained.']
      ]
    }
  ], '2026-11-30'),

  makeGame('archive-137', 'archive', 137, 'Dive #137', [
    {
      text: 'Name a Disney or Pixar animal sidekick',
      a: [
        ['Olaf', 'p'], ['Timon', 'p'], ['Pumbaa', 'p'], ['Mushu', 'p'], ['Dory', 't'],
        ['Sebastian', 't'], ['Abu', 's'], ['Pascal', 's'], ['Flounder', 's'], ['Zazu', 's'], ['Heihei', 's'], ['Dug', 's'],
        ['Meeko', 'r'], ['Cri-Kee', 'r'], ['Pua', 'r'], ['Maximus', 'r'], ['Rajah', 'd'], ['Archimedes', 'd'],
        ['Gurgi', 'k', 'Fluffy woodland creature obsessed with munchings and crunchings in 1985’s The Black Cauldron.']
      ]
    },
    {
      text: 'Name a major river in North America',
      a: [
        ['Mississippi', 'p'], ['Mississippi River', 'p'], ['Colorado River', 'p'], ['Rio Grande', 't'], ['Missouri River', 't'],
        ['Columbia River', 's'], ['Hudson River', 's'], ['Ohio River', 's'], ['St. Lawrence River', 's'], ['Yukon River', 's'],
        ['Snake River', 'r'], ['Mackenzie River', 'r'], ['Arkansas River', 'r'], ['Potomac River', 'r'], ['Delaware River', 'd'],
        ['Atchafalaya River', 'k', 'Louisiana’s colossal distributary that would swallow most of the Mississippi if Army Corps dams weren’t holding it back.']
      ]
    },
    {
      text: 'Name a type of pasta dish or Italian comfort dish',
      a: [
        ['Lasagna', 'p'], ['Spaghetti and Meatballs', 'p'], ['Fettuccine Alfredo', 'p'], ['Mac and Cheese', 't'],
        ['Carbonara', 't'], ['Ravioli', 's'], ['Pesto Pasta', 's'], ['Bolognese', 's'], ['Gnocchi', 's'], ['Baked Ziti', 's'],
        ['Cacio e Pepe', 'r'], ['Puttanesca', 'r'], ['Vodka Sauce', 'r'], ['Risotto', 'r'], ['Amatriciana', 'd'],
        ['Pasta alla Norma', 'k', 'Sicilian eggplant, tomato, basil, and salted ricotta dish named in tribute to Bellini’s opera.']
      ]
    },
    {
      text: 'Name an astronaut who walked on the Moon',
      a: [
        ['Neil Armstrong', 'p'], ['Buzz Aldrin', 'p'], ['Alan Shepard', 't'], ['Pete Conrad', 's'],
        ['Jim Irwin', 'r'], ['Edgar Mitchell', 'r'], ['John Young', 'r'], ['Eugene Cernan', 'r'], ['Charlie Duke', 'd'],
        ['Alan Bean', 'd'], ['David Scott', 'd'],
        ['Harrison Schmitt', 'k', 'A trained geologist aboard Apollo 17—making him the only professional scientist ever to step onto lunar soil.']
      ]
    },
    {
      text: 'Name a type of natural disaster',
      a: [
        ['Earthquake', 'p'], ['Hurricane', 'p'], ['Tornado', 'p'], ['Tsunami', 'p'], ['Flood', 'p'], ['Wildfire', 't'],
        ['Volcanic Eruption', 't'], ['Volcano', 't'], ['Avalanche', 's'], ['Blizzard', 's'], ['Drought', 's'], ['Landslide', 's'],
        ['Sinkhole', 'r'], ['Mudslide', 'r'], ['Cyclone', 'r'], ['Typhoon', 'r'], ['Heat Wave', 'd'], ['Dust Storm', 'd'],
        ['Limnic Eruption', 'k', 'Ultra-rare suffocating CO2 cloud exploding out of a deep volcanic lake without warning.']
      ]
    },
    {
      text: 'Name a board or card game played with a standard 52-card deck',
      a: [
        ['Poker', 'p'], ['Blackjack', 'p'], ['Solitaire', 'p'], ['Go Fish', 'p'], ['War', 'p'],
        ['Crazy Eights', 't'], ['Rummy', 't'], ['Spades', 's'], ['Hearts', 's'], ['Bridge', 's'], ['Gin Rummy', 's'],
        ['Euchre', 'r'], ['Cribbage', 'r'], ['Baccarat', 'r'], ['Pinochle', 'd'], ['Canasta', 'd'],
        ['Durak', 'k', 'Classic Russian shedding game where the loser—not the winner—is crowned the “fool.”']
      ]
    },
    {
      text: 'Name a metal commonly found in coins',
      a: [
        ['Copper', 'p'], ['Nickel', 'p'], ['Silver', 'p'], ['Gold', 'p'], ['Zinc', 't'],
        ['Brass', 's'], ['Bronze', 's'], ['Aluminum', 's'], ['Steel', 's'], ['Iron', 'r'], ['Platinum', 'r'],
        ['Cupronickel', 'd'], ['Tin', 'd'],
        ['Electrum', 'k', 'A naturally occurring pale gold-silver alloy stamped into the very first minted coins in ancient Lydia.']
      ]
    }
  ], '2026-11-29'),

  makeGame('archive-136', 'archive', 136, 'Dive #136', [
    {
      text: 'Name a famous landmark in Italy outside of Rome',
      a: [
        ['Leaning Tower of Pisa', 'p'], ['Venice Canals', 'p'], ['Grand Canal', 't'], ['Duomo of Milan', 't'],
        ['Pompeii', 's'], ['Uffizi Gallery', 's'], ['Ponte Vecchio', 's'], ['Mount Vesuvius', 's'], ['St. Mark’s Basilica', 's'],
        ['Rialto Bridge', 'r'], ['Cinque Terre', 'r'], ['Amalfi Coast', 'r'], ['Lake Como', 'r'], ['David', 'd'],
        ['Sassi di Matera', 'k', 'Prehistoric limestone cave dwellings carved straight into southern Italian canyon cliffs—lived in for millennia.']
      ]
    },
    {
      text: 'Name a dog breed that originated in Germany',
      a: [
        ['German Shepherd', 'p'], ['Dachshund', 'p'], ['Rottweiler', 't'], ['Doberman', 't'], ['Poodle', 's'],
        ['Boxer', 's'], ['Pug', 's'], ['Great Dane', 's'], ['Schnauzer', 's'], ['Pomeranian', 'r'], ['Weimaraner', 'r'],
        ['German Shorthaired Pointer', 'r'], ['Affenpinscher', 'd'], ['Leonberger', 'd'],
        ['Keeshond', 'k', 'Plush wolf-grey spitz barges guard dogs famous for the crisp “spectacles” markings around their eyes.']
      ]
    },
    {
      text: 'Name a classic rock band from the 1960s or 1970s',
      a: [
        ['The Beatles', 'p'], ['Queen', 'p'], ['Led Zeppelin', 'p'], ['The Rolling Stones', 'p'], ['Pink Floyd', 'p'],
        ['The Who', 't'], ['AC/DC', 't'], ['Fleetwood Mac', 's'], ['The Doors', 's'], ['Black Sabbath', 's'], ['Eagles', 's'],
        ['Aerosmith', 's'], ['Jimi Hendrix Experience', 'r'], ['Creedence Clearwater Revival', 'r'], ['Deep Purple', 'r'], ['Rush', 'r'],
        ['Yes', 'd'], ['King Crimson', 'd'],
        ['Blue Cheer', 'k', 'A San Francisco trio so ear-splittingly loud in 1968 they’re often cited as a blueprint for heavy metal.']
      ]
    },
    {
      text: 'Name something you find on a pirate ship',
      a: [
        ['Cannon', 'p'], ['Treasure Chest', 'p'], ['Parrot', 'p'], ['Jolly Roger', 'p'], ['Anchor', 't'],
        ['Mast', 's'], ['Sail', 's'], ['Helm', 's'], ['Plank', 's'], ['Compass', 's'], ['Cutlass', 's'], ['Spyglass', 's'],
        ['Crow’s Nest', 'r'], ['Hammock', 'r'], ['Rigging', 'r'], ['Capstan', 'd'], ['Sextant', 'd'],
        ['Belaying Pin', 'k', 'Sturdy wooden peg holding down rigging lines—handy in a pinch during a deck brawl.']
      ]
    },
    {
      text: 'Name an organelle inside a eukaryotic cell',
      a: [
        ['Nucleus', 'p'], ['Mitochondria', 'p'], ['Ribosome', 't'], ['Chloroplast', 't'],
        ['Golgi Apparatus', 's'], ['Endoplasmic Reticulum', 's'], ['Vacuole', 's'], ['Lysosome', 's'], ['Cytoplasm', 's'],
        ['Peroxisome', 'r'], ['Centriole', 'r'], ['Nucleolus', 'r'], ['Cytoskeleton', 'd'],
        ['Plasmodesmata', 'k', 'Microscopic channels tunneling straight through plant cell walls so neighboring cells can swap signals.']
      ]
    },
    {
      text: 'Name a popular breakfast cereal brand or mascot',
      a: [
        ['Cheerios', 'p'], ['Frosted Flakes', 'p'], ['Froot Loops', 'p'], ['Lucky Charms', 'p'], ['Corn Flakes', 'p'],
        ['Cinnamon Toast Crunch', 't'], ['Captain Crunch', 't'], ['Rice Krispies', 's'], ['Cocoa Puffs', 's'], ['Trix', 's'],
        ['Raisin Bran', 's'], ['Honey Nut Cheerios', 's'], ['Apple Jacks', 'r'], ['Reese’s Puffs', 'r'], ['Chex', 'r'], ['Count Chocula', 'd'],
        ['Grape-Nuts', 'k', 'Contains neither grapes nor nuts—just crunchy baked wheat and barley nuggets invented in 1897.']
      ]
    },
    {
      text: 'Name a country in South America that does NOT speak Spanish as its official language',
      a: [
        ['Brazil', 'p'], ['Suriname', 't'], ['Guyana', 't'],
        ['French Guiana', 's'],
        ['Federative Republic of Brazil', 'k', 'Just Brazil, Guyana (English), and Suriname (Dutch)—plus French Guiana as a French overseas department.']
      ]
    }
  ], '2026-11-28'),

  makeGame('archive-135', 'archive', 135, 'Dive #135', [
    {
      text: 'Name a superhero team',
      a: [
        ['Avengers', 'p'], ['Justice League', 'p'], ['X-Men', 'p'], ['Fantastic Four', 't'], ['Guardians of the Galaxy', 't'],
        ['Teen Titans', 's'], ['Suicide Squad', 's'], ['The Incredibles', 's'], ['Watchmen', 's'], ['Power Rangers', 's'],
        ['Defenders', 'r'], ['Young Justice', 'r'], ['Birds of Prey', 'r'], ['Thunderbolts', 'r'], ['Doom Patrol', 'd'],
        ['Great Lakes Avengers', 'k', 'Marvel’s low-budget Midwest branch led by Mr. Immortal and Squirrel Girl.']
      ]
    },
    {
      text: 'Name a tree known for losing its leaves in autumn (deciduous)',
      a: [
        ['Oak', 'p'], ['Maple', 'p'], ['Birch', 't'], ['Willow', 't'],
        ['Elm', 's'], ['Aspen', 's'], ['Sycamore', 's'], ['Beech', 's'], ['Ash', 's'], ['Poplar', 's'],
        ['Hickory', 'r'], ['Chestnut', 'r'], ['Alder', 'r'], ['Ginkgo', 'r'], ['Larch', 'd'],
        ['Dawn Redwood', 'k', 'Once thought extinct for millions of years until living groves were found in China in the 1940s.']
      ]
    },
    {
      text: 'Name a type of sandwich',
      a: [
        ['BLT', 'p'], ['Grilled Cheese', 'p'], ['PB&J', 'p'], ['Club Sandwich', 'p'], ['Reuben', 't'],
        ['Philly Cheesesteak', 't'], ['Tuna Melt', 's'], ['Turkey Sandwich', 's'], ['Ham and Cheese', 's'], ['Egg Salad', 's'],
        ['Cuban', 's'], ['Banh Mi', 's'], ['Gyro', 's'], ['Monte Cristo', 'r'], ['Croque Monsieur', 'r'], ['Muffuletta', 'r'],
        ['Pan Bagnat', 'd'], ['Katsu Sando', 'd'],
        ['Toast Sandwich', 'k', 'An authentic Victorian recipe consisting of a piece of buttered toast placed between two slices of bread.']
      ]
    },
    {
      text: 'Name a famous clock tower, cathedral, or historic monument in Europe',
      a: [
        ['Eiffel Tower', 'p'], ['Colosseum', 'p'], ['Big Ben', 'p'], ['Sagrada Familia', 't'], ['Notre-Dame', 't'],
        ['Acropolis', 's'], ['Parthenon', 's'], ['Stonehenge', 's'], ['Brandenburg Gate', 's'], ['Alhambra', 's'],
        ['Hagia Sophia', 'r'], ['Neuschwanstein Castle', 'r'], ['Atomium', 'r'], ['Charles Bridge', 'd'],
        ['Newgrange', 'k', 'Irish passage tomb built around 3200 BCE—older than Stonehenge and the Great Pyramids of Giza.']
      ]
    },
    {
      text: 'Name a bird that cannot fly',
      a: [
        ['Penguin', 'p'], ['Ostrich', 'p'], ['Emu', 'p'], ['Kiwi', 't'], ['Dodo', 't'],
        ['Cassowary', 's'], ['Rhea', 's'], ['Chicken', 's'], ['Kakapo', 'r'], ['Moa', 'r'],
        ['Takahe', 'd'], ['Flightless Cormorant', 'd'],
        ['Steamer Duck', 'k', 'Patagonian sea ducks so heavy they paddle furiously across waves like noisy paddleboats.']
      ]
    },
    {
      text: 'Name a video game console made by Sony, Nintendo, or Microsoft',
      a: [
        ['PlayStation 5', 'p'], ['PS5', 'p'], ['Nintendo Switch', 'p'], ['Xbox Series X', 'p'], ['Wii', 'p'],
        ['PlayStation 2', 't'], ['PS2', 't'], ['GameCube', 't'], ['Nintendo 64', 's'], ['Xbox 360', 's'], ['SNES', 's'],
        ['NES', 's'], ['PlayStation 4', 's'], ['Game Boy', 's'], ['Nintendo DS', 's'], ['PlayStation 3', 's'],
        ['Xbox One', 'r'], ['Nintendo 3DS', 'r'], ['PSP', 'r'], ['PS Vita', 'r'], ['Wii U', 'r'], ['Virtual Boy', 'd'],
        ['PlayStation TV', 'k', 'Sony’s palm-sized microconsole from 2013 designed to stream Vita cartridges straight onto your living room TV.']
      ]
    },
    {
      text: 'Name a unit of measurement for distance or length',
      a: [
        ['Meter', 'p'], ['Foot', 'p'], ['Inch', 'p'], ['Mile', 'p'], ['Kilometer', 'p'], ['Centimeter', 'p'],
        ['Yard', 't'], ['Millimeter', 't'], ['Light-Year', 's'], ['Nautical Mile', 's'], ['Nanometer', 's'],
        ['Astronomical Unit', 'r'], ['Parsec', 'r'], ['Furlong', 'r'], ['League', 'r'], ['Fathom', 'd'], ['Cubit', 'd'],
        ['Smoot', 'k', 'Defined in 1958 by rolling MIT pledge Oliver Smoot end-over-end 364.4 times across Harvard Bridge.']
      ]
    }
  ], '2026-11-27'),

  makeGame('archive-134', 'archive', 134, 'Dive #134', [
    {
      text: 'Name a major ocean or sea',
      a: [
        ['Pacific Ocean', 'p'], ['Atlantic Ocean', 'p'], ['Indian Ocean', 'p'], ['Arctic Ocean', 'p'],
        ['Southern Ocean', 't'], ['Mediterranean Sea', 't'], ['Caribbean Sea', 's'], ['Red Sea', 's'], ['Black Sea', 's'],
        ['Dead Sea', 's'], ['Baltic Sea', 'r'], ['Bering Sea', 'r'], ['South China Sea', 'r'], ['Caspian Sea', 'r'],
        ['Adriatic Sea', 'd'], ['Sargasso Sea', 'd'],
        ['White Sea', 'k', 'A frigid inlet of the Barents Sea tucked along Russia’s northwestern Arctic coast.']
      ]
    },
    {
      text: 'Name a famous fictional robot or AI',
      a: [
        ['R2-D2', 'p'], ['C-3PO', 'p'], ['WALL-E', 'p'], ['Terminator', 'p'], ['Optimus Prime', 't'],
        ['HAL 9000', 't'], ['Bender', 's'], ['Iron Giant', 's'], ['Jarvis', 's'], ['Ultron', 's'], ['BB-8', 's'],
        ['Baymax', 's'], ['GLaDOS', 'r'], ['Data', 'r'], ['Cortana', 'r'], ['Rosie the Robot', 'r'], ['SHODAN', 'd'],
        ['K-2SO', 'k', 'Reprogrammed Imperial enforcer droid in Rogue One who delivers blunt survival odds without blinking.']
      ]
    },
    {
      text: 'Name a musical artist who has headlined the Super Bowl Halftime Show',
      a: [
        ['Michael Jackson', 'p'], ['Beyonce', 'p'], ['Rihanna', 'p'], ['Prince', 'p'], ['Usher', 't'],
        ['Kendrick Lamar', 't'], ['Lady Gaga', 's'], ['Bruno Mars', 's'], ['Katy Perry', 's'], ['Shakira', 's'],
        ['Jennifer Lopez', 's'], ['The Weeknd', 's'], ['Eminem', 's'], ['Dr. Dre', 'r'], ['Paul McCartney', 'r'],
        ['Bruce Springsteen', 'r'], ['Coldplay', 'r'], ['Tom Petty', 'd'], ['Gloria Estefan', 'd'],
        ['Up With People', 'k', 'Before pop superstars took over in the ’90s, this upbeat youth troupe headlined four different Super Bowls.']
      ]
    },
    {
      text: 'Name an ingredient in classic guacamole',
      a: [
        ['Avocado', 'p'], ['Lime', 'p'], ['Salt', 'p'], ['Onion', 't'], ['Tomato', 't'],
        ['Cilantro', 's'], ['Jalapeno', 's'], ['Garlic', 's'], ['Pepper', 's'], ['Serrano', 'r'], ['Red Onion', 'r'],
        ['Cumin', 'd'], ['Tomatillo', 'd'],
        ['Pomegranate Seeds', 'k', 'Bright ruby jewel bursts scattered over traditional Mexican tables during autumn festivities.']
      ]
    },
    {
      text: 'Name a bone in the human skull or face',
      a: [
        ['Jawbone', 'p'], ['Mandible', 'p'], ['Cranium', 't'], ['Maxilla', 's'], ['Nasal Bone', 's'],
        ['Cheekbone', 's'], ['Zygomatic', 's'], ['Frontal Bone', 'r'], ['Temporal Bone', 'r'], ['Parietal Bone', 'r'],
        ['Occipital Bone', 'r'], ['Sphenoid', 'd'], ['Ethmoid', 'd'],
        ['Vomer', 'k', 'A thin plow-shaped bone dividing the left and right nasal cavities right down the center.']
      ]
    },
    {
      text: 'Name a country located entirely in the Southern Hemisphere',
      a: [
        ['Australia', 'p'], ['New Zealand', 'p'], ['Argentina', 'p'], ['South Africa', 'p'], ['Chile', 't'],
        ['Peru', 't'], ['Bolivia', 's'], ['Uruguay', 's'], ['Paraguay', 's'], ['Madagascar', 's'], ['Fiji', 's'],
        ['Zimbabwe', 'r'], ['Botswana', 'r'], ['Namibia', 'r'], ['Mozambique', 'r'], ['Samoa', 'd'], ['Tonga', 'd'],
        ['Eswatini', 'k', 'Formerly known as Swaziland—a compact mountainous kingdom tucked between South Africa and Mozambique.']
      ]
    },
    {
      text: 'Name a famous mythical monster or creature',
      a: [
        ['Dragon', 'p'], ['Unicorn', 'p'], ['Vampire', 'p'], ['Werewolf', 'p'], ['Phoenix', 't'],
        ['Griffin', 't'], ['Minotaur', 's'], ['Centaur', 's'], ['Mermaid', 's'], ['Sphinx', 's'], ['Cyclops', 's'],
        ['Hydra', 's'], ['Pegasus', 'r'], ['Cerberus', 'r'], ['Chimera', 'r'], ['Banshee', 'r'], ['Manticore', 'd'],
        ['Kelpie', 'k', 'Scottish shapeshifting water horse said to haunt lochs and lure unsuspecting riders under the waves.']
      ]
    }
  ], '2026-11-26'),

  makeGame('archive-133', 'archive', 133, 'Dive #133', [
    {
      text: 'Name a type of cheese commonly melted on burgers or nachos',
      a: [
        ['Cheddar', 'p'], ['American', 'p'], ['American Cheese', 'p'], ['Mozzarella', 'p'], ['Pepper Jack', 't'],
        ['Swiss', 't'], ['Monterey Jack', 's'], ['Provolone', 's'], ['Gouda', 's'], ['Colby Jack', 's'], ['Queso', 's'],
        ['Blue Cheese', 'r'], ['Gruyere', 'r'], ['Muenster', 'r'], ['Havarti', 'r'], ['Raclette', 'd'],
        ['Oaxaca', 'k', 'Silky stringy Mexican melting cheese wound up in balls like yarn and ideal for bubbling quesadillas.']
      ]
    },
    {
      text: 'Name a constellation of the Zodiac',
      a: [
        ['Aries', 'p'], ['Taurus', 'p'], ['Gemini', 'p'], ['Cancer', 'p'], ['Leo', 'p'], ['Virgo', 'p'],
        ['Libra', 't'], ['Scorpio', 't'], ['Sagittarius', 't'], ['Capricorn', 's'], ['Aquarius', 's'], ['Pisces', 's'],
        ['Ophiuchus', 'k', 'The forgotten 13th zodiac constellation—astronomy’s serpent-bearer that the Sun crosses every December.']
      ]
    },
    {
      text: 'Name an animal with antlers or horns',
      a: [
        ['Deer', 'p'], ['Moose', 'p'], ['Bull', 'p'], ['Cow', 'p'], ['Ram', 't'], ['Rhino', 't'],
        ['Rhinoceros', 't'], ['Reindeer', 's'], ['Elk', 's'], ['Goat', 's'], ['Antelope', 's'], ['Bison', 's'], ['Buffalo', 's'],
        ['Caribou', 'r'], ['Gazelle', 'r'], ['Ibex', 'r'], ['Impala', 'r'], ['Kudu', 'd'], ['Muskox', 'd'],
        ['Saiga', 'k', 'A prehistoric-looking steppe antelope sporting an oversized bulbous trunk-like nose.']
      ]
    },
    {
      text: 'Name a classic board game involving properties, money, or trading',
      a: [
        ['Monopoly', 'p'], ['The Game of Life', 'p'], ['Catan', 't'], ['Payday', 's'], ['Acquire', 'r'],
        ['Power Grid', 'r'], ['Chinatown', 'd'], ['Bohnanza', 'd'], ['Stock Ticker', 'd'],
        ['1830', 'k', 'The grandfather of cutthroat 18xx railway-stock board games where bankrupting friends is half the rulebook.']
      ]
    },
    {
      text: 'Name a famous bridge in California',
      a: [
        ['Golden Gate Bridge', 'p'], ['Bay Bridge', 'p'], ['San Francisco-Oakland Bay Bridge', 'p'],
        ['Bixby Creek Bridge', 't'], ['Coronado Bridge', 's'], ['Richmond-San Rafael Bridge', 's'],
        ['Carquinez Bridge', 'r'], ['Tower Bridge', 'r'], ['Vincent Thomas Bridge', 'd'],
        ['Sundial Bridge', 'k', 'Santiago Calatrava’s gleaming white glass-decked pedestrian bridge across the Sacramento River in Redding.']
      ]
    },
    {
      text: 'Name an essential vitamin for the human body',
      a: [
        ['Vitamin C', 'p'], ['Vitamin D', 'p'], ['Vitamin A', 'p'], ['Vitamin B12', 't'], ['Vitamin E', 't'],
        ['Vitamin K', 's'], ['Vitamin B6', 's'], ['Folic Acid', 's'], ['Biotin', 's'], ['Niacin', 'r'], ['Riboflavin', 'r'],
        ['Thiamine', 'r'], ['Vitamin B1', 'r'], ['Pantothenic Acid', 'd'],
        ['Ascorbic Acid', 'k', 'The formal chemical name for Vitamin C—named literally because it prevents scurvy.']
      ]
    },
    {
      text: 'Name a famous theme park or amusement park',
      a: [
        ['Disneyland', 'p'], ['Disney World', 'p'], ['Universal Studios', 'p'], ['Six Flags', 'p'],
        ['Cedar Point', 't'], ['Legoland', 't'], ['SeaWorld', 's'], ['Busch Gardens', 's'], ['Knott’s Berry Farm', 's'],
        ['Hersheypark', 's'], ['Dollywood', 'r'], ['Europa-Park', 'r'], ['Tokyo DisneySea', 'r'], ['Efteling', 'd'],
        ['Tivoli Gardens', 'k', 'Opened in Copenhagen in 1843—the second-oldest operating amusement park in the world, inspiring Walt Disney himself.']
      ]
    }
  ], '2026-11-25'),

  makeGame('archive-132', 'archive', 132, 'Dive #132', [
    {
      text: 'Name a country famous for producing chocolate or watches',
      a: [
        ['Switzerland', 'p'], ['Belgium', 'p'], ['Japan', 't'], ['Germany', 't'], ['France', 's'],
        ['Italy', 's'], ['Ivory Coast', 's'], ['Ghana', 's'], ['Ecuador', 's'], ['Mexico', 'r'], ['Peru', 'r'],
        ['Venezuela', 'd'], ['Madagascar', 'd'],
        ['São Tomé and Príncipe', 'k', 'Tiny volcanic islands in the Gulf of Guinea once nicknamed Chocolate Island for their single-origin cacao.']
      ]
    },
    {
      text: 'Name an invention from the 20th century (1901–2000)',
      a: [
        ['Airplane', 'p'], ['Television', 'p'], ['Internet', 'p'], ['Computer', 'p'], ['Penicillin', 't'],
        ['Cell Phone', 't'], ['Microwave', 's'], ['Radar', 's'], ['Laser', 's'], ['Nuclear Power', 's'],
        ['Transistor', 'r'], ['Velcro', 'r'], ['MRI', 'r'], ['GPS', 'r'], ['CRISPR', 'd'], ['Post-it Note', 'd'],
        ['Bakelite', 'k', 'Invented in 1907 by Leo Baekeland—the very first fully synthetic plastic that sparked the plastic age.']
      ]
    },
    {
      text: 'Name a fruit that is bright red on the outside when ripe',
      a: [
        ['Apple', 'p'], ['Strawberry', 'p'], ['Cherry', 'p'], ['Raspberry', 'p'], ['Tomato', 't'],
        ['Pomegranate', 't'], ['Cranberry', 's'], ['Red Currant', 's'], ['Dragon Fruit', 's'], ['Lychee', 'r'],
        ['Rambutan', 'r'], ['Blood Orange', 'r'], ['Acerola', 'd'],
        ['Miracle Berry', 'k', 'West African crimson berry containing miraculin—turning sour lemons candy-sweet for half an hour.']
      ]
    },
    {
      text: 'Name a famous cartoon cat or dog',
      a: [
        ['Tom', 'p'], ['Garfield', 'p'], ['Scooby-Doo', 'p'], ['Snoopy', 'p'], ['Hello Kitty', 'p'],
        ['Pluto', 't'], ['Goofy', 't'], ['Felix the Cat', 's'], ['Sylvester', 's'], ['Odie', 's'], ['Clifford', 's'],
        ['Courage the Cowardly Dog', 's'], ['Brian Griffin', 's'], ['Puss in Boots', 'r'], ['Cheshire Cat', 'r'], ['Top Cat', 'd'],
        ['Stimpy', 'k', 'Dim-witted crimson Manx cat paired with chihuahua Ren in Nickelodeon’s chaotic 1990s hit.']
      ]
    },
    {
      text: 'Name a famous museum anywhere in the world',
      a: [
        ['Louvre', 'p'], ['British Museum', 'p'], ['Smithsonian', 'p'], ['MoMA', 'p'], ['The Met', 't'],
        ['Guggenheim', 't'], ['Prado', 's'], ['Uffizi', 's'], ['Hermitage', 's'], ['Vatican Museums', 's'],
        ['Rijksmuseum', 'r'], ['Musee d’Orsay', 'r'], ['Tate Modern', 'r'], ['Acropolis Museum', 'd'],
        ['Pergamon Museum', 'k', 'Berlin museum built specifically around giant reconstructed Babylonian and Greek monuments.']
      ]
    },
    {
      text: 'Name a part of a bicycle',
      a: [
        ['Wheel', 'p'], ['Pedal', 'p'], ['Handlebar', 'p'], ['Seat', 'p'], ['Chain', 't'], ['Brake', 't'],
        ['Tire', 's'], ['Spoke', 's'], ['Gear', 's'], ['Frame', 's'], ['Kickstand', 's'], ['Bell', 's'],
        ['Derailleur', 'r'], ['Crank', 'r'], ['Cassette', 'r'], ['Fork', 'r'], ['Hub', 'd'], ['Bottom Bracket', 'd'],
        ['Quick-Release Skewer', 'k', 'Invented in 1927 by Tullio Campagnolo after freezing fingers failed to unbolt a wheel mid-race.']
      ]
    },
    {
      text: 'Name an empire from ancient or medieval history',
      a: [
        ['Roman Empire', 'p'], ['Greek Empire', 'p'], ['Egyptian Empire', 'p'], ['Ottoman Empire', 't'], ['Mongol Empire', 't'],
        ['Persian Empire', 's'], ['Byzantine Empire', 's'], ['Inca Empire', 's'], ['Aztec Empire', 's'], ['British Empire', 's'],
        ['Han Dynasty', 'r'], ['Maurya Empire', 'r'], ['Mali Empire', 'r'], ['Babylonian Empire', 'r'], ['Assyrian Empire', 'd'],
        ['Aksumite Empire', 'k', 'Ancient Red Sea trading powerhouse in Eritrea and northern Ethiopia that minted its own gold coins.']
      ]
    }
  ], '2026-11-24'),

  makeGame('archive-131', 'archive', 131, 'Dive #131', [
    {
      text: 'Name a green leafy vegetable',
      a: [
        ['Spinach', 'p'], ['Lettuce', 'p'], ['Kale', 'p'], ['Cabbage', 't'], ['Romaine', 't'],
        ['Arugula', 's'], ['Swiss Chard', 's'], ['Collard Greens', 's'], ['Bok Choy', 's'], ['Iceberg Lettuce', 's'],
        ['Watercress', 'r'], ['Mustard Greens', 'r'], ['Endive', 'r'], ['Radicchio', 'd'], ['Dandelion Greens', 'd'],
        ['Tatsoi', 'k', 'Spoon-shaped glossy Asian mustard green forming low emerald rosettes in cool weather.']
      ]
    },
    {
      text: 'Name a famous castle or palace',
      a: [
        ['Buckingham Palace', 'p'], ['Palace of Versailles', 'p'], ['Windsor Castle', 't'], ['Neuschwanstein', 't'],
        ['Edinburgh Castle', 's'], ['Alhambra', 's'], ['Forbidden City', 's'], ['Taj Mahal', 's'], ['Kensington Palace', 's'],
        ['Prague Castle', 'r'], ['Himeji Castle', 'r'], ['Schonbrunn Palace', 'r'], ['Chambord', 'r'], ['Blarney Castle', 'd'],
        ['Bran Castle', 'k', 'Clinging to a Transylvanian cliffside—forever linked in pop culture with Bram Stoker’s Dracula.']
      ]
    },
    {
      text: 'Name an animal that lives in the Arctic or Antarctic',
      a: [
        ['Polar Bear', 'p'], ['Penguin', 'p'], ['Seal', 'p'], ['Walrus', 'p'], ['Arctic Fox', 't'],
        ['Narwhal', 't'], ['Beluga Whale', 's'], ['Orca', 's'], ['Snowy Owl', 's'], ['Reindeer', 's'], ['Caribou', 's'],
        ['Leopard Seal', 'r'], ['Emperor Penguin', 'r'], ['Muskox', 'r'], ['Puffin', 'r'], ['Wolverine', 'd'],
        ['Greenland Shark', 'k', 'Slow-cruising icy deep-water shark that can live longer than 300 years.']
      ]
    },
    {
      text: 'Name a famous guitar player',
      a: [
        ['Jimi Hendrix', 'p'], ['Eric Clapton', 'p'], ['Jimmy Page', 'p'], ['Eddie Van Halen', 'p'], ['Slash', 't'],
        ['Carlos Santana', 't'], ['B.B. King', 's'], ['Brian May', 's'], ['David Gilmour', 's'], ['Keith Richards', 's'],
        ['Stevie Ray Vaughan', 's'], ['Chuck Berry', 's'], ['John Mayer', 'r'], ['Prince', 'r'], ['Angus Young', 'r'],
        ['Mark Knopfler', 'r'], ['Django Reinhardt', 'd'], ['Sister Rosetta Tharpe', 'd'],
        ['Les Paul', 'k', 'Not only invented one of rock’s most iconic solid-body guitars—he pioneered multitrack recording too.']
      ]
    },
    {
      text: 'Name something you find in an airport',
      a: [
        ['Airplane', 'p'], ['Baggage Claim', 'p'], ['TSA', 'p'], ['Security', 'p'], ['Gate', 'p'], ['Runway', 't'],
        ['Luggage', 't'], ['Ticket Counter', 's'], ['Control Tower', 's'], ['Metal Detector', 's'], ['Duty-Free Shop', 's'],
        ['Boarding Pass', 's'], ['Moving Walkway', 'r'], ['Lounge', 'r'], ['Jet Bridge', 'r'], ['Carousel', 'r'],
        ['Tarmac', 'd'],
        ['De-icing Pad', 'k', 'Specialized heated bay near the runway where planes get sprayed bright green or orange before winter takeoff.']
      ]
    },
    {
      text: 'Name a mountain peak over 5,000 meters (16,400 ft)',
      a: [
        ['Mount Everest', 'p'], ['K2', 'p'], ['Kilimanjaro', 'p'], ['Denali', 't'], ['Aconcagua', 't'],
        ['Kangchenjunga', 's'], ['Lhotse', 's'], ['Makalu', 's'], ['Matterhorn', 'd'], ['Mont Blanc', 'd'],
        ['Mount Elbrus', 'r'], ['Cotopaxi', 'r'], ['Chimborazo', 'r'], ['Annapurna', 'r'], ['Nanga Parbat', 'd'],
        ['Puncak Jaya', 'k', 'The highest island mountain on Earth, rising 4,884–5,000m in tropical Papua with remnants of a glacier.']
      ]
    },
    {
      text: 'Name a famous mystery, thriller, or horror TV show',
      a: [
        ['Stranger Things', 'p'], ['Wednesday', 'p'], ['Dexter', 'p'], ['Sherlock', 'p'], ['Breaking Bad', 't'],
        ['True Detective', 't'], ['Squid Game', 's'], ['Mindhunter', 's'], ['Severance', 's'], ['Twin Peaks', 's'],
        ['The X-Files', 's'], ['Criminal Minds', 's'], ['Dark', 'r'], ['Mr. Robot', 'r'], ['The Haunting of Hill House', 'r'],
        ['Hannibal', 'd'], ['Broadchurch', 'd'],
        ['Columbo', 'k', 'Peter Falk’s rumpled raincoat detective who always paused at the door for “just one more thing.”']
      ]
    }
  ], '2026-11-23'),

  makeGame('archive-130', 'archive', 130, 'Dive #130', [
    {
      text: 'Name a common kitchen appliance plugged into an outlet',
      a: [
        ['Toaster', 'p'], ['Microwave', 'p'], ['Blender', 'p'], ['Refrigerator', 'p'], ['Coffee Maker', 'p'],
        ['Air Fryer', 't'], ['Mixer', 't'], ['Slow Cooker', 's'], ['Crock-Pot', 's'], ['Dishwasher', 's'], ['Electric Kettle', 's'],
        ['Waffle Maker', 's'], ['Food Processor', 's'], ['Rice Cooker', 'r'], ['Instant Pot', 'r'], ['Espresso Machine', 'r'],
        ['Immersion Blender', 'd'], ['Sous Vide', 'd'],
        ['Pizzelle Iron', 'k', 'Scalloped waffle press stamping crisp Italian anise-scented wafer cookies in thirty seconds flat.']
      ]
    },
    {
      text: 'Name a famous island in fiction or mythology',
      a: [
        ['Atlantis', 'p'], ['Neverland', 'p'], ['Jurassic Park', 't'], ['Isla Nublar', 't'], ['Themyscira', 's'],
        ['Skull Island', 's'], ['Ithaca', 's'], ['Treasure Island', 's'], ['Lilliput', 'r'], ['Avalon', 'r'],
        ['Krypton', 'd'], ['Laputa', 'd'], ['Genosha', 'd'],
        ['Ogygia', 'k', 'Calypso’s lush mythical isle where Odysseus stayed trapped for seven years before building a raft home.']
      ]
    },
    {
      text: 'Name a fish people commonly keep in a home aquarium',
      a: [
        ['Goldfish', 'p'], ['Betta', 'p'], ['Clownfish', 'p'], ['Guppy', 't'], ['Tetra', 't'],
        ['Neon Tetra', 's'], ['Angelfish', 's'], ['Koi', 's'], ['Molly', 's'], ['Platy', 's'], ['Catfish', 's'],
        ['Danio', 'r'], ['Discus', 'r'], ['Oscar', 'r'], ['Loach', 'r'], ['Pleco', 'r'], ['Gourami', 'd'],
        ['Corydoras', 'd'],
        ['Killifish', 'k', 'Tiny dazzling freshwater jewels whose eggs can survive drying completely in seasonal mud.']
      ]
    },
    {
      text: 'Name a US state located in New England',
      a: [
        ['Massachusetts', 'p'], ['Maine', 'p'], ['Vermont', 'p'], ['New Hampshire', 't'], ['Connecticut', 's'],
        ['Rhode Island', 's'],
        ['Ocean State', 'k', 'All six New England states sit snugly in the northeast corner—Maine alone makes up nearly half the region’s land area!']
      ]
    },
    {
      text: 'Name a major painting movement or art style',
      a: [
        ['Impressionism', 'p'], ['Cubism', 'p'], ['Surrealism', 'p'], ['Renaissance', 't'], ['Pop Art', 't'],
        ['Abstract', 's'], ['Baroque', 's'], ['Realism', 's'], ['Expressionism', 's'], ['Art Deco', 's'],
        ['Romanticism', 'r'], ['Pointillism', 'r'], ['Minimalism', 'r'], ['Fauvism', 'd'], ['Dada', 'd'],
        ['Chiaroscuro', 'k', 'Wait—more technique than movement, though Rembrandt built entire glowing worlds out of deep shadow and pinpoint light.']
      ]
    },
    {
      text: 'Name a famous bridge, dam, or tunnel',
      a: [
        ['Hoover Dam', 'p'], ['Golden Gate Bridge', 'p'], ['Channel Tunnel', 't'], ['Chunnel', 't'], ['Brooklyn Bridge', 's'],
        ['Panama Canal', 's'], ['Three Gorges Dam', 's'], ['London Bridge', 's'], ['Lincoln Tunnel', 'r'], ['Holland Tunnel', 'r'],
        ['Aswan Dam', 'r'], ['Seikan Tunnel', 'd'],
        ['Gotthard Base Tunnel', 'k', 'Drilled 57 kilometers straight underneath the Swiss Alps—the longest railway tunnel on Earth.']
      ]
    },
    {
      text: 'Name a card or tile game from Asia',
      a: [
        ['Mahjong', 'p'], ['Go', 'p'], ['Shogi', 't'], ['Hanafuda', 's'], ['Xiangqi', 's'],
        ['Pai Gow', 'r'], ['Karuta', 'r'], ['Riichi Mahjong', 'r'], ['Rummikub', 'd'],
        ['Big Two', 'k', 'Fast-paced Chinese climbing card game where pairs, straights, and 2-high bombs battle to empty a hand first.']
      ]
    }
  ], '2026-11-22')
];

export const REAL_UNLIMITED_GAMES: KrillionGameSet[] = [
  makeGame('unlimited-5', 'unlimited', 5, 'Unlimited #5', [
    {
      text: 'Name a popular flavor of potato chip',
      a: [
        ['BBQ', 'p'], ['Barbecue', 'p'], ['Sour Cream and Onion', 'p'], ['Salt and Vinegar', 'p'], ['Classic', 'p'], ['Cheddar', 't'],
        ['Jalapeno', 't'], ['Nacho Cheese', 's'], ['Ranch', 's'], ['Dill Pickle', 's'], ['Sea Salt', 's'], ['Kettle Cooked', 's'],
        ['Pizza', 'r'], ['Ketchup', 'r'], ['All Dressed', 'r'], ['Prawn Cocktail', 'd'], ['Roast Chicken', 'd'],
        ['Paprika', 'k', 'Practically the undisputed national default chip flavor across Germany, Austria, and much of Central Europe.']
      ]
    },
    {
      text: 'Name a mammal that spends almost its entire life in the water',
      a: [
        ['Whale', 'p'], ['Dolphin', 'p'], ['Manatee', 't'], ['Orca', 't'], ['Blue Whale', 's'],
        ['Humpback Whale', 's'], ['Narwhal', 's'], ['Beluga', 's'], ['Dugong', 'r'], ['Porpoise', 'r'],
        ['Sperm Whale', 'r'], ['River Dolphin', 'd'],
        ['Vaquita', 'k', 'A tiny elusive porpoise in Mexico’s Gulf of California—the rarest marine mammal on Earth.']
      ]
    },
    {
      text: 'Name a popular video game franchise by Nintendo',
      a: [
        ['Mario', 'p'], ['Super Mario', 'p'], ['Zelda', 'p'], ['The Legend of Zelda', 'p'], ['Pokemon', 'p'],
        ['Kirby', 't'], ['Smash Bros', 't'], ['Super Smash Bros.', 't'], ['Mario Kart', 's'], ['Animal Crossing', 's'],
        ['Metroid', 's'], ['Donkey Kong', 's'], ['Splatoon', 's'], ['Pikmin', 'r'], ['Fire Emblem', 'r'], ['Star Fox', 'r'],
        ['Xenoblade Chronicles', 'd'], ['EarthBound', 'd'], ['F-Zero', 'd'],
        ['Golden Sun', 'k', 'Camelot’s beloved Game Boy Advance JRPG trilogy remembered for summoning towering Djinn spirits.']
      ]
    },
    {
      text: 'Name something typically stored inside a wallet',
      a: [
        ['Cash', 'p'], ['Money', 'p'], ['Credit Card', 'p'], ['Driver’s License', 'p'], ['ID', 'p'],
        ['Debit Card', 't'], ['Gift Card', 't'], ['Coins', 's'], ['Receipt', 's'], ['Receipts', 's'], ['Insurance Card', 's'],
        ['Business Card', 's'], ['Student ID', 's'], ['Photo', 'r'], ['Library Card', 'r'], ['Stamp', 'd'], ['Metro Card', 'd'],
        ['Guitar Pick', 'k', 'Always tucked into the tiny coin fold so you’re never caught empty-handed near an acoustic guitar.']
      ]
    },
    {
      text: 'Name a type of snake',
      a: [
        ['Cobra', 'p'], ['Python', 'p'], ['Rattlesnake', 'p'], ['Viper', 't'], ['Anaconda', 't'],
        ['Boa Constrictor', 's'], ['Garter Snake', 's'], ['King Cobra', 's'], ['Black Mamba', 's'], ['Copperhead', 's'],
        ['Corn Snake', 'r'], ['Coral Snake', 'r'], ['Ball Python', 'r'], ['Cottonmouth', 'r'], ['Sidewinder', 'd'], ['Taipan', 'd'],
        ['Boomslang', 'k', 'Shy bright-green African tree snake whose venom prevents blood from clotting—even from tiny bites.']
      ]
    },
    {
      text: 'Name a country in Asia whose capital is NOT its largest city',
      a: [
        ['India', 'p'], ['Turkey', 'p'], ['China', 't'], ['Pakistan', 't'], ['Vietnam', 's'],
        ['UAE', 's'], ['United Arab Emirates', 's'], ['Myanmar', 'r'], ['Kazakhstan', 'r'], ['Sri Lanka', 'd'],
        ['Palau', 'k', 'Move over big nations—tiny Palau’s capital Ngerulmud has only a couple hundred residents!']
      ]
    },
    {
      text: 'Name a famous song from the 1980s',
      a: [
        ['Thriller', 'p'], ['Billie Jean', 'p'], ['Take On Me', 'p'], ['Livin’ on a Prayer', 'p'], ['Sweet Child O’ Mine', 't'],
        ['Never Gonna Give You Up', 't'], ['Africa', 's'], ['Purple Rain', 's'], ['Eye of the Tiger', 's'], ['Beat It', 's'],
        ['Don’t Stop Believin’', 's'], ['Girls Just Want to Have Fun', 's'], ['Every Breath You Take', 'r'], ['Jump', 'r'],
        ['Careless Whisper', 'r'], ['Blue Monday', 'd'], ['Running Up That Hill', 'd'],
        ['99 Luftballons', 'k', 'Nena’s anti-war German synth-pop anthem inspired by a Rolling Stones concert balloon release in West Berlin.']
      ]
    }
  ]),

  makeGame('unlimited-6', 'unlimited', 6, 'Unlimited #6', [
    {
      text: 'Name a hot drink other than plain black coffee',
      a: [
        ['Tea', 'p'], ['Hot Chocolate', 'p'], ['Latte', 'p'], ['Cappuccino', 't'], ['Green Tea', 't'],
        ['Espresso', 's'], ['Mocha', 's'], ['Apple Cider', 's'], ['Chai', 's'], ['Matcha', 's'], ['Earl Grey', 's'],
        ['Americano', 'r'], ['Mulled Wine', 'r'], ['London Fog', 'r'], ['Turmeric Latte', 'd'], ['Yerba Mate', 'd'],
        ['Horchata Caliente', 'k', 'Warm cinnamon-rice comfort poured alongside churros on chilly evenings.']
      ]
    },
    {
      text: 'Name a famous street or avenue in the world',
      a: [
        ['Broadway', 'p'], ['Wall Street', 'p'], ['Fifth Avenue', 'p'], ['Champs-Élysées', 't'], ['Abbey Road', 't'],
        ['Times Square', 's'], ['Hollywood Boulevard', 's'], ['Lombard Street', 's'], ['Rodeo Drive', 's'], ['Bourbon Street', 's'],
        ['Baker Street', 'r'], ['Downing Street', 'r'], ['La Rambla', 'r'], ['Sunset Boulevard', 'r'], ['Fleet Street', 'd'],
        ['Via Dolorosa', 'k', 'Historic winding stone lane through Jerusalem’s Old City walked by pilgrims for centuries.']
      ]
    },
    {
      text: 'Name a flower commonly given in bouquets',
      a: [
        ['Rose', 'p'], ['Roses', 'p'], ['Tulip', 'p'], ['Daisy', 'p'], ['Sunflower', 'p'], ['Lily', 't'],
        ['Carnation', 't'], ['Orchid', 's'], ['Peony', 's'], ['Hydrangea', 's'], ['Daffodil', 's'], ['Lavender', 's'],
        ['Baby’s Breath', 'r'], ['Iris', 'r'], ['Chrysanthemum', 'r'], ['Ranunculus', 'd'], ['Anemone', 'd'],
        ['Protea', 'k', 'Dramatic spiky prehistoric-looking national flower of South Africa that steals the spotlight in any bouquet.']
      ]
    },
    {
      text: 'Name a famous landmark built out of metal',
      a: [
        ['Eiffel Tower', 'p'], ['Statue of Liberty', 'p'], ['Golden Gate Bridge', 't'], ['St. Louis Arch', 't'], ['Gateway Arch', 't'],
        ['Space Needle', 's'], ['Cloud Gate', 's'], ['The Bean', 's'], ['Brooklyn Bridge', 's'], ['Empire State Building', 's'],
        ['Tokyo Tower', 'r'], ['Burj Khalifa', 'r'], ['Unisphere', 'd'],
        ['Angel of the North', 'k', 'A 20-meter-tall rust-red steel sculpture spreading 54-meter airplane wings overlooking Gateshead in England.']
      ]
    },
    {
      text: 'Name a cartoon show from Cartoon Network or Nickelodeon',
      a: [
        ['SpongeBob SquarePants', 'p'], ['Adventure Time', 'p'], ['Avatar: The Last Airbender', 'p'], ['Powerpuff Girls', 'p'],
        ['Regular Show', 't'], ['Ben 10', 't'], ['Teen Titans', 's'], ['Danny Phantom', 's'], ['Fairly OddParents', 's'],
        ['Dexter’s Laboratory', 's'], ['Gumball', 's'], ['Rugrats', 's'], ['Johnny Bravo', 'r'], ['Samurai Jack', 'r'],
        ['Ed, Edd n Eddy', 'r'], ['Hey Arnold!', 'r'], ['Foster’s Home for Imaginary Friends', 'd'], ['Chowder', 'd'],
        ['Megas XLR', 'k', 'An absurdly fun 2004 cult hit about a guy who welded a classic Plymouth onto a giant time-traveling mech.']
      ]
    },
    {
      text: 'Name a sea animal that has NO backbone (invertebrate)',
      a: [
        ['Octopus', 'p'], ['Jellyfish', 'p'], ['Squid', 'p'], ['Starfish', 'p'], ['Crab', 't'],
        ['Lobster', 't'], ['Shrimp', 's'], ['Clam', 's'], ['Sea Urchin', 's'], ['Coral', 's'], ['Sea Anemone', 's'],
        ['Cuttlefish', 'r'], ['Sea Cucumber', 'r'], ['Barnacle', 'r'], ['Nautilus', 'd'], ['Nudibranch', 'd'],
        ['Portuguese Man o’ War', 'k', 'Technically a floating colony of specialized zooids working together rather than a single jellyfish.']
      ]
    },
    {
      text: 'Name a currency symbol other than $, €, or £',
      a: [
        ['Yen', 'p'], ['¥', 'p'], ['Rupee', 't'], ['₹', 't'], ['Won', 's'], ['₩', 's'], ['Cent', 's'], ['¢', 's'],
        ['Bitcoin', 's'], ['฿', 'r'], ['Baht', 'r'], ['Ruble', 'r'], ['₽', 'r'], ['Shekel', 'd'], ['₪', 'd'],
        ['₦', 'k', 'The Naira sign—double-barred N representing Nigeria’s official currency since 1973.']
      ]
    }
  ]),

  makeGame('unlimited-7', 'unlimited', 7, 'Unlimited #7', [
    {
      text: 'Name a Mexican or Tex-Mex dish',
      a: [
        ['Taco', 'p'], ['Tacos', 'p'], ['Burrito', 'p'], ['Quesadilla', 'p'], ['Nachos', 'p'], ['Enchiladas', 't'],
        ['Fajitas', 't'], ['Tamales', 's'], ['Guacamole', 's'], ['Chilaquiles', 's'], ['Tostada', 's'], ['Carnitas', 's'],
        ['Elote', 'r'], ['Birria', 'r'], ['Pozole', 'r'], ['Mole', 'r'], ['Sopes', 'd'], ['Tlayuda', 'd'],
        ['Chiles en Nogada', 'k', 'Stuffed poblano peppers draped in walnut cream sauce and pomegranate seeds mirroring Mexico’s flag colors.']
      ]
    },
    {
      text: 'Name an animal known for building a nest, burrow, or dam',
      a: [
        ['Beaver', 'p'], ['Bird', 'p'], ['Robin', 'p'], ['Rabbit', 't'], ['Ant', 't'],
        ['Bee', 's'], ['Wasp', 's'], ['Badger', 's'], ['Fox', 's'], ['Prairie Dog', 's'], ['Meerkat', 's'], ['Termite', 's'],
        ['Weaver Bird', 'r'], ['Platypus', 'r'], ['Wombat', 'r'], ['Trapdoor Spider', 'd'], ['Mole', 'd'],
        ['Bowerbird', 'k', 'Australian architect that builds elaborate stick stages decorated exclusively with blue bottle caps, berries, and petals.']
      ]
    },
    {
      text: 'Name a classical music composer',
      a: [
        ['Mozart', 'p'], ['Beethoven', 'p'], ['Bach', 'p'], ['Chopin', 't'], ['Tchaikovsky', 't'],
        ['Vivaldi', 's'], ['Debussy', 's'], ['Brahms', 's'], ['Schubert', 's'], ['Handel', 's'], ['Liszt', 's'],
        ['Rachmaninoff', 'r'], ['Stravinsky', 'r'], ['Ravel', 'r'], ['Dvorak', 'r'], ['Mahler', 'd'], ['Shostakovich', 'd'],
        ['Hildegard of Bingen', 'k', 'Twelfth-century abbess and polymath whose soaring sacred chants are the earliest surviving music attributed to a named composer.']
      ]
    },
    {
      text: 'Name something you find on a computer keyboard besides letters and numbers',
      a: [
        ['Spacebar', 'p'], ['Enter', 'p'], ['Shift', 'p'], ['Backspace', 'p'], ['Escape', 't'], ['Control', 't'],
        ['Tab', 's'], ['Caps Lock', 's'], ['Alt', 's'], ['Delete', 's'], ['Command', 's'], ['Arrow Keys', 's'],
        ['Tilde', 'r'], ['Backslash', 'r'], ['Page Up', 'r'], ['Print Screen', 'd'], ['Scroll Lock', 'd'],
        ['SysRq', 'k', 'Leftover IBM mainframe System Request key still sitting quietly above the arrow cluster on full keyboards.']
      ]
    },
    {
      text: 'Name a famous dog breed from a movie or TV show',
      a: [
        ['Golden Retriever', 'p'], ['German Shepherd', 'p'], ['Labrador', 'p'], ['Corgi', 't'], ['Dalmatian', 't'],
        ['Beagle', 's'], ['Collie', 's'], ['Pug', 's'], ['Great Dane', 's'], ['Chihuahua', 's'], ['Bloodhound', 'r'],
        ['Jack Russell Terrier', 'r'], ['Siberian Husky', 'r'], ['Shiba Inu', 'd'], ['St. Bernard', 'd'],
        ['Pembroke Welsh Corgi', 'k', 'Think Ein from Cowboy Bebop—a genetically engineered “data dog” smarter than most of the crew.']
      ]
    },
    {
      text: 'Name a planet or moon you could walk on without immediately sinking into gas',
      a: [
        ['Earth', 'p'], ['Mars', 'p'], ['Mercury', 'p'], ['Venus', 't'], ['The Moon', 't'], ['Moon', 't'],
        ['Pluto', 's'], ['Titan', 's'], ['Europa', 's'], ['Io', 'r'], ['Ganymede', 'r'], ['Callisto', 'r'], ['Triton', 'd'],
        ['Enceladus', 'k', 'Beware the ice geysers—Saturn’s gleaming white moon shoots plumes of salty ocean spray out its south pole.']
      ]
    },
    {
      text: 'Name a holiday celebrated around the world',
      a: [
        ['Christmas', 'p'], ['New Year’s Eve', 'p'], ['Halloween', 'p'], ['Easter', 'p'], ['Thanksgiving', 't'],
        ['Valentine’s Day', 't'], ['Hanukkah', 's'], ['Diwali', 's'], ['Eid al-Fitr', 's'], ['Lunar New Year', 's'],
        ['St. Patrick’s Day', 's'], ['Passover', 'r'], ['Day of the Dead', 'r'], ['Holi', 'r'], ['Oktoberfest', 'd'],
        ['Songkran', 'k', 'Thailand’s jubilant April New Year celebrated with nationwide street water fights to wash away bad luck.']
      ]
    }
  ]),

  makeGame('unlimited-8', 'unlimited', 8, 'Unlimited #8', [
    {
      text: 'Name a famous detective, spy, or secret agent in pop culture',
      a: [
        ['James Bond', 'p'], ['Sherlock Holmes', 'p'], ['Batman', 'p'], ['Austin Powers', 't'], ['Jason Bourne', 't'],
        ['Ethan Hunt', 's'], ['Perry the Platypus', 's'], ['Agent P', 's'], ['Kim Possible', 's'], ['Nancy Drew', 's'],
        ['Benoit Blanc', 'r'], ['Inspector Gadget', 'r'], ['Sterling Archer', 'r'], ['Natasha Romanoff', 'r'], ['Maxwell Smart', 'd'],
        ['George Smiley', 'k', 'John le Carré’s quiet, bespectacled MI6 master spy who outwits Moscow from behind thick glasses.']
      ]
    },
    {
      text: 'Name a citrus fruit',
      a: [
        ['Orange', 'p'], ['Lemon', 'p'], ['Lime', 'p'], ['Grapefruit', 'p'], ['Tangerine', 't'],
        ['Mandarin', 't'], ['Clementine', 's'], ['Pomelo', 's'], ['Blood Orange', 's'], ['Kumquat', 'r'], ['Key Lime', 'r'],
        ['Yuzu', 'r'], ['Bergamot', 'r'], ['Citron', 'd'], ['Calamansi', 'd'],
        ['Buddha’s Hand', 'k', 'A bizarre fragrant citron split into dozens of bright yellow finger-like segments with almost no juice inside.']
      ]
    },
    {
      text: 'Name a well-known shoe or sneaker brand',
      a: [
        ['Nike', 'p'], ['Adidas', 'p'], ['Converse', 'p'], ['Vans', 'p'], ['Puma', 't'], ['New Balance', 't'],
        ['Reebok', 's'], ['Jordan', 's'], ['Asics', 's'], ['Skechers', 's'], ['Crocs', 's'], ['Timberland', 's'],
        ['Dr. Martens', 'r'], ['Hoka', 'r'], ['Brooks', 'r'], ['Saucony', 'r'], ['Birkenstock', 'd'], ['On Running', 'd'],
        ['Karhu', 'k', 'Finnish running brand that originally owned the famous three-stripes trademark before selling it to Adidas in the 1950s.']
      ]
    },
    {
      text: 'Name a gemstone or precious stone',
      a: [
        ['Diamond', 'p'], ['Ruby', 'p'], ['Emerald', 'p'], ['Sapphire', 'p'], ['Amethyst', 't'], ['Opal', 't'],
        ['Pearl', 's'], ['Topaz', 's'], ['Turquoise', 's'], ['Garnet', 's'], ['Jade', 's'], ['Aquamarine', 's'],
        ['Peridot', 'r'], ['Onyx', 'r'], ['Tanzanite', 'r'], ['Citrine', 'r'], ['Moonstone', 'd'], ['Alexandrite', 'd'],
        ['Painite', 'k', 'Long listed in Guinness World Records as the rarest gemstone mineral on Earth, glowing deep brownish-red.']
      ]
    },
    {
      text: 'Name a famous river in Asia or Africa',
      a: [
        ['Nile', 'p'], ['Nile River', 'p'], ['Yangtze', 'p'], ['Ganges', 'p'], ['Yellow River', 't'],
        ['Congo River', 't'], ['Mekong', 's'], ['Euphrates', 's'], ['Tigris', 's'], ['Indus', 's'], ['Jordan River', 's'],
        ['Zambezi', 'r'], ['Niger River', 'r'], ['Brahmaputra', 'r'], ['Amur', 'd'], ['Lena', 'd'],
        ['Okavango', 'k', 'Instead of emptying into an ocean, it fans straight out into Botswana’s Kalahari Desert to form a thriving inland oasis.']
      ]
    },
    {
      text: 'Name a flavor of soda or soft drink',
      a: [
        ['Cola', 'p'], ['Root Beer', 'p'], ['Ginger Ale', 'p'], ['Lemon-Lime', 'p'], ['Sprite', 'p'], ['Dr Pepper', 't'],
        ['Orange Soda', 't'], ['Cream Soda', 's'], ['Grape Soda', 's'], ['Cherry Cola', 's'], ['Mountain Dew', 's'],
        ['Birch Beer', 'r'], ['Sarsaparilla', 'r'], ['Tonic Water', 'r'], ['Moxie', 'd'], ['Chinotto', 'd'],
        ['Guarana Antarctica', 'k', 'Bright amber Brazilian berry soda sweetened with Amazonian guaraná—ubiquitous at every Rio beach stand.']
      ]
    },
    {
      text: 'Name a famous video game released between 2015 and 2025',
      a: [
        ['Minecraft', 's'], ['Elden Ring', 'p'], ['Breath of the Wild', 'p'], ['Red Dead Redemption 2', 'p'], ['Fortnite', 'p'],
        ['Baldur’s Gate 3', 't'], ['God of War', 't'], ['Among Us', 's'], ['Animal Crossing: New Horizons', 's'],
        ['Overwatch', 's'], ['Hades', 's'], ['Hollow Knight', 's'], ['Cyberpunk 2077', 's'], ['Stardew Valley', 'r'],
        ['Celeste', 'r'], ['Tears of the Kingdom', 'r'], ['Undertale', 'r'], ['Disco Elysium', 'd'], ['Outer Wilds', 'd'],
        ['Return of the Obra Dinn', 'k', 'Lucas Pope’s 1-bit monochrome maritime insurance mystery aboard a ghost ship with 60 vanished passengers.']
      ]
    }
  ]),

  makeGame('unlimited-9', 'unlimited', 9, 'Unlimited #9', [
    {
      text: 'Name an animal with a trunk, tusks, or giant horns',
      a: [
        ['Elephant', 'p'], ['Walrus', 'p'], ['Rhino', 'p'], ['Rhinoceros', 'p'], ['Mammoth', 't'],
        ['Woolly Mammoth', 't'], ['Narwhal', 's'], ['Warthog', 's'], ['Wild Boar', 's'], ['Moose', 's'],
        ['Tapir', 'r'], ['Elephant Seal', 'r'], ['Water Buffalo', 'r'], ['Wildebeest', 'r'], ['Texas Longhorn', 'd'],
        ['Watusi', 'k', 'East African cattle sporting colossal hollow horns that can span over two meters tip-to-tip.']
      ]
    },
    {
      text: 'Name a famous painter from Europe',
      a: [
        ['Leonardo da Vinci', 'p'], ['Pablo Picasso', 'p'], ['Vincent van Gogh', 'p'], ['Claude Monet', 'p'], ['Michelangelo', 'p'],
        ['Salvador Dali', 't'], ['Rembrandt', 't'], ['Johannes Vermeer', 's'], ['Raphael', 's'], ['Botticelli', 's'],
        ['Pierre-Auguste Renoir', 's'], ['Henri Matisse', 's'], ['Paul Cezanne', 'r'], ['Francisco Goya', 'r'], ['Caravaggio', 'r'],
        ['Gustav Klimt', 'r'], ['Hieronymus Bosch', 'd'], ['Artemisia Gentileschi', 'd'],
        ['Sofonisba Anguissola', 'k', 'Renaissance prodigy praised by Michelangelo who became court painter to King Philip II of Spain.']
      ]
    },
    {
      text: 'Name something you find on a pizza box or inside a takeout bag',
      a: [
        ['Napkins', 'p'], ['Pizza', 'p'], ['Ketchup', 'p'], ['Fork', 'p'], ['Receipt', 't'],
        ['Chopsticks', 't'], ['Soy Sauce', 's'], ['Hot Sauce', 's'], ['Parmesan', 's'], ['Red Pepper Flakes', 's'],
        ['Garlic Sauce', 's'], ['Fortune Cookie', 's'], ['Wet Wipe', 'r'], ['Pizza Saver', 'r'], ['Salt Packet', 'r'],
        ['Mustard Packet', 'd'],
        ['Pizza Table', 'k', 'That tiny three-legged white plastic tripod invented in 1985 specifically to stop cardboard lids from squishing melted cheese.']
      ]
    },
    {
      text: 'Name a famous bridge, arch, or gate in North America',
      a: [
        ['Golden Gate Bridge', 'p'], ['Brooklyn Bridge', 'p'], ['Gateway Arch', 'p'], ['St. Louis Arch', 'p'],
        ['George Washington Bridge', 't'], ['Mackinac Bridge', 's'], ['Bay Bridge', 's'], ['London Bridge', 's'],
        ['Chesapeake Bay Bridge', 'r'], ['Seven Mile Bridge', 'r'], ['New River Gorge Bridge', 'r'], ['Sunshine Skyway', 'd'],
        ['Confederation Bridge', 'k', 'Spanning 12.9 km across icy Northumberland Strait—linking Prince Edward Island to mainland Canada.']
      ]
    },
    {
      text: 'Name a constellation you can spot in the night sky',
      a: [
        ['Orion', 'p'], ['Big Dipper', 'p'], ['Ursa Major', 'p'], ['Little Dipper', 't'], ['Cassiopeia', 't'],
        ['Scorpius', 's'], ['Leo', 's'], ['Taurus', 's'], ['Cygnus', 's'], ['Lyra', 's'], ['Andromeda', 's'],
        ['Draco', 'r'], ['Perseus', 'r'], ['Pegasus', 'r'], ['Aquila', 'd'], ['Crux', 'd'],
        ['Canes Venatici', 'k', 'Two hunting hounds trailing quietly behind Boötes—home to the famous Whirlpool Galaxy M51.']
      ]
    },
    {
      text: 'Name a popular candy bar or bagged candy',
      a: [
        ['Snickers', 'p'], ['M&M’s', 'p'], ['Skittles', 'p'], ['Reese’s', 'p'], ['Kit Kat', 'p'], ['Twix', 'p'],
        ['Sour Patch Kids', 't'], ['Milky Way', 't'], ['Hershey’s', 's'], ['Butterfinger', 's'], ['Starburst', 's'],
        ['Swedish Fish', 's'], ['3 Musketeers', 's'], ['Jolly Ranchers', 's'], ['Baby Ruth', 'r'], ['Almond Joy', 'r'],
        ['100 Grand', 'r'], ['PayDay', 'd'], ['Whatchamacallit', 'd'],
        ['Zagnut', 'k', 'Crunchy peanut butter crisp rolled in toasted coconut instead of chocolate since 1930.']
      ]
    },
    {
      text: 'Name a city in Canada',
      a: [
        ['Toronto', 'p'], ['Vancouver', 'p'], ['Montreal', 'p'], ['Ottawa', 'p'], ['Calgary', 't'],
        ['Edmonton', 't'], ['Quebec City', 's'], ['Winnipeg', 's'], ['Halifax', 's'], ['Victoria', 's'],
        ['Hamilton', 'r'], ['Saskatoon', 'r'], ['Regina', 'r'], ['St. John’s', 'r'], ['Kelowna', 'd'], ['Banff', 'd'],
        ['Iqaluit', 'k', 'Capital of Nunavut on Baffin Island—only reachable year-round by plane or seasonal sea ship.']
      ]
    }
  ]),

  makeGame('unlimited-10', 'unlimited', 10, 'Unlimited #10', [
    {
      text: 'Name an animal that changes appearance dramatically as it grows up (metamorphosis)',
      a: [
        ['Butterfly', 'p'], ['Caterpillar', 'p'], ['Frog', 'p'], ['Tadpole', 'p'], ['Moth', 't'],
        ['Toad', 't'], ['Dragonfly', 's'], ['Ladybug', 's'], ['Beetle', 's'], ['Mosquito', 's'], ['Bee', 's'],
        ['Salamander', 'r'], ['Newt', 'r'], ['Mayfly', 'r'], ['Cicada', 'd'], ['Barnacle', 'd'],
        ['Antlion', 'k', 'Ambush pit-digger larva known as a “doodlebug” before sprouting delicate lacewing-like wings.']
      ]
    },
    {
      text: 'Name a classic board game from childhood',
      a: [
        ['Candy Land', 'p'], ['Monopoly', 'p'], ['Chutes and Ladders', 'p'], ['Connect 4', 'p'], ['Guess Who?', 't'],
        ['Sorry!', 't'], ['Battleship', 's'], ['Life', 's'], ['The Game of Life', 's'], ['Operation', 's'], ['Hungry Hungry Hippos', 's'],
        ['Mouse Trap', 's'], ['Twister', 'r'], ['Clue', 'r'], ['Trouble', 'r'], ['Perfection', 'd'], ['Mancala', 'd'],
        ['Crossfire', 'k', '1970s steel-ball shooting arena immortalized by one of the loudest 1990s TV toy commercials ever aired.']
      ]
    },
    {
      text: 'Name a type of bread from around the world',
      a: [
        ['Sourdough', 'p'], ['Baguette', 'p'], ['Naan', 'p'], ['Pita', 'p'], ['Croissant', 't'], ['Tortilla', 't'],
        ['Brioche', 's'], ['Focaccia', 's'], ['Ciabatta', 's'], ['Bagel', 's'], ['Rye', 's'], ['Cornbread', 's'],
        ['Challah', 'r'], ['Roti', 'r'], ['Pretzel', 'r'], ['Lavash', 'r'], ['Injera', 'd'], ['Arepa', 'd'],
        ['Pão de Queijo', 'k', 'Chewy crisp-shelled Brazilian cheese puffs baked naturally gluten-free from cassava tapioca flour.']
      ]
    },
    {
      text: 'Name a famous astronaut or cosmonaut',
      a: [
        ['Neil Armstrong', 'p'], ['Buzz Aldrin', 'p'], ['Yuri Gagarin', 'p'], ['Sally Ride', 't'], ['John Glenn', 't'],
        ['Chris Hadfield', 's'], ['Alan Shepard', 's'], ['Valentina Tereshkova', 's'], ['Scott Kelly', 's'], ['Mae Jemison', 's'],
        ['Michael Collins', 'r'], ['Jim Lovell', 'r'], ['Peggy Whitson', 'r'], ['Alexei Leonov', 'd'], ['Sunita Williams', 'd'],
        ['Sergei Krikalev', 'k', 'Launched into orbit as a Soviet citizen and landed months later after the USSR dissolved—earning the nickname “last Soviet citizen.”']
      ]
    },
    {
      text: 'Name a famous video game villain',
      a: [
        ['Bowser', 'p'], ['Ganondorf', 'p'], ['Dr. Eggman', 'p'], ['Sephiroth', 't'], ['GLaDOS', 't'],
        ['Wario', 's'], ['Waluigi', 's'], ['King Dedede', 's'], ['Ridley', 's'], ['M. Bison', 's'], ['Akuma', 's'],
        ['Vaas', 'r'], ['Handsome Jack', 'r'], ['Dr. Wily', 'r'], ['Shao Kahn', 'r'], ['Kefka', 'd'], ['Andrew Ryan', 'd'],
        ['Kremling King K. Rool', 'k', 'Golden-bellied crocodile monarch who stole Donkey Kong’s entire banana hoard on SNES.']
      ]
    },
    {
      text: 'Name a continent or country where you can see wild penguins',
      a: [
        ['Antarctica', 'p'], ['South Africa', 't'], ['Australia', 't'], ['New Zealand', 's'], ['Argentina', 's'],
        ['Chile', 's'], ['Ecuador', 'r'], ['Peru', 'r'], ['Falkland Islands', 'd'], ['Namibia', 'd'],
        ['Galapagos Islands', 'k', 'Yes—Equator-hugging Galapagos penguins live right on the tropical line thanks to chilly Humboldt ocean currents!']
      ]
    },
    {
      text: 'Name something you find in a school classroom',
      a: [
        ['Desk', 'p'], ['Whiteboard', 'p'], ['Chalkboard', 'p'], ['Pencil', 'p'], ['Chair', 'p'], ['Clock', 't'],
        ['Globe', 't'], ['Projector', 's'], ['Backpack', 's'], ['Bookshelf', 's'], ['Stapler', 's'], ['Trash Can', 's'],
        ['Pencil Sharpener', 's'], ['Map', 'r'], ['Protractor', 'r'], ['Fire Extinguisher', 'r'], ['Hall Pass', 'd'],
        ['Overhead Projector', 'k', 'Clear plastic sheets, dry-erase markers, and a dusty mirror arm that warmed up an entire front row.']
      ]
    }
  ]),

  makeGame('unlimited-11', 'unlimited', 11, 'Unlimited #11', [
    {
      text: 'Name a musical instrument typically played in a rock band',
      a: [
        ['Electric Guitar', 'p'], ['Guitar', 'p'], ['Drums', 'p'], ['Bass Guitar', 'p'], ['Keyboard', 't'],
        ['Piano', 't'], ['Synthesizer', 's'], ['Acoustic Guitar', 's'], ['Saxophone', 's'], ['Tambourine', 's'],
        ['Harmonica', 'r'], ['Cowbell', 'r'], ['Organ', 'r'], ['Keytar', 'd'], ['Mellotron', 'd'],
        ['Theremin', 'k', 'Jimmy Page waved his hands around its eerie radio antennas live onstage during Whole Lotta Love.']
      ]
    },
    {
      text: 'Name a type of wild cat (feline)',
      a: [
        ['Lion', 'p'], ['Tiger', 'p'], ['Cheetah', 'p'], ['Leopard', 'p'], ['Jaguar', 't'], ['Cougar', 't'],
        ['Puma', 't'], ['Panther', 's'], ['Bobcat', 's'], ['Lynx', 's'], ['Snow Leopard', 's'], ['Ocelot', 's'],
        ['Caracal', 'r'], ['Serval', 'r'], ['Clouded Leopard', 'r'], ['Margay', 'd'], ['Fishing Cat', 'd'],
        ['Pallas’s Cat', 'k', 'Flat-eared grumpy-faced Himalayan furball with round pupils instead of vertical slits.']
      ]
    },
    {
      text: 'Name a famous landmark in Washington, D.C.',
      a: [
        ['White House', 'p'], ['Lincoln Memorial', 'p'], ['Washington Monument', 'p'], ['Capitol', 'p'], ['US Capitol', 'p'],
        ['Smithsonian', 't'], ['Jefferson Memorial', 's'], ['Arlington National Cemetery', 's'], ['Supreme Court', 's'],
        ['Martin Luther King Jr. Memorial', 's'], ['Library of Congress', 'r'], ['Vietnam Veterans Memorial', 'r'], ['National Mall', 'r'],
        ['Ford’s Theatre', 'd'],
        ['National Cathedral', 'k', 'Neo-Gothic stone cathedral featuring a tiny carved Darth Vader gargoyle tucked high on its northwest tower.']
      ]
    },
    {
      text: 'Name a popular flavor of donut',
      a: [
        ['Glazed', 'p'], ['Chocolate', 'p'], ['Jelly', 'p'], ['Boston Cream', 'p'], ['Strawberry Frosted', 't'],
        ['Powdered Sugar', 't'], ['Cinnamon Sugar', 's'], ['Maple Bacon', 's'], ['Apple Fritter', 's'], ['Blueberry', 's'],
        ['Old Fashioned', 's'], ['Cruller', 'r'], ['Bear Claw', 'r'], ['Red Velvet', 'r'], ['Matcha', 'd'], ['Pistachio', 'd'],
        ['Malasada', 'k', 'Fluffy yeast-risen Portuguese holeless sugar-dusted puff adopted as a beloved island staple in Hawaii.']
      ]
    },
    {
      text: 'Name a famous ship or spacecraft from sci-fi',
      a: [
        ['Millennium Falcon', 'p'], ['Enterprise', 'p'], ['USS Enterprise', 'p'], ['Death Star', 't'], ['TARDIS', 't'],
        ['X-Wing', 's'], ['TIE Fighter', 's'], ['Serenity', 's'], ['Nostromo', 's'], ['Voyager', 's'], ['Normandy', 'r'],
        ['Battlestar Galactica', 'r'], ['Planet Express Ship', 'r'], ['Rocinante', 'r'], ['Discovery One', 'd'], ['Sulaco', 'd'],
        ['Heart of Gold', 'k', 'Powered by the Infinite Improbability Drive—shaped suspiciously like a giant sleek white running shoe.']
      ]
    },
    {
      text: 'Name a country famous for ancient pyramids',
      a: [
        ['Egypt', 'p'], ['Mexico', 'p'], ['Peru', 't'], ['Sudan', 's'], ['Guatemala', 's'],
        ['Belize', 'r'], ['Honduras', 'r'], ['Cambodia', 'd'], ['China', 'd'],
        ['Republic of Sudan', 'k', 'Wait—Sudan actually has more ancient pyramids standing along the Nile than Egypt itself!']
      ]
    },
    {
      text: 'Name a job or profession that traditionally wears a uniform',
      a: [
        ['Police Officer', 'p'], ['Firefighter', 'p'], ['Nurse', 'p'], ['Doctor', 'p'], ['Pilot', 't'], ['Soldier', 't'],
        ['Chef', 's'], ['Mail Carrier', 's'], ['Flight Attendant', 's'], ['Referee', 's'], ['Paramedic', 's'], ['Judge', 's'],
        ['Park Ranger', 'r'], ['Train Conductor', 'r'], ['Astronaut', 'r'], ['Crossing Guard', 'r'], ['Coast Guard', 'd'],
        ['Beefeater', 'k', 'Official Yeoman Warders guarding the Tower of London in scarlet-and-gold Tudor tunics since 1485.']
      ]
    }
  ]),

  makeGame('unlimited-12', 'unlimited', 12, 'Unlimited #12', [
    {
      text: 'Name a famous building or skyscraper in New York City',
      a: [
        ['Empire State Building', 'p'], ['One World Trade Center', 'p'], ['Chrysler Building', 'p'], ['Rockefeller Center', 't'],
        ['Flatiron Building', 't'], ['Statue of Liberty', 's'], ['Madison Square Garden', 's'], ['Grand Central Terminal', 's'],
        ['30 Rockefeller Plaza', 's'], ['Woolworth Building', 'r'], ['MetLife Building', 'r'], ['Edge', 'r'], ['Vessel', 'd'],
        ['Hearst Tower', 'k', 'Diagrid glass spire rising directly out of an intact 1920s Art Deco limestone base near Columbus Circle.']
      ]
    },
    {
      text: 'Name a tropical fruit',
      a: [
        ['Mango', 'p'], ['Pineapple', 'p'], ['Banana', 'p'], ['Coconut', 'p'], ['Papaya', 't'], ['Kiwi', 't'],
        ['Passion Fruit', 's'], ['Guava', 's'], ['Lychee', 's'], ['Dragon Fruit', 's'], ['Starfruit', 's'], ['Plantain', 's'],
        ['Jackfruit', 'r'], ['Durian', 'r'], ['Rambutan', 'r'], ['Mangosteen', 'r'], ['Soursop', 'd'], ['Tamarind', 'd'],
        ['Ackee', 'k', 'National fruit of Jamaica—looks like bright red bell fruit on the tree and cooks up like creamy scrambled eggs.']
      ]
    },
    {
      text: 'Name a card game that does NOT use a standard 52-card deck',
      a: [
        ['Uno', 'p'], ['Pokemon', 'p'], ['Magic: The Gathering', 'p'], ['Yu-Gi-Oh!', 't'], ['Cards Against Humanity', 't'],
        ['Exploding Kittens', 's'], ['Phase 10', 's'], ['Skip-Bo', 's'], ['Dominion', 's'], ['Tarot', 's'], ['Old Maid', 's'],
        ['Sushi Go!', 'r'], ['Coup', 'r'], ['Love Letter', 'r'], ['The Mind', 'd'], ['Hanabi', 'd'],
        ['Rook', 'k', 'Four-suited numbered deck with a trick-stealing black bird trump card popular across North America for over a century.']
      ]
    },
    {
      text: 'Name an animal that lives underground most of the time',
      a: [
        ['Mole', 'p'], ['Worm', 'p'], ['Earthworm', 'p'], ['Badger', 't'], ['Gopher', 't'], ['Prairie Dog', 's'],
        ['Groundhog', 's'], ['Ant', 's'], ['Termite', 's'], ['Meerkat', 's'], ['Ferret', 's'], ['Wombat', 'r'],
        ['Naked Mole-Rat', 'r'], ['Armadillo', 'r'], ['Cicada', 'd'], ['Caecilian', 'd'],
        ['Star-Nosed Mole', 'k', 'Sports 22 fleshy pink tentacles on its snout that touch and identify prey faster than the human eye can blink.']
      ]
    },
    {
      text: 'Name a famous poet',
      a: [
        ['William Shakespeare', 'p'], ['Edgar Allan Poe', 'p'], ['Robert Frost', 'p'], ['Emily Dickinson', 't'], ['Maya Angelou', 't'],
        ['Walt Whitman', 's'], ['Langston Hughes', 's'], ['Shel Silverstein', 's'], ['Dr. Seuss', 's'], ['Homer', 's'],
        ['Sylvia Plath', 'r'], ['Pablo Neruda', 'r'], ['Lord Byron', 'r'], ['T.S. Eliot', 'r'], ['Sappho', 'd'], ['Rumi', 'd'],
        ['Basho', 'k', '17th-century wandering Japanese master who transformed three-line haiku into immortal literature.']
      ]
    },
    {
      text: 'Name a flavor of pie',
      a: [
        ['Apple', 'p'], ['Apple Pie', 'p'], ['Pumpkin', 'p'], ['Cherry', 'p'], ['Pecan', 'p'], ['Key Lime', 't'],
        ['Blueberry', 't'], ['Lemon Meringue', 's'], ['Peach', 's'], ['Banana Cream', 's'], ['Chicken Pot Pie', 's'],
        ['Chocolate Cream', 's'], ['Rhubarb', 'r'], ['Strawberry Rhubarb', 'r'], ['Coconut Cream', 'r'], ['Sweet Potato', 'r'],
        ['Minemeat', 'd'], ['Chess Pie', 'd'],
        ['Shoofly Pie', 'k', 'Rich Pennsylvania Dutch molasses crumb pie named for how warmly its sweet syrup drew flies to cooling windowsills.']
      ]
    },
    {
      text: 'Name a famous lake in the world',
      a: [
        ['Lake Superior', 'p'], ['Lake Michigan', 'p'], ['Loch Ness', 'p'], ['Lake Tahoe', 't'], ['Lake Victoria', 't'],
        ['Lake Huron', 's'], ['Lake Erie', 's'], ['Lake Ontario', 's'], ['Crater Lake', 's'], ['Lake Como', 's'],
        ['Lake Baikal', 'r'], ['Lake Titicaca', 'r'], ['Lake Geneva', 'r'], ['Great Salt Lake', 'r'], ['Lake Tanganyika', 'd'],
        ['Lake Natron', 'k', 'Alkaline red volcanic lake in Tanzania where flamingos nest safely away from land predators.']
      ]
    }
  ]),

  makeGame('unlimited-13', 'unlimited', 13, 'Unlimited #13', [
    {
      text: 'Name a type of weather phenomenon',
      a: [
        ['Rain', 'p'], ['Snow', 'p'], ['Lightning', 'p'], ['Thunder', 'p'], ['Tornado', 'p'], ['Hurricane', 'p'],
        ['Hail', 't'], ['Fog', 't'], ['Rainbow', 's'], ['Blizzard', 's'], ['Sleet', 's'], ['Frost', 's'],
        ['Monsoon', 'r'], ['Waterspout', 'r'], ['Aurora', 'r'], ['El Nino', 'r'], ['Derecho', 'd'], ['Haboob', 'd'],
        ['Ball Lightning', 'k', 'Mysterious glowing plasma orb reported drifting through cabins and living rooms during severe storms.']
      ]
    },
    {
      text: 'Name a famous mythical weapon or artifact',
      a: [
        ['Mjolnir', 'p'], ['Excalibur', 'p'], ['Trident', 't'], ['Poseidon’s Trident', 't'], ['Pandora’s Box', 's'],
        ['Golden Fleece', 's'], ['Holy Grail', 's'], ['Medusa’s Head', 's'], ['Aegis', 'r'], ['Gungnir', 'r'],
        ['Caduceus', 'r'], ['Cornucopia', 'r'], ['Kusanagi', 'd'], ['Ruyi Jingu Bang', 'd'],
        ['Sampo', 'k', 'Finland’s Kalevala wonder-mill that churned out endless salt, flour, and gold until shattered at sea.']
      ]
    },
    {
      text: 'Name an animal that is naturally black and white',
      a: [
        ['Zebra', 'p'], ['Panda', 'p'], ['Penguin', 'p'], ['Orca', 'p'], ['Skunk', 'p'], ['Cow', 't'],
        ['Dalmatian', 't'], ['Badger', 's'], ['Lemur', 's'], ['Ring-Tailed Lemur', 's'], ['Magpie', 's'], ['Puffin', 's'],
        ['Tapir', 'r'], ['Malayan Tapir', 'r'], ['Bald Eagle', 'r'], ['Giant Panda', 'p'], ['Snowy Egret', 'd'],
        ['Indri', 'k', 'Madagascar’s largest living lemur—singing eerie whale-like morning duets high in the rainforest canopy.']
      ]
    },
    {
      text: 'Name a famous smartphone app launched before 2012',
      a: [
        ['Instagram', 'p'], ['Angry Birds', 'p'], ['WhatsApp', 'p'], ['Snapchat', 'p'], ['Facebook', 'p'],
        ['Twitter', 't'], ['Fruit Ninja', 't'], ['YouTube', 's'], ['Spotify', 's'], ['Shazam', 's'], ['Temple Run', 's'],
        ['Doodle Jump', 's'], ['Cut the Rope', 'r'], ['Foursquare', 'r'], ['Vine', 'd'], ['Evernote', 'd'],
        ['Tap Tap Revenge', 'k', 'Early iPod touch rhythm obsession that had whole school cafeterias tapping three lanes in unison.']
      ]
    },
    {
      text: 'Name a type of soup',
      a: [
        ['Chicken Noodle', 'p'], ['Tomato Soup', 'p'], ['Clam Chowder', 'p'], ['Ramen', 't'], ['French Onion', 't'],
        ['Minestrone', 's'], ['Miso Soup', 's'], ['Broccoli Cheddar', 's'], ['Split Pea', 's'], ['Pho', 's'], ['Gumbo', 's'],
        ['Gazpacho', 'r'], ['Borscht', 'r'], ['Matzo Ball Soup', 'r'], ['Pozole', 'r'], ['Bouillabaisse', 'd'], ['Tom Yum', 'd'],
        ['Avgolemono', 'k', 'Velvety Greek chicken-and-rice broth whisked gently with fresh lemon juice and beaten eggs.']
      ]
    },
    {
      text: 'Name a US state that borders the Atlantic Ocean',
      a: [
        ['Florida', 'p'], ['New York', 'p'], ['Massachusetts', 'p'], ['Virginia', 't'],
        ['North Carolina', 't'], ['South Carolina', 's'], ['Georgia', 's'], ['New Jersey', 's'], ['Maryland', 's'],
        ['Maine', 's'], ['Connecticut', 'r'], ['Rhode Island', 'r'], ['Delaware', 'r'],
        ['New Hampshire', 'k', 'New Hampshire squeezes in the shortest ocean coastline of any Atlantic state—barely 18 miles!']
      ]
    },
    {
      text: 'Name a famous dog from literature, comics, or mythology',
      a: [
        ['Clifford', 'p'], ['Snoopy', 'p'], ['Cerberus', 'p'], ['Toto', 't'], ['Old Yeller', 't'],
        ['Lassie', 's'], ['Scooby-Doo', 's'], ['Odie', 's'], ['Buck', 's'], ['Fang', 's'], ['Fluffy', 'r'],
        ['Argos', 'r'], ['White Fang', 'r'], ['Nana', 'r'], ['Snowy', 'd'], ['Garmr', 'd'],
        ['Hachiko', 'k', 'Wait—real history, though immortalized in books and bronze at Tokyo’s Shibuya Station for waiting nine years.']
      ]
    }
  ]),

  makeGame('unlimited-14', 'unlimited', 14, 'Unlimited #14', [
    {
      text: 'Name a popular flavor of tea',
      a: [
        ['Green Tea', 'p'], ['Black Tea', 'p'], ['Chai', 'p'], ['Earl Grey', 'p'], ['Peppermint', 't'], ['Chamomile', 't'],
        ['Matcha', 's'], ['Oolong', 's'], ['Jasmine', 's'], ['English Breakfast', 's'], ['Hibiscus', 's'], ['Sweet Tea', 's'],
        ['White Tea', 'r'], ['Darjeeling', 'r'], ['Rooibos', 'r'], ['Yerba Mate', 'r'], ['Pu-erh', 'd'], ['Genmaicha', 'd'],
        ['Lapsang Souchong', 'k', 'Black tea dried over smoky pinewood fires—smells unmistakably like a cozy mountain campfire.']
      ]
    },
    {
      text: 'Name a famous inventor or entrepreneur from modern history',
      a: [
        ['Thomas Edison', 'p'], ['Nikola Tesla', 'p'], ['Steve Jobs', 'p'], ['Elon Musk', 'p'], ['Bill Gates', 't'],
        ['Henry Ford', 't'], ['Alexander Graham Bell', 's'], ['Wright Brothers', 's'], ['Benjamin Franklin', 's'], ['Mark Zuckerberg', 's'],
        ['Grace Hopper', 'r'], ['Tim Berners-Lee', 'r'], ['George Washington Carver', 'r'], ['Hedy Lamarr', 'r'], ['Ada Lovelace', 'd'],
        ['Stephanie Kwolek', 'k', 'DuPont chemist who invented Kevlar—five times stronger than steel by weight.']
      ]
    },
    {
      text: 'Name a common pet other than a dog or cat',
      a: [
        ['Fish', 'p'], ['Goldfish', 'p'], ['Hamster', 'p'], ['Rabbit', 'p'], ['Turtle', 't'], ['Guinea Pig', 't'],
        ['Parrot', 's'], ['Snake', 's'], ['Lizard', 's'], ['Gecko', 's'], ['Ferret', 's'], ['Bird', 's'],
        ['Chinchilla', 'r'], ['Hedgehog', 'r'], ['Hermit Crab', 'r'], ['Bearded Dragon', 'r'], ['Axolotl', 'd'], ['Tarantula', 'd'],
        ['Sugar Glider', 'k', 'Pocket-sized nocturnal marsupial that bonds closely with owners and glides between bookshelves.']
      ]
    },
    {
      text: 'Name a famous historical ship or expedition',
      a: [
        ['Mayflower', 'p'], ['Titanic', 'p'], ['Apollo 11', 't'], ['Lewis and Clark', 't'], ['Santa Maria', 's'],
        ['HMS Beagle', 's'], ['Kon-Tiki', 'r'], ['Endurance', 'r'], ['Voyager', 'r'], ['Marco Polo', 'd'],
        ['Shackleton Expedition', 'd'],
        ['Fram', 'k', 'Round-hulled Norwegian oak ship engineered to rise upward instead of crushing when gripped by Arctic pack ice.']
      ]
    },
    {
      text: 'Name a muscle or tendon in the human body',
      a: [
        ['Bicep', 'p'], ['Biceps', 'p'], ['Tricep', 'p'], ['Heart', 'p'], ['Quad', 't'], ['Hamstring', 't'],
        ['Abs', 's'], ['Calf', 's'], ['Achilles Tendon', 's'], ['Deltoid', 's'], ['Gluteus Maximus', 's'], ['Pectoral', 's'],
        ['Diaphragm', 'r'], ['Latissimus Dorsi', 'r'], ['Trapezius', 'r'], ['Masseter', 'd'], ['Sartorius', 'd'],
        ['Stapedius', 'k', 'Measuring barely one millimeter long inside the middle ear—the smallest skeletal muscle in your body.']
      ]
    },
    {
      text: 'Name a famous bridge, statue, or monument in France',
      a: [
        ['Eiffel Tower', 'p'], ['Arc de Triomphe', 'p'], ['Louvre Pyramid', 't'], ['Mont Saint-Michel', 't'],
        ['Notre-Dame', 's'], ['Palace of Versailles', 's'], ['Pont Neuf', 's'], ['Pont du Gard', 'r'],
        ['Sacre-Coeur', 'r'], ['Viaduc de Millau', 'r'], ['Lion of Belfort', 'd'],
        ['Pont Alexandre III', 'k', 'Gilded Belle Époque steel arch decorated with winged golden horses across the Seine.']
      ]
    },
    {
      text: 'Name an instrument in a marching band',
      a: [
        ['Trumpet', 'p'], ['Snare Drum', 'p'], ['Trombone', 'p'], ['Flute', 'p'], ['Clarinet', 'p'], ['Saxophone', 't'],
        ['Sousaphone', 't'], ['Tuba', 's'], ['Bass Drum', 's'], ['Cymbals', 's'], ['Piccolo', 's'], ['Baritone', 'r'],
        ['Mellophone', 'r'], ['Tenor Drums', 'r'], ['Glockenspiel', 'd'], ['Color Guard Rifle', 'd'],
        ['Bell Lyre', 'k', 'Upright portable xylophone carried on a harness so twinkling melody chimes march right down the street.']
      ]
    }
  ]),

  makeGame('unlimited-15', 'unlimited', 15, 'Unlimited #15', [
    {
      text: 'Name a famous video game character from PlayStation or Xbox',
      a: [
        ['Master Chief', 'p'], ['Kratos', 'p'], ['Spider-Man', 'p'], ['Crash Bandicoot', 'p'], ['Nathan Drake', 't'],
        ['Aloy', 't'], ['Ellie', 's'], ['Joel', 's'], ['Spyro', 's'], ['Ratchet', 's'], ['Marcus Fenix', 's'],
        ['Sackboy', 'r'], ['Jin Sakai', 'r'], ['Atreus', 'r'], ['Jak', 'd'], ['Sly Cooper', 'd'],
        ['Parappa the Rapper', 'k', 'Paper-thin dog who taught an entire generation to “kick, punch, it’s all in the mind” in 1996.']
      ]
    },
    {
      text: 'Name a popular flavor of muffin or scone',
      a: [
        ['Blueberry', 'p'], ['Chocolate Chip', 'p'], ['Banana Nut', 'p'], ['Bran', 't'], ['Corn', 't'],
        ['Lemon Poppy Seed', 's'], ['Pumpkin', 's'], ['Double Chocolate', 's'], ['Cranberry Orange', 's'], ['Apple Cinnamon', 's'],
        ['Raspberry White Chocolate', 'r'], ['Pistachio', 'r'], ['Cheddar Chive', 'd'], ['Earl Grey', 'd'],
        ['Blackberry Cornmeal', 'k', 'Golden stone-ground crunch studded with tart wild blackberries fresh out of a bakery tin.']
      ]
    },
    {
      text: 'Name a reptile or amphibian with no legs',
      a: [
        ['Snake', 'p'], ['Cobra', 'p'], ['Python', 'p'], ['Rattlesnake', 'p'], ['Anaconda', 't'],
        ['Boa', 's'], ['Viper', 's'], ['Garter Snake', 's'], ['Glass Lizard', 'r'], ['Slow Worm', 'r'], ['Caecilian', 'd'],
        ['Legless Skink', 'k', 'Wait—unlike snakes, legless lizards still have blinking eyelids and external ear openings!']
      ]
    },
    {
      text: 'Name a type of berry',
      a: [
        ['Strawberry', 'p'], ['Blueberry', 'p'], ['Raspberry', 'p'], ['Blackberry', 'p'], ['Cranberry', 't'],
        ['Banana', 't'], ['Grape', 's'], ['Elderberry', 's'], ['Gooseberry', 's'], ['Boysenberry', 's'], ['Mulberry', 'r'],
        ['Huckleberry', 'r'], ['Acai', 'r'], ['Goji Berry', 'r'], ['Cloudberry', 'd'], ['Lingonberry', 'd'],
        ['Salmonberry', 'k', 'Bright amber-pink Pacific Northwest thimble-shaped berry loved by coastal bears and hikers alike.']
      ]
    },
    {
      text: 'Name a famous American city known for music',
      a: [
        ['Nashville', 'p'], ['New Orleans', 'p'], ['Memphis', 'p'], ['Detroit', 't'], ['New York', 't'],
        ['Los Angeles', 's'], ['Chicago', 's'], ['Austin', 's'], ['Seattle', 's'], ['Atlanta', 's'], ['Miami', 'r'],
        ['Minneapolis', 'r'], ['Cleveland', 'r'], ['Muscle Shoals', 'd'],
        ['Bakersfield', 'k', 'Forged the twangy electric Telecaster sound of Merle Haggard and Buck Owens as an answer to polished Nashville.']
      ]
    },
    {
      text: 'Name an element used in making jewelry',
      a: [
        ['Gold', 'p'], ['Silver', 'p'], ['Platinum', 'p'], ['Copper', 't'], ['Titanium', 't'],
        ['Carbon', 's'], ['Nickel', 's'], ['Rhodium', 'r'], ['Palladium', 'r'], ['Tungsten', 'r'], ['Iridium', 'd'],
        ['Osmium', 'k', 'Denser than lead or gold—glittering blue-silver osmium crystals have begun appearing in ultra-rare luxury rings.']
      ]
    },
    {
      text: 'Name a famous dog or wolf character from anime or animation',
      a: [
        ['Scooby-Doo', 'p'], ['Snoopy', 'p'], ['Pluto', 'p'], ['Jake the Dog', 't'], ['Bluey', 't'],
        ['Bond', 's'], ['Ein', 's'], ['Pochita', 's'], ['Brian Griffin', 's'], ['Bolt', 's'], ['Dug', 's'],
        ['Courage', 'r'], ['Akamaru', 'r'], ['Sadaharu', 'r'], ['Gromit', 'r'], ['Moro', 'd'], ['Appa', 'd'],
        ['Tetsuya Kuroko’s Nigou', 'k', 'Tiny basketball-jerseyed husky mascot with the exact same deadpan stare as Kuroko himself.']
      ]
    }
  ]),

  makeGame('unlimited-16', 'unlimited', 16, 'Unlimited #16', [
    {
      text: 'Name a famous river in South America',
      a: [
        ['Amazon', 'p'], ['Amazon River', 'p'], ['Orinoco', 't'], ['Parana', 't'], ['Rio de la Plata', 's'],
        ['Sao Francisco', 'r'], ['Rio Negro', 'r'], ['Uruguay River', 'r'], ['Madeira', 'd'], ['Magdalena', 'd'],
        ['Caño Cristales', 'k', 'Colombia’s “River of Five Colors,” blooming bright pink and emerald every autumn from underwater riverweeds.']
      ]
    },
    {
      text: 'Name a famous dinosaur skeleton or fossil museum specimen',
      a: [
        ['Sue', 'p'], ['Dippy', 't'], ['Stan', 's'], ['Scotty', 'r'], ['Big Al', 'r'],
        ['Jane', 'd'], ['Archaeopteryx', 'd'], ['Apex', 'd'],
        ['Fighting Dinosaurs', 'k', 'Locked forever mid-battle in Mongolian sandstone—a Velociraptor’s claw embedded right beside a Protoceratops’s neck.']
      ]
    },
    {
      text: 'Name a type of hat or helmet worn for safety or sports',
      a: [
        ['Hard Hat', 'p'], ['Bike Helmet', 'p'], ['Football Helmet', 'p'], ['Motorcycle Helmet', 'p'], ['Batting Helmet', 't'],
        ['Ski Helmet', 't'], ['Hockey Helmet', 's'], ['Space Helmet', 's'], ['Welding Helmet', 's'], ['Fire Helmet', 's'],
        ['Climbing Helmet', 'r'], ['Scrum Cap', 'r'], ['Fencing Mask', 'r'], ['Equestrian Helmet', 'd'],
        ['Pith Helmet', 'k', 'Lightweight cork sun helmet still worn by ceremonial guards and postal carriers in sunny regions.']
      ]
    },
    {
      text: 'Name a popular breakfast pastry',
      a: [
        ['Croissant', 'p'], ['Donut', 'p'], ['Cinnamon Roll', 'p'], ['Muffin', 'p'], ['Danish', 't'], ['Bagel', 't'],
        ['Scone', 's'], ['Pop-Tart', 's'], ['Pain au Chocolat', 's'], ['Bear Claw', 's'], ['Turnovers', 'r'],
        ['Brioche', 'r'], ['Strudel', 'r'], ['Kouign-Amann', 'd'], ['Beignet', 'd'],
        ['Pastel de Nata', 'k', 'Blistered Portuguese custard tart baked in super-hot ovens until caramelized patches crown the top.']
      ]
    },
    {
      text: 'Name a creature with wings that is NOT a bird',
      a: [
        ['Bat', 'p'], ['Butterfly', 'p'], ['Bee', 'p'], ['Dragon', 'p'], ['Mosquito', 't'], ['Fly', 't'],
        ['Dragonfly', 's'], ['Moth', 's'], ['Wasp', 's'], ['Ladybug', 's'], ['Pterodactyl', 's'], ['Angel', 's'],
        ['Fairy', 'r'], ['Pegasus', 'r'], ['Cicada', 'r'], ['Flying Fish', 'r'], ['Griffin', 'd'],
        ['Atlas Moth', 'k', 'With wings spanning nearly a foot wide, its wingtips mimic cobra heads to startle hungry predators.']
      ]
    },
    {
      text: 'Name a famous festival or carnival around the world',
      a: [
        ['Coachella', 'p'], ['Mardi Gras', 'p'], ['Oktoberfest', 'p'], ['Rio Carnival', 'p'], ['Burning Man', 't'],
        ['Tomorrowland', 't'], ['Diwali', 's'], ['Glastonbury', 's'], ['Comic-Con', 's'], ['Lollapalooza', 's'],
        ['Running of the Bulls', 'r'], ['La Tomatina', 'r'], ['Sundance', 'r'], ['Venice Carnival', 'r'], ['Songkran', 'd'],
        ['Up Helly Aa', 'k', 'Scotland’s Shetland Islands winter fire festival culminating in hundreds of torchbearers burning a full-scale Viking galley.']
      ]
    },
    {
      text: 'Name a part of a car exterior',
      a: [
        ['Wheel', 'p'], ['Tire', 'p'], ['Door', 'p'], ['Headlight', 'p'], ['Windshield', 'p'], ['Bumper', 't'],
        ['Hood', 't'], ['Trunk', 's'], ['Mirror', 's'], ['Side Mirror', 's'], ['Taillight', 's'], ['Roof', 's'],
        ['Spoiler', 's'], ['Grille', 'r'], ['Fender', 'r'], ['Exhaust Pipe', 'r'], ['Sunroof', 'r'], ['Wiper', 'd'],
        ['Quarter Panel', 'k', 'The contoured sheet-metal body section stretching between the rear passenger door and the trunk.']
      ]
    }
  ]),

  makeGame('unlimited-17', 'unlimited', 17, 'Unlimited #17', [
    {
      text: 'Name a famous bridge in Europe or Asia',
      a: [
        ['London Bridge', 'p'], ['Tower Bridge', 'p'], ['Ponte Vecchio', 't'], ['Rialto Bridge', 't'],
        ['Charles Bridge', 's'], ['Millau Viaduct', 's'], ['Golden Bridge', 's'], ['Bosphorus Bridge', 'r'],
        ['Chapel Bridge', 'r'], ['Akashi Kaikyo', 'r'], ['Kintai Bridge', 'd'], ['Forth Bridge', 'd'],
        ['Pont du Gard', 'k', 'Three-tiered Roman limestone aqueduct still standing tall above southern France two thousand years later.']
      ]
    },
    {
      text: 'Name a famous scientist from before 1900',
      a: [
        ['Isaac Newton', 'p'], ['Galileo', 'p'], ['Charles Darwin', 'p'], ['Michael Faraday', 't'], ['Louis Pasteur', 't'],
        ['Gregor Mendel', 's'], ['Johannes Kepler', 's'], ['Nicolaus Copernicus', 's'], ['Dmitri Mendeleev', 's'], ['James Clerk Maxwell', 's'],
        ['Robert Hooke', 'r'], ['Antoine Lavoisier', 'r'], ['Ada Lovelace', 'r'], ['Blaise Pascal', 'r'], ['Carl Gauss', 'd'],
        ['Emilie du Chatelet', 'k', '18th-century French physicist whose translation and commentary on Newton’s Principia remains standard in French today.']
      ]
    },
    {
      text: 'Name a spicy food or pepper',
      a: [
        ['Jalapeno', 'p'], ['Habanero', 'p'], ['Ghost Pepper', 'p'], ['Carolina Reaper', 't'], ['Cayenne', 't'],
        ['Serrano', 's'], ['Poblano', 's'], ['Curry', 's'], ['Buffalo Wings', 's'], ['Kimchi', 's'], ['Wasabi', 's'],
        ['Thai Chili', 'r'], ['Scotch Bonnet', 'r'], ['Chipotle', 'r'], ['Pepper X', 'r'], ['Gochujang', 'd'],
        ['Piri Piri', 'k', 'Fiery small African bird’s-eye chili popularized worldwide through Portuguese flame-grilled chicken.']
      ]
    },
    {
      text: 'Name a well-known video game indie hit',
      a: [
        ['Minecraft', 'p'], ['Undertale', 'p'], ['Hollow Knight', 'p'], ['Stardew Valley', 'p'], ['Among Us', 't'],
        ['Hades', 't'], ['Celeste', 's'], ['Terraria', 's'], ['Cuphead', 's'], ['Balatro', 's'], ['Subnautica', 's'],
        ['Dead Cells', 'r'], ['Shovel Knight', 'r'], ['Outer Wilds', 'r'], ['Omori', 'r'], ['Slay the Spire', 'd'],
        ['Tunic', 'd'],
        ['Baba Is You', 'k', 'Mind-bending puzzle box where pushing physical word blocks rewrites the rules of the universe on the fly.']
      ]
    },
    {
      text: 'Name a country whose capital city starts with B',
      a: [
        ['China', 'p'], ['Germany', 'p'], ['Thailand', 'p'], ['Belgium', 't'], ['Colombia', 't'],
        ['Hungary', 's'], ['Romania', 's'], ['Argentina', 's'], ['Switzerland', 's'], ['Slovakia', 's'], ['Serbia', 's'],
        ['Lebanon', 'r'], ['Azerbaijan', 'r'], ['Mali', 'r'], ['Belarus', 'r'], ['Belize', 'd'], ['Brunei', 'd'],
        ['Gambia', 'k', 'Wait—Banjul sits at the mouth of the Gambia River right on West Africa’s Atlantic tip!']
      ]
    },
    {
      text: 'Name a type of pasta that is filled or stuffed',
      a: [
        ['Ravioli', 'p'], ['Tortellini', 'p'], ['Manicotti', 't'], ['Cannelloni', 't'], ['Tortelloni', 's'],
        ['Agnolotti', 'r'], ['Mezzelune', 'r'], ['Conchiglioni', 'r'], ['Cappelletti', 'd'],
        ['Culurgiones', 'k', 'Sardinian wheat-ear-braided dumplings stuffed with potato, aged pecorino, and fresh garden mint.']
      ]
    },
    {
      text: 'Name something you find in a backpack on a hiking trip',
      a: [
        ['Water Bottle', 'p'], ['Water', 'p'], ['Map', 'p'], ['Compass', 'p'], ['Flashlight', 't'], ['First Aid Kit', 't'],
        ['Snacks', 's'], ['Trail Mix', 's'], ['Sunscreen', 's'], ['Bug Spray', 's'], ['Pocket Knife', 's'], ['Rain Jacket', 's'],
        ['Headlamp', 'r'], ['Whistle', 'r'], ['Matches', 'r'], ['Trekking Poles', 'd'], ['Bear Spray', 'd'],
        ['Mole Skin', 'k', 'Adhesive felt pad that saves hikers from painful heel blisters miles before getting back to the trailhead.']
      ]
    }
  ]),

  makeGame('unlimited-18', 'unlimited', 18, 'Unlimited #18', [
    {
      text: 'Name a famous mythical god or goddess from Norse mythology',
      a: [
        ['Thor', 'p'], ['Odin', 'p'], ['Loki', 'p'], ['Freya', 't'], ['Heimdall', 't'],
        ['Baldur', 's'], ['Tyr', 's'], ['Frigg', 's'], ['Hel', 's'], ['Freyr', 'r'], ['Sif', 'r'],
        ['Skadi', 'r'], ['Idunn', 'd'], ['Njord', 'd'],
        ['Bragi', 'k', 'Bearded Norse god of poetry and song whose name literally gives us the root of “bragging” over mead horns.']
      ]
    },
    {
      text: 'Name a type of nut or seed you can eat',
      a: [
        ['Peanut', 'p'], ['Almond', 'p'], ['Cashew', 'p'], ['Walnut', 'p'], ['Sunflower Seed', 'p'], ['Pistachio', 't'],
        ['Pecan', 't'], ['Pumpkin Seed', 's'], ['Chia Seed', 's'], ['Sesame Seed', 's'], ['Hazelnut', 's'], ['Macadamia', 's'],
        ['Pine Nut', 'r'], ['Brazil Nut', 'r'], ['Flaxseed', 'r'], ['Chestnut', 'r'], ['Hemp Seed', 'd'],
        ['Pepita', 'k', 'Hulled emerald-green pumpkin kernel toasted with lime and sea salt across Mexican kitchens.']
      ]
    },
    {
      text: 'Name a major city located on an island',
      a: [
        ['Tokyo', 'p'], ['New York City', 'p'], ['Manhattan', 'p'], ['London', 't'], ['Honolulu', 't'],
        ['Singapore', 's'], ['Havana', 's'], ['Venice', 's'], ['Montreal', 's'], ['Hong Kong', 's'], ['Manila', 's'],
        ['Jakarta', 'r'], ['Taipei', 'r'], ['Dublin', 'r'], ['Reykjavik', 'r'], ['San Juan', 'd'], ['Palermo', 'd'],
        ['Malabo', 'k', 'Island capital of Equatorial Guinea perched on volcanic Bioko Island even though most of the country sits on mainland Africa.']
      ]
    },
    {
      text: 'Name a famous album cover or album title',
      a: [
        ['Abbey Road', 'p'], ['Thriller', 'p'], ['Dark Side of the Moon', 'p'], ['Nevermind', 'p'], ['Sgt. Pepper', 't'],
        ['Back in Black', 't'], ['Rumours', 's'], ['Purple Rain', 's'], ['1989', 's'], ['Graduation', 's'],
        ['To Pimp a Butterfly', 'r'], ['Igor', 'r'], ['Kind of Blue', 'r'], ['Blonde', 'r'], ['OK Computer', 'd'],
        ['In the Court of the Crimson King', 'k', 'Wide-eyed painted face of 21st-century schizoid dread that defined progressive rock artwork in 1969.']
      ]
    },
    {
      text: 'Name a tool or item found on a Swiss Army knife',
      a: [
        ['Knife', 'p'], ['Blade', 'p'], ['Scissors', 'p'], ['Corkscrew', 'p'], ['Bottle Opener', 't'], ['Can Opener', 't'],
        ['Tweezers', 's'], ['Toothpick', 's'], ['Screwdriver', 's'], ['Saw', 's'], ['File', 's'], ['Nail File', 's'],
        ['Awl', 'r'], ['Magnifying Glass', 'r'], ['Hook', 'd'], ['Fish Scaler', 'd'],
        ['Parcel Hook', 'k', 'Fold-out metal hook built originally for carrying string-tied bakery boxes without slicing your fingers.']
      ]
    },
    {
      text: 'Name an animal that is faster than a human sprinter',
      a: [
        ['Cheetah', 'p'], ['Lion', 'p'], ['Horse', 'p'], ['Dog', 'p'], ['Greyhound', 't'], ['Ostrich', 't'],
        ['Tiger', 's'], ['Deer', 's'], ['Bear', 's'], ['Kangaroo', 's'], ['Gazelle', 's'], ['Wolf', 's'],
        ['Pronghorn', 'r'], ['Springbok', 'r'], ['Peregrine Falcon', 'r'], ['Sailfish', 'r'], ['Jackrabbit', 'd'],
        ['Perentie', 'k', 'Australia’s largest monitor lizard—capable of sprinting nearly 25 mph across outback sand on hind legs.']
      ]
    },
    {
      text: 'Name a famous museum or attraction in Washington, D.C. or London',
      a: [
        ['Smithsonian', 'p'], ['British Museum', 'p'], ['Natural History Museum', 'p'], ['Big Ben', 'p'], ['London Eye', 't'],
        ['Air and Space Museum', 't'], ['Tate Modern', 's'], ['Buckingham Palace', 's'], ['White House', 's'], ['National Gallery', 's'],
        ['Victoria and Albert Museum', 'r'], ['Science Museum', 'r'], ['Holocaust Memorial Museum', 'r'], ['Hirshhorn', 'd'],
        ['Spy Museum', 'k', 'Home to a lipstick pistol, hollowed coins, and the actual Enigma machine right off L’Enfant Plaza.']
      ]
    }
  ]),

  makeGame('unlimited-19', 'unlimited', 19, 'Unlimited #19', [
    {
      text: 'Name a famous river in Europe that passes through a capital city',
      a: [
        ['Thames', 'p'], ['Seine', 'p'], ['Danube', 'p'], ['Tiber', 't'], ['Spree', 's'],
        ['Vltava', 's'], ['Vistula', 's'], ['Liffey', 's'], ['Tagus', 'r'], ['Dnieper', 'r'], ['Manzanares', 'r'],
        ['Amstel', 'd'], ['Aare', 'd'],
        ['Akerselva', 'k', 'Oslo’s lively waterfall-lined industrial river weaving straight down from Maridalsvannet into the fjord.']
      ]
    },
    {
      text: 'Name a famous animated TV show for adults or teens',
      a: [
        ['The Simpsons', 'p'], ['Family Guy', 'p'], ['South Park', 'p'], ['Rick and Morty', 'p'], ['Futurama', 't'],
        ['Bob’s Burgers', 't'], ['BoJack Horseman', 's'], ['Attack on Titan', 's'], ['Arcane', 's'], ['King of the Hill', 's'],
        ['Archer', 's'], ['Invincible', 's'], ['American Dad!', 'r'], ['Castlevania', 'r'], ['Hazbin Hotel', 'r'],
        ['Venture Bros.', 'd'], ['Metalocalypse', 'd'],
        ['Home Movies', 'k', 'Squigglevision cult gem co-created by Brendon Small and Loren Bouchard before Bob’s Burgers was born.']
      ]
    },
    {
      text: 'Name a common spice rack staple besides salt and black pepper',
      a: [
        ['Cinnamon', 'p'], ['Garlic Powder', 'p'], ['Paprika', 'p'], ['Oregano', 'p'], ['Cumin', 't'],
        ['Onion Powder', 't'], ['Basil', 's'], ['Chili Powder', 's'], ['Nutmeg', 's'], ['Cayenne', 's'], ['Thyme', 's'],
        ['Turmeric', 's'], ['Rosemary', 's'], ['Ginger', 'r'], ['Cloves', 'r'], ['Cardamom', 'r'], ['Coriander', 'd'],
        ['Sumac', 'k', 'Deep crimson ground Middle Eastern berry bursting with bright, lemony tartness on roasted meats and salads.']
      ]
    },
    {
      text: 'Name a sport or game played on ice',
      a: [
        ['Ice Hockey', 'p'], ['Hockey', 'p'], ['Figure Skating', 'p'], ['Curling', 'p'], ['Speed Skating', 't'],
        ['Bobsled', 't'], ['Luge', 's'], ['Skeleton', 's'], ['Short Track', 's'], ['Ice Dancing', 's'],
        ['Bandy', 'r'], ['Ringette', 'r'], ['Broomball', 'r'], ['Ice Climbing', 'd'],
        ['Yukigassen', 'd'],
        ['Crashed Ice', 'k', 'Full-contact downhill ice-cross racing down steep urban frozen chutes packed with jumps and hairpin turns.']
      ]
    },
    {
      text: 'Name a type of cloud storage or operating system',
      a: [
        ['Windows', 'p'], ['macOS', 'p'], ['Linux', 'p'], ['iOS', 'p'], ['Android', 'p'], ['ChromeOS', 't'],
        ['Ubuntu', 't'], ['Google Drive', 's'], ['iCloud', 's'], ['Dropbox', 's'], ['OneDrive', 's'], ['Debian', 'r'],
        ['Fedora', 'r'], ['Arch Linux', 'r'], ['FreeBSD', 'd'],
        ['Haiku', 'k', 'Open-source spiritual successor to 1990s BeOS that boots to a crisp desktop in mere seconds.']
      ]
    },
    {
      text: 'Name an animal with spots',
      a: [
        ['Leopard', 'p'], ['Cheetah', 'p'], ['Dalmatian', 'p'], ['Giraffe', 'p'], ['Ladybug', 't'], ['Jaguar', 't'],
        ['Cow', 's'], ['Hyena', 's'], ['Spotted Hyena', 's'], ['Fawn', 's'], ['Ocelot', 's'], ['Snow Leopard', 's'],
        ['Whale Shark', 'r'], ['Brook Trout', 'r'], ['Serval', 'r'], ['Gila Monster', 'd'], ['Quoll', 'd'],
        ['Clouded Archerfish', 'k', 'Spotted mangrove sharpshooter that knocks flying insects off branches with precision water jets.']
      ]
    },
    {
      text: 'Name a famous bridge, gate, or tower in Asia',
      a: [
        ['Tokyo Tower', 'p'], ['Burj Khalifa', 'p'], ['Tokyo Skytree', 't'], ['Petronas Towers', 't'],
        ['Great Wall', 's'], ['Taipei 101', 's'], ['Shanghai Tower', 's'], ['N Seoul Tower', 's'],
        ['Torii Gate', 'r'], ['Golden Bridge', 'r'], ['Marina Bay Sands', 'r'], ['Canton Tower', 'd'],
        ['Lotte World Tower', 'k', 'Soaring 555 meters above Seoul with a glass-floored observation deck overlooking the Han River.']
      ]
    }
  ])
];
