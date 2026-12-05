# Barra di notifica leggera a sovrapposizione (supporta stati normale ed errore)

Mostra nella parte superiore destra dello schermo una barra di notifica impilabile, che può essere chiusa manualmente o scomparire automaticamente, compatibile con Web e Lynx.

## Esempio di utilizzo

```js
import { toast, toastErr } from './Toast/_.js'

toast('Modifiche salvate', 3)
toastErr('Richiesta di rete non riuscita')
```

## Parametri ed esportazione

- Mostra una barra di notifica e restituisce la funzione `close()` per chiuderla; quando `timeout_s = 0`, non si chiude automaticamente
- Mostra una barra di notifica con stile di errore rosso
- L'esportazione predefinita è identica a `toast`
