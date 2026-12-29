# Plugin de gestió de múltiples comptes

Plugin independent per a [Auth](../Auth/) que gestiona la llista de comptes i el canvi entre ells; si no està registrat, no carrega [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) ni [Scroll](../Scroll/).

## Ús

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- El paràmetre opcional `renderAvatar(dom, avatar)` permet personalitzar el renderitzat de l'avatar; si s'omet, s'utilitza per defecte [Avatar](../Avatar/).
- L'acció de reiniciar la sessió per a un compte desconnectat a la llista es determina dinàmicament segons els canals actualment registrats i els plugins de tercers.
- Si aquest plugin no està registrat, `Auth` passa directament al formulari d'inici de sessió, sense mostrar ni la llista de comptes ni el botó per tornar a la llista.
