# Ieslēdzama pieteikšanās un kontu apvalks

`Auth` ir atbildīgs par pieteikšanās, reģistrēšanās un paroles atiestatīšanas uznirstošajiem logiem, kā arī par iekšējo procesu orķestrēšanu; pats par sevi tas nesatur nekādu konkrētu kanālu, trešo pušu platformu vai kontu saraksta īstenojumu. Stāvokļa pārvaldība, paziņojumu izplatīšana un protokola konstantes atrodas tīrā skriptu modulī [user](../user/), bet konkrētās funkcionalitātes tiek reģistrētas pēc vajadzības, izmantojot `use(...)`:

- [AuthAccount](../AuthAccount/): vairāku kontu saraksts, pārslēgšanās, izrakstīšanās un noņemšana
- [AuthMail](../AuthMail/): pieteikšanās ar e-pasta paroli, reģistrēšanās un paroles atiestatīšana
- [AuthSms](../AuthSms/): pieteikšanās ar mobilā tālruņa paroli, pieteikšanās ar īsziņas pārbaudes kodu, reģistrēšanās un paroles atiestatīšana
- [AuthOauth](../AuthOauth/): pieteikšanās, autorizējot trešo pušu kontu

## Ielāde un pārslēgšana

- Atverot, konta dati un saskarne tiek ielādēti paralēli. Ja ir pieejams konta momentuzņēmums, nekavējoties tiek pāriet attiecīgajā darbības solī.
- Pašlaik izmantotā darbības soļa cilnes, apakšizvēlnes un ievades lauki tiek ielādēti paralēli, izmantojot vienu [Load](../Load/). Mainot pieteikšanās veidu, jau ielādētās cilnes joprojām ir izmantojamas; pēc pārejas no darbības soļa nokavētie rezultāti tiek ignorēti.
- Ieslēdzot pieteikšanos ar trešās puses pakalpojumu, autorizācijas poga un pieteikšanās veidlapa tiek ielādētas paralēli. Tiklīdz veidlapa ir pieejama, tajā var sākt ievadīt datus; ja autorizācijas pogas ielāde neizdodas, to var mēģināt atkārtoti. Ja pieejama ir tikai pieteikšanās ar trešās puses pakalpojumu, ielādes paziņojumu parāda tieši tā.
- Tālruņa valsts kods, pārbaudes kods un līguma saturs tiek ielādēti pēc vajadzības. Atkārtoti pārslēdzoties uz jau ielādētu pieteikšanās veidu, tiek izmantots kešatmiņā saglabātais saturs.

## Pamata lietojums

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

- Ja tiek iespējots tikai viens pieteikšanās veids (piemēram, reģistrēts tikai `AuthMail`), augšpusē netiek parādīta pārslēgšanas josla `TabLine`.
- Ja reģistrēšanās vai paroles atiestatīšanai pieejams tikai viens kanāls, pēc noklikšķināšanas tiek atvērts tieši attiecīgais veidlapas logs, izlaižot kanāla izvēles lapu; ja pieejami divi vai vairāki kanāli, tiek parādīta dinamiskā izvēles lapa; ja nav pieejamu kanālu, attiecīgā pieteikšanās iespēja tiek paslēpta.
- Ja `AuthAccount` nav reģistrēts, pēc atvēršanas tiek atvērts tieši pieteikšanās veidlapas logs, un poga atgriezties pie kontu saraksta netiek parādīta.
- Neatkarīgai izolētai instancei izmantojiet `authBind()`, kas atgriež `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demonstrācija un funkcionalitātes pārslēgšana

Demonstrācijas lapā pieejami pieci pārslēgji — “Kontu pārvaldība”, “E-pasts”, “Tālruņa parole”, “Īsziņa” un “Trešo pušu pieteikšanās” —, kas reāllaikā izsauc `use(...)`, lai pārslēgtu reģistrētos spraudņus un pārbaudītu izmaiņas navigācijas joslā, reģistrēšanās/paroles atiestatīšanas kanālu izvēles lapā un kontu sarakstā.
