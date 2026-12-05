# webc

Een frameworkloos functioneel componentsysteem en bouwtoolchain over Web en Lynx.

Elk component wordt in een eigen map opgeslagen met broncode, stijlen, meertalige termen en een preview-ingang; tijdens de bouw kan native ESM-uitvoer zonder npm-afhankelijkheden worden gegenereerd, die rechtstreeks gedownload, aangepast of via een online-URL geïmporteerd kan worden.

Gebaseerd op [oxc-parser](https://www.npmjs.com/package/oxc-parser) worden `$i18n`-aanroepen op compileertijd herschreven naar taalpakkettoegang via positie-indices, zodat bij een taalwissel de interface-teksten ter plekke vernieuwd worden zonder de pagina te herladen.

Tijdens de ontwikkeling worden termen per component lazy geladen met hot-reload-ondersteuning; onafhankelijke publicatiepakketten laden de bijbehorende taal per component; bij een volledige sitebouw worden termen per taal samengevoegd tot inhoud-gehashte bestanden, optioneel te uploaden naar objectopslag of te schrijven naar een lokale map.

## Installatie

Installeer de command line tool globaal (vereist eerst [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Gebruik

Een component aanmaken, de preview van de showcase-site starten, in twee stappen een onafhankelijk componentpakket bouwen en downloaden in het consumentenproject:

```sh
# Nieuw componentscaffold aanmaken
webc new Alert

# Preview van de volledige showcase-site starten
webc dev

# Isolerde debug van een enkel component starten (optioneel: Lynx debug-stream inschakelen)
webc dev Copy --lynx

# Stap 1: leesbare, downloadbare componenten zonder npm-afhankelijkheden bouwen naar dist/dl
webc dl

# Stap 2: van dist/dl een dubbellags pakket voor online-URL-verwijzing en npm-publicatie bouwen naar dist/pub
webc pub

# Componenten en afhankelijkheden zonder npm downloaden van een CDN of lokale map naar src/ui (package.json blijft ongewijzigd)
webc add Copy Toast -o src/ui

# Productiere bronnen van de volledige site en inhoud-gehashte taalpakketten bouwen
webc build --target all
```

De bouwuitvoer van stap 2 is ook direct in de browser of frontend-code te importeren via een online-URL:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Pakketstructuur

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): command line tool met geïntegreerde scaffolding, debuggen, vertaling, tweekoppels bouw, npm-vrije download en volledige site-bundel workflow
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): `$i18n` abstracte syntaxisboomcompiler, import-afhankelijkheidsscanner en `.nt` taalpakket compileer- en validator
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): meertalige statusbeheer, globale cross-instante bus, cross-tabblad broadcast en dual-runtime lader
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): [Rsbuild](https://rsbuild.dev/)-plugin en showcase-site middleware voor een gegradueerde Web- en [Lynx](https://lynxjs.org/)-bouwconfiguratie
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): browsernative nodeoperaties, stijlinjectie, eventbinding, klembord- en virtuele scrollbalkprimitives
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Lynx Element PAPI-gebaseerde dual-runtime gealigneerde nodeprimitives en hoofd-achtergrond dual-thread bridge
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): minimaal puur functioneel reactief waardencontainer en afgeleide abonnementsprimitives

## Componentmapstructuur

Elk component bevindt zich onder `ui/<componentnaam>/` en bevat zelf alle runtime- en documentatiemiddelen:

- `_.js`: hoofd-ingang van het component, exporteert de mountfunctie `(dom, ...args) => unmount`
- `_.styl`: [Stylus](https://stylus-lang.com/)-stijlen, geschreven binnen de scope van de componentenwortelklasse, geen cross-component `@import`
- `i18n/<taal>/_.nt`: eenvoudige vlakke sleutel-waarde termen, met ondersteuning voor [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) sjablooninterpolatie
- `i18n/<taal>/README.md`: component documentatie, de titel bovenaan dient als indexsamenvatting voor de showcase-site
- `demo/`: onafhankelijke preview-ingang, automatisch genegeerd bij het bouwen van onafhankelijke downloadpakketten

## Ingebouwde componenten

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): containerkaart met label en meerridige beschrijving
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): knop voor één-klonk kopiëren, met statusindicatie en automatische reset
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): uitklapbare taalselectie
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): cross-platform container met custom zwevende scrollbalk
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): statuswissel-tabbladpaneel
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): licht bovenmelding met automatische sluiting, wissel via wachtrij en afsluiten met Esc

## Vertalingconfiguratie

Bij uitvoering van `webc tran` of doorgeven van `--tran` aan het bouwcommando worden `.nt`-termen en documentatie vertaald via [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Voorbeeld van `i18n.nt` in de hoofdmap van het repository:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: wildcard voor mappen die gescand worden voor vertaling
- `from`: brontaalcode
- `to`: lijst van doeltaalcodes; bij weglating vertaalt het tool naar alle ingebouwde doeltalen

Voor de interfacespecificatie van de onderpakketten en de volledige parameterlijst van de command line tool, zie de [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli)-documentatie.
