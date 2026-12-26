# Componentontwikkelingsproces

Vierlaagse architectuur voor hergebruikbare componenten en de ontwikkelingsloop.

## 1. Laagverdeling en hergebruik van gedeelde code

- Platformprimitief-laag [pkg/](../../pkg/): bevat compiler-, runtimeprimitieven en buildtools; geen visuele thema's of business-logica
- Pure JS-gereedschapslaag (`ui/<name>/`, camelCase-namen, bijv. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): bevat over components heen herbruikbare pure JS-gedrag- en gereedschapslogica; bevat geen `_.styl` en `demo/`, kan als first-class module deelnemen aan `webc add` en CDN-single-file-import, en wordt op de demonstratiesite per doeleind in categorieën als 'pure scripts' of 'verzoeken en routing' ingedeeld
- Laag van basisstijlcomponenten (`style`-klasse, PascalCase-naamgeving): b.v. [Lg](../../ui/Lg/) (ontwerptokens en glasmateriaal), [Bg](../../ui/Bg/) (naadloze canvasachtergrond), [Btn](../../ui/Btn/) (geëend knopsysteem), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` bevat geen JS-exports, alleen neveneffectimport van de eigen `_.styl` en basisstijlcomponenten
- Interactie- en contentcomponentenlaag (`ui`-type, PascalCase-naamgeving): hergebruikt basisstijlcomponenten en pure JS-gereedschapsmodules, exporteert een pure-functie-mountinterface en retourneert een unmount-handvat of verzamelset (bij een tuple met meerdere handvatten komt `unmount` als laatste, bij 4 of meer items wordt een genamed object geretourneerd)
- Showcase-site-assemblagelaag [site/](../../site/): behoudt paginaconfiguratie [site.nt](../../site/site.nt), Pug-skelet en entryscripts; alle generieke interacties, primitieven en typografie worden verplaatst naar `ui/` of `pkg/`
- Gedeelde demo-opmaak [ui/_demo/](../../ui/_demo/): mappen met `_`-voorvoegsel dienen voor hergebruik in component-`demo/` van voorbeelddata-generatiefuncties en algemene layoutstijlen (bijv. `.DemoRow`, `.DemoCol`, `.DemoMsg`); de compileer- en distributiewerkstroom negeert mappen met onderstreping-voorvoegsel automatisch

## 2. Scaffolding en directoryplanning

- Voor het aanmaken van een nieuw component eerst de bestaande componenten in [ui/](../../ui/) en de [componentenindex](./README.md#内置组件) raadplegen; herbruikbare basisfuncties zo veel mogelijk hergebruiken of uitbreiden.
- Registreer de naam eerst in [componentgroep](../../site/compGroup.js). Voer in de hoofdmap van de repository `bun new motionCurve` uit om een pure scriptcomponent in camel case te maken. Het scaffold genereert alleen `_.js` en `i18n/zh/README.md`. Vervang de voorbeeldfunctie en verifieer zowel de onafhankelijke import als de feitelijke oproeper. Zie voor referentie [ease](../../ui/ease/) en [textSegment](../../ui/textSegment/).
- Componenten met stijlen en demonstraties worden in Pascal case genoemd. Voer de volgende opdracht uit om de volledige mapstructuur te genereren.

```sh
bun new Alert
```

- Directorystructuurspecificatie:
  - `ui/<Comp>/_.js`: hoofdingang van het component
  - `ui/<Comp>/_.styl`: componentstijlen
  - `ui/<Comp>/demo/`: standalone-previewingang en `demo/i18n/zh/_.nt` demo-items (`dl`/`pub` en `add` negeren automatisch)
  - `ui/<Comp>/i18n/zh/_.nt`: Chinese items voor het component (uitsluitend tekst die door het component zelf wordt gebruikt)
  - `ui/<Comp>/i18n/zh/README.md`: Chinese documentatie van het component
  - `ui/<Comp>/svg/`: component-specifieke SVG-iconen (aanmaken indien nodig)

## 3. Componentlogica opstellen (`ui/<Comp>/_.js`)

- Lees voorafgaand aan de ontwikkeling de [JS-codeconventie](../../skill/js.md) (pure functies zonder `class`, pijlfuncties, gesamen `const`-declaraties, lijstvariabelen eindigen op `_li`, Engelse commentaar).
- Nodes, queries en opruiming worden uniform als primitieven geïmporteerd vanuit [dom](../../ui/dom/) (`../dom/_.js`):
  - Containers en labels: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operaties en queries: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Events en ontkoppeling: `$on`, `$esc`, `$root`, `$un` (bundelt meerdere ontkoppelingsfuncties en garandeert idempotent opruimen), `$unPush` (verzamelt alleen optionele ontkoppelinghandlers van het functietype)
- Directe aanroepen van `document.createElement` zijn verboden; bij het opruimen of vervangen van kindknooppunten in dynamische lijsten `$rm` of `$clear` gebruiken, niet leunen op `.textContent = ''`, om consistent gedrag in browsers en headless-testomgevingen te garanderen.
- Componenten mogen geen directe business-aanvragen sturen. Verplichte interfaces worden positioneel aan `init(load, submit)` doorgegeven; callbacks voor dezelfde optionele functionaliteit worden positioneel in één keer aan `setXxx(a, b, c)` doorgegeven, met registratie en afmelding per groep. Demos leveren lokale data; productiesites injecteren de request-callbacks zelf. Zie voor een volledig voorbeeld [Componentontwikkelgids](../../skill/webc.md).
- Componenten die externe lijsten of labels accepteren, moeten een `(lang) => ...`-loader ondersteunen of o.a. een in-place update-handle zoals `init(title, item_li)` bieden; onafhankelijke status wordt bijgewerkt via `setActive`, zodat bij taalwissel de wijzigingen zonder refresh worden gesynchroniseerd en de interactiestatus van de gebruiker wordt behouden (zie voor details de [i18n- en documentatienorm](./i18n.md)).
- Cross-componentafhankelijkheden worden direct via relatieve paden geïmporteerd (bijv. `import '../Btn/_.js'` of `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) en `webc add` lossen transitieve afhankelijkheden automatisch op.

