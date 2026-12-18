# @webc.site/cli

Nástroj příkazového řádku `webc` slouží ke generování základní struktury komponent, ladění s hot reload, dvoukrokovému sestavování samostatných webových komponent, stahování a instalaci komponent bez npm, překladu a kompilaci do více jazyků i sestavování statických prezentačních webů.

Každý podpříkaz je exportován také jako modul podle cesty a lze ho programově volat ve skriptech Node nebo Bun.

## Instalace

Instalace globálního příkazového nástroje (vyžaduje předchozí instalaci [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Použití

Vytvoření a náhled jedné komponenty nebo celé výukové prezentace:

```sh
# Vygeneruje komponentu, styly, textové položky a ukázkovou šablonu v ui/Alert
webc new Alert

# Spustí vývojový server celé knihovny prezentací
webc dev

# Spuštění ladicího serveru pro jednu komponentu
webc dev Copy
```

Spusťte `webc add api` a nainstalujte výchozí nastavení pro požadavky na webstránku, ověřovací kódy a přihlašovací vyskakovací okna. Každý modul zapojený do inicializace si ponechá vlastní soubor `default.js`. Při opakované instalaci po místních úpravách se tyto změny zachovají. Použití `--force` místní úpravy přepíše. Podrobnosti najdete v části [Celková inicializace](https://webc.site/zh/ui/api).

Ve dvou krocích sestavte samostatnou komponentu a stáhněte ji do cílového adresáře.

```sh
# Krok 1: Sestaví adresář ui/ do čitelných, relativních cest a stahovatelných komponent bez npm závislostí (dist/dl)
webc dl

# Krok 2: Z adresáře dist/dl vygeneruje komprimované artefakty pro publikaci na CDN/npm s podporou importu přes online URL (dist/pub)
webc pub

# Stáhne Copy a její závislé komponenty ze výchozího npm CDN do src/ui (bez změny package.json)
webc add Copy

# Stáhne pouze zadané jazyky a umožňuje přizpůsobit zdroj nebo výstupní adresář
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Přeložte a sestavte prezentační web nebo jazykové balíčky:

```sh
# Ověří syntaxi .nt a provede inkrementální překlad přes @i18n.site/sdk
webc tran

# Kompilace jazykových balíčků pouze do dist/i18n
webc i18n

# Sestaví samostatný prezentační web (současně exportuje online balíčky komponent /c/ a ukázkové jazykové balíčky načítané líně podle komponent); lze spustit místní náhled
webc site --preview
```

## Parametry příkazového řádku

### `new <name>`

Ve zadaném adresáři komponenty vygeneruje základní strukturu čistě funkcionální komponenty a současně vytvoří soubory `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` a `demo/i18n/<from>/_.nt`.

- `<name>`: Povinný poziční parametr – název komponenty
- `--ui-dir`: Kořenový adresář knihovny komponent, výchozí `ui`
- `--from`: Kód zdrojového jazyka, výchozí `zh`

### `dev [comp]`

Spustí izolované ladění jedné komponenty nebo vývojový server prezentačního webu.

- `[comp]`: Volitelný název komponenty; při vynechání se spustí služba celého webu
- `--ui-dir`: Kořenový adresář knihovny komponent, výchozí `ui`
- `--site-dir`: Adresář zdrojového kódu prezentace, výchozí `site`
- `--conf, -c`: cesta ke konfiguračnímu souboru webu, ve výchozím nastavení se načítá `<site-dir>/site.nt`
- `--from`: Kód zdrojového jazyka, výchozí `zh`
- `--ext`: přepíše příponu tras webu
- `--port`：Port pro webové ladění, výchozí hodnota `3000`
- `--host`: Adresa hostitele naslouchání, výchozí `127.0.0.1`

### `dl`

Sestavení prvního kroku: Sestaví adresář komponent do čitelného, samostatného ESM adresáře bez npm závislostí (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, sdílený runtime `_/` a `manifest.json`).

- `--ui-dir`: Kořenový adresář knihovny komponent, výchozí `ui`
- `--from`: Kód zdrojového jazyka, výchozí `zh`
- `--out`: Výstupní adresář, výchozí `dist/dl`
- `--tran`: Před sestavením spustí inkrementální překlad `tran`, výchozí `false`

### `pub`

Sestavení druhého kroku: Čte pouze výstupní adresář `dl` a vygeneruje dvouvýstupní publikovatelný balíček s komprimovaným `<Comp>.js` v kořenovém adresáři (inlinované CSS, deduplikované rozdělení `svg/<hash>.js`, adresář jedné komponenty `i18n/<Comp>/<lang>.js`) a podadresářem `dl/`.

- `--dl`: Adresář výsledku sestavení prvního kroku, výchozí `dist/dl`
- `--out`: Výstupní adresář publikovaného balíčku, výchozí `dist/pub`
- `--name`: Název balíčku v generovaném `package.json`, výchozí `@webc.site/ui`
- `--ver`: Určuje číslo verze balíčku; při vynechání se přečte z `package.json` aktuálního pracovního adresáře nebo se použije `0.1.0`

### `add <comp..>`

Stáhne komponenty bez npm a přenosné závislosti z artefaktů `dl` prvního kroku do cílového adresáře, nemění hostitelský `package.json` a v výstupním adresáři spravuje `cache.csv` pro ochranu souborů upravených místně (při zjištění místních úprav se výchozí chování vynechá, nepřepíše).

- `<comp..>`: Povinný poziční parametr, podporuje název komponenty (`Copy`), omezený název balíčku (`@scope/pkg@ver/Comp`) nebo online URL
- `--from, --src`: zdroj komponent, podporuje název balíčku npm, místní adresář nebo vzdálenou adresu HTTP, výchozí hodnota je `@webc.site/ui`
- `-o, --out`: Cílový zapisovací adresář, výchozí `src/ui`
- `--lang`: Seznam kódů jazyků ke stažení (zdrojový jazyk náhrady se vždy zachovává; při vynechání se stáhne všechny dostupné jazyky)
- `--force`: Nutně přepíše místně upravené soubory, výchozí `false`

Komponenty podporující více jazyků budou relativním importem záviset na `$i18n/_.js`. Příkaz `webc dl` kompiluje vstupní body komponent, pomocné moduly JS, na které vstup odkazuje, a makro `$i18n` v souboru `default.js`. Příkaz `webc add` tento modul nainstaluje automaticky; při samostatné instalaci použijte `webc add '$i18n'`. Po zveřejnění na CDN odpovídá soubor `$i18n.js`.

### `site [mode]`

Pro výběr režimu sestavení použijte `webc site app`, `webc site page` nebo `webc site s3`. Pokud žádný režim neuvedete, sestaví se `page`. V rámci úložiště lze `webc site` nahradit příkazem `bun site`.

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

- Režim `app` je vhodný pro mobilní WebView. Vstupní body používají cesty ve tvaru `#/zh/doc/dev`. Data stránek, ukázky, slovníkové položky i závislosti kódu se zabalí do jednoho souboru JS. Styly jsou vložené přímo do balíčku a používají systémová písma. Obchodní rozhraní nadále poskytuje aplikace.
- Režim `page` nasadí celý adresář `page/` do kořenového adresáře webu. Pro každou cestu se ve výchozím nastavení vytvoří soubor `index.html` v odpovídajícím podadresáři; přístupem k `/zh/doc/dev` lze zobrazit předrenderovanou dokumentaci. Vnitřní odkazy načítají soubory JSON podle potřeby. Zachovány jsou chybová stránka 404, RSS, mapa webu, ikony a balíček komponent `/c/`.
- Režim `s3` nejprve nahraje objekty z adresáře `assets/` na samostatnou doménu zdrojů podle hodnot Content-Type uvedených v `mime.json` a poté zveřejní adresář `www/`. Doména zdrojů musí umožňovat cross-origin přístup z hlavní domény a rozsah cookie hlavní domény musí doménu zdrojů vylučovat. Soubory HTML a SEO zůstanou na hlavní doméně.

Nastavení zveřejnění zapište do `site/site.nt`. Při přepínání režimů stačí předat název režimu.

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

- `out` je společný kořenový výstupní adresář všech tří režimů. `ui_dir` určuje adresář knihovny komponent a `from` výchozí jazyk.
- `page.prefix` určuje cestu ke zdrojům, její výchozí hodnota je `/a/`. Po změně na `/static/` se zdroje rovněž uloží do `page/static/`.
- Do `s3.prefix` zadejte doménu a cestu samostatné domény zdrojů. Před zveřejněním nahraďte ukázkovou doménu. Nastavení `s3.extensionless` na `false` zachová původní přípony jednotlivých typů souborů.
- U obou webových režimů lze nastavením `ext: .html` zachovat příponu stránek a pomocí `cdn_out` určit samostatný výstupní adresář pro zdroje. Výstupní adresář se vyhodnocuje relativně k pracovnímu adresáři a během sestavení se vymaže, proto použijte vyhrazený adresář.
- Nastavení `tran: true` na nejvyšší úrovni spustí před sestavením inkrementální překlad, který je ve výchozím nastavení vypnutý.

`publish` odkazuje na konfigurační soubor JS ve stejném adresáři jako `site.nt` a načítá se během sestavení. Následující příklad způsobí, že Page zabalí závislosti a S3 načte z jsDelivr určenou verzi `icode`. Pokud stejné mapování použije i Page, přidejte do exportovaného objektu `page: { importmap }`.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Klíče v `importmap` mohou přesně odpovídat modulům nebo pomocí předpony balíčku končící na `/` odpovídat podcestám. Hodnoty mapování předpon rovněž musí končit na `/`. Při vynechání mapování se použije místní závislost. App vždy zabalí závislosti.
- Ve výchozím nastavení se soubory pouze ukládají na disk. Chcete-li je během sestavení nahrávat, rozšiřte konfiguraci JS o `s3` s funkcí `async upload(key, buf, mime)`. Soubor `buf` zapište beze změny do objektu odpovídajícího cestě `prefix + key` a nastavte Content-Type na `mime`. Sestavovač čeká na dokončení nahrávání; při selhání musí vyvolat výjimku. Vrácená hodnota se nepoužije při vytváření názvů.
- Názvy zdrojů se odvozují z hashe konečného obsahu. Sestavovač nejprve zpracuje odkazované soubory, poté přepíše odkazy a vypočítá hash nadřazených souborů. Pokud se při rozdělení do bloků vytvoří cyklus, sestavení selže a uvede řetězec odkazů.

```sh
webc site app
webc site page --preview
webc site s3
```

- Příkazem `--conf` nebo `-c` určete konfigurační soubor webu; ve výchozím nastavení se načítá `site/site.nt`.
- Příkaz `--preview` po sestavení spustí prohlížečovací službu, jejíž naslouchací adresu určují `preview.host` a `preview.port`.

### `i18n`

Prohledá všechny slovníkové položky komponent v adresáři a sestaví jazykové balíčky – ve vývojovém režimu modulově podle komponenty, v produkčním režimu agregované dle obsahového hash.

- `--dir`: Pole adresářů pro prohledání, výchozí `['ui']`
- `--from`: Kód zdrojového jazyka náhrady, výchozí `zh`
- `--mode`: Režim kompilace, podporuje `prod` a `dev`, výchozí `prod`
- `--suffix`: Sufix názvu souboru produkčního balíčku, při nastavení prázdného řetězce se vyvede holý hash název, výchozí `.js`
- `--out`: Lokální výstupní adresář, výchozí `dist/i18n`
- `--s3`: Nahraje produkční jazykové balíčky do objektového úložiště a vracený odkaz zapíše do `lang_map`, výchozí `false`
- `--tran`: Před kompilací zavolá `tran` pro překlad slovních položek, výchozí `false`
- `--include-demo`: Zahrnutí slovních položek z adresáře `demo`, výchozí `false`

### `tran`

Nejprve ověří syntaxi jednoúrovňového `.nt` a interpolační proměnné pomocí [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), poté zavolá [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) pro překlad slovních položek a dokumentace.

- `--dir`: Pole adresářů pro překlad; při vyprazdění a existenci `i18n.nt` se provede podle pravidel konfiguračního souboru
- `-c, --conf`: Určuje cestu ke konfiguračnímu souboru úlohy
- `--from`: Kód zdrojového jazyka, výchozí `zh`
- `-t, --to`: Určuje pole kódů cílových jazyků, podporuje oddělení čárkou nebo opakované předání parametrů
- `--api-conf`: Cesta ke konfiguračnímu souboru rozhraní modelu (výchozí: čte `I18N_API_CONF` nebo systémový konfigurační adresář `i18n.site/api.nt`)
- `-j, --jobs`: Globální horní limit souběžnosti překladu
- `--theirs`: Při existenci Git konfliktových značek upřednostňuje stranu sloučení, výchozí `false`
- `--purge`: Vymaže mezipaměť překladů v cílovém adresáři a ukončí, bez vyžádání přkladového rozhraní, výchozí `false`
- `--check`: Před překladem provede ověření struktury `.nt`, lze přeskočit pomocí `--no-check`, výchozí `true`
- `--plain`: Donutia na výpis pokroku překladu po jednotlivých řádcích. Ve výchozím nastavení se ukazatel průběhu automaticky obnovuje v terminálu. Výchozí hodnota: `false`
- `--quiet`: vypne výstup průběhu překladu v reálném čase, výchozí hodnota `false`
- `--retry`：Počet kol automatického opakování překladu při selhání některých souborů, výchozí `3`

## Programovací rozhraní

Moduly jednotlivých podpříkazů se nacházejí v adresáři `@webc.site/cli/cmd/`. Výchozí exportované funkce přijímají buď objekt s možnostmi, nebo parametry podle pozice; názvy parametrů odpovídají příslušným možnostem příkazového řádku v notaci snake_case.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` vytvoří adresář komponenty a vrátí jeho absolutní cestu.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`. Výchozí hodnoty: `comp` prázdné, `port` `3000`, `host` `127.0.0.1`. Vrací `{ web, url }`; v režimu celého webu navíc obsahuje normalizovaný `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`. Výchozí výstup `dist/dl`, vrací `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`. Výchozí vstup `dist/dl`, výstup `dist/pub`, název balíčku `@webc.site/ui`, vrací `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`. Výchozí zdroj `@webc.site/ui`, výstup `src/ui`. `fetchFn` slouží k nahrazení síťových požadavků, `cdn_li` určuje seznam hostitelů CDN. Vrací `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`. Výchozí skenování `['ui']`, režim `prod`, výstup `dist/i18n`, vrací `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Je-li `clear` pravdivé, vrací `{ cleared }`; jinak vrací výsledek překladu SDK. `on_progress(ev)` přijímá události o průběhu, jejichž pole zahrnují `kind`, `done`, `total`, `hit`, `fail`, `out` a `msg`. Modul dále exportuje `progressRender(plain, out)`, které vrací zpětné volání pro vykreslování průběhu.
- `cmd/site.js`: `site(cwd)` vrací úlohu sestavení webu s nakonfigurovanými zpětnými voláními pro překlad i zveřejnění komponent. Úlohu lze dále nastavovat řetězením a následně zavolat `build()`.

Výchozí hodnoty možností jsou soustředěny v souboru `@webc.site/cli/const.js`. Patří mezi ně `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` a `DEFAULT_RETRY`.

## Konfigurační soubory

### Konfigurace přkladové úlohy `i18n.nt`

Při spuštění `webc tran` bez zadání `--dir` se v pracovním adresáři vyhledá `i18n.nt`:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Cesta nebo wildcard vzor adresáře `i18n` k prohledání
- `from`: Kód zdrojového jazyka
- `to`: Seznam kódů cílových jazyků; při vynechání se překládá do všech podporovaných jazyků

Konfigurace rozhraní modelu `api.nt`, slovník pojmů `i18n.term.nt` a mechanismus mezipaměti překladu jsou jednotně spravovány přes [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Proměnné prostředí pro nahrávání do objektového úložiště

Při spuštění `webc i18n --s3` se jazykové balíčky pomocí [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) nahrají podle hashe obsahu. Příkazem `--suffix` určíte, zda se uloží do objektů s příponou, nebo do objektů bez přípony.
