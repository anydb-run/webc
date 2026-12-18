# Rozhraní pro sestavení webu

Konfiguraci webu, dokumenty Markdown, ukázky komponent a veřejné prostředky sestaví do nasaditelného statického webu a zároveň vytvoří interaktivní ostrovy načítané podle potřeby, jazykové balíčky, mapu webu a ikony. Podporuje tři režimy: `page`, `app` a `s3`.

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
- `setUiDir(dir)` určí adresář komponent; při vynechání se použije `ui_dir` nebo `ui` z konfigurace.
- `setFromLang(lang)` určí zdrojový jazyk; při vynechání se použije `from` nebo `zh` z konfigurace.
- `setMode(mode)` zvolí režim `page`, `app` nebo `s3`, ve výchozím případě `page`.
- `setOut(dir)` určí kořenový výstupní adresář; při vynechání se použije `out` z konfigurace. Skutečný výstup se nachází v `<out>/<mode>`, v režimu `s3` navíc v podadresáři `www`. Sestavení vymaže výstupní adresář aktuálního režimu.
- `setCacheDir(dir)` určí kořenový adresář mezipaměti, ve výchozím případě `.cache/webc-site`.
- `setExt(ext)` nastaví příponu cest stránek; ve výchozím případě je to prázdný řetězec. Režim `app` příponu vždy nepřidává.
- `setImportmap(enable = true)` určuje, zda se použije mapování importů z konfigurace; ve výchozím případě je povoleno.
- `setExtensionless(enable)` určuje, zda se vynechají přípony statických prostředků; při vynechání se použije hodnota z konfigurace, v režimu `s3` jsou přípony výchoze vynechány.
- `setTran(enable)` určuje, zda se před sestavením zavolá překladatelský zpětný volací bod; při vynechání se použije `tran` z konfigurace.
- `setWriteHistory(enable = true)` určuje, zda se zapíše historie stránek; po vypnutí se načte pouze stávající historie.

### Statické prostředky

- `setCdnOut(dir)` nastaví výstupní adresář prostředků.
- `setCdnPrefix(prefix)` nastaví předponu adresů prostředků a doplní na konci lomítko.
- `setSuffix(suffix)` určí jednotnou příponu; metody `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` a `setBinSuffix` přepíší příponu pro příslušné typy prostředků.
- `setEmit(emit)` umožňuje vlastní zápis prostředků. `emit(buf, kind, ext, hash)` přijme obsah prostředku, jeho typové číslo, příponu a obsahový hash a vrátí klíč prostředku. Při vynechání se prostředek zapíše do adresáře prostředků; v režimu `s3` se navíc zavolá `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` nastaví počet souběžných zápisů prostředků.

### Náhled a zpětné volací body

- `setPreview(enable)` po sestavení spustí místní službu náhledu.
- `setHost(host)` a `setPort(port)` určí adresu a port, na nichž služba náhledu naslouchá; při vynechání se použijí `preview.host` a `preview.port` z konfigurace.
- `setTranslate(translate)` zaregistruje překladatelskou funkci. Je-li překlad povolen, před sestavením se zavolá `translate(conf)`.
- `setPublish(publish)` zaregistruje funkci pro publikování komponent. V režimu `page` se zavolá `publish(conf, cacheDir, version)`.

## Výsledek sestavení

`await job.build()` vrátí souhrn aktuálního sestavení:

