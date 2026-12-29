# Plugin de xestión de varias contas

Plugin independente de lista e cambio de contas orientado a [Auth](../Auth/); cando non estea rexistrado, non carga [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) nin [Scroll](../Scroll/).

## Uso

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- O parámetro opcional `renderAvatar(dom, avatar)` permite personalizar a renderización dos avatares; se se omite, úsase por defecto [Avatar](../Avatar/).
- A acción de reinicio de sesión das contas pechadas na lista determínase dinamicamente segundo os canles rexistrados actualmente e os plugins de terceiros.
- Cando non estea rexistrado este plugin, `Auth` accede directamente ao formulario de inicio de sesión, sen mostrar a lista de contas nin o botón de volver á lista.
