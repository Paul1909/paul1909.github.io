# The Say-Nothing Generator / Il generatore del dir niente

Mixes the seven columns of the *Prontuario di frasi a tutti gli usi per riempire il vuoto di nulla*
(Marco Marchi and Piero Morosini), as printed in Cesare Marchi, *Impariamo l'italiano* (Rizzoli, 1984),
into one of 10,000,000 official-sounding sentences that mean nothing. Italian original, English version ours.

- Tap **Generate** for a new sentence, tap any piece to swap just that one, or pick from the table under "How it works".
- The 7-digit reference number *is* the sentence (digit = row per column). Links like `./#4027519` open that sentence.
- **Share** sends a picture of the memo plus the link; Copy copies the sentence text.

## Files
- `index.html` markup and styles · `app.js` app code · `data.js` the 70 phrases (IT + EN)
- `sw.js` offline cache · `manifest.webmanifest` install + fullscreen · icons made by `icons/make_icons.py`

## Install
- Android: open the address in Chrome → ⋮ → **Add to home screen** → **Install**. It opens fullscreen from the icon.
- iPhone: Safari → Share → **Add to Home Screen**.
- Open it once while online. After that it works offline.

## Updating
Change the files, bump `VERSION` in `sw.js`, push. The phone picks up the new version the next time it opens online.
