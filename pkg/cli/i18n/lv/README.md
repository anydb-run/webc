# @webc.site/cli

`webc` komandrindas rīks, kas atbild par komponentu šablonu ģenerēšanu, karšās atjaunošanas atkļūdošanu, divsoņu neatkarīgu Web komponentu izveidi, Git un relatīvo ceļu simbolisko saišu balstītu komponentu sinhronizāciju, daudzzemju tulkošanas kompilēšanu un statisko demonstrāciju vietņu izveidi.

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

Divsoņu neatkarīgu komponentu izveide vai simboliski saistītu komponentu sinhronizācija no vecāka kataloga `webc` repozitorija.

```sh
# 1. solis: Kompilējiet ui/ lasāmās, relatīvo ceļu, bez npm atkarību lejupielādējamās komponentēs (dist/dl)
webc dl

# 2. solis: No dist/dl ģenerējiet saspiežamus un tiešsaistes URL importu produktus CDN/npm publikācijai (dist/pub)
webc pub

# Vecāka kataloga klonēšana vai atjaunošana ../webc, projekta atsauču skenēšana un komponentu kopā ar pārejošām atkarībām simboliskās saišu pievienošana ext/webc
webc add

# Konkrētas komponentes simboliskās saites izveidošana vai git pull izlaišana, izmantojot lokālo repozitoriju
webc add Copy --no-pull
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

Pirmais burts nosaka karkasa tipu. Eksistējošās mapes netiks pārrakstītas.

- `webc new motionCurve` izmanto mazkameļu nosaukumu, ģenerē tīra skripta ieejas punktu `_.js` un pagaidām neizdotu `i18n/<from>/README.md`.
- `webc new Alert` izmanto lielkameļu nosaukumu, ģenerē komponentes ieejas punktu, stilus, dokumentāciju, komponentes ierakstu un neatkarīgu demonstrāciju.

- `<name>`: obligāts positionāls params, komponentes nosaukums
- `--ui-dir`: komponentu bibliotēkas saknes direktorija, noklusēti `ui`
- `--from`: avota valodas kods, noklusēti `zh`
- `--cat`: kategorijas nosaukums, ko ierakstīt `site/compGroup.js` (apakšējā kameliskā rakstā nosaukumi noklusēti tiek piešķirti kategorijai `cat_js`)

### `check`

Vienoti tiek izpildīti stila mērvienību pārbaudījumi, repozitorijas statisko noteikumu sargi, `ext/webc` simboliskās saites validācija (ja pastāv, validācija pret vecāka katalogu `../webc/ui`) un `knip`. Pie kļūdas pabeidz ar nenulles statusu.

### `dev [comp]`

Palaiž atsevišķas komponentes izolēto atkļūdošanu vai demonstrācijas vietnes izstrādes serveri.

- `[comp]`: neobligāts komponentes nosaukums, izlaižot, palaiž visas vietnes demonstrācijas pakalpojumu
- `--ui-dir`: komponentu bibliotēkas saknes direktorija, noklusēti `ui`
- `--site-dir`: demonstrācijas vietnes avota direktorija, noklusēti `site`
- `--conf, -c`: vietnes konfigurācijas faila ceļš, pēc noklusējuma lasa `<site-dir>/site.nt`
- `--from`: avota valodas kods, noklusēti `zh`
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

### `add [comp..]`

Vecāka kataloga attiecībā uz uzņēmēja projektu automātiska `webc` repozitorijas klonēšana vai ātrā atjaunošana (noklusēti `../webc`), pēc projekta avota koda un `site.nt` ieslēgto iebūvēto skatu skenēšanas nepieciešamās komponentes un to pārejošās atkarības tiek simboliski saistītas ar relatīvo ceļu uz `ext/webc`. Ja darbvietā ir nesniegtas izmaiņas vai režīms ir bezsaistē, lokālā kopija tiek saglabāta un simbolisko saišu sinhronizācija turpinās.

- `[comp..]` — neobligāts pozīcijas parametrs; izlaižot, projekta atsauces tiek automātiski izskenētas, norādot — simboliskās saites tiek izveidotas pēc norādītās komponentes un to pārejošām atkarībām
- `--ext, --out` — mērķa ārējais komponentu katalogs, noklusēti `ext/webc`
- `--from` — tieša lokālā `ui` kataloga norāde, izlaižot `git clone` un `git pull`
- `--repo` — Git repozitorijas adrese `webc` klonēšanas laikā, noklusēti `https://atomgit.com/anydb/webc.git`
- `--site-dir` — vietnes konfigurācijas un iešanas kataloga skenēšana iebūvēto skatu ieslēgšanai, noklusēti `site`
- `--pull` / `--no-pull` — vai izpildīt `git pull`, ja vecāka katalogā jau pastāv `webc` repozitorija, noklusēti `true`
- `--list` — simboliski saistīto komponentu un to statusu saraksts
- `--check` — simbolisko saišu pārbaude, vai nav izkaru, kļūdainu vai konfliktējošu saišu; izņēmuma gadījumā iziešana ar ne-nulles statusu
- `--prune` — simbolisko saišu notīrīšana, kuras vairs netiek atsauktas no projekta avota koda vai pārejošām atkarībām

