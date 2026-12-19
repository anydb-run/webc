# Modifica in loco di una singola riga di testo

Adatto a testi brevi come nomi utente, nickname, ecc. Cliccando sulla matita o facendo doppio clic sul valore corrente, la casella di testo sostituisce la riga di visualizzazione e seleziona il testo originale. Premi Invio o clicca sulla spunta per salvare, premi Esc o clicca sulla X per annullare. Spostando il focus, la bozza viene conservata.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('nome utente', 'Questo nome utente è già in uso')
```

- `rename(value)` riceve il testo con gli spazi iniziali e finali rimossi. In caso di salvataggio riuscito restituisce `1`, in caso di rifiuto `0`; gli errori di rete vengono propagati direttamente. Supporta il ritorno asincrono.
- I contenuti vuoti non possono essere inviati. Se il contenuto non è cambiato, la modifica viene semplicemente chiusa. In caso di fallimento del salvataggio, l'input viene conservato e si può riprovare dopo aver apportato modifiche. L'eventuale callback `onSaved(value)` viene chiamata solo se la modifica viene effettivamente applicata con successo.
- L'ultimo parametro è l'attributo `autocomplete` della casella di input nativa, con valore predefinito `off`.
- `init(title, invalid?)` aggiorna l'etichetta e il messaggio di rifiuto. Può essere richiamata al cambio di lingua, mantenendo invariato l'input corrente.
- Un pulsante esterno può chiamare `start()` per avviare la modifica. Al momento di lasciare la pagina, chiamare `unmount()`.

Quando si devono inviare più caselle di input contemporaneamente, è possibile utilizzare `editForm` di [EditRow](https://webc.site/zh/ui/EditRow) per montare il modulo in una pagina separata.
