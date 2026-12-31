# Interface voor sitebouw

Markdown-documenten en componentdemos bouwen tot een meertalige statische site of offline-app. De online site biedt vooraf geredende pagina's, interactieve componenten die bij gebruik worden geladen, een voor modellen leesbare documentatieindex en gecomprimeerde sitemaps.

Importeer `init` uit `@webc.site/site` en geef de projectrootmap door. Elke aanroep van `init(cwd)` creëert een onafhankelijke taak. Roep naar behoefte `setXxx` aan en voer daarna `await job.build()` uit. Standaard wordt `site/site.nt` gelezen en is de bouwmethode `page`. Alle instellingsmethoden geven de huidige taak terug, zodat ze geketend kunnen worden.

## Gebruik

Een demonstratie van [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Bouwt statische paginas, voert geen vertaling of geschiedenisopslag uit
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Taakmethoden

### Invoer en bouwmodes

- `init(cwd = process.cwd())` maakt een onafhankelijke bouwtak aan.
- `setConf(path)` stelt het siteconfiguratiebestand in; bij weglaten wordt `site/site.nt` gelezen.
- `setSiteDir(dir)` stelt de sitemap in; standaard is dit `site`.
- `setUiDir(dir)` geeft de componentmap aan, standaard `ui`.
- `setFromLang(lang)` stelt de brontaal in; bij weglaten wordt `from` of `zh` uit de configuratie gebruikt.
- `setMode(mode)` kiest `page`, `app` of `s3`; standaard is `page`.
- `setOut(dir)` stelt de outputrootdirectory in voor `page` en `app`. Tijdens het bouwen wordt er naar een tijdelijke directory op hetzelfde niveau geschreven; pas nadat pagina's, resources en componentpakketten allemaal zijn afgerond, wordt `<out>/<mode>` vervangen. De onafhankelijke resource-directory wordt tegelijkertijd geschakeld; bij een mislukte schakeling wordt teruggerold. In S3-modus worden outputdirectories noch gecreëerd noch opgeruimd.
- `setCacheDir(dir)` stelt de cacherootmap in; standaard is dit `.cache/webc-site`.
- `setImportmap(enable = true)` bepaalt of de importmapping uit de configuratie wordt gebruikt; standaard ingeschakeld.
- `setExtensionless(enable)` bepaalt of de extensie van statische resources wordt weggelaten; bij weglaten wordt de waarde uit de configuratie gebruikt. Bij `s3` is dit standaard ingeschakeld.
- `setTran(enable)` bepaalt of de vertaalcallback vóór de build wordt aangeroepen. In S3-modus wordt vertaling standaard overgeslagen; in andere modussen wordt `tran` uit de configuratie gelezen.
- `setWriteHistory(enable = true)` bepaalt of paginageschiedenis wordt geschreven. In S3-modus is de geschiedenis altijd alleen-lezen.

### Statische resources

- `setCdnOut(dir)` stelt de map voor de uitvoer van resources in bij lokale builds.
- `setCdnPrefix(prefix)` stelt het prefix van resource-adressen in; een afsluitende schuine streep wordt bijgevoegd indien ontbrekend.
- `setSuffix(suffix)` stelt een uniforme extensie in; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` en `setBinSuffix` overschrijven afzonderlijk de extensie voor het betreffende resourcetype.
- `setEmit(emit)` past het schrijven van statische resources aan. De callback ontvangt `(buf, kind, ext, hash)` en retourneert een resource-sleutel. Markdown-sleutels moeten de `.md`-achtervoeging behouden.
- `setS3Hooks(false)` laat een externe publicator de twee objectgroepen overnemen en slaat de publicatiecallback in de configuratie over.
- `setConcurrency(n = 16)` beperkt het concurrentieniveau van de schrijfcallbacks voor aangepaste resources. De ingebouwde schrijvingen naar geheugen en schijf worden direct uitgevoerd.

### Preview en callbacks

- `setPreview(enable)` start na de bouw een lokale previewservice.
- `setHost(host)` en `setPort(port)` stellen het luisteradres en de poort van de preview in; bij weglaten worden `preview.host` en `preview.port` uit de configuratie gebruikt.
- `setTranslate(translate)` registreert een vertaalfunctie. Wanneer vertaling is ingeschakeld, wordt `translate(conf)` vóór de bouw aangeroepen.
- `setPublish(publish)` registreert de publicatiefunctie voor componenten. Alleen wanneer in `page` componentweergaven zijn ingeschakeld en er formele componenten aanwezig zijn, wordt `publish(conf, comp_li, version, dict_map)` aangeroepen. Schrijf de `conf.out_dir` van deze taak. `dict_map` levert per componentdirectory de geparseerde woordenboeken.

## Externe publicatie

Importeer `release` vanuit `@webc.site/site`. Gebruik `const [url, compile] = release(cwd)` om het siteadres te lezen, en roep na het matchen van het domein van de resources `await compile(cdn_prefix, progress)` aan. De optionele `progress` accepteert de naam en het aantal van de fasen.

Beide stappen delen dezelfde enkele lezing van `site.nt`. De builder geeft `[assets, pages, lang_li]` terug; de aanroeper is verantwoordelijk voor het uploaden en slaat de publicatie-callback van de site over.

## Bouwresultaat

Routing, demo's en woordenboeken delen dezelfde publicatiecontext. De demosite scant vanuit de officiële componenten en de instappunt van de site, terwijl de business-site componenten alleen via de referenties van de site verzamelt. Directe of indirecte referenties naar concepten genereren een afhankelijkheidsketen. Server-side rendering en componentdistributie hergebruiken dezelfde woordenboeken. Een productiebuild geeft de instapbroncode rechtstreeks aan de packer en leest scripts en stijlen vanuit de afhankelijkheidsgraaf van de instap. Alleen de ontwikkelingsdienst en `webc gen` schrijven naar `site/.gen`.

`page` en `s3` delen hetzelfde generatieproces voor iconen, statische bestanden en service-threadscripts. Statische bestanden worden samen met de stijlen uit de configuratie gecontroleerd; symbolische links naar conceptresources stoppen de build. Een disk-build kopieert gewone statische bestanden rechtstreeks, en gegenereerde iconen worden alleen naar de outputdirectory geschreven. Het componentpakket van `page` consumeert rechtstreeks de downloadlijst en bestanden in het geheugen. Een gewone business-site genereert geen componentdirectory of demo-instappunt. `app` serialiseert de paginagegevens per taal en schrijft na het afronden van de bundeling de gegevens als parameters in het offline script, zodat de packer niet de paginagegevens van de hele site hoeft te analyseren.

`await job.build()` geeft een samenvatting van de huidige bouw terug:

- `mode`: de huidige bouwmodus.
- `page` en `app` geven `out_dir` en `cdn_out_dir` terug.
- De S3-modus geeft `s3: [assets, pages]` terug. Deze komen respectievelijk overeen met een apart resourcedomein en de hoofdsite, en worden per objectkey opgeslagen als `[Buffer, MIME-type, volledige hash?]`. De ingebouwde resource-writer levert de volledige hash voor hergebruik door de publicator; de hash van pagina's en aangepaste schrijfresultaten wordt door de publicator berekend. De sleutel voor de startpagina is `index.html`; voor taalspecifieke startpagina's en documentatie hebben de sleutels de vorm `zh`, `zh/doc/dev`, met het type `text/html; charset=utf-8`.
- `comp_li`: een lijst met de namen van componenten die aan de bouw hebben deelgenomen.
- `lang_li`: lijst met de talen van deze site, gerangschikt volgens de volgorde in het talenmenu.
- `route_li`: een lijst met pagina-outputpaden, zonder taalprefix.
- `lang_hash_li`: een lijst met `[i18n_hash, data_hash]` resource-hashes per taal.
- `cdn_prefix` is de gemeenschappelijke resource-adresprefix voor scripts, gegevens, woordenboeken en lettertypen.
- `font_math_key`: het adres van het wiskundetype dat wordt gebruikt op pagina's met formules; als er geen formules zijn, is dit een lege string.
- `emit_cnt` en `dedup_cnt`: het aantal resources na opslag en deduplicatie.
- `page_count`: het aantal canonieke pagina's, exclusief taalkopieën en doorverwijspagina's.
- `any_math`: geeft aan of er pagina's zijn die een wiskundetype moeten laden.
- `favicon_generated`: geeft aan of de site-icoon bij deze bouw opnieuw is gegenereerd.
- Wanneer preview is ingeschakeld, worden daarenboven `url` en `server` teruggegeven. Gebruik `server.stop()` om de service te beëindigen.

## Siteconfiguratie

De standaardconfiguratie komt uit `site/site.nt`. Basisvelden:

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` is het rootadres van de site; `name` en `author` worden gebruikt voor metagegevens van pagina's.
- `from` geeft de brontaal aan. De builder ontdekt pagina's uit de map van die taal, leest de publicatiestatus en registreert de wijzigingstijd van de brontekst.
- `lang.default` bepaalt de taal die wordt gebruikt wanneer de taal van de bezoeker geen overeenkomst oplevert, met `en` als standaardwaarde; deze moet opgenomen zijn in de taallijst van de site. Bij het openen van pagina's zonder taalfix geldt de volgorde: eerst de opgeslagen voorkeur, dan de browsertaal, en tot slot `lang.default`.
- `lang.order` geeft de volgorde aan van gepinde talen, conform de lijstindeling. In het voorbeeld hierboven worden Engels en Vereenvoudigd Chinees bovenaan geplaatst. Eenzelfde taal mag slechts een keer worden opgegeven; uitgeschakelde talen worden overgeslagen.
- De overige talen worden volgens de ingebouwde volgorde gerangschikt; aangepaste talen worden achteraan op code gesorteerd. Als `lang.order` wordt weggelaten, volgen alle talen de ingebouwde volgorde. De builder genereert direct een gesorteerde `LANG_LI`; de sortering heeft geen effect op `lang.default`.
- `out` geeft de hoofdmap voor de uitvoer aan.
- `li` Configureert de externe links in de bovenste balk in de volgorde waarin ze zijn geschreven. De sleutelnamen beginnen met een kleine letter en kunnen kleine letters, cijfers, koppeltekens en underscores bevatten. Ze komen overeen met de icoonklassen van [LinkMenu](https://webc.site/zh/ui/LinkMenu). De waarde is een volledig HTTP- of HTTPS-adres. Als het veld leeg is, wordt de link verborgen. Als er slechts één item is, wordt de link direct geopend.
- Sjablons, woordenboeken, ingangen en historiek bevinden zich respectievelijk in `pug/`, `i18n/`, `entry/` en `history.csv` onder de sitemap.
- `doc_comp` stelt de componenten in die voor Markdown-documenten worden gebruikt; standaard zijn dit `Code`, `H1`, `Md` en `O`.
- `css` is een lijst met globale stijlbladen; in de `app`-modus wordt dit genegeerd.
- `math.font` is de lettertype-stijlmodule die wordt geladen op pagina's met formules; `md` regelt de basisadressen voor documentlinks, de inhoudsopgave en afbeeldingen, alsook het openen van externe links in een nieuw venster.
- `favicon` regelt het bronbestand, de achtergrondkleur, de witruimte, de naam en de themakleur van het site-icoon; in de `app`-modus wordt geen icoon gegenereerd.
- `preview.host` en `preview.port` zijn de standaardwaarden voor de previewservice.
- Standaard wordt de ingebouwde `pug/404.pug` en `view/http404.js` gebruikt om de 404-pagina te renderen. Dit kan lokaal worden overschreven via `site/pug/404.pug` of `site/view/http404.js`, of uitgeschakeld door `not_found: false` in `site.nt` in te stellen.

### Doelconfiguratie en publicatie

De secties `page`, `app` en `s3` overriden de configuratie van hun respectievelijke modus. In de site-map exporteert `publish.js` standaard een `{ page, app, s3 }`-object dat wordt samengevoegd met de bijbehorende doelconfiguratie.

- `prefix` stelt het voorvoegsel in voor de adressen van statische resources; voor `page` is de standaard `/a/`, voor `s3` moet een adres met een andere oorsprong dan de site worden ingesteld.
- `cdn_out` stelt de lokale resource-map in, uitsluitend gebruikt bij lokale uitvoer. `suffix` stelt de resource-achtervoeging in. Markdown behoudt altijd `.md`.
- `extensionless` bepaalt of de extensie van resources wordt weggelaten.
- `importmap` stelt de mapping voor externe afhankelijkheden in. Zowel naam als adres moeten eindigen op `/`, of beide mogen niet eindigen op `/`. In de `app`-modus moeten alle afhankelijkheden vooraf worden gebundeld; importmappings mogen niet worden behouden.
- Configureer `s3.publish(assets, pages)` in `publish.js`. De builder verzamelt een volledig manifest in het geheugen en wacht tot de publicatiecallback is afgerond. Beide objectgroepen gebruiken paden als sleutel en `[Buffer, MIME-type]` als waarde. Zonder callback wordt alleen gebouwd.
- S3 genereert en comprimeert HTML per taal. Meertalige koppelingen worden opgenomen in de sitemap.
- De grafiek op het eerste scherm wordt onderhouden in [wait.svg](../../src/svg/wait.svg). Tijdens de build wordt slechts één SVG geïnlined, en `.W:before` en `.W:after` delen dezelfde `data:`-URI, zodat er geen extra afbeeldingsaanvragen nodig zijn. De twee ringen roteren met verschillende snelheden, wat aan de binnenzijde een vloeibaar effect geeft. Een wijziging in de grafiek beïnvloedt alle HTML die deze gebruikt.
- Het vaste ingangspunt `/B.js` registreert eerst importmaps en laadt daarna gelijktijdig stijlen en modulescripts. Nadat alle aanvragen zijn voltooid, wordt de `W`-klasse van `body` verwijderd. Als het systeem ingesteld is op verminderde bewegingen, staat de grafiek stil; als scripts zijn uitgeschakeld, wordt de statische body-inhoud rechtstreeks weergegeven.
- Stel bij publicatie de `Content-Type` in op basis van het objecttype. Upload eerst de hash-resource. Bij de eerste integratie schrijf je eerst `B.js`, daarna de gewone pagina's en de homepage. Bij latere publicaties schakel je na de homepage over naar `B.js`. Stel voor `/B.js` `Cache-Control: no-store` in en zorg ervoor dat de CDN en de service worker de cache overslaan.
- `webc site s3 --preview` serveert pagina's en statische resources direct uit het geheugen en slaat de publicatiecallback over. Behalve het rootpad worden adressen met een slash aan het einde met een 301 doorgestuurd naar het adres zonder slash, waarbij queryparameters behouden blijven.

### Navigatie en routing

Bij interne doorgaven wordt op basis van de route bepaald welke zijbalk vereist is; de hoofdtekst en de zijbalk worden parallel opgehaald. Voor hetzelfde adres delen de zijbalk en de zoekfunctie lopende verzoeken; het verzoek wordt pas afgebroken nadat de laatste lezer is vertrokken. Offline-applicaties lezen de ingebedde gegevens rechtstreeks.

`nav` en `route` gebruiken beide het outputpad `out` als sleutel; de items in `nav` verschijnen in de bovenbalk in de volgorde waarin ze zijn opgeschreven, en de highlightmatching gebruikt het statische voorvoegsel van `out` (bijv. `doc/{path}` matcht `doc` en `doc/*`). `nav`-items met placeholders moeten expliciet `href` opgeven (bijv. `href: doc`).

De ondersteunde velden per item zijn als volgt:

- `i18n`: alleen in `nav` gebruikt, het corresponderende vertaalsleutel; standaard de waarde van `out`.
- `href`: alleen in `nav` gebruikt, het doeloutputpad van de navigatielink; standaard de waarde van `out`.
- `src`: sjabloon voor het bronbestand, ondersteunt `{lang}`, `{name}` en `{path}`. Wanneer weggelaten, wordt het beschouwd als een virtuele pagina met uitsluitend een output.
- `view`: naam van de te renderen view, standaard `doc`.
- `ignore`: lijst met bestandsnamen of relatieve paden die worden genegeerd.
- `rss`: als op `true` gezet, wordt de standaard-RSS toegevoegd. Er kan ook een kanaalnaam worden opgegeven.
- `back`: doelpunt voor terugkeren, bevat `out`, vertaalsleutel `i18n` en `mode` (`all` of `mob`).
- `href_base`, `dir_base`, `img_base`: overschrijven respectievelijk het basisadres voor documentlinks, de directory en afbeeldingen.
- `ext_blank`: overschrijft of externe links in een nieuw venster worden geopend.

Documentroutes gebruiken consequent `doc/{path}` en `href: doc`:

- `README.md` wordt samengevoegd in de maproute (een `README.md` in de hoofdmap wordt uitgegeven als `doc`, en `<dir>/README.md` in een submap wordt uitgegeven als `doc/<dir>`).
- Zolang de site een `doc/*`-route met `{lang}` gedefinieerd heeft, moet er in `<doc_root>/index.nt` een niet-lege zijbalkvolgorde worden gedeclareerd (ondersteunt zowel een vlakke lijst als een geneste mapping; items mogen de `.md`-extensie weelaten). Bij afwezigheid of leeg zijn wordt de build onmiddellijk afgebroken.
- Wanneer `README` in `index.nt` weggelaten wordt, staat de documentatie-erpagina `doc` steeds bovenaan; pagina's die niet zijn opgenomen, worden in alfabetische volgorde van pad aan het einde toegevoegd.
- Een `name.md` in een submap die na het verwijderen van de frontmatter slechts één h1-kop (`# Titel`) bevat, fungeert als groeplabel voor die map en genereert geen aparte pagina; wanneer de vertaling ontbreekt, wordt teruggevallen op de kop in de brontaal. Een `name.md` met lopende tekst wordt nog steeds als gewone pagina behandeld.

Pagina's worden stabiel gesorteerd op uitvoerpad; voor dezelfde uitvoer blijft alleen de eerstegevonden herkomstbron behouden.

- Tijdens de publicatie zorgt `publish: false` in de kop van de bron voor het uitsluiten van de betreffende route, componenten, woordenboeken en meertalige indexen. Wanneer een gepubliceerde component of de demonstratie ervan direct of indirect een conceptreferentie bevat, toont de build de afhankelijkheidsketen en stopt.
- Als de vertaling van een gepubliceerde pagina ontbreekt, leeg is of afzonderlijk als concept is gemarkeerd, bundelt de build de fouten en behoudt de oorspronkelijke publicatiedirectory. Ontbrekende woorden in het woordenboek verhinderen de publicatie eveneens.
- Ontwikkelmodus (`webc dev`): pagina's en componenten met `publish: false` tonen nog steeds de samenvatting, de lopende tekst en de demonstratie, en krijgen het label «Ongepubliceerd» op de kaart en in de titel, maar worden niet opgenomen in `llms.txt`, `sitemap.xml` of RSS. Ontbrekende vertalingen belemmeren het bladeren in bestaande talen niet; bij een verzoek naar een niet-vertaald document- of blogtalenpad wordt een 404 teruggegeven.

## Meertalige index

Stel in `site.nt` `url` in op het volledige adres van de productie-site, bijvoorbeeld `https://webc.site`. Zowel `page` als `s3` publiceren de taalindex en de sitemap op de hoofdsite. De ontwikkelserver gebruikt het pad van `page`. De offline-app publiceert alleen `index.html` en `app.js`.

- `/llms.txt` somt de index ingangen per taal op, waarbij de standaard taaltoegang bovenaan staat.
- `/zh/llms.txt` groept de vermeldingen per documentatie, blog en component en toont titels, beschrijvingen en Markdown-adressen. Voor andere talen wordt `zh` vervangen door de desbetreffende taalcodering.
- `/sitemap.xml` is de hoofdindex die aan zoekmachines wordt verstrekt. Elke taal begint met een bestand zoals `/zh/sitemap.xml.gz`; zodra er meer dan 50.000 URL's zijn of het bestand na decompressie 50 MiB overschrijdt, worden verdere fragmenten zoals `sitemap-2.xml.gz` gegenereerd. Bij de implementatie worden de gzip-bestanden ongewijzigd aangeboden om dubbele compressie te voorkomen.
- Elke vermelding in de sitemap bevat uitsluitend canonieke webpaginadressen, vermeldt de beschikbare vertalingen en een `x-default` die wijst naar `lang.default`. Wanneer de brontekst wijzigingsgeschiedenis bevat, wordt `lastmod` opgenomen. Vertalingen zonder een eigen wijzigingslog laten dit veld weg.

### Markdown-tekst

Alleen pagina's met een bronbestand exporteren de tekst. De build verwijdert de kop-metadata; repository-bestanden en afbeeldingen hergebruiken de basis-URL van `md`.

- `page` levert bestanden zoals `/zh/index.md` en `/zh/doc/dev.md` rechtstreeks. De tekstsecties kunnen via deze paden onderling linken.
- In S3-modus wordt de inhoud opgenomen in de resourceverzameling met als sleutel `<hash>.md` en type `text/markdown; charset=utf-8`. De builder bepaalt eerst het adres van de inhoud en genereert daarna pagina's en indices die naar dat adres verwijzen.
- In de `s3`-modus verwijzen onderlinge documentlinks in de tekst naar de paginas van de desbetreffende taal, zodat de bestandsnamen van twee documenten niet van elkaar afhankelijk zijn. De paginas bieden het Markdown-adres van de huidige versie.

Het eerste scherm en de daaropvolgende navigaties delen de modulelaadtaken per viewnummer. Bij het wisselen van artikelen wordt de reeds geladen viewcode hergebruikt; de paginainhoud en de mountstatus worden nog steeds beheerd door de huidige pagina. Na een laadmislukking wordt de module bij de volgende navigatie opnieuw opgevraagd.

Webpagina's verwijzen via `rel="describedby"` naar de taalindex en via `rel="alternate" type="text/markdown"` naar de hoofdtekst. Bij het wisselen van pagina of taal worden het canonieke adres, de onderlinge taalverwijzingen, de deelingsamenvatting en de gestructureerde gegevens synchroon bijgewerkt. 404-pagina's worden gemarkeerd als `noindex`.

Voor de opmaak zie [het llms.txt-voorstel](https://llmstxt.org/), [het Sitemap-protocol](https://www.sitemaps.org/protocol.html) en [de Google-richtlijnen voor meertalige webpagina's](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Openbare bestanden

`public/` in de projecthoofdmap komt overeen met het wortelpad van de website. Tijdens ontwikkeling worden de bestanden door Rsbuild geleverd; `page` kopieert ze naar de uitvoermap, en S3-modus laadt ze in de objectcollectie van de hoofdsite. Offline-applicaties bevatten deze bestanden niet.

- De site-icoon leest `logo.svg` uit de site-map. Lokale builds kopiëren het bronbestand als `public/favicon.svg`. S3-modus genereert een object met dezelfde naam in het geheugen. Beide modussen genereren `favicon.ico`, PNG's en een applicatiemanifest. Browsers lezen de tab-icoon uit `/favicon.ico`.
- De developmentserver leest bij het scannen van routes uitsluitend de brontekst; pas bij het openen van een pagina, map of index wordt de vertaling in de desbetreffende taal opgehaald. Zowel vertalingen als resultaten van ontbrekende vertalingen worden tot de volgende scan in cache gehouden. Vóór publicatie worden de vertalingen van alle pagina's nogmaals gecontroleerd.
- De ontwikkelserver bundelt opvolgende opslagsessies binnen een korte tijd in de mappen voor site, componenten en extensies tot één scan. Scans worden in volgorde uitgevoerd en na succes wordt de route geschakeld. Bij een foutieve configuratie blijft de bestaande pagina behouden; na correctie kunt u opnieuw opslaan om te herproberen.
- De development server luistert naar het icoonbronbestand. Na opslaan worden de iconen automatisch opnieuw gegenereerd en wordt de pagina te vernieuwen gemeld. Als de SVG tijdelijk niet kan worden geparseerd, blijft de vorige versie van het icoon behouden; na correctie wordt het verder bijgewerkt.
- Het applicatiemanifest biedt respectievelijk voor 192 en 512 pixels een transparant icoon en een maskerbaar icoon. Het maskerbare icoon en het Apple-touchicoon gebruiken `favicon.bg` als achtergrondkleur. `favicon.pad` geeft de eenzijdige marge op een canvas van 64 eenheden aan, standaard 12. Voor het maskerbare icoon moet minimaal 14 worden gereserveerd, zodat alle vier hoeken van het vierkante motief binnen de [cirkelvormige veilige zone](https://www.w3.org/TR/appmanifest/#icon-masks) vallen.
- Commit de icoonbronbestanden, de siteconfiguratie en de handmatig onderhouden openbare bestanden. De automatisch gegenereerde iconen en het applicatiemanifest onder `public/` hoeven niet te worden gecommit; zie de bestandsnamen in `.gitignore` in de projectroot.
- Bij de eerste start wordt een ontbrekend `robots.txt` aangemaakt; daarna worden handmatige wijzigingen behouden. Bij wijziging van de domeinnaam moet het sitemapadres hierin gelijktijdig worden bijgewerkt.
- Domeinverificatiebestanden kunnen in `public/` worden geplaatst. De sitemap en de RSS worden gegenereerd op basis van de routing en hoeven niet handmatig onderhouden te worden.

## Hulpexports

Bij importeren via pad worden ook de volgende bouwhulpinterfaces blootgelegd:

- `confLoad(options)` in `@webc.site/site/conf.js`: de parameters omvatten `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` en `importmap`, en de functie retourneert de genormaliseerde siteconfiguratie.
- `@webc.site/site/dev.js` exporteert standaard een functie om de ontwikkelserver te starten, met de parameters `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` en `host`.
- De functie `routeScan(conf)` in `@webc.site/site/route.js` geeft `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }` terug. Pagina's met een bronbestand halen de hoofdtekst op via `page.source.text(lang)`. Waar oorspronkelijk `text.get(lang)` werd aangeroepen, wordt nu deze functie gebruikt; bij het vaststellen of er een vertaling bestaat, wordt vergeleken met `undefined`.
- [De command line tool](https://www.npmjs.com/package/@webc.site/cli) heeft callbacks voor vertaling en componentpublicatie geconfigureerd.
