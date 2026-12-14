import { CompactAnswerTuple, KrillionGameSet, KrillionModeId } from './krillionTypes';

function makeGame(
  id: string,
  mode: KrillionModeId,
  gameNumber: number,
  title: string,
  rounds: Array<{ text: string; note?: string; a: CompactAnswerTuple[] }>
): KrillionGameSet {
  return {
    id,
    mode,
    gameNumber,
    title,
    rounds: rounds.map((r, i) => ({
      id: `${id}-r${i + 1}`,
      text: r.text,
      note: r.note,
      a: r.a
    }))
  };
}

export const REAL_PACK_GAMES_2: KrillionGameSet[] = [
  // ===================== AT THE MOVIES #10 – #13 =====================
  makeGame('movies-10', 'movies', 10, 'At the Movies #10', [
    {
      text: 'Name a movie starring Tom Cruise',
      a: [
        ['Top Gun', 'p'], ['Mission: Impossible', 'p'], ['Top Gun: Maverick', 'p'], ['Jerry Maguire', 't'],
        ['Edge of Tomorrow', 't'], ['Rain Man', 's'], ['Risky Business', 's'], ['Minority Report', 's'],
        ['A Few Good Men', 's'], ['The Last Samurai', 's'], ['Collateral', 'r'], ['Tropic Thunder', 'r'],
        ['Eyes Wide Shut', 'r'], ['Magnolia', 'd'],
        ['Legend', 'k', 'Ridley Scott’s glittering 1985 fairy tale featuring young Tom Cruise rescuing unicorns from Tim Curry’s crimson devil.']
      ]
    },
    {
      text: 'Name a movie directed by James Cameron',
      a: [
        ['Titanic', 'p'], ['Avatar', 'p'], ['Terminator', 'p'], ['Terminator 2', 't'], ['Aliens', 't'],
        ['True Lies', 's'], ['Avatar: The Way of Water', 's'], ['The Abyss', 'r'],
        ['Piranha II', 'k', '1982’s flying-piranha horror sequel where Cameron famously cut his teeth before firing off The Terminator.']
      ]
    },
    {
      text: 'Name an iconic movie robot or android',
      a: [
        ['WALL-E', 'p'], ['R2-D2', 'p'], ['C-3PO', 'p'], ['Terminator', 'p'], ['Optimus Prime', 't'],
        ['Baymax', 't'], ['Iron Giant', 's'], ['BB-8', 's'], ['HAL 9000', 's'], ['Data', 's'], ['RoboCop', 's'],
        ['Sonny', 'r'], ['TARS', 'r'], ['Johnny 5', 'r'], ['Maria', 'd'],
        ['Gort', 'k', 'Seamless towering silver sentinel standing guard beside Klaatu’s saucer in 1951’s The Day the Earth Stood Still.']
      ]
    },
    {
      text: 'Name a movie about cooking, restaurants, or food',
      a: [
        ['Ratatouille', 'p'], ['Chef', 'p'], ['The Menu', 'p'], ['Cloudy with a Chance of Meatballs', 't'],
        ['Willy Wonka', 't'], ['Julie & Julia', 's'], ['Burnt', 's'], ['Chocolat', 's'], ['Jiro Dreams of Sushi', 'r'],
        ['Big Night', 'r'], ['Eat Drink Man Woman', 'd'],
        ['Tampopo', 'k', 'Juzo Itami’s euphoric 1985 “ramen western” about a truck driver tutoring a struggling noodle-shop owner.']
      ]
    },
    {
      text: 'Name a movie starring Scarlett Johansson',
      a: [
        ['Avengers', 'p'], ['Black Widow', 'p'], ['Marriage Story', 't'], ['Lost in Translation', 't'],
        ['Lucy', 's'], ['Jojo Rabbit', 's'], ['Her', 's'], ['The Prestige', 's'], ['Sing', 's'],
        ['Under the Skin', 'r'], ['Ghost World', 'r'], ['Match Point', 'd'],
        ['Isle of Dogs', 'k', 'Lends her deadpan voice to Nutmeg, a pampered former show dog surviving Trash Island in stop-motion.']
      ]
    },
    {
      text: 'Name a famous zombie movie',
      a: [
        ['World War Z', 'p'], ['Train to Busan', 'p'], ['Zombieland', 'p'], ['28 Days Later', 't'],
        ['Shaun of the Dead', 't'], ['Night of the Living Dead', 's'], ['Dawn of the Dead', 's'], ['I Am Legend', 's'],
        ['Warm Bodies', 's'], ['Army of the Dead', 'r'], ['Rec', 'r'], ['One Cut of the Dead', 'd'],
        ['White Zombie', 'k', '1932 Bela Lugosi chiller widely recognized as the very first feature-length zombie movie ever filmed.']
      ]
    },
    {
      text: 'Name a movie soundtrack or score by John Williams',
      a: [
        ['Star Wars', 'p'], ['Jurassic Park', 'p'], ['Jaws', 'p'], ['Harry Potter', 'p'], ['Indiana Jones', 't'],
        ['E.T.', 't'], ['Superman', 's'], ['Home Alone', 's'], ['Schindler’s List', 's'], ['Hook', 'r'],
        ['Catch Me If You Can', 'r'], ['Close Encounters', 'd'],
        ['The Long Goodbye', 'k', 'Before galactic fanfares, Williams wrote slick smoky jazz variations for Robert Altman’s 1973 noir!']
      ]
    }
  ]),

  makeGame('movies-11', 'movies', 11, 'At the Movies #11', [
    {
      text: 'Name a movie directed by Alfred Hitchcock',
      a: [
        ['Psycho', 'p'], ['Vertigo', 'p'], ['Rear Window', 'p'], ['The Birds', 't'], ['North by Northwest', 't'],
        ['Dial M for Murder', 's'], ['Rope', 's'], ['Rebecca', 's'], ['Strangers on a Train', 'r'], ['Notorious', 'r'],
        ['Shadow of a Doubt', 'd'], ['The 39 Steps', 'd'],
        ['Frenzy', 'k', '1972 London serial-killer homecoming—Hitchcock’s penultimate thriller and first film made back in England in decades.']
      ]
    },
    {
      text: 'Name a movie starring Meryl Streep',
      a: [
        ['The Devil Wears Prada', 'p'], ['Mamma Mia!', 'p'], ['Sophie’s Choice', 't'], ['Kramer vs. Kramer', 't'],
        ['Julie & Julia', 's'], ['Into the Woods', 's'], ['Little Women', 's'], ['Don’t Look Up', 's'],
        ['Fantastic Mr. Fox', 's'], ['Adaptation', 'r'], ['Doubt', 'r'], ['Silkwood', 'd'],
        ['Death Becomes Her', 'k', 'Zany 1992 dark comedy pitting Streep and Goldie Hawn against immortality potions and exploding stomachs.']
      ]
    },
    {
      text: 'Name a famous boxing or martial arts movie',
      a: [
        ['Rocky', 'p'], ['Creed', 'p'], ['Karate Kid', 'p'], ['Kung Fu Panda', 't'], ['Raging Bull', 't'],
        ['Million Dollar Baby', 's'], ['Enter the Dragon', 's'], ['Ip Man', 's'], ['Crouching Tiger, Hidden Dragon', 's'],
        ['Southpaw', 's'], ['The Fighter', 'r'], ['Warrior', 'r'], ['Ong-Bak', 'r'], ['The Raid', 'd'],
        ['Drunken Master', 'k', '1978 Jackie Chan breakthrough blending hilarious slapstick pratfalls with razor-sharp kung fu choreography.']
      ]
    },
    {
      text: 'Name a Disney princess movie',
      a: [
        ['Cinderella', 'p'], ['Frozen', 'p'], ['Beauty and the Beast', 'p'], ['The Little Mermaid', 'p'], ['Moana', 'p'],
        ['Tangled', 't'], ['Mulan', 't'], ['Aladdin', 's'], ['Snow White', 's'], ['Sleeping Beauty', 's'],
        ['Brave', 's'], ['Princess and the Frog', 's'], ['Pocahontas', 's'], ['Raya and the Last Dragon', 'r'],
        ['Moana 2', 'k', 'Wait—did you know Princess Aurora speaks only about 18 lines across all of 1959’s Sleeping Beauty?']
      ]
    },
    {
      text: 'Name a movie featuring giant sharks, whales, or sea monsters',
      a: [
        ['Jaws', 'p'], ['The Meg', 'p'], ['Deep Blue Sea', 't'], ['Godzilla', 't'], ['Finding Nemo', 's'],
        ['Pacific Rim', 's'], ['20,000 Leagues Under the Sea', 'r'], ['In the Heart of the Sea', 'r'], ['The Shallows', 's'],
        ['Underwater', 'r'], ['Moby Dick', 'd'],
        ['The Host', 'k', 'Bong Joon-ho’s 2006 Seoul thriller unleashed by an amphibious mutant leaping straight off Han River docks!']
      ]
    },
    {
      text: 'Name a movie starring Denzel Washington',
      a: [
        ['Training Day', 'p'], ['Remember the Titans', 'p'], ['The Equalizer', 'p'], ['Malcolm X', 't'],
        ['Glory', 't'], ['Man on Fire', 's'], ['American Gangster', 's'], ['Flight', 's'], ['Fences', 's'],
        ['Inside Man', 's'], ['Gladiator II', 's'], ['Crimson Tide', 'r'], ['Philadelphia', 'r'], ['Fallen', 'd'],
        ['Devil in a Blue Dress', 'k', '1995 sun-drenched Los Angeles neo-noir introducing Walter Mosley’s sharp-eyed sleuth Easy Rawlins.']
      ]
    },
    {
      text: 'Name a famous movie about journalists or a newspaper',
      a: [
        ['Spotlight', 'p'], ['All the President’s Men', 'p'], ['Zodiac', 't'], ['Citizen Kane', 't'],
        ['Anchorman', 's'], ['Almost Famous', 's'], ['The Post', 's'], ['Spider-Man', 's'], ['Nightcrawler', 's'],
        ['Broadcast News', 'r'], ['His Girl Friday', 'r'], ['Network', 'r'], ['She Said', 'd'],
        ['Ace in the Hole', 'k', 'Billy Wilder’s cynical 1951 masterpiece starring Kirk Douglas milking a cave-in rescue for front-page headlines.']
      ]
    }
  ]),

  makeGame('movies-12', 'movies', 12, 'At the Movies #12', [
    {
      text: 'Name a movie starring Christian Bale',
      a: [
        ['The Dark Knight', 'p'], ['American Psycho', 'p'], ['Batman Begins', 'p'], ['Ford v Ferrari', 't'],
        ['The Prestige', 't'], ['American Hustle', 's'], ['The Big Short', 's'], ['The Fighter', 's'],
        ['Vice', 's'], ['Howl’s Moving Castle', 's'], ['Empire of the Sun', 'r'], ['3:10 to Yuma', 'r'],
        ['The Machinist', 'r'], ['Newsies', 'd'],
        ['Equilibrium', 'k', '2002 dystopian cult thriller where Bale invented “gun kata” martial arts in long black trench coats.']
      ]
    },
    {
      text: 'Name a movie set mostly in a desert',
      a: [
        ['Dune', 'p'], ['Mad Max: Fury Road', 'p'], ['Lawrence of Arabia', 't'], ['The Martian', 't'],
        ['Star Wars', 's'], ['Holes', 's'], ['Aladdin', 's'], ['Rango', 's'], ['Tremors', 'r'],
        ['Sahara', 'r'], ['The Mummy', 's'], ['Flight of the Phoenix', 'd'],
        ['Paris, Texas', 'k', 'Wim Wenders’ luminous pastel wanderer emerging wordlessly out of Big Bend’s red desert haze.']
      ]
    },
    {
      text: 'Name a famous stop-motion or claymation movie',
      a: [
        ['The Nightmare Before Christmas', 'p'], ['Coraline', 'p'], ['Wallace & Gromit', 'p'], ['Chicken Run', 't'],
        ['Fantastic Mr. Fox', 't'], ['Corpse Bride', 's'], ['Kubo and the Two Strings', 's'], ['Isle of Dogs', 's'],
        ['Guillermo del Toro’s Pinocchio', 's'], ['ParaNorman', 'r'], ['Shaun the Sheep', 'r'], ['James and the Giant Peach', 'r'],
        ['Boxtrolls', 'd'],
        ['Mary and Max', 'k', 'Bittersweet monochrome Australian clay feature following two lonely pen pals across twenty years of letters.']
      ]
    },
    {
      text: 'Name a movie starring Anne Hathaway',
      a: [
        ['The Devil Wears Prada', 'p'], ['The Princess Diaries', 'p'], ['Interstellar', 'p'], ['Les Miserables', 't'],
        ['The Dark Knight Rises', 't'], ['Ocean’s 8', 's'], ['The Intern', 's'], ['Alice in Wonderland', 's'],
        ['Ella Enchanted', 's'], ['Rio', 's'], ['Bride Wars', 's'], ['Rachel Getting Married', 'r'],
        ['Brokeback Mountain', 'r'],
        ['Colossal', 'k', 'Wild 2016 indie sci-fi where Hathaway discovers her hangover movements control a giant monster tearing through Seoul.']
      ]
    },
    {
      text: 'Name a movie with a famous train sequence or set largely aboard a train',
      a: [
        ['Bullet Train', 'p'], ['Polar Express', 'p'], ['Snowpiercer', 'p'], ['Murder on the Orient Express', 't'],
        ['Train to Busan', 't'], ['Back to the Future Part III', 's'], ['Harry Potter', 's'], ['Skyfall', 's'],
        ['Spider-Man 2', 's'], ['Source Code', 'r'], ['Unstoppable', 'r'], ['The Darjeeling Limited', 'r'],
        ['Strangers on a Train', 'd'],
        ['The General', 'k', 'Buster Keaton perched on real roaring steam locomotives in 1926 without a single safety harness or net.']
      ]
    },
    {
      text: 'Name a Best Animated Feature Oscar winner',
      a: [
        ['Spirited Away', 'p'], ['Finding Nemo', 'p'], ['Shrek', 'p'], ['Toy Story 3', 't'], ['Spider-Man: Into the Spider-Verse', 't'],
        ['Coco', 's'], ['Inside Out', 's'], ['The Incredibles', 's'], ['Up', 's'], ['Frozen', 's'],
        ['WALL-E', 's'], ['Ratatouille', 's'], ['Encanto', 's'], ['The Boy and the Heron', 'r'], ['Soul', 'r'],
        ['Happy Feet', 'r'], ['Rango', 'r'],
        ['Flow', 'k', 'Wordless Latvian independent blender-animated gem starring a courageous black cat after a catastrophic flood!']
      ]
    },
    {
      text: 'Name a movie directed by Bong Joon-ho or Hayao Miyazaki',
      a: [
        ['Parasite', 'p'], ['Spirited Away', 'p'], ['My Neighbor Totoro', 'p'], ['Howl’s Moving Castle', 't'],
        ['Princess Mononoke', 't'], ['Snowpiercer', 's'], ['Kiki’s Delivery Service', 's'], ['Ponyo', 's'],
        ['Okja', 's'], ['The Boy and the Heron', 's'], ['Memories of Murder', 'r'], ['Nausicaa', 'r'],
        ['Porco Rosso', 'r'], ['The Host', 'r'], ['Mother', 'd'],
        ['Castle of Cagliostro', 'k', 'Miyazaki’s dashing 1979 feature debut sending gentleman thief Lupin III racing over European rooftops.']
      ]
    }
  ]),

  makeGame('movies-13', 'movies', 13, 'At the Movies #13', [
    {
      text: 'Name a movie starring Florence Pugh or Zendaya',
      a: [
        ['Dune', 'p'], ['Oppenheimer', 'p'], ['Spider-Man: Homecoming', 'p'], ['Challengers', 't'], ['Midsommar', 't'],
        ['Little Women', 's'], ['Black Widow', 's'], ['Puss in Boots: The Last Wish', 's'], ['The Greatest Showman', 's'],
        ['Don’t Worry Darling', 's'], ['Thunderbolts', 'r'], ['Malcolm & Marie', 'r'],
        ['Fighting with My Family', 'd'],
        ['Lady Macbeth', 'k', '2016 period drama announcing Florence Pugh as an unstoppable force on screen from her very first glare.']
      ]
    },
    {
      text: 'Name a famous vampire movie',
      a: [
        ['Twilight', 'p'], ['Dracula', 'p'], ['Blade', 'p'], ['Nosferatu', 't'], ['Interview with the Vampire', 't'],
        ['Hotel Transylvania', 's'], ['Lost Boys', 's'], ['What We Do in the Shadows', 's'], ['Morbius', 's'],
        ['Sinners', 's'], ['Let the Right One In', 'r'], ['Only Lovers Left Alive', 'r'], ['30 Days of Night', 'r'],
        ['Near Dark', 'd'],
        ['A Girl Walks Home Alone at Night', 'k', 'Persian-language black-and-white skateboarding vampire western shot under California desert moonlight.']
      ]
    },
    {
      text: 'Name a movie featuring an iconic dog',
      a: [
        ['Marley & Me', 'p'], ['Air Bud', 'p'], ['101 Dalmatians', 'p'], ['Lady and the Tramp', 'p'], ['Clifford', 't'],
        ['John Wick', 't'], ['Bolt', 's'], ['Old Yeller', 's'], ['Up', 's'], ['Isle of Dogs', 's'],
        ['The Sandlot', 's'], ['Turner & Hooch', 'r'], ['Balto', 'r'], ['Hachi', 'r'], ['Homeward Bound', 'r'],
        ['Babe', 'd'],
        ['White God', 'k', 'Hungarian Cannes winner marshaling 250 real shelter dogs galloping down empty Budapest boulevards!']
      ]
    },
    {
      text: 'Name a movie about artificial intelligence or sentient machines',
      a: [
        ['The Matrix', 'p'], ['Terminator', 'p'], ['Ex Machina', 'p'], ['WALL-E', 't'], ['Her', 't'],
        ['2001: A Space Odyssey', 's'], ['Blade Runner', 's'], ['I, Robot', 's'], ['M3GAN', 's'], ['A.I.', 's'],
        ['Age of Ultron', 's'], ['Tron', 'r'], ['Short Circuit', 'r'], ['Chappie', 'd'],
        ['Colossus: The Forbin Project', 'k', '1970 Cold War chiller where two military supercomputers secretly link up to rule humanity.']
      ]
    },
    {
      text: 'Name a famous film from the Silent Era (before 1930)',
      a: [
        ['Metropolis', 'p'], ['Nosferatu', 'p'], ['The Kid', 't'], ['The General', 't'], ['Sunrise', 's'],
        ['Battleship Potemkin', 's'], ['Safety Last!', 's'], ['A Trip to the Moon', 'r'], ['City Lights', 'd'],
        ['Cabinet of Dr. Caligari', 'r'], ['The Gold Rush', 'r'], ['Sherlock Jr.', 'd'],
        ['The Passion of Joan of Arc', 'k', 'Carl Theodor Dreyer’s 1928 close-up masterpiece burning straight into film history through Renée Falconetti’s eyes.']
      ]
    },
    {
      text: 'Name a movie starring Joaquin Phoenix',
      a: [
        ['Joker', 'p'], ['Gladiator', 'p'], ['Her', 't'], ['Walk the Line', 't'], ['Napoleon', 's'],
        ['Signs', 's'], ['Brother Bear', 's'], ['The Master', 'r'], ['Beau Is Afraid', 'r'], ['You Were Never Really Here', 'd'],
        ['Inherent Vice', 'd'],
        ['C’mon C’mon', 'k', 'Warm black-and-white road trip across America recording children’s hopes for the future into a radio mic.']
      ]
    },
    {
      text: 'Name a movie with a famous car chase',
      a: [
        ['Fast & Furious', 'p'], ['Baby Driver', 'p'], ['Mad Max: Fury Road', 'p'], ['Bullitt', 't'],
        ['The French Connection', 't'], ['The Blues Brothers', 's'], ['Drive', 's'], ['The Batman', 's'],
        ['Ronin', 'r'], ['Gone in 60 Seconds', 'r'], ['The Italian Job', 's'], ['Bourne Identity', 'r'],
        ['Death Proof', 'd'],
        ['Vanishing Point', 'k', '1971 existential highway sprint pushing a snow-white Dodge Challenger across the American Southwest.']
      ]
    }
  ]),

  // ===================== SPORTS #10 – #13 =====================
  makeGame('sports-10', 'sports', 10, 'Sports #10', [
    {
      text: 'Name an MLB team that plays in the American League',
      a: [
        ['New York Yankees', 'p'], ['Boston Red Sox', 'p'], ['Houston Astros', 'p'], ['Texas Rangers', 't'],
        ['Baltimore Orioles', 't'], ['Toronto Blue Jays', 's'], ['Seattle Mariners', 's'], ['Cleveland Guardians', 's'],
        ['Detroit Tigers', 's'], ['Minnesota Twins', 's'], ['Chicago White Sox', 's'], ['Tampa Bay Rays', 'r'],
        ['Kansas City Royals', 'r'], ['Los Angeles Angels', 's'], ['Athletics', 'r'],
        ['Seattle Pilots', 'k', 'One-season 1969 AL expansion club that packed its bags and morphed straight into the Milwaukee Brewers!']
      ]
    },
    {
      text: 'Name a famous NBA point guard (past or present)',
      a: [
        ['Stephen Curry', 'p'], ['Magic Johnson', 'p'], ['Chris Paul', 'p'], ['Russell Westbrook', 't'], ['Kyrie Irving', 't'],
        ['Luka Doncic', 's'], ['Damian Lillard', 's'], ['Allen Iverson', 's'], ['Steve Nash', 's'], ['Ja Morant', 's'],
        ['Jalen Brunson', 's'], ['Shai Gilgeous-Alexander', 's'], ['Isiah Thomas', 'r'], ['Jason Kidd', 'r'],
        ['John Stockton', 'r'], ['Oscar Robertson', 'd'],
        ['Bob Cousy', 'k', 'No-look passing pioneer nicknamed “The Houdini of the Hardwood” who led Boston to six titles.']
      ]
    },
    {
      text: 'Name a country that has won multiple FIFA Women’s World Cups',
      a: [
        ['United States', 'p'], ['USA', 'p'], ['Germany', 't'],
        ['USWNT', 's'],
        ['Team USA', 'k', 'Only the United States (four titles) and Germany (two titles) have won multiple FIFA Women’s World Cups!']
      ]
    },
    {
      text: 'Name an Olympic field event (jumping or throwing)',
      a: [
        ['Long Jump', 'p'], ['High Jump', 'p'], ['Shot Put', 'p'], ['Pole Vault', 't'], ['Javelin', 't'],
        ['Discus', 's'], ['Triple Jump', 's'], ['Hammer Throw', 'r'],
        ['Standing Long Jump', 'k', 'Discontinued after 1912—when Ray Ewry leaped to eight Olympic gold medals without ever taking a running start!']
      ]
    },
    {
      text: 'Name a famous WWE wrestler (past or present)',
      a: [
        ['John Cena', 'p'], ['The Rock', 'p'], ['Hulk Hogan', 'p'], ['Stone Cold Steve Austin', 'p'], ['The Undertaker', 't'],
        ['Roman Reigns', 't'], ['Rey Mysterio', 's'], ['Triple H', 's'], ['Randy Orton', 's'], ['Shawn Michaels', 's'],
        ['Cody Rhodes', 's'], ['CM Punk', 's'], ['Brock Lesnar', 's'], ['Macho Man Randy Savage', 'r'],
        ['Andre the Giant', 'r'], ['Bret Hart', 'r'], ['Ric Flair', 's'],
        ['Bruno Sammartino', 'k', 'Held the heavyweight championship belt for a jaw-dropping 2,803 consecutive days across Madison Square Garden!']
      ]
    },
    {
      text: 'Name a country famous for rugby union',
      a: [
        ['New Zealand', 'p'], ['South Africa', 'p'], ['England', 'p'], ['Australia', 't'], ['Ireland', 't'],
        ['France', 's'], ['Wales', 's'], ['Scotland', 's'], ['Argentina', 's'], ['Fiji', 'r'], ['Italy', 'r'],
        ['Japan', 'r'], ['Samoa', 'd'], ['Tonga', 'd'],
        ['Georgia', 'k', 'Mountain nation whose formidable forward pack—the Lelos—dominates Europe’s second tier year after year.']
      ]
    },
    {
      text: 'Name a piece of protective gear worn in sports',
      a: [
        ['Helmet', 'p'], ['Shin Guards', 'p'], ['Mouthguard', 'p'], ['Knee Pads', 't'], ['Shoulder Pads', 't'],
        ['Cup', 's'], ['Elbow Pads', 's'], ['Catcher’s Mask', 's'], ['Chest Protector', 's'], ['Wrist Guards', 'r'],
        ['Batting Helmet', 's'], ['Goggles', 'r'], ['Headgear', 'd'],
        ['Jockstrap', 'k', 'Invented in Chicago in 1874 specifically to protect bicycle messengers bouncing down cobblestone streets!']
      ]
    }
  ]),

  makeGame('sports-11', 'sports', 11, 'Sports #11', [
    {
      text: 'Name an NFL wide receiver (past or present)',
      a: [
        ['Jerry Rice', 'p'], ['Randy Moss', 'p'], ['Justin Jefferson', 'p'], ['Tyreek Hill', 'p'], ['Ja’Marr Chase', 't'],
        ['Calvin Johnson', 't'], ['Terrell Owens', 's'], ['Davante Adams', 's'], ['CeeDee Lamb', 's'],
        ['Larry Fitzgerald', 's'], ['Odell Beckham Jr.', 's'], ['Julio Jones', 's'], ['Cooper Kupp', 's'],
        ['A.J. Brown', 'r'], ['Cris Carter', 'r'], ['Steve Largent', 'd'],
        ['Don Hutson', 'k', 'Green Bay’s 1930s route pioneer who led the league in receptions eight times when passing was still rare.']
      ]
    },
    {
      text: 'Name a famous soccer club from Spain, Italy, or Germany',
      a: [
        ['Real Madrid', 'p'], ['Barcelona', 'p'], ['Bayern Munich', 'p'], ['AC Milan', 't'], ['Juventus', 't'],
        ['Inter Milan', 's'], ['Atletico Madrid', 's'], ['Borussia Dortmund', 's'], ['Napoli', 's'], ['Roma', 's'],
        ['Sevilla', 'r'], ['Bayer Leverkusen', 'r'], ['Valencia', 'r'], ['Lazio', 'd'],
        ['Athletic Bilbao', 'k', 'Historic Basque stronghold that has never been relegated from La Liga while fielding strictly local talent!']
      ]
    },
    {
      text: 'Name a winter sport involving skis or a snowboard',
      a: [
        ['Alpine Skiing', 'p'], ['Snowboarding', 'p'], ['Cross-Country Skiing', 't'], ['Ski Jumping', 't'],
        ['Freestyle Skiing', 's'], ['Slalom', 's'], ['Giant Slalom', 's'], ['Biathlon', 's'], ['Halfpipe', 's'],
        ['Moguls', 'r'], ['Nordic Combined', 'r'], ['Super-G', 'r'], ['Ski Cross', 'd'],
        ['Skijoring', 'k', 'Thrilling Scandinavian winter sport where skiers race across snow towed behind horses or sled dogs!']
      ]
    },
    {
      text: 'Name a famous golfer who has won The Masters',
      a: [
        ['Tiger Woods', 'p'], ['Jack Nicklaus', 'p'], ['Arnold Palmer', 'p'], ['Phil Mickelson', 't'], ['Scottie Scheffler', 't'],
        ['Rory McIlroy', 's'], ['Jordan Spieth', 's'], ['Dustin Johnson', 's'], ['Jon Rahm', 's'], ['Brooks Koepka', 'd'],
        ['Gary Player', 'r'], ['Sam Snead', 'r'], ['Bubba Watson', 'r'], ['Hideki Matsuyama', 'r'],
        ['Seve Ballesteros', 'k', 'Swashbuckling Spanish maestro who turned impossible escapes from Georgia pine straw into pure art.']
      ]
    },
    {
      text: 'Name a track or road running distance contested at the Olympics',
      a: [
        ['100m', 'p'], ['Marathon', 'p'], ['200m', 'p'], ['400m', 't'], ['800m', 't'],
        ['1500m', 's'], ['5000m', 's'], ['10000m', 's'], ['110m Hurdles', 's'], ['400m Hurdles', 'r'],
        ['3000m Steeplechase', 'r'], ['4x100m Relay', 's'], ['20km Race Walk', 'd'],
        ['100m Dash', 'k', 'Wait—nobody tops Usain Bolt’s 9.58 world record, though the Olympic record still stands at London 2012’s blazing 9.63!']
      ]
    },
    {
      text: 'Name a position on an ice hockey rink',
      a: [
        ['Goalie', 'p'], ['Center', 'p'], ['Left Wing', 't'], ['Right Wing', 't'], ['Defenseman', 's'],
        ['Goaltender', 's'], ['Forward', 's'], ['Winger', 'r'],
        ['Rover', 'k', 'Historic seventh skater patrolling freely anywhere on the ice until early NHL rules retired the spot in 1923!']
      ]
    },
    {
      text: 'Name a famous Olympic athlete with at least 8 career gold medals',
      a: [
        ['Michael Phelps', 'p'], ['Usain Bolt', 'p'], ['Simone Biles', 't'], ['Carl Lewis', 't'], ['Katie Ledecky', 's'],
        ['Larisa Latynina', 'r'], ['Paavo Nurmi', 'r'], ['Mark Spitz', 's'], ['Jenny Thompson', 'd'], ['Matt Biondi', 'd'],
        ['Birgit Fischer', 'k', 'German sprint kayak icon who captured eight gold medals across twenty-four years of Olympic paddling!']
      ]
    }
  ]),

  makeGame('sports-12', 'sports', 12, 'Sports #12', [
    {
      text: 'Name an NBA team that has NEVER won an NBA Championship',
      a: [
        ['Phoenix Suns', 'p'], ['Los Angeles Clippers', 'p'], ['Utah Jazz', 't'], ['Minnesota Timberwolves', 't'],
        ['Brooklyn Nets', 's'], ['Indiana Pacers', 's'], ['Orlando Magic', 's'], ['Memphis Grizzlies', 's'],
        ['Charlotte Hornets', 's'], ['New Orleans Pelicans', 'r'],
        ['Vancouver Grizzlies', 'k', 'Wait—still the same franchise after moving to Memphis, leaving ten current NBA clubs still hunting ring #1!']
      ]
    },
    {
      text: 'Name a famous Formula 1 circuit or street track',
      a: [
        ['Monaco', 'p'], ['Silverstone', 'p'], ['Monza', 'p'], ['Spa', 't'], ['Suzuka', 't'],
        ['Las Vegas', 's'], ['Miami', 's'], ['Interlagos', 's'], ['Singapore', 's'], ['COTA', 's'],
        ['Montreal', 's'], ['Baku', 'r'], ['Imola', 'r'], ['Red Bull Ring', 'r'], ['Zandvoort', 'd'],
        ['Nürburgring', 'k', 'The terrifying 14-mile “Green Hell” winding through Germany’s misty Eifel forest.']
      ]
    },
    {
      text: 'Name a famous defensive player in NFL history',
      a: [
        ['Lawrence Taylor', 'p'], ['Ray Lewis', 'p'], ['Aaron Donald', 'p'], ['J.J. Watt', 't'], ['Ed Reed', 't'],
        ['Deion Sanders', 's'], ['Troy Polamalu', 's'], ['Reggie White', 's'], ['T.J. Watt', 's'], ['Myles Garrett', 's'],
        ['Micah Parsons', 's'], ['Brian Urlacher', 'r'], ['Ronnie Lott', 'r'], ['Dick Butkus', 'r'], ['Darrelle Revis', 'd'],
        ['Night Train Lane', 'k', 'Set the single-season interception record (14) in 1952 as an unheralded rookie and it still stands untouched!']
      ]
    },
    {
      text: 'Name a famous women’s tennis Grand Slam champion',
      a: [
        ['Serena Williams', 'p'], ['Venus Williams', 'p'], ['Coco Gauff', 'p'], ['Maria Sharapova', 't'], ['Iga Swiatek', 't'],
        ['Naomi Osaka', 's'], ['Steffi Graf', 's'], ['Martina Navratilova', 's'], ['Billie Jean King', 's'], ['Aryna Sabalenka', 's'],
        ['Chris Evert', 'r'], ['Simona Halep', 'r'], ['Ash Barty', 'r'], ['Monica Seles', 'r'], ['Justine Henin', 'd'],
        ['Suzanne Lenglen', 'k', 'Flamboyant French pioneer of the 1920s who stormed Wimbledon in pleated silk skirts and collected 12 majors.']
      ]
    },
    {
      text: 'Name a way a batter can get out in baseball',
      a: [
        ['Strikeout', 'p'], ['Flyout', 'p'], ['Groundout', 'p'], ['Double Play', 't'], ['Tag Out', 't'],
        ['Pop Out', 's'], ['Lineout', 's'], ['Force Out', 's'], ['Caught Stealing', 's'], ['Pickoff', 'r'],
        ['Bunt Foul', 'r'], ['Infield Fly', 'd'],
        ['Interference', 'k', 'An automatic out called if a runner intentionally collides with a fielder attempting to field a batted ball.']
      ]
    },
    {
      text: 'Name an Olympic summer sport involving a boat or watercraft',
      a: [
        ['Rowing', 'p'], ['Sailing', 'p'], ['Canoeing', 't'], ['Kayaking', 't'], ['Canoe Slalom', 's'],
        ['Windsurfing', 'r'], ['Kiteboarding', 'd'],
        ['Canoe Sprint', 'k', 'Flatwater sprint paddling joins slalom racing and sailing across Olympic regattas!']
      ]
    },
    {
      text: 'Name a famous sports documentary or docuseries',
      a: [
        ['The Last Dance', 'p'], ['Drive to Survive', 'p'], ['Free Solo', 't'], ['Welcome to Wrexham', 't'],
        ['Icarus', 's'], ['Hard Knocks', 's'], ['Quarterback', 's'], ['Cheer', 's'], ['Senna', 'r'],
        ['Hoop Dreams', 'r'], ['OJ: Made in America', 'r'], ['When We Were Kings', 'd'],
        ['Murderball', 'k', 'Fierce, hilarious 2005 portrait following quadriplegic rugby warriors smashing steel wheelchairs on the road to Athens.']
      ]
    }
  ]),

  makeGame('sports-13', 'sports', 13, 'Sports #13', [
    {
      text: 'Name an NBA city that currently has TWO NBA franchises',
      a: [
        ['Los Angeles', 'p'], ['New York', 'p'], ['New York City', 't'], ['LA', 's'], ['Brooklyn', 's'],
        ['Inglewood', 'k', 'Technically Inglewood hosts the Clippers while downtown LA hosts the Lakers—two NBA homes in Greater Los Angeles!']
      ]
    },
    {
      text: 'Name a famous catcher or shortstop in MLB history',
      a: [
        ['Derek Jeter', 'p'], ['Yadier Molina', 'p'], ['Buster Posey', 't'], ['Johnny Bench', 't'], ['Cal Ripken Jr.', 's'],
        ['Yogi Berra', 's'], ['Mike Piazza', 's'], ['Francisco Lindor', 's'], ['Corey Seager', 's'], ['Bobby Witt Jr.', 's'],
        ['Ivan Rodriguez', 'r'], ['Ozzie Smith', 'r'], ['Honus Wagner', 'r'], ['Carlton Fisk', 'd'],
        ['Josh Gibson', 'k', 'Negro Leagues titan whose thunderous home runs earned him the nickname “The Black Babe Ruth.”']
      ]
    },
    {
      text: 'Name a famous marathon held every year around the world',
      a: [
        ['Boston Marathon', 'p'], ['New York City Marathon', 'p'], ['Chicago Marathon', 'p'], ['London Marathon', 't'],
        ['Berlin Marathon', 't'], ['Tokyo Marathon', 's'], ['Paris Marathon', 's'], ['Marine Corps Marathon', 'r'],
        ['Athens Marathon', 'r'], ['Honolulu Marathon', 'd'],
        ['Big Five Marathon', 'k', 'Wild South African savanna run winding literally past lions, rhinos, and elephants without a fence!']
      ]
    },
    {
      text: 'Name a team sport played indoors on a hardwood court',
      a: [
        ['Basketball', 'p'], ['Volleyball', 'p'], ['Handball', 't'], ['Futsal', 's'], ['Netball', 's'],
        ['Pickleball', 's'], ['Badminton', 'r'], ['Floorball', 'd'],
        ['Sepak Takraw', 'k', 'Acrobatic Southeast Asian kick-volleyball where players flip upside-down to spike a woven rattan ball!']
      ]
    },
    {
      text: 'Name a famous NFL tight end (past or present)',
      a: [
        ['Travis Kelce', 'p'], ['Rob Gronkowski', 'p'], ['Tony Gonzalez', 'p'], ['George Kittle', 't'], ['Shannon Sharpe', 't'],
        ['Antonio Gates', 's'], ['Jason Witten', 's'], ['Brock Bowers', 's'], ['Mark Andrews', 's'], ['Sam LaPorta', 's'],
        ['Greg Olsen', 'r'], ['Mike Ditka', 'r'], ['Ozzie Newsome', 'r'], ['Kellen Winslow', 'd'],
        ['John Mackey', 'k', 'Blazing Hall of Famer who transformed tight ends into deep vertical threats—and inspired the college Mackey Award.']
      ]
    },
    {
      text: 'Name a famous figure skater or speed skater',
      a: [
        ['Nathan Chen', 'p'], ['Yuzuru Hanyu', 'p'], ['Michelle Kwan', 'p'], ['Tonya Harding', 't'], ['Nancy Kerrigan', 't'],
        ['Kristi Yamaguchi', 's'], ['Apolo Ohno', 's'], ['Scott Hamilton', 's'], ['Ilia Malinin', 's'], ['Kim Yuna', 's'],
        ['Bonnie Blair', 'r'], ['Eric Heiden', 'r'], ['Katarina Witt', 'r'], ['Sonja Henie', 'd'],
        ['Surya Bonaly', 'k', 'Fearless French Olympian who nailed an illegal one-blade backflip right onto Nagano’s 1998 ice!']
      ]
    },
    {
      text: 'Name a term used in bowling',
      a: [
        ['Strike', 'p'], ['Spare', 'p'], ['Gutter Ball', 'p'], ['Turkey', 't'], ['Split', 't'],
        ['7-10 Split', 's'], ['Frame', 's'], ['Pin', 's'], ['Hook', 's'], ['Foul', 's'], ['Hambone', 'r'],
        ['Brooklyn', 'r'], ['Bagger', 'd'],
        ['Greek Church', 'k', 'Dreaded 4-6-7-9-10 split resembling the jagged spires of an old cathedral!']
      ]
    }
  ]),

  // ===================== GEOGRAPHY #10 – #13 =====================
  makeGame('geography-10', 'geography', 10, 'Geography #10', [
    {
      text: 'Name a major city in Canada besides Toronto or Vancouver',
      a: [
        ['Montreal', 'p'], ['Ottawa', 'p'], ['Calgary', 't'], ['Edmonton', 't'], ['Quebec City', 's'],
        ['Winnipeg', 's'], ['Halifax', 's'], ['Victoria', 's'], ['Hamilton', 'r'], ['Saskatoon', 'r'],
        ['Regina', 'r'], ['St. John’s', 'd'], ['Kitchener', 'd'],
        ['Yellowknife', 'k', 'Subarctic Northwest Territories capital perched right on shimmering Great Slave Lake beneath dancing auroras.']
      ]
    },
    {
      text: 'Name a country located in the Horn of Africa or East Africa',
      a: [
        ['Ethiopia', 'p'], ['Kenya', 'p'], ['Tanzania', 'p'], ['Somalia', 't'], ['Uganda', 't'],
        ['Rwanda', 's'], ['Eritrea', 's'], ['Burundi', 'r'], ['South Sudan', 'r'],
        ['Djibouti', 'k', 'Tiny strategic Red Sea nation guarding the narrow Bab-el-Mandeb strait between Africa and Arabia!']
      ]
    },
    {
      text: 'Name a famous island in Polynesia or the South Pacific',
      a: [
        ['Hawaii', 'p'], ['Maui', 'p'], ['Bora Bora', 'p'], ['Tahiti', 't'], ['Fiji', 't'],
        ['Samoa', 's'], ['Easter Island', 's'], ['Oahu', 's'], ['Kauai', 's'], ['Tonga', 'r'], ['Moorea', 'r'],
        ['Rapa Nui', 'r'], ['Tuvalu', 'd'],
        ['Pitcairn Island', 'k', 'Remote volcanic speck halfway between New Zealand and Peru settled by HMS Bounty mutineers in 1790.']
      ]
    },
    {
      text: 'Name a US state that has NO professional MLB, NFL, NBA, or NHL team',
      a: [
        ['Alaska', 'p'], ['Hawaii', 'p'], ['Maine', 't'], ['Montana', 't'], ['Wyoming', 's'],
        ['Idaho', 's'], ['Vermont', 's'], ['New Hampshire', 's'], ['Rhode Island', 's'], ['Delaware', 's'],
        ['Iowa', 's'], ['Nebraska', 's'], ['Kansas', 's'], ['Arkansas', 's'], ['Alabama', 's'], ['Mississippi', 's'],
        ['New Mexico', 'r'], ['South Dakota', 'r'], ['North Dakota', 'r'], ['West Virginia', 'r'],
        ['Kentucky', 'k', 'Bluegrass State packs massive Derby and college basketball fever—with zero Big Four pro franchises inside state lines!']
      ]
    },
    {
      text: 'Name a famous river in Southeast Asia or East Asia',
      a: [
        ['Yangtze', 'p'], ['Mekong', 'p'], ['Yellow River', 'p'], ['Red River', 't'], ['Irrawaddy', 'r'],
        ['Salween', 'r'], ['Pearl River', 'r'], ['Shinano', 'd'], ['Chao Phraya', 'r'],
        ['Han River', 'k', 'Broad winding lifeline cutting cleanly through Seoul beneath twenty-seven illuminated bridges.']
      ]
    },
    {
      text: 'Name a country located on the Arabian Peninsula',
      a: [
        ['Saudi Arabia', 'p'], ['UAE', 'p'], ['United Arab Emirates', 'p'], ['Qatar', 'p'], ['Kuwait', 't'],
        ['Oman', 't'], ['Yemen', 's'], ['Bahrain', 's'],
        ['Sultanate of Oman', 'k', 'Ancient seafaring nation guarding the Strait of Hormuz alongside turquoise desert wadis and frankincense trails!']
      ]
    },
    {
      text: 'Name a famous canyon, gorge, or rock formation in the American Southwest',
      a: [
        ['Grand Canyon', 'p'], ['Monument Valley', 'p'], ['Antelope Canyon', 'p'], ['Horseshoe Bend', 't'],
        ['Zion', 't'], ['Bryce Canyon', 's'], ['Arches', 's'], ['Sedona', 's'], ['Painted Desert', 'r'],
        ['Shiprock', 'r'], ['The Wave', 'd'],
        ['Bisti Badlands', 'k', 'Otherworldly New Mexico hoodoo wilderness of balanced stone mushrooms and cracked petrified logs.']
      ]
    }
  ]),

  makeGame('geography-11', 'geography', 11, 'Geography #11', [
    {
      text: 'Name a famous city in Spain besides Madrid or Barcelona',
      a: [
        ['Seville', 'p'], ['Valencia', 'p'], ['Bilbao', 't'], ['Granada', 't'], ['Malaga', 's'],
        ['Cordoba', 's'], ['Toledo', 's'], ['San Sebastian', 's'], ['Palma', 'r'], ['Zaragoza', 'r'],
        ['Salamanca', 'r'], ['Cadiz', 'd'], ['Pamplona', 's'],
        ['Ronda', 'k', 'Cliffside Andalusian town split dramatically in half by a 120-meter gorge spanned by the towering Puente Nuevo!']
      ]
    },
    {
      text: 'Name a US state that touches Tennessee',
      a: [
        ['Kentucky', 'p'], ['Georgia', 'p'], ['North Carolina', 'p'], ['Virginia', 't'], ['Alabama', 't'],
        ['Mississippi', 's'], ['Arkansas', 's'], ['Missouri', 's'],
        ['Volunteer State', 'k', 'Tied with Missouri for the most state borders in America—touching eight neighboring states!']
      ]
    },
    {
      text: 'Name a country located in South Asia',
      a: [
        ['India', 'p'], ['Pakistan', 'p'], ['Bangladesh', 'p'], ['Sri Lanka', 't'], ['Nepal', 't'],
        ['Afghanistan', 's'], ['Bhutan', 's'], ['Maldives', 's'],
        ['Kingdom of Bhutan', 'k', 'Nestled high in the eastern Himalayas, Bhutan remains the only carbon-negative country on Earth!']
      ]
    },
    {
      text: 'Name a famous lake in Africa or North America',
      a: [
        ['Lake Michigan', 'p'], ['Lake Superior', 'p'], ['Lake Tahoe', 'p'], ['Lake Victoria', 't'],
        ['Lake Huron', 't'], ['Lake Erie', 's'], ['Lake Ontario', 's'], ['Great Salt Lake', 's'],
        ['Lake Tanganyika', 's'], ['Lake Malawi', 'r'], ['Lake Chad', 'r'], ['Crater Lake', 's'],
        ['Lake Winnipeg', 'd'],
        ['Lake Natron', 'k', 'Blood-red Tanzanian soda lake so caustic it turns unlucky birds into chalky mineral statues—yet shelters millions of flamingos.']
      ]
    },
    {
      text: 'Name a famous volcano in North or South America',
      a: [
        ['Mount St. Helens', 'p'], ['Kilauea', 'p'], ['Mount Rainier', 'p'], ['Yellowstone', 't'], ['Mauna Loa', 't'],
        ['Popocatepetl', 's'], ['Mount Shasta', 's'], ['Cotopaxi', 's'], ['Paricutin', 'r'], ['Mount Hood', 's'],
        ['Ojos del Salado', 'd'], ['Mount Lassen', 'd'],
        ['Arenal', 'k', 'Lush emerald Costa Rican cone glowing nightly with fiery boulders above steamy hot springs until 2010.']
      ]
    },
    {
      text: 'Name a country whose capital city is also a major ocean seaport',
      a: [
        ['Japan', 'p'], ['Singapore', 'p'], ['United Kingdom', 'd'], ['Portugal', 't'], ['Greece', 't'],
        ['Cuba', 's'], ['Ireland', 's'], ['Denmark', 's'], ['Sweden', 's'], ['Norway', 's'],
        ['Finland', 's'], ['Argentina', 's'], ['Peru', 's'], ['Iceland', 'r'], ['Uruguay', 'r'],
        ['Senegal', 'r'], ['Panama', 'r'], ['Oman', 'r'],
        ['Sultanate of Oman', 'k', 'Oman’s capital Muscat hugs rocky Arabian Sea coves where Portuguese stone forts still watch over the harbor!']
      ]
    },
    {
      text: 'Name a famous desert or arid basin in Australia or North America',
      a: [
        ['Mojave', 'p'], ['Death Valley', 'p'], ['Sonoran', 't'], ['Great Basin', 't'], ['Chihuahuan', 's'],
        ['Outback', 's'], ['Great Victoria Desert', 's'], ['Great Sandy Desert', 'r'], ['Simpson Desert', 'r'],
        ['Gibson Desert', 'd'], ['Painted Desert', 's'],
        ['Pinnacles Desert', 'k', 'Thousands of golden weathered limestone spires jutting straight out of sand dunes north of Perth.']
      ]
    }
  ]),

  makeGame('geography-12', 'geography', 12, 'Geography #12', [
    {
      text: 'Name a city in Texas besides Houston, Dallas, or Austin',
      a: [
        ['San Antonio', 'p'], ['El Paso', 'p'], ['Fort Worth', 'p'], ['Corpus Christi', 't'], ['Arlington', 't'],
        ['Plano', 's'], ['Lubbock', 's'], ['Amarillo', 's'], ['Galveston', 's'], ['Waco', 's'],
        ['Laredo', 'r'], ['Frisco', 'r'], ['Brownsville', 'r'], ['Abilene', 'd'],
        ['Marfa', 'k', 'Tiny West Texas art-colony outpost renowned for minimalist galleries, desert trains, and mysterious glowing horizon lights.']
      ]
    },
    {
      text: 'Name a country located in the Baltic or Nordic region',
      a: [
        ['Sweden', 'p'], ['Norway', 'p'], ['Denmark', 'p'], ['Finland', 'p'], ['Iceland', 't'],
        ['Estonia', 's'], ['Latvia', 's'], ['Lithuania', 's'],
        ['Faroe Islands', 'k', 'Eighteen storm-lashed volcanic sheep islands tucked mid-Atlantic between Scotland and Iceland!']
      ]
    },
    {
      text: 'Name a famous mountain peak in Europe',
      a: [
        ['Mont Blanc', 'p'], ['Matterhorn', 'p'], ['Mount Olympus', 'p'], ['Mount Etna', 't'], ['Mount Vesuvius', 't'],
        ['Elbrus', 's'], ['Eiger', 's'], ['Ben Nevis', 's'], ['Jungfrau', 'r'], ['Grossglockner', 'd'],
        ['Zugspitze', 'r'],
        ['Mulhacén', 'k', 'Mainland Spain’s loftiest summit rising above Granada—where snow glints down at Mediterranean beaches!']
      ]
    },
    {
      text: 'Name a US state that touches Colorado',
      a: [
        ['Utah', 'p'], ['New Mexico', 'p'], ['Wyoming', 'p'], ['Kansas', 't'], ['Nebraska', 't'],
        ['Oklahoma', 's'], ['Arizona', 's'],
        ['Four Corners', 'k', 'Notice how Colorado touches Arizona solely at a single exact pinpoint—the famous Four Corners monument!']
      ]
    },
    {
      text: 'Name a famous bay, gulf, or fjord in the world',
      a: [
        ['Gulf of Mexico', 'p'], ['San Francisco Bay', 'p'], ['Persian Gulf', 't'], ['Hudson Bay', 't'],
        ['Bay of Bengal', 's'], ['Chesapeake Bay', 's'], ['Tampa Bay', 's'], ['Ha Long Bay', 's'],
        ['Bay of Fundy', 'r'], ['Geirangerfjord', 'r'], ['Milford Sound', 'r'], ['Botany Bay', 'd'],
        ['Kotor Bay', 'k', 'Europe’s dramatic winding Adriatic inlet ringed by sheer limestone cliffs and Venetian walled towns in Montenegro.']
      ]
    },
    {
      text: 'Name a country in Europe where you drive on the LEFT side of the road',
      a: [
        ['United Kingdom', 'p'], ['England', 'p'], ['Ireland', 'p'], ['Scotland', 't'], ['Wales', 's'],
        ['Cyprus', 's'], ['Malta', 'r'],
        ['Jersey', 'k', 'British Isles, Ireland, Cyprus, and Malta are the only European territories keeping drivers on the left!']
      ]
    },
    {
      text: 'Name a famous archaeological site or lost city',
      a: [
        ['Machu Picchu', 'p'], ['Pompeii', 'p'], ['Petra', 'p'], ['Stonehenge', 't'], ['Chichen Itza', 't'],
        ['Angkor Wat', 's'], ['Teotihuacan', 's'], ['Troy', 's'], ['Ephesus', 'r'], ['Tikal', 'r'],
        ['Gobekli Tepe', 'd'], ['Herculaneum', 'd'],
        ['Mohenjo-daro', 'k', '4,500-year-old Indus Valley brick metropolis boasting indoor flush drains, street grids, and a Great Bath.']
      ]
    }
  ]),

  makeGame('geography-13', 'geography', 13, 'Geography #13', [
    {
      text: 'Name a major city in Florida besides Miami or Orlando',
      a: [
        ['Tampa', 'p'], ['Jacksonville', 'p'], ['Tallahassee', 'p'], ['St. Petersburg', 't'], ['Fort Lauderdale', 't'],
        ['Naples', 's'], ['Gainesville', 's'], ['Sarasota', 's'], ['Key West', 's'], ['Clearwater', 's'],
        ['Pensacola', 'r'], ['West Palm Beach', 'r'], ['Daytona Beach', 's'], ['Ocala', 'd'],
        ['St. Augustine', 'k', 'Oldest continuously inhabited European-founded city in the continental US, chartered back in 1565!']
      ]
    },
    {
      text: 'Name a country in the Caucasus or Central Asia',
      a: [
        ['Kazakhstan', 'p'], ['Georgia', 'p'], ['Armenia', 't'], ['Azerbaijan', 't'], ['Uzbekistan', 's'],
        ['Kyrgyzstan', 's'], ['Turkmenistan', 's'], ['Tajikistan', 'r'],
        ['Republic of Tajikistan', 'k', 'Over 90% of Tajikistan consists of rugged Pamir and Alay peaks soaring higher than any other Central Asian state!']
      ]
    },
    {
      text: 'Name a famous river in the United States east of the Mississippi',
      a: [
        ['Hudson', 'p'], ['Ohio', 'p'], ['Potomac', 'p'], ['Delaware', 't'], ['Tennessee', 't'],
        ['Savannah', 's'], ['Wabash', 's'], ['Susquehanna', 's'], ['Connecticut', 's'], ['Chattahoochee', 'r'],
        ['Shenandoah', 'r'], ['Cuyahoga', 'r'], ['Kennebec', 'd'],
        ['Suwannee', 'k', 'Dark tannin-stained cypress river gliding peacefully from Georgia’s Okefenokee Swamp to Florida’s Gulf coast!']
      ]
    },
    {
      text: 'Name an island country in Europe',
      a: [
        ['United Kingdom', 'p'], ['Ireland', 'p'], ['Iceland', 'p'], ['Malta', 't'], ['Cyprus', 't'],
        ['Great Britain', 's'],
        ['Republic of Malta', 'k', 'Five tiny sunny Mediterranean islands packed with prehistoric temples older than Stonehenge and the Pyramids!']
      ]
    },
    {
      text: 'Name a famous landmark in Italy besides the Colosseum or Leaning Tower of Pisa',
      a: [
        ['Trevi Fountain', 'p'], ['St. Peter’s Basilica', 'p'], ['Pantheon', 't'], ['Sistine Chapel', 't'],
        ['Grand Canal', 's'], ['Duomo', 's'], ['Spanish Steps', 's'], ['Pompeii', 's'], ['Ponte Vecchio', 'r'],
        ['St. Mark’s Square', 'r'], ['Rialto Bridge', 'r'], ['Villa d’Este', 'd'],
        ['Cinque Terre', 'k', 'Five pastel fishing villages clinging impossibly to sheer Ligurian coastal cliffs above bright blue coves.']
      ]
    },
    {
      text: 'Name a country in South America that borders Brazil',
      a: [
        ['Argentina', 'p'], ['Colombia', 'p'], ['Peru', 'p'], ['Uruguay', 't'], ['Venezuela', 't'],
        ['Bolivia', 's'], ['Paraguay', 's'], ['Guyana', 'r'], ['Suriname', 'r'],
        ['French Guiana', 'd'],
        ['Oriental Republic of Uruguay', 'k', 'Brazil borders ten of South America’s twelve nations—only Chile and Ecuador don’t touch it!']
      ]
    },
    {
      text: 'Name a famous national park in Canada or Alaska',
      a: [
        ['Banff', 'p'], ['Denali', 'p'], ['Jasper', 'p'], ['Glacier Bay', 't'], ['Katmai', 's'],
        ['Kenai Fjords', 's'], ['Wrangell-St. Elias', 'r'], ['Gros Morne', 'r'], ['Yoho', 'r'], ['Kluane', 'd'],
        ['Nahanni', 'k', 'Remote Northwest Territories sanctuary guarding Virginia Falls—nearly twice as tall as Niagara!']
      ]
    }
  ])
];
