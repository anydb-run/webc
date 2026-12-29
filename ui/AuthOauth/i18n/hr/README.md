# Dodatak za prijavu s ovlaštenjem treće strane

Samostalan dodatak za prijavu putem računa treće strane namijenjen [Auth](../Auth/), koji po potrebi ubrizgava povratne pozive za ovlaštenje i popis platformi te dinamički učitava [DropBar](../DropBar/) pri otvaranju obrasca za prijavu.

## Upotreba

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parametri se prenose po položaju: `(authorize, provider_li)`.
- Svaki element ima format `[prikazano ime, CSS klasa, numerički ID platforme]`, pri čemu ID ne smije padati u raspon `1` do `8`.
- Datoteka `provider_li.js` sadrži devet često korištenih platformi i prateće stilove ikona; kod izrade vlastite platforme ta datoteka nije nužno uvozena.
