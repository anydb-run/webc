# @webc.site/rx

Libreria leggera di primitive reattive per componenti funzionali, basata sul ritorno di array anziché istanze di classe.

Fornisce il contenitore di stato mutabile `val`, il valore derivato multi-sorgente `calc` e il binding di effetti collaterali `bind`; l'intero pacco è di soli 30 righe e non ha dipendenze esterne.

## Utilizzo

Esempio tratto da [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Crea un valore reattivo [funzione di lettura, funzione di scrittura, funzione di abbonamento] e un valore calcolato derivato
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Aggiorna lo stato della sorgente, scatenando automaticamente il ricalcolo del derivato e i callback dei binding
countSet(3)

// Pulisce i binding di effetti collaterali e i listener dei derivati
unBind()
stopCalc()
```

## Interfaccia

### val

`val(init)` crea un contenitore di stato e restituisce la tripla `[get, set, sub]`:

- `get()`: legge il valore attuale dello stato
- `set(next)`: deduplica tramite confronto `Object.is`; in caso di variazione del valore, notifica tutti gli abbonati e restituisce il nuovo valore
- `sub(fn)`: registra il callback di variazione `fn(cur)` e restituisce la funzione di disabbonamento `() => boolean`

### calc

`calc(dep_li, fn)` deriva un valore reattivo in sola lettura a partire da un array di sorgenti dipendenti e restituisce la tripla `[get, stop, sub]`:

- `dep_li`: elenco di stati dipendenti, ognuno è una sorgente reattiva in formato `[get, ..., sub]`
- `fn(...values)`: funzione pura che riceve i valori correnti di ciascuna dipendenza e calcola il risultato derivato
- `stop()`: annulla in un'unica chiamata l'abbonamento a tutte le dipendenze a monte; può essere chiamata allo smontaggio del componente

### bind

`bind(src, fn)` chiama immediatamente `fn(src[0]())` una volta con il valore attuale, poi si abbona alle variazioni successive.

Restituisce una funzione di disabbonamento, direttamente componibile con il flusso di pulizia dello `unmount()` del componente.
