# Barra di notifica leggera a sovrapposizione (supporta stati normale ed errore)

Mostra una barra di notifica sovrapposta nell'angolo in alto a destra dello schermo, che può essere chiusa manualmente o scomparire automaticamente.

## Esempio di utilizzo

```js
toast('Modifiche salvate', 3)
toastErr('Richiesta di rete non riuscita')
```

## Parametri ed esportazione

- Mostra una barra di notifica e restituisce la funzione `close()` per chiuderla; quando `timeout_s = 0`, non si chiude automaticamente
- Mostra una barra di notifica con stile di errore rosso
- L'esportazione predefinita è identica a `toast`
