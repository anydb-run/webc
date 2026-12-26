# Dimensione del testo adattiva

Utilizza la misurazione su canvas offscreen e la programmazione dinamica per l'andata a capo, calcolando automaticamente, senza alcun reflow del DOM, la dimensione del carattere più equilibrata e adatta alla larghezza del contenitore.

## Punti chiave per l'integrazione

Esporta per impostazione predefinita `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Restituisce `[sync, stop]`. Se viene passato `prop`, scrive nella variabile CSS specificata (ad esempio `'--hero-size'`); se omesso, scrive direttamente in `fontSize`.

Il componente esegue un calcolo immediato al momento del montaggio e riusa `watchLayout` di `dom/resize.js` per monitorare simultaneamente `ResizeObserver`, `document.fonts.ready` e `loadingdone`; dopo una modifica del testo o un cambio di lingua viene chiamato `sync()` per l'aggiornamento. L'aggiornamento viene omesso se il contenuto è vuoto o se la larghezza del contenitore è `0`. La chiamata a `stop()` interrompe il monitoraggio e rimuove gli stili inline o le variabili scritti.

L'entry point puramente algoritmico `ui/textFit/fit.js` non dipende dal DOM e può essere importato separatamente e riutilizzato in fase di test o di build.

## Esempio di utilizzo

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Trigger manuale dopo la modifica del testo
sync()
// Pulizia allo smontaggio
stop()
```

## Parametri e valore di ritorno

- `el`: l'elemento di testo di cui adattare la dimensione del carattere
- `min_size = 16`: dimensione minima del carattere (px)
- `max_size = 26`: dimensione massima del carattere (px)
- `prop = ''`: nome della variabile CSS di destinazione; se vuoto, scrive in `el.style.fontSize`
- `max_lines = 4`: numero massimo di righe consentito
- Restituisce `[sync, stop]`: funzione di ricalcolo manuale e funzione di pulizia idempotente
