# Kelių paskyrų valdymo papildinys

Nepriklausomas paskyrų sąrašo ir perjungimo papildinys, skirtas [Auth](../Auth/). Paskyrai nebuvo registruojant, [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) ir [Scroll](../Scroll/) neįkeliami.

## Naudojimas

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Nepasirenkamas parametras `renderAvatar(dom, avatar)` leidžia pasirinktinai atvaizduoti avatarus; jo neįtraukus, pagal nutylėjimą naudojamas [Avatar](../Avatar/).
- Veiksmą, atliekamą iš naujo prisijungiant prie sąraše esančios išjungtos paskyros, dinamiškai lemia šiuo metu registruotas kanalas ir trečiųjų šalių papildiniai.
- Nesant šio papildinio registracijos, `Auth` pereina tiesiai prie prisijungimo formos, nerodydamas paskyrų sąrašo ir grįžimo į sąrašą mygtuko.
