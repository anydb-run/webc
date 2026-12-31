# Komponentudviklingsproces

Fire-lags arkitektur for genanvendelige komponenter og en lukket udviklingscyklus.

## 1. Lagdeling og genanvendelse af fælles kode

- Platformens primitive lag [pkg/](../../../pkg/): opbevarer kompilatorer, runtime-primitiver og byggeværktøjer; der skrives ikke visuelle temaer eller forretningslogik
- Rene JS-værktøjslag (`ui/<name>/`, camelCase-navne, f.eks. [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): opbevarer ren JS-adfærd og værktøjslogik, der genanvendes på tværs af komponenter; indeholder ingen `_.styl` eller `demo/`, kan deltage som førstehåndsmodule i `webc add` og CDN-enkeltfilimport, inddeles på demonstrationswebstedet efter formål i kategorier som »Rene scripts« eller »Anmodninger og routing«
- Grundlæggende stilkomponentlag (`style`-klasser, PascalCase-navne): f.eks. [Lg](../../../ui/Lg/) (designtokens og glasmateriale), [Bg](../../../ui/Bg/) (sømmeløs lærredsbaggrund), [Btn](../../../ui/Btn/) (ensartet knapsystem), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` har ingen JS-eksport, foretager kun sideeffektimport af egen `_.styl` og grundlæggende stilkomponenter
- Interaktions- og indholdskomponentlag (`ui`-klasser, PascalCase-navne): genanvender grundlæggende stilkomponenter og rene JS-værktøjsmoduler, eksporterer ren-funktionsmonteringsschnittstellen og returnerer et afmonteringshåndtag eller en kontrolsamling (ved flere håndtags-tupler placeres `unmount` sidst; ved 4 eller flere elementer returneres et navngivet objekt)
- Demonstrationswebstedets sammensætningslag [site/](../../../site/): bevarer sidekonfigurationen [site.nt](../../../site/site.nt), Pug-rystre og startscripts; al generel interaktion, primitiver og typografi flyttes ned i `ui/` eller `pkg/`
- Fælles demonstrationsopsætning [ui/_demo/](../../../ui/_demo/): kataloger med `_`-præfiks bruges af komponenternes `demo/` til at genanvende funktioner til generering af eksempeldata og fælles layoutstile (f.eks. `.DemoRow`, `.DemoCol`, `.DemoMsg`); kompilering og distribution ignorerer automatisk kataloger med `_`-præfiks

## 2. Scaffolding og mappeplanlægning

- Inden en ny komponent oprettes, skal du gennemse de eksisterende komponenter i [ui/](../../../ui/) samt [Komponentoversigt](../../../skill/ls.md); grundlæggende funktionalitet, der kan genanvendes, prioriteres til genanvendelse eller udvidelse.
- Scaffolding opdaterer automatisk [komponentgrupperingen](../../../site/compGroup.js). CamelCase-værktøjer tildeles `cat_js`, PascalCase-komponenter tildeles `cat_ui`; du kan også angive en eksisterende gruppe med `--cat`. Kør `bun new motionCurve` i rodmappen for at oprette en ren scriptkomponent med camelCase-navn. Scaffolding genererer kun `_.js` og `i18n/zh/README.md`. Udskift eksempelfunktionerne, og verificer separat import og faktisk kalder. Se [ease](../../../ui/ease/) og [textSegment](../../../ui/textSegment/) som reference.
- Komponenter med stil og demonstration bruger PascalCase-navne; kør følgende kommando for at generere den fulde mappestruktur.

```sh
bun new Alert
```

- Konventioner for mappestruktur:
  - `ui/<Comp>/_.js`: Komponentens hovedindgang
  - `ui/<Comp>/_.styl`: Komponentens stil
  - `ui/<Comp>/demo/`: Uafhængig forhåndsvisningsindgang samt demonstrationsposter i `demo/i18n/zh/_.nt` (`dl`/`pub` og `add` ignoreres automatisk)
  - `ui/<Comp>/i18n/zh/_.nt`: Komponentens kinesiske tekstposter (kun tekst, der bruges direkte i komponentens egen krop)
  - `ui/<Comp>/i18n/zh/README.md`: Komponentens kinesiske dokumentation
  - `ui/<Comp>/svg/`: Komponentens egne SVG-ikoner (oprettes efter behov)

## 3. Skrivning af komponentlogik (`ui/<Comp>/_.js`)

- Læs [JS-kodestandarden](../../../skill/js.md) før udvikling (rene funktioner uden `class`, pilefunktioner, samlet `const`-deklaration, listevariabler der slutter med `_li`, engelske kommentarer).
- Importér alle primitiver for noder, søgning og oprydning fra [dom](../../../ui/dom/) (`../dom/_.js`):
  - Beholdere og tags: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operationer og søgning: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Hændelser og afmontering: `$on`, `$esc`, `$root`, `$un` (samler flere afmonteringsfunktioner og sikrer idempotent oprydning), `$unPush` (indsamler kun afmonteringshåndtag af funktionstype)
- Det er forbudt at kalde `document.createElement` direkte; ved oprydning eller udskiftning af dynamiske underknuder i en liste skal du bruge `$rm` eller `$clear` i stedet for `.textContent = ''`, så adfærden er konsistent i browser og headless testmiljø.
- Komponenter må ikke foretage forretningsanmodninger direkte. Nødvendige grænseflader overføres som positionelle argumenter til `init(load, submit)`; callbackfunktioner for den samme valgfrie funktion overføres én gang som positionelle argumenter til `setXxx(a, b, c)` for samlet registrering og afregistrering. Demonstrationen leverer lokale data, mens det faktiske websted selv injicerer anmodningscallbacks. Se [Vejledning til komponentudvikling](../../../skill/webc.md) for et komplet eksempel.
- Komponenter, der accepterer eksterne lister eller tags, skal understøtte en loader i formatet `(lang) => ...` eller tilbyde en in-place-opdateringshåndterer som `init(title, item_li)`. Uafhængig status opdateres via `setActive`, så sprogskift sker synkront uden genindlæsning, mens brugerinteraktionens status bevares (se [Internationalisering og dokumentationsstandarder](./i18n.md) for detaljer).
- Komponentoverskridende afhængigheder importeres direkte via relative stier (f.eks. `import '../Btn/_.js'` eller `import scrollHide from '../scrollHide/_.js'`). [dl.js](../../../pkg/cli/src/cmd/dl.js) og `webc add` håndterer automatisk fortolkning af transitive afhængigheder.

## 4. Opret stiler og ikoner (`ui/<Comp>/_.styl`)

- Følg [Standarder for stil og sømløst design](./styl.md). Genbrug primært `Lg`-variabeltokens samt klassenavnene `Btn`/`Badge`, og undlad `@import` på tværs af komponenter.

## 5. Opret selvstændig demo og dokumentation

- Se [Vejledning til demo og fejlfinding](./demo.md) for demostandarder, og [Internationalisering og dokumentationsstandarder](./i18n.md) for standarder for opslag og README.

## 6. Test og visuel godkendelse

1. Føj enhedstest for den nye komponent til [ui.component.test.js](../../../test/ui.component.test.js). Ved tilføjelse eller sletning i `ui/`-kataloget eller ændringer i komponentoverskridende afhængigheder opdateres samtidig [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) og [cli.test.js](../../../test/cli.test.js).
2. Kør `bun test` for at verificere komponentadfærd, den tovtrinsbygning (`dl` -> `pub`), installation af `add`-afhængigheder samt opbygning af demonstrationswebstedet.
3. Kør `bun dev <Comp>` og `bun dev`, og åbn `http://127.0.0.1:3000` i browseren for at kontrollere desktopversionen (`1280x800`) og mobilversionen (`390x844`).

## 7. Gennemgang og flersproget oversættelse

- Gennemgå duplikeret kode og konflikter mellem klassenavne i forhold til [JS-kodestandarder](../../../skill/js.md) og [Standarder for stil og sømløst design](./styl.md).
- Når den kinesiske dokumentation og opslag er endeligt godkendt, køres `bun run tran` for synkront at generere de øvrige sprogversioner.
