# Derdeparty-outorisasie-inlogprop

’n Onafhanklike derdeparty-rekening-inlogprop vir [Auth](../Auth/) wat outorisasie-terugroeie en platformlyste op aanvraag inspuit, en [DropBar](../DropBar/) dinamies laai wanneer die inlogvorm oopgemaak word.

## Gebruik

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parameters word volgens posisie oorgegee: `(authorize, provider_li)`.
- Elke item se formaat is `[Vertoonnaam, CSS-klassnaam, platform se numerieke ID]`; die ID moet `1` tot `8` ontduik.
- `provider_li.js` het nege algemeen gebruikte platforms met ooreenstemmende ikoonstyle ingebou; by aangepaste platforms hoef hierdie lêer nie geïmporteer te word nie.
