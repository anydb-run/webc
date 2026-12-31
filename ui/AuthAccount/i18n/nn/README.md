# Plugin for fleirkontostyring

Eit frittståande plugin for kontoliste og kontobyte retta mot [Auth](../Auth/). Dersom det ikkje er registrert, blir [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) og [Scroll](../Scroll/) ikkje lasta inn.

## Bruk

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Den valfrie parametern `renderAvatar(dom, avatar)` kan brukast for å tilpasse visinga av profilbilete. Dersom han utelatast, blir [Avatar](../Avatar/) brukt som standard.
- Handlinga for pålogging på nytt for kontar som er logga ut i lista, blir avgjord dynamisk ut frå dei kanalane og tredjepartspluginane som er registrerte.
- Dersom dette pluginet ikkje er registrert, går `Auth` direkte til påloggingsskjemaet og viser ikkje kontolista eller knappen for å gå tilbake til lista.
