# Kolmanda osapoole volitusega sisselogimise pistikprogramm

[Auth](../Auth/)-i jaoks mõeldud eraldiseisev kolmanda osapoole kontoga sisselogimise pistikprogramm, mis süstitab vajaduse korral volituse tagasiside ja platvormide loendi ning laadib sisselogimisvormi avamisel dünaamiliselt [DropBar](../DropBar/).

## Kasutamine

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parameetrid edastatakse positsiooni järgi: `(authorize, provider_li)`.
- Iga kirje vorming on `[näidatav nimi, CSS-i klassinimi, platvormi numbriline ID]`, ID peab olema väljaspool vahemikku `1` kuni `8`.
- `provider_li.js` sisaldab üheksa levinud platvormi ja nendega seotud ikoonide stiile; kohandatud platvormide korral pole seda faili vaja importida.
