# Handleiding voor het schrijven en debuggen van demo's

Elke component beschikt onder `ui/<Comp>/demo/` over een zelfstandige, onafhankelijke preview, zonder backend-afhankelijkheden of voorafgaande koppelingen, en met ondersteuning voor meerdere talen, wat onafhankelijk debuggen en geautomatiseerde browseracceptatie vergemakkelijkt.

## 1. Richtlijnen voor het schrijven van demo's (`ui/<Comp>/demo/`)

- Het instapbestand `demo/_.js` exporteert een pure functie `(dom) => unmount`; bij het ontmounten wordt `$unRoot(wrap, [...])` gebruikt om de component, `i18n`-abonnements en DOM-knooppunten op te schonen.
- De demotekst wordt geschreven in `demo/i18n/zh/_.nt` en ter plekke bijgewerkt via `$i18n` (het is verboden om natuurlijke-taalstrings hard te coderen, evenals om zonder `demo/i18n/` de `_.nt` van de component zelf over componentgrenzen heen te hergebruiken).
- Voor de lay-out van algemene containers wordt bij voorkeur gebruikgemaakt van [ui/_demo](../../../ui/_demo/_.js) (zoals `DemoRow`, `DemoCol` en `DemoMsg`); component-specifieke demostijlen worden geschreven in `demo/_.styl`, en het is verboden om voor presentatiedoeleinden bedoelde afstanden, achtergronden of randen terug te schrijven in de eigen `_.styl` van de component.
- Het is verboden om in `demo/_.styl` `@import '../_.styl'` of een `@import` over componentgrenzen te gebruiken; de te demonstreren component en zijn afhankelijkheden moeten via JS `import` worden geïmporteerd.
- Gebruik gesimuleerde gegevens om kernstatussen en typische interacties weer te geven, en vermijd herhaalde of overbodige elementen:
  - Schrijf in de demo geen herhaling van de componentnaam, geen lange beschrijvingen of geen taalschakelaar met «Chinees / Engels»
  - De bovenbalk van de demonstratiesite integreert al [I18n](../../../ui/I18n/); bij het debuggen van een enkele component met `bun dev <Comp>` koppelt [dev.js](../../../pkg/cli/src/cmd/dev.js) automatisch een globale taalschakelaar in de rechterbovenhoek
  - Modale pop-upcomponenten (zoals [Box](../../../ui/Box/)) worden geactiveerd door een klik op een knop; laat ze niet automatisch verschijnen bij het mounten zodat de hele pagina wordt bedekt

## 2. Lokale debugcommando's

- Start de preview van de volledige demonstratiesite (bij het toevoegen of wijzigen van `ui/`-componenten of -items worden de index automatisch opnieuw opgebouwd en hot-reloaded):

```sh
bun dev
```

- Start een geïsoleerde preview voor een enkele component (ondersteunt HMR en hot-updates van items):

```sh
bun dev Copy
```

- Gebruik in de browser altijd `http://127.0.0.1:3000` (gebruik `127.0.0.1` in plaats van `localhost`).

## 3. Acceptatielijst voor de browser

- Controleer of de console en netwerkverzoeken geen 4xx/5xx-fouten of scriptuitzonderingen bevatten.
- Zowel op desktop (`1280x800`) als op mobiel (`390x844`) mogen geen horizontale scrollbalken of overlopende inhoud verschijnen.
- Bij het wisselen van taal (bijv. Chinees / Engels / Japans / Arabisch RTL) moeten de demotitel, knoppen en statusbeschrijvingen ter plekke synchroon worden bijgewerkt.
- Tabbladen, vervolgkeuzelijsten, het openen en sluiten van pop-ups (via Esc of overlay), kopieerfeedback, zoekfiltering en toetsenbordnavigatie moeten allemaal correct worden geactiveerd.
- De randen van kaartlijsten, invoervelden, codeblokken en pictogramknoppen moeten correct uitgelijnd zijn, zonder samengeperste of omgesprongen tekst.
