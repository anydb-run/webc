# Inloggning och kontoshell som kan kopplas in och ut

`Auth` ansvarar för inloggning, registrering, lösenordsåterställningspopups och inbäddad flödeskoordinering, och innehåller i sig inga specifika kanaler, tredjepartsplattformar eller implementeringar av kontolistor. Tillståndshantering, sändningar och protokollkonstanter finns i skriptmodulen [user](../user/), och specifik funktionalitet registreras vid behov via `use(...)`:

- [AuthAccount](../AuthAccount/): lista över flera konton, kontoavbytring, utloggning och borttagning
- [AuthMail](../AuthMail/): inloggning med e-post och lösenord, registrering och lösenordsåterställning
- [AuthSms](../AuthSms/): inloggning med mobilnummer och lösenord, inloggning med SMS-verifikationskod, registrering och lösenordsåterställning
- [AuthOauth](../AuthOauth/): inloggning via auktorisering av tredjepartskonton

## Inläsning och växling

- Vid öppning läses kontot och inläsningsskärmen in parallellt. Om en snapshoot av kontot redan finns, gå direkt till det motsvarande steget.
- Flikraden, undermenyn och inmatningsfälten för det aktuella steget laddas in parallellt och de använder samma [Load](../Load/). Vid växling av inloggningsmetod kan den redan inladdade flikraden fortfarande användas, och efter att ha lämnat steget ignoreras sena resultat.
- När tredjepartsinloggning är aktiverad laddas auktoriseringsknappen och inloggningsskärmen in parallellt. Inmatning är möjlig så snart formuläret är tillgängligt, och om laddningen av auktoriseringsknappen misslyckas kan den försökas igen separat. När bara tredjepartsinloggning är tillgänglig visar den inläsningen.
- Ländskoden för mobilnummer, verifieringskoden och avtalstexten laddas in efter behov. Vid upprepad växling till redan inladdade inloggningsmetoder återanvänds cachen direkt.

## Grundläggande användning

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

- När endast en inloggningsmetod aktiveras (till exempel att endast `AuthMail` registreras) visas inte `TabLine`-flikfältet högst upp.
- När det endast finns en tillgänglig kanal för registrering eller lösenordsåterställning går klick direkt till respektive formulär och hoppar över kanalsektionen. Vid två eller flera kanaler visas en dynamisk valsektion. Om inga kanaler är tillgängliga döljs ingången.
- Om `AuthAccount` inte har registrerats öppnas inloggningsformuläret direkt vid start, utan att knappen för att återgå till kontolistan visas.
- En fristående, isolerad instans använder `authBind()` och returnerar `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demo och funktionsbrytare

Demosidan erbjuder fem brytare: »Kontohantering«, »E-post«, »Mobil lösenord«, »SMS« och »Tredjepartssinloggning«, som i realtid anropar `use(...)` för att växla mellan registrerade tillägg, vilket används för att verifiera ändringar i navigeringsfältet, valsektionen för registrerings- och återställningskanaler samt kontolistan.
