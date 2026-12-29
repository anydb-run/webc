# E-mailes bejelentkezési és regisztrációs bővítmény

Az [Auth](../Auth/) rendszerhez készült önálló e-mail csatornabővítmény, amely igény szerint beépíti az e-mail-címen és jelszavon alapuló bejelentkezést, az ellenőrző kódok küldését, a jelszó-visszaállítást, valamint a regisztrációs visszahívást.

## Használat

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- A paramétereket pozíció szerint kell átadni: `(login, send?, reset?, signup?)`.
- Ha a `send` vagy a `signup` elmarad, a regisztrációs lehetőség elrejtésre kerül; ha a `login`, a `send` vagy a `reset` elmarad, a jelszó-visszaállítási lehetőség elrejtésre kerül.
- Az e-mail-cím beviteli mezőjét kezelő [Input](../Input/) komponens csak az e-mail űrlap megnyitásakor kerül dinamikus `import` segítségével igény szerint betöltésre.
- A `off()` hívásával a bővítmény bármikor eltávolítható; az Auth-felület valós időben frissíti a navigációs sávot, valamint a regisztrációs és jelszó-visszaállítási lehetőségeket.
