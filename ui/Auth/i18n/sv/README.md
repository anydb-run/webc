# Inloggning, registrering och växling mellan flera konton

Kör `webc add Auth`. Om du även behöver en inbyggd inställningssida, kör `webc add UserConf`. Bind först kontohanteringsgränssnittet och välj sedan vilka inloggningsmetoder som ska vara tillgängliga. E-post, mobil lösenord, SMS och auktorisering via tredje part kan alla aktiveras oberoende av varandra.

Kontostatus kan prenumereras på separat. Formuläret och kontolistan laddas först när inloggningsrutan öppnas eller den inbäddade vyn monteras. Under väntan visas `Load`. Om pop-up-fönstret stängs monteras försenade moduler inte.

## Initialisering av kontohantering

De fem första parametrarna i `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` är funktioner som tillhandahålls av applikationen. I exemplet är `initSettings` `init`-funktionen från [UserConf](https://webc.site/zh/ui/UserConf). Den sjätte parametern är funktionen för att montera inställningssidan; om den utelämnas döljs inställningsingången. Den sjunde parametern är Markdown-adressen till användaravtalet. Om endast avtalet behövs skickas `undefined` som sjätte parameter.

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

## Kontoinställningar

Både det aktuella kontot och andra inloggade konton kan visa en åtgärdsmeny med »Inställningar«. När den klickas öppnas den valda kontots information i samma pop-up, samtidigt som den nuvarande inloggade identiteten behålls. Klicka på »Tillbaka« uppe till vänster för att återgå till listan, och stäng pop-up-fönstret med knappen nedanför. Utloggade konton har ingen inställningsingång.

`settings(dom, uid, refresh, onBack)` monterar inställningarna baserat på användar-ID och returnerar en funktion för att avmontera dem. En anpassad inställningssida anropar `onBack()` för att återgå till kontolistan. När informationen har sparats framgångsrikt anropas `refresh()` för att uppdatera kontolistan. Med [UserConf](https://webc.site/zh/ui/UserConf) kan du i tur och ordning lägga till profilbild, användarnamn, flera e-postadresser, flera mobilnummer, lösenord och anpassade fält. I demonstrationen används verifieringskoden `123456` och det ursprungliga lösenordet är `demo`. Ändringarna behålls endast på den aktuella sidan.

## Vad returneras vid lyckad inloggning?

Efter lyckad inloggning med e-postlösenord, mobil lösenord, SMS-verifieringskod eller tredje parts inloggning returneras `[uid, name]`. Samma två värden returneras vid registrering och inloggning samt vid växling mellan konton. `uid` är ett heltalsanvändar-ID som tilldelas av servern, och `name` är en sträng med användarens smeknamn. Gränssnittet visar smeknamnet, medan kontohanteringen alltid använder `uid`.

- `loginEmail(email, password)` returnerar `[1, 'Mira']` vid framgång.
- `loginPhone(phone, password)` och `loginSms(phone, code)` returnerar båda `[4, 'Noah']` när de loggar in på samma konto.
- `authorize(type_id, uid)` returnerar till exempel `[1042, '林夏']` när WeChat-auktoriseringen lyckas.

Ovanstående är demonstrationdata. Alla backend-anrop kan returnera resultatet direkt eller returnera ett Promise som löser ut till resultatet. Vid lyckad inloggning bör servern redan ha etablerat en session, och nästa anrop till `accountLi()` kan läsa samma `uid` och `name`, med radens status satt till `CURRENT`.

## Vad returneras för kontolistan?

`accountLi()` returnerar en array med kontorader, där varje rad har formatet `[uid, name, state, method, account?, avatar?]`. Om inga poster finns returneras `[]`. Om anropet misslyckas kastas ett fel, och gränssnittet erbjuder möjlighet att försöka igen.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` och `name` överensstämmer med resultaten från inloggningen. Varje användare representeras av en rad. När ett mobilnummer byter från lösenordsbaserad inloggning till SMS-inloggning uppdateras `method` i den befintliga raden.
- `state` anger kontots status. `CURRENT` (2) är det aktuella kontot, `SIGNIN` (1) är ett annat inloggat konto och `EXITED` (0) är ett utloggat konto. Endast en rad kan vara det aktuella kontot.
- `method` är ett numeriskt kodnummer för inloggningsmetoden. E-post är `EMAIL` (1), mobil lösenord är `PHONE` (5) och SMS är `SMS` (4). För inloggning via tredje part anges plattformens ID direkt från `setProvider`.
- `account` är en sträng med e-postadressen eller mobilnumret, som används för visning i listan och för att fylla i informationen vid omloggningsförsök. För mobilnummer behålls landskoden och inledande nollor. Om kontot och smeknamnet är identiska visas de endast en gång.
- `avatar` är en valfri bildadress till en [profilbild](https://webc.site/zh/ui/Avatar). För konton från tredje part som har en profilbild lämnas den femte kolumnen tom; om det inte finns någon profilbild kan raden avslutas direkt efter den fjärde kolumnen. Om ingen adress skickas eller om bilden inte kan laddas visas varken profilbild, första tecknet i smeknamnet eller en platshållarbild. Profilbilden visas längst till höger i raden, och för utloggade konton visas den i grått.

Till exempel, i `[1042, 'Lin Xia', CURRENT, 15]` identifierar `1042` användaren och `15` WeChat. Serverdelen returnerar endast plattforms-ID:t, och både listan och inloggningsknappen använder plattformsnamnet från `setProvider`: på kinesiska visas ”Weixin” och på engelska ”WeChat”. Varken användar-ID eller plattforms-ID visas i gränssnittet.

## Växling, utloggning och borttagning

- `switchAccount(uid)` växlar till ett inloggat konto eller öppnar det aktuella kontot. Vid framgång returneras `[uid, name]`.
- `signout(uid)` loggar ut ett konto. Vid framgång returneras `ACCEPTED`, och raden behålls med statusen ändrad till `EXITED`.
- `signoutAll()` loggar ut alla konton på enheten. Vid framgång returneras `ACCEPTED`, och alla poster behålls.
- `forget(uid)` tar bort visningsposten för ett utloggat konto från den lokala listan på servern. Vid framgång returneras `ACCEPTED`. Användaren kan fortfarande logga in igen.

Värdet för `ACCEPTED` är `1`. Om någon av ovanstående åtgärder nekas returneras `REJECTED` (0). Vid ett fel i anropet kastas ett fel. Under åtgärden visas [Load](https://webc.site/zh/ui/Load)-animationen på samma plats. Vid framgång hämtas listan om; vid misslyckande kan försöket upprepas.

Att stänga pop-up-fönstret avslutar endast väntan i gränssnittet. Inloggning, registrering, återställning av lösenord, växling, utloggning och borttagning som redan har skickats fortsätter att exekveras. När sessionen har ändrats framgångsrikt uppdaterar Auth de kontolistor som fortfarande prenumererar och meddelar andra flikar. Endast `send`-återkallelsen för att skicka verifieringskoder tar emot en `AbortSignal`.

## Aktivera inloggningsmetoder vid behov

Varje kanal konfigureras en gång. Om inloggningsverifieringen misslyckas returneras `REJECTED` (0), om kontot inte är registrerat returneras `NOT_REGISTERED` (-1), och vid fel i anropet kastas ett undantag. Alla konstanter importeras från `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` aktiverar inloggning med e-post och lösenord.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` konfigurerar SMS- och mobilinloggning med lösenord på ett enhetligt sätt.
- Om endast mobilnummer med lösenord används kan `setSms(undefined, loginPhone)` anropas. Om endast SMS används kan `setSms(loginSms, undefined, sendSms)` anropas. Inloggningssidan använder [TabLine](https://webc.site/zh/ui/TabLine) för att växla kanal. När båda mobilinloggningsmetoderna är aktiverade växlar man via [DropChoice](https://webc.site/zh/ui/DropChoice) bredvid ”Mobilinloggning”. Rubriken förblir oförändrad och en pil markerar aktuell metod. Behåll mobilnumret och rensa lösenordet och verifieringskoden.
- En ny konfiguration ersätter hela kanalen. Genom att anropa `offEmail()`, `offSms()` eller `offProvider()` kan hela callback-gruppen avregistreras för respektive del.

## Mobilens landskod

Inloggning med mobilnummer och lösenord, SMS-inloggning, registrering och återställning av lösenord använder gemensamt [InputPhone](https://webc.site/zh/ui/InputPhone). Man kan filtrera genom att ange landskod, regionnamn eller tvåsiffrig regionkod, och man kan också klistra in ett komplett nummer i mobilnummerfältet. När inloggningsmetod eller gränssnittsspråk byts behålls det ifyllda numret och landskoden.

Auth anropar `setName('auth')` och sparar det senast angivna mobilnumret, landskoden och regionen i den lokala localStorage-posten `webc:phone:auth`. Synkronisering sker mellan flikar med samma ursprung; lösenord och verifieringskod sparas inte. När man loggar in igen med ett angivet konto prioriteras att fylla i det kontot. Om inga uppgifter finns härleds en standardlandskod utifrån det aktuella gränssnittsspråket. När mobilnumret rensas behålls landskoden. Andra personer på en delad enhet kan också se de sparade numren.

Alla mobil-callbacks tar emot strängar med plustecken och landskod. Om man till exempel väljer +86 och fyller i `13800000000` anropas `sendSms(SMS, '+8613800000000', signal)` vid sändning och `loginSms('+8613800000000', '123456')` vid verifiering. Kontolistan fylls också i med samma format. När landskoden byts rensas verifieringskoden; om man byter tillbaka till det ursprungliga numret kan den tidigare nedräkningen för att skicka igen fortsätta.

## Registrering och återställning av lösenord

E-post och mobilnummer delar följande callback-format. `account` är e-postadressen eller mobilnumret för den aktuella kanalen, och `code` är verifieringskodsträngen med bevarade inledande nollor. Vid misslyckad verifiering returneras `REJECTED`; vid fel i anropet kastas ett undantag.

- `send(kind, account, signal)` returnerar vid framgång antalet sekunder till nästa tillåtna sändning. Demonstrationen returnerar `60` som standard; vid skarp anslutning gäller sekunderna som servern returnerar. `kind` är SMS-inloggning `SMS` (4), registrering `SIGNUP` (2) eller återställning av lösenord `RESET` (3). [InputCode](https://webc.site/zh/ui/InputCode) räknar separat för varje användningsområde, kanal och konto, och skicka-knappen är inaktiverad under sändning och nedräkning.
- `reset(account, newPassword, code)` returnerar `ACCEPTED` vid framgång. Kanalen måste ha både sändning av verifieringskod och inloggning med lösenord konfigurerade. Efter framgång återgår man till sidan för lösenordsinloggning för kanalen.
- `signup(account, name, password, code)` registrerar och loggar in och returnerar `[uid, name]` vid framgång. Kanalen måste även ha sändning av verifieringskod konfigurerad. När inloggning returnerar `NOT_REGISTERED` kan registreringsflödet startas. Om endast registrering är aktiverad kan `setEmail(loginEmail, send, undefined, signup)` anropas.
- När man klickar på registrering eller återställning av lösenord avgör de kanaler som är tillgängliga för den aktuella åtgärden vilken ingång som visas. Om båda stöds väljer man först mobilnummer eller e-post; om endast en stöds fyller man i den direkt; om ingen kanal är tillgänglig döljs ingången. Efter återgång till valsidan behålls e-postadressen och mobilnumret separat. Lösenordsfältet återanvänder [InputPassword](https://webc.site/zh/ui/InputPassword).
- När `agreementUrl` anges visas ”Användaravtal” under registreringsknappen. Vid klick öppnas dokumentet via [BoxMd](https://webc.site/zh/ui/BoxMd), och `$LANG` i adressen ersätts med det aktuella språket. När avtalet stängs behålls det ursprungliga formuläret och nedräkningen för verifieringskoden. Om adressen utelämnas döljs hela raden.

## Inloggning med tredjepartstjänster

`setProvider(authorize, provider_li)` visar plattformarna i listordning. Autoriserings-callbacken är `authorize(type_id, uid)`.

- När man klickar på en plattformsknapp är `uid` `0`. Vid omauktorisering från ett utloggat konto skickas radens numeriska användar-ID så att flera konton på samma plattform kan skiljas åt.
- Vid lyckad auktorisering returneras `[uid, name]`. Om användaren ”Lin Xia” till exempel loggar in via WeChat visas ”Lin Xia” på huvudraden och ”WeChat” på den andra raden.
- När användaren avbryter auktoriseringen görs direkt `return` eller så returneras `null`. Popup-fönstret behåller den ursprungliga sidan, ifyllt innehåll och det ursprungliga meddelandet, så att man kan försöka igen. Endast om `NOT_REGISTERED` uttryckligen returneras går man in i registreringsflödet enligt konfigurationen.
- Plattformens typ-ID överensstämmer med `method` i serverns kontopost och ska vara ett unikt positivt heltal som undviker `1` till `5`.

```js
const offProvider = setProvider(authorize, [
  ['Företagskonto', 'CompanyLogin', 21],
  ['Samarbetspartner', 'PartnerLogin', 22]
])
```

Varje rad är `[visningsnamn, CSS-klassnamn, typ-ID]`. Ikonen använder en SVG-bakgrundsbild. Samma klassnamn tillämpas både på radknappen i [DropBar](https://webc.site/zh/ui/DropBar) och i popup-panelen [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` tillhandahåller en exempelista över nio plattformar och importerar tillhörande stilar. Du kan välja, sortera och ändra typ-ID:n efter affärsbehov. Vid fullständig anpassning behöver du endast importera `setProvider` och tillhandahålla dina egna stilar.

## Session och synkronisering

- `onAuth(renderUser, showError?)` hämtar kontot vid första prenumerationen och skickar därefter det aktuella användar-ID:t och listan till `renderUser(uid, rows)`. Om det inte finns något aktuellt konto är ID:t `0`. Vid misslyckad hämtning anropas endast `showError(error)`. Inget av de två callback-funktionerna behöver returnera något värde.
- `setBroadcast('app:auth')` aktiverar synkronisering mellan flikar med samma ursprung. Kanalen skickar endast uppdateringsaviseringar, och varje sida hämtar själv sitt konto. Om sessionen ändras någon annanstans i applikationen, anropa `await authRefresh()`. Den väntar tills uppdateringen är klar, och listan levereras via `onAuth`.
- `init`, `onAuth` och varje `setXxx` returnerar en oberoende städningsfunktion. När du lämnar sidan, anropa `offWatch()` för att avbryta prenumerationen. När du byter applikation, anropa `offAccounts()`, `offEmail()` m.fl. för att frigöra konfigurationen.
- När du behöver isolerade inloggningsinstanser, använd den namngivna exporten `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` returnerar en array med callback-funktioner för den angivna kanalen, `providerLi()` returnerar `[auktorisationsfunktion, plattformslista]`, `renderAvatar` renderar kontots profilbild och `phone_name` är namnet på utkastet för mobilnummer. Returnerar en oberoende instans `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]`. Modulens standardexport delar applikationsnivåinstansen med `setEmail`, `setSms` och `setProvider`.

## Pop-up-fönster och inbäddning

`authOpen(dom?)` är redan kopplad till [Box](https://webc.site/zh/ui/Box) och fästs som standard vid sidans rotnod. Vid lyckad inloggning eller kontobyte returneras `[uid, name]`; vid stängning, avbrytning eller om fönstret ännu inte har initierats returneras `false`. Fokus återställs efter stängning. Om pop-up-fönstret ska stängas manuellt när sidan avlastas, anropa `const [result, close] = authDialog(dom)` och använd `await result` för att få samma resultat.

För inbäddning används standardexporten `Auth`. Anropa `const unmount = Auth(dom, onDone)` för att fästa komponenten. Vid framgång anropas den valfria callback-funktionen `onDone([uid, name])`. När du lämnar sidan, anropa `unmount()`.

## Automatiskt pop-up-fönster vid inloggningskrav

Kör `webc add api` och exekvera [init(url)](https://webc.site/zh/ui/api) i applikationens ingångspunkt. Standardkonfigurationen hanterar `NeedSignin` via [Auth.hix](https://webc.site/zh/ui/Auth.hix). Samtidiga anrop delar ett pop-up-fönster, och varje anrop behåller sitt ursprungliga fel. Efter inloggning avgör affärslogiken om anropet ska försökas igen. Om endast en separat inloggningsruta används krävs ingen RPC-konfiguration.

När den genererade inloggnings-RPC:n binds till kontointerfacet, behåll det ursprungliga returvärdet. Inloggningsinterfacet bör tillåta anrop från gäster.

```js
setEmail(loginRpc)
```

## Demonstrationskonton och lösenord

Demonstrationen ansluter inte till en verklig tjänst. Ange inga verkliga lösenord. Klicka på "Återställ demonstration" för att återställa till startkontot.

- Mira · `mira@example.com` · Lösenord `demo` · Aktuellt konto
- Kai · `kai@example.com` · Lösenord `demo` · Inloggad, klicka för att byta
- Alex · `demo@example.com` · Lösenord `demo` · Utloggad, klicka för att logga in igen
- På inloggningssidan för e-post, ange `new@example.com` och valfritt demonstrationslösenord. Välj sedan "Registrera via e-post". E-postadressen är redan ifylld; ange själv ett smeknamn och lösenord. För inloggning med mobilnummer, välj +86 och ange `13800000000` med lösenordet `demo`. Du kan även byta till SMS-inloggning. Demonstrationskoden för registrering, lösenordsåterställning och SMS-inloggning är alltid `123456`. Under sändning visas endast en laddningsanimation. Skicka-knappen är inaktiverad under sändning samt under 60 sekunders omförsöksnedräkning. Efter lyckad sändning visar knappen "Verifieringskod skickad" med återstående sekunder, och inmatningsfältet kan fortsätta användas.
- Inloggning med tredjepartskonton erbjuder Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab och Facebook. Klicka på rullgardinspilen för att prova fler inloggningssätt. Demonstrationsanvändaren i WeChat är "Lin Xia". Att byta språk ändrar endast plattformarnas visningsnamn. All auktorisering är en lokal simulering.

## Synkronisering mellan flera flikar

Öppna två demonstrationsidor i samma webbläsare och öppna kontolistan på båda. Byt till Kai på den första sidan; det aktuella kontot på den andra sidan synkroniseras och flyttas till toppen. Prova sedan att logga ut eller ta bort ett konto. Pågående inloggnings- och registreringsformulär behåller sin inmatning.

Den lokala lagringen i samma ursprung simulerar backenden för demonstrationen. Användarlistan delar endast digitala ID:n, inloggningsstatus och inloggningsmetoder. Mobilnumret används separat med `webc:phone:auth-demo`. Klicka på "Återställ demonstration" för att rensa det. Smeknamn och lösenord sparas endast i minnet på den aktuella sidan; på andra sidor visas egenskapade konton som "demonstrationsanvändare". Vid produktionstillkoppling, konfigurera sändningskanalen med `setBroadcast`.

## Inloggning och kontohantering

- Det aktuella kontot visas alltid först. Klicka på kontoraden eller pilen åt höger för att gå till det kontot. Klicka på ett utloggat konto för att logga in igen.
- När du håller muspekaren över en kontorad på skrivbordet eller fokuserar på den med tangentbordet visas åtgärdsknapparna på sin ursprungliga plats. På pekskärmsenheter är åtgärdsknapparna alltid synliga. Klicka på triangeln till höger om kontot och välj "Logga ut" för att logga ut från det kontot. Klicka på papperskorgen för att ta bort visningsposten för ett utloggat konto.
- "Logga ut från alla" längst ner till höger i listan loggar ut från alla konton på enheten men behåller posterna. Efter att alla har loggats ut visas endast "Lägg till konto".
- När det finns många konton upptar listan högst 40 % av vyns höjd. Du kan bläddra med skrollhjulet, genom beröring eller genom att dra i rullningslisten.
- Klicka på "Lägg till konto" till vänster för att öppna inloggningsformuläret. Klicka på pilen för att gå tillbaka i det övre vänstra hörnet för att återgå till kontolistan. När det finns två sätt att registrera sig eller återställa kontot, leder formulärets tillbakapil först till valsidan och sedan tillbaka till den ursprungliga inloggningsmetoden. Vid övergång från SMS-inloggning till registrering behålls mobilnumret vid återgång, men verifieringskoden rensas.
- Knapparna för tredjepartsinloggning radas upp på en rad utifrån tillgängligt utrymme. Om utrymmet inte räcker till, klicka på "Fler inloggningsmetoder" för att expandera ikonpanelen. Välj plattform med piltangenterna och tryck på Enter för att logga in.
- Du kan växla mellan inloggning med e-post och mobilnummer. Vid växling behålls e-postadressen respektive mobilnumret, medan lösenord och verifieringskod rensas. Efter en lyckad lösenordsåterställning återgår du till lösenordsinloggning för den aktuella kanalen.
