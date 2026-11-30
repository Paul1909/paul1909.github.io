// Song pools for the three levels. Titles must match Apple Music's titles
// (case, accents, punctuation and suffixes like "(Remastered)" are ignored when matching).
// Each game picks 10 songs from the chosen level; wrong answers come from the same level
// (on Hard, from Hard + Medium). Titles Apple doesn't have are simply skipped.
// Keep at least 14 songs per level.
const LEVELS = {
  easy: {
    name: 'Facile',
    answer: 'Le canto in macchina',
    blurb: 'I grandi successi che conoscono tutti',
    songs: [
      "Emozioni", "Il mio canto libero", "La canzone del sole", "Acqua azzurra, acqua chiara",
      "I giardini di marzo", "Pensieri e parole", "Mi ritorni in mente", "Fiori rosa fiori di pesco",
      "Un'avventura", "29 settembre", "Ancora tu", "Una donna per amico",
      "Sì, viaggiare", "Io vorrei... non vorrei... ma se vuoi", "E penso a te", "Il tempo di morire",
      "Non è Francesca", "La collina dei ciliegi", "Con il nastro rosa", "Nessun dolore",
      "Prendila così", "Amarsi un po'", "Una giornata uggiosa", "Perché no",
      "Innocenti evasioni", "Dieci ragazze", "Il nostro caro angelo", "Anna",
    ],
  },
  medium: {
    name: 'Medio',
    answer: 'Ho tutti i vinili',
    blurb: 'Singoli meno noti e brani degli album',
    songs: [
      "Era", "Dolce di giorno", "7 e 40", "Io vivrò (senza te)",
      "Il vento", "Balla Linda", "Per una lira", "Prigioniero del mondo",
      "Uno in più", "Anche per te", "Dio mio no", "Le tre verità",
      "Comunque bella", "Il leone e la gallina", "Vento nel vento", "Confusione",
      "Luci-ah", "La luce dell'est", "Io e te da soli", "Gente per bene e gente per male",
      "L'aquila", "Ma è un canto brasileiro", "Le allettanti promesse", "Questo inferno rosa",
      "Questione di cellule", "Neanche un minuto di \"non amore\"", "Ami ancora Elisa", "Respirando",
      "Il veliero", "Donna selvaggia donna", "Aver paura d'innamorarsi troppo", "Questo amore",
      "Perché non sei una mela", "Gelosa cara", "Arrivederci a questa sera", "E già",
      "Scrivi il tuo nome", "Anima latina", "Due mondi", "Abbracciala abbracciali abbracciati",
    ],
  },
  hard: {
    name: 'Difficile',
    answer: 'Conosco anche i dischi bianchi',
    blurb: 'Chicche, lati B e gli album con Panella',
    songs: [
      "Il monolocale", "Orgoglio e dignità", "Amore mio di provincia", "Maledetto gatto",
      "Al cinema", "Nessuno nessuno", "Soli", "L'interprete di un sogno",
      "Sognando e risognando", "Umanamente uomo: il sogno", "Il fuoco", "Io gli ho detto no",
      "La canzone della terra", "Il salame", "La nuova America", "Macchina del tempo",
      "Gli uomini celesti", "Io ti venderei", "No", "Dove arriva quel cespuglio",
      "Mistero", "Straniero", "Rilassati ed ascolta", "Non sei più solo",
      "Windsurf windsurf", "Una vita viva", "Hai paura di me?",
      "Le cose che pensano", "Fatti un pianto", "Il doppio del gioco", "Equivoci amici",
      "Madre pennuta", "Che vita ha fatto", "Don Giovanni",
      "L'apparenza", "Per nome", "A portata di mano", "Allontanando", "Specchi opposti",
      "La sposa occidentale", "Tu non ti pungi più", "Mi riposo", "Campati in aria",
      "Potrebbe essere sera", "Timida molto audace",
      "Cosa succederà alla ragazza", "I sognatori", "La metro eccetera", "Ecco i negozi",
      "Hegel", "La bellezza riunita", "Tubinga", "Estetica", "Almeno l'inizio", "La voce del viso",
    ],
  },
};
