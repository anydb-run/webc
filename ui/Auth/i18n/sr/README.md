# Пријављивање, регистрација и пребаљивање између више налога

Покрените `webc add Auth`, а ако вам је потребна уграђена страница подешавања, покрените и `webc add UserConf`. Најпре повежите интерфејс за управљање налозима, а затим изаберите које начине пријављивања желите да омогућите. Е-пошта, лозинка за мобилни телефон, СМС и овлашћење треће стране могу се укључити независно.

Стање налога може се засебно пратити. Образац и листа налога учитавају се тек када се отвори прозор за пријаву или прикачи уграђени приказ; током чекања приказује се `Load`. Након што се искачући прозор затвори, закаснели модули неће бити прикачени.

## Иницијализација управљања налозима

Првих пет параметара функције `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` представљају функције које пружа апликација. У примеру је `initSettings` функција `init` из [UserConf](https://webc.site/zh/ui/UserConf). Шести параметар је функција за прикачивање странице подешавања; ако се изостави, улаз у подешавања биће скривен. Седми параметар је Markdown адреса корисничког споразума. Ако је потребан само споразум, као шести аргумент проследите `undefined`.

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

## Подешавања налога

У менију радњи и тренутног налога и осталих пријављених налога може се приказати опција „Подешавања". Њеним кликом се у истом искачућем слоју отварају подаци изабраног налога, док се тренутни идентитет за пријаву задржава. Повратак на листу обавља се кликом у горњем левом углу, а дугме за затварање у доњем делу затвара искачући прозор. Налози са којих је одјављено немају улаз у подешавања.

`settings(dom, uid, refresh, onBack)` прикачује подешавања на основу корисничког ID-а и враћа функцију за уклањање. Прилагодљива страница подешавања позива `onBack()` да би се вратила на листу налога. Након успешног чувања података позовите `refresh()` да бисте ажурирали листу налога. Помоћу [UserConf](https://webc.site/zh/ui/UserConf) можете редом додати аватар, корисничко име, више адреса е-поште, више бројева мобилних телефона, лозинку и произвољна поља. У демонстрацији се користи проверни код `123456`, а првобитна лозинка је `demo`. Промене остају само на тренутној страници.

## Шта се враћа након успешне пријављивања

Након успешне пријављивања лозинком за е-пошту, лозинком за мобилни телефон, СМС проверним кодом или преко треће стране, враћа се `[uid, name]`. И регистрација праћена пријављивањем и пребаљивање налога враћају ове две вредности. `uid` је цео позитиван број корисничког ID-а који додељује сервер, а `name` је низ корисничког имена. Интерфејс приказује корисничко име, док се за радње са налозима увек користи `uid`.

- `loginEmail(email, password)` успешно враћа `[1, 'Mira']`.
- `loginPhone(phone, password)` и `loginSms(phone, code)` приликом пријављивања на исти налог враћају `[4, 'Noah']`.
- `authorize(type_id, uid)` након успешног овлашћења преко WeChat-а враћа, на пример, `[1042, '林夏']`.

Ово су демонстрациони подаци. Сви повратни позиви са сервера могу директно вратити резултат или Promise који се разрешава на тај резултат. Када пријављивање успее, сервер би већ требало да је успоставио сесију, тако да следећи позив `accountLi()` може прочитати исте `uid` и `name`, а стање те ставке треба да буде `CURRENT`.

## Шта враћа листа налога

`accountLi()` враћа низ ставки налога, од којих свака има формат `[uid, name, state, method, account?, avatar?]`. Ако нема записа, враћа се `[]`. Ако упит не успее, баца се грешка, а интерфејс омогућава поновни покушај.

```js
const rows = [
  [1042, 'Лин Сија', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` и `name` подударају се са вредностима након пријављивања. Сваки корисник има по једну ставку. Када се за исти број мобилног телефона начин пријављивања промени са лозинке на СМС, ажурира се `method` постојеће ставке.
- `state` означава стање налога. `CURRENT` (2) означава тренутни налог, `SIGNIN` (1) други пријављени налог, а `EXITED` (0) налог са којег је одјављено. Највише једна ставка може бити тренутни налог.
- `method` је нумерички код начина пријављивања. Е-пошта је `EMAIL` (1), лозинка за мобилни телефон је `PHONE` (5), а СМС је `SMS` (4). Код пријављивања преко треће стране директно се уноси ID платформе из `setProvider`.
- `account` је низ са адресом е-поште или бројем мобилног телефона, који се користи за приказ на листи и попуњавање при поновном пријављивању. Код бројева мобилних телефона задржавају се позивни број и водећа нула. Ако су налог и корисничко име исти, приказује се само једном.
- `avatar` је опционална адреса слике за [аватар](https://webc.site/zh/ui/Avatar). Када налог треће стране има аватар, пета колона остаје празан низ; ако аватар нема, приказ се може завршити већ на четвртој колони. Ако адреса није прослеђена или слика не успее да се учита, не приказују се ни аватар, ни почетно слово корисничког имена, ни подразумевана слика. Аватар се налази на крају ставке, а аватар одјављеног налога приказује се сивом бојом.

На пример, у `[1042, 'Лин Сија', CURRENT, 15]`, `1042` означава корисника, а `15` означава WeChat. Позадина враћа само ID платформе; листа и дугме за пријаву деле назив платформе из `setProvider` — на кинеском се приказује „Виксин", на енглеском „WeChat". Интерфејс не приказује кориснички ID нити ID платформе.

## Пребаљивање, одјављивање и уклањање

- `switchAccount(uid)` пребацује на пријављени налог или отвара тренутни налог, а у случају успеха враћа `[uid, name]`.
- `signout(uid)` одјављује налог и у случају успеха враћа `ACCEPTED`, задржавајући ставку и мењајући њено стање у `EXITED`.
- `signoutAll()` одјављује све налоге на овом уређају и у случају успеха враћа `ACCEPTED`, задржавајући све записе.
- `forget(uid)` са сервера уклања приказ одјављеног налога из локалне листе и у случају успеха враћа `ACCEPTED`. Корисник и даље може поново да се пријави.

Вредност `ACCEPTED` је `1`. Ако се нека од наведених радњи одбије, враћа се `REJECTED` (0), а приликом грешке у захтеву баца се изузетак. Током радње на месту дугмета приказује се анимација [Load](https://webc.site/zh/ui/Load). Након успеха листа се поново преузима, а у случају неуспеха омогућен је поновни покушај.

Затварање искачућег прозора само прекида чекање у интерфејсу. Већ послати захтеви за пријављивање, регистрацију, ресетовање лозинке, пребаљивање, одјављивање и уклањање настављају се. Након што се промена сесије успешно обави, Auth освежава листу налога коју још увек прати и обавештава друге картице. Само повратни позив `send` за слање проверног кода прима `AbortSignal`.

## Омогућавање начина пријављивања по потреби

Сваки канал се конфигуриса само једном. Неуспешна провера пријављивања враћа `REJECTED` (0), нерегистровани налог враћа `NOT_REGISTERED` (-1), а при аномалији у захтеву избацује се грешка. Све константе се увозе из `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` омогућава пријављивање е-поштом и лозинком.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` заједнички конфигуриса пријављивање СМС-ом и лозинком за мобилни број.
- Ако се користи само лозинка за мобилни број, може се позвати `setSms(undefined, loginPhone)`. Ако се користи само СМС, може се позвати `setSms(loginSms, undefined, sendSms)`. Страница за пријављивање користи [TabLine](https://webc.site/zh/ui/TabLine) за преbacивање канала. Када су оба начина мобилног пријављивања омогућена, преbacивање се врши преко [DropChoice](https://webc.site/zh/ui/DropChoice) поред натписа „Пријављивање мобилним бројем". Наслов остаје непромењен, а стрелица означава тренутни начин. Број мобилног телефона се задржава, док се лозинка и код за потврду бришу.
- Поновно конфигурисање замењује цео канал. Позивањем `offEmail()`, `offSms()` или `offProvider()` може се одјавити одговарајућа група повратних позива.

## Подручни кодови мобилних телефона

Пријављивање лозинком мобилног броја, СМС пријављивање, регистрација и ресетовање лозинке заједнички користе [InputPhone](https://webc.site/zh/ui/InputPhone). Може се унети подручни код, назив региона или двозначни код региона за филтрирање, а у поље за мобилни број може се залепити и цео број. При промени начина пријављивања или језика интерфејса, већ унети број и подручни код остају сачувани.

Auth позива `setName('auth')` и чува најновије унете податке о мобилном броју, подручном коду и региону у локалном складишту `localStorage` под кључем `webc:phone:auth`. Подаци се синхронизују између картица из истог порекла, док се лозинке и кодови за потврду не чувају. При поновном пријављивању на одређени налог, прво се попуњава тај налог. Ако не постоје сачувани подаци, подразумевани подручни код изводи се из тренутног језика интерфејса. Након брисања мобилног броја, подручни код остаје сачуван. Други корисници на истом уређају такође могу видети сачуване бројеве.

Сви повратни позиви за мобилни телефон примају ниску са знаком плус и подручним кодом. На пример, ако се изабере +86 и унесе `13800000000`, при слању се позива `sendSms(SMS, '+8613800000000', signal)`, а при провери `loginSms('+8613800000000', '123456')`. Листа налога такође се попуњава у том формату. Након промене подручног кода, код за потврду се брише, а по повратку на претходни број може се наставити рачунање уназад од поновног слања.

## Регистрација и ресетовање лозинке

Е-пошта и мобилни број заједнички користе следећи облик повратних позива. `account` је е-пошта или мобилни број тренутног канала, а `code` је ниска кода за потврду са задржаним водећим нулама. Неуспешна провера враћа `REJECTED`, а при аномалији у захтеву избацује се грешка.

- `send(kind, account, signal)` успешно враћа број секунди до следеће дозвољене поруке. Демонстрација подразумевано враћа `60`, док се при званичној интеграцији мора користити број секунди коji враћа сервер. `kind` може бити СМС за пријављивање `SMS` (4), регистрација `SIGNUP` (2) или ресетовање лозинке `RESET` (3). [InputCode](https://webc.site/zh/ui/InputCode) засебно води рачунање времена за сваку намену, канал и налог; дугме за слање је онемогућено током слања и током рачунања уназад.
- `reset(account, newPassword, code)` успешно враћа `ACCEPTED`. За тај канал мора бити истовремено конфигурисано слање кода за потврду и пријављивање лозинком. Након успеха, враћа се на страницу за пријављивање лозинком тог канала.
- `signup(account, name, password, code)` региструје налог и пријављује корисника, а успешно враћа `[uid, name]`. За тај канал мора бити конфигурисано слање кода за потврду. Ако пријављивање врати `NOT_REGISTERED`, може се покренути поступак регистрације. Ако је омогућена само регистрација, може се позвати `setEmail(loginEmail, send, undefined, signup)`.
- При клику на регистрацију или ресетовање лозинке, приступна тачка се одређује према каналима доступним за ту радњу. Ако су оба канала подржана, најпре се бира мобилни број или е-пошта; ако је доступан само један канал, подаци се одмах уносе; ако ниједан канал није доступан, приступна тачка се скрива. Након повратка на страницу за избор, е-пошта и мобилни број се појединачно задржавају. Поље за лозинку поново користи [InputPassword](https://webc.site/zh/ui/InputPassword).
- Ако је наведено `agreementUrl`, испод дугмета за регистрацију приказује се „Кориснички споразум". Кликом се документ отвара преко [BoxMd](https://webc.site/zh/ui/BoxMd), а `$LANG` у адреси замењује се тренутним језиком. Након затварања споразума, оригинални образац и рачунање уназад кода за потврду остају непромењени. Ако је адреса изостављена, цео ред се скрива.

## Пријављивање преко трећих страна

`setProvider(authorize, provider_li)` приказује платформе редоследом наведеним у листи. Повратни позив за ауторизацију гласи `authorize(type_id, uid)`.

- При клику на дугме платформе, `uid` је `0`. При поновној ауторизацији након одјављивања са налога, преноси се нумерички ID корисника из те ставки како би се разликовали више налога на истој платформи.
- Успешна ауторизација враћа `[uid, name]`. На пример, након што се корисник „Лин Сја" пријави преко Вечата, у главној ставки се приказује „Лин Сја", а у споредној „Вечат".
- Ако корисник откаже ауторизацију, директно се враћа `return` или `null`. Дугоћети прозор остаје на претходној страници, а унети подаци и поруке остају непромењени, тако да се покушај може поново извршити. Само изричито враћање `NOT_REGISTERED` доводи до покретања регистрације у складу са конфигурацијом.
- Типски ID платформе мора се подударати са вредношћу `method` у записима налога на серверу и представљати позитиван цео број који се не понавља и који избегава опсег од `1` до `5`.

```js
const offProvider = setProvider(authorize, [
  ['Налог компаније', 'CompanyLogin', 21],
  ['Партнер', 'PartnerLogin', 22]
])
```

Свака ставка има облик `[приказани назив, CSS класа, типски ID]`. Иконе се приказују помоћу SVG позадинских слика. Иста CSS класа примењује се и на дугме унутар реда [DropBar](https://webc.site/zh/ui/DropBar) и на искачућу таблу [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` pruža primerenu listu za devet platformi i uvozi prateće stilove. Možete izabrati, razvrstati i izmeniti ID-jeve tipova prema poslovnim potrebama. Za potpunu prilagodu dovoljno je uvesti `setProvider` i navesti sopstvene stilove.

## Sesija i sinhronizacija

- `onAuth(renderUser, showError?)` prilikom prvog pretplatnog upita preuzima podatke o nalogu, a zatim trenutni ID korisnika i listu prosleđuje funkciji `renderUser(uid, rows)`. Kada trenutni nalog ne postoji, ID je `0`. U slučaju neuspeha upita poziva se samo `showError(error)`. Nijedna od dve povratne funkcije ne mora vraćati vrednost.
- `setBroadcast('app:auth')` omogućava sinhronizaciju između kartica istog porekla. Kanal šalje samo obaveštenja o osvežavanju, pa svaka stranica sama preuzima podatke o nalogu. Kada se sesija izmeni na drugom mestu u aplikaciji, pozovite `await authRefresh()`. Ova funkcija čeka da se trenutno osvežavanje završi, nakon čega se lista dostavlja preko `onAuth`.
- `init`, `onAuth` i svaka funkcija `setXxx` vraćaju zasebnu funkciju za čišćenje. Pri napuštanju stranice pozovite `offWatch()` da ukinete pretplatu. Prilikom prelaska između aplikacija pozovite `offAccounts()`, `offEmail()` i slične funkcije da oslobodite konfiguraciju.
- Kada je potrebna izolovana instanca za prijavu, koristite imenovani izvoz `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` vraća niz povratnih funkcija za određeni kanal, `providerLi()` vraća `[funkcija autorizacije, lista platformi]`, `renderAvatar` rendira avatar naloga, a `phone_name` predstavlja naziv nacrta za broj telefona. Vraća se zasebna instanca `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]`. Podrazumevani izvoz modula deli instancu na nivou aplikacije sa funkcijama `setEmail`, `setSms` i `setProvider`.

## Dijalog i ugrađeni prikaz

`authOpen(dom?)` je već povezan sa [Box](https://webc.site/zh/ui/Box) i podrazumevano se montira na korenski čvor stranice. Uspešna prijava ili prebacivanje vraća `[uid, name]`, dok se pri zatvaranju, opozivu ili pre inicijalizacije vraća `false`. Nakon zatvaranja fokus se vraća na prethodni element. Kada je potrebno ručno zatvoriti dijalog pri uklanjanju stranice, pozovite `const [result, close] = authDialog(dom)` i pomoću `await result` dobijte isti rezultat.

Za ugrađeni prikaz koristite podrazumevani izvoz `Auth`. Pozovite `const unmount = Auth(dom, onDone)` da ga montirate; u slučaju uspeha izvršava se opcionalna povratna funkcija `onDone([uid, name])`. Pri napuštanju stranice pozovite `unmount()`.

## Automatsko otvaranje kada zahtev zahteva prijavu

Pokrenite `webc add api` i u ulaznoj tački aplikacije izvršite [init(url)](https://webc.site/zh/ui/api). Podrazumevana konfiguracija preko [Auth.hix](https://webc.site/zh/ui/Auth.hix) obrađuje `NeedSignin`. Istovremeni zahtevi dele jedan dijalog, a svaki od njih zadržava prvobitnu grešku. Nakon prijave poslovna logika odlučuje da li će zahtev ponovo poslati. Ako se koristi samo zaseban okvir za prijavu, nije potrebna konfiguracija RPC-а.

Prilikom povezivanja generisanog RPC-а za prijavu sa interfejsom naloga zadržite prvobitnu vraćenu vrednost. Interfejs za prijavu treba da dozvoli pozive posetilaca.

```js
setEmail(loginRpc)
```

## Demo nalozi i lozinke

Demonstracija se ne povezuje sa stvarnim servisima, pa ne unosite stvarne lozinke. Kliknite na „Resetuj demonstraciju" da vratite početne podatke o nalozi.

- Mira · `mira@example.com` · lozinka `demo` · trenutni nalog
- Kai · `kai@example.com` · lozinka `demo` · već prijavljen, kliknite da se prebacite
- Alex · `demo@example.com` · lozinka `demo` · odjavljen, kliknite da se ponovo prijavite
- Na stranici za prijavu putem e-pošte unesite `new@example.com` i bilo koju demo lozinku, a zatim izaberite „Registracija putem e-pošte". Adresa e-pošte je već popunjena, dok nadimak i lozinku možete sami odrediti. Za prijavu putem telefona izaberite +86 i unesite `13800000000`, sa lozinkom `demo`; možete se prebaciti i na prijavu putem SMS-a. Demo verifikacioni kodovi za registraciju, resetovanje lozinke i prijavu putem SMS-a uvek su `123456`. Tokom slanja prikazuje se samo animacija učitavanja, a dugme za slanje je onemogućeno tokom slanja i tokom 60-sekundnog brojanja do ponovnog slanja. Nakon uspešnog slanja, na dugmetu se prikazuje „Verifikacioni kod je poslat" i preostali broj sekundi, a polja za unos mogu se nastaviti popunjavati.
- Prijava putem naloga trećih strana podržava Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab i Facebook. Kliknite na strelicu padajućeg menija da biste probali još načina prijave. Demo korisnik za WeChat je „Lin Xia". Promena jezika menja samo prikazani naziv platforme. Sve autorizacije su lokalno simulirane.

## Sinhronizacija između više kartica

Otvorite dve demo stranice u istom pregledaču i na obe otvorite listu naloga. Na prvoj stranici prebacite se na Kai, nakon čega će se trenutni nalog na drugoj stranici sinhronizovano pomeriti na vrh. Zatim isprobajte odjavnjivanje ili uklanjanje naloga. Unosi u formularima za prijavu i registraciju koji se trenutno popunjavaju ostaće sačuvani.

Demonstracija koristi lokalno pohranjivanje istog porekla za simulaciju pozadinskog sistema. Lista naloga deli samo numeričke ID-jeve, status prijave i način prijave. Broj telefona koristi zaseban ključ `webc:phone:auth-demo`; kliknite na „Resetuj demonstraciju" da biste ga obrisali. Nadimak i lozinka čuvaju se samo u memoriji trenutne stranice, dok će druge stranice naloge koje ste sami kreirali prikazivati kao „Demo korisnik". Pri zvaničnoj integraciji koristite `setBroadcast` da podesite kanal za širenje obaveštenja.

## Prijava i upravljanje nalogom

- Trenutni nalog uvek je na prvom mestu. Kliknite na red naloga ili strelicu udesno da biste ušli u taj nalog. Kliknite na odjavljeni nalog da biste se ponovo prijavili.
- Na desktopu, pri prelaženju ili fokusiranju reda naloga tastaturom, dugmad za rad se prikazuju na mestu avatara. Na dodirnim uređajima dugmad za rad su uvek vidljiva. Kliknite na strelicu udesno od naloga i izaberite „Odjava" da biste se odjavili sa tog naloga. Kliknite na ikonicu kante da biste uklonili zapis o odjavljenom nalogu.
- Dugme „Odjava sa svih" u donjem desnom uglu odjavljuje sa svih naloga na ovom uređaju, ali zadržava njihove zapise. Nakon odjavljivanja sa svih naloga prikazuje se samo „Dodaj nalog".
- Kada ima mnogo naloga, lista zauzima najviše 40% visine ekrana. Možete koristiti točkić, dodir ili prevlačenje trake za pomeranje da biste je pregledali.
- Kliknite na „Dodaj nalog" sa leve strane da biste otvorili obrazac za prijavu, a zatim kliknite na strelicu za povratak u gornjem levom uglu da biste se vratili na listu naloga. Kada postoje dva načina za registraciju ili resetovanje, strelica za povratak u formularu se prvo vraća na stranicu za izbor, a zatim na prvobitni način prijave. Nakon prelaska sa prijave putem SMS-a na registraciju, pri povratku će broj telefona ostati sačuvan, a verifikacioni kod će biti obrisan.
- Dugmad za prijavu putem trećih strana poređana su u jedan red u skladu sa raspoloživom širinom. Kada nema dovoljno prostora, kliknite na „Još načina prijave" da biste otvorili panel sa ikonama, izaberite platformu tasterima sa strelicama i pritisnite Enter da biste se prijavili.
- Prijava putem e-pošte i prijava putem mobilnog broja mogu se međusobno prebacivati. Pri prebacivanju zadržavaju se adresa e-pošte i broj telefona, dok se lozinka i verifikacioni kod brišu. Nakon uspešnog resetovanja lozinke, korisnik se vraća na prijavu lozinkom preko odgovarajućeg kanala.
