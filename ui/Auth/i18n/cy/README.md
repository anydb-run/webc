# Mewngofnodi, cofrestru a thrawsnewid rhwng nifer o gyfrifon

Rhowch `webc add Auth`; os oes angen tudalen gosodiadau fewnol, rhowch `webc add UserConf` hefyd. Yn gyntaf, mapiwch y rhyngwyneb rheoli cyfrifon, ac yna dewiswch pa fethodau mewngofnodi i'w agor. Gellir galluogi e-bost, cyfrinair ffôn, neges destun a chydsyniad trydydd parti ar wahân.

Gellir tanysgrifio i statws cyfrif ar wahân. Dim ond pan fydd y blwch mewngofnodi ar agor neu pan fydd y golwg fewnosod wedi'i chysylltu y llwythir y ffurflen a'r rhestr cyfrifon; wrth aros, dangosir `Load`. Ar ôl cau'r ffenestr bop-up, ni fydd modiwls sy'n hwyr yn cael ei chysylltu.

## Cychwyn rheoli cyfrifon

Mae'r pum paramedr cyntaf o `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` yn ffwythiannau a ddarperir gan yr ap. Yn yr enghraifft, mae `initSettings` yn `init` [UserConf](https://webc.site/zh/ui/UserConf). Y chweched paramedr yw ffwythiant cysylltu tudalen gosodiadau; os caiff ei hepgor, cuddir y mynediad i'r gosodiadau. Y seithfed paramedr yw cyfeiriad Markdown y cytundeb defnyddiwr. Os dim ond y cytundeb sydd ei angen, rhowch `undefined` fel y chweched paramedr.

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

## Gosodiadau cyfrif

Gellir dangos «Gosodiadau» yn y ddewislen weithrediadau ar gyfer y cyfrif presennol a'r cyfrifon eraill sydd wedi'u mewngofnodi. Pan glicir arno, agorir gwybodaeth y cyfrif a ddewiswyd yn yr un haen bop-up, gan gadw hunaniaeth y mewngofnodiad presennol. Dychweliwch i'r rhestr drwy glicio ar y gornel chwith uchaf, a chau'r ffenestr bop-up drwy'r botwm isaf. Nid oes mynediad i'r gosodiadau ar gyfer cyfrifon sydd wedi'u hacio allan.

