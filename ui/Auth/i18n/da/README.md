# Pluggable login- og kontoshælle

`Auth` håndterer login, registrering, nulstillings-dialoger for adgangskode samt orkestrering af indlejrede workflow. Den indeholder selv ingen konkrete kanaler, tredjepartspladformer eller konto-listeimplementeringer. Tilstandsstyring, broadcast og protokollkonstanter befinder sig i det rene scriptmodul [user](../user/), og konkrete funktioner registreres efter behov via `use(...)`:

- [AuthAccount](../AuthAccount/): multi-konto-liste, skift, log ud og fjern
- [AuthMail](../AuthMail/): login med e-mail og adgangskode, registrering og nulstilling af adgangskode
- [AuthSms](../AuthSms/): login med mobilnummer og adgangskode, SMS-verificeringskode-login, registrering og nulstilling af adgangskode
- [AuthOauth](../AuthOauth/): login via tredjeparts-kontautorisation

## Indlæsning og skift

- Ved åbning læses kontoer og grænseflade parallelt. Hvis der allerede findes en konto-snapshot, springes direkte til det tilsvarende trin.
- Faneblade, undermenuer og indtastningsfelter for det aktuelle trin indlæses parallelt og deler en fælles [Load](../Load/)-instans. Ved skift af loginmetode kan de allerede indlæste faneblade fortsat bruges, og forsinkede resultater ignoreres efter forladelse af trinnet.
- Ved aktivering af tredjepartslogin indlæses autorisationsknappen og loginformularen parallelt. Når formularen er klar, kan der indtastes, og hvis indlæsningen af autorisationsknappen fejler, kan den genprøves separat. Kun når tredjepartslogin er den eneste tilgængelige metode, vises indlæsningsindikatoren af den.
- Landekode, bekræftelseskode og aftaletekst indlæses efter behov. Ved gentagen skift mellem allerede indlæste loginmetoder genbruges cache direkte.

## Grundlæggende brug

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, agreementUrl)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- Når kun én logindtype er aktiveret (f.eks. kun `AuthMail` registreres), vises der ingen `TabLine`-skiftebjælke øverst.
- Når der kun er én tilgængelig kanal til registrering eller nulstilling af adgangskode, klikkes der direkte ind i den tilhørende formular, og kanalvalgsiden springes over; ved to eller flere kanaler vises en dynamisk valgside; ved ingen tilgængelige kanaler skjules indgangen.
- Når `AuthAccount` ikke er registreret, åbnes login-formularen direkte uden at vise en "Tilbage til konto-liste"-knap.
- Isoleret instans: brug `authBind()`, som returnerer `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demo og funktions-toggle

Demo-siden tilbyder fem toggle-knapper: "Konto-administration", "E-mail", "Mobiladgangskode", "SMS" og "Tredjeparts-login", der i realtid kalder `use(...)` for at skifte de registrerede plugins, til at verificere ændringer i navigationsbjælken, registrations-/nulstillings-kanalvalgsiden og konto-listen.
