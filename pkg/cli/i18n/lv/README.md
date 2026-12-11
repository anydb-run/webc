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

Divsoļu būve neatkarīgām komponentēm bez npm atkarībām ar lejupielādi mērķa mapē:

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

### `site`

Veido publicējamu statisko komponentu demonstrācijas vietni, izdodot daudzzemju HTML, `/ls/<lang>.json`, komponentu neatkarīgo demonstrācijas valodas pakotni `/i18n/demo/<Comp>/<lang>.js` un `/c/` tiešsaistes komponentu publicēšanas pakotni.

- `--ui-dir`: komponentu bibliotēkas saknes direktorija, noklusēti `ui`
- `--site-dir`: demonstrācijas vietnes avota direktorija, noklusēti `site`
- `--conf, -c`: vietnes konfigurācijas faila ceļš, pēc noklusējuma lasa `<site-dir>/site.nt`
- `--from`: avota valodas kods, noklusēti `zh`
- `--ext`: maršruta saites paplašinājums (piem., `.html` vai tukša virkne)
- `--out`: izvades direktorija, noklusēti `dist/site`
- `--suffix`: satura hash valodas pakotnes faila nosaukuma sufikss, noklusēti `.js`
- `--s3`: galvenās vietnes produkcijas valodas pakotni augšupielāda objektu krātuvē, izmantojot [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), pēc noklusējuma `false`
- `--tran`: pirms būvniecības izpilda `tran` inkrementālo tulkošanu (ja saknes katalogā ir `i18n.nt`, tad pēc tā noteikumiem veic pilno tulkojumu), pēc noklusējuma `false`
- `--preview`: pēc būvniecības palaiž lokālo HTTP priekšskata pakalpojumu (ar 404 atkrišanu), pēc noklusējuma `false`
- `--port`: lokālā priekšskata ports, noklusēti `4173`
- `--host`: lokālā priekšskata saimnieka adrese, noklusēti `127.0.0.1`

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

Ieslēdzot `--s3`, caur [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) augšupielādē valodas pakotnes pēc satura hash, izmanto `--suffix`, lai noteiktu, vai rakstīt objektu ar paplašinājumu vai bez paplašinājuma.
