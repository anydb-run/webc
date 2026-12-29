# Mitme konto haldamise pistikprogramm

[Auth](../Auth/) suunatud iseseisev kontode loendi ja vahetamise pistikprogramm; registreerimata olekus ei laadita [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) ega [Scroll](../Scroll/).

## Kasutamine

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Valikuline parameeter `renderAvatar(dom, avatar)` võimaldab kohandada avatarite kuvamist; puudumise korral kasutatakse vaikimisi [Avatar](../Avatar/).
- Loendis olevate väljalogitud kontode taassisselogimistoimingut määrab dünaamiliselt praegu registreeritud kanal ja kolmandate osapoolte pistikprogrammid.
- Kui see pistikprogramm pole registreeritud, läheb `Auth` otse sisselogimisvormi ega kuva kontode loendit ega tagasipöördumisnuppu.
