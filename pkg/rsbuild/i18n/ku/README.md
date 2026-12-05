# @webc.site/rsbuild

Komeleke pêvekên [Rsbuild](https://rsbuild.dev/) û navberên servera pêşdebirinê yên ku avakirina du-alî ya Web û [Lynx](https://lynxjs.org/) yekdike.

Berpirsiyarê girêdana veguhastina Stylus û kontrolkirina sînordariyên şêwazên di navbera pêkhateyan de, guhertina rastdem a makroyên `$i18n`, peydakirina navgîniyên daxwazên pakêtên zimanî di dema pêşdebirinê û nûvekirina germ a guhertinên pelan, herwiha navgîniya nîşaneya çavkaniyên malpera pêşandana pêkhateyan.

## Bikaranîn

Numûne ji [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Konfîgurasyona Web Rsbuild bi navberên pêşdebirina malpera pêşandanê çêke
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Konfîgurasyona Lynx Rsbuild bi kanala nûvekirina SSE çêke
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Rêzikên şêwazên pêkhateyan kontrol bike (@import di navbera pêkhateyan de di pelên _.styl de qedexe ye)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Navgîn

### rsbuildConf

`await rsbuildConf(opts)` objeya temam a konfîgurasyona Rsbuild çêdike:

- Vebijarkên giştî: `cwd`, `target` (`'web'` an `'lynx'`), `entry`, `out_dir` (bixweber `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Vebijarkên taybet ên Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Dema ku `target: 'lynx'` tê hilbijartin, [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) tê barkirin; `@webc.site/web`, `clip.js` û `scroll.js` bixweber ber bi pêkanînên têkildar ên [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) ve tên rêberkirin û stratejiya parçekirina `all-in-one` tê mîhengkirin

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` û rêya herdemî ya herikîna bûyeran `I18N_WATCH_PATH` (`'/_i18n_watch'`) ji xala destpêkê ya bixweber tên derxistin:

- Pêşî veguhastina pelên `.styl`, `stylCheck` tê pêkanîn
- Dema ku modûlên `.js` yên xwedî `$i18n` tên veguhastin, pelê `i18n/<from_lang>/_.nt` yê pêkhate ber bi jor ve tê dîtin û `i18nTransform` tê gazîkirin
- Servera pêşdebirinê navgîniya veguhastina li gorî daxwazê ya `/_i18n/<comp_key>/<lang>.js` û şandina SSE ya ji bo çavdêriya pelên `.nt` bi xwe dihewîne

### stylCheck û stylCompile

Ji `@webc.site/rsbuild/stylCheck.js` werbigirin:

- `stylCheck(code, file_path)`: Kontrol dike ka di hemû pelên ku bi `/_.styl` bi dawî dibin de rêzikên `@import` hene an na; dema ku referanseke di navbera pêkhateyan de tê dîtin, xeletiya avakirî derdixe û daxwaza importê di pelên `_.js` de nîşan dide
- `stylCompile(code, file_path, compress = false)`: Pêşî `stylCheck` pêk tîne, paşê bi [Stylus](https://stylus-lang.com/) wê veguherîne rêzikeke CSS ya saf

### pluginLynxReload û lanIpFind

Ji `@webc.site/rsbuild/lynxReload.js` werbigirin:

- `pluginLynxReload()`: Xala dawiya SSE ya `RELOAD_PATH` (`'/_webc_reload'`) tomar dike; piştî her veguhastineke zêdekirî û bêxelet a Lynx, `data: reload` ji bo klienê mêvandar tê şandin
- `lanIpFind()`: Adresa yekem a IPv4 ya tora herêmî ya ne-loopback a li ser vê makîneyê vedigere, da ku amûrên mobîl bi skanê an bi têxistina adreseke debugê pêk bînin

### Amûr û pêvekên malpera pêşandanê

Ji `@webc.site/rsbuild/site.js` werbigirin:

- `pluginSite({ cwd, ui_dir, from_lang })`: Di moda pêşdebirina malpera pêşandanê de, daxwazên `/ls/<lang>.json` û `/doc/<Comp>/<lang>.md` asteng dike û lîsteya pêkhateyan û belgeyan bi awayekî dînamîk vedigere
- Derxistinên alîkar: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
