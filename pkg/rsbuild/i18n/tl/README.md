# @webc.site/rsbuild

Isang [Rsbuild](https://rsbuild.dev/) compilation plugin, style checker, at public bootstrapper para sa webc.

Responsable sa pag-a-attach ng Stylus compilation at cross-component style constraint checking, pagre-rewrite ng `$i18n` macro ayon sa component/demo boundary, pagbibigay ng on-demand language pack at SSE hot-refresh interface sa development phase, at pagbuo ng runtime path mapping at bootstrap code.

## Paggamit

Ang demo ay mula sa [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Bumubuo ng configuration na may WebC Stylus at $i18n compilation plugins
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// I-validate ang mga panuntunan sa style ng component (ipinagbabawal ang cross-component @import sa _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Mga Interface

### rsbuildConf

Ang `rsbuildConf(opts)` ay bumubuo ng kumpletong Rsbuild configuration object:

- Mga pangkalahatang opsyon: `cwd`, `entry`, `out_dir` (default na `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Mga opsyon sa output at page: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` kasama ang event-stream path na `I18N_WATCH_PATH` (`'/_i18n_watch'`) at mga helper function na `compDirFind` at `devLangLoad` ay in-export mula sa default entry:

- Bago i-convert ang `.styl`, isagawa ang `stylCheck`
- Sa pag-convert ng `.js` module na may kasamang `$i18n`, hinahanap pataas ang pinakamalapit na `i18n/<from_lang>/_.nt` (at awtomatikong hihinto sa boundary ng `demo/` directory upang maiwasang ang mga demo file ay magpakalubog nang mali sa mga term ng component body)
- Sa production mode, ang mga term ng main bundle ay pinalalayo sa `manifest` at kinoco-compile bilang `i18nReg`; ang mga term ng demo bundle naman ay pinalalayo sa `demo_manifest` at kinoco-compile bilang `i18nComp`; ang development server ay may built-in na `/_i18n/<comp_key>/<lang>.js` on-demand compilation interface at SSE push para sa monitoring ng mga `.nt` file

### boot at runtimeMapBuild

I-import mula sa `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: ini-parse ang `@webc.site/i18n` at ang tunay na path ng built-in na CSS injector, sabay na ibinabalik ang `alias` ng Rsbuild at ang `dl_map` para sa build ng `dl`
- `i18nBootCode(opts)`: Nagbuubong shared `langConf` at development monitoring bootstrap code para sa `/_i18n_watch`

### stylCheck at stylCompile

I-import mula sa `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Sinusuri kung may `@import` rule sa lahat ng file na nagtatapos sa `/_.styl`; kapag may natukoy na cross-component reference, maglalabas ito ng structured error at magmumungkahi na i-import ito sa `_.js`
- `stylCompile(code, file_path, compress = false)`: Una, isasagawa ang `stylCheck`, pagkatapos ay ginagamit ang [Stylus](https://stylus-lang.com/) para i-compile sa purong CSS string
