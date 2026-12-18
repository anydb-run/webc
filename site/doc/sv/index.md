# WebC

Minimalistiska funktionella webbkomponenter, flerspråksstöd på kompileringsstadiet utan körtidskostnad samt en stationssuite-motor för statisk HTML + dynamiska öar.

## Kärndesign

- Noll koppling till körtidsramverk: komponenter exporterar endast rena funktioner `(dom, ...args) => unmount` och styr den nativa DOM:en direkt via finkorniga `$`-primitiver
- `$i18n`-makro vid kompileringsstadiet: under byggprocessen kompileras flerspråkig text direkt till numeriska platshållare och vid behov uppdelade språkpaket med minimal overhead från stängningar
- Beroendefri distributionskedja: `webc dl` och `webc pub` genererar komponentkällkod som kan importeras direkt via ESM-URL i webbläsaren eller kopieras lokalt, utan behov av npm
- Statiskt först, dynamiska öar (SSG + Islands): kärndokumentation, navigering, komponentkataloger och formler i MathML exporteras som komplett semantisk HTML vid byggstadiet. Sökning, språkbyte, kodkopiering och komponentsandlådor förstärks progressivt av lätta öar

> [!TIP]
> Kör `bun dev` i terminalen för att i realtid förhandsgranska webbplatsen på `http://127.0.0.1:3000`. Live-uppdatering av `.md`, `.pug` och `.nt` stöds.

## Snabbstart

```sh
bun dev
bun site --ext .html --preview
```
