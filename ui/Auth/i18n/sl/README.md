# Prijava, registracija in preklapljanje med več računi

Zaženite `webc add Auth`, po potrebi pa za vgrajeno stran z nastavitvami še `webc add UserConf`. Najprej povežite vmesnik za upravljanje računov, nato pa izberite, katere načine prijave želite omogočiti. E-pošta, geslo za mobilni telefon, SMS in avtorizacija prek tretjih oseb se lahko vklopijo neodvisno.

Stanje računa lahko naročite neodvisno. Obrazec in seznam računov se naložita šele ob odprtju okna za prijavo ali priklopu vdelanega prikaza, med čakanjem pa se prikaže `Load`. Po zaprtju pojavnega okna zamujeni moduli ne bodo priklopljeni.

## Inicializacija upravljanja računov

Prvih pet parametrov `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` so funkcije, ki jih zagotovi aplikacija. V primeru je `initSettings` funkcija `init` iz [UserConf](https://webc.site/zh/ui/UserConf). Šesti parameter je funkcija za priklop strani z nastavitvami; če ga izpustite, se vnos za nastavitve skrije. Sedmi parameter je naslov datoteke Markdown z uporabniško pogodbo. Če potrebujete le pogodbo, kot šesti parameter prenesite `undefined`.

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

## Nastavitve računa

V meniju z dejanji trenutnega računa in drugih prijavljenih računov je mogoče prikazati »Nastavitve«. Ob kliku se v istem pojavnem sloju odprejo podatki izbranega računa, pri čemer se ohrani trenutna prijavljena identiteta. V zgornjem levem kotu se vrnete na seznam, spodnji gumb za zaprtje pa zapre pojavno okno. Odjavljeni računi nimajo vnosa za nastavitve.

`settings(dom, uid, refresh, onBack)` se namesti po uporabniškem ID in vrne funkcijo za odklop. Lastna nastavljenska stran s klicem `onBack()` vrne na seznam računov. Po uspešnem shranjevanju profilnih podatkov se s klicem `refresh()` osveži seznam računov. Z [UserConf](https://webc.site/zh/ui/UserConf) lahko po vrsti dodate profilno sliko, uporabniško ime, več e-poštnih naslovov, več telefonskih številk, geslo in poljubna polja. V predstavitvi se uporablja potrditvena koda `123456`, prvotno geslo pa je `demo`. Spremembe ostanejo le na trenutni strani.

## Kaj se vrne po uspešni prijavi

Po uspešni prijavi z e-pošto in geslom, telefonom in geslom, SMS potrditveno kodo ali prek tretje strani se vedno vrne `[uid, name]`. Registracija s prijavo in preklop med računi prav tako vrneta ti dve vrednosti. `uid` je pozitivno celo število, ki ga dodeli strežnik kot uporabniški ID, `name` pa je niz s prikaznim imenom. Vmesnik prikazuje prikazno ime, pri upravljanju računov pa se vedno uporablja `uid`.

- `loginEmail(email, password)` ob uspehu vrne `[1, 'Mira']`.
- `loginPhone(phone, password)` in `loginSms(phone, code)` ob prijavi na isti račun vrneta `[4, 'Noah']`.
- `authorize(type_id, uid)` ob uspešni avtorizaciji prek WeChata vrne na primer `[1042, '林夏']`.

Zgoraj navedeni podatki so zgolj predstavitveni. Vsi strežniški odzivi lahko neposredno vrnejo rezultat ali Promise, ki se razreši v ta rezultat. Ob uspešni prijavi bi moral strežnik že vzpostaviti sejo, zato lahko naslednji klic `accountLi()` prebere enak `uid` in `name`, stanje te vrstice pa mora biti `CURRENT`.

## Kaj vrne seznam računov

`accountLi()` vrne polje vrst računov, vsaka vrsta ima obliko `[uid, name, state, method, account?, avatar?]`. Če ni zapisov, vrne `[]`. Ob neuspehu povprašovanja se sproži napaka, vmesnik pa ponudi ponovni poskus.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` in `name` sta skladna z rezultatom prijave. Vsak uporabnik ima svojo vrsto. Če se prijava istega telefonskega št. z geslom preklopi na SMS, se posodobi `method` izvirne vrste.
- `state` označuje stanje računa. `CURRENT` (2) je trenutni račun, `SIGNIN` (1) je drugi že prijavljeni račun, `EXITED` (0) je odjavljen račun. V največ eni vrsti je trenutni račun.
- `method` je številčna oznaka načina prijave. E-pošta je `EMAIL` (1), telefonsko geslo je `PHONE` (5), SMS je `SMS` (4). Pri tretjeosebni prijavi se neposredno vpiše ID platforme iz `setProvider`.
- `account` je niz e-poštnega naslova ali telefonske številke, za prikaz v seznamu in predizpolnitev ob ponovni prijavi. Telefonska številka obdrži klicno kodo in začetne ničle. Ko račun ustreza vzdevku, se prikaže enkrat.
- `avatar` je izbirni naslov slike [podoba](https://webc.site/zh/ui/Avatar). Tretjeosebni računi s podobo v peti stolpec vpišejo prazen niz, brez podobe pa vrsto končajo v četrtem stolpcu. Če ni podanega naslova ali se nalaganje ne uspe, se podoba, začetna črka vzdevka ali nadomestna slika ne prikažeta. Podoba je na koncu vrste; podobe odjavnih računov se pokažejo sive barve.

Na primer v `[1042, 'Lin Xia', CURRENT, 15]` `1042` označuje uporabnika, `15` pa We

## Preklop, odjava in odstranitev

- `switchAccount(uid)` preklopi na že prijavljen račun ali vstopi v trenutni račun, ob uspehu vrne `[uid, name]`.
- `signout(uid)` odjavi en račun, ob uspehu vrne `ACCEPTED`, ohrani vrstico in spremeni stanje v `EXITED`.
- `signoutAll()` odjavi vse račune na lokalni napravi, ob uspehu vrne `ACCEPTED` in ohrani vse zapise.
- `forget(uid)` s strežnika odstrani prikazni zapis že odjavljenega računa iz lokalnega seznama, ob uspehu vrne `ACCEPTED`. Uporabnik se lahko znova prijavi.

Vrednost `ACCEPTED` je `1`. Če so zgornje operacije zavrnjene, se vrne `REJECTED` (0), ob izjemah pri zahtevku pa se sproži napaka. Med izvajanjem operacije se na mestu gumba prikaže animacija [Load](https://webc.site/zh/ui/Load). Po uspehu se seznam znova povpraša, ob neuspehu pa je ponovni poskus dovoljen.

Zaprtje pojavnega okna le prekine čakanje vmesnika. Že oddane operacije prijave, registracije, ponastavitve gesla, preklopa, odjave in odstranitve se nadaljujejo. Po uspešni spremembi seje Auth osveži seznam računov, ki so še vedno naročeni, in obvesti druge zavihke. Samo povratni klic `send` za pošiljanje potrditvene kode sprejema `AbortSignal`.

## Omogočanje načinov prijave po potrebi

Vsak kanal se konfigurira enkrat. Neuspešna preveritev prijave vrne `REJECTED` (0), neregistriran račun pa `NOT_REGISTERED` (-1); ob izjemah pri zahtevku se sproži napaka. Vse konstante se uvozijo iz `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` omogoči prijavo z geslom prek e-pošte.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` enotno konfigurira prijavo s SMS-om in z geslom prek mobilne številke.
- Za uporabo samo gesla prek mobilne številke lahko pokličete `setSms(undefined, loginPhone)`. Za uporabo samo SMS-a lahko pokličete `setSms(loginSms, undefined, sendSms)`. Na strani za prijavo se kanali preklapjajo z [TabLine](https://webc.site/zh/ui/TabLine). Ko sta omogočeni oba načina prijave prek mobilne številke, se preklopi z [DropChoice](https://webc.site/zh/ui/DropChoice) ob možnosti »Prijava prek mobilne številke«. Nas
- Ponovna konfiguracija nadomesti celoten kanal. Klic `offEmail()`, `offSms()` ali `offProvider()` prekliče celotno skupino povratnih klicev.

## Telefonska koda

Prijava z geslom, SMS prijava, registracija in ponastavitev gesla delijo isti [InputPhone](https://webc.site/zh/ui/InputPhone). Vnesti je mogoče telefonsko kodo, ime regije ali dvociferno kodo regije za filtriranje, v polje za telefonsko številko pa je mogoče prilepiti celotno številko. Ob preklopu načina prijave ali jezika vmesnika se ohranijo vnesena številka in telefonska koda.

Auth pokliče `setName('auth')` in zadnjo vneseno telefonsko številko, telefonsko kodo in regijo shrani v lokalnem localStorage pod ključem `webc:phone:auth`. Podatki se sinhronizirajo med zavihki z enakega izvora, gesla in potrditvene kode pa se ne shranjujejo. Ob ponovni prijavi v določen račun se prednostno vnese podatki za ta račun. Če ni shran

Vsi klici za mobilno telefonijo sprejemajo nize s predpono plus in klicno kodo države. Na primer, če izberete +86 in vnesete `13800000000`, se ob pošiljanju pokliče `sendSms(SMS, '+8613800000000', signal)`, ob preverjanju pa `loginSms('+8613800000000', '123456')`. Seznam računov se prav tako izpolni s tem formatom. Ob preklopu klicne kode države se potrditvena koda počisti; ob vrnitvi na prejšnjo številko pa se lahko nadaljuje prvotno odštevanje do ponovnega pošiljanja.

## Registracija in ponastavitev gesla

E-pošta in mobilni telefoni skupno uporabljajo naslednji format klicev. `account` je e-poštni naslov ali mobilna številka trenutnega kanala, `code` pa niz potrditvene kode z ohranjenimi vodilnimi ničlami. Ob neuspešnem preverjanju se vrne `REJECTED`, ob izjemi zahtevka pa se sproži napaka.

- `send(kind, account, signal)` ob uspehu vrne število sekund do naslednjega dovoljenega pošiljanja. V predstavitvi se privzeto vrne `60`; pri dejanski integraciji je odločilno število sekund, ki ga vrne strežnik. `kind` je `SMS` (4) za prijavo po SMS-u, `SIGNUP` (2) za registracijo ali `RESET` (3) za ponastavitev gesla. [InputCode](https://webc.site/zh/ui/InputCode) meri čas ločeno glede na namen, kanal in račun; med pošiljanjem in odštevanjem je gumb za pošiljanje onemogočen.
- `reset(account, newPassword, code)` ob uspehu vrne `ACCEPTED`. Ta kanal mora biti hkrati nastavljen za
- `signup(account, name, password, code)` Registrira uporabnika in ga hkrati prijavi; ob uspehu vrne `[uid, name]`. Ta kanal zahteva hkrati konfigurirano pošiljanje potrditvenih kod. Ko prijava vrne `NOT_REGISTERED`, lahko uporabnik vstopi v postopek registracije. Če je omogočena samo registracija, je mogoče klicati `setEmail(loginEmail, send, undefined, signup)`.
- Ob kliku na registracijo ali ponastavitev gesla se vhod določi glede na kanale, ki so na voljo za to dejanje. Če sta podprta oba kanala, se najprej izbere telefonska številka ali e-poštni naslov; če je na voljo samo en kanal, se podatki vpišejo neposredno; če noben kanal ni na voljo, se vhod skrije. Po vrnitvi na stran z izbiro se e-poštni naslov in telefonska številka ohranita. Polje za geslo ponovno uporabi [InputPassword](https://webc.site/zh/ui/InputPassword).
- Če je podan `agreementUrl`, se pod gumbom za registracijo prikaže »Uporabniški sporazum«. Ob kliku se dokument odpre prek [BoxMd](https://webc.site/zh/ui/BoxMd), pri čemer se `$LANG` v naslovu nadomesti s trenutnim jezikom. Po zaprtju sporazuma se ohranita prvotni obrazec in odštevanje za potrditveno kodo. Če naslov ni podan, se celotna vrstica skrije.

## Prijava prek storitev tretjih oseb

`setProvider(authorize, provider_li)` prikaže platforme po vrstnem redu seznama. Povratni klic za avtorizacijo je `authorize(type_id, uid)`.

- Ob kliku na gumb platforme je `uid` enak `0`. Pri ponovni avtorizaciji iz že odjavljenega računa se preda številski ID uporabnika iz te vrstice, da je mogoče razlikovati med več računi na isti platformi.
- Ob uspešni avtorizaciji se vrne `[uid, name]`. Če se na primer uporabnik »Lin Xia« prijavi prek WeChata, se v glavni vrstici prikaže »Lin Xia«, v spodnji pa »WeChat«.
- Če uporabnik prekine avtorizacijo, se neposredno izvede `return` ali se vrne `null`. Pojavno okno ohrani prvotno stran, vnesene podatke in prvotna navodila, zato lahko poskus ponovi. Konfiguriran postopek registracije se začne le, če se izrecno vrne `NOT_REGISTERED`.
- ID vrste platforme mora biti enak vrednosti `method` v zapisu računa na strežniku. Uporabljajo se pozitivna cela števila, ki se ne ponavljajo in niso med `1` in `5`.

```js
const offProvider = setProvider(authorize, [
  ['Podjetniški račun', 'CompanyLogin', 21],
  ['Partner', 'PartnerLogin', 22]
])
```

Vsaka vrstica ima obliko `[prikazno ime, razred CSS, ID vrste]`. Za ikone se uporabljajo SVG ozadja. Enak razred se uporabi tako za gumb v vrstici [DropBar](https://webc.site/zh/ui/DropBar) kot za pojavni panel [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` zagotavlja vzorčne sezname za devet platform in uvozi priložene stile. Po poslovnih potrebah lahko izbirate, razvrščate in spreminjate ID-je vrst. Za popolno prilagoditev je dovolj uvoziti `setProvider` in podati lastne stile.

## Seje in sinhronizacija

- `onAuth(renderUser, showError?)` ob prvem naročilu izvede poizvedbo za račune, nato pa trenutni ID uporabnika in seznam preda v `renderUser(uid, rows)`. Ob odsotnosti trenutnega računa je ID enak `0`. Ob neuspehu poizvedbe se klice samo `showError(error)`. Obe povratni funkciji ne zahtevata vračane vrednosti.
- `setBroadcast('app:auth')` omogoči sinhronizacijo zank iste izvorne strani. Kanal posreduje samo obvestila o osveževanju, vsaka stran pa sama izvede poizvedbo za račune. Ko aplikacija drugje spremeni sejo, pokličite `await authRefresh()`. Funkcija čaka na dokončanje osveževanja; seznam se prenese prek `onAuth`.
- `init`, `onAuth` in vsak `setXxx` vrnejo samostojne čistilne funkcije. Ob zapustitvi strani pokličite `offWatch()` za preklic naročila. Ob preklapljanju med aplikacijami pokličite `offAccounts()`, `offEmail()` itd., da sprostite nastavitve.
- Za izolirane primere prijave uporabite imenovani izvoz `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` vrne polje povratnih funkcij za ta kanal, `providerLi()` vrne `[avtorizacijska funkcija, seznam platform]`, `renderAvatar` izriše avatar računa, `phone_name` pa je ime osnutka telefonske številke. Vrne samostojen primer `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]`; privzeti izvoz modula skupaj z `setEmail`, `setSms` in `setProvider` deli aplikacijski primer.

## Modalna okna in vgradnja

`authOpen(dom?)` je že povezan z [Box](https://webc.site/zh/ui/Box) in se privzeto namesti v korenski vozlišči strani. Ob uspešni prijavi ali preklopu vrne `[uid, name]`, ob zaprtju, preklicu ali če še ni inicializiran pa `false`. Po zaprtju se fokus obnovi. Ob odstranitvi strani je treba pojavnico zapreti ročno; lahko pokličete `const [result, close] = authDialog(dom)` in z `await result` pridobite enak rezultat.

Ob vgradnji uporabite privzeti izvoz `Auth`. Za priklop pokličite `const unmount = Auth(dom, onDone)`; ob uspehu se izvede neobvezni povratni klic `onDone([uid, name])`. Ob zapustitvi strani pokličite `unmount()`.

## Samodejno prikaži pojavno okno, če zahteva zahteva prijavo

Zaženite `webc add api` in na vhodni točki aplikacije izvedite [init(url)](https://webc.site/zh/ui/api). Privzeta konfiguracija prek [Auth.hix](https://webc.site/zh/ui/Auth.hix) obravnava `NeedSignin`. Sočasne zahteve skupaj uporabljajo eno pojavno okno, vsaka zahteva pa ohrani svojo prvotno napako. Po prijavi se odloči poslovna logika, ali naj se zahteva ponovi. Če uporabljate samo samostojno prijavno okno, konfiguracije RPC ni potrebno.

Pri povezovanju ustvarjenega prijavnega RPC-ja z vmesnikom za račune ohranite prvotno vračeno vrednost. Prijavni vmesnik mora omogočati klice obiskovalcev.

```js
setEmail(loginRpc)
```

## Demo račun in geslo

Demo ne povezuje z resnično storitvijo, zato ne vnašajte resničnega gesla. S klikom na »Ponastavi demo« obnovite začetni račun.

- Mira · `mira@example.com` · geslo `demo` · trenutni račun
- Kai · `kai@example.com` · geslo `demo` · prijavljen, kliknite za preklop
- Alex · `demo@example.com` · geslo `demo` · odjavljen, kliknite za ponovno prijavo
- Na strani za prijavo z e-pošto vnesite `new@example.com` in poljubno demonstracijsko geslo ter oddajte obrazec. Nato izberite »Registracija prek e-pošte«. E-poštni naslov je že vnesen, vzdevek in geslo pa določite sami. Za prijavo z mobilnim telefonom izberite +86 in vnesite `13800000000`, geslo `demo`. Preklopite lahko tudi na prijavo s SMS-jem. Demonstracijska potrditvena koda za registracijo, ponastavitev gesla in prijavo s SMS-jem je `123456`. Med pošiljanjem se prikaže samo animacija Load. Gumb za pošiljanje je onemogočen med pošiljanjem in v 60-sekundnem odštevanju za ponovno pošiljanje. Po uspešnem pošiljanju se v gumbu prikaže »Potrditvena koda je poslana« in preostale sekunde, v polja pa lahko še naprej vnašate podatke.
- Logiranje s storitvami tretjih oseb je na voljo prek Googla, Apple, GitHuba, Microsofta, WeChata, Telegrama, Discorda, GitLaba in Facebooka. Kliknite puščico za spustni meni in izkusite dodatne načine prijave. Demo uporabnik WeChata je »Lin Xia«. Preklop jezika spremeni le imena platform v prikazu. Vsa pooblaščanja so lokalno simulirana.

## Sinhronizacija med več zavihki

V istem brskalniku odrite dve demonstracijski strani in na obeh odprite seznam računov. Na prvi strani preklopite na Kai; trenutni račun na drugi strani se sinhronizirano premakne na vrh. Preizkusite tudi odjavo ali odstranitev računa. Vneseni podatki v obrazcih za prijavo in registracijo se ohranijo.

Demonstracija uporablja lokalno shranjevanje znotraj istega izvora za simulacijo zaledja. Seznam računov deli samo številčne ID-je, stanje prijave in način prijave. Mobilna številka uporablja ločeno oznako `webc:phone:auth-demo`. Kliknite »Ponastavi demonstracijo« za izpraznitev. Vzdevek in geslo se shranjujeta samo v pomnilniku trenutne strani; na drugih straneh se lastno ustvarjeni računi prikažejo kot »Demonstracijski uporabnik«. Pri končni integraciji za konfiguriranje oddajnega kanala uporabite `setBroadcast`.

## Prijava in upravljanje računov

- Trenutni račun je vedno na prvem mestu. Z klikom na vrstico računa ali puščico v desno odprete ta račun. Z klikom na odjavljeni račun se ponovno prijavite.
- Na namizju se ob postavitvi kazalnika nad vrstico računa ali s tipkovniškim poudarjanjem vrstice ikone za ukrepe prikažejo na prvotnem mestu glave. Na dotičnih napravah so ikone za ukrepe vedno vidne. Kliknite trikotnik spustnega seznama desno od računa in izberite »Odjava« za odjavo tega računa. Z klikom na ikono koša odstranite prikaz zapisa odjavljenega računa.
- »Odjava vseh« desno spodaj na seznamu odjavi vse račune na tej napravi, zapise pa ohrani. Po odjavi vseh se prikaže samo »Dodaj račun«.
- Če je računov veliko, seznam zavzame največ 40 % višine vidnega polja. Za brskanje uporabite kolesce miške, dotik ali povlečenje drsnika.
- Z klikom na »Dodaj račun« levo odprete obrazec za prijavo. Z klikom na puščico za nazaj zgoraj levo se vrnete na seznam računov. Če sta za registracijo ali ponastavitev na voljo dva načina, se puščica za nazaj v obrazcu najprej vrne na stran za izbiro, nato pa na prvotni način prijave. Ob preklopu s prijavo s SMS-jem na registracijo se ob vrnitvi ohrani mobilna številka, potrditvena koda pa se izpočisti.
- Gumbi za prijavo z računi tretjih ponudnikov so razporejeni v eno vrstico glede na razpoložljivo širino. Če prostora zmanjka, kliknite »Več načinov prijave« za razširitev plošče z ikonami. S smernimi tipkami izberite platformo in s tipko Enter se prijavite.
- Med prijavo z e-poštnim naslovom in prijavo z mobilno številko je mogoče preklopiti. Ob preklopu se e-poštni naslov oziroma mobilna številka ohranita, geslo in potrditvena koda pa se izbrišeta. Po uspešnem ponastavitvi gesla se uporabnik vrne na prijavo z geslom prek ustreznega kanala.
