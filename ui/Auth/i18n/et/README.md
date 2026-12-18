# Sisselogimine, registreerimine ja mitme konto vahetamine

Käivitage `webc add Auth`. Kui on vaja sisseehitatud seadistamislehte, käivitage lisaks `webc add UserConf`. Kõigepealt siduge kontojuhtimise liides ja seejärel valige, millised sisselogimisviisid avada. E-posti, telefoniparooli, SMS-i ja kolmandate osapoolte autentimise saab eraldi aktiveerida.

Konto olekut saab eraldi tellida. Vorm ja kontolaeht laaditakse ainult siis, kui sisselogimisaken avatakse või manustatud vaade kinnitatakse; ootamise ajal kuvatakse `Load`. Pärast hüpikakna sulgemist hilinenud mooduleid enam ei kinnitata.

## Kontojuhtimise algsäte

`init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` esimesed viis parameetrit on rakenduse pakutavad funktsioonid. Näites on `initSettings` [UserConf](https://webc.site/zh/ui/UserConf) funktsioon `init`. Kuues parameeter on seadistamislehe kinnitamise funktsioon; kui see jäetakse välja, peidetakse seadistuste sisenemispunkt. Seitsmes parameeter on kasutajalepingu Markdown-aadress. Kui on vaja ainult lepingut, edastage kuuenda kohale `undefined`.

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

## Konto seaded

Nii praeguse konto kui ka teiste sisselogitud kontode tegevusmenüüs võib kuvada „Seaded". Klõpsamisel avatakse valitud konto andmed samas hüpikaknas, säilitades praeguse sisselogitud identiteedi. Ülemises vasakus nurgas naetakse kontoloele ja alumine sulgemisnupp lõpetab hüpikakna. Väljalogitud kontodel seadistuste sisenemispunkti ei ole.

`settings(dom, uid, refresh, onBack)` kinnitab kasutaja ID järgi seaded ja tagastab desinstallimise funktsiooni. Kohandatud seadistamisleht kutsub `onBack()`-i, et naasta kontoloele. Pärast andmete edukat salvestamist kutsutakse `refresh()`-i, et kontoloe uuendada. [UserConf](https://webc.site/zh/ui/UserConf) abil saab järjestikku lisada profiilipilti, kasutajanime, mitu e-posti aadressi, mitu telefoninumbrit, parooli ja kohandatud välju. Demos kasutatakse kontrollkoodi `123456` ja algparool on `demo`. Muudatused säilitatakse ainult praegusel lehel.

## Mida tagastab edukas sisselogimine?

E-posti parooli, telefoniparooli, SMS-i kontrollkoodi ja kolmandate osapoolte sisselogimise korral tagastatakse alati `[uid, name]`. Ka registreerimise ja sisselogimise ning konto vahetamise korral tagastatakse need kaks väärtust. `uid` on serveri määratud positiivne täisarvuline kasutaja-ID ja `name` on hüüdnime string. Kasutajaliides kuvab hüüdnime, kuid konto toimingutes kasutatakse alati `uid`-i.

- `loginEmail(email, password)` tagastab edukalt `[1, 'Mira']`.
- `loginPhone(phone, password)` ja `loginSms(phone, code)` tagastavad sama kontole sisselogimisel mõlemad `[4, 'Noah']`.
- `authorize(type_id, uid)` tagastab WeChati autentimise korral näiteks `[1042, '林夏']`.

Need on näitedata. Kõik tagasisidefunktsioonid serveris võivad tagastada tulemuse otse või Promise, mis lahendatakse selle tulemuseni. Eduka sisselogimise korral peaks server olema juba seansi loonud ning järgmine `accountLi()` päring suudab lugeda samad `uid` ja `name`, mille rea olek on `CURRENT`.

## Mida tagastab kontoloe?

`accountLi()` tagastab kontoridade massiivi, kus iga rida on vormingus `[uid, name, state, method, account?, avatar?]`. Kui kirjeid pole, tagastatakse `[]`. Päringu ebaõnnestumise korral tõstetakse viga ja kasutajaliides pakub taaskatset.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` ja `name` vastavad sisselogimistulemustele. Iga kasutaja kohta on üks rida. Kui sama telefoninumbri puhul vahetatakse parooli asemel sisselogimiseks SMS-i, uuendatakse algse rea `method`-i.
- `state` tähistab konto olekut. `CURRENT` (2) tähendab praegust kontot, `SIGNIN` (1) teist sisselogitud kontot ja `EXITED` (0) väljalogitud kontot. Praegust kontot võib olla ainult üks rida.
- `method` on sisselogimisviisi numbriline kood. E-post on `EMAIL` (1), telefoniparool `PHONE` (5) ja SMS `SMS` (4). Kolmandate osapoolte sisselogimise korral kirjutatakse otse `setProvider`-i platvormi ID.
- `account` on e-posti või telefoninumbri string, mida kasutatakse loendis kuvamiseks ja uuesti sisselogimisel vormi täitmiseks. Telefoninumbri puhul säilitatakse riigikood ja algnull. Kui konto ja hüüdnimi on samad, kuvatakse need ainult üks kord.
- `avatar` on valikuline [profiilipildi](https://webc.site/zh/ui/Avatar) aadress. Kui kolmanda osapoole kontol on profiilipilt, jäetakse viies veerg tühjaks; profiilipildi puudumisel võib rida lõppeda kohe pärast neljandat veergu. Kui aadressi ei edastata või pilt ei laadi, ei kuvata profiilipilti, hüüdnime esimest tähte ega paigahoidjat. Profiilipilt asub rea lõpus ja väljalogitud konto profiilipilt kuvatakse hallina.

Näiteks kirjes `[1042, 'Lin Xia', CURRENT, 15]` tähistab `1042` kasutajat ja `15` WeChati. Taustsüsteem tagastab ainult platvormi ID; loend ja sisselogimisnupp kasutavad `setProvider` kaudu ühist platvormi nime, mis kuvatakse hiina keeles kujul «Weixin» ja inglise keeles kujul «WeChat». Liides ei kuva kasutaja ID-d ega platvormi ID-d.

## Vahetamine, väljalogimine ja eemaldamine

- `switchAccount(uid)` vahetab sisselogitud kontole või avab praeguse konto ning tagastab edukalt `[uid, name]`.
- `signout(uid)` logib ühest kontost välja ja tagastab edukalt `ACCEPTED`, säilitades rea ning muutes selle oleku `EXITED`-ks.
- `signoutAll()` logib välja kõigist selle seadme kontodest ja tagastab edukalt `ACCEPTED`, säilitades kõik kirjed.
- `forget(uid)` eemaldab serverist selle seadme loendis väljalogitud konto kuvamiskirje ja tagastab edukalt `ACCEPTED`. Kasutaja saab endiselt uuesti sisse logida.

`ACCEPTED` väärtus on `1`. Nende toimingute tagasilükkamise korral tagastatakse `REJECTED` (0) ja päringu erandi korral tõstetakse viga. Toimingu ajal kuvatakse nupu kohal [Load](https://webc.site/zh/ui/Load) animatsioon. Edu korral uuendatakse kontoloe uuesti; ebaõnnestumise korral saab katset uuesti.

Hüpikakna sulgemine lõpetab ainult kasutajaliidese ootamise. Juba esitatud sisselogimis-, registreerimis-, parooli lähtestamis-, vahetus-, väljalogimis- ja eemaldamistoimingud jätkuvad. Pärast seansi edukat muutmist värskendab Auth endiselt tellimuses olevat kontoloe ja teavitab teisi vahelehti. Ainult kontrollkoodi saatva `send`-i tagasisidefunktsioon võtab vastu `AbortSignal`-i.

## Sisselogimisviiside vajaduspõhine aktiveerimine

Iga kanal konfigureeritakse üks kord. Sisselogimise kontrolli ebaõnnestumise korral tagastatakse `REJECTED` (0), registreerimata konto korral `NOT_REGISTERED` (-1) ning päringu tõrke korral esitatakse viga. Konstandid imporditakse failist `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` aktiveerib e-posti ja parooli abil sisselogimise.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` konfigureerib ühtselt SMS-i ja telefoniparooli abil sisselogimise.
- Ainult telefoniparooli puhul võib kutsuda `setSms(undefined, loginPhone)`. Ainult SMS-i puhul võib kutsuda `setSms(loginSms, undefined, sendSms)`. Sisselogimislehel vahetatakse kanaleid komponenti [TabLine](https://webc.site/zh/ui/TabLine) abil. Kui mõlemad telefoniga sisselogimise viisid on aktiveeritud, lülitatakse neid nupu „Telefoniga sisselogimine" kõrval asuva komponenti [DropChoice](https://webc.site/zh/ui/DropChoice) kaudu. Pealkiri jääb samaks, nool näitab praegust viisi.
- Uuesti konfigureerimine asendab kogu kanali. Funktsioonide `offEmail()`, `offSms()` või `offProvider()` kutsumine tühistab vastavalt kogu tagasisidekutsede rühma.

## Mobiili riigikood

Mobiiltelefoni parooliga sisselogimine, SMS-logimine, registreerimine ja parooli lähtestamine kasutavad ühist komponenti [InputPhone](https://webc.site/zh/ui/InputPhone). Filtrimiseks saab sisestada riigikoodi, piirkonna nime või kahekohalise piirkonnakoodi; mobiilinumbri väljale võib kleepida ka täieliku numbri. Sisselogimisviisi või kasutajaliidese keele vahetamisel säilitatakse juba sisestatud number ja riigikood.

Auth kutsub `setName('auth')` ja salvestab viimati sisestatud mobiilinumbri, riigikoodi ning piirkonna seadme kohalikku localStorage-i võtmesse `webc:phone:auth`. Andmeid sünkroonitakse sama päritoluga vahekaartide vahel, paroole ja kontrollkoode ei salvestata. Määratud konto uuesti sisselogimisel eelistatakse selle konto andmete tagasitäitmist. Kirje puudumisel tuletatakse vaikimisi riigikood praeguse kasutajaliidese keele põhjal. Mobiilinumbri tühjendamisel säilitatakse riigikood. Ühiskasutuses oleva seadme teised kasutajad näevad samuti salvestatud numbreid.

Kõik mobiiltelefoniga seotud tagasisidekutsed võtavad vastu plussmärgi ja riigikoodiga stringi. Näiteks valitakse +86 ja sisestatakse `13800000000`; saatmisel kutsutakse `sendSms(SMS, '+8613800000000', signal)` ning kontrollimisel `loginSms('+8613800000000', '123456')`. Ka kontode loend täidetakse tagasi selles vormingus. Riigikoodi vahetamisel tühjendatakse kontrollkood; algse numbri juurde naastes jätkub varasem uuesti saatmise loendur.

## Registreerimine ja parooli lähtestamine

E-post ja mobiiltelefon kasutavad järgmist tagasisidekutsede vormingut. `account` on praeguse kanali e-posti aadress või mobiilinumber, `code` on juhtivaid nulle säilitav kontrollkoodi string. Kontrolli ebaõnnestumisel tagastatakse `REJECTED`, päringu erandi korral visatakse viga.

- `send(kind, account, signal)` tagastab õnnestumisel sekundite arvu järgmise lubatud saatmiseni. Demo tagastab vaikimisi `60`, tootmiskeskkonnas tuleb lähtuda serveri tagastatud sekundite arvust. `kind` on SMS-logimiseks `SMS` (4), registreerimiseks `SIGNUP` (2) või parooli lähtestamiseks `RESET` (3). [InputCode](https://webc.site/zh/ui/InputCode) arvestab aega eraldi otstarbe, kanali ja konto kaupa; saatmise ajal ja loenduri kehtivusajal on saatmisnupp keelatud.
- `reset(account, newPassword, code)` tagastab õnnestumisel `ACCEPTED`. See kanal peab olema konfigureeritud nii kontrollkoodi saatmiseks kui ka parooliga sisselogimiseks. Õnnestumise järel naastakse selle kanali parooliga sisselogimise lehele.
- `signup(account, name, password, code)` registreerib ja logib sisse, õnnestumisel tagastatakse `[uid, name]`. See kanal peab olema konfigureeritud ka kontrollkoodi saatmiseks. Kui sisselogimisel tagastatakse `NOT_REGISTERED`, võib alustada registreerimisprotsessi. Kui on lubatud ainult registreerimine, võib kutsuda `setEmail(loginEmail, send, undefined, signup)`.
- Registreerimise või parooli lähtestamise klõpsamisel määrab pääsukoha selle toimingu jaoks saadaolevad kanalid. Kui mõlemad on toetatud, valitakse esmalt mobiilinumber või e-posti aadress; kui on ainult üks, täidetakse see otse; saadaolevate kanalite puudumisel peidetakse pääs. Valikulehele naastes säilitatakse e-posti aadress ja mobiilinumber eraldi. Parooliväli kasutab komponenti [InputPassword](https://webc.site/zh/ui/InputPassword).
- Kui `agreementUrl` on antud, kuvatakse registreerimisnupu all „Kasutajaleping“. Klõpsamisel avatakse dokument komponendi [BoxMd](https://webc.site/zh/ui/BoxMd) kaudu ning aadressis olev `$LANG` asendatakse praeguse keelega. Lepingu sulgemisel säilitatakse algne vorm ja kontrollkoodi loendur. Aadressi ärajätmisel peidetakse kogu rida.

## Kolmandate osapoolte sisselogimine

`setProvider(authorize, provider_li)` kuvab platvormid loendi järjekorras. Volitamise tagasisidekuts on `authorize(type_id, uid)`.

- Platvormi nupu klõpsamisel on `uid` väärtus `0`. Väljalogitud kontolt uuesti volitamisel edastatakse selle rea numbriline kasutaja-ID, et eristada sama platvormi mitut kontot.
- Volitamise õnnestumisel tagastatakse `[uid, name]`. Näiteks kui kasutaja „Lin Xia“ logib sisse WeChati kaudu, kuvatakse põhireal „Lin Xia“ ja alarivil „WeChat“.
- Kasutaja volitamise tühistamisel kasutatakse otse `return`-i või tagastatakse `null`. Hüpikaken säilitab algse lehe, juba sisestatud sisu ja esialgse teate, ning uuesti proovida võib. Registreerimisprotsessi käivitab vastavalt konfiguratsioonile ainult selge `NOT_REGISTERED` tagastamine.
- Platvormi tüübi-ID peab ühtima serveri kontoandmetes oleva `method`-iga ning olema positiivne täisarv, mis ei kordu ja väldib vahemikku `1` kuni `5`.

```js
const offProvider = setProvider(authorize, [
  ['Ettevõtte konto', 'CompanyLogin', 21],
  ['Partner', 'PartnerLogin', 22]
])
```

Iga rida on kujul `[kuvamisnimi, CSS-i klassinimi, tüübi-ID]`. Ikoonid kasutavad SVG-taustapilte. Sama klassinimi rakendub üheaegselt nii [DropBar](https://webc.site/zh/ui/DropBar) rea sisemisele nupule kui ka [DropGrid](https://webc.site/zh/ui/DropGrid) hüpikpaneelile.

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` pakub üheksa platvormi näidiste loendit ja impordib neile vastava stiili. Tüüpi ID-sid saab vastavalt vajadusele valida, järjestada ja muuta. Täieliku kohandamise korral tuleb impordida üksnes `setProvider` ja pakkuda oma stiil.

## Seanss ja sünkroonimine

- `onAuth(renderUser, showError?)` pärib esimese tellimuse korral konto ning edastab seejärel aktiivse kasutaja ID ja loendi funktsioonile `renderUser(uid, rows)`. Kui aktiivset kontot pole, on ID `0`. Päringu ebaõnnestumise korral kutsutakse ainult `showError(error)`. Kumbki tagasisidefunktsioon ei pea midagi tagastama.
- `setBroadcast('app:auth')` lubab sünkroonimist sama päritoluga vahekaartide vahel. Kanal saadab üksnes värskendusteate ning iga leht pärib konto ise. Kui rakendus muudab seanssi mujal, kutsutakse `await authRefresh()`. See ootab käimasoleva värskenduse lõppemist ning loend edastatakse `onAuth` kaudu.
- `init`, `onAuth` ja iga `setXxx` tagastavad eraldi puhastusfunktsiooni. Lehel lahkudes kutsuge `offWatch()`, et tellimus tühistada. Rakenduse vahetamisel vabastage konfiguratsioon, kutsudes `offAccounts()`, `offEmail()` jne.
- Iseseisva sisselogimisinstantsi jaoks kasutage nimetatud eksporti `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` tagastab vastava kanali tagasisidefunktsioonide massiivi, `providerLi()` tagastab `[volitusfunktsioon, platvormide loend]`, `renderAvatar` kujutab konto avatari ja `phone_name` määrab telefoninumbri mustandi nime. Tagastatakse iseseisev instants `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]`. Mooduli vaikeseade jagab rakendustasandi instantsi `setEmail`, `setSms` ja `setProvider` funktsioonidega.

## Hüpikaknad ja manustamine

`authOpen(dom?)` on juba seotud komponentiga [Box](https://webc.site/zh/ui/Box) ja kinnitub vaikimisi lehe root-sõlmele. Eduka sisselogimise või konto vahetamise korral tagastatakse `[uid, name]`, sulgemise, tühistamise või veel algendamata oleku korral `false`. Pärast sulgemist taastatakse fookus. Kui hüpikaken tuleb lehe hävitamisel käsitsi sulgeda, kutsuge `const [result, close] = authDialog(dom)` ja saage sama tulemus `await result` kaudu.

Manustamiseks kasutage vaikeseadet `Auth`. Kutsuge `const unmount = Auth(dom, onDone)` kinnitamiseks. Edu korral täidetakse valikuline tagasisidefunktsioon `onDone([uid, name])`. Lehel lahkudes kutsuge `unmount()`.

## Automaatne hüpikaken sisselogimist nõudvate päringute korral

Käivitage `webc add api` ja täitke rakenduse sisendpunktis [init(url)](https://webc.site/zh/ui/api). Vaikekonfiguratsioon töötleb vea `NeedSignin` läbi [Auth.hix](https://webc.site/zh/ui/Auth.hix). Üheaegsed päringud kasutavad üht hüpikakent ning iga päring säilitab oma algse vea. Pärast sisselogimist otsustab ärilogika, kas päringut uuesti proovida. Iseseisva sisselogimisakna kasutamisel pole RPC-d vaja konfigureerida.

Sisselogimise RPC sidumisel konto liidesega säilitage algne tagastatav väärtus. Sisselogimisliides peab lubama ka külalistel seda kutsuda.

```js
setEmail(loginRpc)
```

## Näidiskontod ja -paroolid

Näidises pole ühendust tegeliku teenusega, seega ärge sisestage pärisparooli. Algne konto taastamiseks klõpsake „Lähtesta näidis".

- Mira · `mira@example.com` · parool `demo` · aktiivne konto
- Kai · `kai@example.com` · parool `demo` · sisse logitud; klõpsake vahetamiseks
- Alex · `demo@example.com` · parool `demo` · välja logitud; klõpsake uuesti sisselogimiseks
- E-posti aadressi sisselogimislehel sisestage `new@example.com` ja mis tahes näidise parool ning valige esitamise järel „Registreeru e-posti aadressiga". E-posti aadress on juba täidetud; hüüdnimi ja parool määrake ise. Mobiiltelefoniga sisselogimisel valige +86 ja sisestage `13800000000`, parool `demo`; võite ka lülitada SMS-sisselogimisele. Registreerimise, parooli lähtestamise ja SMS-sisselogimise näidiskontrollnumber on alati `123456`. Saatmise ajal kuvatakse ainult laadimisanimatsioon ning saatmisnupp on deaktiveeritud saatmise ja 60-sekundilise taassaatmisaja jooksul. Pärast edukat saatmist kuvab nupp teadet „Kontrollnumber saadetud" ja järelejäänud sekundite arvu; sisestusvälja võib jätkata täitmist.
- Kolmandate osapoolte kontodega sisselogimiseks on saadaval Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab ja Facebook. Rohkemate sisselogimisviiside vaatamiseks klõpsake rippnoolt. WeChati näidiskasutaja on „Lin Xia". Keele vahetamine muudab ainult platvormide kuvanimi. Kõik volitused on kohapealselt simuleeritud.

## Mitme vahekaardi sünkroonimine

Avage samas brauseris kaks näidislehte ja avage mõlemas konto loend. Kui esimesel lehel vahetate kontole Kai, tõstetakse aktiivne konto teisel lehel automaatselt üles. Proovige seejärel välja logida või kontot eemaldada. Pooleliolevad sisselogimis- ja registreerimisvormid säilitavad sisestatud andmed.

Näidises simuleerib taustsüsteemi sama päritolu kohalik salvestusruum. Konto loendis jagatakse ainult numbrilist ID-d, sisselogimisolekut ja sisselogimisviisi. Telefoninumbrit kasutatakse eraldi võtmega `webc:phone:auth-demo`. „Lähtesta näidis" kustutab selle andmed. Hüüdnimi ja parool salvestuvad ainult käimasoleva lehe mällu ning teised lehed kuvavad enda loodud kontot kui „näidiskasutaja". Tootmiskeskkonnas konfigureerige sünkroonimiskanal funktsiooniga `setBroadcast`.

## Sisselogimine ja kontohaldus

- Aktiivne konto on alati esimesel kohal. Sellele kontole minemineks klõpsake kontorida või paremale osutavat noolt. Välja logitud konto klõpsamine võimaldab uuesti sisse logida.
- Töölaua versioonis kuvatakse kontorida hoia- või klaviatuuriga esile tõstes avatari kõrval toimingu nupud. Puuteseadmetel on toimingu nupud alati nähtavad. Klõpsake konto paremal küljel olevat allapoole osutavat kolmnurka ja valige „Lõpeta seanss", et sellest kontost välja logida. Prügikasti klõpsamine eemaldab välja logitud konto kuvamisjämed.
- Loendi all paremal asuv „Lõpeta kõik seansid" logib välja kõik kohaliku seadme kontod, kuid jätab nende jämed alles. Pärast kõigi seansside lõpetamist kuvatakse ainult „Lisa konto".
- Kontode arv olles suur hõivab loend maksimaalselt 40% vaateakna kõrgusest. Sirvimiseks kasutage kerimisrata, puutejuhtimist või tõmmake kerimisriba.
- Klõpsake vasakul nuppu „Lisa konto", et avada sisselogimisvorm, ning naaske konto loendisse vasakus ülanurgas oleva tagasinoolt klõpsates. Kui registreerimiseks või parooli lähtestamiseks on kaks võimalust, viib vormi tagasinool esmalt valikulehele ja seejärel tagasi algsele sisselogimisviisile. SMS-sisselogimiselt registreerimisele minnes säilib telefoninumber, kuid kontrollnumber tühjendatakse.
- Kolmandate osapoolte sisselogimisnupud paigutatakse ühte ritta vastavalt saadaolevale ruumile. Ruumi napil klõpsake „Rohkem sisselogimisviise", et avada ikoonide paneel. Valige platvorm suunanooltega ja logige sisse Enteri klahviga.
- E-posti ja mobiiltelefoniga sisselogimise vahel saab vahetada. Vahetamise ajal säilitatakse e-posti aadress ja mobiilinumber, kuid parool ning kontrollkood tühjendatakse. Parooli edukal lähtestamisel naasetakse vastava kanali parooliga sisselogimisele.
