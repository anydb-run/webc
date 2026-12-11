# Komponentutviklingsprosess

Fire-lags arkitektur for gjenbrukbare komponenter og lukket utviklingssirkel.

## 1. Lagdeling og gjenbruk av felleskode

- Plattformprimitivlag [pkg/](../../pkg/): inneholder DOM-primitiver, reaktivitet, kompiler og byggverktøy; skaper ingen visuelle tema eller forretningslogikk
- Rent JS-verktøylag (`ui/<name>/`, camelCase-navngiving, f.eks. [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): inneholder ren JS-atferd og verktøyslogikk for gjenbruk mellom komponenter; inneholder ikke `_.styl` eller `demo/`, kan delta som førsteklasse-modul i `webc add`, CDN-enkelfilimport og visningsstasjonens kategori «Rent JS-verktøy»
- Grunnleggende stilkomponentlag (`style`-klasse, Pascal-case-navngiving): f.eks. [Lg](../../ui/Lg/) (designtokens og glassmateriale), [Bg](../../ui/Bg/) (sømløs kanvasbakgrunn), [Btn](../../ui/Btn/) (enhetlig knappsystem), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` inneholder ingen JS-eksporter, kun sideeffektimport av egne `_.styl`-filer og grunnleggende stilkomponenter
- Interaksjons- og innholdskomponentlag (`ui`-klasse, PascalCase-navngiving): gjenbruker basisstilkomponenter og rene JS-verktøymoduler, exporterer rene funksjonsmonteringsgrensesnitt og returnerer avinstallasjonshendel eller kontrollsett (ved flere hendler i en tuple settes `unmount` sist, 4 eller flere elementer returnerer navngitt objekt)
- Visningsstasjons-samansetningslag [site/](../../site/): beholder sidekonfigurasjon [site.nt](../../site/site.nt), Pug-ramme og inngangsskript, generell interaksjon, primitiver og typografi flyttes ned til `ui/` eller `pkg/`
- Delt demotypografi [ui/_demo/](../../ui/_demo/): `_`-prefikskataloger brukes kun for komponent `demo/` for å gjenbruke felles layout-stiler (f.eks. `.DemoRow`, `.DemoCol`, `.DemoMsg`), kompilerings- og distribusjonsprosesser ignorerer automatisk kataloger med understrekingsprefiks

## 2. Skjelettgenerering og katalogplan

- Se eksisterende komponenter i [ui/](../../ui/) og [komponentindeks](./README.md#内置组件) før nyetablering; gjenbruk eller utvid eksisterende basisfunksjonalitet der det er mulig.
- Kjør kommando for å generere katalogsjelett, komponentnavn bruker PascalCase:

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
  - Operasjoner og spørringer: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Hendelser og avinstallering: `$on`, `$esc`, `$root`, `$un` (samler flere avinstallasjonsfunksjoner og sikrer idempotent rydding)
- Direkte kall av `document.createElement` er forbudt; bruk `$rm` eller `$clear` ved rydding eller utskifting av dynamiske listeelementer, ikke avhengig av `.textContent = ''`, for å sikre konsistent adferd i nettleser og headless-testmiljø.
- Datalogggrensesnitt er koblet fra backend; datahenting og tilstands tilbakemeldinger overføres via parametere; komponenter som mottar eksterne lister eller etiketter må støtte `(lang) => ...`-laster eller tilby `setList`/`setLabels`/`setTitle`-hendler for oppdatering på plass, for å sikre synkron endring uten oppdatering ved språkbytte og bevar brukers interaksjonstilstand (se [Flerspråklighet og dokumentasjonsspesifikasjoner](./i18n.md)).
- Mellemkomponent-avhengigheter importeres direkte med relative stier (f.eks. `import '../Btn/_.js'` eller `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../pkg/cli/src/cmd/dl.js) og `webc add` løser automatisk transitive avhengigheter.

## 4. Skriv stiler og ikoner (`ui/<Comp>/_.styl`)

- Følg [Stil- og sømløshetsdesignspesifikasjoner](./styl.md), gjenbruk `Lg`-variabeltokens og `Btn`/`Badge`-klassenavn med prioritet, `@import` mellom komponenter er forbudt.

## 5. Skriv uavhengig demonstrasjon og dokumentasjon

- Demonstrasjonsspesifikasjoner: [Demonstrasjon og feilsøkingsguide](./demo.md), ordpost- og README-spesifikasjoner: [Flerspråklighet og dokumentasjonsspesifikasjoner](./i18n.md).

## 6. Test og visuell godkjenning

1. Suppler enhetstester for nye komponenter i [ui.components.test.js](../../test/ui.components.test.js); ved endringer i `ui/`-katalogen eller mellomkomponent-avhengigheter, oppdater i tillegg [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) og [cli.test.js](../../test/cli.test.js).
2. Kjør `bun test` for å verifisere komponentoppførsel, to-trinnsbygging (`dl` -> `pub`), installasjon av avhengigheter med `add` og bygging av showcase-nettstedet.
3. Kjør `bun dev <Comp>` og `bun dev`, åpne `http://127.0.0.1:3000` i nettleseren og kontroller skrivebordsvisning (`1280x800`) og mobilvisning (`390x844`).

## 7. Gjennomgang og flerspråksoversettelse

- Sjekk mot [JS-kodespesifikasjon](../../skill/js.md) og [stil- og sømløst designspesifikasjon](./styl.md) for duplisert kode og konflikt i klassenavn.
- Når de kinesiske dokumentene og begrepslistene er endelige, kjør `bun run tran` for å synkronisere og generere utgavene i de øvrige språkene.
