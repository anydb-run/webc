# Combineer accountinstellingen naar behoefte

Maak de instellingenpagina met `init(load)` en `push` velden in de gewenste weergavevolgorde. Elke instantie wordt onafhankelijk geconfigureerd; niet toegevoegde velden worden niet weergegeven. Voor een minimale configuratie is slechts één veld nodig.

```js
const settings = init(load).push(nameField(rename))
```

Bij het openen van de instellingenpagina wordt eerst `Load` weergegeven. Zodra de gegevens klaar zijn, wordt het overzicht getoond. Het menu en het bevestigingsvenster voor verwijderen worden pas geladen wanneer de contactenlijst wordt geopend; tijdens het laden wordt `Load` weergegeven. De componenten voor telefoonnummerinvoer, verificatiecode, wachtwoord of afbeeldingsbijsnijden worden pas geladen bij het openen van de bewerkingspagina. Gedurende de wachttijd kan worden teruggegaan; vertraagde resultaten overschrijven de huidige pagina niet.

De schakelaar "Bestaand profielbeeld" in de demonstratie dient ter vergelijking van de twee invoegpunten: uploaden en bijsnijden. Wanneer deze wordt uitgeschakeld en vervolgens weer ingeschakeld, wordt het laatst opgeslagen profielbeeld hersteld. De schakelaar heeft alleen invloed op de demonstratie; bij integratie wordt de weergavestatus bepaald door het profielbeeldadres in de gegevens.

## Velden combineren

`push(...field_li)` geeft dezelfde mount-functie terug en ondersteunt kettelaanroep. Velden die tijdens het openen van de pagina worden toegevoegd, behouden de reeds ingevoerde waarden en de aftelling van de verificatiecode.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` is de `init` van [Auth](https://webc.site/zh/ui/Auth). U kunt ook rechtstreeks `const unmount = settings(dom, uid, onSaved, onBack)` aanroepen. Wanneer `onBack` wordt meegegeven, wordt op de startpagina een terugknop weergegeven. Na een succesvolle opslag wordt de optionele `onSaved` aangeroepen om de externe accountlijst te verversen. Roep `unmount()` aan bij het verlaten van de pagina.

## Bewerkingsmethoden

- Wanneer er geen profielbeeld is, wordt "Profielbeeld" weergegeven. Door op de tekst of het potlood te klikken, kan direct een afbeelding worden geselecteerd. Wanneer er al een profielbeeld is, leidt een klik op de afbeelding of het potlood naar [ImgCrop](https://webc.site/zh/ui/ImgCrop), waar het beeld opnieuw kan worden bijgesneden of vervangen. Het profielbeeld wordt pas na opslag bijgewerkt.
- De gebruikersnaam wordt ter plekke bewerkt met [InlineEdit](https://webc.site/zh/ui/InlineEdit). Druk op Enter om op te slaan en op Esc om te annuleren.
- Wachtwoord en contactgegevens worden op afzonderlijke pagina's bewerkt. Bij terugkeer worden niet-verzonden wijzigingen weggegooid. Op de startpagina van de instellingen worden alleen het hoofd-e-mailadres en het hoofdtelefoonnummer weergegeven.

## Gegevens lezen

`load(uid, signal)` geeft `[gebruikersnaam, e-mailadressen, telefoonnummers, profielbeeldadres, of er al een wachtwoord is ingesteld]` terug. Elk contactitem heeft de vorm `[waarde, isHoofditem]`. Van elk type contactgegevens is er precies één hoofditem; een lege lijst wordt weergegeven als `[]` en een ontbrekend profielbeeld als een lege string. Geef geen wachtwoord terug.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` is de gebruikers-ID van de rij waarvoor de instellingen zijn geopend en kan afwijken van het huidige account. De server dient aan de hand van deze ID de inlogstatus en de toegangsrechten te controleren. Bij een mislukte laadpoging kan opnieuw worden geprobeerd. Bij het verlaten van de instellingenpagina wordt het laden geannuleerd en worden vertraagde resultaten genegeerd.

## Gegevens opslaan

