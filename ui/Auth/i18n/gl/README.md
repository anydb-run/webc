# Encaixe plugable de inicio de sesión e contas

`Auth` encárgase do inicio de sesión, o rexistro, as ventás emerxentes de reapertura de contrasinal e a orquestración de fluxos integrados; por si só non inclúe ningunha canle concreta, plataforma de terceiros nin implementación de listas de contas. A xestión do estado, a difusión e as constantes de protocolo están no módulo de script puro [user](../user/), e as capacidades concretas rexístranse baixo demanda mediante `use(...)`:

- [AuthAccount](../AuthAccount/): listas de varias contas, cambio, saída e eliminación
- [AuthMail](../AuthMail/): inicio de sesión con contrasinal de correo, rexistro e reapertura de contrasinal
- [AuthSms](../AuthSms/): inicio de sesión con contrasinal móbil, inicio de sesión mediante código de verificación por SMS, rexistro e reapertura de contrasinal
- [AuthOauth](../AuthOauth/): inicio de sesión mediante autorización de conta de terceiros

## Carga e cambio

- Ao abrir, lense as contas en paralelo e cárgase a interface. Se xa existe unha instantánea da conta, accédese directamente ao paso correspondente.
- As pestanas, os submenús e os campos de entrada do paso actual cárganse en paralelo e comparten un [Load](../Load/). Ao cambiar o método de inicio de sesión, as pestanas xa cargadas seguen siendo operativas; despois de saír do paso, ignoranse os resultados tardíos.
- Cando se activa o inicio de sesión de terceiros, cárganse en paralelo o botón de autorización e o formulario de inicio de sesión. En canto o formulario estea dispoñible, pódese introducir o contido; se a carga do botón de autorización falla, pódese reintentar por separado. Só cando estenda dispoñible o inicio de sesión de terceiros, é el o que mostra o indicador de carga.
- O código de área do móbil, o código de verificación e o contido do acordo cárganse segundo sexa necesario. Ao cambiar repetidamente entre métodos de inicio de sesión xa cargados, reutilízase directamente a caché.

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

- Cando só se activa un método de inicio de sesión (por exemplo, rexistrando unicamente `AuthMail`), na parte superior non se mostra a barra de alternancia `TabLine`.
- Cando só haxa unha canle dispoñible para rexistro ou reapertura de contrasinal, ao facer clic accédese directamente ao formulario correspondente, omitindo a páxina de selección de canles; cando haxa dúas ou máis canles, móstrase unha páxina de selección dinámica; cando non haxa canles dispoñibles, ocúltase a entrada.
- Cando `AuthAccount` non estea rexistrado, ao abrirse accédese directamente ao formulario de inicio de sesión, sen mostrar o botón para volver á lista de contas.
- As instancias illadas e independentes usan `authBind()`, que devolve `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demostración e interruptores de funcionalidades

A páxina de demostración ofrece cinco interruptores: «Xestión de contas», «Correo», «Contrasinal móbil», «SMS» e «Inicio de sesión de terceiros». Permiten invocar en tempo real `use(...)` para alternar os complementos rexistrados, empregados para verificar os cambios na barra de navegación, na páxina de selección de canles de rexistro/reapertura e na lista de contas.
