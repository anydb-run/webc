# Rozhraní pro sestavení webu

Dokumenty Markdown a ukázky komponentů sestavte do vícejazyčného statického webu nebo offline aplikace. Online web nabízí předrenderované stránky, interaktivní komponenty načítané na vyžádání, dokumentační index čitelný pro modely a komprimovanou mapu webu.

Importujte `init` z `@webc.site/site` a předte mu kořenový adresář projektu. Každé volání `init(cwd)` vytvoří samostatný úkol. Podle potřeby zavolejte `setXxx` a poté proveďte `await job.build()`. Ve výchozím případě se načte `site/site.nt` a použije se režim `page`. Všechny metody nastavení vrací aktuální úkol, takže je lze volat řetězcově.

## Použití

Ukázka pochází ze souboru [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Sestaví výstup statických stránek bez překladu a zápisu historie
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Metody úkolu

### Vstup a režim sestavení

- `init(cwd = process.cwd())` vytvoří samostatný úkol sestavení.
- `setConf(path)` určí soubor konfigurace webu; při vynechání se načte `site/site.nt`.
- `setSiteDir(dir)` určí adresář webu, ve výchozím případě `site`.
- `setUiDir(dir)` určuje adresář komponentů, výchozí hodnota je `ui`.
- `setFromLang(lang)` určí zdrojový jazyk; při vynechání se použije `from` nebo `zh` z konfigurace.
- `setMode(mode)` zvolí režim `page`, `app` nebo `s3`, ve výchozím případě `page`.
- `setOut(dir)` nastavuje kořenové výstupní adresáře pro `page` a `app`. Před sestavením se příslušné `<out>/<mode>` vyčistí. Režim S3 výstupní adresáře nevytváří ani nevyčišťuje.
- `setCacheDir(dir)` určí kořenový adresář mezipaměti, ve výchozím případě `.cache/webc-site`.
- `setImportmap(enable = true)` určuje, zda se použije mapování importů z konfigurace; ve výchozím případě je povoleno.
- `setExtensionless(enable)` určuje, zda se vynechají přípony statických prostředků; při vynechání se použije hodnota z konfigurace, v režimu `s3` jsou přípony výchoze vynechány.
- `setTran(enable)` určuje, zda se před sestavením zavolá překladatelský zpětný volací bod. Režim S3 překlad výchoze přeskočí; ostatní režimy přečtou hodnotu `tran` z konfigurace.
- `setWriteHistory(enable = true)` určuje, zda se zapisuje historie stránek. Režim S3 má historii vždy jen pro čtení.

### Statické prostředky

- `setCdnOut(dir)` nastavuje místní výstupní adresář pro sestavené prostředky.
- `setCdnPrefix(prefix)` nastaví předponu adresů prostředků a doplní na konci lomítko.
- `setSuffix(suffix)` určí jednotnou příponu; metody `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` a `setBinSuffix` přepíší příponu pro příslušné typy prostředků.
- `setEmit(emit)` umožňuje vlastní zápis statických prostředků. Zpětný volací bod přijímá `(buf, kind, ext, hash)` a vrací klíč prostředku. Klíče Markdown musí zachovat příponu `.md`.
- `setS3Hooks(false)` umožní externímu publikátoru převzít správu obou skupin objektů a přeskočí publikovací zpětné volání z konfigurace.
- `setConcurrency(n = 16)` omezí počet souběžných zpětných volání pro zápis vlastních zdrojů. Vestavěné zapisování do paměti a na disk se provádí přímo.

### Náhled a zpětné volací body

- `setPreview(enable)` po sestavení spustí místní službu náhledu.
- `setHost(host)` a `setPort(port)` určí adresu a port, na nichž služba náhledu naslouchá; při vynechání se použijí `preview.host` a `preview.port` z konfigurace.
- `setTranslate(translate)` zaregistruje překladatelskou funkci. Je-li překlad povolen, před sestavením se zavolá `translate(conf)`.
- `setPublish(publish)` zaregistruje funkci pro publikování komponent. V režimu `page` se zavolá `publish(conf, cacheDir, version)`.

## Výsledek sestavení

`await job.build()` vrátí souhrn aktuálního sestavení:

- `mode`: aktuální režim sestavení.
- `page` a `app` vracejí `out_dir` a `cdn_out_dir`.
- Režim S3 vrací `s3: [assets, pages]`. Oba jsou typu `Map<klíč objektu, [Buffer, MIME typ>]` a odpovídají samostatné doméně prostředků, respektive hlavnímu webu. Klíč domovské stránky je `index.html`; klíče jazykových domovských stránek a dokumentů mají tvar `zh`, `zh/doc/dev` a typ `text/html; charset=utf-8`.
- `comp_li`: seznam názvů komponent zapojených do sestavení.
- `lang_li`: Seznam jazyků tohoto webu uspořádaný dle pořadí jazykového menu.
- `route_li`: seznam výstupních cest stránek bez jazykových předpon.
- `lang_hash_li`: seznam hashů prostředků `[i18n_hash, data_hash]` pro každý jazyk.
- `pfx_li`: čtyři předpony prostředků `[asset, data, i18n, font]`.
- `font_math_key`: adresa matematického písma používaného na stránkách obsahujících vzorce; pokud žádné nejsou, je to prázdný řetězec.
- `emit_cnt` a `dedup_cnt`: počet zapsaných a po odstranění duplicitů zbývajících prostředků.
- `page_count`: počet standardních stránek bez jazykových kopií a stránek přesměrování.
- `any_math`: zda existují stránky vyžadující načtení matematického písma.
- `favicon_generated`: zda byly při tomto sestavení znovu vygenerovány ikony webu.
- Je-li povolen náhled, vrátí se navíc `url` a `server`; službu lze zastavit pomocí `server.stop()`.

## Konfigurace webu

Výchozí konfigurace pochází ze souboru `site/site.nt`. Základní pole:

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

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
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` určuje kořenovou adresu webu; `name` a `author` se používají pro metainformace stránek.
- `from` určuje zdrojový jazyk. Sestavovač v adresáři tohoto jazyku vyhledává stránky, načítá jejich stav publikování a zaznamenává čas poslední úpravy původního textu.
- `lang.default` určuje jazyk, který se použije, pokud návštěvník nemá shodný jazyk; výchozí hodnota je `en` a musí být uvedena v seznamu jazyků webu. Při přístupu na stránku bez jazykového prefixu se nejprve zkontroluje uložená volba, poté jazyk prohlížeče a nakonec se použije `lang.default`.
- `lang.order` podle pořadí v seznamu určuje jazyky zařazené na začátek. V předchozím příkladu jsou angličtina a zjednodušená čínština na začátku; stejný jazyk lze zadat pouze jednou a neaktivní jazyky se vynechají.
- Zbylé jazyky se řadí podle vestavěného pořadí, vlastní jazyky se řadí podle kódu na konec. Pokud se `lang.order` vynechá, všechny jazyky se řadí podle vestavěného pořadí. Buildér přímo vygeneruje seřazený `LANG_LI`; řazení neovlivní `lang.default`.
- `out` určuje kořenový výstupní adresář.
- `li` Konfigurujte externí odkazy v horní liště podle zadaného pořadí. Klíče začínají malým písmenem a mohou obsahovat malá písmena, číslice, pomlčky a podtržítka; odpovídají názvům ikonových tříd v [LinkMenu](https://webc.site/zh/ui/LinkMenu). Hodnotou je úplná adresa HTTP nebo HTTPS. Je-li hodnota prázdná, položka se nezobrazí; pokud existuje pouze jedna položka, odkaz se otevře přímo.
- Šablony, slovníky, vstupní soubory a historie se nacházejí v adresáři webu v podadresářích `pug/`, `i18n/`, `entry/` a v souboru `history.csv`.
- `doc_comp` určí komponenty používané pro dokumenty Markdown; ve výchozím případě jsou to `Code`, `H1`, `Md` a `O`.
- `css` obsahuje seznam globálních tabulek stylů; režim `app` je ignoruje.
- `math.font` je list stylů písem načítaný na stránkách s matematickými vzorci; `md` určuje základní adresy odkazů dokumentu, obsahu i obrázků a chování externích odkazů v novém okně.
- `favicon` ovládá zdrojový soubor ikony webu, barvu pozadí, rezervované okraje, název a tématickou barvu; režim `app` ikonu nevytváří.
- `preview.host` a `preview.port` jsou výchozí hodnoty služby náhledu.
- Východí se používá vestavěná šablona `pug/404.pug` a `view/http404.js` pro vykreslení stránky 404; lze je přepsat souborem `site/pug/404.pug` nebo `site/view/http404.js`, případně v `site.nt` nastavit `not_found: false` pro vypnutí.

### Cílová konfigurace a publikování

Segmenty `page`, `app`, `s3` pokrývají konfiguraci příslušných režimů. Soubor `publish.js` v adresáři stanice má výchozí export objektu `{ page, app, s3 }`, který se slučuje s příslušnou cílovou konfigurací.

- `prefix` nastavuje předponu adres statických prostředků; `page` výchoze používá `/a/`, `s3` musí být nastavena na adresu z jiného původu než web.
- `cdn_out` nastavuje místní adresář prostředků a používá se pouze pro místní výstup. `suffix` nastavuje příponu prostředků. Markdown vždy zachovává příponu `.md`.
- `extensionless` určuje, zda se přípony prostředků vynechávají.
- `importmap` nastavuje mapování externích závislostí. Názvy i adresy musí končit znakem `/`, nebo žádný nesmí končit znakem `/`. Režim `app` musí všechny závislosti předem zabalit a nesmí zachovávat mapování importů.
- V `publish.js` nakonfigurujte `s3.publish(assets, pages)`. Sestavovač shromáždí v paměti úplný seznam a počká na dokončení publikovacího zpětného volání. Obě skupiny objektů mají jako klíče cesty a jako hodnoty `[Buffer, typ MIME]`. Pokud není zpětné volání nakonfigurováno, obsah se pouze sestaví.
- S3 generuje a komprimuje HTML podle jazyka. Odkazy na jazykové mutace se zapisují do mapy webu.
- Grafika první obrazovky je uložena v souboru [wait.svg](../../src/svg/wait.svg). Během sestavení se vloží pouze jedna instance SVG; selektory `.W:before` a `.W:after` sdílejí stejnou adresu `data:`, takže není třeba provádět další požadavek na obrázek. Dvě kruhové vrstvy se otáčejí různou rychlostí, díky čemuž vnitřní okraj působí dojmem plynulého pohybu. Změna grafiky ovlivní všechny HTML dokumenty, které ji používají.
- Pevný vstup `/B.js` nejprve zaregistruje mapování importů a poté souběžně načte styly a modulové skripty. Po dokončení všech požadavků odebere z `body` třídu `W`. Při nastavení systému na omezení dynamických efektů zůstane grafika nehybná; při zakázání skriptů se přímo zobrazí statický text.
- Při vydávání nastavte `Content-Type` podle typu objektu. Nejprve nahrajte zdroj s hašem. Při prvním připojení nejprve napište `B.js`, poté běžnou stránku a domovskou stránku. Při následných vydáních po domovské stránce přepněte `B.js`. Pro `/B.js` nastavte `Cache-Control: no-store` a zajistěte, aby CDN i pracovní vlákna serveru přeskočily mezipaměť.
- `webc site s3 --preview` poskytuje stránky a statické zdroje přímo z paměti a přeskočí publikovací zpětné volání. Kromě kořenové cesty se adresy končící lomítkem přesměrují pomocí 301 na adresy bez koncového lomítka a zachovají se parametry dotazu.

### Navigace a směrování

`nav` definuje položky navigace; každá obsahuje `key`, `href` a volitelný `match`. `key` odpovídá klíči překladu, `href` je výstupní cesta cílové stránky a `match` slouží k určení, zda je aktuální položka zvýrazněná.

`route` definuje zdroj a výstup stránek; pole jednotlivých položek:

- `src`: šablona zdrojového souboru, podporuje `{lang}`, `{name}` a `{path}`. Pokud je vynecháno, považuje se stránka za takovou s pouze výstupem.
- `out`: šablona výstupní cesty, může používat stejné zástupné znaky jako `src`.
- `view`: název zobrazení pro vykreslení, výchoze `doc`.
- `ignore`: seznam ignorovaných názvů souborů nebo relativních cest.
- `rss`: při nastavení na `true` se přidá výchozí RSS; lze rovněž uvést název kanálu.
- `back`: cíl pro návrat, obsahuje `out`, překladový klíč `label` a `mode` (`all` nebo `mob`).
- `href_base`, `dir_base`, `img_base`: přepisují základní adresy pro odkazy dokumentu, obsah a obrázky.
- `ext_blank`: přepisuje, zda se mají externí odkazy otevírat v novém okně.

Stránky jsou stabilně řazeny podle výstupní cesty; pro stejný výstup se ponechá pouze první odpovídající zdroj.

- Režimy publikace (`page`, `app`, `s3`): Nastavení `publish: false` v hlavičce zdroje způsobí vynechání celé trasy a její úplné vyloučení z katalogu komponent, demonstračního slovníku, vícejazyčného indexu a výstupních artefaktů. U publikovaných stránek musí být připraveny překlady do všech cílových jazyků; chybějící, prázdné nebo samostatně označené za koncept překlady způsobí zastavení sestavení před úklidem adresáře publikace se souhrnnou hláškou chyb. Před sestavením se též kontrolují jazykové balíčky a chybějící položky slovníku.
- Režim vývoje (`webc dev`): Stránky a komponenty označené jako `publish: false` nadále zobrazují úvod, text a demo se štítkem „Nepublikováno" na kartách a v titulech, ale nezahrnují se do `llms.txt`, `sitemap.xml` a RSS. Chybějící překlady nebrání prohlížení dostupných jazyků; přístup k jazykovým cestám nepřenesených dokumentů nebo příspěvků na blogu vrací 404.

## Vícejazyčný index

V `site.nt` nastavte `url` na úplnou adresu oficiálního webu, např. `https://webc.site`. `page` i `s3` publikují jazykové indexy a mapy webu na hlavním webu. Vývojový server používá cesty z `page`. Offline aplikace vytváří pouze `index.html` a `app.js`.

- `/llms.txt` uvádí vstupní body indexu podle jazyků, přičemž jazyk aktuálního přístupu je výchozím způsobem uveden jako první.
- `/zh/llms.txt` seskupuje obsah podle dokumentů, blogu a komponentů a uvádí názvy, stručné popisy a adresy Markdown souborů. V ostatních jazykových verzích nahraďte `zh` příslušným jazykovým kódem.
- `/sitemap.xml` je hlavní index určený pro vyhledávače. Pro každý jazyk se začíná souborem ve tvaru `/zh/sitemap.xml.gz` a při překročení 50 000 adres URL nebo 50 MiB po rozbalení se pokračuje vytvořením dílů jako `sitemap-2.xml.gz`. Při nasazení se soubory gzip poskytují beze změny, aby se zabránilo další kompresi.
- Každý záznam v sitemap obsahuje pouze kanonickou webovou adresu, seznam dostupných překladů a `x-default` odkazující na `lang.default`. Pokud zdrojový text má historii úprav, zapíše se `lastmod`. Překlady bez vlastní historie úprav toto pole vynechávají.

### Hlavní obsah Markdownu

Hlavní obsah se exportuje pouze u stránek se zdrojovým souborem. Při sestavení se odstraní metadatová hlavička; soubory úložiště a obrázky znovu použijí základní adresu `md`.

- `page` přímo poskytuje soubory jako `/zh/index.md`, `/zh/doc/dev.md` atd. Hlavní obsahy lze mezi sebou propojovat pomocí těchto cest.
- Režim S3 umisťuje hlavní obsah do kolekce zdrojů s klíčem `<hash>.md` a typem `text/markdown; charset=utf-8`. Sestavovač nejprve určí adresu hlavního obsahu a poté vygeneruje stránky a index, které na tuto adresu odkazují.
- V režimu `s3` odkazy mezi dokumenty v hlavním obsahu směřují na webové stránky odpovídajícího jazyka, aby názvy souborů dvou dokumentů na sebe nebyly navzájem závislé. Webová stránka poskytuje adresu Markdownu aktuální verze.

Webová stránka prostřednictvím `rel="describedby"` odkazuje na jazykový index a prostřednictvím `rel="alternate" type="text/markdown"` na hlavní obsah. Při přepnutí stránky nebo jazyka se synchronizují standardní adresa, vzájemné odkazy mezi jazyky, sdílený souhrn i strukturovaná data. Stránka 404 je označena jako `noindex`.

Formát je popsán v [návrhu llms.txt](https://llmstxt.org/), [protokolu mapy webu](https://www.sitemaps.org/protocol.html) a [pokynech Google pro vícejazyčné webové stránky](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Veřejné soubory

Adresář `public/` v kořenu projektu odpovídá kořenové cestě webu. Během vývoje zajišťuje soubory Rsbuild a `page` je kopíruje do výstupního adresáře; režim S3 je načítá do souboru objektů hlavního webu. Offline aplikace tyto soubory neobsahuje.

- Ikona webu se načítá ze souboru `logo.svg` v adresáři webu. Místní sestavení zkopíruje zdrojový soubor jako `public/favicon.svg`. Režim S3 vytvoří v paměti objekt se stejným názvem. Oba režimy rovněž vytvoří `favicon.ico`, soubory PNG a manifest aplikace. Prohlížeč načítá ikonu karty z `/favicon.ico`.
- Vývojový server sleduje zdrojový soubor ikony. Po uložení se ikona automaticky znovu vygeneruje a stránka se upozorní na obnovení. Pokud se SVG dočasně nedá analyzovat, zachová se předchozí verze ikony a po opravě se aktualizace pokračuje.
- Manifest aplikace poskytuje průhledné i ořezávací ikony ve velikostech 192 a 512 pixelů. Ořezávací ikony a Apple dotykové ikony používají `favicon.bg` jako barvu pozadí. `favicon.pad` udává jednostranný okraj na plátně o velikosti 64 jednotek, výchozí hodnota 12. Ořezávací ikony musí mít alespoň 14 jednotek okraje, aby všechny čtyři rohy čtvercového motivu zůstaly v [kruhové bezpečné zóně](https://www.w3.org/TR/appmanifest/#icon-masks).
- Do repozitáře zašlete zdrojový soubor ikony, konfiguraci webu a ručně udržované veřejné soubory. Automaticky generované ikony a manifest aplikace v `public/` nemusí být odeslány; názvy souborů najdete v `.gitignore` v kořeni projektu.
- Při prvním spuštění se vytvoří chybějící soubor `robots.txt`, později se zachovávají ruční úpravy. Při změně domény současně aktualizujte v něm adresu mapy webu.
- Soubor pro ověření domény lze umístit do `public/`. Mapa webu a RSS se generují podle směrování, nepotřebují ruční údržbu.

## Pomocné exporty

Při importu podle cesty jsou k dispozici následující pomocná rozhraní pro sestavení:

- `@webc.site/site/conf.js` a jeho `confLoad(options)`: parametry zahrnují `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` a `importmap`. Funkce vrací normalizovanou konfiguraci webu.
- `@webc.site/site/dev.js` výchozím způsobem exportuje funkci pro spuštění vývojového serveru. Parametry zahrnují `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` a `host`.
- Funkce `routeScan(conf)` v `@webc.site/site/route.js` vrací `{ comp_li, lang_li, page_li, draft_comp_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` v `@webc.site/site/public.js` kopíruje veřejné soubory a sestaví Service Worker; `faviconWatch(conf, cache_dir, reload)` sleduje zdrojový soubor ikony.
- `historyRead(csv_path)` v `@webc.site/site/history.js` načte historii stránek; `historySync(csv_path, item_li, cwd, now_iso?)` historii slučuje a zapíše.
- [Nástroj příkazového řádku](https://www.npmjs.com/package/@webc.site/cli) již obsahuje nastavení zpětných volání pro překlad a publikování komponent.
