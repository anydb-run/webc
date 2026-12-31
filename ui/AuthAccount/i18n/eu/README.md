# Kontu anitzen kudeaketa plugina

[Auth](../Auth/)-rentzako kontu-zerrenda eta -txandaketa plugina independentea; erregistratu gabe dagoenean, ez ditu [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) eta [Scroll](../Scroll/) kargatzen.

## Erabilera

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- `renderAvatar(dom, avatar)` parametro aukeragarriarekin avatarren errendatzea pertsonaliza daiteke; ez bada zehazten, [Avatar](../Avatar/) erabiltzen da lehenetsita.
- Zerrendan saioa itxi duten kontuen berriz saioa hasteko ekintza, uneoro erregistratutako kanal eta hirugarrenen pluginek zehazten dute dinamikoki.
- Plugina hau erregistratu gabe badago, `Auth`-k zuzenean saioa hasteko formularioa erakusten du, eta ez du kontu-zerrendarik ezta zerrendara itzultzeko botoirik erakusten.
