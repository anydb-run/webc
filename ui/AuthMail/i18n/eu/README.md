# Posta elektronikoko saio-hasiera eta erregistro-plugina

[Auth](../Auth/)-rentzako posta elektronikoko kanal independentearen plugina da; beharren arabera, pasahitzarekin saio-hasiera, egiaztapen-kodeak bidaltzea, pasahitza berrezartzea eta erregistroaren itzulera-keak txertatzen ditu.

## Erabilera

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parametroak posizioaren arabera pasatzen dira: `(login, send?, reset?, signup?)`.
- `send` edo `signup` kanporatzen badira, erregistro-sarrera ezkutatzen da; `login`, `send` edo `reset` kanporatzen badira, pasahitza berrezartzeko sarrera ezkutatzen da.
- Posta elektronikoko sarrera-koadroaren [Input](../Input/) osagaia, posta elektronikoko formularioa irekitzean bakarri kargatzen da behar direnean, `import` dinamikoen bidez.
- `off()` deituz, edozein unetan desaktiba daiteke plugina; Auth interfazeak nabigazio-barra eta erregistro/pasahitza berrezartzeko sarrerak une berean eguneratzen ditu.
