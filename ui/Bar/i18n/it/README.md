# Barra di avanzamento per l'aggiornamento in alto che compare con un ritardo (supporta idempotenza singleton e conteggio concorrente)

Mostra in alto nella viewport una barra di avanzamento per il caricamento che compare con un ritardo. Il ritardo predefinito è di 200 millisecondi per evitare il flicker dovuto a richieste rapide; chiamate concorrenti multiple vengono automaticamente fuse nella stessa barra di avanzamento.

## Esempio di utilizzo

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametri ed esportazioni

- `barStart(delay_ms = 200, host = null)`: avvia un conteggio di caricamento e restituisce una funzione `done()` idempotente per terminarlo; chiamate ripetute a `done()` sono sicure
- `barRun(fn, delay_ms = 200, host = null)`: incapsula un'operazione asincrona, attivando e disattivando automaticamente la barra di avanzamento e restituendo il risultato dell'operazione
- `barDone(host)`: completa forzatamente e rimuove la barra di avanzamento per l'host specificato
- `delay_ms`: ritardo in millisecondi prima della visualizzazione; `0` indica visualizzazione immediata
- `host`: nodo contenitore su cui montare la barra; il valore predefinito è `document.body`
- L'esportazione predefinita è identica a `barStart`
