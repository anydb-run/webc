# Modulaire aanmeld- en rekeningomhulsel

`Auth` is verantwoordelik vir aanmelding, registrasie, wagwoordhersteldialoge en ingeboude vloeiregeling; dit bevat self geen spesifieke kanale, derdeparty-platforme of rekeninglys-implementasies nie. Toestandsbeheer, uitsendings en protokolkonstantes is in die suiwer skriptmodule [user](../user/) geleë; spesifieke vermoëns word na versoek via `use(...)` geregistreer:

- [AuthAccount](../AuthAccount/): meerrekeninglys, omskakeling, uitlog en verwydering
- [AuthMail](../AuthMail/): e-poswagwoord-aanmelding, registrasie en wagwoordherstel
- [AuthSms](../AuthSms/): foonwagwoord-aanmelding, SMS-verifikasiekode-aanmelding, registrasie en wagwoordherstel
- [AuthOauth](../AuthOauth/): derdeparty-rekeninggeweraamde aanmelding

As die plugin nie geregistreer is of die ooreenkommende stap nie oop is nie, word `InputPhone`, `DropBar`, `DropChoice`, `ManageList`, `Pop`, `Scroll`, `Avatar`, `TabLine`, `InputCode` en `BoxMd` nie gelaai nie; tydens laai word [Load](../Load/) uniform vertoon.

## Basiese gebruik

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

- Wanneer slegs een aanmeldingmetode aktief is (byvoorbeeld slegs `AuthMail` geregistreer), word die `TabLine`-skakelbak bo-aan nie vertoon nie.
- Wanneer registrasie of wagwoordherstel slegs een beskikbare kanaal het, word na die ooreenkommende formularium gegaan by klik, en die kanalekeurblad word oorskakel; met twee of meer kanale word 'n dinamiese keurblad vertoon; sonder beskikbare kanale word die ingang verberg.
- Wanneer `AuthAccount` nie geregistreer is nie, word na die aanmeldingformularium gegaan by oopmaak, en die terug-na-rekeninglys-knoppie word nie vertoon nie.
- Onafhanklike geïsoleerde instansies gebruik `authBind()` en keer `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]` terug.

## Demos en vermoenskakels

Die demoblyksel bied vyf skakels: 「Rekeningbeheer」, 「E-pos」, 「Foonwagwoord」, 「SMS」, 「Derdeparty-aanmelding」, wat `use(...)` in reële tyd aanroep om geregistreerde plugins te skakel, om veranderinge in die navigasiebalk, registrasie/herstel-kanalekeurbladsels en rekeninglys te verifieer.
