# Viðbót fyrir stjórnun fleiri reikninga

Sjálfstæð reikningalista- og skiptiviðbót fyrir [Auth](../Auth/). Ef enginn reikningur er skráður eru [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) og [Scroll](../Scroll/) ekki hlaðin inn.

## Notkun

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Valkosturinn `renderAvatar(dom, avatar)` gerir kleift að sérsníða sýn notendamyndarinnar; ef stikunin er sleppt er [Avatar](../Avatar/) sjálfgefið notað.
- Hvað endurskráningsaðgerð skal framkvæma fyrir reikninga sem þegar hafa skráð sig út á listanum er ákvarðað af þeim innskráningarsmíðum og þriðja aðila viðbótum sem eru skráðar á hverjum tíma.
- Ef þessi viðbót er ekki skráð fer `Auth` beint í innskráningareyðublaðið án þess að sýna reikningalista eða hnapp sem lýtir aftur á listann.