- `mode`: aktuální režim sestavení.
- `out_dir` a `cdn_out_dir`: absolutní cesty ke kořenovému adresáři webu a adresáři statických prostředků.
- `comp_li`: seznam názvů komponent zapojených do sestavení.
- `lang_li`: seznam jazyků použitých při sestavení.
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
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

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
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` určuje kořenovou adresu webu; `name` a `author` se používají pro metainformace stránek.
- `from`, `out`, `ui_dir` a `ext` poskytují výchozí hodnoty pro sestavení, které lze přepsat metodami úkolu.
- `pug`, `view`, `i18n`, `entry`, `history` a `public` označují umístění relativně k adresáři webu nebo kořenovému adresáři projektu.
- `doc_comp` určí komponenty používané pro dokumenty Markdown; ve výchozím případě jsou to `Code`, `H1`, `Md` a `O`.
- `css` obsahuje seznam globálních tabulek stylů; režim `app` je ignoruje.
- `math.font` je list stylů písem načítaný na stránkách s matematickými vzorci; `md` určuje základní adresy odkazů dokumentu, obsahu i obrázků a chování externích odkazů v novém okně.
- `favicon` ovládá zdrojový soubor ikony webu, barvu pozadí, rezervované okraje, název a tématickou barvu; režim `app` ikonu nevytváří.
- `preview.host` a `preview.port` jsou výchozí hodnoty služby náhledu.
- `not_found.view` určuje zobrazení stránky 404; pokud je vynecháno, kontroluje se, zda existuje `pug/404.pug`.

### Cílová konfigurace a publikování

Oddíly `page`, `app` a `s3` přepisují konfiguraci příslušného režimu; modul JS uvedený v `publish` výchoze exportuje objekt `{ page, app, s3 }`, který se slučuje s odpovídající cílovou konfigurací.

- `prefix` nastavuje předponu adres statických prostředků; `page` výchoze používá `/a/`, `s3` musí být nastavena na adresu z jiného původu než web.
- `cdn_out` nastavuje výstupní adresář statických prostředků, `suffix` jejich příponu a `ext` příponu cest stránek.
- `extensionless` určuje, zda se přípony prostředků vynechávají.
- `importmap` nastavuje mapování externích závislostí. Názvy i adresy musí končit znakem `/`, nebo žádný nesmí končit znakem `/`. Režim `app` musí všechny závislosti předem zabalit a nesmí zachovávat mapování importů.
- `s3.upload` přijímá klíč prostředku, jeho obsah a MIME typ a slouží k nahrání statických prostředků. Pokud je vynecháno, zapisují se pouze do místního adresáře.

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

Stránky Markdown s `publish: false` ve front matteru se přeskočí. Stránky se stabilně seřadí podle výstupní cesty; pro stejný výstup se zachová pouze první odpovídající zdroj.

## Veřejné soubory

Adresář `public/` v kořeni projektu odpovídá kořenové cestě webu. Během vývoje soubory přímo poskytuje Rsbuild; při sestavení `page` a `s3` se zkopírují do kořenového adresáře webu. Offline režim `app` tyto soubory nezahrnuje.

- Ikona webu se výchoze načítá ze `site/logo.svg`; pomocí `favicon.src` lze uvést relativní cestu ke konfiguračnímu souboru webu. Při sestavení se zdrojový soubor zkopíruje beze změny jako `public/favicon.svg` a vygenerují se `favicon.ico`, soubory PNG a manifest aplikace. Prohlížeč načítá ikonu záložky z `/favicon.ico`.
- Vývojový server sleduje zdrojový soubor ikony. Po uložení se ikona automaticky znovu vygeneruje a stránka se upozorní na obnovení. Pokud se SVG dočasně nedá analyzovat, zachová se předchozí verze ikony a po opravě se aktualizace pokračuje.
- Manifest aplikace poskytuje průhledné i ořezávací ikony ve velikostech 192 a 512 pixelů. Ořezávací ikony a Apple dotykové ikony používají `favicon.bg` jako barvu pozadí. `favicon.pad` udává jednostranný okraj na plátně o velikosti 64 jednotek, výchozí hodnota 12. Ořezávací ikony musí mít alespoň 14 jednotek okraje, aby všechny čtyři rohy čtvercového motivu zůstaly v [kruhové bezpečné zóně](https://www.w3.org/TR/appmanifest/#icon-masks).
- Do repozitáře zašlete zdrojový soubor ikony, konfiguraci webu a ručně udržované veřejné soubory. Automaticky generované ikony a manifest aplikace v `public/` nemusí být odeslány; názvy souborů najdete v `.gitignore` v kořeni projektu.
- Při prvním spuštění se vytvoří chybějící soubor `robots.txt`, později se zachovávají ruční úpravy. Při změně domény současně aktualizujte v něm adresu mapy webu.
- Soubor pro ověření domény lze umístit do `public/`. Mapa webu a RSS se generují podle směrování, nepotřebují ruční údržbu.

## Pomocné exporty

Při importu podle cesty jsou k dispozici následující pomocná rozhraní pro sestavení:

- `confLoad(options)` v `@webc.site/site/conf.js`: parametry zahrnují `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`; vrací normalizovanou konfiguraci webu.
- `@webc.site/site/dev.js` výchoze exportuje funkci pro spuštění vývojového serveru; parametry zahrnují `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port`, `host`.
- `routeScan(conf)` v `@webc.site/site/route.js`: vrací `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` v `@webc.site/site/public.js` kopíruje veřejné soubory a sestaví Service Worker; `faviconWatch(conf, cache_dir, reload)` sleduje zdrojový soubor ikony.
- `historyRead(csv_path)` v `@webc.site/site/history.js` načte historii stránek; `historySync(csv_path, item_li, cwd, now_iso?)` historii slučuje a zapíše.
- [Nástroj příkazového řádku](https://www.npmjs.com/package/@webc.site/cli) již obsahuje nastavení zpětných volání pro překlad a publikování komponent.
