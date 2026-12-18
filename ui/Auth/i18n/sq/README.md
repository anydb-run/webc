# Hyrja, regjistrimi dhe kalimi ndërmjet llogarive të shumta

Ekzekutoni `webc add Auth`; nëse ju nevojitet faqja e integruar e cilësimeve, ekzekutoni më pas `webc add UserConf`. Fillimisht lidhni ndërfaqen e menaxhimit të llogarive, pastaj zgjidhni se cilat mënyra hyrjeje do të aktivizohen. Adresa elektronike, fjalëkalimi i telefonit, SMS-ja dhe autorizimi nga palë të treta mund të aktivizohen veçmas.

Statusi i llogarisë mund të abonohet veçmas. Formulari dhe lista e llogarive ngarkohen vetëm kur hapet dritarja e hyrjes ose kur montohet pamja e integruar; gjatë pritjes shfaqet `Load`. Pas mbylljes së dritares, modulat që mbërrijnë me vonesë nuk montohen.

## Inicializimi i menaxhimit të llogarive

Pesë parametrat e parë të `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` janë funksione të ofruara nga aplikacioni. Në shembull, `initSettings` është `init`-i i [UserConf](https://webc.site/zh/ui/UserConf). Parametri i gjashtë është funksioni për montimin e faqes së cilësimeve; nëse mungon, hyrja në cilësime fshehet. Parametri i shtatë është adresa Markdown e marrëveshjes së përdoruesit. Kur nevojitet vetëm marrëveshja, si parametër i gjashtë përcaktoni `undefined`.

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

## Cilësimet e llogarisë

Menyja e veprimeve, si e llogarisë aktuale, ashtu edhe e llogarive të tjera të hyra, mund të shfaqë «Cilësimet». Pas klikimit, të dhënat e llogarisë së zgjedhur hapen në të njëjtën shtresë pop-up, duke ruajtur identitetin e tanishëm të hyrjes. Në këndin e sipërm majtas ktheheni te lista; butoni i mbylljes poshtë e përfundon dritaren. Llogaritë e dala nuk kanë hyrje në cilësime.

`settings(dom, uid, refresh, onBack)` monton cilësimet sipas ID-së së përdoruesit dhe kthen funksionin e çmontimit. Faqja e personalizuar e cilësimeve thërret `onBack()` për t'u kthyer te lista e llogarive. Pas ruajtjes së suksesshme të të dhënave, thërralet `refresh()` për të përditësuar listën e llogarive. Duke përdorur [UserConf](https://webc.site/zh/ui/UserConf), mund të shtohen me radhë fotografia e profilit, emri i përdoruesit, disa adresa elektronike, disa numra telefoni, fjalëkalimi dhe fusha të personalizuara. Në demonstrim përdoret kodi i verifikimit `123456`, ndërsa fjalëkalimi fillestar është `demo`. Ndryshimet ruhen vetëm në faqen aktuale.

## Çfarë kthehet pas hyrjes së suksesshme

Pas hyrjes së suksesshme me adresë elektronike dhe fjalëkalim, fjalëkalim telefoni, kod SMS-je ose llogari të palës së tretë, kthehet `[uid, name]`. Edhe regjistrimi dhe hyrja, si dhe kalimi ndërmjet llogarive, kthejnë këto dy vlera. `uid` është ID-ja e përdoruesit, një numër i plotë pozitiv i caktuar nga serveri, ndërsa `name` është vargu i nofkës. Ndërfaqja shfaq nofkën, por veprimet mbi llogarinë përdorin gjithmonë `uid`.

- `loginEmail(email, password)` kur ia del kthen `[1, 'Mira']`.
- Kur `loginPhone(phone, password)` dhe `loginSms(phone, code)` hyjnë në të njëjtën llogari, të dyja kthejnë `[4, 'Noah']`.
- Kur `authorize(type_id, uid)` ia del me mirë me autorizimin përmes WeChat-it, kthen, për shembull, `[1042, '林夏']`.

Të dhënat e mësipërme janë vetëm për demonstrim. Të gjitha thirrjet e kthimit nga backend-i mund të kthejnë drejtpërdrejt rezultatin ose një Promise që analizohet në atë rezultat. Kur hyrja është e suksesshme, serveri duhet të ketë krijuar tashmë seancën; në kërkimin e radhës me `accountLi()` mund të lexohen të njëjtat `uid` dhe `name`, ndërsa statusi i asaj rreshti duhet të jetë `CURRENT`.

## Çfarë kthen lista e llogarive

`accountLi()` kthen një vektor rreshtash të llogarive, secili me format `[uid, name, state, method, account?, avatar?]`. Kur nuk ka regjistrime, kthen `[]`. Në rast dështimi të kërkimit, hidhet një gabim dhe ndërfaqja ofron mundësinë për ta provuar sërish.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` dhe `name` përputhen me rezultatet e hyrjes. Për çdo përdorues ka vetëm një rresht. Kur i njëjti numër telefoni kalon nga hyrja me fjalëkalim në atë me SMS, përditësohet `method`-i i rreshtit ekzistues.
- `state` tregon statusin e llogarisë. `CURRENT` (2) është llogaria aktuale, `SIGNIN` (1) është një llogari tjetër e hyrë, ndërsa `EXITED` (0) është një llogari e dalë. Mund të ketë vetëm një rresht si llogari aktuale.
- `method` është numri përkatës i mënyrës së hyrjes. Adresa elektronike është `EMAIL` (1), fjalëkalimi i telefonit është `PHONE` (5) dhe SMS-ja është `SMS` (4). Për hyrjen nga palët e treta, vendosni drejtpërdrejt ID-në e platformës nga `setProvider`.
- `account` është vargu i adresës elektronike ose i numrit të telefonit, i përdorur për shfaqjen në listë dhe për plotësimin e mëparshëm gjatë hyrjes së përsëritur. Numrat e telefonit ruajnë kodin e zonës dhe zeron hyrëse. Kur adresa dhe nofka janë njësoj, shfaqet vetëm një herë.
- `avatar` është adresa e opsionale e imazhit të [fotografisë së profilit](https://webc.site/zh/ui/Avatar). Kur llogaria e palës së tretë ka fotografi profili, kolona e pestë lihet bosh; nëse nuk ka, rreshti mund të përfundojë drejtpërdrejt te kolona e katërt. Nëse adresa nuk përcaktohet ose ngarkimi dështon, nuk shfaqen as fotografia e profilit, as shkronja e parë e nofkës, as imazhi zëvendësues. Fotografia e profilit shfaqet në skajin e djathtë të rreshtit, ndërsa ajo e llogarive të dala shfaqet me ngjyrë gri.

Në `[1042, 'Lin Xia', CURRENT, 15]`, `1042` identifikon përdoruesin, ndërsa `15` identifikon WeChat-in. Backend-i kthen vetëm ID-në e platformës; lista dhe butoni i hyrjes përdorin të njëjtin emërtim platforme nga `setProvider`: në kinezisht shfaqet «Weixin», ndërsa në anglisht «WeChat». Ndërfaqja nuk shfaq as ID-në e përdoruesit, as ID-në e platformës.

## Kalimi, dalja dhe heqja

- `switchAccount(uid)` kalon te një llogari e hyrë ose hyn në llogarinë aktuale; kur ia del, kthen `[uid, name]`.
- `signout(uid)` del nga një llogari; kur ia del, kthen `ACCEPTED`, duke ruajtur rreshtin dhe duke e ndryshuar statusin e tij në `EXITED`.
- `signoutAll()` del nga të gjitha llogaritë në pajisje; kur ia del, kthen `ACCEPTED` dhe i ruan të gjitha regjistrimet.
- `forget(uid)` heq nga serveri regjistrimin shfaqës të një llogarie të dale në listën lokale; kur ia del, kthen `ACCEPTED`. Përdoruesi mund të hyjë sërish.

Vlera e `ACCEPTED` është `1`. Kur veprimet e mësipërme refuzohen, kthehet `REJECTED` (0); kur ndodh një përjashtim në kërkesë, hidhet një gabim. Gjatë veprimit, në vendin e butonit shfaqet animacioni [Load](https://webc.site/zh/ui/Load). Pas suksesit, lista kërkohet sërish; pas dështimit, mundësohet ripërpjekja.

Mbyllja e dritares vetëm e ndërpret pritjen në ndërfaqe. Veprimet e dërguara tashmë për hyrjen, regjistrimin, rishkrimin e fjalëkalimit, kalimin, daljen dhe heqjen vazhdojnë të ekzekutohen. Pas përfundimit të suksesshëm të ndryshimit të seancës, Auth përditëson listën e llogarive që vazhdojnë të jenë të abonuara dhe njofton faqet e tjera. Vetëm kthimi i `send` për dërgimin e kodit të verifikimit pranon `AbortSignal`.

## Aktivizimi sipas nevojës i mënyrave të hyrjes

Çdo kanal konfigurohet një herë. Vërtetimi i dështuar i hyrjes kthen `REJECTED` (0), llogaria e paregjistruar kthen `NOT_REGISTERED` (-1), ndërsa kur kërkesa pëson një përjashtim, hidhet një gabim. Konstantet importohen të gjitha nga `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` aktivizon hyrjen me email dhe fjalëkalim.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` konfiguron në mënyrë të bashkuar hyrjen me kod SMS dhe fjalëkalim celular.
- Vetëm me fjalëkalim celular mund të thirret `setSms(undefined, loginPhone)`. Vetëm me SMS mund të thirret `setSms(loginSms, undefined, sendSms)`. Faqja e hyrjes përdor [TabLine](https://webc.site/zh/ui/TabLine) për të ndërruar kanalet. Kur aktivizohen të dyja mënyrat e hyrjes me celular, ndërthurja bëhet përmes [DropChoice](https://webc.site/zh/ui/DropChoice) pranë «Hyrje me celular». Titulli mbetet i pandryshuar, ndërsa shigjeta tregon mënyrën aktuale. Numri i celularit ruhet, por fjalëkalimi dhe kodi i verifikimit fshihen.
- Konfigurimi i përsëritur zëvendëson të gjithë kanalin. Duke thirrur `offEmail()`, `offSms()` ose `offProvider()` mund të çregjistrohen përkatësisht të gjitha kthimet e këtij grupi.

## Kodi i rajonit të celularit

Hyrja me fjalëkalim celular, hyrja me SMS, regjistrimi dhe rivendosja e fjalëkalimit përdorin të gjitha [InputPhone](https://webc.site/zh/ui/InputPhone). Mund të futet kodi i rajonit, emri i rajonit ose kodi dyshifror i rajonit për të filtruar; gjithashtu mund të ngjitet numri i plotë në fushën e celularit. Kur ndërrohet mënyra e hyrjes ose gjuha e ndërfaqes, numri dhe kodi i rajonit të plotësuar ruhen.

Auth thërret `setName('auth')` për të ruajtur numrin e celularit, kodin e rajonit dhe rajonin e fundit të futur në localStorage lokal në `webc:phone:auth`. Të dhënat sinkronizohen midis faqeve me të njëjtën origjinë, por fjalëkalimi dhe kodi i verifikimit nuk ruhen. Kur hyhet sërish me një llogari të caktuar, ky numër mbushet me përparësi. Nëse nuk ka shënime, kodi i paracaktuar i rajonit përcaktohet sipas gjuhës aktuale të ndërfaqes. Pas fshirjes së numrit të celularit, kodi i rajonit ruhet. Edhe personat e tjerë që përdorin të njëjtën pajisje mund të shohin numrat e ruajtur.

Të gjitha kthimet e celularit marrin një varg me shenjë plus dhe kod të rajonit. Për shembull, kur zgjidhet +86 dhe plotësohet `13800000000`, gjatë dërgimit thirret `sendSms(SMS, '+8613800000000', signal)`, ndërsa gjatë verifikimit thirret `loginSms('+8613800000000', '123456')`. Edhe lista e llogarive e mbush numrin në këtë format. Pas ndërrimit të kodit të rajonit, kodi i verifikimit fshihet; kur kthehet numri i mëparshëm, numërimi mbrapsht i ri-dërgimit vazhdon nga vendi ku ishte ndërprerë.

## Regjistrimi dhe rivendosja e fjalëkalimit

Emaili dhe celulari përdorin të njëjtën format të kthimit. `account` është emaili ose numri i celularit i kanalit aktual, ndërsa `code` është vargu i kodit të verifikimit me zero fillestare të ruajtura. Nëse verifikimi dështon, kthehet `REJECTED`; kur kërkesa pëson një përjashtim, hidhet një gabim.

- `send(kind, account, signal)` kthen me sukses numrin e sekondave deri në herën e ardhshme kur lejohet dërgimi. Në demonstrim kthehet paraprakisht `60`; gjatë integrimit përfundimtar merret si bazë numri i sekondave i kthyer nga serveri. `kind` mund të jetë `SMS` (4) për hyrjen me SMS, `SIGNUP` (2) për regjistrimin ose `RESET` (3) për rivendosjen e fjalëkalimit. [InputCode](https://webc.site/zh/ui/InputCode) numëron kohën veçmas sipas përdorimit, kanalit dhe llogarisë; gjatë dërgimit dhe numërimit mbrapsht, butoni i dërgimit çaktivizohet.
- `reset(account, newPassword, code)` kthen me sukses `ACCEPTED`. Ky kanal duhet të konfigurohet njëkohësisht si për dërgimin e kodit të verifikimit, ashtu edhe për hyrjen me fjalëkalim. Pas suksesit, kthehet te faqja e hyrjes me fjalëkalim e këtij kanali.
- `signup(account, name, password, code)` regjistron dhe hyn në llogari; me sukses kthen `[uid, name]`. Ky kanal duhet të konfigurohet njëkohësisht për dërgimin e kodit të verifikimit. Kur hyrja kthen `NOT_REGISTERED`, mund të hyhet në procesin e regjistrimit. Kur aktivizohet vetëm regjistrimi, mund të thirret `setEmail(loginEmail, send, undefined, signup)`.
- Kur klikohet regjistrimi ose rivendosja e fjalëkalimit, hyrja përcaktohet sipas kanaleve të disponueshme për këtë veprim. Kur mbështeten të dyja, zgjidhet fillimisht numri i celularit ose emaili; kur ekziston vetëm një mundësi, fushat plotësohen drejtpërdrejt; kur nuk ka kanale të disponueshme, hyrja fshehet. Pas kthimit te faqja e zgjedhjes, emaili dhe numri i celularit ruhen veçmas. Fusha e fjalëkalimit përdor sërish [InputPassword](https://webc.site/zh/ui/InputPassword).
- Kur ofrohet `agreementUrl`, poshtë butonit të regjistrimit shfaqet «Marrëveshja e përdoruesit». Pas klikimit, dokumenti hapet përmes [BoxMd](https://webc.site/zh/ui/BoxMd), ndërsa `$LANG` në adresë zëvendësohet me gjuhën aktuale. Pas mbylljes së marrëveshjes, formulari dhe numërimi mbrapsht i kodit të verifikimit ruhen. Nëse adresa mungon, e gjithë rreshti fshehet.

## Hyrja me palë të tretë

`setProvider(authorize, provider_li)` i shfaq platformat sipas rendit të listës. Kthimi i autorizimit është `authorize(type_id, uid)`.

- Kur klikohet butoni i platformës, `uid` është `0`. Kur autorizohet sërish nga një llogari e dalë, përcaktohet ID-ja numerike e përdoruesit e atij rreshti, për të dalluar llogaritë e shumta të së njëjtës platformë.
- Pas autorizimit me sukses kthehet `[uid, name]`. Për shembull, pasi përdoruesi «Lin Xia» hyn përmes WeChat-it, rreshti kryesor shfaq «Lin Xia», ndërsa rreshti i dytë shfaq «WeChat».
- Nëse përdoruesi e anulon autorizimin, thjesht kthehet `return` ose `null`. Dritarja e pop-up-it mban faqen, përmbajtjen e plotësuar dhe njoftimin e mëparshëm, duke mundësuar një përpjekje të re. Vetëm kthimi i qartë i `NOT_REGISTERED` shkakton hyrjen në procesin e regjistrimit sipas konfigurimit.
- ID-ja e llojit të platformës duhet të jetë e njëjtë me `method` në regjistrimin e llogarisë në server; duhet të përdoret një numër i plotë pozitiv, unik dhe jashtë intervalit nga `1` deri në `5`.

```js
const offProvider = setProvider(authorize, [
  ['Llogari kompanie', 'CompanyLogin', 21],
  ['Partner', 'PartnerLogin', 22]
])
```

Çdo rresht është `[emri i shfaqur, emri i klasës CSS, ID-ja e llojit]`. Ikona përdor një imazh sfondi SVG. I njëjti emër klase zbatohet si për butonin brenda rreshtit të [DropBar](https://webc.site/zh/ui/DropBar), ashtu edhe për panelin e pop-up-it të [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` ofron një listë shembullore me nëntë platforma dhe importon stilet e përputhura. Mund t'i zgjidhni, t'i rendisni dhe t'i modifikoni ID-të e llojeve sipas nevojave të biznesit. Për personalizim të plotë, duhet thjesht të importoni `setProvider` dhe të ofroni stilet tuaja.

## Sesioni dhe sinkronizimi

- `onAuth(renderUser, showError?)` pyeton llogarinë në abonimin e parë, pastaj kalon ID-në e përdoruesit aktual dhe listën te `renderUser(uid, rows)`. Kur nuk ka llogari aktuale, ID është `0`. Nëse pyetja dështon, thërrilet vetëm `showError(error)`. Asnjëri nga dy kthimet nuk kërkon vlerë kthimi.
- `setBroadcast('app:auth')` aktivizon sinkronizimin e skedarëve me të njëjtën origjinë. Kanali dërgon vetëm njoftime rifresimi; çdo faqe e pyet llogarinë vetë. Pas ndryshimit të sesionit në një vend tjetër, thirrni `await authRefresh()`. Ajo pret deri në përfundimin e rifresimit, dhe lista dorëzohet përmes `onAuth`.
- `init`, `onAuth` dhe çdo `setXxx` kthejnë një funksion pastrimi të pavarur. Në largim nga faqja, thirrni `offWatch()` për të anuluar abonimin. Në ndërrim aplikacioni, thirrni `offAccounts()`, `offEmail()` etj. për të çliruar konfiguracionin.
- Për një instancë të izoluar të hyrjes në sistem, përdorni eksportin me emër `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` kthen listën e thirrjeve të kthimit për atë kanal, `providerLi()` kthen `[funkcioni i autorizimit, lista e platformave]`, `renderAvatar` paraqitet avatarin e llogarisë, dhe `phone_name` është emri i skicës së numrit të telefonit. Kthen `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` për një instancë të pavarur; eksporti parazgjedh i modulit ndanë instancën e nivelit të aplikacionit me `setEmail`, `setSms` dhe `setProvider`.

## Popup e integrim i brendshëm

`authOpen(dom?)` është i lidhur me [Box](https://webc.site/zh/ui/Box) dhe, me parazgjedhje, ngarkohet në nyjen rrënjë të faqes. Hyrja ose ndërrimi i suksesshëm kthen `[uid, name]`; mbyllja, anulimi ose mungesa e inicializimit kthejnë `false`. Pas mbylljes rikthehet fokusi. Kur faqja çinstalohet, dritarja pop-up duhet të mbyllet manualisht; thirrni `const [result, close] = authDialog(dom)` dhe përdorni `await result` për të marrë të njëjtin rezultat.

Për përdorim të integruar, përdorni eksportin parazgjedhës `Auth`. Thirrni `const unmount = Auth(dom, onDone)` për ta ngarkuar; kur ka sukses, ekzekutohet thirrja opsionale e kthimit `onDone([uid, name])`. Kur largoheni nga faqja, thirrni `unmount()`.

## Dritarja pop-up shfaqet automatikisht kur kërkimi kërkon hyrje

Ekzekutoni `webc add api` dhe në pikën hyrëse të aplikacionit ekzekutoni [init(url)](https://webc.site/zh/ui/api). Konfigurimi parazgjedhës përpunon `NeedSignin` përmes [Auth.hix](https://webc.site/zh/ui/Auth.hix). Kërkesat konkurente përdorin një dritare pop-up të vetme, ndërsa secila kërkesë ruan gabimin e saj origjinal. Pas hyrjes, logjika e biznesit vendos nëse të riprovojë. Nëse përdoret vetëm dritarja e pavarur e hyrjes, nuk nevojitet konfigurim RPC.

Kur lidhni RPC-në e gjeneruar të hyrjes me ndërfaqen e llogarisë, ruani vlerën origjinale të kthimit. Ndërfaqja e hyrjes duhet të lejojë thirrje nga vizitorët.

```js
setEmail(loginRpc)
```

## Llogari dhe fjalëkalim demonstrues

Demonstrimi nuk lidhet me shërbime reale; mos futni fjalëkalime reale. Klikoni «Rivendos demonstrimin» për të rikthyer llogaritë fillestare.

- Mira · `mira@example.com` · Fjala kalimi `demo` · Llogaria aktuale
- Kai · `kai@example.com` · Fjala kalimi `demo` · Të hyrë, kliko për të ndërruar
- Alex · `demo@example.com` · Fjala kalimi `demo` · Të dalë, kliko për të hyrë përsëri
- Te faqja e hyrjes me email, shkruaj `new@example.com` dhe çdo fjalë kalimi demo. Pas dërgimit, zgjidh «Regjistrohu me email». Email është plotësuar; emri dhe fjala kalimi përcaktohen vetë. Për hyrjen me telefon, zgjidh +86 dhe shkruaj `13800000000`, fjala kalimi `demo`. Mund të kalosh edhe te hyrja me SMS. Kodi demo i verifikimit për regjistrim, rivendosje fjalë kalimi dhe hyrje me SMS është `123456`. Gjatë dërgimit shfaqet vetëm animacioni Load;
- Hyrja me llogari të palëve të treta ofron Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab dhe Facebook. Klikoni shigjetën e zbritjes për të provuar më shumë mënyra hyrjeje. Përdoruesi demo i WeChat është 「Lin Xia」. Ndryshimi i gjuhës ndryshon vetëm emrat e shfaqur të platformave. Të gjitha autorizimet janë simulime lokale.

## Sinkronizimi i tab-eve të shumta

Hapni dy faqe demonstrimi në të njëjtin shfletues dhe hapni listën e llogarive në secilën. Në faqen e parë kaloni te Kai, llogaria aktuale në faqen e dytë do të sinkronizohet dhe do të ngrihet në krye. Provoni pastaj të dilni ose të hiqni një llogari. Formularët e hyrjes dhe të regjistrimit që po plotësohen do të ruajnë të dhënat e hyra.

Demonstrimi përdor depozitimin lokal me të njëjtën origjinë për të simuluar backend-in; lista e llogarive ndan vetëm ID-të numerike, gjendjen e hyrjes dhe mënyrën e hyrjes. Numri i telefonit përdor veçmas `webc:phone:auth-demo`; klikoni «Rivendos demonstrimin» për ta fshirë. Nostrinat dhe fjalëkalimet ruhen vetëm në memorien e faqes aktuale, ndërsa faqet e tjera do të shfaqin llogaritë e krijuara si «përdorues demonstrimi». Për integrimin zyrtar, përdorni `setBroadcast` për të konfiguruar kanalin e transmetimit.

## Hyrja dhe menaxhimi i llogarive

- Llogaria aktuale renditet gjithmonë e para. Klikoni rreshtin e llogarisë ose shigjetën drejt djathtës për të hyrë në atë llogari. Klikoni një llogari nga e cila jeni larguar për të hyrë përsëri.
- Në desktop, kur mbani treguesin mbi një rresht llogarie ose e përqendroni me tastierën, butonat e veprimeve shfaqen pranë avatarit në vendin e tij. Në pajisjet me ekran prekës, butonat e veprimeve janë gjithmonë të dukshëm. Klikoni trekëndëshin e hapjes në anën e djathtë të llogarisë dhe zgjidhni «Dalje» për të dalë nga ajo llogari. Klikoni ikonën e plehrave për të hequr regjistrimin e shfaqjes së një llogarie nga e cila jeni larguar.
- Butoni «Dalje nga të gjitha» në anën e djathtë, poshtë listës, ju nxjerr nga të gjitha llogaritë në këtë pajisje, duke ruajtur regjistrimet. Pas daljes nga të gjitha, shfaqet vetëm «Shto llogari».
- Kur ka shumë llogari, lista zë jo më shumë se 40% e lartësisë së dritares; mund të lundroni me rrotën e miut, me prekje ose duke tërhequr shiritin e rrëshqitjes.
- Klikoni «Shto llogari» në anën e majtë për të hyrë në formularin e hyrjes. Klikoni shigjetën e kthimit në këndin e sipërm të majtë për t'u kthyer te lista e llogarive. Kur ka dy mënyra për regjistrim ose rishtrim, shigjeta e kthimit e formularit kthehet fillimisht te faqja e zgjedhjes dhe më pas te mënyra fillestare e hyrjes. Pas kalimit nga hyrja me SMS në regjistrim, kthimi ruaj numrin e telefonit, por e fshin kodin e verifikimit.
- Butonat e hyrjes me llogari palësh të treta renditen në një rresht sipas gjerësisë së disponueshme. Kur hapësira nuk mjafton, klikoni «Mënyra të tjera hyrjeje» për të zgjeruar panelin e ikonave, zgjidhni platformën me tastet e drejtimit dhe shtypni Enter për të hyrë.
- Mund të ndërrohet mes hyrjes me email dhe asaj me numër celulari. Gjatë ndërimit, emaili dhe numri i celularit ruhen, ndërsa fjalëkalimi dhe kodi i verifikimit fshihen. Pas rikthimit të suksesshëm të fjalëkalimit, kthehemi te hyrja me fjalëkalim e kanalit përkatës.
