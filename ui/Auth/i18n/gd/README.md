# Log-a-steach, clàraidh agus taghadh ioma-chunntais

Cuir `webc add Auth` an gnìomh; ma tha duilleag roghainnean a-staig air a dhìth, cuir `webc add UserConf` an gnìomh. Ceangail an t-eadar-aghaidh riaghlaid cunntasan an toiseach, an uair sin tagh dè na dòighean log-a-steach a bhios fosgailte. Faodaidh post-d, facal-faire fòn, SMS agus ùghdarachadh treas-phàrtaidh a bhith air an cur an sàs gu neo-eisimeach.

Faodaidh staid a' chunntais a bhith air a shgrìobh gu neo-eisimeach. Cha chruinneachar foirm is liosta cunntasan ach nuair a fhosglas tu bogsa log-a-steach no nuair a chuireas tu sealladh fo-sgaoilte ann an àite; nuair a bhios tu a' feitheamh, seall `Load`. Às dèidh am modal a dhùnadh, cha chuirar nan moduilean a thàinig romha ann an àite.

## Ullachadh riaghlaid cunntasan

Is e feumdanachan a bheir an aplacaid a' chiad chòig paramadair de `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`. Ann an an eisimpleir, is e `initSettings` an `init` [UserConf](https://webc.site/zh/ui/UserConf). Is e feumdanach a chuirear duilleag roghainnean ann an àite an paramadair aig an àite sia; nuair nach eil e ann, bidh e a' falbh an t-àite-turais ris na roghainnean. Is e seirbheiseach Markdown a' chhòmhraidh a' chleachdaiche an paramadair aig an àite seachd. Ma tha an conradh a-mhàin agad, cuir `undefined` aig an àite sia.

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

## Roghainnean cunntais

Faodaidh clàr-gnìomh a' chunntais làithrich agus cunntasan eile a tha air an log-a-steach 'Roghainnean' a thaisbeanadh. Às dèidh brùdh, fosgail pròifil a' chunntais a chaidh a thaghadh anns an aon mhòdal, agus glèidh an t-ainm log-a-steach làithreach. Bidh a' bhuille aig an oiseag gu h-àirde air an làimh chlì a' dol air ais don liosta, agus bidh am putan-dùnaidh gu h-ìosal a' cur an deireadh ris a' mhòdal. Chan eil àite-turais ris na roghainnean ann do chunntas air a bhriseadh dheth.

Bi `settings(dom, uid, refresh, onBack)` a' cur pròifil aig cleachdaiche ann an àite a rèir ID a' chleachdaiche agus a' toirt seachad feumdanach togail. Chuireas a' duilleag roghainnean cinidseach `onBack()` gus tilleadh chun liosta cunntasan. Às dèidh soirbheachas a shàbhaladh a' phròifil, cuir `refresh()` gus an liosta cunntasan a nuadhachadh. Le [UserConf](https://webc.site/zh/ui/UserConf) faodar ìomhaigh-chinn, ainm-cleachdaiche, iomadh post-d, iomadh àireamh fòn, facal-faire agus raointean cinidseach a chur ris a rèir òrdugh. Ann am taisbeanadh, thathar a' cleachdadh còd dearbhadh `123456` is an facal-faire a bha roimhe `demo`. Chan eil atharrachadh ach air a ghlaodh air an duilleag làithreach.

## Dè a thillear nuair a bhios log-a-steach soirbheachail

Nuair a bhios facal-faire post-d, facal-faire fòn, còd dearbhadh SMS agus log-a-steach treas-phàrtaidh soirbheachail, thillear `[uid, name]` aig a h-uile. Thillear an dà luach sin cuideachd le clàradh is log-a-steach, agus le taghadh cunntais. Tha `uid` na ID cunntais slàn-àireamh dearbhach a bheir an seirbheiseach; tha `name` na shreang ainm-gairm. Taisbeanar an t-ainm-gairm air an eadar-aghaidh, ach thathar a' cleachdadh `uid` an-còmhnaidh airson gnìomhan cunntais.

- Nuair a nì `loginEmail(email, password)` soirbheachas, thillear `[1, 'Mira']`.
- Nuair a bhios `loginPhone(phone, password)` is `loginSms(phone, code)` a' log-a-steach don aon chunntas, thillear `[4, 'Noah']` aig an dithis.
- Nuair a nì `authorize(type_id, uid)` soirbheachas le ùghdarachadh WeChat, mar eisimpleir thillear `[1042, '林夏']`.

