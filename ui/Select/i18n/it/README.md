# Selettore a discesa in vetro liquido

Controllo selettore a discesa fluttuante con effetto vetro smerigliato, personalizzato tramite funzioni pure, che supporta l'aggiornamento dinamico del testo delle opzioni a runtime, la navigazione con i tasti direzionali della tastiera e la chiusura tramite clic esterno.

## Esempio di utilizzo

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametri e valori di ritorno

- `dom`：nodo host su cui montare
- `opt_li`：elenco di opzioni, supporta array di stringhe o array bidimensionale `[value, label]`
- `val`：valore selezionato di default
- `onChange(val)`：callback di modifica dell'opzione
- Restituisce `{ setVal, getVal, setOpts, unmount }`: funzioni per impostare il valore, leggerlo, aggiornare dinamicamente le opzioni e smontare il componente con relativa pulizia
