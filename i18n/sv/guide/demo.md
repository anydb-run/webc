# Guide för att skriva och felsöka demonstrationer

Varje komponent har en fristående, självomfattande förhandsvisning under `ui/<Comp>/demo/`, med noll backend-beroenden och flerspråksstöd, vilket underlättar oberoende felsökning och automatiserad webbläsargodkännande.

## 1. Riktlinjer för att skriva demonstrationer (`ui/<Comp>/demo/`)

- Ingångsfilen `demo/_.js` exporterar en ren funktion `(dom) => unmount`. Vid avmontering används `$unRoot(wrap, [...])` för att rensa komponenten, prenumerationer på `i18n` samt DOM-noder.
- Demonstrationstexten skrivs i `demo/i18n/zh/_.nt` och uppdateras på plats via `$i18n` (hårdkodade strängar i naturligt språk är förbjudna, och det är inte tillåtet att återanvända komponentens egna `_.nt`-filer om `demo/i18n/` saknas).
- För layout i gemensamma behållare ska [ui/_demo](../../../ui/_demo/_.js) återanvändas i första hand (t.ex. `DemoRow`, `DemoCol`, `DemoMsg`). Komponentspecifika demonstrationstilar skrivs i `demo/_.styl`. Det är förbjudet att flytta avstånd, bakgrunder eller ramar avsedda för presentation tillbaka till komponentens egna `_.styl`.
- Det är förbjudet att skriva `@import '../_.styl'` eller göra korskomponent-`@import` i `demo/_.styl`. Komponenter som ska demonstreras och deras beroenden ska importeras via JS `import`.
- Använd simulerad data för att visa kärntillstånd och typiska interaktioner, undvik upprepade och överflödiga element:
  - Upprepa inte komponentnamn, långa beskrivningar eller en språkbytesknapp för 「中文 / English」 i demonstrationen
  - Webbplatsens toppmeny har redan integrerat [I18n](../../../ui/I18n/); vid felsökning av en enskild komponent med `bun dev <Comp>` kommer [dev.js](../../../pkg/cli/src/cmd/dev.js) automatiskt att fästa en global språkbytesknapp i övre högra hörnet
  - Komponenter med modala popup-fönster (t.ex. [Box](../../../ui/Box/)) ska utlösas av ett klick på en knapp och får inte visas automatiskt vid montering så att de blockerar hela sidan

## 2. Felsökningskommandon lokalt

- Starta förhandsvisning av hela demonstrationswebbplatsen (när komponenter eller poster i `ui/` läggs till eller ändras byggs indexet om automatiskt med liveuppdatering):

```sh
bun dev
```

- Starta en isolerad förhandsvisning av en enskild komponent (stödjer HMR och liveuppdatering av poster):

```sh
bun dev Copy
```

- Använd enhetligt `http://127.0.0.1:3000` i webbläsaren (använd `127.0.0.1` istället för `localhost`).

## 3. Checklista för webbläsargodkännande

- Kontrollera att konsolen och nätverksanropen inte visar några 4xx/5xx-fel eller skriptundantag.
- Ingen horisontell rullningslist eller överflödning på skrivbord (`1280x800`) eller mobil (`390x844`).
- När språk byts (t.ex. kinesiska / engelska / japanska / arabiska med RTL) ska demonstrationsrubriker, knappar och statusbeskrivningar uppdateras synkront på plats.
- Flikar, rullgardinsmenyer, öppnande av popup-fönster, stängning med Esc/mask, kopieringsfeedback, sökning och filtrering samt tangentbordsnavigering ska alla fungera som förväntat.
- Kortlistor, inmatningsfält, kodrutor och ikonknappar ska ha justerade kanter, utan text som kläms ihop eller radbryts.
