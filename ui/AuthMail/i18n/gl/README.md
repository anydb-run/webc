# Plugin de inicio de sesión e rexistro por correo electrónico

Plugin independente de canal de correo electrónico orientado a [Auth](../Auth/), que inxecciona segundo as necesidades o inicio de sesión con contrasinal de correo, o envío de códigos de verificación, o restablecemento de contrasinal e as devolucións de chamada do rexistro.

## Uso

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Os parámetros pásanse por posición: `(login, send?, reset?, signup?)`.
- Cando se omite `send` ou `signup`, ocúltase a opción de rexistro; cando se omite `login`, `send` ou `reset`, ocúltase a opción de restablecemento de contrasinal.
- O compoñente do campo de correo electrónico [Input](../Input/) só se carga baixo demanda mediante `import` dinámico cando se abre o formulario de correo electrónico.
- Chamando a `off()` pódese desactivar este plugin en calquera momento; a interface de Auth actualizarase en tempo real a barra de navegación e as opcións de rexistro/restablecemento.
