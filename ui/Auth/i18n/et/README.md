# Plugitav sisselogimis- ja konto kesta

`Auth` koordineerib sisselogimise, registreerimise, parooli lähtestamise hüpikaknaid ning sisseehitatud protsesside voogude, kuid ei sisalda ise konkreetseid kanaleid, kolmandate osapoolte platvorme ega kontode loendi rakendust. Oleku haldamine, levitamine ja protokolli konstandid asuvad puhtas skriptimoodulis [user](../user/), konkreetseid võimalusi registreeritakse vajaduse järgi funktsiooniga `use(...)`:

- [AuthAccount](../AuthAccount/): mitme konto loend, vahetamine, väljalogimine ja eemaldamine
- [AuthMail](../AuthMail/): e-posti aadressi ja parooliga sisselogimine, registreerimine ning parooli lähtestamine
- [AuthSms](../AuthSms/): telefoninumbri ja parooliga sisselogimine, SMS-i kinnituskoodiga sisselogimine, registreerimine ning parooli lähtestamine
- [AuthOauth](../AuthOauth/): kolmanda osapoole konto volitusel sisselogimine

Kui vastav samm pole registreeritud või sisse lülitatud, ei laadita komponente `InputPhone`, `DropBar`, `DropChoice`, `ManageList`, `Pop`, `Scroll`, `Avatar`, `TabLine`, `InputCode` ega `BoxMd`; laadimise ajal kuvatakse ühtselt [Load](../Load/).

## Põhikasutus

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

- Kui on lubatud ainult üks sisselogimisviis (näiteks registreeritakse üksnes `AuthMail`), ei kuvata üleval vahetusribas `TabLine`.
- Kui registreerimiseks või parooli lähtestamiseks on saadaval ainult üks kanal, viiakse klõpsamisel otse vastavale vormile, jättes kanalivaliku lehe vahele; kahe või enama kanali korral kuvatakse dünaamiline valikuleht; saadavate kanalite puudumisel peidetakse sissepääs.
- Kui `AuthAccount` pole registreeritud, avaneb rakendus otse sisselogimisvormi ja ei kuvata nuppu naasmiseks konto loendisse.
- Korrapäratult isoleeritud instantsi jaoks kasutatakse funktsiooni `authBind()`, mis tagastab `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demos ja funktsioonilülitid

Demos lehel on viis lülitit: „Kontohaldus", „E-post", „Telefoninumber ja parool", „SMS" ning „Kolmanda osapoole sisselogimine". Need kutsuvad reaalajas esile funktsiooni `use(...)` registreeritud pistikprogrammide vahetamiseks, et kontrollida navigeerimisriba, registreerimise/parooli lähtestamise kanalivaliku lehe ning konto loendi muutumist.
