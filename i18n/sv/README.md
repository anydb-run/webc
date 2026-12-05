# webc

Ett ramvfri functionellt komponentsystem och byggverktygskedja över Web och Lynx.

Varje komponent förvaras i en egen katalog med källkod, stilar, flerspråkiga termer och ingång för förhandsvisning; byggestadiet stödjer utmatning av nativa ESM-produkter med noll npm-beroenden, som kan laddas ner och ändras direkt eller importeras via online-URL `import`.

Bygger på [oxc-parser](https://www.npmjs.com/package/oxc-parser) och skriver om `$i18n`-anrop till språkpaketstillgång via positionell index vid kompileringstid, vilket uppdaterar gränssnittstext på plats vid språkbyte utan att ladda om sidan.

Under utveckling laddas termer efter behov per komponent med stöd för heta uppdateringar; fristående publicerade paket laddar motsvarande språk efter behov per komponent; helsajtsbyggen slår ihop efter språk till innehållshashade filer, med valmöjlighet att ladda upp till objektlagring eller skriva till lokala kataloger.

## Installation

Installera kommandoradsverktyget globalt (kräver att [Bun](https://bun.sh/) installeras först):

```sh
bun i -g @webc.site/cli
```

## Användning

Skapa en komponent, starta förhandsvisningen av showcase-sajten, bygg ett fristående komponentpaket i två steg och ladda ner till konsumentprojektet:

```sh
# Skapa ny komponentskaffold
webc new Alert

# Starta förhandsvisning av showcase-sajten för alla komponenter
webc dev

# Starta isolerad felsökning av en enskild komponent (valfritt aktivering av Lynx-felsökningsström)
webc dev Copy --lynx

# Steg 1: Bygg en nedladdningsbar komponent som är läsbar och inte kräver några npm-beroenden till dist/dl
webc dl

# Steg 2: Bygg ett tvåskiktspaket med online-URL-referenser och npm-publicering från dist/dl till dist/pub
webc pub

# Ladda ner komponenter och deras beroenden från CDN eller en lokal katalog till src/ui utan att ändra package.json
webc add Copy Toast -o src/ui

# Bygg produktionsresurser och innehållshash-språkpaket för hela webbplatsen
webc build --target all
```

Man kan också importera resultatet från det andra steget via en online-URL direkt i webbläsaren eller i frontend-koden:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Paketstruktur

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli)：Kommandoradsverktyg som integrerar ställverk, felsökning, översättning, tvåstegskonstruktion, noll npm-nedladdning och en fullständig webbplatspackningsprocess
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): `$i18n`-kompilator för abstrakta syntaxträd, skanner för importerade beroenden samt kompilerings- och valideringsverktyg för språkpaket i `.nt`-format
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): flerspråkig tillståndshantering, global instansöverskridande buss, fliköverskridande sändning och dubbelriktad runtime-laddare
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): [Rsbuild](https://rsbuild.dev/)-plugin och middleware för presentationswebbplatser som förenar byggkonfigurationer för Web och [Lynx](https://lynxjs.org/)
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): Inbyggda primitiver för nodmanipulation, stilinjektion, händelsebindning, urklipp och virtuella rullningslister i webbläsaren
- @webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Dubbelriktade justeringsprimitiver för noder baserade på Lynx Element PAPI samt en dubbeltrådad bro mellan huvud- och bakgrundsprocesser
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): Minimalistisk behållare för reaktiva värden med rena funktioner och primitiver för härledda prenumerationer

## Komponentkatalog

Varje komponent finns under `ui/<komponentnamn>/` och är självförsörjande med alla körnings- och dokumentationsresurser:

- `_.js`: Komponentens huvudentré, exporterar monteringsfunktionen `(dom, ...args) => unmount`
- `_.styl`：[Stylus](https://stylus-lang.com/)-stil, skriven inom komponentens rotklassomfång, utan `@import` över komponentgränser
- Enkelradiga nyckel-värde-poster i platt struktur, med stöd för mallinterpolering enligt [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- Dokumentation för komponenten; den första radens rubrik används för att visa en sammanfattning av webbplatsens innehållsförteckning
- Självständig förhandsvisningsingång, ignoreras automatiskt när en separat nedladdningspaketering byggs

## Inbyggda komponenter

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): ett behållarkort med etikett och flerradig beskrivning
- [Kopiera](https://atomgit.com/anydb/webc/tree/main/ui/Copy): En knapp för enkelkopiering, med statusindikator och automatisk återställning
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): Rullgardinsmeny för språkval
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll)：Plattformsoberoende anpassad behållare för flytande rullningslister
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): flikpanel för statusväxling
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): Lättviktsmeddelande högst upp, med stöd för automatisk stängning, köersättning och avstängning med Esc-tangenten

## Översättningskonfiguration

När du kör `webc tran` eller skickar med `--tran` i byggkommandot översätts `.nt`-poster och dokument med hjälp av [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Exempel på `i18n.nt` i lagerrotkatalogen:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Jämförelsetecken för katalogen som ska skannas och översättas
- `from`：källspråkets kod
- `to`：Lista över målspråkskoder; om den utelämnas översätts texten till alla inbyggda målspråk i verktyget

För en detaljerad beskrivning av gränssnitten för varje subpaket samt en komplett lista över kommandoradsparametrar, se dokumentationen på [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
