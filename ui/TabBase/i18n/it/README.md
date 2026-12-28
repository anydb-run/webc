# Navigazione a schede con aspetto personalizzabile

[Tab](https://webc.site/zh/ui/Tab) e [TabLine](https://webc.site/zh/ui/TabLine) condividono lo stesso insieme di stati di selezione e operazioni da tastiera. Se serve solo la navigazione tra le schede, può essere utilizzato direttamente.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Giorno'], ['week', 'Settimana']],
  'day',
  (value, keyboard) => show(value)
)
```

- Ciascun elemento è composto, in ordine, da valore, etichetta e, opzionalmente, `render(button, label)`. La callback di rendering può restituire una funzione di pulizia.
- I tasti freccia sinistra e destra permettono di scorrere ciclicamente; `Home` ed `End` selezionano rispettivamente il primo e l'ultimo elemento. I pulsanti delle etichette utilizzano `.TabBtn` e, quando selezionati, aggiungono `.A`.
- `setVal(value, false)` non attiva il quarto parametro `onChange(value, keyboard)` durante il cambio. Il quinto parametro `onSelect(value, index, previous)` serve a sincronizzare la vista esterna ed è eseguito anche durante l'inizializzazione e i cambi silenziosi. Alla prima chiamata, l'indice dell'elemento precedente è -1.
- Utilizzare `setLabels(labels)` per aggiornare le etichette in loco; alla disinstallazione chiamare `unmount()`.

## Parametri ed esportazioni

- `TabBase(dom, item_li, active_val, onChange, onSelect)` restituisce `{ nav, setVal, setLabels, unmount }`. Ogni elemento di `item_li` è `[value, label = '', render?]`; `render(button, label)` può restituire una funzione di pulizia. Se `active_val` non è specificato, viene selezionato il primo elemento.
- `onChange(value, keyboard)` viene attivato quando l'utente effettua un cambio; `keyboard` indica che il cambio è avvenuto tramite tastiera. `onSelect(value, index, previous)` viene attivato dopo l'inizializzazione, i cambi da parte dell'utente e i cambi silenziosi; all'inizializzazione l'indice dell'elemento precedente è -1.
- `setVal(value, notify = true, keyboard = false)` aggiorna il valore selezionato; se `notify` è false, `onChange` non viene chiamato. `setLabels(label_li)` aggiorna le etichette in base all'indice; gli elementi non forniti mantengono il valore originale.
