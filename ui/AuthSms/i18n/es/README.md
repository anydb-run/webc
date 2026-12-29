# Plugin de inicio de sesión con móvil y SMS

Plugin independiente de canal móvil para [Auth](../Auth/), que inyecta bajo demanda el inicio de sesión por SMS, el inicio de sesión con contraseña del móvil, el envío de códigos de verificación, el restablecimiento de contraseña y las devoluciones de llamada del registro.

## Uso

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Los parámetros se pasan por posición: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Ccuando se activan simultáneamente el inicio de sesión con contraseña del móvil y el por SMS, las pestañas superiores cargarán dinámicamente [DropChoice](../DropChoice/) para permitir el cambio entre submétodos.
- Si solo se activa uno de los métodos, no se cargará `DropChoice`.
- [InputPhone](../InputPhone/) solo se carga bajo demanda mediante `import` dinámico cuando se abre el formulario del móvil.
