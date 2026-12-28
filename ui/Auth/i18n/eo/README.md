# Ensaluto, registrado kaj interŝanĝo de pluraj kontoj

Rulu `webc add Auth`; se vi bezonas ankaŭ enkonstruitan agordpaĝon, rulu poste `webc add UserConf`. Unue ligu la interfacon por kontoadministrado, poste elektu, kiujn ensalutmanierojn vi volas disponigi. Retpoŝto, telefono kun pasvorto, SMS kaj rajtigo per triaj servoj povas esti aktivigitaj sendepende.

La stato de kontoj povas esti abonata sendepende. La formularo kaj la listo de kontoj estas ŝarĝataj nur kiam la ensaluta fenestro estas malfermita aŭ la enmetita vidaĵo estas alkroĉita; dum atendado montriĝas `Load`. Post fermo de la ŝprucfenestro, malfruaj moduloj ne estos alkroĉitaj.

## Komencigo de kontoadministrado

La unuaj kvin parametroj de `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` estas funkcioj provizitaj de la aplikaĵo. En la ekzemplo, `initSettings` estas la `init` de [UserConf](https://webc.site/zh/ui/UserConf). La sesa parametro estas funkcio por alkroĉi la agordpaĝon; se ĝi estas preterlasita, la aliro al agordoj estas kaŝita. La sepa parametro estas la Markdown-adreso de la uzanta interkonsento. Se vi bezonas nur la interkonsenton, transdonu `undefined` kiel la sesan parametron.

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

## Kontoagordoj

La agordmenuo de la nuna konto kaj tiu de aliaj ensalutintaj kontoj ambaŭ povas montri 「Agordoj」. Post klekado, la profilo de la elektita konto malfermiĝas en la sama ŝprucfenestro, dum la nuna ensalutinta identeco restas konservita. Supre maldekstre troviĝas butono por reveni al la listo; sube la fermobutono fermas la ŝprucfenestron. Elsalutintaj kontoj ne havas aliron al agordoj.

`settings(dom, uid, refresh, onBack)` alkroĉas laŭ la uzanta identigilo kaj redonas funkcion por malkroĉi. Ĉiagardaj agordpaĝoj alvoku `onBack()` por reveni al la listo de kontoj. Post sukcesa konservado de la profilo, alvoku `refresh()` por ĝisdatigi la liston de kontoj. Uzante [UserConf](https://webc.site/zh/ui/UserConf), oni povas sinsekve aldoni profilbildon, uzantonomon, plurajn retpoŝtojn, plurajn telefonnumerojn, pasvorton kaj ĉiagardajn kampojn. En la demonstraĵo estas uzata la kontrolkodo `123456`, kaj la origina pasvorto estas `demo`. La ŝanĝoj restas nur en la nuna paĝo.

## Kio estas redonata post sukcesa ensaluto

Post sukcesa ensaluto per retpoŝto kaj pasvorto, telefono kaj pasvorto, SMS-kontrolkodo aŭ tria servo, estas redonata `[uid, name]`. Ankaŭ registrado kaj ensaluto aŭ interŝanĝo de konto redonas tiujn du valorojn. `uid` estas pozitiva entjera uzanta identigilo asignita de la servilo, kaj `name` estas ĉeno de signoj por la kromnomo. La interfaco montras la kromnomon, sed por ĉiuj kontooperacioj ĉiam uzatas `uid`.

- `loginEmail(email, password)` sukcese redonas `[1, 'Mira']`.
- Kiam `loginPhone(phone, password)` kaj `loginSms(phone, code)` ensalutas al la sama konto, ambaŭ redonas `[4, 'Noah']`.
- Kiam `authorize(type_id, uid)` sukcese rajtigas per WeChat, ĝi ekzemple redonas `[1042, '林夏']`.

Jen estas nur demonstraĵaj datumoj. Ĉiuj malfrualvokoj de la backendo povas rekte redoni la rezulton aŭ redoni Promeson, kiu solviĝas al tiu rezulto. Post sukcesa ensaluto, la servilo jam establis sesion; la sekva voko al `accountLi()` povas legi la samajn `uid` kaj `name`, kaj la stato de tiu linio estos `CURRENT`.

## Kion redonas la listo de kontoj

`accountLi()` redonas aron de kontolinioj, kies ĉiu havas la formaton `[uid, name, state, method, account?, avatar?]`. Se nenia registro ekzistas, ĝi redonas `[]`. Se la serĉo malsukcesas, eraro estas ĵetita, kaj la interfaco proponas reprovon.

```js
const rows = [
  [1042, 'Ling Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` kaj `name` kongruas kun la ensalutrezulto. Ĉiu uzanto havas unu linion. Kiam la sama telefonnumero ŝanĝas de ensaluto per pasvorto al ensaluto per SMS, la `method` de la ekzistanta linio estas ĝisdatigita.
- `state` indikas la staton de la konto. `CURRENT` (2) signifas la nunan konton, `SIGNIN` (1) signifas alian ensalutintan konton, kaj `EXITED` (0) signifas elsalutintan konton. Maksimume unu linio povas esti la nuna konto.
- `method` estas cifera kodo de la ensalutmaniero. Retpoŝto estas `EMAIL` (1), telefono kun pasvorto estas `PHONE` (5), kaj SMS estas `SMS` (4). Por ensaluto per tria servo, rekte enmetu la platforman ID-on el `setProvider`.
- `account` estas ĉeno de signoj por retpoŝto aŭ telefonnumero, uzata por montri la liston kaj plenigi denove la datumojn dum reensaluto. Ĉe telefonnumeroj restas la regionkodo kaj la komenca nulo. Se la konto kaj la kromnomo estas samaj, ĝi estas montrita nur unufoje.
- `avatar` estas opcia adreso de [profilbildo](https://webc.site/zh/ui/Avatar). Por kontoj de triaj servoj kun profilbildo, la kvinan kolonon lasu malplena; sen profilbildo, la linio povas finiĝi ĉe la kvara kolumno. Se la adreso ne estas transdonita aŭ la bildŝarĝo malsukcesas, nek profilbildo nek la komenca signo de la kromnomo aŭ la rezervbildo estos montritaj. La profilbildo troviĝas ĉe la fino de la linio, kaj ĉe elsalutintaj kontoj ĝi montriĝas griza.

En `[1042, 'Lin Xia', CURRENT, 15]`, `1042` identigas la uzanton, kaj `15` identigas WeChat. La backendo redonas nur la platforman ID-on; la listo kaj la ensaluta butono ambaŭ uzas la platforman nomon de `setProvider`, kiu montriĝas kiel 「WeChat」 en la ĉina kaj kiel 「WeChat」 en la angla. La interfaco ne montras la uzantan ID-on nek la platforman ID-on.

## Interŝanĝo, elsaluto kaj forigo

- `switchAccount(uid)` interŝanĝas al ensalutinta konto aŭ malfermas la nunan konton; sukcese ĝi redonas `[uid, name]`.
- `signout(uid)` elsalutas el unu konto; sukcese ĝi redonas `ACCEPTED`, konservante la linion kaj ŝanĝante ĝian staton al `EXITED`.
- `signoutAll()` elsalutas el ĉiuj kontoj sur la aparato; sukcese ĝi redonas `ACCEPTED`, konservante ĉiujn registrojn.
- `forget(uid)` forigas de la servilo la montradon de elsalutintaj kontoj en la loka listo; sukcese ĝi redonas `ACCEPTED`. La uzanto ankoraŭ povas reensaluti.

La valoro de `ACCEPTED` estas `1`. Se ia operacio estas rifuzita, estas redonata `REJECTED` (0); se ia peto kaŭzas eraron, eraro estas ĵetita. Dum la operacio, la butono montras la animacion [Load](https://webc.site/zh/ui/Load) surloke. Post sukceso, la listo estas denove serĉata; post malsukceso, reprovo estas permesata.

Fermado de la ŝprucfenestro nur finas la atendadon en la interfaco. Jam senditaj operacioj por ensaluto, registrado, resetaĵo de pasvorto, interŝanĝo, elsaluto kaj forigo plu plenumiĝas. Post sukcesa ŝanĝo de sesio, Auth refreŝigas la liston de kontoj, kiun ĝi ankoraŭ abonas, kaj informas aliajn foliojn. Nur la `send`-malfrualvoko por sendi kontrolkodon akceptas `AbortSignal`.

## Aktivigo de ensalutmanieroj laŭbezone

Ĉiu kanalo konfiguriĝas unufoje. Fiaskinta enskriva validigo revenas `REJECTED` (0), ne registrita konto revenas `NOT_REGISTERED` (-1), ĉe peteca eraro la eraro estas lanĉita. Ĉiuj konstantoj estas importitaj el `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` aktivigas enskrivon per retpoŝta pasvorto.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` konfiguras SMS-an kaj poŝtelefonan pasa enskribon unue.
- Nur per poŝtelefona pasa enskribo oni povas voki `setSms(undefined, loginPhone)`. Nur per SMS oni povas voki `setSms(loginSms, undefined, sendSms)`. La enskriva paĝo uzas [TabLine](https://webc.site/zh/ui/TabLine) por ŝanĝi kanalon. Kiam ambaŭ poŝtelefona enskriboj estas aktivigitaj, oni ŝanĝas per [DropChoice](https://webc.site/zh/ui/DropChoice) apud "Poŝtelefona enskribo". La titolo restas senŝanĝa, sago indikas la nunan metodon. La poŝtelefona numero estas konservata, la pasvorto kaj kontrolkodo estas purigataj.
- Rekonfigurado anstataŭas la tutan kanalon. Vokante `offEmail()`, `offSms()` aŭ `offProvider()` oni povas respektive forigi tutan grupon de kromprogramoj.

## Poŝtelefona distriktnumero

Poŝtelefona pasa enskribo, SMS-enskribo, registriĝo kaj pasvorta restarigo komune uzas [InputPhone](https://webc.site/zh/ui/InputPhone). Oni povas enigi distriktnumeron, regionnomon aŭ du-cifran regionan kodon por filtrado, aŭ alglui plenan numeron en la poŝtelefona numerujo. Ĉe ŝanĝo de enskribo-metodo aŭ interfaca lingvo, la enigitaj numero kaj distriktnumero estas konservataj.

Auth vokas `setName('auth')` kaj konservas la lastenigitan poŝtelefonan numeron, distriktnumeron kaj regionon en la loka `localStorage` ĉe `webc:phone:auth`. Ĝi sinkroniĝas inter samfontaj fenoj; pasvorto kaj kontrolkodo ne konserviĝas. Reenskrivante specifitan konton, tiu konto estas preferata por retroplenigo. Sen registro, la defalta distriktnumero inferiĝas laŭ la nuna interfaca lingvo. Post purigado de la poŝtelefona numero, la distriktnumero restas. Aliaj uzantoj sur komuna ekipamento ankaŭ povas vidi la konservitan numeron.

Ĉiuj poŝtelefona kromprogramoj ricevas ciferecan ĉenon kun plus signo kaj distriktnumero. Ekz., elektante +86 kaj enigante `13800000000`, ĉe sendado oni vokas `sendSms(SMS, '+8613800000000', signal)`, ĉe validigado oni vokas `loginSms('+8613800000000', '123456')`. Konta listo ankaŭ uzas tiun formaton por retroplenigo. Post ŝanĝo de distriktnumero la kontrolkodo estas purigita; revenante al la origina numero, la originala inversa komptado por retransendo daŭras.

## Registriĝo kaj pasvorta restarigo

Retpoŝto kaj poŝtelefono komune uzas la jenajn kromprogramajn formaton. `account` estas la retpoŝta aŭ poŝtelefona numero de la nuna kanalo, `code` estas kontrolkoda cifereca ĉeno kun konservitaj antaŭaj nuloj. Validigo fiaskante revenas `REJECTED`; ĉe peteca eraro la eraro estas lanĉita.

- `send(kind, account, signal)` sukcese revenas la sekundojn ĝis la permesata sekva sendado. Demo defaŭte revenas `60`; ĉe formala konekto, la sekundoj revenitaj de la servilo validas. `kind` estas SMS-enskribo `SMS` (4), registriĝo `SIGNUP` (2) aŭ pasvorta restarigo `RESET` (3). [InputCode](https://webc.site/zh/ui/InputCode) mezuras aparte laŭ uzo, kanalo kaj konto; dum sendado kaj inversa komptado la sendobutono estas malebligita.
- `reset(account, newPassword, code)` sukcese revenas `ACCEPTED`. Tiu kanalo postulas samtempan konfiguron de kontrolkoda sendado kaj pasa enskribo. Post sukceso, oni revenas al la pasa enskriba paĝo de tiu kanalo.
- `signup(account, name, password, code)` registras kaj enskribas, sukcese revenas `[uid, name]`. Tiu kanalo postulas samtempan konfiguron de kontrolkoda sendado. Ĉe enskribo revenanta `NOT_REGISTERED`, oni povas eniri la registran fluon. Aktive nur registriĝon, oni povas voki `setEmail(loginEmail, send, undefined, signup)`.
- Klakante registradon aŭ pasvorton restarigon, la enirejo decidiĝas laŭ la kanaloj disponeblaj por tiu opero. Kiam ambaŭ estas subtenataj, oni unue elektas poŝtelefonan numeron aŭ retpoŝton; kiam nur unu, oni rekta enigas; sen disponebla kanalo la enirejo kaŝiĝas. Revenante al la elekta paĝo, retpoŝto kaj poŝtelefona numero estas apartaj konservataj. La pasvorta kuadro reuzas [InputPassword](https://webc.site/zh/ui/InputPassword).
- Provizante `agreementUrl`, sub la registrbutono montras "Interkonsento pri uzado". Post klako, la dokumento malfermiĝas per [BoxMd](https://webc.site/zh/ui/BoxMd), kaj `$LANG` en la adreso estas anstataŭata per la nuna lingvo. Post ferado de la interkonsento, la originala formularo kaj kontrolkoda inversa komptado restas. Se la adreso estas omesita, la tuta linio kaŝiĝas.

## Tria-persona enskribo

`setProvider(authorize, provider_li)` montras platformojn laŭ lista ordo. La aŭtoriza kromprogramo estas `authorize(type_id, uid)`.

- Klakante platforman butonon, `uid` estas `0`. Re-aŭtorizante el forlogita konto, oni enmetas la numeran uzantoidon de tiu vico, por distingi plurajn kontojn sur sama platformo.
- Sukcesa aŭtorizo revenas `[uid, name]`. Ekz., uzanto "Lin Ĥa" enskribe per WeChat post, la ĉefa vico montras "Lin Ĥa", la dua vico montras "WeChat".
- Kiam la uzanto nuligas la aŭtorizadon, oni rekte `return`-as aŭ revenas `null`. La popfenestro konservas la originan paĝon, enigitan enhavon kaj originalan averton, kaj oni povas denove provi. Nur klare revenante `NOT_REGISTERED` oni eniras la registran fluon laŭ la konfiguro.
- Platforma tipo-ID kongruas kun `method` en servila konta registro; oni uzas reciproke ne-dublitajn pozitivajn entjerojn kiuj evitas `1` ĝis `5`.

```js
const offProvider = setProvider(authorize, [
  ['Firmaa konto', 'CompanyLogin', 21],
  ['Kunlaboranto', 'PartnerLogin', 22]
])
```

Ĉiu vico estas `[montra nomo, CSS klasnomo, tipo ID]`. Ikonoj uzas SVG fonaĵojn. Sama klasnomo aplikatiĝas samtempe al [DropBar](https://webc.site/zh/ui/DropBar) enlinia butono kaj [DropGrid](https://webc.site/zh/ui/DropGrid) popfenestro.

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/provider_li.js` provizas eksemplolistojn de naŭ platformoj kaj importas la akompanajn stilojn. Oni povas laŭ negoco elekti, ordeni kaj modifigi la tipo-ID-n. Por tuta personigo, sufiĉas importi `setProvider` kaj provizi siajn proprajn stilojn.

## Sesio kaj sinkronigo

- `onAuth(renderUser, showError?)` ĉe la unua abonado demandas la konton, poste transdonas la nunan uzantan ID-on kaj la liston al `renderUser(uid, rows)`. Kiam ne ekzistas nuna konto, la ID estas `0`. Malsukceso de demando vokas nur `showError(error)`. Ambaŭ revojivaroj ne bezonas revolon.
- `setBroadcast('app:auth')` aktivigas samafontan taba sinkronigon. La kanalo sendas nur ĝisdatigajn avizojn; ĉiu paĝo mem demandas la konton. Post kiam la apliko modifis la sesion ie aliloke, voku `await authRefresh()`. Ĉi-tio atendas la finon de tiu ĝisdatigo; la listo liveriĝas tra `onAuth`.
- `init`, `onAuth` kaj ĉiu `setXxx` revenas sendependan purigan funkcion. Forlasante la paĝon, voku `offWatch()` por neaboni. Ŝanĝante la aplikaĵon, voku `offAccounts()`, `offEmail()` ktp. por liberigi la agordon.
- Por izolita ensaluta instanco, uzu la nomitajn ekportojn `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` revenas la revojivaran aron de tiu kanalo; `providerLi()` revenas `[aŭtoriza funkcio, platforma listo]`; `renderAvatar` renderas la kontan portreton; `phone_name` estas la skiznomo de la telefona numero. Revenas sendependan instancion de `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]`; la defaŭta ekporto de la modulo kaj `setEmail`, `setSms`, `setProvider` komumas aplikan nivelan instancion.

## Popa fenestro kaj enmetita

`authOpen(dom?)` jam ligitas al [Box](https://webc.site/zh/ui/Box), defaŭlte montas sur la paĝa radika nodo. Sukcesa ensaluto aŭ ŝanĝo revenas `[uid, name]`; fermo, nuligo aŭ neinitialigita stato revenas `false`. Post fermo, la fokuso restoreblas. Se bezonas manualen fermiti la popan fenestron ĉe paĝa elŝuto, voku `const [result, close] = authDialog(dom)`, kaj uzu `await result` por akiri saman rezulton.

Por enmetita uzo, uzu la defaŭtan ekportan `Auth`. Voku `const unmount = Auth(dom, onDone)` por monti; ĉe sukceso, plenumu la neobligan revojivaron `onDone([uid, name])`. Forlasante la paĝon, voku `unmount()`.

## Demonstraj kontoj kaj pasvortoj

La demonstrado ne konektas al veraj servoj; bonvolu ne enigi veran pasvorton. Klaku «Restarigi demonstron» por revenigi la komencan konton.

- Mira · `mira@example.com` · pasvorto `demo` · nuna konto
- Kai · `kai@example.com` · pasvorto `demo` · ensalutita, klaku por ŝanĝi
- Alex · `demo@example.com` · pasvorto `demo` · forlogita, klaku por denove ensaluti
- En la retpoŝta ensaluta paĝo enigu `new@example.com` kaj iun ajn demonstran pasvorton; post sendado elektu «Registri per retpoŝto», la retpoŝto jam estas enskribita, niknomo kaj pasvorto libere. Por telefona ensaluto, elektu +86 kaj enigu `13800000000`, pasvorto `demo`, aŭ ŝaltu al SMS-ensaluto. La demostraj verifikkodoj por registaro, pasvorta restarigo kaj SMS-ensaluto estas ĉiuj `123456`. Dum sendado montriĝas nur la Load-animacio; dum la sendodaŭro kaj la 60-sekunda re-sendotemporilo la senda butono estas malebligita. Post sukcesa sendado, la butono montras «Verifikkodo sendita» kaj la restantajn sekundojn; la enigofenestro plu ebligas enigon.
- Ensaluto per tripartiaj kontoj ofertas Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab kaj Facebook. Klaku la falmenuan sageton por spiri pliajn ensalutmanierojn. La demonstra WeChat-uzanto estas «Lin Ĥa». Ŝanĝo de lingvo nur ŝanĝas la platformajn montritajn nomojn. Ĉiuj aŭtorizoj estas loke simulataj.

## Multtabla sinkronigo

En la sama retumilo malfermu du demonstrajn paĝojn, kaj en ĉiu malfermu la kontan liston. En la unua paĝo ŝaltu al Kai; la nuna konto en la dua paĝo sinkronige suprenmetiĝos. Provu ankaŭ forlogi aŭ forigi konton. Enigataj ensaluta kaj registara formularoj konservos la enigitan enhavon.

La demonstrado uzas samafontan lokan stokon por simuli la fonon; la konta listo komumas nur numerajn ID-ojn, ensalutan staton kaj ensalutan metodon. La telefona numero uzas nur `webc:phone:auth-demo`; klako de «Restarigi demonstron» malplenigas ĝin. Niknomo kaj pasvorto konserviĝas nur en la nuna paĝa memoro; aliaj paĝoj montras memkonstruitajn kontojn kiel «Demonstraj uzantoj». Por formala konekto, uzu `setBroadcast` por agordi la disaŭtan kanalon.

## Ensaliro kaj konta administrado

- La nuna konto ĉiam rangas unue. Klakante kontan linion aŭ dekflankan sageton, iru al tiu konto. Klakante forlogitan konton, denove ensalutu.
- Sur dezktopo, dum ŝvebo aŭ klavara fokuso super konta linio, la portreto montras agan butonon en sia loko. Sur tuŝekranaj aparatoj, agaj butonoj estas ĉiam videblaj. Klakante la falmenuan triangulon dekstre de la konto, elektu «Forlogi» por forlogi tiun konton. Klakante la ŝvelon, forigu la montran registron de forlogita konto.
- «Forlogi ĉiujn» sube dekstre forlogos ĉiujn kontojn sur tiu maŝino, konservante la registrojn. Post tuta forlogado, nur «Aldoni konton» montriĝos.
- Kiam la kontoj estas multnombraj, la listo okupas maksimume 40% de la vidfenestra alteco; uzu skrolradon, tuŝon aŭ trarigu la rulstreĉilon por rulumi ĝin.
- Klakante maldekstre la «Aldoni konton», iru al la ensaluta formularo; klakante la supran maldekstretan reenmovan sageton, revenu al la konta listo. Kiam registaro aŭ restarigo havas du metodojn, la formulara reenmova sageto unue revenos al la elektopaĝo, poste al la originala ensaluta metodo. Post SMS-ensaluta alregistara ŝanĝo, la reeniro konservos la telefonan numeron kaj malplenigos la verifikkodon.
- Tripartiaj ensaluta butonoj rangiĝas en unu vico laŭ disponebla larĝeco. Se la spaco estas nesufiĉa, klaku «Pliaj ensalutmanieroj» por malfermi la piktograman panelon; uzu la direktoŝlosilojn por elekti platformon, kaj premu la En-ŝlosilon por ensaluti.
- Retpoŝta ensaluto kaj telefona ensaluto povas esti ŝanĝataj. Dum la ŝanĝo, la retpoŝta adreso kaj la telefonnumero restas konservitaj, dum la pasvorto kaj la kontrolkodo estas malplenigitaj. Post sukcesa pasvorta restarigo, oni revenas al la pasvorta ensaluto de la koncerna kanalo.
