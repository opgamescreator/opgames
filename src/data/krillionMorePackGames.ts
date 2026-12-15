import { KrillionGameSet, CompactAnswerTuple } from './krillionTypes';

type TierCode = CompactAnswerTuple[1];
const T = (list: string[], code: TierCode): CompactAnswerTuple[] =>
  list.map(w => [w, code]);

export const MORE_PACK_GAMES: KrillionGameSet[] = [
  // === AT THE MOVIES #14-#16 ===
  {
    id: 'movies-14',
    mode: 'movies',
    gameNumber: 14,
    title: 'At the Movies #14',
    rounds: [
      {
        id: 'r1',
        text: 'Name a movie musical',
        a: [
          ...T(['Wicked', 'The Wizard of Oz', 'The Sound of Music', 'Grease', 'La La Land', 'Mamma Mia!', 'Frozen', 'The Greatest Showman', 'West Side Story', 'Hamilton'], 'p'),
          ...T(['The Rocky Horror Picture Show', 'Little Shop of Horrors', 'Moulin Rouge!', 'Singin\' in the Rain', 'Chicago'], 't'),
          ...T([
            'Mary Poppins', 'The Lion King', 'Aladdin', 'Beauty and the Beast', 'The Little Mermaid',
            'Moana', 'Encanto', 'Tangled', 'The Nightmare Before Christmas', 'Les Misérables',
            'Sweeney Todd', 'Hairspray', 'Dreamgirls', 'A Star Is Born', 'Rocketman', 'Wonka',
            'Willy Wonka & the Chocolate Factory', 'Chitty Chitty Bang Bang', 'Annie', 'Oliver!',
            'My Fair Lady', 'Fiddler on the Roof', 'Cabaret', 'Oklahoma!', 'The King and I',
            'South Pacific', 'Carousel', 'Guys and Dolls', 'Seven Brides for Seven Brothers',
            'White Christmas', 'Meet Me in St. Louis', 'An American in Paris', 'Gigi',
            'Funny Girl', 'Hello, Dolly!', 'The Music Man', '1776', 'Hair', 'Jesus Christ Superstar',
            'Evita', 'Phantom of the Opera', 'Rent', 'In the Heights', 'Tick, Tick... Boom!',
            'Matilda the Musical', 'Mean Girls (2024)', 'The Color Purple', 'Pitch Perfect',
            'Newsies', 'Enchanted', 'High School Musical', 'The Muppet Movie', 'Muppets Movie',
            'Purple Rain', 'Yellow Submarine', 'Labyrinth', 'South Park: Bigger, Longer & Uncut',
            'Tenacious D in The Pick of Destiny', 'Waitress', 'Across the Universe', 'Mamma Mia! Here We Go Again'
          ].filter(x => !x.includes('?')), 's'),
          ...T([
            'The Umbrellas of Cherbourg', 'The Young Girls of Rochefort', 'All That Jazz',
            'Hedwig and the Angry Inch', 'Phantom of the Paradise', 'Dancer in the Dark',
            'Once', 'Begin Again', 'Sing Street', 'The Commitments', 'The Blues Brothers',
            'Yentl', 'Victor/Victoria', 'Pennies from Heaven', 'Tommy', 'Quadrophenia',
            'Xanadu', 'The Wiz', 'Stormy Weather', 'Cabin in the Sky', '42nd Street',
            'Top Hat', 'Swing Time', 'Easter Parade', 'The Band Wagon', 'Brigadoon',
            'Camelot', 'Man of La Mancha', 'Sweet Charity', 'Pippin', 'A Chorus Line',
            'Cyrano', 'Annette', 'Better Man', 'RRR? has songs', 'Lagaan', '3 Idiots', 'Dilwale Dulhania Le Jayenge'
          ].filter(x => !x.includes('?')), 'r'),
          ...T(['A Hard Day\'s Night', 'Bugsy Malone', 'Popeye', 'Shock Treatment', 'Cannibal! The Musical'], 'd'),
          ['The Umbrellas of Cherbourg', 'k', 'every single line of dialogue in the entire film is sung!']
        ]
      },
      {
        id: 'r2',
        text: 'Name a comedy movie from the 2000s (2000–2009)',
        a: [
          ...T(['Mean Girls', 'Superbad', 'Step Brothers', 'Anchorman', 'Elf', 'Shaun of the Dead', 'The Hangover', 'Zoolander', 'Napoleon Dynamite', 'Shrek', 'Finding Nemo'], 'p'),
          ...T(['Tropic Thunder', 'Hot Fuzz', 'Borat', 'idiocracy', 'Idiocracy', 'School of Rock'], 't'),
          ...T([
            'The 40-Year-Old Virgin', 'Knocked Up', 'Pineapple Express', 'Forgetting Sarah Marshall',
            'I Love You, Man', 'Role Models', 'Talladega Nights', 'Old School', 'Wedding Crashers',
            'Dodgeball', 'Meet the Parents', 'Meet the Fockers', 'Bruce Almighty', 'Liars? no',
            'White Chicks', 'Scary Movie', 'Scary Movie 2', 'Scary Movie 3', 'Not Another Teen Movie',
            'Legally Blonde', 'Miss Congeniality', '13 Going on 30', 'Freaky Friday', 'Juno',
            'Little Miss Sunshine', 'Zombieland', '500 Days of Summer', 'The Devil Wears Prada',
            'Hitch', '50 First Dates', 'Click', 'Mr. Deeds', 'Anger Management', 'Harold & Kumar Go to White Castle',
            'Grandma\'s Boy', 'Super Troopers', 'Beerfest', 'Office Space? 1999', 'Best in Show',
            'A Mighty Wind', 'For Your Consideration', 'Walk Hard', 'Wet Hot American Summer',
            'American Pie 2', 'EuroTrip', 'Road Trip', 'Van Wilder', 'Bring It On', 'Pitch Perfect? 2012',
            'Kung Fu Hustle', 'Shaolin Soccer', 'Team America: World Police', 'Shrek 2',
            'Monsters, Inc.', 'The Incredibles', 'Ratatouille', 'WALL-E', 'Up', 'O Brother, Where Art Thou?',
            'Burn After Reading', 'In Bruges', 'Kiss Kiss Bang Bang', 'Sideways', 'Adaptation', 'Ghost World'
          ].filter(x => !x.includes('?')), 's'),
          ...T([
            'Black Dynamite', 'MacGruber? 2010', 'Hot Rod', 'Nacho Libre', 'Tenacious D',
            'The Darjeeling Limited', 'The Royal Tenenbaums', 'The Life Aquatic', 'Fantastic Mr. Fox',
            'Punch-Drunk Love', 'Waiting...', 'Extract', 'Thank You for Smoking', 'In the Loop',
            'A Serious Man', 'Four Lions? 2010', 'Death at a Funeral', 'Son of Rambow',
            'Wallace & Gromit: The Curse of the Were-Rabbit', 'Pootie Tang', 'Freddy Got Fingered',
            'Undercover Brother', 'Dewey Cox', 'Blades of Glory', 'Semi-Pro', 'Whip It', 'Adventureland'
          ].filter(x => !x.includes('?')), 'r'),
          ...T(['Wet Hot American Summer', 'Bubba Ho-Tep', 'Smiley Face', 'Hamlet 2', 'Windy City Heat'], 'd'),
          ['Hot Rod', 'k', 'cool beans—cool, cool beans all the way down!']
        ]
      },
      {
        id: 'r3',
        text: 'Name a movie directed by Wes Anderson',
        a: [
          ...T(['The Grand Budapest Hotel', 'Fantastic Mr. Fox', 'Moonrise Kingdom', 'The Royal Tenenbaums', 'Asteroid City'], 'p'),
          ...T(['Isle of Dogs', 'Rushmore', 'The French Dispatch'], 't'),
          ...T([
            'Bottle Rocket', 'Rushmore', 'The Royal Tenenbaums', 'The Life Aquatic with Steve Zissou',
            'The Darjeeling Limited', 'Fantastic Mr. Fox', 'Moonrise Kingdom',
            'The Grand Budapest Hotel', 'Isle of Dogs', 'The French Dispatch',
            'Asteroid City', 'The Wonderful Story of Henry Sugar', 'The Phoenician Scheme'
          ], 's'),
          ...T(['Hotel Chevalier', 'The Swan', 'The Rat Catcher', 'Poison'], 'r'),
          ...T(['Bottle Rocket (short)', 'Castello Cavalcanti'], 'd'),
          ['The Life Aquatic with Steve Zissou', 'k', 'red beanie, Adidas sneakers, and the jaguar shark!']
        ]
      },
      {
        id: 'r4',
        text: 'Name a famous fictional movie robot or AI',
        a: [
          ...T(['R2-D2', 'C-3PO', 'WALL-E', 'Terminator', 'T-800', 'Optimus Prime', 'Baymax', 'HAL 9000', 'Iron Giant', 'Bumblebee', 'Ultron', 'Jarvis', 'Vision'], 'p'),
          ...T(['BB-8', 'EVE', 'Roz', 'TARS', 'Ava', 'Sonny'], 't'),
          ...T([
            'RoboCop', 'Johnny 5', 'Chappie', 'David', 'Bishop', 'Ash', 'Walter', 'Roy Batty',
            'Pris', 'Rachael', 'Data', 'Lore', 'K-2SO', 'IG-11', 'Chopper', 'BD-1',
            'Gort', 'Robby the Robot', 'Maria', 'Maschinenmensch', 'Rosie the Robot? TV',
            'Samantha', 'Friday', 'M3GAN', 'Megan', 'T-1000', 'ED-209', 'Megatron', 'Starscream',
            'Soundwave', 'Bender? TV', 'Optimus Primal', 'Astro Boy', 'Gigolo Joe', 'Teddy',
            'CASE', 'KIPP', 'Andrew Martin', 'Bicentennial Man', 'Mechagodzilla', 'Bastion? game',
            'B.E.N.', 'Auto', 'M-O', 'Sentinel', 'Ultron', 'J.A.R.V.I.S.', 'Agent Smith', 'Mother'
          ].filter(x => !x.includes('?')), 's'),
          ...T([
            'Futura', 'Huey, Dewey, and Louie (Silent Running)', 'Twiki', 'Muffit', 'Maximilian',
            'V.I.N.CENT.', 'Dot Matrix', 'Alpha 5', 'Gipsy Danger? mech', 'Box (Logan\'s Run)',
            'Kryten? TV', 'Marvin the Paranoid Android', 'Marvin', 'Proteus IV', 'Colossus',
            'Skynet', 'Joshua', 'WOPR', 'Edgar', 'VIKI', 'Red Queen', 'Mother (Alien)', 'MU/TH/UR'
          ].filter(x => !x.includes('?')), 'r'),
          ...T(['Tick-Tock', 'H.E.R.B.I.E.', 'Tobor the Great', 'Kronos', 'Gog'], 'd'),
          ['HAL 9000', 'k', 'I’m sorry, Dave, I’m afraid I can’t float!']
        ]
      },
      {
        id: 'r5',
        text: 'Name a movie set primarily during World War II',
        a: [
          ...T(['Saving Private Ryan', 'Schindler\'s List', 'Dunkirk', 'Inglourious Basterds', 'Oppenheimer', 'Casablanca', 'Jojo Rabbit', 'Hacksaw Ridge', 'The Imitation Game'], 'p'),
          ...T(['Life Is Beautiful', 'Come and See', 'Grave of the Fireflies', 'The Pianist'], 't'),
          ...T([
            'The Bridge on the River Kwai', 'The Great Escape', 'Patton', 'Tora! Tora! Tora!',
            'The Longest Day', 'A Bridge Too Far', 'Das Boot', 'The Thin Red Line',
            'Letters from Iwo Jima', 'Flags of Our Fathers', 'Fury', 'Enemy at the Gates',
            'Empire of the Sun', 'Downfall', 'Der Untergang', 'The Dirty Dozen',
            'Where Eagles Dare', 'Kelly\'s Heroes', 'The Guns of Navarone', 'Midway',
            'Pearl Harbor', 'Valkyrie', 'Defiance', 'The Boy in the Striped Pajamas',
            'Unbroken', 'Darkest Hour', 'The King\'s Speech', 'Atonement', 'The English Patient',
            'Stalag 17', 'From Here to Eternity', 'The Best Years of Our Lives',
            'Sands of Iwo Jima', 'Memphis Belle', 'U-571', 'Windtalkers', 'The Monuments Men',
            'Operation Mincemeat', 'Zone of Interest', 'The Zone of Interest', 'Son of Saul', 'Anthropoid', 'Greyhound'
          ], 's'),
          ...T([
            'Rome, Open City', 'Army of Shadows', 'Lacombe, Lucien', 'Au Revoir les Enfants',
            'Europa Europa', 'Ivan\'s Childhood', 'The Cranes Are Flying', 'Ballad of a Soldier',
            'Fires on the Plain', 'The Burmese Harp', 'Ran? 16th century', 'Hope and Glory',
            'Merry Christmas, Mr. Lawrence', 'The Dam Busters', 'Sink the Bismarck!',
            'In Which We Serve', 'Ice Cold in Alex', 'Cross of Iron', 'Stalingrad (1993)',
            'Conspiracy', 'Judgment at Nuremberg', 'To Be or Not to Be', 'The Great Dictator'
          ].filter(x => !x.includes('?')), 'r'),
          ...T(['The Ascent', 'Ashes and Diamonds? post-war', 'Kanal', 'Lore', 'Black Book', 'Flame & Citron'].filter(x => !x.includes('?')), 'd'),
          ['Army of Shadows', 'k', 'Jean-Pierre Melville’s ice-cold masterpiece on the French Resistance!']
        ]
      },
      {
        id: 'r6',
        text: 'Name a movie starring Florence Pugh or Timothée Chalamet',
        a: [
          ...T(['Dune', 'Dune: Part Two', 'Little Women', 'Oppenheimer', 'Wonka', 'Midsommar', 'Black Widow', 'Call Me by Your Name'], 'p'),
          ...T(['Bones and All', 'The King', 'Lady Bird', 'Don\'t Worry Darling'], 't'),
          ...T([
            'A Complete Unknown', 'The French Dispatch', 'Beautiful Boy', 'Interstellar',
            'Hostiles', 'Hot Summer Nights', 'Miss Stevens', 'Don\'t Look Up',
            'Puss in Boots: The Last Wish', 'Fighting with My Family', 'Lady Macbeth',
            'The Wonder', 'A Good Person', 'We Live in Time', 'Thunderbolts*', 'Thunderbolts',
            'Outlaw King', 'The Commuter', 'The Falling', 'Malevolent', 'King Lear',
            'Marty Supreme', 'Men, Women & Children', 'Worst Friends', 'One & Two', 'Love the Coopers'
          ], 's'),
          ...T(['The Adderall Diaries', 'Spinners? no', 'Marcella', 'Studio 666? no', 'Dune 2'].filter(x => !x.includes('?')), 'r'),
          ...T(['Miss Stevens', 'The Falling'], 'd'),
          ['Both shared Little Women and Dune', 'k', 'Florence & Timothée keeping the spice flowing!']
        ]
      },
      {
        id: 'r7',
        text: 'Name an iconic movie villain who wears a mask or helmet',
        a: [
          ...T(['Darth Vader', 'Michael Myers', 'Jason Voorhees', 'Ghostface', 'Bane', 'Green Goblin', 'Magneto', 'Kylo Ren', 'Jigsaw', 'Predator'], 'p'),
          ...T(['MF DOOM? musician', 'Shredder', 'Rorschach? antihero', 'V? antihero', 'Sauron', 'Witch-king of Angmar'].filter(x => !x.includes('?')), 't'),
          ...T([
            'Leatherface', 'Hannibal Lecter', 'Doctor Doom', 'Dr. Doom', 'Mysterio',
            'Red Skull', 'Crossbones', 'Taskmaster', 'Zemo', 'Baron Zemo', 'Ultron',
            'Boba Fett', 'Jango Fett', 'Captain Phasma', 'General Grievous', 'Darth Maul? facepaint',
            'Scarecrow', 'Deathstroke', 'Black Manta', 'Deadshot', 'Red Hood', 'Phantasm',
            'Court of Owls', 'Hush', 'General Zod', 'Steppenwolf', 'Darkseid',
            'Skeletor? skull face', 'Cobra Commander', 'Destro', 'Storm Shadow', 'Snake Eyes? hero',
            'Immortan Joe', 'Lord Humungus', 'King Baldwin IV? king', 'Kroenen', 'Karl Ruprecht Kroenen',
            'Art the Clown? makeup', 'Grabber', 'The Grabber', 'Pyramid Head', 'Frank the Bunny',
            'Sam (Trick r Treat)', 'Billy the Puppet? doll', 'Black Mask', 'Prowler', 'Gorr? no mask'
          ].filter(x => !x.includes('?')), 's'),
          ...T([
            'Count Orlok? no', 'Mr. Blonde? no', 'Jack the Ripper? no', 'The Phantom of the Opera',
            'Phantom of the Opera', 'Erik', 'Dr. Phibes', 'The Invisible Man', 'Griffin',
            'Captain Hook? no', 'Zorro? hero', 'Vega', 'Scorpion', 'Sub-Zero', 'Noob Saibot',
            'Shao Kahn', 'Kabal', 'Darth Revan', 'Darth Nihilus', 'Moff Gideon', 'Kroenen',
            'The Man in the Iron Mask', 'Judge Dredd? hero', 'Lord Helmet', 'Dark Helmet',
            'Amon? TV', 'Zaheer? no mask', 'Baroness? glasses'
          ].filter(x => !x.includes('?')), 'r'),
          ...T(['Dark Helmet', 'Karl Ruprecht Kroenen', 'Dr. Satan', 'Eyes Without a Face'], 'd'),
          ['Dark Helmet', 'k', 'I see your Schwartz is as big as mine!']
        ]
      }
    ]
  },
  // === SPORTS #14 ===
  {
    id: 'sports-14',
    mode: 'sports',
    gameNumber: 14,
    title: 'Sports #14',
    rounds: [
      {
        id: 'r1',
        text: 'Name a European soccer (football) club that has won the UEFA Champions League',
        a: [
          ...T(['Real Madrid', 'Barcelona', 'FC Barcelona', 'Liverpool', 'Bayern Munich', 'AC Milan', 'Manchester United', 'Chelsea', 'Inter Milan', 'Juventus', 'Manchester City', 'Ajax', 'PSG', 'Paris Saint-Germain'], 'p'),
          ...T(['Nottingham Forest', 'Porto', 'FC Porto', 'Benfica', 'Celtic', 'Borussia Dortmund'], 't'),
          ...T([
            'Real Madrid', 'AC Milan', 'Bayern Munich', 'Liverpool', 'Barcelona', 'Ajax',
            'Inter Milan', 'Internazionale', 'Manchester United', 'Juventus', 'Benfica',
            'Chelsea', 'Nottingham Forest', 'Porto', 'Celtic', 'Hamburg', 'Hamburger SV',
            'Steaua Bucharest', 'FCSB', 'Marseille', 'Olympique de Marseille',
            'Borussia Dortmund', 'Feyenoord', 'Aston Villa', 'PSV Eindhoven', 'PSV',
            'Red Star Belgrade', 'Crvena Zvezda', 'Manchester City', 'Paris Saint-Germain'
          ], 's'),
          ...T([
            'Steaua București', 'Red Star Belgrade', 'Crvena zvezda', 'Hamburger SV',
            'Feyenoord', 'PSV Eindhoven', 'Aston Villa', 'Nottingham Forest', 'Olympique Marseille'
          ], 'r'),
          ...T(['Steaua Bucharest (1986)', 'Red Star Belgrade (1991)'], 'd'),
          ['Nottingham Forest', 'k', 'won TWO straight European Cups—more than their own English league titles!']
        ]
      },
      {
        id: 'r2',
        text: 'Name a Major League Baseball team that has won the World Series',
        a: [
          ...T(['New York Yankees', 'Yankees', 'Los Angeles Dodgers', 'Dodgers', 'Boston Red Sox', 'Red Sox', 'Chicago Cubs', 'Cubs', 'St. Louis Cardinals', 'Cardinals', 'San Francisco Giants', 'Giants', 'Houston Astros', 'Astros', 'Atlanta Braves', 'Braves'], 'p'),
          ...T(['Texas Rangers', 'Washington Nationals', 'Chicago White Sox', 'Philadelphia Phillies', 'New York Mets'], 't'),
          ...T([
            'Athletics', 'Oakland Athletics', 'Philadelphia Athletics', 'Detroit Tigers', 'Tigers',
            'Cincinnati Reds', 'Reds', 'Pittsburgh Pirates', 'Pirates', 'Baltimore Orioles', 'Orioles',
            'Minnesota Twins', 'Twins', 'Cleveland Guardians', 'Cleveland Indians', 'Toronto Blue Jays', 'Blue Jays',
            'Kansas City Royals', 'Royals', 'Florida Marlins', 'Miami Marlins', 'Marlins',
            'Arizona Diamondbacks', 'Diamondbacks', 'D-backs', 'Anaheim Angels', 'Los Angeles Angels',
            'Boston Braves', 'Milwaukee Braves', 'Brooklyn Dodgers', 'New York Giants', 'Washington Senators'
          ], 's'),
          ...T([
            'Philadelphia Athletics', 'Brooklyn Dodgers', 'New York Giants', 'Boston Americans',
            'Chicago White Stockings? no', 'Washington Nationals (2019)', 'Toronto Blue Jays (1992-93)',
            'Texas Rangers (2023)', 'Kansas City Royals (1985/2015)'
          ].filter(x => !x.includes('?')), 'r'),
          ...T(['Boston Americans (1903)', 'Philadelphia Athletics (1910-13)'], 'd'),
          ['Arizona Diamondbacks (2001)', 'k', 'fastest expansion franchise to win a World Series!']
        ]
      },
      {
        id: 'r3',
        text: 'Name a famous basketball player who won an NBA Finals MVP award',
        a: [
          ...T(['Michael Jordan', 'LeBron James', 'Kobe Bryant', 'Magic Johnson', 'Larry Bird', 'Shaquille O\'Neal', 'Tim Duncan', 'Stephen Curry', 'Kareem Abdul-Jabbar'], 'p'),
          ...T(['Andre Iguodala', 'Kawhi Leonard', 'Chauncey Billups', 'Tony Parker', 'Paul Pierce'], 't'),
          ...T([
            'Jerry West', 'Willis Reed', 'Wilt Chamberlain', 'John Havlicek', 'Rick Barry',
            'Jo Jo White', 'Bill Walton', 'Wes Unseld', 'Dennis Johnson', 'Cedric Maxwell',
            'Moses Malone', 'James Worthy', 'Joe Dumars', 'Isiah Thomas', 'Hakeem Olajuwon',
            'Dwyane Wade', 'Dirk Nowitzki', 'Kevin Durant', 'Giannis Antetokounmpo',
            'Nikola Jokic', 'Nikola Jokić', 'Jaylen Brown', 'Shai Gilgeous-Alexander', 'SGA'
          ], 's'),
          ...T(['Wes Unseld', 'Jo Jo White', 'Cedric Maxwell', 'Dennis Johnson', 'Joe Dumars'], 'r'),
          ...T(['Jerry West (1969)', 'Wes Unseld (1978)', 'Cedric Maxwell (1981)'], 'd'),
          ['Jerry West (1969)', 'k', 'the only player ever named Finals MVP on the losing team!']
        ]
      },
      {
        id: 'r4',
        text: 'Name a penalty or foul in soccer, basketball, or American football',
        a: [
          ...T(['Holding', 'Pass interference', 'Offside', 'Offsides', 'False start', 'Travel', 'Traveling', 'Double dribble', 'Foul', 'Red card', 'Yellow card', 'Handball', 'Facemask', 'Personal foul'], 'p'),
          ...T(['Flagrant foul', 'Technical foul', 'Roughing the passer', 'Intentional grounding', 'Delay of game', 'Goaltending'], 't'),
          ...T([
            'Encroachment', 'Neutral zone infraction', 'Illegal formation', 'Illegal shift', 'Illegal motion',
            'Illegal use of hands', 'Clipping', 'Chop block', 'Block in the back', 'Blindside block',
            'Roughing the kicker', 'Running into the kicker', 'Horse-collar tackle', 'Targeting',
            'Unsportsmanlike conduct', 'Taunting', 'Tripping', 'Ineligible receiver downfield',
            'Intentional foul', 'Charging', 'Blocking foul', 'Offensive foul', 'Reaching in', 'Reach-in foul',
            'Over and back', 'Backcourt violation', 'Three seconds', 'Three-second violation',
            'Five seconds', 'Eight seconds', 'Shot clock violation', 'Carry', 'Carrying', 'Palming',
            'Kicking the ball', 'Slide tackle? foul if reckless', 'High boot', 'Dangerous play',
            'Obstruction', 'Professional foul', 'Diving', 'Simulation', 'Two-touch penalty'
          ].filter(x => !x.includes('?')), 's'),
          ...T([
            'Palpably unfair act', 'Illegal batting', 'Fair catch interference', 'Leverage',
            'Defensive three seconds', 'Clear path foul', 'Take foul', 'Transition take foul',
            'Flopping', 'Basket interference', 'DENSO? no', 'DOGSO',
            'Denying an obvious goal-scoring opportunity', 'Pass back', 'Back-pass', 'Six-second rule'
          ].filter(x => !x.includes('?')), 'r'),
          ...T(['Palpably unfair act', 'Illegal touching of a free kick', 'Kicking violation', 'Too many men on the field'], 'd'),
          ['Palpably unfair act', 'k', 'the nuclear NFL rulebook clause where a ref can award a touchdown anyway!']
        ]
      },
      {
        id: 'r5',
        text: 'Name a golf tournament (past or present)',
        a: [
          ...T(['The Masters', 'Masters', 'US Open', 'The Open', 'British Open', 'PGA Championship', 'Ryder Cup', 'Players Championship'], 'p'),
          ...T(['Waste Management Phoenix Open', 'Presidents Cup', 'Solheim Cup', 'Arnold Palmer Invitational'], 't'),
          ...T([
            'Memorial Tournament', 'Genesis Invitational', 'Pebble Beach Pro-Am', 'AT&T Pebble Beach',
            'Tour Championship', 'FedEx St. Jude Championship', 'BMW Championship', 'RBC Heritage',
            'Travelers Championship', 'Wells Fargo Championship', 'Truist Championship',
            'Valspar Championship', 'Honda Classic', 'Cognizant Classic', 'Sony Open',
            'The Sentry', 'Tournament of Champions', 'Farmers Insurance Open', 'WM Phoenix Open',
            'American Express', 'Texas Open', 'Valero Texas Open', 'Zurich Classic',
            'Byron Nelson', 'Charles Schwab Challenge', 'Colonial', 'Canadian Open', 'RBC Canadian Open',
            'Scottish Open', 'Irish Open', 'BMW PGA Championship', 'DP World Tour Championship',
            'U.S. Women\'s Open', 'Women\'s PGA Championship', 'Evian Championship',
            'Chevron Championship', 'AIG Women\'s Open', 'Walker Cup', 'Curtis Cup', 'U.S. Amateur'
          ], 's'),
          ...T([
            'John Deere Classic', 'Rocket Mortgage Classic', '3M Open', 'Wyndham Championship',
            'Barbasol Championship', 'Barracuda Championship', 'Shriners Children\'s Open',
            'Sanderson Farms Championship', 'Houston Open', 'RSM Classic', 'Puerto Rico Open',
            'Mexico Open', 'Dunhill Links', 'Alfred Dunhill Links Championship', 'Hero World Challenge',
            'LIV Golf', 'The Match', 'Olympic Golf', 'Augusta National Women\'s Amateur'
          ], 'r'),
          ...T(['Mussabuck? no', 'Bob Hope Classic', 'Western Open', 'Crosby Clambake'].filter(x => !x.includes('?')), 'd'),
          ['Crosby Clambake', 'k', 'Bing Crosby’s original 1937 name for the Pebble Beach Pro-Am!']
        ]
      },
      {
        id: 'r6',
        text: 'Name a Heisman Trophy winner',
        a: [
          ...T(['Tim Tebow', 'Lamar Jackson', 'Derrick Henry', 'Joe Burrow', 'Cam Newton', 'Barry Sanders', 'Bo Jackson', 'Reggie Bush', 'DeVonta Smith', 'Caleb Williams', 'Travis Hunter'], 'p'),
          ...T(['Johnny Manziel', 'RG3', 'Robert Griffin III', 'Baker Mayfield', 'Kyler Murray', 'Jayden Daniels', 'Bryce Young'], 't'),
          ...T([
            'O.J. Simpson', 'Earl Campbell', 'Tony Dorsett', 'Archie Griffin', 'Herschel Walker',
            'Doug Flutie', 'Marcus Allen', 'Charles Woodson', 'Desmond Howard', 'Charlie Ward',
            'Eddie George', 'Danny Wuerffel', 'Ricky Williams', 'Ron Dayne', 'Chris Weinke',
            'Eric Crouch', 'Carson Palmer', 'Jason White', 'Matt Leinart', 'Troy Smith',
            'Sam Bradford', 'Mark Ingram', 'Jameis Winston', 'Marcus Mariota', 'Fernando Mendoza? 2025? check',
            'Roger Staubach', 'Paul Hornung', 'Doak Walker', 'Ernie Davis', 'John Huarte',
            'Steve Spurrier', 'Gary Beban', 'Jim Plunkett', 'Pat Sullivan', 'Mike Rozier',
            'Vinny Testaverde', 'Tim Brown', 'Andre Ware', 'Ty Detmer', 'Gino Torretta', 'Rashaan Salaam', 'George Rogers'
          ].filter(x => !x.includes('?')), 's'),
          ...T([
            'Jay Berwanger', 'Larry Kelley', 'Clint Frank', 'Davey O\'Brien', 'Nile Kinnick',
            'Tom Harmon', 'Bruce Smith', 'Frank Sinkwich', 'Angelo Bertelli', 'Les Horvath',
            'Doc Blanchard', 'Glenn Davis', 'Johnny Lujack', 'Leon Hart', 'Vic Janowicz',
            'Dick Kazmaier', 'Billy Vessels', 'Johnny Lattner', 'Alan Ameche', 'Howard Cassady',
            'John David Crow', 'Pete Dawkins', 'Billy Cannon', 'Joe Bellino', 'Terry Baker',
            'John Cappelletti', 'Billy Sims', 'Mike Garrett', 'Steve Owens', 'John Rogers? Johnny Rodgers', 'Johnny Rodgers'
          ].filter(x => !x.includes('?')), 'r'),
          ...T(['Jay Berwanger (1935)', 'Nile Kinnick (1939)', 'Archie Griffin (2x)'], 'd'),
          ['Jay Berwanger', 'k', 'the very first Heisman winner in 1935—who never played in the NFL!']
        ]
      },
      {
        id: 'r7',
        text: 'Name an NHL team that has NEVER won the Stanley Cup',
        a: [
          ...T(['Vancouver Canucks', 'Buffalo Sabres', 'San Jose Sharks', 'Ottawa Senators', 'Minnesota Wild', 'Winnipeg Jets', 'Columbus Blue Jackets', 'Nashville Predators', 'Seattle Kraken', 'Utah Mammoth', 'Utah Hockey Club'], 'p'),
          ...T(['Canucks', 'Sabres', 'Sharks', 'Senators', 'Wild', 'Jets', 'Blue Jackets', 'Predators', 'Kraken', 'Arizona Coyotes', 'Coyotes'], 't'),
          ...T([
            'Buffalo Sabres', 'Vancouver Canucks', 'San Jose Sharks', 'Ottawa Senators',
            'Nashville Predators', 'Minnesota Wild', 'Columbus Blue Jackets', 'Winnipeg Jets',
            'Seattle Kraken', 'Utah Hockey Club', 'Arizona Coyotes', 'Phoenix Coyotes',
            'Atlanta Thrashers', 'Hartford Whalers', 'Quebec Nordiques', 'Minnesota North Stars', 'California Golden Seals'
          ], 's'),
          ...T(['Cleveland Barons', 'Kansas City Scouts', 'Colorado Rockies', 'Oakland Seals'], 'r'),
          ...T(['Buffalo Sabres (1970)', 'Vancouver Canucks (1970)'], 'd'),
          ['Buffalo & Vancouver', 'k', 'entered the NHL together in 1970, still waiting half a century later!']
        ]
      }
    ]
  },
  // === GEOGRAPHY #14 ===
  {
    id: 'geo-14',
    mode: 'geography',
    gameNumber: 14,
    title: 'Geography #14',
    rounds: [
      {
        id: 'r1',
        text: 'Name a famous waterfall anywhere in the world',
        a: [
          ...T(['Niagara Falls', 'Victoria Falls', 'Angel Falls', 'Iguazu Falls', 'Yosemite Falls'], 'p'),
          ...T(['Dettifoss', 'Gullfoss', 'Multnomah Falls', 'Kaieteur Falls', 'Skogafoss'], 't'),
          ...T([
            'Horseshoe Falls', 'American Falls', 'Bridalveil Fall', 'Ribbon Falls', 'Vernal Fall',
            'Nevada Fall', 'Havasu Falls', 'Shoshone Falls', 'Snoqualmie Falls', 'Palouse Falls',
            'Burney Falls', 'Tahquamenon Falls', 'Cumberland Falls', 'Taughannock Falls',
            'Montmorency Falls', 'Takakkaw Falls', 'Helmcken Falls', 'Athabasca Falls',
            'Virginia Falls', 'Churchill Falls', 'Rhine Falls', 'Rheinfall', 'Krimml Waterfalls',
            'Staubbach Falls', 'Trummelbach Falls', 'Gavarnie Falls', 'Voringfossen',
            'Kjosfossen', 'Seven Sisters', 'Mardalsfossen', 'Seljalandsfoss', 'Goðafoss',
            'Godafoss', 'Svartifoss', 'Dynjandi', 'Plitvice', 'Kravica Falls',
            'Blue Nile Falls', 'Tugela Falls', 'Augrabies Falls', 'Murchison Falls', 'Ouzoud Falls',
            'Nachi Falls', 'Kegon Falls', 'Fukuroda Falls', 'Huangguoshu Waterfall', 'Detian Falls',
            'Ban Gioc Falls', 'Jog Falls', 'Dudhsagar Falls', 'Athirappilly Falls', 'Khone Phapheng Falls',
            'Kawasan Falls', 'Sutherland Falls', 'Huka Falls', 'Wallaman Falls', 'Mitchell Falls', 'Gocta Cataracts'
          ], 's'),
          ...T([
            'Vinnufossen', 'Ramnefjellsfossen', 'Mongefossen', 'Browne Falls', 'James Bruce Falls',
            'Olo\'upena Falls', 'Pu\'uka\'oku Falls', 'Waihilau Falls', 'Three Sisters Falls',
            'Yumbilla Falls', 'Catarata Gocta', 'Salto Para', 'Cuquenan Falls', 'Roraima',
            'Marmore Falls', 'Cascata delle Marmore', 'Terme di Saturnia', 'Pissevache',
            'High Force', 'Eas a\' Chual Aluinn', 'Pistyll Rhaeadr', 'Torc Waterfall', 'Powerscourt Waterfall'
          ], 'r'),
          ...T(['Tugela Falls (948m)', 'Olo\'upena Falls', 'Catarata Yumbilla', 'Della Falls'], 'd'),
          ['Chutes de la Lobé', 'k', 'one of the rare waterfalls plunging straight into the ocean!']
        ]
      },
      {
        id: 'r2',
        text: 'Name a US state capital city',
        a: [
          ...T(['Albany', 'Austin', 'Boston', 'Atlanta', 'Phoenix', 'Denver', 'Sacramento', 'Honolulu', 'Salt Lake City', 'Nashville', 'Indianapolis', 'Columbus', 'Raleigh', 'Madison'], 'p'),
          ...T(['Montpelier', 'Pierre', 'Juneau', 'Bismarck', 'Helena', 'Frankfort'], 't'),
          ...T([
            'Montgomery', 'Juneau', 'Phoenix', 'Little Rock', 'Sacramento', 'Denver', 'Hartford',
            'Dover', 'Tallahassee', 'Atlanta', 'Honolulu', 'Boise', 'Springfield', 'Indianapolis',
            'Des Moines', 'Topeka', 'Frankfort', 'Baton Rouge', 'Augusta', 'Annapolis', 'Boston',
            'Lansing', 'Saint Paul', 'St. Paul', 'Jackson', 'Jefferson City', 'Helena', 'Lincoln',
            'Carson City', 'Concord', 'Trenton', 'Santa Fe', 'Albany', 'Raleigh', 'Bismarck',
            'Columbus', 'Oklahoma City', 'Salem', 'Harrisburg', 'Providence', 'Columbia', 'Pierre',
            'Nashville', 'Austin', 'Salt Lake City', 'Montpelier', 'Richmond', 'Olympia', 'Charleston', 'Madison', 'Cheyenne'
          ], 's'),
          ...T(['Montpelier', 'Pierre', 'Augusta', 'Frankfort', 'Carson City', 'Concord', 'Dover', 'Helena', 'Bismarck', 'Jefferson City', 'Topeka', 'Cheyenne'], 'r'),
          ...T(['Pierre (no interstate)', 'Montpelier (no McDonald\'s)'], 'd'),
          ['Montpelier, Vermont', 'k', 'the only US state capital without a McDonald’s!']
        ]
      },
      {
        id: 'r3',
        text: 'Name a country located in Oceania (or Australia & Pacific Islands)',
        a: [
          ...T(['Australia', 'New Zealand', 'Fiji', 'Samoa', 'Tonga', 'Papua New Guinea'], 'p'),
          ...T(['Nauru', 'Tuvalu', 'Palau', 'Kiribati', 'Vanuatu'], 't'),
          ...T([
            'Australia', 'Fiji', 'Kiribati', 'Marshall Islands', 'Micronesia',
            'Federated States of Micronesia', 'Nauru', 'New Zealand', 'Palau',
            'Papua New Guinea', 'Samoa', 'Solomon Islands', 'Tonga', 'Tuvalu', 'Vanuatu',
            'Cook Islands', 'Niue', 'French Polynesia', 'New Caledonia', 'Guam', 'American Samoa'
          ], 's'),
          ...T(['Nauru', 'Tuvalu', 'Niue', 'Palau', 'Kiribati', 'Wallis and Futuna', 'Tokelau', 'Pitcairn Islands'], 'r'),
          ...T(['Nauru (smallest island nation)', 'Niue', 'Tokelau'], 'd'),
          ['Kiribati', 'k', 'the only country on Earth touching all four hemispheres!']
        ]
      },
      {
        id: 'r4',
        text: 'Name a major lake anywhere in the world (other than the 5 Great Lakes)',
        a: [
          ...T(['Lake Baikal', 'Caspian Sea', 'Lake Victoria', 'Lake Tahoe', 'Loch Ness', 'Lake Como', 'Great Salt Lake', 'Crater Lake', 'Dead Sea'], 'p'),
          ...T(['Lake Titicaca', 'Lake Tanganyika', 'Lake Geneva', 'Lake Superior? exclude', 'Lake Baikal'].filter(x => !x.includes('?')), 't'),
          ...T([
            'Lake Malawi', 'Lake Nyasa', 'Lake Chad', 'Lake Turkana', 'Lake Albert', 'Lake Edward',
            'Lake Kivu', 'Lake Tana', 'Aral Sea', 'Lake Balkhash', 'Issyk-Kul', 'Lake Urmia',
            'Lake Van', 'Lake Biwa', 'Lake Ashi', 'Lake Kawaguchi', 'Tonle Sap', 'Lake Toba',
            'Lake Taupo', 'Lake Wakatipu', 'Lake Wanaka', 'Lake Tekapo', 'Lake Eyre',
            'Great Bear Lake', 'Great Slave Lake', 'Lake Winnipeg', 'Lake Athabasca', 'Reindeer Lake',
            'Lake Louise', 'Moraine Lake', 'Peyto Lake', 'Lake Champlain', 'Lake Placid',
            'Lake George', 'Finger Lakes', 'Cayuga Lake', 'Seneca Lake', 'Lake Mead',
            'Lake Powell', 'Lake Havasu', 'Lake Okeechobee', 'Lake Pontchartrain', 'Lake Ozark',
            'Flathead Lake', 'Yellowstone Lake', 'Lake Pend Oreille', 'Lake Chelan', 'Mono Lake',
            'Salton Sea', 'Lake Garda', 'Lake Maggiore', 'Lake Lugano', 'Lake Constance',
            'Bodensee', 'Lake Lucerne', 'Lake Zurich', 'Lake Neuchatel', 'Lake Bled',
            'Lake Ohrid', 'Lake Balaton', 'Lake Ladoga', 'Lake Onega', 'Lake Vanern',
            'Lake Vattern', 'Lake Maelaren', 'Lake Inari', 'Lake Saimaa', 'Loch Lomond',
            'Windermere', 'Lake Maracaibo', 'Lake Nicaragua', 'Lake Atitlan', 'Lake Poopo', 'Lake Llanquihue'
          ], 's'),
          ...T([
            'Lake Vostok', 'Lake Khovsgol', 'Qinghai Lake', 'Poyang Lake', 'Dongting Lake',
            'Taihu', 'West Lake', 'Nam Co', 'Yamdrok Lake', 'Pangong Tso', 'Dal Lake',
            'Chilika Lake', 'Wular Lake', 'Lake Peipus', 'Lake Prespa', 'Lake Skadar',
            'LakeTrasimeno', 'Lake Trasimeno', 'Lake Bolsena', 'Lake Annecy', 'Lake Bourget',
            'Lake Chiemsee', 'Konigssee', 'Lake Tisza', 'Lake Managua', 'Laguna de Bay',
            'Lake Taal', 'Lake Natron', 'Lake Nakuru', 'Lake Bogoria', 'Lake Bangweulu', 'Lake Kariba'
          ], 'r'),
          ...T(['Lake Natron', 'Lake Vostok', 'Salar de Uyuni? salt flat', 'Lake Maracaibo'].filter(x => !x.includes('?')), 'd'),
          ['Lake Baikal', 'k', 'holds more unfrozen freshwater than all 5 North American Great Lakes combined!']
        ]
      },
      {
        id: 'r5',
        text: 'Name a country whose flag features a triangle shape',
        a: [
          ...T(['Czechia', 'Czech Republic', 'South Africa', 'Philippines', 'Cuba', 'Puerto Rico? territory', 'Jamaica', 'Bahamas', 'Palestine', 'Jordan'].filter(x => !x.includes('?')), 'p'),
          ...T(['Bosnia and Herzegovina', 'Nepal', 'Guyana', 'Sudan', 'South Sudan'], 't'),
          ...T([
            'Bahrain', 'Qatar', 'Kuwait', 'Comoros', 'Djibouti', 'Eritrea', 'Equatorial Guinea',
            'Mozambique', 'Sao Tome and Principe', 'Timor-Leste', 'East Timor', 'Vanuatu',
            'Zimbabwe', 'Saint Lucia', 'St. Lucia', 'Antigua and Barbuda', 'Grenada', 'Dominica',
            'Saint Vincent and the Grenadines', 'Seychelles', 'Belarus? no', 'Belize? no',
            'Marshall Islands', 'Nauru? star', 'Papua New Guinea? no', 'Solomon Islands', 'Trinidad and Tobago'
          ].filter(x => !x.includes('?')), 's'),
          ...T(['Timor-Leste', 'Comoros', 'Eritrea', 'Djibouti', 'Saint Lucia', 'Antigua and Barbuda'], 'r'),
          ...T(['Saint Lucia', 'Eritrea', 'Guyana'], 'd'),
          ['Nepal', 'k', 'not just triangles on the flag—the entire flag IS two stacked triangles!']
        ]
      },
      {
        id: 'r6',
        text: 'Name a country in Europe that begins with the letter B',
        a: [
          ...T(['Belgium', 'Bulgaria', 'Bosnia and Herzegovina', 'Bosnia', 'Belarus'], 'p'),
          ...T(['Britain', 'Great Britain'], 't'),
          ...T(['Belarus', 'Belgium', 'Bosnia and Herzegovina', 'Bulgaria'], 's'),
          ...T(['Bosnia & Herzegovina', 'Belgrade? city'].filter(x => !x.includes('?')), 'r'),
          ...T(['Belarus', 'Bulgaria'], 'd'),
          ['Bosnia and Herzegovina', 'k', 'only four sovereign B-countries in Europe, and this one brings a triangle!']
        ]
      },
      {
        id: 'r7',
        text: 'Name a famous desert, canyon, or national park in Utah or Arizona',
        a: [
          ...T(['Grand Canyon', 'Zion', 'Zion National Park', 'Bryce Canyon', 'Arches', 'Arches National Park', 'Monument Valley', 'Sedona', 'Painted Desert', 'Sonoran Desert'], 'p'),
          ...T(['Antelope Canyon', 'Canyonlands', 'Capitol Reef', 'Saguaro National Park', 'Horseshoe Bend'], 't'),
          ...T([
            'Petrified Forest', 'Petrified Forest National Park', 'Grand Staircase-Escalante',
            'Bonneville Salt Flats', 'Goblin Valley', 'Dead Horse Point', 'Coral Pink Sand Dunes',
            'Natural Bridges', 'Rainbow Bridge', 'Canyon de Chelly', 'Glen Canyon', 'Lake Powell',
            'Mojave Desert', 'Great Basin Desert', 'Colorado Plateau', 'Vermilion Cliffs',
            'The Wave', 'Coyote Buttes', 'Bear\'s Ears', 'Bears Ears', 'San Rafael Swell',
            'Chiricahua', 'Organ Pipe Cactus', 'Saguaro', 'Meteor Crater', 'Superstition Mountains',
            'Salt River Canyon', 'Oak Creek Canyon', 'Red Rock Canyon', 'Snow Canyon', 'Kolob Canyons'
          ], 's'),
          ...T([
            'Hovenweep', 'Cedar Breaks', 'Kodachrome Basin', 'Valley of the Gods', 'Muley Point',
            'Goosenecks State Park', 'Paria Canyon', 'Buckskin Gulch', 'Little Sahara',
            'San Xavier', 'Kofa', 'Cabeza Prieta', 'Wupatki', 'Sunset Crater', 'Montezuma Castle', 'Tonto'
          ], 'r'),
          ...T(['Buckskin Gulch', 'Coyote Buttes', 'Kodachrome Basin'], 'd'),
          ['Buckskin Gulch', 'k', 'longest, deepest slot canyon on Earth along the Utah-Arizona border!']
        ]
      }
    ]
  },
  {
    id: 'movies-15',
    mode: 'movies',
    gameNumber: 15,
    title: 'At the Movies #15',
    rounds: [
      {
        id: 'r1',
        text: 'Name a movie starring Zendaya, Jenna Ortega, or Anya Taylor-Joy',
        a: [
          ...T(['Dune', 'Dune: Part Two', 'Spider-Man: Homecoming', 'Spider-Man: Far From Home', 'Spider-Man: No Way Home', 'Challengers', 'The Greatest Showman', 'Furiosa', 'The Menu', 'The Super Mario Bros. Movie', 'Beetlejuice Beetlejuice', 'Scream', 'Scream VI'], 'p'),
          ...T(['The Witch', 'The VVitch', 'Split', 'Glass', 'Last Night in Soho', 'Emma.', 'Emma'], 't'),
          ...T([
            'The Northman', 'Amsterdam', 'Thoroughbreds', 'The New Mutants', 'Marrowbone',
            'Barry', 'Morgan', 'Viking', 'Here Are the Young Men', 'The Gorge', 'Sacrifice',
            'X', 'The Fallout', 'Yes Day', 'The Babysitter: Killer Queen', 'Studio 666',
            'American Carnage', 'Finestkind', 'Miller\'s Girl', 'Death of a Unicorn', 'Hurry Up Tomorrow',
            'Klara and the Sun', 'Iron Man 3', 'Insidious: Chapter 2', 'The Little Rascals Save the Day',
            'Malcolm & Marie', 'Smallfoot', 'Space Jam: A New Legacy', 'Zapped', 'Frenemies', 'Duck Duck Goose', 'The Drama'
          ], 's'),
          ...T(['The Fallout', 'Thoroughbreds', 'Morgan', 'Marrowbone', 'Barry', 'Playmobil: The Movie', 'Playmobil'], 'r'),
          ...T(['Vampire Academy (uncredited)', 'Atlantis? no', 'Thoroughbreds'].filter(x => !x.includes('?')), 'd'),
          ['The VVitch', 'k', 'two V’s, one unforgettable A24 debut!']
        ]
      },
      {
        id: 'r2',
        text: 'Name a movie based on a video game',
        a: [
          ...T(['The Super Mario Bros. Movie', 'Super Mario Bros.', 'Sonic the Hedgehog', 'Sonic the Hedgehog 2', 'Sonic the Hedgehog 3', 'Detective Pikachu', 'Pokemon: The First Movie', 'Five Nights at Freddy\'s', 'Barbie? toy', 'A Minecraft Movie', 'Minecraft'].filter(x => !x.includes('?')), 'p'),
          ...T(['Uncharted', 'Gran Turismo', 'The Angry Birds Movie', 'Rampage', 'Warcraft'], 't'),
          ...T([
            'Mortal Kombat', 'Mortal Kombat Annihilation', 'Street Fighter', 'Tomb Raider',
            'Lara Croft: Tomb Raider', 'Resident Evil', 'Silent Hill', 'Prince of Persia',
            'Prince of Persia: The Sands of Time', 'Assassin\'s Creed', 'Max Payne', 'Hitman',
            'Hitman: Agent 47', 'Need for Speed', 'Doom', 'Borderlands', 'Monster Hunter',
            'Werewolves Within', 'Free Guy? original', 'Ready Player One? book', 'Pixels? arcade inspired',
            'Dungeons & Dragons? tabletop', 'Angry Birds Movie 2', 'Ratchet & Clank',
            'Final Fantasy: The Spirits Within', 'Final Fantasy VII: Advent Children',
            'Kingsglaive: Final Fantasy XV', 'Double Dragon', 'Wing Commander', 'House of the Dead',
            'Alone in the Dark', 'BloodRayne', 'Postal', 'Far Cry', 'Dead or Alive', 'DOA',
            'Tekken', 'The King of Fighters', 'Professor Layton and the Eternal Diva', 'Ace Attorney',
            'Like a Dragon', 'Persona 3 The Movie', 'Ni no Kuni'
          ].filter(x => !x.includes('?')), 's'),
          ...T([
            'Super Mario Bros. (1993)', 'Street Fighter: The Legend of Chun-Li', 'In the Name of the King',
            'Max Payne (2008)', 'Dead Trigger', 'Heavenly Sword', 'Sly Cooper? cancelled',
            'Dofus', 'Yo-kai Watch: The Movie', 'Monster Strike', 'Fatal Frame', 'Forbidden Siren',
            'Corpse Party', 'Ao Oni', 'Phoenix Wright: Ace Attorney', 'Detention'
          ].filter(x => !x.includes('?')), 'r'),
          ...T(['Final Fantasy: The Spirits Within', 'Super Hornio Brothers? no', 'Detention (2019)'].filter(x => !x.includes('?')), 'd'),
          ['Werewolves Within', 'k', 'highest-rated video game adaptation on Rotten Tomatoes for years!']
        ]
      },
      {
        id: 'r3',
        text: 'Name a classic romantic comedy movie',
        a: [
          ...T(['When Harry Met Sally', 'Notting Hill', 'Pretty Woman', '10 Things I Hate About You', 'Clueless', 'Crazy Rich Asians', 'The Proposal', '27 Dresses', 'How to Lose a Guy in 10 Days', 'Bridget Jones\'s Diary'], 'p'),
          ...T(['Sleepless in Seattle', 'You\'ve Got Mail', 'Roman Holiday', 'It Happened One Night', 'Groundhog Day'], 't'),
          ...T([
            'My Best Friend\'s Wedding', 'Four Weddings and a Funeral', 'Love Actually', 'The Holiday',
            '500 Days of Summer', 'Crazy, Stupid, Love', 'Silver Linings Playbook', 'Palm Springs',
            'Always Be My Maybe', 'To All the Boys I\'ve Loved Before', 'Set It Up', 'Anyone But You',
            'Legally Blonde', 'Miss Congeniality', 'Sweet Home Alabama', '13 Going on 30',
            'Maid in Manhattan', 'The Wedding Singer', '50 First Dates', 'Along Came Polly',
            'Forgetting Sarah Marshall', 'Knocked Up', 'Trainwreck', 'The Big Sick',
            'There\'s Something About Mary', 'Say Anything', 'Sixteen Candles', 'The Princess Bride',
            'Moonstruck', 'Annie Hall', 'Manhattan', 'Broadcast News', 'As Good as It Gets',
            'Jerry Maguire', 'His Girl Friday', 'Bringing Up Baby', 'The Philadelphia Story',
            'The Apartment', 'Some Like It Hot', 'Breakfast at Tiffany\'s', 'Sabrina',
            'Amelie', 'Chocolat', 'My Big Fat Greek Wedding', 'Serendipity', 'Hitch', 'Easy A'
          ], 's'),
          ...T([
            'The Shop Around the Corner', 'The Lady Eve', 'Sullivan\'s Travels', 'The Awful Truth',
            'Palm Beach Story', 'My Man Godfrey', 'Ball of Fire', 'Holiday', 'Defending Your Life',
            'Crossing Delancey', 'A Fish Called Wanda', 'Roxanne', 'L.A. Story', 'While You Were Sleeping',
            'French Kiss', 'Return to Me', 'The American President', 'Dave', 'Much Ado About Nothing',
            'Obvious Child', 'Rye Lane', 'The Worst Person in the World', 'Sleeping with Other People'
          ], 'r'),
          ...T(['The Shop Around the Corner', 'Trouble in Paradise', 'Rye Lane'], 'd'),
          ['The Shop Around the Corner', 'k', '1940 Lubitsch classic remade 58 years later as You’ve Got Mail!']
        ]
      },
      {
        id: 'r4',
        text: 'Name a movie featuring time travel',
        a: [
          ...T(['Back to the Future', 'Back to the Future Part II', 'Back to the Future Part III', 'The Terminator', 'Terminator 2', 'Avengers: Endgame', 'Interstellar', 'Groundhog Day', 'Looper'], 'p'),
          ...T(['12 Monkeys', 'Primer', 'Donnie Darko', 'Tenet', 'About Time', 'Arrival'], 't'),
          ...T([
            'Bill & Ted\'s Excellent Adventure', 'Bill & Ted\'s Bogus Journey', 'Hot Tub Time Machine',
            'The Time Machine', 'Harry Potter and the Prisoner of Azkaban', 'X-Men: Days of Future Past',
            'Deadpool 2', 'Edge of Tomorrow', 'Palm Springs', 'Source Code', 'The Butterfly Effect',
            'Midnight in Paris', '13 Going on 30', 'Click', 'The Lake House', 'Somewhere in Time',
            'Timecop', 'Deja Vu', 'Star Trek IV: The Voyage Home', 'Star Trek (2009)',
            'Men in Black 3', 'The Adam Project', 'Everything Everywhere All at Once',
            'Doctor Strange', 'The Flash', 'Lightyear', 'Meet the Robinsons', 'Mr. Peabody & Sherman',
            'Teenage Mutant Ninja Turtles III', 'Army of Darkness', 'Safety Not Guaranteed',
            'Frequency', 'Time Bandits', 'Predestination', 'Project Almanac', 'Happy Death Day 2U'
          ], 's'),
          ...T([
            'La Jetée', 'La Jetee', 'Timecrimes', 'Los Cronocrimenes', 'Coherence? parallel worlds',
            'The Girl Who Leapt Through Time', 'Your Name', 'Suzume', 'Mirai',
            'The Navigator: A Medieval Odyssey', 'Time After Time', 'The Philadelphia Experiment',
            'The Final Countdown', 'Je t\'aime, je t\'aime', 'World of Tomorrow', 'Beyond the Infinite Two Minutes',
            'Summer Time Machine Blues', 'Triangle', 'Synchronic', 'The Endless', 'FAQ About Time Travel'
          ].filter(x => !x.includes('?')), 'r'),
          ...T(['La Jetée', 'Primer (2004)', 'Je t\'aime, je t\'aime', 'Timecrimes'], 'd'),
          ['Primer', 'k', 'needs a 4-page whiteboard diagram just to explain Tuesday!']
        ]
      },
      {
        id: 'r5',
        text: 'Name a movie starring Jim Carrey',
        a: [
          ...T(['The Mask', 'Ace Ventura: Pet Detective', 'Dumb and Dumber', 'The Truman Show', 'Bruce Almighty', 'How the Grinch Stole Christmas', 'The Grinch', 'Liar Liar', 'Sonic the Hedgehog'], 'p'),
          ...T(['Eternal Sunshine of the Spotless Mind', 'The Cable Guy', 'Man on the Moon', 'Yes Man'], 't'),
          ...T([
            'Ace Ventura: When Nature Calls', 'Batman Forever', 'Me, Myself & Irene',
            'The Majestic', 'Lemony Snicket\'s A Series of Unfortunate Events', 'Fun with Dick and Jane',
            'The Number 23', 'Horton Hears a Who!', 'A Christmas Carol', 'Mr. Popper\'s Penguins',
            'The Incredible Burt Wonderstone', 'Kick-Ass 2', 'Dumb and Dumber To',
            'Sonic the Hedgehog 2', 'Sonic the Hedgehog 3', 'Earth Girls Are Easy',
            'Once Bitten', 'Peggy Sue Got Married', 'The Dead Pool', 'Pink Cadillac',
            'I Love You Phillip Morris', 'The Bad Batch', 'Dark Crimes', 'Simon Birch', 'Doing Time on Maple Drive'
          ], 's'),
          ...T(['Copper Mountain', 'Finders Keepers', 'Rubberface', 'High Strung', 'True Crimes'], 'r'),
          ...T(['Once Bitten (1985)', 'Earth Girls Are Easy'], 'd'),
          ['The Truman Show', 'k', 'good afternoon, good evening, and good night!']
        ]
      },
      {
        id: 'r6',
        text: 'Name a movie from the 1980s starring Arnold Schwarzenegger or Sylvester Stallone',
        a: [
          ...T(['The Terminator', 'Predator', 'Rocky III', 'Rocky IV', 'First Blood', 'Rambo', 'Rambo: First Blood Part II', 'Commando', 'Total Recall? 1990', 'Twins'].filter(x => !x.includes('?')), 'p'),
          ...T(['The Running Man', 'Conan the Barbarian', 'Cobra', 'Tango & Cash'], 't'),
          ...T([
            'Conan the Destroyer', 'Red Sonja', 'Raw Deal', 'Red Heat', 'Rambo III',
            'Over the Top', 'Lock Up', 'Nighthawks', 'Escape to Victory', 'Victory',
            'Staying Alive? cameo', 'Rhinestone', 'Hercules in New York? 1970', 'Stay Hungry? 1976', 'The Villain? 1979'
          ].filter(x => !x.includes('?')), 's'),
          ...T(['Nighthawks (1981)', 'Escape to Victory', 'Raw Deal', 'Red Heat'], 'r'),
          ...T(['Tango & Cash (1989)', 'Rhinestone (1984)'], 'd'),
          ['Tango & Cash', 'k', 'when Stallone teamed up directly with Kurt Russell—and Arnold waited until 2010!']
        ]
      },
      {
        id: 'r7',
        text: 'Name a Disney or Pixar movie with a number in its title',
        a: [
          ...T(['Toy Story 2', 'Toy Story 3', 'Toy Story 4', 'Frozen 2', 'Frozen II', 'Inside Out 2', 'Moana 2', '101 Dalmatians', 'Cars 2', 'Cars 3', 'Incredibles 2'], 'p'),
          ...T(['Big Hero 6', '102 Dalmatians', '20,000 Leagues Under the Sea', 'One Hundred and One Dalmatians'], 't'),
          ...T([
            'Aladdin 2', 'The Return of Jafar', 'Aladdin and the King of Thieves? no',
            'The Lion King 2', 'The Lion King II: Simba\'s Pride', 'The Lion King 1½',
            'Toy Story 5', 'Zootopia 2', 'Cinderella II', 'Cinderella III',
            'The Little Mermaid II', 'Mulan II', 'Lilo & Stitch 2', 'Bambi II',
            'Tarzan II', 'Kronk\'s New Groove? no', 'Peter Pan 2', 'Return to Never Land? no',
            'Fantasia 2000', 'The Three Caballeros', 'Snow White and the Seven Dwarfs',
            'Seven Dwarfs', 'Three Little Pigs', 'Four? no', 'Finding Dory? no', 'Coco? no',
            'Tron: Legacy? no', 'National Treasure 2', 'Planes 2', 'Planes: Fire & Rescue? no',
            'The Mighty Ducks 2', 'D2: The Mighty Ducks', 'D3: The Mighty Ducks',
            'Homeward Bound II', 'Herbie? no', 'High School Musical 2', 'High School Musical 3',
            'Camp Rock 2', 'Descendants 2', 'Descendants 3', 'Zombies 2', 'Zombies 3',
            'Princess Diaries 2', 'Santa Clause 2', 'Santa Clause 3', 'Hocus Pocus 2'
          ].filter(x => !x.includes('?')), 's'),
          ...T(['The Three Lives of Thomasina', 'One of Our Dinosaurs Is Missing', 'Sixteen? no', 'Five? no', '20000 Leagues Under the Sea', 'The Seven? no', 'The Thousand? no', '101 Dalmatians II: Patch\'s London Adventure'].filter(x => !x.includes('?')), 'r'),
          ...T(['Fantasia 2000', 'The Three Lives of Thomasina', 'The Lion King 1½'], 'd'),
          ['The Lion King 1½', 'k', 'Timon & Pumbaa’s MST3K-style fractional sequel!']
        ]
      }
    ]
  },
  {
    id: 'sports-15',
    mode: 'sports',
    gameNumber: 15,
    title: 'Sports #15',
    rounds: [
      {
        id: 'r1',
        text: 'Name an NFL quarterback who has thrown for 50,000+ career passing yards',
        a: [
          ...T(['Tom Brady', 'Drew Brees', 'Peyton Manning', 'Brett Favre', 'Ben Roethlisberger', 'Aaron Rodgers', 'Philip Rivers', 'Matt Ryan', 'Dan Marino', 'Eli Manning', 'Matthew Stafford'], 'p'),
          ...T(['John Elway', 'Warren Moon'], 't'),
          ...T([
            'Tom Brady', 'Drew Brees', 'Peyton Manning', 'Brett Favre', 'Ben Roethlisberger',
            'Philip Rivers', 'Matt Ryan', 'Dan Marino', 'Aaron Rodgers', 'Eli Manning',
            'Matthew Stafford', 'John Elway', 'Warren Moon'
          ], 's'),
          ...T(['Warren Moon', 'Fran Tarkenton? 47k', 'John Elway', 'Dan Marino'].filter(x => !x.includes('?')), 'r'),
          ...T(['Warren Moon (CFL+NFL)'], 'd'),
          ['Drew Brees', 'k', 'over 80,000 passing yards—still second only to Tom Brady!']
        ]
      },
      {
        id: 'r2',
        text: 'Name a Summer Olympic sport that does NOT involve racing on foot or in water',
        a: [
          ...T(['Gymnastics', 'Basketball', 'Soccer', 'Football', 'Volleyball', 'Beach volleyball', 'Tennis', 'Boxing', 'Wrestling', 'Archery', 'Shooting', 'Golf', 'Weightlifting', 'Fencing', 'Judo', 'Taekwondo'], 'p'),
          ...T(['Badminton', 'Table tennis', 'Ping pong', 'Skateboarding', 'Surfing', 'Sport climbing', 'Breaking'], 't'),
          ...T([
            'Artistic gymnastics', 'Rhythmic gymnastics', 'Trampoline', 'Diving', 'Equestrian',
            'Dressage', 'Show jumping', 'Eventing', 'Cycling', 'Track cycling', 'BMX',
            'Mountain biking', 'Road cycling', 'Field hockey', 'Handball', 'Rugby sevens',
            'High jump', 'Long jump', 'Triple jump', 'Pole vault', 'Shot put', 'Discus',
            'Javelin', 'Hammer throw', 'Decathlon', 'Heptathlon', 'Pentathlon', 'Modern pentathlon',
            '3x3 basketball', 'Baseball', 'Softball', 'Cricket', 'Lacrosse', 'Flag football', 'Squash'
          ], 's'),
          ...T(['Tug of war (historic)', 'Polo (historic)', 'Croquet (historic)', 'Rackets', 'Jeu de paume', 'Roque', 'Basque pelota', 'Trampoline gymnastics'], 'r'),
          ...T(['Tug of war', 'Solo synchronized swimming? in water', 'Standing high jump', 'Basque pelota'].filter(x => !x.includes('?')), 'd'),
          ['Tug of war', 'k', 'contested at five straight Summer Olympics from 1900 to 1920!']
        ]
      },
      {
        id: 'r3',
        text: 'Name a famous NASCAR Cup Series driver (past or present)',
        a: [
          ...T(['Richard Petty', 'Dale Earnhardt', 'Dale Earnhardt Jr.', 'Jeff Gordon', 'Jimmie Johnson', 'Tony Stewart', 'Kyle Busch', 'Kevin Harvick', 'Denny Hamlin', 'Chase Elliott', 'Joey Logano', 'Kyle Larson'], 'p'),
          ...T(['Darrell Waltrip', 'Cale Yarborough', 'David Pearson', 'Rusty Wallace', 'Mark Martin', 'Carl Edwards'], 't'),
          ...T([
            'Bobby Allison', 'Bill Elliott', 'Terry Labonte', 'Bobby Labonte', 'Dale Jarrett',
            'Matt Kenseth', 'Kurt Busch', 'Brad Keselowski', 'Martin Truex Jr.', 'Ryan Blaney',
            'William Byron', 'Tyler Reddick', 'Christopher Bell', 'Ross Chastain', 'Alex Bowman',
            'Bubba Wallace', 'Daniel Suarez', 'Aric Almirola', 'Clint Bowyer', 'Kasey Kahne',
            'Greg Biffle', 'Ryan Newman', 'Jamie McMurray', 'Jeff Burton', 'Ward Burton',
            'Sterling Marlin', 'Ricky Rudd', 'Ernie Irvan', 'Davey Allison', 'Alan Kulwicki',
            'Tim Richmond', 'Benny Parsons', 'Harry Gant', 'Geoff Bodine', 'Ned Jarrett',
            'Lee Petty', 'Junior Johnson', 'Fireball Roberts', 'Buck Baker', 'Herb Thomas',
            'Tim Flock', 'Fred Lorenzen', 'Buddy Baker', 'Danica Patrick', 'Shane van Gisbergen'
          ], 's'),
          ...T([
            'Wendell Scott', 'Louise Smith', 'Janet Guthrie', 'Red Byron', 'Rex White',
            'Joe Weatherly', 'Cotton Owens', 'Tiny Lund', 'Marvin Panch', 'Curtis Turner',
            'Fonty Flock', 'Marshall Teague', 'Morgan Shepherd', 'Lake Speed', 'Dick Trickle', 'Hut Stricklin'
          ], 'r'),
          ...T(['Wendell Scott', 'Red Byron', 'Alan Kulwicki', 'Dick Trickle'], 'd'),
          ['Wendell Scott', 'k', 'first Black driver to win a premier NASCAR Cup race in 1963!']
        ]
      },
      {
        id: 'r4',
        text: 'Name a famous soccer (football) stadium around the world',
        a: [
          ...T(['Wembley', 'Wembley Stadium', 'Camp Nou', 'Santiago Bernabeu', 'Old Trafford', 'Anfield', 'San Siro', 'Maracana', 'Azteca', 'Estadio Azteca'], 'p'),
          ...T(['Allianz Arena', 'Signal Iduna Park', 'Westfalenstadion', 'Stamford Bridge', 'Emirates Stadium', 'Parc des Princes'], 't'),
          ...T([
            'Etihad Stadium', 'Tottenham Hotspur Stadium', 'St. James\' Park', 'Villa Park',
            'Goodison Park', 'Elland Road', 'Celtic Park', 'Ibrox', 'Hampden Park',
            'Metropolitano', 'San Mames', 'Mestalla', 'Stadio Olimpico', 'Allianz Stadium',
            'Diego Armando Maradona Stadium', 'San Paolo', 'Johan Cruyff Arena', 'De Kuip',
            'Estadio da Luz', 'Estadio do Dragao', 'Stade de France', 'Velodrome', 'Olympiastadion',
            'Volksparkstadion', 'La Bombonera', 'Monumental', 'El Monumental', 'Centenario',
            'Estadio Centenario', 'Rose Bowl', 'MetLife Stadium', 'SoFi Stadium', 'Mercedes-Benz Stadium',
            'Lumen Field', 'BMO Field', 'Lusail Stadium', 'King Fahd Stadium', 'Yokohama International Stadium'
          ], 's'),
          ...T([
            'Craven Cottage', 'Bramall Lane', 'Turf Moor', 'Molineux', 'Portman Road',
            'Stadio Artemio Franchi', 'Luigi Ferraris', 'Ataturk Olympic Stadium', 'Vodafone Park',
            'Sukru Saracoglu', 'Ipurua', 'El Sadar', 'Balaidos', 'Neo Quimica Arena',
            'Morumbi', 'Mineirao', 'Beira-Rio', 'Palacio? no', 'Estadio Nacional', 'Soccer City', 'FNB Stadium'
          ].filter(x => !x.includes('?')), 'r'),
          ...T(['Bramall Lane (1862)', 'Estadio Hernando Siles', 'Victoria Stadium (Gibraltar)'], 'd'),
          ['Bramall Lane', 'k', 'oldest major stadium in the world still hosting pro soccer since 1862!']
        ]
      },
      {
        id: 'r5',
        text: 'Name an MLB team that plays in the National League',
        a: [
          ...T(['Los Angeles Dodgers', 'Dodgers', 'Atlanta Braves', 'Braves', 'New York Mets', 'Mets', 'Philadelphia Phillies', 'Phillies', 'Chicago Cubs', 'Cubs', 'St. Louis Cardinals', 'Cardinals', 'San Francisco Giants', 'Giants', 'San Diego Padres', 'Padres'], 'p'),
          ...T(['Arizona Diamondbacks', 'Milwaukee Brewers', 'Cincinnati Reds', 'Pittsburgh Pirates', 'Colorado Rockies', 'Washington Nationals', 'Miami Marlins'], 't'),
          ...T([
            'Arizona Diamondbacks', 'D-backs', 'Atlanta Braves', 'Chicago Cubs', 'Cincinnati Reds',
            'Colorado Rockies', 'Los Angeles Dodgers', 'Miami Marlins', 'Milwaukee Brewers',
            'New York Mets', 'Philadelphia Phillies', 'Pittsburgh Pirates', 'San Diego Padres',
            'San Francisco Giants', 'St. Louis Cardinals', 'Washington Nationals',
            'Braves', 'Cubs', 'Reds', 'Rockies', 'Dodgers', 'Marlins', 'Brewers', 'Mets',
            'Phillies', 'Pirates', 'Padres', 'Giants', 'Cardinals', 'Nationals', 'Nats',
            'Montreal Expos', 'Florida Marlins', 'Brooklyn Dodgers', 'New York Giants', 'Houston Colt .45s', 'Houston Astros (formerly)'
          ], 's'),
          ...T(['Montreal Expos', 'Brooklyn Dodgers', 'New York Giants', 'Boston Braves', 'Milwaukee Braves'], 'r'),
          ...T(['Montreal Expos (1969-2004)', 'Boston Beaneaters'], 'd'),
          ['Milwaukee Brewers', 'k', 'played 28 seasons in the American League before switching to the NL in 1998!']
        ]
      },
      {
        id: 'r6',
        text: 'Name a boxer or UFC/MMA fighter who became a household name',
        a: [
          ...T(['Muhammad Ali', 'Mike Tyson', 'Floyd Mayweather', 'Manny Pacquiao', 'Conor McGregor', 'Khabib Nurmagomedov', 'Ronda Rousey', 'George Foreman', 'Joe Frazier', 'Sugar Ray Leonard', 'Rocky Marciano'], 'p'),
          ...T(['Jon Jones', 'Anderson Silva', 'Georges St-Pierre', 'GSP', 'Canelo Alvarez', 'Tyson Fury', 'Anthony Joshua', 'Oleksandr Usyk'], 't'),
          ...T([
            'Joe Louis', 'Jack Dempsey', 'Jack Johnson', 'Sugar Ray Robinson', 'Marvin Hagler',
            'Thomas Hearns', 'Roberto Duran', 'Oscar De La Hoya', 'Evander Holyfield',
            'Lennox Lewis', 'Wladimir Klitschko', 'Vitali Klitschko', 'Larry Holmes',
            'Sonny Liston', 'Jake LaMotta', 'Julio Cesar Chavez', 'Felix Trinidad',
            'Roy Jones Jr.', 'Bernard Hopkins', 'Andre Ward', 'Terence Crawford', 'Naoya Inoue',
            'Gennady Golovkin', 'GGG', 'Vasiliy Lomachenko', 'Gervonta Davis', 'Ryan Garcia',
            'Deontay Wilder', 'Katie Taylor', 'Claressa Shields', 'Amanda Serrano', 'Laila Ali',
            'Brock Lesnar', 'Chuck Liddell', 'Tito Ortiz', 'Randy Couture', 'Matt Hughes',
            'BJ Penn', 'Jose Aldo', 'Demetrious Johnson', 'Daniel Cormier', 'Stipe Miocic',
            'Francis Ngannou', 'Israel Adesanya', 'Alex Pereira', 'Islam Makhachev',
            'Max Holloway', 'Charles Oliveira', 'Dustin Poirier', 'Justin Gaethje',
            'Nate Diaz', 'Nick Diaz', 'Amanda Nunes', 'Valentina Shevchenko', 'Zhang Weili', 'Holly Holm', 'Ilia Topuria'
          ], 's'),
          ...T([
            'Henry Armstrong', 'Willie Pep', 'Archie Moore', 'Ezzard Charles', 'Jersey Joe Walcott',
            'Joe Calzaghe', 'Ricky Hatton', 'Naseem Hamed', 'Pernell Whitaker', 'James Toney',
            'Fedor Emelianenko', 'Mirko Cro Cop', 'Wanderlei Silva', 'Kazushi Sakuraba',
            'Royce Gracie', 'Ken Shamrock', 'Dan Severn', 'Bas Rutten', 'Kimbo Slice', 'Urijah Faber'
          ], 'r'),
          ...T(['Henry Armstrong', 'Willie Pep', 'Kazushi Sakuraba', 'Fedor Emelianenko'], 'd'),
          ['Henry Armstrong', 'k', 'held featherweight, lightweight, and welterweight world titles simultaneously in 1938!']
        ]
      },
      {
        id: 'r7',
        text: 'Name a sports team nickname that does NOT end in the letter S',
        a: [
          ...T(['Heat', 'Miami Heat', 'Magic', 'Orlando Magic', 'Jazz', 'Utah Jazz', 'Thunder', 'Oklahoma City Thunder', 'Wild', 'Minnesota Wild', 'Avalanche', 'Colorado Avalanche', 'Lightning', 'Tampa Bay Lightning', 'Kraken', 'Seattle Kraken'], 'p'),
          ...T(['Red Sox', 'White Sox', 'Crimson Tide', 'Fighting Irish', 'Stanford Cardinal', 'Tulane Green Wave'], 't'),
          ...T([
            'Boston Red Sox', 'Chicago White Sox', 'Utah Mammoth', 'Utah Hockey Club',
            'New England Revolution', 'LA Galaxy', 'Inter Miami', 'Chicago Fire',
            'Orlando City', 'Colorado Rapids', 'FC Dallas', 'Seattle Sounders? S',
            'Alabama Crimson Tide', 'Notre Dame Fighting Irish', 'Stanford Cardinal',
            'Syracuse Orange', 'Harvard Crimson', 'Cornell Big Red', 'Dartmouth Big Green',
            'North Texas Mean Green', 'Marshall Thundering Herd', 'NC State Wolfpack',
            'Nevada Wolf Pack', 'Navy Midshipmen', 'Army Black Knights? S',
            'Air Force Falcons? S', 'Delaware Fightin\' Blue Hens? S', 'UMass Minutemen',
            'Wake Forest Demon Deacons? S', 'Hofstra Pride', 'Manhattan Jaspers? S',
            'Illinois Fighting Illini', 'Oklahoma Sooners? S', 'Tennessee Volunteers? S',
            'WNBA Lynx', 'Minnesota Lynx', 'Seattle Storm', 'Chicago Sky', 'Indiana Fever',
            'New York Liberty', 'Phoenix Mercury', 'Connecticut Sun', 'Atlanta Dream', 'Dallas Wings? S', 'Golden State Valkyries? S'
          ].filter(x => !x.includes('?')), 's'),
          ...T([
            'Colorado Avalanche', 'Tampa Bay Lightning', 'Minnesota Wild', 'Seattle Kraken',
            'Los Angeles Galaxy', 'New England Revolution', 'Chicago Fire', 'Montreal Impact',
            'Washington Football Team', 'Hartford Yard Goats? S', 'Akron Zips? S',
            'Penn State Nittany Lions? S', 'Wichita State Shockers? S', 'Loyola Ramblers? S',
            'Rhode Island Rams? S', 'Vermont Catamounts? S', 'Drexel Dragons? S', 'Iona Gaels? S',
            'UC Santa Cruz Banana Slugs? S', 'Evergreen Geoducks? S', 'Nebraska Cornhuskers? S'
          ].filter(x => !x.includes('?')), 'r'),
          ...T(['Stanford Cardinal', 'Illinois Fighting Illini', 'Syracuse Orange', 'Connecticut Sun'], 'd'),
          ['Syracuse Orange', 'k', 'switched from Orangemen to a singular citrus in 2004!']
        ]
      }
    ]
  },
  // === GEOGRAPHY #15 ===
  {
    id: 'geo-15',
    mode: 'geography',
    gameNumber: 15,
    title: 'Geography #15',
    rounds: [
      {
        id: 'r1',
        text: 'Name a US state that borders at least 6 other states',
        a: [
          ...T(['Tennessee', 'Missouri', 'Kentucky', 'Colorado', 'Texas? 4', 'Pennsylvania', 'Ohio? 5', 'Illinois? 5'].filter(x => !x.includes('?')), 'p'),
          ...T(['Wyoming', 'South Dakota', 'Nebraska', 'Oklahoma', 'Arkansas', 'Iowa'], 't'),
          ...T([
            'Tennessee', 'Missouri', 'Kentucky', 'Colorado', 'Nebraska', 'South Dakota',
            'Wyoming', 'Iowa', 'Arkansas', 'Oklahoma', 'Pennsylvania', 'Utah', 'Idaho', 'Nevada? 5'
          ].filter(x => !x.includes('?')), 's'),
          ...T(['Idaho', 'Utah', 'Nevada? 5', 'West Virginia? 5', 'Arizona? 5', 'New Mexico? 5', 'Alabama? 4'].filter(x => !x.includes('?')), 'r'),
          ...T(['Tennessee (8)', 'Missouri (8)', 'Kentucky (7)', 'Colorado (7)'], 'd'),
          ['Tennessee & Missouri', 'k', 'tied at 8 neighboring states each—most in the country!']
        ]
      },
      {
        id: 'r2',
        text: 'Name a country that borders Russia',
        a: [
          ...T(['China', 'Ukraine', 'Finland', 'Poland', 'Belarus', 'North Korea', 'Mongolia', 'Kazakhstan', 'Georgia', 'Norway'], 'p'),
          ...T(['Estonia', 'Latvia', 'Lithuania', 'Azerbaijan'], 't'),
          ...T([
            'Norway', 'Finland', 'Estonia', 'Latvia', 'Lithuania', 'Poland', 'Belarus',
            'Ukraine', 'Georgia', 'Azerbaijan', 'Kazakhstan', 'China', 'Mongolia', 'North Korea'
          ], 's'),
          ...T(['Lithuania (Kaliningrad)', 'Poland (Kaliningrad)', 'North Korea', 'Norway'], 'r'),
          ...T(['North Korea (17 km border)', 'Norway (196 km)'], 'd'),
          ['North Korea', 'k', 'shares a tiny 17 km river border with Russia across the Tumen!']
        ]
      },
      {
        id: 'r3',
        text: 'Name a country whose name ends with -stan',
        a: [
          ...T(['Pakistan', 'Afghanistan', 'Kazakhstan', 'Uzbekistan', 'Turkmenistan', 'Kyrgyzstan', 'Tajikistan'], 'p'),
          ...T(['Tajikistan', 'Kyrgyzstan', 'Turkmenistan'], 't'),
          ...T(['Afghanistan', 'Kazakhstan', 'Kyrgyzstan', 'Pakistan', 'Tajikistan', 'Turkmenistan', 'Uzbekistan'], 's'),
          ...T(['Kyrgyzstan', 'Tajikistan', 'Turkmenistan'], 'r'),
          ...T(['Turkmenistan', 'Kyrgyzstan'], 'd'),
          ['Hayastan (Armenia)', 'k', 'locals call Armenia “Hayastan,” even though only 7 UN names end in -stan!']
        ]
      },
      {
        id: 'r4',
        text: 'Name a famous bay, harbor, or sound in North America',
        a: [
          ...T(['San Francisco Bay', 'Chesapeake Bay', 'Hudson Bay', 'Tampa Bay', 'Puget Sound', 'Long Island Sound', 'Bay of Fundy'], 'p'),
          ...T(['Monterey Bay', 'Biscayne Bay', 'Galveston Bay', 'Mobile Bay', 'Green Bay'], 't'),
          ...T([
            'Cape Cod Bay', 'Massachusetts Bay', 'Buzzards Bay', 'Narragansett Bay',
            'Delaware Bay', 'New York Harbor', 'Boston Harbor', 'San Diego Bay',
            'Humboldt Bay', 'Half Moon Bay', 'Tomales Bay', 'San Pablo Bay', 'Suisun Bay',
            'Prince William Sound', 'Glacier Bay', 'Cook Inlet', 'Bristol Bay', 'Norton Sound',
            'Kotzebue Sound', 'Howe Sound', 'Burrard Inlet', 'English Bay', 'Georgian Bay',
            'James Bay', 'Ungava Bay', 'Baffin Bay', 'Bay of St. Lawrence', 'Chaleur Bay',
            'Passamaquoddy Bay', 'Penobscot Bay', 'Casco Bay', 'Albemarle Sound', 'Pamlico Sound',
            'Sarasota Bay', 'Pensacola Bay', 'Corpus Christi Bay', 'Baffin Bay (Texas)',
            'Sagami? Japan', 'Pearl Harbor', 'Hanauma Bay', 'Hilo Bay', 'Kealakekua Bay',
            'Bay of Campeche', 'Bay of Banderas', 'Magdalena Bay', 'Bahia de Todos Santos'
          ].filter(x => !x.includes('?')), 's'),
          ...T([
            'Fundy', 'Frobisher Bay', 'Resolute Bay', 'Queen Charlotte Sound', 'Barkley Sound',
            'Clayoquot Sound', 'Desolation Sound', 'Johnstone Strait? strait', 'Kachemak Bay',
            'Matagorda Bay', 'Aransas Bay', 'Barataria Bay', 'Apalachicola Bay', 'Winyah Bay',
            'Mobjack Bay', 'Raritan Bay', 'Jamaica Bay', 'Peconic Bay', 'Great South Bay'
          ].filter(x => !x.includes('?')), 'r'),
          ...T(['Ungava Bay', 'Winyah Bay', 'Peconic Bay'], 'd'),
          ['Bay of Fundy', 'k', 'highest tidal range on Earth—over 16 meters (53 ft) vertical swing!']
        ]
      },
      {
        id: 'r5',
        text: 'Name a famous palace, castle, or fortress in the world',
        a: [
          ...T(['Buckingham Palace', 'Palace of Versailles', 'Versailles', 'Windsor Castle', 'Tower of London', 'Edinburgh Castle', 'Neuschwanstein Castle', 'Alhambra', 'Forbidden City'], 'p'),
          ...T(['Schönbrunn Palace', 'Schonbrunn', 'Krak des Chevaliers', 'Himeji Castle', 'Mont-Saint-Michel'], 't'),
          ...T([
            'Kensington Palace', 'Hampton Court Palace', 'Blenheim Palace', 'Balmoral Castle',
            'Stirling Castle', 'Warwick Castle', 'Dover Castle', 'Conwy Castle', 'Caernarfon Castle',
            'Blarney Castle', 'Dublin Castle', 'Rock of Cashel', 'Château de Chambord',
            'Château de Chenonceau', 'Fontainebleau', 'Louvre Palace', 'Prague Castle',
            'Buda Castle', 'Bran Castle', 'Peleș Castle', 'Peles Castle', 'Hohenzollern Castle',
            'Heidelberg Castle', 'Eltz Castle', 'Hohensalzburg Fortress', 'Wawel Castle',
            'Malbork Castle', 'Kronborg', 'Frederiksborg Palace', 'Drottningholm Palace',
            'Royal Palace of Madrid', 'Alcázar of Segovia', 'Pena Palace', 'Castelo de São Jorge',
            'Topkapi Palace', 'Dolmabahçe Palace', 'Winter Palace', 'Peterhof Palace',
            'Grand Kremlin Palace', 'Catherine Palace', 'Amber Fort', 'Mysore Palace',
            'Red Fort', 'Mehrangarh Fort', 'Potala Palace', 'Gyeongbokgung', 'Matsumoto Castle',
            'Osaka Castle', 'Nijo Castle', 'Kumamoto Castle', 'Imperial Palace', 'Iolani Palace', 'Hearst Castle'
          ], 's'),
          ...T([
            'Malbork', 'Krak des Chevaliers', 'Sigiriya',
            'Citadel of Aleppo', 'Alamut', 'Derawar Fort', 'Golconda Fort', 'Chittorgarh Fort',
            'Shuri Castle', 'Hikone Castle', 'Inuyama Castle', 'Palais Idéal', 'Vaux-le-Vicomte',
            'Castel del Monte', 'Castel Sant\'Angelo', 'Sforza Castle', 'Doge\'s Palace',
            'Palazzo Pitti', 'Belvedere Palace', 'Hofburg', 'Sanssouci', 'Charlottenburg Palace',
            'Linderhof', 'Herrenchiemsee', 'Rosenborg Castle', 'Christiansborg Palace', 'Akershus Fortress'
          ], 'r'),
          ...T(['Sigiriya', 'Derawar Fort', 'Castel del Monte', 'Malbork Castle'], 'd'),
          ['Malbork Castle', 'k', 'Teutonic brick fortress in Poland—largest castle on Earth by land area!']
        ]
      },
      {
        id: 'r6',
        text: 'Name a US territory or Canadian province/territory',
        a: [
          ...T(['Puerto Rico', 'Guam', 'US Virgin Islands', 'American Samoa', 'Northern Mariana Islands', 'Ontario', 'Quebec', 'British Columbia', 'Alberta', 'Manitoba', 'Saskatchewan', 'Nova Scotia', 'New Brunswick', 'Yukon'], 'p'),
          ...T(['Nunavut', 'Northwest Territories', 'Prince Edward Island', 'PEI', 'Newfoundland and Labrador'], 't'),
          ...T([
            'Alberta', 'British Columbia', 'Manitoba', 'New Brunswick', 'Newfoundland and Labrador',
            'Newfoundland', 'Nova Scotia', 'Ontario', 'Prince Edward Island', 'Quebec', 'Saskatchewan',
            'Northwest Territories', 'Nunavut', 'Yukon', 'Yukon Territory',
            'Puerto Rico', 'Guam', 'American Samoa', 'U.S. Virgin Islands', 'Virgin Islands',
            'Northern Mariana Islands', 'Saipan', 'Midway Atoll', 'Wake Island', 'Palmyra Atoll', 'Baker Island', 'Jarvis Island'
          ], 's'),
          ...T(['Kingman Reef', 'Johnston Atoll', 'Howland Island', 'Navassa Island', 'Serranilla Bank'], 'r'),
          ...T(['Palmyra Atoll', 'Kingman Reef', 'Nunavut (1999)'], 'd'),
          ['Nunavut', 'k', 'created in 1999—bigger than Mexico with fewer than 40,000 residents!']
        ]
      },
      {
        id: 'r7',
        text: 'Name a country located in South America, Central America, or the Caribbean whose capital is NOT coastal',
        a: [
          ...T(['Mexico', 'Mexico City', 'Brazil', 'Brasilia', 'Colombia', 'Bogota', 'Bogotá', 'Bolivia', 'La Paz', 'Sucre', 'Ecuador', 'Quito', 'Chile', 'Santiago', 'Costa Rica', 'San Jose', 'Guatemala', 'Guatemala City', 'Paraguay', 'Asuncion', 'Honduras', 'Tegucigalpa', 'El Salvador', 'San Salvador'], 'p'),
          ...T(['Belize', 'Belmopan', 'Nicaragua', 'Managua'], 't'),
          ...T([
            'Bolivia', 'Brazil', 'Chile', 'Colombia', 'Costa Rica', 'Ecuador', 'El Salvador',
            'Guatemala', 'Honduras', 'Mexico', 'Nicaragua', 'Paraguay', 'Belize'
          ], 's'),
          ...T(['Belize (Belmopan)', 'Nicaragua (Managua)', 'Paraguay (Asunción)', 'Bolivia (La Paz/Sucre)'], 'r'),
          ...T(['Belmopan', 'Sucre'], 'd'),
          ['Belmopan, Belize', 'k', 'built inland in 1970 after Hurricane Hattie wrecked coastal Belize City!']
        ]
      }
    ]
  }
];

