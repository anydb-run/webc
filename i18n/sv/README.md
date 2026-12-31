# WebC · Ramverk för webbkomponenter

Ett minimalistiskt, ramverksfritt och funktionellt system för webbkomponenter samt en verktygskedja för att bygga statiska webbplatser på flera språk.

Varje modul lagras i en egen katalog med källkod, stilblad, flerspråkiga termer och förhandsvisningsingångar. Moduler kan paketeras som nativa ESM-produkter utan npm-beroenden, som kan laddas ner och redigeras direkt eller importeras via en onlineadress.

Baserat på [oxc-parser](https://www.npmjs.com/package/oxc-parser) skrivs `$i18n`-anrop om under kompilering: under utveckling hämtas termer med tangentnamn, vid publicering med index, och språket kan bytas genom att uppdatera texten på plats i gränssnittet.

## Snabbstart

Installera det globala kommandoradsverktyget (först måste [Bun](https://bun.sh/) installeras):

```sh
bun i -g @webc.site/cli
```

Initiera webbplatsen, skapa komponenter, förhandsvisa lokalt, importera gemensamma komponenter vid behov och bygg den statiska webbplatsen:

```sh
# Initiera en ny webbplats i arbetsområdeskatalogen (samtidig klonning/uppdatering av webc och skill med automatiska mjuklänkar)
webc init my-site

# Skapa ställningssken för ny komponent
webc new Alert

# Starta förhandsvisning av webbplatsen eller en enskild komponent (besök http://127.0.0.1:3000)
webc dev
webc dev Copy

# Ladda ner gemensamma komponenter och deras beroenden till ext/webc (utan att ändra package.json)
webc add Copy Toast

# Bygg ett fristående komponentpaket i två steg (dist/dl innehåller källkoden för nedladdning, dist/pub kan importeras online och används som npm-paket)
webc dl
webc pub

# Bygg och förhandsvisa den statiska webbplatsen
webc site --preview
```

Man kan även importera produkten från det andra byggsteget direkt i webbläsaren eller i frontend-koden (komponenter med enbart stilblad importeras endast för sina sidoeffekter):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

När du utvecklar i WebC:s källkodsarkiv:

```sh
bun i
bun dev
bun test
```

## Dokumentationsnavigering

Så här kommer du snabbt igång:

- [Skapa och utveckla en webbplats](./start/init.md): installera verktyg, initiera webbplatsen, katalogernas ansvarsområden och kommandon för lokal utveckling
- [Webbplatskonfiguration och dokumentationsstruktur](./start/site.md): `site.nt`-rutter, gruppering med `index.nt` och `name.md` samt mallöverskrivning
- [Återanvändning av komponenter och hantering av mjuklänkar](./start/add.md): återanvänd gemensamma komponenter via mjuklänkar med `webc add` och överför beroenden

Komponentutveckling:

- [Komponentutvecklingsprocessen](./guide/dev.md): fyra nivåer av återanvändningsarkitektur, skapande med ställningsverktyg, skrivning av logik och godkännandeprocess
- [Stilblad och sömlösa designriktlinjer](./guide/styl.md): grundsystemet `Lg`/`Bg`/`Btn`, undvikande av klassnamnskonflikter och riktlinjer för flytande glas
- [Guide för att skriva och felsöka demonstrationer](./guide/demo.md): förhandsvisning utan backend, flerspråkighet vid behov, het uppdatering och checklista för godkännande i webbläsare
- [Flerspråkighet under kompilering och dokumentationsriktlinjer](./guide/i18n.md): termformat, `$i18n`-makron, uppdatering av dynamiska datakällor och automatisk översättning med `webc tran`
- [Komponentsidor](../../ui/): bläddra bland alla publicerade moduler och interaktiva demonstrationer i realtid

Byggning och samarbete:

- [Tvåstegsdistribution av komponenter och onlineimport](./ship/pack.md): `webc dl`, `webc pub`, import via online-URL och kompilering av fristående termer
- [Byggning och driftsättning av statiska webbplatser](./ship/deploy.md): de tre lägena `page`, `s3` och `app`, indexgenerering och förhandskontroller före incheckning
- [Samarbete med artificiell intelligens och Skill-riktlinjer](./ship/skill.md): automatisk anslutning med `webc.skill`, riktlinjeöversikt och sluten samarbetsloop

## Paketstruktur och kataloger

- [@webc.site/3d](../../pkg/3d/): komprimerare för WGSL-shaders, Rspack-laddare och verifieringsverktyg för WebGPU; se [dokumentationen för 3D-verktyg](../../pkg/3d/i18n/zh/README.md) för detaljer
- [@webc.site/cli](../../pkg/cli/): ställningsverktyg, felsökning, översättning, tvåstegsdistribution, nedladdning av komponenter och kommandon för webbplatsbyggning; se [dokumentationen för kommandoraden](../../pkg/cli/i18n/zh/README.md) för detaljer
- [@webc.site/compile](../../pkg/compile/): kompilator för `$i18n`-syntaxträd, skanner av beroenden och verifierare för `.nt`-språkpaket
- [@webc.site/pugc](../../pkg/pugc/): isomorfisk mallkompilator för Pug som genererar server-side HTML och inkrementella DOM-moduler för webbläsaren
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-plugin som integrerar verifiering av Stylus, en generator för startkonfigurationer och kompilering samt omvandling av `$i18n`
- [@webc.site/site](../../pkg/site/): motor för statiska webbplatser och flerspråkiga underpaket baserad på Pug och Markdown; se [gränssnittet för webbplatsbyggning](../../pkg/site/i18n/zh/README.md) för detaljer

Katalogernas ansvarsområden:

- `ui/<modulnamn>/`: alla förstahandsmoduler som kan refereras och laddas ner fristående. De delas in i rena JS-verktyg (med camelCase), grundläggande stilblad (med PascalCase och enbart sidoeffekter) samt interaktiva, layout- och 3D-komponenter (med PascalCase, inklusive `demo/` och `i18n/<språk>/`). En komplett lista finns på [komponentsidorna](../../ui/).
- `site/`: monteringslager för demonstrationswebbplatsen som, med hjälp av [site.nt](../../site/site.nt) och Pug-mallar, sätter ihop hela webbplatsens stomme och interaktiva öar.

## Skill-riktlinjer för artificiell intelligens

Det delade standardsförrådet `webc.skill` innehåller finslipade regler riktade mot programmeringsagenter. Att köra `webc init my-site` eller att i en underordnad webbplats köra `bun i` (vilket utlöser `webc hook install`) leder i båda fallen till samtidig klonning/uppdatering av föräldrakatalogerna `../webc` och `../skill` samt automatisk skapande av relativa mjuklänkar. För en komplett lista över standarder och samarbetsflöden, se [Samarbete inom AI och Skill-standarder](./ship/skill.md). Innan utveckling påbörjas kan du direkt konsultera [Snabbreferens för inbyggda komponenter](../../skill/ls.md).

## Testning och verifiering

Utför `bun test` och `bun run check` i arkivets rotkatalog för att täcka omstrukturering av `$i18n` under kompilering, isolering av beroendegränser, körning av huvudlösa komponenter, parser för Markdown/MathML, tvåstegsbyggnation samt byggning av statiska webbplatser. För användning av översättning och driftsättning, se [Flerspråkighet under kompilering och dokumentationsriktlinjer](./guide/i18n.md), [Byggning och driftsättning av statiska webbplatser](./ship/deploy.md) samt [dokumentationen för kommandoraden](../../pkg/cli/i18n/zh/README.md).
