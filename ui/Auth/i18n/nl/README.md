# Inwisselbare login- en accounthul

`Auth` is verantwoordelijk voor login, registratie, wachtwoordreset-dialogen en ingebelde workflow-orchestratie, en bevat zelf geen concrete implementaties van kanalen, derdenplatforms of accountlijsten. Staatsbeheer, broadcasts en protocolconstanten bevinden zich in de puur-scriptmodule [user](../user/); specifieke mogelijkheden worden bij nodig gebruik via `use(...)` geregistreerd:

- [AuthAccount](../AuthAccount/): meervoudige accountlijst, wisselen, uitloggen en verwijderen
- [AuthMail](../AuthMail/): e-mailwachtwoordlogin, registratie en wachtwoordreset
- [AuthSms](../AuthSms/): mobiel wachtwoordlogin, SMS-verificatiecode-login, registratie en wachtwoordreset
- [AuthOauth](../AuthOauth/): derdenaccount-autorisatielogin

Als de desbetreffende module niet is geregistreerd of de bijbehorende stap niet is geopend, worden `InputPhone`, `DropBar`, `DropChoice`, `ManageList`, `Pop`, `Scroll`, `Avatar`, `TabLine`, `InputCode` en `BoxMd` niet geladen; tijdens het laden wordt uniform [Load](../Load/) weergegeven.

## Basisgebruik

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

- Als er slechts één loginmethode is ingeschakeld (bijv. alleen `AuthMail` is geregistreerd), wordt bovenin geen `TabLine`-schakelbalk weergegeven.
- Als registratie of wachtwoordreset slechts één beschikbaar kanaal kent, gaat een klik direct naar het bijbehorende formulier en wordt de kanaalkeuzepagina overgeslagen; bij twee of meer kanalen wordt een dynamische keuzepagina getoond; bij geen beschikbaar kanaal is de ingang verborgen.
- Als `AuthAccount` niet is geregistreerd, wordt direct het loginformulier geopend zonder terugknop naar de accountlijst.
- Geïsoleerde instanties gebruiken `authBind()`, wat `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]` retourneert.

## Demo en functionaliteitsschakelaars

De demopagina biedt vijf schakelaars: "Accountbeheer", "E-mail", "Mobiel wachtwoord", "SMS" en "Derdenlogin", die real-time via `use(...)` geregistreerde plugins schakelen ter verificatie van veranderingen in de navigatiebalk, de registratie- en resetkanaalkeuzepagina en de accountlijst.
