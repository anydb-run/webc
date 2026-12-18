# Interface voor sitebouw

Bouwt siteconfiguraties, Markdown-documentatie, componentdemonstraties en openbare resources om tot een implementeerbare statische site, en genereert tevens op verzoek te laden interactieve eilanden, taalpakketten, sitemaps en iconen. Ondersteunt de drie modi `page`, `app` en `s3`.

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
- `setUiDir(dir)` stelt de componentmap in; bij weglaten wordt `ui_dir` of `ui` uit de configuratie gebruikt.
- `setFromLang(lang)` stelt de brontaal in; bij weglaten wordt `from` of `zh` uit de configuratie gebruikt.
- `setMode(mode)` kiest `page`, `app` of `s3`; standaard is `page`.
- `setOut(dir)` stelt de outputrootmap in; bij weglaten wordt `out` uit de configuratie gebruikt. De daadwerkelijke output bevindt zich in `<out>/<mode>`, en bij `s3` additioneel in `www` daaronder. De bouw ruimt de outputmap van de huidige modus op.
- `setCacheDir(dir)` stelt de cacherootmap in; standaard is dit `.cache/webc-site`.
- `setExt(ext)` stelt de paginaroute-extensie in; standaard is dit een lege string. In de `app`-modus wordt nooit een extensie toegevoegd.
- `setImportmap(enable = true)` bepaalt of de importmapping uit de configuratie wordt gebruikt; standaard ingeschakeld.
- `setExtensionless(enable)` bepaalt of de extensie van statische resources wordt weggelaten; bij weglaten wordt de waarde uit de configuratie gebruikt. Bij `s3` is dit standaard ingeschakeld.
- `setTran(enable)` bepaalt of de vertaalcallback vóór de bouw wordt aangeroepen; bij weglaten wordt `tran` uit de configuratie gebruikt.
- `setWriteHistory(enable = true)` bepaalt of de paginageschiedenis wordt opgeslagen. Bij uitschakelen wordt alleen bestaande geschiedenis gelezen.

### Statische resources

- `setCdnOut(dir)` stelt de resource-outputmap in.
- `setCdnPrefix(prefix)` stelt het prefix van resource-adressen in; een afsluitende schuine streep wordt bijgevoegd indien ontbrekend.
- `setSuffix(suffix)` stelt een uniforme extensie in; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` en `setBinSuffix` overschrijven afzonderlijk de extensie voor het betreffende resourcetype.
- `setEmit(emit)` past de resource-opslag aan. `emit(buf, kind, ext, hash)` ontvangt de resource-inhoud, het typenummer, de extensie en de inhouds-hash, en geeft de resource-sleutel terug. Bij weglaten worden resources naar de resourcemap geschreven; in de `s3`-modus wordt daarenboven `upload(key, buf, mime)` aangeroepen.
- `setConcurrency(n = 16)` stelt het aantal gelijktijdige resource-schrijfoperaties in.

### Preview en callbacks

- `setPreview(enable)` start na de bouw een lokale previewservice.
- `setHost(host)` en `setPort(port)` stellen het luisteradres en de poort van de preview in; bij weglaten worden `preview.host` en `preview.port` uit de configuratie gebruikt.
- `setTranslate(translate)` registreert een vertaalfunctie. Wanneer vertaling is ingeschakeld, wordt `translate(conf)` vóór de bouw aangeroepen.
- `setPublish(publish)` registreert een publicatiefunctie voor componenten. In de `page`-modus wordt `publish(conf, cacheDir, version)` aangeroepen.

## Bouwresultaat

`await job.build()` geeft een samenvatting van de huidige bouw terug:

- `mode`: de huidige bouwmodus.
- `out_dir` en `cdn_out_dir`: de absolute paden naar de sitemap en de statische resourcemap.
- `comp_li`: een lijst met de namen van componenten die aan de bouw hebben deelgenomen.
- `lang_li`: een lijst met de gebouwde talen.
- `route_li`: een lijst met pagina-outputpaden, zonder taalprefix.
- `lang_hash_li`: een lijst met `[i18n_hash, data_hash]` resource-hashes per taal.
- `pfx_li`: de prefixes van de vier resourcetypes `[asset, data, i18n, font]`.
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
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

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
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` is het rootadres van de site; `name` en `author` worden gebruikt voor metagegevens van pagina's.
- `from`, `out`, `ui_dir` en `ext` leveren bouwstandaardwaarden, die door taakmethoden kunnen worden overschreven.
- `pug`, `view`, `i18n`, `entry`, `history` en `public` zijn locaties relatief ten opzichte van de sitemap of de projectroot.
- `doc_comp` stelt de componenten in die voor Markdown-documenten worden gebruikt; standaard zijn dit `Code`, `H1`, `Md` en `O`.
- `css` is een lijst met globale stijlbladen; in de `app`-modus wordt dit genegeerd.
- `math.font` is de lettertype-stijlmodule die wordt geladen op pagina's met formules; `md` regelt de basisadressen voor documentlinks, de inhoudsopgave en afbeeldingen, alsook het openen van externe links in een nieuw venster.
- `favicon` regelt het bronbestand, de achtergrondkleur, de witruimte, de naam en de themakleur van het site-icoon; in de `app`-modus wordt geen icoon gegenereerd.
- `preview.host` en `preview.port` zijn de standaardwaarden voor de previewservice.
- `not_found.view` specificeert de weergave van de 404-pagina; indien weggelaten wordt gecontroleerd of `pug/404.pug` bestaat.

