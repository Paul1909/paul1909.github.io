// Song pools for the three levels. Titles must match Apple Music's titles
// (suffixes like "(Remastered)" or "- 2007 Stereo Mix", a leading "The", and anything in brackets are ignored when matching).
// Each game picks 10 songs from the chosen level; wrong answers come from the same level
// (on Hard, from Hard + Medium). Titles Apple doesn't have are skipped. Keep at least 14 songs per level.
const LEVELS = {
  easy: {
    name: 'Easy',
    answer: 'I know the big hits',
    songs: [
      "Invisible Touch", "Land of Confusion", "That's All", "I Can't Dance",
      "Mama", "Follow You Follow Me", "Turn It On Again", "In Too Deep",
      "Tonight, Tonight, Tonight", "Throwing It All Away", "No Son of Mine", "Jesus He Knows Me",
      "Hold on My Heart", "Misunderstanding", "Abacab", "Home by the Sea",
      "No Reply at All", "Tell Me Why", "Never a Time", "I Know What I Like (In Your Wardrobe)",
    ],
  },
  medium: {
    name: 'Medium',
    answer: 'I own a few albums',
    songs: [
      "The Carpet Crawlers", "The Lamb Lies Down on Broadway", "Firth of Fifth", "Supper's Ready",
      "The Musical Box", "Watcher of the Skies", "Dancing with the Moonlit Knight", "The Cinema Show",
      "The Knife", "Counting Out Time", "Dance on a Volcano", "Squonk",
      "Ripples", "A Trick of the Tail", "Robbery, Assault and Battery", "Los Endos",
      "Afterglow", "Your Own Special Way", "Blood on the Rooftops", "Many Too Many",
      "Behind the Lines", "Duchess", "Man on the Corner", "Keep It Dark",
      "Paperlate", "Taking It All Too Hard", "Domino", "Anything She Does",
      "The Brazilian", "Driving the Last Spike", "Dreaming While You Sleep", "Fading Lights",
      "Congo", "Calling All Stations", "Shipwrecked",
    ],
  },
  hard: {
    name: 'Hard',
    answer: 'I was there with Gabriel',
    songs: [
      "The Silent Sun", "Looking for Someone", "White Mountain", "Visions of Angels",
      "Stagnation", "Dusk", "For Absent Friends", "The Return of the Giant Hogweed",
      "Seven Stones", "Harold the Barrel", "Harlequin", "The Fountain of Salmacis",
      "Time Table", "Get 'Em Out by Friday", "Can-Utility and the Coastliners", "Horizons",
      "More Fool Me", "The Battle of Epping Forest", "After the Ordeal", "Aisle of Plenty",
      "Fly on a Windshield", "Broadway Melody of 1974", "Cuckoo Cocoon", "In the Cage",
      "The Grand Parade of Lifeless Packaging", "Back in N.Y.C.", "Hairless Heart", "The Chamber of 32 Doors",
      "Lilywhite Lilith", "Anyway", "The Lamia", "The Colony of Slippermen",
      "The Light Dies Down on Broadway", "Riding the Scree", "In the Rapids",
      "Entangled", "Mad Man Moon", "Eleventh Earl of Mar", "One for the Vine",
      "Wot Gorilla?", "All in a Mouse's Night", "Unquiet Slumbers for the Sleepers", "In That Quiet Earth",
      "Down and Out", "Undertow", "Ballad of Big", "Snowbound",
      "Burning Rope", "Deep in the Motherlode", "Scenes from a Night's Dream", "Say It's Alright Joe",
      "The Lady Lies", "Man of Our Times", "Heathaze", "Guide Vocal",
      "Alone Tonight", "Cul-de-sac", "Please Don't Ask", "Duke's Travels",
      "Duke's End", "Me and Sarah Jane", "Dodo", "Who Dunnit?",
      "Like It or Not", "Another Record", "Silver Rainbow", "Just a Job to Do",
      "It's Gonna Get Better", "Second Home by the Sea", "Living Forever", "Way of the World",
      "Since I Lost You", "Alien Afternoon", "Not About Us", "The Dividing Line",
      "Uncertain Weather", "Inside and Out", "Twilight Alehouse",
    ],
  },
};
