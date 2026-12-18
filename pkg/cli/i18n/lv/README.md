# @webc.site/cli

`webc` komandrindiņas rīks, kas atbild par komponentu šablonu ģenerēšanu, karās atjaunošanas atkļūdošanu, divsoļu neatkarīgo Web komponentu būvniecību, nulles npm komponentu lejupielādi un instalēšanu, daudzzemju tulkošanas kompilēšanu un statisko demonstrācijas vietnes būvniecību.

Katra apakškommānda tiek eksportēta arī kā modulis pēc ceļa, to var izsaukt programmiski Node vai Bun skriptos.

## Instalācija

Instalējiet globālo komandrindas rīku (pirms tam jāinstalē [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Lietošana

Izveidojiet un priekšskatiet vienu komponentu vai pilnu demonstrācijas vietni:

```sh
# Ģenerē komponenti, stilus, terminus un demonstrācijas šablonu zem ui/Alert
webc new Alert

# Palaidiet pilnas bibliotēkas demonstrācijas vietnes attīstības serveri
webc dev

# Palaust viena komponenta atkļūdošanas serveri
webc dev Copy
```

Palaiet `webc add api`, lai instalētu noklusējuma konfigurāciju vietnes pieprasījumiem, CAPTCHA un pieteikšanās dialoglodziņam. Katrs modulis, kas piedalās inicializācijā, saglabā savu `default.js`; pēc lokālām izmaiņām atkārtota instalācija saglabā šīs izmaiņas. Lietojot `--force`, lokālās izmaiņas tiks aizstātas. Skatīt [Veselas vietnes inicializācija](https://webc.site/zh/ui/api).

Divu soļu procesā tiek izveidoti neatkarīgi komponenti, kas pēc tam tiek lejupielādēti mērķa katalogā.

```sh
# 1. solis: Kompilējiet ui/ lasāmās, relatīvo ceļu, bez npm atkarību lejupielādējamās komponentēs (dist/dl)
webc dl

# 2. solis: No dist/dl ģenerējiet saspiežamus un tiešsaistes URL importu produktus CDN/npm publikācijai (dist/pub)
webc pub

# Lejupielādējiet Copy un tā atkarīgās komponentes no noklusēta npm CDN uz src/ui (package.json netiek mainīts)
webc add Copy

# Lejupielādējiet tikai norādītās valodas pēc nepieciešamības un pielāgojiet avotu vai izvades direktoriju
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Tulko un veido demonstrācijas vietni vai valodas pakotni:

```sh
# Pārbaudiet .nt sintaksi un izpildiet inkrementālo tulkošanu caur @i18n.site/sdk
webc tran

# Kompilēt tikai valodas pakotnes uz dist/i18n
webc i18n

# Veido neatkarīgu demonstrācijas vietni (vienlaikus eksportējot /c/ tiešsaistes komponentu pakotni un komponentu mīksti ielādēto demonstrācijas valodas pakotni), var palaikt lokālo priekšskatu
webc site --preview
```

## Komandrindas parametri

### `new <name>`

Ģenerē tīri funkcionālu komponentu šablonu noteiktajā komponentu katalogā, vienlaikus izveidojot `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` un `demo/i18n/<from>/_.nt`.

- `<name>`: obligāts positionāls params, komponentes nosaukums
- `--ui-dir`: komponentu bibliotēkas saknes direktorija, noklusēti `ui`
- `--from`: avota valodas kods, noklusēti `zh`

### `dev [comp]`

Palaiž atsevišķas komponentes izolēto atkļūdošanu vai demonstrācijas vietnes izstrādes serveri.

- `[comp]`: neobligāts komponentes nosaukums, izlaižot, palaiž visas vietnes demonstrācijas pakalpojumu
- `--ui-dir`: komponentu bibliotēkas saknes direktorija, noklusēti `ui`
- `--site-dir`: demonstrācijas vietnes avota direktorija, noklusēti `site`
- `--conf, -c`: vietnes konfigurācijas faila ceļš, pēc noklusējuma lasa `<site-dir>/site.nt`
- `--from`: avota valodas kods, noklusēti `zh`
- `--ext`: pārraksta vietnes maršruta paplašinājumu
- `--port`: Web atkļūdošanas ports, noklusējuma vērtība `3000`
- `--host`: klausīšanas saimnieka adrese, noklusēti `127.0.0.1`

### `dl`

soļa būve: Kompilē komponentes direktoriju par lasāmu, bez npm atkarību neatkarīgu ESM direktoriju (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, kopīgo izpildes laiku `_/` un `manifest.json`).

- `--ui-dir`: komponentu bibliotēkas saknes direktorija, noklusēti `ui`
- `--from`: avota valodas kods, noklusēti `zh`
- `--out`: izvades direktorija, noklusēti `dist/dl`
- `--tran`: pirms būves izpilda `tran` inkrementālo tulkošanu, noklusēti `false`

### `pub`

soļa būve: Tikai lasa `dl` izvades direktoriju, ģenerē divslāņu publikācijas pakotni, kuras saknes direktorijā ir saspiežams `<Comp>.js` (ievietots CSS, deduplikēts un sadalīts `svg/<hash>.js`, vienas komponentes direktorija `i18n/<Comp>/<lang>.js`) un `dl/` apakšdirektorija.

- `--dl`: 1. soļa būves rezultātu direktorija, noklusēti `dist/dl`
- `--out`: publikācijas pakotnes izvades direktorija, noklusēti `dist/pub`
- `--name`: ģenerētās `package.json` pakas nosaukums, noklusēti `@webc.site/ui`
- `--ver`: norādītais pakas versijas numurs, izlaižot, lasa pašreizējās darba mapes `package.json` vai izmanto `0.1.0`

### `add <comp..>`

No 1. soļa `dl` produktiem lejupielādē bez npm atkarību komponentes un pārnesešanas atkarības uz mērķa direktoriju, nemainot saimnieka `package.json`, un uztur `cache.csv` izvades direktorijā, aizsargājot lokāli manuāli mainītos failus (atklājot lokālas izmaiņas noklusēti izlaiž, neaizstāj).

- `<comp..>`: obligāts positionāls params, atbalsta komponentes nosaukumu (`Copy`), pakas ierobežotu nosaukumu (`@scope/pkg@ver/Comp`) vai tiešsaistes URL
- `--from, --src`: komponentu avots, atbalsta npm pakotnes nosaukumu, lokālo katalogu vai attālinātu HTTP adresi, pēc noklusējuma `@webc.site/ui`
- `-o, --out`: mērķa rakstīšanas direktorija, noklusēti `src/ui`
- `--lang`: norādīto lejupielādēto valodu kodu saraksts (rezerves avota valoda vienmēr tiek saglabāta; izlaižot, lejupielādē visas pieejamās valodas)
- `--force`: piespiedu aizvietošanu, ja pastāv lokāli manuāli mainīti faili, noklusēti `false`

Komponentes, kuras izmanto daudzzvalodniecību, izmanto relatīvu importu, lai atkarotu no `$i18n/_.js`. `webc dl` kompilē komponentu ieejas punktus, ieejas punktos norādītos palīglīdzekļu JS moduļus un `$i18n` makro failā `default.js`. `webc add` automātiski instalē šo moduli; atsevišķai instalēšanai izmantojiet `webc add '$i18n'`. Pēc publicēšanas CDN atbilstošais fails ir `$i18n.js`.

### `site [mode]`

Izmantojiet `webc site app`, `webc site page` vai `webc site s3`, lai izvēlētos kompilācijas režīmu. Ja režīms netiek norādīts, tiek kompilēts `page`. Krātājā var izmantot `bun site` kā `webc site` aizstājēju.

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

- `app` ir piemērots mobilo tālruņu WebView. Ieejas punkts izmanto `#/zh/doc/dev` formata maršrutus. Lapu dati, demonstrācijas, termini un koda atkarības tiek iekļauti vienā JS failā. Stilus iekļauj kopā ar pakojumu, izmantojot sistēmas fontus. Biznesa saskarnes joprojām nodrošina lietojumprogramma.
- `page` vispilnībā izvietno `page/` katalogu vietnes saknes katalogā. Katram maršrutam noklusējumā tiek ģenerēts attiecīgā kataloga `index.html`; piekļūstot `/zh/doc/dev`, var izlasīt iepriekš apstrādātu dokumentu. Iekšvietnes pārejas JSON ielādē pēc pieprasījuma. Saglabā 404, RSS, vietnes karti, ikonas un `/c/` komponentu pakotu.
- `s3` vispirms `assets/` apakšobjektus saskaņā ar `mime.json` norādīto Content-Type augšupielādē uz atsevišķu resursu domēnu, pēc tam publicē `www/`. Resursu domēnam ir jāļauj galvenajai vietnei pārdomēnu lasīšana; galvenās vietnes sīkdatņu darbības joma ir jāizslēdz no resursu domēna. HTML un SEO faili paliek galvenajā vietnē.

Publicēšanas iestatījumus rakstiet `site/site.nt`; pārslēdzot režīmu, norādiet tikai režīma nosaukumu.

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

- `out` ir visiem trim režīmiem kopīgais izvades saknes katalogs. `ui_dir` norāda komponentu bibliotēkas katalogu, `from` — avota valodu.
- `page.prefix` norāda resursu ceļu, noklusējumā `/a/`. Mainot uz `/static/`, resursi tiks rakstīti arī `page/static/`.
- `s3.prefix` ierakstiet atsevišķo resursu domēnu un ceļu. Pirms publicēšanas aizstājiet piemēra domēnu. `s3.extensionless` uzstādot `false`, var saglabāt dažādu failu sākotnējos paplašinumus.
- Abos tīmekļa lapu režīmos var iestatīt `ext: .html`, lai saglabātu lapu paplašinumu, un `cdn_out`, lai norādītu atsevišķu resursu izvades katalogu. Izvades katalogs tiek atrisināts attiecībā pret darba katalogu un tiek tīrīts kompilācijas laikā — lietojiet veltītu katalogu.
- Augšējā līmenī iestatiet `tran: true`, lai pirms kompilācijas izpildītu inkrementālu tulkošanu; noklusējumā izslēgts.

`publish` norāda JS konfigurācijas failu tajā pašā katalogā kā `site.nt`, kas tiek ielādēts kompilācijas laikā. Zemāk redzamajā piemērā Page iepakojuma atkarības, S3 ielādē noteikta versija `icode` no jsDelivr. Ja Page izmanto arī to pašu kartējumu, pievienojiet `page: { importmap }` eksporta objektā.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- `importmap` atslēgas var precīzi atbilst moduļiem; ar `/` beidzošs pakeša prefikss var atbilst apakšceļiem. Prefiksa kartējuma vērtībai arī ir jābeidzas ar `/`. Ja kartējums ir izlaists, tiek izmantota lokālo atkarību iepakojums. App vienmēr iepakojuma atkarības.
- Noklusējumā tiek saglabāts tikai diskā. Lai augšupielādētu kompilācijas laikā, JS konfigurācijas `s3` sadaļā pievienojiet `async upload(key, buf, mime)`. `buf` rakstiet kā ir objektam `prefix + key`, Content-Type iestatiet uz `mime`. Kompilētājs gaida, līdz augšupielāde ir pabeigta; kļūdu gadījumā izraisiet izņēmumu. Atgrieztā vērtība neietekmē nosaukumu.
- Resursu nosaukums tiek iegūts no gala satura hasha. Kompilētājs vispirms apstrādā atsauktos failus, pēc tam pārraksta atsauces un aprēķina augstāka līmeņa failu hash. Ja bloki veido ciklu, kompilācija kļūdās un tiek uzskaitīta atsaņu ķēde.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` vai `-c` norāda vietnes konfigurācijas failu; noklusējumā tiek lasīts `site/site.nt`.
- `--preview` pēc kompilācijas palaiž priekšskatīšanas serveri; klausīšanās adrese tiek noteikta ar `preview.host` un `preview.port`.

### `i18n`

Skenē visus komponentu vārdu vienetes direktorijā, kompilē un ģenerē attīstības režīma valodas pakotnes pēc komponentu moduļiem vai ražošanas režīma saturu hash apkopotas valodas pakotnes.

- `--dir`: skenēšanas direktoriju masīvs, noklusēti `['ui']`
- `--from`: rezerves avota valodas kods, noklusēti `zh`
- `--mode`: kompilācijas režīms, atbalsta `prod` un `dev`, noklusēti `prod`
- `--suffix`: ražošanas pakotnes faila nosaukuma sufikss, iestatot tukšu virkni, izdod kailu hash nosaukumu, noklusēti `.js`
- `--out`: lokālā izvades direktorija, noklusēti `dist/i18n`
- `--s3`: ražošanas valodas pakotņu augšupielādi objektu krātuvē un atgrieztās saites rakstīšanu `lang_map`, noklusēti `false`
- `--tran`: pirms kompilācijas izsauc `tran` vārdu vienību tulkošanai, noklusēti `false`
- `--include-demo`: iekļaut `demo` mapes vārdu vienetes, noklusēti `false`

### `tran`

Vispirms ar [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) pārbauda viena līmeņa `.nt` sintaksi un interpolācijas mainīgos, pēc tam izsauc [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) vārdu vienību un dokumentu tulkošanai.

- `--dir`: tulkojamās direktoriju masīvs, tukšs un pastāvot `i18n.nt`, izpilda pēc konfigurācijas faila noteikumiem
- `-c, --conf`: norādīta uzdevuma konfigurācijas faila ceļš
- `--from`: avota valodas kods, noklusēti `zh`
- `-t, --to`: norādīto mērķa valodu kodu masīvs, atbalsta komatu atdalītu vai atkārtotu parametru pārnešanu
- `--api-conf`: modeļa saskarnes konfigurācijas faila ceļš (noklusēti lasa `I18N_API_CONF` vai sistēmas konfigurācijas direktoriju `i18n.site/api.nt`)
- `-j, --jobs`: globālā tulkošanas paralēlisma augšējā robeža
- `--theirs`: pastāvot Git konflikta marķierus, dod priekšroku saplūšanas pusei, noklusēti `false`
- `--purge`: iztīra mērķa direktorijas tulkošanas kešatmiņu un iziet, neizsaucot tulkošanas API, noklusēti `false`
- `--check`: pirms tulkošanas izpilda `.nt` struktūras validāciju, var izlaist ar `--no-check`, noklusēti `true`
- `--plain`: Piespiedu kārtā izvada tulkošanas progresu rindiņa pa rindiņai, pēc noklusējuma terminālī automātiski atjauno progresjoslu, noklusējuma vērtība: `false`
- `--quiet`: Atslēdz reāllaika tulkošanas progresa izvadi, noklusējuma vērtība: `false`
- `--retry`: automātisko papildpārtulkošanas atkārtoto mēģinājumu skaits, ja daži faili nēkas, par noklusējumu `3`

## Programmēšanas saskarne

Katras apakškomandas modulis atrodas mapē `@webc.site/cli/cmd/`. Noklusējuma eksportētā funkcija pieņem opciju objektu vai pozicionāli nodotus parametrus, kuru nosaukumi atbilst attiecīgajām komandrindas opcijām čūskas reģī (snake_case).

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` — izveido komponentes direktoriju un atgriež tā absolūto ceļu.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })` — noklusējumā `comp` ir tukšs, `port` ir `3000`, `host` ir `127.0.0.1`. Atgriež `{ web, url }`; pilnas vietnes režīmā rezultātā ietilpst arī normalizēts `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` — noklusējuma izvade ir `dist/dl`, atgriež `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` — noklusējumā lasa no `dist/dl`, izvads uz `dist/pub`, pakotnes nosaukums ir `@webc.site/ui`, atgriež `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })` — noklusējuma avots ir `@webc.site/ui`, izvade `src/ui`. Ar `fetchFn` var aizstāt tīkla pieprasījumu, ar `cdn_li` norāda CDN hostu sarakstu. Atgriež `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`：`i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`，noklusējumā skenē `['ui']`、režīms `prod`、izvade `dist/i18n`，atgriež `{ manifest, lang_map, asset_li, diag_li }`。
- `cmd/tran.js`：`tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`。Ja `clear` ir `true`，atgriež `{ cleared }`，pretējā gadījumā atgriež SDK tulkojuma rezultātu。`on_progress(ev)` saņem progresa notikumus，notikumu lauki ietver `kind`、`done`、`total`、`hit`、`fail`、`out` un `msg`。Modulis eksportē arī `progressRender(plain, out)`，atgriež progresa atveides atgriezenisko saiti。
- `cmd/site.js`：`site(cwd)` atgriež vietnes uzbūves uzdevumu ar konfigurētiem tulkojuma un komponentu publicēšanas atgriezeniskajām saitēm，ko var turpināt konfigurēt ķēdes veidā un izsaukt `build()`。

Izvēļu noklusējuma vērtības ir koncentrētas failā `@webc.site/cli/const.js`，ietver `DEFAULT_UI_DIR`、`DEFAULT_FROM`、`DEFAULT_OUT`、`DEFAULT_DL_OUT`、`DEFAULT_PUB_OUT`、`DEFAULT_DEST`、`DEFAULT_PKG`、`DEFAULT_SUFFIX` un `DEFAULT_RETRY`。

## Konfigurācijas faili

### Tulkošanas uzdevuma konfigurācija `i18n.nt`

Izpildot `webc tran` un nesnorādot `--dir`, meklē `i18n.nt` darba direktorijā:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: skenējamās `i18n` direktorijas ceļš vai globa modelis
- `from`: avota valodas kods
- `to`: mērķa valodu kodu saraksts, izlaižot, tulko līdz visām atbalstītajām valodām

Modeļa saskarnes konfigurācija `api.nt`, terminu vārdnīca `i18n.term.nt` un tulkošanas kešatmiņas mehānisms tiek vienoti pārvaldīti caur [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Objektu krātuves augšupielādes vides mainīgie

Palaižot `webc i18n --s3`, valodas pakas tiek augšupielādētas pēc satura hasha, izmantojot [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up); `--suffix` nosaka, vai rakstīt objektam ar paplašinumu, vai bez paplašinuma.
