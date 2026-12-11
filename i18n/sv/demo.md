# Guide för att skriva och felsöka demonstrationer

Varje komponent har en fristående, komplett förhandsvisning under `ui/<Comp>/demo/`, utan behov av backend, förhandslänkar eller anpassning för flera språk, vilket underlättar oberoende felsökning och automatiserad godkännandetestning i webbläsare.

## 1. Regler för att skriva demonstrationer (`ui/<Comp>/demo/`)

- Ingångsfilen `demo/_.js` exporterar en ren funktion `(dom) => unmount`. Vid avmontering används `$un([...], () => $rm(dom, wrap))` för att rensa komponenten, prenumerationer på `i18n` samt DOM-noder.
- Demonstrationstexten skrivs i `demo/i18n/zh/_.nt` och uppdateras på plats via `$i18n` (det är förbjudet att hårdkoda strängar i naturligt språk, och det är inte heller tillåtet att återanvända komponentens egna `_.nt` om `demo/i18n/` saknas).
- För layout i gemensamma behållare ska [ui/_demo](../../ui/_demo/_.js) återanvändas i första hand (t.ex. `DemoRow`, `DemoCol` och `DemoMsg`). Komponentspecifika stilar för demonstrationen skrivs i `demo/_.styl`. Det är förbjudet att flytta över avstånd, bakgrunder eller ramar som endast används för presentation till komponentens egna `_.styl`-filer.
- Det är förbjudet att skriva `@import '../_.styl'` eller använda `@import` mellan komponenter i `demo/_.styl`. Komponenter som ska demonstreras och deras beroenden ska istället importeras med JS `import`.
- Använd simulerad data för att visa kärntillstånd och typiska interaktioner, och undvik upprepade eller överflödiga element:
  - Upprepa inte komponentnamn, långa introduktioner eller «kinesiska / engelska»-språkväxlingsknappar i demo
  - Webbplatsens toppmeny har redan integrerat [I18n](../../ui/I18n/). Vid felsökning av en enskild komponent med `bun dev <Comp>` kommer [dev.js](../../pkg/cli/src/cmd/dev.js) automatiskt att fästa en global språkväxlare i övre högra hörnet
  - Komponenter med modala popup-fönster (t.ex. [Box](../../ui/Box/)) ska utlösas av ett knapptryck och får inte visas automatiskt vid montering så att de täcker hela sidan

## 2. Felsökningskommandon lokalt

- Starta förhandsvisning av hela bibliotekets demonstrationswebbplats (indexet byggs om automatiskt och uppdateras live när komponenter eller poster i `ui/` läggs till eller ändras):

```sh
bun dev
```

- Starta en isolerad förhandsvisning av en enskild komponent (stödjer HMR och liveuppdatering av poster):

```sh
bun dev Copy
```

- Använd enhetligt `http://127.0.0.1:3000` i webbläsaren (använd `127.0.0.1` istället för `localhost`).

## 3. Checklista för godkännandetestning i webbläsare

- Kontrollera att konsolen och nätverksanropen inte visar några 4xx/5xx-fel eller skriptundantag.
- Ingen horisontell rullningslist eller överflödning får förekomma varken på skrivbord (`1280x800`) eller mobil (`390x844`).
- När språk växlas (t.ex. mellan kinesiska / engelska / japanska / arabiska RTL) ska demonstrationsrubriker, knappar och statusbeskrivningar uppdateras synkront på plats.
- Flikar, rullgardinsmenyer, öppnande av popup-fönster, stängning med Esc/mask, kopieringsfeedback, sökning och filtrering samt tangentbordsnavigering ska alla fungera som förväntat.
- Kortlistor, inmatningsfält, kodrutor och ikoner i knappar ska vara linjerade, utan text som kläms ihop eller radbryts.
