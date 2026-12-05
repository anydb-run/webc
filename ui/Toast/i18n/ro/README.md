# Bară toast suprapusă (suportă stări normale și de eroare)

Afișează bare de mesaje toast suprapuse în colțul din dreapta sus al ecranului, care pot fi închise manual sau dispar automat, fiind compatibile cu Web și Lynx.

## Exemplu de utilizare

```js
import { toast, toastErr } from './Toast/_.js'

toast('Modificări salvate', 3)
toastErr('Cererea de rețea a eșuat')
```

## Parametri și exporturi

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: afișează bara de mesaje și returnează funcția `close()` de închidere; la `timeout_s = 0` nu se închide automat
- `toastErr(msg_or_render, timeout_s = 5, dom)`: afișează o bară de mesaje cu stil de eroare roșu
- Exportul implicit este identic cu `toast`
