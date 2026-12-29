# Vysúvatelný obal prihlásenia a účtu

`Auth` je zodpovedná za modalné okná prihlásenia, registrácie a obnovenia hesla a za orchesterovanie vkladaných procesov; sama neobsahuje žiadnu konkrétnu implementáciu kanála, tretej strany alebo zoznamu účtov. Správa stavu, rozhlasovanie a konštanty protokolu sa nachádzajú v čistom skriptovom module [user](../user/); konkrétné funkcie sa priepájajú cez `use(...)` podľa potreby:

- [AuthAccount](../AuthAccount/): zoznam viacerých účtov, prepínanie, odhlásenie a odstránenie
- [AuthMail](../AuthMail/): prihlásenie e-mailom s heslom, registrácia a obnovenie hesla
- [AuthSms](../AuthSms/): prihlásenie telefónom s heslom, prihlásenie SMS overovacím kódom, registrácia a obnovenie hesla
- [AuthOauth](../AuthOauth/): prihlásenie cez autorizáciu účtu tretej strany

Ak nie sú registrované alebo nie je otvorený príslušný krok, nenačítavajú sa komponenty `InputPhone`, `DropBar`, `DropChoice`, `ManageList`, `Pop`, `Scroll`, `Avatar`, `TabLine`, `InputCode` ani `BoxMd`; počas načítania sa jednotne zobrazuje [Load](../Load/).

## Základné použitie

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

- Ak je povolený len jeden spôsob prihlásenia (napr. je registrovaný len `AuthMail`), v hornej časti sa nezobrazí prepínač `TabLine`.
- Ak je pre registráciu alebo obnovenie hesla dostupný len jeden kanál, po kliknutí sa priamo otvorí príslušný formulár bez stránky na výber kanála; pri dvoch alebo viacerých kanáloch sa zobrazí dynamická stránka výberu; pri žiadnom dostupnom kanáli sa vchod skryje.
- Ak `AuthAccount` nie je registrované, po otvorení sa priamo prejde na formulár prihlásenia bez tlačidla na návrat do zoznamu účtov.
- Pre nezávislé izolované instance sa používa `authBind()`, ktorá vracia `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Ukážka a prepínače funkcií

Ukážková stránka ponúka päť prepínačov – „správa účtov", „e-mail", „telefón s heslom", „SMS" a „prihlásenie tretej strany" –, ktoré v reálnom čase volajú `use(...)` na prepínanie registrovaných pluginov; slúži na overenie zmien v navigačnom paneli, stránke výberu kanála registrácie/obnovenia a zozname účtov.