## 4. Stijlen en iconen opstellen (`ui/<Comp>/_.styl`)

- Volg de [Stijl- en naadloze ontwerpstandaard](./styl.md); hergebruik voorrang `Lg`-variabele tokens en `Btn`/`Badge`-klassenamen; cross-component `@import` is verboden.

## 5. Standalone demo en documentatie opstellen

- Democonventies: zie [Demo- en debuggijde](./demo.md); items- en README-conventies: zie [Multilingual en documentatiestandaard](./i18n.md).

## 6. Testen en visuele acceptatie

1. Voeg eenheidstests voor nieuwe componenten toe aan [ui.component.test.js](../../test/ui.component.test.js); wanneer er toevoegingen of verwijderingen in de `ui/`-map plaatsvinden of afhankelijkheden tussen componenten wijzigen, werk ook [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) en [cli.test.js](../../test/cli.test.js) bij.
2. Voer `bun test` uit om het componentgedrag te verifiëren, de tweestapsbouw (`dl` -> `pub`), de `add`-afhankelijkheidsinstallatie en de bouw van de demonstratiewebsite.
3. Voer `bun dev <Comp>` en `bun dev` uit en open `http://127.0.0.1:3000` in de browser om de desktopversie (`1280x800`) en de mobiele versie (`390x844`) te controleren.

## 7. Hercontrole en meertalige vertaling

- Controleer op basis van de [JS-codestandaard](../../skill/js.md) en de [stijl- en naadloze ontwerprichtlijnen](./styl.md) op dubbele code en conflicterende klassenamen.
- Nadat de Chinese documentatie en termen zijn goedgekeurd, voer `bun run tran` uit om de overige taalversies te genereren.
