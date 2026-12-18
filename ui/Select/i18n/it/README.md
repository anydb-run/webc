# Selettore a discesa in vetro liquido

Controllo selettore a discesa fluttuante con effetto vetro smerigliato, personalizzato tramite funzioni pure, che supporta l'aggiornamento dinamico del testo delle opzioni a runtime, la navigazione con i tasti direzionali della tastiera e la chiusura tramite clic esterno.

## Esempio di utilizzo

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Parametri e valori di ritorno

- `dom`：nodo host su cui montare
- `opt_li`：lista di tuple di opzioni `[[value, label, meta?], ...]`, `meta` è il testo ausiliario attenuato a destra, ad esempio il numero di capitoli, reso con cifre a larghezza fissa
- `val`：valore selezionato di default
- il nodo dell'opzione riporta `data-val` (valore), `.OptTxt` (etichetta) e l'opzionale `.OptMeta` (testo ausiliario), per facilitare la reidratazione in base al DOM dopo il clonaggio
- `onChange(val)`：callback di modifica dell'opzione
- Restituisce `{ setVal, getVal, setOpts, unmount }`: funzioni per impostare il valore, leggerlo, aggiornare dinamicamente le opzioni e smontare il componente con relativa pulizia
