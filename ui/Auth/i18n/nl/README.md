# Inloggen, registreren en wisselen tussen meerdere accounts

Voer `webc add Auth` uit. Als u de ingebouwde instellingenpagina nodig heeft, voert u daarna `webc add UserConf` uit. Koppel eerst de accountbeheer-API en selecteer vervolgens welke inlogmethoden u wilt inschakelen. E-mail, wachtwoord voor mobiel nummer, sms en autorisatie via derden kunnen allemaal onafhankelijk worden ingeschakeld.

De accountstatus kan onafhankelijk worden gevolgd. Het formulier en de accountlijst worden pas geladen wanneer het inlogvenster wordt geopend of de ingebedde weergave wordt gekoppeld; tijdens het laden wordt `Load` weergegeven. Nadat het pop-upvenster is gesloten, worden vertraagde modules niet meer gekoppeld.

## Accountbeheer initialiseren

De eerste vijf parameters van `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` zijn functies die door de applicatie worden geleverd. In het voorbeeld is `initSettings` de `init` van [UserConf](https://webc.site/zh/ui/UserConf). De zesde parameter is de functie voor het koppelen van de instellingenpagina; als deze wordt weggelaten, wordt de ingang voor instellingen verborgen. De zevende parameter is het Markdown-adres van de gebruikersovereenkomst. Als u alleen de overeenkomst nodig heeft, geeft u als zesde parameter `undefined` op.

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

## Accountinstellingen

Zowel het actiemenu van het huidige account als dat van andere ingelogde accounts kunnen de optie «Instellingen» weergeven. Na een klik worden de gegevens van het geselecteerde account in hetzelfde pop-upvenster geopend, waarbij de huidige inlogidentiteit behouden blijft. Linksboven keert u terug naar de lijst; de sluitknop onderaan beëindigt het pop-upvenster. Uitgelogde accounts hebben geen toegang tot instellingen.

`settings(dom, uid, refresh, onBack)` koppelt de instellingen op basis van de gebruikers-ID en geeft een ontkoppelingsfunctie terug. Een aangepaste instellingenpagina roept `onBack()` aan om terug te keren naar de accountlijst. Nadat de gegevens succesvol zijn opgeslagen, roept u `refresh()` aan om de accountlijst bij te werken. Met [UserConf](https://webc.site/zh/ui/UserConf) kunt u achtereenvolgens een profielfoto, gebruikersnaam, meerdere e-mailadressen, meerdere mobiele nummers, een wachtwoord en aangepaste velden toevoegen. In de demonstratie wordt de verificatiecode `123456` gebruikt, met als oorspronkelijk wachtwoord `demo`. Wijzigingen blijven alleen op de huidige pagina behouden.

## Wat wordt er na een geslaagde inlog geretourneerd?

Na een geslaagde inlog met e-mailwachtwoord, wachtwoord voor mobiel nummer, sms-verificatiecode of een externe dienst wordt steeds `[uid, name]` geretourneerd. Registreren en inloggen, evenals wisselen van account, retourneren ook deze twee waarden. `uid` is een door de server toegewezen positief heel getal als gebruikers-ID, en `name` is een string met de bijnaam. De interface toont de bijnaam, maar voor accountbewerkingen wordt altijd `uid` gebruikt.

- `loginEmail(email, password)` retourneert bij succes `[1, 'Mira']`.
- `loginPhone(phone, password)` en `loginSms(phone, code)` retourneren bij inloggen op hetzelfde account beide `[4, 'Noah']`.
- `authorize(type_id, uid)` retourneert bij een geslaagde autorisatie via WeChat bijvoorbeeld `[1042, '林夏']`.

Bovenstaande zijn demonstratiedata. Alle back-end-callbacks kunnen het resultaat rechtstreeks retourneren of een Promise die tot dat resultaat wordt geresolveerd. Bij een geslaagde inlog moet de server al een sessie hebben aangemaakt, zodat de volgende `accountLi()`-opvraag dezelfde `uid` en `name` leest en de status van die regel `CURRENT` is.

## Wat retourneert de accountlijst?

`accountLi()` retourneert een array van accountrijen, waarbij elke regel de vorm `[uid, name, state, method, account?, avatar?]` heeft. Als er geen records zijn, wordt `[]` geretourneerd. Bij een mislukte opvraag wordt een fout gegenereerd en biedt de interface een opnieuw-proberen-optie.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` en `name` komen overeen met de inlogresultaten. Per gebruiker één regel. Als voor hetzelfde mobiele nummer van wachtwoordinlog naar sms-inlog wordt overgeschakeld, wordt de `method` van de oorspronkelijke regel bijgewerkt.
- `state` geeft de accountstatus aan. `CURRENT` (2) is het huidige account, `SIGNIN` (1) is een ander ingelogd account en `EXITED` (0) is een uitgelogd account. Er is maximaal één regel met het huidige account.
- `method` is een numerieke code voor de inlogmethode. E-mail is `EMAIL` (1), wachtwoord voor mobiel nummer is `PHONE` (5) en sms is `SMS` (4). Bij inloggen via derden vult u direct de platform-ID uit `setProvider` in.
- `account` is een string met het e-mailadres of mobiele nummer, bedoeld voor weergave in de lijst en voor het vooraf invullen bij opnieuw inloggen. Bij mobiele nummers blijven de landcode en voorloopnul behouden. Als het account en de bijnaam identiek zijn, wordt dit slechts één keer weergegeven.
- `avatar` is een optioneel adres voor een [profielfoto](https://webc.site/zh/ui/Avatar). Bij accounts van derden met een profielfoto wordt de vijfde kolom als lege string ingevuld; zonder profielfoto kan de regel direct na de vierde kolom eindigen. Als er geen adres wordt meegegeven of als het laden mislukt, worden de profielfoto, de eerste letter van de bijnaam en de plaatsvervangende afbeelding niet weergegeven. De profielfoto staat aan het einde van de regel; bij uitgelogde accounts wordt deze grijs weergegeven.

In bijvoorbeeld `[1042, 'Lin Xia', CURRENT, 15]` identificeert `1042` de gebruiker en `15` WeChat. De back-end retourneert alleen de platform-ID; de lijst en de inlogknoppen gebruiken gezamenlijk de platformnaam uit `setProvider`, die in het Chinees als 'Weixin' en in het Engels als 'WeChat' wordt weergegeven. De interface toont geen gebruikers-ID of platform-ID.

## Wisselen, uitloggen en verwijderen

- `switchAccount(uid)` schakelt over naar een ingelogd account of opent het huidige account. Bij succes wordt `[uid, name]` geretourneerd.
- `signout(uid)` logt een account uit. Bij succes wordt `ACCEPTED` geretourneerd, waarbij de regel behouden blijft en de status wordt gewijzigd in `EXITED`.
- `signoutAll()` logt alle accounts op dit apparaat uit. Bij succes wordt `ACCEPTED` geretourneerd, waarbij alle records behouden blijven.
- `forget(uid)` verwijdert de weergave van een uitgelogd account uit de lijst op de server. Bij succes wordt `ACCEPTED` geretourneerd. De gebruiker kan zich nog steeds opnieuw aanmelden.

De waarde van `ACCEPTED` is `1`. Als een van deze bewerkingen wordt geweigerd, wordt `REJECTED` (0) geretourneerd; bij een verzoekfout wordt een fout gegenereerd. Tijdens de bewerking wordt op de oorspronkelijke plaats van de knop de [Load](https://webc.site/zh/ui/Load)-animatie weergegeven. Na succes wordt de lijst opnieuw opgehaald; bij een mislukking kan de bewerking opnieuw worden geprobeerd.

Het sluiten van het pop-upvenster beëindigt alleen de wachttijd in de interface. Reeds ingediende bewerkingen voor inloggen, registreren, wachtwoordresetten, wisselen, uitloggen en verwijderen worden gewoon uitgevoerd. Nadat de sessiewijziging geslaagd is, vernieuwt Auth de accountlijst die nog wordt gevolgd en informeert het andere tabs. Alleen de `send`-callback voor het verzenden van verificatiecodes ontvangt een `AbortSignal`.

## Inlogmethoden naar behoefte inschakelen

Elk kanaal wordt één keer geconfigureerd. Bij een mislukte aanmeldverificatie wordt `REJECTED` (0) geretourneerd, bij een niet-geregistreerd account `NOT_REGISTERED` (-1), en bij een fout in het verzoek wordt een uitzondering gegenereerd. Alle constanten worden geïmporteerd uit `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` schakelt aanmelden met e-mailadres en wachtwoord in.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` configureert aanmelden via sms en via mobiel nummer en wachtwoord op uniforme wijze.
- Voor alleen aanmelden met mobiel nummer en wachtwoord roept u `setSms(undefined, loginPhone)` aan. Voor alleen aanmelden via sms roept u `setSms(loginSms, undefined, sendSms)` aan. Op de aanmeldpagina schakelt u met [TabLine](https://webc.site/zh/ui/TabLine) tussen kanalen. Wanneer beide mobiele aanmeldmethoden zijn ingeschakeld, schakelt u via [DropChoice](https://webc.site/zh/ui/DropChoice) naast “Mobiel aanmelden” tussen beide. De titel blijft ongewijzigd en de pijl geeft de huidige methode aan. Het mobiele nummer blijft behouden; het wachtwoord en de verificatiecode worden gewist.
- Een nieuwe configuratie vervangt het hele kanaal. Met `offEmail()`, `offSms()` of `offProvider()` kunt u de bijbehorende volledige groep callbacks respectievelijk afmelden.

## Landcode voor mobiele nummers

Aanmelden met mobiel nummer en wachtwoord, aanmelden via sms, registratie en het opnieuw instellen van het wachtwoord maken allemaal gebruik van [InputPhone](https://webc.site/zh/ui/InputPhone). U kunt filteren door een landcode, regionaam of tweeletterige regiocode in te voeren, of een volledig nummer in het veld voor het mobiele nummer plakken. Bij het wisselen van aanmeldmethode of interfacetaal blijven het ingevulde nummer en de landcode behouden.

Auth roept `setName('auth')` aan en slaat het laatst ingevoerde mobiele nummer, de landcode en de regio op het apparaat op in localStorage onder `webc:phone:auth`. De gegevens worden gesynchroniseerd tussen tabbladen met dezelfde oorsprong; wachtwoorden en verificatiecodes worden niet opgeslagen. Bij opnieuw aanmelden met een opgegeven account wordt dat account bij voorkeur ingevuld. Als er geen gegevens zijn, wordt de standaardlandcode afgeleid uit de huidige interfacetaal. Nadat het mobiele nummer is gewist, blijft de landcode behouden. Anderen die hetzelfde apparaat gebruiken, kunnen de opgeslagen nummers ook zien.

Alle callbacks voor mobiele nummers ontvangen een tekenreeks met een plusteken en de landcode. Als u bijvoorbeeld +86 selecteert en `13800000000` invult, wordt bij het verzenden `sendSms(SMS, '+8613800000000', signal)` aangeroepen en bij verificatie `loginSms('+8613800000000', '123456')`. De accountlijst wordt ook in deze notatie ingevuld. Na het wijzigen van de landcode wordt de verificatiecode gewist. Wanneer u terugschakelt naar het oorspronkelijke nummer, wordt de bestaande afteltimer voor opnieuw verzenden hervat.

## Registratie en wachtwoord opnieuw instellen

E-mail en mobiele nummers gebruiken dezelfde callbackindeling. `account` is het e-mailadres of mobiele nummer van het huidige kanaal en `code` is de verificatiecode als tekenreeks, met behoud van eventuele voorloopnullen. Bij een mislukte verificatie wordt `REJECTED` geretourneerd; bij een fout in het verzoek wordt een uitzondering gegenereerd.

- `send(kind, account, signal)` retourneert bij succes het aantal seconden tot het volgende toegestane verzendmoment. In de demo wordt standaard `60` geretourneerd; bij de daadwerkelijke integratie geldt het aantal seconden dat de server retourneert. `kind` is `SMS` (4) voor aanmelden via sms, `SIGNUP` (2) voor registratie of `RESET` (3) voor het opnieuw instellen van het wachtwoord. [InputCode](https://webc.site/zh/ui/InputCode) houdt de tijd afzonderlijk bij per doel, kanaal en account en schakelt de verzendknop uit tijdens het verzenden en de aftelperiode.
- `reset(account, newPassword, code)` geeft bij succes `ACCEPTED` terug. Voor dit kanaal moeten zowel het versturen van een verificatiecode als inloggen met wachtwoord geconfigureerd zijn. Na succes keert het naar de inlogpagina met wachtwoord van dit kanaal terug.
- `signup(account, name, password, code)` registreert en meldt aan, en geeft bij succes `[uid, name]` terug. Voor dit kanaal moet het versturen van een verificatiecode geconfigureerd zijn. Bij een inlogresultaat van `NOT_REGISTERED` kan de registratiestart worden ingeluid. Wanneer alleen registratie is ingeschakeld, kan `setEmail(loginEmail, send, undefined, signup)` worden aangeroepen.
- Bij het klikken op registreren of wachtwoord resetten wordt de ingang bepaald op basis van de voor deze handeling beschikbare kanalen. Wanneer beide worden ondersteund, kiest de gebruiker eerst een telefoonnummer of e-mailadres; wanneer er slechts één is, vult de gebruiker deze direct in; wanneer er geen beschikbare kanalen zijn, wordt de ingang verborgen. Na terugkeer naar de selectiepagina blijven het e-mailadres en het telefoonnummer respectievelijk behouden. Het wachtwoordveld hergebruikt [InputPassword](https://webc.site/zh/ui/InputPassword).
- Wanneer een `agreementUrl` wordt opgegeven, wordt onder de registratieknop de《Gebruikersovereenkomst》getoond. Na het klikken wordt het document geopend via [BoxMd](https://webc.site/zh/ui/BoxMd), waarbij `$LANG` in het adres wordt vervangen door de huidige taal. Na het sluiten van de overeenkomst blijven het oorspronkelijke formulier en de aftelling van de verificatiecode behouden. Wanneer het adres wordt weggelaten, wordt de hele regel verborgen.

## Derde-partijaanmelding

`setProvider(authorize, provider_li)` toont de platforms in de volgorde van de lijst. De authorisatiecallback is `authorize(type_id, uid)`.

- Bij het klikken op de platformknop is `uid` gelijk aan `0`. Bij hernieuwde autorisatie van een afgemeld account wordt het numerieke gebruikers-ID van de desbetreffende regel doorgegeven, zodat verschillende accounts op hetzelfde platform kunnen worden onderscheiden.
- Bij geslaagde autorisatie wordt `[uid, name]` teruggegeven. Bijvoorbeeld: nadat gebruiker「Lin Xia」zich via WeChat heeft aangemeld, toont de hoofdregel「Lin Xia」en de subregel「WeChat」.
- Wanneer de gebruiker de autorisatie annuleert, wordt direct `return` uitgevoerd of `null` teruggegeven. Het pop-upvenster behoudt de oorspronkelijke pagina, de ingevulde inhoud en de oorspronkelijke melding; de gebruiker kan opnieuw proberen. Alleen een uitdrukkelijke terugkeer van `NOT_REGISTERED` leidt, conform de configuratie, tot de registratiestart.
- Het type-ID van het platform komt overeen met `method` in de accountregistratie op de server en gebruikt onderling unieke positieve gehele getallen die `1` tot en met `5` vermijden.

```js
const offProvider = setProvider(authorize, [
  ['Bedrijfsaccount', 'CompanyLogin', 21],
  ['Partners', 'PartnerLogin', 22]
])
```

Elke regel heeft de vorm `[weergavenaam, CSS-klassenaam, type-ID]`. Iconen gebruiken een SVG-achtergrondafbeelding. Dezelfde klassenaam wordt zowel toegepast op de knop in de [DropBar](https://webc.site/zh/ui/DropBar)-regel als op het pop-uppaneel in [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` biedt een voorbeeldlijst van negen platforms en importeert de bijbehorende stijlen. U kunt type-ID's selecteren, sorteren en aanpassen op basis van uw bedrijfsbehoefte. Voor volledige aanpassing importeert u alleen `setProvider` en levert u eigen stijlen.

## Sessies en synchronisatie

- `onAuth(renderUser, showError?)` raadpleegt de account bij de eerste abonnement en geeft vervolgens het huidige gebruikers-ID en de lijst door aan `renderUser(uid, rows)`. Als er geen huidige account bestaat, is het ID `0`. Bij een mislukte opvraging wordt alleen `showError(error)` aangeroepen. Geen van beide callbacks vereist een terugkeerwaarde.
- `setBroadcast('app:auth')` activeert synchronisatie van tabs op hetzelfde domein. Het kanaal stuurt alleen verfrisnotificaties; elke tab raadpleegt zelf de account. Nadat de applicatie de sessie elders heeft aangepast, roept u `await authRefresh()` aan. Het wacht tot deze verfrissing voltooid is; de lijst wordt via `onAuth` bezorgd.
- `init`, `onAuth` en elke `setXxx` retourneren een onafhankelijke opschonningsfunctie. Ropaat `offWatch()` aan om af te abonneren bij het verlaten van een pagina. Ropaat `offAccounts()`, `offEmail()` enz. aan om configuraties vrij te geven bij het wisselen van applicatie.
- Gebruik de benoemde export `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')` voor geïsoleerde aanmeldingsinstanties. `methods(channel)` geeft het callback-array voor dat kanaal terug, `providerLi()` geeft `[autorisatiefunctie, platformlijst]` terug, `renderAvatar` rendert het account-icoon en `phone_name` is de naam van het concept voor het telefoonnummer. Retourneert een onafhankelijke instantie van `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]`. De standaard-export van het module deelt een applicatieniveau-instantie met `setEmail`, `setSms` en `setProvider`.

## Dialogen en inbedding

`authOpen(dom?)` is gekoppeld aan [Box](https://webc.site/zh/ui/Box) en wordt standaard gemonteerd op de hoek-knooppunt van de pagina. Bij geslaagde aanmelding of wissel wordt `[uid, name]` teruggegeven; bij sluiten, annuleren of nog niet geïnitieerd wordt `false` teruggegeven. Na het sluiten wordt de focus hersteld. Ropaat `const [result, close] = authDialog(dom)` aan om de dialoog handmatig te sluiten bij het ontlaaden van de pagina, en gebruik `await result` voor hetzelfde resultaat.

Gebruik de standaard-export `Auth` voor inbedding. Ropaat `const unmount = Auth(dom, onDone)` aan om te monteren; bij succes wordt de optionele callback `onDone([uid, name])` uitgevoerd. Ropaat `unmount()` aan bij het verlaten van de pagina.

## Automatisch pop-up bij aanvragen die aanmelding vereisen

Voer `webc add api` uit en roep [init(url)](https://webc.site/zh/ui/api) aan in de toepassingstoegangspunt. De standaardconfiguratie verwerkt `NeedSignin` via [Auth.hix](https://webc.site/zh/ui/Auth.hix). Gelijktijdige aanvragen delen één dialoog; elke aanvraag behoudt de oorspronkelijke fout. Na de aanmelding beslist de zakelijke logica of er opnieuw geprobeerd wordt. Bij gebruik van alleen een onafhankelijke aanmeldingsbox is geen RPC-configuratie nodig.

Bewaar de oorspronkelijke terugkeerwaarde wanneer u de gegenereerde aanmeldings-RPC aan de accountinterface koppel. De aanmeldingsinterface moet gastoproepen toelaten.

```js
setEmail(loginRpc)
```

## Demo-accounts en -wachtwoorden

De demo maakt geen verbinding met echte diensten; voer geen echte wachtwoorden in. Klik op "Reset demo" om de oorspronkelijke accounts te herstellen.

- Mira · `mira@example.com` · Wachtwoord `demo` · Huidig account
- Kai · `kai@example.com` · Wachtwoord `demo` · Ingelogd, klik om te wisselen
- Alex · `demo@example.com` · Wachtwoord `demo` · Uitgelogd, klik om opnieuw in te loggen
- Voer op de inlogpagina voor e-mail `new@example.com` en een willekeurig demowachtwoord in. Selecteer na verzending 'Registreren via e-mail'. Het e-mailadres is al ingevuld; kies zelf een bijnaam en wachtwoord. Kies voor mobiel inloggen +86, voer `13800000000` in en gebruik wachtwoord `demo`. U kunt ook overschakelen naar inloggen via sms. De demoverificatiecode voor registratie, wachtwoordherstel en inloggen via sms is steeds `123456`. Tijdens het verzenden wordt alleen een Load-animatie weergegeven. De verzendknop is uitgeschakeld tijdens het verzenden en gedurende de afteltijd van 60 seconden voor opnieuw verzenden. Na succesvol verzenden toont de knop 'Verificatiecode verzonden' en het resterende aantal seconden. Het invoerveld kan gewoon worden ingevuld.
- Voor inloggen met derde-partijaccounts zijn Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab en Facebook beschikbaar. Klik op de neerwaartse pijl om meer inlogmethoden te verkennen. De WeChat-demogebruiker is 'Lin Xia'. Het wijzigen van de taal verandert alleen de weergavenamen van de platforms. Alle autorisaties worden lokaal gesimuleerd.

## Synchronisatie tussen tabbladen

Open twee demopagina's in dezelfde browser en open op beide de accountlijst. Wissel op de eerste pagina naar Kai; op de tweede pagina wordt het huidige account gesynchroniseerd en bovenaan geplaatst. Probeer vervolgens uit te loggen of een account te verwijderen. De invoer in inlog- en registratieformulieren die u aan het invullen bent, blijft behouden.

De demo simuleert een back-end met lokale opslag binnen dezelfde oorsprong. De accountlijst deelt alleen numerieke id's, de inlogstatus en de inlogmethode. Het telefoonnummer wordt afzonderlijk opgeslagen onder `webc:phone:auth-demo`; klik op 「Demo opnieuw instellen」 om het te wissen. Bijnamen en wachtwoorden worden alleen in het geheugen van de huidige pagina bewaard. Op andere pagina's worden zelf aangemaakte accounts weergegeven als 「Demogebruiker」. Configureer bij de daadwerkelijke integratie het broadcastkanaal met `setBroadcast`.

## Inloggen en accountbeheer

- Het huidige account staat altijd bovenaan. Klik op een accountrij of op de pijl naar rechts om dat account te openen. Klik op een account waaruit u bent uitgelogd om opnieuw in te loggen.
- Wanneer u op een desktop met de muis over een accountrij beweegt of deze via het toetsenbord focus geeft, verschijnen de actieknoppen op de plaats van de profielfoto. Op apparaten met een aanraakscherm zijn de actieknoppen altijd zichtbaar. Klik op de vervolgkeuzedriehoek rechts van het account en selecteer 「Uitloggen」 om uit dat account uit te loggen. Klik op de prullenbak om de vermelding van een uitgelogd account te verwijderen.
- Met 「Alles uitloggen」 rechtsonder in de lijst logt u alle accounts op dit apparaat uit; de vermeldingen blijven behouden. Nadat alle accounts zijn uitgelogd, wordt alleen 「Account toevoegen」 weergegeven.
- Bij veel accounts neemt de lijst maximaal 40% van de hoogte van het viewport in beslag. U kunt scrollen met het muiswiel, via aanrakingen of door de schuifbalk te slepen.
- Klik links op 「Account toevoegen」 om het inlogformulier te openen. Klik op de terugpijl linksboven om terug te keren naar de accountlijst. Als er twee manieren zijn om te registreren of een reset uit te voeren, gaat de terugpijl in het formulier eerst terug naar de keuzepagina en vervolgens naar de oorspronkelijke inlogmethode. Als u na inloggen via sms overstapt op registratie en vervolgens teruggaat, blijft het telefoonnummer behouden en wordt de verificatiecode gewist.
- De knoppen voor inloggen via derden worden afhankelijk van de beschikbare breedte op één rij geplaatst. Is er onvoldoende ruimte, klik dan op 「Meer inlogmethoden」 om het pictogrammenpaneel uit te vouwen. Selecteer een platform met de pijltjestoetsen en druk op Enter om in te loggen.
- E-mail- en mobielinloggen kunnen worden gewisseld. Bij het wisselen blijven het e-mailadres en het telefoonnummer behouden, maar worden het wachtwoord en de verificatiecode gewist. Na een succesvolle wachtwoordreset keert u terug naar het wachtwoordinloggen van het betreffende kanaal.
