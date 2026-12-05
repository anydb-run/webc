# Stohovateľné ľahké oznamovacie lišty (podporujú bežný aj chybový stav)

V pravom hornom rohu obrazovky sa stohovane zobrazujú plávajúce oznamovacie lišty, ktoré možno manuálne zavrieť alebo ktoré samy zmiznú. Kompatibilné s Webom aj Lynxom.

## Príklad použitia

```js
import { toast, toastErr } from './Toast/_.js'

toast('Zmeny boli uložené', 3)
toastErr('Sieťová požiadavka zlyhala')
```

## Parametre a exporty

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: Zobrazí oznamovaciu lištu a vráti funkciu `close()` na zatvorenie. Pri `timeout_s = 0` sa lišta automaticky nezavrie.
- `toastErr(msg_or_render, timeout_s = 5, dom)`: Zobrazí oznamovaciu lištu v červenom chybovom štýle.
- Predvolený export je rovnaký ako `toast`
