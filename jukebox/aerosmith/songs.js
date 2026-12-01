// Song pools for the three levels. Titles must match Apple Music's titles
// (suffixes like "(Remastered)" or "- Single Version", and anything in brackets, are ignored when matching).
// Each game picks 10 songs from the chosen level; wrong answers come from the same level
// (on Hard, from Hard + Medium). Titles Apple doesn't have are skipped. Keep at least 14 songs per level.
const LEVELS = {
  easy: {
    name: 'Easy',
    answer: 'I know the big hits',
    blurb: 'The radio classics everyone knows',
    songs: [
      "Dream On", "Walk This Way", "Sweet Emotion", "I Don't Want to Miss a Thing",
      "Crazy", "Cryin'", "Amazing", "Livin' on the Edge",
      "Janie's Got a Gun", "Love in an Elevator", "Rag Doll", "Dude (Looks Like a Lady)",
      "Angel", "Jaded", "Back in the Saddle", "Pink",
      "What It Takes", "Falling in Love (Is Hard on the Knees)", "Last Child", "Same Old Song and Dance",
      "Toys in the Attic", "Mama Kin",
    ],
  },
  medium: {
    name: 'Medium',
    answer: "I've got the vinyl",
    blurb: 'Singles and album favourites',
    songs: [
      "Draw the Line", "Eat the Rich", "The Other Side", "Shut Up and Dance",
      "Chip Away the Stone", "Train Kept A Rollin'", "Big Ten Inch Record", "Come Together",
      "Fly Away from Here", "Hole in My Soul", "Taste of India", "Nine Lives",
      "Sunshine", "Girls of Summer", "Lightning Strikes", "Let the Music Do the Talking",
      "Monkey on My Back", "Kings and Queens", "Sick as a Dog", "Nobody's Fault",
      "Seasons of Wither", "Kiss Your Past Good-Bye", "Get a Grip", "Fever",
      "Just Push Play", "Legendary Child", "Blind Man",
    ],
  },
  hard: {
    name: 'Hard',
    answer: "I'm the number one fan",
    blurb: 'Deep cuts from the 70s to today',
    songs: [
      "Adam's Apple", "Uncle Salty", "No More No More", "Round and Round",
      "Lord of the Thighs", "Spaced", "Woman of the World", "Write Me a Letter",
      "One Way Street", "Movin' Out", "Make It", "Somebody",
      "Lick and a Promise", "Get the Lead Out", "Rats in the Cellar", "Combination",
      "Bright Light Fright", "Critical Mass", "Get It Up", "Sight for Sore Eyes",
      "Three Mile Smile", "Reefer Head Woman", "Bone to Bone (Coney Island White Fish Boy)", "Jailbait",
      "Rock in a Hard Place (Cheshire Cat)", "Gypsy Boots", "My Fist Your Face", "Heart's Done Time",
      "Magic Touch", "Simoriah", "The Hop", "Hangman Jury",
      "F.I.N.E.", "Young Lust", "Voodoo Medicine Man", "Flesh",
      "Line Up", "Ain't That a Bitch", "Full Circle", "Beyond Beautiful",
      "Luv XXX", "What Could Have Been Love", "Pandora's Box", "S.O.S. (Too Bad)",
    ],
  },
};
