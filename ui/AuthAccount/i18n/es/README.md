# Plugin de gestión de múltiples cuentas

Plugin independiente de lista y conmutación de cuentas para [Auth](../Auth/); cuando no hay registros, no carga [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) ni [Scroll](../Scroll/).

## Uso

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- El parámetro opcional `renderAvatar(dom, avatar)` permite personalizar el renderizado del avatar; al omitirlo, se usa [Avatar](../Avatar/) por defecto.
- La acción de reautenticación para las cuentas que han cerrado sesión en la lista se determina dinámicamente según los canales y plugins de terceros registrados en el momento.
- Si este plugin no está registrado, `Auth` pasa directamente al formulario de inicio de sesión, sin mostrar la lista de cuentas ni el botón para volver a ella.
