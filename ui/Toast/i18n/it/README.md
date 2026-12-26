# Barra di notifica leggera a sovrapposizione (supporta stati normale ed errore)

Mostra una barra di notifica sovrapposta nell'angolo in alto a destra dello schermo, che può essere chiusa manualmente o scomparire automaticamente.

## Punti chiave per l'integrazione

Per un singolo messaggio di testo, utilizzare `toast(msg)` o `toastErr(msg)`. Se sono necessarie azioni incorporate, usare `toastRender(render)`: `render(body, close)` può restituire una funzione di pulizia. Per i messaggi persistenti, impostare il timeout a 0, salvare la funzione di chiusura restituita e chiamarla al termine del task.

## Esempio di utilizzo

```js
toast('Modifiche salvate', 3)
toastRender((body, close) => {
  body.textContent = 'Contenuto personalizzato'
  close()
})
toastErr('Richiesta di rete non riuscita')
```

## Parametri ed esportazione

- `toast(msg, timeout_s = 5, dom = null)`: Mostra una barra di notifica in testo semplice e restituisce la funzione `close()` per la chiusura; con `timeout_s = 0` non si chiude automaticamente
- `toastRender(render, timeout_s = 5, dom = null)`: `render(body, close)` personalizza il contenuto e restituisce la funzione di pulizia
- `toastErr(msg, timeout_s = 5, dom = null)`: Condivide l'implementazione di base e mostra una barra di notifica testuale in stile errore rosso
- L'esportazione predefinita è identica a `toast`
