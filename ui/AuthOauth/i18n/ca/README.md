# Plugin d'inici de sessió per autorització de tercers

Plugin independent d'inici de sessió amb comptes de tercers destinat a [Auth](../Auth/), que injecta el callback d'autorització i la llista de plataformes segons calgui, i que carrega dinàmicament [DropBar](../DropBar/) quan s'obre el formulari d'inici de sessió.

## Ús

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Els paràmetres es passen per posició: `(authorize, provider_li)`.
- Cada element ha d'estar en el format `[显示名称, CSS 类名, 平台数字 ID]`; l'ID ha d'evitar els valors de `1` a `8`.
- `provider_li.js` inclou nou plataformes d'ús habitual amb els estils d'icones associats; si es defineixen plataformes personalitzades, no cal importar aquest fitxer.
