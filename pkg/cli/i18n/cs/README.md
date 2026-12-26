# @webc.site/cli

`webc` – nástroj příkazového řádku pro generování šablon komponent, ladění s teplými aktualizacemi, dvoustupňovou stavbu nezávislých web komponent, synchronizaci komponent pomocí Git a symbolických odkazů s relativními cestami, kompilaci vícejazyčných překladů i stavbu statických prezentujících webů.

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

Dvoustupňová stavba nezávislých komponent, nebo synchronizace komponent se symbolickými odkazy z repozitáře `webc` v rodičovském adresáři.

```sh
# Krok 1: Sestaví adresář ui/ do čitelných, relativních cest a stahovatelných komponent bez npm závislostí (dist/dl)
webc dl

# Krok 2: Z adresáře dist/dl vygeneruje komprimované artefakty pro publikaci na CDN/npm s podporou importu přes online URL (dist/pub)
webc pub

# V rodičovském adresáři klonuje nebo aktualizuje ../webc, prohledá odkazy projektu a vytvoří symbolické odkazy na komponenty a jejich přenosné závislosti do ext/webc
webc add

# Vytvoří symbolický odkaz na zadanou komponentu, nebo přeskočí git pull a využije lokální repozitář
webc add Copy --no-pull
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

Počáteční písmeno určuje typ kostry. Existující adresáře se nepřepíší.

- `webc new motionCurve` používá konvenci camelCase, generuje čistě skriptový vstupní bod `_.js` a soubor `i18n/<from>/README.md` s odloženou publikací.
- `webc new Alert` používá konvenci PascalCase, generuje vstupní bod komponenty, styly, dokumentaci, položku slovníku komponenty a samostatnou ukázku.

- `<name>`: Povinný poziční parametr – název komponenty
- `--ui-dir`: Kořenový adresář knihovny komponent, výchozí `ui`
- `--from`: Kód zdrojového jazyka, výchozí `zh`
- `--cat`: Název kategorie zapisovaný do `site/compGroup.js` (malý camelCase, výchozí hodnota `cat_js`)

### `check`

Sjednoceně provede kontrolu jednotek stylu, strážce statických norem repozitáře, validaci symbolického odkazu `ext/webc` (při existenci validace podle rodičovského adresáře `../webc/ui`) a `knip`. V případě výjimky ukončí s nenulovým stavem.

### `dev [comp]`

Spustí izolované ladění jedné komponenty nebo vývojový server prezentačního webu.

- `[comp]`: Volitelný název komponenty; při vynechání se spustí služba celého webu
- `--ui-dir`: Kořenový adresář knihovny komponent, výchozí `ui`
- `--site-dir`: Adresář zdrojového kódu prezentace, výchozí `site`
- `--conf, -c`: cesta ke konfiguračnímu souboru webu, ve výchozím nastavení se načítá `<site-dir>/site.nt`
- `--from`: Kód zdrojového jazyka, výchozí `zh`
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

### `add [comp..]`

Automaticky klonuje nebo provede fast-forward pull repozitáře `webc` (výchozí `../webc`) v rodičovském adresáři hostitelského projektu. Po prohledání zdrojového kódu projektu a vestavěných pohledů aktivovaných v `site.nt` vytvoří relativní symbolické odkazy na požadované komponenty a jejich přenosné závislosti do `ext/webc`. Pokud pracovní oblast obsahuje nespoleněné změny nebo je offline, zachová lokální kopii a pokračuje v synchronizaci symbolických odkazů.

- `[comp..]`: volitelný poziční argument; pokud je vynechan, automaticky prohledá odkazy projektu; pokud je zadán, vytvoří symbolické odkazy na dané komponenty a jejich přenosné závislosti
- `--ext, --out`: cílový adresář externích komponent, výchozí `ext/webc`
- `--from`: přímo určí lokální adresář `ui`, přeskočí `git clone` i `git pull`
- `--repo`: adresa Git repozitáře použitá při klonování `webc`, výchozí `https://atomgit.com/anydb/webc.git`
- `--site-dir`: adresář pro prohledání konfigurace webu se zapnutými vestavěnými pohledy a vstupní bod, výchozí `site`
- `--pull` / `--no-pull`: zda vykonat `git pull`, pokud v rodičovském adresáři již existuje repozitář `webc`, výchozí `true`
- `--list`: vypíše seznam komponent se symbolickými odkazy a jejich stav
- `--check`: ověří, zda neexistují visuté, chybné nebo kolizující symbolické odkazy; při anomálii ukončí s nenulovým stavem
- `--prune`: odstraní symbolické odkazy, které již nejsou referencovány zdrojovým kódem projektu ani přenosnými závislostmi

