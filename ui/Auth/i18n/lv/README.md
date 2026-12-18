# Pieslēgšanās, reģistrācija un vairāku kontu pārslēgšana

Izpildiet `webc add Auth`, un, ja nepieciešama iebūvēta iestatījumu lapa, tad izpildiet `webc add UserConf`. Vispirms piesaistiet konta pārvaldības saskarni, pēc tam izvēlieties, kurus pieslēgšanās veidus atvērt. E-pasts, tālruņa numura parole, SMS un trešās puses autorizācija var tikt ieslēgti neatkarīgi.

Konta stāvokli var abonēt neatkarīgi. Formulu un konta sarakstu ielādē tikai, atverot pieslēgšanās logu vai piemērojot iebūvēto skatu; gaidīšanas laikā tiek rādīts `Load`. Pēc loga aizvēršanas novēloti ienākošais modulis netiks piemērots.

## Konta pārvaldības inicializēšana

`init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` pirmie pieci parametri ir lietojumprogrammas nodrošinātās funkcijas. Piemērā `initSettings` ir [UserConf](https://webc.site/zh/ui/UserConf) `init`. Sešais parametrs ir iestatījumu lapas pievienošanas funkcija; ja to izlaiž, iestatījumu ieeja tiek slēpta. Septītais parametrs ir lietotāja līguma Markdown adrese. Ja nepieciešams tikai līgums, sešajā pozīcijā norādiet `undefined`.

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

## Konta iestatījumi

Aktuālajam kontam un citiem pieslēgtajiem kontiem darbību izvēlnē var parādīt «Iestatījumi». Noklikšķinot, izvēlētā konta profils tiek atvērts tajā pašā uzliesmojošajā logā, saglabājot aktuālo pieteikšanās identitāti. Augšējā kreisajā stūrī atgriežas pie saraksta, apakšējā aizvēršanas pogā logam tiek slēgts. Izgājušajiem kontiem nav iestatījumu ieejas.

`settings(dom, uid, refresh, onBack)` pievieno pēc lietotāja ID un atgriež atvienošanas funkciju. Pielāgotā iestatījumu lapa izsauc `onBack()`, lai atgrieztos pie konta saraksta. Pēc profila veiksmīgas saglabāšanas izsauciet `refresh()`, lai atjauninātu konta sarakstu. Izmantojot [UserConf](https://webc.site/zh/ui/UserConf), var secībā pievienot profilattēlu, lietotājvārdu, vairākus e-pastus, vairākus tālruņa numurus, paroli un pielāgotus laukus. Demonstrācijā tiek izmantots kods `123456`, sākotnējā parole ir `demo`. Izmaiņas tiek saglabātas tikai pašreizējā lapā.

## Ko atgriež veiksmīga pieslēgšanās

Pēc e-pasta paroles, tālruņa numura paroles, SMS koda un trešās puses pieslēgšanās veiksmes visos gadījumos tiek atgriezts `[uid, name]`. Reģistrācija ar pieslēgšanos un konta pārslēgšana arī atgriež šīs divas vērtības. `uid` ir servera piešķirts pozitīvs veselais lietotāja ID, `name` ir vārda virkne. Saskarnē tiek rādīts vārds, konta darbībās vienmēr tiek izmantots `uid`.

- `loginEmail(email, password)` pēc veiksmes atgriež `[1, 'Mira']`.
- `loginPhone(phone, password)` un `loginSms(phone, code)` pieslēdzoties tajā pašā kontā, abi atgriež `[4, 'Noah']`.
- `authorize(type_id, uid)` veiksmīgi autorizējoties caur WeChat, piemēram, atgriež `[1042, '林夏']`.

Augstāk minētais ir demonstrācijas dati. Visi aizmugurējās saskarnes atgriešanas funkcionāli var tieši atgriezt rezultātu vai arī atgriezt solījumu, kas izkļauj par šo rezultātu. Pēc veiksmīgas pieslēgšanās serverim vajadzētu būt jau izveidojušam sesiju, tāpēc nākamajam `accountLi()` vaicājumam vajadzētu spēt nolasīt tos pašus `uid` un `name`, un šai rindai jābūt stāvoklim `CURRENT`.

## Ko atgriež konta saraksts

`accountLi()` atgriež konta rindu masīvu, kur katra rinda ir formātā `[uid, name, state, method, account?, avatar?]`. Ja ieraksti nav, atgriež `[]`. Vaicājuma kļūdas gadījumā tiek izraisīta kļūda, saskarne piedāvā atkārtotu mēģinājumu.

```js
const rows = [
  [1042, 'Lin Šia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` un `name` atbilst piesaistīšanās rezultātiem. Katram lietotājam viena rinda. Ja tāds pats tālruņa numurs no paroles pārcel uz SMS piesaistīšanos, oriģinālās rindas `method` lauks tiek atjaunots.
- `state` apzīmē konta stāvokli. `CURRENT` (2) ir pašreizējais konts, `SIGNIN` (1) ir citi pieslēgti konti, `EXITED` (0) ir izejuši konti. Ne vairāk kā viena rinda ir pašreizējais konts.
- `method` ir piesaistīšanās veida skaitliskais kods. E-pasts ir `EMAIL` (1), tālruņa parole ir `PHONE` (5), SMS ir `SMS` (4). Trešās puses piesaistīšanās gadījumā tieši ievieto platformas ID no `setProvider`.
- `account` ir e-pasta vai tālruņa numura virkne, ko izmanto saraksta attēlošanai un atkārtotas piesaistīšanās pāraplikšanai. Tālruņa numuros saglabā valsts kodu un sākotnējās nulles. Ja konts sakrīt ar apzīmējumu, tas tiek parādīts tikai vienu reizi.
- `avatar` ir neobligātais [profila attēla](https://webc.site/zh/ui/Avatar) adrese. Trešās puses kontam ar profilu attēlu piektajā kolonnā ir tukša virkne, bez attēla rinda var noslēgties piektajā kolonnā. Ja adrese netikta nodota vai ielāde nav izdevusies, netiek parādīts ne profila attēls, ne apzīmējuma pirmais burts, ne arī vietas izpildes attēls. Attēls atrodas rindas beigās, izejušu kontu attēli tiek attēloti pelnos.

Piemēram, `[1042, 'Lin Šia', CURRENT, 15]` – `1042` apzīmē lietotāju, `15` apzīmē WeChat. Atpakaļgalā tiek atgriezts tikai platformas ID; saraksts un piesaistīšanās poga koplieto `setProvider` platformas nosaukumu – ķīniešu versijā rādīts «Weixin», angļu versijā – «WeChat». Saskarnē netiek rādīti lietotāja ID vai platformas ID.

## Pārslēgšanās, izešana un dzēšana

- `switchAccount(uid)` pārslēdz uz pieslēgtu kontu vai ienāk pašreizējā kontā, veiksmes gadījumā atgriež `[uid, name]`.
- `signout(uid)` iziet no viena konta, veiksmes gadījumā atgriež `ACCEPTED`, saglabā rindu un maina stāvokli uz `EXITED`.
- `signoutAll()` iziet no visiem šīs ierīces kontiem, veiksmes gadījumā atgriež `ACCEPTED`, saglabā visus ierakstus.
- `forget(uid)` dzēš iznākušo izejušo kontu rādīšanas ierakstus no servera saraksta, veiksmes gadījumā atgriež `ACCEPTED`. Lietotājs joprojām var atkārtot piesaistīšanos.

`ACCEPTED` vērtība ir `1`. Ja darbība tiek noraidīta, atgriež `REJECTED` (0), pie pieprasījuma izņēmuma tiek izraisīta kļūda. Darbības laikā poga uz vietas rāda [Load](https://webc.site/zh/ui/Load) animāciju. Pēc veiksmīgas darbības saraksts tiek atkārtoti vaicāts, neizdošanas gadījumā ir pieejams atkārtots mēģinājums.

Loga aizvēršana tikai beidz saskarnes gaidīšanu. Iesniegtās piesaistīšanās, reģistrācijas, paroles atiestāšanas, pārslēgšanas, izešanas un dzēšanas darbības turpina izpildīties. Pēc sesijas izmaiņu veiksmes Auth atsvaidzina joprojām abonēto kontu sarakstu un paziņo citām cilnēm. Tikai verifikācijas koda nosūtīšanas `send` atsauces funkcija saņem `AbortSignal`.

## Piesaistīšanās veidu iespējošana pēc pieprasījuma

Katrs kanāls tiek konfigurēts vienreiz. Pieteikšanās validācijas kļūda atgriež `REJECTED` (0), nerekistrēts konts atgriež `NOT_REGISTERED` (-1), pieprasījuma izņēmums izmet kļūdu. Visas konstantes tiek importētas no `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` iespēj e-pasta un paroles pieteikšanos.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` vienoti konfigurē SMS un telefona paroles pieteikšanos.
- Tikai ar telefona paroles pieteikšanos izsaukiet `setSms(undefined, loginPhone)`. Tikai ar SMS izsaukiet `setSms(loginSms, undefined, sendSms)`. Pieteikšanās lapa izmanto [TabLine](https://webc.site/zh/ui/TabLine), lai pārslēgtu kanālu. Ja abi telefona pieteikšanās veidi ir ieslēgti, pārslēgšana notiek ar [DropChoice](https://webc.site/zh/ui/DropChoice) blakus «Tālruņa pieteikšanās». Virsraksts paliek nemainīgs, bultiņa apzīmē aktuālo metodi. Tālruņa numurs tiek saglabāts, parole un apstiprinājuma kods tiek notīrīti.
- Atkārtota konfigurācija aizstāj visu kanālu. Izsaucot `offEmail()`, `offSms()` vai `offProvider()`, attiecīgi atreģistrē visu atpakaļsauces grupu.

## Tālruņa numura prefikss

Telefona paroles pieteikšanās, SMS pieteikšanās, reģistrācija un paroles atiestatīšana koplieto [InputPhone](https://webc.site/zh/ui/InputPhone). Var ievadīt prefiksu, reģiona nosaukumu vai divciparu reģiona kodu, lai filtrētu, kā arī var ielīmēt pilnu numuru tālruņa laukā. Pārslēdzot pieteikšanās metodi vai saskaras valodu, jau ievadītais numurs un prefikss tiek saglabāti.

Auth izsauc `setName('auth')`, lai pēdējo ievadīto tālruņa numuru, prefiksu un reģionu saglabātu lokālajā localStorage atslēgā `webc:phone:auth`. Sinhronizē starp vienas izcelsmes cilpēm, bet paroli un apstiprinājuma kodu nesaglabā. Atkārtoti pieteikšoties ar konkrēto kontu, dod priekšroku šim kontam. Ja ierakstu nav, noklusējuma prefikss tiek noteikts pēc pašreizējās saskaras valodas. Notīrot tālruņa numuru, prefikss saglabājas. Saglabātie numuri ir redzami arī citiem lietotājiem uz kopīgo ierīci.

Visi tālruņa atpakaļsaucieni saņem virkni ar plusa zīmi un prefiksu. Piemēram, izvēloties +86 un ievadot `13800000000`, nosūtīt izsauc `sendSms(SMS, '+8613800000000', signal)`, validēt – `loginSms('+8613800000000', '123456')`. Kontu sarakstā šis formāts tiek izmantots arī atpakaļienākumam. Pārslēdzot prefiksu, apstiprinājuma kods tiek notīrīts; atgriežoties pie sākotnējā numura, var turpināt sākotnējo atsūtīšanas atskaiti.

## Reģistrācija un paroles atiestatīšana

E-pasts un tālrunis koplieto šādu atpakaļsauces formātu. `account` ir pašreizējā kanāla e-pasts vai tālruņa numurs, `code` ir apstiprinājuma koda virkne ar saglabātām sākuma nullem. Validācijas kļūda atgriež `REJECTED`, pieprasījuma izņēmums izmet kļūdu.

- `send(kind, account, signal)` veiksmīgu atgriež sekundas līdz nākamajai atļautai nosūtīšanai. Demo versijā noklusēti atgriež `60`, bet ražošanā ir jāizmanto servera atgrieztās sekundes. `kind` ir SMS pieteikšanās `SMS` (4), reģistrācija `SIGNUP` (2) vai paroles atiestatīšana `RESET` (3). [InputCode](https://webc.site/zh/ui/InputCode) atskaita atsevišķi pēc mērķa, kanāla un konta; nosūtīšanas laikā un atskaites periodā nosūtīšanas poga tiek atspējota.
- `reset(account, newPassword, code)` veiksmīgu atgriež `ACCEPTED`. Šim kanālam ir jākonfigurē gan apstiprinājuma koda nosūtīšana, gan paroles pieteikšanās. Veiksmes gadījumā atgriežas pie šī kanāla paroles pieteikšanās lapas.
- `signup(account, name, password, code)` reģistrē un pieteic, veiksmīgu atgriež `[uid, name]`. Šim kanālam ir jākonfigurē apstiprinājuma koda nosūtīšana. Ja pieteikšanās atgriež `NOT_REGISTERED`, var pāriet reģistrācijas plūsmā. Ja ir ieslēgta tikai reģistrācija, var izsaukt `setEmail(loginEmail, send, undefined, signup)`.
- Noklikšķinot reģistrāciju vai paroles atiestatīšanu, ieejas punkts tiek noteikts pēc šīs operācijas pieejamajiem kanāliem. Ja atbalstīti abi, vispirms jāizvēlas tālruņa numurs vai e-pasts; ja ir tikai viens, ievadi notiek tieši; ja pieejama kanāla nav, ieejas punkts tiek paslēpts. Atgriežoties pie izvēles lapas, e-pasts un tālruņa numurs tiek saglabāti atsevišķi. Paroles lauks koplieto [InputPassword](https://webc.site/zh/ui/InputPassword).
- Ja ir norādīts `agreementUrl`, zem reģistrācijas pogas tiek rādīts «Lietotāja līgums». Noklikšķinot, dokumentu atver ar [BoxMd](https://webc.site/zh/ui/BoxMd); adresē `$LANG` tiek aizstāts ar pašreizējo valodu. Aizverot līgumu, sākotnējā forma un apstiprinājuma koda atskaite tiek saglabātas. Ja adrese netiek norādīta, visa rinda tiek paslēpta.

## Trešo pušu pieteikšanās

`setProvider(authorize, provider_li)` rāda platformas saraksta secībā. Autorizācijas atpakaļsaucis ir `authorize(type_id, uid)`.

- Noklikšķinot platformas pogu, `uid` ir `0`. Atkārtoti autorizējot no izlogotas rindas, tiek pāriet rindas skaitliskais lietotāja ID, lai atšķirtu vairākus kontus vienā platformā.
- Autorizācijas veiksmes gadījumā atgriež `[uid, name]`. Piemēram, lietotājs «Lin Xia», pieteikšoties caur WeChat, galvenajā rindā tiek rādīts «Lin Xia», otrajā – «WeChat».
- Ja lietotājs atceļ autorizāciju, vienkārši `return` vai atgriež `null`. Popups saglabā sākotnējo lapu, ievadīto saturu un sākotnējo paziņojumu, var mēģināt vēlreiz. Tikai skaidri atgriežot `NOT_REGISTERED`, saskaņā ar konfigurāciju tiek pāriet reģistrācijas plūsmā.
- Platformas tipa ID sakrīt ar `method` servera konta ierakstā; izmanto savā starpā neatkārtojošus pozitīvus veselās skaitļus, kas neietver diapazonu no `1` līdz `5`.

```js
const offProvider = setProvider(authorize, [
  ['Uzņēmuma konts', 'CompanyLogin', 21],
  ['Partneris', 'PartnerLogin', 22]
])
```

Katra rinda ir `[rādāmais nosaukums, CSS klases nosaukums, tipa ID]`. Ikona izmanto SVG fona attēlu. Identiska klase tiek pielietota gan [DropBar](https://webc.site/zh/ui/DropBar) iekšējās rindas pogai, gan [DropGrid](https://webc.site/zh/ui/DropGrid) izšaušu panelim.

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` sniedz deviņu platformu piemēru sarakstu un importē attiecīgos stilus. Atkarībā no darījuma vajadzībām varat atlasīt, sakārtot un mainīt veida ID. Pilnīgai pielāgošanai pietiek importēt `setProvider` un norādīt savus stilus.

## Sesija un sinhronizācija

- `onAuth(renderUser, showError?)` pie pirmās abonēšanas pieprasa konta informāciju, pēc tam nodod pašreizējo lietotāja ID un sarakstu funkcijai `renderUser(uid, rows)`. Ja pašreizējā konta nav, ID ir `0`. Ja pieprasījums neizdodas, tiek izsaukts tikai `showError(error)`. Abām atgriezeniskajām funkcijām nav jāatgriež vērtība.
- `setBroadcast('app:auth')` iespējo sinhronizāciju starp tās pašas izcelsmes cilnēm. Kanāls nosūta tikai atjaunināšanas paziņojumus, un katra lapa pati pieprasa konta informāciju. Pēc sesijas modificēšanas citā vietā lietotnē izsauciet `await authRefresh()`. Tā gaida, līdz šī atjaunināšana ir pabeigta, un saraksts tiek piegādāts, izmantojot `onAuth`.
- `init`, `onAuth` un katra `setXxx` funkcija atgriež neatkarīgu tīrīšanas funkciju. Pamežot lapu, izsauciet `offWatch()`, lai pārtrauktu abonēšanu. Mainot lietotni, izsauciet `offAccounts()`, `offEmail()` utt., lai atbrīvotu konfigurāciju.
- Ja nepieciešama izolēta pieteikšanās instance, izmantojiet nosaukto eksportu `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` atgriež attiecīgā kanāla atgriezenisko funkciju masīvu, `providerLi()` atgriež `[autorizācijas funkcija, platformu saraksts]`, `renderAvatar` attēlo konta avatāru, bet `phone_name` norāda mobilā tālruņa numura melnraksta nosaukumu. Tiek atgriezta neatkarīgas instances `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]`, kamēr moduļa noklusējuma eksports koplieto lietotnes līmeņa instanci ar `setEmail`, `setSms` un `setProvider`.

## Uznirstošais logs un iegultais interfeiss

`authOpen(dom?)` jau ir piesaistīts [Box](https://webc.site/zh/ui/Box), un pēc noklusējuma tiek montēts lapas saknes mezglā. Pēc sekmīgas pieteikšanās vai konta maiņas tiek atgriezts `[uid, name]`; aizverot, atceļot vai ja logs vēl nav inicializēts, tiek atgriezts `false`. Pēc aizvēršanas fokuss tiek atjaunots. Pirms lapas atinstalēšanas uznirstošo logu jāaizver manuāli. Varat izsaukt `const [result, close] = authDialog(dom)` un ar `await result` iegūt tādu pašu rezultātu.

Iegultam interfeisam izmantojiet noklusējuma eksportu `Auth`. Lai montētu, izsauciet `const unmount = Auth(dom, onDone)`; sekmīgas montēšanas gadījumā tiek izpildīta opcionālā atgriezeniskā funkcija `onDone([uid, name])`. Pamežot lapu, izsauciet `unmount()`.

## Automātiska uznirstošā loga atvēršana, ja pieprasījumam nepieciešama pieteikšanās

Palaidiet `webc add api` un lietotnes ieejas punktā izpildiet [init(url)](https://webc.site/zh/ui/api). Noklusējuma konfigurācija apstrādā `NeedSignin`, izmantojot [Auth.hix](https://webc.site/zh/ui/Auth.hix). Vienlaicīgi pieprasījumi koplieto vienu uznirstošo logu, un katrs pieprasījums saglabā sākotnējo kļūdu. Pēc pieteikšanās darījuma loģika nosaka, vai atkārtot pieprasījumu. Ja tiek izmantots tikai neatkarīgs pieteikšanās logs, RPC konfigurācija nav nepieciešama.

Sasaistot ģenerēto pieteikšanās RPC ar konta saskarni, saglabājiet sākotnējo atgriežamo vērtību. Pieteikšanās saskarni var izsaukt arī viesis.

```js
setEmail(loginRpc)
```

## Demonstrācijas konti un paroles

Demonstrācija nesavienojas ar reālu pakalpojumu, tāpēc neievadiet reālu paroli. Noklikšķiniet uz "Atiestatīt demonstrāciju", lai atjaunotu sākumkontu.

- Mira · `mira@example.com` · parole `demo` · pašreizējais konts
- Kai · `kai@example.com` · parole `demo` · jau pieslēgts; noklikšķiniet, lai pārslēgtos
- Alex · `demo@example.com` · parole `demo` · izrakstījies; noklikšķiniet, lai pieslēgtos no jauna
- E-pasta pieteikšanās lapā ievadiet `new@example.com` un jebkuru demonstrācijas paroli, pēc tam nosūtot izvēlieties "Reģistrēties ar e-pastu". E-pasta adrese jau būs aizpildīta, bet segvārdu un paroli norādiet paši. Pieteikšanās ar mobilo tālruni izvēlieties +86 un ievadiet `13800000000`, parole — `demo`. Varat arī pārslēgties uz SMS pieteikšanos. Reģistrēšanās, paroles atiestatīšanas un SMS pieteikšanās demonstrācijas pārbaudes kods ir `123456`. Nosūtīšanas laikā tiek parādīta tikai Load animācija, un nosūtīšanas poga ir deaktivizēta gan nosūtīšanas laikā, gan 60 sekunžu atkārtotas nosūtīšanas atgriešanās skaitīšanas laikā. Pēc sekmīgas nosūtīšanas pogā tiek parādīts "Pārbaudes kods nosūtīts" un atlikušās sekundes; ievades laukus joprojām var turpināt aizpildīt.
- Trešo pušu konta pieteikšanās piedāvā Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab un Facebook. Noklikšķiniet uz nolaižamās bultiņas, lai izmēģinātu vairāk pieteikšanās veidu. WeChat demonstrācijas lietotāja vārds ir "Lin Ša". Valodas maiņa maina tikai platformu parādīšanas nosaukumus. Visa autorizācija tiek simulēta lokāli.

## Sinhronizācija starp vairākām cilnēm

Vienā pārlūkprogrammā atveriet divas demonstrācijas lapas un abās atveriet kontu sarakstu. Pirmajā lapā pārslēdzieties uz Kai, un otrajā lapā pašreizējais konts tiks sinhronizēti pārvietots saraksta sākumā. Pēc tam izmēģiniet izrakstīšanos vai konta noņemšanu. Pieteikšanās un reģistrēšanās veidlapās ievadītie dati tiks saglabāti.

Demonstrācijā fona sistēmu simulē tās pašas izcelsmes lokālie glabāšanas dati. Kontu sarakstā tiek koplietoti tikai skaitliskie ID, pieteikšanās statuss un pieteikšanās veidi. Mobilais tālruņa numurs tiek glabāts atsevišķi ar `webc:phone:auth-demo`; noklikšķinot uz "Atiestatīt demonstrāciju", tas tiek iztīrīts. Segvārds un parole tiek glabāti tikai pašreizējās lapas atmiņā, tāpēc citās lapās pašizveidots konts tiks parādīts kā "demonstrācijas lietotājs". Ražošanas integrācijā izmantojiet `setBroadcast`, lai konfigurētu translācijas kanālu.

## Pieteikšanās un kontu pārvaldība

- Pašreizējais konts vienmēr ir saraksta pirmajā vietā. Noklikšķiniet uz konta rindas vai bultiņas pa labi, lai pārietu uz šo kontu. Noklikšķinot uz izrakstījušies konta, varat pieslēgties no jauna.
- Darbvirsmas versijā, novietojot kursoru virs konta rindas vai fokusējot to ar tastatūru, avatāra vietā tiek parādītas darbību pogas. Skārienekrāna ierīcēs darbību pogas ir redzamas vienmēr. Noklikšķiniet uz bultiņas pa labi no konta, izvēlieties "Izrakstīties" un izrakstieties no šā konta. Noklikšķinot uz miskastes, tiek noņemts izrakstījušies konta parādīšanas ieraksts.
- Saraksta apakšējā labajā pusē esošā poga "Izrakstīties no visiem" izrakstās no visiem šajā ierīcē glabātajiem kontiem, bet saglabā ierakstus. Pēc pilnīgas izrakstīšanās tiek parādīts tikai "Pievienot kontu".
- Ja kontu ir daudz, saraksts aizņem ne vairāk kā 40 % no ekrāna augstuma. To var pārlūkot ar ritini, skārienu vai velkot ritināšanas joslu.
- Noklikšķiniet uz "Pievienot kontu" kreisajā pusē, lai atvērtu pieteikšanās veidlapu, un uz bultiņas atpakaļ augšējā kreisajā stūrī, lai atgrieztos kontu sarakstā. Ja reģistrēšanai vai paroles atiestatīšanai ir pieejami divi veidi, veidlapas atpakaļbultiņa vispirms atgriežas izvēles lapā un pēc tam — sākotnējā pieteikšanās veidā. Pārslēdzoties no SMS pieteikšanās uz reģistrēšanos, atgriežoties tiek saglabāts mobilais tālruņa numurs, bet pārbaudes kods tiek iztīrīts.
- Trešo pušu pieteikšanās pogas tiek izvietotas vienā rindā atbilstoši pieejamajai platībai. Ja vietas nepietiek, noklikšķiniet uz "Vairāk pieteikšanās veidu", lai atvērtu ikonu paneli. Ar bultiņu tastatūru izvēlieties platformu un nospiediet Enter, lai pieslēgtos.
- Pieteikšanos ar e-pasta adresi un ar tālruņa numuru var pārslēgt. Pārslēdzoties saglabā e-pasta adresi un tālruņa numuru, iztīra paroli un apstiprinājuma kodu. Pēc paroles veiksmīgas atjaunošanas atgriežas pie attiecīgā kanāla paroles pieteikšanās.
