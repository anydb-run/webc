# Handleiding vir die opstel en ontspan van demonstrasies

Elke komponent het onder `ui/<Comp>/demo/` ’n selfstandige, onafhanklike voorskou wat geen agterkant- of voorafskakelings en veelvoudige taalondersteuning vereis nie, wat onafhanklike ontspan en aanvaarding deur bloueraanvaarding vergemaklik.

## 1. Riggelyne vir die opstel van demonstrasies (`ui/<Comp>/demo/`)

- Die toegangslêer `demo/_.js` voer ’n suiwer funksie `(dom) => unmount` uit; tydens ontkoppeling gebruik `$unRoot(wrap, [...])` om die komponent, `i18n`-intekeninge en DOM-knope skoon te maak.
- Skryf die demonstrasietekst in `demo/i18n/zh/_.nt` en ververs dit ter plekke met `$i18n` (hardgekodeerde natuurtaalsstrings is verbode; hergebruik ook nie die komponent se eie `_.nt` oor grense heen wanneer `demo/i18n/` nie beskikbaar is nie).
- Gebruik vir algemene houerindeling eers [ui/_demo](../../../ui/_demo/_.js) (soos `DemoRow`, `DemoCol` en `DemoMsg`); spesiale style vir die komponentdemonstrasie skryf in `demo/_.styl`. Moenie afstand, agtergrond of rame wat vir vertoning bedoel is, terug in die komponent se eie `_.styl` skryf nie.
- Moedig nie `@import '../_.styl'` of `@import` oor komponentgrense heen in `demo/_.styl` aan nie; die te demonstreer komponent en sy afhanklikhede moet deur JS-`import` ingevoer word.
- Gebruik gesimuleerde data om kernstatus en tipiese interaksies te toon, en vermy herhalende of oorbodige elemente:
  - Herhaal nie die komponentnaam, lang beskrywings of ’n 「中文 / English」-taalskakelaar in die demonstrasie nie
  - Die bostaande balk van die vertoonwebwerf het reeds [I18n](../../../ui/I18n/) geïntegreer; wanneer `bun dev <Comp>` vir die ontspan van ’n enkele komponent gebruik word, koppel [dev.js](../../../pkg/cli/src/cmd/dev.js) outomaties ’n globale taalskakelaar in die regter boonste hoek
  - Modal- of pop-up-komponente (soos [Box](../../../ui/Box/)) moet deur ’n knoppie-aanraking geaktiveer word; moenie hulle outomaties tydens montering oopmaak sodat hulle die hele bladsy bedek nie

## 2. Opdragte vir plaaslike ontspan

- Begin die voorskou van die volledige biblioteek se vertoonwebwerf (nuwe of gewysigde komponente en inskrywings onder `ui/` herbou outomaties die indeks en ververs warm):

```sh
bun dev
```

- Begin die geïsoleerde voorskou van ’n enkele komponent (ondersteun HMR en warm opdatering van inskrywings):

```sh
bun dev Copy
```

- Gebruik altyd `http://127.0.0.1:3000` in die blaaier (gebruik `127.0.0.1` eerder as `localhost`).

## 3. Kontroleslys vir bloueraanvaarding

- Kontroleer dat die konsole en netwerkversoeke geen 4xx/5xx-foute of skriptuitsonderings het nie.
- Verseker dat daar op beide die lessenaar (`1280x800`) en mobiele toestel (`390x844`) geen horisontale rolbalk of oorstroom is nie.
- Wanneer tussen verskillende tale (soos Chinees / Engels / Japans / Arabies RTL) geskakel word, moet die demonstrasietitel, knoppies en statustekste ter plekke gelyktydig verfris word.
- Oortjies, uittrekkies, die oopmaak en sluiting van pop-ups met Esc of die masker, kopieerterugvoer, soekfiltering en sleutelbordnavigering moet almal korrek werk.
- Die randlyne van kaarstafels, invoervakke, kodeblokke en ikoonknoppies moet belyn wees, sonder teks wat saamgepers of na ’n nuwe reël oorgaan.
