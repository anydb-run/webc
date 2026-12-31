# Plugin for administrering av flere kontoer

Et uavhengig plugin for kontooversikt og kontoveksling for [Auth](../Auth/). Er pluginet ikke registrert, lastes ikke [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) eller [Scroll](../Scroll/).

## Bruk

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Det valgfrie parameteret `renderAvatar(dom, avatar)` lar deg tilpasse hvordan profilbilder vises. Uteslattes det, brukes [Avatar](../Avatar/) som standard.
- For kontoer som er logget ut i oversikten, bestemmes påloggingshandlingen dynamisk av de for øyeblikket registrerte kanalene og tredjepartspluginene.
- Hvis dette pluginet ikke er registrert, går `Auth` direkte til innloggingsskjemaet og viser hverken kontooversikt eller knappen for å gå tilbake til listen.
