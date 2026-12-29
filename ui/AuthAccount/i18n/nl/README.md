# Plugin voor het beheren van meerdere accounts

Een onafhankelijke plugin voor accountlijsten en het wisselen van accounts voor [Auth](../Auth/). Zolang deze niet is geregistreerd, worden [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) en [Scroll](../Scroll/) niet geladen.

## Gebruik

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Met de optionele parameter `renderAvatar(dom, avatar)` kunt u het renderen van avatars aanpassen; als deze wordt weggelaten, wordt standaard [Avatar](../Avatar/) gebruikt.
- De actie om opnieuw in te loggen op een account dat de lijst heeft verlaten, wordt dynamisch bepaald door de momenteel geregistreerde kanalen en externe plugins.
- Wanneer deze plugin niet is geregistreerd, opent `Auth` direct het inlogformulier en worden de accountlijst en de knop om terug te keren naar de lijst niet weergegeven.
