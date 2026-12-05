# Barra de notificació lleugera apilable (amb estat normal i d'error)

Mostra barres flotants de missatge apilades a la cantonada superior dreta de la pantalla, que es poden tancar manualment o desapareixen automàticament; compatible amb Web i Lynx.

## Exemple d'ús

```js
import { toast, toastErr } from './Toast/_.js'

toast('Canvis desats', 3)
toastErr('La sol·licitud de xarxa ha fallat')
```

## Paràmetres i exportacions

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: mostra una barra de notificació i retorna la funció de tancament `close()`; amb `timeout_s = 0` no es tanca automàticament.
- `toastErr(msg_or_render, timeout_s = 5, dom)`: mostra una barra de notificació amb estil d'error en vermell.
- L'exportació per defecte és idèntica a `toast`