Komponenty využívající více jazyků mají relativní import závislost na `$i18n/_.js`. Příkaz `webc dl` zkompiluje vstupní bod komponenty, pomocné JS moduly referencované vstupem a makro `$i18n` v `default.js`. `webc add` automaticky propojí tento modul a jeho přenosné závislosti; pro samostatné propojení použijte `webc add '$i18n'`, po zveřejnění na CDN odpovídá `$i18n.js`.

### `site [mode]`

Pro výběr režimu sestavení použijte `webc site app`, `webc site page` nebo `webc site s3`. Pokud žádný režim neuvedete, sestaví se `page`. V rámci úložiště lze `webc site` nahradit příkazem `bun site`.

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

- Režim `app` je vhodný pro mobilní WebView. Vstupní body používají cesty ve tvaru `#/zh/doc/dev`. Data stránek, ukázky, slovníkové položky i závislosti kódu se zabalí do jednoho souboru JS. Styly jsou vložené přímo do balíčku a používají systémová písma. Obchodní rozhraní nadále poskytuje aplikace.
- `page` nasadí celý adresář `page/` do kořene webu. Server musí mapovat `/zh/doc/dev` na `/zh/doc/dev.html`. Interní odkazy načítají JSON na vyžádání. Zachovají se stránka 404, RSS, mapa webu, ikony i komponentový balík `/c/`.
- `s3` se sestavuje pouze v paměti. Doména pro zdroje poskytuje hasované assety a obsah `<hash>.md`, hlavní web poskytuje webové stránky, index a mapu webu. Doména pro zdroje musí povolit přístup napříč doménami z hlavního webu. Úvodní stránka používá `index.html`, ostatní stránky přímo používají klíče objektů, např. `zh`, `zh/doc/dev`. Staré odkazy `/zh/` se přesměrují na `/zh` přesměrováním 301 s zachováním parametrů dotazu.

