# Schede e liste in vetro smerigliato senza interruzioni

Schede per link/azioni con effetto vetro semitrasparente e liste a griglia adattive; al passaggio del mouse compare una freccia sottile a destra e supporta l'evidenziazione dello stato attivo.

## Punti chiave per l'integrazione

Per montare il componente, chiama `Card(dom)`; quando usi `init(item_li, index?)` per visualizzare un link normale, il browser gestisce il reindirizzamento. Se viene fornito `onPick(item, index)`, al clic viene prima aggiornata la voce selezionata e quindi l'elemento originale con il suo indice vengono passati alla callback, che si occupa della navigazione. Per rimuovere l'evidenziazione usa `setActive(-1)`; al momento di uscire dalla pagina chiama `unmount()`.

## Esempio di utilizzo

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Copia componente con un clic', '/Copy']], 0)
```

## Parametri ed esportazioni

- `Card(dom, onPick?)` restituisce `[init, setActive, unmount]`. Ogni voce è strutturata come `[name, brief, href?]`. Se in `init` l'indice viene omesso, viene mantenuta la posizione di selezione ancora valida.
- Esportazione nominata `cardOne(dom, name, brief, href, onTap)`: monta una singola scheda e restituisce `unmount()`
- `.Card > .Name` impiega un layout flex orizzontale e consente il wrapping, per visualizzare le etichette di stato affiancate accanto al titolo
- `.Card.Draft`: variante in stato bozza, con un sottile bordo tratteggiato color ambra e un sfondo in stile vetro chiaro e caldo, per distinguere le voci non pubblicate in modalità di sviluppo
