# Polyglot Dictionary

The 1000 most common words in **English, German, Italian and Lithuanian**: nouns with gender, article and plural, verbs and adjectives, each with an example sentence in all four languages and the phone's own voices. Text only.

- **Start page: the word map.** All 1000 words, coloured by your last answer in the language you pick (EN / DE / IT / LT): green known, red to review, grey new.
  - *Map*: tiles by frequency in blocks (top 100, 101–200, 201–500, 501–1000).
  - *Topics*: the words as chips in 16 regions (Food & drink, Animals, Town & travel, …), each with "x / y known" and a **Quiz** button for that topic.
  - Tap any tile or word for its card (all four languages, plural, example sentences, speakers). Word of the day on top; search, shuffle and the full word list in the header.
- **Quiz menu** (works like Wire Atlas):
  - *Show me*: up to 3 languages shown as the question.
  - *Ask me*: any language not shown; each question asks one of them.
  - Topics (all or some), level (top 100/200/500/1000), word types, pick from 4 or type it (article keys for German, accent/letter keys for German, Italian, Lithuanian; nouns can also ask for the plural), random or "my weak words", number of questions, voice speed and voice per language.
- Tapping an answer selects it, **Next** confirms, the answer card shows the word in all four languages (the asked one first) with plural and example sentence, each with a speaker button; **Next** again moves on.
- Share result: a picture of the round's words (green known, red to learn) plus the link.

## Data
- `words.js`: ranked by **German** word frequency ([wordfreq](https://github.com/rspeer/wordfreq), verbs by their infinitive); German genders and plurals checked against Wiktionary (german-nouns dataset). English, Italian and Lithuanian translations and all example sentences were written by Claude: worth a native speaker's look, especially Lithuanian.
- Example sentences mark the word's form with `*stars*`. Each word has one topic (16 topics, assigned by Claude).

## What it uses from the internet
- Nothing for the quiz: it works offline once opened.
- Pronunciation uses the phone's text-to-speech (Web Speech API). Which languages speak depends on the voices installed; Lithuanian voices are missing on many phones (Android: Settings → Text-to-speech → Google engine → install voice data; iPhone: Settings → Accessibility → Spoken Content → Voices).
- GoatCounter visitor count (paolosarcade.goatcounter.com).

## Install
- Android: Chrome → ⋮ → **Add to home screen** → **Install**. It opens fullscreen.
- iPhone: Safari → Share → **Add to Home Screen**.

## Updating
Change the files, bump `VERSION` in `sw.js`, push. Icon: `icons/make_icons.py polyglot-dictionary`.
