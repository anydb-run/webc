# Plugin pro přihlášení a registraci e-mailem

Samostatný plugin pro e-mailový kanál určený pro [Auth](../Auth/), který podle potřeby přidává přihlášení e-mailem a heslem, odesílání ověřovacích kódů, resetování hesla a zpětné volání registrace.

## Použití

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parametry se předávají podle pozice: `(login, send?, reset?, signup?)`.
- Je-li vynechan `send` nebo `signup`, skryje se možnost registrace; je-li vynechan `login`, `send` nebo `reset`, skryje se možnost resetování hesla.
- Komponenta vstupního pole e-mailu [Input](../Input/) se načte podle potřeby pomocí dynamického `import` až při otevření e-mailového formuláře.
- Příkazem `off()` lze tento plugin kdykoli odregistrovat; rozhraní Auth pak aktualizuje v reálném čase navigační lištu i možnosti registrace a resetování.
