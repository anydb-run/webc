# @webc.site/cli

Príkazový nástroj `webc` zodpovedný za generovanie kostry komponentov, ladenie s hot-reload, dvojstupňové vytváranie nezávislých webových komponentov, synchronizáciu komponentov prostredníctvom Gitu a relatívnych symbolických odkazov, kompiláciu viacjazyčných prekladov a vytváranie statickej výstavnej stránky.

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

Dvojstupňové vytváranie nezávislého komponentu alebo synchronizácia komponentov so symbolickými odkazmi z repozitára `webc` v rodičovskom adresári.

```sh
# Prvý krok: kompilácia ui/ na stiahnuteľný komponent s čitateľným obsahom, relatívnymi cestami a bez závislostí npm (dist/dl)
webc dl

# Druhý krok: z dist/dl vygenerovanie komprimovaných výstupov určených na zverejnenie na CDN/npm a výstupov umožňujúcich online import cez URL (dist/pub)
webc pub

# V rodičovskom adresári sklonuje alebo aktualizuje ../webc, skenuje referencie projektu a vytvorí relatívne symbolické odkazy na komponenty a ich transitívne závislosti do ext/webc
webc add

# Explicitne vytvorí symbolický odkaz na daný komponent, alebo preskočí git pull a opäť použije lokálne repozitár
webc add Copy --no-pull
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

Veľkosť prvého písmena určuje typ scaffoldu. Existujúce adresáre sa neprepíšu.

- `webc new motionCurve` používa lowerCamelCase a vygeneruje vstup len pre skript `_.js` a zatiaľ nepublikovaný `i18n/<from>/README.md`.
- `webc new Alert` používa UpperCamelCase a vygeneruje vstup komponentu, štýly, dokumentáciu, komponentové položky a samostatné demo.

- `<name>`: povinný pozičný parameter, názov komponentu
- `--ui-dir`: koreňový priečinok knižnice komponentov, predvolene `ui`
- `--from`: kód zdrojového jazyka, predvolene `zh`
- `--cat`: Názov kategórie zapísaný do `site/compGroup.js` (lower camelCase sa predvolene priradí do `cat_js`)

### `check`

Unifikovane vykonáva kontrolu jednotiek štýlov, strážku statických konvencií repozitára, overenie symbolického prepojenia `ext/webc` (ak existuje, overuje sa podľa rodičovského priečinok `../webc/ui`) a `knip`. V prípade chyby sa ukončí s nenulovým kódom.

### `dev [comp]`

Spustí izolované ladenie jednotlivého komponentu alebo vývojový server výstavníckej stránky.

- `[comp]`：Voliteľný názov komponentu; ak sa vynechá, spustí sa služba zobrazovania celého webu
- --ui-dir：koreň adresára knižnice komponentov, predvolene `ui`
- `--site-dir`: adresár zdrojového kódu prezentačnej stránky, predvolene `site`
- `--conf, -c`: cesta k konfiguračnému súboru stránky, predvolene číta `<site-dir>/site.nt`
- --from：kód zdrojového jazyka, predvolene `zh`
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

### `add [comp..]`

V rodičovskom adresári hostiteľského projektu automaticky klonuje alebo fast-forward aktualizuje repozitár `webc` (predvolene `../webc`), po preskenovaní zdrojového kódu projektu a vstavaných zobrazení povolených v `site.nt` vytvorí relatívne symbolické odkazy na potrebné komponenty a ich transitívne závislosti do `ext/webc`. Ak má pracovná oblasť necommitnuté zmeny alebo je offline, ponechá lokálnu kópiu a pokračuje v synchronizácii symbolických odkazov.

- `[comp..]`: voliteľné pozičné parametre; pri vynechaní sa automaticky skenujú referencie projektu, pri zadaní sa vytvoria symbolické odkazy na zadané komponenty a ich transitívne závislosti
- `--ext, --out`: cieľový adresár externých komponentov, predvolene `ext/webc`
- `--from`: priamo určí lokálny adresár `ui`, preskočí `git clone` a `git pull`
- `--repo`: adresa Git repozitára použitá pri klonovaní `webc`, predvolene `https://atomgit.com/anydb/webc.git`
- `--site-dir`: adresár konfigurácie a vstupného bodu stránky na skenovanie povolených vstavaných zobrazení, predvolene `site`
- `--pull` / `--no-pull`: či vykonať `git pull`, keď v rodičovskom adresári už existuje repozitár `webc`, predvolene `true`
- `--list`: vypíše komponenty prepojené symbolickými odkazmi a ich stav
- `--check`: overí, či neexistujú zavesené, nesprávne alebo kolízne symbolické odkazy; pri chybe skončí s nenulovým stavom
- `--prune`: vyčistí symbolické odkazy, na ktoré už neodkazuje zdrojový kód projektu ani transitívne závislosti

