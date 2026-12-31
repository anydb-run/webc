# Ontwikkelingsproces voor componenten

Architectuur voor vierlaagse herbruikbare componenten en een gesloten ontwikkelingscyclus.

## 1. Indeling en hergebruik van gemeenschappelijke code

- Platformprimitievenlaag [pkg/](../../../pkg/): bevat de compiler, runtimeprimitieven en buildtools; hier wordt geen visueel thema of bedrijfslogica geschreven
- Pure JS-toolinglaag (`ui/<name>/`, camelCase-naming, zoals [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): bevat cross-component JS-gedrag en toolinglogica; bevat geen `_.styl` of `demo/` en kan als eersteklas module worden gebruikt met `webc add` of via een enkel CDN-bestand worden geïmporteerd; op de demonstratiewebsite wordt deze per gebruik ingedeeld in categorieën als 'pure scripts' of 'verzoeken en routing'
- Basiskleurstijlcomponentenlaag (`style`-klasse, PascalCase-naming): zoals [Lg](../../../ui/Lg/) (ontwerptokens en glas-effecten), [Bg](../../../ui/Bg/) (naadloze canvasachtergrond), [Btn](../../../ui/Btn/) (gestandaardiseerd knopsysteem), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` exporteert geen JS en importeert alleen de side-effects van de eigen `_.styl` en basiskleurstijlcomponenten
- Interactie- en inhoudscomponentenlaag (`ui`-klasse, PascalCase-naming): maakt gebruik van basiskleurstijlcomponenten en pure JS-toolingmodules; exporteert een interface met pure functies voor koppeling en geeft een ontkoppelingshandle of een verzameling besturingsfuncties terug (bij meerdere handles wordt `unmount` als laatste geplaatst; bij vier of meer items wordt een object met benoemde eigenschappen geretourneerd)
- Demonstratieweb-assemblagelaag [site/](../../../site/): behoudt de paginaconfiguratie [site.nt](../../../site/site.nt), Pug-skelet en startscripts; alle algemene interacties, primitieven en lay-outs worden naar `ui/` of `pkg/` verplaatst
- Gedeelde demonstratielayout [ui/_demo/](../../../ui/_demo/): mappen met een `_`-prefix dienen voor hergebruik van voorbeelddata-generatiefuncties en gemeenschappelijke layoutstijlen (zoals `.DemoRow`, `.DemoCol`, `.DemoMsg`) in `demo/` van componenten; het compileren en distribueren ignoreert mappen met een underscore-prefix automatisch

## 2. Scaffold en mapstructuur

- Voor het aanmaken van een nieuw component bekijkt u eerst de bestaande componenten in [ui/](../../../ui/) en de [componenten-snelgids](../../../skill/ls.md); herbruikbare basiscapaciteiten worden bij voorkeur hergebruikt of uitgebreid.
- De scaffold werkt [componentgroepen](../../../site/compGroup.js) automatisch bij. Tools in camelCase worden ingedeeld in `cat_js`, componenten in PascalCase in `cat_ui`; u kunt ook `--cat` gebruiken om een bestaande groep op te geven. Voer in de rootmap van de repository `bun new motionCurve` uit om een pure scriptcomponent met camelCase-naam aan te maken. De scaffold genereert alleen `_.js` en `i18n/zh/README.md`. Vervang de voorbeeldfuncties en verifieer zowel de onafhankelijke import als de daadwerkelijke aanroep. Zie [ease](../../../ui/ease/) en [textSegment](../../../ui/textSegment/) als referentie.
- Componenten met stijlen en demonstraties gebruiken PascalCase-naming; voer het volgende commando uit om de volledige mapstructuur te genereren.

```sh
bun new Alert
```

- Conventies voor de mapstructuur:
  - `ui/<Comp>/_.js`: hoofdingang van de component
  - `ui/<Comp>/_.styl`: stijlen van de component
  - `ui/<Comp>/demo/`: onafhankelijke preview-ingang en `demo/i18n/zh/_.nt` met demonstratieteksten (`dl`/`pub` en `add` worden automatisch genegeerd)
  - `ui/<Comp>/i18n/zh/_.nt`: Chinese teksten voor de component (bevat alleen de tekst die daadwerkelijk door de component zelf wordt gebruikt)
  - `ui/<Comp>/i18n/zh/README.md`: Chinese documentatie van de component
  - `ui/<Comp>/svg/`: eigen SVG-icoontjes voor de component (indien nodig aanmaken)

## 3. Componentlogica schrijven (`ui/<Comp>/_.js`)

- Lees voor de ontwikkeling de [JS-codestandaarden](../../../skill/js.md) (pure functies zonder `class`, pijlfuncties, samengevoegde `const`-declaraties, lijstvariabelen die eindigen op `_li`, en Engelse commentaren).
- Importeer primitieven voor nodes, queries en opruiming uniform vanuit [dom](../../../ui/dom/) (`../dom/_.js`):
  - Containers en tags: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operaties en queries: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Events en ontkoppeling: `$on`, `$esc`, `$root`, `$un` (combineert meerdere ontkoppelingsfuncties en garandeert idempotente opruiming), `$unPush` (verzamelt alleen optionele ontkoppelingshandles van het functie-type)
- Het rechtstreeks aanroepen van `document.createElement` is verboden. Gebruik `$rm` of `$clear` voor het opruimen of vervangen van dynamische subnodes in lijsten; vertrouw niet op `.textContent = ''`, om consistente werking in browsers en headless testomgevingen te garanderen.
- Componenten mogen geen bedrijfsverzoeken rechtstreeks uitvoeren. Verplichte interfaces worden via posities doorgegeven aan `init(load, submit)`; callbacks voor dezelfde optionele functionaliteit worden éénmalig via posities doorgegeven aan `setXxx(a, b, c)` voor de volledige registratie en deregistratie. Voor de demonstratie wordt lokale data geleverd; in de live-omgeving moeten de verzoekcallbacks zelf worden geïnjecteerd. Zie de [richtlijnen voor componentontwikkeling](../../../skill/webc.md) voor een volledig voorbeeld.
- Componenten die externe lijsten of labels accepteren, moeten een `(lang) => ...`-loader ondersteunen of een in-place-updatehandler zoals `init(title, item_li)` aanbieden; onafhankelijke status wordt bijgewerkt via `setActive`, zodat taalwisselingen zonder verversing synchroon doorgaan en de interactiestatus van de gebruiker behouden blijft (zie [Meertaligheid en documentatienormen](./i18n.md) voor details).
- Cross-component-afhankelijkheden worden rechtstreeks geïmporteerd via relatieve paden (bijvoorbeeld `import '../Btn/_.js'` of `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../../pkg/cli/src/cmd/dl.js) en `webc add` lossen transitive afhankelijkheden automatisch op.

