# Autentificare, înregistrare și comutare între mai multe conturi

Executați `webc add Auth`; dacă este necesară și pagina de setări încorporată, executați `webc add UserConf`. Mai întâi legați interfața de gestionare a conturilor, apoi selectați ce metode de autentificare să activați. Adresa de e-mail, parola pentru telefon, SMS-ul și autorizarea prin terți pot fi activate independent.

Starea conturilor poate fi abonată independent. Formularul și lista de conturi se încarcă doar la deschiderea ferestrei de autentificare sau la montarea vizualizării încorporate; în timpul așteptării se afișează `Load`. După închiderea ferestrei pop-up, modulele care sosesc târziu nu vor fi montate.

## Inițializarea gestionării conturilor

Primii cinci parametri ai `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` sunt funcții furnizate de aplicație. În exemplu, `initSettings` este `init` din [UserConf](https://webc.site/zh/ui/UserConf). Al șaselea parametru este funcția de montare a paginii de setări; dacă este omis, punctul de acces la setări este ascuns. Al șaptelea parametru este adresa Markdown a acordului de utilizare. Dacă este necesar doar acordul, transmiteți `undefined` pentru al șaselea parametru.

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

## Setări cont

Menzia de operațiuni atât pentru contul curent, cât și pentru celelalte conturi autentificate poate afișa „Setări”. La clic, se deschide în același strat pop-up informațiile contului selectat, păstrând identitatea curentă autentificată. În colțul din stânga sus se revine la listă, iar butonul de închidere de dedesubt închide fereastra pop-up. Conturile deconectate nu au punct de acces la setări.

`settings(dom, uid, refresh, onBack)` montează și returnează funcția de dezmontare pe baza ID-ului utilizatorului. Pagina de setări personalizată apelează `onBack()` pentru a reveni la lista de conturi. După salvarea cu succes a informațiilor, se apelează `refresh()` pentru a actualiza lista de conturi. Folosind [UserConf](https://webc.site/zh/ui/UserConf), se pot adăuga în ordine avatarul, numele de utilizator, mai multe adrese de e-mail, mai multe numere de telefon, parola și câmpuri personalizate. În demonstrație se folosește codul de verificare `123456`, iar parola originală este `demo`. Modificările sunt păstrate doar pe pagina curentă.

## Ce se returnează la autentificare reușită

După autentificarea reușită prin e-mail și parolă, parolă pentru telefon, cod de verificare SMS sau cont terț, se returnează `[uid, name]`. Înregistrarea și autentificarea ulterioară, precum și comutarea contului, returnează de asemenea aceste două valori. `uid` este un ID de utilizator întreg pozitiv alocat de server, iar `name` este un șir de caractere reprezentând porecla. Interfața afișează porecla, dar operațiunile asupra contului folosesc întotdeauna `uid`.

- `loginEmail(email, password)` returnează la succes `[1, 'Mira']`.
- `loginPhone(phone, password)` și `loginSms(phone, code)` returnează ambele `[4, 'Noah']` atunci când se autentifică pe același cont.
- `authorize(type_id, uid)` returnează, de exemplu, `[1042, '林夏']` la autorizare reușită prin WeChat.

Acestea sunt date de demonstrație. Toate apelurile de retur ale backend-ului pot returna direct rezultatul sau un Promise care se rezolvă în acel rezultat. La autentificare reușită, serverul ar trebui să fi stabilit deja o sesiune; următoarea interogare `accountLi()` va putea citi același `uid` și `name`, iar starea acelui rând va fi `CURRENT`.

## Ce returnează lista de conturi

`accountLi()` returnează un tablou de rânduri de conturi, fiecare având formatul `[uid, name, state, method, account?, avatar?]`. În absența înregistrărilor, returnează `[]`. În caz de eșec al interogării, se aruncă o eroare, iar interfața oferă posibilitatea de a reîncerca.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` și `name` sunt identice cu cele din rezultatul autentificării. Fiecare utilizator are un singur rând. Când același număr de telefon trece de la autentificare cu parolă la cea cu SMS, se actualizează `method` al rândului existent.
- `state` indică starea contului. `CURRENT` (2) înseamnă contul curent, `SIGNIN` (1) înseamnă un alt cont deja autentificat, iar `EXITED` (0) înseamnă un cont deconectat. Poate exista cel mult un rând cu starea `CURRENT`.
- `method` este un număr corespunzător metodei de autentificare. E-mailul este `EMAIL` (1), parola pentru telefon este `PHONE` (5), iar SMS-ul este `SMS` (4). Pentru autentificarea prin terți, se completează direct cu ID-ul platformei din `setProvider`.
- `account` este un șir de caractere reprezentând adresa de e-mail sau numărul de telefon, folosit pentru afișarea în listă și completarea automată la reautentificare. Numerele de telefon păstrează prefixul de zonă și zeroul inițial. Când contul și porecla sunt identice, se afișează o singură dată.
- `avatar` este o adresă opțională a imaginii de [avatar](https://webc.site/zh/ui/Avatar). Pentru conturile terțe care au avatar, a cincea coloană se lasă șir vid; dacă nu există avatar, se poate încheia direct la a patra coloană. Dacă adresa nu este transmisă sau încărcarea eșuează, nu se afișează nici avatarul, nici prima literă a poreclei sau o imagine de rezervă. Avatarul se află la sfârșitul rândului, iar la conturile deconectate se afișează gri.

De exemplu, în `[1042, '林夏', CURRENT, 15]`, `1042` identifică utilizatorul, iar `15` identifică WeChat. Backend-ul returnează doar ID-ul platformei; lista și butonul de autentificare folosesc în comun numele platformei din `setProvider`, afișat ca „WeChat” în chineză și „WeChat” în engleză. Interfața nu afișează ID-ul utilizatorului sau ID-ul platformei.

## Comutare, deconectare și elimină

- `switchAccount(uid)` comută la un cont deja autentificat sau intră în contul curent; la succes, returnează `[uid, name]`.
- `signout(uid)` deconectează un cont; la succes, returnează `ACCEPTED`, păstrând rândul și schimbându-i starea în `EXITED`.
- `signoutAll()` deconectează toate conturile de pe dispozitiv; la succes, returnează `ACCEPTED`, păstrând toate înregistrările.
- `forget(uid)` elimină de pe server înregistrarea de afișare a unui cont deconectat din lista locală; la succes, returnează `ACCEPTED`. Utilizatorul îl poate autentifica din nou.

Valoarea lui `ACCEPTED` este `1`. Dacă operațiunile de mai sus sunt respinse, se returnează `REJECTED` (0); în caz de excepție a cererii, se aruncă o eroare. În timpul operațiunii, butonul afișează la locația sa animația [Load](https://webc.site/zh/ui/Load). După succes, lista este reîntrebată; în caz de eșec, se permite reîncercarea.

Închiderea ferestrei pop-up oprește doar așteptarea la nivel de interfață. Operațiunile deja trimise de autentificare, înregistrare, resetare a parolei, comutare, deconectare și eliminare vor continua să se execute. După ce modificarea sesiunii este finalizată cu succes, Auth va reîmprospăta lista de conturi la care încă sunt abonate alte tab-uri și va notifica celelalte tab-uri. Doar apelul de retur `send` pentru trimiterea codului de verificare primește un `AbortSignal`.

## Activarea opțională a metodelor de autentificare

Fiecare canal este configurat o singură dată. În caz de eșec al verificării autentificării se returnează `REJECTED` (0), dacă contul nu este înregistrat se returnează `NOT_REGISTERED` (-1), iar în caz de eroare a cererii se aruncă o excepție. Constantele sunt importate din `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` activează autentificarea prin e-mail și parolă.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` configurează în mod unificat autentificarea prin SMS și parolă de telefon.
- Pentru a folosi doar parola de telefon se poate apela `setSms(undefined, loginPhone)`. Pentru a folosi doar SMS se poate apela `setSms(loginSms, undefined, sendSms)`. Pagina de autentificare folosește [TabLine](https://webc.site/zh/ui/TabLine) pentru comutarea între canale. Când ambele metode de autentificare prin telefon sunt activate, comutarea se realizează prin [DropChoice](https://webc.site/zh/ui/DropChoice) din apropierea etichetei «Autentificare prin telefon». Titlul rămâne neschimbat, iar săgeata indică metoda curentă. Numărul de telefon este păstrat, parola și codul de verificare sunt șterse.
- O nouă configurare înlocuiește întregul canal. Apelarea `offEmail()`, `offSms()` sau `offProvider()` permite, respectiv, dezabonarea întregii game de callback-uri.

## Cod de țară pentru telefon

Autentificarea pe mobil cu parolă, autentificarea prin SMS, înregistrarea și resetarea parolei utilizează în comun [InputPhone](https://webc.site/zh/ui/InputPhone). Puteți introduce prefixul, numele regiunii sau codul regiunii din două litere pentru filtrare și puteți lipi numărul complet în câmpul pentru numărul de telefon mobil. La schimbarea metodei de autentificare sau a limbii interfeței, se păstrează numărul și prefixul deja introduse.

Auth apelează `setName('auth')` și salvează numărul de telefon mobil, prefixul și regiunea introduse cel mai recent în `webc:phone:auth` din localStorage pe acest dispozitiv. Datele sunt sincronizate între filele cu aceeași origine, fără a salva parole sau coduri de verificare. La reautentificarea cu un cont specificat, se completează prioritar acel cont. Dacă nu există nicio înregistrare, prefixul implicit este dedus pe baza limbii curente a interfeței. După golirea numărului de telefon mobil, prefixul este păstrat. Alte persoane care folosesc același dispozitiv pot vedea numerele salvate.

Toate callback-urile legate de telefon primesc un șir de caractere care include semnul plus și prefixul. De exemplu, dacă selectați +86 și introduceți `13800000000`, la trimitere se apelează `sendSms(SMS, '+8613800000000', signal)`, iar la verificare se apelează `loginSms('+8613800000000', '123456')`. Conturile din listă sunt completate tot în acest format. După schimbarea prefixului, codul de verificare este șters; la revenirea la numărul anterior, se poate continua numărătoarea inversă inițială pentru retrimitere.

## Înregistrare și resetarea parolei

E-mailul și telefonul mobil folosesc în comun următorul format de callback. `account` reprezintă adresa de e-mail sau numărul de telefon mobil al canalului curent, iar `code` este șirul codului de verificare, care păstrează zerourile de la început. Dacă verificarea eșuează, se returnează `REJECTED`; în cazul unei excepții a cererii, se aruncă o eroare.

- `send(kind, account, signal)` returnează cu succes numărul de secunde până la următoarea trimitere permisă. În demonstrație se returnează implicit `60`; în implementarea reală, se va folosi numărul de secunde returnat de server. `kind` poate fi `SMS` (4) pentru autentificare prin SMS, `SIGNUP` (2) pentru înregistrare sau `RESET` (3) pentru resetarea parolei. [InputCode](https://webc.site/zh/ui/InputCode) gestionează cronometrele separat în funcție de scop, canal și cont; butonul de trimitere este dezactivat în timpul trimiterii și pe durata numărătorii inverse.
- `reset(account, newPassword, code)` returnează `ACCEPTED` în caz de succes. Acest canal necesită configurarea atât a trimiterii codului de verificare, cât și a autentificării cu parolă. După finalizarea cu succes, se revine la pagina de autentificare cu parolă a acestui canal.
- `signup(account, name, password, code)` înregistrează și autentifică utilizatorul, returnând `[uid, name]` în caz de succes. Pentru acest canal trebuie configurată și trimiterea codului de verificare. Când autentificarea returnează `NOT_REGISTERED`, se poate accesa fluxul de înregistrare. Dacă este activată doar înregistrarea, se poate apela `setEmail(loginEmail, send, undefined, signup)`.
- La clic pe opțiunea de înregistrare sau de resetare a parolei, punctul de acces este determinat de canalele disponibile pentru operațiunea respectivă. Dacă sunt acceptate ambele, se alege mai întâi numărul de telefon sau adresa de e-mail; dacă este disponibil unul singur, datele se completează direct; dacă nu există niciun canal disponibil, punctul de acces se ascunde. După revenirea la pagina de selecție, adresa de e-mail și numărul de telefon se păstrează separat. Câmpul pentru parolă reutilizează [InputPassword](https://webc.site/zh/ui/InputPassword).
- Dacă este furnizat `agreementUrl`, sub butonul de înregistrare se afișează „Acordul de utilizare”. La clic, documentul se deschide prin [BoxMd](https://webc.site/zh/ui/BoxMd), iar `$LANG` din adresă este înlocuit cu limba curentă. După închiderea acordului, formularul inițial și numărătoarea inversă pentru codul de verificare se păstrează. Dacă adresa este omisă, întregul rând se ascunde.

## Autentificare prin terți

`setProvider(authorize, provider_li)` afișează platformele în ordinea listei. Funcția de callback pentru autorizare este `authorize(type_id, uid)`.

- La clic pe butonul unei platforme, `uid` este `0`. La reautorizarea unui cont deconectat, se transmite ID-ul numeric de utilizator din rândul respectiv, pentru a deosebi mai multe conturi de pe aceeași platformă.
- Autorizarea reușită returnează `[uid, name]`. De exemplu, după ce utilizatorul „Lin Xia” se autentifică prin WeChat, rândul principal afișează „Lin Xia”, iar rândul secundar afișează „WeChat”.
- Când utilizatorul anulează autorizarea, se execută direct `return` sau se returnează `null`. Fereastra pop-up păstrează pagina inițială, conținutul deja completat și mesajele inițiale, astfel încât operațiunea poate fi reîncercată. Doar returnarea explicită a `NOT_REGISTERED` declanșează accesarea fluxului de înregistrare conform configurației.
- ID-ul de tip al platformei trebuie să coincidă cu `method` din înregistrarea contului de pe server; se folosesc numere întregi pozitive, distincte între ele și diferite de valorile de la `1` la `5`.

```js
const offProvider = setProvider(authorize, [
  ['Cont de companie', 'CompanyLogin', 21],
  ['Parteneri', 'PartnerLogin', 22]
])
```

Fiecare rând are forma `[Nume afișat, nume de clasă CSS, ID de tip]`. Pictograma folosește o imagine de fundal SVG. Aceeași clasă se aplică atât butonului inline din [DropBar](https://webc.site/zh/ui/DropBar), cât și panoului pop-up din [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` furnizează o listă de exemple pentru nouă platforme și importă stilurile asociate. Puteți selecta, ordona și modifica ID-urile tipurilor în funcție de cerințele aplicației. Pentru personalizare completă, importați doar `setProvider` și furnizați propriile stiluri.

## Sesiune și sincronizare

- La prima abonare, `onAuth(renderUser, showError?)` interoghează contul, apoi transmite ID-ul utilizatorului curent și lista către `renderUser(uid, rows)`. Dacă nu există un cont curent, ID-ul este `0`. Dacă interogarea eșuează, se apelează doar `showError(error)`. Niciuna dintre cele două funcții callback nu trebuie să returneze o valoare.
- `setBroadcast('app:auth')` activează sincronizarea filelor din aceeași origine. Canalul trimite doar notificări de reîmprospătare, iar fiecare pagină interoghează contul separat. După ce aplicația modifică sesiunea în altă parte, apelați `await authRefresh()`. Apelul așteaptă finalizarea reîmprospătării curente, iar lista este transmisă prin `onAuth`.
- `init`, `onAuth` și fiecare `setXxx` returnează câte o funcție independentă de curățare. La părăsirea paginii, apelați `offWatch()` pentru a anula abonarea. La schimbarea aplicației, apelați `offAccounts()`, `offEmail()` etc. pentru a elibera configurația.
- Pentru o instanță de autentificare izolată, utilizați exportul numit `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` returnează tabloul de funcții callback pentru canalul respectiv, `providerLi()` returnează `[funcția de autorizare, lista platformelor]`, `renderAvatar` randează avatarul contului, iar `phone_name` este numele ciornei pentru numărul de telefon. Se returnează `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` pentru instanța independentă; exportul implicit al modulului și `setEmail`, `setSms`, `setProvider` utilizează în comun instanța la nivel de aplicație.

## Ferestre pop-up și încorporare

`authOpen(dom?)` este deja asociat cu [Box](https://webc.site/zh/ui/Box) și se montează implicit pe nodul rădăcină al paginii. Returnează `[uid, name]` după o autentificare sau comutare reușită și `false` la închidere, anulare sau dacă inițializarea nu a avut loc încă. După închidere, focalizarea este restabilită. Pentru a închide manual fereastra pop-up la descărcarea paginii, puteți apela `const [result, close] = authDialog(dom)`, apoi utilizați `await result` pentru a obține același rezultat.

Pentru încorporare, utilizați exportul implicit `Auth`. Montați componenta apelând `const unmount = Auth(dom, onDone)`; la succes, se execută funcția callback opțională `onDone([uid, name])`. La părăsirea paginii, apelați `unmount()`.

## Afișarea automată a ferestrei când o cerere necesită autentificare

Rulați `webc add api` și executați [init(url)](https://webc.site/zh/ui/api) în punctul de intrare al aplicației. Configurația implicită gestionează `NeedSignin` prin [Auth.hix](https://webc.site/zh/ui/Auth.hix). Cererile concurente folosesc aceeași fereastră pop-up, iar fiecare cerere își păstrează eroarea inițială. După autentificare, logica aplicației decide dacă se reia cererea. Dacă utilizați doar caseta de autentificare independentă, nu este necesară configurarea RPC.

Când legați RPC-ul de autentificare generat la interfața contului, păstrați valoarea returnată inițială. Interfața de autentificare trebuie să permită apeluri din partea vizitatorilor.

```js
setEmail(loginRpc)
```

## Conturi și parole demonstrative

Demonstrația nu se conectează la servicii reale; nu introduceți parole reale. Faceți clic pe „Resetează demonstrația” pentru a restabili conturile inițiale.

- Mira · `mira@example.com` · Parolă `demo` · Cont curent
- Kai · `kai@example.com` · Parolă `demo` · Conectat; faceți clic pentru a comuta
- Alex · `demo@example.com` · Parolă `demo` · Deconectat; faceți clic pentru a vă reconecta
- Pe pagina de autentificare prin e-mail, introduceți `new@example.com` și orice parolă demonstrativă; după trimitere, selectați „Înregistrare prin e-mail”. Adresa de e-mail este completată în prealabil, iar pseudonimul și parola pot fi alese de dvs. Pentru autentificarea prin telefon, selectați +86 și introduceți `13800000000`, cu parola `demo`; puteți comuta și la autentificarea prin SMS. Codul demonstrativ de verificare pentru înregistrare, resetarea parolei și autentificarea prin SMS este `123456`. În timpul trimiterii se afișează doar animația Load; butonul de trimitere este dezactivat în timpul trimiterii și pe durata numărătorii inverse de 60 de secunde pentru retrimitere. După trimiterea reușită, butonul afișează „Codul de verificare a fost trimis” și numărul de secunde rămase, iar câmpul de introducere poate fi completat în continuare.
- Autentificarea cu conturi terțe este disponibilă prin Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab și Facebook. Faceți clic pe săgeata derulantă pentru a încerca mai multe metode de autentificare. Utilizatorul demonstrativ WeChat este „Lin Xia”. Schimbarea limbii modifică doar numele afișate ale platformelor. Toate autorizările sunt simulate local.

## Sincronizarea între mai multe file

Deschideți două pagini demonstrative în același browser și deschideți lista de conturi în fiecare dintre ele. În prima pagină, comutați la Kai; contul curent din a doua pagină va fi sincronizat și mutat în partea de sus. Încercați apoi deconectarea sau eliminarea unui cont. Formularele de autentificare și înregistrare aflate în curs de completare își păstrează datele introduse.

Demonstrația simulează backend-ul prin stocarea locală din aceeași origine; lista de conturi partajează doar ID-ul numeric, starea de autentificare și metoda de autentificare. Numărul de telefon utilizează separat `webc:phone:auth-demo` și poate fi șters făcând clic pe „Resetează demonstrația”. Pseudonimul și parola sunt stocate doar în memoria paginii curente, iar celelalte pagini afișează conturile create local ca „Utilizator demonstrativ”. La integrarea în producție, utilizați `setBroadcast` pentru a configura canalul de difuzare.

## Autentificare și gestionarea conturilor

- Contul curent este întotdeauna primul. Faceți clic pe rândul contului sau pe săgeata spre dreapta pentru a accesa acel cont. Faceți clic pe un cont deconectat pentru a vă reconecta.
- Pe desktop, când treceți cursorul peste rândul unui cont sau îl focalizați cu tastatura, butoanele de acțiune apar în poziția avatarului. Pe dispozitivele cu ecran tactil, butoanele de acțiune sunt întotdeauna vizibile. Faceți clic pe triunghiul derulant din dreapta contului și selectați „Deconectare” pentru a vă deconecta de la acel cont. Faceți clic pe coșul de gunoi pentru a elimina înregistrarea afișată a unui cont deconectat.
- Opțiunea „Deconectare de la toate” din dreapta, sub listă, deconectează toate conturile de pe acest dispozitiv, păstrând înregistrările. După deconectarea tuturor conturilor, se afișează doar „Adăugare cont”.
- Când există multe conturi, lista ocupă cel mult 40% din înălțimea viewport-ului; puteți derula cu rotița mouse-ului, prin gesturi tactile sau trăgând bara de derulare.
- Faceți clic pe „Adăugare cont” din stânga pentru a deschide formularul de autentificare și pe săgeata de revenire din colțul din stânga sus pentru a reveni la lista de conturi. Când există două metode de înregistrare sau resetare, săgeata de revenire a formularului revine mai întâi la pagina de selecție, apoi la metoda inițială de autentificare. După trecerea de la autentificarea prin SMS la înregistrare, revenirea păstrează numărul de telefon și șterge codul de verificare.
- Butoanele de autentificare prin terți sunt aranjate pe un singur rând, în funcție de lățimea disponibilă. Când spațiul este insuficient, faceți clic pe „Mai multe metode de autentificare” pentru a extinde panoul de pictograme, selectați platforma cu tastele săgeți și apăsați Enter pentru autentificare.
- Autentificarea prin e-mail și cea prin număr de telefon pot fi comutate. La comutare, e-mailul și numărul de telefon sunt păstrate, iar parola și codul de verificare sunt șterse. După resetarea cu succes a parolei, utilizatorul este redirecționat către ecranul de autentificare cu parolă al canalului corespunzător.
