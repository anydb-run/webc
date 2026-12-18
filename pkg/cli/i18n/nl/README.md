# @webc.site/cli

`webc`-regelkommandotool voor het genereren van component-scaffolding, hot-update-debugging, de tweestaps-bouw van onafhankelijke webcomponenten, downloaden en installeren van componenten zonder npm, vertaalcompilatie in meerdere talen en het bouwen van een statische demonstratiewebsite.

Elk subcommando wordt tegelijkertijd als module geëxporteerd via het pad en kan programmatisch worden aangeroepen in Node- of Bun-scripts.

## Installatie

Installeer de globale regeltool (eerst [Bun](https://bun.sh/) installeren):

```sh
bun i -g @webc.site/cli
```

## Gebruik

Maak en bekijk een enkele component of een volledige demonstratiewebsite:

```sh
# Genereer onder ui/Alert een component, stijlen, vertaaltermen en een demonstratiesjabloon
webc new Alert

# Start de ontwikkelingsserver voor de volledige bibliotheekdemonstratiewebsite
webc dev

# Start de debugserver voor één component
webc dev Copy
```

Voer `webc add api` uit om de standaardconfiguraties voor siteverzoeken, verificatiecodes en inlogpop-ups te installeren. Elke module die deelneemt aan de initialisatie behoudt zijn eigen `default.js`. Lokale wijzigingen blijven behouden bij herhaalde installatie. `--force` overschrijft lokale wijzigingen. Zie [Volledige site-initialisatie](https://webc.site/zh/ui/api) voor meer details.

Bouw in twee stappen een onafhankelijke component en download deze naar de doelmap.

```sh
# Stap 1: compileer ui/ tot een downloadbare component met leesbare, relatieve paden en zonder npm-afhankelijkheden (dist/dl)
webc dl

# Stap 2: genereer vanuit dist/dl gecomprimeerde bestanden en online URL-importeerbare output voor publicatie op CDN/npm (dist/pub)
webc pub

# Download Copy en zijn afhankelijkheden vanaf de standaard npm CDN naar src/ui (zonder package.json aan te passen)
webc add Copy

# Download naar behoefte alleen de gewenste talen en pas de bron of uitvoermap aan
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Vertaal en bouw de demonstratiewebsite of het taalpakket:

```sh
# Controleer de .nt-syntaxis en voer een incrementele vertaling uit via @i18n.site/sdk
webc tran

# Compileer alleen het taalpakket naar dist/i18n
webc i18n

# Bouw een onafhankelijke demonstratiewebsite (exporteer gelijktijdig het online componentpakket /c/ en het per component lazy-geloadde demonstratie-taalpakket); lokale preview kan gestart worden
webc site --preview
```

## Command-line arguments

### `new <name>`

Genereer in de opgegeven componentmap een scaffold voor een puur functionele component en maak tegelijkertijd `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` en `demo/i18n/<from>/_.nt` aan.

- `<name>`: verplichte positionele parameter, componentnaam
- `--ui-dir`: de rootmap van de componentenbibliotheek, standaard `ui`
- `--from`: bronstaalcode, standaard `zh`

### `dev [comp]`

Start een geïsoleerde debugserver voor een enkel component of de ontwikkelserver voor de demonstratiewebsite.

- Optionele componentnaam; als deze wordt weggelaten, wordt de weergavedienst voor de volledige site gestart
- --ui-dir: de rootmap van de componentenbibliotheek, standaard `ui`
- `--site-dir`: toont de broncode-map van de site, standaard `site`
- `--conf, -c`: pad naar het siteconfiguratiebestand; standaard wordt `<site-dir>/site.nt` gelezen
- --from: de bronstaalcode, standaard `zh`
- `--ext`: overschrijft de route-extensie van de site
- `--port`: Web-debugpoort, standaard `3000`
- --host: luistert naar het hostadres, standaard `127.0.0.1`

### `dl`

Stap 1: bouwen – compileer de componentenmap naar een zelfstandige ESM-map die leesbaar is en geen npm-afhankelijkheden vereist (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, de gedeelde runtime `_/` en `manifest.json`).

- `--ui-dir`: de rootmap van de componentenbibliotheek, standaard `ui`
- `--from`: bronstaartcode, standaard `zh`
- `--out`: uitvoermap, standaard `dist/dl`
- --tran: Voer voorafgaand aan het bouwen de incrementele vertaling `tran` uit, standaard `false`

### `pub`

Stap 2 - Build: Lees alleen de uitvoermap `dl` en genereer een tweelaags publicatiepakket met een rootmap die gecomprimeerde `<Comp>.js`-bestanden bevat (met inline CSS, gedupliceerde en opgesplitste `svg/<hash>.js`-bestanden en een map per component `i18n/<Comp>/<lang>.js`), plus de submap `dl/`.

- --dl：Eerste stap: maak de resultatenmap aan, standaard `dist/dl`
- --out：Outputmap voor het publicatiepakket, standaard `dist/pub`
- `--name`: De pakketnaam voor de gegenereerde `package.json`, standaard `@webc.site/ui`
- `--ver`：Specificeert het versienummer van het pakket. Als dit wordt weggelaten, wordt het versienummer uit `package.json` in de huidige werkmap gelezen, anders wordt `0.1.0` als standaardwaarde gebruikt.

### `add <comp..>`

Download vanaf de eerste stap `dl` nul npm-componenten en hun transitive dependencies naar de doelmapping zonder de `package.json` van de host aan te passen. Onderhoud in de outputmapping tevens `cache.csv` om lokaal handmatig gewijzigde bestanden te beschermen (ontdekte lokale wijzigingen worden standaard overgeslagen en niet overschreven).

- `<comp..>`: Verplichte positionele parameter; ondersteunt componentnamen (`Copy`), pakketgespecificeerde namen (`@scope/pkg@ver/Comp`) of online-URL's
- `--from, --src`: bron van de component; ondersteunt npm-pakketnaam, lokale map of externe HTTP-URL; standaard `@webc.site/ui`
- `-o, --out`: Doelmap voor schrijven, standaard `src/ui`
- `--lang`: Specificeert de lijst met te downloaden taalcodes (de bron-uitvaltaal wordt altijd behouden; bij weglating worden alle beschikbare talen gedownload)
- `--force`: Forceert overschrijven wanneer er lokaal handmatig gewijzigde bestanden aanwezig zijn, standaard `false`

Componenten die meerdere talen ondersteunen, gebruiken relatieve imports om `$i18n/_.js` te laden. `webc dl` compileert de component-entrypoints, de door de entrypoints gerefereerde hulp-JS-modules en de `$i18n`-macros in `default.js`. `webc add` installeert deze module automatisch. Voor een aparte installatie gebruikt u `webc add '$i18n'`. Na publicatie op een CDN wordt de bijbehorende bestandsnaam `$i18n.js`.

### `site [mode]`

Kies een bouwmodus met `webc site app`, `webc site page` of `webc site s3`. Wordt de modus weggelaten, dan wordt `page` gebouwd. In de repository kunt u `bun site` gebruiken in plaats van `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` is geschikt voor mobiele WebView. Het entrypoint gebruikt routes in de vorm `#/zh/doc/dev`. Paginagegevens, demonstraties, termen en codeafhankelijkheden worden allemaal in één JS-bestand verpakt. Stijlen worden in het pakket ingebed en er worden systeemslettertypen gebruikt. Zakelijke interfaces worden nog steeds door de applicatie geleverd.
- `page` implementeert de volledige `page/`-map in de root van de site. Per route wordt standaard een `index.html` in de bijbehorende map gegenereerd. Bij een bezoek aan `/zh/doc/dev` wordt het vooraf gerenderde document weergegeven. Interne site-verwijzingen laden JSON naar behoefte. 404, RSS, de sitemap, iconen en het componentenpakket `/c/` blijven behouden.
- `s3` uploadt eerst de objecten in `assets/` naar een afzonderlijk resourcedomein, waarbij de Content-Type volgt op de aanduiding in `mime.json`. Vervolgens wordt `www/` gepubliceerd. Het resourcedomein moet cross-origin-lezen vanuit de hoofdsite toestaan, en het domeinbereik van de cookies van de hoofdsite moet het resourcedomein uitsluiten. HTML- en SEO-bestanden blijven op de hoofdsite.

Schrijf de publicatie-instellingen naar `site/site.nt`. Bij het wisselen van modus wordt alleen de modusnaam doorgegeven.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` is de gedeelde output-root voor alle drie de modi. `ui_dir` specificeert de map van de componentenbibliotheek en `from` de brontaal.
- `page.prefix` specificeert het resourcepad, standaard `/a/`. Wijst u dit naar `/static/`, dan worden resources ook naar `page/static/` geschreven.
- Vul `s3.prefix` in met het afzonderlijke resourcedomein en pad. Vervang het voorbeelddomein vóór publicatie. Stel `s3.extensionless` in op `false` om de oorspronkelijke extensies van de verschillende bestandstypen te behouden.
- In beide webmodi kunt u `ext: .html` instellen om de paginagenaam te behouden, en `cdn_out` specificeren voor een afzonderlijke outputmap voor resources. De outputmap wordt relatief ten opzichte van de werkmap opgelost en tijdens het bouwen opgeschoond. Gebruik daarom een eigen map.
- Stel `tran: true` in op het topniveau om vóór de bouw een incrementele vertaling uit te voeren. Dit staat standaard uit.

`publish` wijst naar een JS-configuratiebestand in dezelfde map als `site.nt`, dat bij de bouw wordt geladen. In het onderstaande voorbeeld verpakt Page afhankelijkheden en laadt S3 een gespecificeerde versie van `icode` vanaf jsDelivr. Gebruikt Page ook dezelfde mapping, dan voegt u `page: { importmap }` toe aan het exportobject.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- De sleutels in `importmap` kunnen exact aan een module matchen of, met een pakketprefix dat op `/` eindigt, aan subpaden. De waarde van een prefixmapping moet eveneens op `/` eindigen. Wordt de mapping weggelaten, dan worden lokale afhankelijkheden verpakt. App verpakt altijd afhankelijkheden.
- Standaard worden bestanden alleen lokaal opgeslagen. Wilt u ze bij de bouw uploaden, voeg dan `async upload(key, buf, mime)` toe aan de `s3`-sectie van de JS-configuratie. Schrijf `buf` ongewijzigd naar het object dat overeenkomt met `prefix + key`, en stel de Content-Type in op `mime`. De bouwer wacht tot de upload is voltooid; bij een mislukte upload moet een uitzondering worden gegenereerd. De retourwaarde speelt geen rol in de bestandsnaam.
- De resourcenaam is afgeleid van de hash van de uiteindelijke inhoud. De bouwer verwerkt eerst de gerefereerde bestanden, herschrijft daarna de referenties en berekent de hash van het bovenliggende bestand. Vormt het opsplitsen in chunks een cykel, dan faalt de bouw en wordt de referentieketen weergegeven.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` of `-c` specificeert het siteconfiguratiebestand. Standaard wordt `site/site.nt` gelezen.
- `--preview` start na de bouw een previewservice. Het luisteradres wordt bepaald door `preview.host` en `preview.port`.

### `i18n`

Scan alle componentvermeldingen in de map en compileer ze om een taalpakket te genereren, ofwel per componentmodule in de ontwikkelmodus, ofwel samengevat op basis van de content-hash in de productiemodus.

- `--dir`: Array met te scannen mappen, standaard `['ui']`
- `--from`: Terugvaltaalcode, standaard `zh`
- `--mode`: compileermodus, ondersteunt `prod` en `dev`, standaard `prod`
- `--suffix`: achternaam van de bestandsnaam van de productbundel; bij een lege tekenreeks wordt een blote hashnaam weergegeven, standaard `.js`
- `--out`: lokale uitvoermappad, standaard `dist/i18n`
- `--s3`: uploadt de producttaalbestanden naar objectopslag en schrijft de geretourneerde link in `lang_map`, standaard `false`
- `--tran`: roept vóór het compileren `tran` aan om de vertaaltermen te vertalen, standaard `false`
- `--include-demo`: of termen in de `demo`-map worden opgenomen, standaard `false`

### `tran`

Gebruik eerst [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) om de syntax en interpolatievariabelen van enkele-laag `.nt` te valideren, en roep daarna [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) aan om termen en documenten te vertalen.

- `--dir`: reeks mappen die vertaald moeten worden; is leeg en bestaat `i18n.nt`, dan wordt uitgevoerd volgens de regels in het configuratiebestand
- `-c, --conf`: pad naar het taakconfiguratiebestand opgeven
- `--from`: bronstaartaalcode, standaard `zh`
- `-t, --to`: reeks doeltaalcodes opgeven, ondersteunt kommagescheiden waarden of herhaalde parameters
- `--api-conf`: pad naar het model-API-configuratiebestand (leest standaard `I18N_API_CONF` of de systeemconfiguratiemap `i18n.site/api.nt`)
- `-j, --jobs`: globale limiet voor het aantal gelijktijdige vertalingen
- `--theirs`: geeft bij Git-conflicttags de voorkeur aan de samenvoegingskant, standaard `false`
- `--purge`: Wis de vertaalcache van de doelmapping en sluit af zonder een vertaalinterface aan te roepen, standaard `false`
- `--check`: Voert vóór de vertaling een validatie van de `.nt`-structuur uit. Gebruik `--no-check` om dit over te slaan. Standaard `true`
- `--plain`: Forceert de vertalingsvoortgang om regel voor regel te worden weergegeven. Standaard wordt de voortgangsbalk automatisch bijgewerkt in de terminal. Standaardwaarde: `false`
- `--quiet`: Schakelt de realtime weergave van de vertaalvoortgang uit, standaard `false`
- `--retry`: aantal automatische herhaalrondes bij het mislukken van enkele bestanden, standaard `3`

## Programmeerinterface

De subcommando-modules bevinden zich in `@webc.site/cli/cmd/`. De standaard geëxporteerde functie accepteert een optie-object of parameters op basis van hun positie. De parameternamen zijn de snake_case-versies van de overeenkomstige opdrachtregelopties.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` creëert een componentmap en geeft het absolute pad ervan terug.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })` heeft als standaardwaarden `comp` leeg, `port` gelijk aan `3000` en `host` gelijk aan `127.0.0.1`. De functie geeft `{ web, url }` terug. In de modus voor de volledige site wordt ook de genormaliseerde `conf` meegegeven.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` schrijft standaard naar `dist/dl` en geeft `{ out_dir, comp_li, manifest }` terug.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` leest standaard vanuit `dist/dl` en schrijft naar `dist/pub`. De pakketnaam is `@webc.site/ui`. De functie geeft `{ out_dir, name, version, comp_li }` terug.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })` gebruikt standaard `@webc.site/ui` als bron en schrijft naar `src/ui`. `fetchFn` kan de netwerkverzoeken vervangen en `cdn_li` specificeert een lijst met CDN-hosts. De functie geeft `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }` terug.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` scant standaard `['ui']`, gebruikt de modus `prod` en schrijft naar `dist/i18n`. De functie geeft `{ manifest, lang_map, asset_li, diag_li }` terug.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Als `clear` waar is, geeft de functie `{ cleared }` terug; anders worden de vertaalresultaten van de SDK geretourneerd. `on_progress(ev)` ontvangt voortgangsevents met de velden `kind`, `done`, `total`, `hit`, `fail`, `out` en `msg`. De module exporteert ook `progressRender(plain, out)`, die een callback voor het weergeven van de voortgang retourneert.
- `cmd/site.js`: `site(cwd)` geeft een taak voor het bouwen van de site terug, waarin al vertaal- en componentpublicatiecallbacks zijn geconfigureerd. Deze taak kan verder worden ingesteld via method chaining en vervolgens worden uitgevoerd met `build()`.

De standaardwaarden voor opties zijn geconcentreerd in `@webc.site/cli/const.js` en omvatten `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` en `DEFAULT_RETRY`.

## Configuratiebestand

### Configuratie voor vertaaltaken `i18n.nt`

Wanneer `webc tran` wordt uitgevoerd zonder `--dir` op te geven, wordt in de werkmap gezocht naar `i18n.nt`:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: het pad naar de te scannen `i18n`-map of een wildcard-patroon
- `from`: de taalcode van de brontaal
- `to`: lijst met doeltaalcodes; als deze wordt weggelaten, wordt er naar alle ondersteunde talen vertaald

Modelinterfaceconfiguratie `api.nt`, terminologielijst `i18n.term.nt` en het vertalingscachemechanisme worden centraal beheerd door [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Omgevingsvariabelen voor het uploaden naar objectopslag

Uitvoering van `webc i18n --s3` uploadt taalpakketten via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) op basis van de inhouds-hash. `--suffix` bepaalt of er objecten met extensie of zonder extensie worden geschreven.
