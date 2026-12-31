# Plugán Logála agus Clárúcháin Ríomhphoist

Plugán neamhspleách cainéil ríomhphoist do [Auth](../Auth/), a chuireann logáil le pasfhocal ríomhphoist, seoladh códanna fíoraithe, athshocrú pasfhocail agus cúlghairm clárúcháin isteach de réir mar is gá.

## Úsáid

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Cuirtear na paraiméadair isteach de réir suímh: `(login, send?, reset?, signup?)`.
- Má fhágtar `send` nó `signup` ar lár, cuirtear an t-ionad clárúcháin i bhfolach; má fhágtar `login`, `send` nó `reset` ar lár, cuirtear an t-ionad athshocraithe pasfhocail i bhfolach.
- Ní lódáiltear an chomhpháirt ionchuir ríomhphoist [Input](../Input/) ach nuair a osclaítear an fhoirm ríomhphoist, trí `import` dinimiciúil de réir mar is gá.
- Trí `off()` a ghairm, féadfar an plugán a dhíchlárú tráth ar bith; nuashonróidh comhéadan Auth an barra nascleanúna agus ionaid chlarú/athshocrú go díreach.
