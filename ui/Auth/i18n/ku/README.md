# Ketin, qeydkirin û veguhastina di navbera çend hesab de

`webc add Auth` bimeşînin; heke rûpela mîhengên hundirîn jî pêwîst be, paşê `webc add UserConf` bimeşînin. Pêşî APIya rêvebirina hesabên xwe girêdin, paşê hilbijêrin ka kîjan rêbazên ketinê werin vekirin. E-name, şîfreya telefonê, peyama kurt û destûrdana aliyên sêyem dikarin bi serbixwe werin çalak kirin.

Rewşa hesab dikare bi serbixwe were şopandin. Form û lîsteya hesab tenê dema ku pencereya ketinê tê vekirin an dîtinkeke hundirîn tê girêdan tê barkirin; di dema çavdêriyê de `Load` tê nîşandan. Piştî girtina pencereya pop-up, modûlên derenghatî nayên girêdan.

## Destpêkirina rêvebirina hesab

Pênc parametreyên pêşîn ên `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` fonksiyon in ku ji aliyê sepanê ve tên peyda kirin. Di nimûneyê de `initSettings` fonksiyona `init` ya [UserConf](https://webc.site/zh/ui/UserConf) e. Parametreya şeşem fonksiyona girêdana rûpela mîngan e; dema were paşguhkirin, têkiliya mîngan tê veşartin. Parametreya heftem navnîşana Markdown a peymana bikarhêner e. Heke tenê peyman pêwîst be, di cihê şeşem de `undefined` bişînin.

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

## Mîhengên hesab

Di menûya çalakiyên hem hesabê niha hem jî hesabên din ên ketî de "Mîheng" dikare were nîşandan. Piştî klîkkirinê, agahiyên hesabê hilbijartî di heman qata pop-up de tên vekirin û nasnameya ketî ya niha tê parastin. Li goşeya çepê ya jorîn vegerana lîsteyê heye; bişkojka girtinê ya jêrîn pencereya pop-up bi dawî dike. Ji bo hesabên derketî, têkiliya mîngan tune ye.

`settings(dom, uid, refresh, onBack)` li gorî IDya bikarhêner tê girêdan û fonksiyona rakirinê vedigerîne. Rûpela mîngan a kesane bi bangkirina `onBack()` vedigere lîsteya hesab. Piştî ku agahî bi serkeftî hatin tomarkirin, `refresh()` tê bangkirin da ku lîsteya hesab were nûkirin. Bi bikaranîna [UserConf](https://webc.site/zh/ui/UserConf), dikare bi rêzê wêneya profîl, navê bikarhêner, çend e-name, çend hejmarên telefonê, şîfre û qadên kesane bên zêdekirin. Di nîşandana nimûneyê de koda piştrastkirinê `123456` e û şîfreya berê `demo` ye. Guhertin tenê di vê rûpelê de tên parastin.

## Piştî ketina serkeftî çi tê vegerandin?

Piştî ketina serkeftî bi e-name û şîfre, hejmarê telefonê û şîfre, koda piştrastkirinê ya SMS an jî ketina aliyê sêyem, her tim `[uid, name]` tê vegerandin. Qeydkirin û ketin, herwiha veguhastina di navbera hesab de jî van her du nirxan vedigerînin. `uid` IDya bikarhêner a hejmareke erênî ye ku ji aliyê serverê ve tê diyarkirin; `name` jî rêzika navê nîşanî ye. Rûpel navê nîşanî nîşan dide, lê di hemû çalakiyên hesab de her tim `uid` tê bikaranîn.

- `loginEmail(email, password)` piştî serkeftinê `[1, 'Mira']` vedigerîne.
- Dema `loginPhone(phone, password)` û `loginSms(phone, code)` ji bo heman hesabê tên bikaranîn, her du jî `[4, 'Noah']` vedigerînin.
- Dema `authorize(type_id, uid)` bi destûrdana WeChatê bi serkeftî tê temamkirin, wek nimûne `[1042, '林夏']` vedigerîne.

Yên jorîn daneyên nîşandana nimûneyê ne. Hemû vegerandina paşîn a backend dikare encamê rasterast vegerîne an jî Promise-a ku wê encamê analîz dike vegerîne. Dema ketin serkeftî be, divê serverê danûstandin ava kiriye; di lêpirsîna `accountLi()` ya paşîn de heman `uid` û `name` dikarin bên xwendin, û rewşa wê rêzê `CURRENT` e.

## Lîsteya hesab çi vedigerîne?

`accountLi()` rêzeke rêzên hesab vedigerîne; her rêz bi vê formatê ye: `[uid, name, state, method, account?, avatar?]`. Heke tu tomar tune be, `[]` tê vegerandin. Dema lêpirsîn têk biçe, xeletî tê avêtin û rûpel vegerandina ceribandinê peyda dike.

```js
const rows = [
  [1042, 'Lîn Xîa', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` û `name` bi encamên ketinê re yek in. Ji bo her bikarhênerê tenê rêzek heye. Dema heman hejmarê telefonê ji şîfre derbasî ketina bi SMS dibe, `method` a rêza berê tê nûkirin.
- `state` rewşa hesab nîşan dide. `CURRENT` (2) hesabê niha ye, `SIGNIN` (1) hesabek din ê ketî ye, û `EXITED` (0) hesabek ji wê derketî ye. Herî zêde tenê rêzek dikare hesabê niha be.
- `method` hejmareke hejmarî ya rêbaza ketinê ye. E-name `EMAIL` (1) e, şîfreya telefonê `PHONE` (5) e, û SMS `SMS` (4) e. Ji bo ketina aliyê sêyem, rasterast IDya platformê ya di `setProvider` de tê nivîsandin.
- `account` rêzika e-name an hejmarê telefonê ye; ew ji bo nîşandana lîsteyê û tijekirina ji nû ve dema ketinê tê bikaranîn. Di hejmarên telefonê de koda herêmê û sifirê pêşîn tên parastin. Heke hesab û navê nîşanî yek bin, tenê carekê tê nîşandan.
- `avatar` navnîşana wêneyê [wêneya profîlê](https://webc.site/zh/ui/Avatar) e ku bijînî ye. Dema hesabek aliyê sêyem wêneya profîlê hebe, stûna pêncem vala tê hiştin; heke wêne tune be, dikare rasterast piştî stûna çarem biqede. Heke navnîşan nehatibe şandin an barkirin têk çûbe, wêneya profîl, tîpa pêşîn a navê nîşanî an jî wêneya cihgir nayê nîşandan. Wêne li dawiya rêzê ye; wêneya hesabên derketî bi rengê gewr tê nîşandan.

Mînak, di `[1042, 'Lîn Xîa', CURRENT, 15]` de, `1042` nasnameya bikarhêner û `15` jî nasnameya WeChat e. Paşverû tenê nasnameya platformê vedigerîne; lîste û bişkojka têketinê navê platformê yê `setProvider` bi hev re bi kar tînin: bi çînî wek «Weixin» û bi îngilîzî wek «WeChat» tê nîşandan. Di rûyê bikarhêner de nasnameya bikarhêner an nasnameya platformê nayê nîşandan.

## Veguhastin, derketin û rakirin

- `switchAccount(uid)` derbasî hesabek ketî dibe an jî hesabê niha vedike; piştî serkeftinê `[uid, name]` vedigerîne.
- `signout(uid)` ji hesabekê derdikeve; piştî serkeftinê `ACCEPTED` vedigerîne, rêzê diparêze û rewşa wê dike `EXITED`.
- `signoutAll()` ji hemû hesabên li ser vê amûrê derdikeve; piştî serkeftinê `ACCEPTED` vedigerîne û hemû tomaran diparêze.
- `forget(uid)` tomarên nîşandana hesabên derketî ji lîsteya vê amûrê ji serverê radike; piştî serkeftinê `ACCEPTED` vedigerîne. Bikarhêner dikare dîsa bikeve hesabê xwe.

Nirxa `ACCEPTED` `1` e. Heke çalakiyên jorîn werin redkirin, `REJECTED` (0) tê vegerandin; heke daxwaz bi xeletiyê re rû bi rû bimîne, xeletî tê avêtin. Di dema çalakiyê de, li cihê bişkojkê anîmasyona [Load](https://webc.site/zh/ui/Load) tê nîşandan. Piştî serkeftinê lîste ji nû ve tê lêpirsîn; piştî têkçûnê vegerandina ceribandinê tê destûrdayîn.

Girtina pencereya pop-up tenê çavdêriya rûpelê bi dawî dike. Çalakiyên ketin, qeyd, ji nû ve danîna şîfre, veguhastin, derketin û rakirinê ku hatine şandin dê berdewam bikin. Piştî ku guhertina danûstandinê bi serkeftî be, Auth lîsteya hesabê ku hîn jî tê şopandin nû dike û pelên din agahdar dike. Tenê vegerandina `send` a koda piştrastkirinê `AbortSignal` qebûl dike.

## Çalak kirina rêbazên ketinê li gorî pêdiviyê

Her kanal tenê carekê tê mîhengkirin. Piştî têkçûna piştrastkirina têketinê `REJECTED` (0) vedigere, heke hesab nehatibe qeydkirin `NOT_REGISTERED` (-1) vedigere, û dema daxwazekî anormal çêbibe xeletî tê avêtin. Hemû sabît ji `./ui/Auth/_.js` tên importkirin.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` têketina bi şîfreyê ya e-nameyê çalak dike.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` têketina bi şîfreyê ya SMSê û telefonê bi awayekî yekgirtî mîheng dike.
- Heke tenê şîfreya telefonê were bikaranîn, dikare `setSms(undefined, loginPhone)` bê gazîkirin. Heke tenê SMS were bikaranîn, dikare `setSms(loginSms, undefined, sendSms)` bê gazîkirin. Rûpela têketinê ji bo guherandina kanalê [TabLine](https://webc.site/zh/ui/TabLine) bi kar tîne. Dema her du awayên têketina bi telefonê çalak bin, bi [DropChoice](https://webc.site/zh/ui/DropChoice) ya li kêleka “Têketina bi telefonê” tê guherandin. Sernav bêguheran dimîne û nîşana tîrê rêbaza heyî nîşan dide. Hejmara telefonê tê parastin, lê şîfre û koda piştrastkirinê tên valakirin.
- Mîhengkirina careke din tevahiya kanalê diguherîne. Bi gazîkirina `offEmail()`, `offSms()` an `offProvider()` dikare her yek ji van komên callbackan bi temamî bê qeydkirin.

## Koda herêma telefonê

Têketina bi şîfreya telefonê, têketina bi SMSê, qeydkirin û ji nû ve danîna şîfreyê hemû [InputPhone](https://webc.site/zh/ui/InputPhone) bi hev re bi kar tînin. Dikare ji bo parzûnkirinê koda herêma telefonê, navê herêmê an jî koda herêma du-reqemî were nivîsandin; herwiha dikare hejmara telefonê ya temam li qada hejmarê were çiqandin. Dema rêbaza têketinê an zimanê rûpelê tê guherandin, hejmar û koda herêma berê hatine nivîsandin tên parastin.

Auth bi gazîkirina `setName('auth')` hejmara telefonê, koda herêma telefonê û navê herêma ku herî dawî hatine nivîsandin di localStorage-a cihî de di bin `webc:phone:auth` de diparêze. Ev agahî di navbera tabên heman orîjînê de tê hevahengkirin, lê şîfre û koda piştrastkirinê nayên parastin. Dema hesabekî diyarkirî ji nû ve tê têketin, ew hesab bi pêşî tê dagirtin. Heke tu tomar tune be, koda herêma telefonê ya bingehîn li gorî zimanê heyî yê rûpelê tê texmîn kirin. Piştî valakirina hejmara telefonê, koda herêma telefonê tê parastin. Kesên din ên ku heman amûrê bi kar tînin jî dikarin hejmarên hatine parastin bibînin.

Hemû callbackên telefonê zincîreyên karakteran ên bi nîşana + û koda herêma telefonê werdigirin. Mînakî, heke +86 were hilbijartin û `13800000000` were nivîsandin, di dema şandinê de `sendSms(SMS, '+8613800000000', signal)` tê gazîkirin, û di dema piştrastkirinê de `loginSms('+8613800000000', '123456')` tê gazîkirin. Lîsteya hesaban jî bi vî awayî tê dagirtin. Piştî guherandina koda herêma telefonê, koda piştrastkirinê tê valakirin; heke hejmarê berê were vegerandin, demjimêra paşveçûna ji nû ve şandinê dikare ji heman cihê xwe bidomîne.

## Qeydkirin û ji nû ve danîna şîfreyê

E-name û telefon her du jî heman formata callbackan bi hev re bi kar tînin. `account` e-name an hejmara telefonê ya kanalê heyî ye, û `code` zincîreya koda piştrastkirinê ye ku sifirên pêşîn diparêze. Piştî têkçûna piştrastkirinê `REJECTED` vedigere, û dema daxwazekî anormal çêbibe xeletî tê avêtin.

- `send(kind, account, signal)` di serkeftinê de hejmara çirkeyan a heta şandina din a destûrdayî vedigere. Di nimûneyê de bi bingehîn `60` tê vegerandin; di girêdana fermî de divê hejmara çirkeyan a ji aliyê serverê ve hatî vegerandin were pejirandin. `kind` dikare `SMS` (4) ji bo têketina bi SMSê, `SIGNUP` (2) ji bo qeydkirinê an `RESET` (3) ji bo ji nû ve danîna şîfreyê be. [InputCode](https://webc.site/zh/ui/InputCode) li gorî armanc, kanal û hesabê demê bi cih cuda hesab dike; di dema şandinê û demjimêra paşveçûnê de bişkojka şandinê tê astengkirin.
- `reset(account, newPassword, code)` di serkeftinê de `ACCEPTED` vedigere. Ev kanal divê hem şandina koda piştrastkirinê û hem jî têketina bi şîfreyê bi hev re mîheng bike. Piştî serkeftinê, rûpel vedigere rûpela têketina bi şîfreyê ya vê kanalê.
- `signup(account, name, password, code)` hesabê nû qeyd dike û têketinê pêk tîne; di serkeftinê de `[uid, name]` vedigere. Ev kanal divê şandina koda piştrastkirinê jî bi hev re mîheng bike. Heke têketin `NOT_REGISTERED` vegerîne, dikare pêvajoya qeydkirinê were destpêkirin. Heke tenê qeydkirin çalak be, dikare `setEmail(loginEmail, send, undefined, signup)` bê gazîkirin.
- Dema li ser qeydkirin an ji nû ve danîna şîfreyê tê tikandin, dergeh li gorî kanalên ku ji bo vê operasyonê berdest in tên diyarkirin. Heke her du jî piştgirî bikin, pêşî hejmara telefonê an e-name tê hilbijartin; heke tenê yek hebe, agahî rasterast tê nivîsandin; û heke tu kanal berdest nebe, dergeh tê veşartin. Piştî vegerandina rûpela hilbijartinê, e-name û hejmara telefonê bi cih cuda tên parastin. Qada şîfreyê [InputPassword](https://webc.site/zh/ui/InputPassword) ji nû ve bi kar tîne.
- Heke `agreementUrl` were peyda kirin, li binê bişkojka qeydkirinê “Peymana Bikarhêner” tê nîşandan. Piştî tikandinê, belge bi [BoxMd](https://webc.site/zh/ui/BoxMd) tê vekirin, û `$LANG` di navnîşanê de bi zimanê heyî tê guherandin. Piştî girtina peymanê, formê berê û demjimêra paşveçûna koda piştrastkirinê tên parastin. Heke navnîşan were paşguhkirin, tevahiya rêzê tê veşartin.

## Têketina aliyê sêyemîn

`setProvider(authorize, provider_li)` platforman li gorî rêza lîsteyê nîşan dide. Callbacka destûrdayînê `authorize(type_id, uid)` e.

- Dema li bişkojka platformê tê tikandin, `uid` wek `0` tê girtin. Dema ji hesabekî ku jê derketiye ve ji nû ve destûr tê dayîn, ID-ya bikarhêner a hejmarî ya wê rêzê tê şandin, da ku di heman platformê de hesabên çendîn ji hev bên veqetandin.
- Piştî serkeftina destûrdayînê `[uid, name]` vedigere. Mînakî, piştî ku bikarhênera "Lînxîa" bi WeChatê têketiye, rêza sereke "Lînxîa" û rêza duyemîn "WeChat" nîşan dide.
- Heke bikarhêner destûrdayînê red bike, rasterast `return` dike an `null` vedigere. Pencereya pop-up rûpela berê, naveroka hatine dagirtin û peyama nîşandanê diparêze, û dikare careke din biceribîne. Tenê heke `NOT_REGISTERED` bi eşkereyî were vegerandin, pêvajoya qeydkirinê li gorî mîhengê dest pê dike.
- ID-ya cureyê platformê bi `method` di tomarên hesabên serverê de yek e; divê hejmareke rastîn be ku ji yên din cuda be û ji `1` heta `5` nebe.

```js
const offProvider = setProvider(authorize, [
  ['Hesaba pargîdaniyê', 'CompanyLogin', 21],
  ['Hevkar', 'PartnerLogin', 22]
])
```

Her rêz ji `[Navê nîşandanê, navê klasa CSS, ID-ya cureyê]` pêk tê. Îkon bi wêneya paşxaneya SVG tê bikaranîn. Heman navê klasekê hem ji bo bişkojka hundirê rêza [DropBar](https://webc.site/zh/ui/DropBar) û hem jî ji bo panela pop-up a [DropGrid](https://webc.site/zh/ui/DropGrid) tê sepandin.

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` lîsteyek mînakan a neh platforman peyda dike û şêwazên têkildar import dike. Hûn dikarin li gorî karsaziyê wan hilbijêrin, rêz bikin û ID-yên cureyan biguherînin. Dema ku hûn bi temamî li gorî xwe saz dikin, tenê `setProvider` import bikin û şêwazên xwe peyda bikin.

## Danişîn û hevdemkirin

- `onAuth(renderUser, showError?)` di abonetiya yekem de hesab lê digere, paşê ID-ya bikarhênerê heyî û lîsteyê dide `renderUser(uid, rows)`. Dema ku hesabê heyî tune be, ID `0` ye. Heke lêgerîn têk bike, tenê `showError(error)` tê bang kirin. Her du callback jî ne hewce ne ku nirxek vegerînin.
- `setBroadcast('app:auth')` wekheviya tabên heman çavkaniyê çalak dike. Kanal tenê agahdariya nûjenkirinê dişîne; her rûpel ji hesabên xwe bi serê xwe dipirse. Piştî ku sepandare li cihê din seansê biguhere, `await authRefresh()` bi kar bîne. Ew heta temamîbûna nûjenkirina vê carê hêdî hêdî dike; lîsteyê bi rêya `onAuth` tê danîn.
- `init`, `onAuth` û her `setXxx` fonksiyona paqijkirina serbixwe vedigerîne. Dema ji rûpelê derketin, `offWatch()` bi kar bîne ji bo betalkirina aboneyê. Dema sepandare diguherînin, `offAccounts()`, `offEmail()` hwd. bi kar bîne ji bo berdana sepanan.
- Dema ku nimûneya têketina veşartî pêwîst be, derxistina navkirî `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')` bi kar bîne. `methods(channel)` rêzika bixweberkirinê ya wê kanalê vedigerîne; `providerLi()` `[fonksiyona destûrê, lîsteya platforman]` vedigerîne; `renderAvatar` avatara hesabê çêdike; `phone_name` navê berhemê ji bo hejmarê ye. `init, onAuth, authRefresh, setBroadcast, Auth, authDialog` ya nimûneya serbixwe vedigerîne; derxistina berdest a modûlê bi `setEmail`, `setSms`, `setProvider` re nimûneya asta sepandarekî parve dike.

## Pêl û Navxweyî

`authOpen(dom?)` bi [Box](https://webc.site/zh/ui/Box) ve hatiye girêdan û bi awayê bingehîn li kokê rûpelê tê sazkirin. Serkeftina têketinê an veguhertinê `[uid, name]` vedigere; girtin, betalkirin an hîn nehatiye destpêkirin `false` vedigere. Piştî girtinê fokus vedigere. Dema rûpel tê rakirin, divê deriyê pop-up bi destan were girtin; hûn dikarin `const [result, close] = authDialog(dom)` bang bikin û bi `await result` heman encamê bistînin.

Dema veşartî tê bikaranîn, eksporta bingehîn `Auth` bi kar bînin. Bi `const unmount = Auth(dom, onDone)` saz bikin; dema serkeftî, fonksiyona vegerandina vebijarkî `onDone([uid, name])` tê xebitandin. Dema ji rûpelê derdikevin, `unmount()` bang bikin.

## Dema daxwaz pêdivî bi têketinê hebe, deriyê pop-up bi awayê xweber vedibe

`webc add api` bimeşînin û li cihê destpêka sepanê [init(url)](https://webc.site/zh/ui/api) bipeyda bikin. Bi awayê bingehîn, [Auth.hix](https://webc.site/zh/ui/Auth.hix) `NeedSignin` diparêze. Daxwazên hevdem heman deriyê pop-up parve dikin û her daxwaz xeletiya xwe ya orîjînal diparêze. Piştî têketinê, pargîdanê biryar dide ka divê ji nû ve were ceribandin an na. Ger tenê qutiya têketinê ya serbixwe were bikaranîn, pêdivî bi konfigurasyona RPC tune ye.

Dema RPC-ya têketinê ya hilberandî bi API-ya hesabê ve tê girêdan, nirxa vegerandina orîjînal biparêzin. API-ya têketinê divê destûr bide mêvanan ku wê bang bikin.

```js
setEmail(loginRpc)
```

## Hesab û şîfreya nîşandanê

Nîşandan bi xizmeta rastîn ve nayê girêdan; ji kerema xwe şîfreya rastîn venivîsin. Bi klîkkirina «Nîşandanê ji nû ve saz bike», hesabê destpêkê vegerîne.

- Mira · `mira@example.com` · Şîfre `demo` · Hesabê niha
- Kai · `kai@example.com` · Şîfre `demo` · Têketiye, ji bo guhertinê bikirtînin
- Alex · `demo@example.com` · Şîfre `demo` · Derketiye, ji bo têketina dîsa bikirtînin
- Li rûpela têketina bi e-postê `new@example.com` û her şîfreyeke demo binivîsin; piştî şandinê «Bi e-postê qeyd bibe» hilbijêrin, e-post jixwe hatiye dagirtin, nasnav û şîfre bi xwe hilbijêrin. Ji bo têketina bi mobîlê +86 hilbijêrin û `13800000000` binivîsin, şîfre `demo`; hûn dikarin herweha derbasî têketina bi SMS-ê bibin. Koda verastkirinê ya demo ji bo qeydbûn, ji nû ve sazkirina şîfreyê û têketina bi SMS-ê hemû `123456` e. Di dema şandinê de tenê anîmasyona Load tê nîşandan; di dema şandinê û di nav 60 çirkeyên jimartina paşve ya ji nû ve şandinê de bişkoka şandinê neçalak e. Piştî şandina serkeftî, di nav bişkokê de 「Koda verastkirinê hate şandin」 û çirkeyên mayî tê nîşandan, qada nivîsandinê dikare were dagirtin.
- Têketina bi hesabên aliyê sêyem Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab û Facebook pêşkêş dike. Ji bo ceribandina bêtir awayên têketinê li tîra daketî bikirtînin. Bikarhênera demo ya WeChat 「Lin Xia」 ye. Guhertina ziman tenê navê nîşandana platformê diguherîne. Hemû destûr bi awayekî herêmî têne simulkirin.

## Hevdengkirina gelek taban

Di heman gerokê de du rûpelên demo vekin, û di her yekê de lîsteya hesaban vekin. Li rûpela yekem derbasî Kai bibin, hesabê niha yê rûpela duyem dê bi hevdemî li serî were danîn. Dûv re derketin an rakirina hesabê biceribînin. Formên têketin û qeydbûnê yên ku têne dagirtin dê nivîsên têketî biparêzin.

Ji bo pêşandanê hilanîna herêmî ya heman-orîjî wekî paşgehê simule dike; lîsteya hesaban tenê ID-ya hejmarî, rewşa têketinê û awayê têketinê parve dike. Hejmara telefonê bi tenê `webc:phone:auth-demo` bikar tîne; ji bo valakirinê li «Vegerandina pêşandanê» bikirtînin. Navê nîşanî û şîfre tenê di bîra rûpela heyî de têne hilgirtin; rûpelên din hesabên xwe-afirandin wekî «Bikarhênerê pêşandanê» nîşan didin. Di entegrasyona fermî de kanala weşanê bi `setBroadcast` saz bikin.

## Têketin û rêveberiya hesaban

- Hesabê heyî her tim li rêza yekem e. Li rêza hesabê an tîra ber bi rastê bikirtînin da ku bikevin vî hesabî. Li hesabê derketî bikirtînin da ku dîsa têkevin.
- Li ser kompîtûerê dema ku li rêza hesabê rawestin an bi klavyeyê fokus bikin, bişkokên çalakiyê li cîhê xwe yê avatarê xuya dibin. Li ser amûrên bi dîmendera destdanê, bişkokên çalakiyê her tim xuya ne. Li sêgoşeya daketina li milê rastê yê hesabê bikirtînin, «Derkeve» hilbijêrin da ku ji vî hesabî derkevin. Li qutiya çopê bikirtînin da ku tomara nîşandana hesabê derketî rakin.
- «Hemî derkevin» li milê rastê yê binê lîsteyê dê hemî hesabên vê cîhazê derxe, tomaran biparêze. Piştî hemî derketinê, tenê «Hesab zêde bike» tê nîşandan.
- Dema ku hesab pir in, lîste herî zêde 40% ji bilindahiya dîmenê digire; bi tekerê, destdanê an kaşandina barê gerînê bigerin.
- Li «Hesab zêde bike» ya milê çepê bikirtînin da ku bikevin forma têketinê, li tîra vegerê ya goşeya çepê ya jorîn bikirtînin da ku vegerin lîsteya hesaban. Dema ku ji bo qeyd kirin an ji nû ve saz kirinê du away hebin, tîra vegerê ya formê pêşî vedigere rûpela hilbijartinê, paşê vedigere awayê têketina berê. Piştî veguheztina têketina bi peyama kurt bo qeyd kirinê, veger lê hejmara telefonê diparêze û koda verastkirinê vala dike.
- Bişkokên têketina aliyê sêyem li gorî firehiya berdest di rêzekê de têne rêz kirin. Dema ku cî têra xwe tune, li «Awayên têketinê yên zêdetir» bikirtînin da ku panela îkonan veke, bi bişkokên arasteyê platformê hilbijêrin û bi Enterê têkevin.
- Têketina bi e-nameyê û têketina bi telefonê dikarin li hev bên veguhestin. Dema veguhestinê, e-name û hejmara telefonê tên parastin, lê şîfre û koda piştrastkirinê tên valakirin. Piştî ji nû ve danîna şîfreyê bi serkeftî, vedigere pêşangeha têketina bi şîfre ya kanalê têkildar.
