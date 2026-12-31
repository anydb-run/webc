# Plugin pro přihlašování prostřednictvím autorizace třetí strany

Samostatný plugin pro přihlašování pomocí účtů třetích stran určený pro [Auth](../Auth/). Podle potřeby vkládá zpětné volání autorizace a seznam platforem a při otevření přihlašovacího formuláře dynamicky načítá [DropBar](../DropBar/).

## Použití

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parametry se předávají podle pozice: `(authorize, provider_li)`.
- Každá položka má formát `[zobrazovaný název, název třídy CSS, číselné ID platformy]`. ID nesmí být v rozsahu `1` až `8`.
- `provider_li.js` obsahuje devět běžně používaných platforem a odpovídající styly ikon; při vytváření vlastních platforem není nutné tento soubor importovat.
