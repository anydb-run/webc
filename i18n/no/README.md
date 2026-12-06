# webc

Et rammefritt funksjonelt komponentsystem og byggeverktøykjede for Web og Lynx.

Hver komponent har en egen katalog for kildekoder, stiler, flerspråklige oppføringer og forhåndsvisningsinngang. Byggetrinn støtter utdata av native ESM-produkter uten npm-avhengigheter, som kan lastes ned og endres direkte eller importeres via online-URL med `import`.

Basert på [oxc-parser](https://www.npmjs.com/package/oxc-parser) overskrives `$i18n`-kall ved kompileringstid til språkpakketilgang via posisjonsindeks. Ved språkskifte oppdateres grensesnittsteksten på stedet uten å laste siden på nytt.

I utviklingsfasen lastes oppføringer behovsstyrt per komponent med støtte for varm oppdatering. Uavhengige publiseringspakker laster behovsstyrt tilhørende språk per komponent. Ved bygging av hele nettstedet slås oppføringene sammen per språk til filer med innholdshash, som valgfritt kan lastes opp til objektlagring eller skrives til en lokal katalog.

## Utviklingsguide

- [Komponentutviklingsprosess](./dev.md): Fire-lags gjenbruksarkitektur, skaffoldopprettelse, logikkgrunnleggelse og godkjenningsprosess
- [Stil- og sømløst designtrekk](./styl.md): `Lg`/`Bg`/`Btn`-grunnstruktur, kollisjonsbeskyttelse for klassenavner og flytende glassstandard
- [Demo-skrevning og feilsøkingsguide](./demo.md): Backend-fritt forhåndvisning, varmlasting og nettlesergodkjenningsliste
- [Kompileringsfasert flerspråklig standard og dokumentasjonskrav](./i18n.md): Termformat, `$i18n`-makro, reaktiv oppdatering og oversettelse av dynamiske datakilder
- [Lynx tverrplattform-feilsøkingsguide](./lynx.md): Primitivmapping for to plattformer, automatisk CSS-kompatibilitetsbehandling, SSE-varmlasting og forhåndvisning på desktop/ekte enheter

## Installasjon

Installer kommandolinjeverktøyet globalt (krever at [Bun](https://bun.sh/) er installert først):

```sh
bun i -g @webc.site/cli
```

Ved utvikling av kildekoden i dette repositoriet kan du kjøre skriptet raskt etter at avhengighetene er installert:

```sh
bun i
bun dev
bun test
```

## Bruk

Opprett en komponent, start forhåndsvisning av showcase-nettstedet, bygg en uavhengig komponentpakke i to trinn og last den ned til et konsumentprosjekt:

```sh
# Opprett nytt komponentstillas
webc new Alert

# Start forhåndvisning av hele komponentgalleriet (åpnes i nettleser: http://127.0.0.1:3000)
webc dev

# Start isolert feilsøking av én komponent (åpnes i nettleser: http://127.0.0.1:3000)
webc dev Copy

# Start sanntids bygge- og feilsøkingsstrøm for Web + Lynx
webc dev Copy --lynx

# Start Lynxtron-desktopvindu samtidig og aktiver varmlasting
webc dev Copy --desktop

# Bygg og vis lokalt forhåndvisning av uavhengig statisk galleri
webc site --preview

# Trinn 1: Bygg en nedlastbar, lesbar komponent uten npm-avhengigheter til dist/dl
webc dl

# Trinn 2: Bygg en todelt pakke med online-URL-referanse og npm-publisering fra dist/dl til dist/pub
webc pub

# Last ned komponent og avhengigheter uten npm fra CDN eller lokal katalog til src/ui (endrer ikke package.json)
webc add Copy Toast -o src/ui

# Bygg produksjonsressurser og innholdshasjede språkpakker for hele nettstedet
webc build --target all
```

Du kan også importere byggeproduktene fra trinn to direkte i nettleseren eller frontend-kode via en online-URL:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Lynx-forhåndvisning og feilsøking

Når du kjører `webc dev <komponentnavn> --lynx`, starter terminalen både Web-utviklingstjenesten og Lynx-bundle-tjenesten samtidig:

- `http://127.0.0.1:3000` er komponentens Web-forhåndvisningsside og kan åpnes direkte i nettleseren for å sammenligne stil og interaksjon.
- `http://127.0.0.1:3001/main.lynx.bundle` er et binært artefakt eksklusivt for Lynx' native rendering engine. En vanlig nettleser vil laste ned filen direkte; forhåndvisning krever at Lynx-kontaineren laster den inn:
  - Lynxtron for desktop (støtter automatisk oppdatering via SSE-kanalen `/_webc_reload`; vertsinngang finnes i [main.js](../../desktop/lynxtron/main.js)):
    - Ved første gangs bruk, installer desktop-avhengighetene først: `cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - Deretter kjører du `webc dev Copy --desktop` (eller `bun dev Copy --desktop` i repositoriet) for automatisk å starte desktop-vinduet
    - Hvis `--lynx`-tjenesten allerede kjører, kan du også starte den manuelt og koble til: `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - Lynx Explorer på mobil eller emulator: Åpne LAN-adressen som terminalen skriver ut, `http://<LAN-IP>:3001/main.lynx.bundle` (ekte enheter kan ikke bruke `127.0.0.1`), eller generer en QR-kode fra LAN-adressen og skanne den for forhåndvisning.
- Når du bygger til `lynx`-målet, laster verktøykjeden dynamisk tilpassere basert på målplattformen, ekspanderer `inset`-forkortelsen automatisk til firekantsposisjoner og fjerner `-webkit-*`-egenskaper, Web-progresse forsterkelsesegenskaper og `:focus-within` / `::-webkit-*`-selektorer som Lynx ikke støtter, og produserer en pakke med null advarsler. Detaljer finnes i [Lynx tverrplattform-feilsøkingsguide](./lynx.md).

## Pakkestruktur

- [@webc.site/cli](../../pkg/cli/): Kommandolinjeverktøy, integrerer skaffold, feilsøking, oversettelse, to-trinns byggeprosess, null-npm-lastning og hele galleribygging
- [@webc.site/compile](../../pkg/compile/): `$i18n`-AST-kompilerer, importavhengighetsscanner og `.nt`-språkpackage-kompileringsvaliderer
- [@webc.site/i18n](../../pkg/i18n/): Flerspråklig tilstandsforvaltning, global tværinstans-buss, tværnett-bredkasting og to-plattform-runtime-loader
- [@webc.site/rsbuild](../../pkg/rsbuild/): Enkel Web- og [Lynx](https://lynxjs.org/)-byggekonfigurasjons [Rsbuild](https://rsbuild.dev/)-utvidelse, dynamisk målbasert tilpasserlastning, Lynx CSS-kompatibilitetsbehandler og gallerimellomvare
- [@webc.site/web](../../pkg/web/): Nettlesernode-primitiver basert på `classList`, native `<button>`, `AbortController` og passive listeners, samt utklippsholder og virtuell scrollbar
- [@webc.site/lynx](../../pkg/lynx/): To-plattform-justerte node-primitiver basert på Lynx Element PAPI (inkludert to-plattform-tilstandsklasse-mapping) og primær-bakgrunns trådbro

## Komponentkataloger

- `ui/<modulnavn>/`: Alle uavhengig refererbare og nedlastbare første-klasses moduler ligger flatt under [ui/](../../ui/):
  - Reine JS-verktøy (liten kamelnotasjon, f.eks. [key](../../ui/key/), [outTap](../../ui/outTap/), [route](../../ui/route/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [store](../../ui/store/)): Inneholder bare `_.js` og `i18n/<språk>/README.md`, ingen `_.styl` eller `demo/`; installasjonsmetode og dokumentasjon kan vises direkte i galleriet
  - Grunnstiler (`Lg`, `Bg`, `Btn`): `_.js` importer kun sin egen `_.styl` og avhengige grunnstiler, ingen avhengighet av `@webc.site/web`
  - Interaksjons- og typografiske komponenter (stor kamelnotasjon): Inneholder `_.js`, `_.styl`, `i18n/<språk>/README.md` og `demo/`; eksporterer rene funksjonelle monteringssgrensesnitt `(dom, ...args) => unmount`
  - `i18n/<språk>/_.nt`: Én-lags flate nøkkel-verdi-oppføringer med støtte for [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-malinterpolering
  - `demo/`: Uavhengig forhåndvisningsinngang, automatisk ignorert ved bygging av uavhengig nedlastingspakke; rene JS-moduler har ingen demo
- `site/`: Komponentgalleri-sammenstillingslag, se [site/](../../site/), inneholder kun ruter, `/ls` og `/doc` datahenting og sideskelett; all generell interaksjon og tilstand gjenbrukes fra `ui/`

## Innebygde komponenter

### Grunnstiler

- [Bg](../../ui/Bg/): Sømløst silkeaktig myk lyskanvasbakgrunn
- [Btn](../../ui/Btn/): Flytende glass enhetlig knappesystem
- [Lg](../../ui/Lg/): Flytende glass basismateriale og designtokens

### Interaksjonskomponenter

- [Back](../../ui/Back/): Rundt frosted glass tilbakeknapp
- [Box](../../ui/Box/): Modal pop-up-luks (støtter maske, lukkeknapp og Esc-lukking)
- [Card](../../ui/Card/): Sømløs frosted glass kort og lister
- [Copy](../../ui/Copy/): En-klikk-ikon-knapp komponent (med bobletipp og automatisk tilbakestilling)
- [I18n](../../ui/I18n/): Flerspråklig bytteknapp og virtuell rullende valgpop-up
- [Nav](../../ui/Nav/): Gjennomsiktig svevende fast toppnavigasjonsstang
- [Pop](../../ui/Pop/): Lettvekts glass-tilstand svevende bobletipp komponent
- [Scroll](../../ui/Scroll/): Lettvekts to-plattform virtuelle overlay scrollbar container
- [Search](../../ui/Search/): Global kommandopanel søkekomponent (støtter språkbytte uten oppdatering)
- [Select](../../ui/Select/): Flytende glass nedtrekkvalgt (støtter dynamisk oppdatering av alternativer)
- [Tab](../../ui/Tab/): Fanebyttekomponent (støtter sømløs avrundet innsatt hjørne og persistering)
- [Toast](../../ui/Toast/): Stakk-basert lettvekts meldingsindikator (støtter vanlig og feilstatus)

### Innholdsoppsett

- [Code](../../ui/Code/): Lys kodedisplay container og en-klikk kopiering
- [H1](../../ui/H1/): Sentrert metallisk gradienttittelhode
- [Md](../../ui/Md/): Lettvekts sikker Markdown-renderingskomponent
- [O](../../ui/O/): Blå sirkelring seksjonsundertittel

### Reine JS-verktøy

- [key](../../ui/key/): Tastetrykk tilstandsvurdering og tilgjengelighetsutløsning
- [outTap](../../ui/outTap/): Ekstern klikklistering på elementer
- [route](../../ui/route/): Lettvekts History API single-page routing
- [rx](../../ui/rx/): Minimal reaktiv verdikontainer og avledet abonnement
- [scrollHide](../../ui/scrollHide/): Rull ned skjuler, rull opp viser
- [store](../../ui/store/): Lokal persistert nøkkel-verdi les/skriv

## Test og verifisering

Kjør `bun test` i repositoriets rotmappe for å kjøre hele testsuiten, som dekker:

- `$i18n` kompileringsfasert omskriving, avhengighetsscanning og `.nt`-validering
- Web og Lynx to-plattform headless komponent-runtime (inkludert tværtråd språkbytte og tilstandsklasse-persistering)
- Fullstendig Lynx `main.lynx.bundle` null-advarsler pakkegranse for alle `ui/`-komponenter
- To-trinns distribusjonsbygging (`dl` -> `pub` -> `add`), CLI-prosess og uavhengig statisk galleribygging

## Oversettelseskonfigurasjon

Når `webc tran` kjøres eller `--tran` sendes med i byggkommandoen, oversettes `.nt`-oppføringer og dokumentasjon ved hjelp av [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Repositoriots rotmappe [i18n.nt](../../i18n.nt) eksempel:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Wildcard for kataloger som skal skannes for oversettelse
- `from`: Kildespråkkode
- `to`: Liste over målspråkkoder; ved utelating oversettes til alle innebygde målspråk i verktøyet

Se [CLI-dokumentasjon](../../pkg/cli/i18n/zh/README.md) for detaljer om hver subpackages grensesnitt og fullstendig kommandolinjeparameterliste.
