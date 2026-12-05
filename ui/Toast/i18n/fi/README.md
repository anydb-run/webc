# Pinottava kevyt ilmoituspalkki (tukee normaalia ja virhetilaa)

Näytön oikeaan yläkulmaan pinotaan manuaalisesti suljettavia tai automaattisesti katoavia ilmoituspalkkeja, jotka ovat yhteensopivia Webin ja Lynxin kanssa.

## Käyttöesimerkki

```js
import { toast, toastErr } from './Toast/_.js'

toast('Muutokset tallennettu', 3)
toastErr('Verkkopyyntö epäonnistui')
```

## Parametrit ja vienti

- `toast(msg_or_render, timeout_s = 5, dom, cls)`：näyttää ilmoituspalkin ja palauttaa `close()`-sulkemisfunktion; kun `timeout_s = 0`, se ei sulkeudu automaattisesti
- `toastErr(msg_or_render, timeout_s = 5, dom)`：näyttää punaisen virhetyylisen ilmoituspalkin
- oletusvienti on sama kuin `toast`