Daudzzemju komponentes ar relatīvo importu ir atkarīgas no `$i18n/_.js`. `webc dl` kompilē komponentes iešanas punktu, iešanas punktā atsauktos palīgas JS moduļus un `default.js` makro `$i18n`. `webc add` automātiski pievieno šo moduli un tā pārejošās atkarības; atsevišķai pievienošanai izmanto `webc add '$i18n'`, publicējot CDN, atbilst `$i18n.js`.

### `site [mode]`

Izmantojiet `webc site app`, `webc site page` vai `webc site s3`, lai izvēlētos kompilācijas režīmu. Ja režīms netiek norādīts, tiek kompilēts `page`. Krātājā var izmantot `bun site` kā `webc site` aizstājēju.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` ir piemērots mobilo tālruņu WebView. Ieejas punkts izmanto `#/zh/doc/dev` formata maršrutus. Lapu dati, demonstrācijas, termini un koda atkarības tiek iekļauti vienā JS failā. Stilus iekļauj kopā ar pakojumu, izmantojot sistēmas fontus. Biznesa saskarnes joprojām nodrošina lietojumprogramma.
- `page` izvietoj visu `page/` direktoriju vietnes saknē. Serverim jāizveido atvairedze no `/zh/doc/dev` uz `/zh/doc/dev.html`. Iekšvietnes pārbraukšanas laikā JSON tiek ielādēts pēc prasības. Saglabājiet 404, RSS, vietnes karti, ikonas un `/c/` komponentu pakotni.
- `s3` tiek izveidots tikai atmiņā. Resursu domēns nodrošina hēšresursus un `<hash>.md` saturu, savukārt galvenā tīmekļa vieta nodrošina tīmekļa lapas, indexus un sitemap. Resursu domēnam ir jāatļauj galvenajai tīmekļa vietai cross-origin lasīšana. Sāklappusē tiek izmantots `index.html`, pārējās lapas tieši izmanto objektu atslēgas, piemēram, `zh`, `zh/doc/dev`. Vecā saite `/zh/` tiek pārvirzīta uz `/zh` ar 301 pārvirzījumu, saglabājot vaicelmes parametrus.