Mae `settings(dom, uid, refresh, onBack)` yn cysylltu yn ôl ID defnyddiwr ac yn dychwelyd ffwythiant dadgysylltu. Pan fydd tudalen gosodiadau addasol yn galw `onBack()`, dychwelir i'r rhestr cyfrifon. Ar ôl cadw gwybodaeth yn llwyddiannus, galwch `refresh()` i ddiweddaru'r rhestr cyfrifon. Gan ddefnyddio [UserConf](https://webc.site/zh/ui/UserConf), gellir ychwanegu avatar, enw defnyddiwr, nifer o gyfeiriadau e-bost, nifer o rifau ffôn, cyfrinair a meysydd addasol mewn trefn. Yn y demo, defnyddir y cod gwirio `123456`, ac mae'r cyfrinair gwreiddiol yn `demo`. Dim ond ar y dudalen bresennol y cadwir y newidiadau.

## Beth a ddychwelir ar ôl mewngofnodi'n llwyddiannus

Ar ôl mewngofnodi'n llwyddiannus gyda chyfrinair e-bost, cyfrinair ffôn, cod gwirio neges destun neu gydsyniad trydydd parti, dychwelir `[uid, name]` bob amser. Pan fydd cofrestru a mewngofnodi neu thrawsnewid cyfrif yn llwyddiannus, dychwelir y ddau werth hyn hefyd. Mae `uid` yn ID defnyddiwr cyfanrif positif a neilltuir gan y gweinydd, ac mae `name` yn llythrennau'r llysenw. Dangosir y llysenw ar y rhyngwyneb, ond defnyddir `uid` bob amser ar gyfer gweithrediadau cyfrif.

- Pan fydd `loginEmail(email, password)` yn llwyddiannus, dychwelir `[1, 'Mira']`.
- Pan fydd `loginPhone(phone, password)` a `loginSms(phone, code)` yn mewngofnodi i'r un cyfrif, dychwelir `[4, 'Noah']` gan y ddau.
- Pan fydd `authorize(type_id, uid)` yn llwyddiannus drwy gydsyniad WeChat, er enghraifft, dychwelir `[1042, '林夏']`.

Dyma ddata arddangos yn unig. Gall pob galwad yn ôl y backend ddychwelyd y canlyniad yn syth, neu ddychwelyd Promise a ddehonglir i'r canlyniad hwnnw. Pan fydd mewngofnodi'n llwyddiannus, dylai'r gweinydd eisoes fod wedi sefydlu sesiwn; y tro nesaf y caiff `accountLi()` ei ymholi, dylid gallu darllen yr un `uid` a `name`, a dylai statws y rhes honno fod yn `CURRENT`.

## Beth a ddychwelir gan restr y cyfrifon

Mae `accountLi()` yn dychwelyd trefniant o resys cyfrif, pob un yn y fformat `[uid, name, state, method, account?, avatar?]`. Os nad oes cofnodion, dychwelir `[]`. Os methu'r ymholiad, taflir gwall, ac mae'r rhyngwyneb yn cynnig ailgeisio.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- Mae `uid` a `name` yn gyson â'r canlyniad mewngofnodi. Mae pob defnyddiwr yn cael un rhes. Pan fydd yr un rhif ffôn yn newid o fewngofnodi gyda chyfrinair i fewngofnodi gyda neges destun, diweddarir `method` y rhes wreiddiol.
- Mae `state` yn dynodi statws y cyfrif. `CURRENT` (2) yw'r cyfrif presennol, `SIGNIN` (1) yw cyfrifon eraill sydd wedi'u mewngofnodi, ac `EXITED` (0) yw cyfrifon sydd wedi'u hacio allan. Dim ond un rhes y gall fod yn gyfrif presennol ar y tro.
- Mae `method` yn rhif dynodol y ffordd mewngofnodi. E-bost yw `EMAIL` (1), cyfrinair ffôn yw `PHONE` (5), a neges destun yw `SMS` (4). Ar gyfer mewngofnodi trydydd parti, rhowch yn union ID y platfform o `setProvider`.
- Mae `account` yn dynodiad e-bost neu rif ffôn, a ddefnyddir i'w ddangos yn y rhestr ac i'w lenwi eto wrth ail-fewngofnodi. Cadwch y cod ardal a'r sero arweiniol mewn rhifau ffôn. Pan fydd gwybodaeth y cyfrif yn union yr un peth â'r llysenw, dangosir unwaith yn unig.
- Mae `avatar` yn gyfeiriad delw [avatar](https://webc.site/zh/ui/Avatar) dewisol. Pan fydd cyfrif trydydd parti yn meddu ar avatar, rhowch dynodiad gwag yn y bumed golofn; os nad oes avatar, gellir gorffen yn y pedwerydd golofn yn syth. Os na chaiff cyfeiriad ei anfon neu os methu llwytho, ni ddangosir yr avatar, y llythyren gyntaf o'r llysenw na'r ddelw leoli. Mae'r avatar ar ben y rhes, ac mae avatar cyfrif sydd wedi'i hacio allan yn cael ei ddangos mewn llwyd.

Er enghraifft, yn `[1042, '林夏', CURRENT, 15]`, mae `1042` yn nodi'r defnyddiwr, a `15` yn nodi WeChat. Dim ond ID y platfform y mae'r ôl-ben yn ei ddychwelyd; mae'r rhestr a'r botwm mewngofnodi yn rhannu enw'r platfform o `setProvider`, gan ddangos 「WeChat」 yn Tsieinëeg a 「WeChat」 yn Saesneg. Nid yw'r rhyngwyneb yn arddangos ID y defnyddiwr neu ID y platfform.

## Trawsnewid, hacio allan a dileu

- Mae `switchAccount(uid)` yn newid i gyfrif sydd eisoes wedi'i fewngofnodi neu'n agor y cyfrif presennol; pan fydd yn llwyddiannus, dychwelir `[uid, name]`.
- Mae `signout(uid)` yn hacio allan o gyfrif; pan fydd yn llwyddiannus, dychwelir `ACCEPTED`, a chadwir y rhes gyda'i statws wedi'i newid i `EXITED`.
- Mae `signoutAll()` yn hacio allan o bob cyfrif ar y dyfais; pan fydd yn llwyddiannus, dychwelir `ACCEPTED`, a chadwir yr holl gofnodion.
- Mae `forget(uid)` yn dileu cofnod dangos y cyfrif sydd wedi'i hacio allan o restr y dyfais gan y gweinydd; pan fydd yn llwyddiannus, dychwelir `ACCEPTED`. Gall y defnyddiwr eto fewngofnodi.

Mae gwerth `ACCEPTED` yn `1`. Pan fydd y gweithrediadau uchod yn cael eu gwrthod, dychwelir `REJECTED` (0); pan fydd gwall yn y cais, taflir gwall. Yn ystod y gweithrediad, dangosir animeiddiad [Load](https://webc.site/zh/ui/Load) yn lle'r botwm. Ar ôl llwyddiant, ymholir i'r rhestr eto; os methu, caniateir ailgeisio.

Dim ond arhosiad y rhyngwyneb y mae cau'r ffenestr bop-up yn ei roi i ben. Bydd gweithrediadau mewngofnodi, cofrestru, ailosod cyfrinair, trawsnewid, hacio allan a dileu sydd eisoes wedi'u hanfon yn parhau i weithredu. Pan fydd newid y sesiwn yn llwyddiannus, bydd Auth yn diweddaru'r rhestr cyfrifon sy'n dal i'w thanysgrifio ac yn hysbysu tabiau eraill. Dim ond galwad yn ôl `send` ar gyfer anfon codau gwirio sy'n derbyn `AbortSignal`.

## Galluogi dulliau mewngofnodi wrth eu hangen

Un gosodiad fesul sianel. Dychwela `REJECTED` (0) pan fo dilysu mewngofnodi'n methu, dychwela `NOT_REGISTERED` (-1) os oes y cyfrif heb ei gofrestru, ac yn taflu gwall ar ofyniad anarferol. Mae pob cysonyn wedi'i fewnfodi o `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- Mae `setEmail(loginEmail, send?, reset?, signup?)` yn galluogi mewngofnodi trwy e-bost ac airnod.
- Mae `setSms(loginSms, loginPhone, send, reset?, signup?)` yn gosod mewngofnodi SMS ac airnod ffôn mewn ffordd unedig.
- Ar gyfer airnod ffôn yn unig, galw `setSms(undefined, loginPhone)`. Ar gyfer SMS yn unig, galw `setSms(loginSms, undefined, sendSms)`. Defnyddir [TabLine](https://webc.site/zh/ui/TabLine) ar y dudalen fewngofnodi i newid sianel. Pan fo'r ddau ddull mewngofnodi ffôn wedi'u galluogi, newidiwch drwy [DropChoice](https://webc.site/zh/ui/DropChoice) wrth "Mewngofnodi Ffôn". Mae'r teitl yn aros heb newid, ac mae'r saeth yn nodi'r dull cyfredol. Cadwyd y rhif ffôn, glirir yr airnod a'r cod dilysu.
- Bydd ail-gosod yn amnewid y sianel gyfan. Galw `offEmail()`, `offSms()` neu `offProvider()` i atgofrestru pob grŵp o glawbwrion yn unigol.

## Rhif Rhanbarthol Ffôn

Mae mewngofnodi trwy airnod ffôn, mewngofnodi trwy SMS, cofrestru a hailosod airnod yn rhannu [InputPhone](https://webc.site/zh/ui/InputPhone). Gellir teipio rhif rhanbarthol, enw rhanbarth neu god rhanbarthol ddwy lythyren i hidlo, neu llymfud rhif cyflawn i'r maes rhif ffôn. Pan newidiwch ddull mewngofnodi neu iaith rhyngwyneb, cadewch y rhif a'r rhif rhanbarthol a chwblhawyd.

Mae Auth yn galw `setName('auth')` a chadw'r rhif ffôn, rhif rhanbarthol a rhanbarth diweddaraf a fewngyfriwyd i `webc:phone:auth` mewn storfa leol y ddyfais. Mae'n cysoni rhwng tabiau un ffynhonnell, ond nid yn cadw airnod na chodau dilysu. Wrth ail fewngofnodi gyda chyfrif penodol, caiff y cyfrif hwnnw gais mewn cynnig. Os nad oes cofnod, rhagwelir rhif rhanbarthol diofyn yn seiliedig ar iaith rhyngwyebb cyfredol. Ar ôl glirio'r rhif ffôn, cadwyd y rhif rhanbarthol. Gall defnyddwyr eraill ar ddyfais gyffredin weld rhifau a gadwyd.

Mae pob clawbwr ffôn yn derbyn llong golygfa sy'n cynnwys arwydd plws a rhif rhanbarthol. Er enghraifft, os dewiswch +86 a theipio `13800000000`, caiff `sendSms(SMS, '+8613800000000', signal)` ei alw wrth anfon, a `loginSms('+8613800000000', '123456')` wrth ddilysu. Defnyddir y fformat hwnnw hefyd i gynnwys rhestr cyfrifon. Ar ôl newid y rhif rhanbarthol, caiff y cod dilysu ei glirio; gallwch ail-ddychwelyd at y rhif gwreiddiol i barhau â'r cymryniad ail-anfon gwreiddiol.

## Cofrestru a Hailosod Airnod

Mae e-bost a ffôn yn rhannu'r fformat clawbwr a ganlyn. Mae `account` yn gyfrif e-bost neu rhif ffôn y sianel gyfredol, ac mae `code` yn llong golygfa cod dilysu sy'n cadw sero arweddol. Dychwela `REJECTED` pan fo dilysu'n methu, ac yn taflu gwall ar ofyniad anarferol.

- Mae `send(kind, account, signal)` yn dychwelyd nifer eiliadau nes caniatáu anfon nesaf ar llwyddiant. Mae'r enghraifft yn dychwelyd `60` yn ddiofyn, ac ar gyfer cysylltu ffurfiol defnyddir nifer eiliadau a dychwelnir gan y gweinydd fel safon. Mae `kind` yn `SMS` (4) ar gyfer mewngofnodi SMS, `SIGNUP` (2) ar gyfer cofrestru, neu `RESET` (3) ar gyfer hailosod airnod. Mae [InputCode](https://webc.site/zh/ui/InputCode) yn mesur amser yn unigol yn ôl pwrpas, sianel a chyfrif, ac mae'r botwm anfon wedi'i wrthdroi yn ystod anfon a chymryniad.
- Mae `reset(account, newPassword, code)` yn dychwelyd `ACCEPTED` ar llwyddiant. Mae'n rhaid i'r sianel hon gysoni anfon codau dilysu a mewngofnodi airnod ar un pryd. Ar lwyddiant, dychwelir i dudalen fewngofnodi airnod y sianel honno.
- Mae `signup(account, name, password, code)` yn cofrestru ac yn mewngofnodi, yn dychwelyd `[uid, name]` ar llwyddiant. Mae'n rhaid i'r sianel hon gysoni anfon codau dilysu. Pan fo mewngofnodi'n dychwelyd `NOT_REGISTERED`, gellir mynd i mewn i broses gofrestru. Os ydych yn dim ond galluogi cofrestru, gellir galw `setEmail(loginEmail, send, undefined, signup)`.
- Wrth glicio ar gofrestru neu ailosod airnod, penderfynir y porth yn ôl y sianelau sydd ar gael ar gyfer y weithred hon. Pan fo'r ddau yn cael eu cefnogi, dewiswch rhif ffôn neu e-bost yn gyntaf; pan fo dim ond un ar gael, llenwch ef yn uniongyrchol; os nad oes sianelau ar gael, cuddiwch y porth. Ar ôl dychwelyd i'r dudalen ddewis, cadwch yr e-bost a'r rhif ffôn ar wahân. Defnyddir [InputPassword](https://webc.site/zh/ui/InputPassword) eto ar gyfer y blwch airnod.
- Pan fo `agreementUrl` ar gael, dangosir "Cytundeb Defnyddiwr" o dan y botwm cofrestru. Wrth glicio, agorir y ddogfen drwy [BoxMd](https://webc.site/zh/ui/BoxMd), a chânt newid `$LANG` yn yr adres i'r iaith gyfredol. Ar ôl cau'r cytundeb, cadwch y ffurflen wreiddiol a'r cymryniad cod dilysu. Os caiff yr adres ei heithrio, cuddir y llinell gyfan.

## Mewngofnodi Trydydd Parti

Mae `setProvider(authorize, provider_li)` yn dangos platfformau yn nhrefn y rhestr. Y clawbwr awdurdodi yw `authorize(type_id, uid)`.

- Wrth glicio ar fotwm platfform, mae `uid` yn `0`. Wrth ail-awdurdodi o gyfrif wedi'i allgofnodi, cyflwynwch yr ID defnyddiwr rhifiadol ar gyfer y llinell hon i wahaniaethu rhwng sawl cyfrif ar yr un platfform.
- Mae awdurdodi llwyddiannus yn dychwelyd `[uid, name]`. Er enghraifft, ar ôl i'r defnyddiwr "Lin Xia" fewngofnodi drwy WeChat, dangosir "Lin Xia" yn y brif linell a "WeChat" yn yr ail linell.
- Pan fydd defnyddiwr yn canslo awdurdodi, dychwelwch `return` neu `null` yn uniongyrchol. Mae'r ffenestr bop-up yn cadw'r dudalen wreiddiol, y cynnwys a chwblhawyd a'r neges gwreiddiol, a gellir ail-fynd ati. Dim ond pan fydd `NOT_REGISTERED` yn cael ei ddychwelyd yn glir y bydd y broses gofrestru yn dechrau yn ôl y gosodiad.
- Mae ID math y platfform yn gyson â `method` yn cofnodion cyfrif y gweinydd, ac mae'n defnyddio rhifau cyfan positif nad ydynt yn ailadrodd ac nad ydynt yn cynnwys `1` i `5`.

```js
const offProvider = setProvider(authorize, [
  ['Cyfrif Cwmni', 'CompanyLogin', 21],
  ['Partneriaid', 'PartnerLogin', 22]
])
```

Mae pob llinell yn `[enw dangos, enw dosbarth CSS, ID math]`. Defnyddir delwedd gefndir SVG ar gyfer yr eicon. Defnyddir yr un enw dosbarth ar y botwm mewn-llinell yn [DropBar](https://webc.site/zh/ui/DropBar) ac ar y panel bop-up yn [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

Mae `./ui/Auth/providers.js` yn darparu rhestr enghreifftiol o naw platfform ac yn importio'r steiliau cyfatebol. Gellir dewis, rheoli a newid adnodoedd math yn un â'r busnes. Ar gyfer addasu llawn, rhaid dim ond importio `setProvider` a darparu eich steiliau eich hun.

## Sesiynau a Chydsynnu

- Wrth ddataio am y tro cyntaf, mae `onAuth(renderUser, showError?)` yn chwilio am gyfrif, yna pasio'r adnodyn defnyddiwr cyfredol a'r rhestr at `renderUser(uid, rows)`. Os nad oes cyfrif cyfredol, mae'r adnodyn yn `0`. Os mae'r chwiliad yn methu, mae dim ond `showError(error)` yn cael ei alw. Nid oes angen gwerth dychwelyd ar y ddau ad-berthyn.
- Mae `setBroadcast('app:auth')` yn galluogi cydsynnu tabiau cyffredin. Mae'r sianel yn anfon hysbysiadau adnewyddu yn unig; mae pob tudalen yn chwilio am gyfrif ei hun. Ar ôl i'r ap newid sesiwn mewn lle arall, alwch `await authRefresh()`. Mae'n aros tan i'r adnewyddiad gwblhau, gyda'r rhestr yn cael ei darparu trwy `onAuth`.
- Mae `init`, `onAuth` a phob `setXxx` yn dychwelyd ffwncsydd glanhau annibynnol. Wrth adosod tudalen, alwch `offWatch()` i ddiddymu. Pan newidir ap, alwch `offAccounts()`, `offEmail()` ac eraill i ddraddio'r cyfluniad.
- Pan fo angen enghraifft fewnolaeth wedi'i gwahardd, defnyddiwch yr allforio enwedig `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. Mae `methods(channel)` yn dychwelyd array o ad-berthyn y sianel honno; mae `providerLi()` yn dychwelyd `[fffwncsydd awtoreiddio, rhestr platfformau]`; mae `renderAvatar` yn darlunio penbun cyfrif; mae `phone_name` yn enw drafft rhif ffôn. Mae'n dychwelyd `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` yr enghraifft annibynnol; mae allforio rhagosodedig y modiwl yn rhannu enghraifft lefel-ap gyda `setEmail`, `setSms`, `setProvider`.

## Deialog a Mewnblanhau

Mae `authOpen(dom?)` wedi'i gysylltu â [Box](https://webc.site/zh/ui/Box); mae'n gosod i noddi gwreiddiol y tudalen yn rhagosod. Ar lwyddiant mewnosod neu newid, mae'n dychwelyd `[uid, name]`; ar gau, canslo neu heb ei ddechrau eto, mae'n dychwelyd `false`. Ar ôl cau, mae'n adfer sylw. Os ydych angen cau'r deialog yn ddwylo pan ddadlwythir y tudalen, alwch `const [result, close] = authDialog(dom)`; defnyddiwch `await result` i gael yr un canlyniad.

Ar gyfer mewnblanhau, defnyddiwch yr allforio rhagosodedig `Auth`. Alwch `const unmount = Auth(dom, onDone)` i gysylltu; ar lwyddiant, mae'r ad-berthyn dewisol `onDone([uid, name])` yn cael ei wneud. Wrth adosod tudalen, alwch `unmount()`.

## Deialog awtomatig pan fo angen mewnosod ar geisiadau

Rhedwch `webc add api` ac ewch i wneud [init(url)](https://webc.site/zh/ui/api) ar fyneglen yr ap. Mae'r cyfluniad rhagosod yn trin `NeedSignin` trwy [Auth.hix](https://webc.site/zh/ui/Auth.hix). Mae ceisiadau cydamserol yn rhannu un deialog; mae pob ceisio yn cadw ei gwall gwreiddiol. Ar ôl mewnosod, mae'r busnes yn penderfynu a ailgeisio. Pan ddefnyddir blwch mewnosod annibynnol yn unig, nid oes angen cyfluniad RPC.

Pan gysylltir y RPC mewnosod a gynhyrchir â rhyngwyneb cyfrif, cadwch y gwerth dychwelyd gwreiddiol. Dylai'r rhyngwyneb mewnosod ganiatáu i ymwelwyr ei alw.

```js
setEmail(loginRpc)
```

## Cyfrifon a Chyrinair Arddangos

Nid yw'r arddangos yn cysylltu â gwasanaethau go iawn; peidiwch â mewnbyn cyfrinair go iawn. Cliciwch «Ailosod Arddangos» i adfer y cyfrifon cychwynnol.

- Mira · `mira@example.com` · cyfrinair `demo` · y cyfrif cyfredol
- Kai · `kai@example.com` · cyfrinair `demo` · wedi mewngofnodi, cliciwch i newid
- Alex · `demo@example.com` · cyfrinair `demo` · wedi allgofnodi, cliciwch i fewngofnodi eto
- Ar dudalen mewngofnodi ebost, rhowch `new@example.com` ac unrhyw gyfrinair demo, yna cyflwyno a dewis 「Cofrestru drwy ebost」; bydd yr ebost eisoes wedi'i lenwi, a gellir dewis llysenw a chyfrinair eich hun. Ar gyfer mewngofnodi ffôn, dewiswch +86 a rhowch `13800000000`, cyfrinair `demo`, neu gallwch newid i fewngofnodi drwy neges destun. Y cod archwilio demo ar gyfer cofrestru, ailosod cyfrinair a mewngofnodi drwy neges destun yw `123456`. Yn ystod danfon, dim ond animeiddiad Load sy'n cael ei ddangos; mae'r botwm danfon yn anabl yn ystod danfon ac yn ystod y cyfrif i lawr 60 eiliad ar gyfer anfon eto. Ar ôl danfon yn llwyddiannus, mae'r botwm yn dangos 「Cod archwilio wedi'i anfon」 a'r eiliadau sy'n weddill, a gellir parhau i lenwi'r blwch mewnbwn.
- Mae mewngofnodi trwy gyfrifon trydydd parti yn cynnwys Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab a Facebook. Cliciwch ar y saeth gwympo i brofi mwy o ffyrdd o fewngofnodi. Y defnyddiwr demo WeChat yw "Lin Xia". Dim ond enw arddangos y platfform sy'n newid pan fyddwch yn newid iaith. Mae'r holl awdurdodiadau yn efelychiadau lleol.

## Cydgysylltu sawl tab

Agorwch ddwy dudalen demo yn yr un porwr, a chliciwch ar y rhestr gyfrifon ym mhob un. Yn y tab cyntaf, newidiwch i Kai; bydd y cyfrif cyfredol yn yr ail dab yn cael ei symud i'r brig ar unwaith. Yna rhowch gynnig ar allgofnodi neu dynnu cyfrif. Bydd y ffurflenni mewngofnodi a chofrestru sy'n cael eu llenwi'n cael eu cadw.

Mae'r demo yn defnyddio storfa leol o'r un tarddiad i efelychu'r backend; dim ond ID rhifol, statws mewngofnodi a dull mewngofnodi sy'n cael eu rhannu rhwng rhestrau cyfrifon. Mae'r rhif ffôn yn defnyddio `webc:phone:auth-demo` ar wahân; cliciwch 「Ailosod demo」 i'w glirio. Dim ond yn nenfwd y dudalen gyfredol y cedwir llysenw a chyfrinair; bydd tudalennau eraill yn dangos cyfrifon a grëwyd ganddynt eu hunain fel 「Defnyddiwr demo」. Wrth integreiddio'n swyddogol, defnyddiwch `setBroadcast` i ffurfweddu'r sianel ddarlledu.

## Mewngofnodi a rheoli cyfrifon

- Mae'r cyfrif cyfredol bob amser yn gyntaf. Cliciwch ar y rhes gyfrif neu'r saeth i'r dde i fynd i'r cyfrif hwnnw. Cliciwch ar gyfrif sydd wedi allgofnodi i fewngofnodi eto.
- Ar y bwrdd gwaith, pan fyddwch yn hofran dros y rhes gyfrif neu'n canolbwyntio arni â'r bysellfwrdd, bydd botymau gweithredu yn ymddangos yn lle'r avatar. Ar ddyfeisiau cyffwrdd, mae'r botymau gweithredu bob amser yn weladwy. Cliciwch ar y triongl gwympo ar ochr dde'r cyfrif a dewis 「Allgofnodi」 i allgofnodi o'r cyfrif hwnnw. Cliciwch ar y bin sbwriel i gael gwared ar gofnod arddangos cyfrif sydd wedi allgofnodi.
- Bydd 「Allgofnodi popeth」 ar ochr dde isaf y rhestr yn allgofnodi pob cyfrif ar y ddyfais hon, gan gadw'r cofnodion. Ar ôl allgofnodi popeth, dim ond 「Ychwanegu cyfrif」 fydd yn cael ei ddangos.
- Pan fydd llawer o gyfrifon, bydd y rhestr yn cymryd hyd at 40% o uchder y viewport a gellir pori drwy'r olwyn, y cyffyrddiad neu drwy lusgo'r bar sgwrol.
- Cliciwch ar 「Ychwanegu cyfrif」 ar y chwith i fynd i'r ffurflen fewngofnodi, a chliciwch ar y saeth yn ôl yn y gornel chwith uchaf i ddychwelyd i'r rhestr gyfrifon. Pan fydd dau ffordd o gofrestru neu ailosod, bydd saeth yn ôl y ffurflen yn mynd yn ôl i'r dudalen dewis yn gyntaf, ac yna yn ôl i'r dull mewngofnodi gwreiddiol. Ar ôl newid o fewngofnodi drwy neges destun i gofrestru, bydd dychwelyd yn cadw'r rhif ffôn ac yn clirio'r cod archwilio.
- Mae botymau mewngofnodi trydydd parti yn cael eu trefnu mewn un rhes yn ôl yr lled sydd ar gael. Pan nad oes digon o le, cliciwch ar 「Mwy o ffyrdd o fewngofnodi」 i ehangu'r panel eiconau, dewiswch blatfform gyda'r bysellau saeth, a gwasgwch Enter i fewngofnodi.
- Gellir newid rhwng mewngofnodi e-bost a mewngofnodi ffôn symudol. Wrth newid, cadw'r e-bost a'r rhif ffôn, a chlirio'r cyfrinair a'r cod wirio. Ar ôl ailosod y cyfrinair yn llwyddiannus, dychwelwch i ddangosydd mewngofnodi cyfrinair y sianol cyfatebol.
