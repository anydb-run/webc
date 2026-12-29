# Doplnok pre prihlásenie a registráciu e-mailom

Samostatný doplnok e-mailového kanála určený pre [Auth](../Auth/), ktorý podľa potreby pridáva prihlásenie e-mailom a heslom, odosielanie overovacích kódov, obnovenie hesla a spätné volania pri registrácii.

## Použitie

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parametre sa odovzdávajú v tomto poradí: `(login, send?, reset?, signup?)`.
- Ak sa vynechá `send` alebo `signup`, skryje sa možnosť registrácie; ak sa vynechá `login`, `send` alebo `reset`, skryje sa možnosť obnovenia hesla.
- Komponent textového poľa e-mailu [Input](../Input/) sa načíta podľa potreby pomocou dynamického `import` až pri otvorení formulára e-mailu.
- Pomocou `off()` možno doplnok kedykoľvek odinštalovať; rozhranie Auth potom v reálnom čase aktualizuje navigačnú lištu a možnosti registrácie či obnovenia hesla.
