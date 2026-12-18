# Login, registrering og skift mellem flere konti

Kør `webc add Auth`. Hvis du ønsker en indbygget indstillingsside, skal du derefter køre `webc add UserConf`. Bind først kontoadministrationsgrænsefladen til, og vælg derefter, hvilke loginmetoder der skal åbnes. E-mail, mobiladgangskode, SMS og tredjepartsautorisering kan alle aktiveres uafhængigt.

Kontostatus kan abonneres på uafhængigt. Formularen og kontolisten indlæses kun, når loginvinduet åbnes eller den indlejrede visning monteres. Mens der ventes, vises `Load`. Når popupvinduet lukkes, monteres forsinkede moduler ikke.

## Initialisering af kontoadministration

De første fem parametre i `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` er funktioner leveret af applikationen. I eksemplet er `initSettings` `init` fra [UserConf](https://webc.site/zh/ui/UserConf). Den sjette parameter er en monteringfunktion til indstillingssiden; hvis den udelades, skjules adgangspunktet til indstillinger. Den syvende parameter er adressen til brugeroverenskomsten i Markdown. Hvis kun overenskomsten skal angives, skal den sjette parameter sættes til `undefined`.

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

## Kontoindstillinger

Handlingsmenuerne for den aktuelle konto og andre loggede konti kan alle vise «Indstillinger». Når der klikkes, åbnes den valgte kontos oplysninger i det samme popupvindue, mens den aktuelle loggede identitet bevares. Øverst til venstre vendes tilbage til listen, og lukkeknappen nederst afslutter popupvinduet. Afbudte konti har ingen adgang til indstillinger.

`settings(dom, uid, refresh, onBack)` monterer efter bruger-ID og returnerer en afinstalleringsfunktion. En brugerdefineret indstillingsside kalder `onBack()` for at vende tilbage til kontolisten. Når oplysningerne er gemt med succes, kaldes `refresh()` for at opdatere kontolisten. Med [UserConf](https://webc.site/zh/ui/UserConf) kan avatar, brugernavn, flere e-mailadresser, flere mobilnumre, adgangskode og brugerdefinerede felter tilføjes i rækkefølge. I demonstrationen bruges bekræftelseskoden `123456`, og den oprindelige adgangskode er `demo`. Ændringer bevares kun på den aktuelle side.

## Hvad returneres ved succesfuld login?

Efter succesfuld login med e-mail og adgangskode, mobiladgangskode, SMS-bekræftelseskode eller tredjepart returneres `[uid, name]`. Også ved registrering efterfulgt af login og ved skift mellem konti returneres disse to værdier. `uid` er et positivt heltal, som serveren tildeler som bruger-ID, og `name` er en streng med brugernavnet. Grænsefladen viser brugernavnet, mens alle kontooperationer altid bruger `uid`.

- `loginEmail(email, password)` returnerer ved succes `[1, 'Mira']`.
- `loginPhone(phone, password)` og `loginSms(phone, code)` returnerer begge `[4, 'Noah']`, når de logger den samme konto ind.
- `authorize(type_id, uid)` returnerer eksempelvis `[1042, '林夏']`, når WeChat-autoriseringen lykkes.

Ovenstående er demodata. Alle backend-tilbagekald kan returnere resultatet direkte eller returnere en Promise, der løses til dette resultat. Når loginet lykkes, bør serveren allerede have oprettet en session, så næste forespørgsel med `accountLi()` kan læse de samme `uid` og `name`, og statussen for den pågældende række er `CURRENT`.

## Hvad returneres for kontolisten?

`accountLi()` returnerer en array af kontorækker, hvor hver række har formatet `[uid, name, state, method, account?, avatar?]`. Hvis der ikke findes nogen poster, returneres `[]`. Hvis forespørgslen mislykkes, udløses en fejl, og grænsefladen tilbyder at prøve igen.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` og `name` stemmer overens med loginresultatet. Hver bruger vises på én række. Når det samme mobilnummer skifter fra adgangskode- til SMS-login, opdateres den oprindelige ræks `method`.
- `state` angiver kontostatus. `CURRENT` (2) er den aktuelle konto, `SIGNIN` (1) er andre loggede konti, og `EXITED` (0) er afbudte konti. Der kan højst være én aktuell konto.
- `method` er et numerisk kode for loginmetoden. E-mail er `EMAIL` (1), mobiladgangskode er `PHONE` (5), og SMS er `SMS` (4). Ved tredjepartslogin angives platform-ID'et direkte fra `setProvider`.
- `account` er en streng med e-mailadressen eller mobilnummeret, der bruges til visning i listen og til autofyldning ved genlogin. Mobilnumre bevares med landskode og eventuelle indledende nuller. Hvis kontoen og brugernavnet er identiske, vises de kun én gang.
- `avatar` er en valgfri adresse til et [avatarbillede](https://webc.site/zh/ui/Avatar). Hvis en tredjepartskonto har et avatarbillede, efterlades den femte kolonne tom; hvis der ikke er avatarbillede, kan rækken afsluttes direkte efter den fjerde kolonne. Hvis der ikke angives adresse, eller indlæsningen mislykkes, vises hverken avatarbillede, det første tegn i brugernavnet eller en pladsholder. Avatarbilledet placeres i slutningen af rækken, og avatarbilleder for afbudte konti vises i gråt.

I `[1042, 'Lin Xia', CURRENT, 15]` identificerer `1042` f.eks. brugeren, og `15` identificerer WeChat. Backend'en returnerer kun platform-ID'et, og listen og login-knappen deler platformnavnet fra `setProvider`; på kinesisk vises »Weixin«, og på engelsk vises »WeChat«. Hverken bruger-ID'et eller platform-ID'et vises i brugergrænsefladen.

## Skift, afbud og fjernelse

- `switchAccount(uid)` skifter til en loggede konto eller går til den aktuelle konto, og returnerer ved succes `[uid, name]`.
- `signout(uid)` logger én konto ud og returnerer ved succes `ACCEPTED`. Rækken bevares, men status ændres til `EXITED`.
- `signoutAll()` logger alle konti på enheden ud og returnerer ved succes `ACCEPTED`. Alle poster bevares.
- `forget(uid)` fjerner visningen af afbudte konti fra enhedens lokale liste på serveren og returnerer ved succes `ACCEPTED`. Brugeren kan stadig logge ind igen.

Værdien for `ACCEPTED` er `1`. Hvis ovenstående operationer afvises, returneres `REJECTED` (0). Ved anmodningsfejl udløses en fejl. Under operationen vises [Load](https://webc.site/zh/ui/Load)-animationen på knapens normale placering. Ved succes genindlæses listen, og ved fejl kan operationen forsøges igen.

Lukning af popupvinduet afslutter kun grænsefladens ventetid. Indsendte operationer såsom login, registrering, nulstilling af adgangskode, skift, afbud og fjernelse fortsætter. Når sessionsændringen er gennemført, opdaterer Auth den kontolisten, der stadig abonneres på, og giver de andre faner besked. Kun `send`-tilbagekaldet til afsendelse af bekræftelseskoder modtager en `AbortSignal`.

## Aktivering af loginmetoder efter behov

Hver kanal konfigureres én gang. Ved fejl i loginverifikation returneres `REJECTED` (0), ved ikke registreret konto returneres `NOT_REGISTERED` (-1), og ved undtagelse i anmodningen kastes en fejl. Konstanterne importeres alle fra `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` aktiverer login med e-mail og kodeord.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` konfigurerer SMS- og mobilkodelogin samlet.
- Kun mobilkode kan konfigureres med `setSms(undefined, loginPhone)`. Kun SMS kan konfigureres med `setSms(loginSms, undefined, sendSms)`. Login-siden bruger [TabLine](https://webc.site/zh/ui/TabLine) til at skifte kanal. Når begge mobillogin-metoder er aktiveret, skiftes via [DropChoice](https://webc.site/zh/ui/DropChoice) ved siden af "Mobillogin". Titlen forbliver uændret, og pilen angiver den aktuelle metode. Telefonnummeret bevares, mens kodeord og bekræftelseskode ryddes.
- Ved ny konfiguration udskiftes hele kanalen. `offEmail()`, `offSms()` eller `offProvider()` kan kaldes for at afmelde henholdsvis hele callback-gruppen.

## Mobilforvaltskode

Indlogning med mobiladgangskode, SMS-indlogning, registrering og nulstilling af adgangskode bruger alle [InputPhone](https://webc.site/zh/ui/InputPhone). Du kan filtrere ved at indtaste en landekode, et regionsnavn eller en tocifret regionskode, og du kan også indsætte det fulde nummer i mobilnummerfeltet. Ved skift af indlogningsmetode eller brugerfladesprog bevares det udfyldte nummer og landekoden.

Auth kalder `setName('auth')` og gemmer det senest indtastede mobilnummer, landekode og region i enhedens lokale localStorage under `webc:phone:auth`. Dataene synkroniseres mellem faner med samme oprindelse, og der gemmes hverken adgangskoder eller bekræftelseskoder. Ved genindlogning på en bestemt konto udfyldes denne konto først. Hvis der ikke findes nogen registrering, udledes standardlandekoden ud fra det aktuelle brugerfladesprog. Når mobilnummeret ryddes, bevares landekoden. Andre personer, der bruger den samme enhed, kan også se de gemte numre.

Alle mobilcallbacks modtager en streng med plustegn og landekode. Hvis du for eksempel vælger +86 og indtaster `13800000000`, kaldes `sendSms(SMS, '+8613800000000', signal)` ved afsendelse og `loginSms('+8613800000000', '123456')` ved verificering. Kontolisten bruger også dette format til genudfyldning. Når landekoden skiftes, ryddes bekræftelseskoden. Skifter du tilbage til det oprindelige nummer, kan den oprindelige nedtælling til genafsendelse fortsætte.

## Registrering og nulstilling af adgangskode

E-mail og mobil deler følgende callback-format. `account` er e-mailadressen eller mobilnummeret for den aktuelle kanal, og `code` er en bekræftelseskode i strengformat, der bevarer foranstillede nuller. Ved mislykket verificering returneres `REJECTED`, og ved undtagelser i forbindelse med anmodningen kastes en fejl.

- Ved succes returnerer `send(kind, account, signal)` antallet af sekunder, indtil næste afsendelse er tilladt. Demo returnerer som standard `60`; ved egentlig integration gælder det antal sekunder, som serveren returnerer. `kind` er `SMS` (4) for SMS-indlogning, `SIGNUP` (2) for registrering eller `RESET` (3) for nulstilling af adgangskode. [InputCode](https://webc.site/zh/ui/InputCode) måler tiden separat efter formål, kanal og konto, og afsendelsesknappen deaktiveres under afsendelsen og i nedtællingsperioden.
- `reset(account, newPassword, code)` returner `ACCEPTED` ved succes. Kanalen kræver, at både sendelse af verificeringskode og adgangskodelogind er konfigureret. Efter succes vendes tilbage til kanalens adgangskodelogindsside.
- `signup(account, name, password, code)` registrerer og logger ind, og returnerer `[uid, name]` ved succes. Kanalen kræver samtidig konfiguration af sendelse af verificeringskode. Når logind returnerer `NOT_REGISTERED`, kan registreringsflowet indgås. Når kun registreringen er aktiveret, kan `setEmail(loginEmail, send, undefined, signup)` kaldes.
- Ved klik på registrér eller nulstil adgangskode bestemmes indgangen ud fra de kanaler, der er tilgængelige for den pågældende handling. Når begge understøttes, vælges først telefonnummer eller e-mail; når kun den ene er tilgængelig, udfyldes den direkte; når ingen kanal er tilgængelig, skjules indgangen. Efter return til valgsiden bevares e-mail og telefonnummer hver for sig. Adgangskodetastefeltet genbruger [InputPassword](https://webc.site/zh/ui/InputPassword).
- Når `agreementUrl` angives, vises "Brugeraftale" under registreringsknappen. Ved klik åbnes dokumentet via [BoxMd](https://webc.site/zh/ui/BoxMd), hvor `$LANG` i adressen erstattes med det aktuelle sprog. Når aftalen lukkes, bevares den oprindelige formular og nedtællingen for verificeringskoden. Udelades adressen, skjules hele linjen.

## Tredjepartslogin

`setProvider(authorize, provider_li)` viser platformene i liste-rækkefølge. Autoriseringskaldet er `authorize(type_id, uid)`.

- Når en platformknap trykkes, er `uid` lig med `0`. Ved genautorisering fra en aflogget konto skal den numeriske bruger-ID for den pågældende række overføres for at skelne mellem flere konti på samme platform.
- Ved vellykket autorisering returneres `[uid, name]`. F.eks. viser hovedrækken "Lin Xia" og underrækken "WeChat", når brugeren "Lin Xia" logger ind via WeChat.
- Hvis brugeren annullerer autoriseringen, returneres der direkte eller `null` returneres. Dialogen bevarer den oprindelige side, udfyldt indhold og oprindelige besked, så det kan prøves igen. Kun ved eksplicit return af `NOT_REGISTERED` igangsættes registreringsforløbet ifølge konfigurationen.
- Platformens type-ID skal være konsistent med `method` i serverens kontooplysninger. Brug unikke positive heltal, der undgår `1`–`5`.

```js
const offProvider = setProvider(authorize, [
  ['Firmakonto', 'CompanyLogin', 21],
  ['Partner', 'PartnerLogin', 22]
])
```

Hver række er `[visningsnavn, CSS-klasse, type-ID]`. Ikoner bruger SVG-baggrundsbilleder. Det samme klassenavn anvendes både på den indlejrede knap i [DropBar](https://webc.site/zh/ui/DropBar) og på popup-panelet i [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` leverer en eksempelliste over ni platforme og importerer tilhørende stilark. Man kan vælge, sortere og ændre type-ID'er efter behov. Ved fuld tilpasning skal man blot importere `setProvider` og levere sine egne stilark.

## Session og synkronisering

- `onAuth(renderUser, showError?)` forespørger kontoen ved første abonnement og sender derefter det aktuelle bruger-ID og listen til `renderUser(uid, rows)`. Hvis der ikke er nogen aktiv konto, er ID'et `0`. Ved en mislykket forespørgsel kaldes kun `showError(error)`. Ingen af de to callbacks forventer en returværdi.
- `setBroadcast('app:auth')` aktiverer synkronisering mellem faneblade fra samme oprindelse. Kanalen sender kun opdateringsmeddelelser, og hver side forespørger selv kontoen. Når en anden del af applikationen ændrer sessionen, kaldes `await authRefresh()`. Den venter, til den aktuelle opdatering er afsluttet, hvorefter listen leveres via `onAuth`.
- `init`, `onAuth` og hvert `setXxx` returnerer hver sin separat oprydningsfunktion. Når man forlader siden, kaldes `offWatch()` for at opsige abonnementet. Ved skift mellem applikationer kaldes `offAccounts()`, `offEmail()` og lignende for at frigive konfigurationen.
- Brug den navngivne eksport `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`, når du har brug for en isoleret logininstans. `methods(channel)` returnerer callback-arrayet for den pågældende kanal, `providerLi()` returnerer `[autoriseringsfunktion, platformliste]`, `renderAvatar` render kontoens avatar, og `phone_name` er mobilnummrets udkastnavn. Returnerer den uafhængige instans `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]`; modulstandardeksporten deler en applikationsniveauinstans med `setEmail`, `setSms` og `setProvider`.

## Pop-up og indlejring

`authOpen(dom?)` er bundet til [Box](https://webc.site/zh/ui/Box) og monteres som standard på sideens rodnode. Ved vellykket login eller skift returneres `[uid, name]`; ved lukning, annullering eller før initialisering returneres `false`. Fokus genoprettes efter lukning. Skal pop-up'en lukkes manuelt ved sideunmounting, kan du kalde `const [result, close] = authDialog(dom)` og hente det samme resultat med `await result`.

Ved indlejring bruges standardeksporten `Auth`. Kald `const unmount = Auth(dom, onDone)` for at montere; ved succes udføres den valgfrie callback `onDone([uid, name])`. Kald `unmount()`, når du forlader siden.

## Automatisk pop-up, når anmodning kræver login

Kør `webc add api`, og kald [init(url)](https://webc.site/zh/ui/api) i appens indgangspunkt. Standardkonfigurationen håndterer `NeedSignin` via [Auth.hix](https://webc.site/zh/ui/Auth.hix). Samtidige anmodninger deler samme popup-vindue, og hver anmodning bevarer sin oprindelige fejl. Efter login afgør forretningslogikken, om der skal forsøges igen. Hvis du kun bruger den selvstændige loginboks, behøver du ikke at konfigurere RPC.

Bevar den oprindelige returværdi, når du binder den genererede login-RPC til kontointerfacet. Logininterfacet skal tillade kald fra gæster.

```js
setEmail(loginRpc)
```

## Demokonti og adgangskoder

Demoen opretter ikke forbindelse til rigtige tjenester, så undlad at indtaste rigtige adgangskoder. Klik på 「Nulstil demo」 for at gendanne de oprindelige konti.

- Mira · `mira@example.com` · adgangskode `demo` · Aktuel konto
- Kai · `kai@example.com` · adgangskode `demo` · Logget ind, klik for at skifte
- Alex · `demo@example.com` · adgangskode `demo` · Logget ud, klik for at logge ind igen
- På siden til login med e-mail skal du indtaste `new@example.com` og en vilkårlig demoadgangskode. Når du har indsendt formularen, vælger du 「Registrér via e-mail」, hvor e-mailen allerede er udfyldt, mens du selv kan vælge kaldenavn og adgangskode. Ved login med mobil skal du vælge +86 og indtaste `13800000000` med adgangskoden `demo`. Du kan også skifte til sms-login. Bekræftelseskoden til demoen er `123456` ved registrering, nulstilling af adgangskode og sms-login. Under afsendelsen vises kun Load-animationen, og send-knappen deaktiveres under afsendelsen samt i nedtællingen på 60 sekunder, før der kan sendes igen. Når afsendelsen er lykkedes, viser knappen 「Bekræftelseskode sendt」 og antallet af resterende sekunder, og du kan fortsat skrive i inputfeltet.
- Tredjepartslogin tilbyder Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab og Facebook. Klik på rullepilen for at prøve flere loginmetoder. WeChat-demo brugeren er «Lin Xia». Skift af sprog ændrer kun platformens visningsnavn. Alle autorisationer er lokalt simuleret.

## Synkronisering af flere faner

Åbn to demosider i samme browser, og åbn kontooversigten på begge. Skift til Kai på den første side, og den aktuelle konto på den anden side synkroniseres automatisk til toppen. Prøv derefter at logge ud eller fjerne kontoen. Indtastede oplysninger i login- og registreringsformularer bevares.

Demonstrationen efterligner en backend med lokal lagring på samme domæne. Kontooversigten deler kun numeriske ID'er, loginstatus og loginmetoder. Mobilnumre bruger separat `webc:phone:auth-demo`, og de kan slettes ved at klikke på »Nulstil demonstration«. Kælenavne og adgangskoder gemmes kun i den aktuelle sides hukommelse, mens andre sider viser oprettede konti som »demonstrationsbruger«. Ved officiel integration konfigureres broadcastkanalen med `setBroadcast`.

## Login og kontostyring

- Den aktuelle konto vises altid øverst. Klik på en kontorække eller højrepilen for at gå til den pågældende konto. Klik på en udlogget konto for at logge ind igen.
- På desktop vises handlingsknapperne på deres normale placering, når du fører musemarkøren over en kontorække eller fokuserer på den med tastaturet. På touchenheder er handlingsknapperne altid synlige. Klik på trekanten til højre for kontoen, og vælg »Log ud« for at logge ud af den pågældende konto. Klik på papirkurven for at fjerne den udloggede kontos visningshistorik.
- »Log ud af alle« nederst til højre i listen logger ud af alle konti på enheden, men bevarer historikken. Efter udlogning af alle konti vises kun »Føj konto«.
- Når der er mange konti, fylder listen højst 40 % af skærmens højde. Du kan rulle gennem listen med musehjulet, touchgestus eller ved at trække rullebjælken.
- Klik på »Føj konto« til venstre for at åbne loginformularen, og klik på tilbagepilen øverst til venstre for at vende tilbage til kontooversigten. Når der findes to måder at registrere sig eller nulstille oplysningerne på, vender tilbagepilen i formularen først tilbage til valgsiden og derefter til den oprindelige loginmetode. Når du skifter fra SMS-login til registrering, bevares mobilnummeret ved tilbagevenden, mens bekræftelseskoden slettes.
- Knapper til login med tredjepartstjenester arrangeres på én række efter den tilgængelige bredde. Hvis der ikke er plads nok, klikkes der på »Flere loginmetoder« for at åbne et panel med ikoner. Vælg platform med piletasterne, og tryk på Enter for at logge ind.
- Der kan skiftes mellem login med e-mail og login med mobiltelefon. Ved skift gemmes e-mailadressen og mobilnummeret, mens adgangskoden og bekræftelseskoden slettes. Når adgangskoden er blevet nulstillet, vendes der tilbage til adgangskodelogin for den pågældende kanal.
