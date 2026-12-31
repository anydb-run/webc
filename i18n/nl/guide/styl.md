# Stijl- en naadloze ontwerpspecificaties

Gebaseerd op de designtokens van [Lg](../../../ui/Lg/), het naadloze canvas van [Bg](../../../ui/Bg/) en het knopsysteem van [Btn](../../../ui/Btn/): houd de stijl strak en herbruikbaar en herhaal geen handgeschreven gradiënten of afmetingen.

## 1. Hergebruik van basisstijlcomponenten en variabele tokens

- Voor kleurstellingen, gradiënten en lay-outparameters die op meerdere plaatsen worden hergebruikt, gebruik je bij voorkeur de kernvariabelen die via `Lg` beknopt in `:root` zijn gedefinieerd (met fallback-standaardwaarden om onafhankelijke preview van afzonderlijke componenten mogelijk te houden); lokale visuele waarden die alleen door één component worden gebruikt, schrijf je rechtstreeks in de `_.styl` van dat component:
  - Kleurlagen: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Accent en feedback: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Oppervlakken en koppen: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Layoutritme: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Standaardiseer knopstijlen via `import '../Btn/_.js'` in JS en hergebruik de klassenamen; het is verboden om in businesscomponenten of `demo/_.styl` de afmetingen en achtergrond van knoppen te herschrijven:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: reguliere, primaire en waarschuwingsknoppen
  - `.BtnC`: ronde zwevende toolknoppen van `44x44px` (gedeld door `Back`, `I18nBtn` en `SearchBtn`)
  - `.BtnIco`: inline-icoonknoppen van `32x32px` (automatisch `flex-shrink: 0` om inkrimping en regelovergang te voorkomen)
- Gebruik voor de debugachtergrond van pagina's of afzonderlijke componenten via `import '../Bg/_.js'` in JS het naadloze zijden zachtverlichte canvas; kopieer of plak geen gradiëntachtergronden.

## 2. Scope en preventie van klassenconflicten

- Schrijf alle stijlen onder de eigen rootklasse van de component (bijv. `.Card`, `.Tab`, `.Box`).
- Klassen van subelementen binnen een component mogen nooit dezelfde naam hebben als rootklassen van andere componenten, om stijlinterferentie bij gecombineerde mounting te voorkomen:
  - De inhoudscontainer van een `Box`-popup gebruikt `.BoxCard` en mag niet dezelfde naam hebben als `.Card` van de `Card`-component
  - De tabbalk van `Tab` gebruikt `.TabNav` en mag niet dezelfde naam hebben als `.Nav` van de `Nav`-component (om overerving van `pointer-events: none` te voorkomen)
  - De demonstratie-items van `Scroll` gebruiken `.Item` en mogen niet dezelfde naam hebben als `.Card`
- Cross-component `@import` in `_.styl` of `demo/_.styl` is verboden; afhankelijkheidsstijlen worden automatisch via `import '../Other/_.js'` in JS ingeladen.

## 3. Details van het naadloze vloeibare glasontwerp

- Vermijd geneste "grote witte dozen": zet de inhoud direct op het vloeibare `Bg`-canvas en vermijd zware witte panelen en volledige witte balken bovenaan.
- Vervolgkeuzemenu's gebruiken de aangepaste glasachtige overlay `.SelMenu` van [Select](../../../ui/Select/), zodat het native zwarte `<select>`-menu van de browser niet direct opengaat en de visuele uitstraling niet wordt aangetast.
- Details voor mobiel en uitlijning:
  - Zorg dat de lijstcontainer `.CardLi` en het bovenste invoerveld `.SearchHead` in de zoek-popup perfect links en rechts zijn uitgelijnd
  - Zet de zoek-popup op mobiel bovenaan uit om het softkeyboard te vermijden; de lettergrootte van het invoerveld mag niet kleiner zijn dan `16px` om automatische vergroting op iOS te voorkomen
  - Op smalle schermen wordt het raster automatisch samengevouwen tot één kolom, zodat `scrollWidth <= innerWidth` van de pagina gegarandeerd is

