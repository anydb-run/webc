# Barra di navigazione flottante, fissa in alto, trasparente

Barra di navigazione con slot su entrambi i lati, trasparente e senza bordi; si ritrae automaticamente scorrendo il contenitore verso il basso e riappare scorrendo verso l'alto.

## Esempio di utilizzo

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametri e valori di ritorno

- `dom`: nodo host di montaggio
- `scroll_view`: contenitore opzionale per il monitoraggio dello scorrimento; se specificato, attiva il ritrimento verso il basso e la visualizzazione verso l'alto
- Restituisce `[left, right, unmount]`: contenitori degli slot sinistro e destro e funzione di pulizia per lo smontaggio
