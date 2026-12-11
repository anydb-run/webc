# Komponentutvecklingsflöde

Fyrskiktad återanvändbar komponentarkitektur med sluten utvecklingsloop.

## 1. Lagskictring och gemensam kodåteranvändning

- Plattformsprimitivlager [pkg/](../../pkg/): innehåller DOM-primitiver, reaktivitet, kompilerare och byggverktyg; inga visuella teman eller affärslogik
- Rent JS-verktygslager (`ui/<name>/`, camelCase-namngivning, t.ex. [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): innehåller ren JS-beteende- och verktygslogik som återanvänds mellan komponenter; inget `_.styl` eller `demo/`, kan fungera som förstahandsmodul i `webc add`, CDN-enfilimporter samt under kategorin »Rena JS-verktyg« på visningsplatsen
- Grundläggande stilkomponentlager (`style`-klass, PascalCase-namn): t.ex. [Lg](../../ui/Lg/) (design tokens och glasmaterial), [Bg](../../ui/Bg/) (sömlös bakgrundskanvas), [Btn](../../ui/Btn/) (enhetligt knappsystem), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` har inga JS-exportar, utan gör endast sidoeffektimporter av sina egna `_.styl` och grundläggande stilkomponenter
- Interaktions- och innehållskomponentlager (`ui`-klass, PascalCase-namngivning): återanvänder baskomponenter för stilar och rena JS-verktygsmoduler, exporterar rena funktionsmonteringsgränssnitt och returnerar avmonteringshandtag eller styrsamlingar (vid flerhandtags-tuplar placeras `unmount` sist; vid 4 eller fler returneras objekter med namn)
- Visningsplats-sammanfogningslager [site/](../../site/): bevarar sidkonfiguration [site.nt](../../site/site.nt), Pug-skattlar och inmatningsskript; all generell interaktion, primitiver och typografi flyttas ned till `ui/` eller `pkg/`
- Delad demotypografi [ui/_demo/](../../ui/_demo/): direktorier med understrecksprefix används endast för att komponenternas `demo/` återanvänder gemensamma layoutstilar (t.ex. `.DemoRow`, `.DemoCol`, `.DemoMsg`); kompilerings- och distributionsflöden ignorerar automatiskt direktorier med understrecksprefix

## 2. Scaffolding och katalogplanering

- Innan nykomponenter: kontrollera befintliga komponenter i [ui/](../../ui/) och [Komponentindex](./README.md#内置组件); återanvänd eller utöka befintliga grundförmågor när det är möjligt.
- Kör kommandot för att generera katalogskattlar; komponentnamn använder PascalCase:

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
  - Åtgärder och frågor: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Händelser och avmontering: `$on`, `$esc`, `$root`, `$un` (samlar flera avmonteringsfunktioner och garanterar idempotent rensning)
- Direkt anrop av `document.createElement` är förbjudet; vid rensning eller ersättning av dynamiska listnoders undernoder använd `$rm` eller `$clear`, inte `.textContent = ''`, för att säkerställa konsekvent beteende i webbläsare och headless testmiljöer.
- Datagränssnitt är avkopplade från backend; datahämtning och statuskallbackar skicks in som parametrar; komponenter som mottar externa listor eller etiketter måste stödja en `(lang) => ...`-laddare eller erbjuda in-plats-uppdateringshandtag som `setList`/`setLabels`/`setTitle`, för att säkerställa synkronisering vid språkbyte utan uppdatering och bevarande av användarens interaktionsstatus (se [Flerspråkighet och dokumentationsstandard](./i18n.md)).
- Mellankomponentberoenden importeras direkt via relativ sökväg (t.ex. `import '../Btn/_.js'` eller `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) och `webc add` löser automatiskt transitiva beroenden.

## 4. Skriv stilar och ikoner (`ui/<Comp>/_.styl`)

- Följ [Stil- och designstandard för sömlöst](./styl.md); återanvänd först `Lg`-designtoken och `Btn`/`Badge`-klassnamn; `@import` mellan komponenter är förbjudet.

## 5. Skriv fristående demonstration och dokumentation

- Demonstrationsstandard: [Demonstrations- och felsökningsguide](./demo.md); termer och README-standard: [Flerspråkighet och dokumentationsstandard](./i18n.md).

## 6. Testning och visuell godkännande

1. Komplettera enhetstester för nya komponenter i [ui.components.test.js](../../test/ui.components.test.js); vid tillägg/avlägsnande i `ui/` eller ändrade mellankomponentberoenden uppdatera samtidigt [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) och [cli.test.js](../../test/cli.test.js).
2. Kör `bun test` för att verifiera komponentbeteende, tvåstegsbygg (`dl` -> `pub`), beroendeinstallation via `add` samt bygg av visningssajten.
3. Kör `bun dev <Comp>` och `bun dev`, öppna `http://127.0.0.1:3000` i webbläsaren och kontrollera skrivbordsvyn (`1280x800`) samt mobilvyn (`390x844`).

## 7. Genomgång och översättning till flera språk

- Kontrollera mot [JS-kodstandard](../../skill/js.md) och [Stil- och sömlös designriktlinje](./styl.md) för upprepande kod och klassnamnskonflikter.
- När de kinesiska dokumenten och termerna är slutgiltiga, kör `bun run tran` för att generera versionerna på övriga språk.
