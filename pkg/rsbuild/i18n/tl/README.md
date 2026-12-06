# @webc.site/rsbuild

Isang pinagsama-samang set ng mga plugin at middleware para sa development server ng [Rsbuild](https://rsbuild.dev/) na sumusuporta sa pag-build sa parehong Web at [Lynx](https://lynxjs.org/).

Responsableng mount ng Stylus compilation at cross-component style constraint checks, real-time na pag-rewrite ng `$i18n` macro, pagbibigay ng development-phase language pack request interface at hot refresh sa pagbabago ng file, pati na rin ng resource index interface para sa component showcase site.

## Paggamit

Ang demo ay mula sa [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Bumuo ng Web Rsbuild configuration na may development middleware para sa showcase site
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Bumuo ng Lynx Rsbuild configuration na may SSE reload channel
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// I-validate ang mga panuntunan sa style ng component (ipinagbabawal ang cross-component @import sa _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Mga Interface

### rsbuildConf

Ang `await rsbuildConf(opts)` ay nagbibigay ng kumpletong Rsbuild configuration object:

- Mga pangkalahatang opsyon: `cwd`, `target` (`'web'` o `'lynx'`), `entry`, `out_dir` (default na `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Mga opsyon na eksklusibo sa Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Kapag napili ang `target: 'lynx'`, i-load ang [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), awtomatikong i-redirect ang `@webc.site/web`, `clip.js`, at `scroll.js` sa kaukulang implementasyon sa [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx), at i-configure ang `all-in-one` na split packaging strategy

### pluginWebc

Ang `pluginWebc({ cwd, from_lang, is_prod, manifest })` at ang permanenteng event stream path na `I18N_WATCH_PATH` (`'/_i18n_watch'`) ay ini-export mula sa default entry:

- Bago i-convert ang `.styl`, isagawa ang `stylCheck`
- Kapag kinokonvert ang `.js` module na may `$i18n`, hanapin pataas ang `i18n/<from_lang>/_.nt` ng component at tawagin ang `i18nTransform`
- Ang built-in na development server ay may on-demand compilation interface na `/_i18n/<comp_key>/<lang>.js` at SSE push para sa pag-monitor ng mga `.nt` file

### stylCheck at stylCompile

I-import mula sa `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Sinusuri kung may `@import` rule sa lahat ng file na nagtatapos sa `/_.styl`; kapag may natukoy na cross-component reference, maglalabas ito ng structured error at magmumungkahi na i-import ito sa `_.js`
- `stylCompile(code, file_path, compress = false)`: Una, isasagawa ang `stylCheck`, pagkatapos ay ginagamit ang [Stylus](https://stylus-lang.com/) para i-compile sa purong CSS string

### pluginLynxReload at lanIpFind

I-import mula sa `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: Nagrerehistro ng `RELOAD_PATH` (`'/_webc_reload'`) SSE endpoint; pagkatapos ng bawat error-free na incremental Lynx compilation, magpu-push ng `data: reload` sa host client
- `lanIpFind()`: Nagbabalik ng unang non-loopback na IPv4 LAN address ng lokal na machine, para sa pag-scan ng QR code o pag-input ng debug address sa mga mobile device

### Mga Tool at Plugin para sa Showcase Site

I-import mula sa `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: Sa development mode ng showcase site, i-intercept ang `/ls/<lang>.json` at `/doc/<Comp>/<lang>.md` upang dinamikong ibalik ang component list at dokumentasyon
- Mga pantulong na export: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
