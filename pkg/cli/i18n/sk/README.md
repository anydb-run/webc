# @webc.site/cli

`webc` je príkazový nástroj, zodpovedný za generovanie kostry komponentov, ladenie s teplým obnovením, dvojstupňové budovanie nezávislých webových komponentov, stiahnutie a inštaláciu komponentov bez npm, viacjazyčný preklad a kompiláciu aj budovanie statickej výstavníckej stránky.

Jednotlivé podpríkazy sa zároveň exportujú ako moduly podľa cesty a možno ich programovo volať v skriptoch Node alebo Bun.

## Inštalácia

Inštalácia globálneho nástroja príkazového riadka (najprv je potrebné nainštalovať [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Použitie

Vytvorenie a náhľad jedného komponentu alebo kompletného prezentačného webu:

```sh
# Vygeneruje komponent, štýl, prekladové položky a demonstračnú šablónu pod ui/Alert
webc new Alert

# Spustenie vývojového servera prezentačného webu celej knižnice
webc dev

# Spustenie ladiaceho servera pre jeden komponent
webc dev Copy
```

Spustenie príkazu `webc add api` nainštaluje predvolené nastavenia pre požiadavky lokality, overovacie kódy a prihlasovacie vyskakovacie okná. Každý modul zapojený do inicializácie si zachováva vlastný `default.js`; po lokálnej úprave a opätovnej inštalácii sa tieto zmeny zachovajú. Použitie `--force` lokálne úpravy prepíše. Podrobnosti v [Inicializácia celej lokality](https://webc.site/zh/ui/api).

V dvoch krokoch sa zostaví nezávislý komponent a stiahne sa do cieľového adresára.

```sh
# Prvý krok: kompilácia ui/ na stiahnuteľný komponent s čitateľným obsahom, relatívnymi cestami a bez závislostí npm (dist/dl)
webc dl

# Druhý krok: z dist/dl vygenerovanie komprimovaných výstupov určených na zverejnenie na CDN/npm a výstupov umožňujúcich online import cez URL (dist/pub)
webc pub

# Stiahnutie Copy a jeho závislých komponentov z predvoleného CDN npm do src/ui (bez zmeny package.json)
webc add Copy

# Podľa potreby stiahnutie iba určeného jazyka a prispôsobenie zdroja alebo výstupného priečinka
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Preklad a budovanie výstavníckej stránky alebo jazykového balíka:

```sh
# Overenie syntaxe .nt a vykonanie inkrementálneho prekladu prostredníctvom @i18n.site/sdk
webc tran

# Kompilácia jazykových balíkov iba do dist/i18n
webc i18n

# Buduje nezávislú výstavnícku stránku (súbežne exportuje /c/ online balík komponentov a démonstratívny jazykový balík s lenivým načítaním podľa komponentu), podporuje spustenie lokálneho preview
webc site --preview
```

## Parametre príkazového riadka

### `new <name>`

Vygeneruje kosteru čistých funkčných komponentov v zadanom priečinku komponentu, súčasne vytvorí `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` a `demo/i18n/<from>/_.nt`.

- `<name>`: povinný pozičný parameter, názov komponentu
- `--ui-dir`: koreňový priečinok knižnice komponentov, predvolene `ui`
- `--from`: kód zdrojového jazyka, predvolene `zh`

### `dev [comp]`

Spustí izolované ladenie jednotlivého komponentu alebo vývojový server výstavníckej stránky.

- `[comp]`：Voliteľný názov komponentu; ak sa vynechá, spustí sa služba zobrazovania celého webu
- --ui-dir：koreň adresára knižnice komponentov, predvolene `ui`
- `--site-dir`: adresár zdrojového kódu prezentačnej stránky, predvolene `site`
- `--conf, -c`: cesta k konfiguračnému súboru stránky, predvolene číta `<site-dir>/site.nt`
- --from：kód zdrojového jazyka, predvolene `zh`
- `--ext`: prepíše rozšírenie routy stránky
- `--port`: Port na ladenie webu, predvolená hodnota `3000`
- `--host`: adresa hostiteľa, na ktorej sa počúva, predvolene `127.0.0.1`

### `dl`

Prvý krok – zostavenie: skompilovať adresár komponentov do samostatného adresára ESM, ktorý je čitateľný a nevyžaduje žiadne závislosti npm (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, zdieľaný runtime `_/` a `manifest.json`).

- `--ui-dir`：koreň adresára knižnice komponentov, predvolene `ui`
- `--from`: kód zdrojového jazyka, predvolene `zh`
- `--out`: výstupný adresár, predvolene `dist/dl`
- `--tran`: pred zostavením vykonať inkrementálny preklad pomocou `tran`, predvolene `false`

### `pub`

Druhý krok – zostavenie: prečíta sa iba výstupný adresár `dl` a vytvorí sa dvojitý publikačný balík s koreňovým adresárom obsahujúcim komprimovaný `<Comp>.js` (s vloženým CSS, odľahčeným a rozdeleným `svg/<hash>.js` a adresárom pre jednotlivé komponenty `i18n/<Comp>/<lang>.js`) a podadresár `dl/`.

- `--dl`：Prvý krok vytvorí výsledkový adresár, predvolene `dist/dl`
- --out: Adresár výstupu publikovaného balíka, predvolene `dist/pub`
- --name: názov balíčka pre generovaný `package.json`, predvolene `@webc.site/ui`
- --ver: určuje verziu balíčka; ak sa vynechá, načíta sa `package.json` z aktuálneho pracovného adresára alebo sa použije predvolená hodnota `0.1.0`

### `add <comp..>`

Z produktu `dl` z prvého kroku sa do cieľového adresára stiahnu všetky komponenty npm a prenesú sa ich závislosti, pričom sa neupravuje `package.json` hostiteľského projektu. Vo výstupnom adresári sa zároveň udržiava súbor `cache.csv`, ktorý chráni lokálne ručne upravené súbory (ak sa zistia lokálne úpravy, predvolene sa preskočia a neprečerpajú).

- `<comp..>`：Povinný polohový parameter, podporuje názvy komponentov (`Copy`), názvy balíkov s obmedzením (`@scope/pkg@ver/Comp`) alebo online adresy URL
- `--from, --src`: zdroj komponentu, podporuje názov npm balíka, lokálny priečinok alebo vzdialenú HTTP adresu, predvolene `@webc.site/ui`
- Cieľový adresár pre výstup, predvolene `src/ui`
- `--lang`：Určuje zoznam kódov jazykov, ktoré sa majú stiahnuť (pôvodný jazyk sa vždy zachová; pri vynechaní sa stiahnu všetky dostupné jazyky)
- `--force`: V prípade existencie lokálne upravených súborov ich vynútene prepíše, predvolená hodnota `false`

Komponenty s podporou viacerých jazykov používajú relatívny import závislosti `$i18n/_.js`. Príkaz `webc dl` skompiluje vstupný bod komponentu, pomocné moduly JS, na ktoré vstupný bod odkazuje, a makrá `$i18n` v súbore `default.js`. Príkaz `webc add` tento modul nainštaluje automaticky; pri samostatnej inštalácii použite `webc add '$i18n'`. Po zverejnení na CDN zodpovedá súboru `$i18n.js`.

### `site [mode]`

Režim zostavenia vyberete príkazmi `webc site app`, `webc site page` alebo `webc site s3`. Ak sa režim neuvádza, zostaví sa `page`. V rámci úložiska možno `webc site` nahradiť príkazom `bun site`.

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

- Režim `app` je vhodný pre mobilné WebView. Vstupný bod používa cestu v tvare `#/zh/doc/dev`. Údaje stránok, ukážky, položky a závislosti kódu sa zbalia do jediného JS súboru. Štýly sú vložené priamo do balíka a používajú sa systémové písma. Obchodné rozhrania naďalej poskytuje aplikácia.
- Režim `page` nasadí celý adresár `page/` do koreňa lokality. Každá cesta podľa predvolenia vytvorí súbor `index.html` v príslušnom adresári; po otvorení `/zh/doc/dev` je možné prečítať vopred renderovanú dokumentáciu. Vnútrolokálne presmerovania načítavajú JSON podľa potreby. Zachovajú sa chybová stránka 404, RSS, mapa lokality, ikony a balíky komponentov v adresári `/c/`.
- Režim `s3` najprv nahraje objekty v adresári `assets/` na samostatnú doménu zdrojov s príslušným `Content-Type` uvedeným v `mime.json` a následne zverejní adresár `www/`. Doména zdrojov musí povoľovať cross-origin načítavanie z hlavnej lokality a rozsah súborov cookie hlavnej lokality musí doménu zdrojov vylučovať. Súbory HTML a SEO zostanú na hlavnej lokalite.

Nastavenia zverejnenia sa zapisujú do `site/site.nt`. Pri prepnutí režimu sa odovzdá iba jeho názov.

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

- `out` je spoločný koreňový adresár výstupu pre všetky tri režimy. `ui_dir` určuje adresár knižnice komponentov a `from` zdrojový jazyk.
- `page.prefix` určuje cestu zdrojov, predvolená hodnota je `/a/`. Po zmene na `/static/` sa zdroje uložia aj do `page/static/`.
- Do `s3.prefix` uveďte doménu a cestu samostatnej domény zdrojov. Pred zverejnením nahraďte ukážkovú doménu. Nastavením `s3.extensionless` na `false` sa zachovajú pôvodné prípony jednotlivých typov súborov.
- V oboch webových režimoch možno nastavením `ext: .html` zachovať príponu stránok a nastavením `cdn_out` určiť samostatný adresár výstupu zdrojov. Výstupný adresár sa vyhodnocuje vzhľadom na pracovný adresár a počas zostavenia sa vymaže, preto použite osobitný adresár.
- Nastavením `tran: true` na najvyššej úrovni možno pred zostavením spustiť inkrementálny preklad; predvolene je vypnutý.

`publish` odkazuje na konfiguračný súbor JS v rovnakom adresári ako `site.nt`, ktorý sa načíta počas zostavenia. Nasledujúci príklad spôsobí, že Page zabalí závislosti a S3 načíta zadanú verziu `icode` z jsDelivr. Ak rovnaké mapovanie používa aj Page, pridajte do exportovaného objektu `page: { importmap }`.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Kľúče v `importmap` môžu presne zodpovedať modulom alebo pomocou predpony balíka končiacej sa znakom `/` zodpovedať podcestám. Hodnoty predponového mapovania musia tiež končiť znakom `/`. Ak sa mapovanie neuvádza, použije sa zabalenie lokálnych závislostí. Režim App vždy zabalí závislosti.
- Predvolene sa súbory iba uložia na disk. Ak ich chcete počas zostavenia nahrať, pridajte do konfiguračného objektu `s3` v JS metódu `async upload(key, buf, mime)`. Obsah `buf` sa zapisuje doslova do objektu zodpovedajúceho ceste `prefix + key` a `Content-Type` sa nastaví na `mime`. Nástroj na zostavenie čaká na dokončenie nahrávania; v prípade zlyhania musí vyvolať výnimku. Návratová hodnota sa nepoužíva pri určovaní názvu.
- Názov zdroja sa odvodzuje z hašu konečného obsahu. Nástroj na zostavenie najprv spracuje odkazované súbory, potom prepíše odkazy a vypočíta haš súbora vyššej úrovne. Ak sa pri rozdelení na časti vytvorí cyklus, zostavenie zlyhá a nástroj vypíše reťazec odkazov.

```sh
webc site app
webc site page --preview
webc site s3
```

- Parametre `--conf` alebo `-c` určujú konfiguračný súbor lokality; predvolene sa načíta `site/site.nt`.
- Parameter `--preview` po zostavení spustí službu náhľadu, ktorá počúva na adrese určenej nastaveniami `preview.host` a `preview.port`.

### `i18n`

Prehľadá všetky položky komponentov v adresári a zostaví jazykové balíky pre vývojový režim podľa komponentových modulov alebo pre produkčný režim podľa hashov obsahu.

- `--dir`: pole adresárov na prehľadávanie, predvolene `['ui']`
- `--from`: kód rezervného zdrojového jazyka, predvolene `zh`
- `--mode`: režim zostavenia, podporované hodnoty `prod` a `dev`, predvolene `prod`
- `--suffix`: prípona názvu produkčného balíka; po nastavení na prázdny reťazec sa použije iba meno s hashom, predvolene `.js`
- `--out`: lokálny výstupný adresár, predvolene `dist/i18n`
- `--s3`: nahrať produkčné jazykové balíky do objektového úložiska a vrátené odkazy zapísať do `lang_map`, predvolene `false`
- `--tran`: pred zostavením najprv zavolať `tran` na preklad položiek, predvolene `false`
- `--include-demo`: určuje, či zahrnúť položky z adresára `demo`, predvolene `false`

### `tran`

Najprv pomocou [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) overiť syntax jednovrstvových súborov `.nt` a interpolačné premenné, následne zavolať [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) na preklad položiek a dokumentácie.

- `--dir`: pole adresárov na preklad; ak je prázdne a existuje `i18n.nt`, postupuje sa podľa pravidiel konfiguračného súboru
- `-c, --conf`: určiť cestu ku konfiguračnému súboru úlohy
- `--from`: kód zdrojového jazyka, predvolene `zh`
- `-t, --to`: určiť pole kódov cieľových jazykov; podporuje sa oddelenie čiarkami alebo opakované zadanie parametra
- `--api-conf`: cesta ku konfiguračnému súboru rozhrania modelu (predvolene sa číta `I18N_API_CONF` alebo systémový konfiguračný adresár `i18n.site/api.nt`)
- `-j, --jobs`: celkový limit súbežnosti prekladu
- `--theirs`: pri existencii konfliktov Git uprednostniť stranu zlúčenia, predvolene `false`
- `--purge`: vymazať vyrovnávaciu pamäť prekladov v cieľovom adresári a ukončiť bez volania prekladateľského rozhrania, predvolene `false`
- `--check`: pred prekladom vykonať kontrolu štruktúry `.nt`; možno ju preskočiť pomocou `--no-check`, predvolene `true`
- `--plain`: nútiť výstup priebehu prekladu riadok po riadku; predvolene sa v termináli automaticky obnovuje ukazovateľ priebehu, predvolene `false`
- `--quiet`: zakázať výstup priebehu prekladu v reálnom čase, predvolene `false`
- `--retry`: Počet kôl automatického opakovania prekladu pri zlyhaní niektorých súborov, predvolene `3`

## Programové rozhranie

Moduly jednotlivých podpríkazov sa nachádzajú v adresári `@webc.site/cli/cmd/`. Predvolene exportovaná funkcia prijíma buď objekt možností, buď pozície argumentov; názvy parametrov zodpovedajú hadímu tvaru príslušných možností príkazového riadka.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` vytvorí adresár komponentu a vráti jeho absolútnu cestu.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })` – predvolene `comp` je prázdny, `port` je `3000` a `host` je `127.0.0.1`. Vracia `{ web, url }`; pri režime celej lokality navyše vrátí normalizovaný `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` – predvolený výstup je `dist/dl`, vracia `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` – predvolene načíta `dist/dl`, výstup do `dist/pub`, názov balíka `@webc.site/ui`, vracia `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`, predvolený zdroj `@webc.site/ui`, výstup `src/ui`. `fetchFn` možno nahradiť vlastnou funkciou sieťových požiadaviek a `cdn_li` určuje zoznam hostiteľov CDN. Funkcia vracia `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, predvolene skenuje `['ui']`, používa režim `prod` a výstup `dist/i18n`, vracia `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Ak je `clear` pravdivé, vracia `{ cleared }`, inak vracia výsledky prekladu SDK. `on_progress(ev)` prijíma udalosti o priebehu, ktoré obsahujú polia `kind`, `done`, `total`, `hit`, `fail`, `out` a `msg`. Modul tiež exportuje `progressRender(plain, out)`, ktorý vracia volanie na vykreslenie priebehu.
- `cmd/site.js`: `site(cwd)` vracia úlohu zostavenia webu s nakonfigurovanými volaniami na preklad a publikovanie komponentov; ďalej možno nastavenia reťaziť a zavolať `build()`.

Predvolené hodnoty možností sú sústredené v súbore `@webc.site/cli/const.js` a zahŕňajú `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` a `DEFAULT_RETRY`.

## Konfiguračné súbory

### Konfigurácia prekladateľských úloh `i18n.nt`

Pri spustení `webc tran` bez uvedenia `--dir` sa v pracovnom adresári vyhľadá `i18n.nt`:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: cesta k adresáru `i18n` na prehľadávanie alebo šablóna so zástupnými znakmi
- `from`: kód zdrojového jazyka
- `to`: zoznam kódov cieľových jazykov; po vynechaní sa prekladá do všetkých podporovaných jazykov

Konfiguráciu rozhrania modelu `api.nt`, terminologickú databázu `i18n.term.nt` a mechanizmus vyrovnávacej pamäte prekladu jednotne spravuje [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Premenné prostredia pre nahrávanie do objektového úložiska

Pri spustení príkazu `webc i18n --s3` sa jazykové balíčky podľa ich obsahového hašu nahrávajú pomocou [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). Možnosť `--suffix` určuje, či sa objekty zapisujú s príponou, alebo bez nej.
