# Komponentutvecklingsflöde

Fyrskiktad återanvändbar komponentarkitektur med sluten utvecklingsloop.

## 1. Lagskictring och gemensam kodåteranvändning

- Primitivlager för plattformen [pkg/](../../pkg/): Innehåller kompilatorer, körtidsprimitiver och byggverktyg. Inga visuella teman eller affärslogik skrivs här
- Verktygslager i ren JS (`ui/<name>/`, med camelCase-namn, t.ex. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): Innehåller återanvändbar ren JS-beteende- och verktygslogik över komponenter. Inga `_.styl`-filer eller `demo/`-mappar. Kan användas som förstahandsmoduler med `webc add` eller importeras som enskilda filer via CDN. På demonstrationswebbplatsen sorteras de efter användningsområde i kategorier som "rena skript" eller "förfrågningar och routing"
- Grundläggande stilkomponentlager (`style`-klass, PascalCase-namn): t.ex. [Lg](../../ui/Lg/) (design tokens och glasmaterial), [Bg](../../ui/Bg/) (sömlös bakgrundskanvas), [Btn](../../ui/Btn/) (enhetligt knappsystem), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` har inga JS-exportar, utan gör endast sidoeffektimporter av sina egna `_.styl` och grundläggande stilkomponenter
- Interaktions- och innehållskomponentlager (`ui`-klass, PascalCase-namngivning): återanvänder baskomponenter för stilar och rena JS-verktygsmoduler, exporterar rena funktionsmonteringsgränssnitt och returnerar avmonteringshandtag eller styrsamlingar (vid flerhandtags-tuplar placeras `unmount` sist; vid 4 eller fler returneras objekter med namn)
- Visningsplats-sammanfogningslager [site/](../../site/): bevarar sidkonfiguration [site.nt](../../site/site.nt), Pug-skattlar och inmatningsskript; all generell interaktion, primitiver och typografi flyttas ned till `ui/` eller `pkg/`
- Delad demouppställning [ui/_demo/](../../ui/_demo/): Mappar med prefixet `_` används för att återanvända exempeldata i komponenters `demo/`-mappar för att generera funktioner och gemensamma layoutstilar (t.ex. `.DemoRow`, `.DemoCol`, `.DemoMsg`). Kompilering- och distributionsprocessen ignorerar automatiskt mappar med understrecks-prefix

## 2. Scaffolding och katalogplanering

- Innan nykomponenter: kontrollera befintliga komponenter i [ui/](../../ui/) och [Komponentindex](./README.md#内置组件); återanvänd eller utöka befintliga grundförmågor när det är möjligt.
- Registrera först namnet i [komponentgrupp](../../site/compGroup.js). Kör `bun new motionCurve` i repoets rotkatalog för att skapa en ren skriptkomponent med camelCase-namngivning. Skelettet genererar endast `_.js` och `i18n/zh/README.md`. Byt ut exempelfunktionen och verifiera respektive oberoende import och faktisk kallelare. Se [ease](../../ui/ease/) och [textSegment](../../ui/textSegment/) som referens.
- Komponenter med styling och demo använder PascalCase-namngivning. Kör följande kommando för att generera den fullständiga katalogstrukturen.

```sh
bun new Alert
```

- Katalogstrukturregler:
  - `ui/<Comp>/_.js`: komponentens huvudinmatning
  - `ui/<Comp>/_.styl`: komponentens stilar
  - `ui/<Comp>/demo/`: fristående förhandsvisning och `demo/i18n/zh/_.nt` demotermer (`dl`/`pub` och `add` ignorerar automatiskt)
  - `ui/<Comp>/i18n/zh/_.nt`: komponentens kinesiska termer (enbart text som själva komponenten använder)
  - `ui/<Comp>/i18n/zh/README.md`: komponentens kinesiska dokumentation
  - `ui/<Comp>/svg/`: komponentens egna SVG-ikoner (skapas vid behov)

## 3. Skriv komponentlogik (`ui/<Comp>/_.js`)

- Läs [JS-kodstandard](../../skill/js.md) innan utveckling (rena funktioner utan `class`, piltre, samlade `const`-deklarationer, listvariabler slutar på `_li`, kommentarer på engelska).
- Noder, sökningar och rensning importeras enhetligt från [dom](../../ui/dom/) (`../dom/_.js`) som primitiver:
  - Behållare och etiketter: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Åtgärder och uppslag: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Händelser och avregistrering: `$on`, `$esc`, `$root`, `$un` (aggregerar flera avregistreringsfunktioner och säkerställer idempotent rensning), `$unPush` (samlar endast valfria avregistreringshandtag av funktions-typ)
- Direkt anrop av `document.createElement` är förbjudet; vid rensning eller ersättning av dynamiska listnoders undernoder använd `$rm` eller `$clear`, inte `.textContent = ''`, för att säkerställa konsekvent beteende i webbläsare och headless testmiljöer.
- Komponenter får inte skicka affärsanrop direkt. Obligatoriska gränssnitt skickas positionellt till `init(load, submit)`, callbacker för samma valfria funktion skickas samlade positionellt till `setXxx(a, b, c)` – registrerade och avregistrerade som grupp. Demonstrationen tillhandahåller lokal data; produktsajten injicerar egna anrops-callbacks. Ett komplett exempel finns i [Komponentutvecklingsguide](../../skill/webc.md).
- Komponenter som tar emot externa listor eller taggar måste stödja en laddare i formatet `(lang) => ...` eller tillhandahålla en in-place-uppdateringshanterare som `init(title, item_li)`. Oberoende tillstånd uppdateras via `setActive` för att säkerställa att ändringar synkroniseras utan omladdning vid språkbyte och att användarens interaktionsstatus bevaras (se [flerspråks- och dokumentationsstandarder](./i18n.md) för detaljer).
- Mellankomponentberoenden importeras direkt via relativ sökväg (t.ex. `import '../Btn/_.js'` eller `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) och `webc add` löser automatiskt transitiva beroenden.

## 4. Skriv stilar och ikoner (`ui/<Comp>/_.styl`)

- Följ [Stil- och designstandard för sömlöst](./styl.md); återanvänd först `Lg`-designtoken och `Btn`/`Badge`-klassnamn; `@import` mellan komponenter är förbjudet.

## 5. Skriv fristående demonstration och dokumentation

- Demonstrationsstandard: [Demonstrations- och felsökningsguide](./demo.md); termer och README-standard: [Flerspråkighet och dokumentationsstandard](./i18n.md).

## 6. Testning och visuell godkännande

1. Komplettera enhetstester för nya komponenter i [ui.component.test.js](../../test/ui.component.test.js); vid tillägg eller borttag i `ui/`-katalogen eller vid ändrade beroenden mellan komponenter, uppdatera samtidigt [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) och [cli.test.js](../../test/cli.test.js).
2. Kör `bun test` för att verifiera komponentbeteende, tvåstegsbygg (`dl` -> `pub`), beroendeinstallation via `add` samt bygg av visningssajten.
3. Kör `bun dev <Comp>` och `bun dev`, öppna `http://127.0.0.1:3000` i webbläsaren och kontrollera skrivbordsvyn (`1280x800`) samt mobilvyn (`390x844`).

## 7. Genomgång och översättning till flera språk

- Kontrollera mot [JS-kodstandard](../../skill/js.md) och [Stil- och sömlös designriktlinje](./styl.md) för upprepande kod och klassnamnskonflikter.
- När de kinesiska dokumenten och termerna är slutgiltiga, kör `bun run tran` för att generera versionerna på övriga språk.