Komponenty s viacjazyčnou podporou závisia prostredníctvom relatívneho importu od `$i18n/_.js`. `webc dl` skompiluje vstupný bod komponentu, pomocné JS moduly, na ktoré vstupný bod odkazuje, a makro `$i18n` v `default.js`. `webc add` automaticky prepojí tento modul a jeho transitívne závislosti; pri samostatnom prepojení použite `webc add '$i18n'`, po publikovaní na CDN tomu zodpovedá `$i18n.js`.

### `site [mode]`

Režim zostavenia vyberete príkazmi `webc site app`, `webc site page` alebo `webc site s3`. Ak sa režim neuvádza, zostaví sa `page`. V rámci úložiska možno `webc site` nahradiť príkazom `bun site`.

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

- Režim `app` je vhodný pre mobilné WebView. Vstupný bod používa cestu v tvare `#/zh/doc/dev`. Údaje stránok, ukážky, položky a závislosti kódu sa zbalia do jediného JS súboru. Štýly sú vložené priamo do balíka a používajú sa systémové písma. Obchodné rozhrania naďalej poskytuje aplikácia.
- `page` nasadí celý priečinok `page/` do koreňového adresára webu. Server musí mapovať `/zh/doc/dev` na `/zh/doc/dev.html`. Interné presmerovania načítavajú JSON podľa potreby. Zachovajte chybu 404, RSS, mapu webu, ikony a komponenty v priečinku `/c/`.
- `s3` sa buduje výhradne v pamäti. Zdrojová doména poskytuje hashované zdroje aj obsah súbora `<hash>.md`, hlavný web poskytuje webové stránky, indexy a sitemap. Zdrojová doména musí hlavnému webu povoliť čítanie naprieč doménami. Titulná stránka používa `index.html`, ostatné stránky priamo používajú kľúče objektov, napr. `zh`, `zh/doc/dev`. Staré odkazy `/zh/` sa presmerujú pomocou 301 na `/zh` so zachovaním parametrov dotazu.

