# Plugin de inicio de sesión y registro por correo electrónico

Plugin de canal de correo electrónico independiente para [Auth](../Auth/), que inyecta bajo demanda el inicio de sesión con contraseña, el envío de códigos de verificación, el restablecimiento de contraseña y las devoluciones de llamada de registro.

## Uso

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Los parámetros se pasan por posición: `(login, send?, reset?, signup?)`.
- Si se omite `send` o `signup`, se oculta la opción de registro; si se omite `login`, `send` o `reset`, se oculta la opción de restablecimiento de contraseña.
- El componente de campo de entrada de correo electrónico [Input](../Input/) se carga bajo demanda mediante `import` dinámico solo cuando se abre el formulario de correo electrónico.
- Al llamar a `off()`, se puede desactivar este plugin en cualquier momento; la interfaz de Auth actualizará en tiempo real la barra de navegación y las opciones de registro/restablecimiento.
