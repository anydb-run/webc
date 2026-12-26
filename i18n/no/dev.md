# Komponentutviklingsprosess

Fire-lags arkitektur for gjenbrukbare komponenter og lukket utviklingssirkel.

## 1. Lagdeling og gjenbruk av felleskode

- Plattformens primitive lag [pkg/](../../pkg/): Oppbevarer kompilatorer, runtime-primitiver og byggverktøy. Ingen visuelle temaer eller forretningslogikk skrives her.
- Lag med rene JS-verktøy (`ui/<name>/`, små kamelnavn, for eksempel [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): Lagrer ren JS-atferd og verktøylogikk som gjenbrukes på tvers av komponenter; inneholder verken `_.styl` eller `demo/`, kan delta som moduler av første klasse i `webc add` og import av enkeltfiler via CDN. På demonstrasjonssiden sorteres de etter hensikt i kategorier som «rene skript» eller «forespørsler og routing».
- Grunnleggende stilkomponentlag (`style`-klasse, Pascal-case-navngiving): f.eks. [Lg](../../ui/Lg/) (designtokens og glassmateriale), [Bg](../../ui/Bg/) (sømløs kanvasbakgrunn), [Btn](../../ui/Btn/) (enhetlig knappsystem), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` inneholder ingen JS-eksporter, kun sideeffektimport av egne `_.styl`-filer og grunnleggende stilkomponenter
- Interaksjons- og innholdskomponentlag (`ui`-klasse, PascalCase-navngiving): gjenbruker basisstilkomponenter og rene JS-verktøymoduler, exporterer rene funksjonsmonteringsgrensesnitt og returnerer avinstallasjonshendel eller kontrollsett (ved flere hendler i en tuple settes `unmount` sist, 4 eller flere elementer returnerer navngitt objekt)
- Visningsstasjons-samansetningslag [site/](../../site/): beholder sidekonfigurasjon [site.nt](../../site/site.nt), Pug-ramme og inngangsskript, generell interaksjon, primitiver og typografi flyttes ned til `ui/` eller `pkg/`
- Felles demonstrasjonsoppsett [ui/_demo/](../../ui/_demo/): Mappen med `_`-prefiks brukes av komponentenes `demo/`-mapper for å gjenbruke funksjoner som genererer eksempeldata og felles layoutstiler (for eksempel `.DemoRow`, `.DemoCol`, `.DemoMsg`). Kompilerings- og distribusjonsprosessen ignorerer automatisk mapper med understrekningsprefiks.

## 2. Skjelettgenerering og katalogplan

- Se eksisterende komponenter i [ui/](../../ui/) og [komponentindeks](./README.md#内置组件) før nyetablering; gjenbruk eller utvid eksisterende basisfunksjonalitet der det er mulig.
- Først registrerer du navnet i [komponentgruppering](../../site/compGroup.js). Kjør `bun new motionCurve` i rotmappen i repositoriet for å opprette en ren skriptkomponent med liten kamel. Skjelettet genererer bare `_.js` og `i18n/zh/README.md`. Erstatt eksemplfunksjonen og verifiser separat import og faktiske kaller. Se [ease](../../ui/ease/) og [textSegment](../../ui/textSegment/).
- Komponenter med styling og demonstrasjon navngis med stor kamel. Kjør følgende kommando for å generere fullstendig mappestruktur.

```sh
bun new Alert
```

- Katalogstrukturkonvensjoner:
  - `ui/<Comp>/_.js`: komponenthovedinngang
  - `ui/<Comp>/_.styl`: komponentstiler
  - `ui/<Comp>/demo/`: uavhengig forhåndsvisningsinngang og `demo/i18n/zh/_.nt` demotermer (`dl`/`pub` og `add` ignorerer automatisk)
  - `ui/<Comp>/i18n/zh/_.nt`: komponentordposter på kinesisk (bare tekst som selve komponenten bruker)
  - `ui/<Comp>/i18n/zh/README.md`: kinesisk komponentdokumentasjon
  - `ui/<Comp>/svg/`: komponentspesifikke SVG-ikoner (opprettet etter behov)

## 3. Skriv komponentlogikk (`ui/<Comp>/_.js`)

- Les [JS-kodespesifikasjoner](../../skill/js.md) før utvikling (rene funksjoner uten `class`, pilfunksjoner, samlede `const`-deklarasjoner, listevariabler avsluttes med `_li`, engelskspråklige kommentarer).
- Noder, spørringer og opprydding importeres enhetlig fra [dom](../../ui/dom/) (`../dom/_.js`) som primitive:
  - Containere og etiketter: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operasjoner og spørringer: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Hendelser og avregistrering: `$on`, `$esc`, `$root`, `$un` (samler flere avregistreringsfunksjoner og sikrer idempotent opprydding), `$unPush` (samler kun valgfrie avregistreringshåndtak av funksjonstype)
- Direkte kall av `document.createElement` er forbudt; bruk `$rm` eller `$clear` ved rydding eller utskifting av dynamiske listeelementer, ikke avhengig av `.textContent = ''`, for å sikre konsistent adferd i nettleser og headless-testmiljø.
- Komponenter må ikke sende forretningsforespørsler direkte. Obligatoriske grensesnitt overleveres posisjonelt til `init(load, submit)`, mens kallbaker for samme valgfrie funksjon overleveres posisjonelt én gang til `setXxx(a, b, c)`, der hele gruppen registreres og avregistreres sammen. Demoen leverer lokale data, mens produksjonssteder selv injiserer forespørselskallbaker. Fullstendig eksempel finnes i [Komponentutviklingsguide](../../skill/webc.md).
- Komponenter som mottar eksterne lister eller etiketter, må støtte en laster `(lang) => ...` eller tilby in-place-oppdateringshåndtere som `init(title, item_li)`. Uavhengig tilstand oppdateres med `setActive` for å sikre at endringer synkroniseres uten sideoppdatering ved språkskift, og at brukerens interaksjonstilstand bevares (se [flerspråklighet og dokumentasjonsstandarder](./i18n.md) for detaljer).
- Mellemkomponent-avhengigheter importeres direkte med relative stier (f.eks. `import '../Btn/_.js'` eller `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../pkg/cli/src/cmd/dl.js) og `webc add` løser automatisk transitive avhengigheter.

