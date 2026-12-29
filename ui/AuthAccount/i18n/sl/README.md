# Vtičnik za upravljanje več računov

Samostojen vtičnik za seznam in preklop računov, namenjen [Auth](../Auth/). Če ni registriran, se ne naložijo [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) in [Scroll](../Scroll/).

## Uporaba

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Neobvezni parameter `renderAvatar(dom, avatar)` omogoča prilagoditev prikaza avatarjev; če je izpuščen, se privzeto uporabi [Avatar](../Avatar/).
- Dejanje ponovne prijave za račune, od katerih je bila izvedena odjava, se v seznamu dinamično določi na podlagi trenutno registriranih kanalov in vtičnikov tretjih oseb.
- Če ta vtičnik ni registriran, `Auth` preklopi neposredno na prijavno obrazec in ne prikaže seznama računov niti gumba za vrnitev.
