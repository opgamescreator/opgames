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
  prompts: RawPrompt[]
): KrillionGameSet {
  return {
    id,
    mode,
    gameNumber,
    title,
    rounds: prompts.map((p, i) => ({
      id: `r${i + 1}`,
      text: p.text,
      note: p.note,
      a: p.a
    }))
  };
}

export const REAL_PACK_GAMES: KrillionGameSet[] = [
  // ===================== MOVIES #3 – #9 =====================
  makeGame('movies-3', 'movies', 3, 'At the Movies #3', [
    {
      text: 'Name a Marvel Cinematic Universe movie',
      a: [
        ['Avengers: Endgame', 'p'], ['Iron Man', 'p'], ['Black Panther', 'p'], ['Spider-Man: No Way Home', 'p'],
        ['Guardians of the Galaxy', 't'], ['Thor: Ragnarok', 't'], ['The Avengers', 's'], ['Captain America: Civil War', 's'],
        ['Doctor Strange', 's'], ['Captain America: The Winter Soldier', 's'], ['Avengers: Infinity War', 's'], ['Deadpool & Wolverine', 's'],
        ['Ant-Man', 'r'], ['Shang-Chi', 'r'], ['Captain Marvel', 'r'], ['Black Widow', 'r'], ['Eternals', 'd'],
        ['The Incredible Hulk', 'k', 'Released in 2008 starring Edward Norton—often the forgotten second stone of the entire MCU foundation.']
      ]
    },
    {
      text: 'Name a movie directed by Christopher Nolan',
      a: [
        ['Inception', 'p'], ['The Dark Knight', 'p'], ['Interstellar', 'p'], ['Oppenheimer', 'p'],
        ['Dunkirk', 't'], ['Tenet', 't'], ['Memento', 's'], ['The Prestige', 's'], ['Batman Begins', 's'],
        ['The Dark Knight Rises', 's'], ['Insomnia', 'r'],
        ['Following', 'k', 'Shot on 16mm black-and-white film across London weekends on a $6,000 budget in 1998.']
      ]
    },
    {
      text: 'Name a movie starring Tom Hanks',
      a: [
        ['Forrest Gump', 'p'], ['Toy Story', 'p'], ['Cast Away', 'p'], ['Saving Private Ryan', 'p'],
        ['Apollo 13', 't'], ['The Green Mile', 't'], ['Catch Me If You Can', 's'], ['Big', 's'], ['Sleepless in Seattle', 's'],
        ['The Polar Express', 's'], ['Captain Phillips', 's'], ['Philadelphia', 'r'], ['Sully', 'r'], ['Bridge of Spies', 'r'],
        ['A League of Their Own', 'r'], ['Joe Versus the Volcano', 'd'],
        ['That Thing You Do!', 'k', 'Tom Hanks wrote, directed, and played the slick record-label manager Mr. White for a fictional one-hit-wonder band.']
      ]
    },
    {
      text: 'Name an animated DreamWorks film',
      a: [
        ['Shrek', 'p'], ['Kung Fu Panda', 'p'], ['How to Train Your Dragon', 'p'], ['Madagascar', 'p'],
        ['Puss in Boots', 't'], ['Megamind', 't'], ['The Prince of Egypt', 's'], ['Shrek 2', 's'], ['Trolls', 's'],
        ['The Wild Robot', 's'], ['Boss Baby', 's'], ['Bee Movie', 'r'], ['Chicken Run', 'r'], ['Over the Hedge', 'r'],
        ['Rise of the Guardians', 'd'], ['Sinbad', 'd'],
        ['The Road to El Dorado', 'k', 'Sun-drenched 2000 buddy adventure brimming with Elton John songs and endlessly quoted con-artist jokes.']
      ]
    },
    {
      text: 'Name a horror movie villain or slasher icon',
      a: [
        ['Jason Voorhees', 'p'], ['Freddy Krueger', 'p'], ['Michael Myers', 'p'], ['Ghostface', 'p'], ['Chucky', 't'],
        ['Pennywise', 't'], ['Leatherface', 's'], ['Jigsaw', 's'], ['Hannibal Lecter', 's'], ['Pinhead', 's'],
        ['Samara', 'r'], ['Art the Clown', 'r'], ['Candyman', 'r'], ['Valak', 'r'], ['Leprechaun', 'd'],
        ['Tall Man', 'k', 'Silver-haired mortician from 1979’s Phantasm commanding flying silver murder spheres.']
      ]
    },
    {
      text: 'Name a musical film (live-action or animated)',
      a: [
        ['The Sound of Music', 'p'], ['La La Land', 'p'], ['Frozen', 'p'], ['Wicked', 'p'], ['Grease', 'p'],
        ['The Greatest Showman', 't'], ['The Lion King', 't'], ['Mamma Mia!', 's'], ['Hamilton', 's'], ['West Side Story', 's'],
        ['Mary Poppins', 's'], ['Moulin Rouge!', 's'], ['Chicago', 's'], ['Les Miserables', 'r'], ['Singing in the Rain', 'r'],
        ['Little Shop of Horrors', 'r'], ['Tick, Tick... Boom!', 'd'],
        ['The Umbrellas of Cherbourg', 'k', 'Every single spoken line in Jacques Demy’s pastel 1964 masterpiece is sung straight through as recitative.']
      ]
    },
    {
      text: 'Name a movie based on a video game',
      a: [
        ['The Super Mario Bros. Movie', 'p'], ['Sonic the Hedgehog', 'p'], ['Detective Pikachu', 'p'], ['Minecraft', 'p'],
        ['Five Nights at Freddy’s', 't'], ['Uncharted', 't'], ['Mortal Kombat', 's'], ['Tomb Raider', 's'],
        ['Warcraft', 's'], ['Angry Birds', 's'], ['Resident Evil', 's'], ['Gran Turismo', 'r'], ['Silent Hill', 'r'],
        ['Rampage', 'r'], ['Street Fighter', 'd'],
        ['Clue', 'k', 'Wait—board game! For a true deep-cut video game flick, try 2021’s indie-heart Werewolves Within.']
      ]
    }
  ]),

  makeGame('movies-4', 'movies', 4, 'At the Movies #4', [
    {
      text: 'Name a movie directed by Steven Spielberg',
      a: [
        ['Jurassic Park', 'p'], ['Jaws', 'p'], ['E.T.', 'p'], ['Indiana Jones', 'p'], ['Raiders of the Lost Ark', 'p'],
        ['Schindler’s List', 't'], ['Saving Private Ryan', 't'], ['Back to the Future', 'd'],
        ['Catch Me If You Can', 's'], ['Hook', 's'], ['Minority Report', 's'], ['Ready Player One', 's'],
        ['Close Encounters of the Third Kind', 'r'], ['Lincoln', 'r'], ['War of the Worlds', 'r'], ['The Fabelmans', 'r'],
        ['Duel', 'k', '1971 made-for-TV thriller pitting one nervous commuter against an unseen psychotic tanker truck driver.']
      ]
    },
    {
      text: 'Name a movie starring Leonardo DiCaprio',
      a: [
        ['Titanic', 'p'], ['Inception', 'p'], ['The Wolf of Wall Street', 'p'], ['The Revenant', 't'],
        ['Django Unchained', 't'], ['Catch Me If You Can', 's'], ['Shutter Island', 's'], ['The Great Gatsby', 's'],
        ['Once Upon a Time in Hollywood', 's'], ['The Departed', 's'], ['Killers of the Flower Moon', 'r'],
        ['Blood Diamond', 'r'], ['Romeo + Juliet', 'r'], ['The Aviator', 'r'], ['What’s Eating Gilbert Grape', 'd'],
        ['The Beach', 'k', 'Sun-bleached backpacker paradise turned dark utopian cult nightmare off Thailand’s coast in 2000.']
      ]
    },
    {
      text: 'Name a Star Wars movie (episode or anthology)',
      a: [
        ['A New Hope', 'p'], ['The Empire Strikes Back', 'p'], ['Return of the Jedi', 'p'], ['The Phantom Menace', 't'],
        ['Revenge of the Sith', 't'], ['The Force Awakens', 's'], ['Attack of the Clones', 's'], ['Rogue One', 's'],
        ['The Last Jedi', 's'], ['The Rise of Skywalker', 's'], ['Solo', 'r'], ['The Clone Wars', 'r'],
        ['Caravan of Courage', 'k', '1984 TV movie following the Ewoks across Endor—written by George Lucas and practically wiped from memory.']
      ]
    },
    {
      text: 'Name a character from Harry Potter',
      a: [
        ['Harry Potter', 'p'], ['Hermione Granger', 'p'], ['Ron Weasley', 'p'], ['Dumbledore', 'p'], ['Voldemort', 'p'],
        ['Snape', 't'], ['Severus Snape', 't'], ['Hagrid', 't'], ['Draco Malfoy', 's'], ['Sirius Black', 's'],
        ['Dobby', 's'], ['Luna Lovegood', 's'], ['Neville Longbottom', 's'], ['McGonagall', 's'], ['Bellatrix Lestrange', 'r'],
        ['Remus Lupin', 'r'], ['Cedric Diggory', 'r'], ['Mad-Eye Moody', 'r'], ['Nymphadora Tonks', 'd'],
        ['Peeves', 'k', 'Hogwarts’ chaotic poltergeist who never once made it into the theatrical movies despite ruling the books’ hallways.']
      ]
    },
    {
      text: 'Name a movie about time travel',
      a: [
        ['Back to the Future', 'p'], ['Terminator', 'p'], ['Avengers: Endgame', 'p'], ['Interstellar', 't'],
        ['Groundhog Day', 't'], ['Looper', 's'], ['Tenet', 's'], ['12 Monkeys', 's'], ['About Time', 's'],
        ['Donnie Darko', 's'], ['Edge of Tomorrow', 's'], ['The Butterfly Effect', 'r'], ['Hot Tub Time Machine', 'r'],
        ['Primer', 'd'], ['Timecrimes', 'd'],
        ['La Jetee', 'k', '28-minute French sci-fi masterpiece told almost entirely in haunting black-and-white still photographs.']
      ]
    },
    {
      text: 'Name a famous movie comedy from the 2000s',
      a: [
        ['Superbad', 'p'], ['Mean Girls', 'p'], ['Step Brothers', 'p'], ['The Hangover', 'p'], ['Elf', 'p'],
        ['Anchorman', 't'], ['Napoleon Dynamite', 't'], ['Shaun of the Dead', 's'], ['Tropic Thunder', 's'],
        ['School of Rock', 's'], ['White Chicks', 's'], ['Borat', 's'], ['Hot Fuzz', 's'], ['Zoolander', 's'],
        ['Talladega Nights', 'r'], ['40-Year-Old Virgin', 'r'], ['Idiocracy', 'r'], ['Forgetting Sarah Marshall', 'r'],
        ['Wet Hot American Summer', 'k', '2001 camp parody that bombed at the box office before launching a dozen A-list comedy careers.']
      ]
    },
    {
      text: 'Name a sports movie',
      a: [
        ['Rocky', 'p'], ['Space Jam', 'p'], ['Remember the Titans', 'p'], ['The Blind Side', 't'], ['Creed', 't'],
        ['Moneyball', 's'], ['Miracle', 's'], ['Rudy', 's'], ['The Sandlot', 's'], ['Happy Gilmore', 's'], ['Cars', 's'],
        ['A League of Their Own', 's'], ['Ford v Ferrari', 'r'], ['Rush', 'r'], ['Field of Dreams', 'r'], ['Challengers', 'r'],
        ['Hoosiers', 'd'], ['Cool Runnings', 's'],
        ['Slap Shot', 'k', '1977 Paul Newman minor-league hockey comedy introducing the legendary spectacle-wearing Hanson Brothers.']
      ]
    }
  ]),

  makeGame('movies-5', 'movies', 5, 'At the Movies #5', [
    {
      text: 'Name a movie starring Dwayne "The Rock" Johnson',
      a: [
        ['Moana', 'p'], ['Jumanji', 'p'], ['Fast & Furious', 'p'], ['Black Adam', 't'], ['San Andreas', 's'],
        ['Jungle Cruise', 's'], ['Central Intelligence', 's'], ['Rampage', 's'], ['Hobbs & Shaw', 's'], ['Red Notice', 's'],
        ['The Scorpion King', 'r'], ['The Rundown', 'r'], ['Skyscraper', 'r'], ['Pain & Gain', 'd'],
        ['Southland Tales', 'k', 'Richard Kelly’s wild fever-dream dystopian sci-fi starring The Rock as an amnesiac action actor.']
      ]
    },
    {
      text: 'Name a classic Disney animated movie released before 1980',
      a: [
        ['Snow White', 'p'], ['Cinderella', 'p'], ['Bambi', 'p'], ['Peter Pan', 'p'], ['Pinocchio', 't'],
        ['Sleeping Beauty', 't'], ['Dumbo', 's'], ['Alice in Wonderland', 's'], ['The Jungle Book', 's'],
        ['101 Dalmatians', 's'], ['Lady and the Tramp', 's'], ['Fantasia', 's'], ['Robin Hood', 'r'], ['The Aristocats', 'r'],
        ['The Sword in the Stone', 'r'], ['The Rescuers', 'd'],
        ['The Adventures of Ichabod and Mr. Toad', 'k', '1949 double feature pairing Wind in the Willows with a spine-tingling Headless Horseman chase.']
      ]
    },
    {
      text: 'Name a movie featuring dinosaurs',
      a: [
        ['Jurassic Park', 'p'], ['Jurassic World', 'p'], ['The Good Dinosaur', 't'], ['The Land Before Time', 't'],
        ['Ice Age: Dawn of the Dinosaurs', 's'], ['King Kong', 's'], ['Toy Story', 's'], ['Night at the Museum', 's'],
        ['Fantasia', 'r'], ['Dinosaur', 'r'], ['65', 'r'], ['Journey to the Center of the Earth', 'r'],
        ['We’re Back! A Dinosaur’s Story', 'd'],
        ['The Valley of Gwangi', 'k', '1969 stop-motion spectacle where Ray Harryhausen pitted Old West cowboys against a lassoed Allosaurus.']
      ]
    },
    {
      text: 'Name an actor who has played Batman or Spider-Man in live action',
      a: [
        ['Christian Bale', 'p'], ['Robert Pattinson', 'p'], ['Tom Holland', 'p'], ['Tobey Maguire', 'p'], ['Andrew Garfield', 'p'],
        ['Ben Affleck', 't'], ['Michael Keaton', 't'], ['George Clooney', 's'], ['Val Kilmer', 's'], ['Adam West', 's'],
        ['Nicholas Hammond', 'd'], ['Lewis Wilson', 'd'],
        ['Robert Lowery', 'k', 'Starred in Columbia’s 1949 fifteen-part theatrical serial Batman and Robin years before Adam West’s cape.']
      ]
    },
    {
      text: 'Name a movie set on or under the ocean',
      a: [
        ['Finding Nemo', 'p'], ['Titanic', 'p'], ['Jaws', 'p'], ['The Little Mermaid', 'p'], ['Aquaman', 't'],
        ['Avatar: The Way of Water', 't'], ['Pirates of the Caribbean', 's'], ['Moana', 's'], ['Luca', 's'], ['The Meg', 's'],
        ['The Abyss', 'r'], ['Hunt for Red October', 'r'], ['20,000 Leagues Under the Sea', 'r'], ['Das Boot', 'd'],
        ['Sphere', 'd'],
        ['The Life Aquatic with Steve Zissou', 'k', 'Wes Anderson’s red-beanie-wearing oceanographer hunting a fictional glowing jaguar shark.']
      ]
    },
    {
      text: 'Name a famous movie trilogy',
      a: [
        ['The Lord of the Rings', 'p'], ['Star Wars', 'p'], ['Back to the Future', 'p'], ['Toy Story', 'p'],
        ['The Dark Knight Trilogy', 't'], ['The Godfather', 't'], ['Spider-Man', 's'], ['The Matrix', 's'],
        ['Indiana Jones', 's'], ['How to Train Your Dragon', 's'], ['Kung Fu Panda', 's'], ['Guardians of the Galaxy', 's'],
        ['John Wick', 'r'], ['Before Trilogy', 'r'], ['Cornetto Trilogy', 'r'], ['Dollars Trilogy', 'd'],
        ['Three Colors Trilogy', 'k', 'Krzysztof Kieślowski’s Blue, White, and Red triptych exploring liberty, equality, and fraternity.']
      ]
    },
    {
      text: 'Name a famous sitcom from the 1990s or 2000s',
      a: [
        ['Friends', 'p'], ['The Office', 'p'], ['Seinfeld', 'p'], ['How I Met Your Mother', 'p'], ['Parks and Recreation', 't'],
        ['Fresh Prince of Bel-Air', 't'], ['Modern Family', 's'], ['Big Bang Theory', 's'], ['Arrested Development', 's'],
        ['Malcolm in the Middle', 's'], ['Scrubs', 's'], ['30 Rock', 's'], ['That ’70s Show', 's'], ['Community', 'r'],
        ['Frasier', 'r'], ['It’s Always Sunny in Philadelphia', 'r'], ['The Nanny', 'd'],
        ['NewsRadio', 'k', 'Razor-sharp WNYX radio newsroom comedy starring Phil Hartman, Dave Foley, and Stephen Root.']
      ]
    }
  ]),

  makeGame('movies-6', 'movies', 6, 'At the Movies #6', [
    {
      text: 'Name a movie starring Keanu Reeves',
      a: [
        ['The Matrix', 'p'], ['John Wick', 'p'], ['Speed', 'p'], ['Toy Story 4', 't'], ['Bill & Ted’s Excellent Adventure', 't'],
        ['Point Break', 's'], ['Constantine', 's'], ['Cyberpunk 2077', 'r'], ['Bram Stoker’s Dracula', 'r'],
        ['The Devil’s Advocate', 'r'], ['A Scanner Darkly', 'd'], ['My Own Private Idaho', 'd'],
        ['River’s Edge', 'k', 'Chilling 1986 Pacific Northwest teen crime drama that first revealed Keanu’s dramatic weight.']
      ]
    },
    {
      text: 'Name a Pixar character',
      a: [
        ['Woody', 'p'], ['Buzz Lightyear', 'p'], ['Lightning McQueen', 'p'], ['Nemo', 'p'], ['WALL-E', 't'],
        ['Remy', 't'], ['Sully', 's'], ['Mike Wazowski', 's'], ['Dory', 's'], ['Carl Fredricksen', 's'], ['Mr. Incredible', 's'],
        ['Joy', 's'], ['Miguel', 's'], ['Edna Mode', 'r'], ['Dug', 'r'], ['Mater', 'r'], ['Elastigirl', 'r'], ['Bing Bong', 'd'],
        ['Anton Ego', 'k', 'Gaunt Parisian food critic melted back into childhood nostalgia by one spoonful of peasant ratatouille.']
      ]
    },
    {
      text: 'Name a movie directed by Quentin Tarantino',
      a: [
        ['Pulp Fiction', 'p'], ['Django Unchained', 'p'], ['Kill Bill', 'p'], ['Inglourious Basterds', 't'],
        ['Once Upon a Time in Hollywood', 't'], ['Reservoir Dogs', 's'], ['The Hateful Eight', 's'], ['Jackie Brown', 'r'],
        ['Death Proof', 'd'],
        ['Four Rooms', 'k', 'Tarantino directed the slick penthouse “Man from Hollywood” lighter-bet finale of this 1995 anthology.']
      ]
    },
    {
      text: 'Name a superhero movie NOT made by Marvel or DC',
      a: [
        ['The Incredibles', 'p'], ['Megamind', 't'], ['Spawn', 's'], ['Hellboy', 's'], ['Kick-Ass', 's'],
        ['Invincible', 's'], ['Teenage Mutant Ninja Turtles', 's'], ['Unbreakable', 'r'], ['Chronicle', 'r'],
        ['Hancock', 'r'], ['The Mask', 'r'], ['Sky High', 'r'], ['Scott Pilgrim vs. the World', 'd'], ['The Crow', 'd'],
        ['Darkman', 'k', 'Sam Raimi’s 1990 pulp-horror origin story starring Liam Neeson wrapped in bandages and synthetic skin.']
      ]
    },
    {
      text: 'Name a famous fictional school or academy in movies/TV',
      a: [
        ['Hogwarts', 'p'], ['Monster’s University', 't'], ['Xavier’s School', 't'], ['Sky High', 's'], ['Camp Half-Blood', 's'],
        ['U.A. High', 's'], ['Nevermore Academy', 's'], ['Bayside High', 'r'], ['East High', 'r'], ['Greendale Community College', 'r'],
        ['Shermer High', 'd'], ['Starfleet Academy', 'd'],
        ['Brakebills', 'k', 'Hidden upstate New York university teaching chaotic classical magic in The Magicians.']
      ]
    },
    {
      text: 'Name a movie with a color in its title',
      a: [
        ['The Green Mile', 'p'], ['Mean Girls', 's'], ['Black Panther', 'p'], ['Men in Black', 'p'], ['The Color Purple', 't'],
        ['Blue Velvet', 't'], ['Red Notice', 's'], ['A Clockwork Orange', 's'], ['Pretty in Pink', 's'], ['The Thin Red Line', 's'],
        ['Turning Red', 's'], ['Green Book', 's'], ['Crimson Peak', 'r'], ['Yellow Submarine', 'r'], ['Reservoir Dogs', 'd'],
        ['Deep Red', 'k', 'Dario Argento’s blood-soaked 1975 giallo mystery powered by Goblin’s pounding synth-prog score.']
      ]
    },
    {
      text: 'Name a famous animated TV theme song or movie soundtrack artist',
      a: [
        ['John Williams', 'p'], ['Hans Zimmer', 'p'], ['Elton John', 'p'], ['Lin-Manuel Miranda', 't'], ['Danny Elfman', 't'],
        ['Alan Menken', 's'], ['Phil Collins', 's'], ['Randy Newman', 's'], ['Joe Hisaishi', 's'], ['Michael Giacchino', 's'],
        ['Trent Reznor', 'r'], ['Howard Shore', 'r'], ['Pharrell Williams', 'r'], ['Ludwig Goransson', 'r'], ['Mark Mothersbaugh', 'd'],
        ['Yoko Kanno', 'k', 'Mastermind composer behind Cowboy Bebop’s horn-blasting jazz intro Tank! and Ghost in the Shell: SAC.']
      ]
    }
  ]),

  makeGame('movies-7', 'movies', 7, 'At the Movies #7', [
    {
      text: 'Name a movie starring Margot Robbie',
      a: [
        ['Barbie', 'p'], ['The Wolf of Wall Street', 'p'], ['Suicide Squad', 'p'], ['Birds of Prey', 't'],
        ['Once Upon a Time in Hollywood', 't'], ['I, Tonya', 's'], ['Babylon', 's'], ['Asteroid City', 'r'],
        ['Bombshell', 'r'], ['Focus', 'r'], ['Mary Queen of Scots', 'd'], ['About Time', 'd'],
        ['Dreamland', 'k', 'Dust Bowl bank-robbery indie drama set on the windswept plains of 1930s Texas.']
      ]
    },
    {
      text: 'Name a Pixar or Disney movie featuring talking vehicles or toys',
      a: [
        ['Toy Story', 'p'], ['Cars', 'p'], ['Toy Story 2', 'p'], ['Cars 2', 't'], ['Planes', 't'],
        ['Toy Story 3', 's'], ['Toy Story 4', 's'], ['Cars 3', 's'], ['Herbie', 's'], ['The Brave Little Toaster', 'r'],
        ['Thomas & Friends', 'r'], ['Susie the Little Blue Coupe', 'k', 'Classic 1952 Disney short about a cheerful blue coupe’s life from showroom to junkyard—which inspired Pixar’s Cars!']
      ]
    },
    {
      text: 'Name a heist or bank-robbery movie',
      a: [
        ['Ocean’s Eleven', 'p'], ['Now You See Me', 'p'], ['Baby Driver', 'p'], ['Inception', 't'], ['The Italian Job', 't'],
        ['Heat', 's'], ['Inside Man', 's'], ['The Town', 's'], ['Dog Day Afternoon', 's'], ['Reservoir Dogs', 's'],
        ['Point Break', 's'], ['Catch Me If You Can', 'r'], ['Hell or High Water', 'r'], ['Logan Lucky', 'r'], ['Snatch', 'r'],
        ['Rififi', 'd'], ['The Sting', 's'],
        ['Thief', 'k', 'Michael Mann’s rain-slicked 1981 debut starring James Caan cracking high-security safes to Tangerine Dream synths.']
      ]
    },
    {
      text: 'Name a movie with a number in its title',
      a: [
        ['12 Angry Men', 'p'], ['2001: A Space Odyssey', 'p'], ['Toy Story 2', 'p'], ['101 Dalmatians', 'p'], ['Spider-Man 2', 't'],
        ['Ocean’s Eleven', 't'], ['300', 's'], ['Se7en', 's'], ['Seven', 's'], ['1917', 's'], ['21 Jump Street', 's'],
        ['The Sixth Sense', 's'], ['Apollo 13', 's'], ['500 Days of Summer', 'r'], ['District 9', 'r'], ['10 Things I Hate About You', 'r'],
        ['8½', 'd'],
        ['Pi', 'k', 'Darren Aronofsky’s gritty black-and-white 1998 debut about a paranoid mathematician hunting patterns in 216 digits.']
      ]
    },
    {
      text: 'Name a famous voice actor from animation or video games',
      a: [
        ['Mel Blanc', 'p'], ['Tom Hanks', 'p'], ['Robin Williams', 'p'], ['Mark Hamill', 't'], ['Tara Strong', 't'],
        ['Troy Baker', 's'], ['Nolan North', 's'], ['Nancy Cartwright', 's'], ['Dan Castellaneta', 's'], ['Kevin Conroy', 's'],
        ['Grey DeLisle', 'r'], ['Billy West', 'r'], ['John DiMaggio', 'r'], ['Jennifer Hale', 'r'], ['Frank Welker', 'd'],
        ['June Foray', 'k', 'The legendary voice of Rocky the Flying Squirrel, Granny, and Witch Hazel across eight decades of animation.']
      ]
    },
    {
      text: 'Name a movie set in outer space or on another planet',
      a: [
        ['Star Wars', 'p'], ['Interstellar', 'p'], ['Avatar', 'p'], ['Dune', 'p'], ['The Martian', 't'],
        ['Gravity', 't'], ['WALL-E', 's'], ['Alien', 's'], ['Guardians of the Galaxy', 's'], ['2001: A Space Odyssey', 's'],
        ['Apollo 13', 's'], ['Star Trek', 's'], ['Total Recall', 'r'], ['Moon', 'r'], ['Prometheus', 'r'], ['Ad Astra', 'd'],
        ['Forbidden Planet', 'k', '1956 sci-fi landmark introducing Robby the Robot and cinema’s very first all-electronic film score.']
      ]
    },
    {
      text: 'Name an iconic movie prop or item',
      a: [
        ['Lightsaber', 'p'], ['One Ring', 'p'], ['Infinity Gauntlet', 'p'], ['Mjolnir', 't'], ['Ruby Slippers', 't'],
        ['DeLorean', 's'], ['Wilson', 's'], ['Golden Ticket', 's'], ['Sorting Hat', 's'], ['Flux Capacitor', 's'],
        ['Proton Pack', 'r'], ['Hoverboard', 'r'], ['Neuralyzer', 'r'], ['Heart of the Ocean', 'r'], ['Red Stapler', 'd'],
        ['Maltese Falcon', 'k', 'Black-enameled lead bird figurine everybody crosses, betrays, and kills for—described simply as “the stuff that dreams are made of.”']
      ]
    }
  ]),

  makeGame('movies-8', 'movies', 8, 'At the Movies #8', [
    {
      text: 'Name a movie starring Ryan Gosling',
      a: [
        ['Barbie', 'p'], ['La La Land', 'p'], ['The Notebook', 'p'], ['Drive', 't'], ['Blade Runner 2049', 't'],
        ['Crazy, Stupid, Love', 's'], ['The Nice Guys', 's'], ['The Fall Guy', 's'], ['First Man', 's'], ['The Big Short', 's'],
        ['Blue Valentine', 'r'], ['Half Nelson', 'r'], ['Lars and the Real Girl', 'r'], ['The Place Beyond the Pines', 'd'],
        ['Stay', 'k', '2005 psychological mystery co-starring Ewan McGregor where reality bends around Manhattan bridges and clocks.']
      ]
    },
    {
      text: 'Name a movie featuring monsters or giant creatures (kaiju)',
      a: [
        ['Godzilla', 'p'], ['King Kong', 'p'], ['Jurassic Park', 'p'], ['Pacific Rim', 't'], ['Cloverfield', 't'],
        ['Monsters, Inc.', 's'], ['Kong: Skull Island', 's'], ['The Host', 's'], ['Rampage', 's'], ['Tremors', 'r'],
        ['Mothra', 'r'], ['Gamera', 'r'], ['Trollhunter', 'd'], ['Shin Godzilla', 'd'],
        ['Gorgo', 'k', '1961 British giant-monster rampage where a baby sea beast’s furious mother tears down Tower Bridge.']
      ]
    },
    {
      text: 'Name a famous TV show set in a workplace or office',
      a: [
        ['The Office', 'p'], ['Parks and Recreation', 'p'], ['Brooklyn Nine-Nine', 'p'], ['Grey’s Anatomy', 't'], ['Severance', 't'],
        ['Ted Lasso', 's'], ['Abbott Elementary', 's'], ['Mad Men', 's'], ['Suits', 's'], ['30 Rock', 's'], ['Scrubs', 's'],
        ['Superstore', 's'], ['The Bear', 's'], ['Succession', 'r'], ['Silicon Valley', 'r'], ['IT Crowd', 'r'], ['Mythic Quest', 'd'],
        ['Better Off Ted', 'k', 'Veridian Dynamics’ gleefully amoral corporate R&D comedy cancelled far before its time.']
      ]
    },
    {
      text: 'Name a movie with a one-word title',
      a: [
        ['Titanic', 'p'], ['Inception', 'p'], ['Avatar', 'p'], ['Jaws', 'p'], ['Frozen', 'p'], ['Up', 'p'],
        ['Oppenheimer', 't'], ['Interstellar', 't'], ['Barbie', 't'], ['Parasite', 's'], ['Gladiator', 's'], ['Shrek', 's'],
        ['Alien', 's'], ['Coco', 's'], ['Dune', 's'], ['Whiplash', 'r'], ['Memento', 'r'], ['Her', 'r'], ['Moonlight', 'r'],
        ['Stalker', 'k', 'Andrei Tarkovsky’s hypnotic 1979 trek into a forbidden Zone where an abandoned room grants deepest hidden wishes.']
      ]
    },
    {
      text: 'Name a famous comedy actor from Saturday Night Live',
      a: [
        ['Eddie Murphy', 'p'], ['Adam Sandler', 'p'], ['Will Ferrell', 'p'], ['Bill Murray', 'p'], ['Chris Farley', 't'],
        ['Tina Fey', 't'], ['Amy Poehler', 's'], ['Bill Hader', 's'], ['Andy Samberg', 's'], ['Kristen Wiig', 's'],
        ['Mike Myers', 's'], ['Jimmy Fallon', 's'], ['Kate McKinnon', 's'], ['Chevy Chase', 'r'], ['John Belushi', 'r'],
        ['Dan Aykroyd', 'r'], ['Norm Macdonald', 'r'], ['Gilda Radner', 'd'],
        ['Phil Hartman', 'k', '“The Glue” of late-’80s SNL—memorably morphing effortlessly between Bill Clinton, Caveman Lawyer, and Troy McClure.']
      ]
    },
    {
      text: 'Name a movie featuring high school teenagers as main characters',
      a: [
        ['Mean Girls', 'p'], ['Spider-Man: Homecoming', 'p'], ['The Breakfast Club', 'p'], ['Clueless', 't'], ['Superbad', 't'],
        ['Ferris Bueller’s Day Off', 's'], ['10 Things I Hate About You', 's'], ['High School Musical', 's'], ['Grease', 's'],
        ['Perks of Being a Wallflower', 's'], ['Napoleon Dynamite', 's'], ['Easy A', 'r'], ['Booksmart', 'r'], ['Lady Bird', 'r'],
        ['Eighth Grade', 'd'],
        ['Dazed and Confused', 'k', 'Richard Linklater’s sunny 1976 last-day-of-school Austin cruise—alright, alright, alright.']
      ]
    },
    {
      text: 'Name a famous animated Disney sidekick who talks',
      a: [
        ['Olaf', 'p'], ['Timon', 'p'], ['Pumbaa', 'p'], ['Mushu', 'p'], ['Genie', 'p'], ['Sebastian', 't'],
        ['Dory', 't'], ['Zazu', 's'], ['Iago', 's'], ['Lumiere', 's'], ['Cogsworth', 's'], ['Baloo', 's'], ['Bagheera', 's'],
        ['Jiminy Cricket', 'r'], ['Phil', 'r'], ['Kronk', 'r'], ['Baymax', 'r'], ['Scuttle', 'd'],
        ['Sir Hiss', 'k', 'Lisping green snake advisor constantly stuffed into ale barrels by bumbling Prince John in 1973’s Robin Hood.']
      ]
    }
  ]),

  makeGame('movies-9', 'movies', 9, 'At the Movies #9', [
    {
      text: 'Name a movie directed by Martin Scorsese',
      a: [
        ['Goodfellas', 'p'], ['The Wolf of Wall Street', 'p'], ['Taxi Driver', 'p'], ['The Departed', 't'], ['Shutter Island', 't'],
        ['Casino', 's'], ['The Irishman', 's'], ['Raging Bull', 's'], ['Killers of the Flower Moon', 's'], ['Gangs of New York', 'r'],
        ['Mean Streets', 'r'], ['The King of Comedy', 'r'], ['Hugo', 'd'], ['After Hours', 'd'],
        ['The Last Temptation of Christ', 'k', 'Scored unforgettably by Peter Gabriel weaving Middle Eastern percussion with electric rock textures.']
      ]
    },
    {
      text: 'Name a movie featuring time loops (repeating the same day)',
      a: [
        ['Groundhog Day', 'p'], ['Edge of Tomorrow', 'p'], ['Happy Death Day', 't'], ['Palm Springs', 't'],
        ['Source Code', 's'], ['Run Lola Run', 'r'], ['Boss Level', 'r'], ['Russian Doll', 'r'], ['Before I Fall', 'd'],
        ['The Map of Tiny Perfect Things', 'd'],
        ['12:01', 'k', '1993 sci-fi thriller starring Jonathan Silverman trapped reliving the same workday after a particle beam misfire.']
      ]
    },
    {
      text: 'Name a movie starring Emma Stone',
      a: [
        ['La La Land', 'p'], ['Easy A', 'p'], ['Spider-Man', 'p'], ['Poor Things', 't'], ['Cruella', 't'],
        ['Superbad', 's'], ['Zombieland', 's'], ['The Help', 's'], ['Birdman', 's'], ['Crazy, Stupid, Love', 's'],
        ['The Favourite', 'r'], ['The Croods', 'r'], ['Battle of the Sexes', 'r'], ['Kinds of Kindness', 'd'],
        ['The House Bunny', 'k', 'Early 2008 comedy supporting turn where Emma Stone played awkward sorority president Natalie.']
      ]
    },
    {
      text: 'Name a western movie',
      a: [
        ['The Good, the Bad and the Ugly', 'p'], ['Django Unchained', 'p'], ['Rango', 't'], ['True Grit', 't'],
        ['Tombstone', 's'], ['Unforgiven', 's'], ['Once Upon a Time in the West', 's'], ['No Country for Old Men', 's'],
        ['Blazing Saddles', 's'], ['Butch Cassidy and the Sundance Kid', 's'], ['The Magnificent Seven', 'r'], ['High Noon', 'r'],
        ['3:10 to Yuma', 'r'], ['Shane', 'd'], ['The Searchers', 'd'],
        ['McCabe & Mrs. Miller', 'k', 'Robert Altman’s snowy Pacific Northwest frontier anti-western scored entirely by Leonard Cohen ballads.']
      ]
    },
    {
      text: 'Name a famous detective or crime drama TV series',
      a: [
        ['Breaking Bad', 'p'], ['Sherlock', 'p'], ['Law & Order', 'p'], ['NCIS', 'p'], ['Criminal Minds', 't'],
        ['CSI', 't'], ['Dexter', 's'], ['True Detective', 's'], ['The Wire', 's'], ['Better Call Saul', 's'],
        ['Brooklyn Nine-Nine', 's'], ['Monk', 's'], ['Bones', 'r'], ['Columbo', 'r'], ['Mindhunter', 'r'], ['Fargo', 'r'],
        ['Luther', 'd'],
        ['The Rockford Files', 'k', 'James Garner’s laid-back Malibu trailer-park PI whose answering machine kicked off every single episode.']
      ]
    },
    {
      text: 'Name a movie with a famous twist ending',
      a: [
        ['The Sixth Sense', 'p'], ['Fight Club', 'p'], ['Star Wars: The Empire Strikes Back', 'p'], ['Shutter Island', 't'],
        ['Se7en', 't'], ['The Usual Suspects', 's'], ['Psycho', 's'], ['Get Out', 's'], ['Memento', 's'],
        ['Knives Out', 's'], ['Planet of the Apes', 'r'], ['The Prestige', 'r'], ['Saw', 'r'], ['Arrival', 'r'],
        ['Oldboy', 'd'], ['The Others', 'd'],
        ['Primal Fear', 'k', '1996 courtroom thriller launching Edward Norton straight to an Oscar nomination in his screen debut.']
      ]
    },
    {
      text: 'Name a fantasy movie franchise',
      a: [
        ['Harry Potter', 'p'], ['The Lord of the Rings', 'p'], ['The Hobbit', 'p'], ['Chronicles of Narnia', 't'],
        ['Pirates of the Caribbean', 't'], ['Percy Jackson', 's'], ['Fantastic Beasts', 's'], ['How to Train Your Dragon', 's'],
        ['Shrek', 's'], ['Twilight', 's'], ['The Princess Bride', 'r'], ['NeverEnding Story', 'r'], ['Dungeons & Dragons', 'r'],
        ['Willow', 'd'],
        ['The Dark Crystal', 'k', 'Jim Henson’s astonishing 1982 puppet epic with zero human actors anywhere onscreen.']
      ]
    }
  ]),

  // ===================== SPORTS #3 – #9 =====================
  makeGame('sports-3', 'sports', 3, 'Sports #3', [
    {
      text: 'Name an NBA team that has won at least one championship',
      a: [
        ['Los Angeles Lakers', 'p'], ['Boston Celtics', 'p'], ['Chicago Bulls', 'p'], ['Golden State Warriors', 'p'],
        ['Miami Heat', 't'], ['San Antonio Spurs', 't'], ['Detroit Pistons', 's'], ['Milwaukee Bucks', 's'],
        ['Denver Nuggets', 's'], ['Dallas Mavericks', 's'], ['Toronto Raptors', 's'], ['Cleveland Cavaliers', 's'],
        ['Philadelphia 76ers', 'r'], ['New York Knicks', 'r'], ['Houston Rockets', 'r'], ['Oklahoma City Thunder', 'r'],
        ['Seattle SuperSonics', 'r'], ['Portland Trail Blazers', 'd'], ['Sacramento Kings', 'd'],
        ['Baltimore Bullets', 'k', 'Lifted the 1948 BAA Finals trophy before folding into NBA history books six years later.']
      ]
    },
    {
      text: 'Name a position on a soccer (football) pitch',
      a: [
        ['Goalkeeper', 'p'], ['Goalie', 'p'], ['Striker', 'p'], ['Forward', 'p'], ['Midfielder', 'p'], ['Defender', 'p'],
        ['Winger', 't'], ['Center Back', 't'], ['Fullback', 's'], ['Left Back', 's'], ['Right Back', 's'],
        ['Attacking Midfielder', 's'], ['Defensive Midfielder', 's'], ['Center Forward', 'r'], ['Sweeper', 'r'],
        ['Wingback', 'r'], ['Stopper', 'd'],
        ['Regista', 'k', 'Italian deep-lying playmaker directing an entire team’s tempo from just ahead of the back line like Andrea Pirlo.']
      ]
    },
    {
      text: 'Name an Olympic swimming stroke or event',
      a: [
        ['Freestyle', 'p'], ['Backstroke', 'p'], ['Breaststroke', 'p'], ['Butterfly', 'p'],
        ['Individual Medley', 't'], ['Medley Relay', 't'], ['100m Freestyle', 's'], ['4x100m Relay', 's'],
        ['Open Water', 'r'], ['10km Marathon Swim', 'r'], ['50m Freestyle', 's'], ['400m IM', 'd'],
        ['Sidestroke', 'k', 'Used in lifesaving and military training rather than Olympic lanes—smooth, quiet, and built for endurance.']
      ]
    },
    {
      text: 'Name an NFL quarterback who has won a Super Bowl',
      a: [
        ['Tom Brady', 'p'], ['Patrick Mahomes', 'p'], ['Peyton Manning', 'p'], ['Aaron Rodgers', 'p'], ['Eli Manning', 't'],
        ['Drew Brees', 't'], ['Joe Montana', 's'], ['Russell Wilson', 's'], ['Matthew Stafford', 's'], ['Jalen Hurts', 's'],
        ['Nick Foles', 's'], ['Ben Roethlisberger', 's'], ['John Elway', 'r'], ['Brett Favre', 'r'], ['Terry Bradshaw', 'r'],
        ['Troy Aikman', 'r'], ['Kurt Warner', 'r'], ['Joe Flacco', 'd'], ['Trent Dilfer', 'd'],
        ['Doug Williams', 'k', 'Threw four touchdowns in one quarter of Super Bowl XXII to become the first Black quarterback to win the Super Bowl.']
      ]
    },
    {
      text: 'Name a Major League Baseball team',
      a: [
        ['New York Yankees', 'p'], ['Los Angeles Dodgers', 'p'], ['Boston Red Sox', 'p'], ['Chicago Cubs', 'p'],
        ['San Francisco Giants', 't'], ['Houston Astros', 't'], ['Atlanta Braves', 's'], ['Philadelphia Phillies', 's'],
        ['New York Mets', 's'], ['St. Louis Cardinals', 's'], ['San Diego Padres', 's'], ['Texas Rangers', 's'],
        ['Seattle Mariners', 'r'], ['Baltimore Orioles', 'r'], ['Toronto Blue Jays', 'r'], ['Minnesota Twins', 'r'],
        ['Cincinnati Reds', 'r'], ['Tampa Bay Rays', 'd'], ['Colorado Rockies', 'd'],
        ['Pittsburgh Pirates', 'k', 'Won the very first World Series game in 1903 behind Honus Wagner before dropping the series to Boston.']
      ]
    },
    {
      text: 'Name a famous Formula 1 driver (past or present)',
      a: [
        ['Lewis Hamilton', 'p'], ['Max Verstappen', 'p'], ['Michael Schumacher', 'p'], ['Ayrton Senna', 't'], ['Charles Leclerc', 't'],
        ['Lando Norris', 's'], ['Sebastian Vettel', 's'], ['Fernando Alonso', 's'], ['Niki Lauda', 's'], ['Alain Prost', 's'],
        ['Daniel Ricciardo', 's'], ['Kimi Raikkonen', 'r'], ['Oscar Piastri', 'r'], ['George Russell', 'r'], ['Carlos Sainz', 'r'],
        ['Jim Clark', 'd'], ['Jackie Stewart', 'd'],
        ['Juan Manuel Fangio', 'k', 'Dominated the 1950s with five World Championships driving for four different constructors—Alfa Romeo, Maserati, Mercedes, and Ferrari.']
      ]
    },
    {
      text: 'Name a combat sport or martial art featured in the Olympics',
      a: [
        ['Boxing', 'p'], ['Wrestling', 'p'], ['Judo', 'p'], ['Taekwondo', 't'], ['Karate', 't'], ['Fencing', 's'],
        ['Greco-Roman Wrestling', 's'], ['Freestyle Wrestling', 's'],
        ['Pankration', 'k', 'Ancient Greek no-holds-barred blend of boxing and wrestling contested at the original Olympics in 648 BCE.']
      ]
    }
  ]),

  makeGame('sports-4', 'sports', 4, 'Sports #4', [
    {
      text: 'Name a famous NBA player who played for the Chicago Bulls',
      a: [
        ['Michael Jordan', 'p'], ['Scottie Pippen', 'p'], ['Dennis Rodman', 'p'], ['Derrick Rose', 't'], ['Jimmy Butler', 't'],
        ['DeMar DeRozan', 's'], ['Zach LaVine', 's'], ['Joakim Noah', 's'], ['Steve Kerr', 's'], ['Alex Caruso', 's'],
        ['Lonzo Ball', 'r'], ['Luol Deng', 'r'], ['Toni Kukoc', 'r'], ['Horace Grant', 'r'], ['Artis Gilmore', 'd'],
        ['Jerry Sloan', 'k', 'Played ten fierce seasons in Chicago—and his #4 jersey was the very first number the Bulls ever retired.']
      ]
    },
    {
      text: 'Name a Premier League soccer club',
      a: [
        ['Manchester United', 'p'], ['Liverpool', 'p'], ['Arsenal', 'p'], ['Chelsea', 'p'], ['Manchester City', 'p'],
        ['Tottenham Hotspur', 't'], ['Newcastle United', 't'], ['Aston Villa', 's'], ['West Ham United', 's'],
        ['Everton', 's'], ['Brighton', 's'], ['Leicester City', 's'], ['Fulham', 'r'], ['Crystal Palace', 'r'],
        ['Brentford', 'r'], ['Wolverhampton', 'r'], ['Nottingham Forest', 'd'], ['Bournemouth', 'd'],
        ['Ipswich Town', 'k', 'Historic Tractor Boys who shocked Europe by winning the 1981 UEFA Cup under Sir Bobby Robson.']
      ]
    },
    {
      text: 'Name an NFL team named after an animal',
      a: [
        ['Philadelphia Eagles', 'p'], ['Chicago Bears', 'p'], ['Detroit Lions', 'p'], ['Baltimore Ravens', 't'], ['Miami Dolphins', 't'],
        ['Seattle Seahawks', 's'], ['Cincinnati Bengals', 's'], ['Buffalo Bills', 's'], ['Denver Broncos', 's'],
        ['Indianapolis Colts', 's'], ['Carolina Panthers', 's'], ['Jacksonville Jaguars', 's'], ['Atlanta Falcons', 's'],
        ['Arizona Cardinals', 'r'], ['Los Angeles Rams', 'r'],
        ['Cleveland Browns', 'k', 'Wait—named after legendary coach Paul Brown, not an animal! Try Seattle Seahawks or Cincinnati Bengals instead.']
      ]
    },
    {
      text: 'Name a famous tennis player (men’s or women’s)',
      a: [
        ['Serena Williams', 'p'], ['Roger Federer', 'p'], ['Rafael Nadal', 'p'], ['Novak Djokovic', 'p'], ['Coco Gauff', 't'],
        ['Carlos Alcaraz', 't'], ['Venus Williams', 's'], ['Maria Sharapova', 's'], ['Naomi Osaka', 's'], ['Andy Murray', 's'],
        ['Jannik Sinner', 's'], ['Iga Swiatek', 's'], ['Andre Agassi', 's'], ['Pete Sampras', 'r'], ['Billie Jean King', 'r'],
        ['Steffi Graf', 'r'], ['John McEnroe', 'r'], ['Bjorn Borg', 'd'], ['Martina Navratilova', 'd'],
        ['Arthur Ashe', 'k', 'Remains the only Black man ever to win singles titles at Wimbledon, the US Open, and the Australian Open.']
      ]
    },
    {
      text: 'Name a track and field event at the Summer Olympics',
      a: [
        ['100m', 'p'], ['Marathon', 'p'], ['Long Jump', 'p'], ['High Jump', 'p'], ['Hurdles', 't'], ['Pole Vault', 't'],
        ['Shot Put', 's'], ['Javelin', 's'], ['Discus', 's'], ['Triple Jump', 's'], ['400m', 's'], ['4x100m Relay', 's'],
        ['Decathlon', 'r'], ['Heptathlon', 'r'], ['Hammer Throw', 'r'], ['Steeplechase', 'r'], ['Race Walk', 'd'],
        ['3000m Steeplechase', 'k', 'Seven-and-a-half laps featuring 28 solid wooden barriers and seven steep water-jump splashes.']
      ]
    },
    {
      text: 'Name a famous boxing or UFC/MMA champion',
      a: [
        ['Muhammad Ali', 'p'], ['Mike Tyson', 'p'], ['Floyd Mayweather', 'p'], ['Conor McGregor', 'p'], ['Manny Pacquiao', 't'],
        ['Khabib Nurmagomedov', 't'], ['Canelo Alvarez', 's'], ['George Foreman', 's'], ['Jon Jones', 's'], ['Anderson Silva', 's'],
        ['Joe Frazier', 's'], ['Israel Adesanya', 's'], ['Sugar Ray Leonard', 'r'], ['Georges St-Pierre', 'r'],
        ['Amanda Nunes', 'r'], ['Tyson Fury', 'r'], ['Rocky Marciano', 'd'], ['Jack Dempsey', 'd'],
        ['Henry Armstrong', 'k', 'Held featherweight, lightweight, and welterweight world boxing titles simultaneously in 1938.']
      ]
    },
    {
      text: 'Name an equipment item used in golf',
      a: [
        ['Golf Club', 'p'], ['Driver', 'p'], ['Putter', 'p'], ['Golf Ball', 'p'], ['Tee', 't'], ['Iron', 't'],
        ['Wedge', 's'], ['Sand Wedge', 's'], ['Golf Bag', 's'], ['Golf Cart', 's'], ['Glove', 's'], ['Ball Marker', 'r'],
        ['Divot Tool', 'r'], ['Rangefinder', 'r'], ['Hybrid', 'r'], ['Wood', 'd'], ['Alignment Stick', 'd'],
        ['Niblick', 'k', 'Old-school wooden-shafted 9-iron equivalent used in early 20th-century golf bags before clubs got numbered.']
      ]
    }
  ]),

  makeGame('sports-5', 'sports', 5, 'Sports #5', [
    {
      text: 'Name an NBA superstar who won MVP since 2000',
      a: [
        ['LeBron James', 'p'], ['Stephen Curry', 'p'], ['Kobe Bryant', 'p'], ['Nikola Jokic', 't'], ['Giannis Antetokounmpo', 't'],
        ['Kevin Durant', 's'], ['Shaquille O’Neal', 's'], ['Tim Duncan', 's'], ['Dirk Nowitzki', 's'], ['Derrick Rose', 's'],
        ['Joel Embiid', 's'], ['James Harden', 's'], ['Russell Westbrook', 's'], ['Allen Iverson', 'r'], ['Steve Nash', 'r'],
        ['Kevin Garnett', 'r'], ['Shai Gilgeous-Alexander', 'r'],
        ['2000s-2020s MVPs', 'k', 'Steve Nash became just the second point guard ever to win back-to-back NBA MVPs in 2005 and 2006!']
      ]
    },
    {
      text: 'Name a team in the NHL',
      a: [
        ['Toronto Maple Leafs', 'p'], ['Boston Bruins', 'p'], ['New York Rangers', 'p'], ['Chicago Blackhawks', 'p'],
        ['Pittsburgh Penguins', 't'], ['Edmonton Oilers', 't'], ['Detroit Red Wings', 's'], ['Montreal Canadiens', 's'],
        ['Tampa Bay Lightning', 's'], ['Colorado Avalanche', 's'], ['Vegas Golden Knights', 's'], ['Florida Panthers', 's'],
        ['Los Angeles Kings', 's'], ['Washington Capitals', 'r'], ['Seattle Kraken', 'r'], ['Carolina Hurricanes', 'r'],
        ['Dallas Stars', 'r'], ['Utah Hockey Club', 'd'], ['Winnipeg Jets', 'd'],
        ['Columbus Blue Jackets', 'k', 'Named in honor of Ohio’s Civil War Union regiments—not the yellowjacket bee!']
      ]
    },
    {
      text: 'Name a country that has hosted the Summer Olympics',
      a: [
        ['United States', 'p'], ['USA', 'p'], ['France', 'p'], ['Japan', 'p'], ['United Kingdom', 'p'], ['UK', 'p'],
        ['China', 't'], ['Greece', 't'], ['Australia', 's'], ['Brazil', 's'], ['Germany', 's'], ['Italy', 's'],
        ['Spain', 's'], ['Canada', 's'], ['South Korea', 's'], ['Russia', 'r'], ['Mexico', 'r'], ['Sweden', 'r'],
        ['Netherlands', 'd'], ['Finland', 'd'],
        ['Belgium', 'k', 'Antwerp hosted the resilient 1920 Games right after WWI—introducing both the five-ring flag and releasing doves.']
      ]
    },
    {
      text: 'Name a position in American football (offense, defense, or special teams)',
      a: [
        ['Quarterback', 'p'], ['Running Back', 'p'], ['Wide Receiver', 'p'], ['Tight End', 't'], ['Kicker', 't'],
        ['Linebacker', 's'], ['Cornerback', 's'], ['Safety', 's'], ['Offensive Tackle', 's'], ['Center', 's'],
        ['Punter', 's'], ['Defensive End', 's'], ['Guard', 'r'], ['Fullback', 'r'], ['Defensive Tackle', 'r'],
        ['Long Snapper', 'd'], ['Edge Rusher', 'd'],
        ['Nose Tackle', 'k', 'Massive anchor squatting head-up over the center to swallow double teams in a 3-4 defense.']
      ]
    },
    {
      text: 'Name a famous golf major tournament or course',
      a: [
        ['The Masters', 'p'], ['Augusta National', 'p'], ['US Open', 'p'], ['PGA Championship', 't'], ['The Open', 't'],
        ['British Open', 't'], ['St Andrews', 's'], ['Pebble Beach', 's'], ['Ryder Cup', 's'], ['TPC Sawgrass', 'r'],
        ['Pinehurst', 'r'], ['Oakmont', 'r'], ['Bethpage Black', 'd'], ['Torrey Pines', 'd'],
        ['Royal Portrush', 'k', 'Dramatic Northern Ireland links cliffs where Shane Lowry lifted the Claret Jug in 2019.']
      ]
    },
    {
      text: 'Name a famous soccer player from Argentina or Brazil',
      a: [
        ['Lionel Messi', 'p'], ['Neymar', 'p'], ['Pele', 'p'], ['Diego Maradona', 'p'], ['Vinicius Jr.', 't'],
        ['Ronaldinho', 't'], ['Ronaldo', 's'], ['Julian Alvarez', 's'], ['Angel Di Maria', 's'], ['Rodrygo', 's'],
        ['Kaka', 's'], ['Lautaro Martinez', 's'], ['Roberto Carlos', 'r'], ['Cafu', 'r'], ['Gabriel Batistuta', 'r'],
        ['Rivaldo', 'd'], ['Garrincha', 'd'],
        ['Sócrates', 'k', 'Doctor of medicine, smoking philosopher-captain of Brazil’s dazzling 1982 World Cup midfield.']
      ]
    },
    {
      text: 'Name a Winter Olympic sport',
      a: [
        ['Figure Skating', 'p'], ['Skiing', 'p'], ['Snowboarding', 'p'], ['Ice Hockey', 'p'], ['Curling', 't'],
        ['Bobsled', 't'], ['Speed Skating', 's'], ['Alpine Skiing', 's'], ['Cross-Country Skiing', 's'],
        ['Ski Jumping', 's'], ['Luge', 's'], ['Skeleton', 'r'], ['Biathlon', 'r'], ['Freestyle Skiing', 'r'],
        ['Nordic Combined', 'd'],
        ['Ski Mountaineering', 'k', 'Debuting at Milano Cortina 2026—racing up snowy peaks on skis before booting straight up ridges and descending fast.']
      ]
    }
  ]),

  makeGame('sports-6', 'sports', 6, 'Sports #6', [
    {
      text: 'Name an active or retired MLB Hall of Fame pitcher or slugger',
      a: [
        ['Babe Ruth', 'p'], ['Shohei Ohtani', 'p'], ['Aaron Judge', 'p'], ['Barry Bonds', 't'], ['Jackie Robinson', 't'],
        ['Ken Griffey Jr.', 's'], ['Derek Jeter', 's'], ['Hank Aaron', 's'], ['Willie Mays', 's'], ['Mickey Mantle', 's'],
        ['Nolan Ryan', 's'], ['Clayton Kershaw', 's'], ['Mike Trout', 's'], ['Randy Johnson', 'r'], ['Pedro Martinez', 'r'],
        ['Sandy Koufax', 'r'], ['Ted Williams', 'r'], ['Ichiro Suzuki', 'r'], ['Cy Young', 'd'],
        ['Satchel Paige', 'k', 'Ageless Negro Leagues legend who finally debuted in MLB at age 42 and still threw heat past young sluggers.']
      ]
    },
    {
      text: 'Name a team sport played with a net or goal',
      a: [
        ['Soccer', 'p'], ['Basketball', 'p'], ['Hockey', 'p'], ['Volleyball', 'p'], ['Tennis', 'p'],
        ['Water Polo', 't'], ['Lacrosse', 't'], ['Badminton', 's'], ['Table Tennis', 's'], ['Ping Pong', 's'],
        ['Handball', 's'], ['Pickleball', 's'], ['Field Hockey', 's'], ['Futsal', 'r'], ['Sepak Takraw', 'r'],
        ['Padel', 'r'], ['Beach Volleyball', 's'],
        ['Korfball', 'k', 'Dutch mixed-gender hoop sport played on a divided court with high bottomless woven baskets and zero dribbling.']
      ]
    },
    {
      text: 'Name a famous NBA arena',
      a: [
        ['Madison Square Garden', 'p'], ['Crypto.com Arena', 'p'], ['Staples Center', 'p'], ['TD Garden', 't'],
        ['Chase Center', 't'], ['United Center', 's'], ['Barclays Center', 's'], ['Kaseya Center', 's'],
        ['Wells Fargo Center', 's'], ['American Airlines Center', 's'], ['Ball Arena', 'r'], ['Fiserv Forum', 'r'],
        ['Intuit Dome', 'r'], ['Gainbridge Fieldhouse', 'd'],
        ['Hinkle Fieldhouse', 'k', 'Historic 1928 brick cathedral of Indiana hoops—inspiration for the climactic state championship scene in Hoosiers.']
      ]
    },
    {
      text: 'Name a Grand Slam winner in men’s or women’s tennis since 2015',
      a: [
        ['Novak Djokovic', 'p'], ['Rafael Nadal', 'p'], ['Serena Williams', 'p'], ['Carlos Alcaraz', 't'], ['Coco Gauff', 't'],
        ['Roger Federer', 's'], ['Iga Swiatek', 's'], ['Jannik Sinner', 's'], ['Naomi Osaka', 's'], ['Aryna Sabalenka', 's'],
        ['Andy Murray', 's'], ['Daniil Medvedev', 'r'], ['Stan Wawrinka', 'r'], ['Emma Raducanu', 'r'], ['Elena Rybakina', 'd'],
        ['Barbora Krejcikova', 'd'],
        ['Jelena Ostapenko', 'k', 'Blasted 54 outright winners as an unseeded 20-year-old to shock Roland Garros in 2017.']
      ]
    },
    {
      text: 'Name a country with a strong cricket national team',
      a: [
        ['India', 'p'], ['Australia', 'p'], ['England', 'p'], ['Pakistan', 't'], ['South Africa', 't'],
        ['New Zealand', 's'], ['West Indies', 's'], ['Sri Lanka', 's'], ['Bangladesh', 's'], ['Afghanistan', 'r'],
        ['Ireland', 'r'], ['Zimbabwe', 'd'], ['Netherlands', 'd'],
        ['Nepal', 'k', 'Mountain nation packing roaring 20,000-fan stadiums in Kirtipur for international T20 thrillers.']
      ]
    },
    {
      text: 'Name a legendary college basketball or college football program',
      a: [
        ['Alabama', 'p'], ['Duke', 'p'], ['North Carolina', 'p'], ['Ohio State', 'p'], ['Michigan', 'p'],
        ['Georgia', 't'], ['Kansas', 't'], ['Kentucky', 't'], ['UConn', 's'], ['UCLA', 's'], ['Notre Dame', 's'],
        ['LSU', 's'], ['Texas', 's'], ['Gonzaga', 's'], ['Villanova', 'r'], ['Clemson', 'r'], ['Oregon', 'r'],
        ['Boise State', 'd'],
        ['Army', 'k', 'West Point’s Black Knights swept three straight national football titles during the 1940s under Red Blaik.']
      ]
    },
    {
      text: 'Name a penalty or foul call in sports',
      a: [
        ['Offside', 'p'], ['Red Card', 'p'], ['Yellow Card', 'p'], ['Foul', 'p'], ['Pass Interference', 't'],
        ['Holding', 't'], ['False Start', 's'], ['Traveling', 's'], ['Double Dribble', 's'], ['Technical Foul', 's'],
        ['Flagrant Foul', 's'], ['Icing', 's'], ['Penalty Kick', 's'], ['Delay of Game', 'r'], ['Roughing the Passer', 'r'],
        ['Targeting', 'r'], ['Balk', 'd'], ['Obstruction', 'd'],
        ['Unsportsmanlike Conduct', 'k', 'Fifteen-yard walk-off when celebration or sideline talk crosses the official’s line.']
      ]
    }
  ]),

  makeGame('sports-7', 'sports', 7, 'Sports #7', [
    {
      text: 'Name an NFL city with a team currently playing there',
      a: [
        ['New York', 'p'], ['Los Angeles', 'p'], ['Dallas', 'p'], ['Kansas City', 'p'], ['Chicago', 'p'], ['Philadelphia', 't'],
        ['Miami', 't'], ['San Francisco', 's'], ['Boston', 's'], ['Seattle', 's'], ['Green Bay', 's'], ['Detroit', 's'],
        ['Buffalo', 's'], ['Baltimore', 's'], ['Denver', 's'], ['Pittsburgh', 'r'], ['Cleveland', 'r'], ['New Orleans', 'r'],
        ['Jacksonville', 'd'], ['East Rutherford', 'd'],
        ['Orchard Park', 'k', 'Where the Buffalo Bills actually play every snow-swept home game just south of downtown Buffalo!']
      ]
    },
    {
      text: 'Name a famous Olympic gymnast or diver',
      a: [
        ['Simone Biles', 'p'], ['Gabby Douglas', 'p'], ['Aly Raisman', 't'], ['Suni Lee', 't'], ['Nadia Comaneci', 's'],
        ['Shawn Johnson', 's'], ['Mary Lou Retton', 's'], ['Jordan Chiles', 's'], ['Greg Louganis', 'r'], ['Tom Daley', 'r'],
        ['Kohei Uchimura', 'r'], ['McKayla Maroney', 'r'], ['Shannon Miller', 'd'],
        ['Larisa Latynina', 'k', 'Held the all-time Olympic record of 18 career medals for nearly fifty years before Michael Phelps surpassed her.']
      ]
    },
    {
      text: 'Name a sport played in water',
      a: [
        ['Swimming', 'p'], ['Water Polo', 'p'], ['Surfing', 'p'], ['Diving', 'p'], ['Rowing', 't'], ['Kayaking', 't'],
        ['Sailing', 's'], ['Synchronized Swimming', 's'], ['Artistic Swimming', 's'], ['Water Skiing', 's'], ['Wakeboarding', 's'],
        ['Canoeing', 's'], ['Paddleboarding', 'r'], ['Windsurfing', 'r'], ['Kitesurfing', 'r'], ['Underwater Hockey', 'd'],
        ['Dragon Boat Racing', 'k', 'Twenty paddlers surging forward in rhythm to a bow drummer pounding inside a carved wooden dragon hull.']
      ]
    },
    {
      text: 'Name an NBA draft #1 overall pick',
      a: [
        ['LeBron James', 'p'], ['Victor Wembanyama', 'p'], ['Shaquille O’Neal', 'p'], ['Tim Duncan', 't'], ['Magic Johnson', 't'],
        ['Kareem Abdul-Jabbar', 's'], ['Allen Iverson', 's'], ['Anthony Davis', 's'], ['Zion Williamson', 's'], ['Kyrie Irving', 's'],
        ['Anthony Edwards', 's'], ['Derrick Rose', 's'], ['Yao Ming', 'r'], ['Dwight Howard', 'r'], ['Blake Griffin', 'r'],
        ['Hakeem Olajuwon', 'r'], ['Paolo Banchero', 'd'], ['Cade Cunningham', 'd'],
        ['Kwame Brown', 'k', 'Picked first overall directly out of high school by Michael Jordan’s Washington Wizards in 2001.']
      ]
    },
    {
      text: 'Name a motorsport race or series',
      a: [
        ['Formula 1', 'p'], ['NASCAR', 'p'], ['Indy 500', 'p'], ['Daytona 500', 't'], ['24 Hours of Le Mans', 't'],
        ['MotoGP', 's'], ['IndyCar', 's'], ['Rally', 's'], ['WRC', 's'], ['Formula E', 's'], ['Drag Racing', 'r'],
        ['Monaco Grand Prix', 'r'], ['Dakar Rally', 'r'], ['Baja 1000', 'd'], ['Pikes Peak', 'd'],
        ['Isle of Man TT', 'k', 'Superbikes blasting past stone garden walls at 200 mph across 37 miles of closed public island roads.']
      ]
    },
    {
      text: 'Name a famous sports trophy or championship ring/belt',
      a: [
        ['Super Bowl Trophy', 'p'], ['Lombardi Trophy', 'p'], ['Stanley Cup', 'p'], ['World Cup', 'p'], ['Larry O’Brien Trophy', 't'],
        ['Heisman Trophy', 't'], ['Commissioner’s Trophy', 's'], ['Green Jacket', 's'], ['Claret Jug', 's'], ['Olympic Gold Medal', 's'],
        ['Wimbledon Trophy', 's'], ['Champions League Trophy', 'r'], ['Ballon d’Or', 'r'], ['Borg-Warner Trophy', 'd'],
        ['Ashes Urn', 'k', 'Tiny terracotta urn supposedly holding the charred ashes of a wooden cricket bail burned in 1882.']
      ]
    },
    {
      text: 'Name a famous running race or marathon',
      a: [
        ['Boston Marathon', 'p'], ['New York City Marathon', 'p'], ['London Marathon', 'p'], ['Chicago Marathon', 't'],
        ['Berlin Marathon', 't'], ['Tokyo Marathon', 's'], ['Olympic Marathon', 's'], ['Ironman', 's'], ['Bay to Breakers', 'r'],
        ['Western States 100', 'r'], ['Comrades Marathon', 'd'], ['Badwater 135', 'd'],
        ['Barkley Marathons', 'k', 'Fiendish 100-mile Tennessee mountain loop started by lighting a cigarette—with fewer than 25 finishers in almost 40 years.']
      ]
    }
  ]),

  makeGame('sports-8', 'sports', 8, 'Sports #8', [
    {
      text: 'Name a baseball pitch',
      a: [
        ['Fastball', 'p'], ['Curveball', 'p'], ['Slider', 'p'], ['Changeup', 't'], ['Knuckleball', 't'],
        ['Sinker', 's'], ['Cutter', 's'], ['Splitter', 's'], ['Two-Seam Fastball', 's'], ['Four-Seam Fastball', 's'],
        ['Slurve', 'r'], ['Sweeper', 'r'], ['Screwball', 'r'], ['Forkball', 'd'], ['Eephus', 'd'],
        ['Gyroball', 'k', 'Mythologized Japanese spiral spin that drops later than expected—rarely spotted cleanly outside anime and physics labs.']
      ]
    },
    {
      text: 'Name a famous European soccer stadium',
      a: [
        ['Wembley', 'p'], ['Camp Nou', 'p'], ['Santiago Bernabeu', 'p'], ['Old Trafford', 't'], ['Anfield', 't'],
        ['San Siro', 's'], ['Allianz Arena', 's'], ['Emirates Stadium', 's'], ['Stamford Bridge', 's'],
        ['Signal Iduna Park', 'r'], ['Parc des Princes', 'r'], ['Stade de France', 'r'], ['Estadio da Luz', 'd'],
        ['Maracana', 'd'],
        ['La Bombonera', 'k', 'Wait—South America! For a true European fortress, try Belgrade’s fiery Rajko Mitić “Marakana” tunnel!']
      ]
    },
    {
      text: 'Name a famous hockey player (past or present)',
      a: [
        ['Wayne Gretzky', 'p'], ['Sidney Crosby', 'p'], ['Connor McDavid', 'p'], ['Alex Ovechkin', 'p'], ['Mario Lemieux', 't'],
        ['Gordie Howe', 't'], ['Bobby Orr', 's'], ['Patrick Kane', 's'], ['Auston Matthews', 's'], ['Nathan MacKinnon', 's'],
        ['Martin Brodeur', 's'], ['Patrick Roy', 's'], ['Jaromir Jagr', 'r'], ['Mark Messier', 'r'], ['Dominik Hasek', 'r'],
        ['Leon Draisaitl', 'r'], ['Nikita Kucherov', 'd'],
        ['Georges Vezina', 'k', 'Montreal’s “Chicoutimi Cucumber” who played 327 straight NHL games—inspiring hockey’s annual top goalie award.']
      ]
    },
    {
      text: 'Name an Olympic sport using a ball or shuttlecock',
      a: [
        ['Basketball', 'p'], ['Soccer', 'p'], ['Volleyball', 'p'], ['Tennis', 'p'], ['Table Tennis', 't'],
        ['Golf', 't'], ['Badminton', 's'], ['Water Polo', 's'], ['Handball', 's'], ['Rugby Sevens', 's'],
        ['Field Hockey', 's'], ['Beach Volleyball', 's'], ['3x3 Basketball', 'r'], ['Flag Football', 'r'], ['Lacrosse', 'r'],
        ['Basque Pelota', 'k', 'Blistering high-speed wall court sport last contested as a full medal event back in Paris 1900—and demoed in 1992!']
      ]
    },
    {
      text: 'Name a Super Bowl-winning NFL franchise',
      a: [
        ['Kansas City Chiefs', 'p'], ['New England Patriots', 'p'], ['Dallas Cowboys', 'p'], ['San Francisco 49ers', 'p'],
        ['Pittsburgh Steelers', 't'], ['Green Bay Packers', 't'], ['Philadelphia Eagles', 's'], ['New York Giants', 's'],
        ['Baltimore Ravens', 's'], ['Denver Broncos', 's'], ['Los Angeles Rams', 's'], ['Tampa Bay Buccaneers', 's'],
        ['Seattle Seahawks', 'r'], ['Miami Dolphins', 'r'], ['Chicago Bears', 'r'], ['New Orleans Saints', 'r'],
        ['Las Vegas Raiders', 'r'], ['Indianapolis Colts', 'd'],
        ['New York Jets', 'k', 'Joe Namath guaranteed victory in Super Bowl III—delivering the AFL’s watershed upset in 1969.']
      ]
    },
    {
      text: 'Name a cycling or triathlon term',
      a: [
        ['Peloton', 'p'], ['Tour de France', 'p'], ['Yellow Jersey', 'p'], ['Sprint', 't'], ['Time Trial', 't'],
        ['Drafting', 's'], ['Cadence', 's'], ['Transition', 's'], ['Breakaway', 's'], ['Derailleur', 'r'],
        ['King of the Mountains', 'r'], ['Domestique', 'r'], ['Velodrome', 'r'], ['Echelon', 'd'],
        ['Lantern Rouge', 'k', 'French “red lantern” badge of survival awarded cheerfully to the very last finisher of the Tour de France.']
      ]
    },
    {
      text: 'Name a sport or game invented in the United States or Canada',
      a: [
        ['Basketball', 'p'], ['Baseball', 'p'], ['American Football', 'p'], ['Ice Hockey', 'p'], ['Volleyball', 't'],
        ['Lacrosse', 't'], ['Pickleball', 's'], ['Softball', 's'], ['Skateboarding', 's'], ['Snowboarding', 's'],
        ['Ultimate Frisbee', 'r'], ['Dodgeball', 'r'], ['Racquetball', 'r'], ['Cornhole', 'd'],
        ['Five-Pin Bowling', 'k', 'Invented in Toronto in 1909 using small palm-sized balls and five rubber-belted pins.']
      ]
    }
  ]),

  makeGame('sports-9', 'sports', 9, 'Sports #9', [
    {
      text: 'Name a famous athlete who wore #23 or #24',
      a: [
        ['Michael Jordan', 'p'], ['LeBron James', 'p'], ['Kobe Bryant', 'p'], ['David Beckham', 't'], ['Draymond Green', 't'],
        ['Anthony Davis', 's'], ['Ken Griffey Jr.', 's'], ['Marshawn Lynch', 's'], ['Willie Mays', 's'], ['Miguel Cabrera', 's'],
        ['Jimmy Butler', 's'], ['Christian McCaffrey', 'r'], ['Ryne Sandberg', 'r'], ['Don Mattingly', 'r'], ['Devin Hester', 'd'],
        ['Shane Warne', 'k', 'Australian leg-spin wizard who spun baffling magic wearing shirt #23 throughout his storied ODI career.']
      ]
    },
    {
      text: 'Name an X Games or extreme sport',
      a: [
        ['Skateboarding', 'p'], ['BMX', 'p'], ['Snowboarding', 'p'], ['Motocross', 't'], ['Surfing', 't'],
        ['Skiing', 's'], ['Parkour', 's'], ['Rock Climbing', 's'], ['Skydiving', 's'], ['Wakeboarding', 's'],
        ['Base Jumping', 'r'], ['Wingsuit Flying', 'r'], ['Inline Skating', 'r'], ['Freestyle Motocross', 'r'],
        ['Street Luge', 'd'],
        ['Buzkashi', 'k', 'Wait—Central Asian horseback chaos! For an extreme board fix, try volcano sandboarding down Nicaragua’s Cerro Negro.']
      ]
    },
    {
      text: 'Name a famous coach or manager in sports history',
      a: [
        ['Bill Belichick', 'p'], ['Phil Jackson', 'p'], ['Gregg Popovich', 'p'], ['Pep Guardiola', 't'], ['Alex Ferguson', 't'],
        ['Nick Saban', 's'], ['Andy Reid', 's'], ['Steve Kerr', 's'], ['Pat Riley', 's'], ['Vince Lombardi', 's'],
        ['John Wooden', 's'], ['Jurgen Klopp', 's'], ['Erik Spoelstra', 'r'], ['Carlo Ancelotti', 'r'], ['Jose Mourinho', 'r'],
        ['Don Shula', 'r'], ['Geno Auriemma', 'd'],
        ['Herb Brooks', 'k', 'Architect of the 1980 “Miracle on Ice” US Olympic hockey upset over the seemingly invincible Soviet squad.']
      ]
    },
    {
      text: 'Name a sport that uses a racket or paddle',
      a: [
        ['Tennis', 'p'], ['Ping Pong', 'p'], ['Table Tennis', 'p'], ['Badminton', 'p'], ['Pickleball', 'p'],
        ['Squash', 't'], ['Racquetball', 't'], ['Padel', 's'], ['Kayaking', 's'], ['Canoeing', 's'],
        ['Paddleboarding', 's'], ['Rowing', 's'], ['Frontenis', 'r'], ['Speedminton', 'd'],
        ['Real Tennis', 'k', 'Tudor indoor ancestor of modern lawn tennis played in asymmetrical walled courts with skewed wooden rackets.']
      ]
    },
    {
      text: 'Name a famous women’s sports star',
      a: [
        ['Serena Williams', 'p'], ['Simone Biles', 'p'], ['Caitlin Clark', 'p'], ['Megan Rapinoe', 't'], ['Katie Ledecky', 't'],
        ['Coco Gauff', 's'], ['Alex Morgan', 's'], ['A’ja Wilson', 's'], ['Venus Williams', 's'], ['Sue Bird', 's'],
        ['Candace Parker', 's'], ['Sabrina Ionescu', 's'], ['Lindsey Vonn', 'r'], ['Mikaela Shiffrin', 'r'],
        ['Maya Moore', 'r'], ['Marta', 'r'], ['Babe Didrikson Zaharias', 'd'],
        ['Althea Gibson', 'k', 'Shattered tennis’s color barrier in 1950 before capturing Wimbledon, the US Nationals, and French Championships.']
      ]
    },
    {
      text: 'Name a horse racing Triple Crown race or famous racehorse',
      a: [
        ['Kentucky Derby', 'p'], ['Preakness Stakes', 'p'], ['Belmont Stakes', 'p'], ['Secretariat', 'p'], ['Seabiscuit', 't'],
        ['American Pharoah', 't'], ['Justify', 's'], ['Man o’ War', 's'], ['Affirmed', 's'], ['Seattle Slew', 's'],
        ['Citation', 'r'], ['War Admiral', 'r'], ['Zenyatta', 'r'], ['Black Caviar', 'd'],
        ['Count Fleet', 'k', 'Stormed the 1943 Belmont Stakes by an unbelievable 25 lengths to seal the wartime Triple Crown.']
      ]
    },
    {
      text: 'Name a famous sports rivalry (two teams or two athletes)',
      a: [
        ['Yankees vs Red Sox', 'p'], ['Lakers vs Celtics', 'p'], ['Messi vs Ronaldo', 'p'], ['Michigan vs Ohio State', 't'],
        ['Duke vs North Carolina', 't'], ['Bears vs Packers', 's'], ['Cowboys vs Eagles', 's'], ['Ali vs Frazier', 's'],
        ['Real Madrid vs Barcelona', 's'], ['Dodgers vs Giants', 's'], ['Federer vs Nadal', 's'], ['Alabama vs Auburn', 'r'],
        ['Army vs Navy', 'r'], ['India vs Pakistan', 'r'], ['Senna vs Prost', 'd'],
        ['Celtic vs Rangers', 'k', 'Glasgow’s thunderous “Old Firm” derby stretching back to 1888—one of world football’s fiercest fixtures.']
      ]
    }
  ]),

  // ===================== GEOGRAPHY #3 – #9 =====================
  makeGame('geography-3', 'geography', 3, 'Geography #3', [
    {
      text: 'Name a US state that touches the Pacific Ocean',
      a: [
        ['California', 'p'], ['Oregon', 'p'], ['Washington', 'p'], ['Hawaii', 't'], ['Alaska', 't'],
        ['CA', 's'], ['HI', 's'], ['AK', 's'],
        ['Aleutian Arc', 'k', 'Five US states touch the Pacific—California, Oregon, Washington, Hawaii, and Alaska!']
      ]
    },
    {
      text: 'Name a country in South America',
      a: [
        ['Brazil', 'p'], ['Argentina', 'p'], ['Colombia', 'p'], ['Peru', 'p'], ['Chile', 'p'],
        ['Ecuador', 't'], ['Venezuela', 't'], ['Bolivia', 's'], ['Uruguay', 's'], ['Paraguay', 's'],
        ['Guyana', 'r'], ['Suriname', 'r'],
        ['French Guiana', 'k', 'Wait—technically an overseas department of France, leaving twelve independent sovereign nations on the continent!']
      ]
    },
    {
      text: 'Name a famous desert other than the Sahara',
      a: [
        ['Gobi', 'p'], ['Mojave', 'p'], ['Antarctica', 't'], ['Kalahari', 't'], ['Atacama', 's'],
        ['Sonoran', 's'], ['Arabian Desert', 's'], ['Death Valley', 's'], ['Chihuahuan', 's'], ['Great Victoria', 'r'],
        ['Namib', 'r'], ['Patagonian', 'r'], ['Thar', 'r'], ['Karakum', 'd'], ['Taklamakan', 'd'],
        ['Dasht-e Lut', 'k', 'Salt plateau in southeastern Iran holding satellite-verified surface temperatures past 159°F.']
      ]
    },
    {
      text: 'Name a city in Japan other than Tokyo',
      a: [
        ['Kyoto', 'p'], ['Osaka', 'p'], ['Hiroshima', 'p'], ['Yokohama', 't'], ['Sapporo', 't'],
        ['Nagasaki', 's'], ['Nagoya', 's'], ['Fukuoka', 's'], ['Kobe', 's'], ['Nara', 's'], ['Sendai', 'r'],
        ['Okinawa', 'r'], ['Naha', 'r'], ['Kanazawa', 'r'], ['Kamakura', 'd'], ['Hakodate', 'd'],
        ['Takayama', 'k', 'Preserved wooden merchant town nestled deep inside the misty Japanese Alps of Gifu Prefecture.']
      ]
    },
    {
      text: 'Name a country whose name starts with P',
      a: [
        ['Portugal', 'p'], ['Poland', 'p'], ['Peru', 'p'], ['Pakistan', 'p'], ['Philippines', 't'], ['Panama', 't'],
        ['Paraguay', 's'], ['Palestine', 's'], ['Papua New Guinea', 'r'], ['Palau', 'r'],
        ['Principality of Monaco', 'k', 'Wait—just Portugal, Poland, Peru, Pakistan, Philippines, Panama, Paraguay, Papua New Guinea, Palau, and Palestine!']
      ]
    },
    {
      text: 'Name a major mountain range in North or South America',
      a: [
        ['Rockies', 'p'], ['Rocky Mountains', 'p'], ['Andes', 'p'], ['Appalachians', 'p'], ['Sierra Nevada', 't'],
        ['Cascades', 't'], ['Cascade Range', 't'], ['Blue Ridge', 's'], ['Alaska Range', 's'], ['Sierra Madre', 's'],
        ['Catskills', 'r'], ['Adirondacks', 'r'], ['Coast Mountains', 'r'], ['Brooks Range', 'd'],
        ['Cordillera Blanca', 'k', 'Peru’s glacier-draped tropical spine containing Huascarán and jagged ice pyramid Alpamayo.']
      ]
    },
    {
      text: 'Name an island country in Asia',
      a: [
        ['Japan', 'p'], ['Philippines', 'p'], ['Indonesia', 'p'], ['Sri Lanka', 't'], ['Taiwan', 't'],
        ['Singapore', 's'], ['Maldives', 's'], ['Cyprus', 'r'], ['Bahrain', 'r'], ['Brunei', 'd'], ['Timor-Leste', 'd'],
        ['East Timor', 'd'],
        ['Republic of Maldives', 'k', 'Lowest-lying nation on the planet—spanning 1,192 coral islands strung across 26 Indian Ocean atolls.']
      ]
    }
  ]),

  makeGame('geography-4', 'geography', 4, 'Geography #4', [
    {
      text: 'Name a US state that starts with the letter N',
      a: [
        ['New York', 'p'], ['New Jersey', 'p'], ['Nevada', 'p'], ['North Carolina', 'p'], ['New Mexico', 't'],
        ['Nebraska', 't'], ['New Hampshire', 's'], ['North Dakota', 's'],
        ['Silver State', 'k', 'Eight US states start with N—matching M for the biggest letter group in the Union!']
      ]
    },
    {
      text: 'Name a European capital city',
      a: [
        ['Paris', 'p'], ['London', 'p'], ['Rome', 'p'], ['Berlin', 'p'], ['Madrid', 'p'], ['Athens', 't'],
        ['Amsterdam', 't'], ['Vienna', 's'], ['Lisbon', 's'], ['Dublin', 's'], ['Prague', 's'], ['Stockholm', 's'],
        ['Oslo', 's'], ['Copenhagen', 's'], ['Warsaw', 's'], ['Brussels', 's'], ['Budapest', 'r'], ['Reykjavik', 'r'],
        ['Tallinn', 'r'], ['Ljubljana', 'd'], ['Valletta', 'd'],
        ['Vaduz', 'k', 'Tiny Alpine capital of Liechtenstein tucked right beside the Rhine with barely 5,800 residents.']
      ]
    },
    {
      text: 'Name a sea or gulf bordering the Mediterranean, Atlantic, or Indian Ocean',
      a: [
        ['Mediterranean Sea', 'p'], ['Caribbean Sea', 'p'], ['Gulf of Mexico', 'p'], ['Red Sea', 't'], ['Black Sea', 't'],
        ['Baltic Sea', 's'], ['North Sea', 's'], ['Arabian Sea', 's'], ['Persian Gulf', 's'], ['Bay of Bengal', 's'],
        ['Aegean Sea', 'r'], ['Adriatic Sea', 'r'], ['Irish Sea', 'r'], ['Gulf of Guinea', 'r'], ['Andaman Sea', 'd'],
        ['Tyrrhenian Sea', 'k', 'Framed neatly between mainland Italy’s boot, Sicily, Sardinia, and Corsica.']
      ]
    },
    {
      text: 'Name a country that borders China',
      a: [
        ['Russia', 'p'], ['India', 'p'], ['North Korea', 'p'], ['Vietnam', 't'], ['Mongolia', 't'],
        ['Pakistan', 's'], ['Nepal', 's'], ['Myanmar', 's'], ['Kazakhstan', 's'], ['Laos', 's'], ['Afghanistan', 'r'],
        ['Bhutan', 'r'], ['Kyrgyzstan', 'r'], ['Tajikistan', 'd'],
        ['Wakhan Corridor', 'k', 'Fourteen countries touch China— tying Russia for the most land neighbors of any nation on Earth!']
      ]
    },
    {
      text: 'Name a city in Australia',
      a: [
        ['Sydney', 'p'], ['Melbourne', 'p'], ['Brisbane', 'p'], ['Perth', 't'], ['Canberra', 't'],
        ['Adelaide', 's'], ['Gold Coast', 's'], ['Hobart', 'r'], ['Darwin', 'r'], ['Cairns', 'r'],
        ['Newcastle', 'd'], ['Wollongong', 'd'],
        ['Alice Springs', 'k', 'Remote Red Centre oasis sitting right near the geographic heart of the Australian outback.']
      ]
    },
    {
      text: 'Name a waterfall famous around the world',
      a: [
        ['Niagara Falls', 'p'], ['Victoria Falls', 'p'], ['Angel Falls', 'p'], ['Iguazu Falls', 't'], ['Yosemite Falls', 't'],
        ['Multnomah Falls', 's'], ['Havasu Falls', 's'], ['Gullfoss', 's'], ['Skogafoss', 'r'], ['Kaieteur Falls', 'r'],
        ['Rhine Falls', 'r'], ['Dettifoss', 'd'], ['Tugela Falls', 'd'],
        ['Mosi-oa-Tunya', 'k', 'Local Kololo name for Victoria Falls meaning “The Smoke That Thunders” across the Zambezi gorge.']
      ]
    },
    {
      text: 'Name a country whose flag is ONLY red and white (two colors total)',
      a: [
        ['Japan', 'p'], ['Canada', 'p'], ['Switzerland', 'p'], ['Poland', 't'], ['Austria', 't'],
        ['Denmark', 's'], ['Turkey', 's'], ['Indonesia', 's'], ['Monaco', 's'], ['Singapore', 's'],
        ['Tunisia', 'r'], ['Latvia', 'r'], ['Peru', 'r'], ['Bahrain', 'd'], ['Qatar', 'd'],
        ['Tonga', 'k', 'Crisp crimson banner centered with a white canton bearing a bold red cross over the South Pacific.']
      ]
    }
  ]),

  makeGame('geography-5', 'geography', 5, 'Geography #5', [
    {
      text: 'Name a US state that touches ONLY ONE other US state',
      a: [
        ['Maine', 'p'],
        ['State of Maine', 't'],
        ['New Hampshire Border', 's'],
        ['Pine Tree State', 'k', 'Maine is the lone US state touching just one neighbor (New Hampshire)—while Alaska and Hawaii touch zero!']
      ]
    },
    {
      text: 'Name a country in Southeast Asia',
      a: [
        ['Thailand', 'p'], ['Vietnam', 'p'], ['Indonesia', 'p'], ['Philippines', 'p'], ['Singapore', 't'],
        ['Malaysia', 't'], ['Cambodia', 's'], ['Myanmar', 's'], ['Laos', 's'], ['Brunei', 'r'], ['Timor-Leste', 'd'],
        ['East Timor', 'd'],
        ['Negara Brunei Darussalam', 'k', 'Oil-rich sultanate tucked neatly on the north coast of Borneo in two split enclaves.']
      ]
    },
    {
      text: 'Name a famous canyon, gorge, or cliff',
      a: [
        ['Grand Canyon', 'p'], ['White Cliffs of Dover', 'p'], ['Cliffs of Moher', 't'], ['Antelope Canyon', 't'],
        ['Bryce Canyon', 's'], ['Zion Canyon', 's'], ['Copper Canyon', 'r'], ['Fish River Canyon', 'r'], ['Verdon Gorge', 'r'],
        ['Tiger Leaping Gorge', 'd'], ['Kings Canyon', 'd'],
        ['Taroko Gorge', 'k', 'Towering marble-walled river canyon slicing dramatically down toward Taiwan’s east Pacific coast.']
      ]
    },
    {
      text: 'Name a city in Italy besides Rome, Milan, or Venice',
      a: [
        ['Florence', 'p'], ['Naples', 'p'], ['Pisa', 'p'], ['Turin', 't'], ['Bologna', 't'],
        ['Verona', 's'], ['Palermo', 's'], ['Genoa', 's'], ['Siena', 's'], ['Amalfi', 's'], ['Sorrento', 'r'],
        ['Bari', 'r'], ['Catania', 'r'], ['Padua', 'r'], ['Modena', 'd'], ['Trieste', 'd'],
        ['Alberobello', 'k', 'Hillside Puglian town famed for hundreds of whitewashed beehive-roofed stone trulli houses.']
      ]
    },
    {
      text: 'Name a country in the Middle East',
      a: [
        ['Saudi Arabia', 'p'], ['Israel', 'p'], ['Egypt', 'p'], ['Iraq', 'p'], ['Iran', 'p'], ['Turkey', 't'],
        ['UAE', 't'], ['United Arab Emirates', 't'], ['Jordan', 's'], ['Lebanon', 's'], ['Syria', 's'], ['Qatar', 's'],
        ['Kuwait', 's'], ['Oman', 'r'], ['Yemen', 'r'], ['Bahrain', 'r'], ['Cyprus', 'd'],
        ['Musandam', 'k', 'Wait—Oman’s rugged fjord-like Musandam exclave guards the narrow Strait of Hormuz at the Persian Gulf’s mouth!']
      ]
    },
    {
      text: 'Name a US state capital that is NOT a major household-name metropolis (like Austin or Boston)',
      a: [
        ['Albany', 'p'], ['Sacramento', 'p'], ['Tallahassee', 'p'], ['Springfield', 't'], ['Harrisburg', 't'],
        ['Annapolis', 's'], ['Juneau', 's'], ['Olympia', 's'], ['Lansing', 's'], ['Helena', 's'], ['Carson City', 's'],
        ['Bismarck', 'r'], ['Pierre', 'r'], ['Montpelier', 'r'], ['Frankfort', 'r'], ['Dover', 'r'], ['Augusta', 'd'],
        ['Montpelier, VT', 'k', 'With roughly 8,000 residents, Montpelier is the smallest state capital in the entire United States—and the only one without a McDonald’s.']
      ]
    },
    {
      text: 'Name a famous peninsula in the world',
      a: [
        ['Florida', 'p'], ['Iberian Peninsula', 'p'], ['Arabian Peninsula', 'p'], ['Korean Peninsula', 't'], ['Baja California', 't'],
        ['Italian Peninsula', 's'], ['Scandinavian Peninsula', 's'], ['Yucatan Peninsula', 's'], ['Balkan Peninsula', 's'],
        ['Sinai Peninsula', 's'], ['Alaska Peninsula', 'r'], ['Malay Peninsula', 'r'], ['Kamchatka Peninsula', 'r'],
        ['Cape York', 'd'],
        ['Kola Peninsula', 'k', 'Subarctic Russian headland jutting between the White and Barents Seas—home to the deepest hole ever drilled by humans.']
      ]
    }
  ]),

  makeGame('geography-6', 'geography', 6, 'Geography #6', [
    {
      text: 'Name a country located in Scandinavia or the Nordic region',
      a: [
        ['Sweden', 'p'], ['Norway', 'p'], ['Denmark', 'p'], ['Finland', 't'], ['Iceland', 't'],
        ['Greenland', 's'], ['Faroe Islands', 'r'], ['Aland Islands', 'd'],
        ['Svalbard', 'k', 'Norway’s icy high-Arctic archipelago hosting the Global Seed Vault deep inside permafrost rock.']
      ]
    },
    {
      text: 'Name a major city in Texas',
      a: [
        ['Houston', 'p'], ['Dallas', 'p'], ['Austin', 'p'], ['San Antonio', 'p'], ['Fort Worth', 't'],
        ['El Paso', 't'], ['Arlington', 's'], ['Corpus Christi', 's'], ['Plano', 's'], ['Lubbock', 's'],
        ['Galveston', 'r'], ['Amarillo', 'r'], ['Waco', 'r'], ['Laredo', 'r'], ['McAllen', 'd'],
        ['Marfa', 'k', 'Remote West Texas desert art outpost known for glowing mystery horizon lights and minimalist Prada store sculpture.']
      ]
    },
    {
      text: 'Name a strait or channel between two countries',
      a: [
        ['English Channel', 'p'], ['Bering Strait', 'p'], ['Strait of Gibraltar', 't'], ['Strait of Hormuz', 's'],
        ['Strait of Malacca', 's'], ['Korea Strait', 'r'], ['Denmark Strait', 'r'], ['Strait of Dover', 's'],
        ['Palk Strait', 'd'], ['Davis Strait', 'd'],
        ['Strait of Juan de Fuca', 'k', 'Misty Pacific waterway separating Washington’s Olympic Peninsula from Canada’s Vancouver Island.']
      ]
    },
    {
      text: 'Name a country whose flag includes a cross',
      a: [
        ['United Kingdom', 'p'], ['UK', 'p'], ['Switzerland', 'p'], ['Sweden', 'p'], ['Norway', 't'], ['Denmark', 't'],
        ['Finland', 's'], ['Iceland', 's'], ['Greece', 's'], ['Georgia', 's'], ['Australia', 's'], ['New Zealand', 's'],
        ['Malta', 'r'], ['Dominican Republic', 'r'], ['Jamaica', 'r'], ['Slovakia', 'r'], ['Tonga', 'd'],
        ['Vatican City', 'k', 'Wait—cross-topped papal tiara and crossed keys sit right inside the Vatican’s yellow-and-white square banner!']
      ]
    },
    {
      text: 'Name a major city in California besides Los Angeles or San Francisco',
      a: [
        ['San Diego', 'p'], ['San Jose', 'p'], ['Sacramento', 'p'], ['Fresno', 't'], ['Oakland', 't'],
        ['Santa Barbara', 's'], ['Long Beach', 's'], ['Anaheim', 's'], ['Bakersfield', 's'], ['Palm Springs', 's'],
        ['Monterey', 'r'], ['Santa Cruz', 'r'], ['Pasadena', 'r'], ['Berkeley', 'r'], ['Irvine', 'd'],
        ['Solvang', 'k', 'Half-timbered Danish-style village complete with windmills and butter cookies tucked into Santa Ynez wine country.']
      ]
    },
    {
      text: 'Name an African country located on the coast of the Mediterranean or Red Sea',
      a: [
        ['Egypt', 'p'], ['Morocco', 'p'], ['Tunisia', 't'], ['Algeria', 't'], ['Libya', 's'],
        ['Sudan', 'r'], ['Eritrea', 'r'], ['Djibouti', 'd'],
        ['State of Eritrea', 'k', 'Stretches over 1,000 km along the warm Red Sea coast including the coral-rich Dahlak Archipelago.']
      ]
    },
    {
      text: 'Name a famous landmark in Australia or New Zealand',
      a: [
        ['Sydney Opera House', 'p'], ['Great Barrier Reef', 'p'], ['Uluru', 'p'], ['Ayers Rock', 'p'], ['Sydney Harbour Bridge', 't'],
        ['Hobbiton', 't'], ['Milford Sound', 's'], ['Twelve Apostles', 's'], ['Bondi Beach', 's'], ['Sky Tower', 'r'],
        ['Waitomo Caves', 'r'], ['Mount Cook', 'r'], ['Purnululu', 'd'],
        ['Moeraki Boulders', 'k', 'Eerily spherical stone cannonballs scattered naturally along New Zealand’s Koekohe Beach sand.']
      ]
    }
  ]),

  makeGame('geography-7', 'geography', 7, 'Geography #7', [
    {
      text: 'Name a US state shaped at least partly like a rectangle or square',
      a: [
        ['Colorado', 'p'], ['Wyoming', 'p'], ['Kansas', 't'], ['Utah', 't'], ['New Mexico', 's'],
        ['North Dakota', 's'], ['South Dakota', 's'], ['Montana', 's'], ['Oregon', 'r'], ['Iowa', 'r'],
        ['Four Corners', 'k', 'Colorado and Wyoming come closest of all fifty—though slight surveying errors gave Colorado 697 tiny sides instead of four!']
      ]
    },
    {
      text: 'Name a country in Europe that uses a currency OTHER than the Euro',
      a: [
        ['United Kingdom', 'p'], ['UK', 'p'], ['Switzerland', 'p'], ['Sweden', 't'], ['Norway', 't'],
        ['Denmark', 's'], ['Poland', 's'], ['Hungary', 's'], ['Czechia', 's'], ['Czech Republic', 's'], ['Romania', 's'],
        ['Iceland', 'r'], ['Russia', 'r'], ['Ukraine', 'r'], ['Serbia', 'r'], ['Albania', 'd'],
        ['North Macedonia', 'k', 'Uses the Macedonian denar—named straight back after the silver Roman denarius!']
      ]
    },
    {
      text: 'Name a famous bay or harbor in the world',
      a: [
        ['San Francisco Bay', 'p'], ['Hudson Bay', 'p'], ['Sydney Harbour', 't'], ['Chesapeake Bay', 't'],
        ['Bay of Bengal', 's'], ['Pearl Harbor', 's'], ['Tampa Bay', 's'], ['Tokyo Bay', 's'], ['Guantanamo Bay', 's'],
        ['Ha Long Bay', 'r'], ['Bay of Fundy', 'r'], ['Monterey Bay', 'r'], ['Biscayne Bay', 'd'],
        ['Hanauma Bay', 'k', 'Flooded volcanic tuff ring on Oahu teeming with neon parrotfish and green sea turtles.']
      ]
    },
    {
      text: 'Name a city in Brazil',
      a: [
        ['Rio de Janeiro', 'p'], ['Sao Paulo', 'p'], ['Brasilia', 't'], ['Salvador', 's'], ['Manaus', 's'],
        ['Fortaleza', 's'], ['Belo Horizonte', 'r'], ['Recife', 'r'], ['Curitiba', 'r'], ['Porto Alegre', 'd'],
        ['Florianopolis', 'd'],
        ['Ouro Preto', 'k', 'Baroque colonial gold-rush hill town paved in winding cobblestones up in Minas Gerais.']
      ]
    },
    {
      text: 'Name a country that starts with the letter S',
      a: [
        ['Spain', 'p'], ['Sweden', 'p'], ['Switzerland', 'p'], ['South Africa', 'p'], ['South Korea', 'p'], ['Saudi Arabia', 't'],
        ['Singapore', 't'], ['Scotland', 's'], ['Sri Lanka', 's'], ['Syria', 's'], ['Serbia', 's'], ['Slovakia', 's'],
        ['Slovenia', 's'], ['Somalia', 's'], ['Sudan', 's'], ['Senegal', 'r'], ['Suriname', 'r'], ['Seychelles', 'd'],
        ['San Marino', 'k', 'Perched high atop Mount Titano—claiming to be the oldest surviving sovereign republic on Earth, founded in 301 CE.']
      ]
    },
    {
      text: 'Name an ocean trench, ridge, or coral reef system',
      a: [
        ['Mariana Trench', 'p'], ['Great Barrier Reef', 'p'], ['Challenger Deep', 't'], ['Mid-Atlantic Ridge', 't'],
        ['Belize Barrier Reef', 's'], ['Puerto Rico Trench', 'r'], ['Tonga Trench', 'r'], ['Java Trench', 'r'],
        ['Red Sea Coral Reef', 'd'], ['Ring of Fire', 's'],
        ['Apo Reef', 'k', 'Second-largest contiguous coral reef system on the planet, glowing turquoise off Mindoro in the Philippines.']
      ]
    },
    {
      text: 'Name a famous desert town, oasis, or ancient city in Egypt or Jordan',
      a: [
        ['Cairo', 'p'], ['Petra', 'p'], ['Giza', 'p'], ['Alexandria', 'p'], ['Luxor', 't'], ['Amman', 't'],
        ['Aswan', 's'], ['Sharm el-Sheikh', 's'], ['Thebes', 's'], ['Memphis', 's'], ['Aqaba', 'r'], ['Siwa Oasis', 'r'],
        ['Jerash', 'r'], ['Abu Simbel', 'd'],
        ['Wadi Rum', 'k', 'Mars-red sandstone valley in southern Jordan where both Lawrence of Arabia and Dune filmed amidst sheer cliffs.']
      ]
    }
  ]),

  makeGame('geography-8', 'geography', 8, 'Geography #8', [
    {
      text: 'Name a US state that touches Canada',
      a: [
        ['New York', 'p'], ['Michigan', 'p'], ['Washington', 'p'], ['Montana', 'p'], ['Maine', 't'],
        ['Minnesota', 't'], ['North Dakota', 's'], ['Alaska', 's'], ['Vermont', 's'], ['New Hampshire', 's'],
        ['Idaho', 's'], ['Ohio', 'r'], ['Pennsylvania', 'r'],
        ['Lake Erie Border', 'k', 'Thirteen US states share a land or Great Lakes water boundary with Canada—including Ohio and Pennsylvania!']
      ]
    },
    {
      text: 'Name a country located in Central America',
      a: [
        ['Costa Rica', 'p'], ['Panama', 'p'], ['Guatemala', 'p'], ['Honduras', 't'], ['El Salvador', 't'],
        ['Nicaragua', 's'], ['Belize', 's'],
        ['Isla del Coco', 'k', 'Only seven nations make up mainland Central America—and Costa Rica’s Cocos Island inspired Jurassic Park’s fictional Isla Nublar!']
      ]
    },
    {
      text: 'Name a famous glacier, fjord, or Arctic region',
      a: [
        ['Greenland', 'p'], ['Antarctica', 'p'], ['Alaska', 'p'], ['Siberia', 't'], ['Lapland', 't'],
        ['Patagonia', 's'], ['Milford Sound', 's'], ['Geirangerfjord', 's'], ['Mendenhall Glacier', 's'],
        ['Perito Moreno', 'r'], ['Vatnajokull', 'r'], ['Svalbard', 'r'], ['Baffin Island', 'd'],
        ['Ilulissat Icefjord', 'k', 'UNESCO Greenland fjord calving skyscraper-sized icebergs faster than almost any other glacier on Earth.']
      ]
    },
    {
      text: 'Name a city in Germany besides Berlin',
      a: [
        ['Munich', 'p'], ['Hamburg', 'p'], ['Frankfurt', 'p'], ['Cologne', 't'], ['Stuttgart', 't'],
        ['Dusseldorf', 's'], ['Dresden', 's'], ['Leipzig', 's'], ['Nuremberg', 's'], ['Dortmund', 's'],
        ['Bremen', 'r'], ['Bonn', 'r'], ['Heidelberg', 'r'], ['Hanover', 'r'], ['Aachen', 'd'],
        ['Rothenburg ob der Tauber', 'k', 'Preserved medieval walled fairytale town in Bavaria straight out of Pinocchio.']
      ]
    },
    {
      text: 'Name a national park in the United States east of the Mississippi',
      a: [
        ['Great Smoky Mountains', 'p'], ['Acadia', 'p'], ['Everglades', 'p'], ['Shenandoah', 't'], ['Mammoth Cave', 't'],
        ['New River Gorge', 's'], ['Indiana Dunes', 's'], ['Cuyahoga Valley', 's'], ['Congaree', 'r'], ['Biscayne', 'r'],
        ['Isle Royale', 'd'], ['Dry Tortugas', 'd'],
        ['Virgin Islands National Park', 'k', 'Covers 60% of St. John in the Caribbean—complete with underwater snorkeling trail signs!']
      ]
    },
    {
      text: 'Name a country whose flag features a moon (crescent) or sun',
      a: [
        ['Japan', 'p'], ['Turkey', 'p'], ['Argentina', 'p'], ['Pakistan', 't'], ['Algeria', 't'],
        ['Malaysia', 's'], ['Uruguay', 's'], ['Philippines', 's'], ['Tunisia', 's'], ['Bangladesh', 's'],
        ['Taiwan', 's'], ['Singapore', 's'], ['Nepal', 'r'], ['Maldives', 'r'], ['Kazakhstan', 'r'], ['North Macedonia', 'd'],
        ['Palau', 'k', 'A radiant golden full moon glowing slightly off-center against an ocean-blue Pacific sky!']
      ]
    },
    {
      text: 'Name a major city in South Korea or Taiwan',
      a: [
        ['Seoul', 'p'], ['Busan', 'p'], ['Taipei', 'p'], ['Incheon', 't'], ['Kaohsiung', 't'],
        ['Daegu', 's'], ['Taichung', 's'], ['Tainan', 's'], ['Jeju', 's'], ['Daejeon', 'r'], ['Gwangju', 'r'],
        ['Ulsan', 'r'], ['Suwon', 'd'], ['Hualien', 'd'],
        ['Gyeongju', 'k', 'Ancient thousand-year capital of Korea’s Silla Kingdom dotted with grassy royal burial mounds.']
      ]
    }
  ]),

  makeGame('geography-9', 'geography', 9, 'Geography #9', [
    {
      text: 'Name a country whose English name ends in "-land"',
      a: [
        ['Ireland', 'p'], ['Iceland', 'p'], ['Finland', 'p'], ['Switzerland', 'p'], ['Poland', 'p'],
        ['Thailand', 't'], ['New Zealand', 't'], ['Netherlands', 's'], ['Scotland', 's'], ['England', 's'],
        ['Greenland', 's'],
        ['Somaliland', 'k', 'Wait—Iceland, Ireland, Finland, Poland, Switzerland, Thailand, and New Zealand are the seven sovereign “-land” UN nations!']
      ]
    },
    {
      text: 'Name a famous landmark in China or India',
      a: [
        ['Great Wall of China', 'p'], ['Taj Mahal', 'p'], ['Forbidden City', 'p'], ['Terracotta Army', 't'], ['Red Fort', 't'],
        ['Golden Temple', 's'], ['Hawa Mahal', 's'], ['Qutub Minar', 's'], ['Temple of Heaven', 's'], ['India Gate', 's'],
        ['Summer Palace', 'r'], ['Leshan Giant Buddha', 'r'], ['Ajanta Caves', 'd'], ['Ellora Caves', 'd'],
        ['Stepwell of Chand Baori', 'k', 'Hypnotic 13-story geometric crisscross of 3,500 narrow stone staircases plunging toward cool desert groundwater in Rajasthan.']
      ]
    },
    {
      text: 'Name a US state that touches one of the Great Lakes OR the Gulf of Mexico',
      a: [
        ['Florida', 'p'], ['Texas', 'p'], ['Michigan', 'p'], ['New York', 'p'], ['Louisiana', 't'], ['Ohio', 't'],
        ['Illinois', 's'], ['Wisconsin', 's'], ['Minnesota', 's'], ['Alabama', 's'], ['Mississippi', 's'],
        ['Pennsylvania', 'r'], ['Indiana', 'r'],
        ['Coastline Club', 'k', 'Thirteen states split neatly: five along the Gulf and eight hugging the freshwater Great Lakes!']
      ]
    },
    {
      text: 'Name a city in Mexico',
      a: [
        ['Mexico City', 'p'], ['Cancun', 'p'], ['Tijuana', 'p'], ['Guadalajara', 't'], ['Monterrey', 't'],
        ['Cabo San Lucas', 's'], ['Puerto Vallarta', 's'], ['Oaxaca', 's'], ['Merida', 's'], ['Puebla', 's'],
        ['Acapulco', 's'], ['Playa del Carmen', 'r'], ['Mazatlan', 'r'], ['San Miguel de Allende', 'r'], ['Juarez', 'r'],
        ['Guanajuato', 'd'],
        ['Taxco', 'k', 'Hillside colonial silver-mining town of gleaming white walls and twisting cobblestone alleys southwest of Mexico City.']
      ]
    },
    {
      text: 'Name a mountain peak in the Alps, Rockies, or Andes',
      a: [
        ['Matterhorn', 'p'], ['Mont Blanc', 'p'], ['Pikes Peak', 'p'], ['Aconcagua', 't'], ['Mount Elbert', 't'],
        ['Longs Peak', 's'], ['Eiger', 's'], ['Jungfrau', 's'], ['Mount Robson', 's'], ['Cotopaxi', 's'],
        ['Chimborazo', 'r'], ['Mount Maroon', 'r'], ['Ojos del Salado', 'r'], ['Fitz Roy', 'r'], ['Huascaran', 'd'],
        ['Monte Rosa', 'k', 'Second-highest massif in the Alps—stretching its icy Dufourspitze ridge across the Italian-Swiss border.']
      ]
    },
    {
      text: 'Name an island in the Caribbean',
      a: [
        ['Jamaica', 'p'], ['Cuba', 'p'], ['Puerto Rico', 'p'], ['Bahamas', 'p'], ['Aruba', 't'],
        ['Barbados', 't'], ['Hispaniola', 's'], ['Saint Lucia', 's'], ['Grand Cayman', 's'], ['St. Thomas', 's'],
        ['Curacao', 'r'], ['Grenada', 'r'], ['Martinique', 'r'], ['Guadeloupe', 'r'], ['Bonaire', 'd'],
        ['Saba', 'k', 'Volcanic Dutch Caribbean peak rising sheer out of the sea—famous for a steep hand-built road and tiny cliffside runway.']
      ]
    },
    {
      text: 'Name a country in Europe that is smaller in area than Rhode Island (about 4,000 sq km)',
      a: [
        ['Vatican City', 'p'], ['Monaco', 'p'], ['San Marino', 't'], ['Liechtenstein', 't'], ['Andorra', 's'],
        ['Malta', 's'], ['Luxembourg', 's'],
        ['Microstate Seven', 'k', 'Andorra, Liechtenstein, Luxembourg, Malta, Monaco, San Marino, and Vatican City—all seven fit comfortably inside tiny Rhode Island!']
      ]
    }
  ])
];
