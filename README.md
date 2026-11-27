# Tra le pagine

Apri `index.html` nel browser per sfogliare la libreria, anche senza un server. Seleziona un libro e usa i pulsanti o le frecce della tastiera per cambiare pagina.

## Aggiungere una storia

1. Crea una cartella per la storia dentro `output-stories` e inserisci le immagini. Sono supportati PNG, JPEG, WebP, GIF e AVIF.
2. Esegui `node aggiorna-catalogo.js` dalla cartella del progetto, quindi ricarica la pagina. È necessario Node.js solo per aggiornare il catalogo, non per leggere le storie.

Il nome della cartella diventa il titolo e le immagini sono ordinate per nome, anche numericamente (ad esempio `pagina-2.png` precede `pagina-10.png`). Per scegliere un titolo o un ordine diverso, aggiungi nella cartella un file `story.json`:

```json
{
  "title": "Il titolo della storia",
  "pages": ["prima.png", "seconda.png"]
}
```

Entrambi i campi sono facoltativi. Se presente, `pages` deve elencare tutte le immagini della cartella esattamente una volta. Aggiorna il catalogo ogni volta che aggiungi, rimuovi o rinomini storie o immagini, oppure modifichi `story.json`.
