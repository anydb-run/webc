# Caparazón plug-in de inicio de sesión y de cuenta

`Auth` se encarga de las ventanas emergentes y del flujo integrado de inicio de sesión, registro y restablecimiento de contraseña, sin incluir ninguna implementación concreta de canal, plataforma de terceros ni lista de cuentas. La gestión de estado, la difusión y las constantes de protocolo se encuentran en el módulo de script puro [user](../user/), y las capacidades específicas se registran bajo demanda mediante `use(...)`:

- [AuthAccount](../AuthAccount/): lista de múltiples cuentas, cambio, salida y eliminación
- [AuthMail](../AuthMail/): inicio de sesión con correo y contraseña, registro y restablecimiento de contraseña
- [AuthSms](../AuthSms/): inicio de sesión con teléfono y contraseña, inicio de sesión con código SMS, registro y restablecimiento de contraseña
- [AuthOauth](../AuthOauth/): inicio de sesión mediante autorización de cuenta de terceros

Cuando no hay registro o el paso correspondiente no está abierto, no se cargan `InputPhone`, `DropBar`, `DropChoice`, `ManageList`, `Pop`, `Scroll`, `Avatar`, `TabLine`, `InputCode` ni `BoxMd`; durante el proceso de carga se muestra de forma uniforme [Load](../Load/).

## Uso básico

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, agreementUrl)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- Al habilitar solo un método de inicio de sesión (por ejemplo, registrar únicamente `AuthMail`), no se muestra la barra de conmutación `TabLine` en la parte superior.
- Cuando el registro o el restablecimiento de contraseña tiene solo un canal disponible, al hacer clic se entra directamente al formulario correspondiente, omitiendo la página de selección de canal; con dos o más canales se muestra una página de selección dinámica; si no hay canales disponibles, se oculta la entrada.
- Si no se ha registrado `AuthAccount`, al abrir se entra directamente al formulario de inicio de sesión, sin mostrar el botón de volver a la lista de cuentas.
- Para instancias aisladas independientes, se usa `authBind()`, que devuelve `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demostración y conmutadores de capacidad

La página de demostración ofrece cinco conmutadores: «Gestión de cuentas», «Correo», «Teléfono y contraseña», «SMS» e «Inicio de sesión de terceros», que invocan `use(...)` en tiempo real para alternar los plugins registrados, a fin de verificar los cambios en la barra de navegación, la página de selección de canal de registro/restablecimiento y la lista de cuentas.