Oba online režimy zveřejní ve kořenu webu [llms.txt](https://llmstxt.org/) a `sitemap.xml`. Model zvolí jazyk z `/llms.txt` a poté najde odpovídající obsah v Markdown v `/zh/llms.txt`. Prohledávačům stačí zaslat jen `/sitemap.xml`, který vyjmenovává gzip soubory pro jednotlivé jazyky. Adresa obsahu pro `page` má formu `/zh/doc/dev.md`, adresa obsahu pro `s3` se skládá z `s3.prefix` a názvu souboru. Ujistěte se, že obsah je veřejně čitelný.

Publikační nastavení se zapisuje do `site/site.nt`, přičemž `url` slouží k generování kanonických adres a absolutních odkazů v indexu.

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

- `out` určuje kořenový výstupní adresář pro `page` a `app`. `from` určuje zdrojový jazyk používaný při skenování stránek a překladu.
- `lang.default` je jazyk používaný, když jazyk návštěvníka neodpovídá žádnému z podporovaných, výchozí je `en`, musí být jazyk podporovaný webem; `lang.order` určuje prioritní pořadí jazykového menu.
- Je-li překlad již publikované stránky chybějící, prázdný nebo označen jako koncept, sestavení jednorázově vypíše všechny chybějící položky a zachová předchozí publikovaný adresář.
- `page.prefix` určuje cestu ke zdrojům, její výchozí hodnota je `/a/`. Po změně na `/static/` se zdroje rovněž uloží do `page/static/`.
- Do `s3.prefix` zadejte doménu a cestu samostatné domény zdrojů. Před zveřejněním nahraďte ukázkovou doménu. Nastavení `s3.extensionless` na `false` zachová původní přípony jednotlivých typů souborů.
- U `page` lze nastavit `cdn_out` a určit tak samostatný výstupní adresář pro zdroje. Výstupní adresář se vyhodnocuje relativně k pracovnímu adresáři a během sestavení se vymaže, proto použijte vyhrazený adresář.
- Nastavení `tran: true` na nejvyšší úrovni spustí inkrementální překlad před místním sestavením. Režim S3 pouze načítá již existující překlady.

`publish.js` a `site.nt` se nacházejí ve stejném adresáři a jsou načteny během sestavení. Níže uvedený příklad způsobí, že Page zabalí závislost a S3 načte zadanou verzi `lang` z jsDelivr. Pokud Page používá stejnou mapu, přidejte do exportovaného objektu `page: { importmap }`.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Klíče v `importmap` mohou přesně odpovídat modulům nebo pomocí předpony balíčku končící na `/` odpovídat podcestám. Hodnoty mapování předpon rovněž musí končit na `/`. Při vynechání mapování se použije místní závislost. App vždy zabalí závislosti.
- V `publish.js` nakonfigurujte `s3.publish(assets, pages)`. Sestavovač shromažďuje kompletní manifest v paměti a čeká na dokončení volatelné funkce pro publikování. Oba objekty mají cesty jako klíče a `[Buffer, typ MIME]` jako hodnoty. Pokud volatelná funkce není nastavena, proběhne pouze sestavení.
- S3 generuje a komprimuje HTML podle jazyka. Stránky načítají styly, importní mapy a aplikační skripty prostřednictvím pevné cesty `/B.js`. Vícejazyčné odkazy se zapisují do mapy webu.
- Při publikování nastavte `Content-Type` podle typu objektu. Nejprve nahrajte hashované zdroje. Při prvním napojení nejdříve vytvořte `B.js`, poté běžné stránky a domovskou stránku. Při následných publikacích přepněte `B.js` až po domovské stránce. Pro `/B.js` nastavte `Cache-Control: no-store` a zajistěte, aby CDN i service workery cache přeskočili.
- `webc site s3 --preview` poskytuje stránky a statické prostředky přímo z paměti a přeskočí volatelnou funkci pro publikování. S výjimkou kořenové cesty se adresy zakončené šikmou čárkou přesměrují s HTTP 301 na verzi bez šikmé čárky na konci s zachováním parametrů dotazu.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, výchozí hodnota `comp` je prázdná, `port` je `3000`, `host` je `127.0.0.1`. Vrací `{ web, url }`; v režimu celého webu obsahuje navíc normalizované `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`. Výchozí výstup `dist/dl`, vrací `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`. Výchozí vstup `dist/dl`, výstup `dist/pub`, název balíčku `@webc.site/ui`, vrací `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })` – klonuje nebo provede pull repozitáře `webc` v rodičovském adresáři a vytvoří relativní symbolické odkazy na komponenty a přenosné závislosti, vrací `{ created, skipped, repo, action }`; současně exportuje `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` a stavy `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`. Výchozí skenování `['ui']`, režim `prod`, výstup `dist/i18n`, vrací `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Je-li `clear` pravdivé, vrací `{ cleared }`; jinak vrací výsledek překladu SDK. `on_progress(ev)` přijímá události o průběhu, jejichž pole zahrnují `kind`, `done`, `total`, `hit`, `fail`, `out` a `msg`. Modul dále exportuje `progressRender(plain, out)`, které vrací zpětné volání pro vykreslování průběhu.
- `cmd/site.js`: `site(cwd)` vrací úlohu sestavení webu s nakonfigurovanými zpětnými voláními pro překlad i zveřejnění komponent. Úlohu lze dále nastavovat řetězením a následně zavolat `build()`.

Výchozí hodnoty voleb jsou soustředěny v `@webc.site/cli/const.js`, včetně `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` a `DEFAULT_RETRY`.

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
