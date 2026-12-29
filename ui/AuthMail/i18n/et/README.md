# E-posti sisselogimise ja registreerimise pistikprogramm

[Auth](../Auth/) jaoks mõeldud eraldiseisev e-posti kanalipistikprogramm, mis vajaduse korral süstitab e-posti parooliga sisselogimise, kontrollkoodi saatmise, parooli lähtestamise ja registreerimise tagasisündmuse.

## Kasutamine

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parameetrid edastatakse positsiooni järgi: `(login, send?, reset?, signup?)`.
- Kui `send` või `signup` jäetakse välja, peidetakse registreerimisvõimalus; kui `login`, `send` või `reset` jäetakse välja, peidetakse parooli lähtestamise võimalus.
- E-posti sisestusvälja komponent [Input](../Input/) laaditakse dünaamilise `import`-iga vajaduse korral alles siis, kui e-posti vorm avatakse.
- `off()` kutsumine tühistab selle pistikprogrammi igal ajal; Auth'i kasutajaliides uuendab navigeerimisriba ning registreerimis- ja lähtestamisvõimalusi reaalajas.
