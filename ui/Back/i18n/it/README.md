# Pulsante di ritorno circolare in vetro smerigliato

Pulsante di ritorno circolare in vetro smerigliato, conforme alle specifiche dei pulsanti degli strumenti globali, che supporta il reindirizzamento tramite link e callback personalizzate al clic.

## Punti chiave per l'integrazione

Per il collegamento basta passare `Back(dom, href)`. Per l'integrazione del routing, aggiungere `onTap(event)`: il componente blocca il reindirizzamento predefinito del link e la callback ne decide la destinazione. Per i pulsanti puri, usare un indirizzo vuoto. Per rimuovere la navigazione, chiamare la funzione di disinstallazione restituita.

## Esempio di utilizzo

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametri e valore di ritorno

- `dom`: nodo host in cui montare l'elemento
- `href`: indirizzo del link di reindirizzamento, valore predefinito `'/'`; se viene passata una stringa vuota, viene renderizzato come pulsante cliccabile
- `onTap(e)`: callback facoltativa al clic
- Valore di ritorno: `unmount()`, funzione di pulizia che rimuove il nodo e rilascia le sottoscrizioni agli eventi e alla lingua