## 4. Stijlen en iconen schrijven (`ui/<Comp>/_.styl`)

- Volg de [Stijl- en naadloze ontwerpnormen](./styl.md), hergebruik bij voorkeur de `Lg`-variabelentokens en de `Btn`/`Badge`-klassen, en verbied `@import` over componentgrenzen heen.

## 5. Onafhankelijke demonstratie en documentatie schrijven

- De demonstratienormen staan in de [Gids voor demonstratie en debugging](./demo.md); de normen voor encyclopedische termen en README's staan in [Meertaligheid en documentatienormen](./i18n.md).

## 6. Testen en visuele acceptatie

1. Voeg unit-tests voor de nieuwe component toe in [ui.component.test.js](../../../test/ui.component.test.js); bij toevoeging of verwijdering in de `ui/`-map of bij wijzigingen van cross-component-afhankelijkheden, werk dan tegelijkertijd [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) en [cli.test.js](../../../test/cli.test.js) bij.
2. Voer `bun test` uit om het gedrag van de component, de tweestaps-build (`dl` -> `pub`), de installatie van `add`-afhankelijkheden en de build van de demonstratiewebsite te verifiëren.
3. Voer `bun dev <Comp>` en `bun dev` uit en open in de browser `http://127.0.0.1:3000` om de desktopweergave (`1280x800`) en de mobiele weergave (`390x844`) te controleren.

## 7. Herzien en meertalige vertaling

- Controleer op basis van de [JS-codestandaarden](../../../skill/js.md) en de [Stijl- en naadloze ontwerpnormen](./styl.md) of er geen gedupliceerde code of conflicterende klassenamen zijn.
- Nadat de Chinese documentatie en termen definitief zijn, voer `bun run tran` uit om de versies in de overige talen synchroon te genereren.
