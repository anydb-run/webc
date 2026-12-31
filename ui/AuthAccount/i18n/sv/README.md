# Plugin för hantering av flera konton

Ett fristående plugin för kontolista och kontoväxling riktat mot [Auth](../Auth/). Om pluginet inte är registrerat laddas inte [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) eller [Scroll](../Scroll/).

## Användning

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Den valfria parametern `renderAvatar(dom, avatar)` anpassar renderingen av profilbilder. Om den utelämnas används [Avatar](../Avatar/) som standard.
- Åtgärden för att logga in igen på ett konto som har loggats ut från listan bestäms dynamiskt av de kanaler och tredjepartsplugins som för närvarande är registrerade.
- Om detta plugin inte är registrerat går `Auth` direkt till inloggningsformuläret och visar inte kontolistan eller knappen för att återgå till listan.