### Doelconfiguratie en publicatie

De secties `page`, `app` en `s3` overschrijven respectievelijk de configuratie van de bijbehorende modus. De JS-module waarnaar `publish` verwijst, exporteert standaard een `{ page, app, s3 }`-object dat wordt samengevoegd met de desbetreffende doelconfiguratie.

- `prefix` stelt het voorvoegsel in voor de adressen van statische resources; voor `page` is de standaard `/a/`, voor `s3` moet een adres met een andere oorsprong dan de site worden ingesteld.
- `cdn_out` stelt de uitvoermap voor statische resources in, `suffix` stelt de extensie van resources in en `ext` stelt de extensie voor de paginaroutering in.
- `extensionless` bepaalt of de extensie van resources wordt weggelaten.
- `importmap` stelt de mapping voor externe afhankelijkheden in. Zowel naam als adres moeten eindigen op `/`, of beide mogen niet eindigen op `/`. In de `app`-modus moeten alle afhankelijkheden vooraf worden gebundeld; importmappings mogen niet worden behouden.
- `s3.upload` ontvangt

### Navigatie en routing

`nav` definieert navigatie-items. Elk item bevat `key`, `href` en een optionele `match`. `key` is de vertaalsleutel, `href` is het outputpad van de doelpagina en `match` bepaalt of het huidige item wordt gemarkeerd.

`route` definieert de bron en output van pagina's. De velden per item zijn als volgt:

- `src`: sjabloon voor het bronbestand, ondersteunt `{lang}`, `{name}` en `{path}`. Als dit weggelaten wordt, wordt aangenomen dat er alleen een outputpagina is.
- `out`: sjabloon voor het outputpad, waarvoor dezelfde placeholders als bij `src` kunnen worden gebruikt.
- `view`: naam van de te renderen view, standaard `doc`.
- `ignore`: lijst met bestandsnamen of relatieve paden die worden genegeerd.
- `rss`: als op `true` gezet, wordt de standaard-RSS toegevoegd. Er kan ook een kanaalnaam worden opgegeven.
- `back`: het doel voor terugkeren, inclusief `out`, de vertaalsleutel `label` en `mode` (`all` of `mob`).
- `href_base`, `dir_base`, `img_base`: overschrijven respectievelijk het basisadres voor documentlinks, de directory en afbeeldingen.
- `ext_blank`: overschrijft of externe links in een nieuw venster worden geopend.

