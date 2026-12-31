# Shtojcë për menaxhimin e llogarive të shumta

Një shtojcë e pavarur për listën e llogarive dhe ndërrimin midis tyre, e orientuar ndaj [Auth](../Auth/); kur nuk ka llogari të regjistruara, nuk ngarkon [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) as [Scroll](../Scroll/).

## Përdorimi

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Parametri opsional `renderAvatar(dom, avatar)` lejon personalizimin e paraqitjes së avatarëve; nëse lëpas, përdoret si parazgjedhje [Avatar](../Avatar/).
- Veprimi i ribashkimit për llogaritë të cilat kanë dalë nga lista përcaktohet dinamikisht nga kanalet aktualisht të regjistruara dhe shtojcat e palëve të treta.
- Kur kjo shtojcë nuk është regjistruar, `Auth` hyn drejtpërdrejt në formularin e hyrjes, pa shfaqur listën e llogarive as butonin për t'u kthyer te lista.
