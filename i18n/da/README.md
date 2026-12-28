# webc

Minimalistisk, ramme-fri funktionel Webkomponentarkitektur og byggeværktøjskæde.

Hver komponent lagres i en separat mappe med kildekode, stilark, flersprogede termer og preview-entré; byggefase understøtter output af native ESM-produkter uden npm-afhængigheder, som kan downloades og redigeres direkte eller importeres via online-URL `import`.

Baseret på [oxc-parser](https://www.npmjs.com/package/oxc-parser) omskrives `$i18n`-kald i kompileringsfasen. Under udvikling hentes oversættelser via tastenavn, under publicering via arrayindeks. Ved sprogskift opdateres tekst i brugergrænsefladen på stedet uden at genindlæse siden.

I udviklingsfasen indlæses termer efter behov pr. komponent med understøttelse af hot reload; selvstændige publiceringspakker og komponentdemonstrationer indlæser hver pr. komponent de tilsvarende sprogpakker lazy; hele webstedets primærtekst samles pr. sprog i indholdshash-filer, som valgfrit kan uploades til objektlagring eller skrives til en lokal mappe.

## Udviklingsguide

- [Komponentudviklingsproces](./dev.md): fire-lags genbrugsarkitektur, skabelonoprettelse, logikudvikling og acceptproces
- [Stil- og sømløs designspecifikation](./styl.md): `Lg`/`Bg`/`Btn` grundsystem, beskyttelse mod klassenavnekonflikter og liquid glass-specifikation
- [Vejledning til oprettelse og fejlfinding af demos](./demo.md): preview uden backend, flersproget efter behov, hot reload og browser-acceptliste
- [Specifikation for flersproget indhold og dokumentation under kompilering](./i18n.md): termerformat, `$i18n`-makroer, reaktiv opdatering af dynamiske datakilder og oversættelse

## Installation

Global installation af kommandolinjeværktøjet (installér [Bun](https://bun.sh/) først):

```sh
bun i -g @webc.site/cli
```

Ved udvikling i dette repositoriets kildekode kan afhængigheder installeres, hvorefter der kan køres hurtigt via script:

```sh
bun i
bun dev
bun test
```

## Brug

Opret en komponent, start preview af demonstrationswebstedet, byg en selvstændig komponentpakke i to trin og download den til det forbrugende projekt:

```sh
# Opret scaffolding til en ny komponent
webc new Alert

# Start preview af hele komponentdemonstrationswebstedet (åbn http://127.0.0.1:3000 i browseren)
webc dev

# Start isoleret fejlfinding af en enkelt komponent (åbn http://127.0.0.1:3000 i browseren)
webc dev Copy

# Byg og preview en selvstændig statisk demonstrationside lokalt (HTML + Islands + demos med lazy-loadede sprogpakker)
webc site --preview

# Trin 1: Byg en downloadbar, læsbar komponent uden npm-afhængigheder til dist/dl
webc dl

# Trin 2: Byg en to-lags-pakke med online-URL-referencer og npm-publicering fra dist/dl til dist/pub
webc pub

# Download komponenter og deres afhængigheder fra CDN eller lokal katalog til ext/webc uden npm (ændrer ikke package.json)
webc add Copy Toast
```

Du kan også importere byggeresultatet fra trin 2 direkte i browseren eller i frontendkoden via en online-URL (rene stilkomponenter importeres kun for deres sideeffekter):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Pakkestruktur

- [@webc.site/3d](../../pkg/3d/): WGSL-shaderkompressor, Rspack-loader og WebGPU-valideringsbenchmark-værktøj, se [3D-værktøjsdokumentation](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): kommandolinjeværktøj, der integrerer scaffolding, fejlfinding, oversættelse, to-trins-bygning, download uden npm og statisk webstedspakning
- [@webc.site/compile](../../pkg/compile/): `$i18n` abstrakt syntakses-træ-kompilator, import-afhængighedsskanner og `.nt` sprogpakke-kompilationsvalider
- [@webc.site/pugc](../../pkg/pugc/)：Pug skabeloncompiler, genererer serverbaserede HTML-renderingsfunktioner og browserbaserede inkrementelle DOM-moduler
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-plugin, der integrerer Stylus-validering, generator for fælles indledningskode og kompilering/konvertering af `$i18n`
- [@webc.site/site](../../pkg/site/): En motor til statiske websteder og demonstrationspakker baseret på Pug og Markdown. Se [webstedsbygningens grænseflade](../../pkg/site/i18n/zh/README.md) for detaljer.

## Komponentkatalog

- `ui/<modulnavn>/`: Alle første-klasses moduler, der kan refereres og downloades uafhængigt, placeres fladt under [ui/](../../ui/):
  - Værktøjer i ren JS (camelCase-navne, f.eks. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) m.fl.): indeholder som udgangspunkt kun `_.js` og `i18n/<sprog>/README.md` (moduler, der kræver interaktiv afprøvning, f.eks. `dom`, kan også medføre en `demo/`-mappe). Der medfølger ingen `_.styl`.
  - Grundlæggende stilkomponenter (`style`-klassen, PascalCase-navngivning): Indeholder kun `_.styl` og en sideeffektindgang `_.js` uden nogen JS-eksporter (som importerer komponentens egne stile samt de grundlæggende stile, den afhænger af) og refereres direkte med `import 'https://.../Load.js'`
  - Interaktions- og layoutkomponenter (`ui`-klassen, PascalCase-navngivning): Indeholder `_.js`, `_.styl`, `i18n/<sprog>/README.md` og `demo/` og eksporterer et monterings-API bestående af rene funktioner
  - `i18n/<sprog>/_.nt`: Flade nøgle-værdi-termer i ét lag, der understøtter skabeloninterpolering med [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: Uafhængig preview-entré og demonstrationspecifikke termer i `demo/i18n/<sprog>/_.nt`, som isoleres automatisk ved bygning af `dl`/`pub` komponentpakker og hovedwebstedets sprogpakker, og ikke pakkes ind på forsiden
- `site/`: Sammenføjningslag for komponentdemonstrationswebstedet, se [site/](../../site/), bygger hele webstedets skel og interaktive øer baseret på [site.nt](../../site/site.nt) og Pug-skabeloner

## Indbyggede komponenter

### Grundstile

- [Badge](../../ui/Badge/): Liquid glass-badge
- [Bg](../../ui/Bg/): Sømløs silkeblød canvas-baggrund med diffust lys
- [Btn](../../ui/Btn/): Enhedligt liquid glass-knapsystem
- [DocGrid](../../ui/DocGrid/): To- og trekolonne dokumentgitter-layoutstiler
- [Hero](../../ui/Hero/): Responsivt layout til forsidesektionens hero-blok
- [Lg](../../ui/Lg/): Liquid glass-grundmateriale og designtokens
- [Load](../../ui/Load/): Ringformet indlæsningsanimation i ren CSS og pladsholdercontainer

### Interaktive komponenter

- [Bar](../../ui/Bar/): En indlæsningsfremgangslinje i toppen, der vises med forsinkelse.
- [Back](../../ui/Back/): Rund tilbageknap i frosted glass
- [Box](../../ui/Box/): Modal popup (understøtter overlay, lukkeknapp og lukning via Esc)
- [BoxMd](../../ui/BoxMd/): Viser Markdown-dokumenter på flere sprog i en popup.
- [Auth](../../ui/Auth/): Administrerer sessionsdata for flere konti og integrerer efter behov login via e-mail, mobiltelefon, tredjepart, registrering og nulstilling af adgangskode.
- [Captcha](../../ui/Captcha/) Integrér Xingyun Feixing-godkendelseskode via callback; understøtter indlejring, pop op-vinduer og offline-demo
- [Captcha3d](../../ui/Captcha3d/) Tegning af kristalkugle- og partikelmønstre i verificeringskoden
- [Card](../../ui/Card/): Sømløs frosted glass-kort og lister
- [CmdTab](../../ui/CmdTab/): Container til skift mellem kommandolinje- og installationskildetaljer
- [Copy](../../ui/Copy/): Et-klik-kopier ikontastkomponent (med tooltip og automatisk nulstilling)
- [Http404](../../ui/Http404/): Tilbyder en interaktiv 404-side med tilbagevendelseslink.
- [I18n](../../ui/I18n/): Flersproget skiftetast og virtual scrolling-valgdialog
- [Input](../../ui/Input/): Førende label i liquid glass-stil til indfelter (understøtter RTL og fejltilstande)
- [InputCode](../../ui/InputCode/): Sender bekræftelseskode og administrerer nedtælling til genafsendelse pr. konto.
- [InputPassword](../../ui/InputPassword/): Et adgangskodefelt, hvor visning og skjul kan skiftes.
- [Menu](../../ui/Menu/): Navigationsmenu i matglas sidebjålke
- [Nav](../../ui/Nav/): Transparent flydende sticky navigationsbjælke
- [NavMenu](../../ui/NavMenu/): Responsiv topnavigationsbjælke og mobil skuffemenu
- [LinkMenu](../../ui/LinkMenu/) Eksternt menu i topbaren, understøtter platformikoner og direkte links
- [Pop](../../ui/Pop/): Letvægt glasæstetik flydende tooltip-komponent
- [Scroll](../../ui/Scroll/): Letvægt virtuelt overlay scrollbar-container
- [Search](../../ui/Search/): Global kommandopalette-søgekomponent (understøtter sprogskift uden genindlæsning)
- [DropMenu](../../ui/DropMenu/): Udvider handlinger via en trekantet knap og understøtter tastaturnavigation samt rullende beholdere.
- [DropChoice](../../ui/DropChoice/): En rullemenu til enkeltvalg, hvor den aktuelle mulighed markeres med en pil til venstre.
- [DropGrid](../../ui/DropGrid/): Udvider en automatisk opstillet ikonmenu via en trekantet knap.
- [DropBar](../../ui/DropBar/): Samler ikonknapper, der ikke får plads, i en menu efter linjens bredde.
- [Select](../../ui/Select/): Liquid glass-dropdown (understøtter dynamisk opdatering af valgmuligheder)
- [Side](../../ui/Side/): Matglas skuffepanel der glider ind fra venstre eller højre
- [Tab](../../ui/Tab/): Tabskifteskomponent (understøtter sømløse indhugningskanter, tab-opdatering og persistent data)
- [TagFilter](../../ui/TagFilter/): Filtterer tidslinjekort efter tag.
- [Timeline](../../ui/Timeline/): Årstal-grupperet blog-tidslinje sidebjælke og mobil skuffe
- [Toast](../../ui/Toast/): Stables letvægt beskednotifikation (understøtter normal og fejltilstand)
- [Toc](../../ui/Toc/): Flydende indholdsfortegnelse-panelt med scroll-følgende markering

### Indholdsopsætning

- [Code](../../ui/Code/): Lyse kodevisningscontainer med et-klik-kopier
- [H1](../../ui/H1/): Centreret metallisk gradient-titel
- [Md](../../ui/Md/): Letvægt sikker Markdown-renderingskomponent (med hydration-kodeblok-kopiérknapper)
- [O](../../ui/O/): Blå ring-sektion undertitel

### 3D-aktiver

- [Logo3d](../../ui/Logo3d/): 3D-logo til forsiden med indgangsskævhed, hover-rebound og klik-replay
- [Stage3d](../../ui/Stage3d/): Container til skift mellem 3D-canvas og statisk reservebillede
- [Text3d](../../ui/Text3d/): Multilinguel 3D-tekstrendering
- [TextReveal](../../ui/TextReveal/): Tekstvisningsanimation pr. bogstav og pr. ord
- [Word3d](../../ui/Word3d/): 3D-ordmærke synkroniseret med ikon

### Rense JS-værktøjer

- [$i18n](../../ui/$i18n/): Indlæser sprogpakker, skifter sprog og abonnerer på ændringer i oversættelsesposter. Se [kørselstid for flere sprog](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/): Genbruger noder, hændelser og afinstallationsfunktioner.
- [ease](../../ui/ease/): Animationsfremgang, interpolation og easing-funktioner
- [key](../../ui/key/): Tastatur input-tilstandsafgørelse og tilgængelighedsudløsning
- [lazyMount](../../ui/lazyMount/): Intersection-observer lazy mount af ressourcekrævende demos eller moduler
- [link](../../ui/link/): Interception af same-origin links og `_blank`-markering af eksterne links
- [markdown](../../ui/markdown/): Regex-fri tilstandsmaskine Markdown-parser og sikkerhedsfilter
- [math](../../ui/math/): On-demand regex-fri TeX-til-MathML-kompilierer
- [net](../../ui/net/): Konfigurerer webstedets API-præfiks, overførselsfunktioner og HTTP-fejlcallback.
- [outTap](../../ui/outTap/): Udklik-komponentlytter
- [router](../../ui/router/): Håndterer klient-side-routing, sidesindlæsning og visningsskift.
- [rx](../../ui/rx/): Minimal reaktiv værdikontainer og afledte subscriptioner
- [scrollHide](../../ui/scrollHide/): Skjul ved scroll ned, vis ved scroll op
- [scrollSpy](../../ui/scrollSpy/): Scroll-tracking af dokumentoverskrifters position
- [store](../../ui/store/): Lokal persistent nøgle-værdi læs/skriv
- [textFit](../../ui/textFit/): Måling på offscreen-canvas og dynamisk programmering til skriftstørrelseadaptivitet
- [textSegment](../../ui/textSegment/): Tekstsplitting pr. ord og grafem
- [wgpu](../../ui/wgpu/): Letvægtige WebGPU-runtime-primitiver og delte shader-snippets

## Test og validering

Kør `bun test` i repoens rodmappe for at udføre hele testsuiten, dækkende:

- `$i18n` compile-time rewriting, afhængighedsscan, `demo/` entry-børteisolering og `.nt`-validering
- Headless-komponent-runtime, regex-frie Markdown/MathML-parsers og realtids flersproget skift
- To-skridts distributionsbuild (`dl` -> `pub` -> `add`), CLI-flow og standalone statisk udstillingswebside-build

## Oversættelseskonfiguration

Når `webc tran` udføres eller `--tran` overføres i build-kommandoen, oversættes `.nt`-indgange og dokumentation via [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Eksempel i repoens rodmappe [i18n.nt](../../i18n.nt):

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: wildcard for at scanne og oversætte mappar
- `from`: kildesprogskode
- `to`: liste over målsprogskoder; udeladelse oversætter til alle indbyggede målsprog i værktøjet

Grændeskildninger for hver underpakke og den fulde kommandolinjeparаметerliste findes i [CLI-dokumentation](../../pkg/cli/i18n/zh/README.md).
