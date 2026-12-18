# Innlogging, registrering og bytte mellom flere kontoer

Kjør `webc add Auth`. Hvis du trenger en innebygd innstillingsside, kjører du også `webc add UserConf`. Knytt først grensesnittet for kontohåndtering, og velg deretter hvilke innloggingsmetoder som skal være tilgjengelige. E-post, passord for mobilnummer, SMS og tredjepartsautorisering kan alle aktiveres uavhengig.

Kontostatus kan abonneres på separat. Skjemaet og kontolisten lastes bare når innloggingsvinduet åpnes eller den innebygde visningen festes. Mens det lastes, vises `Load`. Når popup-vinduet lukkes, festes ikke moduler som ankommer for sent.

## Initialisering av kontohåndtering

De fem første parameterne i `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` er funksjoner som leveres av applikasjonen. I eksemplet er `initSettings` `init`-funksjonen til [UserConf](https://webc.site/zh/ui/UserConf). Den sjette parameteren er funksjonen som fester innstillingssiden; hvis den utelates, skjules inngangen til innstillingene. Den syvende parameteren er Markdown-adressen til brukeravtalen. Hvis du bare trenger avtalen, sender du `undefined` som sjette parameter.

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

## Kontoinnstillinger

Både den aktuelle kontoen og andre innloggede kontoer kan vise «Innstillinger» i handlingsmenyen. Når du klikker, åpnes opplysningene for den valgte kontoen i samme popup-lag, mens den aktuelle innloggede identiteten beholdes. Øverst til venstre går man tilbake til listen, og lukkeknappen nederst avslutter popup-vinduet. Utloggede kontoer har ingen inngang til innstillinger.

`settings(dom, uid, refresh, onBack)` fester basert på bruker-ID og returnerer en avfeste-funksjon. En tilpasset innstillingsside kaller `onBack()` for å gå tilbake til kontolisten. Når opplysningene er lagret, kalles `refresh()` for å oppdatere kontolisten. Med [UserConf](https://webc.site/zh/ui/UserConf) kan du legge til profilbilde, brukernavn, flere e-postadresser, flere mobilnumre, passord og tilpassede felt i rekkefølgen. Demonstrasjonen bruker bekreftelseskoden `123456`, og det opprinnelige passordet er `demo`. Endringene beholdes bare på den aktuelle siden.

## Hva returneres ved vellykket innlogging?

Etter vellykket innlogging med e-postpassord, passord for mobilnummer, SMS-bekreftelseskode eller tredjepart returneres `[uid, name]`. Registrering med påfølgende innlogging og bytte mellom kontoer returnerer også disse to verdiene. `uid` er en positiv heltallsbruker-ID som tildeles av serveren, og `name` er en streng med kallenavnet. Brukergrensesnittet viser kallenavnet, mens kontohandlinger alltid bruker `uid`.

- `loginEmail(email, password)` returnerer `[1, 'Mira']` ved suksess.
- `loginPhone(phone, password)` og `loginSms(phone, code)` returnerer begge `[4, 'Noah']` når de logger inn på samme konto.
- `authorize(type_id, uid)` returnerer for eksempel `[1042, '林夏']` når WeChat-autoriseringen lykkes.

Ovenfor er demonstrasjonsdata. Alle backend-tilbakesendinger kan returnere resultatet direkte eller et Promise som løses til dette resultatet. Ved vellykket innlogging bør serveren allerede ha opprettet en økt, slik at neste `accountLi()`-forespørsel kan lese samme `uid` og `name`, og statusen for raden skal være `CURRENT`.

## Hva returneres for kontolisten?

`accountLi()` returnerer en matriks med kontorerader, der hver rad har formatet `[uid, name, state, method, account?, avatar?]`. Hvis det ikke finnes noen poster, returneres `[]`. Hvis forespørselen mislykkes, kastes en feil, og brukergrensesnittet tilbyr å prøve igjen.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` og `name` er identiske med verdiene fra innloggingen. Hver bruker får én rad. Når et mobilnummer endres fra passordbasert til SMS-basert innlogging, oppdateres `method` i den opprinnelige raden.
- `state` angir kontostatus. `CURRENT` (2) er den aktuelle kontoen, `SIGNIN` (1) er andre innloggede kontoer, og `EXITED` (0) er en utlogget konto. Det kan være høyst én rad som er den aktuelle kontoen.
- `method` er det numeriske nummeret for innloggingsmetoden. E-post er `EMAIL` (1), passord for mobilnummer er `PHONE` (5), og SMS er `SMS` (4). For tredjepartsinnlogging fylles inn plattform-ID-en fra `setProvider` direkte.
- `account` er en streng med e-postadresse eller mobilnummer, som brukes til visning i listen og autofylling ved pålogging. Mobilnumre beholder landskode og eventuelle ledende nuller. Når kontoen og kallenavnet er identiske, vises de bare én gang.
- `avatar` er en valgfri adresse til et [profilbilde](https://webc.site/zh/ui/Avatar). Når en tredjepartskonto har et profilbilde, settes den femte kolonnen til en tom streng; hvis det ikke finnes noe profilbilde, kan raden avsluttes etter den fjerde kolonnen. Hvis ingen adresse sendes, eller bildet ikke lastes, vises verken profilbilde, første bokstav i kallenavnet eller en plassholder. Profilbildet vises til høyre i raden, og profilbildet til en utlogget konto vises i grått.

I `[1042, 'Lin Xia', CURRENT, 15]` identifiserer for eksempel `1042` brukeren, mens `15` identifiserer WeChat. Serverdelen returnerer bare plattform-ID-en. Listen og innloggingsknappen bruker begge plattformnavnet fra `setProvider`, som vises som «Weixin» på kinesisk og «WeChat» på engelsk. Brukergrensesnittet viser verken bruker-ID eller plattform-ID.

## Bytte, utlogging og fjerning

- `switchAccount(uid)` bytter til en innlogget konto eller åpner den aktuelle kontoen, og returnerer `[uid, name]` ved suksess.
- `signout(uid)` logger ut av én konto og returnerer `ACCEPTED` ved suksess. Raden beholdes, men statusen endres til `EXITED`.
- `signoutAll()` logger ut av alle kontoer på denne enheten og returnerer `ACCEPTED` ved suksess. Alle poster beholdes.
- `forget(uid)` fjerner visningsposten for en utlogget konto fra listen på serveren og returnerer `ACCEPTED` ved suksess. Brukeren kan fortsatt logge inn på nytt.

Verdien til `ACCEPTED` er `1`. Hvis en av disse handlingene avslås, returneres `REJECTED` (0). Ved en feil i forespørselen kastes en unntak. Mens handlingen pågår, vises [Load](https://webc.site/zh/ui/Load)-animasjonen på samme plass. Ved suksess hentes listen på nytt, og ved feil kan brukeren prøve igjen.

Å lukke popup-vinduet avslutter bare ventingen i brukergrensesnittet. Innloggings-, registrerings-, passordtilbakestilling-, bytte-, utloggings- og fjerningshandlinger som allerede er sendt, fortsetter å bli utført. Når økten endres, oppdaterer Auth kontolisten som fortsatt abonnerer og varsler andre faner. Bare `send`-tilbakesendingen for sending av bekreftelseskoder mottar en `AbortSignal`.

## Aktivering av innloggingsmetoder ved behov

Hver kanal konfigureres én gang. Mislykket verifisering gir `REJECTED` (0), uregistrerte kontoer gir `NOT_REGISTERED` (-1), og feil kastes ved forespørselsunntak. Alle konstanter importeres fra `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` aktiverer pålogging med e-post og passord.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` konfigurerer SMS- og mobilpassordpållogging samlet.
- Bare mobilpassord: kaller `setSms(undefined, loginPhone)`. Bare SMS: kaller `setSms(loginSms, undefined, sendSms)`. Påloggingssiden bruker [TabLine](https://webc.site/zh/ui/TabLine) for å bytte kanal. Når begge mobilpålloggingstyper er aktivert, skiftes det med [DropChoice](https://webc.site/zh/ui/DropChoice) ved siden av «Mobilpållogging». Tittelen endres ikke; pila viser gjeldende metode. Mobilnummeret beholdes, mens passord og verifiseringskode ryddes.
- Ny konfigurering erstatter hele kanalen. Rådføre `offEmail()`, `offSms()` eller `offProvider()` for å avregistrere hensholdsvis hele callback-gruppen.

## Landekode for mobil

Mobilpassordpållogging, SMS-pållogging, registrering og passordresetting deler [InputPhone](https://webc.site/zh/ui/InputPhone). Man kan skrive landekode, regionnavn eller to-tons regionkode for å filtrere, eller lime inn et fullstendig nummer i feltet. Nummeret og landekoden beholdes ved skifte av påloggingstype eller grensesnittsspråk.

Auth kaller `setName('auth')` og lagrer det seneste inntastede mobilnummeret, landekoden og regionen i lokal `localStorage` under `webc:phone:auth`. Synkroniseres mellom flikker med samme opprinnelse; passord og verifiseringskoder lagres ikke. Ved pålogging med en spesifikk konto fylles denne prioritert inn. Uten registrerte oppføringer utledes standard landekode fra det gjeldende grensesnittsspråket. Landekoden beholdes når mobilnummeret ryddes. Andre brukere på samme enhet kan se de lagrede nummerne.

Alle mobil-callbacks mottar en streng med pluss og landekode. Eksempel: ved å velge +86 og fylle inn `13800000000` sendes `sendSms(SMS, '+8613800000000', signal)`, og verifiseringen kaller `loginSms('+8613800000000', '123456')`. Kontoen fylles inn i samme format. Verifiseringskoden ryddes ved skifte av landekode; ved å gå tilbake til det opprinnelige nummeret kan den opprinnelige nedtellingen for ny sending fortsette.

## Registrering og passordresetting

E-post og mobil deler følgende callback-format. `account` er e-posten eller mobilnummeret i den gjeldende kanalen, `code` er en verifiseringskodestreng med beholdte ledende nuller. Mislykket verifisering gir `REJECTED`, og feil kastes ved forespørselsunntak.

- `send(kind, account, signal)` returnerer antall sekunder til neste tillatte sending ved suksess. Demo gir som standard `60`, mens produksjon bruker antallet fra serveren. `kind` er SMS-pållogging `SMS` (4), registrering `SIGNUP` (2) eller passordresetting `RESET` (3). [InputCode](https://webc.site/zh/ui/InputCode) timer hver for seg basert på formål, kanal og konto; send-knappen deaktiveres under sending og nedtelling.
- `reset(account, newPassword, code)` gir `ACCEPTED` ved suksess. Kanalen krever at både verifiseringskodesending og passordpållogging er konfigurert. Etter suksess vises passordpålloggingssiden for kanalen.
- `signup(account, name, password, code)` registrerer og logger på, returnerer `[uid, name]` ved suksess. Kanalen krever konfigurert sending av verifiseringskode. Når pålogging gir `NOT_REGISTERED`, kan registreringsprosessen aktiveres. Ved kun registrering kan man kalle `setEmail(loginEmail, send, undefined, signup)`.
- Ved trykk på registrering eller passordresetting bestemmes inngangen basert på tilgjengelige kanaler. Støttes begge, velges mobilnummer eller e-post først; ved kun én type fylles den direkte; uten tilgjengelig kanal gjømmes inngangen. Ved tilbakegang til valgssiden beholdes henholdsvis e-post og mobilnummer. Passordfeltet gjenbruker [InputPassword](https://webc.site/zh/ui/InputPassword).
- Når `agreementUrl` er gitt, vises «Brukeravtale» under registreringsknappen. Klikk åpner dokumentet via [BoxMd](https://webc.site/zh/ui/BoxMd), der `$LANG` i adressen erstattes med det gjeldende språket. Etter at avtalen er lukket, beholdes skjema og nedtelling. Uten adresse gjømmes hele linjen.

## Tredjeparts-pållogging

`setProvider(authorize, provider_li)` viser plattformer i listerekkefølge. Autorisasjons-callback er `authorize(type_id, uid)`.

- Ved trykk på plattformsknappen er `uid` lik `0`. Ved ny autorisasjon fra en utlogget konto sendes den numeriske bruker-ID-en for raden for å skille flere kontoer på samme plattform.
- Vellykket autorisasjon gir `[uid, name]`. Eksempel: brukeren «Lin Xia» logger på via WeChat; hovedlinjen viser «Lin Xia», underlinjen viser «WeChat».
- Brukeren avbryter autorisasjon: rett `return` eller returnér `null`. Vinduet beholder opprinnelig side, utfylt innhold og original varsel; man kan prøve på nytt. Kun ved eksplisitt `NOT_REGISTERED` aktiveres registreringsprosessen ifølge konfigurasjon.
- Plattformens type-ID samsvarer med `method` i serverens kontoopptak. Bruk unike positive heltall som unngår `1` til `5`.

```js
const offProvider = setProvider(authorize, [
  ['Firmakonto', 'CompanyLogin', 21],
  ['Partner', 'PartnerLogin', 22]
])
```

Hver rad er `[visningsnavn, CSS-klasse, type-ID]`. Ikoner bruker SVG-bakgrunn. Samme klasse brukes for både inlinjeknapper i [DropBar](https://webc.site/zh/ui/DropBar) og popover-panel i [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` inneholder en eksempelliste over ni plattformer og importerer tilhørende stilark. Du kan velge, sortere og endre type-ID-er etter forretningsbehov. Ved fullstendig tilpasning trenger du bare å importere `setProvider` og bruke dine egne stilark.

## Økter og synkronisering

- `onAuth(renderUser, showError?)` henter kontoen ved første abonnement og sender deretter gjeldende bruker-ID og listen til `renderUser(uid, rows)`. Hvis det ikke finnes noen gjeldende konto, er ID-en `0`. Hvis hentingen mislykkes, kalles bare `showError(error)`. Ingen av de to tilbakekallene trenger å returnere en verdi.
- `setBroadcast('app:auth')` aktiverer synkronisering mellom faner med samme opphav. Kanalen sender bare oppdateringsvarsler, og hver side henter kontoen selv. Når appen endrer økten et annet sted, kalles `await authRefresh()`. Den venter til denne oppdateringen er fullført, og listen leveres via `onAuth`.
- `init`, `onAuth` og hver `setXxx` returnerer en egen opprydningsfunksjon. Når du forlater siden, kaller du `offWatch()` for å avslutte abonnementet. Når du bytter app, kaller du `offAccounts()`, `offEmail()` og lignende for å frigjøre konfigurasjonen.
- Bruk den navngitte eksporten `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')` når du trenger isolerte innloggingsinstanser. `methods(channel)` returnerer en matrise med tilbakekall for den aktuelle kanalen, `providerLi()` returnerer `[autorisasjonsfunksjon, plattformliste]`, `renderAvatar` gjengir kontoens profilbilde, og `phone_name` er navnet på utkastet for mobilnummeret. Den returnerer `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` for den uavhengige instansen. Modulens standardeksport deler en instans på appnivå med `setEmail`, `setSms` og `setProvider`.

## Popupvinduer og innebygging

`authOpen(dom?)` er allerede knyttet til [Box](https://webc.site/zh/ui/Box) og monteres som standard på sidens rotnode. Ved vellykket innlogging eller kontobytte returneres `[uid, name]`; ved lukking, avbrytelse eller hvis den ennå ikke er initialisert, returneres `false`. Fokus gjenopprettes etter lukking. Hvis popupvinduet må lukkes manuelt når siden avlastes, kan du kalle `const [result, close] = authDialog(dom)` og bruke `await result` for å hente samme resultat.

Ved innebygging brukes standardeksporten `Auth`. Kall `const unmount = Auth(dom, onDone)` for å montere den. Ved vellykket innlogging kjøres det valgfrie tilbakekallet `onDone([uid, name])`. Kall `unmount()` når du forlater siden.

## Automatisk popup når en forespørsel krever innlogging

Kjør `webc add api` og utfør [init(url)](https://webc.site/zh/ui/api) i appens inngangspunkt. Standardkonfigurasjonen håndterer `NeedSignin` via [Auth.hix](https://webc.site/zh/ui/Auth.hix). Samtidige forespørsler deler ett popupvindu, og hver forespørsel beholder sin opprinnelige feil. Etter innlogging avgjør forretningslogikken om forespørselen skal prøves på nytt. Hvis du bare bruker en frittstående innloggingsboks, trenger du ikke å konfigurere RPC.

Behold den opprinnelige returverdien når den genererte innloggings-RPC-en knyttes til konto-API-en. Innloggings-API-en bør kunne kalles av gjester.

```js
setEmail(loginRpc)
```

## Demokontoer og passord

Demoen kobler ikke til en ekte tjeneste. Ikke skriv inn ekte passord. Klikk på «Tilbakestill demo» for å gjenopprette startkontoene.

- Mira · `mira@example.com` · passord `demo` · gjeldende konto
- Kai · `kai@example.com` · passord `demo` · innlogget, klikk for å bytte
- Alex · `demo@example.com` · passord `demo` · utlogget, klikk for å logge inn igjen
- På innloggingssiden for e-post skriver du inn `new@example.com` og et valgfritt demopassord. Etter innsending velger du «Registrer med e-post». E-postadressen er allerede fylt inn, og du velger selv kallenavn og passord. For mobilinnlogging velger du +86, skriver inn `13800000000` og bruker passordet `demo`. Du kan også bytte til SMS-innlogging. Demoens bekreftelseskode for registrering, tilbakestilling av passord og SMS-innlogging er `123456`. Mens koden sendes, vises bare en lasteanimasjon. Send-knappen deaktiveres under sending og i løpet av nedtellingen på 60 sekunder før ny sending. Etter vellykket sending viser knappen «Bekreftelseskode sendt» og antallet gjenværende sekunder, og inndatafeltene kan fortsatt fylles ut.
- Tredjepartspålogging er tilgjengelig via Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab og Facebook. Klikk på nedtrespilen for å prøve flere påloggingsmåter. WeChat-demobrukeren er «Lin Xia». Språkbytte endrer bare plattformenes visningsnavn. All autorisasjon er lokalt simulert.

## Synkronisering mellom flere faner

Åpne to demosider i samme nettleser, og åpne kontolisten på begge. Bytt til Kai på den første siden. Den andre siden synkroniserer da gjeldende konto og flytter den øverst. Prøv deretter å logge ut eller fjerne en konto. Innloggings- og registreringsskjemaer som er under utfylling, beholder det som er skrevet inn.

Demoen bruker lokallagring med samme opphav for å simulere backend. Kontolisten deler bare numeriske ID-er, innloggingsstatus og innloggingsmåte. Mobilnummeret lagres separat under `webc:phone:auth-demo` og kan tømmes ved å klikke på «Tilbakestill demo». Kallenavn og passord lagres bare i minnet på den aktuelle siden. Andre sider viser kontoer de har opprettet selv, som «Demobruker». Ved produksjonsintegrasjon konfigureres kringkastingskanalen med `setBroadcast`.

## Innlogging og kontoadministrasjon

- Gjeldende konto vises alltid øverst. Klikk på en kontorad eller pilen mot høyre for å åpne den kontoen. Klikk på en utlogget konto for å logge inn igjen.
- På datamaskin vises handlingsknappene der profilbildet står når du holder markøren over en kontorad eller fokuserer den med tastaturet. På enheter med berøringsskjerm er handlingsknappene alltid synlige. Klikk på rullegardintrekanten til høyre for kontoen, og velg «Logg ut» for å logge ut av den kontoen. Klikk på papirkurven for å fjerne visningsposten for en utlogget konto.
- «Logg ut alle» nederst til høyre under listen logger ut alle kontoer på denne enheten, men beholder postene. Når alle er logget ut, vises bare «Legg til konto».
- Når det er mange kontoer, opptar listen maksimalt 40 % av visningsområdets høyde. Du kan bla med musehjulet, ved berøring eller ved å dra i rullefeltet.
- Klikk på «Legg til konto» til venstre for å åpne innloggingsskjemaet, og klikk på tilbakepilen øverst til venstre for å gå tilbake til kontolisten. Når det finnes to måter å registrere seg eller tilbakestille passordet på, fører skjemaets tilbakepil først til valgsiden og deretter tilbake til den opprinnelige innloggingsmåten. Når du går tilbake etter å ha gått fra SMS-innlogging til registrering, beholdes mobilnummeret, mens bekreftelseskoden tømmes.
- Knappene for innlogging med tredjeparter plasseres på én rad etter tilgjengelig bredde. Hvis det ikke er nok plass, klikker du på «Flere innloggingsmåter» for å utvide ikonpanelet. Velg plattform med piltastene, og trykk Enter for å logge inn.
- E-postinnlogging og mobilinnlogging kan byttes mellom. Ved bytte beholdes e-postadressen og mobilnummeret, mens passord og verifiseringskode tømmes. Etter at passordet er tilbakestilt, returneres man til passordinnloggingen for den aktuelle kanalen.
