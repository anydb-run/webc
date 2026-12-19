# Logáil isteach, clárú agus malartú ilchuntas

Rith `webc add Auth`; má theastaíonn leathanach socruithe ionsuite, rith `webc add UserConf` freisin. Ceanglaigh an comhéadan bainistíochta cuntais ar dtús, ansin roghnaigh na modhanna logála isteach a fhoilsítear. Is féidir ríomhphost, focal faire fón póca, SMS agus údarú tríú páirtí a ghníomhachtú go neamhspleách.

Is féidir stádas cuntais a bhfanacht go neamhspleách. Ní lódáiltear an fhoirm ná an liosta chuntas ach nuair a osclaítear an bosca logála isteach nó a nascann tú radharc ionsuite; le linn an fhanachta, taispeántar `Load`. Tar éis don seolta a dhúnadh, ní nascfar modúl a thagann déanach.

## Bainistiú cuntas a thosú

Is iad na cúig pharaiméadar tosaigh de `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` na feidhmeanna a sholáthraíonn an feidhmchlár. San eiseamláir, is é `initSettings` an fheidhm `init` ó [UserConf](https://webc.site/zh/ui/UserConf). Is é an séú paraiméadar an fheidhm chun an leathanach socruithe a nascadh; má fhágtar ar lár é, cuirtear an roinn socruithe i bhfolach. Is é an seachtú paraiméadar seoladh Markdown an chomhaontaithe úsáideora. Nuair nach bhfuil gá ach don chomhaontú, cuir `undefined` sa séú áit.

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

## Socruithe cuntais

Is féidir an rogha «Socruithe» a thaispeáint sa roghchlár oibríochtaí don chuntas reatha agus do chuntais eile atá logáilte isteach. Nuair a chliceáiltear uirthi, osclaítear sonraí an chuntais roghnaithe sa seolta céanna, agus coinnítear an dearbhú logála reatha. Ar ais go dtí an liosta sa chúinne uachtair ar chlé; cuireann an cnaipe dúnta thíos deireadh leis an seolta. Níl roinn socruithe ag cuntais a ndearnadh logáil amach astu.

Nascann `settings(dom, uid, refresh, onBack)` an leathanach socruithe de réir ID an úsáideora agus filleann sé ar fheidhm dhí-nascadh. Nuair a thugtar cuireadh do leathanach socruithe saincheaptha, tugtar `onBack()` chun filleadh ar an liosta cuntas. Tar éis na sonraí a shábháil go rathúil, tugtar `refresh()` chun an liosta cuntas a nuashonrú. Agus [UserConf](https://webc.site/zh/ui/UserConf) á úsáid, is féidir pictiúr próifíle, ainm úsáideora, ríomhphoist iolra, uimhreacha fóin póca iolra, focal faire agus réimsí saincheaptha a chur leis go seicheamhach. Sa tsealdán, úsáidtear an cód deimhnithe `123456` agus is é `demo` an focal faire bunaidh. Ní choinnítear na hathruithe ach ar an leathanach reatha.

## Cad a fhilltear nuair a éiríonn le logáil isteach

Tar éis logáil isteach go rathúil le ríomhphost agus focal faire, focal faire fón póca, cód deimhnithe SMS nó logáil isteach tríú páirtí, filleann `[uid, name]` i gcónaí. Filleann clárú agus logáil isteach, chomh maith le malartú cuntais, an dá luach céanna. Is ID úsáideora slánuimhreacha deimhneach é `uid` a shannann an freastalaí, agus is teaghrán leasainm é `name`. Taispeántar an leasainm ar an gcomhéadan, ach úsáidtear `uid` i gcónaí le haghaidh oibríochtaí cuntais.

- Nuair a éiríonn le `loginEmail(email, password)`, filleann sé ar `[1, 'Mira']`.
- Nuair a logálann `loginPhone(phone, password)` agus `loginSms(phone, code)` isteach sa chuntas céanna, filleann an dá cheann ar `[4, 'Noah']`.
- Nuair a éiríonn le `authorize(type_id, uid)` trí údarú WeChat, filleann sé, mar shampla, ar `[1042, '林夏']`.

Is sonraí sealdána iad seo ar fad. Is féidir le gach callach ón gcúlra na torthaí a fhillt go díreach, nó Promise a fhillt a dhéanann anailís orthu mar na torthaí sin. Nuair a éiríonn le logáil isteach, ba cheart don chomhrá a bheith bunaithe ag an bhfreastalaí cheana féin; ansin beidh `accountLi()` in ann an `uid` agus an `name` céanna a léamh sa chuardach eile, agus beidh stádas na sráide sin mar `CURRENT`.

## Cad a fhilltear ón liosta cuntas

Filleann `accountLi()` ar thacar sraitheanna cuntas, agus gach sradh sa fhoirm `[uid, name, state, method, account?, avatar?]`. Mura bhfuil aon thaifead ann, filleann `[]`. Má theipeann ar an gcuardach, scaoiltear earráid agus cuireann an comhéadan deis athdhéantachta ar fáil.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- Tá `uid` agus `name` ar aon dlús le toradh na logála isteach. Tá sradh amháin ag gach úsáideoir. Nuair a athraíonn uimhir fón póca ó logáil isteach le focal faire go logáil isteach le SMS, nuashonraítear `method` na sráide bunaidh.
- Luaíonn `state` stádas an chuntais. Is é `CURRENT` (2) an cuntas reatha, is é `SIGNIN` (1) cuntas eile atá logáilte isteach, agus is é `EXITED` (0) cuntas a ndearnadh logáil amach astu. Níl ach sradh amháin mar an cuntas reatha ar a mhéad.
- Is uimhir dhigiteach é `method` a léiríonn an modh logála isteach. Is é `EMAIL` (1) an ríomhphost, is é `PHONE` (5) focal faire fón póca, agus is é `SMS` (4) SMS. I gcás logála isteach tríú páirtí, cuir ID an ardáin ó `setProvider` isteach go díreach.
- Is teaghrán é `account` a léiríonn ríomhphost nó uimhir fón póca, agus úsáidtear é chun an liosta a thaispeáint agus chun sonraí a athlíonadh nuair a dhéantar logáil isteach arís. Coinnítear cód an réigiúin agus an nialas tosaigh in uimhreacha fóin. Má tá an cuntas agus an leasainm mar an gcéanna, ní thaispeántar ach uair amháin iad.
- Is seoladh íomhá roghnach do [phictiúr próifíle](https://webc.site/zh/ui/Avatar) é `avatar`. Nuair a bhíonn pictiúr próifíle ag cuntas tríú páirtí, fág an colún cúigiú mar shreang fholamh; mura bhfuil pictiúr próifíle ann, is féidir an tsrhad a chríochnú sa cheathrú colún. Mura gcuirtear seoladh isteach nó mura n-éiríonn leis an uasghrádú, ní thaispeántar pictiúr próifíle, an chéad charachtar den leasainm ná íomhá ionadach. Tá an pictiúr próifíle ag deireadh na sráide, agus taispeántar é i ndath liath i gcuntais a ndearnadh logáil amach astu.

Mar shampla, i `[1042, '林夏', CURRENT, 15]`, aithníonn `1042` an t-úsáideoir agus aithníonn `15` WeChat. Ní fhilleann an cúlra ach ID an ardáin; roinneann an liosta agus an cnaipe logála isteach an t-ainm ardáin ó `setProvider` le chéile

## Malartú, logáil amach agus baint

- Nascann `switchAccount(uid)` le cuntas atá logáilte isteach cheana nó leis an gcomhrá reatha, agus filleann `[uid, name]` nuair a éiríonn leis.
- Déanann `signout(uid)` logáil amach as cuntas amháin, agus filleann `ACCEPTED` nuair a éiríonn leis; coinnítear an tsrhad agus athraítear a stádas go `EXITED`.
- Déanann `signoutAll()` logáil amach as gach cuntas ar an bhfeiste, agus filleann `ACCEPTED` nuair a éiríonn leis; coinnítear na taifid go léir.
- Baineann `forget(uid)` taifead taispeántais cuntas a ndearnadh logáil amach astu ón liosta áitiúil ag an bhfreastalaí, agus filleann `ACCEPTED` nuair a éiríonn leis. Is féidir leis an úsáideoir logáil isteach arís fós.

Is é `1` luach `ACCEPTED`. Má dhiúltaítear do na hoibríochtaí thuas, filleann `REJECTED` (0); má tharlaíonn earráid iarratais, scaoiltear earráid. Le linn na hoibríochta, taispeántar beochan [Load](https://webc.site/zh/ui/Load) san áit cheart ar an gcnaipe. Tar éis rath, athchuardaítear an liosta; má theipeann, ceadaítear athdhéanamh.

Ní chríochnaíonn dúnadh an tseolta ach an fhanacht ar an gcomhéadan. Leanfaidh na hoibríochtaí logála isteach, clárú, athshocrú focal faire, malartú, logáil amach agus baint a cuireadh isteach cheana ar aghaidh. Tar éis don athrú comhrá éirí go rathúil, nuashonraíonn Auth an liosta cuntas atá fós á bhfanacht agus cuirtear eolas ar leatháin eile. Ní glacann ach callach `send` chun cód deimhnithe a sheoladh le `AbortSignal`.

## Gníomhachtú modhanna logála isteach de réir mar is gá

Condfígítear gach cainéal uair amháin. Má theipeann ar fhíorú logála isteach, aisghairtear `REJECTED` (0); mura bhfuil an cuntas cláraithe, aisghairtear `NOT_REGISTERED` (-1); agus má tharlaíonn eisceacht sa tairiscint, cuirtear eisceacht chun cinn. Iontaisí go léir tugtha isteach ó `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` cumasaíonn logáil isteach le ríomhphost agus pasfhocal.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` coinníonn sé logáil isteach le teachtaireacht téacs agus le pasfhocal fón póca faoi choinneáil aonair.
- Má úsáidtear pasfhocal fón póca amháin, is féidir `setSms(undefined, loginPhone)` a ghlaoch. Má úsáidtear teachtaireacht téacs amháin, is féidir `setSms(loginSms, undefined, sendSms)` a ghlaoch. Úsáidtear [TabLine](https://webc.site/zh/ui/TabLine) ar an leathanach logála isteach chun idir na cainéil aistriú. Nuair a chumasítear an dá bhealach logála isteach le fón póca, úsáidtear an [DropChoice](https://webc.site/zh/ui/DropChoice) in aice le “Logáil isteach le fón póca” chun idir iad aistriú. Coinnítear an teideal mar atá, agus léiríonn an t-eitín an modh reatha. Coinnítear uimhir an fhóin, agus glantar an pasfhocal agus an cód fíoraithe.
- Cuireann condfígiú eile an cainéal iomlán ina áit. Is féidir `offEmail()`, `offSms()` nó `offProvider()` a ghlaoch chun an grúpa iomlán aistritheoirí a dhíchlárú faoi seach.

## Cód réigiúin fón póca

Logáil isteach le pasfhocal fón, logáil isteach le téacs, clárú agus pasfhocal a athshocrú — roinneann siad [InputPhone](https://webc.site/zh/ui/InputPhone) le chéile. Is féidir cód réigiúin, ainm réigiúin nó cód réigiúin dhá dhigit a chur isteach chun scagadh a dhéanamh, nó uimhir fón iomlán a ghreamú sa fholáireán uimhir fón. Coimeádtear an uimhir agus an cód réigiúin a chuirtear isteach nuair a athraítear an modh logála isteach nó teanga an chomhéid.

Glaochann `Auth` ar `setName('auth')` agus sábhalaíonn sé an uimhir fón, an cód réigiúin agus an réigiún a chuirtear isteach in aice is déanaí i `webc:phone:auth` in localStorage áitiúil. Sioncronaítear idir leabhail an chéim chéanna; ní shábhalaítear pasfhocail ná cóid dearachta. Nuair a athlogáiltear cuntas ar leith, uasghraiftear an cuntas sin ar dtús. Mura bhfuil taifeacht ann, infear an cód réigiúin réamhshocraithe bunaithe ar theanga an chomhéid faoi láthar. Coimeádtar an cód réigiúin nuair a fhalaithear an uimhir fón. Is féidir le daoine eile ar an gceannas comhroinnte an uimhir shábháilte a fheiceáil.

Glacann gach glaoch ar ais do fón téacs a bhfuil comhartha agus cód réigiúin ann. Mar shampla, má roghnaítear +86 agus `13800000000` a líontar, glaoch ar `sendSms(SMS, '+8613800000000', signal)` ag seoladh agus glaoch ar `loginSms('+8613800000000', '123456')` ag dearbhú. Úsáidtear an fhoirméad chéanna chun liosta chuntais a uasghrádú. Nuair a athraítear an cód réigiúin, fálaithear an cód dearachta; is féidir leis an gcomhairme athsheolta bunaidh leanúint nuair a thugtar ar ais an uimhir bhunaidh.

## Clárú agus pasfhocal a athshocrú

Roinneann ríomhphost agus fón an fhoirméad chomhghaird thearlaigh seo a leanas. Is é `account` ríomhphost nó uimhir fón an chanáil reatha, agus is é `code` téacs cód dearachta a choinníonn nialais tosaigh. Nuair a theipfear ar dhearbhú, tionlochtar `REJECTED`; má easnóidh an t-iarratas, caithfear earráid.

- `send(kind, account, signal)` ar chuspóir, tionlochtann sé líon na soicind go dtí an chéad seoladh eile a cheadaítear. Sa thaispeáint, tionlochtar `60` mar réamhshocrú; nuair a bhíonn an ceangal oifigiúil, baineann na soicind a thionlochtar ag an áisiúintearnaí. Is é `SMS` (4) logáil téacs, `SIGNUP` (2) clárú nó `RESET` (3) pasfhocal athshocrú, é `kind`. Déanann [InputCode](https://webc.site/zh/ui/InputCode) comhairme ar leith do gach freamh, canáil agus cuntas, agus díchuirtear an cnagán seolta le linn seolta agus le linn an chomhairme.
- Nuachtaíonn `reset(account, newPassword, code)` `ACCEPTED` ar rath. Caithfear an chanáil seo a shocrú chun cód dearbhaithe a sheoladh agus logáil isteach le pasfhocal ag an am céanna. Tar éis rath, filleadh ar phágan logáil isteach le pasfhocal na canála seo.
- Cláraíonn `signup(account, name, password, code)` agus logálfar isteach; nuachtaítear `[uid, name]` ar rath. Caithfear an chanáil seo a shocrú chun cód dearbhaithe a sheoladh. Nuair a nuachtaíonn logáil `NOT_REGISTERED`, is féidir dul isteach sa phróiseas clárúcháin. Nuair atá clárú chun na coibhéis ann amháin, is féidir gairm ar `setEmail(loginEmail, send, undefined, signup)`.
- Nuair a chliceáiltear clárú nó athshocraíocht phasfhocail, cinntíonn na canáileanna atá ar fáil don oibríocht seo an t-ullmhú. Nuair a tacaítear le dhá cheann, roghnaítear uimhir fón nó r-phost ar dtús; nuair nach ceann amháin atá ar fáil, líontar isteach go díreach; nuair nach bhfuil aon chanáil ar fáil, falaitear an t-ullmhú. Tar éis filleadh ar leathanach na roghnaithe, coinneoidh sé r-phost agus uimhir fón go hannamh. Athúsáidtear an bhosca pasfhocail ó [InputPassword](https://webc.site/zh/ui/InputPassword).
- Nuair a chuirtear `agreementUrl` ar fáil, taispeántar *Comhcheangal Úsáideoira* faoin bhfréamh clárúcháin. Cliceáil, osclaítear an díosc trí [BoxMd](https://webc.site/zh/ui/BoxMd), agus cuirtear an teanga reatha in áit `$LANG` sa seoladh. Tar éis an comhcheangal a dhúineadh, coinneoidh an foirm bhunaidh agus gáire cuntais an chód dearbhaithe. Nuair a fhaintear an seoladh, falaitear an líne ar fad.

## Logáil isteach tríonú páirtí

Taispeántar na platfórmí de réimse na liosta ag `setProvider(authorize, provider_li)`. Is é `authorize(type_id, uid)` an chabhráil umhránaigh.

- Nuair a chliceáiltear ar chnaipe an ardáin, is `0` é `uid`. Nuair a dhéantar údarú arís ó chuntas dílogáilte, cuir isteach ID úsáideora uimhriúil na líne sin chun idirdhealú a dhéanamh idir roinnt cuntas ar an ardán céanna.
- Ar éirigh leis an údarú, seoltar `[uid, name]` ar ais. Mar shampla, tar éis don úsáideoir «Lin Xia» logáil isteach trí WeChat, taispeánann an phríomhlíne «Lin Xia», agus taispeánann an dara líne «WeChat».
- Nuair a chuireann úsáideoir an t-údarú ar ceal, déan `return` go díreach nó aisghabh `null`. Coinníonn an t-ualach pop-up an leathanach bunaidh, an t-ábhar atá líonta agus na leideanna bunaidh, agus is féidir triail eile a dhéanamh. Ní théitear isteach sa phróiseas clárúcháin de réir an tsocraithe ach amháin nuair a aisghabhtar `NOT_REGISTERED` go sainráite.
- Bíonn ID cineáil an ardáin comhsheasmhach leis an `method` i dtaifead cuntais an fhreastalaí; bain úsáid as slánuimhreacha dearfacha nach bhfuil ag teacht lena chéile agus a sheachnaíonn `1` go `5`.

```js
const offProvider = setProvider(authorize, [
  ['Cuntas cuideachta', 'CompanyLogin', 21],
  ['Comhpháirtí', 'PartnerLogin', 22]
])
```

Is é `[ainm taispeántais, ainm rang CSS, ID cineáil]` gach líne. Úsáidtear íomhá chúlra SVG don deilbhín. Cuirtear an t-ainm rang céanna i bhfeidhm ar an gcnaipe inlíne in [DropBar](https://webc.site/zh/ui/DropBar) agus ar an bpainéal pop-up in [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` soláthraíonn liosta samplaí do naoi platfórma agus ionsaíonn na stílí comhfhreagracha. Is féidir roghnú, ordú agus ID cineál a athrú de réir an ghnólacha. Má tá gach rud saincheaptha, ní gá ach `setProvider` a allmú agus do stíl féin a sholáthar.

## Seisean agus Sioncronú

- `onAuth(renderUser, showError?)` Cuirtear idirshoc ar an áireamh nuair a dhéantar foirmliú ar an gcéad uair, ansin cuirtear ID an úsáideora reatha agus an liosta chuig `renderUser(uid, rows)`. Má níl áireamh ann faoi láthair, is `0` an ID. Má theip ar an idirshoc, ní glaochadh ach `showError(error)`. Níl aon luach fillofaigh de dhíth ar an dá ghabhal.
- Cumasann `setBroadcast('app:auth')` sioncronú cluaisíní den bhunús céanna. Ní sheolann an cainéal ach fógraí athnuachana; déanann gach leathanach a chuntas féin a fhiosrú. Nuair a athraíonn an aip an seisiún in áit eile, glaoann sí ar `await authRefresh()`. Fanann sé go gcríochnaítear an athnuachan seo, agus seachadtar an liosta trí `onAuth`.
- Filleann `init`, `onAuth` agus gach `setXxx` feidhm ghlanta neamhspleách. Nuair a fhágann tú an leathanach, glaoigh ar `offWatch()` chun an síntiús a chealú. Nuair a athraíonn tú aip, glaoigh ar `offAccounts()`, `offEmail()` srl. chun an chumraíocht a scaoileadh.
- Nuair is gá cásanna logála isteach aonraithe, bain úsáid as an onnmhairiú ainmnithe `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. Filleann `methods(channel)` eagar glaonna ar ais an chainéil sin, filleann `providerLi()` `[feidhm údaraithe, liosta ardán]`, rindreálann `renderAvatar` avatar an chuntais, agus is é `phone_name` ainm dréachta na huimhreach teileafóin. Filleann sé `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` le haghaidh cás neamhspleách, agus roinneann onnmhairiú réamhshocraithe an mhodúil an cás ar leibhéal na haipe le `setEmail`, `setSms`, `setProvider`.

## Dialóganna agus leabuithe

Tá `authOpen(dom?)` ceangailte le [Box](https://webc.site/zh/ui/Box), agus ceanglaíonn sé ar bhun-nód an leathair de ghnáth. Ar rath an rian nó an t-athrú, filleann sé `[uid, name]`; ar dhúnadh, ar chealaigh nó mura bhfuil an túsúsadh déanta fós, filleann sé `false`. Athchóirithear an fócas tar éis dúnadh. Chun an t-íosphoip a dhúnadh go lámhdhéanta nuair a éiríonn an leathanach, is féidir `const [result, close] = authDialog(dom)` a ghlaoch, agus `await result` a úsáid chun an toradh céanna a fháil.

Nuair a úsáidtear go himnhe, úsáid an allasachán bunaithe `Auth`. Glaoigh `const unmount = Auth(dom, onDone)` chun ceangal a dhéanamh; ar rath, déan an glaoch roghnach `onDone([uid, name])`. Glaoigh `unmount()` nuair a fhágann tú an leathanach.

## Tosaíonn an t-íosphoip go huathoibríoch nuair a theastaíonn rian ón iarratas

Rith `webc add api` agus coinnigh [init(url)](https://webc.site/zh/ui/api) ag an iontráil ar an aip. De ghnáth, láimhseáil an socrú bunaidh `NeedSignin` le [Auth.hix](https://webc.site/zh/ui/Auth.hix). Roinneann iarratais chomhthreomhara aon t-íosphoip amháin; coimeádann gach iarratas a earráid bhunaidh. Tar éis an rian, cinneann an t-ábhar gnó an athiarratas a dhéanamh. Ní gá RPC a shocrú má úsáidtear bosca rianonláine onair amháin.

Nuair a cheanglaítear an RPC rian a ghintear ar an gcomhéagair cuntas, coimeáid an luach filleachta bunaidh. Ba cheart don gcomhéagair rianagair glaoch ó shéan a ligean.

```js
setEmail(loginRpc)
```

## Cuntas agus focal slándála samplacha

Ní gceanglaíonn an sampla ar sheirbhísí fíora, mar sin ná h-ocraigh focal slándála fíor isteach. Cliceáil ar "Athshocraigh an Sampla" chun an cuntas tosaigh a athchúpláil.

- Mira · `mira@example.com` · Pasfhocal `demo` · An cuntas reatha
- Kai · `kai@example.com` · Pasfhocal `demo` · Logáilte isteach, cliceáil chun malartú
- Alex · `demo@example.com` · Pasfhocal `demo` · Logáilte amach, cliceáil chun logáil isteach arís
- Ar an leathanach logála isteach le ríomhphost, cuir isteach `new@example.com` agus aon phasfhocal taispeántais, seol ansin agus roghnaigh 「Cláraigh trí ríomhphost」; tá an ríomhphost líonta cheana, roghnaigh an leasainm agus an pasfhocal de réir do thoil. Chun logáil isteach le fón póca, roghnaigh +86 agus cuir isteach `13800000000`, pasfhocal `demo`, is féidir freisin logáil isteach trí theachtaireacht SMS a roghnú. Is é `123456` an cód deimhnithe taispeántais do chlárú, do phasfhocal a athshocrú agus do logáil isteach trí SMS. Le linn an phróisis seolta, ní thaispeántar ach beochan Load; tá an cnaipe seolta díghníomhaithe le linn an phróisis agus le linn an chuntas cúisimh 60 soicind chun an cód a sheoladh arís. Tar éis an seolta rathúil, taispeánann an cnaipe 「Seolta an cód deimhnithe」 agus líon na soicindí atá fágtha, agus is féidir leanúint ag líonadh na bhfoirní.
- Tá logáil isteach le cuntais tríú páirtí ar fáil trí Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab agus Facebook. Cliceáil ar an bbeagán anuas chun níos mó modhanna logála a fheiceáil. Is é Lin Xia an t-úsáideoir taispeántais WeChat. Ní athraíonn malartú teanga ach ainm taispeántais an ardáin. Is insamhalta áitiúil iad na húdaruithe go léir.

## Sioncronú ilchlibe

Oscail dhá leathanach taispeántais sa bhrabhsálaí céanna agus oscail an liosta cuntas ar gach ceann acu. Ar an gcéad leathanach, malartaigh go Kai; sioncronófar an cuntas reatha ar an dara leathanach agus cuirfear ar bharr an liosta é. Bain triail ansin ar logáil amach nó ar chuntas a bhaint. Coinnítear an t-eolas isteach i bhfoirmlí logála isteach agus clárúcháin atá á líonadh.

Úsáidtear stóráil áitiúil den bhunchomháireacht chun an taobh istigh a insamhlú don taispeántas; ní roinneann an liosta cuntas ach IDanna uimhriúla, stádas logála isteach agus modhanna logála isteach. Úsáidtear `webc:phone:auth-demo` go hiomlán le haghaidh uimhreacha fóin; cliceáil ar 「Athshocraigh an taispeántas」 chun gach rud a ghlanadh. Coinnítear leasainm agus pasfhocal i gcuimhne an leathanaigh reatha amháin; ar leathanaigh eile, taispeántar cuntais a chruthaítear mar 「úsáideoir taispeántais」. Nuair a chuirtear an córas i bhfeidhm go hoifigiúil, úsáid `setBroadcast` chun an cainéal craoltóireachta a chumrú.

## Logáil isteach agus bainistiú cuntas

- Beidh an cuntas reatha i gcónaí sa chéad áit. Cliceáil ar shraith an chuntais nó ar an ngluaiseacht ar dheis chun dul chuig an gcuntas sin. Cliceáil ar chuntas atá logáilte amach chun logáil isteach arís.
- Ar an gclár, nuair a chuirtear an t-íocshláinte thar shraith cuntais nó a roghnaítear í leis an méarchlár, taispeántar na cnaipí oibríochta in áit an phictiúir próifíle. Ar ghléasanna teagmhála, bíonn na cnaipí oibríochta le feiceáil i gcónaí. Cliceáil ar an triantán anuas ar thaobh na láimhe deise den chuntas agus roghnaigh 「Logáil amach」 chun logáil amach as an gcuntas sin. Cliceáil ar an mbosca bruscair chun taifead taispeántais cuntais atá logáilte amach a bhaint.
- Logálann an cnaipe 「Logáil amach as gach ceann」 atá ar thaobh na láimhe deise faoin liosta amach as gach cuntas ar an bhfeiste, ach coinnítear na taifead. Tar éis logáil amach as gach ceann, ní thaispeántar ach 「Cuir cuntas leis」.
- Nuair a bhíonn go leor cuntas ann, ní théann an liosta thar 40% ar airde an fhuinneog taispeántais; is féidir scrollú trí roth, trí theagmháil nó trí shruthlín scrollúcháin a tharraingt.
- Cliceáil ar 「Cuir cuntas leis」 ar thaobh na láimhe clé chun dul chuig an bhfoirm logála isteach, agus cliceáil ar an ngluaiseacht ar ais sa chúinne uachtarach ar chlé chun filleadh ar an liosta cuntas. Nuair a bhíonn dhá bhealach ann chun clárú nó athshocrú, filíonn an ghluaiseacht ar ais ar an bhfoirm ar dtús chuig an leathanach roghnúcháin agus ansin chuig an modh logála isteach bunaidh. Nuair a athraítear ó logáil isteach trí SMS go clárú, coinnítear an t-uimhir fhóin agus glantar an cód deimhnithe nuair a fhilleann tú.
- Ardaítear na cnaipí logála isteach tríú páirtí i líne de réir na leitheadais atá ar fáil. Mura bhfuil go leor spáis ann, cliceáil ar 「Níos mó modhanna logála isteach」 chun painéal na n-icón a oscailt, úsáid na cnaipí treo chun an t-ardán a roghnú, agus brúigh Enter chun logáil isteach.
- Is féidir idir logáil isteach le ríomhphost agus logáil isteach le fón póca a athrú. Agus ag athrú, coinnítear an ríomhphost agus an uimhir fóin, agus glantar an focal faire agus an cód fíoraithe. Tar éis an focal faire a athrú go rathúil, filítear ar logáil isteach le focal faire an chainéil chomhfhreagrach.
