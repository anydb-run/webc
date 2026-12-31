# Modifica e salva direttamente nella riga originale

A sinistra vengono visualizzati il nome del campo e il valore corrente; se il valore è vuoto, viene mostrato solo il nome del campo. Fai clic sulla matita per espandere il modulo, premi Invio per salvare o Esc per annullare. La validazione dei campi è gestita da [Input](https://webc.site/zh/ui/Input). In caso di invio rifiutato o di richiesta anomala, viene mostrato un avviso sopra i pulsanti di azione e la bozza viene conservata per un nuovo tentativo.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Città')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Città di residenza', 'Inserisci il nome della città')
```

- `EditRow(dom, value, editor, onSaved?, render?)` riceve la stringa corrente e l'editor. Di default il contenuto viene visualizzato come testo; è anche possibile utilizzare `render(dom, value)` per mostrare avatar o altri elementi, restituendo opzionalmente una funzione di pulizia.
- `editor(form, value)` restituisce `[primo campo di input, submit, unmount]`. Al momento dell'invio viene chiamato `submit()`: in caso di successo restituisce la nuova stringa da visualizzare, in caso di rifiuto restituisce `null`, in caso di anomalia l'errore viene lanciato direttamente. È supportato l'invio asincrono e, in caso di fallimento, i dati inseriti vengono conservati.
- `init(title, invalid?, action?)` aggiorna il nome del campo, il messaggio di rifiuto e l'icona di avviso, conservando il contenuto in fase di modifica. Un pulsante esterno può anch'esso chiamare `start(button)` per avviare la modifica.
- Al completamento con successo viene chiamato `onSaved(value)`. La chiamata a `unmount()` pulisce il modulo e il contenuto visualizzato; le modifiche già inviate e salvate continueranno a notificare la funzione chiamante.

## Utilizzo indipendente della riga di visualizzazione e del modulo

- `editLine(dom, onEdit, pos?)` restituisce la riga di visualizzazione. Chiamando `init(title, value, action)` si aggiornano le etichette. A sinistra, `leading` può ospitare un avatar, mentre `current` mostra il valore corrente. La matita utilizza [Pop](https://webc.site/zh/ui/Pop) per mostrare i suggerimenti d'azione, posizionati di default a sinistra. Il clic sulla matita chiama `onEdit`, mentre l'uscita dalla pagina chiama `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` monta il modulo all'interno del contenitore specificato e restituisce `[init, unmount]`. Chiamando `init(invalid)` si imposta il messaggio di rifiuto. L'editor può ricevere un terzo parametro, il pulsante di salvataggio, impostando `disabled` finché il contenuto non è pronto.
- Se è necessario modificare solo una breve riga di testo, è possibile utilizzare direttamente [InlineEdit](https://webc.site/zh/ui/InlineEdit).
