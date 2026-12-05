# webc

Et rammefritt funksjonelt komponentsystem og byggeverktøykjede for Web og Lynx.

Hver komponent har en egen katalog for kildekoder, stiler, flerspråklige oppføringer og forhåndsvisningsinngang. Byggetrinn støtter utdata av native ESM-produkter uten npm-avhengigheter, som kan lastes ned og endres direkte eller importeres via online-URL med `import`.

Basert på [oxc-parser](https://www.npmjs.com/package/oxc-parser) overskrives `$i18n`-kall ved kompileringstid til språkpakketilgang via posisjonsindeks. Ved språkskifte oppdateres grensesnittsteksten på stedet uten å laste siden på nytt.

I utviklingsfasen lastes oppføringer behovsstyrt per komponent med støtte for varm oppdatering. Uavhengige publiseringspakker laster behovsstyrt tilhørende språk per komponent. Ved bygging av hele nettstedet slås oppføringene sammen per språk til filer med innholdshash, som valgfritt kan lastes opp til objektlagring eller skrives til en lokal katalog.

## Installasjon

Installer kommandolinjeverktøyet globalt (krever at [Bun](https://bun.sh/) er installert først):

```sh
bun i -g @webc.site/cli
```

## Bruk

Opprett en komponent, start forhåndsvisning av showcase-nettstedet, bygg en uavhengig komponentpakke i to trinn og last den ned til et konsumentprosjekt:

```sh
# Opprett nytt komponentstillas
webc new Alert

# Start forhåndsvisning av showcase-nettstedet med alle komponenter
webc dev

# Start isolert feilsøking av én komponent (valgfri Lynx-feilsøkingsstrøm)
webc dev Copy --lynx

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

## Pakkestruktur

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): Kommandolinjeverktøy som integrerer stillas, feilsøking, oversettelse, totrinnsbygging, nedlasting uten npm og pakking av hele nettstedet
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): AST-kompilator for `$i18n`, importavhengighetsskanner og `.nt`-språkpakke-kompilasjonsvaliderer
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): Flerspråklig tilstandsbehandling, global instansoverskridende buss, kringkasting mellom faner og runtime-lastere for begge ends
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): [Rsbuild](https://rsbuild.dev/)-plugin og showcase-nettsted-mellomvare som standardiserer byggkonfigurasjoner for Web og [Lynx](https://lynxjs.org/)
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): Primitiver for native DOM-nodeoperasjoner, stilinjeksjon, hendelsesbinding, utklippstavle og virtuell rullebjelke i nettleseren
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Tilpassede nodeprimitiver for begge ends basert på Lynx Element PAPI og todelt trådbro mellom hoved- og bakgrunnstråd
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): Minimalistiske reaktive verdbeholdere for rene funksjoner og primitive for deriverte abonnementer

## Komponentkataloger

Hver komponent ligger under `ui/<komponentnavn>/` og inneholder selvstendig alle kjøretids- og dokumentasjonsressurser:

- `_.js`: Komponentens hovedinngang, eksporterer monteringsfunksjon `(dom, ...args) => unmount`
- `_.styl`: [Stylus](https://stylus-lang.com/)-stiler skrevet i komponentens rotklasse-scope, uten `@import` mellom komponenter
- `i18n/<språk>/_.nt`: Én-lags flate nøkkel-verdi-oppføringer med støtte for [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-malinterpolering
- `i18n/<språk>/README.md`: Komponentdokumentasjon; første linjes tittel brukes som sammendrag i showcase-nettstedets indeks
- `demo/`: Uavhengig forhåndsvisningsinngang, automatisk ignorert ved bygging av uavhengig nedlastningspakke

## Innebygde komponenter

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): Beholderkort med etikett og flerlinjebeskrivelse
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): Én-klikk-kopieringsknapp med statusindikator og automatisk tilbakestilling
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): Rullegardinspråkvelger
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): Plattformuavhengig beholder med tilpasset flytende rullebjelke
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): Fanepanel for tilstandsbytte
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): Lett varsling øverst, med støtte for automatisk lukking, købasert erstatning og avslutt ved trykk på Esc

## Oversettelseskonfigurasjon

Når `webc tran` kjøres eller `--tran` sendes med i byggkommandoen, oversettes `.nt`-oppføringer og dokumentasjon ved hjelp av [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Eksempel på `i18n.nt` i reposittoriets rotkatalog:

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

Se dokumentasjonen for [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) for detaljerte grensesnittbeskrivelser for hver subpakke og fullstendig liste over kommandolinjeparametere.
