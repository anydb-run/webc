# Skladne lahke obvestilne vrstice (podpirajo običajno stanje in stanje napake)

V zgornjem desnem kotu zaslona skladno prikazuje plavajoče vrstice sporočil, ki jih je mogoče ročno zapreti ali samodejno izginejo, in je združljiv z Web in Lynx.

## Primer uporabe

```js
import { toast, toastErr } from './Toast/_.js'

toast('Spremembe shranjene', 3)
toastErr('Omrežna zahteva ni uspela')
```

## Parametri in izvoz

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: prikaže obvestilno vrstico in vrne zapiralno funkcijo `close()`, pri `timeout_s = 0` se ne zapre samodejno
- `toastErr(msg_or_render, timeout_s = 5, dom)`: prikaže rdečo obvestilno vrstico v slogu napake
- Privzeti izvoz je enak kot `toast`