Een callback kan direct een resultaat retourneren of een Promise. Behalve voor uploaden en het verzenden van verificatiecodes wordt bij een succesvolle opslag `1` geretourneerd, bij een weigering `0`, en bij een verzoekfout wordt een uitzondering direct gegooid. Bij een mislukking blijven de invoerwaarden behouden. Herhaaldelijk verzenden is tijdens de opslag verboden. Nadat het venster is afgesloten of een resultaat is geretourneerd, worden reeds verzonden bewerkingen voltooid; bij succes wordt de externe lijst alsnog geüpdatet.

- `rename(uid, name)` slaat de gebruikersnaam op met begin- en eindspaties verwijderd, wat overeenkomt met de weergavenaam in de accountlijst.
- `upload(uid, file)` accepteert een bijgesneden PNG-bestand van 512 × 512. Bij succes wordt een weergeefbaar profielbeeldadres geretourneerd, bij een mislukking een lege string. Met `avatarField(upload, renderAvatar)` kan de weergave van het profielbeeld worden aangepast; `renderAvatar(dom, url)` geeft een unmount-functie terug. Het profielbeeldadres moet door een canvas kunnen worden gelezen. Als de weergegeven waarde een resource-identificator is, kan een derde parameter `source(value, container)` worden meegegeven om een leesbaar afbeeldingsadres terug te geven.
- De vierde parameter van `avatarField(upload, renderAvatar, source, min_size)` kan de minimale bijsnijdlengte op de originele afbeelding specificeren. Standaard wordt bij een weergave van 2× een resolutie van 256 pixels behouden. Bij gebruik van de standaardweergave kan worden geschreven: `avatarField(upload, undefined, undefined, 320)`. Bij een mislukte afbeeldingsdecodering of onvoldoende afmetingen kan niet worden opgeslagen.
- `changePassword(uid, current, next)` wijzigt het wachtwoord. Bij het voor het eerst instellen van een wachtwoord is `current` een lege string. De interface controleert het nieuwe wachtwoord tweemaal; de server valideert zowel het huidige als het nieuwe wachtwoord.

## Meerdere e-mailadressen en telefoonnummers

Beide soorten contactgegevens gebruiken dezelfde bediening. Bij de eerste klik op het potlood wordt direct een nieuw item toegevoegd. Wanneer er al items bestaan, leidt een klik op het potlood naar de beheerlijst, waar met de plusknop onderaan meer items kunnen worden toegevoegd. Elk item kan worden bewerkt. Via het menu van andere items kan een item als hoofditem worden ingesteld of worden verwijderd. Om een hoofditem te verwijderen, moet eerst een ander item als hoofditem worden ingesteld.

- `send(uid, value, signal)` stuurt een verificatiecode naar een nieuw e-mailadres of telefoonnummer en geeft het aantal seconden terug dat moet worden gewacht voor een herhaald verzenden. Bij een mislukking wordt een uitzondering gegooid. Bij het annuleren van de bewerking wordt het verzenden stopgezet. Telefoonnummers bevatten de internationale landcode, bijvoorbeeld `+8613900000000`.
- `save(uid, previous, value, code)` valideert en voegt contactgegevens toe of vervangt ze. Bij toevoegen is `previous` een lege string; het eerste item wordt automatisch het hoofditem. Bij vervanging blijft de oorspronkelijke hoofdstatus behouden.
- `primary(uid, value)` stelt de opgegeven waarde in als het enige hoofditem voor dit type. Het oorspronkelijke hoofditem blijft behouden als gewoon item.
- `remove(uid, value)` verwijdert een niet-hoofditem.

## Uitbreiding

`settings.push(customField)` voegt een aangepaste component toe. `customField(dom, uid, profile, onSaved, open)` ontvangt een mount-node, de gebruikers-ID, de huidige gegevens, een callback voor het verversen en een functie om subpagina's te openen. De component kan [EditRow](https://webc.site/zh/ui/EditRow) combineren. Na een succesvolle opslag wordt `onSaved?.()` aangeroepen. De component geeft een unmount-functie terug om eigen listeners en resources vrij te geven.

Roep `open(view)` aan om naar een subpagina te gaan. `view(body, setTitle, back)` monteert inhoud in `body`, werkt de titel bij met `setTitle(text)` en geeft een unmount-functie terug. Na een succesvolle opslag of annulering wordt `back()` aangeroepen. Voor meerdere paginalagen kan met `open(view, previous)` worden opgegeven hoe de vorige pagina opnieuw moet worden opgebouwd; als deze parameter wordt weggelaten, wordt de startpagina van de instellingen geopend.
