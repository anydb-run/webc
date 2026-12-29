# Többfiókos kezelő bővítmény

Az [Auth](../Auth/) számára készült önálló fiókjegyzék- és váltóbővítmény; regisztráció hiányában nem tölti be a [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) és [Scroll](../Scroll/) modulokat.

## Használat

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- A `renderAvatar(dom, avatar)` opcionális paraméterrel testre szabható az avatarok megjelenítése; elhagyása esetén alapértelmezés szerint az [Avatar](../Avatar/) kerül alkalmazásra.
- A listában szereplő kijelentkezett fiókok újbóli bejelentkezési műveletét dinamikusan a jelenleg regisztrált csatornák és harmadik féltől származó bővítmények határozzák meg.
- Ha ez a bővítmény nincs regisztrálva, az `Auth` közvetlenül a bejelentkezési űrlapra lép, és nem jeleníti meg a fiókjegyzéket, illetve a vissza gombot.
