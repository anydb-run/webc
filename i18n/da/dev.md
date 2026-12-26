# Komponentudviklingsforløb

Fire-lags genbrugsarkitektur for komponenter og lukket udviklingscyklus.

## 1. Lagdeling og genbrug af fælles kode

- Platformens primitive lag [pkg/](../../pkg/): Opbevarer kompilator- og runtimeprimitiver samt byggeværktøjer; her skrives ikke visuelle temaer eller forretningslogik
- Ren JS-værktøjslag (`ui/<name>/`, camelCase-navngivning, f.eks. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): Opbeholder ren JS-adfærd og værktøjslogik, der genbruges på tværs af komponenter; indeholder ikke `_.styl` eller `demo/`, kan deltage som førsteklassemøller i `webc add` og CDN-enkeltfil-import; på demo-siteet sorteres de efter formål under »rene scripts« eller »forespørgsler og routing« m.v.
- Grundlæggende stilkomponentlag (`style`-klasse, PascalCase-navngivning): f.eks. [Lg](../../ui/Lg/) (designtokens og glasmateriale), [Bg](../../ui/Bg/) (sømløs lærredsbaggrund), [Btn](../../ui/Btn/) (ensartet knapsystem), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` indeholder ingen JS-eksport, men udfører kun sideeffekter ved import af egen `_.styl` og grundlæggende stilkomponenter
- Interaktions- og indholdskomponentlag (`ui`-klasse, PascalCase-betegnelser): genbruger basisstil-komponenter og rene JS-værktøjsmoduler, eksporterer rene funktioner til montering og returnerer afmonteringshåndtag eller kontrolsamling (ved flere håndtag skal `unmount` stå sidst, ved 4 eller flere returneres navngivet objekt)
- Visningsstedets samlingsslag [site/](../../site/): bevarer sidekonfiguration [site.nt](../../site/site.nt), Pug-skelet og indgangsskript; almindelig interaktion, primitiver og typografi flyttes ned til `ui/` eller `pkg/`
- Fælles demo-layout [ui/_demo/](../../ui/_demo/): Mappen med `_`-præfiks bruges af komponenternes `demo/` til at genbruge eksempler på datagenereringsfunktioner og fælles layoutstilarter (f.eks. `.DemoRow`, `.DemoCol`, `.DemoMsg`); kompilering og distribution ignorerer automatisk mapper med understregningspræfiks

## 2. Scaffolding og mappeplanlægning

- Før nyoprettelse skal du kontrollere eksisterende komponenter i [ui/](../../ui/) og [Komponentindeks](./README.md#内置组件); grundevner der kan genbruges prioriteres til genbrug eller udvidelse.
- Registrer først navnet i [komponentgruppe](../../site/compGroup.js). Kør `bun new motionCurve` i repoets rodmappe for at oprette en lowerCamelCase-pureskriptkomponent. Scaffoldingen genererer kun `_.js` og `i18n/zh/README.md`. Erstat eksempel-funktionen og verificér henholdsvis den uafhængige import og den faktiske kalder. Se [ease](../../ui/ease/) og [textSegment](../../ui/textSegment/) som reference.
- Komponenter med styles og demo'er bruger PascalCase-navngivning, så kør følgende kommando for at generere den fulde katalogstruktur.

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
  - Operationer og forespørgsler: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Events og afmontering: `$on`, `$esc`, `$root`, `$un` (samler flere afmonteringsfunktioner og sikrer idempotent oprydning), `$unPush` (samler kun valgfrie afmonteringshåndtag af funktionstype)
- Direkte kald af `document.createElement` er forbudt; ved oprydning eller udskiftning af dynamiske listes børnenoder bruges `$rm` eller `$clear`, ikke `.textContent = ''`, for at sikre ensartet opførsel i browsere og headless testmiljøer.
- Komponenter må ikke udføre forretningsmæssige requests direkte. Obligatoriske interfaces overføres positionelt til `init(load, submit)`, callbacks til samme valgfri funktion overføres positionelt samlet til `setXxx(a, b, c)`, og registreres og afregistreres som ét samlet sæt. Demo-versionen leverer lokale data, mens produktionsversionen injicerer selv request-callbacks. Se et fuldstændigt eksempel i [Komponentudviklingsguide](../../skill/webc.md).
- Komponenter, der accepterer eksterne lister eller tags, skal understøtte en loader i formen `(lang) => ...` eller tilbyde in-place-opdateringshåndtagere som `init(title, item_li)`; uafhængig tilstand opdateres via `setActive`, så sprogskift sker synkront uden genindlæsning, mens brugerens interaktionstilstand bevares (se [Flersprog og dokumentationsspec](./i18n.md) for detaljer).
- Tværkomponent-afhængigheder importeres direkte via relative stier (f.eks. `import '../Btn/_.js'` eller `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../pkg/cli/src/cmd/dl.js) og `webc add` resolverer automatisk transitive afhængigheder.

## 4. Skriv stil og ikoner (`ui/<Comp>/_.styl`)

- Følg [Stil- og sømløs designkonventioner](./styl.md); prioriter genbrug af `Lg` variabel-tokens og `Btn`/`Badge` klassenavne; tværkomponent `@import` er forbudt.

## 5. Skriv uafhængige demos og dokumentation

- Demo-konventioner: se [Demo- og fejlsøgningsguide](./demo.md); ordvalg- og README-konventioner: se [Multisprogs- og dokumentationskonventioner](./i18n.md).

## 6. Test og visuel accept

1. Supplementér enhedstest for nye komponenter i [ui.component.test.js](../../test/ui.component.test.js); når der er tilføjsler/fjernelser i `ui/`-mappen eller ændringer i tværkomponent-afhængigheder, skal [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) og [cli.test.js](../../test/cli.test.js) opdateres tilsvarende.
2. Kør `bun test` for at verificere komponentadfærd, to-trins-byg (`dl` -> `pub`), installation af `add`-afhængigheder og bygning af præsentationssiden.
3. Kør `bun dev <Comp>` og `bun dev`, åbn `http://127.0.0.1:3000` i browseren og kontroller desktop (`1280x800`) og mobil (`390x844`).

## 7. Gennemgang og flersproget oversættelse

- Sammenlign med [JS-kodekonventioner](../../skill/js.md) og [styling- og sømløshedskrav](./styl.md) for at gennemgå duplíceret kode og konfliktende klassenavne.
- Når den kinesiske dokumentation og terminologi er fastlagt, kør `bun run tran` for at synchronisere og generere de øvrige sprogversioner.
