# Vyměnitelné přihlášení a obálka účtů

`Auth` zajišťuje přihlášení, registraci, okna pro resetování hesla a orchestraci vložených postupů; sám neobsahuje žádnou konkrétní implementaci kanálů, platforem třetích stran ani seznamu účtů. Správa stavu, vysílání a konstanty protokolů se nacházejí v čistě skriptovacím modulu [user](../user/), přičemž konkrétní funkcionality se podle potřeby registrují pomocí `use(...)`:

- [AuthAccount](../AuthAccount/): seznam více účtů, přepínání, odhlášení a odstranění
- [AuthMail](../AuthMail/): přihlášení e-mailem a heslem, registrace a resetování hesla
- [AuthSms](../AuthSms/): přihlášení telefonním číslem a heslem, přihlášení ověřovacím SMS kódem, registrace a resetování hesla
- [AuthOauth](../AuthOauth/): přihlášení autorizací účty třetích stran

## Načítání a přepínání

- Při otevření se účet a rozhraní načítají paralelně. Pokud již existuje snímek účtu, přejte přímo do příslušného kroku.
- Lišta záložek, podmenu a vstupní pole aktuálního kroku se načítají paralelně a sdílejí jeden [Load](../Load/). Při přepínání způsobu přihlášení zůstávají již načtené záložky ovladatelné; po opuštění kroku se opožděné výsledky ignorují.
- Při povolení přihlášení přes třetí strany se autorizační tlačítko a přihlašovací formulář načítají paralelně. Vstup je dostupný, jakmile je formulář připraven; při selhání načtení autorizačního tlačítka lze jej znovu načítat samostatně. Pokud je k dispozici pouze přihlášení přes třetí strany, ono zobrazuje indikátor načítání.
- Kód země pro mobilní číslo, ověřovací kód a podmínky se načítají podle potřeby. Při opakovaném přepínání na již načtený způsob přihlášení se přímo využije cache.

## Základní použití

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

- Je-li povolena pouze jedna metoda přihlášení (např. registrace pouze `AuthMail`), v horní části se nezobrazí přepínací panel `TabLine`.
- Je-li při registraci nebo resetování hesla k dispozici pouze jeden kanál, po kliknutí se přejde přímo na odpovídající formulář a stránka výběru kanálu se přeskočí; jsou-li k dispozici dva nebo více kanálů, zobrazí se dynamická stránka výběru; při absenci dostupných kanálů se vstupní tlačítko skryje.
- Je-li `AuthAccount` neregistrován, po otevření se přejde přímo na přihlašovací formulář a tlačítko pro návrat do seznamu účtů se nezobrazí.
- Samostatná izolovaná instance používá `authBind()` a vrací `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Ukázka a přepínače funkcí

Ukázková stránka nabízí pět přepínačů – „Správa účtů", „E-mail", „Telefonní číslo a heslo", „SMS" a „Přihlášení třetích stran" – které v reálném čase volají `use(...)`, přepínají registrované doplňky a slouží k ověření změn navigačního panelu, stránek výběru kanálů pro registraci a resetování hesla i seznamu účtů.
