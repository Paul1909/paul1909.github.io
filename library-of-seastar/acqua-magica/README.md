# Acqua magica

Un fumetto di quattro pagine, disegnato a mano, che diventa una storia 3D da toccare: le piante di Jenny sono secche e l'acqua normale non basta. Undici scene. Stesso motore di "La macchina della felicità" e "La pizza-disastro".

- Le frasi sullo schermo sono la scrittura originale, ricalcata parola per parola dalle foto.
- Il pulsante con il foglio mostra la vignetta originale della scena.
- Si tocca il cerchio blu per andare avanti nella scena (a volte si tiene premuto); trascinando si gira intorno.
- Computer: frecce per cambiare scena, spazio per toccare il cerchio.

## File
- `story.js`: le undici scene, in ordine
- `actors.js`: Jenny, il gatto nel quadro, le piante, l'annaffiatoio, il libro, il pentolone, il pianeta
- `world.js`: il giardino, la casa e la stanza; `ink.js`: penna, tratteggio, colori e notte; `audio.js`: suoni e musica
- `words.js`: le parole ricalcate; `disegni/`: le quattro pagine originali
- `app.js`: camera, comandi, condivisione
- `three.min.js`: three.js r187 (MIT); `fonts/`: Patrick Hand SC (OFL)

## Installare
- Android: apri in Chrome → ⋮ → **Aggiungi a schermata Home** → **Installa**.
- iPhone: Safari → Condividi → **Aggiungi alla schermata Home**.
- Aprila una volta con internet; poi funziona anche senza.

## Aggiornare
Cambia i file, alza il numero di `VERSION` in `sw.js`, push.