Abos tiešsaistes režīmos vietnes saknē tiek publicētas [llms.txt](https://llmstxt.org/) un `sitemap.xml`. Modelis no `/llms.txt` izvēlas valodu, pēc tam `/zh/llms.txt` atrod atbilstošo Markdown pamattekstu. Meklētājprogrammai ir jāiesniedz tikai `/sitemap.xml`, kurā ir uzskaitīti katras valodas gzip fragmenti. `page` pamatteksta adrese ir formā `/zh/doc/dev.md`, savukārt `s3` pamatteksta adrese veidota no `s3.prefix` un faila nosaukuma. Pārliecinieties, ka pamatteksts ir publiski lasāms.

Publicēšanas iestatījumus ierakstiet `site/site.nt`, kur `url` tiek izmantots kanonisko adresu un absolūto saišu veidošanai katalogā.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` nosaka `page` un `app` izvades saknes katalogu. `from` nosaka avota valodu, kas tiek izmantota lapu uzmeklēšanā un tulkošanā.
- `lang.default` ir valoda, ko izmanto, ja apmeklētāja valoda netiek atpazīta; noklusējumā `en`, un tai jābūt vietnei atbalstītai valodai; `lang.order` nosaka valodu izvēlnes prioritāšu secību.
- Ja publicēto lapu tulkojumi ir trūkstoši, tukši vai atzīmēti kā melnraksti, būve uzreiz uzskaita visus trūkstošos vietrakstus un saglabā iepriekšējo publicēšanas katalogu.
- `page.prefix` norāda resursu ceļu, noklusējumā `/a/`. Mainot uz `/static/`, resursi tiks rakstīti arī `page/static/`.
- `s3.prefix` ierakstiet atsevišķo resursu domēnu un ceļu. Pirms publicēšanas aizstājiet piemēra domēnu. `s3.extensionless` uzstādot `false`, var saglabāt dažādu failu sākotnējos paplašinumus.
- `page` ļauj iestatīt `cdn_out`, lai norādītu atsevišķu resursu izvades katalogu. Izvades katalogs tiek noteikts attiecībā pret darba katalogu, un tas tiek notīrīts būvēšanas laikā — lūdzu, izmantojiet veltītu katalogu.
- Augšējā līmenī iestatot `tran: true`, pirms lokālās būvēšanas tiek palaists inkrementālais tulkojums. S3 režīmā tiek lasīti tikai esošie tulkojumi.

`publish.js` un `site.nt` atrodas tajā pašā katalogā un tiek ielādēti veidošanas laikā. Tālākdotais piemērs ļauj lapai (Page) iepakot atkarības, bet S3 ielādēt norādītās versijas `lang` no jsDelivr. Ja lapai ir tāda pati import map, eksporta objektā pievienojiet `page: { importmap }`。

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- `importmap` atslēgas var precīzi atbilst moduļiem; ar `/` beidzošs pakeša prefikss var atbilst apakšceļiem. Prefiksa kartējuma vērtībai arī ir jābeidzas ar `/`. Ja kartējums ir izlaists, tiek izmantota lokālo atkarību iepakojums. App vienmēr iepakojuma atkarības.
- `publish.js` failnos konfigurēt `s3.publish(assets, pages)`. Būvētājs atmiņā krāj pilno sarakstu un gaida, līdz publicēšanas atpakaļsaite ir pabeigta. Abām objektu grupām ir ceļš kā atslēga un `[Buffer, MIME tips]` kā vērtība. Ja atpakaļsaite nav konfigurēta, notiek tikai būve.
- S3 pēc valodas ģenerē un saplaka HTML. Lapas caur fiksētu `/B.js` ielādē stilus, importu karti un biznesa skriptus. Daudzvalodu saites tiek ierakstītas vietnes kartē.
- Publicēšanas laikā iestatiet `Content-Type` atbilstoši objekta tipam. Vispirms augšupielādējiet heša resursu. Pirmajā pieslēgumā vispirms pierakstiet `B.js`, pēc tam parasto lapu un sākumlapu. Nākamajās publicēšanas reizēs pēc sākumlapas pārslēdziet `B.js`. Iestatiet `/B.js` parametru `Cache-Control: no-store` un nodrošiniet, lai CDN un servera darba pavedieni izlaistu kešatmiņu.
- `webc site s3 --preview` tieši no atmiņas sniedz lapas un statiskos resursus, izlaižot publicēšanas atpakaļsaisti. Izaņemot saknes ceļu, adreses ar slīprakstu beigās tiek novirzītas ar 301 uz adresēm bez slīpraksta, saglabājot vaicājuma parametrus.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, noklusēti `comp` ir tukšs, `port` ir `3000`, `host` ir `127.0.0.1`. Atgriež `{ web, url }`; pilnās vietnes režīmā ietver arī normalizētu `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` — noklusējuma izvade ir `dist/dl`, atgriež `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` — noklusējumā lasa no `dist/dl`, izvads uz `dist/pub`, pakotnes nosaukums ir `@webc.site/ui`, atgriež `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, klonē vai atjauno vecāka kataloga `webc` repozitoriju un ar relatīvo ceļu simboliski saista komponentes un pārejošās atkarības, atgriež `{ created, skipped, repo, action }`; vienlaikus eksportē `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` un statusa konstantes `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`：`i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`，noklusējumā skenē `['ui']`、režīms `prod`、izvade `dist/i18n`，atgriež `{ manifest, lang_map, asset_li, diag_li }`。
- `cmd/tran.js`：`tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`。Ja `clear` ir `true`，atgriež `{ cleared }`，pretējā gadījumā atgriež SDK tulkojuma rezultātu。`on_progress(ev)` saņem progresa notikumus，notikumu lauki ietver `kind`、`done`、`total`、`hit`、`fail`、`out` un `msg`。Modulis eksportē arī `progressRender(plain, out)`，atgriež progresa atveides atgriezenisko saiti。
- `cmd/site.js`：`site(cwd)` atgriež vietnes uzbūves uzdevumu ar konfigurētiem tulkojuma un komponentu publicēšanas atgriezeniskajām saitēm，ko var turpināt konfigurēt ķēdes veidā un izsaukt `build()`。

Opciju noklusēto vērtību kopums atrodas `@webc.site/cli/const.js`, tostarp `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` un `DEFAULT_RETRY`.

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
