# Multi-rekeningbeheer-inprop

’n Onafhanklike prop vir rekeninglys en -skakeling, gerig op [Auth](../Auth/); indien nie geregistreer nie, word [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) en [Scroll](../Scroll/) nie gelaai nie。

## Gebruik

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Die opsionele parameter `renderAvatar(dom, avatar)` pas die weergawe van profielfoto’s aan; indien oorgeslaan, word [Avatar](../Avatar/) as verstek gebruik。
- Die heraanmeldingsaksie vir reeds uitgelogte rekeninge in die lys word dinamies bepaal deur die tans geregistreerde kanale en derdepartyprops。
- Wanneer hierdie prop nie geregistreer is nie, gaan `Auth` direk na die aanmeldingsvorm en toon nie die rekeninglys of die terugknoppie nie。