## 4. Eisen voor het schrijven van Stylus, lettertypen en resources

- Het is verboden om in de `.styl`-bestanden van gewone componenten en in `demo/` een `font-family` in te stellen; het online variabele lettertype voor de hele site wordt uniform geïnjecteerd via het `css:`-veld van [site.nt](../../../site/site.nt) (standaard worden de schreefloze `t` en de monospace `c` uit het `18s`-lettertypepakket geladen), en [Bg](../../../ui/Bg/) stelt via `@layer base` uniform de globale lettertypen in, zorgt voor lettertype-erfenis bij formulierbesturingselementen en definieert de monospace-hulpclass `.Mono` (voor monospace-weergave of -invoer voeg je uniform de class `Mono` toe of gebruik je `<code>`/`<pre>`).
- Schrijf standaard CSS-eigenschappen in en voeg handmatig geen `-webkit-`-prefixen toe. Gebruik voor alle stijllengte-eenheden uitsluitend `px` (de eenheden `rem`, `em`, `pt` en `cm` zijn verboden; procenten `%` en viewport-constrainen `dvh`/`vw` zijn uitgezonderd). Gebruik voor pixelafmetingen waar mogelijk gehele getallen. `bun i` installeert automatisch een git `pre-commit`-hook die bij het committen de gewijzigde `.styl`/`.css`-bestanden controleert en waarschuwt voor niet-toegestane eenheden.
- Gebruik in Stylus alleen basisinspringing en variabelen; aangepaste functies of complexe mixins zijn verboden.
- Universele chevrons, vinkjes en ronde verwijderingsiconen worden geleverd door `Lg` en respectievelijk aangeroepen met `var(--ico-chevron)`, `var(--ico-check)` en `var(--ico-clear)`. Pas de richting, grootte en kleur aan met CSS. De chevron staat standaard naar rechts; terug- en voorwaartsknoppen moeten worden aangepast voor een van rechts naar links lopende lay-out.
- Plaats statische iconen in `ui/<Comp>/svg/` en demo-specifieke iconen in `demo/svg/`. Verwijs in stijlen naar bestanden via `url('./svg/name.svg')`. Gebruik `background-image` voor gekleurde iconen en `mask-image` in combinatie met `background-color currentColor` voor iconen die meekleuren met de tekst. JS schakelt uitsluitend klassen of dynamische geometrische parameters.

## 5. SVG-compressie en distributie

- Als je in dit repository `bun i` uitvoert, wordt de `pre-commit`-hook automatisch geïnstalleerd. Bij het committen comprimeert SVGO alleen de gestagede SVG-bestanden en behoudt element-ID's en afzonderlijke paden. Als een bestand ook niet-gestagede wijzigingen bevat, werkt de hook alleen het staging-gebied bij. SVGO wordt niet uitgevoerd tijdens ontwikkeling, build of browser-runtime.
- Verwijs rechtstreeks naar SVG-bestanden; handmatig Base64-coderen of escapen is niet nodig. De build-tool codeert ingebedde graphics als tekstuele Data-URL's en escapeert tekens zoals `#` in kleuren en `%` in afmetingen. Het `#id`-gedeelte na de bestandsnaam wordt behouden.
- `webc dl` behoudt SVG-bestanden en relatieve paden. `webc pub` bedt graphics die uitsluitend door één component worden gebruikt in de componentstijlen in. Wanneer meerdere componenten dezelfde graphic refereren, wordt een gedeeld bestand `svg/<hash>.js` gegenereerd dat door de betreffende componenten wordt geïmporteerd.
- Online-sites bedden standaard SVG's van maximaal 4 KiB in; grotere graphics worden afzonderlijk geëksporteerd. Herhaalde ingebedde graphics worden hergebruikt via CSS-variabelen. Offline-apps bundelen de graphics in `app.js`.
