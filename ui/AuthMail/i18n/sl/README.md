# Vtičnik za prijavo in registracijo z e-pošto

Samostojen vtičnik za e-poštni kanal, namenjen sistemu [Auth](../Auth/), ki po potrebi doda prijavo z geslom prek e-pošte, pošiljanje potrditvenih kod, ponastavitev gesla in povratne klice ob registraciji.

## Uporaba

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parametre je treba predati po vrstnem redu: `(login, send?, reset?, signup?)`.
- Če `send` ali `signup` izpustite, se skrije možnost registracije; če izpustite `login`, `send` ali `reset`, se skrije možnost ponastavitve gesla.
- Komponenta polja za vnos e-pošte [Input](../Input/) se naloži po potrebi z dinamičnim `import` šele ob odprtju obrazca za e-pošto.
- S klicem `off()` lahko vtičnik kadar koli razveljavite; vmesnik Auth bo takoj posodobil navigacijsko vrstico ter možnosti registracije in ponastavitve gesla.
