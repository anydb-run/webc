# Plugin til styring af flere konti

Selvstændigt plugin til kontoliste og kontosklift for [Auth](../Auth/); når det ikke er registreret, indlæses [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) og [Scroll](../Scroll/) ikke.

## Brug

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Den valgfrie parameter `renderAvatar(dom, avatar)` bruges til brugerdefineret visning af profilbilleder; hvis den udelades, bruges [Avatar](../Avatar/) som standard.
- Handlingen for genindlogning af afmeldte konti på listen bestemmes dynamisk af de aktuelt registrerede kanaler og tredjepartsplugins.
- Når dette plugin ikke er registreret, går `Auth` direkte til loginformularen og viser hverken kontolisten eller knappen til at vende tilbage til listen.