Markdown-pagina's met `publish: false` in de frontmatter worden overgeslagen. Pagina's worden stabiel gesorteerd op outputpad; bij eenzelfde output wordt alleen de eerste overeenkomende bron behouden.

## Openbare bestanden

De map `public/` in de projectroot komt overeen met de root van de website. Tijdens de ontwikkeling worden bestanden rechtstreeks door Rsbuild aangeboden. Bij het bouwen voor `page` en `s3` worden ze naar de site-root gekopieerd. De offline `app` bevat deze bestanden niet.

- Het site-icoon wordt standaard gelezen vanuit `site/logo.svg`. Met `favicon.src` kan een pad ten opzichte van het siteconfiguratiebestand worden opgegeven. Tijdens de bouw wordt het bronbestand ongewijzigd gekopieerd naar `public/favicon.svg` en worden `favicon.ico`, PNG-bestanden en een applicatiemanifest gegenereerd. De browser leest het tabbladicoon van `/favicon.ico`.
- De development server luistert naar het icoonbronbestand. Na opslaan worden de iconen automatisch opnieuw gegenereerd en wordt de pagina te vernieuwen gemeld. Als de SVG tijdelijk niet kan worden geparseerd, blijft de vorige versie van het icoon behouden; na correctie wordt het verder bijgewerkt.
- Het applicatiemanifest biedt respectievelijk voor 192 en 512 pixels een transparant icoon en een maskerbaar icoon. Het maskerbare icoon en het Apple-touchicoon gebruiken `favicon.bg` als achtergrondkleur. `favicon.pad` geeft de eenzijdige marge op een canvas van 64 eenheden aan, standaard 12. Voor het maskerbare icoon moet minimaal 14 worden gereserveerd, zodat alle vier hoeken van het vierkante motief binnen de [cirkelvormige veilige zone](https://www.w3.org/TR/appmanifest/#icon-masks) vallen.
- Commit de icoonbronbestanden, de siteconfiguratie en de handmatig onderhouden openbare bestanden. De automatisch gegenereerde iconen en het applicatiemanifest onder `public/` hoeven niet te worden gecommit; zie de bestandsnamen in `.gitignore` in de projectroot.
- Bij de eerste start wordt een ontbrekend `robots.txt` aangemaakt; daarna worden handmatige wijzigingen behouden. Bij wijziging van de domeinnaam moet het sitemapadres hierin gelijktijdig worden bijgewerkt.
- Domeinverificatiebestanden kunnen in `public/` worden geplaatst. De sitemap en de RSS worden gegenereerd op basis van de routing en hoeven niet handmatig onderhouden te worden.

## Hulpexports

Bij importeren via pad worden ook de volgende bouwhulpinterfaces blootgelegd:

- `confLoad(options)` in `@webc.site/site/conf.js`: de parameters omvatten `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` en `importmap`. De functie geeft een genormaliseerde siteconfiguratie terug.
- `@webc.site/site/dev.js` exporteert standaard een functie voor het starten van de development server, met als parameters `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` en `host`.
- `routeScan(conf)` in `@webc.site/site/route.js`: geeft `{ comp_li, lang_li, page_li }` terug.
- `publicCopy({ public_dir, out_dir, worker_file })` in `@webc.site/site/public.js` kopieert openbare bestanden en bouwt een Service Worker. `faviconWatch(conf, cache_dir, reload)` luistert naar het icoonbronbestand.
- `historyRead(csv_path)` in `@webc.site/site/history.js` leest de paginageschiedenis. `historySync(csv_path, item_li, cwd, now_iso?)` voegt de geschiedenis samen en schrijft deze weg.
- [De command line tool](https://www.npmjs.com/package/@webc.site/cli) heeft callbacks voor vertaling en componentpublicatie geconfigureerd.
