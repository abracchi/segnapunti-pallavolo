# Segnapunti pallavolo

Applicazione in HTML, CSS e JavaScript, pensata per il telefono.

- Tocca il punteggio per aggiungere un punto.
- Scorri verso il basso o tieni premuto 1,5 secondi per togliere un punto.
- Tocca il nome per cambiarlo e la tavolozza per scegliere il colore.
- Il pulsante in basso azzera i punteggi.
- Nomi, colori e punteggi vengono conservati nel browser sul dispositivo.

## Installazione sul telefono e uso senza Internet

Apri https://abracchi.github.io/segnapunti-pallavolo/ con Internet e attendi
«Pronta senza Internet». Aggiungi l'app alla schermata Home da Safari su iPhone
o dal menu di Chrome su Android. Aprila una volta dall'icona con Internet per
completare la preparazione anche nel contesto dell'app installata.

Da quel momento puoi chiuderla, riaprirla in modalità aereo, contare i punti,
cambiare squadre e colori e salvare tutto sul dispositivo. Non usa account,
servizi remoti o librerie esterne. Internet serve per scaricarla e aggiornarla.
La cancellazione dei dati del sito rimuove anche file offline e punteggi.

Quando modifichi i file dell'app, incrementa la versione `CACHE_NAME` in `sw.js`
per distribuire il nuovo pacchetto offline completo.

## Avvio locale

Esegui `python3 -m http.server 8080` in questa cartella e apri `http://localhost:8080`.

## GitHub Pages

Pubblica `index.html` nella radice del repository. In Settings → Pages seleziona Deploy from a branch, il branch `main` e la cartella `/ (root)`.
