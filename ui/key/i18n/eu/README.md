# Teklatu-sarreraren egoeraren hautematea eta irisgarritasun-aktibazioa

Sarrera-elementu editagarrien hautematea eta Enter / Space teklatu-aktibazioaren lotura eskaintzen ditu, norberaren botoietan eta makro-tekla globalean erabiltzeko.

## Erabilera-adibideak

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Esportatutako interfazeak

- `isEditable(el)`：nodoa `INPUT`, `TEXTAREA`, `SELECT` edo eremu editagarri bat den egiaztatzen du
- `onKeyTap(el, fn)`：jatorrizkoak ez diren botoi-nodoei `Enter` eta `Space` teklen bidezko aktibazioa lotzen die, eta deslotze-funtzioa itzultzen du
