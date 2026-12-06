# Schede e liste in vetro smerigliato senza interruzioni

Schede per link/azioni con effetto vetro semitrasparente e liste a griglia adattive; al passaggio del mouse compare una freccia sottile a destra e supporta l'evidenziazione dello stato attivo.

## Esempio di utilizzo

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Copia il componente con un clic', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametri ed esportazioni

- Esportazione predefinita `Card(dom, item_li, onPick)`: monta la griglia di schede, ogni elemento è `[name, brief, href?]`, restituisce `[setList, unmount, setActive]`
- Esportazione nominata `cardOne(dom, name, brief, href, onTap)`: monta una singola scheda e restituisce `unmount()`
