# Utvecklingsprocess för komponenter

En fyrlagersarkitektur för återanvändbara komponenter och en sluten utvecklingscykel.

## 1. Lagerindelning och återanvändning av gemensam kod

- Plattformens primitivlager [pkg/](../../../pkg/): innehåller kompilator- och runtimeprimitiver samt byggverktyg, men inga visuella teman eller affärslogik
- Verktygslager i ren JS (`ui/<name>/`, med camelCase-namn, t.ex. [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): innehåller ren JS-beteendelogik och verktyg som återanvänds mellan komponenter; innehåller varken `_.styl` eller `demo/`, kan fungera som förstahandsmoduler i `webc add` och CDN-import av enskilda filer, och sorteras på demonstrationswebbplatsen efter användningsområde i kategorier som »rena skript« eller »förfrågningar och routing«
- Grundläggande stilkomponenter (klasser i `style`, med PascalCase-namn): t.ex. [Lg](../../../ui/Lg/) (designtokens och glasmaterial), [Bg](../../../ui/Bg/) (sömlös bakgrund), [Btn](../../../ui/Btn/) (enhetligt knappsatsystem), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` exporterar ingen JS utan importerar endast sina egna `_.styl`-filer samt grundläggande stilkomponenter som sidoeffekter
- Interaktions- och innehållskomponenter (klasser i `ui`, med PascalCase-namn): återanvänder grundläggande stilkomponenter och rena JS-verktygsmoduler, exporterar monteringsgränssnitt via rena funktioner och returnerar en avmonteringshanterare eller en kontrolluppsättning (vid flera hanterare placeras `unmount` sist; vid fyra eller fler returneras ett namngivet objekt)
- Demonstrationswebbplatsens sammansättningslager [site/](../../../site/): behåller sidkonfigurationen [site.nt](../../../site/site.nt), Pug-skelett och startskript; all generell interaktion, alla primitiver och all layout flyttas ner till `ui/` eller `pkg/`
- Delad demonstrationslayout [ui/_demo/](../../../ui/_demo/): kataloger med prefixet `_` används för att generera exempeldata och gemensamma layoutstilar som återanvänds i komponenternas `demo/` (t.ex. `.DemoRow`, `.DemoCol`, `.DemoMsg`); kompilering- och distributionsprocessen ignorerar automatiskt kataloger med understrecksprefix

## 2. Ställverktyg och katalogstruktur

- Innan en ny komponent skapas, granska befintliga komponenter i [ui/](../../../ui/) samt [komponentsnabbreferens](../../../skill/ls.md). Återanvänd eller utöka befintliga grundläggande funktioner där det är möjligt.
- Ställverktyget uppdaterar automatiskt [komponentgrupperna](../../../site/compGroup.js). Verktyg med camelCase-namn placeras i `cat_js` och komponenter med PascalCase-namn i `cat_ui`. Du kan även ange en befintlig grupp med `--cat`. Kör `bun new motionCurve` i rotmappen för att skapa en ren skriptkomponent med camelCase-namn. Ställverktyget genererar endast `_.js` och `i18n/zh/README.md`. Ersätt exempel-funktionerna och verifiera både oberoende import och faktiskt anrop. Se [ease](../../../ui/ease/) och [textSegment](../../../ui/textSegment/) som referens.
- Komponenter med stil och demonstration använder PascalCase-namn. Kör följande kommando för att skapa en komplett katalogstruktur.

```sh
bun new Alert
```

- Konventioner för katalogstruktur:
  - `ui/<Comp>/_.js`: komponentens huvudentré
  - `ui/<Comp>/_.styl`: komponentens stil
  - `ui/<Comp>/demo/`: oberoende förhandsgranskningsentré och demonstrationsposter i `demo/i18n/zh/_.nt` (ignoreras automatiskt av `dl`/`pub` och `add`)
  - `ui/<Comp>/i18n/zh/_.nt`: komponentens kinesiska textposter (innehåller endast text som används av själva komponenten)
  - `ui/<Comp>/i18n/zh/README.md`: komponentens kinesiska dokumentation
  - `ui/<Comp>/svg/`: komponentens egna SVG-ikoner (skapas vid behov)

## 3. Skriva komponentlogik (`ui/<Comp>/_.js`)

- Läs [JS-kodriktlinjer](../../../skill/js.md) innan utvecklingen (rena funktioner utan `class`, pilfunktioner, slå ihop `const`-deklarationer, namnge listvariabler med `_li` som suffix, kommentarer på engelska).
- Importera alla primitiver för noder, sökningar och rensning från [dom](../../../ui/dom/) (`../dom/_.js`):
  - Behållare och taggar: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Åtgärder och sökningar: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Händelser och avmontering: `$on`, `$esc`, `$root`, `$un` (slår samman flera avmonteringsfunktioner och säkerställer idempotent rensning), `$unPush` (samlar endast in valfria avmonteringshanterare av funktions-typ)
- Det är förbjudet att anropa `document.createElement` direkt. När dynamiska under-noder i en lista rensas eller ersätts, använd `$rm` eller `$clear` istället för `.textContent = ''` för att säkerställa konsekvent beteende i både webbläsare och headless-testmiljöer.
- Komponenter får inte göra affärsförfrågningar direkt. Nödvändiga gränssnitt skickas som positionella argument till `init(load, submit)`. Återkallningsfunktioner för samma valfria funktion skickas en gång som positionella argument till `setXxx(a, b, c)` för att registrera och avregistrera hela uppsättningen. Demonstrationen använder lokala data, medan den faktiska webbplatsen injicerar egna återkallningsfunktioner för förfrågningar. Se [guide för komponentutveckling](../../../skill/webc.md) för ett komplett exempel.
- Komponenter som mottar en extern lista eller taggar måste stödja en `(lang) => ...`-laddare eller tillhandahålla ställhandtag för uppdatering på plats såsom `init(title, item_li)`; oberoende tillstånd uppdateras via `setActive`, så att språkbyte tillämpas synkront utan siduppdatering och användarens interaktionsstatus bevaras (se [Multispråk- och dokumentationsspecifikation](./i18n.md)).
- Tvärkomponentberoenden importeras direkt via relativa sökvägar (t.ex. `import '../Btn/_.js'` eller `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../../pkg/cli/src/cmd/dl.js) och `webc add` löser automatiskt transitiva beroenden.

