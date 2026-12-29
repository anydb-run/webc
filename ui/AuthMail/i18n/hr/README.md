# Dodatak za prijavu i registraciju putem e-pošte

Samostalan dodatak za kanal e-pošte namijenjen [Auth](../Auth/), koji po potrebi ubrizgava prijavu e-poštom s lozinkom, slanje potvrdnih kodova, ponovno postavljanje lozinke i povratni poziv za registraciju.

## Upotreba

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parametri se prenose po redu: `(login, send?, reset?, signup?)`.
- Ako se izostave `send` ili `signup`, skriva se ulaz za registraciju; ako se izostave `login`, `send` ili `reset`, skriva se ulaz za ponovno postavljanje lozinke.
- Komponenta polja za unos e-pošte [Input](../Input/) učitava se po potrebi putem dinamičkog `import` tek kada se otvori obrazac za e-poštu.
- Pozivom `off()` dodatak se može u bilo kojem trenutku deaktivirati, a sučelje Autha ažurirat će navigacijsku traku te ulaze za registraciju i ponovno postavljanje lozinke.
