import { KrillionGameSet, CompactAnswerTuple } from './krillionTypes';

type TierCode = CompactAnswerTuple[1];
const T = (list: string[], code: TierCode): CompactAnswerTuple[] =>
  list.map(w => [w, code]);

export const MORE_ARCHIVE_GAMES: KrillionGameSet[] = [
  {
    id: 'archive-153',
    mode: 'archive',
    gameNumber: 153,
    title: 'Dive #153',
    date: '2026-12-15',
    rounds: [
      {
        id: 'r1',
        text: 'Name something designed to spray water',
        a: [
          ...T(['Garden hose', 'Hose', 'Sprinkler', 'Lawn sprinkler', 'Squirt gun', 'Water gun', 'Super Soaker', 'Showerhead', 'Shower', 'Fire hose', 'Spray bottle'], 'p'),
          ...T(['Bidet', 'Pressure washer', 'Power washer', 'Fire hydrant', 'Hydrant', 'Faucet'], 't'),
          ...T(['Waterpik', 'Water flosser', 'Water cannon', 'Water fountain', 'Drinking fountain', 'Car wash', 'Hose nozzle', 'Windshield washer', 'Plant mister', 'Mister', 'Fire sprinkler', 'Irrigation system', 'Center-pivot sprinkler', 'Turkey baster', 'Slip N Slide', 'Splash pad', 'Watering can', 'Fireboat'], 's'),
          ...T(['Water jet cutter', 'Waterpik flosser', 'Hydrojet', 'Jet ski', 'Bidet sprayer', 'Deck gun', 'Deluge gun', 'Monitor nozzle', 'Firefighting plane', 'Water bomber', 'Neti pot', 'Soda siphon', 'Dish sprayer', 'Sink sprayer', 'Fogger', 'Misting fan'], 'r'),
          ...T(['Seltzer bottle', 'Oscillating sprinkler', 'Impact sprinkler', 'Hydro-flosser', 'Aquajet', 'Steam mop'], 'd'),
          ['Cavitron dental scaler', 'k', 'ultrasonic plaque blasting in the trench!']
        ]
      },
      {
        id: 'r2',
        text: 'Name a movie where the main character is female (1,000+ IMDb votes)',
        a: [
          ...T(['Barbie', 'Frozen', 'Moana', 'Wonder Woman', 'Wicked', 'Mean Girls', 'Legally Blonde', 'Clueless', 'Mulan', 'The Wizard of Oz'], 'p'),
          ...T(['Alien', 'Kill Bill', 'Barbie (2023)', 'Everything Everywhere All at Once', 'Erin Brockovich'], 't'),
          ...T([
            'The Hunger Games', 'Catching Fire', 'Mockingjay', 'Twilight', 'Brave', 'Tangled',
            'Cinderella', 'Snow White', 'Sleeping Beauty', 'The Little Mermaid', 'Beauty and the Beast',
            'Pocahontas', 'Encanto', 'Inside Out', 'Inside Out 2', 'Turning Red', 'Coraline',
            'Spirited Away', 'Kiki\'s Delivery Service', 'Princess Mononoke', 'Nausicaa',
            'Titanic', 'Gone with the Wind', 'The Devil Wears Prada', 'Bridesmaids', 'Pitch Perfect',
            'Miss Congeniality', 'Sister Act', 'Mary Poppins', 'The Sound of Music', 'Matilda', 'Annie',
            'Carrie', 'Halloween', 'Scream', 'Rosemary\'s Baby', 'Aliens', 'Mad Max: Fury Road',
            'Furiosa', 'Arrival', 'Gravity', 'Black Swan', 'Fargo', 'Silence of the Lambs',
            'The Silence of the Lambs', 'Juno', 'Lady Bird', 'Little Women', 'Emma', 'Pride and Prejudice',
            'Gone Girl', 'La La Land', 'Poor Things', 'Captain Marvel', 'Black Widow', 'Rogue One',
            'Star Wars: The Force Awakens', 'The Force Awakens', 'The Last Jedi', 'Amelie',
            'Breakfast at Tiffany\'s', 'Roman Holiday', 'Thelma & Louise', 'Hidden Figures',
            'Freaky Friday', '13 Going on 30', 'Hocus Pocus', 'A Quiet Place', 'Us', 'Nope',
            'Midsommar', 'Hereditary', 'Pearl', 'X', 'Anora', 'The Substance', 'Past Lives', 'Tar'
          ], 's'),
          ...T([
            'Frances Ha', 'Norma Rae', 'The Favourite', 'Portrait of a Lady on Fire', 'Carol',
            'Promising Young Woman', 'Anatomy of a Fall', 'Nomadland', 'Room', 'Wild',
            'Cleopatra', 'Elizabeth', 'Marie Antoinette', 'Rebecca', 'Jane Eyre',
            'Sense and Sensibility', 'Ginger Snaps', 'Jennifer\'s Body', 'The Craft',
            'Practical Magic', 'Waitress', 'Chocolat', 'Julie & Julia', 'Monster', 'Precious',
            'Jackie Brown', 'Winter\'s Bone', 'Zero Dark Thirty', 'Sicario', 'Annihilation'
          ], 'r'),
          ...T(['Jeanne Dielman', 'Cleo from 5 to 7', 'Vagabond', 'Celine and Julie Go Boating', 'Daisies', 'Persona'], 'd'),
          ['Safe (1995)', 'k', 'Julianne Moore drifting quietly past 700m!']
        ]
      },
      {
        id: 'r3',
        text: 'Name a way to move on foot',
        a: [
          ...T(['Walk', 'Walking', 'Run', 'Running', 'Jog', 'Jogging', 'Sprint', 'Sprinting', 'Skip', 'Skipping', 'Hop', 'Hopping', 'Jump', 'Jumping'], 'p'),
          ...T(['Moonwalk', 'Tiptoe', 'Crawl', 'Crawling'], 't'),
          ...T([
            'Hike', 'Hiking', 'March', 'Marching', 'Stroll', 'Strolling', 'Saunter', 'Strut',
            'Stride', 'Leap', 'Leaping', 'Bound', 'Creep', 'Sneak', 'Dash', 'Bolt', 'Trek',
            'Trudge', 'Plod', 'Shuffle', 'Limp', 'Hobble', 'Stumble', 'Stagger', 'Dance',
            'Pace', 'Prowl', 'Amble', 'Roam', 'Wander', 'Power walk', 'Speed walk', 'Racewalk',
            'Scramble', 'Climb', 'Scamper', 'Scurry', 'Trotting', 'Trot'
          ], 's'),
          ...T([
            'Lurch', 'Slog', 'Prance', 'Frolic', 'Gambol', 'Mosey', 'Swagger', 'Perambulate',
            'Traipse', 'Meander', 'Shamble', 'Sashay', 'Goose-step', 'Side-step', 'Sidestep',
            'Backpedal', 'Lope', 'Galumph', 'Skitter', 'Toddle', 'Waddle', 'Patter', 'Flit'
          ], 'r'),
          ...T(['Promenade', 'Skedaddle', 'Canter', 'Hightail', 'Absquatulate', 'Foot-slog'], 'd'),
          ['Strava-ing', 'k', 'if it wasn’t logged on GPS, did you even walk?']
        ]
      },
      {
        id: 'r4',
        text: 'Name a real spoken language that doesn’t end in -an, -ish, or -ese',
        a: [
          ...T(['French', 'Arabic', 'Hindi', 'Hebrew', 'Greek', 'Dutch', 'Thai', 'Latin', 'Swahili', 'Urdu', 'Malay'], 'p'),
          ...T(['Basque', 'Welsh', 'Navajo', 'Zulu'], 't'),
          ...T([
            'Bengali', 'Punjabi', 'Tamil', 'Telugu', 'Marathi', 'Gujarati', 'Kannada', 'Malayalam',
            'Khmer', 'Lao', 'Tagalog', 'Cebuano', 'Yoruba', 'Igbo', 'Hausa', 'Xhosa', 'Amharic',
            'Somali', 'Oromo', 'Czech', 'Slovak', 'Maori', 'Māori', 'Samoan', 'Cherokee',
            'Quechua', 'Guarani', 'Nahuatl', 'Pashto', 'Farsi', 'Dari', 'Turkish', 'Turkmen',
            'Uzbek', 'Kazakh', 'Kyrgyz', 'Uyghur', 'Azeri', 'Sinhala', 'Nepali', 'Yiddish',
            'Scots', 'Inuktitut', 'Cree', 'Ojibwe', 'Lakota', 'Choctaw', 'Hawaiian'
          ], 's'),
          ...T([
            'Magyar', 'Suomi', 'Eesti', 'Bahasa Indonesia', 'Bahasa Melayu', 'Tongan', 'Tahitian',
            'Dzongkha', 'Dhivehi', 'Tetum', 'Tok Pisin', 'Romani', 'Manx', 'Breton', 'Occitan',
            'Papiamento', 'Wolof', 'Fulani', 'Bambara', 'Lingala', 'Kinyarwanda', 'Kirundi',
            'Chichewa', 'Shona', 'Setswana', 'Sesotho', 'Tigrinya', 'Aymara', 'Mapudungun',
            'Xhosa', 'Sotho', 'Tswana', 'Venda', 'Tsonga', 'Ndebele', 'Swati', 'Tajik'
          ], 'r'),
          ...T(['Taa', 'Piraha', 'Pirahã', 'Ket', 'Nivkh', 'Burushaski', 'Kusunda', 'Ainu', 'Xokleng'], 'd'),
          ['Silbo Gomero', 'k', 'whistled across Canary Island ravines!']
        ]
      },
      {
        id: 'r5',
        text: 'Name an animal with spots or stripes',
        a: [
          ...T(['Tiger', 'Zebra', 'Cheetah', 'Leopard', 'Jaguar', 'Giraffe', 'Dalmatian', 'Skunk', 'Ladybug', 'Hyena', 'Clownfish'], 'p'),
          ...T(['Okapi', 'Snow leopard', 'Tasmanian tiger', 'Thylacine'], 't'),
          ...T([
            'Bengal tiger', 'Siberian tiger', 'Clouded leopard', 'Ocelot', 'Serval', 'Bobcat',
            'Lynx', 'Spotted hyena', 'Striped hyena', 'African wild dog', 'Painted dog',
            'Bongo', 'Kudu', 'Gazelle', 'Fawn', 'Axis deer', 'Fallow deer', 'Sika deer',
            'Whale shark', 'Tiger shark', 'Leopard shark', 'Zebra shark', 'Lionfish', 'Angelfish',
            'Poison dart frog', 'Tiger salamander', 'Gila monster', 'Leopard gecko', 'Milk snake',
            'Coral snake', 'King snake', 'Monarch butterfly', 'Bumblebee', 'Wasp', 'Hornet',
            'Chipmunk', 'Badger', 'Raccoon', 'Ring-tailed lemur', 'Red panda', 'Guinea fowl', 'Quail'
          ], 's'),
          ...T([
            'Margay', 'Oncilla', 'Fishing cat', 'Rusty-spotted cat', 'Numbat', 'Quoll', 'Dasyure',
            'Tapir calf', 'Malayan tapir', 'Zebra duiker', 'Banded mongoose', 'Civet', 'Genet',
            'Zebra danio', 'Tiger barb', 'Clown loach', 'Mandarin fish', 'Snowy owl', 'Spotted owl',
            'Zebra finch', 'Zebra mussel', 'Golden tortoise beetle', 'Thirteen-lined ground squirrel'
          ], 'r'),
          ...T(['Aardwolf', 'Pangolin? scales', 'Fossane', 'Babirusa', 'Cacomistle', 'Paca'].filter(x => !x.includes('?')), 'd'),
          ['Sunda clouded leopard', 'k', 'spotted-striped royalty of Borneo!']
        ]
      },
      {
        id: 'r6',
        text: 'Name a fictional restaurant, café, or bar',
        a: [
          ...T(['Krusty Krab', 'Central Perk', 'Moe\'s Tavern', 'Cheers', 'Bob\'s Burgers', 'Los Pollos Hermanos', 'Pizza Planet', 'Luke\'s Diner'], 'p'),
          ...T(['Chum Bucket', 'Mos Eisley Cantina', 'Paddy\'s Pub', 'The Leaky Cauldron', 'Three Broomsticks'], 't'),
          ...T([
            'Monk\'s Café', 'Monks Cafe', 'MacLaren\'s Pub', 'Krusty Burger', 'JJ\'s Diner',
            'Paunch Burger', 'Gusteau\'s', 'Good Burger', 'Mondo Burger', 'Arnold\'s',
            'Al\'s Diner', 'Pop\'s Chock\'lit Shoppe', 'The Peach Pit', 'Peach Pit',
            'Jack Rabbit Slim\'s', 'Big Kahuna Burger', 'The Bronze', 'The Drunken Clam',
            'Dorsia', 'Café Nervosa', 'Cafe Nervosa', 'Double R Diner', 'Regal Beagle',
            'Quark\'s Bar', 'Ten Forward', 'Prancing Pony', 'The Green Dragon', 'Vesuvio',
            'Bada Bing!', 'Mel\'s Diner', 'The Max', 'Chotchkie\'s', 'McDowell\'s',
            'Freddy Fazbear\'s Pizza', 'Scoops Ahoy', 'Benny\'s Burgers', 'Hog\'s Head',
            'The Snuggly Duckling', 'Rick\'s Café Américain', 'Sugar Cube Corner'
          ], 's'),
          ...T([
            'The Hungry Heifer', 'Salty Spitoon', 'Weenie Hut Jr\'s', 'Bluth\'s Original Frozen Banana',
            'Milliways', 'The Restaurant at the End of the Universe', 'Mooby\'s', 'Chez Quis',
            'Titty Twister', 'The Pie Hole', 'Nuovo Vesuvio', 'Satriale\'s', 'Honker Burger',
            'Sneed\'s Feed & Seed', 'The Frying Dutchman', 'Greaser\'s Cafe', 'Bistro Huddy',
            'Tiana\'s Palace', 'Stan\'s Previously Owned Vessels? no', 'Korova Milk Bar'
          ].filter(x => !x.includes('?')), 'r'),
          ...T(['The Starlight Lounge', 'Cafe Lalo? real', 'Jitters', 'The Rusty Anchor', 'Big Belly Burger', 'Noonan\'s Bar'].filter(x => !x.includes('?')), 'd'),
          ['Salty Spitoon', 'k', 'welcome, how tough are ya?']
        ]
      },
      {
        id: 'r7',
        text: 'Name something that physically retracts',
        a: [
          ...T(['Tape measure', 'Measuring tape', 'Retractable pen', 'Click pen', 'Cat claws', 'Umbrella', 'Seatbelt', 'Garage door', 'Turtle head'], 'p'),
          ...T(['Landing gear', 'Dog leash', 'Retractable leash', 'Periscope', 'Lightsaber'], 't'),
          ...T([
            'Snail eyes', 'Eyestalks', 'Retractable awning', 'Awning', 'Vacuum cord',
            'Car antenna', 'Antenna', 'Telescope', 'Spyglass', 'Drawbridge', 'Sunroof',
            'Convertible roof', 'Retractable roof', 'Box cutter', 'Utility knife',
            'Switchblade', 'Projector screen', 'Window blinds', 'Roller blinds',
            'Camera lens', 'Zoom lens', 'Chameleon tongue', 'Frog tongue', 'Viper fangs',
            'Badge reel', 'ID badge reel', 'Hose reel', 'Extension cord reel', 'Tripod legs'
          ], 's'),
          ...T([
            'Nictitating membrane', 'Scissor lift', 'Fire truck ladder', 'Turntable ladder',
            'Hydraulic piston', 'Pneumatic cylinder', 'Ovipositor', 'Retractable step',
            'Running board', 'Retractable bollards', 'Carrying handle', 'Luggage handle',
            'Whip antenna', 'Fountain pen nib', 'Retractable stylus', 'Ballpoint nib',
            'Clothesline reel', 'Keychain tether', 'Cable lock'
          ], 'r'),
          ...T(['Chelicerae', 'Proboscis', 'Pharyngeal jaw', 'Cnidocyte filament', 'Gantry bridge'], 'd'),
          ['Moray eel pharyngeal jaw', 'k', 'a second set of Alien-style jaws firing forward!']
        ]
      }
    ]
  },
  {
    id: 'archive-152',
    mode: 'archive',
    gameNumber: 152,
    title: 'Dive #152',
    date: '2026-12-14',
    rounds: [
      {
        id: 'r1',
        text: 'Name something commonly kept on a nightstand or bedside table',
        a: [
          ...T(['Lamp', 'Alarm clock', 'Phone', 'Smartphone', 'Charger', 'Phone charger', 'Book', 'Glasses', 'Water bottle', 'Glass of water', 'Tissues'], 'p'),
          ...T(['Journal', 'Diary', 'Lip balm', 'Chapstick', 'Earplugs', 'Sleep mask'], 't'),
          ...T([
            'Medication', 'Pills', 'Vitamins', 'Retainer', 'Night guard', 'Watch', 'Smartwatch',
            'Wedding ring', 'Jewelry dish', 'Coaster', 'Flashlight', 'Candle', 'Remote control',
            'Hand cream', 'Lotion', 'Tissue box', 'Kindle', 'E-reader', 'Magazines', 'Reading glasses',
            'Pen', 'Notebook', 'Essential oil diffuser', 'Sound machine', 'White noise machine',
            'Clock radio', 'Humidifier', 'Hair tie', 'Scrunchie', 'Eye drops', 'Inhaler', 'CPAP machine'
          ], 's'),
          ...T([
            'Mouth tape', 'Nasal strips', 'Breathe Right strips', 'Rosary', 'Cross', 'Pocket knife',
            'Car keys', 'Wallet', 'Spare change', 'Baby monitor', 'Heating pad', 'Massage gun',
            'Silk bonnet', 'Aromatherapy spray', 'Lavender mist', 'Salt lamp', 'Himalayan salt lamp'
          ], 'r'),
          ...T(['Snuffbox', 'Pocket watch stand', 'Chamber candlestick', 'Sal ammoniac'], 'd'),
          ['Emergency midnight pickle jar', 'k', 'for 2 a.m. brine emergencies!']
        ]
      },
      {
        id: 'r2',
        text: 'Name a Pixar or Disney movie featuring a talking animal sidekick',
        a: [
          ...T(['Aladdin', 'The Lion King', 'Mulan', 'Tangled', 'Moana', 'Frozen', 'Beauty and the Beast', 'The Little Mermaid', 'Cinderella', 'Snow White'], 'p'),
          ...T(['Coco', 'Pocahontas', 'The Princess and the Frog', 'Hercules'], 't'),
          ...T([
            'Finding Nemo', 'Finding Dory', 'Up', 'Ratatouille', 'Bolt', 'Wreck-It Ralph',
            'The Jungle Book', 'Robin Hood', 'The Aristocats', '101 Dalmatians', 'Bambi',
            'Dumbo', 'Pinocchio', 'Alice in Wonderland', 'Peter Pan', 'Sleeping Beauty',
            'Lady and the Tramp', 'The Sword in the Stone', 'The Fox and the Hound',
            'Oliver & Company', 'The Great Mouse Detective', 'The Rescuers', 'Rescuers Down Under',
            'Basil of Baker Street', 'Tarzan', 'Brother Bear', 'Home on the Range', 'Chicken Little',
            'Meet the Robinsons', 'The Emperor\'s New Groove', 'Lilo & Stitch', 'Atlantis',
            'Treasure Planet', 'Zootopia', 'Raya and the Last Dragon', 'Encanto', 'Wish', 'Luca',
            'Inside Out', 'Toy Story', 'A Bug\'s Life', 'Cars', 'Onward', 'Brave', 'Soul', 'Turning Red'
          ], 's'),
          ...T([
            'The Black Cauldron', 'Bedknobs and Broomsticks', 'Pete\'s Dragon', 'Mary Poppins',
            'Song of the South', 'Fun and Fancy Free', 'The Three Caballeros', 'Saludos Amigos',
            'The Adventures of Ichabod and Mr. Toad', 'Dinosaur', 'The Good Dinosaur', 'A Goofy Movie',
            'DuckTales the Movie', 'Fantasia', 'The Reluctant Dragon', 'Enchanted', 'Disenchanted'
          ], 'r'),
          ...T(['So Dear to My Heart', 'Ben and Me', 'Ferdinand the Bull'], 'd'),
          ['Jiminy Cricket in Pinocchio', 'k', 'the OG licensed conscience!']
        ]
      },
      {
        id: 'r3',
        text: 'Name an everyday item typically bought in pairs',
        a: [
          ...T(['Shoes', 'Socks', 'Gloves', 'Mittens', 'Earrings', 'Sneakers', 'Boots', 'Jeans? single', 'Scissors? pair of'].filter(x => !x.includes('?')), 'p'),
          ...T(['Chopsticks', 'Contact lenses', 'Contacts', 'Headphones', 'AirPods'], 't'),
          ...T([
            'Sandals', 'Flip-flops', 'Slippers', 'High heels', 'Loafers', 'Cleats', 'Skates',
            'Ice skates', 'Roller skates', 'Skis', 'Ski poles', 'Snowshoes', 'Dumbbells',
            'Speakers', 'Bookends', 'Salt and pepper shakers', 'Cufflinks', 'Shoelaces',
            'Insoles', 'Knee pads', 'Elbow pads', 'Shin guards', 'Oven mitts', 'Drumsticks',
            'Curtain panels', 'Pillowcases', 'Walkie-talkies', 'Rollerblades', 'Flippers', 'Fins'
          ], 's'),
          ...T([
            'Shoe trees', 'Boot trees', 'Gaiters', 'Spurs', 'Stirrups', 'Oars', 'Paddles',
            'Cymbals', 'Castanets', 'Maracas', 'Claves', 'Nunchucks', 'Sai', 'Tonfa',
            'Spats', 'Arm warmers', 'Leg warmers', 'Gauntlets', 'Greaves', 'Pauldrons'
          ], 'r'),
          ...T(['Bellows handles', 'Pince-nez', 'Garters', 'Puttees'], 'd'),
          ['Left & right Twix', 'k', 'officially packaged rivalry!']
        ]
      },
      {
        id: 'r4',
        text: 'Name a country located in both Europe and Asia (transcontinental)',
        a: [
          ...T(['Russia', 'Turkey', 'Türkiye'], 'p'),
          ...T(['Kazakhstan', 'Georgia', 'Azerbaijan'], 't'),
          ...T(['Armenia', 'Cyprus', 'Russian Federation', 'Republic of Turkey'], 's'),
          ...T(['Azerbaijan', 'Georgia', 'Kazakhstan', 'Armenia'], 'r'),
          ...T(['Kazakhstan', 'Azerbaijan'], 'd'),
          ['Istanbul spans the Bosporus', 'k', 'one city, two continents, zero excuses!']
        ]
      },
      {
        id: 'r5',
        text: 'Name a type of bread eaten around the world',
        a: [
          ...T(['White bread', 'Whole wheat', 'Sourdough', 'Baguette', 'Croissant', 'Brioche', 'Rye', 'Pumpernickel', 'Pita', 'Naan', 'Tortilla', 'Bagel', 'Ciabatta', 'Focaccia'], 'p'),
          ...T(['Injera', 'Challah', 'Roti', 'Chapati'], 't'),
          ...T([
            'Pumpernickel', 'Multigrain', 'Soda bread', 'Irish soda bread', 'Cornbread', 'Biscuit',
            'English muffin', 'Pretzel', 'Soft pretzel', 'Garlic bread', 'Flatbread', 'Lavash',
            'Matzo', 'Matzah', 'Paratha', 'Puri', 'Bhatura', 'Dosa? batter', 'Arepa', 'Pupusa',
            'Gordita', 'Bolillo', 'Pan dulce', 'Concha', 'Challah', 'Babka', 'Panettone', 'Pandoro',
            'Stollen', 'Kugelhopf', 'Zopf', 'Pide', 'Simit', 'khachapuri', 'Khachapuri', 'Georgian shoti',
            'Mantou', 'Baozi', 'Banh mi', 'Melonpan', 'Shokupan', 'Milk bread', 'Hokkaido milk bread',
            'Damper', 'Frybread', 'Johnnycake', 'Anadama bread', 'Potato bread', 'Banana bread', 'Zucchini bread'
          ].filter(x => !x.includes('?')), 's'),
          ...T([
            'Lefse', 'Knäckebröd', 'Crispbread', 'Rugbrød', 'Rieska', 'Limpa', 'Bazlama',
            'Yufka', 'Tandoor bread', 'Barbari', 'Sangak', 'Taftoon', 'Khubz', 'Markook',
            'Laffa', 'Pita pocket', 'Fougasse', 'Pain de campagne', 'Pain au levain', 'Boule',
            'Batard', 'Miche', 'Tiger bread', 'Dutch crunch', 'Barmbrack', 'Bara brith',
            'Scone', 'Crumpet', 'Pikelet', 'Muffuletta loaf', 'Pao de queijo', 'Chipá'
          ], 'r'),
          ...T(['Kisra', 'Harcha', 'Msemen', 'Appam', 'Luchi', 'Karelian pasty', 'Karjalanpiirakka', 'Kouign-amann'], 'd'),
          ['Saccharomyces cerevisiae’s finest work', 'k', 'rising straight up from the ocean floor!']
        ]
      },
      {
        id: 'r6',
        text: 'Name something found in a high school science lab',
        a: [
          ...T(['Microscope', 'Beaker', 'Test tube', 'Bunsen burner', 'Goggles', 'Safety goggles', 'Petri dish', 'Periodic table', 'Flask', 'Erlenmeyer flask'], 'p'),
          ...T(['Pipette', 'Graduated cylinder', 'Centrifuge', 'Fume hood', 'Litmus paper'], 't'),
          ...T([
            'Test tube rack', 'Volumetric flask', 'Florence flask', 'Stirring rod', 'Glass rod',
            'Mortar and pestle', 'Crucible', 'Tongs', 'Crucible tongs', 'Ring stand', 'Burette',
            'Funnel', 'Filter paper', 'Dropper', 'Thermometer', 'Scale', 'Balance', 'Triple beam balance',
            'Analytical balance', 'Hot plate', 'Wash bottle', 'pH meter', 'pH strips', 'Scalpel',
            'Dissection tray', 'Forceps', 'Tweezers', 'Lab coat', 'Apron', 'Eyewash station',
            'Safety shower', 'Fire extinguisher', 'Fire blanket', 'Slides', 'Coverslips',
            'Distilled water', 'Buffer solution', 'Hydrochloric acid', 'Sodium hydroxide',
            'Phenolphthalein', 'Oscilloscope', 'Multimeter', 'Van de Graaff generator', 'Prism'
          ], 's'),
          ...T([
            'Spectrophotometer', 'Autoclave', 'Incubator', 'Inoculating loop', 'Desiccator',
            'Watch glass', 'Evaporating dish', 'Wire gauze', 'Clay triangle', 'Separatory funnel',
            'Buchner funnel', 'Condenser', 'Liebig condenser', 'Soxhlet extractor', 'Micropipette',
            'Gel electrophoresis rig', 'Thermal cycler', 'PCR machine', 'Calorimeter', 'Geiger counter'
          ], 'r'),
          ...T(['Kipp’s apparatus', 'Thiele tube', 'Eudiometer', 'Pycnometer', 'Dean-Stark trap'], 'd'),
          ['Broken glass disposal box', 'k', 'always one dropped beaker away!']
        ]
      },
      {
        id: 'r7',
        text: 'Name a famous mythical sword, hammer, or magical weapon',
        a: [
          ...T(['Excalibur', 'Mjolnir', 'Mjölnir', 'Stormbreaker', 'Lightsaber', 'Master Sword', 'Trident of Poseidon', 'Zeus\'s lightning bolt'], 'p'),
          ...T(['Anduril', 'Narsil', 'Sting', 'Glamdring', 'Kusanagi', 'Gungnir'], 't'),
          ...T([
            'Sword in the Stone', 'Caliburn', 'Riptide', 'Anaklusmos', 'Keyblade', 'Kingdom Key',
            'Buster Sword', 'Masamune', 'Frostmourne', 'Ashbringer', 'Energy Sword',
            'Leviathan Axe', 'Blades of Chaos', 'Golden Fleece? armor', 'Thyrsus',
            'Poseidon\'s trident', 'Hades\' helm? helm', 'Durandal', 'Joyeuse', 'Gram',
            'Balmung', 'Nothung', 'Tyrfing', 'Dainsleif', 'Hrunting', 'Naegling',
            'Tizona', 'Colada', 'Zulfiqar', 'Sharur', 'Harpe', 'Ruyi Jingu Bang',
            'Green Dragon Crescent Blade', 'Sudarshana Chakra', 'Vajra', 'Brahmastra',
            'Trishula', 'Gandiva', 'Elder Wand', 'Gryffindor\'s sword', 'Sword of Gryffindor'
          ].filter(x => !x.includes('?')), 's'),
          ...T([
            'Fragarach', 'Claiomh Solais', 'Gae Bulg', 'Gae Bolg', 'Lugh\'s spear',
            'Caladbolg', 'Caledfwlch', 'Crocea Mors', 'Vorpal Sword', 'Snicker-snack',
            'Muramasa', 'Honjo Masamune', 'Ame-no-Murakumo', 'Totsuka-no-Tsurugi',
            'Skofnung', 'Mistilteinn', 'Sumarbrander', 'Angurvadal', 'Hauteclere',
            'Almace', 'Curtana', 'Durendal', 'Chandrahas', 'Nandaka', 'Pinaka'
          ], 'r'),
          ...T(['Shamshir-e Zomorrodnegar', 'Totsuka-no-Tsurugi', 'Kogarasu Maru', 'Arondight'], 'd'),
          ['Excalipoor', 'k', 'deals 1 damage in Final Fantasy V unless thrown!']
        ]
      }
    ]
  },
  {
    id: 'archive-151',
    mode: 'archive',
    gameNumber: 151,
    title: 'Dive #151',
    date: '2026-12-13',
    rounds: [
      {
        id: 'r1',
        text: 'Name a green fruit or vegetable you commonly eat raw',
        a: [
          ...T(['Cucumber', 'Celery', 'Lettuce', 'Spinach', 'Avocado', 'Green apple', 'Kiwi', 'Green grapes', 'Lime', 'Green bell pepper', 'Broccoli'], 'p'),
          ...T(['Snap peas', 'Sugar snap peas', 'Jalapeno', 'Edamame', 'Arugula', 'Kale'], 't'),
          ...T([
            'Romaine', 'Iceberg lettuce', 'Butter lettuce', 'Spring mix', 'Watercress', 'Cabbage',
            'Green cabbage', 'Brussels sprouts', 'Bok choy', 'Zucchini', 'Pear', 'Green pear',
            'Honeydew', 'Honeydew melon', 'Guava', 'Starfruit', 'Carambola', 'Gooseberry',
            'Tomatillo', 'Green onion', 'Scallion', 'Chives', 'Cilantro', 'Parsley', 'Basil',
            'Mint', 'Dill', 'Snow peas', 'English peas', 'Green beans', 'Asparagus', 'Fennel',
            'Kohlrabi', 'Jicama? white', 'Chayote', 'Nopales', 'Seaweed', 'Microgreens'
          ].filter(x => !x.includes('?')), 's'),
          ...T([
            'Feijoa', 'Pineapple guava', 'Soursop', 'Cherimoya', 'Custard apple', 'Pomelo',
            'Key lime', 'Finger lime', 'Purslane', 'Endive', 'Belgian endive', 'Escarole',
            'Frisee', 'Mache', 'Mizuna', 'Tatsoi', 'Sorrel', 'Samphire', 'Sea beans',
            'Cucamelon', 'Mouse melon', 'White sapote', 'Ambarella', 'June plum'
          ], 'r'),
          ...T(['Gherkin', 'Kaffir lime', 'Serrano pepper', 'Poblano', 'Shishito'], 'd'),
          ['Cucamelon', 'k', 'tastes like a cucumber dipped in lime!']
        ]
      },
      {
        id: 'r2',
        text: 'Name something you find in a hotel room',
        a: [
          ...T(['Bed', 'Pillows', 'TV', 'Television', 'Bible', 'Bible / Gideon Bible', 'Mini fridge', 'Towels', 'Soap', 'Shampoo', 'Hangers', 'Safe', 'Coffee maker'], 'p'),
          ...T(['Iron', 'Ironing board', 'Hair dryer', 'Bathrobe', 'Slippers', 'Key card'], 't'),
          ...T([
            'Remote control', 'Nightstand', 'Lamp', 'Desk', 'Chair', 'Armchair', 'Couch', 'Sofa bed',
            'Closet', 'Luggage rack', 'Full-length mirror', 'Blackout curtains', 'Thermostat',
            'Smoke detector', 'Sprinkler', 'Peephole', 'Deadbolt', 'Door chain', 'Do Not Disturb sign',
            'Room service menu', 'Telephone', 'Notepad', 'Pen', 'Stationery', 'Ice bucket',
            'Plastic cups', 'Glassware', 'Tea bags', 'Kettle', 'Microwave', 'Conditioner',
            'Body wash', 'Lotion', 'Shower cap', 'Vanity kit', 'Cotton swabs', 'Tissue box',
            'Toilet paper', 'Bathtub', 'Scale', 'Shoe shine mitt', 'Sewing kit', 'Laundry bag'
          ], 's'),
          ...T([
            'Minibar', 'Trouser press', 'Corby trouser press', 'Keurig', 'Nespresso machine',
            'USB outlet', 'Alarm clock radio', 'Luggage bench', 'Bidet', 'Makeup mirror',
            'Magnifying mirror', 'Rain showerhead', 'Valet stand', 'Evacuation map', 'Book of Mormon'
          ], 'r'),
          ...T(['Gideon Bible', 'Trouser press', 'Pant press', 'Welcome folio'], 'd'),
          ['Mini-bar sensor tray', 'k', 'breathe near the cashews and get billed $14!']
        ]
      },
      {
        id: 'r3',
        text: 'Name a famous detective or sleuth in fiction',
        a: [
          ...T(['Sherlock Holmes', 'Batman', 'Scooby-Doo', 'Velma', 'Inspector Gadget', 'Nancy Drew', 'Hardy Boys', 'Hercule Poirot', 'Benoit Blanc'], 'p'),
          ...T(['Columbo', 'Miss Marple', 'Inspector Clouseau', 'Dick Tracy', 'Sam Spade'], 't'),
          ...T([
            'Philip Marlowe', 'Adrian Monk', 'Shawn Spencer', 'Veronica Mars', 'Jessica Fletcher',
            'Encyclopedia Brown', 'Harriet the Spy', 'Detective Conan', 'Jimmy Kudo', 'L',
            'L Lawliet', 'Kogoro Mouri', 'Tintin', 'C. Auguste Dupin', 'Father Brown',
            'Nero Wolfe', 'Perry Mason', 'Dirk Gently', 'Harry Bosch', 'Jack Reacher',
            'Lisbeth Salander', 'Mikael Blomkvist', 'Clarice Starling', 'Dale Cooper',
            'Rust Cohle', 'Fox Mulder', 'Dana Scully', 'Jake Peralta', 'Rosa Diaz',
            'Olivia Benson', 'Elliot Stabler', 'McGruff the Crime Dog', 'Basil of Baker Street',
            'Judy Hopps', 'Nick Wilde', 'Pikachu', 'Detective Pikachu', 'Cole Phelps',
            'Professor Layton', 'Phoenix Wright', 'Batman (Bruce Wayne)', 'The Question',
            'Rorschach', 'John Constantine', 'Harry Dresden', 'Carmen Sandiego? thief'
          ].filter(x => !x.includes('?')), 's'),
          ...T([
            'Jules Maigret', 'Kurt Wallander', 'Cormoran Strike', 'Harry Hole',
            'Kinsey Millhone', 'V.I. Warshawski', 'Easy Rawlins', 'Charlie Chan',
            'Nick Charles', 'Nora Charles', 'Mike Hammer', 'Travis McGee', 'Spenser',
            'Elvis Cole', 'Myron Bolitar', 'Alex Cross', 'Kay Scarpetta', 'Lincoln Rhyme',
            'Tempe Brennan', 'Patrick Jane', 'Richard Castle', 'Kate Beckett',
            'Luther', 'John Luther', 'Alec Hardy', 'Ellie Miller', 'Sarah Lund',
            'Saga Noren', 'Endeavour Morse', 'Inspector Morse', 'Chief Inspector Barnaby',
            'Cadfael', 'Brother Cadfael', 'Judge Dee', 'Lord Peter Wimsey'
          ], 'r'),
          ...T(['Dupin', 'Monsieur Lecoq', 'Gideon Fell', 'Ellery Queen', 'Philo Vance', 'Precious Ramotswe'], 'd'),
          ['Harrier Du Bois', 'k', 'Disco Elysium’s finest amnesiac detective!']
        ]
      },
      {
        id: 'r4',
        text: 'Name a famous river in Asia',
        a: [
          ...T(['Yangtze', 'Yellow River', 'Ganges', 'Indus', 'Mekong', 'Tigris', 'Euphrates', 'Jordan River'], 'p'),
          ...T(['Brahmaputra', 'Irrawaddy', 'Amur', 'Ob', 'Yenisei', 'Lena'], 't'),
          ...T([
            'Pearl River', 'Zhujiang', 'Xi River', 'Han River', 'Nakdong River',
            'Shinano River', 'Tone River', 'Yodo River', 'Sumida River', 'Chao Phraya',
            'Salween', 'Red River', 'Song Hong', 'Yamuna', 'Godavari', 'Krishna',
            'Narmada', 'Kaveri', 'Sutlej', 'Ravi', 'Chenab', 'Jhelum', 'Beas',
            'Padma', 'Meghna', 'Hooghly', 'Mahaweli', 'Kabul River', 'Amu Darya',
            'Syr Darya', 'Ural River', 'Volga? Europe', 'Kolyma', 'Indigirka', 'Kura', 'Aras'
          ].filter(x => !x.includes('?')), 's'),
          ...T([
            'Tarim River', 'Liao River', 'Hai River', 'Huai River', 'Min River',
            'Qiantang River', 'Songhua River', 'Yalu River', 'Tumen River', 'Tamsui River',
            'Pasig River', 'Cagayan River', 'Kapuas', 'Mahakam', 'Rajang', 'Musi',
            'Solo River', 'Brantas', 'Chindwin', 'Sittaung', 'Shatt al-Arab', 'Karun',
            'Orontes', 'Litani', 'Helmand', 'Ili River', 'Irtysh', 'Angara', 'Tunguska', 'Aldan'
          ], 'r'),
          ...T(['Sarasvati', 'Oxus', 'Jaxartes', 'Ghaghara', 'Kosi', 'Gandaki'], 'd'),
          ['Kallada River', 'k', 'deep cut flowing straight through Kerala!']
        ]
      },
      {
        id: 'r5',
        text: 'Name an ingredient commonly found in sushi',
        a: [
          ...T(['Rice', 'Sushi rice', 'Salmon', 'Tuna', 'Avocado', 'Cucumber', 'Seaweed', 'Nori', 'Crab', 'Imitation crab', 'Shrimp', 'Wasabi', 'Soy sauce', 'Ginger'], 'p'),
          ...T(['Eel', 'Unagi', 'Tobiko', 'Masago', 'Ikura', 'Cream cheese', 'Spicy mayo'], 't'),
          ...T([
            'Yellowtail', 'Hamachi', 'Amberjack', 'Mackerel', 'Saba', 'Octopus', 'Tako',
            'Squid', 'Ika', 'Scallop', 'Hotate', 'Uni', 'Sea urchin', 'Tamago', 'Egg',
            'Tofu', 'Inari', 'Otoro', 'Chutoro', 'Bluefin tuna', 'Albacore', 'Snapper',
            'Red snapper', 'Tai', 'Halibut', 'Flounder', 'Hirame', 'Tempura', 'Tempura shrimp',
            'Soft-shell crab', 'Prawn', 'Ebi', 'Amaebi', 'Sweet shrimp', 'Surf clam', 'Hokkigai',
            'Flying fish roe', 'Salmon roe', 'Smelt roe', 'Sesame seeds', 'Rice vinegar',
            'Mirin', 'Sugar', 'Salt', 'Pickled ginger', 'Gari', 'Daikon', 'Takuan',
            'Shiso', 'Perilla', 'Green onion', 'Scallion', 'Mango', 'Kani', 'Sriracha'
          ], 's'),
          ...T([
            'Anago', 'Saltwater eel', 'Kohada', 'Gizzard shad', 'Engawa', 'Fluke fin',
            'Kanpachi', 'Shima aji', 'Striped jack', 'Aji', 'Horse mackerel', 'Sardine', 'Iwashi',
            'Sayori', 'Halfbeak', 'Botan ebi', 'Kuruma ebi', 'Geoduck', 'Mirugai', 'Akagai',
            'Ark shell', 'Torigai', 'Cockle', 'Kazunoko', 'Herring roe', 'Ankimo', 'Monkfish liver',
            'Shirako', 'Natto', 'Kanpyo', 'Dried gourd', 'Kamaboko', 'Umeboshi', 'Yuzu kosho'
          ], 'r'),
          ...T(['Nodoguro', 'Blackthroat seaperch', 'Karasumi', 'Konowata'], 'd'),
          ['Tamagoyaki', 'k', 'rolled omelette perfection at the sushi bar!']
        ]
      },
      {
        id: 'r6',
        text: 'Name a famous building or skyscraper in New York City',
        a: [
          ...T(['Empire State Building', 'Chrysler Building', 'One World Trade Center', 'Freedom Tower', 'Rockefeller Center', 'Flatiron Building', '30 Rock'], 'p'),
          ...T(['Edge', 'Hudson Yards', 'The Vessel', 'Summit One Vanderbilt', 'Woolworth Building'], 't'),
          ...T([
            'Chrysler Building', '30 Rockefeller Plaza', 'Top of the Rock', 'Grand Central Terminal',
            'Grand Central', 'Madison Square Garden', 'MSG', 'Carnegie Hall', 'Radio City Music Hall',
            'Metropolitan Museum of Art', 'The Met', 'Guggenheim Museum', 'Solomon R. Guggenheim Museum',
            'United Nations Headquarters', 'UN Building', 'New York Public Library', 'Seagram Building',
            'Lever House', 'MetLife Building', 'Pan Am Building', 'Bank of America Tower',
            '432 Park Avenue', 'Central Park Tower', '111 West 57th Street', 'Steinway Tower',
            'One Vanderbilt', '30 Hudson Yards', 'Citigroup Center', '601 Lexington',
            'Woolworth Building', 'World Financial Center', 'Brookfield Place', 'The Oculus',
            'Chelsea Market', 'Dakota Building', 'The Dakota', 'Plaza Hotel', 'Waldorf Astoria',
            'St. Patrick\'s Cathedral', 'Trinity Church', 'Woolworth', 'Municipal Building',
            '40 Wall Street', 'Trump Building', 'Trump Tower', 'Time Warner Center', 'Hearst Tower',
            'New York Times Building', '70 Pine Street', '28 Liberty Street', 'Barclays Center'
          ], 's'),
          ...T([
            'Equitable Building', 'Singer Building', 'American Radiator Building', 'Barclay-Vesey Building',
            'Chanin Building', 'Fred F. French Building', 'Fuller Building', 'General Electric Building',
            '570 Lexington', '550 Madison', 'AT&T Building', 'Sony Tower', 'Daily News Building',
            'Conde Nast Building', '4 Times Square', 'One57', '53W53', 'Brooklyn Tower',
            'Williamsburgh Savings Bank Tower', 'One Worldwide Plaza', 'Ansonia', 'San Remo', 'Beresford', 'Eldorado'
          ], 'r'),
          ...T(['Bayard-Condict Building', 'McGraw-Hill Building', 'Starrett-Lehigh Building'], 'd'),
          ['One57', 'k', 'Billionaires’ Row pioneer!']
        ]
      },
      {
        id: 'r7',
        text: 'Name a board game that does NOT use dice',
        a: [
          ...T(['Chess', 'Checkers', 'Scrabble', 'Candy Land', 'Go', 'Connect 4', 'Connect Four', 'Battleship', 'Chess', 'Guess Who?', 'Othello'], 'p'),
          ...T(['Ticket to Ride', 'Codenames', 'Pandemic', 'Azul', 'Chess'], 't'),
          ...T([
            'Carcassonne', 'Dominion', '7 Wonders', 'Splendor', 'Wingspan', 'Terraforming Mars',
            'Scythe', 'Agricola', 'Puerto Rico', 'Concordia', 'Power Grid', 'Brass: Birmingham',
            'Gloomhaven', 'Spirit Island', 'Root', 'Chess', 'Shogi', 'Xiangqi', 'Chinese Checkers',
            'Mancala', 'Nine Men\'s Morris', 'Stratego', 'Mastermind', 'Chutes and Ladders? spinner',
            'Twister? spinner', 'The Game of Life? spinner', 'Hungry Hungry Hippos', 'Operation',
            'Perfection', 'Jenga', 'Uno? card game', 'Bananagrams', 'Boggle? timer/letters',
            'Pictionary', 'Taboo', 'Scattergories', 'Dixit', 'Mysterium', 'Wavelength', 'Just One',
            'Telestrations', 'Concept', 'Hanabi', 'The Crew', 'Love Letter', 'Coup', 'Avalon',
            'Secret Hitler', 'Werewolf', 'Mafia', 'Hive', 'Abalone', 'Quoridor', 'Santorini',
            'Tak', 'Blokus', 'Patchwork', 'Cascadia', 'Calico', 'Klask', 'Crokinole', 'Carrom', 'Chess'
          ].filter(x => !x.includes('?')), 's'),
          ...T([
            'Tigris & Euphrates', 'El Grande', 'Hansa Teutonica', 'Caylus', 'Viticulture',
            'Barrage', 'Ark Nova', 'Dune: Imperium', 'Lost Ruins of Arnak', 'Heat: Pedal to the Metal',
            'Food Chain Magnate', 'Age of Steam', '1830', 'Diplomacy', 'Go', 'Hex', 'Tsuro',
            'Sheriff of Nottingham', 'Modern Art', 'For Sale', 'High Society', 'Ra',
            'Through the Desert', 'Samurai', 'Taj Mahal', 'Chinatown', 'Bohnanza', 'No Thanks!'
          ], 'r'),
          ...T(['Hnefatafl', 'Royal Game of Ur? dice', 'Senet? sticks', 'Rithmomachia', 'Patolli? beans'].filter(x => !x.includes('?')), 'd'),
          ['Diplomacy', 'k', 'pure negotiation—no dice to blame for your betrayal!']
        ]
      }
    ]
  }
];

