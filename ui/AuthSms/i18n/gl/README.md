# Plugin de inicio de sesión con teléfono e SMS

Plugin independente de canal telefónico orientado a [Auth](../Auth/), que inxecta segundo requirimentos o inicio de sesión por SMS, o inicio de sesión con contrasinal telefónico, o envío de códigos de verificación, o restablecemento de contrasinal e as devolucións de chamada de rexistro.

## Uso

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Os parámetros pásanse por posición: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Cando se activan simultaneamente o inicio de sesión con contrasinal telefónico e o por SMS, as pestanas superiores cargan dinamicamente, segundo sexa necesario, [DropChoice](../DropChoice/) para permitir cambiar entre os submétodos.
- Cando só se activa un dos métodos, non se carga `DropChoice`.
- [InputPhone](../InputPhone/) só se carga segundo requirimento mediante `import` dinámico cando se abre o formulario do teléfono.
