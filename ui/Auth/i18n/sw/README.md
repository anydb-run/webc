# Kuingia, Kujisajili na Kubadilisha Akaunti Nyingi

Endesha `webc add Auth`, ikiwa unahitaji ukurasa wa mipangilio uliojengwa ndani, endesha pamoja nayo `webc add UserConf`. Kwanza uunganishe kiolesura cha usimamizi wa akaunti, kisha uchague njia zipi za kuingia zitakazofunguliwa. Barua pepe, nenosafari ya simu, SMS na uthibitishaji wa upande wa tatu wote wanaweza kuanzishwa kila moja kwa kujitegemea.

Hali ya akaunti inaweza kufuatiliwa kwanza. Fomu na orodha ya akaunti hupakizwa tu wakati dirisha la kuingia linapofunguliwa au mtazamo uliojengwa ndani unapounganishwa; wakati wa kusubiri, `Load` huonyeshwa. Baada ya dirisha kufungwa, moduli zilizochipuka hazijenga.

## Kuanzisha Usimamizi wa Akaunti

Parameta tano za kwanza za `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` ni vitendaji vinavyotolewa na programu. Katika mfano, `initSettings` ni `init` ya [UserConf](https://webc.site/zh/ui/UserConf). Parameta ya sita ni kitendaji cha kuunganisha ukurasa wa mipangilio; ikiwa haijapolishwi, kitufe cha kuingia kwenye mipangilio hufichwa. Parameta ya saba ni anwani ya Markdown ya makubaliano ya mtumiaji. Ikiwa unahitaji tu makubaliano, weka `undefined` katika nafasi ya sita.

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

## Mipangilio ya Akaunti

Menyu ya vitendo ya akaunti inayotumika kwa sasa na ya akaunti nyingine zilizojiunga zote zinaweza kuonyesha 「Mipangilio」. Baada ya kubofya, taarifa za akaunti iliyochaguliwa hufunguliwa katika tabaka lilelile la dirisha, huku utambulisho wa sasa wa kuingia ukidumishwa. Bonyeza kona ya juu kushoto kurudi kwenye orodha, tumia kitufe cha kufunga kilicho chini kumaliza dirisha hilo. Akaunti zilizotoka hazina kitufe cha mipangilio.

`settings(dom, uid, refresh, onBack)` huunganisha ukurasa kwa kutumia UID ya mtumiaji na hurudisha kitendaji cha kutounganisha. Ukurasa wa mipangilio ulioagizwa unapoutumia `onBack()`, unarudi kwenye orodha ya akaunti. Baada ya taarifa kuhifadhiwa kwa mafanikio, tumia `refresh()` kusasisha orodha ya akaunti. Ukitumia [UserConf](https://webc.site/zh/ui/UserConf), unaweza kuongeza kwa mpangilio picha ya wasifu, jina la mtumiaji, barua pepe nyingi, nambari za simu nyingi, nenosafari na viwanja vya kipekee. Katika onyesho hili, msimbo wa uthibitishaji `123456` unatumika, huku nenosafari la awali likiwa `demo`. Mabadiliko hayo hudumishwa kwenye ukurasa huu pekee.

## Ni Nini Kinachorudishwa Baada ya Kuingia kwa Mafanikio

Baada ya kuingia kwa mafanikio kwa barua pepe na nenosafari, simu na nenosafari, msimbo wa uthibitishaji wa SMS au upande wa tatu, `[uid, name]` hukurudishwa. Kujisajili na kuingia, pamoja na kubadilisha akaunti, pia hurudisha thamani hizi mbili. `uid` ni UID ya mtumiaji ambayo ni namba kamili chanya inayotolewa na seva, huku `name` ikiwa mstari wa jina la utani. Kiolesura huonyesha jina la utani, lakini vitendo vyote vya akaunti hutumia `uid` daima.

- `loginEmail(email, password)` inaporudisha mafanikio, hurudisha `[1, 'Mira']`.
- `loginPhone(phone, password)` na `loginSms(phone, code)` zinapojiunga na akaunti ileile, zote hurudisha `[4, 'Noah']`.
- `authorize(type_id, uid)` inaporudisha mafanikio kupitia uthibitishaji wa WeChat, kwa mfano hurudisha `[1042, '林夏']`.

Haya ni data za onyesho tu. Vitendaji vyote vya kurudisha data kutoka upande wa nyuma vinaweza kurudisha matokeo moja kwa moja, au Promise inayotafsiriwa kuwa matokeo hayo. Baada ya kuingia kwa mafanikio, seva inapaswa kuwa tayari imeanzisha kikao; ombi linalofuata la `accountLi()` linapaswa kuweza kusoma `uid` na `name` zilezile, na hali ya safu hiyo iwe `CURRENT`.

## Ni Nini Kinachorudishwa na Orodha ya Akaunti

`accountLi()` hurudisha array ya safu za akaunti, kila moja ikiwa katika umbo `[uid, name, state, method, account?, avatar?]`. Ikiwa hakuna rekodi, hurudisha `[]`. Ikiwa uchunguzi umeshindwa, hitilafu hutolewa, na kiolesura hutoa uwezo wa kujaribu tena.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` na `name` ni sawa na matokeo ya kuingia. Kila mtumiaji huwa na safu moja. Ikiwa nambari ileile ya simu inabadilishwa kutoka kuingia kwa nenosafari hadi kuingia kwa SMS, `method` ya safu ya awali husasishwa.
- `state` huonyesha hali ya akaunti. `CURRENT`（2）ni akaunti inayotumika kwa sasa, `SIGNIN`（1）ni akaunti nyingine iliyojiunga, na `EXITED`（0）ni akaunti iliyotoka. Safu moja tu inaweza kuwa akaunti inayotumika kwa sasa.
- `method` ni nambari ya namba ya njia ya kuingia. Barua pepe ni `EMAIL`（1）, simu na nenosafari ni `PHONE`（5）, na SMS ni `SMS`（4）. Kwa kuingia kwa upande wa tatu, tumia moja kwa moja ID ya jukwaa iliyowekwa katika `setProvider`.
- `account` ni mstari wa barua pepe au nambari ya simu, unaotumiwa kuonyeshwa kwenye orodha na kujazwa upya wakati wa kuingia tena. Nambari za simu hudumishwa na msimbo wa eneo pamoja na sifuri ya mwanzoni. Ikiwa akaunti na jina la utani ni sawa, huonyeshwa mara moja tu.
- `avatar` ni anwani ya picha ya [wasifu](https://webc.site/zh/ui/Avatar) isiyo lazima. Ikiwa akaunti ya upande wa tatu ina picha ya wasifu, safu ya tano huachwa kuwa mstari mtupu; ikiwa haina picha, safu ya nne inaweza kumalizwa moja kwa moja. Ikiwa anwani haijatolewa au picha haiwezi kupakizwa, picha ya wasifu, herufi ya kwanza ya jina la utani au picha ya nafasi haitaonyeshwa. Picha ya wasifu huwekwa mwishoni mwa safu, na picha ya wasifu ya akaunti iliyotoka huonyeshwa kwa rangi ya kijivu.

Katika `[1042, '林夏', CURRENT, 15]`, `1042` inatambulisha mtumiaji, na `15` inatambulisha WeChat. Sehemu ya nyuma inarudisha tu utambulisho wa jukwaa; orodha na kitufe cha kuingia hutumia jina la jukwaa la `setProvider` kwa pamoja, likionyesha 「WeChat」 kwa Kichina na 「WeChat」 kwa Kiingereza. Kiolesura hakionyeshi utambulisho wa mtumiaji wala utambulisho wa jukwaa.

## Kubadilisha, Kutoka na Kuondoa

- `switchAccount(uid)` hubadilisha hadi akaunti iliyojiunga au kuingia tena kwenye akaunti ya sasa; ikiwa mafanikio, hurudisha `[uid, name]`.
- `signout(uid)` hutoka kwenye akaunti moja; ikiwa mafanikio, hurudisha `ACCEPTED`, huku safu hiyo ikidumishwa na hali yake ikibadilishwa kuwa `EXITED`.
- `signoutAll()` hutoka kwenye akaunti zote zilizo hapa kifaa; ikiwa mafanikio, hurudisha `ACCEPTED`, huku rekodi zote zikidumishwa.
- `forget(uid)` huondoa rekodi ya onyesho la akaunti iliyotoka kutoka kwenye orodha ya kifaa kutoka kwenye seva; ikiwa mafanikio, hurudisha `ACCEPTED`. Mtumiaji bado anaweza kuingia tena.

Thamani ya `ACCEPTED` ni `1`. Ikiwa vitendo hivyo vimekataliwa, `REJECTED`（0）hukurudishwa; ikiwa ombi lina hitilafu, hitilafu hutolewa. Wakati wa kufanya vitendo, uchoraji wa [Load](https://webc.site/zh/ui/Load) huonyeshwa mahali pake. Baada ya mafanikio, orodha huchunguzwa upya; ikiwa kumkosa, unaweza kujaribu tena.

Kufunga dirisha hukomesha tu kusubiri kwa kiolesura. Vitendo vya kuingia, kujisajili, kurejesha nenosafari, kubadilisha, kutoka na kuondoa vilivyotumwa tayari vinaendelea kutekelezwa. Baada ya mabadiliko ya kikao kufanikiwa, Auth husasisha orodha ya akaunti ambayo bado inafuatiliwa na kuajiri tabu nyingine. Ni kitendaji cha kurudisha cha `send` cha kutuma msimbo wa uthibitishaji pekee kinachopokea `AbortSignal`.

## Kuweka Njia za Kuingia Kazi Kadiri Inavyohitajika

Usanidi mmoja kwa kila njia. Uthibitishaji wa kuingia unaposhindikana hurudisha `REJECTED` (0), akaunti isiyosajiliwa hurudisha `NOT_REGISTERED` (-1), na ombi lenye hitilafu hutupa kosa. Constants zote zinaingizwa kutoka `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` huwezesha kuingia kwa barua pepe na nenosiri.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` husanidi kwa pamoja kuingia kwa SMS na nenosiri la simu.
- Ukitegemea nenosiri la simu pekee unaweza kuita `setSms(undefined, loginPhone)`. Ukitegemea SMS pekee unaweza kuita `setSms(loginSms, undefined, sendSms)`. Ukurasa wa kuingia hutumia [TabLine](https://webc.site/zh/ui/TabLine) kubadilisha njia. Njia zote mbili za kuingia kwa simu zikiwa zimewezeshwa, badilisha kupitia [DropChoice](https://webc.site/zh/ui/DropChoice) iliyo kando ya «Kuingia kwa simu». Kichwa hubaki bila kubadilika, na mshale huonyesha njia ya sasa. Hifadhi namba ya simu, futa nenosiri na msimbo wa uthibitishaji.
- Kusanidi tena hubadilisha njia nzima. Kuita `offEmail()`, `offSms()` au `offProvider()` huondoa kikundi kizima cha callback kwa mtiririko huo.

## Msimbo wa nchi wa simu

Kuingia kwa nenosiri la simu, kuingia kwa SMS, usajili na upanguziwa upya wa nenosiri hushiriki [InputPhone](https://webc.site/zh/ui/InputPhone). Unaweza kuandika namba ya awamu, jina la mkoa au namba ya mkoa ya herufani mbili ili kucha, au ubonyeze namba kamili ya simu kwenye nafasi ya namba ya simu. Unapobadilisha mtindo wa kuingia au lugha ya muundo, namba na namba ya awamu zilizojazwa hushikiliwa.

Auth inakaribisha `setName('auth')`, inahifadhi namba ya simu, namba ya awamu na mkoa waliyowekwa ya karibu zaidi kwenye localStorage ya `webc:phone:auth` kwenye kifaa. Inaunganishwa kati ya vipande vya asili moja, hahifadi nenosiri na kodi za uthitisho. Wakati wa kuingia upya kwa akaunti maalum, akaunti hiyo inajazwa kwanza. Ikiwa hakuna kumbukumbu, namba ya awamu ya chaguo-msingi inathibiriwa kulingana na lugha ya muundo ya sasa. Baada ya kufuta namba ya simu, namba ya awamu huhifadhiwa. Watu wengine walio kwenye kifaa kinachoshiriki pia wanaweza kuona namba zilizohifadhiwa.

Rudi-za zote za simu hupokea mchanganyiko unaoshiriki namba ya awamu na alama ya mwingiliano. Kwa mfano, unapochagua +86 na kujaza `13800000000`, wakati wa kutuma inaita `sendSms(SMS, '+8613800000000', signal)`, wakati wa uthitisho inaita `loginSms('+8613800000000', '123456')`. Orodha ya akaunti pia hutumiwa kujaza kwa muundo huo. Baada ya kubadilisha namba ya awamu, kodi ya uthitisho inafutwa; kurudi kwenye namba ya awali inaruhusu muda wa kutuma upya kuendelea.

## Usajili na Upanguziwa Upya wa Nenosiri

Barua pepe na simu hushiriki muundo ufuatao wa rudi-za. `account` ni barua pepe au namba ya simu ya njia ya sasa, `code` ni mchanganyiko wa kodi ya uthitisho unaoshikilia sifuri za awali. Ukishindwa kwa uthitisho unarudisha `REJECTED`, wakati wa hitilafu ya ombi inatoka makosa.

- `send(kind, account, signal)` inarudisha sekunde hadi kutumia kuruhusiwa upya kwa ushindi. Mfano unarudisha `60` kwa chaguo-msingi, wakati wa kuingiza halisi sekunde zinazorudishwa na seva ni chachu. `kind` ni SMS (`4`), SIGNUP (`2`) au RESET (`3`). [InputCode](https://webc.site/zh/ui/InputCode) inahesabu kwa kila matumizi, njia na akaunti, kitufe cha kutuma kinazimishwa wakati wa kutuma na kwenye muda wa kuhesabu.
- `reset(account, newPassword, code)` ikifaulu hurudisha `ACCEPTED`. Kituo hiki kinahitaji kusanidiwa kwa wakati mmoja utumaji wa msimbo wa uthibitishaji na kuingia kwa nenosiri. Ikifaulu, rudi kwenye ukurasa wa kuingia kwa nenosiri wa kituo hiki.
- `signup(account, name, password, code)` husajili na kuingia, ikifaulu hurudisha `[uid, name]`. Kituo hiki kinahitaji pia kusanidiwa utumaji wa msimbo wa uthibitishaji. Kuingia kunaporudisha `NOT_REGISTERED`, unaweza kuingia kwenye mchakato wa usajili. Ikiwa usajili pekee umewezeshwa, unaweza kuita `setEmail(loginEmail, send, undefined, signup)`.
- Unapobofya usajili au kuweka upya nenosiri, kiingilio huamuliwa kulingana na vituo vinavyopatikana kwa operesheni hii. Ikiwa vyote viwili vinatumika, chagua kwanza namba ya simu au barua pepe; ikiwa kimoja tu, jaza moja kwa moja; ikiwa hakuna kituo kinachopatikana, ficha kiingilio. Baada ya kurudi kwenye ukurasa wa kuchagua, huhifadhi barua pepe na namba ya simu kwa mtawalia. Kisanduku cha nenosiri kinatumia tena [InputPassword](https://webc.site/zh/ui/InputPassword).
- Ikiwa `agreementUrl` imetolewa, chini ya kitufe cha usajili huonyeshwa 《Mkataba wa Mtumiaji》. Unapobofya, hati hufunguliwa kupitia [BoxMd](https://webc.site/zh/ui/BoxMd); `$LANG` kwenye anwani hubadilishwa na lugha ya sasa. Baada ya kufunga mkataba, fomu ya awali na hesabu ya muda ya msimbo wa uthibitishaji hubaki. Ikiwa anwani imeachwa, safu nzima hufichwa.

## Kuingia kwa mtu wa tatu

`setProvider(authorize, provider_li)` huonyesha majukwaa kwa mpangilio wa orodha. Mrejesho wa idhini ni `authorize(type_id, uid)`.

- Unapobofya kitufe cha jukwaa, `uid` ni `0`. Unapoidhinisha upya kutoka akaunti iliyotoka, pitisha kitambulisho cha mtumiaji cha nambari cha safu hiyo, ili kutofautisha akaunti nyingi kwenye jukwaa moja.
- Idhini ikifanikiwa hurudisha `[uid, name]`. Kwa mfano, baada ya mtumiaji「Lin Xia」kuingia kupitia「WeChat」, safu kuu inaonyesha「Lin Xia」, safu ya pili inaonyesha「WeChat」.
- Mtumiaji anapoghairi idhini, rudi moja kwa moja `return` au rudisha `null`. Dirisha ibukizi linabaki kwenye ukurasa wa awali, maudhui yaliyojazwa na kidokezo cha awali, na unaweza kujaribu tena. Kurudisha `NOT_REGISTERED` kwa uwazi ndipo itaingia kwenye mchakato wa usajili kulingana na usanidi.
- ID ya aina ya jukwaa inalingana na `method` katika rekodi ya akaunti ya seva, tumia nambari kamili chanya ambazo hazirudiwi na zinaepuka `1` hadi `5`。

```js
const offProvider = setProvider(authorize, [
  ['Akaunti ya Kampuni', 'CompanyLogin', 21],
  ['Mshirika', 'PartnerLogin', 22]
])
```

Kila mstari ni `[Jina la kuonyesha, jina la darasa la CSS, ID ya aina]`。Aikoni hutumia picha ya mandharinyuma ya SVG。Jina la darasa lile lile linatumika kwa wakati mmoja kwenye kitufe cha ndani ya mstari cha [DropBar](https://webc.site/zh/ui/DropBar) na paneli ya pop-up ya [DropGrid](https://webc.site/zh/ui/DropGrid)。

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` inatoa orodha ya mfano ya mitandao tisa na kuingiza muundo unaolingana. Unaweza kuchagua, kupanga na kubadilisha vitambulisho vya aina kulingana na biashara. Wakati wa ubadilishaji kamili, unahitaji tu kuingiza `setProvider` na kutoa muundo wako mwenyewe.

## Sesi na Usawazishaji

- `onAuth(renderUser, showError?)` inatafuta akaunti wakati wa usajili wa kwanza, kisha inatoa kitambulisho cha mtumiaji wa sasa na orodha hadi `renderUser(uid, rows)`. Ikiwa hakuna akaunti ya sasa, kitambulisho ni `0`. Kushindwa kwa utafuta kunaita `showError(error)` pekee. Vipiga-mpigo vyote viwili havihitaji thamani ya kurejea.
- `setBroadcast('app:auth')` inawezesha usawazishaji wa tabu za asili moja. Kituo kinatoa taarifa ya kusanisha tu; kila ukurasa unatafuta akaunti yake mwenyewe. Baada ya programu kubadilisha sesi kwenye sehemu nyingine, ita `await authRefresh()`. Inasubiri usanshaji huo kukamilika, orodha hutolewa kupitia `onAuth`.
- `init`, `onAuth` na kila `setXxx` zinarudisha kipiga-mpigo cha kusafishwa cha kujitegemea. Mara ya kutoroka ukurasa, ita `offWatch()` ili kufuta usajili. Mara ya kubadilisha programu, ita `offAccounts()`, `offEmail()` n.k. ili kuleta muundo.
- Mara unapotaka mfumo wa kuingia wa kujitegemea, tumia upegaji wa jina `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` inarudisha mfuko wa vipiga-mpigo vya kituo hicho, `providerLi()` inarudisha `[fanksheni ya uthibitisho, orodha ya mitandao]`, `renderAvatar` inaonyesha picha ya akaunti, na `phone_name` ni jina la taswira la namba ya simu. Inarudisha mfuko wa mfumo wa kujitegemea `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]`, ambapo upegaji wa chaguo-msafiri wa moduli na `setEmail`, `setSms`, `setProvider` zinashirikiana mfumo wa kiwango cha programu.

## Pop-up na Uingizwaji

`authOpen(dom?)` imeunganishwa na [Box](https://webc.site/zh/ui/Box), kwa chaguo-msafiri inawekwa kwenye nodi ya msingi ya ukurasa. Kuingia au kubadilisha kwa kamilika inarudisha `[uid, name]`, kufunga, kughairi au bado hakijawezeshwa inarudisha `false`. Baada ya kufunga, mwingiliano hurudishwa. Ikiwa unahitaji kufunga pop-up kikokoto wakati ukurasa unatolewa, weza kuona `const [result, close] = authDialog(dom)`, na kutumia `await result` kupata matokeo sawa.

Mara ya kuingiza, tumia upegaji wa chaguo-msafiri `Auth`. Ita `const unmount = Auth(dom, onDone)` ili kuweka, na wakati wa kamilika kamilisha kipiga-mpigo cha chaguo `onDone([uid, name])`. Mara ya kutoroka ukurasa ita `unmount()`.

## Pop-up Inaifunguka Kiotomatiki Mara ya Kufanya Login

Endesh `webc add api` kisha kamilisha [init(url)](https://webc.site/zh/ui/api) kwenye kuingia cha programu. Muundo wa chaguo-msafiri unachambua `NeedSignin` kupitia [Auth.hix](https://webc.site/zh/ui/Auth.hix). Bidhiini shirikishi zinashiria pop-up moja tu, kila bidhiini inabakiza kosa lake la awali. Baada ya kuingia, biashara ndiyo inayopata maamuzi ya kurudia. Ikiwa unatumia fomu ya kuingia ya kujitegemea tu, hauna haja ya weka RPC.

Mara unapotenganisha RPC ya kuingia iliyotengenezwa na kichangano cha akaunti, bakiza thamani ya awali. Kichangano cha kuingia kinapaswa kuruhusu mgeni kuona.

```js
setEmail(loginRpc)
```

## Akaunti ya Maonyesho na Senepa

Maonyesho hayanaunganishwi na huduma halisi, weka senepa halisi. Bofya «Kusasaisha Maonyesho» kurejesha akaunti za mwanzo.

- Mira · `mira@example.com` · Senepa `demo` · Akaunti ya sasa
- Kai · `kai@example.com` · Senepa `demo` · Ameingia, bofya ili kubadili
- Alex · `demo@example.com` · Senepa `demo` · Ametoka, bofya kuingia tena
- Kwenye ukurasa wa kuingia kwa barua pepe, andika `new@example.com` na senepa yoyote ya maonyesho, kisha tuma na chagua «Usajili kupitia Barua Pepe», barua pepe tayari imejaza, jina na senepa uizi. Kwa kuingia kwa simu, chagua +86 na uandike `13800000000`, senepa `demo`, pia unaweza kubadili ku kuingia kwa SMS. Nambari ya uthibitisho ya maonyesho kwa usajili, kurejesha senepa na kuingia kwa SMS zote ni `123456`. Wakati wa kutuma, onyesha tu muundo wa Load. Bofya ya kutuma inatulia wakati wa kutuma na sekunde 60 za mwendo mkusanya kisha. Baada ya kutuma kwa kufanikiwa, kwenye bofya kuna «Nambari ya uthibitisho imetumwa» na sekunde zilizobaki, kitandaa la kuandika linaendelea kujazwa.
- Kuingia kwa akaunti za upande wa tatu kunatoa Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab na Facebook. Bofya mshale wa chini ili kuona njia nyingine za kuingia. Mtumiaji wa WeChat wa maonyesho ni «Lin Xia». Kubadili lugha hubadili jina la kuonyeshwa la mtandao tu. Uthibitisho wote ni mahali.

## Usawazishaji wa Tabu Nyingi

Fungua tabu mbili za maonyesho kwenye kivinjari kimoja, kila moja fungua orodha ya akaunti. Kwenye ukurasa wa kwanza badili hadi Kai, akaunti ya sasa kwenye ukurasa wa pili itasawazishwa juu. Jaribu nayo kutoka au kutoa akaunti. Fomu za kuingia na usajili zinazojazwa hazibadiliki.

Maonyesho yanatumia usakinishaji wa mahali wa asili moja kushikilia mandhari ya nyuma, orodha ya akaunti inashiria tu kitambulisho cha namba, hali ya kuingia na njia ya kuingia. Namba ya simu hutumia pekee `webc:phone:auth-demo`, bofya «Kusasaisha Maonyesho» ili kufuta. Jina na senepa zinahifadhiwa tu kwenye kumbukumbu ya ukurasa huu; ukurasa nyingine zitaonyesha akaunti zilizoundwa na wenyewe kama «Mtumiaji wa Maonyesho». Mara ya kuunganisha rasmi, tumia `setBroadcast` kuweka kituo cha masemesho.

## Kuingia na Usimamizi wa Akaunti

- Akaunti ya sasa daima iko nafasi ya kwanza. Bofya mstari wa akaunti au mshale wa kulia ili kuingia kwenye akaunti hiyo. Bofya akaunti iliyotoka ili kuingia tena.
- Kwa kompyuta, unapoweka juu mstari wa akaunti au kuamua kwa kibo cha kibodi, picha ya akaunti inaonyesha vibofya vya vitendo mahali pale. Kwa vifaa vya chujio, vibofya vya vitendo vinaonekana daima. Bofya mshale wa chini upande wa kulia wa akaunti, chagua «Toka» ili kutoka akaunti hiyo. Bofya la chombo cha mabawa kutoka akaunti iliyotoka.
- «Toka Zote» chini kulia ya orodha itatoka akaunti zote za kompyuta hii, yakibakiza kumbukumbu. Baada ya kutoka zote, onyesha tu «Ongeza Akaunti».
- Mara akaunti nyingi zipo, orodha inaweza kuchukua hadi 40% ya urefu wa kitando, unaweza kutumia gurudumu, chujio au kumfura mtiririko kuona.
- Bofya «Ongeza Akaunti» upande wa kushoto ili kuingia kwenye fomu ya kuingia, bofya mshale wa kurudi pamoja na juu kushoto ili kurudi kwenye orodha ya akaunti. Mara usajili au kurejesha vya njia mbili zipo, mshale wa kurudi wa fomu utaondoka kwenye ukurasa wa uchaguzi kwanza, kisha kurudi kwenye njia ya awali ya kuingia. Mara kuingia kwa SMS kubadilika ku usajili na kurudi, namba ya simu inabakizwa, nambari ya uthibitisho inafutwa.
- Vibofya vya kuingia vya upande wa tatu vimewekwa mstari mmoja kulingana na upana wa chaguo. Mara nafasi haitoshi, bofya «Njia Zaidi za Kuingia» kufungua paneli ya vitambi, tumia kibo cha mshale kuchagua mtandao, na kubofya return kuingia.
- Unaweza kubadilisha kati ya kuingia kwa barua pepe na kuingia kwa simu. Unapobadilisha, barua pepe na nambari ya simu hubaki, lakini nenosiri na msimbo wa uthibitishaji hutolewa. Baada ya kubadilisha nenosiri kwa mafanikio, unarudishwa kwenye ukurasa wa kuingia kwa nenosiri wa njia husika.