## 4. Skriv stiler og ikoner (`ui/<Comp>/_.styl`)

- Følg [Stil- og sømløshetsdesignspesifikasjoner](./styl.md), gjenbruk `Lg`-variabeltokens og `Btn`/`Badge`-klassenavn med prioritet, `@import` mellom komponenter er forbudt.

## 5. Skriv uavhengig demonstrasjon og dokumentasjon

- Demonstrasjonsspesifikasjoner: [Demonstrasjon og feilsøkingsguide](./demo.md), ordpost- og README-spesifikasjoner: [Flerspråklighet og dokumentasjonsspesifikasjoner](./i18n.md).

## 6. Test og visuell godkjenning

1. Suppler enhets testene for nye komponenter i [ui.component.test.js](../../test/ui.component.test.js); ved til- eller fjerning i `ui/`-mappen eller endringer i krysskomponent-avhengigheter, oppdater samtidig [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) og [cli.test.js](../../test/cli.test.js).
2. Kjør `bun test` for å verifisere komponentoppførsel, to-trinnsbygging (`dl` -> `pub`), installasjon av avhengigheter med `add` og bygging av showcase-nettstedet.
3. Kjør `bun dev <Comp>` og `bun dev`, åpne `http://127.0.0.1:3000` i nettleseren og kontroller skrivebordsvisning (`1280x800`) og mobilvisning (`390x844`).

## 7. Gjennomgang og flerspråksoversettelse

- Sjekk mot [JS-kodespesifikasjon](../../skill/js.md) og [stil- og sømløst designspesifikasjon](./styl.md) for duplisert kode og konflikt i klassenavn.
- Når de kinesiske dokumentene og begrepslistene er endelige, kjør `bun run tran` for å synkronisere og generere utgavene i de øvrige språkene.
