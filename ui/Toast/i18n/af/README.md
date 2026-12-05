# Gestapelde ligte boodskapbalk (ondersteun gewone en fouttoestande)

Stapel boodskappe wat regs boaan die skerm vertoon word, handmatig gesluit of outomaties kan verdwyn, en met Web en Lynx versoenbaar is.

## Gebruiksvoorbeeld

```js
import { toast, toastErr } from './Toast/_.js'

toast('Wysigings is opgeslaan', 3)
toastErr('Netwerkversoek het misluk')
```

## Parameters en uitvoer

- Vertoon ’n kennisgewingbalk en gee die `close()`-sluitingsfunksie terug; wanneer `timeout_s = 0` is, sluit dit nie outomaties nie
- Vertoon ’n kennisgewingbalk met ’n rooi foutstyl
- Die verstekuitvoer is dieselfde as `toast`
