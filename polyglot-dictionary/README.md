# Polyglot Dictionary

The 1000 most common words in **English, German, Italian and Lithuanian**: nouns with gender, article and plural, verbs and adjectives, each with an example sentence in all four languages and the phone's own voices. Text only.

- **Start page: the word atlas.** All 1000 words as chips in 16 topic regions (Food & drink, Animals, Town & travel, …), shown in the language you pick (EN / DE / IT / LT) and coloured by your last answer in it: green known, red to review, grey new. Each topic shows "x / y known" and has a **Quiz** button for that topic.
  - Tap any tile or word for its card (all four languages, plural, example sentences, speakers). Word of the day on top; search, shuffle and the full word list in the header.
- **Quiz menu** (works like Wire Atlas):
  - *Show me*: up to 3 languages shown as the question.
  - *Ask me*: any language not shown; each question asks one of them.
  - Topics (all or some), level (top 100/200/500/1000), word types, pick from 4 or type it (article keys for German, accent/letter keys for German, Italian, Lithuanian; nouns can also ask for the plural), random or "my weak words", number of questions, voice speed and voice per language.
- **Conjugation tables** for all 223 verbs in all four languages: a *Conjugation* toggle under each verb on its card (and on the answer card in the quiz). Four tenses per language, singular left and plural right, with a speaker that reads the table:
  - English: present, past, present perfect, future · German: Präsens, Präteritum, Perfekt, Futur I · Italian: presente, passato prossimo, imperfetto, futuro · Lithuanian: esamasis, būtasis kartinis, būtasis dažninis, būsimasis.
  - The app remembers which languages you keep open and which tense you picked. Search also finds a verb from any of its forms ("ging", "went", "ho fatto", "einu").
- Tapping an answer selects it, **Next** confirms, the answer card shows the word in all four languages (the asked one first) with plural and example sentence, each with a speaker button; **Next** again moves on.
- Share result: a picture of the round's words (green known, red to learn) plus the link.

## Data
- `words.js`: ranked by **German** word frequency ([wordfreq](https://github.com/rspeer/wordfreq), verbs by their infinitive); German genders and plurals checked against Wiktionary (german-nouns dataset). English, Italian and Lithuanian translations and all example sentences were written by Claude: worth a native speaker's look, especially Lithuanian.
- `conj.js`: the conjugation tables, generated from the [german-verbs](https://www.npmjs.com/package/german-verbs-dict) and [italian-verbs](https://www.npmjs.com/package/italian-verbs-dict) (Morph-it) dictionaries and [english-verbs-helper](https://www.npmjs.com/package/english-verbs-helper), with hand fixes (inseparable verbs, modern spelling, auxiliaries). Lithuanian tables are built by rule from each verb's three principal parts (infinitive, present and past 3rd person), which Claude wrote: worth a native speaker's look. Where a language's word has several translations, the table conjugates the first one (its infinitive is shown on the toggle). Italian passato prossimo with *essere* shows both endings (andato/a).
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
