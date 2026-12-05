# webc

Et rammeløst, funktionelt komponentsystem og byggeværktøjskæde, der fungerer på tværs af web og Lynx.

Hver komponent opbevares i en separat mappe med kildekode, stilark, flersprogede termer og en forhåndsvisningsindgang. Under bygningen understøttes der produktion af ren ESM-kode uden npm-afhængigheder, som kan downloades direkte til redigering eller `importeres` online via en URL.

Med udgangspunkt i [oxc-parser](https://www.npmjs.com/package/oxc-parser) omskrives `$i18n`-kald under kompileringen til adgang til sprogpakker via positionsindekser. Ved skift af sprog opdateres tekst i brugerfladen på stedet uden at skulle indlæse siden igen.

I udviklingsfasen indlæses termer efter behov pr. komponent, og varme opdateringer understøttes. Ved selvstændig udgivelse indlæses den tilhørende sprogversion efter behov pr. komponent. Ved bygning af hele sitet slås termerne sammen pr. sprog i filer med indholdshash, som valgfrit kan uploades til objektlagring eller skrives til en lokal mappe.

## Installation

Installer kommandolinjeværktøjet globalt (kræver forudinstallation af [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Brug

Opret en komponent, start forhåndsvisningen af præsentationssitet, og byg og download en selvstændig komponentpakke i to trin til et forbrugsprojekt:

```sh
# Opret et nyt komponentstilleskelet
webc new Alert

# Start forhåndsvisningen af præsentationssitet med alle komponenter
webc dev

# Start isoleret fejlfinding af en enkelt komponent (Lynx-fejlfindingsstrøm kan valgfrit aktiveres)
webc dev Copy --lynx

# Trin 1: Byg læsbare, npm-frie nedlagebare komponenter til dist/dl
webc dl

# Trin 2: Byg dobbeltlagspakke med online URL-referencer og npm-publicering fra dist/dl til dist/pub
webc pub

# Download komponenter og deres afhængigheder uden npm fra CDN eller lokalt katalog til src/ui (package.json ændres ikke)
webc add Copy Toast -o src/ui

# Byg produktionsressourcer og indholdshash-baserede sprogpakker for hele sitet
webc build --target all
```

Kan også direkte importere trin 2-byggeprodukter via online URL i browseren eller frontend-kode：

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Pakkestruktur

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli)：Kommandolinjeværktøj, der integrerer skabelon, debugging, oversættelse, totrinsbygning, nul-npm-download og hel-sitet-pakkeproces
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile)：`$i18n` abstrakt syntaksstamme-kompilator, import-afhængighedsscanner og `.nt` sprogpakke-kompilationsvaliderer
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n)：Flersproget tilstandsstyring, global tværeinstantbus, tværfane-broadcast og runtime-loadere til begge ender
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild)：Enkel Web- og [Lynx](https://lynxjs.org/) bygningskonfiguration [Rsbuild](https://rsbuild.dev/) plugin og demo-middelvej
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web)：Browser-native knudeoperationer, stilinjektion, begivenhedbinding, klippebræt og virtuelt rullebjælkeprimitiver
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): En dobbeltsidet justeringsprimitiv til Lynx Element PAPI samt en dobbelttrådet bro mellem frontend og backend
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): Minimalistisk beholder for reaktive værdier baseret på rene funktioner samt primitiver til afledte abonnementer

## Komponentkatalog

Hver komponent ligger under `ui/<komponentnavn>/` og indbefatter alle runtime- og dokumentationsressourcer:

- `_.js`: Hovedindgang for komponenten, eksporterer mount-funktionen `(dom, ...args) => unmount`
- `_.styl`：[Stylus](https://stylus-lang.com/)-stil, skrevet i komponentens rodklassens scope, uden `@import` på tværs af komponenter
- `i18n/<sprog>/_.nt`：flade nøgle-værdi-elementer på ét niveau, understøtter [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-skabeloninterpolering
- `i18n/<sprog>/README.md`：komponentdokumentation, den første linjes titel bruges til stens indeksoversigt
- `demo/`：selvstændig forhåndsvisningsindgang, ignoreres automatisk ved bygning af selvstændige downloadpakker

## Indbyggede komponenter

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box)：beholderkort med etiket og flerlinjebeskrivelse
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy)：Én-klikke kopieringsknap med statusindikator og automatisk nulstilling
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n)：Dropdown-baseret sprogvalg
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll)：Krydsplatforms tilpasset flydende scrollbar-kontainer
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab)：Fanepanel med tilstandsskifte
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast)：Let meddelelse øverst, med understøttelse af automatisk lukning, kø-udskiftning og afslutning via Esc

## Oversættelseskonfiguration

Når du udfører `webc tran` eller inkluderer `--tran` i byggekommandoen, oversættes `.nt`-ordbøger og dokumentation via [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Eksempel på `i18n.nt` i lagerets rodmappe:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: wildcard for mapper, der skal scanne og oversættes
- `from`: kildesprogkode
- `to`: liste over målsprogkoder; hvis udeladt, oversættes der til alle indbyggede målsprog i værktøjet

Se [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) dokumentation for interfacebeskrivelser for hver underpakke samt en fuldstændig liste over kommandolinjeparametre.
