# Pulsante di ritorno circolare in vetro smerigliato

Pulsante di ritorno circolare in vetro smerigliato, conforme alle specifiche dei pulsanti degli strumenti globali, che supporta il reindirizzamento tramite link e callback personalizzate al clic.

## Esempio di utilizzo

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametri e valore di ritorno

- `dom`: nodo host in cui montare l'elemento
- `href`: indirizzo del link di reindirizzamento, valore predefinito `'/'`; se viene passata una stringa vuota, viene renderizzato come pulsante cliccabile
- `onTap(e)`: callback facoltativa al clic
- Valore di ritorno: `unmount()`, funzione di pulizia che rimuove il nodo e rilascia le sottoscrizioni agli eventi e alla lingua
