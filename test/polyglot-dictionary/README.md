# Polyglot Dictionary

The 1000 most common words in **English, German, Italian and Lithuanian**: nouns with gender, article and plural, verbs and adjectives, each with an example sentence in all four languages and the phone's own voices. Text only.

- **Start page**: word of the day, search in any language, a shuffle button and the full word list (all four languages side by side, filter by top 100/200/500/1000 and word type; a green/red dot shows how you did last time).
- **Quiz menu** (works like Wire Atlas):
  - *Show me*: up to 3 languages shown as the question.
  - *Ask me*: any language not shown; each question asks one of them.
  - Level (top 100/200/500/1000), word types, pick from 4 or type it (article keys for German, accent/letter keys for German, Italian, Lithuanian; nouns can also ask for the plural), random or "my weak words", number of questions, voice speed and voice per language.
- Tapping an answer selects it, **Next** confirms, the answer card shows the word in all four languages (the asked one first) with plural and example sentence, each with a speaker button; **Next** again moves on.
- Share result: a picture of the round's words (green known, red to learn) plus the link.

## Data
- `words.js`: ranked by **German** word frequency ([wordfreq](https://github.com/rspeer/wordfreq), verbs by their infinitive); German genders and plurals checked against Wiktionary (german-nouns dataset). English, Italian and Lithuanian translations and all example sentences were written by Claude: worth a native speaker's look, especially Lithuanian.
- Example sentences mark the word's form with `*stars*`.

## What it uses from the internet
- Nothing for the quiz: it works offline once opened.
- Pronunciation uses the phone's text-to-speech (Web Speech API). Which languages speak depends on the voices installed; Lithuanian voices are missing on many phones (Android: Settings → Text-to-speech → Google engine → install voice data; iPhone: Settings → Accessibility → Spoken Content → Voices).
- GoatCounter visitor count (paolosarcade.goatcounter.com).

## Install
- Android: Chrome → ⋮ → **Add to home screen** → **Install**. It opens fullscreen.
- iPhone: Safari → Share → **Add to Home Screen**.

## Updating
Change the files, bump `VERSION` in `sw.js`, push. Icon: `icons/make_icons.py polyglot-dictionary`.
