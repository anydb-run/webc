# Determinació de l'estat d'entrada del teclat i activació per a accessibilitat

Ofereix la determinació d'elements d'entrada editables i l'enllaç d'activació mitjançant Enter / Space, per a botons personalitzats i dreceres globals.

## Exemple d'ús

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Interfícies d'exportació

- `isEditable(el)`: Determina si un node és `INPUT`, `TEXTAREA`, `SELECT` o una àrea editable
- `onKeyTap(el, fn)`: Enllaça l'activació per les tecles `Enter` i `Space` a nodes que no siguin botons nadius i retorna la funció de desvinculació
