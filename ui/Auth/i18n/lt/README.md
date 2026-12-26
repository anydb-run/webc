# Prisijungimas, registracija ir kelių paskyrų perjungimas

Vykdykite `webc add Auth`, o jei reikalingas įmontuotas nustatymų puslapis – papildomai vykdykite `webc add UserConf`. Pirmiausia prijunkite paskyrų valdymo sąsają, tada pasirinkite, kuriuos prisijungimo būdus atidaryti. El. pašto slaptažodžio, telefono slaptažodžio, SMS ir trečiosios šalies autorizavimo režimai gali būti įjungiami nepriklausomai.

Paskyros būseną galima nepriklausomai prenumeruoti. Forma ir paskyrų sąrašas kraunami tik atidarant prisijungimo langą arba prijungiant įterptą vaizdą; laukiant rodoma `Load`. Uždarius iššokantįjį langą vėluojantys moduliai neprijungiami.

## Paskyrų valdymo inicializavimas

Pirmieji penki `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` parametrai yra aplikacijos pateikiamos funkcijos. Pavyzdyje `initSettings` yra [UserConf](https://webc.site/zh/ui/UserConf) `init`. Šeštasis parametras – nustatymų puslapio prijungimo funkcija; jo nepateikus, nustatymų įėjimas slepiamas. Septintasis parametras – vartotojo susitarimo Markdown adresas. Jei reikalingas tik susitarimas, šeštoje vietoje perduokite `undefined`.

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

## Paskyros nustatymai

Dabartinės paskyros ir kitų prisijungusių paskyrų veiksmų meniuje galima rodyti „Nustatymai". Paspaudus, pasirinktos paskyros profilio informacija atidaroma tame pačiame iššokamuojame lange, išsaugant dabartinę prisijungimo tapatybę. Viršutiniame kairiajame kampe grįžtama į sąrašą, o apatinis uždarymo mygtukas užbaigia langą. Išėjusios paskyros nustatymų įėjimo neturi.

`settings(dom, uid, refresh, onBack)` prisienija pagal vartotojo ID ir grąžina atjungimo funkciją. Pritaikyto nustatymų puslapio atveju iškvietus `onBack()` grįžtama į paskyrų sąrašą. Sėkmingai išsaugius profilį, iškvietus `refresh()` atnaujinamas paskyrų sąrašas. Naudojant [UserConf](https://webc.site/zh/ui/UserConf) galima sekos tvarka pridėti: nuotrauką, vartotojo vardą, kelis el. pašto adresus, kelis telefono numerius, slaptažodį ir pritaikytus laukus. Demonstracijoje naudojamas patvirtinimo kodas `123456`, ankstesnis slaptažodis – `demo`. Pakeitimai išlieka tik dabartiniame puslapyje.

## Ką grąžina sėkmingas prisijungimas

Sėkmingai prisijungus el. pašto slaptažodžiu, telefono slaptažodžiu, SMS patvirtinimo kodu ar trečiosios šalies autorizavimu, visais atvejais grąžinama `[uid, name]`. Registracijai ir prisijungimui, paskyrų perjungimui taip pat grąžinamos šios dvi reikšmės. `uid` – serverio priskirtas teigiamas sveikasis vartotojo ID, `name` – slapyvardžio eilutė. Interfaše rodomas slapyvardis, paskyrų veiksmams visada naudojamas `uid`.

- Sėkmingai įvykdžius `loginEmail(email, password)` grąžinama `[1, 'Mira']`.
- Prisijungiant tą pačią paskyrą per `loginPhone(phone, password)` ir `loginSms(phone, code)` grąžinama `[4, 'Noah']`.
- Sėkmingai įvykdžius autorizavimą per WeChat, pavyzdžiui, `authorize(type_id, uid)` grąžina `[1042, '林夏']`.

Auksčiau paminėta – demonstraciniai duomenys. Visi galinės dalies atšaukimai gali tiesiogiai grąžinti rezultatą arba grąžinti to rezultato atitinkamą Promise. Sėkmingai prisijungus serveris jau turėtų sukurti sesiją; sekančiam `accountLi()` užklausai bus galima perskaityti tą patį `uid` ir `name`, o to eilutės būsena – `CURRENT`.

## Ką grąžina paskyrų sąrašas

`accountLi()` grąžina paskyrų eilučių masyvą, kuriame kiekvienos eilutės formatas – `[uid, name, state, method, account?, avatar?]`. Jei įrašų nėra, grąžinamas `[]`. Užklausos nepavykus išmetama klaida, sąsaja siūlo pakartoti.

```js
const rows = [
  [1042, 'Lin Sia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` ir `name` atitinka prisijungimo rezultatus. Kiekvienas naudotojas pateikiamas viena eilute. Kai tas pats telefono numeris perjungiamas iš slaptažodžio į SMS prisijungimą, toje pačioje eilutėje atnaujinama `method` reikšmė.
- `state` nurodo paskyros būseną. `CURRENT` (2) – dabartinė paskyra, `SIGNIN` (1) – kitos prisijungtos paskyros, `EXITED` (0) – išjungta paskyra. Dabartinė paskyra gali užimti ne daugiau kaip vieną eilutę.
- `method` – prisijungimo metodo skaitmeninis kodas. El. paštas – `EMAIL` (1), telefono numeris su slaptažodžiu – `PHONE` (5), SMS – `SMS` (4). Trečiųjų šalių prisijungimui tiesiai įrašomas `setProvider` nurodytas platformos ID.
- `account` – el. pašto adreso arba telefono numerio eilutė, naudojama rodymui sąraše ir duomenims užpildyti per prisijungiant. Telefono numeris išlaiko šalinį kodą ir pradžioje esančius nulius. Kai paskyros vardas sutampa su slapyvardžiu, jis rodomas tik vieną kartą.
- `avatar` – neprivalomas [avataro](https://webc.site/zh/ui/Avatar) nuotraukos adresas. Trečiųjų šalių paskyrų turinčių avatarą atveju penktame stulpelyje – tuščia eilutė; neturint avataro eilutė gali baigtis ketvirtame stulpelyje. Nepateikus adreso arba nepavykus įkelti, avataras, slapyvardžio pradinė raidė ar užpildymo paveikslėlis nerodomi. Avataras rodomas eilutės gale, o išjungtų paskyrų avatarai vaizduojami pilkai.

Pavyzdžiui `[1042, '林夏', CURRENT, 15]` įraše, `1042` nurodo vartotoją, o `15` – WeChat. Galinė dalis grąžina tik platformos ID; sąrašas ir prisijungimo mygtukas naudoja tą patį `setProvider` platformos pavadinimą: kinų kalba rodomas „WeChat", anglų – „WeChat". Sąsajoje vartotojo ID ir platformos ID nerodomi.

## Perjungimas, išsijungimas ir pašalinimas

- `switchAccount(uid)` perjungia prie prisijungtos paskyros arba įeina į dabartinę paskyrą, sėkmingai atlikus grąžinamas `[uid, name]`.
- `signout(uid)` išjungia vieną paskyrą, sėkmingai atlikus grąžinamas `ACCEPTED`, šis įrašas išsaugomas ir jo būsena pakeičiama į `EXITED`.
- `signoutAll()` išjungia visas šio įrenginio paskyras, sėkmingai atlikus grąžinamas `ACCEPTED`, o visi įrašai išsaugomi.
- `forget(uid)` iš serverio pašalina šio įrenginio sąraše rodomą jau išjungtos paskyros įrašą, sėkmingai atlikus grąžinamas `ACCEPTED`. Vartotojas vis tiek gali prisijungti iš naujo.

`ACCEPTED` reikšmė yra `1`. Atsisakius atlikti aukščiau nurodytus veiksmus grąžinamas `REJECTED` (0), o kilus užklausos klaidai išmetama išimtis. Atliekant veiksmus toje pačioje vietoje rodoma [Load](https://webc.site/zh/ui/Load) animacija. Sėkmingai atlikus sąrašas užklausomas iš naujo, o nepavykus leidžiama bandyti dar kartą.

Atidaromojo lango uždarymas tik nutraukia sąsajos laukimą. Jau pateikti prisijungimo, registracijos, slaptažodžio atkūrimo, perjungimo, išsijungimo ir pašalinimo veiksmai bus tęsiami. Sėkmingai pasikeitus sesijai, Auth atnaujins vis dar prenumeruojamų paskyrų sąrašą ir praneš kitiems skirtukams. Tik `send` atgalinį ryšį, siunčiantį patvirtinimo kodą, priima `AbortSignal`.

## Prisijungimo būdų įjungimas pagal poreikį

Kiekvienas kanalas konfigūruojamas kartą. Nepavykus prisijungimo patikrinimui grąžinamas `REJECTED` (0), kai paskyra neregistruota – `NOT_REGISTERED` (-1), kilus klaidai prašyme – išmetama klaida. Visos konstantos importuojamos iš `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` įgalina prisijungimą el. pašto slaptažodžiu.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` vieningai konfigūruoja SMS ir mobiliojo slaptažodžio prisijungimą.
- Naudojant tik mobiliojo slaptažodžio prisijungimą, pakanka iškviekti `setSms(undefined, loginPhone)`. Naudojant tik SMS, pakanka iškviekti `setSms(loginSms, undefined, sendSms)`. Prisijungimo puslapis naudoja [TabLine](https://webc.site/zh/ui/TabLine) kanalo perjungimui. Įgalijus abu mobiliojo prisijungimo būdus, perjungimas vykdomas per [DropChoice](https://webc.site/zh/ui/DropChoice) šalia „Mobilusis prisijungimas". Antraštė lieka nepakitusi, rodyklė žymi esamą būdą. Mobilusis numeris išlaikomas, slaptažodis ir patikrinimo kodas išvalomi.
- Pakartotinai konfigūruojant pakeičiamas visas kanalas. Iškvietus `offEmail()`, `offSms()` arba `offProvider()`, atitinkamai atregistruojama visa atgalinių funkcijų grupė.

## Mobiliojo numerio preksas

Mobiliojo slaptažodžio prisijungimas, SMS prisijungimas, registracija ir slaptažodžio atstatymas dalijasi [InputPhone](https://webc.site/zh/ui/InputPhone). Galima įvesti preksą, regiono pavadinimą ar dviejų raidžių regiono kodą filtravimui, taip pat į mobiliojo numerio lauką įklioti pilną numerį. Keičiant prisijungimo būdą ar sąsajos kalbą, įvestas numeris ir preksas išlaikomi.

Auth iškviečia `setName('auth')`, neseniai įvestą mobiliojo numerį, preksą ir regioną saugo vietiniame localStorage rakte `webc:phone:auth`. Sinchronizuojama tarp to paties kilmės skirtukų, slaptažodžiai ir patikrinimo kodai nesaugomi. Prie vėl prisijungiant prie nurodytos paskyros pirmenybė teikiama išsaugotam numerii. Neturint įrašo, numatytasis preksas įvertinamas pagal esamą sąsajos kalbą. Išvalius mobiliojo numerio lauką, preksas išlaikomas. Kitas tas pačias prietaisas naudojantis naudotojas mato išsaugotą numerį.

Visos mobiliųjų atgalinės funkcijos priima eilutę su pliuso ženklu ir preksu. Pvz., pasirinkus +86 ir įvedus `13800000000`, siunčiant iškviečiama `sendSms(SMS, '+8613800000000', signal)`, patikrinant – `loginSms('+8613800000000', '123456')`. Paskyrų sąrašas taip pat papildomas šiuo formatu. Pakeitus preksą, patikrinimo kodas išvalomas; grįžus į pradinį numerį, tęsiamas ankstesnis persiuntimo atskaitos laikas.

## Registracija ir slaptažodžio atstatymas

El. pašto ir mobiliųjų kanalai dalijasi toliau pateikta atgalinių funkcijų forma. `account` – dabartinio kanalo el. pašto adresas ar mobilusis numeris, `code` – patikrinimo kodo eilutė, kurioje išlaikomos lydiančios nulys. Nepavykus patikrinimo grąžinamas `REJECTED`, kilus klaidai prašyme – išmetama klaida.

- `send(kind, account, signal)` sėkmingai grąžina sekundžių skaičių iki kito leidžiamo siuntimo. Demonstracijoje numatyta grąžinti `60`, prie oficialaus prisijungimo galioja serverio grąžintas sekundžių skaičius. `kind` – SMS prisijungimas `SMS` (4), registracija `SIGNUP` (2) arba slaptažodžio atstatymas `RESET` (3). [InputCode](https://webc.site/zh/ui/InputCode) atskirai skaičiuoja laiką pagal paskirtį, kanalą ir paskyrą; siuntimo metu ir atskaitos laikotarpiu mygtukas „Siųsti" neįgalinamas.
- `reset(account, newPassword, code)` sėkmingai grąžina `ACCEPTED`. Šiam kanalui reikia vienu metu sukonfigūruoti patvirtinimo kodo siuntimą ir prisijungimą slaptažodžiu. Sėkmės atveju grįžtama į šio kanalo prisijungimo slaptažodžiu puslapį.
- `signup(account, name, password, code)` registruoja ir prisijungia, sėkmės atveju grąžina `[uid, name]`. Šiam kanalui taip pat reikia sukonfigūruoti patvirtinimo kodo siuntimą. Kai prisijungimas grąžina `NOT_REGISTERED`, galima pradėti registracijos procesą. Kai įjungta tik registracija, galima iškviesti `setEmail(loginEmail, send, undefined, signup)`.
- Spustelėjus registraciją arba slaptažodžio atkūrimą, įėjimas nustatomas pagal šiai operacijai galimus kanalus. Kai palaikomi abu, pirmiausia pasirenkamas telefono numeris arba el. paštas; kai galimas tik vienas, užpildoma tiesiogiai; kai nėra galimų kanalų, įėjimas paslepiamas. Grįžus į pasirinkimo puslapį, atitinkamai išsaugomas el. paštas ir telefono numeris. Slaptažodžio laukelyje naudojamas [InputPassword](https://webc.site/zh/ui/InputPassword).
- Kai nurodytas `agreementUrl`, po registracijos mygtuku rodoma „Naudotojo sutartis“. Spustelėjus ji atidaroma per [BoxMd](https://webc.site/zh/ui/BoxMd), o adrese esantis `$LANG` pakeičiamas dabartine kalba. Uždarius sutartį, išsaugoma pradinė forma ir patvirtinimo kodo atgalinis skaičiavimas. Kai adresas praleistas, visa eilutė paslepiama.

## Prisijungimas per trečiąsias šalis

`setProvider(authorize, provider_li)` rodo platformas sąrašo tvarka. Autorizacijos atgalinis iškvietimas yra `authorize(type_id, uid)`.

- Paspaudus platformos mygtuką, `uid` yra `0`. Iš naujo autorizuojant iš atsijungusios paskyros, perduodamas tos eilutės skaitinis vartotojo ID, kad būtų galima atskirti kelias paskyras toje pačioje platformoje.
- Sėkmingai autorizavus grąžinama `[uid, name]`. Pavyzdžiui, vartotojui „Lin Šia“ prisijungus per „WeChat“, pagrindinėje eilutėje rodoma „Lin Šia“, o antrinėje – „WeChat“.
- Vartotojui atšaukus autorizaciją, tiesiog `return` arba grąžinamas `null`. Iškylantysis langas išlaiko tą patį puslapį, jau įvestą turinį ir pradinį pranešimą, todėl galima bandyti dar kartą. Tik aiškiai grąžinus `NOT_REGISTERED`, pagal konfigūraciją pereinama į registracijos procesą.
- Platformos tipo ID atitinka `method` serverio paskyros įraše; naudojami unikalūs teigiami sveikieji skaičiai, vengiant `1`–`5`.

```js
const offProvider = setProvider(authorize, [
  ['Įmonės paskyra', 'CompanyLogin', 21],
  ['Partneris', 'PartnerLogin', 22]
])
```

Kiekviena eilutė yra `[rodomas pavadinimas, CSS klasės pavadinimas, tipo ID]`. Piktogramoms naudojamas SVG foninis vaizdas. Tas pats klasės pavadinimas taikomas ir [DropBar](https://webc.site/zh/ui/DropBar) eilutės mygtukui, ir [DropGrid](https://webc.site/zh/ui/DropGrid) iškylančiajam skydeliui.

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/provider_li.js` pateikia pavyzdžių sąrašus devynioms platformoms ir importuoja atitinkamus stiliaus failus. Pagal verslo poreikius galima pasirinkti, išričiuoti ir pakeisti tipo ID. Pilnai individualizuojant užtenka importuoti `setProvider` ir pateikti savo stilius.

## Sesijos ir sinchronizavimas

- `onAuth(renderUser, showError?)` pirmą kartą prenumeruojant užklausia paskyros, tada perduoda esamą vartotojo ID ir sąrašą į `renderUser(uid, rows)`. Kai nėra esamos paskyros, ID yra `0`. Kai užklausa nepavyksta, iškviečiama tik `showError(error)`. Abu atgaliniai kvietimai neturi grąžinti reikšmės.
- `setBroadcast('app:auth')` įgalina tos pačios kilmės skirtukų sinchronizavimą. Kanalas siunčia tik atnaujinimo pranešimus, kiekvienas puslapis pats užklausia paskyros. Programai kitur pakeitus sesiją, ji iškviečia `await authRefresh()`. Jis laukia, kol šis atnaujinimas baigsis, o sąrašas pateikiamas per `onAuth`.
- `init`, `onAuth` ir kiekvienas `setXxx` grąžina atskirą valymo funkciją. Išeinant iš puslapio, iškviečiamas `offWatch()`, kad būtų atšauktas prenumeravimas. Perjungiant programą, iškviečiami `offAccounts()`, `offEmail()` ir kt., kad būtų atlaisvinta konfigūracija.
- Kai reikia izoliuoto prisijungimo egzemplioriaus, naudokite pavadintą eksportą `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` grąžina to kanalo atgalinių iškvietimų masyvą, `providerLi()` grąžina `[autorizacijos funkcija, platformų sąrašas]`, `renderAvatar` atvaizduoja paskyros avatarą, o `phone_name` yra telefono numerio juodraščio pavadinimas. Grąžinamas izoliuoto egzemplioriaus `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]`; modulio numatytasis eksportas dalijasi programos lygmens egzemplioriumi su `setEmail`, `setSms`, `setProvider`.

## Iškylantieji langai ir įterpimas

`authOpen(dom?)` jau susietas su [Box](https://webc.site/zh/ui/Box), pagal numatytuosius nustatymus prijungiamas prie puslapio šakninio mazgo. Sėkmingai prisijungus ar pakeitus paskyrą grąžina `[uid, name]`, o uždarius, atšaukus arba dar neinicializavus – `false`. Uždarius atkuriamas fokusas. Jei puslapiui išsikraunant reikia rankiniu būdu uždaryti iššokantį langą, galima iškviesti `const [result, close] = authDialog(dom)` ir gauti tą patį rezultatą per `await result`.

Įterptuoju būdu naudokite numatytąjį eksportą `Auth`. Iškvieskite `const unmount = Auth(dom, onDone)`, kad prijungtumėte; sėkmės atveju vykdomas pasirenkamas atgalinis iškvietimas `onDone([uid, name])`. Paliekant puslapį iškvieskite `unmount()`.

## Demonstracinė paskyra ir slaptažodis

Demonstracija neprisijungia prie tikros paslaugos, neįveskite tikro slaptažodžio. Spustelėkite „Atkurti demonstraciją“, kad atkurtumėte pradinę paskyrą.

- Mira · `mira@example.com` · slaptažodis `demo` · dabartinė paskyra
- Kai · `kai@example.com` · slaptažodis `demo` · prisijungta, spustelėkite norėdami perjungti
- Alex · `demo@example.com` · slaptažodis `demo` · atsijungta, spustelėkite norėdami prisijungti iš naujo
- El. pašto prisijungimo puslapyje įveskite `new@example.com` ir bet kokį demonstracinį slaptažodį, pateikę pasirinkite「Registruotis el. paštu」– el. paštas jau užpildytas, slapyvardį ir slaptažodį nustatykite savo nuožiūra. Prisijungimui telefonu pasirinkite +86 ir įveskite `13800000000`, slaptažodį `demo`, taip pat galite perjungti į prisijungimą SMS žinute. Registracijos, slaptažodžio atkūrimo ir prisijungimo SMS žinute demonstracinis patvirtinimo kodas visada yra `123456`. Siuntimo metu rodoma tik Load animacija, siuntimo metu ir 60 sekundžių pakartotinio siuntimo atgalinės atskaitos metu siuntimo mygtukas išjungtas. Sėkmingai išsiuntus, mygtuke rodoma「Patvirtinimo kodas išsiųstas」ir likusios sekundės, įvesties lauką galima toliau pildyti.
- Trečiųjų šalių paskyrų prisijungimas siūlo Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab ir Facebook. Spustelėkite išskleidžiamąją rodyklę, kad išbandytumėte daugiau prisijungimo būdų. WeChat demonstracinis vartotojas yra「Lin Xia」. Kalbos pakeitimas keičia tik platformos rodomą pavadinimą. Visi leidimai imituojami lokaliai.

## Kelių skirtukų sinchronizavimas

Toje pačioje naršyklėje atidarykite du demonstracinius puslapius ir abiejuose atidarykite paskyrų sąrašą. Pirmajame puslapyje persijunkite į Kai – antrojo puslapio dabartinė paskyra bus sinchronizuotai perkelta į viršų. Tada pabandykite atsijungti arba pašalinti paskyrą. Šiuo metu pildomos prisijungimo ir registracijos formos išsaugos įvestus duomenis.

Demo metu tos pačios kilmės vietinė saugykla imituoja serverį; paskyrų sąrašas bendrina tik skaitmeninį ID, prisijungimo būseną ir prisijungimo būdą. Telefono numeriui atskirai naudojamas `webc:phone:auth-demo`; spustelėjus „Atkurti demonstraciją“ galima jį išvalyti. Slapyvardis ir slaptažodis saugomi tik dabartinio puslapio atmintyje; kituose puslapiuose savarankiškai sukurtos paskyros rodomos kaip „Demonstracinis naudotojas“. Prisijungiant oficialiai, naudokite `setBroadcast`, kad sukonfigūruotumėte transliavimo kanalą.

## Prisijungimas ir paskyrų valdymas

- Esama paskyra visada rodoma pirmoji. Spustelėkite paskyros eilutę arba dešinę rodyklę, kad pereitumėte į tą paskyrą. Spustelėję atsijungusią paskyrą galite prisijungti iš naujo.
- Darbalaukio įrenginyje užvedus pelės žymeklį virš paskyros eilutės arba sufokusavus ją klaviatūra, veiksmų mygtukai rodomi avataro vietoje. Liečiamuosiuose įrenginiuose veiksmų mygtukai visada matomi. Spustelėkite paskyros dešinėje esantį išskleidžiamąjį trikampį ir pasirinkite „Atsijungti“, kad atsijungtumėte nuo šios paskyros. Spustelėję šiukšliadėžę galite pašalinti atsijungusios paskyros rodymo įrašą.
- „Atsijungti nuo visų“ sąrašo apačioje dešinėje atjungs visas šio įrenginio paskyras, išsaugant įrašus. Atsijungus nuo visų, bus rodoma tik „Pridėti paskyrą“.
- Kai paskyrų daug, sąrašas užima ne daugiau kaip 40 % peržiūros srities aukščio; naršyti galima slinkties ratuku, jutikliu arba vilkdami slinkties juostą.
- Spustelėkite kairėje esantį „Pridėti paskyrą“, kad patektumėte į prisijungimo formą; spustelėkite viršutiniame kairiajame kampe esančią grįžimo rodyklę, kad grįžtumėte į paskyrų sąrašą. Kai registracija arba atkūrimas turi du būdus, formos grįžimo rodyklė pirmiausia grįš į pasirinkimo puslapį, o paskui – į pradinį prisijungimo būdą. Prisijungus SMS žinute ir perėjus prie registracijos, grįžus telefono numeris išlieka, o patvirtinimo kodas išvalomas.
- Trečiųjų šalių prisijungimo mygtukai išdėstomi vienoje eilutėje pagal turimą plotį. Kai vietos nepakanka, spustelėkite „Daugiau prisijungimo būdų“, kad išskleistumėte piktogramų skydelį; pasirinkite platformą rodyklių klavišais ir spauskite Enter, kad prisijungtumėte.
- Galima perjungti prisijungimą el. paštu ir mobiliojo telefono numeriu. Perjungiant išsaugomas el. paštas ir mobiliojo telefono numeris, o slaptažodis bei patvirtinimo kodas ištrinami. Sėkmingai atkūrus slaptažodį, grįžtama prie atitinkamo kanalo prisijungimo slaptažodžiu.
