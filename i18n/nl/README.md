# webc

Minimale frameworkvrije functionele webcomponentenarchitectuur en buildtoolchain.

Elk component wordt in een eigen map opgeslagen met broncode, stijlen, meertalige termen en een preview-ingangspunt; de buildfase ondersteunt het produceren van native ESM-artifacten zonder npm-afhankelijkheden, die rechtstreeks gedownload en aangepast kunnen worden of via een online-URL geïmporteerd kunnen worden.

Gebaseerd op [oxc-parser](https://www.npmjs.com/package/oxc-parser) worden `$i18n`-aanroepen op compileertijd herschreven; tijdens ontwikkeling wordt de term op sleutelnaam opgehaald, bij release op array-index, en bij het wisselen van taal worden de interface-teksten op de plaats vernieuwd zonder de pagina opnieuw te laden.

Tijdens de ontwikkelfase worden termen per component op aanvraag geladen met hot-reloadondersteuning; onafhankelijke release-pakketten en componentdemos laden het bijbehorende taalpakket per component op aanvraag; de hoofdtekst van de gehele site wordt per taal samengevoegd tot bestanden met inhouds-hash, optioneel te uploaden naar objectopslag of te schrijven naar een lokale map.

## Handleiding

- [Componentontwikkelingsflow](./dev.md): vierlagen-reusearchitectuur, scaffolding-aanmaak, logische implementatie en acceptatietraject
- [Style- en naadloze ontwerpspecificaties](./styl.md): `Lg`/`Bg`
- [Gids voor demo's schrijven en debuggen](./demo.md): preview zonder backend, meertalig op aanvraag, hot reload en browser-acceptatielijst
- [Compile-time meertaligheid en documentatiestandaard](./i18n.md): itemformaat, `$i18n`-macro, reactief bijwerken van dynamische databronnen en vertalingen

## Installatie

De command line tool globaal installeren ([Bun](https://bun.sh/) moet eerst geïnstalleerd zijn):

```sh
bun i -g @webc.site/cli
```

Bij ontwikkeling in de broncode van dit repo kun je na het installeren van dependencies via scripts snel uitvoeren:

```sh
bun i
bun dev
bun test
```

## Gebruik

Componenten maken, showcase-site preview starten, in twee stappen een onafhankelijk componentpakket bouwen en downloaden naar het consumentenproject:

```sh
# Nieuw component-scaffold aanmaken
webc new Alert

# Volledige component-showcase-site starten (browser bezoeken: http://127.0.0.1:3000)
webc dev

# Geïsoleerde debug van een enkele component starten (browser bezoeken: http://127.0.0.1:3000)
webc dev Copy

# Onafhankelijke statische showcase-site bouwen en lokaal voorvertonen (HTML + Islands + demo-taalpakket via lazy load)
webc site --preview

# Stap 1: Leesbaar, nul-npm-afhankelijk downloadbaar component naar dist/dl bouwen
webc dl

# Stap 2: Tweeklaagspakket met online-URL-verwijzing en npm-publicatie van dist/dl naar dist/pub bouwen
webc pub

# Componenten en afhankelijkheden downloaden vanuit een CDN of lokale map naar ext/webc (geen npm, package.json ongewijzigd)
webc add Copy Toast
```

U kunt de bouwproducten van de tweede stap ook rechtstreeks importeren via een online-URL in de browser of front-ende-code (pure stijlonderdelen worden uitsluitend als side-effect geïmporteerd):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Pakketstructuur

- [@webc.site/3d](../../pkg/3d/): WGSL-shadercompressor, Rspack-loader en WebGPU-validatiebenchmark, zie voor details de [3D-toolingdocumentatie](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): command line tool met geïntegreerde scaffolding, debugging, vertaling, tweestaps-bouw, nul-npm-download en statische site-verpakkingsworkflow
- [@webc.site/compile](../../pkg/compile/): `$i18n`-abstract syntax tree-compiler, import-afhankelijkheidsscanner en `.nt`-taalpakket compileer-verifier
- [@webc.site/pugc](../../pkg/pugc/): Pug-sjablooncompiler die server-side HTML-renderingsfuncties en client-side incrementele DOM-modules genereert
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-plug-in met geïntegreerde Stylus-validatie, common bootstrap-generator en `$i18n`-compileer-transformatie
- [@webc.site/site](../../pkg/site/): een statische site- en demo-subpakketengine gebaseerd op Pug en Markdown, zie voor details de [site-bouwinterface](../../pkg/site/i18n/zh/README.md)

## Componentcatalogus

- `ui/<modulenaam>/`: alle onafhankelijk referentieerbare en downloadbare first-class modules zijn geplatst in [ui/](../../ui/):
  - Puur JS-gereedschap (lower-camelCase-naming, zoals [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) e.a.): standaard bevat slechts `_.js` en `i18n/<taal>/README.md` (modules die interactieve test vereisen, zoals `dom`, kunnen ook een `demo/` bevatten), geen `_.styl`
  - Basisstijlonderdelen (`style`-klasse, PascalCase-benoeming): bevat uitsluitend `_.styl` en een side-effect-entry `_.js` zonder JS-exports (importeert eigen stijlen en afhankelijke basisstijlen), rechtstreeks aangeroepen via `import 'https://.../Load.js'`
  - Interactieve en typografische onderdelen (`ui`-klasse, PascalCase-benoeming): bevat `_.js`, `_.styl`, `i18n/<taal>/README.md` en `demo/`, exporteert een pure mounting-interface
  - `i18n/<taal>/_.nt`: egaal vlakke sleutel-waarde-items, met [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-sjablooninterpolatie
  - `demo/`: onafhankelijke preview-ingang en demo-specifieke `demo/i18n/<taal>/_.nt`-items; wordt automatisch geïsoleerd bij het bouwen van `dl`/`pub`-componenten en taulpakketten van de hoofdsite, niet opgenomen in de homepage
- `site/`: assemblage-laag van de component-showcase-site, zie [site/](../../site/), bouwt op basis van [site.nt](../../site/site.nt) en Pug-sjablonen het volledige site-skelet en interactieve eilanden

## Ingebouwde componenten

### Basisstijlen

- [Badge](../../ui/Badge/): liquid-glass badge/label
- [Bg](../../ui/Bg/): naadloze zijdezachte canvasachtergrond
- [Btn](../../ui/Btn/): uniforme liquid-glass knopstelsel
- stijlen voor documentrooster met twee of drie kolommen
- [Hero](../../ui/Hero/): responsieve opmaakstijl voor de hero-section op de homepage
- [Lg](../../ui/Lg/): basis-materiaal en ontwerptokens van liquid glass
- [Load](../../ui/Load/): pure CSS-ringladinganimatie en placeholder-container

### Interactieve componenten

- [Bar](../../ui/Bar/) laadbalk bovenaan met uitgestelde weergave
- [Back](../../ui/Back/): ronde matglas terugknop
- [Box](../../ui/Box/): modaal pop-upvenster (ondersteunt masker, sluitknop en Esc-sluiter)
- [BoxMd](../../ui/BoxMd/) toont meertalige Markdown-documenten in een pop-up
- [Auth](../../ui/Auth/) beheert sessies voor meerdere accounts en sluit op verzoek e-mail, mobiel, derde-partij-inloggen, registratie en wachtwoordreset aan
- [Captcha](../../ui/Captcha/) Click-to-verify captcha via callback, met ondersteuning voor ingebouwde weergave, popup en offline demonstratie
- [Captcha.api](../../ui/Captcha.api/) Captcha via binaire HTTP, met een bijbehorend Bun server-side voorbeeld
- [Card](../../ui/Card/): naadloze matglas kaarten en lijsten
- container voor het wisselen tussen de opdrachtregel- en de installatiebron-tabbladen
- component voor een icoonknop om met één klik te kopiëren (met ballonhint en automatische reset)
- [Http404](../../ui/Http404/) biedt een interactieve 404-pagina met teruglink
- knop voor het wisselen tussen talen en een selectiepop-up met virtueel scrollen
- invoerveld met zwevend label en vloeibaar glas (ondersteunt RTL en foutstatus)
- [InputCode](../../ui/InputCode/) stuurt verificatiecodes en beheert per account de herzendtimer
- [InputPassword](../../ui/InputPassword/) wachtwoordinvoerveld met schakelbare weergave
- navigatiemenu in zijbalk met frosted-glas-effect
- transparante, zwevende en bij scrollen vastzittende navigatiebalk
- responsieve bovenste navigatiebalk en uitschuifbaar menu voor mobiele apparaten
- [LinkMenu](../../ui/LinkMenu/) Extern linkmenu in de topbalk, ondersteunt platformpictogrammen en directe toegang via één link
- lichtgewicht component voor zwevende ballonhints in glas-effect
- lichtgewicht container voor virtuele, overlappende scrollbalken
- zoekcomponent voor het globale opdrachtpaneel (ondersteunt taalwissel zonder verversen)
- [DropMenu](../../ui/DropMenu/) opent acties via een driehoeksknop, met ondersteuning voor toetsenbordnavigatie en scrollbare containers
- [DropChoice](../../ui/DropChoice/) single-choice dropdownmenu met pijl links ter aanduiding van de huidige selectie
- [DropGrid](../../ui/DropGrid/) opent via een driehoeksknop een automatisch gerangschikte iconenmenu
- [DropBar](../../ui/DropBar/) bergt iconknoppen die niet meer op de regelbreedte passen in een menu
- vloeibaar-glas dropdown-selector (ondersteunt dynamisch verversen van opties)
- uitschuifbaar paneel met frosted-glas-effect aan de linkerkant of rechterkant
- component voor het wisselen tussen tabbladen (ondersteunt naadloze ingesnoerde hoeken, bijwerken van tabbladen en persistentie)
- [TagFilter](../../ui/TagFilter/) filtert timeline-kaarten op tags
- zijbalk met blogtijdlijn gegroepeerd per jaar en uitschuifbaar menu voor mobiel
- gestapelde, lichtgewicht meldingsbalk (ondersteunt normale en foutstatus)
- zwevend inhoudsopgavepaneel dat meescrolt met de tekst en de actieve sectie markeert

### Inhoudsindeling

- container voor het weergeven van code in lichte stijl met één-klik-kopieerfunctie
- gecentreerde titel met metalen kleurverloop
- lichtgewicht en veilige component voor het renderen van Markdown (incl. kopieerknop voor gehydrateerde codeblokken)
- blauwe cirkelvormige subtitel voor secties

### 3D-asseten

- [Logo3d](../../ui/Logo3d/): 3D-logo op de homepage, met diagonale inschuifanimatie, veer-effect bij hover en opnieuw afspelen bij klik
- [Stage3d](../../ui/Stage3d/): container voor wisseling tussen 3D-canvas en statische fallback-afbeelding
- [Text3d](../../ui/Text3d/): 3D-tekstrendering in meerdere talen
- [TextReveal](../../ui/TextReveal/): reveal-animaties per letter en per woord
- [Word3d](../../ui/Word3d/): 3D-tekstlogo gesynchroniseerd met het pictogram

### Puur JS-hulpmiddelen

- [$i18n](../../ui/$i18n/) laadt taalpakketten, schakelt talen om en abonneert op wijzigingen van termen; zie [meertalige runtime](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) hergebruikt nodes, events en onlaadfuncties
- [ease](../../ui/ease/): animatievoortgang, interpolatie en easing-functies
- bepaalt de status van toetsaanslagen en zorgt voor toegankelijke activering
- traag laden van kostbare demo's of modules pas wanneer deze het viewport kruisen
- onderschept links naar dezelfde site en voegt `_blank` toe aan externe links
- Markdown-parser zonder reguliere expressies, gebaseerd op een toestandsautomaat, met veiligheidsfilter
- compiler die TeX naar MathML omzet, op aanvraag geladen, zonder reguliere expressies
- [net](../../ui/net/): configureert de site-API-prefix, transferfunctie en HTTP-foutcallback
- luistert naar klikken buiten een element
- [router](../../ui/router/) verwerkt client-side routing, paginaladen en weergavewisseling
- minimale container voor reactieve waarden en afgeleide abonnementen
- verbergt bij naar beneden scrollen en toont bij naar boven scrollen
- houdt bij waar koppen in het document zich bevinden tijdens het scrollen
- lezen en schrijven van lokale, persistente sleutel-waardeparen
- [textFit](../../ui/textFit/): offscreen-canvasmeting en adaptieve fontgrootte-afpassing via dynamische programmatie
- [textSegment](../../ui/textSegment/): tekst segmenteren op woord- en grafeemniveau
- [wgpu](../../ui/wgpu/): lichte WebGPU-runtimeprimitieven en gedeelde shaderfragmenten

## Testen en verifiëren

Voer `bun test` uit in de rootmap van de repository om de volledige testsuite uit te voeren, die het volgende dekt:

- herschrijving van `$i18n` tijdens compilatie, detectie van afhankelijkheden, isolatie van termengrenzen in `demo/` en verificatie van `.nt`-bestanden
- runtime voor headless componenten, Markdown- en MathML-parser zonder reguliere expressies en real-time taalwissel
- tweestaps distributiebuild (`dl` -> `pub` -> `add`), CLI-workflow en build van een onafhankelijke statische demonstratiewebsite

## Vertaalconfiguratie

Bij het uitvoeren van `webc tran` of het meegeven van `--tran` aan het build-commando, worden `.nt`-termen en documenten vertaald via [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Voorbeeld van [i18n.nt](../../i18n.nt) in de rootmap van de repository:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: wildcard voor mappen die gescand worden voor vertaling
- `from`: code van de brontaal
- `to`: lijst met codes van doeltalen; bij weglating wordt er naar alle ingebouwde doeltalen van de tool vertaald

Zie de [CLI-documentatie](../../pkg/cli/i18n/zh/README.md) voor de interfacebeschrijvingen van elk subpakket en de volledige lijst met commandoregelparameters.
