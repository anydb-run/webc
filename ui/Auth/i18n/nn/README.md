# Pluggbar pålogging og kontoskall

`Auth` har ansvaret for pålogging, registrering, modals for passordnullstilling og integrert prosessstyring, og inneheld sjølv ingen konkrete kanalar, tredjepartsplattformer eller implementasjonar av kontolistar. Tilstandsstyring, breiasting og protokollkonstanter finst i rein skriptmodul [user](../user/), medan konkrete funksjonar blir registrerte etter behov med `use(...)`:

- [AuthAccount](../AuthAccount/): fleirkontoliste, skifte, logge ut og fjerne
- [AuthMail](../AuthMail/): e-postpassord for pålogging, registrering og passordnullstilling
- [AuthSms](../AuthSms/): mobilpassord for pålogging, SMS-verifikasjon, registrering og passordnullstilling
- [AuthOauth](../AuthOauth/): pålogging via tredjepartskonto-autorisasjon

## Lasting og byting

- Ved opning blir konto og grensesnitt lasta parallelt. Dersom det finst ein allereie lagra konto, går ein direkte til det aktuelle trinnet.
- Fanefeltet, undermenyane og inntastingsfelta for det gjeldande trinnet blir lasta parallelt og deler éin [Load](../Load/). Når ein byter innloggingsmåte, kan fanefeltet som er allereie lasta framleis brukast. Etter at ein har forlate trinnet, blir forseinka resultat ignorerte.
- Når innlogging med tredjepart blir slått på, blir autoriseringsknappen og innloggingskjemaet lasta parallelt. Så snart skjemaet er tilgjengeleg, kan ein fylle det ut. Ved lastefeil på autoriseringsknappen kan ein prøve på nytt separat. Berre når innlogging med tredjepart er den einaste tilgjengelege måten, viser han ein lastemelding.
- Landkode for mobiltelefon, stadfestingskode og vilkåra blir lasta etter behov. Dersom ein byter tilbake til ein allereie lasta innloggingsmåte, blir bufringa brukt direkte.

## Grunnleggjande bruk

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

- Når berre éin påloggingsmetode er aktiv (til dømes berre `AuthMail` er registrert), visst det ikkje noko `TabLine`-skifteleie øvst.
- Når det berre er éin tilgjengeleg kanal for registrering eller passordnullstilling, går ein direkte inn i tilhørande sk
- Når `AuthAccount` ikkje er registrert, går opninga direkte til innloggingsskjemaet utan å vise knappen for å gå tilbake til kontolisten.
- Ei uavhengig, isolert instans brukar `authBind()` og returnerer `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demonstrasjon og funksjonsbrytarar

Demonstrasjonssida tilbyr fem brytarar: «Kontostyring», «E-post», «Mobilpassord», «SMS» og «Tredjepartsinnlogging». Dei kallar `use(...)` i sanntid for å veksle mellom registrerte pluginar, for å verifisere endringar i navigasjonsfeltet, valsidene for registrerings-/tilbakestillingskanal og kontolisten.
