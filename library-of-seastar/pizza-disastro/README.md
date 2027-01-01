# La pizza-disastro

Un fumetto di due pagine, disegnato a mano, che diventa una storia 3D da toccare. Otto scene, una per vignetta. Stesso motore di "La macchina della felicità".

- Le frasi sullo schermo sono la scrittura originale, ricalcata parola per parola dalle foto.
- Il pulsante con il foglio mostra la vignetta originale della scena.
- Si tocca il cerchio blu per andare avanti nella scena; trascinando si gira intorno.
- Computer: frecce per cambiare scena, spazio per toccare il cerchio.

## File
- `story.js`: le otto scene, in ordine
- `actors.js`: Chomey, Giga Arancio, Peletto, la Principessa Ciquita, la pizza e gli oggetti
- `world.js`: il mondo di carta; `ink.js`: penna, tratteggio e colori; `audio.js`: suoni e musica
- `words.js`: le parole ricalcate; `disegni/`: le due pagine originali
- `app.js`: camera, comandi, condivisione
- `three.min.js`: three.js r187 (MIT); `fonts/`: Patrick Hand SC (OFL)

## Installare
- Android: apri in Chrome → ⋮ → **Aggiungi a schermata Home** → **Installa**.
- iPhone: Safari → Condividi → **Aggiungi alla schermata Home**.
- Aprila una volta con internet; poi funziona anche senza.

## Aggiornare
Cambia i file, alza il numero di `VERSION` in `sw.js`, push.
