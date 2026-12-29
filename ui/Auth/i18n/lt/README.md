# Išimamo prisijungimo ir paskyrų apvalkalas

`Auth` atsakinga už prisijungimą, registraciją, slaptažodžio atstatymo dialogo langelį ir integruotų procesų orkestraciją, pats nekuria jokių konkrečių kanalų, trečiųjų šalių platformų ar paskyrų sąrašo implementacijų. Būsena, transliacija ir protokolo konstantos yra gryname modulyje [user](../user/), konkretūs gebėjimai registruojami pagal poreikį per `use(...)`:

- [AuthAccount](../AuthAccount/): kelių paskyrų sąrašas, perjungimas, atjungimas ir šalinimas
- [AuthMail](../AuthMail/): el. pašto slaptažodžio prisijungimas, registracija ir slaptažodžio atstatymas
- [AuthSms](../AuthSms/): mobiliųjų slaptažodžio prisijungimas, SMS patvirtinimo kodu prisijungimas, registracija ir slaptažodžio atstatymas
- [AuthOauth](../AuthOauth/): trečiųjų šalių paskyrų autorizacija prisijungimui

Kai atitinkamas žingsnis neregistruotas arba neatidarytas, `InputPhone`, `DropBar`, `DropChoice`, `ManageList`, `Pop`, `Scroll`, `Avatar`, `TabLine`, `InputCode` ir `BoxMd` neiškraunami, įkrovimo metu vieningai rodomas [Load](../Load/).

## Pagrindinis naudojimas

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

- Aktyvinti tik vieną prisijungimo būdą (pvz., registruoti tik `AuthMail`) viršuje nerodoma `TabLine` perjungimo juosta.
- Registracijos ar slaptažodžio atstatymo metu, jei turimas tik vienas kanalas, paspaudus tiesiai einama į atitinkamą formą, praleidžiant kanalo pasirinkimo puslapį; esant dviem ar daugiau kanalų rodomas dinaminis pasirinkimo puslapis; neturint jokio kanalo įėjimas paslėpiamas.
- Neregistruoti `AuthAccount` atidarius tiesiai einama į prisijungimo formą, nerodomas grįžimo į paskyrų sąrašo mygtukas.
- Atskiram izoliuotam instancijai naudojamas `authBind()`, grąžinamas `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demonstracija ir gebėjimų jungikliai

Demonstracijos puslapis siūlo penkis jungiklius: „Paskyrų valdymas", „El. paštas", „Mobiliojo slaptažodis", „SMS", „Trečiųjų šalių prisijungimas". Realu laiku skambinant `use(...)` perjungiami užregistruoti papildiniai, skirti navigacijos juostos, registracijos/atstatymo kanalo pasirinkimo puslapio ir paskyrų sąrašo pokyčių patikrinimui.
