# @webc.site/rsbuild

Kompila kromprogramo, stila kontrolilo kaj komuna startkodgenerilo por [Rsbuild](https://rsbuild.dev/) orientita al webc.

Respondecas pri aligado de Stylus-kompilado kaj kontrolado de stilaj limigoj inter komponantoj, transformado de la makro `$i18n` laŭ la limoj de komponanto/prezento, provado de lingvopakaĵoj laŭdeziro kaj SSE-varmaj refreŝigoj dum disvolvado, kaj generado de vojkartado kaj startkodo por rula tempo.

## Uzado

Ekzemplo el [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generi agordon kun WebC Stylus- kaj `$i18n`-kromprogramoj
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Kontrolu la komponentajn stilarolegojn (interkompona @import en _.styl estas malpermesita)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Interface

### rsbuildConf

`rsbuildConf(opts)` generas plenan Rsbuild-konfiguran objekton:

- Ĝeneralaj opcioj: `cwd`, `entry`, `out_dir` (defaŭlte `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Eligaĵaj kaj paĝaj opcioj: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, la eventflua vojo `I18N_WATCH_PATH` (`'/_i18n_watch'`), kaj la helpaj funkcioj `compDirFind` kaj `devLangLoad` estas eksportataj el la defaŭlta enirejo:

- Antaŭ la konverso de `.styl`, ekzecu `stylCheck`
- Kiam transformas `.js`-modulon enhavantan `$i18n`, serĉi supren la plej proksiman `i18n/<from_lang>/_.nt` (kaj aŭtomate ĉesi ĉe la limo de la `demo/`-direktorio, por malhelpi ke prezentaj dosieroj erare uzu terminojn de la komponanto mem)
- En produktada reĝimo, la terminoj de la ĉefa pakaĵo estas kompilitaj per `manifest` al `i18nReg`, dum tiuj de la prezentpakaĵo estas kompilitaj per `demo_manifest` al `i18nComp`; la disvolva servilo enkonstruas la interfacon `/_i18n/<comp_key>/<lang>.js` por kompilado laŭdeziro kaj SSE-elsendojn por aŭskultado de `.nt`-dosieroj

### boot kaj runtimeMapBuild

Importi el `@webc.site/rsbuild/boot.js`:

- runtimeMapBuild(): analizas la realajn vojojn de `@webc.site/i18n` kaj de la enkonstruita CSS-injektilo, kaj samtempe returnas la Rsbuild `alias` kaj la `dl_map` por konstruado per `dl`
- `i18nBootCode(opts)`: generas la komunan `langConf` kaj la startkodon por aŭskultado de `/_i18n_watch` en disvolvado

### stylCheck kaj stylCompile

Enportita el `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: kontrolu ĉu iu ajn dosiero, kiu finiĝas per `/_.styl`, enhavas `@import`-regulon; se troviĝas interkomponenta referenco, lanĉu strukturan eraron kaj sugestu enporti en `_.js`
- `stylCompile(code, file_path, compress = false)`: unue ekzeku `stylCheck`, poste uzante [Stylus](https://stylus-lang.com/) kompilu al pura CSS-ĉeno
