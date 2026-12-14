import { CompactAnswerTuple, KrillionGameSet, KrillionModeId } from './krillionTypes';

function makeGame(
  id: string,
  mode: KrillionModeId,
  gameNumber: number,
  title: string,
  rounds: Array<{ text: string; note?: string; a: CompactAnswerTuple[] }>,
  date?: string
): KrillionGameSet {
  return {
    id,
    mode,
    gameNumber,
    title,
    date,
    rounds: rounds.map((r, i) => ({
      id: `${id}-r${i + 1}`,
      text: r.text,
      note: r.note,
      a: r.a
    }))
  };
}

export const REAL_ARCHIVE_GAMES_2: KrillionGameSet[] = [
  makeGame('archive-129', 'archive', 129, 'Dive #129', [
    {
      text: 'Name a type of hat or headwear',
      a: [
        ['Baseball Cap', 'p'], ['Beanie', 'p'], ['Cowboy Hat', 'p'], ['Fedora', 't'], ['Top Hat', 't'],
        ['Beret', 's'], ['Sombrero', 's'], ['Bucket Hat', 's'], ['Sun Hat', 's'], ['Visor', 's'], ['Turban', 's'],
        ['Bowler', 'r'], ['Fez', 'r'], ['Panama Hat', 'r'], ['Pork Pie Hat', 'd'], ['Ushanka', 'd'],
        ['Chullo', 'k', 'Andean knitted wool cap with long woven earflaps forged for icy mountain winds.']
      ]
    },
    {
      text: 'Name an animal with antlers or horns that lives in North America',
      a: [
        ['Deer', 'p'], ['Moose', 'p'], ['Elk', 'p'], ['Bison', 't'], ['Bighorn Sheep', 't'],
        ['Caribou', 's'], ['Reindeer', 's'], ['Mountain Goat', 's'], ['Pronghorn', 'r'], ['Muskox', 'd'],
        ['Dall Sheep', 'k', 'All-white wild sheep perched across dizzying subarctic Alaskan and Yukon ridges.']
      ]
    },
    {
      text: 'Name a famous landmark in Egypt',
      a: [
        ['Pyramids of Giza', 'p'], ['Great Sphinx', 'p'], ['Nile River', 't'], ['Valley of the Kings', 's'],
        ['Luxor Temple', 's'], ['Karnak', 's'], ['Abu Simbel', 'r'], ['Library of Alexandria', 'r'],
        ['Step Pyramid of Djoser', 'd'], ['Philae Temple', 'd'],
        ['White Desert', 'k', 'Surreal chalk-white limestone mushrooms sculpted by wind across Farafra’s Western Desert.']
      ]
    },
    {
      text: 'Name a spice or herb commonly used in Italian cooking',
      a: [
        ['Basil', 'p'], ['Oregano', 'p'], ['Garlic', 'p'], ['Rosemary', 't'], ['Thyme', 's'],
        ['Parsley', 's'], ['Sage', 's'], ['Red Pepper Flakes', 's'], ['Bay Leaf', 'r'], ['Fennel', 'r'],
        ['Marjoram', 'd'], ['Nutmeg', 'd'],
        ['Saffron', 'k', 'Golden heart of Milanese risotto—harvested by hand from purple crocus stigmas!']
      ]
    },
    {
      text: 'Name a classical planet in our Solar System that has NO moons',
      a: [
        ['Mercury', 'p'], ['Venus', 'p'],
        ['Planet Mercury', 't'], ['Morning Star', 's'],
        ['Evening Star', 'k', 'Only Mercury and Venus orbit the Sun completely moonless among all eight major planets!']
      ]
    },
    {
      text: 'Name a famous animated TV show from the 1990s',
      a: [
        ['The Simpsons', 'p'], ['SpongeBob SquarePants', 'p'], ['Rugrats', 'p'], ['Pokemon', 'p'], ['South Park', 't'],
        ['Hey Arnold!', 's'], ['Dexter’s Laboratory', 's'], ['Batman: The Animated Series', 's'], ['Powerpuff Girls', 's'],
        ['Animaniacs', 's'], ['Futurama', 's'], ['Johnny Bravo', 'r'], ['Gargoyles', 'r'], ['Daria', 'r'],
        ['Reboot', 'd'],
        ['Biker Mice from Mars', 'k', 'Three leather-jacketed Martian rodents battling Chicago polluters on roaring choppers in 1993.']
      ]
    },
    {
      text: 'Name a popular flavor of yogurt',
      a: [
        ['Strawberry', 'p'], ['Vanilla', 'p'], ['Blueberry', 'p'], ['Peach', 't'], ['Plain', 't'],
        ['Honey', 's'], ['Raspberry', 's'], ['Cherry', 's'], ['Mango', 's'], ['Lemon', 's'], ['Blackberry', 'r'],
        ['Key Lime', 'r'], ['Coconut', 'r'], ['Fig', 'd'],
        ['Rosewater Pistachio', 'k', 'Silky Mediterranean strained labneh drizzled with fragrant blossoms and crushed green nuts.']
      ]
    }
  ], '2026-11-22'),

  makeGame('archive-128', 'archive', 128, 'Dive #128', [
    {
      text: 'Name a famous bridge in New York City',
      a: [
        ['Brooklyn Bridge', 'p'], ['Manhattan Bridge', 't'], ['George Washington Bridge', 't'], ['Queensboro Bridge', 's'],
        ['Williamsburg Bridge', 's'], ['Verrazzano-Narrows Bridge', 's'], ['Triborough Bridge', 'r'], ['RFK Bridge', 'r'],
        ['Tappan Zee', 'd'],
        ['Hell Gate Bridge', 'k', 'Crimson steel rail arch soaring over the East River—which inspired Sydney Harbour Bridge’s design!']
      ]
    },
    {
      text: 'Name a musical instrument that you blow air into (woodwind or brass)',
      a: [
        ['Trumpet', 'p'], ['Flute', 'p'], ['Saxophone', 'p'], ['Clarinet', 'p'], ['Trombone', 't'],
        ['Tuba', 't'], ['French Horn', 's'], ['Oboe', 's'], ['Bassoon', 's'], ['Recorder', 's'], ['Harmonica', 's'],
        ['Piccolo', 'r'], ['Bagpipes', 'r'], ['Didgeridoo', 'r'], ['Euphonium', 'd'],
        ['Ocarina', 'k', 'Ancient clay vessel flute immortalized around the world by The Legend of Zelda.']
      ]
    },
    {
      text: 'Name a famous pirate (real or fictional)',
      a: [
        ['Jack Sparrow', 'p'], ['Blackbeard', 'p'], ['Captain Hook', 'p'], ['Luffy', 't'], ['Long John Silver', 's'],
        ['Captain Morgan', 's'], ['Anne Bonny', 's'], ['Davy Jones', 's'], ['Barbarossa', 'r'], ['Calico Jack', 'r'],
        ['Mary Read', 'r'], ['Henry Every', 'd'],
        ['Ching Shih', 'k', '19th-century Cantonese pirate queen who commanded over 1,800 junks and tens of thousands of sailors.']
      ]
    },
    {
      text: 'Name a type of tree commonly found in a forest',
      a: [
        ['Oak', 'p'], ['Pine', 'p'], ['Maple', 'p'], ['Birch', 't'], ['Redwood', 't'],
        ['Willow', 's'], ['Cedar', 's'], ['Spruce', 's'], ['Fir', 's'], ['Ash', 's'], ['Aspen', 'r'],
        ['Sequoia', 'r'], ['Sycamore', 'r'], ['Beech', 'd'], ['Cypress', 'd'],
        ['Bristlecone Pine', 'k', 'Gnarled high-altitude survivors in California’s White Mountains living past 4,800 years old.']
      ]
    },
    {
      text: 'Name a country that has hosted the FIFA Men’s World Cup',
      a: [
        ['Brazil', 'p'], ['Germany', 'p'], ['France', 'p'], ['USA', 'p'], ['United States', 'p'], ['Qatar', 't'],
        ['Russia', 't'], ['South Africa', 's'], ['Japan', 's'], ['South Korea', 's'], ['Mexico', 's'], ['Italy', 's'],
        ['England', 's'], ['Spain', 's'], ['Argentina', 'r'], ['Uruguay', 'r'], ['Chile', 'd'],
        ['Switzerland', 'k', 'Hosted the wild 1954 tournament—still holding the highest goals-per-game average in World Cup history.']
      ]
    },
    {
      text: 'Name something you find on a kitchen counter',
      a: [
        ['Toaster', 'p'], ['Coffee Maker', 'p'], ['Blender', 'p'], ['Microwave', 't'], ['Knife Block', 't'],
        ['Cutting Board', 's'], ['Paper Towels', 's'], ['Air Fryer', 's'], ['Kettle', 's'], ['Salt Shaker', 's'],
        ['Fruit Bowl', 's'], ['Stand Mixer', 'r'], ['Soap Dispenser', 'r'], ['Butter Dish', 'd'],
        ['Mortar and Pestle', 'k', 'Heavy volcanic basalt bowl for crushing whole spices, garlic, and fresh guacamole by hand.']
      ]
    },
    {
      text: 'Name a famous gemstone that is NOT diamond, ruby, emerald, or sapphire',
      a: [
        ['Amethyst', 'p'], ['Opal', 'p'], ['Pearl', 'p'], ['Topaz', 't'], ['Garnet', 't'],
        ['Turquoise', 's'], ['Jade', 's'], ['Onyx', 's'], ['Aquamarine', 's'], ['Quartz', 's'], ['Peridot', 'r'],
        ['Citrine', 'r'], ['Tanzanite', 'r'], ['Alexandrite', 'd'], ['Lapis Lazuli', 'd'],
        ['Painite', 'k', 'Borate mineral so astonishingly scarce that for decades only two tiny crystals were known on Earth.']
      ]
    }
  ], '2026-11-21'),

  makeGame('archive-127', 'archive', 127, 'Dive #127', [
    {
      text: 'Name a country located on the Iberian Peninsula or British Isles',
      a: [
        ['Spain', 'p'], ['Portugal', 'p'], ['United Kingdom', 'p'], ['Ireland', 'p'], ['England', 't'],
        ['Scotland', 't'], ['Wales', 's'], ['Andorra', 's'], ['Gibraltar', 'r'],
        ['Isle of Man', 'k', 'Self-governing Irish Sea island famous for tailless cats and its thrilling TT motorcycle race.']
      ]
    },
    {
      text: 'Name a type of breakfast food made with eggs',
      a: [
        ['Omelette', 'p'], ['Scrambled Eggs', 'p'], ['Fried Egg', 'p'], ['Eggs Benedict', 't'], ['Poached Egg', 't'],
        ['Frittata', 's'], ['Quiche', 's'], ['Breakfast Burrito', 's'], ['Hard-Boiled Egg', 's'], ['French Toast', 's'],
        ['Shakshuka', 'r'], ['Huevos Rancheros', 'r'], ['Deviled Eggs', 'd'],
        ['Tamagoyaki', 'k', 'Delicate sweet-savory Japanese rolled omelette folded layer by paper-thin layer in a square pan.']
      ]
    },
    {
      text: 'Name a famous dinosaur or prehistoric reptile',
      a: [
        ['T-Rex', 'p'], ['Triceratops', 'p'], ['Velociraptor', 'p'], ['Stegosaurus', 't'], ['Brachiosaurus', 't'],
        ['Pterodactyl', 's'], ['Pteranodon', 's'], ['Ankylosaurus', 's'], ['Spinosaurus', 's'], ['Diplodocus', 'r'],
        ['Plesiosaur', 'r'], ['Mosasaurus', 'r'], ['Allosaurus', 'd'], ['Parasaurolophus', 'd'],
        ['Therizinosaurus', 'k', 'Bizarre feathered giant sporting scythe-like yard-long claws while munching leafy plants.']
      ]
    },
    {
      text: 'Name a famous museum in Europe',
      a: [
        ['Louvre', 'p'], ['British Museum', 'p'], ['Vatican Museums', 't'], ['Prado', 't'], ['Orsay', 's'],
        ['Uffizi', 's'], ['Tate Modern', 's'], ['Anne Frank House', 's'], ['Rijksmuseum', 's'], ['National Gallery', 's'],
        ['Acropolis Museum', 'r'], ['Hermitage', 'r'], ['Pergamon Museum', 'd'], ['Guggenheim Bilbao', 'd'],
        ['Vasa Museum', 'k', 'Stockholm hall cradling an intact 17th-century royal warship raised from the harbor mud after 333 years.']
      ]
    },
    {
      text: 'Name a common piece of playground equipment',
      a: [
        ['Slide', 'p'], ['Swing', 'p'], ['Monkey Bars', 'p'], ['Seesaw', 't'], ['Sandbox', 't'],
        ['Merry-Go-Round', 's'], ['Climbing Wall', 's'], ['Jungle Gym', 's'], ['Balance Beam', 'r'], ['Zip Line', 'r'],
        ['Tetherball Pole', 'd'],
        ['Spring Rider', 'k', 'Wobbly molded fiberglass duck or rocket mounted atop a giant steel coil spring.']
      ]
    },
    {
      text: 'Name a famous river in North America',
      a: [
        ['Mississippi', 'p'], ['Colorado', 'p'], ['Rio Grande', 'p'], ['Missouri', 't'], ['Columbia', 't'],
        ['Hudson', 's'], ['Ohio', 's'], ['Potomac', 's'], ['St. Lawrence', 's'], ['Yukon', 'r'], ['Snake River', 'r'],
        ['Mackenzie', 'd'], ['Tennessee', 'd'],
        ['Susquehanna', 'k', 'Ancient 444-mile East Coast river predating the Atlantic Ocean and Appalachian uplift itself.']
      ]
    },
    {
      text: 'Name a famous board game invented before 1950',
      a: [
        ['Chess', 'p'], ['Monopoly', 'p'], ['Checkers', 'p'], ['Scrabble', 't'], ['Clue', 't'],
        ['Backgammon', 's'], ['Go', 's'], ['Sorry!', 's'], ['Candyland', 's'], ['Chinese Checkers', 's'], ['Parcheesi', 'r'],
        ['Mancala', 'r'], ['Snakes and Ladders', 'd'],
        ['Hnefatafl', 'k', 'Asymmetric Viking king’s-escape board game buried alongside warriors in Norse ship graves.']
      ]
    }
  ], '2026-11-20'),

  makeGame('archive-126', 'archive', 126, 'Dive #126', [
    {
      text: 'Name an animal that lives in the desert',
      a: [
        ['Camel', 'p'], ['Scorpion', 'p'], ['Rattlesnake', 'p'], ['Coyote', 't'], ['Meerkat', 't'],
        ['Lizard', 's'], ['Fennec Fox', 's'], ['Roadrunner', 's'], ['Jackrabbit', 's'], ['Tarantula', 's'], ['Vulture', 's'],
        ['Gila Monster', 'r'], ['Kangaroo Rat', 'r'], ['Sidewinder', 'r'], ['Oryx', 'd'], ['Addax', 'd'],
        ['Thorny Devil', 'k', 'Spiky Australian lizard that wicks morning dew straight up tiny grooves on its skin to its mouth.']
      ]
    },
    {
      text: 'Name a US state famous for dairy, cheese, or farming',
      a: [
        ['Wisconsin', 'p'], ['California', 'p'], ['Iowa', 'p'], ['Nebraska', 't'], ['Kansas', 't'],
        ['Idaho', 's'], ['Vermont', 's'], ['Texas', 's'], ['Minnesota', 's'], ['New York', 's'], ['Oregon', 'r'],
        ['North Dakota', 'r'], ['Indiana', 'd'],
        ['Tillamook', 'k', 'Oregon’s misty coastal dairy county—wait, the state is Oregon, home to century-old coastal creameries!']
      ]
    },
    {
      text: 'Name a type of martial art or combat style',
      a: [
        ['Karate', 'p'], ['Judo', 'p'], ['Taekwondo', 'p'], ['Boxing', 'p'], ['Kung Fu', 't'],
        ['Jiu-Jitsu', 't'], ['Muay Thai', 's'], ['Wrestling', 's'], ['Kickboxing', 's'], ['Krav Maga', 's'],
        ['Aikido', 'r'], ['Capoeira', 'r'], ['Sambo', 'r'], ['Sumo', 'd'], ['Savate', 'd'],
        ['Kalaripayattu', 'k', 'Southern India’s ancient sweeping battlefield art tracing roots over three thousand years back.']
      ]
    },
    {
      text: 'Name a famous superhero sidekick',
      a: [
        ['Robin', 'p'], ['Bucky Barnes', 'p'], ['Kid Flash', 't'], ['Batgirl', 't'], ['Nightwing', 's'],
        ['War Machine', 's'], ['Falcon', 's'], ['Supergirl', 's'], ['Miles Morales', 's'], ['Aqualad', 'r'],
        ['Speedy', 'r'], ['Wong', 'r'], ['Hit-Girl', 'd'], ['Jubilee', 'd'],
        ['Krypto', 'k', 'White-caped Kryptonian hound soaring faithfully beside Superman since Adventure Comics #210 in 1955.']
      ]
    },
    {
      text: 'Name a type of berry or fruit that grows on a bush or vine',
      a: [
        ['Strawberry', 'p'], ['Blueberry', 'p'], ['Raspberry', 'p'], ['Grape', 'p'], ['Blackberry', 't'],
        ['Cranberry', 't'], ['Kiwi', 's'], ['Passion Fruit', 's'], ['Watermelon', 's'], ['Gooseberry', 'r'],
        ['Currant', 'r'], ['Elderberry', 'r'], ['Boysenberry', 'd'], ['Huckleberry', 'd'],
        ['Cloudberry', 'k', 'Amber-gold Arctic bog berry prized across Scandinavia for jams and tangy liqueurs.']
      ]
    },
    {
      text: 'Name a famous clock or bell around the world',
      a: [
        ['Big Ben', 'p'], ['Liberty Bell', 'p'], ['Elizabeth Tower', 't'], ['Glockenspiel', 's'], ['Doomsday Clock', 's'],
        ['Astronomical Clock', 'r'], ['Prague Astronomical Clock', 'r'], ['Tsar Bell', 'd'], ['Big Bell of Peace', 'd'],
        ['Zytglogge', 'k', 'Bern’s 800-year-old medieval astronomical clock tower chiming mechanical bears and crowing roosters.']
      ]
    },
    {
      text: 'Name something you commonly wear on your hands or wrists',
      a: [
        ['Watch', 'p'], ['Gloves', 'p'], ['Ring', 'p'], ['Bracelet', 't'], ['Mittens', 't'],
        ['Fitness Tracker', 's'], ['Smartwatch', 's'], ['Scrunchie', 's'], ['Oven Mitts', 's'], ['Boxing Gloves', 'r'],
        ['Cufflinks', 'r'], ['Wristband', 'd'],
        ['Bracer', 'k', 'Sturdy leather forearm guard protecting archers from the sharp snap of a released bowstring.']
      ]
    }
  ], '2026-11-19'),

  makeGame('archive-125', 'archive', 125, 'Dive #125', [
    {
      text: 'Name a famous ocean current, sea, or strait',
      a: [
        ['Mediterranean Sea', 'p'], ['Red Sea', 'p'], ['Gulf Stream', 'p'], ['Bering Strait', 't'], ['English Channel', 't'],
        ['Black Sea', 's'], ['Dead Sea', 's'], ['Caribbean Sea', 's'], ['Strait of Gibraltar', 's'], ['Caspian Sea', 'r'],
        ['Strait of Malacca', 'r'], ['Sargasso Sea', 'd'], ['Drake Passage', 'd'],
        ['Humboldt Current', 'k', 'Frigid deep-water stream up the coast of Peru fueling the richest anchovy fisheries on Earth.']
      ]
    },
    {
      text: 'Name a famous video game character who is NOT human',
      a: [
        ['Sonic', 'p'], ['Pikachu', 'p'], ['Donkey Kong', 'p'], ['Kirby', 'p'], ['Pac-Man', 't'],
        ['Yoshi', 't'], ['Crash Bandicoot', 's'], ['Spyro', 's'], ['Fox McCloud', 's'], ['Bowser', 's'],
        ['Shadow the Hedgehog', 's'], ['Knuckles', 's'], ['Garrus Vakarian', 'r'], ['Sly Cooper', 'r'], ['Claptrap', 'd'],
        ['Amaterasu', 'k', 'Celestial white wolf sweeping inked brush strokes across a watercolor Japan in Capcom’s Okami.']
      ]
    },
    {
      text: 'Name a type of dance',
      a: [
        ['Ballet', 'p'], ['Salsa', 'p'], ['Hip Hop', 'p'], ['Tango', 't'], ['Waltz', 't'],
        ['Breakdance', 's'], ['Tap', 's'], ['Flamenco', 's'], ['Swing', 's'], ['Jazz', 's'], ['Cha-Cha', 'r'],
        ['Foxtrot', 'r'], ['Polka', 'r'], ['Bhangra', 'd'], ['Kathak', 'd'],
        ['Capoeira', 'k', 'Afro-Brazilian kinetic fusion hiding acrobatic kicks and sweeps inside rhythmic music and dance.']
      ]
    },
    {
      text: 'Name a famous historical wall or border barrier',
      a: [
        ['Great Wall of China', 'p'], ['Berlin Wall', 'p'], ['Hadrian’s Wall', 't'], ['Western Wall', 't'],
        ['Antonine Wall', 'r'], ['Walls of Constantinople', 'r'], ['Offa’s Dyke', 'd'], ['Wall of Babylon', 'd'],
        ['Great Zimbabwe', 'k', 'Dry-stone granite enclosure towering 11 meters high without a single drop of mortar.']
      ]
    },
    {
      text: 'Name a kind of shellfish or crustacean people eat',
      a: [
        ['Shrimp', 'p'], ['Lobster', 'p'], ['Crab', 'p'], ['Oyster', 't'], ['Clam', 't'],
        ['Scallop', 's'], ['Mussel', 's'], ['Crawfish', 's'], ['Prawn', 's'], ['King Crab', 's'], ['Langoustine', 'r'],
        ['Abalone', 'r'], ['Conch', 'd'], ['Periwinkle', 'd'],
        ['Gooseneck Barnacle', 'k', 'Percebes—prized Galician tide-pool delicacy harvested off pounding Atlantic cliff faces.']
      ]
    },
    {
      text: 'Name a famous planetarium, observatory, or space telescope',
      a: [
        ['Hubble', 'p'], ['James Webb', 'p'], ['Griffith Observatory', 't'], ['Hayden Planetarium', 's'],
        ['Palomar Observatory', 'r'], ['Kepler', 'r'], ['Chandra', 'r'], ['Arecibo', 'r'], ['VLT', 'd'],
        ['Mauna Kea', 'd'],
        ['Jantar Mantar', 'k', '18th-century Jaipur stone courtyard housing the world’s largest masonry sundial, accurate to two seconds.']
      ]
    },
    {
      text: 'Name something commonly powered by a AA or AAA battery',
      a: [
        ['TV Remote', 'p'], ['Flashlight', 'p'], ['Xbox Controller', 'p'], ['Clock', 't'], ['Wireless Mouse', 't'],
        ['Game Boy', 's'], ['Toy Car', 's'], ['Calculator', 's'], ['Smoke Detector', 's'], ['Wiimote', 's'],
        ['Laser Pointer', 'r'], ['Metronome', 'd'],
        ['Furby', 'k', 'Four AA batteries kept 1998’s wide-eyed plush chatterbox waking up in dark closets at 3 a.m.']
      ]
    }
  ], '2026-11-18'),

  makeGame('archive-124', 'archive', 124, 'Dive #124', [
    {
      text: 'Name a famous cartoon duo (two characters)',
      a: [
        ['Tom and Jerry', 'p'], ['SpongeBob and Patrick', 'p'], ['Phineas and Ferb', 't'], ['Rick and Morty', 't'],
        ['Scooby and Shaggy', 's'], ['Finn and Jake', 's'], ['Mordecai and Rigby', 's'], ['Bugs Bunny and Daffy Duck', 's'],
        ['Pinky and the Brain', 'r'], ['Ren and Stimpy', 'r'], ['Wallace and Gromit', 'r'], ['Gumball and Darwin', 's'],
        ['Rocky and Bullwinkle', 'd'],
        ['Sam & Max', 'k', 'Freelance canine-and-hyperkinetic-lagomorph detective squad tearing through surreal comic mysteries.']
      ]
    },
    {
      text: 'Name a country located along the Andes Mountains',
      a: [
        ['Peru', 'p'], ['Chile', 'p'], ['Argentina', 'p'], ['Colombia', 't'], ['Ecuador', 't'],
        ['Bolivia', 's'], ['Venezuela', 'r'],
        ['Plurinational State of Bolivia', 'k', 'Seven South American nations share the Andes—stretching nearly 7,000 kilometers from Caribbean sea to Cape Horn!']
      ]
    },
    {
      text: 'Name a famous musical instrument made of wood',
      a: [
        ['Guitar', 'p'], ['Violin', 'p'], ['Piano', 'p'], ['Cello', 't'], ['Clarinet', 't'],
        ['Flute', 's'], ['Ukulele', 's'], ['Oboe', 's'], ['Bassoon', 's'], ['Banjo', 's'], ['Xylophone', 'r'],
        ['Marimba', 'r'], ['Mandolin', 'r'], ['Double Bass', 'r'], ['Lute', 'd'],
        ['Balalaika', 'k', 'Triangular Russian three-string folk lute carved with a crisp spruce soundboard.']
      ]
    },
    {
      text: 'Name a famous desert mammal',
      a: [
        ['Camel', 'p'], ['Fennec Fox', 't'], ['Meerkat', 't'], ['Coyote', 's'], ['Dromedary', 's'],
        ['Jackrabbit', 's'], ['Kangaroo Rat', 'r'], ['Jerboa', 'r'], ['Oryx', 'r'], ['Caracal', 'd'], ['Sand Cat', 'd'],
        ['Bilby', 'k', 'Silky-eared Australian nocturnal marsupial bounding across arid red outback dunes.']
      ]
    },
    {
      text: 'Name a common sandwich condiment or spread',
      a: [
        ['Mayonnaise', 'p'], ['Mustard', 'p'], ['Ketchup', 'p'], ['Butter', 't'], ['Peanut Butter', 't'],
        ['Jelly', 's'], ['Hummus', 's'], ['Pesto', 's'], ['Ranch', 's'], ['Cream Cheese', 's'], ['Aioli', 'r'],
        ['Tahini', 'r'], ['Horseradish', 'r'], ['Guacamole', 's'], ['Tapenade', 'd'],
        ['Marmite', 'k', 'Savory dark yeast extract spread razor-thin across buttered British morning toast.']
      ]
    },
    {
      text: 'Name a famous volcano in Europe or Asia',
      a: [
        ['Mount Fuji', 'p'], ['Mount Vesuvius', 'p'], ['Mount Etna', 't'], ['Krakatoa', 't'], ['Stromboli', 's'],
        ['Santorini', 's'], ['Mount Tambora', 'r'], ['Sakurajima', 'r'], ['Mount Pinatubo', 'r'], ['Eyjafjallajökull', 's'],
        ['Mount Merapi', 'd'], ['Mount Unzen', 'd'],
        ['Mount Bromo', 'k', 'Smoking cinder cone rising inside East Java’s vast sandy Tengger caldera across Indonesia.']
      ]
    },
    {
      text: 'Name a type of winter clothing or cold-weather gear',
      a: [
        ['Coat', 'p'], ['Jacket', 'p'], ['Scarf', 'p'], ['Gloves', 'p'], ['Beanie', 't'], ['Sweater', 't'],
        ['Parka', 's'], ['Mittens', 's'], ['Snow Boots', 's'], ['Earmuffs', 's'], ['Thermal Socks', 's'],
        ['Balaclava', 'r'], ['Snowpants', 'r'], ['Fleece', 'r'], ['Gaiter', 'd'],
        ['Anorak', 'k', 'Windproof hooded pullover invented by Arctic Greenlandic Inuit hunters to seal out freezing sleet.']
      ]
    }
  ], '2026-11-17'),

  makeGame('archive-123', 'archive', 123, 'Dive #123', [
    {
      text: 'Name a famous castle or fortress in the United Kingdom or Ireland',
      a: [
        ['Windsor Castle', 'p'], ['Tower of London', 'p'], ['Edinburgh Castle', 'p'], ['Blarney Castle', 't'],
        ['Buckingham Palace', 'd'], ['Warwick Castle', 's'], ['Balmoral', 's'], ['Stirling Castle', 's'],
        ['Dover Castle', 'r'], ['Alnwick Castle', 'r'], ['Bamburgh Castle', 'd'], ['Conwy Castle', 'd'],
        ['Eilean Donan', 'k', 'Picture-postcard Highland stone keep sitting where three misty Scottish sea lochs meet.']
      ]
    },
    {
      text: 'Name an animal that is famous for migrating huge distances',
      a: [
        ['Monarch Butterfly', 'p'], ['Canada Goose', 'p'], ['Whale', 't'], ['Salmon', 't'], ['Humpback Whale', 's'],
        ['Arctic Tern', 's'], ['Caribou', 's'], ['Wildebeest', 's'], ['Sea Turtle', 's'], ['Sandhill Crane', 'r'],
        ['Bar-tailed Godwit', 'r'], ['Swallow', 'r'], ['Eel', 'd'],
        ['Wandering Albatross', 'k', 'Glides thousands of ocean miles around Antarctica barely flapping its three-meter wings once.']
      ]
    },
    {
      text: 'Name a popular flavor of milkshake or smoothie',
      a: [
        ['Chocolate', 'p'], ['Vanilla', 'p'], ['Strawberry', 'p'], ['Banana', 't'], ['Mango', 't'],
        ['Cookies and Cream', 's'], ['Oreo', 's'], ['Peanut Butter', 's'], ['Berry', 's'], ['Mint Chocolate Chip', 's'],
        ['Salted Caramel', 'r'], ['Acai', 'r'], ['Shamrock Shake', 'r'], ['Matcha', 'd'],
        ['Avocado Condensed Milk', 'k', 'Sinh tố bơ—velvety chilled Vietnamese blender shake bursting with rich emerald butteriness.']
      ]
    },
    {
      text: 'Name a famous river in Germany, France, or Italy',
      a: [
        ['Seine', 'p'], ['Rhine', 'p'], ['Danube', 't'], ['Tiber', 't'], ['Po', 's'],
        ['Loire', 's'], ['Elbe', 's'], ['Rhone', 's'], ['Arno', 'r'], ['Moselle', 'r'], ['Main', 'r'],
        ['Garonne', 'd'], ['Neckar', 'd'],
        ['Adige', 'k', 'Italy’s second-longest river, carving dramatic loops straight through medieval Verona’s stone bridges.']
      ]
    },
    {
      text: 'Name a famous invention from before 1800',
      a: [
        ['Wheel', 'p'], ['Printing Press', 'p'], ['Compass', 'p'], ['Telescope', 't'], ['Gunpowder', 't'],
        ['Paper', 's'], ['Steam Engine', 's'], ['Clock', 's'], ['Microscope', 's'], ['Eyeglasses', 's'],
        ['Lightning Rod', 'r'], ['Spinning Jenny', 'r'], ['Hot Air Balloon', 'd'], ['Thermometer', 'd'],
        ['Antikythera Mechanism', 'k', 'Ancient Greek bronze geared computer tracking eclipses and Olympic cycles over 2,000 years ago.']
      ]
    },
    {
      text: 'Name a musical genre born in the United States',
      a: [
        ['Jazz', 'p'], ['Blues', 'p'], ['Rock and Roll', 'p'], ['Hip Hop', 'p'], ['Country', 'p'],
        ['Bluegrass', 't'], ['Soul', 't'], ['Funk', 's'], ['Gospel', 's'], ['R&B', 's'], ['Disco', 's'],
        ['House', 's'], ['Techno', 's'], ['Grunge', 'r'], ['Ragtime', 'r'], ['Zydeco', 'd'],
        ['Go-Go', 'k', 'Washington, D.C.’s relentless percussion-driven street funk groove anchored by cowbells and congas.']
      ]
    },
    {
      text: 'Name something you find at a bowling alley',
      a: [
        ['Bowling Ball', 'p'], ['Bowling Pins', 'p'], ['Bowling Shoes', 'p'], ['Lane', 't'], ['Gutter', 't'],
        ['Arcade Games', 's'], ['Scoreboard', 's'], ['Ball Return', 's'], ['Snack Bar', 's'], ['Bumper', 's'],
        ['Chalk', 'r'], ['Pinsetter', 'r'], ['Foul Line', 'd'],
        ['Foul Light', 'k', 'That sharp buzzer and glowing red bar ready to wipe your strike the millisecond a toe crosses over.']
      ]
    }
  ], '2026-11-16'),

  makeGame('archive-122', 'archive', 122, 'Dive #122', [
    {
      text: 'Name a planet in Star Wars',
      a: [
        ['Tatooine', 'p'], ['Coruscant', 'p'], ['Hoth', 'p'], ['Naboo', 't'], ['Endor', 't'],
        ['Mustafar', 's'], ['Dagobah', 's'], ['Kamino', 's'], ['Alderaan', 's'], ['Jakku', 's'], ['Kashyyyk', 'r'],
        ['Bespin', 'r'], ['Geonosis', 'r'], ['Mandalore', 'r'], ['Scarif', 'd'], ['Lothal', 'd'],
        ['Umbara', 'k', 'Perpetually pitch-black shadow world bathed in eerie bioluminescent flora during the Clone Wars.']
      ]
    },
    {
      text: 'Name a famous dog or cat breed originally from Asia',
      a: [
        ['Shiba Inu', 'p'], ['Akita', 'p'], ['Siamese', 'p'], ['Pug', 't'], ['Shih Tzu', 't'],
        ['Chow Chow', 's'], ['Shar Pei', 's'], ['Persian', 's'], ['Pekingese', 's'], ['Lhasa Apso', 'r'],
        ['Japanese Chin', 'r'], ['Birman', 'r'], ['Jindo', 'd'], ['Tibetan Mastiff', 'd'],
        ['Kai Ken', 'k', 'Brindle “tiger dog” of Japan’s Yamanashi mountains prized for its uncanny climbing agility.']
      ]
    },
    {
      text: 'Name a popular flavor of jam or jelly',
      a: [
        ['Strawberry', 'p'], ['Grape', 'p'], ['Raspberry', 'p'], ['Apricot', 't'], ['Peach', 't'],
        ['Blackberry', 's'], ['Orange Marmalade', 's'], ['Blueberry', 's'], ['Cherry', 's'], ['Apple', 's'],
        ['Plum', 'r'], ['Fig', 'r'], ['Boysenberry', 'r'], ['Guava', 'd'], ['Lingonberry', 'd'],
        ['Quince', 'k', 'Fragrant golden-pink autumn orchard fruit turning translucent ruby paste beside sharp Spanish Manchego cheese.']
      ]
    },
    {
      text: 'Name a famous waterfall outside of North America',
      a: [
        ['Victoria Falls', 'p'], ['Angel Falls', 'p'], ['Iguazu Falls', 't'], ['Gullfoss', 's'], ['Skogafoss', 's'],
        ['Rhine Falls', 'r'], ['Kaieteur Falls', 'r'], ['Jog Falls', 'd'], ['Dettifoss', 'd'],
        ['Tugela Falls', 'k', 'Dramatic five-tier ribbon plunging nearly a kilometer down South Africa’s Drakensberg amphitheatre.']
      ]
    },
    {
      text: 'Name a shape in geometry that has more than 4 sides',
      a: [
        ['Pentagon', 'p'], ['Hexagon', 'p'], ['Octagon', 'p'], ['Heptagon', 't'], ['Decagon', 't'],
        ['Nonagon', 's'], ['Dodecagon', 's'], ['Star', 's'], ['Icosagon', 'r'], ['Hendecagon', 'd'],
        ['Chiliagon', 'k', 'A thousand-sided polygon practically indistinguishable from a smooth circle to the naked eye!']
      ]
    },
    {
      text: 'Name a country whose primary official language is German',
      a: [
        ['Germany', 'p'], ['Austria', 'p'], ['Switzerland', 't'], ['Liechtenstein', 's'], ['Luxembourg', 's'],
        ['Belgium', 'r'],
        ['Grand Duchy of Luxembourg', 'k', 'Wait—German, French, and Luxembourgish all hold official status across tiny Luxembourg!']
      ]
    },
    {
      text: 'Name a common item in a first-aid kit',
      a: [
        ['Band-Aid', 'p'], ['Bandage', 'p'], ['Gauze', 'p'], ['Antiseptic Wipes', 't'], ['Tweezers', 't'],
        ['Scissors', 's'], ['Ice Pack', 's'], ['Thermometer', 's'], ['Medical Tape', 's'], ['Hydrogen Peroxide', 's'],
        ['Ibuprofen', 's'], ['Gloves', 'r'], ['Tourniquet', 'r'], ['Saline', 'd'],
        ['Moleskin', 'k', 'Soft adhesive felt pad saving hikers’ heels the instant a hot spot threatens to blister.']
      ]
    }
  ], '2026-11-15')
];

