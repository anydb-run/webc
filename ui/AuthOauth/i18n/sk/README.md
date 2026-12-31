# Doplnok na prihlásenie cez autorizáciu tretej strany

Samostatný doplnok na prihlásenie pomocou účtu tretej strany pre [Auth](../Auth/). Podľa potreby vloží spätné volanie autorizácie a zoznam platforiem a pri otvorení prihlasovacieho formulára dynamicky načíta [DropBar](../DropBar/).

## Použitie

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parametre sa odovzdávajú v danom poradí: `(authorize, provider_li)`.
- Každá položka má formát `[zobrazovaný názov, názov triedy CSS, číselné ID platformy]`, ID musí byť mimo rozsahu `1` až `8`.
- `provider_li.js` obsahuje deväť bežne používaných platforiem a príslušné štýly ikon; pri vytváraní vlastných platforiem nie je potrebné tento súbor importovať.
