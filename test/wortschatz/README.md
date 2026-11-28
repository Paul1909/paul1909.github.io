# Wortschatz

Learn the 1000 most common German words: nouns with their article and plural, verbs and adjectives, each with an example sentence and the phone's German voice. Text only, no pictures.

- **Start page**: the word of the day, a search (German or English), a shuffle button and the full word list (filter by top 100/200/500/1000 and word type; a green/red dot shows how you did on each word last time).
- **Quiz**: pick the level (top 100 / 200 / 500 / 1000), word types (nouns, verbs, adjectives), and answer by picking from 4 or typing it (der/die/das and ä ö ü ß keys; nouns can also ask for the plural). "My weak words" puts the words you missed or never saw first.
- After every answer a card shows the word with its article (der blue, die pink, das orange), plural, English and an example sentence (word highlighted, English translation below, its own speaker button), and says the word aloud.
- Share result: a picture of the round's words (green known, red to learn) plus the link.

## What it uses from the internet
- Nothing for the quiz itself: it works offline once opened.
- Pronunciation uses the phone's own text-to-speech (Web Speech API, German voice). Some Android phones download the German voice or speak through Google online; install the German voice under Settings → Text-to-speech for offline speech. iPhone: Settings → Accessibility → Spoken Content → Voices → German.
- GoatCounter visitor count (paolosarcade.goatcounter.com).

## Files
- `index.html`, `app.js` – the app
- `words.js` – the 1000 words: ranked by frequency with [wordfreq](https://github.com/rspeer/wordfreq) (Zipf scale; verbs by their infinitive), nouns' gender and plural checked against Wiktionary (german-nouns dataset); English glosses and the example sentences (A1–A2 level, word form marked with *stars*) hand-written
- `sw.js` – offline cache, `manifest.webmanifest`, icons (Candy Tile, `icons/make_icons.py`)

## Install
- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**. It opens fullscreen.
- iPhone: Safari → Share → **Add to Home Screen**.

## Updating
Change the files, bump `VERSION` in `sw.js`, push.
