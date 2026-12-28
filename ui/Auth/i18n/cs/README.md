# Přihlášení, registrace a přepínání více účtů

Spuštěním `webc add Auth` se nainstaluje modul; pokud potřebujete vestavěnou stránku nastavení, spusťte i `webc add UserConf`. Nejprve napojte rozhraní pro správu účtů, poté vyberte, které metody přihlášení se mají zpřístupnit. E-mail, heslo k mobilnímu číslu, SMS i autorizace třetí strany lze povolit samostatně.

Stav účtů lze sledovat nezávisle. Formulář i seznam účtů se načítají až při otevření přihlašového okna nebo při připojení vestavěného pohledu; během čekání se zobrazuje `Load`. Po zavření modálního okna se zpožděle dorazilý modul nepřipojí.

## Inicializace správy účtů

Prvních pět parametrů `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` jsou funkce poskytované aplikací. V příkladu je `initSettings` voláním `init` ze [UserConf](https://webc.site/zh/ui/UserConf). Šestý parametr je funkce pro připojení stránky nastavení; vynecháte-li ho, vchod do nastavení se skryje. Sedmý parametr je adresa souboru s užívatelskou smlouvou ve formátu Markdown. Stačí-li pouze smlouva, na šesté pozici předáte `undefined`.

```js
const settings = initSettings(loadProfile).push(nameField(rename)),
  offAccounts = init(
    accountLi,
    switchAccount,
    signout,
    signoutAll,
    forget,
    settings,
    '/legal/$LANG/terms.md'
  ),
  offEmail = setEmail(loginEmail),
  offWatch = onAuth(renderUser, showError),
  user = await authOpen()

if (user) {
  const [, name] = user
  showName(name)
}
```

## Nastavení účtu

V operační nabídce aktuálního i ostatních přihlášených účtů lze zobrazit «Nastavení». Po kliknutí se v témže modálním okně otevře profil vybraného účtu, přičemž se zachová aktuální přihlášená identita. V levém horním rohu je odkaz pro návrat k seznamu, dolní tlačítko zavření ukončí modální okno. Učty, ze kterých bylo odhlášeno, nemají vchod do nastavení.

`settings(dom, uid, refresh, onBack)` připojí stránku podle ID uživatele a vrátí odpojovací funkci. Vlastní stránka nastavení volá `onBack()` pro návrat k seznamu účtů. Po úspěšném uložení profilu volá `refresh()` pro aktualizaci seznamu. Pomocí [UserConf](https://webc.site/zh/ui/UserConf) lze po sobě zařadit avatar, uživatelské jméno, více e-mailů, více mobilních čísel, heslo a vlastní pole. V ukázce se pro ověřovací kód používá `123456`, původní heslo je `demo`. Změny se zachovávají pouze v aktuální stránce.

## Co vrací úspěšné přihlášení

Po úspěšném přihlášení e-mailem s heslem, mobilním číslem s heslem, SMS kódem i přes třetí stranu se vždy vrátí `[uid, name]`. Registrace s následným přihlášením i přepnutí na jiný účet také vracejí tyto dvě hodnoty. `uid` je kladné celé číslo – uživatelské ID přiřazené serverem, `name` je řetězec s přezdívkou. Rozhraní zobrazuje přezdívku; operace s účty vždy používají `uid`.

- `loginEmail(email, password)` při úspěchu vrátí `[1, 'Mira']`.
- `loginPhone(phone, password)` i `loginSms(phone, code)` při přihlášení ke stejnému účtu vracejí `[4, 'Noah']`.
- `authorize(type_id, uid)` při úspěšné autorizaci přes WeChat např. vrátí `[1042, '林夏']`.

Uvedené hodnoty jsou ukázková data. Všechny backendové callbacky mohou výsledek vrátit přímo i vracet Promise, který se vyhodnotí na tento výsledek. Po úspěšném přihlášení server již měl vytvořit relaci; při dalším volání `accountLi()` se přečtou stejné `uid` i `name` a stav daného řádku bude `CURRENT`.

## Co vrací seznam účtů

`accountLi()` vrátí pole řádků účtů; každý řádek má formát `[uid, name, state, method, account?, avatar?]`. Když žádné záznamy neexistují, vrátí `[]`. Při selhání dotazu se vyvolá chyba a rozhraní nabízí opakování.

```js
const rows = [
  [1042, 'Lin Sia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` i `name` odpovídají výsledku přihlášení. Každý uživatel zabírá jeden řádek. Přepne-li se stejné mobilní číslo z přihlášení heslem na SMS, aktualizuje se pole `method` v původním řádku.
- `state` udává stav účtu. `CURRENT` (2) je aktuální účet, `SIGNIN` (1) jsou ostatní přihlášené účty, `EXITED` (0) jsou odhlášené účty. Vždy je nanejvýš jeden řádek s aktuálním účtem.
- `method` je číselné označení metody přihlášení. E-mail je `EMAIL` (1), mobilní číslo s heslem je `PHONE` (5), SMS je `SMS` (4). Pro přihlášení přes třetí stranu se do pole napíše ID platformy z `setProvider`.
- `account` je řetězec s e-mailem nebo mobilním číslem; slouží k zobrazení v seznamu i k doplnění při opětovném přihlášení. Mobilní číslo si zachovává mezinárodní předponu a vedoucí nuly. Je-li účet totožný s přezdívkou, zobrazí se pouze jednou.
- `avatar` je volitelná adresa obrázku [avataru](https://webc.site/zh/ui/Avatar). U účtu třetí strany s avatarem se do pátého sloupce napíše prázdný řetězec, bez avataru se řádek může končit už v čtvrtém sloupci. Nepřekáže-li se adresa nebo se obrázek nepodaří načíst, nezobrazí se avatar, úvodní písmeno přezdívky ani obrazec. Avatar se nachází na konci řádku; avatar odhlášeného účtu se zobrazuje v šedé.

Například v `[1042, 'Lin Sia', CURRENT, 15]`: `1042` označuje uživatele, `15` označuje WeChat. Backend vrací pouze ID platformy; seznam i přihlašovací tlačítko sdílejí název platformy z `setProvider` – v čínštině se zobrazuje „Weixin“ (čínský název WeChatu), v angličtině „WeChat“. Rozhraní nezobrazuje uživatelské ani platformní ID.

## Přepnutí, odhlášení a odebrání

- `switchAccount(uid)` přepne na jiný přihlášený účet nebo přejde na aktuální; při úspěchu vrátí `[uid, name]`.
- `signout(uid)` odhlásí jeden účet; při úspěchu vrátí `ACCEPTED`, řádek se zachová a jeho stav se změní na `EXITED`.
- `signoutAll()` odhlásí všechny účty na tomto zařízení; při úspěchu vrátí `ACCEPTED`, všechny záznamy se zachovají.
- `forget(uid)` odebere ze serveru záznam o zobrazení odhlášeného účtu ve místním seznamu; při úspěchu vrátí `ACCEPTED`. Uživatel se může znovu přihlásit.

Hodnota `ACCEPTED` je `1`. Je-li některá z výše uvedených operací zamítnuta, vrátí se `REJECTED` (0); při výjimce žádosti se vyvolá chyba. Během operace se ve původní poloze tlačítka zobrazuje animace [Load](https://webc.site/zh/ui/Load). Po úspěchu se seznam znovu načte, při selhání je možné zopakovat.

Zavření modálního okna ukončí pouze čekání rozhraní. Již odeslané operace přihlášení, registrace, resetu hesla, přepnutí, odhlášení i odebrání se dále provádějí. Po úspěšné změně relace Auth obnoví dále sledovaný seznam účtů a notifikuje ostatní karty. Pouze callback `send` pro odeslání ověřovacího kódu přijímá `AbortSignal`.

## Povolení metod přihlášení dle potřeby

Každý kanál se nastavuje jednou. Při neúspěšném ověření přihlášení se vrátí `REJECTED`（0），pokud účet není registrován, vrátí se `NOT_REGISTERED`（-1）a při výjimce v požadavku se vyvolá chyba. Všechny konstanty se importují z `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` povoluje přihlašování pomocí e-mailu a hesla.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` jednotně nastavuje přihlašování pomocí SMS i hesla k mobilnímu číslu.
- Používáte-li pouze heslo k mobilnímu číslu, zavolejte `setSms(undefined, loginPhone)`. Používáte-li pouze SMS, zavolejte `setSms(loginSms, undefined, sendSms)`. Přihlašovací stránka používá [TabLine](https://webc.site/zh/ui/TabLine) ke přepínání kanálů. Když jsou povoleny oba způsoby přihlášení mobilním číslem, přepíná se pomocí [DropChoice](https://webc.site/zh/ui/DropChoice) vedle položky „Přihlásit se mobilním číslem". Nadpis zůstává beze změny, šipka označuje aktuální způsob. Mobilní číslo se zachová, heslo a ověřovací kód se smažou.
- Opětovné nastavení nahradí celý kanál. Voláním `offEmail()`, `offSms()` nebo `offProvider()` lze odhlásit celou skupinu zpětných volání.

## Kód mobilní sítě

Přihlašování heslem k mobilnímu číslu, přihlašování SMS, registrace i obnovení hesla používají společně [InputPhone](https://webc.site/zh/ui/InputPhone). Lze zadat kód mobilní sítě, název oblasti nebo dvoumístný kód oblasti pro filtrování; do pole mobilního čísla lze také vložit celé číslo. Při přepnutí způsobu přihlášení nebo jazyka rozhraní se již vyplněné číslo a kód mobilní sítě zachovají.

Auth zavolá `setName('auth')` a uloží naposledy zadané mobilní číslo, kód mobilní sítě a oblast do místního úložiště localStorage pod klíčem `webc:phone:auth`. Údaje se synchronizují mezi kartami stejného původu, heslo a ověřovací kód se však neukládají. Při opětovném přihlášení k danému účtu se tento účet doplní jako první. Pokud žádný záznam neexistuje, výchozí kód mobilní sítě se odvodí z aktuálního jazyka rozhraní. Po vymazání mobilního čísla se kód mobilní sítě zachová. Ostatní uživatelé na sdíleném zařízení mohou také vidět uložená čísla.

Všechna mobilní zpětná volání přijímají řetězec s pluskem a kódem mobilní sítě. Například po výběru +86 a vyplnění `13800000000` se při odeslání zavolá `sendSms(SMS, '+8613800000000', signal)` a při ověření `loginSms('+8613800000000', '123456')`. Seznam účtů se také doplňuje v tomto formátu. Po přepnutí kódu mobilní sítě se ověřovací kód smaže; po návratu k původnímu číslu lze pokračovat v původním odpočítávání před opětovným odesláním.

## Registrace a obnovení hesla

E-mail i mobilní číslo používají následující formát zpětných volání. `account` představuje e-mail nebo mobilní číslo aktuálního kanálu a `code` je řetězec ověřovacího kódu se zachovanými úvodními nulami. Při neúspěšném ověření se vrátí `REJECTED`, při výjimce v požadavku se vyvolá chyba.

- `send(kind, account, signal)` po úspěchu vrátí počet sekund do dalšího povoleného odeslání. Demo vrací výchozí hodnotu `60`, při skutečném nasazení se vychází z hodnoty v sekundách vrácené serverem. `kind` může být `SMS`（4）pro přihlášení SMS, `SIGNUP`（2）pro registraci nebo `RESET`（3）pro obnovení hesla. [InputCode](https://webc.site/zh/ui/InputCode) počítá čas samostatně podle účelu, kanálu a účtu; během odesílání i odpočítávání je tlačítko pro odeslání zakázáno.
- `reset(account, newPassword, code)` po úspěchu vrátí `ACCEPTED`. Tento kanál vyžaduje současnou konfiguraci odesílání ověřovacího kódu i přihlašování heslem. Po úspěchu se vrátí na přihlašovací stránku tohoto kanálu s heslem.
- `signup(account, name, password, code)` zaregistruje a přihlásí uživatele, po úspěchu vrátí `[uid, name]`. Tento kanál vyžaduje současnou konfiguraci odesílání ověřovacího kódu. Pokud se při přihlášení vrátí `NOT_REGISTERED`, lze přejít k registraci. Pokud je povolená pouze registrace, lze zavolat `setEmail(loginEmail, send, undefined, signup)`.
- Při kliknutí na registraci nebo obnovení hesla se vstup určí podle kanálů dostupných pro danou operaci. Pokud jsou podporovány oba způsoby, nejprve se vybere mobilní číslo nebo e-mail; pokud je k dispozici pouze jeden způsob, vyplní se přímo. Pokud nejsou žádné dostupné kanály, vstup se skryje. Po návratu na stránku výběru se e-mail i mobilní číslo zachovají samostatně. Pro pole hesla se opakuje [InputPassword](https://webc.site/zh/ui/InputPassword).
- Pokud je poskytnut `agreementUrl`, pod tlačítkem registrace se zobrazí „Uživatelská smlouva". Po kliknutí se dokument otevře pomocí [BoxMd](https://webc.site/zh/ui/BoxMd) a `$LANG` v adrese se nahradí aktuálním jazykem. Po zavření smlouvy se původní formulář i odpočítávání ověřovacího kódu zachovají. Pokud adresa chybí, celý řádek se skryje.

## Přihlášení prostřednictvím třetích stran

`setProvider(authorize, provider_li)` zobrazí platformy v daném pořadí. Zpětné volání pro autorizaci má tvar `authorize(type_id, uid)`.

- Při kliknutí na tlačítko platformy je `uid` rovno `0`. Při opětovné autorizaci z již odhlášeného účtu se předá číselné ID uživatele daného řádku, aby bylo možné rozlišit více účtů na stejné platformě.
- Po úspěšné autorizaci se vrátí `[uid, name]`. Například když se uživatel „Lin Sia" přihlásí prostřednictvím WeChatu, hlavní řádek zobrazí „Lin Sia" a vedlejší řádek „WeChat".
- Pokud uživatel autorizaci zruší, stačí přímo `return` nebo vrátit `null`. Okno zachová původní stránku, vyplněné údaje i původní výzvu, takže lze zkusit znovu. Do registračního postupu se podle nastavení přejde pouze při výslovném vrácení `NOT_REGISTERED`.
- ID typu platformy musí odpovídat hodnotě `method` v záznamech účtů na serveru; používají se kladná celá čísla, která se navzájem neopakují a nepatří do rozsahu `1` až `5`.

```js
const offProvider = setProvider(authorize, [
  ['Firemní účet', 'CompanyLogin', 21],
  ['Partnerský účet', 'PartnerLogin', 22]
])
```

Každý řádek má tvar `[zobrazovaný název, název třídy CSS, ID typu]`. Ikony se zobrazují pomocí SVG obrázků v pozadí. Stejná třída se použije jak na vnitřní tlačítko v [DropBar](https://webc.site/zh/ui/DropBar), tak na vyskakovací panel [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/provider_li.js` obsahuje ukázkové seznamy pro devět platform a importuje doprovodné styly. Podle obchodních potřeb lze vybrat, řadit a upravovat ID typů. Pro plnou personalizaci stačí importovat `setProvider` a poskytnout vlastní styly.

## Relace a synchronizace

- `onAuth(renderUser, showError?)` při prvním předplatném dotáže na účet a následně předá aktuální ID uživatele a seznam do `renderUser(uid, rows)`. Pokud neexistuje aktuální účet, ID je `0`. Při selhání dotazu se zavolá pouze `showError(error)`. Žádná z obou zpětných vazeb nemusí vracet hodnotu.
- `setBroadcast('app:auth')` zapne synchronizaci mezi kartami stejného původu. Kanál odesílá pouze
- `init`, `onAuth` i každý `setXxx` vrací samostatnou čističí funkci. Při opouštění stránky volejte `offWatch()` pro odhlášení. Při přepínání aplikace volejte `offAccounts()`, `offEmail()` atd. pro uvolnění konfigurace.
- Pro izolovanou instanci přihlášení použijte pojmenovaný export `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` vrací pole kallbacků daného kanálu, `providerLi()` vrací `[autorizační funkce, seznam platforem]`, `renderAvatar` vykresluje avatar účtu a `phone_name` je název rozepsaného pole pro číslo telefonu. Vrací `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` pro nezávislou instanci, výchozí export modulu sdílí aplikační instanci se `setEmail`, `setSms` a `setProvider`.

## Vyskakovací okna a vestavěná komponenta

`authOpen(dom?)` je navázaný na [Box](https://webc.site/zh/ui/Box), výchozí připojení na kořenový uzel stránky. Při úspěšném přihlášení nebo přepnutí vrací `[uid, name]`, při zavření, zrušení nebo neinitializované instanci vrací `false`. Po zavření se obnoví fokus. Pro manuální zavření dialogu při odpojení stránky volejte `const [result, close] = authDialog(dom)`, pomocí `await result` získáte stejný výsledek.

Pro vestavěnou komponentu použijte výchozí export `Auth`. Vyvoláním `const unmount = Auth(dom, onDone)` provedete připojení, při úspěchu se spustí volitelný kallback `onDone([uid, name])`. Při opouštění stránky volejte `unmount()`.

## Ukázkové účty a hesla

Ukázka není propojena s reálnými službami, nevyplňujte reálná hesla. Kliknutím na „Resetovat ukázku" obnovíte počáteční účty.

- Mira · `mira@example.com` · heslo `demo` · aktuální účet
- Kai · `kai@example.com` · heslo `demo` · přihlášen, přepnete kliknutím
- Alex · `demo@example.com` · heslo `demo` · odhlášen, kliknutím se znovu přihlásíte
- Na stránce přihlášení e-mailem zadejte `new@example.com` a libovolné ukázkové heslo, po odeslání zvolte „Registrace e-mailem", e-mail je předvyplněný, přezdívku a heslo si určíte sami. Pro přihlášení telefonem zvolte +86 a zadejte `13800000000`, heslo `demo`, můžete také přepnout na přihlášení SMS. Ukázkové ověřovací kódy pro registraci, reset hesla a přihlášení SMS jsou `123456`. Během odesílání se zobrazuje pouze animace Load, tlačítko Odeslat je zakázáno během odesílání i po celý 60sekundový odpočet pro opětovné odeslání. Po úspěšném odeslání se v tlačítku zobrazí „Kód byl odeslán" a zbývající sekundy, do pole můžete dále vyplňovat.
- Přihlášení přes účty třetích stran nabízí Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab a Facebook. Kliknutím na šipku pro rozbalení vyzkoušejte další způsoby přihlášení. Ukázkový uživatel WeChatu je „Lin Xia". Přepnutí jazyka mění pouze zobrazené názvy platforem. Všechna ověření jsou lokální simulace.

## Synchronizace mezi kartami

Otevřete v témuž prohlížeči dvě ukázkové stránky a v obou rozbalte seznam účtů. Přepněte na první stránce na Kai, na druhé stránce se aktuální účet automaticky přesune nahoru. Vyzkoušejte také odhlášení nebo odebrání účtu. Vyplňované formuláře pro přihlášení a registraci zachovají zadané hodnoty.

Ukázka simuluje pozadí pomocí localStorage stejné domény, seznam účtů sdílí pouze číselné ID, stav přihlášení a způsob přihlášení. Číslo telefonu používá samostatně `webc:phone:auth-demo`, kliknutím na „Resetovat ukázku" se vyčistí. Přezdívka a heslo se ukládají pouze do paměti aktuální stránky, jiné stránky zobrazí vytvořené účty jako „Uživatel ukázky". Pro produkční nasazení nakonfigurujte broadcast kanál pomocí `setBroadcast`.

## Přihlášení a správa účtů

- Aktuální účet je vždy na prvním místě. Kliknutím na řádek účtu nebo šipku vpravo vstoupíte do daného účtu. Kliknutím na odhlášený účet se znovu přihlásíte.
- Na desktopu při najetí myší nebo zaostření klávesnicí na řádek účtu se přímo na místě avatara zobrazí akční tlačítka. Na dotykových zařízeních jsou akční tlačítka stále viditelná. Kliknutím na trojúhelník pro rozbalení napravo od účtu a výběrem „Odhlásit" se odhlásíte z daného účtu. Kliknutím na ikonu koše odeberete záznam odhlášeného účtu.
- Tlačítko „Odhlásit vše" pod seznamem vpravo odhlásí všechny účty na tomto zařízení, záznamy se zachovají. Po odhlášení všech účtů se zobrazí pouze „Přidat účet".
- Při větším počtu účtů zabírá seznam maximálně 40 % výšky viditelné oblasti, listovat lze kolečkem myši, dotykem nebo tažením posuvníku.
- Kliknutím na „Přidat účet" vlevo vstoupíte do přihlašovacího formuláře, kliknutím na šipku zpět v levém horním rohu se vrátíte k seznamu účtů. Pokud registrace nebo reset nabízí dva způsoby, šipka zpět ve formuláři vás nejdřív vrátí na stránku výběru a pak zpět na původní způsob přihlášení. Po přepnutí z přihlášení SMS na registraci se při návratu zachová telefonní číslo a vyčistí ověřovací kód.
- Tlačítka pro přihlášení přes účty třetích stran se řadí do jednoho řádku podle dostupné šířky. Nedostatek prostoru – kliknutím na „Další způsoby přihlášení" rozbalíte panel s ikonami, výběr platformy provedete šipkami a přihlášení stiskem Enter.
- Přihlášení e-mailem a přihlášení pomocí mobilního telefonu lze přepínat. Při přepnutí se e-mailová adresa a číslo mobilního telefonu zachovají, zatímco heslo a ověřovací kód se vymažou. Po úspěšném obnovení hesla se vrátíte na přihlašovací stránku příslušného kanálu s heslem.
