# Prijava, registracija i prebacivanje između više računa

Pokrenite `webc add Auth`, a ako vam je potrebna ugrađena stranica s postavkama, pokrenite i `webc add UserConf`. Najprije povežite sučelje za upravljanje računima, a zatim odaberite koje načine prijave želite omogućiti. E-pošta, lozinka za mobitel, SMS i autorizacija putem treće strane mogu se uključiti neovisno.

Stanje računa može se zasebno pretplaćivati. Obrazac i popis računa učitavaju se tek nakon otvaranja prozora za prijavu ili ugrađivanja ugrađenog pogleda, a tijekom čekanja prikazuje se `Load`. Nakon zatvaranja skočnog prozora zakašnjeli moduli neće se ugrađivati.

## Inicijalizacija upravljanja računima

Prvih pet parametara funkcije `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` jesu funkcije koje pruža aplikacija. U primjeru je `initSettings` funkcija `init` iz [UserConf](https://webc.site/zh/ui/UserConf). Šesti parametar jest funkcija za ugrađivanje stranice s postavkama; ako se izostavi, ulaz u postavke bit će skriven. Sedmi parametar jest adresa Markdown dokumenta s korisničkim ugovorom. Ako je potreban samo ugovor, kao šesti parametar proslijedite `undefined`.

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

## Postavke računa

U izbornicima s radnjama za trenutačni račun i ostale prijavljene račune može se prikazati stavka „Postavke". Klikom se u istom skočnom prozoru otvaraju podaci odabranog računa, uz zadržavanje trenutačnog prijavljenog identiteta. U gornjem lijevom kutu vraća se na popis, a gumb za zatvaranje dolje prekida prikaz skočnog prozora. Odjavljeni računi nemaju ulaz u postavke.

`settings(dom, uid, refresh, onBack)` ugrađuje postavke prema ID-u korisnika i vraća funkciju za uklanjanje. Prilagođena stranica s postavkama poziva `onBack()` kako bi se vratila na popis računa. Nakon uspješnog spremanja podataka pozove se `refresh()` radi ažuriranja popisa računa. Uz [UserConf](https://webc.site/zh/ui/UserConf) mogu se redom dodati profilna slika, korisničko ime, više adresa e-pošte, više brojeva mobitela, lozinka i prilagođena polja. U demonstraciji se koristi potvrda `123456`, a izvorna lozinka je `demo`. Promjene ostaju samo na trenutačnoj stranici.

## Što se vraća nakon uspješne prijave

Nakon uspješne prijave putem e-pošte i lozinke, mobitela i lozinke, SMS potvrde ili treće strane, vraća se `[uid, name]`. Registracija s prijavom i prebacivanje između računa također vraćaju te dvije vrijednosti. `uid` je pozitivan cijelobrojni ID korisnika koji dodjeljuje poslužitelj, a `name` je niz koji predstavlja nadimak. Sučelje prikazuje nadimak, dok se za radnje s računom uvijek koristi `uid`.

- `loginEmail(email, password)` nakon uspješne prijave vraća `[1, 'Mira']`.
- `loginPhone(phone, password)` i `loginSms(phone, code)` prilikom prijave na isti račun vraćaju `[4, 'Noah']`.
- `authorize(type_id, uid)` nakon uspješne autorizacije putem WeChata, primjerice, vraća `[1042, '林夏']`.

Navedeni su podaci iz demonstracije. Svi pozivi natrag s poslužitelja mogu izravno vratiti rezultat ili Promise koji se razrješava na taj rezultat. Nakon uspješne prijave poslužitelj bi već trebao uspostaviti sesiju, pa sljedeći poziv `accountLi()` može pročitati iste `uid` i `name`, a stanje tog retka bit će `CURRENT`.

## Što vraća popis računa

`accountLi()` vraća niz retaka računa, od kojih svaki ima format `[uid, name, state, method, account?, avatar?]`. Ako nema zapisa, vraća se `[]`. Ako upit ne uspije, baca se pogreška, a sučelje omogućuje ponovni pokušaj.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` i `name` podudaraju se s vrijednostima iz rezultata prijave. Svaki korisnik ima jedan redak. Kada se isti broj mobitela prebaci s prijave lozinkom na prijavu SMS-om, ažurira se `method` u izvornom retku.
- `state` označava stanje računa. `CURRENT` (2) označava trenutačni račun, `SIGNIN` (1) druge prijavljene račune, a `EXITED` (0) odjavljene račune. Najviše jedan redak može biti trenutačni račun.
- `method` je numerički kod načina prijave. E-pošta je `EMAIL` (1), lozinka za mobitel `PHONE` (5), a SMS `SMS` (4). Kod prijave putem treće strane izravno se upisuje ID platforme iz `setProvider`.
- `account` je niz koji predstavlja adresu e-pošte ili broj mobitela i koristi se za prikaz u popisu te za ponovno ispunjavanje podataka pri ponovnoj prijavi. Kod brojeva mobitela zadržavaju se pozivni broj i vodeća nula. Ako su račun i nadimak isti, prikazuje se samo jednom.
- `avatar` je neobavezna adresa slike [profilne slike](https://webc.site/zh/ui/Avatar). Kod računa treće strane koji imaju profilnu sliku, peti se stupac ispunjava praznim nizom, a ako je nema, redak se može završiti odmah nakon četvrtog stupca. Ako adresa nije proslijeđena ili slika ne može biti učitana, ne prikazuju se ni profilna slika, ni početno slovo nadimka, ni zamjenska slika. Profilna slika nalazi se na kraju retka, a kod odjavljenih računa prikazuje se sivom bojom.

Primjerice, u `[1042, 'Lin Xia', CURRENT, 15]` vrijednost `1042` označava korisnika, a `15` platformu WeChat. Poslužitelj vraća samo ID platforme, dok popis i gumb za prijavu zajednički koriste naziv platforme iz `setProvider`: u kineskoj lokalizaciji prikazuje se kineski naziv (WeChat), a u engleskoj „WeChat". Sučelje ne prikazuje ID korisnika ni ID platforme.

## Prebacivanje, odjava i uklanjanje

- `switchAccount(uid)` prebacuje na prijavljeni račun ili otvara trenutačni račun, a nakon uspješnog izvršenja vraća `[uid, name]`.
- `signout(uid)` odjavljuje jedan račun, a nakon uspješnog izvršenja vraća `ACCEPTED`, zadržava redak i mijenja mu stanje na `EXITED`.
- `signoutAll()` odjavljuje sve račune na uređaju, a nakon uspješnog izvršenja vraća `ACCEPTED` i zadržava sve zapise.
- `forget(uid)` uklanja s poslužitelja prikazne zapise odjavljenih računa iz lokalnog popisa, a nakon uspješnog izvršenja vraća `ACCEPTED`. Korisnik se i dalje može ponovno prijaviti.

Vrijednost `ACCEPTED` je `1`. Ako se navedene radnje odbiju, vraća se `REJECTED` (0), a pri iznimkama u zahtjevu baca se pogreška. Tijekom izvršavanja radnji na mjestu gumba prikazuje se animacija [Load](https://webc.site/zh/ui/Load). Nakon uspješnog izvršenja popis se ponovno upituje, a u slučaju neuspjeha omogućuje se ponovni pokušaj.

Zatvaranje skočnog prozora samo prekida čekanje u sučelju. Već predane radnje prijave, registracije, ponovnog postavljanja lozinke, prebacivanja, odjave i uklanjanja nastavljaju se izvršavati. Nakon uspješne promjene sesije Auth osvježava popis računa kojem se još uvijek pretplaćuje te obavještava druge kartice. Jedino povratni poziv `send` za slanje potvrde prima `AbortSignal`.

## Omogućavanje načina prijave prema potrebi

Svaki kanal se konfigurira jednom. Neuspjela provjera prijave vraća `REJECTED` (0), neregistrirani račun vraća `NOT_REGISTERED` (-1), iznimke zahtjeva bacaju pogrešku. Sve konstante uvoze se iz `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` omogućuje prijavu e-mailom i lozinkom.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` jedinstveno konfigurira prijavu SMS porukom i telefonom s lozinkom.
- Za samo telefonsku lozinku pozovite `setSms(undefined, loginPhone)`. Za samo SMS pozovite `setSms(loginSms, undefined, sendSms)`. Stranica za prijavu koristi [TabLine](https://webc.site/zh/ui/TabLine) za promjenu kanala. Kada su oba telefonska načina prijave aktivna, promjena se vrši putem [DropChoice](https://webc.site/zh/ui/DropChoice) pored oznake "Prijava telefonom". Naslov ostaje nepromijenjen, strelica označava trenutni način. Broj telefona se zadržava, lozinka i kod za provjeru se brišu.
- Ponovna konfiguracija zamjenjuje cijeli kanal. Pozivanjem `offEmail()`, `offSms()` ili `offProvider()` mogu se odvojeno odjaviti odgovarajući skupovi poziva.

## Telefonski pozivni brojevi

Telefonska prijava s lozinkom, SMS prijava, registracija i poništavanje lozinke dijele [InputPhone](https://webc.site/zh/ui/InputPhone). Može se unijeti pozivni broj, naziv regije ili dvosifna regionalna oznaka za filtriranje, ili zalijepiti kompletan broj u polje za broj telefona. Kod promjene načina prijave ili jezka sučelja uneseni broj i pozivni broj se zadržavaju.

Auth poziva `setName('auth')` i sprema posljednje uneseni broj telefona, pozivni broj i regiju u lokalni ključ `localStorage` `webc:phone:auth`. Podaci se sinkroniziraju između kartica istog izvora; lozinka i kodovi za provjeru se ne spremaju. Pri ponovnoj prijavi odredjenog računa prioritetno se popunjava taj račun. Ako nema zapisa, zadani pozivni broj pretpostavlja se prema trenutnom jeziku sučelja. Očistivanjem broja telefona pozivni broj se zadržava. Ostali korisnici na zajedničkom uređaju mogu vidjeti spremljene brojeve.

Svi telefonski pozivi primate niske s plusom i pozivnim brojem. Na primjer, odabirom +86 i unosom `13800000000` pri slanju se pozove `sendSms(SMS, '+8613800000000', signal)`, a pri provjeri `loginSms('+8613800000000', '123456')`. Popis računa također se popunjava u tom formatu. Promjenom pozivnog broja briše se kod za provjeru; povratkom na originalni broj nastavlja se prethodno odzračavanje za ponovno slanje.

## Registracija i poništavanje lozinke

E-mail i telefon dijele sljedeći format poziva. `account` je e-mail ili broj telefona za trenutni kanal, `code` je niska koda za provjeru s očuvanim vodećim nulama. Neuspjela provjera vraća `REJECTED`, iznimke zahtjeva bacaju pogrešku.

- `send(kind, account, signal)` pri uspjehu vraća broj sekundi do sljedećeg dozvoljenog slanja. Demo zadano vraća `60`; u produkcijskom priključku vrijedi broj sekundi koji poslužitelj vrati. `kind` je SMS prijava `SMS` (4), registracija `SIGNUP` (2) ili poništavanje lozinke `RESET` (3). [InputCode](https://webc.site/zh/ui/InputCode) prati vrijeme zasebno po namjeni, kanalu i računu; gumb za slanje onemogućen je tijekom slanja i tijekom odzračavanja.
- `reset(account, newPassword, code)` pri uspjehu vraća `ACCEPTED`. Za taj kanal potrebno je istovremeno konfigurirati slanje koda za provjeru i prijavu lozinkom. Nakon uspješnog poništavanja vraća se na stranicu prijave lozinkom za taj kanal.
- `signup(account, name, password, code)` registrira i prijava; pri uspjehu vraća `[uid, name]`. Za taj kanal potrebno je istovremeno konfigurirati slanje koda za provjeru. Ako prijava vraća `NOT_REGISTERED`, može se prijeći na postupak registracije. Ako je aktivna samo registracija, može se pozvati `setEmail(loginEmail, send, undefined, signup)`.
- Pritiskom na registraciju ili poništavanje lozinke ulazna točka određuje se prema kanalima dostupnima za tu operaciju. Ako se podržavaju oba, prvo se bira broj telefona ili e-mail; ako samo jedan, podaci se unose izravno; ako nema dostupnog kanala, ulazna točka se sakrije. Povratkom na stranicu odabira e-mail i broj telefona se zasebno zadržavaju. Polje za lozinku ponovno koristi [InputPassword](https://webc.site/zh/ui/InputPassword).
- Ako se pruži `agreementUrl`, ispod gumba za registraciju prikazuje se "Ugovor o korištenju". Pritiskom se dokument otvara putem [BoxMd](https://webc.site/zh/ui/BoxMd), a `$LANG` u adresi zamjenjuje se trenutnim jezikom. Zatvaranjem ugovora izvorni obrazac i odzračavanje koda za provjeru se zadržavaju. Ako se adresa izostavi, cijeli red se sakrije.

## Prijava putem trećih strana

`setProvider(authorize, provider_li)` prikazuje platforme u redoslijedu popisa. Poziv za ovlaštenje je `authorize(type_id, uid)`.

- Pritiskom na gumb platforme `uid` je `0`. Pri ponovnom ovlaštenju odjavljenog računa prenosi se brojčani korisnički ID te stavke kako bi se razlikovali više računa na istoj platformi.
- Uspješno ovlaštenje vraća `[uid, name]`. Na primjer, nakon prijave korisnika "Lin Xia" putem WeChata, glavni red prikazuje "Lin Xia", a podređeni red "WeChat".
- Ako korisnik poništi ovlaštenje, izravno se vrati `return` ili `null`. Dialog zadržava izvornu stranicu, uneseni sadržaj i izvornu obavijest; može se pokušati ponovno. Tek izričiti povratak `NOT_REGISTERED` pokreće postupak registracije prema konfiguraciji.
- ID tipa platforme usklađen je s `method` u zapisu računa na poslužitelju; koriste se međusobno različiti pozitivni cijeli brojevi koji izbjegavaju raspon od `1` do `5`.

```js
const offProvider = setProvider(authorize, [
  ['Račun tvrtke', 'CompanyLogin', 21],
  ['Partner', 'PartnerLogin', 22]
])
```

Svaki red je `[naziv za prikaz, CSS razred, ID tipa]`. Ikone koriste SVG pozadinsku sliku. Isti razred primjenjuje se istovremeno na gumb u retku [DropBar](https://webc.site/zh/ui/DropBar) i na skočni panel [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` pruža popis primjera za devet platformi i uvozi pripadajuće stilove. Možete odabrati, razvrstati i izmijeniti ID-jeve vrsta prema poslovnoj potrebi. Za potpuno prilagodljivanje dovoljno je uvesti `setProvider` i opredijeliti vlastite stilove.

## Sesija i sinhronizacija

- `onAuth(renderUser, showError?)` upituje račun pri prvoj pretplati, a zatim ID trenutnog korisnika i popis proslijeđuje u `renderUser(uid, rows)`. Ako nema trenutnog računa, ID je `0`. Neuspjeli upit poziva samo `showError(error)`. Nijedna od dviju povratnih funkcija ne zahtijeva povratnu vrijednost.
- `setBroadcast('app:auth')` uključuje sinhronizaciju kartica s istim izvorištem. Kanal šalje samo obavijesti o osvježavanju, a svaka stranica sama upituje račune. Nakon što aplikacija drugdje izmjeni sesiju, pozovite `await authRefresh()`. Čeka da se ovo osvježavanje završi, a popis se isporučuje kroz `onAuth`.
- `init`, `onAuth` i svaki `setXxx` vraćaju neovisnu funkciju za čišćenje. Pri odlasku s stranice pozovite `offWatch()` za otpredu pretplate. Pri prebacivanju aplikacije pozovite `offAccounts()`, `offEmail()` i sl. za oslobađanje konfiguracije.
- Za izolirani prijavni primjerak koristite imenovani izvoz `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` vraća polje povratnih funkcija za taj kanal, `providerLi()` vraća `[funkcija za ovlaštenje, popis platformi]`, `renderAvatar` iscrtava avatar računa, a `phone_name` je naziv nacrta broja telefona. Vraća `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` neovisnog primjerka; zadani izvoz modula na razini aplikacije dijele `setEmail`, `setSms` i `setProvider`.

## Dijaloški prozori i ugrađeni prikaz

`authOpen(dom?)` vezano je uz [Box](https://webc.site/zh/ui/Box), a zadano se montira na korijenski čvor stranice. Uspješan prijav ili promjena računa vraća `[uid, name]`; zatvaranje, opoziv ili neinitijalizirano stanje vraća `false`. Nakon zatvaranja fokus se vraća. Za ručno zatvaranje dijaloškog prozora pri uklanjanju stranice pozovite `const [result, close] = authDialog(dom)` i koristite `await result` za isti rezultat.

Za ugrađeni prikaz koristite zadani izvoz `Auth`. Pozovite `const unmount = Auth(dom, onDone)` za montažu; na uspjehu se izvršava opcijska povratna funkcija `onDone([uid, name])`. Pri odlasku s stranice pozovite `unmount()`.

## Automatsko otvaranje pri zahtjevu prijave

Pokrenite `webc add api` i izvršite [init(url)](https://webc.site/zh/ui/api) na ulaznoj točki aplikacije. Zadana konfiguracija obrađuje `NeedSignin` putem [Auth.hix](https://webc.site/zh/ui/Auth.hix). Konkurentni zahtjevi dijele jedan dijaloški prozor, a svaki zadržava svoju izvornu grešku. Nakon prijave poslovna logika odlučuje treba li ponoviti. Koriste li se samo neovisni okvir za prijavu, RPC se ne treba konfigurirati.

Kod vezanja generiranog login RPC-a na sučelje računa zadržite izvornu povratnu vrijednost. Sučelje za prijavu trebalo bi dopustiti pozive gostu.

```js
setEmail(loginRpc)
```

## Demo računi i lozinke

Demo nije povezan s stvarnim uslugama; ne upisujte prave lozinke. Klikom na 「Poništi demo」 vraćate početni račun.

- Mira · `mira@example.com` · lozinka `demo` · trenutni račun
- Kai · `kai@example.com` · lozinka `demo` · prijavljen, klik za promjenu
- Alex · `demo@example.com` · lozinka `demo` · odjavljen, klik za ponovnu prijavu
- Na stranici za prijavu e-poštom upišite `new@example.com` i bilo koju demo lozinku, pošaljite, a zatim odaberite 「Registracija e-poštom」; e-pošta je već upisana, nadimak i lozinku određujete sami. Za prijavu mobitelom odaberite +86 i upišite `13800000000`, lozinka `demo`; možete i prebaciti se na SMS prijavu. Demo kodi za provjeru za registraciju, ponovno postavljanje lozinke i SMS prijavu svi su `123456`. Tijekom slanja prikazuje se samo Load animacija, a gumb za slanje onemogućen je tijekom slanja i unutar 60-sekundnog odbrojavanja za ponovno slanje. Nakon uspješnog slanja unutar gumba prikazuje se 「Kod za provjeru poslan」 i preostali broj sekundi; polje za unos može se i dalje ispuniti.
- Prijave trećih strana dostupne su za Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab i Facebook. Kliknite na strelicu spuštnog izbornika za više načina prijave. WeChat demo korisnik je «Lin Xia». Promjena jezika mijenja samo prikazni naziv platforme. Sva ovlaštenja su lokalne simulacije.

## Sinhronizacija više kartica

U istom pregledniku otvorite dvije demo stranice i u svakoj otvorite popis računa. Na prvoj stranici prebacite se na Kai; trenutni račun na drugoj stranici automatski se pomiče na vrh. Pokušajte i odjavu ili uklanjanje računa. Popunjavanje prijava i registracijskih obrazaca zadržava upisane podatke.

Demo simulira pozadinski sustav lokalnom pohranom na istom izvorištu; popis računa dijeli samo numerički ID, status prijave i način prijave. Broj telefona koristi zasebno `webc:phone:auth-demo`; klikom na 「Poništi demo」 briše se. Nadimci i lozinke čuvaju se samo u memoriji trenutne stranice, a ostale stranice samostalno kreirane račune prikazuju kao 「Demo korisnik」. Za produkcijsku uporabu koristite `setBroadcast` za postavljanje kanala za emitiranje.

## Prijava i upravljanje računima

- Trenutni račun uvijek je na prvom mjestu. Klikom na redak računa ili strelicu desno ulazite u taj račun. Klikom na odjavljeni račun možete se ponovno prijaviti.
- Na računalu, lebdenjem ili fokusiranjem tipkovnicom na redak računa, gumbi za radnje prikazuju se na mjestu avatara. Na uređajima s dodirnim ekranom gumbi za radnje uvijek su vidljivi. Kliknite trokut spuštnog izbornika desno od računa i odaberite 「Odjava」 za odjavu s tog računa. Klik na ikonu koša za otpad uklanja zapis prikaza odjavljenog računa.
- Gumb 「Odjava svih」 u donjem desnom kutu popisa odjavljuje sve račune s ove stanice i zadržava zapise. Nakon odjave svih računa prikazuje se samo 「Dodaj račun」.
- Kada ima više računa, popis zauzima najviše 40 % visine vidljivog područja; pregled je moguć kolutom za kotrljanje, dodirivanjem ili povlačenjem klizne trake.
- Klikom na 「Dodaj račun」 s lijeve strane ulazite u obrazac za prijavu; klikom na strelicu za povratak u gornjem lijevom kutu vraćate se na popis računa. Ako registracija ili resetiranje imaju dvije opcije, strelica za povratak u obrascu prvo vraća na stranicu za odabir, zatim natrag na izvorni način prijave. Povratak iz SMS prijave na registraciju zadržava broj telefona i briše kod za provjeru.
- Gumbi za prijavu trećih strana raspoređeni su u red prema dostupnoj širini. Kad nema dovoljno prostora, klikom na «Više načina prijave» otvara se panel s ikonicama; strelicama na tipkovnici odaberite platformu i pritisnite Enter za prijavu.
- Prijava putem e-pošte i prijava putem mobitela mogu se međusobno prebacivati. Kod prelaska zadržavaju se e-pošta i mobitelov broj, a lozinka i verifikacijski kod brišu se. Nakon uspješnog resetiranja lozinke, vraća se na prijavu lozinkom putem odgovarajućeg kanala.
