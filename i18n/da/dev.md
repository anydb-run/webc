# Komponentudviklingsforløb

Fire-lags genbrugsarkitektur for komponenter og lukket udviklingscyklus.

## 1. Lagdeling og genbrug af fælles kode

- Platformprimitivlag [pkg/](../../pkg/): indeholder DOM-primitiver, reaktivitet, compiler og byggeværktøjer; ingen visuelle temaer eller forretningslogik
- Rene JS-værktøjslag (`ui/<name>/`, camelCase-betegnelser, f.eks. [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): indeholder ren JS-opførsel og værktøjslogik til genbrug tværs komponenter; indeholder ingen `_.styl` eller `demo/`, kan deltage som førsterangsmodul i `webc add`, CDN-enkelfil-import samt visningsstedets "Rene JS-værktøjer" kategori
- Grundlæggende stilkomponentlag (`style`-klasse, PascalCase-navngivning): f.eks. [Lg](../../ui/Lg/) (designtokens og glasmateriale), [Bg](../../ui/Bg/) (sømløs lærredsbaggrund), [Btn](../../ui/Btn/) (ensartet knapsystem), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` indeholder ingen JS-eksport, men udfører kun sideeffekter ved import af egen `_.styl` og grundlæggende stilkomponenter
- Interaktions- og indholdskomponentlag (`ui`-klasse, PascalCase-betegnelser): genbruger basisstil-komponenter og rene JS-værktøjsmoduler, eksporterer rene funktioner til montering og returnerer afmonteringshåndtag eller kontrolsamling (ved flere håndtag skal `unmount` stå sidst, ved 4 eller flere returneres navngivet objekt)
- Visningsstedets samlingsslag [site/](../../site/): bevarer sidekonfiguration [site.nt](../../site/site.nt), Pug-skelet og indgangsskript; almindelig interaktion, primitiver og typografi flyttes ned til `ui/` eller `pkg/`
- Delt demotypografi [ui/_demo/](../../ui/_demo/): `_`-præfiksmappe bruges kun til komponent `demo/` genbrug af fælles layout-stil (f.eks. `.DemoRow`, `.DemoCol`, `.DemoMsg`), kompilerings- og distributionsforløbet ignorerer automatisk understreg-præfiksmapper

## 2. Scaffolding og mappeplanlægning

- Før nyoprettelse skal du kontrollere eksisterende komponenter i [ui/](../../ui/) og [Komponentindeks](./README.md#内置组件); grundevner der kan genbruges prioriteres til genbrug eller udvidelse.
- Kør kommando til at generere mapskelet; komponentnavn bruger PascalCase:

```sh
bun new Alert
```

- Mappestruktur-konventioner:
  - `ui/<Comp>/_.js`: komponentens hovedindgang
  - `ui/<Comp>/_.styl`: komponentstil
  - `ui/<Comp>/demo/`: uafhængig preview-indgang og `demo/i18n/zh/_.nt` demo-ordvalg (`dl`/`pub` og `add` ignorerer automatisk)
  - `ui/<Comp>/i18n/zh/_.nt`: komponentens kinesiske ordvalg (kun tekster anvendt i selve komponenten)
  - `ui/<Comp>/i18n/zh/README.md`: komponentens kinesiske dokumentation
  - `ui/<Comp>/svg/`: komponentens egne SVG-ikoner (oprettes efter behov)

## 3. Skriv komponentlogik (`ui/<Comp>/_.js`)

- Læs [JS-kodekonventioner](../../skill/js.md) før udvikling (rene funktioner uden `class`, pilefunktioner, sammenslåede `const`-erklæringer, listevariabler slutter med `_li`, engelske kommentarer).
- Noder, forespørgsler og oprydning importeres ensartet som primitive fra [dom](../../ui/dom/) (`../dom/_.js`):
  - Containere og tags: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Handlinger og queries: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Hændelser og afmontering: `$on`, `$esc`, `$root`, `$un` (aggregatorer flere afmonteringsfunktioner og sikrer idempotent oprydning)
- Direkte kald af `document.createElement` er forbudt; ved oprydning eller udskiftning af dynamiske listes børnenoder bruges `$rm` eller `$clear`, ikke `.textContent = ''`, for at sikre ensartet opførsel i browsere og headless testmiljøer.
- Datainterfacet er decoupled fra backend; datahenting og statuscallback overføres via parametre; komponenter der modtager eksterne lister eller labels skal understøtte `(lang) => ...`-loadere eller tilbyde in-situ opdateringshåndtag som `setList`/`setLabels`/`setTitle`, så sprogskift synkroniseres uden genindlæsning og brugerens interaktionsstatus bevares (se [Multisprogs- og dokumentationskonventioner](./i18n.md)).
- Tværkomponent-afhængigheder importeres direkte via relative stier (f.eks. `import '../Btn/_.js'` eller `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../pkg/cli/src/cmd/dl.js) og `webc add` resolverer automatisk transitive afhængigheder.

## 4. Skriv stil og ikoner (`ui/<Comp>/_.styl`)

- Følg [Stil- og sømløs designkonventioner](./styl.md); prioriter genbrug af `Lg` variabel-tokens og `Btn`/`Badge` klassenavne; tværkomponent `@import` er forbudt.

## 5. Skriv uafhængige demos og dokumentation

- Demo-konventioner: se [Demo- og fejlsøgningsguide](./demo.md); ordvalg- og README-konventioner: se [Multisprogs- og dokumentationskonventioner](./i18n.md).

## 6. Test og visuel accept

1. Tilføj unit-tests for nye komponenter i [ui.components.test.js](../../test/ui.components.test.js); ved til- eller fratagelse i `ui/` mappe eller tværkomponent-afhængighedsændringer opdateres samtidigt [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) og [cli.test.js](../../test/cli.test.js).
2. Kør `bun test` for at verificere komponentadfærd, to-trins-byg (`dl` -> `pub`), installation af `add`-afhængigheder og bygning af præsentationssiden.
3. Kør `bun dev <Comp>` og `bun dev`, åbn `http://127.0.0.1:3000` i browseren og kontroller desktop (`1280x800`) og mobil (`390x844`).

## 7. Gennemgang og flersproget oversættelse

- Sammenlign med [JS-kodekonventioner](../../skill/js.md) og [styling- og sømløshedskrav](./styl.md) for at gennemgå duplíceret kode og konfliktende klassenavne.
- Når den kinesiske dokumentation og terminologi er fastlagt, kør `bun run tran` for at synchronisere og generere de øvrige sprogversioner.
