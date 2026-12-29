# Plugilo por administrado de pluraj kontoj

Sendependa plugilo por listo kaj ŝanĝado de kontoj, celanta [Auth](../Auth/); sen registro ĝi ne ŝargas [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) aŭ [Scroll](../Scroll/).

## Uzo

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- La opcia parametro `renderAvatar(dom, avatar)` permesas personecigi la rendadon de avataroj; se preterlasita, defaŭlte uzas [Avatar](../Avatar/).
- La ago de reensaluto por kontoj jam eligitaj el la listo estas dinamike determinata de la nun registritaj kanaloj kaj triapartaj plugiloj.
- Kiam ĉi tiu plugilo ne estas registrita, `Auth` rekte malfermas la ensalutan formularon, sen montri la kontoliston aŭ la butonon por reveni al ĝi.