## 4. Skriv styling och ikoner (`ui/<Comp>/_.styl`)

- Följ [Styling- och sömlös designteknik](./styl.md); prioritera återanvändning av `Lg`-variabeln och klassnamnen `Btn`/`Badge`; `@import` mellan komponenter är förbjudet.

## 5. Skriv fristående demo och dokumentation

- Demo-specifikationen finns i [Demo- och felsökningsguide](./demo.md); specifikation för termbaser och README finns i [Multispråk- och dokumentationsspecifikation](./i18n.md).

## 6. Test och visuell acceptans

1. Tillfoga enhetstester för nya komponenter i [ui.component.test.js](../../../test/ui.component.test.js); vid till- eller borttagning i `ui/`-katalogen eller ändringar av tvärkomponentberoenden, uppdatera [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) och [cli.test.js](../../../test/cli.test.js) synchront.
2. Kör `bun test` för att verifiera komponentbeteende, tvåstegsbygge (`dl` -> `pub`), installation av beroenden via `add` samt bygget av demonstrationswebbplatsen.
3. Kör `bun dev <Comp>` respektive `bun dev`, öppna `http://127.0.0.1:3000` i webbläsaren och kontrollera skrivbordsvyn (`1280x800`) samt mobilvyn (`390x844`).

## 7. Granskning och översättning till flera språk

- Granska mot [JS-kodspecifikation](../../../skill/js.md) och [Styling- och sömlös designteknik](./styl.md) för att identifiera dubblettkod och klassnamnskollisioner.
- När den kinesiska dokumentationen och termbasen är godkända, kör `bun run tran` för att generera versioner i övriga språk.
