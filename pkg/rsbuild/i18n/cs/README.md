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

`rsbuildConf(opts)` generuje kompletní konfigurační objekt Rsbuild:

- Obecné možnosti: `cwd`, `entry`, `out_dir` (výchozí `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Možnosti výstupu a stránek: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, cesta toku událostí `I18N_WATCH_PATH` (`'/_i18n_watch'`) a pomocné funkce `compDirFind`, `devLangLoad` exportuje výchozí vstupní bod:

- Před převodem souborů `.styl` se provede `stylCheck`
- Při převodu modulů `.js` obsahujících `$i18n` vyhledává směrem nahoru nejblíže umístěný soubor `i18n/<from_lang>/_.nt` (a na hranici adresáře `demo/` automaticky ukončí hledání, aby ukázkové soubory nemohly nechtěně použít položky vlastních komponent).
- V produkčním režimu se položky hlavního balíčku kompilují pomocí `manifest` na `i18nReg`, zatímco položky balíčku ukázek se kompilují pomocí `demo_manifest` na `i18nComp`; vývojový server obsahuje vestavěné rozhraní pro kompilaci na vyžádání `/_i18n/<comp_key>/<lang>.js` a SSE odesílání při sledování souborů `.nt`.

### boot a runtimeMapBuild

Importuje se z `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: vyhodnocuje skutečné cesty k `@webc.site/i18n` a vestavěnému injektoru CSS a synchronně vrací `alias` pro Rsbuild a `dl_map` pro sestavení `dl`
- `i18nBootCode(opts)`: generuje sdílený `langConf` a bootovací kód pro vývojové sledování `/_i18n_watch`.

### stylCheck a stylCompile

Importujte z `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: zkontroluje, zda se v souborech končících na `/_.styl` nevyskytují pravidla `@import`; při zjištění odkazu mezi komponentami vyvolá strukturovanou chybu a doporučí import do souboru `_.js`
- `stylCompile(code, file_path, compress = false)`: nejprve provede `stylCheck` a poté pomocí [Stylus](https://stylus-lang.com/) zkompiluje kód na řetězec čistého CSS
