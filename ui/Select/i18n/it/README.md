# Selettore a discesa in vetro liquido

Controllo selettore a discesa fluttuante con effetto vetro smerigliato, personalizzato tramite funzioni pure, che supporta l'aggiornamento dinamico del testo delle opzioni a runtime, la navigazione con i tasti direzionali della tastiera e la chiusura tramite clic esterno.

## Punti chiave per l'integrazione

Rappresentare un elemento con `[value, label, meta?]`. Una volta che l'utente effettua una selezione, viene attivato `onChange(value)`. Quando il programma chiama `setVal(value)`, l'aggiornamento avviene silenziosamente per impostazione predefinita; se è necessario notificare la sincronizzazione, si passa `setVal(value, true)`. `init(opt_li, val?)` aggiorna in modo sincronizzato le opzioni e il valore selezionato: se il valore viene omesso, la selezione ancora valida viene mantenuta; altrimenti, viene selezionato il primo elemento. Al momento della disinstallazione, chiamare `unmount()`.

## Esempio di utilizzo

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametri e valori di ritorno

- `dom`：nodo host su cui montare
- `opt_li`：lista di tuple di opzioni `[[value, label, meta?], ...]`, `meta` è il testo ausiliario attenuato a destra, ad esempio il numero di capitoli, reso con cifre a larghezza fissa
- `val`：valore selezionato di default
- il nodo dell'opzione riporta `data-val` (valore), `.OptTxt` (etichetta) e l'opzionale `.OptMeta` (testo ausiliario), per facilitare la reidratazione in base al DOM dopo il clonaggio
- `onChange(val)`：callback di modifica dell'opzione
- `Select(dom, onChange?)` restituisce `{ init, setVal, getVal, unmount }`. `getVal()` legge il valore corrente; `init` non attiva `onChange`.