export const REAL_UNLIMITED_GAMES_2: KrillionGameSet[] = [
  makeGame('unlimited-20', 'unlimited', 20, 'Unlimited #20', [
    {
      text: 'Name a famous fictional school or wizard/superhero academy',
      a: [
        ['Hogwarts', 'p'], ['Xavier’s School', 't'], ['U.A. High School', 't'], ['Monsters University', 's'],
        ['Camp Half-Blood', 's'], ['Beauxbatons', 's'], ['Durmstrang', 's'], ['Sky High', 'r'],
        ['Jedi Temple', 'r'], ['Nevermore Academy', 's'], ['Brakebills', 'd'],
        ['Unseen University', 'k', 'Terry Pratchett’s chaotic Discworld wizard college guarded by an orangutan librarian.']
      ]
    },
    {
      text: 'Name a type of nut used in baking',
      a: [
        ['Almond', 'p'], ['Walnut', 'p'], ['Pecan', 'p'], ['Peanut', 't'], ['Hazelnut', 't'],
        ['Pistachio', 's'], ['Cashew', 's'], ['Macadamia', 's'], ['Chestnut', 'r'], ['Pine Nut', 'r'],
        ['Brazil Nut', 'd'],
        ['Marcona Almond', 'k', 'Plump, sweet Spanish orchard almond toasted lightly in olive oil and flaky sea salt.']
      ]
    },
    {
      text: 'Name a famous bridge in Asia',
      a: [
        ['Golden Bridge', 'p'], ['Rainbow Bridge', 't'], ['Akashi Kaikyo Bridge', 's'], ['Hong Kong-Zhuhai-Macau Bridge', 's'],
        ['Danyang-Kunshan Grand Bridge', 'r'], ['Bosphorus Bridge', 'r'], ['Banpo Bridge', 'r'], ['Kintai Bridge', 'd'],
        ['Living Root Bridges', 'k', 'Centuries-old suspension walkways woven alive from rubber fig aerial roots in Meghalaya, India.']
      ]
    },
    {
      text: 'Name a famous animated dinosaur or dragon',
      a: [
        ['Toothless', 'p'], ['Yoshi', 'p'], ['Barney', 'p'], ['Rex', 'p'], ['Spyro', 't'],
        ['Charizard', 't'], ['Smaug', 's'], ['Mushu', 's'], ['Littlefoot', 's'], ['Arlo', 's'], ['Sisu', 's'],
        ['Haku', 'r'], ['Reptar', 'r'], ['Denver', 'd'],
        ['Falkor', 'k', 'Dog-faced pearlescent luckdragon soaring endlessly through The NeverEnding Story.']
      ]
    },
    {
      text: 'Name a country in Africa that is completely landlocked',
      a: [
        ['Ethiopia', 'p'], ['Uganda', 't'], ['Zimbabwe', 't'], ['Botswana', 's'], ['Rwanda', 's'],
        ['Zambia', 's'], ['Mali', 's'], ['Niger', 's'], ['Chad', 's'], ['Malawi', 'r'], ['Burundi', 'r'],
        ['Burkina Faso', 'r'], ['Lesotho', 'r'], ['Eswatini', 'd'], ['Central African Republic', 'd'],
        ['South Sudan', 'k', 'World’s newest UN member state—rich in Nile wetlands yet completely cut off from the sea.']
      ]
    },
    {
      text: 'Name something you find on a pirate ship',
      a: [
        ['Cannon', 'p'], ['Flag', 'p'], ['Jolly Roger', 'p'], ['Anchor', 'p'], ['Steering Wheel', 't'],
        ['Treasure Chest', 't'], ['Sail', 's'], ['Crow’s Nest', 's'], ['Plank', 's'], ['Compass', 's'],
        ['Parrot', 's'], ['Spyglass', 'r'], ['Hammock', 'r'], ['Capstan', 'd'],
        ['Astrolabe', 'k', 'Brass star-measuring disc sailors dangled in rolling swells to pinpoint latitude at night.']
      ]
    },
    {
      text: 'Name a popular flavor of cheesecake',
      a: [
        ['New York', 'p'], ['Strawberry', 'p'], ['Chocolate', 'p'], ['Oreo', 't'], ['Blueberry', 't'],
        ['Raspberry', 's'], ['Salted Caramel', 's'], ['Lemon', 's'], ['Pumpkin', 's'], ['Red Velvet', 's'],
        ['Basque', 'r'], ['Key Lime', 'r'], ['Turtle', 'r'], ['Matcha', 'd'],
        ['Ube', 'k', 'Vivid royal-purple Filipino yam swirling silky sweet vanilla richness across a buttery graham crust.']
      ]
    }
  ]),

  makeGame('unlimited-21', 'unlimited', 21, 'Unlimited #21', [
    {
      text: 'Name a famous planet or star in science fiction (NOT Earth or Mars)',
      a: [
        ['Tatooine', 'p'], ['Krypton', 'p'], ['Pandora', 'p'], ['Vulcan', 't'], ['Arrakis', 't'],
        ['Gallifrey', 's'], ['Coruscant', 's'], ['Asgard', 's'], ['Cybertron', 's'], ['Namek', 's'],
        ['Trantor', 'r'], ['Solaris', 'r'], ['Magrathea', 'd'], ['Reach', 'd'],
        ['Mesklin', 'k', 'Spinning pancake-shaped supergiant from Hal Clement’s Mission of Gravity pulling 700 Gs at its poles.']
      ]
    },
    {
      text: 'Name an animal that changes color or camouflages seamlessly',
      a: [
        ['Chameleon', 'p'], ['Octopus', 'p'], ['Cuttlefish', 't'], ['Squid', 't'], ['Flounder', 's'],
        ['Arctic Fox', 's'], ['Snowshoe Hare', 's'], ['Leaf Insect', 's'], ['Walking Stick', 's'], ['Tree Frog', 'r'],
        ['Anole', 'r'], ['Crab Spider', 'd'],
        ['Mimic Octopus', 'k', 'Indonesian shape-shifter impersonating sea snakes, lionfish, and flatfish all within one dive.']
      ]
    },
    {
      text: 'Name a famous dessert from France or Italy',
      a: [
        ['Tiramisu', 'p'], ['Macaron', 'p'], ['Creme Brulee', 'p'], ['Gelato', 'p'], ['Croissant', 't'],
        ['Cannoli', 't'], ['Eclair', 's'], ['Crepe', 's'], ['Panna Cotta', 's'], ['Profiterole', 's'],
        ['Mille-Feuille', 'r'], ['Zabaglione', 'r'], ['Clafoutis', 'd'], ['Sfogliatella', 'd'],
        ['Kouign-Amann', 'k', 'Breton laminated butter-and-sugar pastry baked until caramelized and impossibly crisp.']
      ]
    },
    {
      text: 'Name a country whose flag features green, white, and red (or green, white, orange)',
      a: [
        ['Italy', 'p'], ['Mexico', 'p'], ['Ireland', 'p'], ['India', 'p'], ['Hungary', 't'],
        ['Iran', 's'], ['Bulgaria', 's'], ['Ivory Coast', 's'], ['Algeria', 's'], ['Wales', 's'], ['Lebanon', 'r'],
        ['Belarus', 'r'], ['Madagascar', 'r'], ['Tajikistan', 'd'],
        ['Oman', 'k', 'Crisp white, red, and green bands anchored by a royal Khanjar dagger and crossed swords!']
      ]
    },
    {
      text: 'Name a type of bread or flatbread from Asia or the Middle East',
      a: [
        ['Naan', 'p'], ['Pita', 'p'], ['Roti', 't'], ['Lavash', 's'], ['Paratha', 's'],
        ['Chapati', 's'], ['Bao', 's'], ['Mantou', 'r'], ['Scallion Pancake', 'r'], ['Matzo', 'r'],
        ['Dosa', 'd'], ['Barbari', 'd'],
        ['Shokupan', 'k', 'Feather-soft Japanese milk bread baked into snow-white pillowy cubes using tangzhong flour paste.']
      ]
    },
    {
      text: 'Name a famous chess opening',
      a: [
        ['Sicilian Defense', 'p'], ['Queen’s Gambit', 'p'], ['King’s Indian', 't'], ['Ruy Lopez', 't'], ['Italian Game', 't'],
        ['French Defense', 's'], ['London System', 's'], ['Caro-Kann', 's'], ['Bongcloud', 's'], ['Scotch Game', 'r'],
        ['English Opening', 'r'], ['King’s Gambit', 'r'], ['Grünfeld', 'd'], ['Fried Liver Attack', 'd'],
        ['Orangutan Opening', 'k', '1.b4—named after Tartakower admired a friendly Bronx Zoo orangutan right before a 1924 tournament!']
      ]
    },
    {
      text: 'Name a tool a carpenter uses',
      a: [
        ['Hammer', 'p'], ['Saw', 'p'], ['Drill', 'p'], ['Tape Measure', 't'], ['Screwdriver', 't'],
        ['Level', 's'], ['Chisel', 's'], ['Sander', 's'], ['Clamps', 's'], ['Square', 's'], ['Hand Plane', 'r'],
        ['Router', 'r'], ['Mallet', 'r'], ['Lathe', 'd'],
        ['Dovetail Jig', 'k', 'Precision guide allowing woodworkers to cut interlocking pin-and-tail drawer joints seamlessly.']
      ]
    }
  ]),

  makeGame('unlimited-22', 'unlimited', 22, 'Unlimited #22', [
    {
      text: 'Name a famous national landmark in Australia',
      a: [
        ['Sydney Opera House', 'p'], ['Great Barrier Reef', 'p'], ['Uluru', 'p'], ['Sydney Harbour Bridge', 't'],
        ['Bondi Beach', 't'], ['Twelve Apostles', 's'], ['Ayers Rock', 's'], ['Blue Mountains', 's'],
        ['Kakadu', 'r'], ['Daintree Rainforest', 'r'], ['Wave Rock', 'd'],
        ['Coober Pedy', 'k', 'Sun-baked outback opal town where locals live underground in cool dug-out cavern homes.']
      ]
    },
    {
      text: 'Name a famous cartoon cat',
      a: [
        ['Tom', 'p'], ['Garfield', 'p'], ['Hello Kitty', 'p'], ['Sylvester', 't'], ['Puss in Boots', 't'],
        ['Felix the Cat', 's'], ['Gumball', 's'], ['Pink Panther', 's'], ['Cheshire Cat', 's'], ['Meowth', 's'],
        ['Marie', 'r'], ['Figaro', 'r'], ['Top Cat', 'r'], ['Stimpy', 'd'],
        ['Fritz the Cat', 'k', 'Robert Crumb’s subversive underground comic feline who stormed 1972 animation theaters.']
      ]
    },
    {
      text: 'Name a spice or seasoning sold whole (as seeds, pods, or sticks)',
      a: [
        ['Cinnamon', 'p'], ['Black Pepper', 'p'], ['Peppercorn', 'p'], ['Vanilla Bean', 't'], ['Cumin', 't'],
        ['Cardamom', 's'], ['Cloves', 's'], ['Star Anise', 's'], ['Coriander', 's'], ['Fennel', 's'],
        ['Mustard Seed', 'r'], ['Nutmeg', 'r'], ['Caraway', 'r'], ['Allspice', 'd'],
        ['Tonka Bean', 'k', 'Wrinkled Amazonian seed smelling uncannily like warm vanilla, almond marzipan, and cherries.']
      ]
    },
    {
      text: 'Name a famous ancient Greek philosopher or scientist',
      a: [
        ['Aristotle', 'p'], ['Plato', 'p'], ['Socrates', 'p'], ['Pythagoras', 't'], ['Archimedes', 't'],
        ['Euclid', 's'], ['Hippocrates', 's'], ['Epicurus', 's'], ['Diogenes', 's'], ['Heraclitus', 'r'],
        ['Democritus', 'r'], ['Thales', 'r'], ['Eratosthenes', 'd'],
        ['Hypatia', 'k', 'Wait—Alexandrian Greek mathematician in Roman Egypt who measured astrolabes and lectured to packed halls.']
      ]
    },
    {
      text: 'Name a type of pasta shaped like tubes or spirals',
      a: [
        ['Penne', 'p'], ['Rigatoni', 'p'], ['Macaroni', 'p'], ['Fusilli', 't'], ['Rotini', 't'],
        ['Ziti', 's'], ['Cavattapi', 's'], ['Manicotti', 's'], ['Cannelloni', 's'], ['Gemelli', 'r'],
        ['Bucatini', 'r'], ['Paccheri', 'd'],
        ['Radiatori', 'k', 'Stubby ruffled pasta coils modeled literally after early-20th-century cast-iron radiator grilles!']
      ]
    },
    {
      text: 'Name an animal known for living in huge swarms, flocks, or colonies',
      a: [
        ['Ant', 'p'], ['Bee', 'p'], ['Termite', 't'], ['Locust', 't'], ['Flamingo', 's'],
        ['Penguin', 's'], ['Sardine', 's'], ['Starling', 's'], ['Bat', 's'], ['Honeybee', 's'], ['Meerkat', 'r'],
        ['Krill', 'r'], ['Naked Mole-Rat', 'd'],
        ['Army Ant', 'k', 'Millions of nomadic raiders linking legs together overnight to build living, breathing bivouac nests.']
      ]
    },
    {
      text: 'Name something you find at a wedding reception',
      a: [
        ['Cake', 'p'], ['DJ', 'p'], ['Dance Floor', 'p'], ['Champagne', 't'], ['Bouquet', 't'],
        ['Photo Booth', 's'], ['Open Bar', 's'], ['Centerpiece', 's'], ['Guestbook', 's'], ['Band', 's'],
        ['Buffet', 'r'], ['Place Cards', 'r'], ['Sparklers', 'd'],
        ['Sweetheart Table', 'k', 'Cozy two-person island table facing the whole ballroom so the newlyweds actually get one bite to eat.']
      ]
    }
  ]),

  makeGame('unlimited-23', 'unlimited', 23, 'Unlimited #23', [
    {
      text: 'Name a famous river in the United Kingdom or Ireland',
      a: [
        ['Thames', 'p'], ['River Thames', 'p'], ['Severn', 't'], ['Shannon', 't'], ['Liffey', 's'],
        ['Mersey', 's'], ['Trent', 's'], ['Avon', 's'], ['Clyde', 'r'], ['Tyne', 'r'], ['Tweed', 'd'],
        ['Cam', 'k', 'Gentle green river gliding straight behind Cambridge’s Gothic college lawns under wooden punts.']
      ]
    },
    {
      text: 'Name a type of hat or helmet from history or military tradition',
      a: [
        ['Viking Helmet', 'p'], ['Knight Helmet', 'p'], ['Spartan Helmet', 't'], ['Pickelhaube', 's'], ['Tricorne', 's'],
        ['Bearskin', 's'], ['Brodie Helmet', 'r'], ['Stahlhelm', 'r'], ['Shako', 'r'], ['Kepi', 'd'], ['Kabuto', 'd'],
        ['Corinthian Helmet', 'k', 'Iconic hammered bronze Greek battle crest sweeping forward over the nose and cheeks.']
      ]
    },
    {
      text: 'Name a popular type of cookie',
      a: [
        ['Chocolate Chip', 'p'], ['Oreo', 'p'], ['Sugar Cookie', 'p'], ['Oatmeal Raisin', 't'], ['Peanut Butter', 't'],
        ['Snickerdoodle', 's'], ['Macaron', 's'], ['Gingerbread', 's'], ['Shortbread', 's'], ['White Chocolate Macadamia', 's'],
        ['Biscotti', 'r'], ['Madeleine', 'r'], ['Thumbprint', 'r'], ['Pizzelle', 'd'],
        ['Stroopwafel', 'k', 'Thin Dutch caramel-filled waffle disc toasted specifically to soften atop a steaming coffee mug.']
      ]
    },
    {
      text: 'Name a famous mountain in Japan, Europe, or Africa',
      a: [
        ['Mount Fuji', 'p'], ['Kilimanjaro', 'p'], ['Matterhorn', 'p'], ['Mont Blanc', 't'], ['Olympus', 't'],
        ['Vesuvius', 's'], ['Etna', 's'], ['Eiger', 's'], ['Mount Kenya', 'r'], ['Ben Nevis', 'r'], ['Atlas', 'r'],
        ['Elbrus', 'd'],
        ['Zugspitze', 'k', 'Germany’s crisp snowy summit straddling the Austrian border at 2,962 meters above Bavaria.']
      ]
    },
    {
      text: 'Name a card game played for points or tricks (like Hearts or Bridge)',
      a: [
        ['Hearts', 'p'], ['Spades', 'p'], ['Bridge', 'p'], ['Euchre', 't'], ['Pinochle', 't'],
        ['Gin Rummy', 's'], ['Cribbage', 's'], ['Rummy', 's'], ['Canasta', 's'], ['Whist', 'r'], ['Oh Hell', 'r'],
        ['Skat', 'd'], ['Tarock', 'd'],
        ['Belote', 'k', 'France’s beloved 32-card partnership trick game where jacks and nines suddenly outrank kings!']
      ]
    },
    {
      text: 'Name a common piece of gym equipment',
      a: [
        ['Treadmill', 'p'], ['Dumbbell', 'p'], ['Bench Press', 'p'], ['Squat Rack', 't'], ['Kettlebell', 't'],
        ['Rowing Machine', 's'], ['Elliptical', 's'], ['Pull-Up Bar', 's'], ['Exercise Bike', 's'], ['Barbell', 's'],
        ['Cable Machine', 'r'], ['Leg Press', 'r'], ['Medicine Ball', 'd'],
        ['SkiErg', 'k', 'Tall wall-mounted Nordic ski trainer guaranteed to empty your lungs in under ninety seconds.']
      ]
    },
    {
      text: 'Name a fictional monster that only comes out (or transforms) at night / full moon',
      a: [
        ['Werewolf', 'p'], ['Vampire', 'p'], ['Dracula', 't'], ['Gremlin', 's'], ['Nosferatu', 's'],
        ['Lycan', 's'], ['Chupacabra', 'r'], ['Skinwalker', 'r'], ['Banshee', 'd'],
        ['Nuckelavee', 'k', 'Nightmarish Orcadian sea-demon terrified of fresh running water under moonlight.']
      ]
    }
  ]),

  makeGame('unlimited-24', 'unlimited', 24, 'Unlimited #24', [
    {
      text: 'Name a famous ship that actually sank',
      a: [
        ['Titanic', 'p'], ['Lusitania', 'p'], ['Edmund Fitzgerald', 't'], ['Bismarck', 't'], ['USS Arizona', 's'],
        ['Andrea Doria', 's'], ['Vasa', 's'], ['Endurance', 's'], ['Mary Rose', 'r'], ['HMHS Britannic', 'r'],
        ['Yamato', 'r'], ['General Belgrano', 'd'],
        ['SS Sultana', 'k', 'Overcrowded 1865 Mississippi steamboat disaster that tragically claimed even more lives than the Titanic.']
      ]
    },
    {
      text: 'Name a type of melon',
      a: [
        ['Watermelon', 'p'], ['Cantaloupe', 'p'], ['Honeydew', 'p'], ['Casaba', 's'], ['Galia', 'r'],
        ['Canary Melon', 'r'], ['Santa Claus Melon', 'r'], ['Charentais', 'd'], ['Bitter Melon', 'd'],
        ['Yubari King', 'k', 'Pristine Hokkaido greenhouse cantaloupe prized enough to auction off in pairs for thousands of dollars.']
      ]
    },
    {
      text: 'Name a famous cartoon character from Looney Tunes',
      a: [
        ['Bugs Bunny', 'p'], ['Daffy Duck', 'p'], ['Tweety', 'p'], ['Porky Pig', 't'], ['Road Runner', 't'],
        ['Wile E. Coyote', 's'], ['Tasmanian Devil', 's'], ['Sylvester', 's'], ['Elmer Fudd', 's'], ['Yosemite Sam', 's'],
        ['Marvin the Martian', 's'], ['Foghorn Leghorn', 'r'], ['Pepe Le Pew', 'r'], ['Speedy Gonzales', 'r'],
        ['Michigan J. Frog', 'k', 'Top-hatted amphibian belting “Hello! Ma Baby” exclusively when nobody else is watching!']
      ]
    },
    {
      text: 'Name a country that sits in the Himalayas or Karakoram mountains',
      a: [
        ['Nepal', 'p'], ['India', 'p'], ['China', 'p'], ['Bhutan', 't'], ['Pakistan', 't'],
        ['Afghanistan', 's'],
        ['Kingdom of Bhutan', 'k', 'Thunder Dragon realm measuring national progress through Gross National Happiness high above the clouds.']
      ]
    },
    {
      text: 'Name a popular brand of ice cream',
      a: [
        ['Ben & Jerry’s', 'p'], ['Haagen-Dazs', 'p'], ['Baskin-Robbins', 'p'], ['Dairy Queen', 't'], ['Breyers', 't'],
        ['Blue Bell', 's'], ['Tillamook', 's'], ['Cold Stone', 's'], ['Talenti', 's'], ['Halo Top', 's'],
        ['Edy’s', 'r'], ['Turkey Hill', 'r'], ['Graeter’s', 'd'], ['Jeni’s', 'd'],
        ['Salt & Straw', 'k', 'Portland’s wildly inventive scoop shop churning out everything from pear & blue cheese to bone marrow fudge!']
      ]
    },
    {
      text: 'Name a famous monument or memorial in Washington, D.C.',
      a: [
        ['Lincoln Memorial', 'p'], ['Washington Monument', 'p'], ['Jefferson Memorial', 't'], ['Vietnam Veterans Memorial', 't'],
        ['MLK Memorial', 's'], ['WWII Memorial', 's'], ['Korean War Memorial', 's'], ['FDR Memorial', 'r'],
        ['Iwo Jima Memorial', 'r'], ['Air Force Memorial', 'd'],
        ['Einstein Memorial', 'k', 'Giant 12-foot bronze Albert lounging casually on a starry granite map near the National Mall.']
      ]
    },
    {
      text: 'Name a chemical element prized as a precious metal',
      a: [
        ['Gold', 'p'], ['Silver', 'p'], ['Platinum', 'p'], ['Palladium', 't'], ['Rhodium', 's'],
        ['Iridium', 'r'], ['Osmium', 'r'], ['Ruthenium', 'd'],
        ['Rhenium', 'k', 'One of Earth’s scarcest high-melting metals, forged into jet-engine single-crystal turbine blades.']
      ]
    }
  ]),

  makeGame('unlimited-25', 'unlimited', 25, 'Unlimited #25', [
    {
      text: 'Name a famous amusement park ride type (like Roller Coaster or Ferris Wheel)',
      a: [
        ['Roller Coaster', 'p'], ['Ferris Wheel', 'p'], ['Carousel', 'p'], ['Bumper Cars', 't'], ['Drop Tower', 't'],
        ['Log Flume', 's'], ['Swing Ride', 's'], ['Tea Cups', 's'], ['Pirate Ship', 's'], ['Tilt-A-Whirl', 'r'],
        ['Scrambler', 'r'], ['Gravitron', 'r'], ['Zipper', 'd'],
        ['Enterprise', 'k', 'Spinning wheel-of-gondolas that hydraulically tilts ninety degrees upright while riders float weightless at the rim.']
      ]
    },
    {
      text: 'Name a famous fictional detective’s trusty partner or assistant',
      a: [
        ['Watson', 'p'], ['Dr. Watson', 'p'], ['Scooby-Doo', 'p'], ['Robin', 't'], ['Hastings', 's'],
        ['Inspector Gadget', 'd'], ['Penny', 's'], ['Velma', 's'], ['Daphne', 's'], ['Scully', 's'],
        ['Chief Wiggum', 'd'], ['Alfred', 'r'],
        ['Archie Goodwin', 'k', 'Sharp-tongued legman doing all the real street chasing for orchid-growing armchair sleuth Nero Wolfe.']
      ]
    },
    {
      text: 'Name a type of cheese originally from France',
      a: [
        ['Brie', 'p'], ['Camembert', 'p'], ['Roquefort', 't'], ['Gruyere', 's'], ['Comte', 's'],
        ['Chevre', 's'], ['Boursin', 's'], ['Munster', 'r'], ['Reblochon', 'r'], ['Epoisses', 'd'],
        ['Mimolette', 'k', 'Bright pumpkin-orange cannonball cheese aged cleanly with tiny cheese mites along its rugged rind!']
      ]
    },
    {
      text: 'Name a famous natural canyon or gorge',
      a: [
        ['Grand Canyon', 'p'], ['Antelope Canyon', 'p'], ['Bryce Canyon', 't'], ['Zion', 't'], ['Yosemite Valley', 's'],
        ['Red Rock Canyon', 's'], ['Copper Canyon', 'r'], ['Verdon Gorge', 'r'], ['Colca Canyon', 'r'], ['Fish River Canyon', 'd'],
        ['Tiger Leaping Gorge', 'k', 'Dizzying 3,790-meter abyss carved by the upper Yangtze between two snowcapped Yunnan peaks.']
      ]
    },
    {
      text: 'Name a famous science-fiction weapon or gadget',
      a: [
        ['Lightsaber', 'p'], ['Phaser', 'p'], ['Portal Gun', 't'], ['Neuralyzer', 't'], ['TARDIS', 's'],
        ['Sonic Screwdriver', 's'], ['Hoverboard', 's'], ['Tricorder', 's'], ['Plasma Rifle', 's'], ['BFG', 'r'],
        ['Crysknife', 'r'], ['Noisy Cricket', 'r'], ['Ray Gun', 's'],
        ['Point-of-View Gun', 'k', 'Hitchhiker’s Guide marvel forcing whoever gets shot to instantly feel the shooter’s exact perspective!']
      ]
    },
    {
      text: 'Name a famous ocean predator besides sharks',
      a: [
        ['Orca', 'p'], ['Killer Whale', 'p'], ['Barracuda', 't'], ['Giant Squid', 't'], ['Moray Eel', 's'],
        ['Octopus', 's'], ['Leopard Seal', 's'], ['Saltwater Crocodile', 's'], ['Marlin', 's'], ['Piranha', 'd'],
        ['Sperm Whale', 'r'], ['Goliath Grouper', 'r'], ['Box Jellyfish', 'd'],
        ['Bobbit Worm', 'k', 'Iridescent three-meter ambush predator springing upward from seabed sand at blinding speed.']
      ]
    },
    {
      text: 'Name a country whose capital sits at an elevation over 2,000 meters (6,500 ft)',
      a: [
        ['Bolivia', 'p'], ['Ecuador', 'p'], ['Colombia', 't'], ['Mexico', 't'], ['Ethiopia', 's'],
        ['Bhutan', 's'], ['Yemen', 'r'], ['Eritrea', 'r'],
        ['State of Eritrea', 'k', 'Asmara sits gracefully at 2,325 meters—and Bolivia’s La Paz climbs over 3,600 meters high in the Andes!']
      ]
    }
  ]),

  makeGame('unlimited-26', 'unlimited', 26, 'Unlimited #26', [
    {
      text: 'Name a popular flavor of potato chip or corn chip',
      a: [
        ['Original', 'p'], ['Salted', 'p'], ['Barbecue', 'p'], ['Sour Cream and Onion', 'p'], ['Nacho Cheese', 't'],
        ['Cool Ranch', 't'], ['Salt and Vinegar', 's'], ['Cheddar', 's'], ['Jalapeno', 's'], ['Flamin’ Hot', 's'],
        ['Ketchup', 'r'], ['Dill Pickle', 'r'], ['Prawn Cocktail', 'r'], ['All Dressed', 'd'],
        ['Zapp’s Voodoo', 'k', 'New Orleans kettle chips dusted in sweet, smoky, vinegary Creole mystery spices.']
      ]
    },
    {
      text: 'Name a famous mythical realm or afterlife',
      a: [
        ['Mount Olympus', 'p'], ['Valhalla', 'p'], ['Asgard', 'p'], ['Underworld', 't'], ['Atlantis', 't'],
        ['Elysium', 's'], ['Tartarus', 's'], ['Avalon', 's'], ['Shangri-La', 's'], ['Nirvana', 's'],
        ['Helheim', 'r'], ['Tir na nOg', 'r'], ['Duat', 'd'],
        ['Mictlan', 'k', 'Nine-layered Aztec underworld journey guided faithfully across roaring rivers by a hairless Xolo dog.']
      ]
    },
    {
      text: 'Name a famous bridge in California',
      a: [
        ['Golden Gate Bridge', 'p'], ['Bay Bridge', 'p'], ['Bixby Creek Bridge', 't'], ['Coronado Bridge', 's'],
        ['Tower Bridge', 'r'], ['Vincent Thomas Bridge', 'r'], ['Foresthill Bridge', 'd'],
        ['Sundial Bridge', 'k', 'Sleek white cable-stayed glass pedestrian arc acting as a real giant working sundial in Redding.']
      ]
    },
    {
      text: 'Name a type of dance shoe or specialized footwear',
      a: [
        ['Pointe Shoe', 'p'], ['Tap Shoe', 'p'], ['Cleats', 't'], ['Ballet Slipper', 't'], ['Bowling Shoes', 's'],
        ['Ice Skates', 's'], ['Climbing Shoes', 's'], ['Snowshoes', 's'], ['Clogs', 'r'], ['Flippers', 'r'],
        ['Jazz Shoes', 'r'], ['Character Shoes', 'd'],
        ['Ghillies', 'k', 'Soft criss-cross laced Scottish Highland dancing pumps built with zero heel.']
      ]
    },
    {
      text: 'Name a famous planet-sized or giant space megastructure in pop culture',
      a: [
        ['Death Star', 'p'], ['Halo', 'p'], ['Dyson Sphere', 't'], ['Starkiller Base', 's'], ['Ringworld', 'r'],
        ['Citadel', 'r'], ['Unicron', 'r'], ['Ego', 's'], ['Knowhere', 's'],
        ['O’Neill Cylinder', 'k', 'Twin counter-rotating habitat drums conceived by physicist Gerard O’Neill to house millions in orbit.']
      ]
    },
    {
      text: 'Name a famous musical instrument played with a bow',
      a: [
        ['Violin', 'p'], ['Cello', 'p'], ['Viola', 't'], ['Double Bass', 't'], ['Fiddle', 's'],
        ['Erhu', 'r'], ['Hurdy-Gurdy', 'r'], ['Sarangi', 'd'], ['Morin Khuur', 'd'],
        ['Nyckelharpa', 'k', 'Keyed Swedish folk fiddle combining bowed strings with wooden tangent keys and shimmering drone wires!']
      ]
    },
    {
      text: 'Name a country whose capital sits on an island',
      a: [
        ['Japan', 'p'], ['United Kingdom', 'p'], ['Indonesia', 't'], ['Philippines', 't'], ['Cuba', 's'],
        ['Iceland', 's'], ['Denmark', 's'], ['Ireland', 's'], ['Singapore', 's'], ['Taiwan', 's'],
        ['Sri Lanka', 'r'], ['Madagascar', 'r'], ['Equatorial Guinea', 'd'], ['Bahrain', 'd'],
        ['United Arab Emirates', 'k', 'Capital Abu Dhabi actually sits atop a T-shaped tidal island just off the Persian Gulf shore!']
      ]
    }
  ]),

  makeGame('unlimited-27', 'unlimited', 27, 'Unlimited #27', [
    {
      text: 'Name a famous mountain pass, road, or highway',
      a: [
        ['Route 66', 'p'], ['Pacific Coast Highway', 'p'], ['Autobahn', 't'], ['Silk Road', 't'], ['I-95', 's'],
        ['Abbey Road', 's'], ['Tail of the Dragon', 'r'], ['Stelvio Pass', 'r'], ['Karakoram Highway', 'd'], ['Trans-Canada Highway', 's'],
        ['Trollstigen', 'k', 'Eleven dizzying hairpin switchbacks clinging beside a thundering Norwegian waterfall.']
      ]
    },
    {
      text: 'Name an animal with a famously long tongue',
      a: [
        ['Chameleon', 'p'], ['Frog', 'p'], ['Anteater', 'p'], ['Giraffe', 't'], ['Hummingbird', 's'],
        ['Woodpecker', 's'], ['Okapi', 's'], ['Pangolin', 'r'], ['Aardvark', 'r'], ['Tube-lipped Nectar Bat', 'd'],
        ['Sun Bear', 'k', 'Pocket-sized Southeast Asian bear flicking out a 25-centimeter tongue to raid wild beehives.']
      ]
    },
    {
      text: 'Name a famous street food from anywhere in the world',
      a: [
        ['Tacos', 'p'], ['Hot Dog', 'p'], ['Pizza', 'p'], ['Pretzel', 't'], ['Falafel', 't'],
        ['Churros', 's'], ['Crepe', 's'], ['Banh Mi', 's'], ['Takoyaki', 's'], ['Empanada', 's'],
        ['Elote', 's'], ['Pad Thai', 's'], ['Currywurst', 'r'], ['Arepas', 'r'], ['Samosa', 's'],
        ['Koshari', 'k', 'Cairo’s comforting carb-on-carb bowl stacking lentils, rice, pasta, crispy onions, and spicy tomato vinegar.']
      ]
    },
    {
      text: 'Name a type of extreme weather or storm',
      a: [
        ['Hurricane', 'p'], ['Tornado', 'p'], ['Blizzard', 'p'], ['Thunderstorm', 't'], ['Typhoon', 't'],
        ['Cyclone', 's'], ['Hailstorm', 's'], ['Dust Storm', 's'], ['Monsoon', 's'], ['Ice Storm', 'r'],
        ['Derecho', 'r'], ['Haboob', 'd'], ['Nor’easter', 'r'],
        ['Bomb Cyclone', 'k', 'Mid-latitude storm whose central air pressure plunges at least 24 millibars in 24 explosive hours!']
      ]
    },
    {
      text: 'Name a famous classical symphony or piece of music',
      a: [
        ['Fifth Symphony', 'p'], ['Fur Elise', 'p'], ['Moonlight Sonata', 't'], ['Four Seasons', 't'], ['Nutcracker', 's'],
        ['Ride of the Valkyries', 's'], ['Ninth Symphony', 's'], ['Swan Lake', 's'], ['Canon in D', 's'], ['Bolero', 'r'],
        ['Clair de Lune', 'r'], ['1812 Overture', 'r'], ['New World Symphony', 'd'],
        ['Pictures at an Exhibition', 'k', 'Mussorgsky’s vivid musical stroll from room to room through a deceased friend’s painted gallery.']
      ]
    },
    {
      text: 'Name something commonly found in a magician’s act',
      a: [
        ['Top Hat', 'p'], ['Rabbit', 'p'], ['Playing Cards', 'p'], ['Wand', 'p'], ['Dove', 't'],
        ['Sawing in Half', 's'], ['Handkerchief', 's'], ['Coins', 's'], ['Handcuffs', 'r'], ['Escape Tank', 'r'],
        ['Levitation', 's'], ['Guillotines', 'd'],
        ['Linking Rings', 'k', 'Solid welded steel rings that appear to melt straight through one another inches from your eyes.']
      ]
    },
    {
      text: 'Name a country whose national flag features at least one animal',
      a: [
        ['Mexico', 'p'], ['Wales', 'p'], ['Egypt', 't'], ['Sri Lanka', 't'], ['Spain', 's'],
        ['Kazakhstan', 's'], ['Bhutan', 's'], ['Peru', 's'], ['Albania', 'r'], ['Moldova', 'r'],
        ['Guatemala', 'r'], ['Belize', 'r'], ['Papua New Guinea', 'd'], ['Uganda', 'd'],
        ['Kiribati', 'k', 'A golden frigatebird soaring above sunrays and ocean waves across the equatorial Pacific!']
      ]
    }
  ])
];
