# Kromprogramo por ensaluto kaj registro per retpoŝto

Sendependa kromprogramo por retpoŝta kanalo destinita al [Auth](../Auth/), kiu laŭbezone enigas ensaluton per retpoŝta pasvorto, sendadon de kontrolkodoj, pasvortrestarigon kaj revenvokojn por registrado.

## Uzo

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parametroj estas transdonataj laŭ pozicio: `(login, send?, reset?, signup?)`.
- Se `send` aŭ `signup` estas preterlasitaj, la ensalutpunkto por registrado estas kaŝita; se `login`, `send` aŭ `reset` estas preterlasitaj, la ensalutpunkto por pasvortrestarigo estas kaŝita.
- La komponento por la retpoŝta eniga kampo [Input](../Input/) estas ŝargata laŭbezone per dinamika `import` nur kiam la retpoŝta formularo estas malfermita.
- Per voko al `off()` oni povas iom ajn nuligi ĉi tiun kromprogramon; la interfaco de Auth tuj ĝisdatigos la navigilon kaj la ensalutpunktojn por registrado kaj pasvortrestarigo.