Oba online režimy zverejnia v koreni webu súbory [llms.txt](https://llmstxt.org/) a `sitemap.xml`. Model si vyberie jazyk z `/llms.txt` a následne vyhľadá príslušný Markdown obsah v `/zh/llms.txt`. Vyhľadávačom stačí odovzdať `/sitemap.xml`, ktorý obsahuje gzipované časti pre jednotlivé jazyky. Adresa obsahu pre `page` má tvar `/zh/doc/dev.md`, adresa obsahu pre `s3` sa skladá z `s3.prefix` a názvu súboru. Uistite sa, že je obsah verejne čitateľný.

Nastavenia zverejnenia zapíšte do `site/site.nt`, pričom `url` sa používa na generovanie štandardných adries a absolútnych odkazov v indexe.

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

- `out` určuje koreňový výstupný adresár pre `page` a `app`. `from` určuje zdrojový jazyk používaný pri skenovaní stránok a preklade.
- `lang.default` je jazyk používaný, keď jazyk návštevníka nebol rozpoznaný, predvolene `en`; musí ísť o jazyk podporovaný stránkou; `lang.order` určuje poradie priorít v jazykovom menu.
- Ak preklad už zverejnenej stránky chýba, je prázdny alebo je označený ako koncept, zostavenie jednorazovo vypíše všetky chýbajúce položky a ponechá predchádzajúci priečinok so zverejneným obsahom.
- `page.prefix` určuje cestu zdrojov, predvolená hodnota je `/a/`. Po zmene na `/static/` sa zdroje uložia aj do `page/static/`.
- Do `s3.prefix` uveďte doménu a cestu samostatnej domény zdrojov. Pred zverejnením nahraďte ukážkovú doménu. Nastavením `s3.extensionless` na `false` sa zachovajú pôvodné prípony jednotlivých typov súborov.
- `page` možno nastaviť tak, aby pomocou `cdn_out` určoval samostatný výstupný adresár zdrojov. Výstupný adresár sa vyhodnocuje vzhľadom na pracovný adresár a počas budovania sa vymaže, preto používajte samostatný adresár.
- Nastavením `tran: true` na najvyššej úrovni možno pred lokálnym budovaním spustiť inkrementálny preklad. Režim S3 načítava iba existujúce preklady.

`publish.js` a `site.nt` sa nachádzajú v rovnakom adresári a načítajú sa pri budovaní. Nasledujúci príklad zabezpečí, že Page zabuduje závislosti, a umožní S3 načítať zadanú verziu `lang` z jsDelivr. Ak Page tiež používa rovnaké mapovanie, pridajte do exportovaného objektu `page: { importmap }`.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Kľúče v `importmap` môžu presne zodpovedať modulom alebo pomocou predpony balíka končiacej sa znakom `/` zodpovedať podcestám. Hodnoty predponového mapovania musia tiež končiť znakom `/`. Ak sa mapovanie neuvádza, použije sa zabalenie lokálnych závislostí. Režim App vždy zabalí závislosti.
- V súbore `publish.js` nastavte `s3.publish(assets, pages)`. Buildér v pamäti zozbiera kompletný manifest a počká na dokončenie callbacku publikácie. Obe množiny objektov používajú ako kľúče cesty a ako hodnoty `[Buffer, MIME typ]`. Ak nie je nastavený callback, vykoná sa len build.
- S3 generuje a komprimuje HTML podľa jazyka. Stránky načítavajú štýly, import mapy a biznis skripty prostredníctvom pevného `/B.js`. Viacejazyčné odkazy sa zapíšu do site mapy.
- Pri zverejňovaní nastavte `Content-Type` podľa typu objektu. Najprv nahrajte zdroj s hashom. Pri prvom pripojení najprv napíšte `B.js`, potom bežnú stránku a domovskú stránku. Pri neskoršom zverejnení po domovskej stránke prepnite `B.js`. Pre `/B.js` nastavte `Cache-Control: no-store` a zabezpečte, aby CDN aj pracovné vlákna služby obišli vyrovnávaciu pamäť.
- `webc site s3 --preview` slúži stránky a statické aktíva priamo z pamäte a preskočí callback publikácie. Okrem koreňovej cesty sa adresy s koncovou lomkou presmerujú kódom 301 na adresu bez koncovej lomky, pričom sa zachovajú query parametre.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`. Predvolene je `comp` prázdny, `port` má hodnotu `3000` a `host` hodnotu `127.0.0.1`. Funkcia vracia `{ web, url }`, pričom režim celého webu obsahuje aj normalizovaný `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` – predvolený výstup je `dist/dl`, vracia `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` – predvolene načíta `dist/dl`, výstup do `dist/pub`, názov balíka `@webc.site/ui`, vracia `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, sklonuje alebo potiahne repozitár `webc` v rodičovskom adresári a vytvorí relatívne symbolické odkazy na komponenty a transitívne závislosti, vráti `{ created, skipped, repo, action }`; zároveň exportuje `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` a stavové konštanty `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, predvolene skenuje `['ui']`, používa režim `prod` a výstup `dist/i18n`, vracia `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Ak je `clear` pravdivé, vracia `{ cleared }`, inak vracia výsledky prekladu SDK. `on_progress(ev)` prijíma udalosti o priebehu, ktoré obsahujú polia `kind`, `done`, `total`, `hit`, `fail`, `out` a `msg`. Modul tiež exportuje `progressRender(plain, out)`, ktorý vracia volanie na vykreslenie priebehu.
- `cmd/site.js`: `site(cwd)` vracia úlohu zostavenia webu s nakonfigurovanými volaniami na preklad a publikovanie komponentov; ďalej možno nastavenia reťaziť a zavolať `build()`.

Predvolené hodnoty možností sú sústredené v `@webc.site/cli/const.js`, vrátane `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` a `DEFAULT_RETRY`.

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
