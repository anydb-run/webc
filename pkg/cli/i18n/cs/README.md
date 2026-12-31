# @webc.site/cli

`webc` – nástroj příkazového řádku pro generování šablon komponent, ladění s teplými aktualizacemi, dvoustupňovou stavbu nezávislých web komponent, synchronizaci komponent pomocí Git a symbolických odkazů s relativními cestami, kompilaci vícejazyčných překladů i stavbu statických prezentujících webů.

Skript pro sestavení používá rozhraní webu prostřednictvím `@webc.site/site`. Konfigurace kontroly projektu se importuje z `@webc.site/cli/knip.js`.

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
# První krok: přeložte ui/ na stahovatelnou komponentu (dist/dl), která je čitelná, používá relativní cesty a zachovává potřebné externí závislosti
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

# Sestavte a zobrazte statický web
webc site --preview
```

## Parametry příkazového řádku

### Vytvořte web

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Pomocí `--local /path/to/webc` propojte místní balíček nástrojů. Komponenty jsou pomocí měkkých odkazů propojeny se stejným zdrojovým kódem; v režimu offline spusťte `bun run add --no-pull`. Pokud potřebujete seznam komponent a podrobné stránky, přidejte `ui` do `--pages`. Nové komponenty jsou výchoze v podobě návrhu; pro ladění můžete nejprve použít `webc dev Alert`.

### `new <name>`

Počáteční písmeno určuje typ kostry. Existující adresáře se nepřepíší.

- `webc new motionCurve` používá konvenci camelCase, generuje čistě skriptový vstupní bod `_.js` a soubor `i18n/<from>/README.md` s odloženou publikací.
- `webc new Alert` používá konvenci PascalCase, generuje vstupní bod komponenty, styly, dokumentaci, položku slovníku komponenty a samostatnou ukázku.

- `<name>`: Povinný poziční parametr – název komponenty
- `--ui-dir`: Kořenový adresář knihovny komponent, výchozí `ui`
- `--from`：Zdrojový jazyk, výchozím způsobem se používá `from` dané lokality; pokud není nastaven, použije se `zh`
- `--cat`：Zapisuje název kategorie do `site/compGroup.js`. Ve výchozím nastavení se nástroje v malém camelCase řadí do `cat_js` a komponenty ve velkém CamelCase do `cat_ui`. Adaptéry `.api` následují komponenty se stejným názvem.

### `check`

`webc check` a commit hooky sdílejí kontroly stylů jednotek, kódovacího stylu, závislostí komponent, symbolických odkazů a Knip. Ukázková stránka komponent zkontroluje, zda veřejné komponenty a jejich ukázky nezávisí na návrzích. Při vytváření i kontrole komponent se načítá pole `GROUP_LI` v `site/compGroup.js`; názvy v komentářích se do registrace nezapočítávají.

- `import-cycle` vypíše uzavřené cykly vytvořené statickými importy a reexporty. Dynamické importy, volání `require` a zdroje načítané podle původního názvu nebo adresy se do kontroly nezahrnují.
- `import-layer` upozorňuje na napříčvrstevné odkazy. Komponenty nesmějí odkazovat na web, backend ani nástroje pro sestavení; web nesmí přímo odkazovat na backend; knihovny nesmějí odkazovat na webové projekty ani backend. Tato omezení platí také pro dynamické importy.

V kořenovém adresáři projektu se `knip.config.js` importuje sdílená konfigurace z `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` registruje skutečné vstupní body sestavení a zobrazení aktivovaná přes směrování. Knip rozpoznává testy podle `bun test` v `package.json`. Komponenty se jako samostatné moduly zařadí až po jejich zapnutí a zobrazení. Nástrojové funkce však stále musejí mít skutečné volající místo.

### `dev [comp]`

Spusťte izolované ladění jedné komponenty nebo vývojový server webu pro prezentaci. Pokud není uveden `--from`, použije se jazyk zdroje webu; nezávislá knihovna komponent výchoze používá `zh`.

- `[comp]`: Volitelný název komponenty; při vynechání se spustí služba celého webu
- `--ui-dir`: Kořenový adresář knihovny komponent, výchozí `ui`
- `--site-dir`: Adresář zdrojového kódu prezentace, výchozí `site`
- `--conf, -c`: cesta ke konfiguračnímu souboru webu, ve výchozím nastavení se načítá `<site-dir>/site.nt`
- `--from`：Zdrojový jazyk, výchozím způsobem se používá `from` dané lokality; pokud není nastaven, použije se `zh`
- `--port`：Port pro webové ladění, výchozí hodnota `3000`
- `--host`: Adresa hostitele naslouchání, výchozí `127.0.0.1`

### `dl`

Stav publikace se určuje podle souboru `i18n/<from>/README.md` v zdrojovém jazyce. Komponenty s `publish: false` se do stahovacího balíčku nezahrnují. Pokud veřejná komponenta přímo či nepřímo závisí na konceptu, příkaz před vyčištěním výstupního adresáře skončí chybou a vypíše řetězec závislostí.

Publikovatelné komponenty se zkompilují do samostatného čitelného adresáře ESM s zachováním nezbytných externích závislostí (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, sdílené běhové prostředí `_/` a `manifest.json`).

- `--ui-dir`: Kořenový adresář knihovny komponent, výchozí `ui`
- `--from`：Zdrojový jazyk, výchozím způsobem se používá `from` dané lokality; pokud není nastaven, použije se `zh`
- `--out`: Výstupní adresář, výchozí `dist/dl`
- `--tran`: Před sestavením spustí inkrementální překlad `tran`, výchozí `false`

### `pub`

Stahovací balíček se načte podle názvů souborů a shashů v `dl/manifest.json`; soubory mimo manifest se ignorují. Při chybějícím souboru, neplatné cestě nebo nesouladu shashu se proces ukončí. Vygeneruje se dvouvrstvý publikační balíček: kořenový adresář obsahuje komprimované `<Comp>.js` (inlinované CSS, deduplikované a rozdělené `svg/<hash>.js`, adresář jedné komponenty `i18n/<Comp>/<lang>.js`) a podadresář `dl/`.

- `--dl`: Adresář výsledku sestavení prvního kroku, výchozí `dist/dl`
- `--out`: Výstupní adresář publikovaného balíčku, výchozí `dist/pub`
- `--name`: Název balíčku v generovaném `package.json`, výchozí `@webc.site/ui`
- `--ver`: Určuje číslo verze balíčku; při vynechání se přečte z `package.json` aktuálního pracovního adresáře nebo se použije `0.1.0`

### `add [comp..]`

V nadřazeném adresáři hostitelského projektu se automaticky naklonuje nebo rychle stáhne (fast-forward) úložiště `webc` (výchozí cesta `../webc`). Naskenuje se zdrojový kód projektu, nastavení stylů a aktivovaná vestavěná zobrazení a potřebné komponenty spolu s jejich přenosnými závislostmi se pomocí měkkých odkazů propojí do adresáře `ext` v `site.nt`. Při odstraňování měkkých odkazů se použije stejná sada vstupních bodů. Pokud pracovní oblast obsahuje nedoručené změny, stažení se přeskočí. Neúspěšné stažení vyvolá chybu; místní kopii lze explicitně použít pomocí `--no-pull`.

- `[comp..]`: volitelný poziční argument; pokud je vynechan, automaticky prohledá odkazy projektu; pokud je zadán, vytvoří symbolické odkazy na dané komponenty a jejich přenosné závislosti
- `--ext, --out`：Cílový adresář, který přepíše `ext` dané lokality; pokud není nastaven, použije se `ext/webc`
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
- `page` nasadí celý adresář `page/` do kořene webu. Server musí mapovat `/zh/doc/dev` na `/zh/doc/dev.html`. Interní odkazy načítají JSON na požadání. Zachovávají se 404, RSS, mapa webu a ikony. Balíček komponent `/c/` se generuje pouze při povolené ukázce komponent a za přítence publikovatelných komponent.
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
- `page` umožňuje nastavit `cdn_out` pro určení samostatného výstupního adresáře pro prostředky. Výstupní adresář se vyhodnocuje relativně vůči pracovnímu adresáři. Použijte výhradně určený adresář – po úspěšné sestrojení se celkově nahradí.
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

Při produkčním sestavení se podle nastavení zdrojového jazyku odfiltrují místní i externí komponenty; při skenování kořenového adresáře projektu se rovnou vyloučí návrhy. Explicitní zadání adresáře s návrhy vyvolá chybu. Vývojový slovník může obsahovat návrhy, nelze je však nahrát. Příkaz mapuje jazyk výstupu na názvy souborů.

- `--dir`: Pole adresářů pro prohledání, výchozí `['ui']`
- `--from`：Zdrojový jazyk, výchozím způsobem se používá `from` dané lokality; pokud není nastaven, použije se `zh`
- `--mode`：Režim kompilace, podporovány jsou `prod`, `comp` a `dev`; výchozí hodnotou je `prod`
- `--suffix`: Sufix názvu souboru produkčního balíčku, při nastavení prázdného řetězce se vyvede holý hash název, výchozí `.js`
- `--out`: Místní výstupní adresář, ve vývojovém režimu je výchozí `.cache/i18n`, v ostatních režimech je výchozí `dist/i18n`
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
