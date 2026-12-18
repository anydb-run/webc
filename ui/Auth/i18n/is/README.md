# Innskráning, skráning og skipti milli fleiri aðila

Runnaðu `webc add Auth` og ef þú þarft innbyggða stillingarsíðu, runnaðu svo `webc add UserConf`. Tengdu fyrst aðilastjórnunarviðmótin og velðu svo hvaða innskráningsaðgerðir á að opna. Netfang, farsímalyklilorð, SMS og auðkenning þriðja aðila geta öll verið virkjuð sérstaklega.

Ástandið á aðila má hlusta á sérstaklega. Formið og listi yfir aðila hlaðast aðeins þegar innskráningarskjalið er opnað eða innfelld sýn er fest. Á meðan bíður er er sýnt `Load`. Ef skotgluggi er lokaður, verða seinkuðir hlutir ekki festir.

## Festing aðilastjórnunar

Fyrstu fimm hlutskornin í `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` eru fall sem forritið veitir. Í dæminu er `initSettings` `init` í [UserConf](https://webc.site/zh/ui/UserConf). Sexi hlutskornið er festifall fyrir stillingarsíðu, og ef það er sleppt, er stillingarágangurinn falinn. Sjöunda hlutskornið er Markdown-slóð notendaáttöndu. Ef aðeins áttönd er til þarf að gefa `undefined` í sjötta hlutskorni.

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

## Stillingar aðila

Í valmyndum fyrir núverandi aðila og aðra skráða aðila er hægt að sýna «Stilltingar». Með því að smella opnast upplýsingar um valdinn aðila í sama skotglugga, en núverandi skráningartákn er geymt. Hjórnin vinstra efri kemur aftur til listans. Lokaknappur neðst lokar skotglugganum. Aðilar sem hafa sagt upp hafa ekki stillingarágang.

`settings(dom, uid, refresh, onBack)` festir eftir notendumauknum og skilur aftur uppfestifall. Sérstillingarsíða köllar `onBack()` til að koma aftur til aðilalista. Þegar upplýsingar eru vistuð vel, kallast `refresh()` til að uppfæra aðilalista. Með [UserConf](https://webc.site/zh/ui/UserConf) er hægt að bæta við áfanga, notendanafni, fleiri netfönum, fleiri farsímanúmerum, lyklilorði og eigin reitum í röð. Í sýningunni er staðfestingartala `123456` og upprunalegt lyklilorð er `demo`. Breytingar eru geymdar aðeins á núverandi síðu.

## Hvað skilar innskráning þegar hún tekst

Þegar innskráning með netfangi, farsímalyklilorði, SMS-staðfestingu eða auðkenningu þriðja aðila tekst, skila alltaf `[uid, name]`. Skráning og innskráning og skipti um aðila skila líka þessum tveimur gildum. `uid` er jákvæð heiltala notendumaukunn sem miðbúið úthlitar, og `name` er kallstrengur. Sýnin sýnir kallið, en aðilaaðgerðir nota alltaf `uid`.

- `loginEmail(email, password)` skilar `[1, 'Mira']` ef hún tekst.
- `loginPhone(phone, password)` og `loginSms(phone, code)` skila `[4, 'Noah']` þegar þau skrá sama aðila.
- `authorize(type_id, uid)` skilar t.d. `[1042, '林夏']` þegar WeChat-auðkenning tekst.

Ofangreint er sýnisgögn. Allar afturköllur miðbúsins geta skilað niðurstöðu beint eða skilað loforði sem upplausnað er í niðurstöðuna. Þegar innskráning tekst, á miðbúið að hafa stofnað samtal, og næsta `accountLi()` skref getur lesið sömu `uid` og `name`, og ástandið á línnunni er `CURRENT`.

## Hvað skilar aðilalistinn

`accountLi()` skilar röð af reikningslögum, þar sem hver lóggreipa er í formi `[uid, name, state, method, account?, avatar?]`. Þegar engar skrár finnast skilar `[]`. Þegar skrán mistekst er kastað villuskilaboð, og viðmótið veitir endurprófun.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` og `name` samsvarar innskráningsniðurstöðunum. Hver notandi er á einni lóginu. Þegar sama símanúmer skiptir um innskráningaraðferð úr lykilorði í SMS er `method` í upprunalegu lóginu uppfært.
- `state` táknar stöðu reiknings. `CURRENT` (2) er núverandi reikningur, `SIGNIN` (1) er annar skráður reikningur, `EXITED` (0) er afmeldur reikningur. Í mesta lagi er ein lóginunum núverandi reikningur.
- `method` er töluleg táknað innskráningaraðferðar. Netfang er `EMAIL` (1), símalykilorð er `PHONE` (5), SMS er `SMS` (4). Þriðja aðila innskráning fyllir beint inn vettvangs-ID í `setProvider`.
- `account` er netfang eða símanúmerstrengur, notuður fyrir birtingu á lista og að fylla í við endurskráningu. Símanúmer viðhalda landsnúmeri og forletri. Þegar reikningur og gjafnafn eru eins er það aðeins sýnt einu sinni.
- `avatar` er valfrjálgt [myndarsnið](https://webc.site/zh/ui/Avatar) myndarsvið. Þegar þriðji aðilinn hefur myndarsnið er fimmti dálkurinn tómur strengur; án myndarsniðs má ljúka við fjórða dálkinn. Þegar heildin er ekki send eða hleðsla mistekst er hvorki myndarsnið, fyrsti stafur gjafnafns né staðarmerki sýnt. Myndarsnið er við enda lóginos, og myndarsnið afmelds reiknings er birt í gráum lit.

T.d. í `[1042, '林夏', CURRENT, 15]` táknar `1042` notanda og `15` WeChat. Bakendi skilar einungis vottunarauðkenni, listi og innritunarhnappur deila heiti vottunar úr `setProvider`, á kínversku birtist 「WeChat」 og á ensku 「WeChat」. Málmiðlunin birtir ekki notendaauðkenni né vottunarauðkenni.

## Skipta, afmelða og fjarlægja

- `switchAccount(uid)` skiptir yfir í skráðan reikning eða fer inn í núverandi reikning, og skilar `[uid, name]` þegar ákasta.
- `signout(uid)` afmelur einn reikning, skilar `ACCEPTED` þegar ákasta, og skilar lóginu með stöðu breytt í `EXITED`.
- `signoutAll()` afmelur alla reikninga á vélinni, skilar `ACCEPTED` þegar ákasta, og skilar öllum skrárum.
- `forget(uid)` fjarlægir skráningu afmelds reiknings úr lista á serveri, skilar `ACCEPTED` þegar ákasta. Notandi getur samt endurskráð sig.

`ACCEPTED` gildið er `1`. Þegar ofvirkni verða hafnaðar kemur `REJECTED` (0) aftur, og villuskilaboð kemur ef beiðan mistekst. Í vinnslunni sýnir hnappurinn [Load](https://webc.site/zh/ui/Load) hreyfingu á staðnum. Eftir ákasta er listi uppfærður, og mistök leyfa endurprófun.

Að loka glugganum lokar aðeins bíðstöðu viðmóts. Innskráning, skráning, lykilorðsásetning, skipting, afmelding og fjarlægging sem voru sendar halda áfram. Eftir að samtalsbreyting hefur tekist, uppfærir Auth endurskráðan reikningslista og tilkynnar öðrum spjaldflögum. Aðeins `send` endurgagn fyrir SMS-kóða tekur við `AbortSignal`.

## Virkja innskráningaraðferðir eftir þörfum

Hver miðill er stilltur einu sinni. Þegar innskráningargreining tekst ekki er `REJECTED` (0) skilað; ef reikningur er óskráður er `NOT_REGISTERED` (-1) skilað; ef villukomur eiga sér við í beiðni er villa kastað. Allir fastarnir eru innfluttir úr `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` virkjar innskráningu með tölvupósti og lykilorði.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` stillir innskráningu með SMS og símanúmeri með lykilorði í einu.
- Ef aðeins símanúmer með lykilorði er notað má kalla `setSms(undefined, loginPhone)`. Ef aðeins SMS er notað má kalla `setSms(loginSms, undefined, sendSms)`. Innskráningarsíðan notar [TabLine](https://webc.site/zh/ui/TabLine) til að skipta um miðil. Ef báðar símanúmera-aðferðirnar eru virkjarar er skipt með [DropChoice](https://webc.site/zh/ui/DropChoice) við „Innskráning með símanúmeri“. Titillinn breytist ekki, ör sýnir núverandi aðferð. Símanúmerið er haldið en lykilorð og staðfestingarkóði eru hreinsaðir.
- Endurstilling skiptir út allari miðlinum. Með því að kalla `offEmail()`, `offSms()` eða `offProvider()` má afturkalla hvar og sig sínum afturköllum.

## Landskóði símanúmers

Innskráning með símanúmeri og lykilorði, innskráning með SMS, skráning og endurstilling lykilorðs nota öll [InputPhone](https://webc.site/zh/ui/InputPhone). Hægt er að slá inn landskóða, land nafn eða tveggja stafa landskóða til að sía, eða líma heilt símanúmer í reitinn. Þegar skipt er um innskráningaraðferð eða tungumál viðmótsins eru fylltu símanúmer og landskóði haldnir óbreyttir.

Auth kallar `setName('auth')` og vistar síðast innskráða símanúmer, landskóða og land í `webc:phone:auth` í staðbundnu localStorage. Gildin eru samstillt milli flipa á sama upprunastað; lykilorð og staðfestingarkóði eru ekki vistað. Þegar innskráning er endurköluð fyrir tiltekinn reikning er fyllt aftur með gögnum þess reiknings fyrst. Ef engin gögn eru til staðar er sjálfgefinn landskóði ályktaður út frá núverandi tungumáli viðmótsins. Eftir að símanúmerið er hreinsað er landskóðinn haldið. Aðrir sem deila sama tækinu geta séð vistað símanúmer.

Öll afturköll tengd símanúmeri taka á móti streng með plúsmerki og landskóða. Ef val er tekið +86 og `13800000000` fyllt er `sendSms(SMS, '+8613800000000', signal)` kallað við sendingu og `loginSms('+8613800000000', '123456')` kallað við staðfestingu. Reikningalistin notar sömu stílu. Þegar landskóða er skipt er staðfestingarkóðinn hreinsaður; þegar farið er aftur á upprunalega símanúmer heldur niðurteltingin á endursendingu áfram.

## Skráning og endurstilling lykilorðs

Tölvupóstur og símanúmer deila eftirfarandi formi afturkalla. `account` er tölvupóstur eða símanúmer í núverandi miðli og `code` er staðfestingarkóður sem varðveitir upphaflega núlltölur. Ef staðfesting tekst ekki er `REJECTED` skilað; ef villukomur eiga sér við í beiðni er villa kastað.

- `send(kind, account, signal)` skilar, ef sending tekst, fjölda sekúndna þar til næsta leyfileg sending. Sýnidæmið skilar sjálfgefið `60`; við formlega innleiðingu er fjöldi sekúndna sem þjónninn skilar skylandi. `kind` er `SMS` (4) fyrir SMS-innskráningu, `SIGNUP` (2) fyrir skráningu eða `RESET` (3) fyrir endurstillingu lykilorðs. [InputCode](https://webc.site/zh/ui/InputCode) heldur niðurteltingu aðskildri eftir notkun, miðli og reikningi. Sendihnappurinn er óvirkur meðan á sendingu stendur og meðan niðurteltingin er í gangi.
- `reset(account, newPassword, code)` skilar `ACCEPTED` ef árangur er. Miðillinn þarf að vera stilltur bæði fyrir sendingu staðfestingarkóða og innskráningu með lykilorði. Eftir árangur er farið aftur á lykilorðs-innskráningarsíðuna fyrir þennan miðil.
- `signup(account, name, password, code)` skráir notanda og skráir hann inn; ef árangur er skilar `[uid, name]`. Miðillinn þarf að vera stilltur fyrir sendingu staðfestingarkóða. Ef innskráning skilar `NOT_REGISTERED` má fara í skráningarferli. Ef aðeins skráning er virkjuð má kalla `setEmail(loginEmail, send, undefined, signup)`.
- Þegar smellt er á skráningu eða endurstillingu lykilorðs er aðgangur ákveðinn út frá þeim miðlum sem eru tiltækir fyrir þessa aðgerð. Ef bæðir eru studdir er fyrst valið símanúmer eða tölvupóstur; ef aðeins einn er tiltækur er fyllt beint inn; ef engir miðlar eru tiltækir er aðgangurinn faldur. Eftir afturferð á valsíðuna eru tölvupóstur og símanúmer haldin að hverju sinni. Lykilorðsreiturinn notar aftur [InputPassword](https://webc.site/zh/ui/InputPassword).
- Ef `agreementUrl` er veitt er „Notendasamningur“ sýndur undir skráningarhnappnum. Þegar smellt er á hann er skjalið opnað með [BoxMd](https://webc.site/zh/ui/BoxMd) og `$LANG` í slóðinni er skipt út fyrir núverandi tungumál. Eftir að samningurinn er lokað eru upprunalega eyðublaðið og niðurtelting staðfestingarkóða haldin óbreytt. Ef slóðin er sleppt er allri línan faldur.

## Innskráning með þriðja aðila

`setProvider(authorize, provider_li)` sýnir vettvanga í röð listans. Aukagreiningarafturkallið er `authorize(type_id, uid)`.

- Þegar smellt er á vettvangshnapp er `uid` `0`. Þegar endurgreining er gerð frá skráðri út reikningi er tölulegt notendaaðfangar þessrar línu sent inn, svo hægt sé að greina á milli fleiri reikninga á sama vettvangi.
- Velgengin heimildarveiting skilar `[uid, name]`. Ef notandinn „Lin Xia“ skráir sig til dæmis inn með WeChat, birtist „Lin Xia“ á aðallínunni og „WeChat“ á undirlínunni.
- Ef notandi afþakkar greiningu er beint `return` eða `null` skilað. Glugginn varðveitir upprunalegu síðuna, fylltu efnið og upphaflegar tilvitnanir; hægt er að reyna aftur. Aðeins ef `NOT_REGISTERED` er skilað skýrt er skráningarferlið hafið samkvæmt stillingum.
- Slagorð vettvangsins samsvarar `method` í reikningagögnum þjónsins; notaðu jákvæðar heiltölur sem eru óendurteknar og liggja utan `1` til `5`.

```js
const offProvider = setProvider(authorize, [
  ['Fyrirtækjareikningur', 'CompanyLogin', 21],
  ['Samstarfsaðili', 'PartnerLogin', 22]
])
```

Hver lína er `[sýndanafn, CSS-flokkur, slagorð]`. Táknið notar SVG-bakgrunnsmynd. Sami flokkurinn er notaður bæði fyrir hnappana á [DropBar](https://webc.site/zh/ui/DropBar) og fyrir birtupanel [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` inniheldur dæmislista fyrir níu vettvanga og flytur inn tilheyrandi stíla. Hægt er að velja, raða og breyta tegundaauðkennum eftir þörfum viðskiptanna. Fyrir fulla sérsníðingu þarf aðeins að flytja inn `setProvider` og útvega eigin stíla.

## Setur og samstilling

- `onAuth(renderUser, showError?)` sækir upplýsingar um reikning við fyrstu áskrift og sendir síðan auðkenni núverandi notanda og listann til `renderUser(uid, rows)`. Ef enginn reikningur er virkur er auðkennið `0`. Ef fyrirspurnin mistekst er eingöngu kallað á `showError(error)`. Hvorugt bakfallanna þarf að skila gildi.
- `setBroadcast('app:auth')` virkjar samstillingu milli flipa með sama uppruna. Rásin sendir aðeins tilkynningar um endurnýjun og hver síða sækir sjálf upplýsingar um reikninga. Eftir að forritið hefur breytt setunni annars staðar skal kalla á `await authRefresh()`. Það bíður þar til endurnýjuninni er lokið og listinn er sendur með `onAuth`.
- `init`, `onAuth` og hvert `setXxx` skila sjálfstæðu hreinsunarfalli. Kallaðu á `offWatch()` til að segja upp áskrift þegar þú yfirgefur síðuna. Þegar skipt er um forrit skal kalla á `offAccounts()`, `offEmail()` o.s.frv. til að hreinsa stillingarnar.
- Notaðu nefnda útflutninginn `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')` þegar þörf er á einangruðu innskráningartilviki. `methods(channel)` skilar fylki bakfalla fyrir viðkomandi rás, `providerLi()` skilar `[heimildarfall, vettvangslisti]`, `renderAvatar` teiknar upp notandamynd reikningsins og `phone_name` er heiti drauga fyrir símanúmerið. Fallið skilar `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` fyrir sjálfstætt tilvik. Sjálfgefinn útflutningur einingarinnar deilir tilviki á forritsstigi með `setEmail`, `setSms` og `setProvider`.

## Sprettigluggar og innfelling

`authOpen(dom?)` er nú bundið við [Box](https://webc.site/zh/ui/Box) og er sjálfgefið fest við rót hnút síðunnar. Við heppilega innskráningu eða skiptingu skilar það `[uid, name]`; við lokun, afbókun eða áður en upphafsstilling er lokið skilar það `false`. Að lokinni lokun er fókusnum endurheimt. Þegar síðan er eytt þarf að loka sprettiglugganum handvirkt. Það má kalla `const [result, close] = authDialog(dom)` og nota `await result` til að fá sömu niðurstöðu.

Við innfellingu er sjálfgefin útflutningur `Auth` notuð. Kallið `const unmount = Auth(dom, onDone)` til að festa hana; þegar það tekst er valfrjálsa afturkallsfallið `onDone([uid, name])` keyrt. Þegar farið er af síðunni skal kalla `unmount()`.

## Þegar beiðni krefst innskráningar birtist sprettiglugginn sjálfkrafa

Keyrið `webc add api` og keyrið [init(url)](https://webc.site/zh/ui/api) í inngangi forritsins. Sjálfgefin stilling vinnur úr `NeedSignin` með [Auth.hix](https://webc.site/zh/ui/Auth.hix). Samhliða beiðnir deila sama sprettiglugga og allar beiðnir varðveita upphaflegu villurnar. Eftir innskráningu ákveður viðskiptakóðinn hvort endurraun eigi að fara fram. Ef aðeins er notaður sjálfstæður innskráningargluggi þarf RPC ekki að vera stillt.

Þegar mynduðu innskráningar-RPC er bundið við reikningsviðmótið skal varðveita upphaflega svargildið. Innskráningarviðmótið ætti að leyfa gestum að kalla það.

```js
setEmail(loginRpc)
```

## Sýndarreikningar og lykilorð

Sýningin tengist ekki raunverulegri þjónustu; sláðu ekki inn raunverulegt lykilorð. Smelltu á „Endurstilla sýningu“ til að endurheimta upphaflega reikninginn.

- Mira · `mira@example.com` · Lykilorð `demo` · Núverandi reikningur
- Kai · `kai@example.com` · Lykilorð `demo` · Innskráður, smelltu til að skipta
- Alex · `demo@example.com` · Lykilorð `demo` · Útskráður, smelltu til að skrá þig aftur inn
- Sláðu inn `new@example.com` og hvaða kynningarlykilorð sem er á innskráningarsíðunni fyrir tölvupóst. Eftir að eyðublaðið hefur verið sent skaltu velja „Nýskrá með tölvupósti“; tölvupóstfangið hefur þá verið fyllt út og þú getur valið eigið gælunafn og lykilorð. Við innskráningu með síma skaltu velja +86, slá inn `13800000000` og nota lykilorðið `demo`; einnig er hægt að skipta yfir í innskráningu með SMS. Kynningarstaðfestingarkóðinn fyrir nýskráningu, endurstillingu lykilorðs og innskráningu með SMS er alltaf `123456`. Meðan sending stendur birtist aðeins Load-hreyfimyndin og sendihnappurinn er óvirkur meðan sending stendur og meðan 60 sekúndna niðurtalningin fyrir endursendingu stendur yfir. Þegar sending hefur tekist birtast „Staðfestingarkóði sendur“ og fjöldi sekúndna sem eftir eru í hnappinum, en hægt er að halda áfram að fylla út innsláttarreitinn.
- Innskráning með reikningum frá þriðja aðila er í boði hjá Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab og Facebook. Smelltu á fellipilina til að prófa fleiri innskráningaraðferðir. Kynningarnotandinn á WeChat er „Lín Xia“. Að skipta um tungumál breytir aðeins heitum vettvanganna eins og þau birtast. Öll veiting heimilda er hermd eftir á staðnum.

## Samstilling milli flipa

Opnaðu tvær kynningarsíður í sama vafra og opnaðu reikningalistann á báðum. Skiptu yfir í Kai á fyrri síðunni og núverandi reikningur á seinni síðunni færist samstilltur efst á listann. Prófaðu líka að skrá þig út eða fjarlægja reikning. Innsláttur í innskráningar- og nýskráningareyðublöðum sem verið er að fylla út er varðveittur.

Til að sýna virknina er bakendi líkt eftir með staðværu geymslu á sama uppruna; notandalistinn deilir aðeins tölulegu auðkenni, innskráningarstöðu og innskráningaraðferð. Símanúmer notar sérstaklega `webc:phone:auth-demo`, og smellt á „Endurstilla sýnidæmi“ hreinsar það. Gælunafn og lykilorð eru geymd eingöngu í minni núverandi síðu; aðrar síður sýna sjálfstofnaða reikninga sem „Sýnisnotanda“. Þegar tengt er í raunverulegu umhverfi er `setBroadcast` notað til að stilla útvarpsrás.

## Innskráning og reikningastjórnun

- Núverandi reikningur er alltaf í fyrsta sæti. Smelltu á reikningslínuna eða hægri örina til að fara inn á þann reikning. Smelltu á út skráðan reikning til að skrá þig inn aftur.
- Á tölvuskjá birtast aðgerðahnappar þar sem prófílmyndin er þegar bendillinn er yfir reikningslínunni eða hún fær fókus með lyklaborði. Á snertiskjám eru aðgerðahnappar alltaf sýnilegir. Smelltu á fellitáknið hægra megin við reikninginn og veldu „Útskrá“ til að skrá þig út af þeim reikningi. Smelltu á ruslatunnuna til að fjarlægja sýningarskrá yfir út skráðan reikning.
- „Útskrá allt“ neðst til hægri á listanum skráir út alla reikninga á þessu tæki en varðveitir skráninguna. Eftir að skráð er út allt birtist aðeins „Bæta við reikningi“.
- Þegar reikningar eru margir tekur listinn að hámarki 40% af hæð sjónsvæðisins; hægt er að skoða hann með skrunhjóli, snertingu eða með því að draga skrunstikuna.
- Smelltu á „Bæta við reikningi“ vinstra megin til að opna innskráningarformið; smelltu á bakörvann í efra vinstra horni til að fara aftur í reikningslistann. Þegar nýskráning eða endurstilling hefur tvær leiðir fer bakörvinn í forminu fyrst aftur á valstránna og síðan aftur í upprunalegu innskráningarleiðina. Þegar skipt er úr SMS-innskráningu yfir í nýskráningu varðveitist símanúmerið en staðfestingarkóðinn er hreinsaður.
- Hnappar fyrir innskráningu þriðja aðila raðast í eina línu eftir tiltækri breidd. Þegar pláss er ekki nóg skal smella á „Fleiri innskráningarleiðir“ til að opna ikónapanel, velja vettvang með örvatökkunum og ýta á Enter til að skrá inn.
- Það er hægt að skipta milli innskráningar með tölvupósti og innskráningar með símanúmeri. Við skiptingu er tölvupósti og símanúmeri haldið en lykilorð og staðfestingarkóða eru eytt. Eftir að lykilorð hefur verið endurstillt með góðum árangri er farið aftur á lykilorðsinnskráningu viðkomandi innskráningarrásar.