export const MORE_UNLIMITED_GAMES: KrillionGameSet[] = [
  {
    id: 'unlimited-28',
    mode: 'unlimited',
    gameNumber: 28,
    title: 'Unlimited #28',
    rounds: [
      {
        id: 'r1',
        text: 'Name a famous cartoon cat',
        a: [
          ...T(['Tom', 'Tom Cat', 'Garfield', 'Sylvester', 'Hello Kitty', 'Felix the Cat', 'Cheshire Cat', 'Tigger', 'Simba', 'Meowth', 'Puss in Boots'], 'p'),
          ...T(['Nermal', 'Top Cat', 'Hobbes', 'Pink Panther', 'Figaro'], 't'),
          ...T([
            'Gumball', 'Gumball Watterson', 'Nicole Watterson', 'Doraemon', 'Jiji', 'Luna',
            'Artemis', 'Salem', 'Salem Saberhagen', 'Scratchy', 'Snowball II', 'Mr. Whiskers',
            'Heathcliff', 'Stimpy', 'Ren? chihuahua', 'CatDog', 'Duchess', 'Thomas O\'Malley',
            'Marie', 'Berlioz', 'Toulouse', 'Bagheera', 'Shere Khan', 'Scar', 'Mufasa',
            'Nala', 'Sarabi', 'Lucifer', 'Oliver', 'Pete', 'Peg-Leg Pete', 'Penelope Pussycat',
            'Sylvester Jr.', 'Bucky Katt', 'Eek! The Cat', 'Swat Kats', 'Snagglepuss',
            'ThunderCats', 'Lion-O', 'Cheetara', 'Panthro', 'Chi', 'Mew', 'Mewtwo', 'Espeon',
            'Umbreon', 'Sprigatito', 'Torracat', 'Princess Carolyn', 'Cake', 'Cake the Cat', 'Happy'
          ].filter(x => !x.includes('?')), 's'),
          ...T([
            'Krazy Kat', 'Fritz the Cat', 'Blacksad', 'Bakeneko', 'Kuroneko', 'Baron Humbert von Gikkingen',
            'Muta', 'Catbus', 'Nekobasu', 'Oggy', 'Claude Cat', 'Pussyfoot', 'Marc Antony\'s Pussyfoot',
            'Raja? tiger', 'Spot? no', 'Mittens', 'Chococat', 'Badtz-Maru? penguin', 'Nyanko-sensei', 'Madara'
          ].filter(x => !x.includes('?')), 'r'),
          ...T(['Cait Sith', 'Klonoa? cabbit', 'Riff Raff', 'Mungo', 'Mekhane? no'].filter(x => !x.includes('?')), 'd'),
          ['Catbus', 'k', '12 legs, headlights for eyes, straight to Totoro!']
        ]
      },
      {
        id: 'r2',
        text: 'Name something you plug into a wall outlet',
        a: [
          ...T(['Phone charger', 'Charger', 'Lamp', 'TV', 'Television', 'Microwave', 'Toaster', 'Refrigerator', 'Fridge', 'Vacuum', 'Vacuum cleaner', 'Fan', 'Hair dryer'], 'p'),
          ...T(['Power strip', 'Extension cord', 'Nightlight', 'Air fryer', 'Coffee maker'], 't'),
          ...T([
            'Laptop charger', 'Computer', 'Desktop computer', 'Monitor', 'Printer', 'Router',
            'Modem', 'Gaming console', 'PlayStation', 'Xbox', 'Nintendo Switch', 'Speaker',
            'Air conditioner', 'Space heater', 'Humidifier', 'Dehumidifier', 'Air purifier',
            'Blender', 'Food processor', 'Mixer', 'Stand mixer', 'Kettle', 'Electric kettle',
            'Rice cooker', 'Slow cooker', 'Crock-Pot', 'Instant Pot', 'Waffle maker',
            'Sandwich press', 'Panini press', 'Dishwasher', 'Washing machine', 'Dryer',
            'Iron', 'Steamer', 'Curling iron', 'Flat iron', 'Straightener', 'Electric razor',
            'Electric toothbrush', 'Waterpik', 'Alarm clock', 'Radio', 'Record player',
            'Turntable', 'Guitar amp', 'Christmas lights', 'String lights', 'Sewing machine',
            'Treadmill', 'Heating pad', 'Electric blanket', 'Paper shredder', 'Aquarium filter'
          ], 's'),
          ...T([
            'Solder iron', 'Soldering iron', 'Glue gun', 'Hot glue gun', '3D printer',
            'Kiln', 'Sous vide circulator', 'Dehydrator', 'Bread machine', 'Ice cream maker',
            'CPAP machine', 'Nebulizer', 'Baby monitor', 'White noise machine', 'Wax warmer',
            'Oil diffuser', 'Surge protector', 'UPS', 'Uninterruptible power supply', 'EV charger',
            'Deep freezer', 'Wine fridge', 'Espresso machine', 'Grinder', 'Belt sander', 'Drill charger'
          ], 'r'),
          ...T(['Oscilloscope', 'Van de Graaff generator', 'Theremin', 'Tesla coil', 'Variac'], 'd'),
          ['Theremin', 'k', 'plug it in and wave your hands in the deep!']
        ]
      },
      {
        id: 'r3',
        text: 'Name a country whose capital city begins with the letter S',
        a: [
          ...T(['South Korea', 'Seoul', 'Sweden', 'Stockholm', 'Chile', 'Santiago', 'Singapore', 'Bulgaria', 'Sofia'], 'p'),
          ...T(['Bosnia and Herzegovina', 'Sarajevo', 'El Salvador', 'San Salvador', 'San Marino'], 't'),
          ...T([
            'North Macedonia', 'Skopje', 'Dominican Republic', 'Santo Domingo', 'Costa Rica', 'San Jose',
            'Sao Tome and Principe', 'São Tomé', 'Sao Tome',
            'Grenada', 'St. George\'s', 'Saint George\'s', 'Fiji', 'Suva', 'Bolivia', 'Sucre',
            'Sri Lanka', 'Sri Jayawardenepura Kotte', 'Yemen', 'Sanaa', 'Sana\'a'
          ], 's'),
          ...T([
            'South Korea', 'Sweden', 'Chile', 'Singapore', 'Bulgaria', 'Bosnia and Herzegovina',
            'El Salvador', 'San Marino', 'North Macedonia', 'Dominican Republic', 'Costa Rica',
            'Sao Tome and Principe', 'Fiji', 'Bolivia', 'Sri Lanka', 'Yemen', 'Grenada'
          ], 'r'),
          ...T(['São Tomé and Príncipe', 'San Marino', 'South Korea', 'El Salvador', 'North Macedonia', 'Yemen'], 'd'),
          ['Sri Lanka (Sri Jayawardenepura Kotte)', 'k', 'one of the longest capital names on Earth!']
        ]
      },
      {
        id: 'r4',
        text: 'Name a type of hat or headwear',
        a: [
          ...T(['Baseball cap', 'Cap', 'Beanie', 'Fedora', 'Cowboy hat', 'Sombrero', 'Top hat', 'Beret', 'Bucket hat', 'Sun hat', 'Crown', 'Helmet'], 'p'),
          ...T(['Fez', 'Ushanka', 'Trilby', 'Bowler', 'Derby', 'Panama hat'], 't'),
          ...T([
            'Snapback', 'Trucker hat', 'Dad hat', 'Visor', 'Sun visor', 'Newsboy cap',
            'Flat cap', 'Ivy cap', 'Boater', 'Straw hat', 'Pork pie hat', 'Homburg',
            'Deerstalker', 'Hard hat', 'Bike helmet', 'Chef\'s hat', 'Toque', 'Graduation cap',
            'Mortarboard', 'Sailor hat', 'Captain\'s hat', 'Pirate hat', 'Tricorne', 'Bicorne',
            'Stetson', 'Ten-gallon hat', 'Pith helmet', 'Safari hat', 'Boonie hat', 'Balaclava',
            'Ski mask', 'Headband', 'Bandana', 'Turban', 'Hijab', 'Kippah', 'Yarmulke',
            'Tam o\'shanter', 'Glengarry', 'Kepi', 'Shako', 'Bearskin', 'Pickelhaube',
            'Biretta', 'Mitre', 'Zucchetto', 'Tiara', 'Fascinator', 'Pillbox hat', 'Cloche', 'Bonnet'
          ], 's'),
          ...T([
            'Akubra', 'Coon-skin cap', 'Coonskin cap', 'Phrygian cap', 'Liberty cap',
            'Tyrolean hat', 'Chullo', 'Kufi', 'Taqiyah', 'Karakuł', 'Papakha', 'Kalpak',
            'Songkok', 'Peci', 'Nón lá', 'Conical hat', 'Kasa', 'Sugegasa', 'Jingasa',
            'Gat', 'Dastar', 'Pagri', 'Keffiyeh', 'Ghutra', 'Agal', 'Capirote', 'Chaperon', 'Wimple', 'Hennin'
          ], 'r'),
          ...T(['Montera', 'Barretina', 'Busby', 'Czapka', 'Rogatywka', 'Kabuto'], 'd'),
          ['Bearskin', 'k', 'tall, furry, and standing guard at Buckingham Palace!']
        ]
      },
      {
        id: 'r5',
        text: 'Name a famous dog breed',
        a: [
          ...T(['Golden Retriever', 'Labrador Retriever', 'Labrador', 'German Shepherd', 'French Bulldog', 'Bulldog', 'Poodle', 'Beagle', 'Pug', 'Chihuahua', 'Dachshund', 'Husky', 'Siberian Husky', 'Corgi', 'Dalmatian'], 'p'),
          ...T(['Shiba Inu', 'Australian Shepherd', 'Border Collie', 'Shih Tzu', 'Yorkie', 'Yorkshire Terrier'], 't'),
          ...T([
            'Rottweiler', 'Boxer', 'Doberman', 'Great Dane', 'Pomeranian', 'Boston Terrier',
            'Cavalier King Charles Spaniel', 'Cocker Spaniel', 'Springer Spaniel', 'Miniature Schnauzer',
            'Standard Schnauzer', 'Basset Hound', 'Bloodhound', 'Greyhound', 'Whippet', 'Italian Greyhound',
            'Bernese Mountain Dog', 'Saint Bernard', 'Newfoundland', 'Great Pyrenees', 'Samoyed',
            'Alaskan Malamute', 'Chow Chow', 'Akita', 'Shar Pei', 'Lhasa Apso', 'Maltese', 'Bichon Frise',
            'Havanese', 'Papillon', 'Jack Russell Terrier', 'Bull Terrier', 'Pit Bull',
            'American Staffordshire Terrier', 'Staffordshire Bull Terrier', 'Cane Corso', 'Mastiff',
            'English Mastiff', 'Bullmastiff', 'Weimaraner', 'Vizsla', 'Pointer', 'Setter', 'Irish Setter',
            'Collie', 'Rough Collie', 'Shetland Sheepdog', 'Sheltie', 'Old English Sheepdog',
            'Australian Cattle Dog', 'Blue Heeler', 'Pembroke Welsh Corgi', 'Cardigan Welsh Corgi',
            'Afghan Hound', 'Borzoi', 'Saluki', 'Basenji', 'Rhodesian Ridgeback', 'Scottish Terrier',
            'West Highland White Terrier', 'Westie', 'Airedale Terrier', 'Cairn Terrier', 'Fox Terrier',
            'Brussels Griffon', 'Chinese Crested', 'Cockerpoo? mix', 'Goldendoodle? mix', 'Labradoodle? mix'
          ].filter(x => !x.includes('?')), 's'),
          ...T([
            'Xoloitzcuintli', 'Xolo', 'Azawakh', 'Sloughi', 'Norwegian Lundehund', 'Lagotto Romagnolo',
            'Komondor', 'Puli', 'Kuvasz', 'Mudi', 'Bergamasco', 'Briard', 'Beauceron', 'Bouvier des Flandres',
            'Schipperke', 'Keeshond', 'Eurasier', 'Leonberger', 'Tibetan Mastiff', 'Tibetan Terrier',
            'Coton de Tulear', 'Lowchen', 'Chinook', 'Catahoula Leopard Dog', 'Treeing Walker Coonhound',
            'Bluetick Coonhound', 'Plott Hound', 'Redbone Coonhound', 'Boykin Spaniel', 'Chesapeake Bay Retriever',
            'Nova Scotia Duck Tolling Retriever', 'Flat-Coated Retriever', 'Curly-Coated Retriever', 'Pharaoh Hound'
          ], 'r'),
          ...T(['Karelian Bear Dog', 'Otterhound', 'Dandie Dinmont Terrier', 'Skye Terrier', 'Cirneco dell\'Etna'], 'd'),
          ['Norwegian Lundehund', 'k', 'six toes per foot and elastic shoulders for puffin cliffs!']
        ]
      },
      {
        id: 'r6',
        text: 'Name a chemical element whose symbol does NOT match its English first letter',
        a: [
          ...T(['Gold', 'Silver', 'Iron', 'Sodium', 'Potassium', 'Mercury', 'Lead', 'Copper'], 'p'),
          ...T(['Tin', 'Tungsten'], 't'),
          ...T(['Sodium', 'Potassium', 'Iron', 'Copper', 'Silver', 'Tin', 'Antimony', 'Tungsten', 'Gold', 'Mercury', 'Lead'], 's'),
          ...T(['Natrium', 'Kalium', 'Ferrum', 'Cuprum', 'Argentum', 'Stannum', 'Stibium', 'Wolfram', 'Aurum', 'Hydrargyrum', 'Plumbum'], 'r'),
          ...T(['Antimony', 'Stibium'], 'd'),
          ['Wolfram (Tungsten)', 'k', 'named after wolframite ore—W on the periodic table!']
        ]
      },
      {
        id: 'r7',
        text: 'Name a famous monster or creature from folklore or mythology',
        a: [
          ...T(['Dragon', 'Vampire', 'Werewolf', 'Bigfoot', 'Loch Ness Monster', 'Nessie', 'Unicorn', 'Phoenix', 'Mermaid', 'Cyclops', 'Minotaur', 'Medusa', 'Centaur', 'Kraken', 'Yeti'], 'p'),
          ...T(['Chupacabra', 'Mothman', 'Banshee', 'Wendigo', 'Kitsune'], 't'),
          ...T([
            'Griffin', 'Gryphon', 'Sphinx', 'Pegasus', 'Cerberus', 'Hydra', 'Chimera', 'Gorgon',
            'Harpy', 'Siren', 'Satyr', 'Faun', 'Nymph', 'Dryad', 'Basilisk', 'Cockatrice',
            'Manticore', 'Golem', 'Djinn', 'Genie', 'Ifrit', 'Ghoul', 'Zombie',
            'Ghost', 'Poltergeist', 'Demon', 'Imp', 'Goblin', 'Troll', 'Ogre', 'Giant',
            'Elf', 'Fairy', 'Pixie', 'Sprite', 'Leprechaun', 'Gnome', 'Dwarf', 'Gremlin',
            'Gargoyle', 'Roc', 'Thunderbird', 'Quetzalcoatl', 'Jersey Devil', 'Sasquatch',
            'Abominable Snowman', 'Skinwalker', 'Jackalope', 'Hippogriff',
            'Kelpie', 'Selkie', 'Kappa', 'Tengu', 'Oni', 'Tanuki', 'Jorogumo',
            'Qilin', 'Kirin', 'Nine-tailed fox', 'Garuda', 'Naga', 'Rakshasa', 'Asura',
            'Jormungandr', 'Fenrir', 'Sleipnir', 'Draugr', 'Valkyrie', 'Nuckelavee', 'Baba Yaga'
          ], 's'),
          ...T([
            'Bunyip', 'Drop bear', 'Yowie', 'Mokele-mbembe', 'Tikoloshe', 'Asanbosam',
            'Impundulu', 'Popobawa', 'Aswang', 'Manananggal', 'Tikbalang', 'Kapre',
            'Pontianak', 'Kuntilanak', 'Penanggalan', 'Toyol', 'Ahool', 'Orang Pendek',
            'Mapinguari', 'Cadejo', 'El Silbon', 'La Llorona', 'Encantado', 'Boto',
            'Curupira', 'Saci', 'Cuca', 'Puca', 'Pooka', 'Dullahan', 'Headless Horseman',
            'Redcap', 'Bogeyman', 'Boggart', 'Brownie', 'Knocker', 'Barghest', 'Black Shuck',
            'Spriggan', 'Cait Sith', 'Cu Sith', 'Grootslang', 'Ammit', 'Serpopard', 'Anzu',
            'Lamassu', 'Shedu', 'Humbaba', 'Simurgh', 'Alkonost', 'Gamayun', 'Sirin',
            'Leshy', 'Domovoy', 'Vodyanoy', 'Rusalka', 'Kikimora', 'Strzyga', 'Vukodlak',
            'Bukavac', 'Drekar', 'Lindworm', 'Wyvern', 'Tarasque', 'Beast of Gevaudan',
            'Dahu', 'Wolpertinger', 'Skvader', 'Hodag', 'Squonk', 'Snallygaster', 'Flatwoods Monster',
            'Fresno Nightcrawler', 'Loveland Frog', 'Skunk Ape', 'Mongolian Death Worm', 'Almas', 'Yeren'
          ], 'r'),
          ...T(['Camahueto', 'Chonchon', 'Tatzelwurm', 'Peluda', 'Catoblepas', 'Bonnacon', 'Questing Beast'], 'd'),
          ['Bonnacon', 'k', 'medieval myth creature whose defense mechanism was scorching dung!']
        ]
      }
    ]
  },
  {
    id: 'unlimited-29',
    mode: 'unlimited',
    gameNumber: 29,
    title: 'Unlimited #29',
    rounds: [
      {
        id: 'r1',
        text: 'Name a type of cookie or biscuit',
        a: [
          ...T(['Chocolate chip', 'Oatmeal raisin', 'Sugar cookie', 'Peanut butter', 'Snickerdoodle', 'Oreo', 'Gingerbread', 'Shortbread', 'Macaron', 'Macaroon'], 'p'),
          ...T(['Biscotti', 'Stroopwafel', 'Speculoos', 'Gingersnap', 'Fortune cookie'], 't'),
          ...T([
            'M&M cookie', 'White chocolate macadamia', 'Double chocolate', 'Molasses cookie',
            'Black and white cookie', 'Linzer cookie', 'Thumbprint cookie', 'Jam thumbprint',
            'Pinwheel cookie', 'Checkered cookie', 'Butter cookie', 'Danish butter cookie',
            'Ladyfinger', 'Savoiardi', 'Madeleine', 'Amaretti', 'Pizzelle', 'Pfeffernusse',
            'Lebkuchen', 'Spritz cookie', 'Rugelah', 'Hamantaschen', 'Alfajor', 'Alfajores',
            'Polvoron', 'Mexican wedding cookie', 'Snowball cookie', 'Russian tea cake',
            'Hobnob', 'Digestive', 'Chocolate digestive', 'Rich Tea', 'Jammie Dodger',
            'Bourbon biscuit', 'Custard cream', 'Ginger nut', 'Garibaldi', 'Biscoff',
            'Lotus Biscoff', 'Chips Ahoy', 'Nutter Butter', 'Fig Newton', 'Graham cracker',
            'Animal cracker', 'Vanilla wafer', 'Nilla wafer', 'Milano', 'Thin Mint',
            'Samoa', 'Caramel deLite', 'Tagalong', 'Do-si-do', 'Trefoil', 'Monster cookie', 'No-bake cookie'
          ], 's'),
          ...T([
            'Florentine', 'Tuile', 'Langue de chat', 'Palmier', 'Sable', 'Sablé', 'Galette',
            'Canestrelli', 'Ricciarelli', 'Baci di dama', 'Krumkake', 'Rosette', 'Sandbakelse',
            'Pepparkakor', 'Springerle', 'Zimtsterne', 'Vanillekipferl', 'Kolaczki', 'Rugelach',
            'Mandelbrot', 'Maamoul', 'Kahk', 'Ghoriba', 'Nan-e Nokhodchi', 'Nankhatai',
            'Parle-G', 'Anzac biscuit', 'Tim Tam', 'Kingston', 'Monte Carlo', 'Kourabiedes',
            'Melomakarona', 'Shiroi Koibito', 'Biscuit Rose de Reims'
          ], 'r'),
          ...T(['Oatcake', 'Aberffraw biscuit', 'Goosnargh cake', 'Shrewsbury cake', 'Cuccidati'], 'd'),
          ['Anzac biscuit', 'k', 'golden syrup and oats baked to survive halfway across the globe!']
        ]
      },
      {
        id: 'r2',
        text: 'Name a classic arcade video game from the 1970s or 1980s',
        a: [
          ...T(['Pac-Man', 'Ms. Pac-Man', 'Donkey Kong', 'Space Invaders', 'Galaga', 'Pong', 'Asteroids', 'Frogger', 'Centipede', 'Tetris'], 'p'),
          ...T(['Joust', 'Dig Dug', 'Q*bert', 'Paperboy'], 't'),
          ...T([
            'Galaxian', 'Defender', 'Stargate', 'Robotron: 2084', 'Tempest', 'Missile Command',
            'Breakout', 'Arkanoid', 'Donkey Kong Jr.', 'Mario Bros.', 'Punch-Out!!',
            'Out Run', 'OutRun', 'Pole Position', 'Spy Hunter', 'Hang-On', 'After Burner',
            'Double Dragon', 'Golden Axe', 'Altered Beast', 'Final Fight', 'Street Fighter',
            'Ghosts \'n Goblins', 'Ghouls \'n Ghosts', 'Contra', 'Castlevania', 'Gradius',
            'R-Type', '1942', '1943', 'Xevious', 'Zaxxon', 'Moon Patrol', 'BurgerTime',
            'Tapper', 'Root Beer Tapper', 'Marble Madness', 'Gauntlet', 'Rampage',
            'Dragon\'s Lair', 'Space Ace', 'Tron', 'Discs of Tron', 'Sinistar', 'Berzerk',
            'Bubble Bobble', 'Rainbow Islands', 'Track & Field', 'Punch-Out',
            'Elevator Action', 'Kung-Fu Master', 'Shinobi', 'Strider', 'Ninja Gaiden', 'Bionic Commando',
            'Ikari Warriors', 'Commando', 'Guerrilla War', 'Operation Wolf', 'Time Pilot', 'Gyruss',
            'Qix', 'Klax', 'Millipede', 'Battlezone', 'Star Wars', 'Phoenix'
          ], 's'),
          ...T([
            'Computer Space', 'Galaxy Game', 'Death Race', 'Night Driver', 'Sprint 2', 'Sea Wolf',
            'Lunar Lander', 'Gravitar', 'Space Duel', 'Major Havoc', 'Crystal Castles', 'Food Fight',
            'Peter Pack Rat', 'Toobin\'', '720°', 'A.P.B.', 'Vindicators', 'S.T.U.N. Runner',
            'Hard Drivin\'', 'Karate Champ', 'Yie Ar Kung-Fu', 'Renegade',
            'Mappy', 'Rally-X', 'New Rally-X', 'Bosconian', 'Libble Rabble', 'The Tower of Druaga',
            'Sky Kid', 'Rolling Thunder', 'Wonder Boy', 'Fantasy Zone', 'Space Harrier', 'Super Hang-On',
            'Solomon\'s Key', 'Rygar', 'Bomb Jack', 'Mr. Do!', 'Pengo', 'Congo Bongo', 'Choplifter',
            'Lode Runner', 'Wizard of Wor', 'Gorf', 'Venture', 'Mouse Trap', 'Pepper II', 'Lady Bug'
          ], 'r'),
          ...T(['I, Robot', 'Quantum', 'Eliminator', 'Satan\'s Hollow', 'Timber', 'Krull'], 'd'),
          ['I, Robot (1984)', 'k', 'first arcade cabinet with flat-shaded 3D polygons!']
        ]
      },
      {
        id: 'r3',
        text: 'Name something commonly found inside a toolbox',
        a: [
          ...T(['Hammer', 'Screwdriver', 'Wrench', 'Pliers', 'Tape measure', 'Utility knife', 'Box cutter', 'Drill', 'Level', 'Allen wrench', 'Hex key', 'Saw', 'Screws', 'Nails'], 'p'),
          ...T(['Ratchet', 'Socket wrench', 'Stud finder', 'Channel locks', 'Wire strippers', 'Duct tape'], 't'),
          ...T([
            'Phillips screwdriver', 'Flathead screwdriver', 'Crescent wrench', 'Adjustable wrench',
            'Socket set', 'Needle-nose pliers', 'Locking pliers', 'Vise-Grips', 'Slip-joint pliers',
            'Lineman\'s pliers', 'Diagonal cutters', 'Wire cutters', 'Tin snips', 'Hacksaw',
            'Hand saw', 'Keyhole saw', 'Drywall saw', 'Rubber mallet', 'Ball-peen hammer',
            'Sledgehammer', 'Claw hammer', 'Chisel', 'Wood chisel', 'Cold chisel', 'Pry bar',
            'Crowbar', 'Cat\'s paw', 'Putty knife', 'Scraper', 'Paint scraper', 'Sandpaper',
            'File', 'Rasp', 'Caulk gun', 'Multimeter', 'Voltage tester', 'Flashlight', 'Headlamp',
            'Work gloves', 'Safety glasses', 'Earplugs', 'Electrical tape', 'Teflon tape',
            'Painter\'s tape', 'Super glue', 'Wood glue', 'WD-40', 'Washers', 'Nuts', 'Bolts',
            'Drywall anchors', 'Zip ties', 'Cable ties', 'Clamps', 'C-clamp', 'Bar clamp',
            'Speed square', 'Combination square', 'Carpenter pencil', 'Chalk line', 'Plumb bob'
          ], 's'),
          ...T([
            'Torpedo level', 'Laser level', 'Torque wrench', 'Pipe wrench', 'Basin wrench',
            'Crowfoot wrench', 'Breaker bar', 'Impact driver', 'Drill bits', 'Spade bit',
            'Forstner bit', 'Countersink bit', 'Tap and die', 'Thread checker', 'Feeler gauge',
            'Calipers', 'Vernier caliper', 'Micrometer', 'Center punch', 'Nail set', 'Awl',
            'Bradawl', 'Spokeshave', 'Block plane', 'Smoothing plane', 'Coping saw', 'Fret saw',
            'Miter box', 'Glass cutter', 'Tile nippers', 'Rivet gun', 'Pop riveter', 'Crimper',
            'Heat gun', 'Soldering iron', 'Solder', 'Magnetic pickup tool', 'Inspection mirror'
          ], 'r'),
          ...T(['Dovetail saw', 'Card scraper', 'Marking gauge', 'Bevel gauge', 'Pin vise'], 'd'),
          ['10mm socket (missing)', 'k', 'the Loch Ness Monster of every mechanic’s toolbox!']
        ]
      },
      {
        id: 'r4',
        text: 'Name a famous university in the United States or United Kingdom',
        a: [
          ...T(['Harvard', 'Yale', 'Princeton', 'Stanford', 'MIT', 'Oxford', 'Cambridge', 'Columbia', 'UCLA', 'NYU', 'Berkeley', 'UC Berkeley', 'Cornell', 'Penn', 'University of Pennsylvania', 'Brown', 'Dartmouth', 'Duke'], 'p'),
          ...T(['Caltech', 'University of Chicago', 'Johns Hopkins', 'Imperial College London', 'LSE'], 't'),
          ...T([
            'Harvard University', 'Yale University', 'Princeton University', 'Stanford University',
            'Massachusetts Institute of Technology', 'University of Oxford', 'University of Cambridge',
            'Northwestern', 'Northwestern University', 'Vanderbilt', 'Rice', 'Rice University',
            'Notre Dame', 'University of Notre Dame', 'Georgetown', 'Emory', 'Carnegie Mellon',
            'University of Michigan', 'Michigan', 'UNC', 'University of North Carolina', 'UVA',
            'University of Virginia', 'UT Austin', 'University of Texas at Austin',
            'USC', 'University of Southern California', 'UC San Diego', 'UC Davis', 'UC Santa Barbara',
            'UC Irvine', 'University of Washington', 'University of Wisconsin', 'Ohio State',
            'Penn State', 'University of Florida', 'Florida State', 'Georgia Tech', 'University of Georgia',
            'Boston University', 'Boston College', 'Tufts', 'Northeastern', 'Brandeis', 'Amherst',
            'Williams College', 'Swarthmore', 'Pomona', 'Middlebury', 'Bowdoin', 'Wellesley',
            'Barnard', 'Smith College', 'Vassar', 'Wesleyan', 'Colgate', 'Hamilton', 'Bates', 'Colby',
            'UCL', 'University College London', 'King\'s College London', 'University of Edinburgh',
            'Edinburgh', 'St Andrews', 'University of St Andrews', 'Manchester', 'University of Manchester',
            'Bristol', 'Durham', 'Warwick', 'Glasgow', 'Birmingham', 'Leeds', 'Sheffield', 'Nottingham'
          ], 's'),
          ...T([
            'Harvey Mudd', 'Claremont McKenna', 'Reed College', 'Oberlin', 'Kenyon', 'Grinnell',
            'Macalester', 'Carleton', 'Haverford', 'Bryn Mawr', 'Davidson',
            'Wake Forest', 'Washington University in St. Louis', 'WashU', 'Tulane', 'Southern Methodist',
            'SMU', 'TCU', 'Baylor', 'Purdue', 'Indiana University', 'University of Illinois', 'UIUC',
            'University of Minnesota', 'University of Iowa', 'Arizona State', 'University of Arizona',
            'CU Boulder', 'Colorado School of Mines', 'Virginia Tech', 'NC State', 'Clemson',
            'SOAS', 'Royal Holloway', 'Queen Mary University of London', 'University of York',
            'University of Exeter', 'University of Bath', 'Loughborough University', 'Cardiff University',
            'Queen\'s University Belfast', 'University of Aberdeen', 'University of Sussex', 'Lancaster University'
          ], 'r'),
          ...T(['Birkbeck', 'Goldsmiths', 'Courtauld Institute', 'Olin College of Engineering', 'Deep Springs College', 'St. John\'s College'], 'd'),
          ['Deep Springs College', 'k', 'two dozen students on an alfalfa ranch in California!']
        ]
      },
      {
        id: 'r5',
        text: 'Name a type of dance',
        a: [
          ...T(['Ballet', 'Hip hop', 'Salsa', 'Tango', 'Waltz', 'Tap', 'Tap dance', 'Jazz', 'Breakdancing', 'Foxtrot', 'Cha-cha', 'Rumba', 'Swing'], 'p'),
          ...T(['Flamenco', 'Capoeira', 'Lindy Hop', 'Polka', 'Irish stepdance'], 't'),
          ...T([
            'Contemporary', 'Modern dance', 'Ballroom', 'Quickstep', 'Viennese waltz', 'Samba',
            'Paso doble', 'Jive', 'Mambo', 'Merengue', 'Bachata', 'Cumbia', 'Reggaeton',
            'Charleston', 'Jitterbug', 'East Coast Swing', 'West Coast Swing', 'Balboa',
            'Shag', 'Boogie-woogie', 'Rock and roll', 'Twist', 'Disco', 'Hustle', 'Line dancing',
            'Square dancing', 'Square dance', 'Contra dance', 'Country two-step', 'Clogging',
            'Belly dance', 'Kathak', 'Bharatanatyam', 'Odissi', 'Kuchipudi', 'Kathakali',
            'Bhangra', 'Garba', 'Bolero', 'Fandango', 'Sardana', 'Tarantella', 'Mazurka',
            'Krakowiak', 'Czardas', 'Hora', 'Sirtaki', 'Zorba', 'Kalinka', 'Hopak', 'Hula',
            'Haka', 'Siva', 'Poi', 'K-pop dance', 'Krumping', 'Popping', 'Locking', 'Voguing',
            'Waacking', 'House dance', 'Shuffle', 'Melbourne Shuffle', 'Moonwalk', 'Pole dance',
            'Can-can', 'Cancan', 'Minuet', 'Gavotte', 'Gigue', 'Pavane', 'Burlesque', 'Cabaret'
          ], 's'),
          ...T([
            'Butoh', 'Noh dance', 'Kabuki', 'Nihon buyo', 'Bon Odori', 'Sama', 'Whirling dervish',
            'Kizomba', 'Semba', 'Kuduro', 'Azonto', 'Gwara Gwara', 'Amapiano', 'Indlamu',
            'Adumu', 'Zaouli', 'Cossack dance', 'Lezginka', 'Khorumi', 'Halay', 'Dabke',
            'Kolo', 'Syrtos', 'Morris dance', 'Ceili', 'Highland fling', 'Jig', 'Reel', 'Hornpipe',
            'Strathspey', 'Cajun jig', 'Zydeco', 'Maxixe', 'Forro', 'Frevo', 'Maracatu',
            'Jarabe tapatio', 'Mexican hat dance', 'Zapateado', 'Marinera', 'Cueca', 'Milonga',
            'Vals', 'Chacarera', 'Candombe', 'Danzon', 'Son cubano', 'Guaguanco', 'Pachanga', 'Zouk'
          ], 'r'),
          ...T(['Galliard', 'Courante', 'Allemande', 'Sarabande', 'Basse danse', 'Saltarello', 'Tarantism'], 'd'),
          ['Zaouli', 'k', 'hypnotic Ivory Coast mask dance whose feet barely seem to touch ground!']
        ]
      },
      {
        id: 'r6',
        text: 'Name a landlocked US state whose name is only ONE word',
        a: [
          ...T(['Colorado', 'Nevada', 'Arizona', 'Utah', 'Ohio', 'Michigan', 'Indiana', 'Illinois', 'Wisconsin', 'Minnesota', 'Iowa', 'Missouri', 'Kansas', 'Nebraska', 'Oklahoma', 'Kentucky', 'Tennessee', 'Arkansas', 'Montana', 'Wyoming', 'Idaho', 'Vermont', 'Pennsylvania'], 'p'),
          ...T(['Wyoming', 'Vermont', 'Idaho', 'Nebraska', 'Montana'], 't'),
          ...T([
            'Arizona', 'Arkansas', 'Colorado', 'Idaho', 'Illinois', 'Indiana', 'Iowa',
            'Kansas', 'Kentucky', 'Michigan', 'Minnesota', 'Missouri', 'Montana',
            'Nebraska', 'Nevada', 'Ohio', 'Oklahoma', 'Pennsylvania', 'Tennessee',
            'Utah', 'Vermont', 'Wisconsin', 'Wyoming'
          ], 's'),
          ...T(['Kentucky', 'Oklahoma', 'Arkansas', 'Iowa', 'Kansas', 'Nebraska'], 'r'),
          ...T(['Vermont'], 'd'),
          ['Vermont', 'k', 'Green Mountain state—the only New England state with zero Atlantic coast!']
        ]
      },
      {
        id: 'r7',
        text: 'Name a topping, sauce, or filling commonly put inside a taco or burrito',
        a: [
          ...T(['Beef', 'Ground beef', 'Steak', 'Carne asada', 'Chicken', 'Pork', 'Carnitas', 'Cheese', 'Lettuce', 'Tomato', 'Salsa', 'Sour cream', 'Guacamole', 'Avocado', 'Beans', 'Black beans', 'Pinto beans', 'Rice', 'Cilantro', 'Onion'], 'p'),
          ...T(['Al pastor', 'Barbacoa', 'Chorizo', 'Pico de gallo', 'Queso'], 't'),
          ...T([
            'Refried beans', 'Spanish rice', 'Cilantro lime rice', 'Jalapeno', 'Jalapeño',
            'Pickled onions', 'Red onion', 'White onion', 'Green onion', 'Radish', 'Lime',
            'Lime juice', 'Hot sauce', 'Chipotle', 'Chipotle mayo', 'Crema', 'Mexican crema',
            'Cotija', 'Queso fresco', 'Cheddar', 'Monterey Jack', 'Oaxaca cheese', 'Pepper jack',
            'Corn', 'Roasted corn', 'Fajita veggies', 'Bell pepper', 'Mushrooms', 'Cabbage',
            'Red cabbage', 'Slaw', 'Cabbage slaw', 'Fish', 'Mahi-mahi', 'Cod', 'Shrimp',
            'Lengua', 'Birria', 'Pollo asado', 'Tinga', 'Chicken tinga', 'Pulled pork',
            'Salsa verde', 'Salsa roja', 'Habanero salsa', 'Mole', 'Enchilada sauce', 'French fries'
          ], 's'),
          ...T([
            'Cabeza', 'Tripa', 'Suadero', 'Chicharron', 'Cochinita pibil', 'Nopales', 'Cactus',
            'Huitlacoche', 'Flor de calabaza', 'Escamoles', 'Chapulines', 'Machaca', 'Chilorio',
            'Papas', 'Chorizo con papas', 'Rajas', 'Rajas con crema', 'Guacachile', 'Salsa macha',
            'Yucatan pickled onions', 'Pepitas', 'Mango salsa', 'Pineapple', 'Tamarind glaze'
          ], 'r'),
          ...T(['Huitlacoche', 'Chapulines', 'Sesos', 'Mollejas', 'Longaniza'], 'd'),
          ['French fries (California burrito)', 'k', 'San Diego’s finest contribution to taco science!']
        ]
      }
    ]
  },
  {
    id: 'unlimited-30',
    mode: 'unlimited',
    gameNumber: 30,
    title: 'Unlimited #30',
    rounds: [
      {
        id: 'r1',
        text: 'Name a common household cleaning tool or supply',
        a: [
          ...T(['Broom', 'Mop', 'Vacuum', 'Vacuum cleaner', 'Sponge', 'Bleach', 'Windex', 'Spray bottle', 'Duster', 'Feather duster', 'Bucket', 'Dustpan', 'Paper towels', 'Dish soap', 'Laundry detergent'], 'p'),
          ...T(['Swiffer', 'Magic Eraser', 'Microfiber cloth', 'Baking soda', 'Vinegar'], 't'),
          ...T([
            'Scrub brush', 'Toilet brush', 'Plunger', 'Squeegee', 'Scouring pad', 'Steel wool',
            'Brillo pad', 'Disinfectant wipes', 'Clorox wipes', 'Lysol', 'Pine-Sol', 'Fabuloso',
            'Comet', 'Bar Keepers Friend', 'Ajax', 'Dawn', 'Dishwasher pods', 'Tide Pods',
            'Fabric softener', 'Dryer sheets', 'Glass cleaner', 'All-purpose cleaner', 'Floor cleaner',
            'Wood polish', 'Pledge', 'Carpet cleaner', 'Rug Doctor', 'Steam mop', 'Robot vacuum',
            'Roomba', 'Rubber gloves', 'Apron', 'Trash bags', 'Garbage bags', 'Lint roller',
            'Grout brush', 'Bottle brush', 'Feather duster', 'Cobweb duster', 'Rags', 'Washcloth', 'Towel'
          ], 's'),
          ...T([
            'Chamois', 'Shammy', 'OxyClean', 'OxiClean', 'Borax', 'Washing soda', 'TSP',
            'Trisodium phosphate', 'Pumice stone', 'Melamine sponge', 'Scrub Daddy',
            'Carpet beater', 'Mop wringer', 'Push broom', 'Shop-Vac', 'Wet/dry vac',
            'Electrostatic duster', 'Lambswool duster', 'Muriatic acid', 'Oven cleaner', 'Easy-Off', 'Drano'
          ], 'r'),
          ...T(['Mangle', 'Wash-board', 'Carpet sweeper', 'Bissell sweeper', 'Soda crystals'], 'd'),
          ['Scrub Daddy', 'k', 'smiling back at you in cold water!']
        ]
      },
      {
        id: 'r2',
        text: 'Name a constellation you can see in the night sky',
        a: [
          ...T(['Orion', 'Big Dipper', 'Little Dipper', 'Ursa Major', 'Ursa Minor', 'Cassiopeia', 'Leo', 'Scorpius', 'Scorpio', 'Taurus', 'Gemini', 'Aries', 'Aquarius', 'Pisces', 'Virgo', 'Libra', 'Sagittarius', 'Capricorn', 'Cancer'], 'p'),
          ...T(['Andromeda', 'Cygnus', 'Draco', 'Lyra', 'Pegasus', 'Perseus'], 't'),
          ...T([
            'Aquila', 'Auriga', 'Bootes', 'Boötes', 'Canis Major', 'Canis Minor', 'Centaurus',
            'Cepheus', 'Cetus', 'Crux', 'Southern Cross', 'Delphinus', 'Eridanus', 'Hercules',
            'Hydra', 'Ophiuchus', 'Phoenix', 'Piscis Austrinus', 'Puppis', 'Sagitta',
            'Serpens', 'Triangulum', 'Vela', 'Carina', 'Monoceros', 'Lepus', 'Corona Borealis',
            'Corona Australis', 'Crater', 'Corvus', 'Coma Berenices', 'Canes Venatici',
            'Camelopardalis', 'Lynx', 'Vulpecula', 'Scutum', 'Equuleus', 'Lacerta'
          ], 's'),
          ...T([
            'Antlia', 'Apus', 'Ara', 'Caelum', 'Chamaeleon', 'Circinus', 'Columba',
            'Dorado', 'Fornax', 'Grus', 'Horologium', 'Hydrus', 'Indus', 'Lupus',
            'Mensa', 'Microscopium', 'Musca', 'Norma', 'Octans', 'Pavo', 'Pictor',
            'Pyxis', 'Reticulum', 'Sculptor', 'Sextans', 'Telescopium', 'Triangulum Australe',
            'Tucana', 'Volans', 'Capricornus', 'Northern Cross'
          ], 'r'),
          ...T(['Antlia', 'Mensa', 'Caelum', 'Pyxis', 'Scutum Sobiescianum'], 'd'),
          ['Mensa', 'k', 'named after Table Mountain in South Africa—no stars brighter than 5th magnitude!']
        ]
      },
      {
        id: 'r3',
        text: 'Name something people commonly collect as a hobby',
        a: [
          ...T(['Stamps', 'Coins', 'Baseball cards', 'Trading cards', 'Pokemon cards', 'Comics', 'Comic books', 'Vinyl records', 'Records', 'Action figures', 'Funko Pops', 'Rocks', 'Shells', 'Seashells'], 'p'),
          ...T(['Sneakers', 'Watches', 'Postcards', 'Sneakers', 'Board games', 'Beanie Babies', 'LEGOs'], 't'),
          ...T([
            'Antiques', 'Art', 'Paintings', 'Books', 'First editions', 'Manga', 'CDs', 'Cassettes',
            'VHS tapes', 'DVDs', 'Blu-rays', 'Video games', 'Retro consoles', 'Pinball machines',
            'Pins', 'Enamel pins', 'Disney pins', 'Magnets', 'Refrigerator magnets', 'Keychains',
            'Shot glasses', 'Mugs', 'Teacups', 'Snow globes', 'Souvenir spoons', 'Pressed pennies',
            'Tickets', 'Concert tickets', 'Autographs', 'Sports memorabilia', 'Jerseys', 'Bobbleheads',
            'Hot Wheels', 'Die-cast cars', 'Model trains', 'Model planes', 'Miniatures', 'Warhammer',
            'Magic: The Gathering', 'Yu-Gi-Oh cards', 'Sports cards', 'Currency', 'Banknotes',
            'Fossils', 'Minerals', 'Crystals', 'Gemstones', 'Pressed flowers', 'Butterflies', 'Beetles',
            'Bottles', 'Bottle caps', 'Wine', 'Whiskey', 'Knives', 'Swords', 'Hats', 'Plushies', 'Dolls'
          ], 's'),
          ...T([
            'Philately', 'Numismatics', 'Matchbooks', 'Matchboxes', 'Beer cans', 'Coasters',
            'Corkscrews', 'Thimbles', 'Teapots', 'Salt and pepper shakers', 'Typewriters',
            'Cameras', 'Vintage cameras', 'Fountain pens', 'Mechanical keyboards', 'Synthesizers',
            'Perfume bottles', 'Snowglobes', 'Toby jugs', 'Hummel figurines', 'Lladro',
            'Challenge coins', 'Scouting patches', 'Maps', 'Globes', 'Clocks', 'Pocket watches',
            'Radio tubes', 'Glass insulators', 'Barbed wire', 'Railroad spikes'
          ], 'r'),
          ...T(['Deltiology', 'Tegestology', 'Arctophily', 'Phyllumeny', 'Succulentology', 'Scripophily'], 'd'),
          ['Scripophily', 'k', 'collecting antique stock and bond certificates!']
        ]
      },
      {
        id: 'r4',
        text: 'Name a country that begins with the letter C',
        a: [
          ...T(['Canada', 'China', 'Colombia', 'Chile', 'Cuba', 'Costa Rica', 'Croatia', 'Czechia', 'Czech Republic', 'Cambodia', 'Cameroon', 'Chad'], 'p'),
          ...T(['Cyprus', 'Cabo Verde', 'Cape Verde', 'Comoros', 'Congo'], 't'),
          ...T([
            'Central African Republic', 'CAR', 'Chile', 'China', 'Colombia', 'Comoros',
            'Costa Rica', 'Croatia', 'Cuba', 'Cyprus', 'Czechia', 'Czech Republic',
            'Cambodia', 'Cameroon', 'Canada', 'Cabo Verde', 'Cape Verde', 'Chad',
            'Côte d\'Ivoire', 'Cote d\'Ivoire', 'Congo-Brazzaville', 'Congo-Kinshasa',
            'Cook Islands', 'Curacao'
          ], 's'),
          ...T([
            'Central African Republic', 'Comoros', 'Cabo Verde', 'Côte d\'Ivoire',
            'Republic of the Congo', 'Democratic Republic of the Congo'
          ], 'r'),
          ...T(['Comoros', 'Cabo Verde'], 'd'),
          ['Côte d\'Ivoire', 'k', 'registered officially in French so it always starts with C!']
        ]
      },
      {
        id: 'r5',
        text: 'Name a type of sandwich (hot or cold)',
        a: [
          ...T(['Grilled cheese', 'BLT', 'PB&J', 'Peanut butter and jelly', 'Turkey sandwich', 'Ham sandwich', 'Club sandwich', 'Reuben', 'Philly cheesesteak', 'Sub', 'Meatball sub', 'Tuna salad', 'Chicken salad', 'Egg salad'], 'p'),
          ...T(['Banh mi', 'Monte Cristo', 'Cuban', 'Cubano', 'French dip', 'Muffuletta', 'Po\' boy'], 't'),
          ...T([
            'Panini', 'Melt', 'Tuna melt', 'Patty melt', 'Italian sub', 'Italian beef',
            'Pastrami on rye', 'Corned beef on rye', 'Roast beef', 'Chicken sandwich',
            'Crispy chicken sandwich', 'Nashville hot chicken', 'Pulled pork', 'Sloppy Joe',
            'Gyro', 'Shawarma', 'Doner kebab', 'Falafel pita', 'Croque monsieur',
            'Croque madame', 'Caprese', 'Cucumber sandwich', 'Tea sandwich', 'Lobster roll',
            'Crab cake sandwich', 'Fish sandwich', 'Filet-O-Fish', 'Fried bologna',
            'Bacon egg and cheese', 'Sausage egg and cheese', 'McGriddle', 'Bagel and lox',
            'Fluffernutter', 'Elvis sandwich', 'Tomato sandwich', 'Avocado toast? open-faced',
            'Steak sandwich', 'Chopped cheese', 'Hoagie', 'Hero', 'Grinder', 'Torta', 'Cemita'
          ].filter(x => !x.includes('?')), 's'),
          ...T([
            'Beef on weck', 'Kentucky Hot Brown', 'Hot Brown', 'Horseshoe', 'St. Paul sandwich',
            'Katsu sando', 'Tamago sando', 'Fruit sando', 'Smørrebrød', 'Smorrebrod',
            'Francesinha', 'Bocadillo', 'Chivito', 'Choripan', 'Medianoche', 'Elena Ruz',
            'Tramezzino', 'Barros Luco', 'Chacarero', 'Sabich', 'Dagwood', 'Chip butty',
            'Toastie', 'Ploughman\'s sandwich', 'Coronation chicken', 'Runza', 'Spiedie', 'Bauru'
          ], 'r'),
          ...T(['Zapiekanka', 'Broodje kroket', 'Caspian caviar? no', 'Mitraillette', 'Gatsby', 'Bunny chow'].filter(x => !x.includes('?')), 'd'),
          ['Chip butty', 'k', 'buttered white bread stuffed proudly with hot french fries!']
        ]
      },
      {
        id: 'r6',
        text: 'Name a mammal that lives in Africa',
        a: [
          ...T(['Lion', 'Elephant', 'African elephant', 'Giraffe', 'Zebra', 'Hippo', 'Hippopotamus', 'Rhino', 'Rhinoceros', 'Cheetah', 'Leopard', 'Gorilla', 'Chimpanzee', 'Hyena', 'Gazelle', 'Meerkat'], 'p'),
          ...T(['Okapi', 'Honey badger', 'Pangolin', 'Aardvark', 'Fennec fox'], 't'),
          ...T([
            'African buffalo', 'Cape buffalo', 'Wildebeest', 'Gnu', 'Impala', 'Springbok',
            'Kudu', 'Eland', 'Oryx', 'Gemsbok', 'Sable antelope', 'Dik-dik', 'Thomson\'s gazelle',
            'Baboon', 'Mandrill', 'Drill', 'Vervet monkey', 'Colobus monkey', 'Bonobo',
            'Lemur', 'Ring-tailed lemur', 'Aye-aye', 'Fossa', 'Warthog', 'African wild dog',
            'Painted dog', 'Jackal', 'Serval', 'Caracal', 'African wildcat', 'Bat-eared fox',
            'Aardwolf', 'Civet', 'Genet', 'Mongoose', 'Banded mongoose', 'Rock hyrax',
            'Hyrax', 'Porcupine', 'Crested porcupine', 'Springhare', 'Naked mole-rat',
            'Bushbaby', 'Galago', 'Potto', 'Sitatunga', 'Bongo', 'Gerenuk', 'Hartebeest', 'Topi', 'Waterbuck', 'Camel', 'Dromedary'
          ], 's'),
          ...T([
            'Klipspringer', 'Duiker', 'Nyala', 'Roan antelope', 'Addax', 'Scimitar oryx',
            'Black rhinoceros', 'White rhinoceros', 'Pygmy hippopotamus', 'Giant forest hog',
            'Red river hog', 'Tenrec', 'Golden mole', 'Elephant shrew', 'Sengi',
            'Zorilla', 'Striped polecat', 'African clawless otter', 'Spotted-necked otter',
            'Barbary macaque', 'Gelada', 'Patas monkey', 'Mangabey', 'Sooty mangabey',
            'L\'Hoest\'s monkey', 'Tree pangolin', 'Giant pangolin', 'Manatee (West African)'
          ], 'r'),
          ...T(['Indri', 'Sifaka', 'Hirola', 'Saola? Asia', 'Dibatag', 'Bontebok'].filter(x => !x.includes('?')), 'd'),
          ['Sengi (Elephant shrew)', 'k', 'closer genetically to an elephant than a mouse!']
        ]
      },
      {
        id: 'r7',
        text: 'Name a famous bridge anywhere in the world',
        a: [
          ...T(['Golden Gate Bridge', 'Brooklyn Bridge', 'Tower Bridge', 'London Bridge', 'Sydney Harbour Bridge', 'George Washington Bridge'], 'p'),
          ...T(['Millau Viaduct', 'Ponte Vecchio', 'Rialto Bridge', 'Akashi Kaikyo Bridge'], 't'),
          ...T([
            'Manhattan Bridge', 'Williamsburg Bridge', 'Verrazzano-Narrows Bridge', 'Queensboro Bridge',
            'Bay Bridge', 'San Francisco-Oakland Bay Bridge', 'Mackinac Bridge', 'Chesapeake Bay Bridge',
            'Lake Pontchartrain Causeway', 'Sunshine Skyway Bridge', 'Bixby Creek Bridge',
            'Seven Mile Bridge', 'Tacoma Narrows Bridge', 'New River Gorge Bridge', 'Royal Gorge Bridge',
            'Forth Bridge', 'Clifton Suspension Bridge', 'Humber Bridge', 'Millennium Bridge',
            'Pont Neuf', 'Pont Alexandre III', 'Pont du Gard', 'Charles Bridge', 'Chain Bridge',
            'Széchenyi Chain Bridge', 'Kapellbrücke', 'Chapel Bridge', 'Vasco da Gama Bridge',
            '25 de Abril Bridge', 'Oresund Bridge', 'Øresund Bridge', 'Storebaelt Bridge',
            'Great Belt Bridge', 'Bosphorus Bridge', '15 July Martyrs Bridge', 'Rialto',
            'Bridge of Sighs', 'Ponte dei Sospiri', 'Stari Most', 'Danyang-Kunshan Grand Bridge',
            'Hong Kong-Zhuhai-Macau Bridge', 'Tsing Ma Bridge', 'Lupu Bridge', 'Hangzhou Bay Bridge',
            'Rainbow Bridge', 'Seto Ohashi', 'Kintai Bridge', 'Nihonbashi', 'Howrah Bridge',
            'Bandra-Worli Sea Link', 'Confederation Bridge', 'Jacques Cartier Bridge', 'Capilano Suspension Bridge',
            'Harbour Bridge', 'Auckland Harbour Bridge', 'Anzac Bridge', 'Helix Bridge'
          ], 's'),
          ...T([
            '1915 Çanakkale Bridge', 'Canakkale Bridge', 'Puente Nuevo', 'Alcantara Bridge',
            'Aqueduct of Segovia', 'Rakovski Bridge? no', 'Devil\'s Bridge', 'Rakotzbrücke',
            'Bastei Bridge', 'Viaduc de Garabit', 'Pontcysyllte Aqueduct', 'Iron Bridge',
            'Menai Suspension Bridge', 'Craigellachie Bridge', 'Glenfinnan Viaduct',
            'Landwasser Viaduct', 'Sunniberg Bridge', 'Salginatobel Bridge', 'Léon Blum? no',
            'Ponte Sant\'Angelo', 'Ponte Milvio', 'Krka Bridge', 'Pelješac Bridge',
            'Russky Bridge', 'Golden Horn Bridge', 'Zolotoy Bridge', 'Banpo Bridge',
            'Gwangan Bridge', 'Incheon Bridge', 'Chengyang Wind and Rain Bridge', 'Anji Bridge', 'Zhaozhou Bridge'
          ].filter(x => !x.includes('?')), 'r'),
          ...T(['Siosepol', 'Khaju Bridge', 'Karamagara Bridge', 'Al-Sarafiya Bridge', 'Juscelino Kubitschek Bridge'], 'd'),
          ['Iron Bridge (1779)', 'k', 'world’s first major cast-iron arch bridge across the Severn!']
        ]
      }
    ]
  }
];

