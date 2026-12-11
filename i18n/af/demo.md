# Handleiding vir die skryf en ontspan van demonstrasies

Elke komponent het onder `ui/<Comp>/demo/` 'n selfstandige, onafhanklike voorskou wat geen agterkant- of voorafskakelings vereis nie en meertalige aanpassing ondersteun, wat onafhanklike ontspan en geoutomatiseerde aanvaarding deur blaaers vergemaklik.

## 1. Riggelyne vir die skryf van demonstrasies (`ui/<Comp>/demo/`)

- Die toegangslêer `demo/_.js` voer 'n suiwer funksie `(dom) => unmount` uit. Tydens ontkoppeling gebruik `$un([...], () => $rm(dom, wrap))` om die komponent, `i18n`-intekeninge en DOM-knope skoon te maak.
- Skryf die demonstrasietekst in `demo/i18n/zh/_.nt` en ververs dit ter plekke met `$i18n` (hardgekodeerde natuurtaalsstrings is verbode; hergebruik ook nie die komponent se eie `_.nt` oor grense heen wanneer `demo/i18n/` nie beskikbaar is nie).
- Vir algemene houerindeling moet [ui/_demo](../../ui/_demo/_.js) (soos `DemoRow`, `DemoCol` en `DemoMsg`) voorkeur geniet. Spesiale style vir die komponentdemonstrasie moet in `demo/_.styl` geskryf word; verbied dit om afstande, agtergronde of rame wat vir vertoon doeleindes bedoel is, terug te skryf in die komponent se eie `_.styl`.
- Verbied `@import '../_.styl'` of komponentoorskrydende `@import` in `demo/_.styl`; die te demonstreer komponent en sy afhanklikhede moet deur JS-`import` ingevoer word.
- Gebruik gesimuleerde data om kerntoestande en tipiese interaksies te toon, en vermy herhalende of oorbodige elemente:
  - Moenie die komponentnaam, lang inleidings of die 「Chinees / Engels」-taalwisselknoppie in die demo herhaal nie
  - Die webwerf se bokantbalk het reeds [I18n](../../ui/I18n/) geïntegreer; wanneer 'n enkele komponent met `bun dev <Comp>` ontspan word, sal [dev.js](../../pkg/cli/src/cmd/dev.js) outomaties 'n globale taalwisselaar in die regter boonste hoek koppel.
  - Modal-pop-upkomponente (soos [Box](../../ui/Box/)) moet deur 'n knoppie-aanslag geaktiveer word; moenie hulle outomaties oopmaak wanneer hulle gekoppel word en sodoende die hele bladsy bedek nie.

## 2. Opdragte vir plaaslike ontspan

- Begin die voorskou van die volledige biblioteek se vertoonwebwerf (nuwe of gewysigde komponente en inskrywings in `ui/` herbou outomaties die indeks en ververs warm):

```sh
bun dev
```

- Begin 'n geïsoleerde voorskou van 'n enkele komponent (ondersteun HMR en warm opdatering van inskrywings):

```sh
bun dev Copy
```

- Gebruik eenvormig `http://127.0.0.1:3000` in die blaaier (gebruik `127.0.0.1` eerder as `localhost`).

## 3. Kontroleslys vir blaaieraanvaarding

- Kontroleer dat die konsol en netwerkversoeke geen 4xx/5xx-foute of skriptuitsonderings het nie.
- Verseker dat daar op beide die lessenaar (`1280x800`) en mobiele toestel (`390x844`) geen horisontale rolbalk-oortolligheid is nie.
- Wanneer taal gewissel word (soos Chinees / Engels / Japannese / Arabies RTL), moet die demonstrasietitel, knoppies en statustekste ter plekke gelyktydig ververs.
- Verseker dat oortjies, uittrekkeuses, die oopmaak en sluiting van pop-ups met Esc/bedekking, kopieerterugvoer, soekfiltering en sleutelbordnavigasie almal normaal geaktiveer kan word.
- Kontroleer dat die randlyne van kaartslyste, invoervakke, kodeblokke en ikoonknoppies belyn is, en dat geen teks saamgepers word of na 'n nuwe reël oorgaan nie.
