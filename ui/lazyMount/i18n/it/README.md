# Caricamento asincrono di moduli e loader con riprova

Strumento asincrono in puro JS per il montaggio di sandbox; durante il montaggio mostra automaticamente l'animazione di caricamento in puro CSS [Load](../Load/), gestisce l'annullamento delle race condition dovute a `import()` dinamici, la cattura degli errori e la visualizzazione di un pulsante di riprova al clic; al momento della disinstallazione, recupera automaticamente il ciclo di vita dei sottomoduli.

## Esempio di utilizzo

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Caricamento fallito, fare clic per riprovare'
)
```

## Parametri e valori di ritorno

- `host`: nodo contenitore in cui montare il modulo
- `loader`: funzione di caricamento del modulo che restituisce una Promise `() => import(...)`, la quale deve esportare di default `(dom) => unmount`
- `onReady`: callback opzionale eseguita al completamento (dopo il montaggio riuscito o la visualizzazione del pulsante di riprova)
- `errTextGet`: funzione opzionale per ottenere il testo di errore `() => string`
- Restituisce la funzione di pulizia `unmount()`, che interrompe i caricamenti non ancora completati e disinstalla le viste figlie già montate
