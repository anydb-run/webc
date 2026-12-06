# Selettore a discesa leggero e nativo

Un componente a discesa leggero che sovrappone un `select` nativo trasparente a un'etichetta con effetto vetro neutro, offrendo un'esperienza di popup nativo sia su desktop che su mobile.

## Esempio di utilizzo

```js
const [setVal, getVal, unmount] = Select(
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
- Restituisce `[setVal, getVal, unmount]`: funzioni per impostare il valore, ottenere il valore e smontare/pulire
