# Komponentutviklingsprosess

Firelagsarkitektur for gjenbrukbare komponenter og en lukket utviklingskrets.

## 1. Laginndeling og gjenbruk av felles kode

- Plattformprimitivlaget [pkg/](../../../pkg/): lagrer kompilator-, runtime- og byggverktøyprimitiver. Ingen visuelle temaer eller forretningslogikk skrives her
- Verktøylag i ren JS (`ui/<name>/`, småkame-navngiving, for eksempel [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): lagrer ren JS-atferd og verktøylogikk som gjenbrukes på tvers av komponenter. Inneholder verken `_.styl` eller `demo/`, kan delta som førstehåndsmoduler i `webc add` og CDN-enkeltfil-import, og sorteres på visningsnettstedet etter formål i kategorier som «rene skript» eller «forespørsler og routing»
- Basestilkomponentlaget (klasser i `style`, stor kame-navngiving): for eksempel [Lg](../../../ui/Lg/) (designtokens og glassmateriale), [Bg](../../../ui/Bg/) (sømløs lerretsbakgrunn), [Btn](../../../ui/Btn/) (enhetlig knappsystem), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/). `_.js` har ingen JS-eksport, men gjør bare sideeffektimport av sin egen `_.styl` og av basestilkomponenter
- Interaksjons- og innholdskomponentlaget (klasser i `ui`, stor kame-navngiving): gjenbruker basestilkomponenter og rene JS-verktøymoduler, eksporterer monteringsgrensesnitt i rene funksjoner og returnerer en avmonteringshåndterer eller en samling kontrollhåndtere. Når det er en tuple med flere håndtere plasseres `unmount` sist, og ved fire eller flere elementer returneres et navngitt objekt
- Visningsnettstedets sammensettingslag [site/](../../../site/): bevarer sidekonfigurasjonen [site.nt](../../../site/site.nt), Pug-rammer og oppstartsskript. All generell interaksjon, primitiver og typografi flyttes ned til `ui/` eller `pkg/`
- Felles demonstrasjonsoppsett [ui/_demo/](../../../ui/_demo/): kataloger med prefikset `_` brukes til å gjenbruke funksjoner for generering av eksempeldata og felles layoutstiler for komponentenes `demo/` (for eksempel `.DemoRow`, `.DemoCol`, `.DemoMsg`). Kompilerings- og distribusjonsprosessen ignorerer automatisk kataloger med understrekningsprefiks

## 2. Skabelonverktøy og katalogplanlegging

- Før en ny komponent opprettes, se på de eksisterende komponentene i [ui/](../../../ui/) og [komponentreferansen](../../../skill/ls.md). Gjenbruk eller utvid først de grunnleggende funksjonene som allerede finnes.
- Skabelonverktøyet oppdaterer automatisk [komponentgruppene](../../../site/compGroup.js). Småkame-verktøy legges i `cat_js`, stor kame-komponenter i `cat_ui`. Du kan også angi en eksisterende gruppe med `--cat`. Kjør `bun new motionCurve` i rotmappen for å opprette en ren skriptkomponent i småkame-stil. Skabelonen genererer bare `_.js` og `i18n/zh/README.md`. Erstatt eksempelfunksjonene og test både separat import og faktisk kaller. Se [ease](../../../ui/ease/) og [textSegment](../../../ui/textSegment/) som referanse.
- Komponenter med stil og demonstrasjon bruker stor kame-navngiving. Kjør følgende kommando for å generere hele katalogstrukturen.

```sh
bun new Alert
```

- Avtalt katalogstruktur:
  - `ui/<Comp>/_.js`: hovedinngang for komponenten
  - `ui/<Comp>/_.styl`: komponentens stil
  - `ui/<Comp>/demo/`: uavhengig forhåndsvisningsinngang og demonstrasjonsposter i `demo/i18n/zh/_.nt` (`dl`/`pub` og `add` ignoreres automatisk)
  - `ui/<Comp>/i18n/zh/_.nt`: kinesiske termer for komponenten (bare tekst som komponenten selv bruker)
  - `ui/<Comp>/i18n/zh/README.md`: kinesisk dokumentasjon for komponenten
  - `ui/<Comp>/svg/`: SVG-ikoner som brukes av komponenten selv (opprettes ved behov)

