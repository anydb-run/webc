# Pluggbar innlogging og konto-skall

`Auth` er ansvarlig for innlogging, registrering, passordgjenoppretting-popups og integrert prosessflyt, og inneholder i seg selv ingen spesifikke kanaler, tredjepartsplattformer eller kontolisteimplementasjoner. Tilstandsstyring, broadcasting og protokollkonstanter ligger i rene skriptmoduler [user](../user/), og konkrete funksjoner registreres etter behov via `use(...)`:

- [AuthAccount](../AuthAccount/): flerkonto-liste, bytte, avlogging og fjerning
- [AuthMail](../AuthMail/): e-postpassord-innlogging, registrering og passordgjenoppretting
- [AuthSms](../AuthSms/): mobilpassord-innlogging, SMS-verifiseringskode-innlogging, registrering og passordgjenoppretting
- [AuthOauth](../AuthOauth/): tredjepartskonto-autorisert innlogging

Når ikke registrert eller det tilsvarende steget ikke er åpnet, lastes ikke `InputPhone`, `DropBar`, `DropChoice`, `ManageList`, `Pop`, `Scroll`, `Avatar`, `TabLine`, `InputCode` eller `BoxMd`. Under lasting vises ensartet [Load](../Load/).

## Grunnleggende bruk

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

- Når kun én innloggingsmetode er aktivert (f.eks. kun `AuthMail` registrert), vises ikke `TabLine`-byttelinjen øverst.
- Når det kun er én tilgjengelig kanal for registrering eller passordgjenoppretting, går man direkte til tilsvarende skjema ved klikk og hopper over kanalvalgtssiden; ved to eller flere kanaler vises dynamisk kanalvalgtsside; ved ingen tilgjengelige kanaler gjemmes inngangen.
- Når `AuthAccount` ikke er registrert, åpnes direkte inn til innloggsskjemaet, og knapp for å gå tilbake til kontolisten vises ikke.
- Uavhengig isolert instans bruker `authBind()`, og returnerer `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demo og funksjonsbrytere

Demoseiden tilbyr fem brytere: «Kontostyring», «E-post», «Mobilpassord», «SMS» og «Tredjepart-innlogging», som i sanntid kaller `use(...)` for å skifte mellom registrerte plugins, for å verifisere endringer i navigasjonslinjen, kanalvalgtssiden for registrering/gjenoppretting og kontolisten.
