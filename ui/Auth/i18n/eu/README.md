# Saio-hasieraketa, erregistroa eta kontu anitz arteko aldaketa

Exegetu `webc add Auth`; barruko ezarpen-orria behar bada, exegetu `webc add UserConf`. Lehenik lotu kontu-administratzeko interfazea, eta gero aukeratu zein saio-hasierako bide irekitzen diren. Post elektronikoa, telefono-pasauza, SMSa eta hirugarrenen baimena, guztiak modu independentean gaitu daitezke.

Kontu-egoera modu independentean har daiteke. Saio-hasierako okina edo barnean montatutako ikuspegia irekitzen denean soilik kargatzen dira formularioa eta kontu-zerrenda; itxaronaldian `Load` erakusten da. Leihoa itxi ondoren, berretartu den modulia ez da gehiegi montatzen.

## Kontu-administratzeko hasieratzea

`init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` funtzioaren lehenengo bost argumentuak aplikazioak emandako funtzioak dira. Adibidean `initSettings` [UserConf](https://webc.site/zh/ui/UserConf)-ren `init` da. Seigarren argumentua ezarpen-orria montatzeko funtzioa da; kenduta badago, ezarpen-sarrera ezkutatu egiten da. Zazpigarren argumentua erabiltzaile-hitzarmenaren Markdown helbidea da. Hitzarmena soilik behar denean, `undefined` pasatu seigarren postura.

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

## Kontu-ezarpenak

Kontu unekoaren eta beste kontu saio-hasieratu batzuen menuek «Ezarpenak» erakutsi dezakete. Sakatzean, hautatutako kontuaren datuak bertze leiho batean zabalduko dira, saio-hasierako identitatea gorduta. Goiko ezkerrean zerrendara itzultzen da, eta beheko itxiteko botoiak leihoa amaitzen du. Saioa amaitu duten kontuak ez du ezarpen-sarrerarik.

`settings(dom, uid, refresh, onBack)` erabiltzaile-IDren arabera montatzen da eta desmontatzeko funtzioa itzultzen du. Ezarpen-orri eztabaitzailea denean, `onBack()` deitu kontu-zerrendara itzultzeko. Datuak gorde ondoren, `refresh()` deitu kontu-zerrenda berrizteko. [UserConf](https://webc.site/zh/ui/UserConf) erabiliz, honen ordena jarraitu daiteke: avatarra, erabiltzaile-izena, hainbat posta elektronikoa, hainbat telefono-zenbakia, pasauza eta eremu pertsonalizatuak. Adierazpena erabiltzen denean, kode egiaztapena `123456` da, eta jatorrizko pasauza `demo`. Aldaketa guztiak orri unean soilik gordetzen dira.

## Zein balio itzultzen den saio-hasieraketa arrakastatsuak

Posta elektronikoarekin pasauza, telefonoarekin pasauza, SMS kode egiaztapenarekin eta hirugarrenen bidezko saio-hasieraketa arrakastatsuak direnean,

- `loginEmail(email, password)` arrakastaz itzultzen du `[1, 'Mira']`.
- `loginPhone(phone, password)` eta `loginSms(phone, code)` kontu berean sartzen direnean, biak `[4, 'Noah']` itzultzen dute.
- `authorize(type_id, uid)` WeChat bidezko autorizazioa lortzen denean, adibidez `[1042, '林夏']` itzultzen du.

Aurrekoak datu erakustailuak dira. Atzealdeko callback guztiak emaitzak zuzenean itzuli ditzakete, edo emaitza hori erresolbatzen duen Promise bat itzuli dezakete. Sarrera arrakastatsua gertatzen denean, zerbitzariak saioa ezarrita egon beharko du, eta hurrengo `accountLi()` kexak `uid` eta `name` berdinak irakur ditzake, lerro horren egoera `CURRENT` delarik.

## Kontu-zerrendak zer itzultzen du

`accountLi()` kontu lerroen zerrenda itzultzen du, lerro bakoitzaren formatua `[uid, name, state, method, account?, avatar?]` delarik. Erregistroik ez badago, `[]` itzultzen du. Kutsaketa huts egiten badu, akatsa jaurtitzen du; interfaziak berriz saiatzeko aukera ematen du.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` eta `name` saio hasieraren emaitzarekin bat datoz. Erabiltzaile bakoitzari lerroa. GSM zen
- `state` kontuaren egoera adierazten du. `CURRENT` (2) kontu unekoa da, `SIGNIN` (1) bestelako kontu sarituta da, `EXITED` (0) kontu irtena da. Gehienez lerro batek kontu unekoa adierazten du.
- `method` sarrera moduaren zenbaki-identifikatzailea da. S-meailua `EMAIL` (1), telefono-pasahitza `PHONE` (5), SMS `SMS` (4). Hirugarrenen sarrerarako `setProvider`-eko plataforma IDa zuzenean jarri behar da.
- `account` s-meailu edo telefono-zenbakia da, zerrendan erakusteko eta berriz sartzeko balioa berreskuratzeko. Telefono-zenbakiak atal-zenbakia eta hasierako zeroak mantendu behar ditu. Kontua eta ezizena berdinak badira, behin bakarrik erakusten da.
- `avatar` aukerako [irudia](https://webc.site/zh/ui/Avatar) irudiaren helbidea da. Hirugarrenen kontuak irudia duenean bostgarren zutabea kate hutsa jarri, ez duenean laugarren zutabean bukatu daiteke. Helbiderik ez bada bidali edo kargatzeak huts egiten badu, ez erakutsi irudirik, ezizeneko lehen letrarik edo ordezko irudirik. Irudia lerroaren amaieran dago; kontu irtenen irudia grisa da.

Adibidez, `[1042, 'Lin Xia', CURRENT, 15]` adibidean, `1042` erabiltzailea identifikatzen du eta `15` WeChat. Atzeko aldeak plataformaren IDa soilik itzultzen du; zerrendak eta saioa hasteko botoiak `setProvider`-eko plataformaren izena partekatzen dute, txineraz «Weixin» eta ingelesez «WeChat» erakutsiz. Interfazeak ez du erabiltzailearen IDa edo plataformaren IDa erakusten.

## Aldaketa, irtea eta kenduta

- `switchAccount(uid)` kontu sarituta batera aldatzeko edo kontu unean sartzeko. Arrakastarekin `[uid, name]` itzultzen du.
- `signout(uid)` kontu batetik ateratzeko. Arrakastarekin `ACCEPTED` itzultzen du, lerroa mantenduz eta egoera `EXITED`-ra aldatuz.
- `signoutAll()` makina honetako kontu guztietatik ateratzeko. Arrakastarekin `ACCEPTED` itzultzen du, erregistro guztiak mantenduz.
- `forget(uid)` zerrendako kontu irtenen erakusketa-erregistroa zerbitzaritik kentzeko. Arrakastarekin `ACCEPTED` itzultzen du. Erabiltzaileak berriz sartu ahal izango du.

`ACCEPTED`-en balioa `1` da. Ekintza hauek ez badazkarrekin `REJECTED` (0) itzultzen da; eskera akatsarekin amaitzen bada, akatsa irraitzen da. Ekintzen bitartean botoia bere lekuan [Kargatzen](https://webc.site/zh/ui/Load) animazioa erakusten du. Arrakastarekin zerrenda berriz kontsultatzen da; hutsarekin berriz saiatu ahal izaten da.

Elkartzaia itxtea interfazearen itxaromena amaitzen du soilik. Bidalitako sarrera, erregistroa, pasahitzaren berreskuratzea, aldaketa, irtea eta kendaketa ekintzak jarraitzen dute. Saio-aldaketa arrakastarekin gero, Auth-ek jarraipeneko kontuen zerrenda berritzen du eta beste etiketei jakinarazten die. Kode-egia bidaltzeko `send` deitzaileak soilik `AbortSignal` jasoten du.

## Sarrera moduak beharrezan gaitu

Kanal bakoitza behin konfiguratzen da. Saioa hasteko egiaztapenak porrotatzean `REJECTED` (0) itzultzen da, kontua erregistratu gabe dagoenean `NOT_REGISTERED` (-1), eta eskaeran akatsa gertatzen bada akatsa sortzen da. Konstante guztiak `./ui/Auth/_.js`-en inportatzen dira.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` posta elektronikoaren pasahitza bidezko saioa hastea gaitzen du.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` SMS eta telefonoaren pasahitza bidezko saioa hasteko konfigurazio bakarra ematen du.
- Telefonoaren pasahitza soilik erabiltzeko `setSms(undefined, loginPhone)` deitu daiteke. SMS soilik erabiltzeko `setSms(loginSms, undefined, sendSms)` deitu daiteke. Saio-orriak [TabLine](https://webc.site/zh/ui/TabLine) erabiltzen du kanalak aldatzeko. Telefonoaren saio-modu biak gaituta daudenean, «Telefonoan sartu»-en ondoan dagoen [DropChoice](https://webc.site/zh/ui/DropChoice) bidez aldatzen da. Izenburua ez da aldatzen; gezia modu unekoena adierazten du. Telefono-zenbakia mantentzen da, pasahitza eta egiaztapen-kodea garbitzen dira.
- Berriro konfiguratzek kanala osorik ordezkatzen da. `offEmail()`, `offSms()` edo `offProvider()` deitu daiteke atzerako deien talde osoa bereizita ezabatzeko.

## Telefonoaren eremu-kodea

Telefonoaren pasahitza bidezko saioa, SMS bidezko saioa, erregistroa eta pasahitzaren berrezarpena partekatzen dute [InputPhone](https://webc.site/zh/ui/InputPhone). Eremu-kodea, eskualde-izena edo bi karaktereko eskualde-kodea sar daiteke iragazteko, edo zenbaki-osoa egingo duzu telefono-zenbakiaren lerroan. Saio-modua edo interfazearen hizkuntza aldatzean, betetako zenbakia eta eremu-kodea mantentzen dira.

Auth-ek `setName('auth')` deitu eta azken betetako telefono-zenbakia, eremu-kodea eta eskualdea gailuko localStorage-en `webc:phone:auth`-en gordetzen du. Jatorri berberreko tabeetan sinkronizatzen da; pasahitzak eta egiaztapen-kodeak ez dira gordetzen. Kontu zehatz batzuetan berriro sartzean, kontu hori betetzeko lehentasuna ematen zaio. Erregistroa ez dagoenean, interfazearen uneko hizkuntzaren arabera eremu-kode lehenetsia irteka egiten da. Telefono-zenbakia garbitzean eremu-kodea mantentzen da. Gailua partekatzean beste pertsonaek ere ikus ditzakete gordetako zenbakiak.

Telefono-kanalaren atzerako deien guztiek gaineratze-ikurra eta eremu-kodea dituzten kateak jaso ditzakete. Adibidez, +86 hautatuz eta `13800000000` sartuz, bidatzeko `sendSms(SMS, '+8613800000000', signal)` deitzen da, egiaztatzeko `loginSms('+8613800000000', '123456')`. Kontu zerrendak ere formatu horretan betetzen da. Eremu-kodea aldatzean egiaztapen-kodea garbitzen da; jatorrizko zenbakiara itzulita jatorrizko berridazpeneko zenbaketa atzerakoa jarraitzeko aukera eman ahal da.

## Erregistroa eta pasahitzaren berrezarpena

Posta elektronikoak eta telefonoak atzerako deien formatu honak partekatzen dituzte. `account` kanal uneko posta elektroniko edo telefono-zenbakia da, `code` aurretiko zeroak gordetzen dituen egiaztapen-kode katea da. Egiaztapenak porrotatzean `REJECTED` itzultzen da, eskaeran akatsa gertatzen bada akatsa sortzen da.

- `send(kind, account, signal)` arrakastarekin hurrengo bidalketa baimendutakoa izan arteko segunduak itzultzen ditu. Demoak lehenetsitako `60` itzultzen du; integrazio ofizialan zerbitzariak itzultzen dituen segunduak erabiliko dira. `kind` SMS saioa `SMS` (4), erregistroa `SIGNUP` (2) edo pasahitzaren berrezarpena `RESET` (3) da. [InputCode](https://webc.site/zh/ui/InputCode) erabilera, kanala eta kontua bereizita zenbaltzen du, bidalketa garaian eta zenbaketa atzerakoan bidali botoia desgaitzen du.
- `reset(account, newPassword, code)` arrakastarekin `ACCEPTED` itzultzen da. Kanal honek egiaztapen-kodearen bidalketa eta pasahitza bidezko saioa aldi berean konfiguratu behar ditu. Arrakastaren ondoren kanal horretako pasahitza bidezko saio-orrira itzultzen da.
- `signup(account, name, password, code)` erregistratzen eta sartzen du; arrakastarekin `[uid, name]` itzultzen da. Kanal honek egiaztapen-kodearen bidalketa konfiguratu behar du. Saioa hastean `NOT_REGISTERED` itzultzen bada, erregistro prozesura joan daiteke. Erregistroa soilik gaituta, `setEmail(loginEmail, send, undefined, signup)` deitu daiteke.
- Erregistratzeko edo pasahitza berrezartzeko sakatzean, erabilgarri dauden kanalen arabera sarrera erabakitzen da. Biak eutsita daudenean, telefono-zenbakia edo posta elektroniko hautatu lehenik; bakarra bada zuzenean bete, erabilgarri dagoen kanalik ez badago sarrera ezkutatzen da. Hautapen-orriara itzulita posta elektronikoa eta telefono-zenbakia bereizita mantentzen dira. Pasahitz-en lerroak [InputPassword](https://webc.site/zh/ui/InputPassword) berrerabiltzen du.
- `agreementUrl` ematean, erregistro-botoiaren azpian «Erabiltzaile Akordioa» erakusten da. Sakatzean [BoxMd](https://webc.site/zh/ui/BoxMd) bidez dokumentua irekitzen da; helbideko `$LANG` uneko hizkundetzarekin ordezkatzen da. Akordioa itxita, jatorrizko formularioa eta egiaztapen-kodearen zenbaketa atzerakoa mantentzen dira. Helbidea utzita, lerro osoa ezkutatzen da.

## Hirugarrenen bidezko saioa hastea

`setProvider(authorize, provider_li)` zerrendako ordenari jarraituz plataformak erakusten ditu. Baimen-atzerako deia `authorize(type_id, uid)` da.

- Plataformerako botoia sakatzean `uid` `0` da. Kanpo geratutako kontutik berriro baimena ematean, lerro horren zenbaki-erabiltzaile ID-a pasa behar da, plataforma berberako kontu anitzak bereizi ahal izateko.
- Baimena arrakastarekin `[uid, name]` itzultzen da. Adibidez, «Lin Xia» erabiltzailea WeChat bidez sartzen bada, lerro nagusian «Lin Xia» erakusten da, eta lerro bigarrian «WeChat».
- Erabiltzaileak baimena utziz gero, zuzenean `return` edo `null` itzuli. Dialogoak jatorrizko orria, betetako edukia eta jatorrizko iradokera mantenten ditu; berriro saia daiteke. Esploziki `NOT_REGISTERED` itzultzean soilik konfigurazioaren arabera erregistro prozesura joan daiteke.
- Plataformaren mota ID-a zerbitzariko kontu-erregistroko `method`-ekin bat dator; elkarrekik errepikapenik gabe `1`-tik `5`-ra saiatu ez den osoko zenbaki positiboak erabili.

```js
const offProvider = setProvider(authorize, [
  ['Enpresa kontua', 'CompanyLogin', 21],
  ['Lankideak', 'PartnerLogin', 22]
])
```

Lerro bakoitza `[izen erakuslea, CSS klase-izena, mota ID]` da. Ikonoek SVG atzeko-irudiak erabiltzen dituzte. Klase berea [DropBar](https://webc.site/zh/ui/DropBar) lerro-barneko botoian eta [DropGrid](https://webc.site/zh/ui/DropGrid) paneilari aldi berean aplikatzen zaio.

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` bederatzi plataformako adibide-zerrenda eskaintzen du eta lagundeko itxurak importatzen ditu. Negocioaren arabera aukeratu, ordenatu eta mota IDak aldatu daitezke. Guztiz pertsonalizatzeko, `setProvider` importatu eta zure itxurak eman besterik ez da behar.

## Sesioa eta sinkronizazioa

- `onAuth(renderUser, showError?)` harpidetza hasieran kontua kontsultatzen du, eta ondoren uneko erabiltzailearen IDa eta zerrenda `renderUser(uid, rows)`-ri pasatzen dizkio. Uneko konturik ez dagoenean, IDa `0` da. Kontsulta huts egingo balio, soilik `showError(error)` deitzen du. Bi itzulpenek itzuliketarik ez dute behar.
- `setBroadcast('app:auth')` jatorri bereko leiho-zatiaren sinkronizazioa gaitzen du. Kanalak berreskuratzearen jakinarazpena bidaltzen du soilik; leiho-zati bakoitzak bere kontua kontsultatzen du. Aplikazioak beste lekuan sesioa aldatzean `await authRefresh()` deitu behar da. Honek berreskuratzeak osatuta zainduko du, eta zerrenda `onAuth` bidez ematen da.
- `init`, `onAuth` eta `setXxx` bakoitzak garbitzeko funtzio independentea itzultzen du. Orria utzian `offWatch()` deitu behar da harpidetxea utzteko. Aplikazioa aldatzean `offAccounts()`, `offEmail()` eta abar deitu behar da konfigurazioa askatzeko.
- Sarbete instance independentea behar duzunean, `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')` esportazio izendatua erabili behar da. `methods(channel)` kanal horren itzulpenen zerrenda itzultzen du, `providerLi()` `[autorizazio-funtzioa, plataforma-zerrenda]` itzultzen du, `renderAvatar` kontuaren avatarra erakusten du, eta `phone_name` telefono-zenbakien zirriborraren izena da. Instance independentearen `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` itzultzen du; moduluaren esportazio lehenetsiak `setEmail`, `setSms`, `setProvider` eta aplikazio-mailako instancea partekatzen du.

## Modalak eta barrukoa

`authOpen(dom?)` [Box](https://webc.site/zh/ui/Box)-ri lotuta dago, eta orriaren goi-nodoan muntatzen da lehenetsita. Sarbetea edo trukatzeak lortzen bada `[uid, name]` itzultzen da; itxita, utzita edo oraindik ez bada hasitza, `false` itzultzen da. Itxita, fokua berreskuratzen da. Orria deskargatzeko modala erabat itxi behar bada, `const [result, close] = authDialog(dom)` deitu eta `await result` erabil daiteke emaitza bera lortzeko.

Barrukoa erabiltzeko, esportazio lehenetsia `Auth` erabili behar da. `const unmount = Auth(dom, onDone)` deitu muntatzeko, eta lortzean `onDone([uid, name])` itzulpen aukerakorra exekutatzen da. Orria utzian `unmount()` deitu behar da.

## Eskerrak sarbetea behar duenean modala automatikoki agertzea

`webc add api` exekutu eta aplikazioaren sarrera-puntuan [init(url)](https://webc.site/zh/ui/api) egin behar da. Konfigurazio lehenetsiak [Auth.hix](https://webc.site/zh/ui/Auth.hix) bidez `NeedSignin` kudeatzen du. Paraleloko eskerrak modala partekatzen dute, eta eskerra bakoitzak bere jatorrizko akatsa gordetzen du. Sarbete ondoren, negozioak erabakitzen du berriro saiatuko den. Sarbete logika independentea erabiltzean RPC konfiguratu behar ez da.

Sortutako sarbete RPC kontuen interfaziari lotzean, balio jatorrizkoa mantendu behar da. Sarbete interfazioak bisitariak deitzeko baimena eman behar du.

```js
setEmail(loginRpc)
```

## Adibide-kontuak eta pasahitzak

Demoak ez du zerbitzu errealekin lotzen; ez sartu pasahitz erreala. «Demoa berrezarri» sakatzen bada, hasierako kontuak berreskuratzen dira.

- Mira · `mira@example.com` · pasahitza `demo` · uneko kontua
- Kai · `kai@example.com` · pasahitza `demo` · sartuta, sakatu trukatze
- Alex · `demo@example.com` · pasahitza `demo` · atera da, sakatu berriro sartu
- Posta sarbete orrian `new@example.com` eta edozein demo pasahitza idatzi; bidali ondoren, «Postaz erregistratu» hautatu; posta jada bete egiten da, eta eziztuza eta pasahitza aske erabiltzen dira. Telefono sarbetean +86 hautatu eta `13800000000` idatzi, pasahitza `demo`, edo SMS sarbetea erabiltzen duzu. Erregistroa, pasahitza berreskuratzea eta SMS sarbetearen demo kodeak `123456` dira. Bidaltzean Load animazioa soilik erakusten da; bidaltzean eta 60 segundoko berriro bidaltze-inbertsioan bidalketa-botoia desgaituta egoten da. Bidalketa ondo gertatzen bada, botoian «Kodea bidali da» eta gainerako segunduak erakusten dira, eta sarrera-errautsian idazten jarraitu dezakezu.
- Hirugarrenen kontuaren sarbiderako Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab eta Facebook eskaintzen dira. Behera-berrehun sakatu gehiago sarbete moduak esperimentatzeko. WeChat demo erabiltzailea «Lin Xia» da. Hizkuntza aldatzeak plataforma erakus izenak besterik ez du aldatzen. Autorizazio guztiak lokal simulazioak dira.

## Leiho-zati anitzeko sinkronizazioa

Demolagatik bere browser berean bi orri ireki eta kontu zerrendak banaka ireki. Lehen orrian Kai-rera trukatzean, bigarren orriko uneko kontua automatikoki goian ezartzen da. Orain saiatu ateratzen edo kontua kentzen. Idazten ari zaren sarbete edo erregistro formularioak sarrerak gordetzen ditu.

Demoak jatorri bereko lokal biltegia erabiltzen du atzealdea simularako; kontu zerrendak zenbaki IDak, sarbete egoera eta sarbete modua soilik partekatzen du. Telefono zenbakia `webc:phone:auth-demo` bereizketa baten bidez erabiltzen da; «Demoa berrezarri» sakatzen bada, hutsik egiten da. Eziztuza eta pasahitza uneko orriaren memoria izendatua gordetzen dira; beste orrietan, eraiki kontuak «Demo erabiltzailea» bezala erakusten dira. Ofizialki lotzean, `setBroadcast` erabili behar da difusio kanala konfiguratzeko.

## Sarbetea eta kontuen kudeaketa

- Uneko kontua beti lehen posizioan dago. Kontu lerroa edo eskuinera-berrehuna sakatzen bada, kontu horretara sartzen duzu. Ateratako kontua sakatzen bada, berriro sartu daiteke.
- Mahaigainekoan kontu lerroan gainetik pasatzen edo teklatuarekin fokuratzen, avatararen tokian eragile-botoiak erakusten dira. Ukitu-pantailako gailuetan eragile-botoiak beti ikusgai daude. Kontuaren eskuinaldeko behera-berrehuna sakatu, «Ateratzea» hautatu kontu horretatik ateratzeko. Zaborraren ikurra sakatzen bada, ateratako kontuaren erakus-erregistroa kentzen da.
- Zerrendaren beheko eskuineko «Guztia ateratzea» uneko gailuko kontu guztiak ateratzen du, erregistroak gorduta. Guztia ateratzean, «Kontua gehitu» besterik ez da erakusten.
- Kontu asku bada, zerrendak ikuspekoaren altuera maximo 40% izan dezake; gurpila, ukidura edo biratze-barral arrastatuz nabigatu daiteke.
- Ezkerreko «Kontua gehitu» sakatzen bada, sarbete formulariora sartzen da; goiko ezkerreko itzul-bereihun sakatzen bada, kontu zerrendara itzultzen da. Erregistroa edo berreskuratzeak bi modu baditu, formularioko itzul-bereihunek lehen hautapen orrira, eta ondoren jatorrizko sarbete modura itzultzen du. SMS sarbetea erregistratzerako, itzulera telefono zenbakia gordetzen du eta kodesua hustuen du.
- Hirugarrenen sarbete botoiak erabilgarri zabalera zehaztutako lerro batean antolatuta daude. Espazioa nahikoa ez bada, «Sarbete modu gehiago» sakatu ikur-panela zabaltzeko, norabide-teklusak plataforma hautatzeko, eta Enter sakatu sarbeterako.
- Posta elektronikoaren bidezko sarrera eta telefono-zenbakiaren bidezko sarrera aldatu daitezke. Aldatzean, posta elektronikoa eta telefono-zenbakia mantendu, eta pasahitza eta egiaztapen-kodea garbitu. Pasahitza arrakastaz berritu ondoren, dagokien kanalaren pasahitz-sarrera itzuli.
