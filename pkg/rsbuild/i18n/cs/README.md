# @webc.site/rsbuild

Kompilační plugin, kontrolor stylů a generátor společného bootovacího kódu pro [Rsbuild](https://rsbuild.dev/) určený pro webc.

Zodpovídá za připojení kompilace Stylus a kontrolu stylových omezení mezi komponentami, přepisování makra `$i18n` podle hranic komponent a ukázek, poskytování jazykových balíčků na vyžádání a rozhraní pro SSE hot reload během vývoje, a generování mapování cest v době běhu i bootovacího kódu.

## Použití

Ukázka pochází ze souboru [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Vygeneruje konfiguraci s kompilačními pluginy pro WebC Stylus a `$i18n`
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Ověří pravidla stylů komponent (zakazuje @import mezi komponentami v souborech _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Rozhraní

### rsbuildConf

`rsbuildConf(opts = {})` vytvoří kompletní objekt konfigurace Rsbuild:

- `cwd`: kořenový adresář projektu, výchozí hodnota `process.cwd()`.
- `entry`: vstupní objekt Rsbuild, např. `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: výstupní adresář relativně k `cwd`, výchozí hodnota `'dist'`.
- `html_template`: cesta k šabloně stránky, platí pouze pokud není plugin HTML deaktivován.
- `asset_prefix`: předpona adresy zdrojů; při vynechání se použije výchozí hodnota Rsbuild.
- `clean_dist`: zda před sestavením vyčistit výstupní adresář, ve výchozím nastavení povoleno v produkčním režimu.
- `flat_hash`: po nastavení na `true` rozloží zdroje do kořenového výstupního adresáře a použije 12místný obsahový hash a příponu určenou v `flat_ext_li`. Tento režim se používá pro ukázkový náhled a sestavení webu.
- `single_bundle`: po nastavení na `true` deaktivuje asynchronní bloky kódu a vložený styl a převede obrázky a další zdroje na Data URL, čímž vytvoří jediný offline balíček.
- `imports`: mapování externích závislostí; klíčem je název modulu nebo prefix zakončený `/`. Shodné importy se zachovají jako nativní externí importy ESM.
- `flat_ext_li`：Seznam přípon `[js, css, font, svg, png]` v režimu `flat_hash`, výchozí hodnota `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`：Zdrojový jazyk, výchozí hodnota `zh`.
- `is_prod`：Zda je aktivován produkční režim, výchozí hodnota `false`. Po aktivaci se nastaví `mode: 'production'` a předá se zásuvnému modulu.
- `manifest` a `demo_manifest`：Seznamy jazykových balíčků pro produkční režim, slouží k vygenerování `i18nReg` a `i18nDemo`.
- `define`：Tabulka pro nahrazování konstant v době kompilace.
- `disable_html`：Při nastavení na `true` vypne zásuvný modul HTML.
- `emit_manifest`：Při nastavení na `true` vygeneruje manifestní soubor Rsbuild.
- `onI18n`：Callback při aktualizaci slovníku `onI18n(comp_key)`; pokud není uveden, obnovení se šíří pomocí SSE.
- `extra_plugins`：Seznam zásuvných modulů Rsbuild přidaných za zásuvné moduly WebC.
- `extra_alias`：Aliasy cest přidané za aliasy běhového prostředí, které mohou přepsat vestavěná mapování.

Konfigurace pevně používá prostředí `web`, při sledování ignoruje `.git`, `node_modules` a adresáře `i18n` na libovolné úrovni.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` se exportuje z výchozího vstupního bodu, všechna pole lze vynechat, `cwd` má výchozí hodnotu `process.cwd()`, `from_lang` výchozí hodnotu `zh`, `is_prod` výchozí hodnotu `false` a manifesty výchozí prázdný objekt.

Předpona vývojových požadavků `DEV_I18N_PREFIX` a cesta událostního toku `I18N_WATCH_PATH` se exportují z `@webc.site/rsbuild/const.js`, a to jako `/_i18n/` a `/_i18n_watch`. Chování zásuvného modulu zahrnuje:

- Před převodem `.styl` se provede `stylCheck`, poté se soubor zkompiluje pomocí `@1-/stylus`.
- Šablony `.pug` se zkompilují na moduly pro aktualizaci DOM v prohlížeči.
- Pomocí `i18nFile` z `@webc.site/compile` se převádějí moduly importující makro `$i18n`; soubor se směrem nahoru dohledá nejbližší `i18n/<from_lang>/_.nt` a na hranici adresáře `demo/` se automaticky zastaví, aby demonstrační soubory nemohly nechtěně použít termíny samotné komponenty.
- V produkčním režimu se termíny hlavního balíčku kompilují z `manifest` na `i18nReg` a termíny demonstračního balíčku z `demo_manifest` na `i18nDemo`.
- Vývojový server poskytuje rozhraní pro kompilaci na vyžádání `/_i18n/<comp_key>/<lang>.js` a SSE vysílání `/_i18n_watch`. Po změně souboru `.nt` se zavolá `onI18n(comp_key)`, a pokud není uveden, vysílá se klientům SSE.

### boot a runtimeMapBuild

Importuje se z `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：Vyhodnotí skutečné cesty `@webc.site/rsbuild/css.js` a `@webc.site/pugc/rt.js` a vrátí `{ alias, dl_map }`. `alias` slouží Rsbuildu k rozlišení importů běhového prostředí, `dl_map` mapuje názvy modulů na `[název stahovaného souboru, absolutní cesta]`.
- `i18nBootCode(opts)`：Vygeneruje řetězec inicializačního kódu jazyka. `opts` podporuje následující pole:
  - `ui_root`：Adresář komponent, slouží k vyhledání `ui/$i18n/_.js`.
  - `lang_li`：Seznam dostupných jazyků.
  - `from_lang`：Zdrojový jazyk, výchozí hodnota je prázdný řetězec.
  - `lang_expr`：Řetězec výrazu předávaný jako výchozí jazyk; pokud není uveden, zjistí jej běhové prostředí.
  - `lang_hash_li`：Seznam hashů jazykových balíčků celého webu; při předání se vygeneruje `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`：Předpona jazykových balíčků, výchozí hodnota `'/'`.
  - `dev_watch`：Při nastavení na `true` se z `$i18n/dev.js` naimportuje `devWatch` a připojí se k událostnímu toku horké aktualizace.

### stylCheck a stylCompile

Importujte z `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`：Zkontroluje, zda se v souborech končících na `/_.styl` nevyskytuje pravidlo `@import`; při zjištění odkazu mezi komponentami vyhodí strukturovanou chybu `[10, message]` a upozorní, aby se import provedl v `_.js`.
- `stylCompile(code, file_path)`：Nejprve provede `stylCheck` a poté zkompiluje pomocí `@1-/stylus` na řetězec CSS, který zachovává nativní vnořování. Tento vstupní bod sdílejí vývojový náhled, sestavení webu i distribuce komponent.

### Vkládání stylů a událostní toky

- `css(txt, root = globalThis.document)`: Importováno z `@webc.site/rsbuild/css.js`. Vloží stylový text do určeného dokumentu nebo Shadow Rootu, odstraní duplikáty podle kontejneru a vrátí vložený `CSSStyleSheet` nebo prvek `<style>`; v případě duplikátu nebo neplatného vstupu vrátí `null`.
- `cssLoad(url, doc = globalThis.document)`: Vloží do dokumentu odkaz na stylovou tabulku s adresou `url`, odstraní duplikáty podle adresy a vrátí prvek `<link>` nebo `null`.
- `sseHub()`: Importováno z `@webc.site/rsbuild/sse.js`, vrátí `{ serve, broadcast, close }`. `serve(req, res)` převezme odpověď SSE, `broadcast(data = 'reload')` rozešle zprávu všem klientům a `close()` ukončí spojení a vymaže všechny klienty.
