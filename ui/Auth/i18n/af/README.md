# Aanmelding, registrasie en skakeling tussen verskeie rekeninge

Voer `webc add Auth` uit. Indien die ingeboude instellingsblad benodig word, voer `webc add UserConf` uit. Koppel eers die rekeningbestuurskoppelvlak, en kies daarna watter aanmeldingsmetodes oopgestel moet word. E-pos, selfoonwagwoord, SMS en derdeparty-autorisering kan almal onafhanklik geaktiveer word.

Rekeningstatusse kan onafhanklik bespreek word. Die vorm en rekeninglys word eers gelaai wanneer die aanmeldingsvenster oopgemaak word of ’n ingebedde aansig gekoppel word; tydens die wagtyd word `Load` vertoon. Nadat die koppelvenster gesluit is, word vertraagde modules nie meer gekoppel nie.

## Rekeningbestuur inisialiseer

Die eerste vyf parameters van `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` is funksies wat deur die toepassing verskaf word. In die voorbeeld is `initSettings` die `init`-funksie van [UserConf](https://webc.site/zh/ui/UserConf). Die sesde parameter is die koppel-funksie vir die instellingsblad; indien weggelaat, word die instellingsingang versteek. Die sewende parameter is die Markdown-adres van die gebruikersooreenkoms. Indien slegs die ooreenkoms benodig word, moet `undefined` as die sesde parameter oorgegee word.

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

## Rekeninginstellings

Sowel die huidige rekening se bedieningskema as ander aangemeldde rekeninge kan "Instellings" vertoon. Wanneer daarop geklik word, word die gegewens van die gekose rekening in dieselfde koppelvenster oopgemaak, terwyl die huidige aanmeldingsidentiteit behoue bly. Die knoppie links bo keer terug na die lys, en die sluitknoppie onder beëindig die koppelvenster. Uitgelogde rekeninge het geen instellingsingang nie.

`settings(dom, uid, refresh, onBack)` koppel volgens die gebruiker-ID en gee die dekopplingsfunksie terug. ’n Pasgemaakte instellingsblad moet `onBack()` aanroep om na die rekeninglys terug te keer. Nadat die gegewens suksesvol opgeslaan is, moet `refresh()` aangeroep word om die rekeninglys by te werk. Met [UserConf](https://webc.site/zh/ui/UserConf) kan avatar, gebruikersnaam, verskeie e-posadresse, verskeie selfoonnommers, wagwoord en pasgemaakte velde in die gegewe volgorde bygevoeg word. In die demonstrasie word die verifikasiekode `123456` en die oorspronklike wagwoord `demo` gebruik. Veranderinge word slegs op die huidige bladsy behoue.

## Wat word teruggegee nadat ’n aanmelding suksesvol is

Nadat e-poswagwoord-, selfoonwagwoord-, SMS-verifikasiekode- en derdeparty-aanmeldings suksesvol voltooi is, word `[uid, name]` altyd teruggegee. Registrasie en aanmelding, asook skakeling tussen rekeninge, gee ook hierdie twee waardes terug. `uid` is ’n positiewe heelgetal-gebruiker-ID wat deur die bediener toegeken word, en `name` is ’n bynaamstring. Die koppelvlak vertoon die bynaam, maar rekeningbedrywighede gebruik altyd `uid`.

- `loginEmail(email, password)` gee `[1, 'Mira']` terug wanneer dit suksesvol voltooi word.
- `loginPhone(phone, password)` en `loginSms(phone, code)` gee albei `[4, 'Noah']` terug wanneer hulle dieselfde rekening aanmeld.
- `authorize(type_id, uid)` gee byvoorbeeld `[1042, '林夏']` terug wanneer WeChat-autorisering suksesvol voltooi word.

Boostaande is demonstrasiedata. Alle agterkant-kalleraanroepe kan die resultaat direk teruggee of ’n Promise wat na daardie resultaat ontleed word. Wanneer ’n aanmelding suksesvol voltooi is, behoort die bediener reeds ’n sessie geskep te het. Die volgende `accountLi()`-navraag sal dieselfde `uid` en `name` kan lees, en die status van daardie reël sal `CURRENT` wees.

## Wat gee die rekeninglys terug?

`accountLi()` gee ’n array van rekeningreëls terug, waarvan elke reël die formaat `[uid, name, state, method, account?, avatar?]` het. Indien geen rekords bestaan nie, word `[]` teruggegee. Indien die navraag misluk, word ’n fout gegenereer en bied die koppelvlak ’n herprobeeropsie.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` en `name` stem met die aanmeldingresultaat ooreen. Daar is een reël per gebruiker. Wanneer dieselfde selfoonnommer van wagwoord- na SMS-aanmelding oorskakel, word die `method` van die oorspronklike reël bygewerk.
- `state` dui die rekeningstatus aan. `CURRENT` (2) is die huidige rekening, `SIGNIN` (1) is ander aangemeldde rekeninge, en `EXITED` (0) is uitgelogde rekeninge. Hoogstens een reël kan die huidige rekening wees.
- `method` is die nommerkode van die aanmeldingsmetode. E-pos is `EMAIL` (1), selfoonwagwoord is `PHONE` (5), en SMS is `SMS` (4). Vir derdeparty-aanmeldings word die platform-ID uit `setProvider` direk ingevul.
- `account` is ’n e-pos- of selfoonnommerstring wat vir vertoning in die lys en vir herinvulling tydens heraanolmelding gebruik word. Selfoonnommers behou hul landkode en die voorafgaande nul. Wanneer die rekening en bynaam identies is, word dit slegs een keer vertoon.
- `avatar` is ’n opsionele adres na die [avatar](https://webc.site/zh/ui/Avatar)-prent. Wanneer ’n derdepartyrekening ’n avatar het, moet die vyfde kolom as ’n leë string gelaat word; indien daar geen avatar is nie, kan die reël direk ná die vierde kolom eindig. Indien geen adres oorgegee word nie of indien die prent nie gelaai kan word nie, word geen avatar, die eerste karakter van die bynaam of ’n plaasvervangende prent vertoon nie. Die avatar verskyn aan die einde van die reël, en die avatar van ’n uitgelogde rekening word grys vertoon.

Byvoorbeeld, in `[1042, 'Lin Xia', CURRENT, 15]` identifiseer `1042` die gebruiker en `15` WeChat. Die agterend gee slegs die platform-ID terug; die lys en die aanmeldknoppie deel dieselfde platformnaam van `setProvider`, met「Weixin」in Chinees en「WeChat」in Engels. Die koppelvlak vertoon nie die gebruikers-ID of die platform-ID nie.

## Skakel, log uit en verwyder

- `switchAccount(uid)` skakel na ’n aangemeldde rekening of open die huidige rekening. Wanneer dit suksesvol voltooi word, gee dit `[uid, name]` terug.
- `signout(uid)` log ’n rekening uit. Wanneer dit suksesvol voltooi word, gee dit `ACCEPTED` terug, behou die reël en verander die status na `EXITED`.
- `signoutAll()` log alle rekeninge op die toestel uit. Wanneer dit suksesvol voltooi word, gee dit `ACCEPTED` terug en behou alle rekords.
- `forget(uid)` verwyder die vertoonrekords van uitgelogde rekeninge uit die plaaslike lys op die bediener. Wanneer dit suksesvol voltooi word, gee dit `ACCEPTED` terug. Die gebruiker kan steeds weer aanmeld.

Die waarde van `ACCEPTED` is `1`. Indien enige van bogenoemde bedrywighede geweier word, word `REJECTED` (0) teruggegee; indien ’n versoek ’n fout ondervind, word ’n fout gegenereer. Tydens die bedryf word die [Load](https://webc.site/zh/ui/Load)-animasie op die oorspronklike plek van die knoppie vertoon. Ná sukses word die lys weer opgevra; ná mislukking kan die gebruiker dit weer probeer.

Die sluiting van die koppelvenster beëindig slegs die wagtyd van die koppelvlak. Reeds ingediende aanmeldings-, registrasie-, wagwoordherstel-, skakel-, uitlog- en verwyderingsbedrywighede word voortgesit. Nadat die sessie suksesvol verander is, sal Auth die rekeninglys wat steeds bespreek word, ververs en ander oortjies in kennis stel. Slegs die `send`-kalleraanroep vir die stuur van verifikasiekodes aanvaar `AbortSignal`.

## Aanmeldingsmetodes na behoefte aktiveer

Elke kanaal word eenmalig gekonfigureer. By mislukte aanmeldingsverifikasie word `REJECTED` (0) terugbesorg; by ongeregistreerde rekening word `NOT_REGISTERED` (-1) terugbesorg; by versoeksonderhewentekening word 'n fout gegooi. Alle konstantes word uit `./ui/Auth/_.js` ingevoer.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` skakel e-poswagwoord-aanmelding in.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` konfigureer SMS- en selfoonwagwoord-aanmelding op 'n eenvormige wyse.
- Slegs met selfoonwagwoord kan `setSms(undefined, loginPhone)` aangeroep word. Slegs met SMS kan `setSms(loginSms, undefined, sendSms)` aangeroep word. Die aanmeldingsbladsy gebruik [TabLine](https://webc.site/zh/ui/TabLine) om kanale te skakel. Wanneer albei selfoonaanmeldingsmetodes ingeskakel is, word met die [DropChoice](https://webc.site/zh/ui/DropChoice) naas "Selfoonaanmelding" geskakel. Die titel bly onveranderd; die pyl dui die huidige metode aan. Die selfoonnommer word behou; die wagwoord en verifikasiekode word geïsoleer.
- Wederkerige konfigurasie vervang die hele kanaal. Roep `offEmail()`, `offSms()` of `offProvider()` aan om onderskeidelik die hele groep terugroepe te de-registreer.

## Selfoontreekkode

Selfoonwagwoord-aanmelding, SMS-aanmelding, registrasie en wagwoordherstel deel [InputPhone](https://webc.site/zh/ui/InputPhone). Jy kan 'n treekkode, streeknaam of twee-syfer-streekkode invoer om te filtreer, of 'n volledige nommer in die selfoonnommer-veld plak. Wanneer jy van aanmeldingsmetode of koppelvlaktaal omskakel, word die ingevulde nommer en treekkode behou.

Auth roep `setName('auth')` aan en stoor die onlangs ingevoerde selfoonnommer, landkode en streek in die plaaslike localStorage onder `webc:phone:auth`. Dit word tussen oorspronklike ooreenstemmende oortjies gesinchroniseer, maar wagwoorde en verifikasiekodes word nie gestoor nie. Wanneer ’n rekening weer aangemeld word, word dié rekening se data vooraf ingevul. As daar geen rekord is nie, word die standaardlandkode op grond van die huidige koppelvlaktaal afgelei. Wanneer die selfoonnommer gewis word, bly die landkode behoue. Ander gebruikers op ’n gedeelde toestel kan ook die gestoorde nommers sien.

Alle selfoon-terugroeie ontvang ’n tekenreeks met ’n plusteken en landkode. As byvoorbeeld +86 gekies en `13800000000` ingevul word, word `sendSms(SMS, '+8613800000000', signal)` tydens verstuur aangeroep, en `loginSms('+8613800000000', '123456')` tydens verifikasie. Die rekeninglys word ook in hierdie formaat ingevul. Wanneer die landkode verander word, word die verifikasiekode gewis; wanneer die oorspronklike nommer weer gekies word, kan die vorige herstuur-aftelling voortgesit word.

## Registrasie en wagwoordherstel

E-pos en selfoon gebruik albei die volgende terugroepformaat. `account` is die e-posadres of selfoonnommer van die huidige kanaal, en `code` is die verifikasiekode as ’n tekenreeks met die leidende nul behoue. ’n Mislukte verifikasie gee `REJECTED` terug, en ’n versoekfout veroorsaak dat ’n fout gegooi word.

- `send(kind, account, signal)` gee suksesvol die aantal sekondes terug tot die volgende toegestuurde versending. Die demonstrasie gee standaard `60` terug; tydens ’n amptelike implementering geld die aantal sekondes wat deur die bediener teruggegee word. `kind` is `SMS` (4) vir SMS-aanmelding, `SIGNUP` (2) vir registrasie of `RESET` (3) vir wagwoordherstel. [InputCode](https://webc.site/zh/ui/InputCode) hou afsonderlike tellers vir gebruik, kanaal en rekening. Die verstuurknoppie word tydens verstuur en gedurende die aftelling gedeaktiveer.
- `reset(account, newPassword, code)` gee suksesvol `ACCEPTED` terug. Hierdie kanaal vereis dat sowel die verstuur van verifikasiekodes as wagwoordaanmelding gekonfigureer word. Ná sukses word die gebruiker na die kanaal se wagwoordaanmeldingsbladsy teruggebring.
- `signup(account, name, password, code)` registreer en meld die gebruiker aan; sukses gee `[uid, name]` terug. Hierdie kanaal vereis dat die verstuur van verifikasiekodes ook gekonfigureer word. As aanmelding `NOT_REGISTERED` teruggee, kan die registrasieproses begin word. As slegs registrasie ingeskakel is, kan `setEmail(loginEmail, send, undefined, signup)` aangeroep word.
- Wanneer op registrasie of wagwoordherstel geklik word, word die toegangspunt bepaal deur die beskikbare kanale vir dié bewerking. As albei ondersteun word, word eers ’n selfoonnommer of e-posadres gekies; as slegs een beskikbaar is, word dit direk ingevul; en as geen kanale beskikbaar is nie, word die toegangspunt weggesteek. Ná terugkeer na die keusebladsy word die e-posadres en selfoonnommer afsonderlik behoue. Die wagwoordkassie hergebruik [InputPassword](https://webc.site/zh/ui/InputPassword).
- Wanneer `agreementUrl` verskaf word, word 《Gebruikersooreenkoms》 onder die registrasieknoppie vertoon. Wanneer daarop geklik word, word die dokument deur [BoxMd](https://webc.site/zh/ui/BoxMd) oopgemaak, en `$LANG` in die adres word met die huidige taal vervang. Ná sluiting van die ooreenkoms word die oorspronklike vorm en verifikasiekode-aftelling behoue. As die adres weggelaat word, word die hele reël weggesteek.

## Derdeparty-aanmelding

`setProvider(authorize, provider_li)` vertoon die platforms volgens die lysvolgorde. Die outoriseringsterugroep is `authorize(type_id, uid)`.

- Wanneer op ’n platformknoppie geklik word, is `uid` gelyk aan `0`. Wanneer ’n rekening wat reeds uitgelog is weer geoutoriseer word, word die numeriese gebruiker-ID van daardie reël oorgedra om verskeie rekeninge op dieselfde platform van mekaar te onderskei.
- Suksesvolle outorisering gee `[uid, name]` terug. Wanneer byvoorbeeld die gebruiker “Lin Xia” na aanmelding met WeChat terugkeer, vertoon die hoofreël “Lin Xia” en die onderreël “WeChat”.
- Wanneer die gebruiker outorisering kanselleer, moet die funksie direk `return` uitvoer of `null` teruggee. Die pop-up behou die oorspronklike bladsy, ingevulde inhoud en oorspronklike boodskap, sodat die gebruiker dit weer kan probeer. Slegs ’n duidelike `NOT_REGISTERED`-terugvoer sal die registrasieproses volgens die konfigurasie begin.
- Die platform se tipe-ID moet ooreenstem met `method` in die bediener se rekeningrekords, en moet ’n positiewe heelgetal wees wat nie met ander tipe-ID’s bots nie en `1` tot `5` vermy.

```js
const offProvider = setProvider(authorize, [
  ['Maatskappyrekening', 'CompanyLogin', 21],
  ['Maatskappyvennoot', 'PartnerLogin', 22]
])
```

Elke reël is `[Vertoonnaam, CSS-klassenaam, Tipe-ID]`. Die ikoon gebruik ’n SVG-agtergrondbeeld. Dieselfde klassenaam word sowel op die [DropBar](https://webc.site/zh/ui/DropBar)-knoppie binne die reël as op die [DropGrid](https://webc.site/zh/ui/DropGrid)-pop-uppaneel toegepas.

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` verskaf 'n voorbeeldlys van nege platforms en voer die ooreenstemmende style in. Tipes kan volgens die besigheid se behoeftes gekies, gesorteer en gewysig word. Vir volledige aanpassing hoef jy net `setProvider` in te voer en jou eie style te verskaf.

## Sessies en sinchronisering

- `onAuth(renderUser, showError?)` vra die rekening op by die eerste inskrywing en stuur daarna die huidige gebruiker-ID en die lys na `renderUser(uid, rows)`. As daar geen huidige rekening is nie, is die ID `0`. Indien die navraag misluk, word slegs `showError(error)` aangeroep. Geen van die twee terugroepe hoef 'n waarde terug te gee nie.
- `setBroadcast('app:auth')` skakel sinchronisering tussen oorsprong-gelyke oortjies in. Die kanaal stuur slegs opdateringskennisgewings; elke bladsy vra self die rekening op. Wanneer die sessie elders in die toepassing gewysig word, roep `await authRefresh()` aan. Dit wag totdat die huidige opdatering voltooi is, waarna die lys deur `onAuth` afgelewer word.
- `init`, `onAuth` en elke `setXxx` gee almal 'n onafhanklike skoonmaakfunksie terug. Roep `offWatch()` aan om die inskrywing te kanselleer wanneer jy die bladsy verlaat. Roep `offAccounts()`, `offEmail()` en soortgelyke funksies aan om die konfigurasie vry te stel wanneer jy van toepassing wissel.
- Gebruik die benoemde uitvoer `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')` wanneer 'n geïsoleerde aanmeldingsinstansie nodig is. `methods(channel)` gee die terugroepe-lys vir daardie kanaal terug, `providerLi()` gee `[magtigingsfunksie, platformlys]` terug, `renderAvatar` teken die rekening se profielfoto, en `phone_name` is die konsepnaam vir die selfoonnommer. Dit gee 'n onafhanklike instansie as `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` terug. Die modul se verstekuitvoer deel die toepassingvlak-instansie met `setEmail`, `setSms` en `setProvider`.

## Opspringvensters en ingebedde komponente

`authOpen(dom?)` is reeds aan [Box](https://webc.site/zh/ui/Box) gekoppel en word verstek aan die bladsy se wortelknooppunt geheg. Suksesvolle aanmelding of wisseling gee `[uid, name]` terug; sluiting, kansellasie of nog nie geïnitialiseer nie gee `false` terug. Die fokus word ná sluiting herstel. Wanneer die bladsy onttrek word, moet die opspringvenster handmatig gesluit word. Roep `const [result, close] = authDialog(dom)` aan en gebruik `await result` om dieselfde resultaat te verkry.

Gebruik die verstekuitvoer `Auth` vir ingebedde toepassing. Roep `const unmount = Auth(dom, onDone)` aan om te heg; by sukses word die opsionele terugroeppunt `onDone([uid, name])` uitgevoer. Roep `unmount()` aan wanneer jy die bladsy verlaat.

## Outomatiese opspringvenster wanneer 'n versoek aanmelding vereis

Voer `webc add api` uit en voer [init(url)](https://webc.site/zh/ui/api) in die toepassing se instappunt uit. Die verstekkonfigurasie hanteer `NeedSignin` deur [Auth.hix](https://webc.site/zh/ui/Auth.hix). Gelyktydige versoeke deel een opspringvenster, terwyl elke versoek sy oorspronklike fout behou. Ná aanmelding bepaal die besigheidslogika of die versoek herhaal moet word. Geen RPC-konfigurasie word benodig wanneer slegs die onafhanklike aanmeldingskassie gebruik word nie.

Behou die oorspronklike terugwaarde wanneer die gegenereerde aanmeldings-RPC aan die rekeningkoppelvlak gekoppel word. Die aanmeldingskoppelvlak moet besoekers toelaat om dit aan te roep.

```js
setEmail(loginRpc)
```

## Demo-rekeninge en wagwoorde

Die demo koppel nie aan 'n werklike diens nie; moenie werklike wagwoorde invoer nie. Klik op "Herstel demo" om die aanvanklike rekening te herstel.

- Mira · `mira@example.com` · Wagwoord `demo` · Tans aangemeld
- Kai · `kai@example.com` · Wagwoord `demo` · Reeds aangemeld; klik om te skakel
- Alex · `demo@example.com` · Wagwoord `demo` · Uitgeloog; klik om weer aan te meld
- Voer op die e-posaanmeldingsblad `new@example.com` en enige demonstrasiewagwoord in. Kies daarna «Per e-pos registreer». Die e-posadres is reeds ingevul; kies self 'n bynaam en wagwoord. Vir selfoonaanmelding kies +86 en voer `13800000000` en die wagwoord `demo` in; jy kan ook na SMS-aanmelding skakel. Die demonstrasie-verifikasiekode vir registrasie, wagwoordherstel en SMS-aanmelding is `123456`. Tydens die verstuurproses word slegs die Load-animering vertoon; die verstuurknoppie word tydens verstuur en die 60-sekonde-hervergoedingstimer gedeaktiveer. Nadat die kode suksesvol verstuur is, toon die knoppie «Verifikasiekode verstuur» en die oorblywende sekondes, en die invoerveld kan verder gevul word.
- Derdeparty-rekeningaanmelding is beskikbaar via Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab en Facebook. Klik op die pyltjie om meer aanmeldingsopties te verken. WeChat se demogebruiker is 'Linxia'. Om van taal te skakel, word slegs die weergavenaam van die platform verander. Alle outorisasies is plaaslik gesimuleer.

## Sinchronisering oor oortjies

Open twee demonstrasieblaaie in dieselfde blaaier en open in elk die rekeninglys. Skakel op die eerste blaar na Kai; die tans aangelde rekening op die tweede blaar sal sinchronies boonteen verskyn. Probeer daarna om uit te log of 'n rekening te verwyder. Aanmeldings- en registrasievorme wat tans ingevul word, behou hul invoer.

Die demonstrasie gebruik dieselfde-oorsprong-lokale berging om die agtergrondstelsel te simuleer. Die rekeninglys deel slegs die nommer-ID, aanmeldingstatus en aanmeldingsmetode. Die selfoonnommer gebruik afsonderlik `webc:phone:auth-demo`; klik op «Herstel demonstrasie» om dit te vee. Die bynaam en wagwoord word slegs in die geheue van die huidige blaar bewaar; ander blaaie toon selfgeskepte rekeninge as «demonstrasiegebruiker». Vir 'n amptelike integrasie gebruik `setBroadcast` om die uitsaaikanaal te konfigureer.

## Aanmelding en rekeningbestuur

- Die tans aangelde rekening verskyn altyd eerste. Klik op 'n reeksteg in die lys of die pyl na regs om na daardie rekening te gaan. Klik op 'n uitgeloogde rekening om weer aan te meld.
- Wanneer jy op 'n reeksteg in die lys op 'n lessenaar beweeg of dit met die sleutelbord fokus, verskyn die bedieningsknoppies by die profielfoto. Op raaktoestelle is die bedieningsknoppies altyd sigbaar. Klik op die neerwaartse driehoek regs van die rekening en kies «Uitlog» om van daardie rekening uit te log. Klik op die vullisdrom om die vertoonrekord van 'n uitgeloogde rekening te verwyder.
- «Log almal uit» regs onder die lys log jou van alle rekeninge op die toestel uit, maar behou die rekords. Nadat almal uitgeloog is, word slegs «Voeg rekening by» vertoon.
- Wanneer daar baie rekeninge is, beslaan die lys hoogstens 40% van die skermhoogte. Blaai deur met die muiswiel, raakbeweging of die rolbalk.
- Klik op «Voeg rekening by» links om die aanmeldingsvorm te open, en klik op die terugpyl links bo om na die rekeninglys terug te keer. Wanneer daar twee maniere vir registrasie of wagwoordherstel is, keer die terugpyl in die vorm eers terug na die keuseblad en daarna na die oorspronklike aanmeldingsmetode. Wanneer jy van SMS-aanmelding na registrasie oorskakel, behou die terugkeer die selfoonnommer maar vee die verifikasiekode uit.
- Derdeparty-aanmeldingsknoppies word in een ry volgens die beskikbare breedte gerangskik. Wanneer daar nie genoeg ruimte is nie, klik op «Meer aanmeldingsmetodes» om die ikoonpaneel uit te vou, gebruik die pyle om 'n platform te kies en druk Enter om aan te meld.
- E-pos- en selfoonaanmelding kan tussenin gewissel word. Wanneer gewissel word, word die e-posadres en selfoonnommer behou, terwyl die wagwoord en verifikasiekode gewis word. Nadat die wagwoord suksesvol herstel is, word die gebruiker na die betrokse kanaal se wagwoordaanmelding teruggelei.
