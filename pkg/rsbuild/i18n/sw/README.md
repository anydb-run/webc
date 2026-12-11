# @webc.site/rsbuild

Kiungio cha ukombozi, kizungushaji cha mitindo na kizalishaji cha mwongozo wa pamoja cha [Rsbuild](https://rsbuild.dev/) kilicholenga webc.

Huwajibika kwa kuunganisha ukombozi wa Stylus na ukaguzi wa vizuizi vya mitindo kati ya vipande, kubadilisha makro ya `$i18n` kulingana na mipaka ya kipande/onyesho, kutoa vifurushi vya lugha kadiri inavyohitajika wakati wa maendeleo pamoja na kiolesura cha SSE cha kusasisha kwa joto, na kuzalisha ramani ya njia za wakati wa uendeshaji pamoja na msimbo wa mwongozo.

## Matumizi

Onyesho linatokana na [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Zalisha usanidi wenyo vichaguzi vya ukombozi vya Stylus vya WebC na `$i18n`
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Thibitisha kanuni za mitindo ya vipengele (kuzuia @import kati ya vipengele katika _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Vigezo

### rsbuildConf

`rsbuildConf(opts)` huzalisha kifungo kamili cha usanidi wa Rsbuild:

- Chaguo za jumla: `cwd`, `entry`, `out_dir` (chaguo-msingi `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Chaguo za toleo na ukurasa: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` pamoja na njia ya mtiririko wa matukio `I18N_WATCH_PATH` (`'/_i18n_watch'`) na vitendaji vya kusaidia `compDirFind`, `devLangLoad` hutolewa kutoka kwenye sehemu ya kuingilia chaguo-msingi:

- Kabla ya kubadilisha `.styl`, `stylCheck` hutekelezwa
- Wakati wa kubadilisha moduli za `.js` zenye `$i18n`, huchunguza juu hadi faili ya karibu zaidi ya `i18n/<from_lang>/_.nt` (na hukata kiotomatiki kwenye mipaka ya direktori ya `demo/` ili kuzuia faili za onesho kutumia vibaya vibetshi vya kiini cha kipande kutoka nje ya mpaka)
- Katika hali ya uzalishaji, vibetshi vya kundi kuu hutumia `manifest` na kubadilishwa kuwa `i18nReg`; vya kundi la onesho hutumia `demo_manifest` na kubadilishwa kuwa `i18nComp`; seva ya maendeleo huwa na kiolesura cha ndani cha `/_i18n/<comp_key>/<lang>.js` cha kubadilisha kadiri inavyohitajika pamoja na SSE ya kutuma taarifa za kusikiliza faili za `.nt`

### boot na runtimeMapBuild

Kuingiza kutoka `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：huchanganua njia halisi za `@webc.site/i18n` na chowekesha cha CSS kilichojengewa ndani, huku ikirudisha kwa pamoja `alias` ya Rsbuild na `dl_map` inayotumiwa katika ujenzi wa `dl`
- `i18nBootCode(opts)`: Huzalisha `langConf` ya pamoja na msimbo wa mwongozo wa kusikiliza wakati wa maendeleo wa `/_i18n_watch`

### stylCheck na stylCompile

Iingize kutoka `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Inachunguza kama faili zote zinazoishia kwa `/_.styl` zina kanuni za `@import`; ikiwa marejeo kati ya vipengele yanapatikana, hutoa hitilafu yenye muundo na kuonaanisha kuongeza katika `_.js`
- `stylCompile(code, file_path, compress = false)`: Hatafuta kwanza `stylCheck`, kisha hutumia [Stylus](https://stylus-lang.com/) kuikokotoa kuwa mfuatano safi wa CSS
