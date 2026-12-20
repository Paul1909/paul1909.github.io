# Dizionario AI della Lingua Italiana

Dizionario italiano che funziona senza internet: 73.500 lemmi da fonti libere, 10.061 voci ricche scritte dall'AI (tra cui oltre 5.000 fra le parole più usate, 200 latinismi e le voci prima prive di definizione), sinonimi e contrari, coniugazioni, aiuto per i cruciverba e "scuoti la parola".

## File
- `index.html`, `stile.css`, `app.js`: la pagina
- `tema.js`: colori, chiaro o scuro, carattere e dimensione del testo (pagina Impostazioni). Per aggiungere un colore, una riga in `COLORI`
- `libro.js`: modalità "sfoglia": doppia pagina al computer, pagina singola da girare col dito sul telefono
- `worker.js`: forme flesse, cruciverba, ricerca nelle definizioni
- `carica.js`: lettura dei dati compressi
- `sigle.js`: targhe, simboli chimici, trucchi dei cruciverba
- `dati.js` e `dati/`: il dizionario compresso (circa 9,1 MB)
- `sw.js`: copia offline

## Aggiornare
Cambia i file, aumenta `VERSION` in `sw.js`, pubblica. I file in `dati/` hanno un codice nel nome: il telefono riscarica solo quelli cambiati. Le voci ricche stanno tutte in un unico file (circa 1,5 MB).

Ogni voce conserva anche il testo delle singole fonti aperte, per il selettore "Fonte". Sta nei file `voci-*` (ultimo elemento della riga).

## Installare
- Android: apri l'indirizzo in Chrome, menu ⋮, **Aggiungi a schermata Home**, **Installa**.
- iPhone: Safari, Condividi, **Aggiungi alla schermata Home**.
- Aprilo una volta con internet e aspetta "Pronto per l'uso senza internet".

## Fonti e licenze
Wikizionario (CC BY-SA 4.0, aprile 2024), ItalWordNet di ILC-CNR (ODC-BY 1.0), MultiWordNet di FBK (CC BY 3.0), Morph-it! (CC BY-SA 2.0). I dati del dizionario sono distribuiti con licenza CC BY-SA 4.0. Caratteri: SIL Open Font License 1.1, vedi `font/OFL.txt`.
