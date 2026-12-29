# Plugin de autentificare prin platforme terțe

Plugin independent de autentificare prin conturi terțe, destinat componentei [Auth](../Auth/); injectează la cerere callback-uri de autorizare și liste de platforme și încarcă dinamic [DropBar](../DropBar/) la deschiderea formularului de autentificare.

## Utilizare

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parametrii se transmit pe poziție: `(authorize, provider_li)`.
- Fiecare element are formatul `[Nume afișat, Clasă CSS, ID numeric al platformei]`; ID-ul trebuie să evite valorile de la `1` la `8`.
- `provider_li.js` include nouă platforme frecvent utilizate, împreună cu stilurile pentru pictogramele aferente; în cazul platformelor personalizate, acest fișier nu este necesar.
