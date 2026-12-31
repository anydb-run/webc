# Plugitav sisselogimis- ja konto kesta

`Auth` koordineerib sisselogimise, registreerimise, parooli lähtestamise hüpikaknaid ning sisseehitatud protsesside voogude, kuid ei sisalda ise konkreetseid kanaleid, kolmandate osapoolte platvorme ega kontode loendi rakendust. Oleku haldamine, levitamine ja protokolli konstandid asuvad puhtas skriptimoodulis [user](../user/), konkreetseid võimalusi registreeritakse vajaduse järgi funktsiooniga `use(...)`:

- [AuthAccount](../AuthAccount/): mitme konto loend, vahetamine, väljalogimine ja eemaldamine
- [AuthMail](../AuthMail/): e-posti aadressi ja parooliga sisselogimine, registreerimine ning parooli lähtestamine
- [AuthSms](../AuthSms/): telefoninumbri ja parooliga sisselogimine, SMS-i kinnituskoodiga sisselogimine, registreerimine ning parooli lähtestamine
- [AuthOauth](../AuthOauth/): kolmanda osapoole konto volitusel sisselogimine

## Laadimine ja vahetamine

- Avamisel loetakse paralleelselt kontod ja laaditakse kasutajaliides. Juba olemasoleva konto hetktõmmise korral liigutakse otse vastavasse sammusse.
- Käesoleva sammu vahekaardiriba, alamenüüd ja sisestusväljad laaditakse paralleelselt, kasutades ühist [Load](../Load/). Sisselogimisviisi vahetamisel on juba laaditud vahekaardiriba endiselt kasutatav ning hilinenud tulemused jäetakse pärast sammust lahkumist arvestamata.
- Kolmanda osapoole sisselogimise lubamisel laaditakse volitusnupp ja sisselogimisvorm paralleelselt. Vormi saab kasutada kohe, kui see on valmis; volitusnupu laadimise ebaõnnestumise korral saab seda eraldi uuesti proovida. Ainult siis, kui kasutada saab ainult kolmanda osapoole sisselogimist, kuvab see laadimisviit.
- Mobiiltelefoni maakood, kinnituskood ja lepingu sisu laaditakse vajaduse järgi. Juba laaditud sisselogimisviisi korduval vahetamisel kasutatakse otse vahemällu salvestatud andmeid.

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
