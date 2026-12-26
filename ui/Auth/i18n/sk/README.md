# Prihlásenie, registrácia a prepínanie viacerých účtov

Spustite `webc add Auth`, a ak potrebujete zabudovanú stránku s nastaveniami, spustite aj `webc add UserConf`. Najprv pripojte rozhranie pre správu účtov, potom vyberte, ktoré metódy prihlásenia uvoľníte. E-mailové heslo, telefónne heslo, SMS a prihlásenie prostredníctvom tretej strany je možné aktivovať nezávisle.

Stav účtov je možné sledovať nezávisle. Formulár a zoznam účtov sa načítajú až po otvorení prihlasovacieho okna alebo zapojení vloženého zobrazenia, počas čakania sa zobrazuje `Load`. Po zatvorení módokna sa oneskorené moduly nezapoja.

## Inicializácia správy účtov

Prvých päť parametrov `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` sú funkcie poskytované aplikáciou. V príklade je `initSettings` funkcia `init` zo služby [UserConf](https://webc.site/zh/ui/UserConf). Šiesty parameter je funkcia na zapojenie stránky s nastaveniami, ak sa vynechá, vstup do nastavení sa skryje. Sedmi parameter je adresa Markdown dokumentu s dohodou o používaní. Ak stačí len dohoda, do šiesteho miesta zadajte `undefined`.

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

## Nastavenia účtu

Ponuka akcií pre aktuálny účet aj pre ostatné prihlásené účty môže obsahovať «Nastavenia». Po kliknutí sa vybraný účet otvorí v tom istom módokne s zachovaním aktuálnej prihlasovacej identity. Vľavo hore sa vráti do zoznamu, tlačidlo na zatvorenie dole ukončí módokno. Odhlásené účty nemajú vstup do nastavení.

`settings(dom, uid, refresh, onBack)` zapojí podľa ID používateľa a vráti funkciu na odpojenie. Vlastná stránka s nastaveniami volá `onBack()` pre návrat do zoznamu účtov. Po úspešnom uložení profilu volá `refresh()` na aktualizáciu zoznamu účtov. Pomocou [UserConf](https://webc.site/zh/ui/UserConf) je možné postupne pridať avatar, používateľské meno, viaceré e-mailové adresy, viaceré telefónne čísla, heslo a vlastné polia. V ukážke sa používa overovací kód `123456`, pôvodné heslo je `demo`. Zmeny sa zachovávajú len na aktuálnej stránke.

## Čo sa vráti po úspešnom prihlásení

Po úspešnom prihlásení e-mailovým heslom, telefónnym heslom, SMS kódom aj prostredníctvom tretej strany sa vždy vráti `[uid, name]`. Registrácia s prihlásením aj prepínanie účtov tiež vráti tieto dve hodnoty. `uid` je kladné celé číslo – ID používateľa priradené serverom, `name` je reťazec prezývky. Rozhranie zobrazuje prezývku, operácie s účtami vždy používajú `uid`.

- `loginEmail(email, password)` pri úspechu vráti `[1, 'Mira']`.
- Pri prihlásení do rovnakého účtu cez `loginPhone(phone, password)` aj `loginSms(phone, code)` sa vždy vráti `[4, 'Noah']`.
- `authorize(type_id, uid)` pri úspešnom overení cez WeChat napr. vráti `[1042, '林夏']`.

Hore sú ukážkové údaje. Všetky serverové spätné funkcie môžu vrátiť výsledok priamo alebo vrátiť Promise, ktorý sa vyhodnotí na tento výsledok. Po úspešnom prihlásení by server mal už vytvoriť reláciu, ďalší dopyt `accountLi()` prečíta rovnaké `uid` aj `name` a stav riadku bude `CURRENT`.

## Čo vráti zoznam účtov

`accountLi()` vráti pole riadkov účtov, formát každého riadka je `[uid, name, state, method, account?, avatar?]`. Pri absencii záznamov vráti `[]`. Pri zlyhaní dopytu sa vyhodi chyba, rozhranie ponúka opakovanie.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- Hodnoty `uid` a `name` sú rovnaké ako v výsledku prihlásenia. Každý používateľ má jeden riadok. Keď sa rovnaké telefónne číslo prepnie z prihlásenia heslom na SMS, aktualizuje sa `method` v pôvodnom riadku.
- `state` označuje stav účtu. `CURRENT` (2) je aktuálny účet, `SIGNIN` (1) je iný prihlásený účet, `EXITED` (0) je odhlásený účet. Najviac jeden riadok je aktuálny účet.
- `method` je číselný kód metódy prihlásenia. E-mail je `EMAIL` (1), telefónne heslo je `PHONE` (5), SMS je `SMS` (4). Pri prihlásení prostredníctvom tretej strany sa priamo vyplní ID platformy z `setProvider`.
- `account` je reťazec e-mailovej adresy alebo telefónneho čísla, slúži na zobrazenie v zozname a doplnenie pri opakovanom prihlásení. Telefónne číslo si zachová krajinskú kódu a vedúce nuly. Ak je účet a prezývka rovnaká, zobrazí sa iba raz.
- `avatar` je voliteľná adresa obrázka [avataru](https://webc.site/zh/ui/Avatar). Ak externý účet má avatar, piaty stĺpec sa vyplní prázdным reťazcom; ak ho nemá, riadok môže skončiť už na štvrtom stĺpci. Ak sa adresa nepreдала alebo sa načítanie nezdarilo, nezobrazuje sa avatar, prvé písmeno prezývky ani záložný obrázok. Avatar sa nachádza na konci riadka, avatary odhlásených účtov sa zobrazujú v sivej farbe.

Napríklad v `[1042, 'Lin Xia', CURRENT, 15]` hodnota `1042` identifikuje používateľa a `15` identifikuje platformu WeChat. Zadná časť vráti iba ID platformy; zoznam aj tlačidlo prihlásenia používajú spoločný názov platformy z `setProvider` – v čínskom rozhraní sa zobrazuje „WeChat", v anglickom „WeChat". Rozhranie nezobrazuje ID používateľa ani ID platformy.

## Prepínanie, odhlásenie a odstránenie

- `switchAccount(uid)` prepne na prihlásený účet alebo prejde na aktuálny účet, pri úspechu vráti `[uid, name]`.
- `signout(uid)` odhlási jeden účet, pri úspechu vráti `ACCEPTED`, riadok sa zachová a jeho stav sa zmení na `EXITED`.
- `signoutAll()` odhlási všetky účty na tomto zariadení, pri úspechu vráti `ACCEPTED`, všetky záznamy sa zachovajú.
- `forget(uid)` odstráni zo servera záznam o zobrazení odhláseného účtu v lokálnom zozname, pri úspechu vráti `ACCEPTED`. Používateľ sa môže znova prihlásiť.

Hodnota `ACCEPTED` je `1`. Ak sa vyššie uvedené operácie odmietnu, vráti sa `REJECTED` (0), pri chybe dopytu sa vyhodi výnimka. Počas operácie sa v mieste tlačidla zobrazuje animácia [Load](https://webc.site/zh/ui/Load). Po úspechu sa zoznam opäť dopytuje, pri zlyhaní je možné skúsiť znova.

Zatvorenie módokna ukončí iba čakanie rozhrania. Uvedené operácie prihlásenia, registrácie, obnovenia hesla, prepínania, odhlásenia a odstránenia sa budú naďalej vykonávať. Po úspešnej zmene relácie Auth aktualizuje zoznam účtov, ktoré sú stále sledované, a upozorní ostatné karty. Len spätná funkcia `send` pre odoslanie overovacieho kódu prijíma `AbortSignal`.

## Aktivácia metód prihlásenia podľa potreby

Každý kanál sa konfiguruje raz. Zlyhané overenie prihlásenia vráti `REJECTED` (0), nezaregistrované konto vráti `NOT_REGISTERED` (-1), pri výnimke požiadavky sa vyhoda chyba. Konštanty sa importujú z `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` zapne prihlásenie e-mailom a heslom.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` jednotne nastaví prihlásenie SMS aj heslom na mobile.
- Len heslom na mobile sa volá `setSms(undefined, loginPhone)`. Len SMS sa volá `setSms(loginSms, undefined, sendSms)`. Prihlasovacia stránka prepína kanály pomocou [TabLine](https://webc.site/zh/ui/TabLine). Keď sú zapnuté oboje spôsoby prihlásenia na mobile, prepína sa cez [DropChoice](https://webc.site/zh/ui/DropChoice) vedľa „Prihlásiť mobilom". Názov zostáva rovnaký, šípka označuje aktuálny spôsob. Mobilné číslo sa udrží, heslo a overovací kód sa vymažú.
- Opätovná konfigurácia nahradí celý kanál. Volaním `offEmail()`, `offSms()` alebo `offProvider()` sa zrušia celé sady spätných volaní.

## Kód oblasti mobilu

Prihlásenie heslom na mobile, SMS, registrácia a obnova hesla používajú spoločne [InputPhone](https://webc.site/zh/ui/InputPhone). Filtrovať sa dá vstupom kódu oblasti, názvu regiónu alebo dvojpísmenového kód regiónu, alebo priložením kompletného čísla do poľa mobilu. Po prepnutí spôsobu prihlásenia alebo jazyka rozhrania sa udrží vyplnené číslo a kód oblasti.

Auth volá `setName('auth')` a uloží posledné zadané mobilné číslo, kód oblasti a región do lokálneho localStorage pod `webc:phone:auth`. Synchronizuje sa medzi záložkami toho istého pôvodu, heslá a overovacie kódy sa neukladajú. Pri opätovnom prihlásení na konkrétny účet sa prednostne doplní práve ten účet. Ak neexistuje záznam, predvolený kód oblasti sa odvodí z aktuálneho jazyka rozhrania. Po vymazaní mobilného čísla sa udrží kód oblasti. Na zdieľanom zariadení si uložené číslo môže vidieť aj iný používateľ.

Všetky mobilné spätné volania prijímajú reťazec s plusom a kódom oblasti. Napríklad pri výbere +86 a vyplnení `13800000000` sa pri odoslaní volá `sendSms(SMS, '+8613800000000', signal)`, pri overení `loginSms('+8613800000000', '123456')`. Zoznam účtov sa dopĺňa v rovnakom formáte. Po prepnutí kódu oblasti sa vymaže overovací kód, návrat na pôvodné číslo umožňuje pokračovať v pôvodnom odpočte opätovného odoslania.

## Registrácia a obnova hesla

E-mail a mobil používajú spoločne nasledujúci formát spätných volaní. `account` je e-mail alebo mobilné číslo aktuálneho kanála, `code` je reťazec overovacieho kódu s zachovaním vedúcich núl. Zlyhané overenie vráti `REJECTED`, pri výnimke požiadavky sa vyhoda chyba.

- `send(kind, account, signal)` pri úspechu vráti počet sekúnd do ďalšieho povoleného odoslania. Ukážka predvolene vráti `60`, pri produkčnom napojení platí počet sekúnd vrátený serverom. `kind` je SMS prihlásenie `SMS` (4), registrácia `SIGNUP` (2) alebo obnova hesla `RESET` (3). [InputCode](https://webc.site/zh/ui/InputCode) odpočítava podľa účelu, kanála a účtu jednotlivo, počas odosielania a odpočtu je tlačidlo odoslania zakázané.
- `reset(account, newPassword, code)` pri úspechu vráti `ACCEPTED`. Tento kanál vyžaduje súčasné nastavenie odosielania overovacieho kódu aj prihlásenia heslom. Po úspechu sa vráti na stránku prihlásenia heslom daného kanála.
- `signup(account, name, password, code)` zaregistruje a prihlási, pri úspechu vráti `[uid, name]`. Tento kanál vyžaduje súčasné nastavenie odosielania overovacieho kódu. Keď prihlásenie vráti `NOT_REGISTERED`, je možné vstúpiť do registračného procesu. Ak je zapnutá len registrácia, volá sa `setEmail(loginEmail, send, undefined, signup)`.
- Kliknutím na registráciu alebo obnovu hesla sa vstup určuje podľa kanálov dostupných pre túto operáciu. Ak sú podporované obe, najprv sa vyberie mobilné číslo alebo e-mail, ak je len jeden, vyplňuje sa priamo, ak žiaden kanál nie je dostupný, vstup sa skryje. Po návrate na stránku výberu sa e-mail a mobilné číslo udržiavajú oddelene. Pole hesla opäť použije [InputPassword](https://webc.site/zh/ui/InputPassword).
- Ak sa uvedie `agreementUrl`, pod tlačidlom registrácie sa zobrazí „Zmluvné podmienky". Kliknutím sa dokument otvorí cez [BoxMd](https://webc.site/zh/ui/BoxMd), `$LANG` v adrese sa nahradí aktuálnym jazykom. Po zatvorení dohody sa udrží pôvodný formulár a odpočet overovacieho kódu. Ak sa adresa vynechá, celý riadok sa skryje.

## Prihlásenie cez tretiu stranu

`setProvider(authorize, provider_li)` zobrazí platformy v poradí zoznamu. Spätné volanie autorizácie je `authorize(type_id, uid)`.

- Pri kliknutí na tlačidlo platformy je `uid` rovné `0`. Pri opätovnom autorizovaní z odhláseného účtu sa pre daný riadok prenosí číselný ID používateľa, aby sa rozlíšili viaceré účty na tej istej platforme.
- Úspešná autorizácia vráti `[uid, name]`. Napríklad po prihlásení používateľky „Lin Xia" cez WeChat sa v hlavnom riadku zobrazí „Lin Xia", v druhom riadku „WeChat".
- Ak používateľ zruší autorizáciu, priamo `return` alebo vráti `null`. Vyskakové okno si ponechá pôvodnú stránku, vyplnený obsah a pôvodný návod, dá sa to skúsiť znova. Až výslovne vrátené `NOT_REGISTERED` spustí podľa konfigurácie registračný proces.
- Typové ID platformy zodpovedá `method` v serverovom zázname účtu, používajú sa vzájomne odlišné kladné celé čísla, ktoré sa vyhýbajú rozsahu `1` až `5`.

```js
const offProvider = setProvider(authorize, [
  ['Firemné účty', 'CompanyLogin', 21],
  ['Partneri', 'PartnerLogin', 22]
])
```

Každá riadka je `[zobrazené meno, CSS trieda, typové ID]`. Ikony používajú SVG pozadie. Teda istý názov triedy sa zároveň aplikuje na tlačidlá v riadku [DropBar](https://webc.site/zh/ui/DropBar) a na vysúvajúci panel [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/provider_li.js` Poskytuje ukážkový zoznam pre deväť platforiem a importuje prislušné štýly. Podľa obchodných potrieb je možné vybrať, zoradiť a upraviť identifikátory typov. Pri úplnom vlastnom nastavení stačí importovať `setProvider` a poskytnúť vlastné štýly.

## Relácie a synchronizácia

- `onAuth(renderUser, showError?)` pri prvom odberi načíta účet a následne odovzdá aktuálne ID používateľa a zoznam do `renderUser(uid, rows)`. Ak nie je aktuálny účet k dispozícii, ID má hodnotu `0`. V prípade zlyhania načítania sa zavolá iba `showError(error)`. Ani jeden z oboch spätných volaní nemusí vracať hodnotu.
- `setBroadcast('app:auth')` zapne synchronizáciu medzi kartami rovnakého pôvodu. Kanál odosiela iba oznámenia o obnovení a jednotlivé stránky si účet načítajú samostatne. Ak reláciu upraví iná časť aplikácie, zavolajte `await authRefresh()`. Táto funkcia čaká na dokončenie aktuálneho obnovenia a zoznam sa následne odovzdá prostredníctvom `onAuth`.
- `init`, `onAuth` aj každý `setXxx` vracajú samostatnú funkciu na vyčistenie. Pri opustení stránky zavolajte `offWatch()` a zrušte odber. Pri prepnutí aplikácie zavolajte `offAccounts()`, `offEmail()` a podobne, aby sa uvoľnila konfigurácia.
- V prípade potreby izolovanej inštancie prihlásenia použite menovaný export `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` vracia pole spätných volaní pre daný kanál, `providerLi()` vracia `[funkcia autorizácie, zoznam platforiem]`, `renderAvatar` vykresľuje avatar účtu a `phone_name` určuje názov konceptu mobilného čísla. Funkcia vracia samostatnú inštanciu `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]`. Predvolený export modulu zdieľa aplikáciu na úrovni aplikácie spolu s `setEmail`, `setSms` a `setProvider`.

## Vyskakovacie okná a vložené komponenty

`authOpen(dom?)` je už prepojený s [Box](https://webc.site/zh/ui/Box) a predvolene sa pripája k koreňovému uzlu stránky. Po úspešnom prihlásení alebo prepnutí vracia `[uid, name]`, zatiaľ čo po zatvorení, zrušení alebo pred inicializáciou vracia `false`. Po zatvorení sa zameranie obnoví. Pri odinštalovaní stránky treba vyskakovacie okno zavrieť manuálne. Možno zavolať `const [result, close] = authDialog(dom)` a pomocou `await result` získať rovnaký výsledok.

Na vloženie použite predvolený export `Auth`. Zavolajte `const unmount = Auth(dom, onDone)` a komponent sa pripojí. V prípade úspechu sa vyvolá voliteľný spätný volací parameter `onDone([uid, name])`. Pri opustení stránky zavolajte `unmount()`.

## Ukážkové účty a heslá

Ukážka nepoužíva skutočnú službu, preto nezadávajte skutočné heslá. Kliknutím na „Obnoviť ukážku“ obnovíte výchozí účet.

- Mira · `mira@example.com` · heslo `demo` · aktuálny účet
- Kai · `kai@example.com` · heslo `demo` · prihlásený, prepnutie prebieha kliknutím
- Alex · `demo@example.com` · heslo `demo` · odhlásený, kliknutím sa môžete znova prihlásiť
- Na stránke prihlásenia e-mailom zadajte `new@example.com` a ľubovoľné ukážkové heslo. Po odoslaní vyberte možnosť „Registrovať sa e-mailom“. E-mailová adresa je už vyplnená, prezývku a heslo si nastavte sami. Pri prihlásení mobilným číslom vyberte +86 a zadajte `13800000000` s heslom `demo`. Môžete sa tiež prepnúť na prihlásenie SMS. Ukážkový overovací kód pre registráciu, obnovenie hesla aj SMS prihlásenie je vždy `123456`. Počas odosielania sa zobrazuje iba animačná ikona načítavania a tlačidlo odosielania je zakázané počas odosielania aj počas 60-sekundového odpočítavania do ďalšieho odoslania. Po úspešnom odoslaní sa na tlačidle zobrazí text „Overovací kód bol odoslaný“ a zostávajúci počet sekúnd. Do poľa môžete naďalej zadávať údaje.
- Prihlásenie prostredníctvom účtu tretej strany ponúka Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab a Facebook. Kliknutím na šípku zoznamu si vyskúšajte ďalšie spôsoby prihlásenia. Ukážkový používateľ WeChatu sa volá „Lin Xia". Zmena jazyka ovplyvňuje iba názvy platforiem. Všetky autorizácie sú lokálne simulované.

## Synchronizácia medzi viacerými kartami

Otvorte v rovnakom prehliadači dve ukážkové stránky a na každej otvorte zoznam účtov. Ak na prvej stránke prepnite na Kai, aktuálny účet sa na druhej stránke synchronizuje a presunie na vrch. Vyskúšajte tiež odhlásenie alebo odstránenie účtu. Zadávania v formulároch prihlásenia a registrácie sa zachovajú.

Ukážka používa lokálny úložný priestor rovnakého pôvodu na simuláciu backendu. Zoznam účtov zdieľa iba číselné ID, stav prihlásenia a spôsob prihlásenia. Mobilné číslo sa samostatne ukladá pod `webc:phone:auth-demo` a kliknutím na „Obnoviť ukážku“ sa vymaže. Prezývka a heslo sa uchovávajú iba v pamäti aktuálnej stránky; ostatné stránky zobrazujú vlastne vytvorené účty ako „ukážkoví používatelia“. Pri nasadení do produkcie nakonfigurujte vysielací kanál pomocou `setBroadcast`.

## Prihlásenie a správa účtov

- Aktuálny účet je vždy na prvom mieste. Kliknutím na riadok účtu alebo na šípku doprava prejdete do tohto účtu. Kliknutím na odhlásený účet sa môžete znova prihlásiť.
- Pri najazdení myšou alebo zameraní klávesnicou na riadok účtu na ploche sa pri avatare zobrazia ovládacie tlačidlá. Na dotykových zariadeniach sú ovládacie tlačidlá vždy viditeľné. Kliknutím na trojuholník smerom nadol napravo od účtu vyberte možnosť „Odhlásiť sa“ a odhláste sa z daného účtu. Kliknutím na ikonu koša odstránite záznam odhláseného účtu.
- „Odhlásiť sa zo všetkých“ vpravo dole odhlási všetky účty uložené v tomto zariadení, pričom záznamy zostanú zachované. Po úplnom odhlásení sa zobrazí iba možnosť „Pridať účet“.
- Ak je účtov viac, zoznam zaberie najviac 40 % výšky pracovnej oblasti. Prechádzať ním môžete pomocou kolieska myši, dotyku alebo pretiahnutia posuvníka.
- Kliknutím na „Pridať účet“ vľavo otvoríte formulár prihlásenia. Kliknutím na šípku späť vľavo hore sa vrátite do zoznamu účtov. Ak sú k dispozícii dva spôsoby registrácie alebo obnovenia, šípka späť vo formulári sa najprv vráti na výberovú stránku a potom na pôvodný spôsob prihlásenia. Po prepnutí z SMS prihlásenia na registráciu sa po návrate zachová mobilné číslo a vymaže sa overovací kód.
- Tlačidlá prihlásenia prostredníctvom tretích strán sú zoradené do jedného riadka podľa dostupnej šírky. Ak nie je dostatok miesta, kliknite na „Ďalšie spôsoby prihlásenia“ a rozbaľte panel s ikonami. Platformu vyberte šípkami a potvrďte stlačením Enter.
- Prihlasovanie e-mailom a mobilným telefónom možno prepínať. Pri prepnutí sa e-mailová adresa a číslo mobilného telefónu zachovajú, pričom heslo a overovací kód sa vymažú. Po úspešnom obnovení hesla sa používateľ vráti na prihlasovaciu stránku s heslom príslušného kanála.
