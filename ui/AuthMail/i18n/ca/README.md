# Plugin d'inici de sessió i registre per correu electrònic

Plugin independent de canal de correu electrònic destinat a [Auth](../Auth/), que injecta sota demanda l'inici de sessió amb correu i contrasenya, l'enviament de codis de verificació, el restabliment de contrasenya i el callback del registre.

## Ús

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Els paràmetres es passen per posició: `(login, send?, reset?, signup?)`.
- Si s'omet `send` o `signup`, s'amaga l'accés al registre; si s'omet `login`, `send` o `reset`, s'amaga l'accés al restabliment de contrasenya.
- El component del camp d'entrada de correu [Input](../Input/) només es carrega sota demanda mitjançant `import` dinàmic quan s'obre el formulari de correu.
- En cridar `off()`, es pot desregistrar el plugin en qualsevol moment; la interfície d'Auth actualitza en temps real la barra de navegació i els accessos al registre i al restabliment.