Is e dreach taisbeanaidh a tha anns na luachan gu h-àrd. Faodaidh gach ath-ghluasad cùil toradh a thilleadh gu dìreach, no Promise a dh'fhurfaireas don toradh sin a thilleadh. Nuair a bhios log-a-steach soirbheachail, bu chòir don seirbheiseach seisean a stèidheachadh; gheibh an ath-shgrùdadh `accountLi()` an aon `uid` is `name`, agus bidh staid na loidhne sin `CURRENT`.

## Dè a thillear bho liosta cunntais

Thilleas `accountLi()` sreath loidhnean cunntais, far a bheil cruth gach loidhne `[uid, name, state, method, account?, avatar?]`. Ma tha gun chlàran ann, thillear `[]`. Nuair a fhailligidh sgrùdadh, thèid mearachd a thoirt; bheir an t-eadar-aghaidh cothrom a dhèanamh a-rithist.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- Tha `uid` is `name` co-ionann ris an toradh log-a-steach. Tha loidhne aig gach cleachdaiche. Nuair a ghluaiseas an aon àireamh fòn bho log-a-steach le facal-faire gu SMS, atharraich `method` san loidhne thùsail.
- Tha `state` a' sealltainn staid a' chunntais. Tha `CURRENT` (2) an cunntas làithreach, `SIGNIN` (1) cunntasan eile a tha air an log-a-steach, `EXITED` (0) cunntasan air an briseadh dheth. Cha bhi ach loidhne aon as motha mar an cunntas làithreach.
- Tha `method` na ID àireamhail airson dòigh log-a-steach. `EMAIL` (1) post-d, `PHONE` (5) facal-faire fòn, `SMS` (4). Airson log-a-steach treas-phàrtaidh, cuir an ID a' phlataiforim a tha ann an `setProvider` gu dìreach.
- Is e sreang post-d no àireamh fòn a th' ann an `account`, airson a' liosta a thaisbeanadh agus airson a chur air ais nuair a nì thu log-a-steach a-rithist. Glèidh àireamh fòn còd an dùthcha agus an niallach aig an toiseach. Ma tha an cunntas co-ionann ris an ainm-gairm, thaisbheanar aon uair a-mhàin.
- Is e seirbheiseach [ìomhaigh a' chinn](https://webc.site/zh/ui/Avatar) a th' ann an `avatar` a faodar a leigeil seachad. Ma tha ìomhaigh aig cunntas treas-phàrtaidh, bi an colbh còig mar `''`; nuair nach eil ìomhaigh ann, faodar an loidhne a chur às aig an colbh ceithir. Nuair nach eil seirbheiseach air a thoirt seachad no nuair a fhailligidh an luchdachadh, chan eil ìomhaigh-chinn, toiseach an t-ainm-gairm no ìomhaigh-phlanaich a' nochdadh. Tha an ìomhaigh-chinn aig deireadh na loidhne; bidh ìomhaigh-chinn cunntais air a bhriseadh dheth liath.

Mar eisimpleir, ann an `[1042, '林夏', CURRENT, 15]`, comharraicheas `1042` e na chleachdaiche, agus comharraicheas `15` WeChat. Thillear ID a' phlataiforim a-mhàin leis a' chùil; bidh an liosta is a' phutan log-a-steach a' co-roinn ainm a' phlataiforim bho `setProvider`: taisbheanar 'WeChat' ann an Sìnis agus 'WeChat' ann am Beurla. Chan eil ID an cleachdaiche no ID a' phlataiforim a' nochdadh air an eadar-aghaidh.

## Taghadh, sgriobh-a-mach is toirt air falbh

- Nì `switchAccount(uid)` taghadh gu cunntas a tha air a bhith fosgailte no cuir a-steach don chunntas làithreach; agus nuair a nì e soirbheachas, thillear `[uid, name]`.
- Bhris `signout(uid)` dheth aon chunntas; nuair a nì e soirbheachas, thillear `ACCEPTED`, glèidh e an loidhne agus atharraichidh e staid gu `EXITED`.
- Bhris `signoutAll()` dheth a h-uile cunntas air an inneal seo; nuair a nì e soirbheachas, thillear `ACCEPTED`, agus glèidh e na clàran uile.
- Toisgidh `forget(uid)` às an seirbheiseach an clàr-taisbeanaidh cunntais a bh' air a bhriseadh dheth sa liosta-àite; nuair a nì e soirbheachas, thillear `ACCEPTED`. Faodaidh an cleachdaiche fhathast log-a-steach a-rithist.

Is e `1` luach `ACCEPTED`. Nuair a thèid gin de na gnìomhan gu h-àrd a dhìonadh, thillear `REJECTED` (0); nuair a bhios mì-ghnàth anns a' chleachd, thèid mearachd a thoirt. Fada ris a' ghniomh, seallaidh am putan an glacadh [Load](https://webc.site/zh/ui/Load) aig an àite e. Às dèidh soirbheachais, dèan sgrùdadh air an liosta a-rithist; ma fhailligidh e, leig leat a dhèanamh a-rithist.

Chan eil mòdal a dhùnadh a' cur an deireadh ach air a' feitheamh eadar-aghaidh. An gnìomhan log-a-steach, clàraidh, ath-shuidheachadh facal-faire, taghadh, sgriobh-a-mach is toirt air falbh a chaidh a chur air adhart, leanaidh iad air adhart. An dèidh atharrachadh seisean gu soirbheachal, ùraichidh Auth an liosta chunntais a tha fo bhallachd agus nì e innse do na tabaichean eile. Chan eil ach an gluais-athair `send` airson còd dearbhadh a chur a' gabhail `AbortSignal`.

## Cuir an sàs dòighean log-a-steach a rèir feum

Rèitich gach sianal aon turas. Ma dh’fhàilligeas dearbhadh logaichte, tilleadh le `REJECTED` (0); mura h-eil cunntas clàraichte, tilleadh le `NOT_REGISTERED` (-1); ma thachras mearachd san iarrtas, cuir mearachd às. Thathar a’ toirt a-steach na seasmhachan uile bho `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` a’ comasachadh logadh a-steach le seòladh-lìn agus facal-faire.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` a’ rèiteachadh logadh a-steach le SMS agus facal-faire fòn-làimhe còmhla.
- Ma thathar a’ cleachdadh facal-faire fòn-làimhe a-mhàin, gairm `setSms(undefined, loginPhone)`; ma thathar a’ cleachdadh SMS a-mhàin, gairm `setSms(loginSms, undefined, sendSms)`. Cleachd [TabLine](https://webc.site/zh/ui/TabLine) air duilleag logaichte gus eadar-sheòrsachadh eadar sianalan. Ma tha an dà dhòigh logaichte fòn-làimhe comasach, cleachd [DropChoice](https://webc.site/zh/ui/DropChoice) ri taobh «Logadh a-steach le fòn» gus eadar-sheòrsachadh. Cùm an tiotal mar a tha e; seall an t-saighead an dòigh làithreach. Cùm àireamh an fhòn ach glan am facal-faire agus an dearbhadh.
- Ma thèid rèiteachadh a-rithist, cuiridh e às don t-sianal gu lèir. Gairm `offEmail()`, `offSms()` no `offProvider()` gus an sgioba iomlan de chùl-tarraingean a chur às fa leth.

## Còd sgìre fòn-làimhe

Tha logadh a-steach le facal-faire fòn-làimhe, logadh a-steach le SMS, clàradh agus ath-rèiteachadh facal-faire uile a’ co-roinn [InputPhone](https://webc.site/zh/ui/InputPhone). Faodar còd sgìre, ainm sgìre no còd dà-lathaiche sgìre a chur a-steach airson sgaoileadh, no faodar àireamh iomlan a phasgadh ann am bogsa an àireimh-fòn. Nuair a thèid dòigh logaichte no cànan an eadar-aghaidh atharrachadh, cumaidh an àireamh agus an còd sgìre a chaidh a chur a-steach mar-thà.

Tha Auth a’ gairm `setName('auth')` gus an àireamh-fòn, an còd sgìre agus an sgìre a chaidh a chur a-steach mu dheireadh a chumail ann an `webc:phone:auth` ann an localStorage an inneil. Tha iad air an sioncronachadh eadar tabaichean den aon thùs, ach cha tèid facal-faire no dearbhadh a chumail. Nuair a thèid cunntas sònraichte a logadh a-steach a-rithist, thèid an cunntas sin a lìonadh a-steach an toiseach. Mura h-eil clàr ann, thèid còd sgìre bunaiteach a thomhas a rèir cànan an eadar-aghaidh làithreach. Às dèidh àireamh an fhòn a ghlanadh, cumaidh an còd sgìre. Faodaidh daoine eile air an aon inneal na h-àireamhan a chaidh a chumail fhaicinn cuideachd.

Tha a h-uile cùl-tarraing fòn-làimhe a’ gabhail sreath le comharra plùs agus còd sgìre. Mar eisimpleir, ma thaghas tu +86 agus ma chuireas tu a-steach `13800000000`, gairm `sendSms(SMS, '+8613800000000', signal)` nuair a chuirear e seachad, agus `loginSms('+8613800000000', '123456')` nuair a thèid dearbhadh. Thèid an dearbh fhoirm a chleachdadh airson àireamhan a lìonadh a-steach ann an liosta nan cunntasan cuideachd. Às dèidh còd sgìre atharrachadh, glan an dearbhadh; ma thilleas tu chun na h-àireimh thùsail, faodar cumail ort leis an ùine-earrann ath-sgaoilidh a bha ann roimhe.

## Clàradh agus ath-rèiteachadh facal-faire

Tha seòladh-lìn agus fòn-làimhe a’ co-roinn an fhoirm chùl-tarraing a leanas. Tha `account` na sheòladh-lìn no àireamh-fòn an t-sianail làithreach, agus tha `code` na shreath dearbhaidh a chumas na neoni-tòiseachaidh. Ma dh’fhàilligeas an dearbhadh, tilleadh le `REJECTED`; ma thachras mearachd san iarrtas, cuir mearachd às.

- `send(kind, account, signal)` a’ tilleadh, ma shoirbhicheas e, leis an àireamh de dhiogan gus an ath thèid cead a thoirt airson a chur. Ann an deuchainn, tilleadh le `60` mar bhunaiteach; ann an cur an gnìomh iomlan, cleachd an àireamh de dhiogan a thilleas an frithealaiche. Ma tha `kind` na `SMS` (4) airson logadh a-steach le SMS, `SIGNUP` (2) airson clàradh, no `RESET` (3) airson facal-faire ath-rèiteachadh. Bidh [InputCode](https://webc.site/zh/ui/InputCode) a’ cunntadh ùine fa leth a rèir adhbhar, sianal agus cunntas; thèid a’ phutain «Cuir» a chur bho chomas rè an t-sgaoilidh agus rè an ùine-earrann.
- `reset(account, newPassword, code)` a’ tilleadh le `ACCEPTED` ma shoirbhicheas e. Feumaidh an sianal seo dearbhadh le SMS agus logadh a-steach le facal-faire a bhith air an rèiteachadh còmhla. Às dèidh soirbheachais, tilleadh gu duilleag logaichte facal-faire an t-sianail.
- `signup(account, name, password, code)` a’ clàradh agus a’ logadh a-steach; ma shoirbhicheas e, tilleadh le `[uid, name]`. Feumaidh an sianal seo dearbhadh le SMS a bhith air a rèiteachadh cuideachd. Ma thilleas logadh a-steach le `NOT_REGISTERED`, faodar dol a-steach don phròiseas clàraidh. Ma tha clàradh a-mhàin comasach, gairm `setEmail(loginEmail, send, undefined, signup)`.
- Nuair a thèid «Clàraich» no «Ath-rèiteach facal-faire» a bhrùthadh, tagh an t-sianal a rèir nan sianalan a tha rim faighinn airson an obrachaidh seo. Ma tha an dà chuid rim faighinn, tagh àireamh-fòn no seòladh-lìn an toiseach; ma tha dìreach aon rim faighinn, lìon e a-steach sa bhad; mura h-eil sianal rim faighinn, falach an t-slighe. Às dèidh tilleadh gu duilleag taghaidh, cum an seòladh-lìn agus an àireamh-fòn fa leth. Cleachd [InputPassword](https://webc.site/zh/ui/InputPassword) airson bogsa an fhacal-faire.
- Ma thèid `agreementUrl` a thoirt seachad, nochd «Aonta Cleachdaiche» fon phutain clàraidh. Nuair a thèid a bhrùthadh, fosgail an sgrìobhainn tro [BoxMd](https://webc.site/zh/ui/BoxMd); thèid `$LANG` san t-seòl a chur an àite le cànan an eadar-aghaidh làithreach. Às dèidh an t-aonta a dhùnadh, cum an foirm thùsail agus an ùine-earrann dearbhaidh mar a bha iad. Ma thèid an t-seòl fhàgail às, falach an loidhne gu lèir.

## Logadh a-steach tro thùsan treas-phàrtaidh

`setProvider(authorize, provider_li)` a’ sealltainn nan àrd-ùrlaran a rèir an òrduigh san liosta. Is e `authorize(type_id, uid)` an cùl-tarraing airson ùghdarrachadh.

- Nuair a thèid putan àrd-ùrlair a bhrùthadh, tha `uid` na `0`. Nuair a thèid ùghdarrachadh a-rithist bho chunntas a chaidh a logadh a-mach, cuir ID an neach-cleachdaidh àireamhach den loidhne sin a-steach gus eadar-dhealachadh a dhèanamh eadar iomadh cunntas air an aon àrd-ùrlar.
- Ma shoirbhicheas an t-ùghdarrachadh, tilleadh le `[uid, name]`. Mar eisimpleir, às dèidh don neach-cleachdaidh «Linxia» logadh a-steach tro WeChat, nochd «Linxia» san loidhne phrìomhach agus «WeChat» san loidhne fo-cheann.
- Ma chuireas an neach-cleachdaidh às don ùghdarrachadh, dìreach `return` no tilleadh le `null`. Cumaidh am bogsa pop-up an duilleag thùsail, an susbaint a chaidh a lìonadh agus am beachd tùsail, agus faodar feuchainn a-rithist. Chan tèid a dhol a-steach don phròiseas clàraidh a rèir an rèiteachaidh ach ma thèid `NOT_REGISTERED` a thilleadh gu soilleir.
- Tha ID seòrsa an àrd-ùrlair co-ionann ri `method` ann an clàr cunntais an fhrithealaiche; cleachd àireamhan slàna dheimhinneach nach eil a’ dol thairis air chèile agus nach eil eadar `1` agus `5`.

```js
const offProvider = setProvider(authorize, [
  ['Cunntas companaidh', 'CompanyLogin', 21],
  ['Pàirtiche', 'PartnerLogin', 22]
])
```

Tha gach loidhne na `[ainm taisbeanaidh, ainm clas CSS, ID seòrsa]`. Cleachd dealbh-cùl SVG airson an ìomhaigh. Thèid an aon ainm clas a chur an sàs an dà chuid ann am putan taobh-loidhne [DropBar](https://webc.site/zh/ui/DropBar) agus ann am pannal pop-up [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/provider_li.js` bheir liosta samplaidh de nòchd làrach, agus thogas stòilean co-chòrdail a-steach. Faodaidh tu taghadh, ordnachadh, agus deasachadh ID seòrsa a-rèir ghnìomhaidh. Airson gnàthachadh gu tur, tha e gu leòr `setProvider` a thoigsal a-steach agus stòilean pearsanta a shuidheachadh.

## Co-labhairt agus co-òrdanachadh

- `onAuth(renderUser, showError?)` nì sgrùdadh air a’ chunntas nuair a thèid fo-sgrìobhadh airson a’ chiad uair, agus an uair sin cuiridh e ID an neach-cleachdaidh làithreach agus an liosta gu `renderUser(uid, rows)`. Mura h-eil cunntas làithreach ann, bidh an ID na `0`. Ma dh’fhàilligeas an sgrùdadh, chan eil ach `showError(error)` air a ghairm. Chan fheum gin den dà chur-a-steach luach air ais a thoirt.
- `setBroadcast('app:auth')` a’ comasachadh co-òrdanachadh eadar tabaichean den aon thùs. Chan eil an t-sianal a’ cur ach fiosrachadh ùrachaidh; nì gach duilleag an sgrùdadh cunntais fhèin. Ma dh’atharraicheas an aplacaid a’ cho-labhairt ann an àite eile, gairm `await authRefresh()`. Bidh e a’ feitheamh gus an tèid an ùrachadh seo a chrìochnachadh, agus thèid an liosta a lìbhrigeadh tro `onAuth`.
- `init`, `onAuth` agus gach `setXxx` a’ tilleadh gnìomh glanaidh fa leth. Nuair a dh’fhàgas tu an duilleag, gairm `offWatch()` gus an fo-sgrìobhadh a chur às. Nuair a thionndaidheas tu eadar aplacaidean, gairm `offAccounts()`, `offEmail()` agus eile gus na rèiteachaidhean a leigeil ma sgaoil.
- Ma tha feum agad air eisimpleir logaidh-a-steach air leth, cleachd an às-mhalairt ainmichte `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. Thilleas `methods(channel)` array de chur-a-steach airson an t-sianail sin, agus thilleas `providerLi()` `[gnìomh ùghdarraichte, liosta àrd-ùrlaran]`. Nì `renderAvatar` dealbh-chunntais a’ chunntais a thaisbeanadh, agus ’s e `phone_name` ainm draifte an àireimh fòn. Thilleas e `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` mar eisimpleir fa leth. Tha às-mhalairt bhunaiteach a’ mhodail a’ co-roinn an eisimpleir aig ìre an aplacaid le `setEmail`, `setSms` agus `setProvider`.

## Taisgealagan agus eileamaidean am broinn

`authOpen(dom?)` air a cheangal mu thràth ri [Box](https://webc.site/zh/ui/Box) agus, mar àbhaist, air a chur ris a’ phrìomh nód den dhuilleag. Ma thèid logadh a-steach no tionndadh gu soirbheachail, thilleas e `[uid, name]`; ma thèid a dhùnadh, a chur às no mura h-eil e air a bhuidheannachadh fhathast, thilleas e `false`. Nuair a thèid a dhùnadh, thèid fòcas a thilleadh. Feumar an taisgealag a dhùnadh le làimh nuair a thèid an duilleag a thoirt air falbh, gairm `const [result, close] = authDialog(dom)` agus `await result` a chleachdadh gus an aon toradh fhaighinn.

Airson eileamaidean am broinn, cleachd an às-mhalairt bhunaiteach `Auth`. Gairm `const unmount = Auth(dom, onDone)` gus an cur ris; ma thèid sin a dhèanamh gu soirbheachail, thèid an cur-a-steach roghnach `onDone([uid, name])` a chur an gnìomh. Nuair a dh’fhàgas tu an duilleag, gairm `unmount()`.

## Cunntasan agus facal-fairean deuchainn

Cha tèid an deuchainn a cheangal ri seirbheis fìor; na cuir a-steach facal-faire fìor. Briog air «Ath-rèiteach an deuchainn» gus an cunntas tùsail a thilleadh.

- Mira · `mira@example.com` · facal-faire `demo` · cunntas làithreach
- Kai · `kai@example.com` · facal-faire `demo` · air logadh a-steach; briog airson tionndadh
- Alex · `demo@example.com` · facal-faire `demo` · air logadh a-mach; briog airson logadh a-steach a-rithist
- Air duilleag logaidh-a-steach le post-d, cuir a-steach `new@example.com` agus facal-faire deuchainn sam bith, agus an uair sin tagh «Clàraich tro phost-d». Tha an t-seòladh post-d air a lìonadh mar-thà; faodaidh tu an t-ainm-cleachdaidh agus am facal-faire a shuidheachadh fhèin. Airson logadh a-steach le fòn, tagh +86 agus cuir a-steach `13800000000`, le facal-faire `demo`; faodaidh tu cuideachd tionndadh gu logadh a-steach le SMS. Is e `123456` an còd dearbhaidh deuchainn airson clàradh, facal-faire ath-rèiteachadh agus logadh a-steach le SMS. Rè an t-sgaoilidh, cha tèid ach beò-dhealbh Load a thaisbeanadh; tha am putan sgaoilidh neo-ghnìomhach rè an t-sgaoilidh agus fad 60 diog an ath-sgaoilidh. Às dèidh an sgaoilidh a dhol seachad, nochdaidh «Chaidh an còd dearbhaidh a chur» agus an àireamh de dhiogan a tha air fhàgail air a’ phutan, agus faodar cumail ort a’ lìonadh na bogsa.
- Tha logadh a-steach tro chunntasan treas-phàrtaidh a' toirt a-steach Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab agus Facebook. Briog air an t-saighead sìos gus barrachd dhòighean logaidh-a-steach fheuchainn. Is e «Lin Xia» an neach-cleachdaidh deuchainn WeChat. Nuair a thionndaidheas tu cànan, chan atharraich e ach ainmean aithne nan àrd-ùrlaran. Tha a h-uile ùghdarachadh na shamhlachadh ionadail.

## Co-òrdanachadh eadar iomadh taba

Fosgail dà dhuilleag deuchainn sa chleasaiche aon-chinealach agus fosgail liosta nan cunntasan air gach fear. Air a’ chiad dhuilleag, tionndaidh gu Kai; thèid cunntas làithreach na dàrna duilleag a cho-òrdanachadh agus a chur aig mullach. Feuch logadh a-mach no cunntas a thoirt air falbh cuideachd. Cumaidh foirmean logaidh-a-steach is clàraidh a tha air an lìonadh na h-ainm-chlàran aca.

Tha an deuchainn a’ samhlachadh an t-seirbheis chùil le stòradh ionadail den aon thùs. Chan eil liosta nan cunntas a’ co-roinn ach ID àireamhach, staid logaidh-a-steach agus dòigh logaidh-a-steach. Cleachdar `webc:phone:auth-demo` gu fa leth airson àireamhan fòn; briog air «Ath-rèiteach an deuchainn» gus an glanadh. Chan eil an t-ainm-cleachdaidh agus am facal-faire air an gleidheadh ach ann an cuimhne na duilleige làithreach; air duilleagan eile, thèid cunntasan a chaidh a chruthachadh fhèin a thaisbeanadh mar «neach-cleachdaidh deuchainn». Nuair a chuireas tu an siostam an gnìomh gu h-oifigeil, cleachd `setBroadcast` gus an t-sianal craolaidh a rèiteachadh.

## Logadh a-steach agus riaghladh chunntasan

- Tha an cunntas làithreach an-còmhnaidh a’ chiad àite. Briog air sreath a’ chunntais no air an t-saighead chun an taobh dheis gus logadh a-steach don chunntas sin. Faodar briogadh air cunntas air an deach logadh a-mach às gus logadh a-steach a-rithist.
- Air coimpiutair deasg, nuair a chuireas tu an cèile thairis air sreath cunntais no a bheir thu fòcas dhi le clàr-amais, nochdaidh putanan obrachaidh aig àite an dealbh-chunntais. Air innealan sgrìn-suathaidh, bidh na putanan obrachaidh ri fhaicinn an-còmhnaidh. Briog air an triantan sìos air taobh deas a’ chunntais agus tagh «Log a-mach» gus logadh a-mach bhon chunntas sin. Briog air an t-siostam-sgudail gus an clàr-taisbeanaidh a thilgeil air falbh airson cunntas air an deach logadh a-mach às.
- Tha am putan «Log a-mach às a h-uile càil» air taobh deas aig bonn na liosta a’ logadh a-mach bho gach cunntas air an inneal, ach a’ gleidheadh nan clàran. Às dèidh logadh a-mach às a h-uile càil, cha tèid ach «Cuir cunntas ris» a thaisbeanadh.
- Nuair a tha mòran chunntasan ann, cha tèid an liosta a’ dol seachad air 40% de dh’àirde an t-sgrìn. Faodar a sgroladh le cuibhle-muice, suathadh no bàr-sgrolaidh a tharraing.
- Briog air «Cuir cunntas ris» air an taobh chlì gus an fhoirm logaidh-a-steach fhosgladh, agus briog air an t-saighead tilleadh gu h-àrd chlì gus tilleadh gu liosta nan cunntasan. Nuair a tha dà dhòigh ann airson clàradh no facal-faire ath-rèiteachadh, tilleas saighead tilleadh a’ fhoirm an toiseach gu duilleag taghaidh agus an uair sin air ais chun na dòigh logaidh-a-steach thùsail. Nuair a thionndaidheas tu bho logadh a-steach le SMS gu clàradh, cumaidh an tilleadh an àireamh fòn ach glanaidh e an còd dearbhaidh.
- Chaidh putanan logaidh-a-steach treas-phàrtaidh a chur ann an aon loidhne a rèir an leud a tha rim faighinn. Mura h-eil gu leòr de spàs ann, briog air «Barrachd dhòighean logaidh-a-steach» gus pannal nan deilbhean a leudachadh, cleachd na putanan stiùiridh gus an t-àrd-ùrlar a thaghadh, agus brùth Enter gus logadh a-steach.
- Faodar eadar-ghluasad eadar logadh a-steach le post-d agus logadh a-steach le fòn-làimhe. Nuair a thèid eadar-ghluasad, cumaidh an siostam an t-seòladh post-d agus an àireamh fòn-làimhe, ach glanaidh e am facal-faire agus an còd dearbhaidh. Às dèidh facal-faire atharrachadh gu soirbheachail, tilleadh ris an roghainn logaidh a-steach le facal-faire aig an t-sianal iomchaidh.