## 3. Skrive komponentlogikk (`ui/<Comp>/_.js`)

- Før utvikling starter, les [JS-kodestandarden](../../../skill/js.md) (rene funksjoner uten `class`, pilfunksjoner, slå sammen `const`-deklarasjoner, listevariabler med suffikset `_li`, kommentarer på engelsk).
- Importér alle primitiver for noder, søk og opprydding fra [dom](../../../ui/dom/) (`../dom/_.js`):
  - Beholdere og tagger: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operasjoner og søk: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Hendelser og avmontering: `$on`, `$esc`, `$root`, `$un` (samler flere avmonteringsfunksjoner og sikrer idempotent opprydding), `$unPush` (samler bare valgfrie avmonteringshåndtere av funksjonstype)
- Det er forbudt å kalle `document.createElement` direkte. Ved opprydding eller erstatning av dynamiske underknuter i en liste skal `$rm` eller `$clear` brukes, ikke `.textContent = ''`, for å sikre konsistent atferd i nettlesere og headless testmiljøer.
- Komponenter kan ikke sende forretningsforespørsler direkte. Nødvendige grensesnitt overføres som posisjonsavhengige argumenter til `init(load, submit)`, og tilbakekall for samme valgfrie funksjon overføres én gang som posisjonsavhengige argumenter til `setXxx(a, b, c)`, slik at hele settet registreres og avregistreres. Demonstrasjonen bruker lokale data, mens produksjonsnettsteder selv injiserer forespørselstilbakekall. Se [veiledningen for komponentutvikling](../../../skill/webc.md) for et komplett eksempel.
- Komponenter som mottar eksterne lister eller etiketter, må støtte en laster på formen `(lang) => ...` eller tilby en håndtering for oppdatering på stedet, for eksempel `init(title, item_li)`. Uavhengig tilstand oppdateres via `setActive`, slik at skifte av språk synkroniseres uten oppdatering av siden og brukerens interaksjonstilstand bevares (se [Multispråks- og dokumentasjonsstandarder](./i18n.md) for detaljer).
- Avhengigheter mellom komponenter importeres direkte via relative stier (for eksempel `import '../Btn/_.js'` eller `import scrollHide from '../scrollHide/_.js'`). [dl.js](../../../pkg/cli/src/cmd/dl.js) og `webc add` løser overførbare avhengigheter automatisk.

## 4. Skriv stiler og ikoner (`ui/<Comp>/_.styl`)

- Følg [Stil- og sømløs designstandard](./styl.md). Gjenbruk gjerne `Lg`-variabelformulene og klassene `Btn`/`Badge`. `@import` på tvers av komponenter er forbudt.

## 5. Skriv uavhengig demonstrasjon og dokumentasjon

- Se [Demonstrasjons- og feilsøkingsveiledning](./demo.md) for demonstrasjonsstandarder. Se [Multispråks- og dokumentasjonsstandarder](./i18n.md) for standarder for oppføringer og README.

## 6. Test og visuell godkjenning

1. Legg til enhetstester for den nye komponenten i [ui.component.test.js](../../../test/ui.component.test.js). Når filer i `ui/`-katalogen legges til eller fjernes, eller når avhengigheter mellom komponenter endres, må [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) og [cli.test.js](../../../test/cli.test.js) oppdateres samtidig.
2. Kjør `bun test` for å verifisere komponentatferd, det totrinnsvise bygget (`dl` -> `pub`), installasjon av `add`-avhengigheter og bygging av demonstrasjonsnettstedet.
3. Kjør `bun dev <Comp>` og `bun dev`, og åpne `http://127.0.0.1:3000` i nettleseren for å kontrollere skrivebordsvisning (`1280x800`) og mobilvisning (`390x844`).

## 7. Gjennomgang og flerspråklig oversettelse

- Gå gjennom duplisert kode og konflikter mellom klasser med utgangspunkt i [JS-kodestandard](../../../skill/js.md) og [Stil- og sømløs designstandard](./styl.md).
- Når den kinesiske dokumentasjonen og oppføringene er endelig godkjent, kjør `bun run tran` for å generere de øvrige språkversjonene samtidig.
