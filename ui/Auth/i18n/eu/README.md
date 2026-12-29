# Logatze- eta kontu-kanpo-egitura plugagarria

`Auth`-ek logatzea, erregistratzea, pasahitz berrezarpen dialogotxoak eta barne prozesu orkestrazioa kudeatzen ditu, eta ez du bideratzaile zehatzik, hirugarrenen plataforma zehatzik edo kontu-zerrenda inplementazio zehatzik barnean. Egoera kudeaketa, zabalpena eta protokolo konstanteak [user](../user/) script puru moduluan daude; gaitasun zehatzak `use(...)` bidez behar direnean erregistratzen dira:

- [AuthAccount](../AuthAccount/): kontu anitzeko zerrenda, trukatzea, irteera eta ezabatzea
- [AuthMail](../AuthMail/): e-posta pasabihitz logatzea, erregistratzea eta pasahitz berrezarpena
- [AuthSms](../AuthSms/): telefono pasabihitz logatzea, SMS kode egiaztapen bidez logatzea, erregistratzea eta pasahitz berrezarpena
- [AuthOauth](../AuthOauth/): hirugarrenen kontuen baimen logatzea

Erregistratu gabe edo urrats dagokina zabaldu gabe, ez dira kargatzen `InputPhone`, `DropBar`, `DropChoice`, `ManageList`, `Pop`, `Scroll`, `Avatar`, `TabLine`, `InputCode` eta `BoxMd`; karga prozesuan [Load](../Load/) erakusten da uniformeki.

## Erabilera oinarrizkoa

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

- Logatu modu bakarra aktibatuta dagoenean (adibidez, `AuthMail` baino ez erregistratuta), goiko `TabLine` truke-barra ez da erakusten.
- Erregistratzean edo pasahitz berrezarpenetan bideratzaile erabilgarri bakarra dagoenean, sakatzean zuzenean formulario dagokornera doa, bideratzaile hautapen orria saltzatuz; bi edo gehiago badaude, hautapen dinamikoko orria erakusten da; bideratzaile erabilgarri bat ere ez badago, sarrera ezkutatzen da.
- `AuthAccount` erregistratu gabe dagoenean, zabaltzean zuzenean logatu formularioan sartzen da, kontu-zerrendara itzuli botoia ez erakutsita.
- Instantzia independente eta bereiziak `authBind()` erabiltzen dute, eta `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]` ematen dute.

## Demostrazioa eta gaitasun lasak

Demostrazio orriak «Kontu kudeaketa», «E-posta», «Telefono pasabihitza», «SMS» eta «Hirugarrenen logatzea» bost lasak ematen ditu, denbora errealean `use(...)` deituz erregistratutako pluginak trukatzen, nabigazio barra, erregistro/berrizarpen bideratzaile hautapen orria eta kontu-zerrendaren aldaketak egiaztatzeko.
