# Handleiding voor het schrijven en debuggen van demos

Elk component beschikt in `ui/<Comp>/demo/` over een zelfstandige, zelfbevattende preview zonder voorafgaande backend-afhankelijkheden, zodat losse debugging en geautomatiseerde browseracceptatie mogelijk zijn.

## 1. Schrijfspecificaties voor demos (`ui/<Comp>/demo/`)

- Het invoerbestand `demo/_.js` exporteert een pure functie `(dom) => unmount`; bij unmounting worden het component en de gebeurtenisabonnementen opgeruimd.
- Demo-opmaakstijlen worden in `demo/_.styl` geschreven. Het is verboden om presentatiedoelige marges, achtergronden of randen terug te schrijven in de eigen `_.styl` van het component.
- Het is verboden om in `demo/_.styl` `@import '../_.styl'` of een cross-component `@import` te gebruiken. Het te demonstreren component en afhankelijke componenten worden via JS `import` ingevoegd.
- Gebruik mockdata om de kernstatussen en typische interacties te demonstreren; vermijd gedupliceerde, overbodige elementen:
  - Herhaal in de demo geen componentnaam, lange beschrijvingen of een 「Chinees / English»-talschakelknop
  - De site-header integreert [I18n](../../ui/I18n/); bij debugging van een enkel component via `bun dev <Comp>` monteert [dev.js](../../pkg/cli/src/cmd/dev.js) automatisch een globaal talschakelpaneel in de rechterbovenhoek
  - Modale pop-up-componenten (zoals [Box](../../ui/Box/)) worden door een knopklik geactiveerd; open ze niet automatisch bij het monteren zodat ze de hele pagina niet verdoeken

## 2. Lokale debugcommands

- Start de preview van de volledige showcase:

```sh
bun dev
```

- Start een geïsoleerde preview van een enkel component (met HMR- en hot-reload-ondersteuning voor i18n-termen):

```sh
bun dev Copy
```

- Bezoek in de browser `http://127.0.0.1:3000` (gebruik `127.0.0.1` in plaats van `localhost`).
- Na het toevoegen of verwijderen van een componentmap onder `ui/`, herstart `bun dev` zodat de mappenindexcache alle componenten opnieuw scant.

## 3. Browseracceptatielijst

- Controleer dat de console en netwerkaanvragen geen 4xx/5xx-fouten of scriptfouten bevatten.
- Op desktop (`1280x800`) en mobiel (`390x844`) mag er geen horizontale scrollbalk of overflow zijn.
- Tabs, dropdownkeuzes, pop-up-openen en sluiten via Esc/overlay, kopieerfeedback, zoekfilter en toetsenbordnavigatie moeten correct functioneren.
- Kaartlijsten, invoervelden, codeblokken en icoonknoppen moeten randuitgelijnd zijn, zonder tekendruk of ongewenste regelombraking.
