# Innlogging, registrering og bytte mellom fleire kontoar

Køyr `webc add Auth`. Dersom du vil ha ei innebygd innstillingsside, køyr `webc add UserConf`. Bind først kontostyringsgrensesnittet, og vel deretter kva innloggingsmetodar som skal vere opne. E-post, mobilpassord, SMS og tredjepartsautorisering kan alle aktiverast kvar for seg.

Kontostatus kan abonnerast på separat. Skjemaet og kontolisten blir berre lasta når innloggingsvindauget blir opna eller den innebygde visinga blir festa. Underlasting blir `Load` vist. Når popup-vindauget blir lukka, blir for seint kjemmande modular ikkje festa.

## Initialisering av kontostyring

Dei fem første parametrane i `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` er funksjonar som applikasjonen leverer. I dømet er `initSettings` `init`-funksjonen til [UserConf](https://webc.site/zh/ui/UserConf). Den sjette parametern er festefunksjonen for innstillingssida; utlat han for å skjule inngangen til innstillingane. Den sjuande parametern er Markdown-adressa til brukaravtalen. Dersom du berre treng avtalen, set `undefined` som sjette parameter.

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

## Kontoinnstillingar

Handlingsmenyen til den noverande kontoen og til andre innlogga kontoar kan begge vise «Innstillingar». Når du klikkar, blir opplysningane til den valde kontoen opna i same pop-up-lag, medan den noverande innlogga identiteten blir halden ved lag. Øvst til venstre går du tilbake til lista, og lukkeknappen nedst avsluttar popup-vindauget. Utlogga kontoar har ingen inngang til innstillingar.

`settings(dom, uid, refresh, onBack)` festar innstillingane etter brukar-ID og returnerer ein avfeste-funksjon. Ei tilpassa innstillingsside kallar `onBack()` for å gå tilbake til kontolisten. Når opplysningane er lagra, kallar du `refresh()` for å oppdatere kontolisten. Med [UserConf](https://webc.site/zh/ui/UserConf) kan du leggje til profilbilete, brukarnamn, fleire e-postadresser, fleire mobilnummer, passord og tilpassa felt i rekkjefølgje. Demonstrasjonen brukar verifikasjonskode `123456`, og opphavspassordet er `demo`. Endringane blir berre haldne på den noverande sida.

## Kva blir returnert ved vellukka innlogging

Etter vellukka innlogging med e-postpassord, mobilpassord, SMS-verifikasjonskode eller tredjepart, blir `[uid, name]` returnert. Registrering og innlogging, samt bytte mellom kontoar, returnerer òg desse to verdiane. `uid` er eit positivt heiltal som tenesta tildeiler som brukar-ID, medan `name` er kallenamnet som streng. Brukargrensesnittet viser kallenamnet, medan kontohandlingar alltid nyttar `uid`.

- `loginEmail(email, password)` returnerer `[1, 'Mira']` ved vellukka innlogging.
- Når `loginPhone(phone, password)` og `loginSms(phone, code)` loggar inn på same konto, returnerer begge `[4, 'Noah']`.
- Når `authorize(type_id, uid)` er vellukka via WeChat-autorisering, til dømes `[1042, '林夏']`.

Over er demonstrasjonsdata. Alle backend-tilbakesende kan returnere resultatet direkte eller ein Promise som blir løyst til dette resultatet. Ved vellukka innlogging bør tenesta ha oppretta ei økt, slik at den neste `accountLi()`-forespurnaden kan lese same `uid` og `name`, og at statusen for raden er `CURRENT`.

## Kva returnerer kontolisten

`accountLi()` returnerer ei array med kontoraradar. Formatet for kvar rad er `[uid, name, state, method, account?, avatar?]`. Dersom det ikkje finst postar, returnerer han `[]`. Dersom førespurnaden mislykkast, blir det kasta ein feil, og brukargrensesnittet tilbyr å prøve på nytt.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` og `name` er dei same som i innloggingsresultatet. Kvar brukar får éi rad. Når eit mobilnummer går frå passordbasert til SMS-basert innlogging, blir `method` i den opphavlege raden oppdatert.
- `state` viser kontostatus. `CURRENT` (2) er den noverande kontoen, `SIGNIN` (1) er ein annan innlogga konto, og `EXITED` (0) er ein utlogga konto. Det kan berre vere éi noverande konto.
- `method` er eit numerisk nummer for innloggingsmetoden. E-post er `EMAIL` (1), mobilpassord er `PHONE` (5), og SMS er `SMS` (4). For tredjepartsinnlogging fylt du direkte inn plattform-ID-en frå `setProvider`.
- `account` er ei e-postadresse eller eit mobilnummer som streng, til vising i lista og oppfylling ved ny innlogging. Mobilnummer blir haldne med landskode og eventuelle leiande nullar. Dersom kontoen og kallenamnet er like, blir det berre vist éin gong.
- `avatar` er ein valfri bileadresse til [profilbilete](https://webc.site/zh/ui/Avatar). Dersom ein tredjepartskonto har profilbilete, skal den femte kolonnen vere ei tom streng. Dersom det ikkje finst noko profilbilete, kan raden avsluttast direkte etter den fjerde kolonnen. Dersom det ikkje blir sendt nokon adresse, eller biletet ikkje kan lastast, blir det ikkje vist noko profilbilete, første bokstav i kallenamnet eller ein plasshaldar. Profilbiletet står på slutten av raden, og profilbiletet til ein utlogga konto blir vist i grått.

For eksempel i `[1042, '林夏', CURRENT, 15]` står `1042` for brukaren og `15` for WeChat. Bakenden retunerer berre plattform-ID. Listea og påloggingsknappen delar plattformsnamnet frå `setProvider`; på kinesisk vises «WeChat», på engelsk vises «WeChat». Grensesnittet viser ikkje brukar-ID eller plattform-ID.

## Bytte, utlogging og fjerning

- `switchAccount(uid)` byter til ein innlogga konto eller opnar den noverande kontoen. Ved vellukka bytte returnerer han `[uid, name]`.
- `signout(uid)` loggar ut éin konto. Ved vellukka utlogging returnerer han `ACCEPTED`, held fram med å vise raden og endrar statusen til `EXITED`.
- `signoutAll()` loggar ut alle kontoar på denne eininga. Ved vellukka utlogging returnerer han `ACCEPTED` og held alle postane.
- `forget(uid)` fjernar visingsposten for ein utlogga konto frå lista på denne eininga. Ved vellukka fjerning returnerer han `ACCEPTED`. Brukaren kan framleis logge inn på nytt.

Verdien til `ACCEPTED` er `1`. Dersom eitt av desse greina blir avvist, blir `REJECTED` (0) returnert. Dersom førespurnaden feilar, blir det kasta ein feil. Medan handlinga pågår, blir [Load](https://webc.site/zh/ui/Load)-animasjonen vist på same stad som knappen. Etter vellukka utføring blir lista henta på nytt. Ved feil kan brukaren prøve på nytt.

Å lukke popup-vindauget avsluttar berre ventinga i brukargrensesnittet. Allereie sende handlingar for innlogging, registrering, tilbakestilling av passord, bytte, utlogging og fjerning blir framleis utførte. Når øktendringa er vellukka, oppdaterer Auth kontolistene som framleis abonnerer og varslar andre faner. Berre `send`-tilbakesendet for sending av verifikasjonskodar tek imot ein `AbortSignal`.

## Aktiver innloggingsmetodar etter behov

Eitt oppsett per kanal. Ved feil ved inngangsverifisering gjev `REJECTED` (0), ved ikkje registrert konto gjev `NOT_REGISTERED` (-1), og ved unormal krev kastar det ei feil. Alle konstantar er importerte frå `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` slår på e-postpassordinngang.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` settar opp SMS- og mobilpassordinngang samla.
- Berre mobilpassord: kalle `setSms(undefined, loginPhone)`. Berre SMS: kalle `setSms(loginSms, undefined, sendSms)`. Inngangssida brukar [TabLine](https://webc.site/zh/ui/TabLine) for å bytte kanal. Når begge mobilinngangsane er slått på, vert det bytta via [DropChoice](https://webc.site/zh/ui/DropChoice) ved sida av «Mobilinngang». Tittelen er uendra, pila markerer den noverande metoden. Mobilnummeret vert halde att, passord og verifiseringskode vert sletta.
- Eit nytt oppsett erstattar heile kanalen. Ved å kalle `offEmail()`, `offSms()` eller `offProvider()` vert heile gruppa av tilbakekallingar fjerna skiljevis.

## Mobilprefix

Mobilpassordinngang, SMS-inngang, registrering og passordnullstilling brukar [InputPhone](https://webc.site/zh/ui/InputPhone) felles. Ein kan skrive inn prefix, regionsnavn eller to-sifra regionkode for å filtrere, eller lime inn eit fullt nummer i mobilnummerfeltet. Ved bytte av inngangsmanøyr eller grensesnittsspråk vert det inntatte nummeret og prefixet halde att.

Auth kallar `setName('auth')` og lagrar det sist inntatte mobilnummeret, prefixet og regionen i lokale localStorage-felt `webc:phone:auth`. Synkroniserast mellom faner med same opphav, lagrar ikkje passord eller verifiseringskodar. Ved omgang med inngang til ein spesifisert konto vert denne prioritert for tilbakefylling. Når det ikkje finst noko oppføring, vert standardprefixet rimeleg utfrå det noverande grensesnittsspråket. Når mobilnummeret vert sletta, vert prefixet halde att. Andre brukarar på delte enhetar kan òg sjå dei lagrade nummera.

Alle mobiltilbakekallingar tek imot strengar med pluss og prefix. T.d. ved å velje +86 og fylle inn `13800000000`, vert det ved sending kalla `sendSms(SMS, '+8613800000000', signal)`, og ved verifisering `loginSms('+8613800000000', '123456')`. Kontolista brukar òg dette formatet for tilbakefylling. Ved bytte av prefix vert verifiseringskoden sletta; ved å gå tilbake til det opphavlege nummeret kan den opphavlege nedtellinga for ny sending fortsette.

## Registrering og passordnullstilling

E-post og mobil delar det neste tilbakekallingsformatet. `account` er e-postadresse eller mobilnummer for den noverande kanalen, `code` er verifiseringskode som streng med førande nullar bevarte. Ved feil ved verifisering gjev `REJECTED`, ved unormal krev kastar det ei feil.

- `send(kind, account, signal)` gjev ved suksess talet sekund før neste tillatne sending. I demo er standardverdien `60`; ved produksjonsintegreing er talet sekund frå tenesta gjeldande. `kind` er SMS-inngang `SMS` (4), registrering `SIGNUP` (2) eller passordnullstilling `RESET` (3). [InputCode](https://webc.site/zh/ui/InputCode) teljer skiljevis per formål, kanal og konto; sendeknappen er deaktivert under sending og nedtelling.
- `reset(account, newPassword, code)` gjev `ACCEPTED` ved suksess. Denne kanalen krev samstundes oppsett av kodesending og passordinngang. Etter suksess vert ein sendt til passordinngangssida for kanalen.
- `signup(account, name, password, code)` registrerer og loggar inn, gjev `[uid, name]` ved suksess. Denne kanalen krev samstundes oppsett av kodesending. Når inngang gjev `NOT_REGISTERED`, kan registreringsprosessen startast. Berre registrering slått på, kan `setEmail(loginEmail, send, undefined, signup)` kallast.
- Ved klikk på registrer eller nullstill passord vert inngangspunktet bestemt utfrå tilgjengelege kanalar for handlinga. Når begge er støtta, vel ein først mobilnummer eller e-post; med berre ein vert det fylt direkte; utan noka tilgjengeleg kanal er inngangspunktet skjult. Ved tilbakegang til valsida vert e-post og mobilnummer halde kvar for seg. Passordfeltet gjenbrukar [InputPassword](https://webc.site/zh/ui/InputPassword).
- Når `agreementUrl` er oppgitt, visst «Brukaravtale» under registreringsknappen. Ved klikk vert dokumentet opna via [BoxMd](https://webc.site/zh/ui/BoxMd); `$LANG` i adressa vert erstatta med det noverande språket. Etter stenging av avtalen vert det opphavlege skjemaet og kodenedtellingen bevarte. Når adressa er utelaten, vert heile rauden skjult.

## Inngang via tredjepart

`setProvider(authorize, provider_li)` viser plattformer i listeordning. Autorisasjontilbakekallinga er `authorize(type_id, uid)`.

- Ved klikk på plattformknappen er `uid` `0`. Ved ny autorisasjon frå ein logga-ut konto vert den digitale brukar-ID-en for rauden overført for å skilje fleire kontar på same plattform.
- Ved suksess gjev autorisasjon `[uid, name]`. T.d. når brukaren «Lin Xia» loggar inn via WeChat, vert «Lin Xia» vist i hovudrauden og «WeChat» i underrauden.
- Når brukaren avviser autorisasjon, vert det rett `return` eller gjeve `null`. Vindauget held den opphavlege auken, det inntatte innhaldet og det opphavlege merket; eit nytt forsøk er mogleg. Berre ved eksplisitt gjevande av `NOT_REGISTERED` vert registreringsprosessen starta i samsvar med oppsettet.
- Plattformens type-ID samsvarer med `method` i tenesta sin kontooppføring; bruk positive heiltal som alle er ulike og som unngår `1` til `5`.

```js
const offProvider = setProvider(authorize, [
  ['Firmakonto', 'CompanyLogin', 21],
  ['Partnar', 'PartnerLogin', 22]
])
```

Kvar rad er `[visingsnavn, CSS-klassenamn, type-ID]`. Ikone brukar SVG-bakgrunnsbilete. Same klassenamn blir brukt både på knappar inne i [DropBar](https://webc.site/zh/ui/DropBar) og i rullande panel til [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` gir ein døme-liste for ni plattformer og importerar dei tilhøyrande stilar. Du kan velje, sortere og endre type-IDar etter forretningsbehov. Ved fullstendig eigne tilpassingar trengst det berre å importere `setProvider` og å legge ein eigen stilkode.

## Sesjonar og synkronisering

- `onAuth(renderUser, showError?)` hentar kontoar ved det første abonnementet og sender deretter den gjeldande brukar-ID-en og lista til `renderUser(uid, rows)`. Når det ikkje er nokon gjeldande konto, er ID-en `0`. Ved feil under hentinga blir berre `showError(error)` kalla. Ingen av dei to tilbakekallingane treng returnverdi.
- `setBroadcast('app:auth')` slår på synkronisering for like opphav. Kanaalen sender berre oppdateringsvarsel, og kvar side hentar kontoar sjølve. Når applikasjonen endrar sesjonen nanna anna stad, kall `await authRefresh()`. Den ventar til denne oppdateringa er ferdig, og lista leverast gjennom `onAuth`.
- `init`, `onAuth` og kvar `setXxx` returnerer ein eigen oppryddingsfunksjon. Når du forlet sida, kall `offWatch()` for å avslutte abonnementet. Når du byter applikasjon, kall `offAccounts()`, `offEmail()` med fleire for å frigjere konfigurasjonane.
- Når du treng ein isolert logginstans, bruk den namngjevne eksporten `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` returnerer ein liste over tilbakekallingar for kanalen, `providerLi()` returnerer `[autorisasjonsfunksjon, plattformerliste]`, `renderAvatar` viser kontobiletet, og `phone_name` er utkastnamnet for telefonnummeret. Det returnerer ein eigen instans `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]`, medan standard-eksporten i modulen deler applikasjonsinstansen med `setEmail`, `setSms` og `setProvider`.

## Modalvindauge og inngong

`authOpen(dom?)` er bunda til [Box](https://webc.site/zh/ui/Box), og monterer standard på rotknuten i sida. Ved vellykka logging eller bytte gjev det tilbake `[uid, name]`; ved stenging, avbrutt eller ikkje initialisert gjev det `false`. Fokuset gjenopprettast etter stenging. Dersom modalvindauget skal stengast manuelt når sida lastast av, kan du kalle `const [result, close] = authDialog(dom)` og bruke `await result` for å hente same resultat.

Ved inngong bruker du standard-eksporten `Auth`. Kall `const unmount = Auth(dom, onDone)` for å montere; ved suksess kjører den valfråge tilbakekallinga `onDone([uid, name])`. Når du forlet sida, kall `unmount()`.

## Automatisk modalvindauge når førespurda krev innlogging

Kjør `webc add api` og køyr [init(url)](https://webc.site/zh/ui/api) i inngangen til applikasjonen. Standardkonfigurasjonen handterer `NeedSignin` via [Auth.hix](https://webc.site/zh/ui/Auth.hix). Samtidige førespurnar deler eitt modalvindauge, og kvar førespurn beider den opphavlege feilen. Etter innlogging bestemmer forretningslaget om det skal prøvast att. Brukar du berre eitt uavhengig loggvindauge, treng du ikkje konfigurere RPC.

Når du bindar den genererte innloggings-RPC-nya til konto-APIet, beider du den opphavlege returnverdien. Innloggings-APIet bør tillate kall frå gjestar.

```js
setEmail(loginRpc)
```

## Demonstrasjonskontoar og passord

Demonstrasjonen er ikkje kopla til sanntenestene, så skriv ikkje inn verkelege passord. Klikk på 「Nullstill demo」 for å gjenopprette startkontoen.

- Mira · `mira@example.com` · passord `demo` · gjeldande konto
- Kai · `kai@example.com` · passord `demo` · Innlogga, klikk for å bytte
- Alex · `demo@example.com` · passord `demo` · Logga ut, klikk for å logge inn att
- På e-post-innloggingssida skriv inn `new@example.com` og eit vilkårleg demopassord. Etter innsending, vel du 「Registrer med e-post」. E-postadressa er allereie fylt ut, medan kallenamn og passord kan bestemmast sjølv. Ved telefon-innlogging, vel +86 og skriv inn `13800000000` med passordet `demo`. Du kan også bytte til SMS-innlogging. Demo-kodene for registrering, passordreset og SMS-innlogging er alle `123456`. Under sendinga visast det berre Load-animasjon. Sendeknappen er deaktivert under sendinga og i avtaljinga på 60 sekund for ny sending. Etter at sendinga er lykkast, viser knappen 「Koden er sendt」 og talet på attførande sekund, og inngangsfeltet kan fyllast vidare.
- Innlogging med tredjepartskontoar gir Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab og Facebook. Klikk på nedtrekkspile for å prøve fleire loggalternativ. WeChat-demo-brukaren er 「Lin Xia」. Å bytte språk endrar berre visningsnamnet til plattformer. Alle auktorisasjonar er lokale simuleringar.

## Synkronisering mellom fleire blad

Opna to demosider i same nettlesar, og opna kontolisten på kvar av dei. Dersom du bytt til Kai på den første sida, vert den gjeldande kontoen på den andre sida synkronisert til toppen. Prøv òg å logge ut eller fjerne ein konto. Pågåande logging- og registreringsskjema beider inndata.

Demoen brukar lokal lagring på like opphav for å simulere bakgrunnstenesta. Kontolisten deler berre tall-ID, loggestatus og loggmetode. Telefonnummeret brukar eigen lagringsnøkkel `webc:phone:auth-demo`, og klikk på 「Nullstill demo」 for å tømje den. Kallenamn og passord blir berre lagd i minnet på den gjeldande sida, og andre sider viser sjølvoppreiste kontoar som 「Demo-brukar」. Ved formell integrering, konfigurer ein broadcast-kanal med `setBroadcast`.

## Innlogging og kontostyring

- Den gjeldande kontoen står alltid øvst. Klikk på kontolinja eller pila til høgre for å gå inn på kontoen. Dersom du klikkar på ein konto som er logga ut, kan du logge inn att.
- På skrivebordsutgjevinga, når du peikar på eller gjev tastaturfokus til kontolinja, visast handlingsknappane på staden av kontobiletet. På touch-utstyr er handlingsknappane alltid synlege. Klikk på nedtrekkspile til høgre for kontoen, og vel 「Logg ut」 for å logge ut frå kontoen. Klikk på søppelkassen for å fjerne visinga av ein logga ut konto.
- 「Logg ut alle」 nedst til høgre i lista logger ut alle kontoar på denne maskinen og beider spora. Etter at alle er logga ut, visast berre 「Legg til konto」.
- Når det er mange kontoar, tek lista maksimalt 40 % av visingsvindaugets høgd. Du kan bruke rullhjul, berøring eller dra i rullestanga for å bla i lista.
- Klikk på 「Legg til konto」 til venstre for å gå til loggskjemaet, og klikk på tilbake-pila øvst til venstre for å komme att til kontolisten. Når registrer- eller reset-handling har to måtar, går tilbake-pila i skjemaet først att til valsida og deretter att til den opphavlege innloggingsmåten. Går du frå SMS-innlogging til registrering og kjem att, blir telefonnummeret bevart, medan koden blir tømmt.
- Innloggningsknappane for tredjepartar blir lagde ut i ein rad etter tilgjengeleg breidde. Når det er for lite plass, klikk på 「Fleire innloggingsmåtar」 for å faldre opp eit ikonpanel, vel plattform med piltastane, og trykk Enter for å logge inn.
- Ein kan skifte mellom e-post-innlogging og telefon-innlogging. Ved skifte vert e-postadresse og telefonnummer behalde, medan passord og verifiseringskode vert rydda. Etter at passordet er nullstilt, vert ein ført tilbake til passord-innlogging i den aktuelle kanalen.
