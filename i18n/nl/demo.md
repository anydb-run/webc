# Handleiding voor het schrijven en debuggen van demo's

Elke component heeft onder `ui/<Comp>/demo/` een zelfstandige, geïsoleerde preview, zonder backend-afhankelijkheden of voorafgaande koppelingen en met ondersteuning voor meerdere talen, wat onafhankelijk debuggen en geautomatiseerde acceptatietests in de browser vergemakkelijkt.

## 1. Richtlijnen voor het schrijven van demo's (`ui/<Comp>/demo/`)

- Het instapbestand `demo/_.js` exporteert een pure functie `(dom) => unmount`; bij het ontmounten worden de component, de `i18n`-abonnementen en de DOM-knooppunten opgeruimd met `$un([...], () => $rm(dom, wrap))`.
- De demotekst wordt geschreven in `demo/i18n/zh/_.nt` en ter plekke bijgewerkt via `$i18n` (hardcoderen van natuurlijke-taalstrings is verboden, evenals het hergebruiken van de `_.nt` van de component zelf over componentgrenzen heen wanneer er geen `demo/i18n/` aanwezig is).
- Voor de lay-out van algemene containers wordt bij voorkeur [ui/_demo](../../ui/_demo/_.js) hergebruikt (zoals `DemoRow`, `DemoCol` en `DemoMsg`); stijlen die specifiek zijn voor de componentdemo worden geschreven in `demo/_.styl`. Het is verboden om opmaak die uitsluitend voor presentatie is bedoeld, zoals afstanden, achtergronden of randen, terug te schrijven naar de eigen `_.styl` van de component.
- Het is verboden om in `demo/_.styl` `@import '../_.styl'` of `@import` over componentgrenzen heen te gebruiken; de te demonstreren component en zijn afhankelijkheden moeten via JS `import` worden geïmporteerd.
- Gebruik gesimuleerde gegevens om de kernstatussen en typische interacties weer te geven en vermijd herhaalde of overbodige elementen:
  - Herhaal in de demo niet de componentnaam, lange beschrijvingen of een taalwisselknop «Chinees / Engels».
  - De site-header bevat reeds [I18n](../../ui/I18n/); bij het debuggen van een enkele component met `bun dev <Comp>` koppelt [dev.js](../../pkg/cli/src/cmd/dev.js) automatisch een globale taalwisselaar in de rechterbovenhoek.
  - Componenten met modale pop-ups (zoals [Box](../../ui/Box/)) worden geactiveerd door een klik op een knop en mogen niet automatisch verschijnen bij het mounten, waardoor de hele pagina wordt bedekt.

## 2. Opdrachten voor lokaal debuggen

- Start de preview van de volledige documentatiesite (bij het toevoegen of wijzigen van componenten of i18n-items in `ui/` worden de index automatisch opnieuw opgebouwd en de hot-reload uitgevoerd):

```sh
bun dev
```

- Start een geïsoleerde preview voor een enkele component (ondersteunt HMR en hot-updates van i18n-items):

```sh
bun dev Copy
```

- Open in de browser altijd `http://127.0.0.1:3000` (gebruik `127.0.0.1` in plaats van `localhost`).

## 3. Acceptatiechecklist voor de browser

- Controleer of de console en netwerkverzoeken geen 4xx/5xx-fouten of scriptuitzonderingen vertonen.
- Zowel op desktop (`1280x800`) als op mobiel (`390x844`) mag er geen horizontale scrollbalk of overflow zijn.
- Bij het wisselen van taal (bijv. Chinees / Engels / Japans / Arabisch RTL) worden de demotitel, knoppen en statusteksten ter plekke synchroon bijgewerkt.
- Tabbladen, vervolgkeuzelijsten, het openen en sluiten van pop-ups (via Esc of overlay), kopieerfeedback, zoekfiltering en toetsenbordnavigatie moeten allemaal correct reageren.
- De randen van kaartlijsten, invoervelden, codeblokken en icoonknoppen moeten goed uitgelijnd zijn, zonder tekst die wordt samengedrukt of ongewenst wordt omgebroken.
