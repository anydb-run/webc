# Vtičnik za prijavo prek pooblastil tretjih oseb

Samostojen vtičnik za prijavo s konti tretjih oseb za sistem [Auth](../Auth/), ki po potrebi vstavi povratne klice za pooblastila in seznam platform ter ob odprtju prijavnega obrazca dinamično naloži [DropBar](../DropBar/).

## Uporaba

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parametri se prenašajo po položaju: `(authorize, provider_li)`.
- Vsak element je v obliki `[prikazno ime, razred CSS, številski ID platforme]`; ID ne sme biti med `1` in `8`.
- Datoteka `provider_li.js` vsebuje devet pogosto uporabljenih platform z ustreznimi slogi ikon; pri uporabi lastnih platform uvoza te datoteke ni nujno.
