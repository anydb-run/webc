# @webc.site/rsbuild

Pêvekên kompîlasyonê, kontrolkera şêwazê û çêkerê rêberiya giştî ji bo webc bi [Rsbuild](https://rsbuild.dev/).

Berpirsiyarê girêdana kompîlasyona Stylusê û kontrolkirina sînordariyên şêwazê di navbera pêkhateyan de, nivîsandina makroyên `$i18n` li gorî sînorên pêkhate/nîşandanê, peydakirina pakêtên zimanî yên li gorî daxwazê di dema pêşxistinê de û navgîna nûvekirina germ a SSE, herwiha çêkirina nexşeya rêyên dema xebitandinê û koda rêberiyê ye.

## Bikaranîn

Numûne ji [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Konfîgurasyona bi pêvekên kompîlasyonê yên WebC Stylus û $i18n çêbike
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Rêzikên şêwazên pêkhateyan kontrol bike (@import di navbera pêkhateyan de di pelên _.styl de qedexe ye)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Navgîn

### rsbuildConf

`rsbuildConf(opts)` objeya temam a mîhengên Rsbuild diafirîne:

- Vebijarkên giştî: `cwd`、`entry`、`out_dir`（bixweber `'dist'`）、`from_lang`、`is_prod`、`manifest`、`demo_manifest`、`define`、`extra_plugins`、`extra_alias`
- Vebijarkên derxistinê û rûpelê: `html_template`、`asset_prefix`、`clean_dist`、`disable_html`、`emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` û rêya herikîna bûyeran `I18N_WATCH_PATH`（`'/_i18n_watch'`）herwiha fonksiyonên alîkar `compDirFind`、`devLangLoad` ji xala derxistina bixweber tên derxistin:

- Pêşî veguhastina pelên `.styl`, `stylCheck` tê pêkanîn
- Dema ku modûlên `.js` ên ku `$i18n` dihewînin tên veguherandin, ber bi jor ve nêzîktirîn `i18n/<from_lang>/_.nt` tê dîtin（û li sînorê peldanka `demo/` bixweber tê qutkirin, da ku pelên nîşandanê bi xeletî ji sînor derbas bibin û têgeyên bingehîn ên pêkhate bi kar neynin）
- Di moda hilberînê de, têgehên pakêta sereke bi rêya `manifest` tên kompîlekirin û dibin `i18nReg`；têgehên pakêta nîşandanê bi rêya `demo_manifest` tên kompîlekirin û dibin `i18nComp`；servera pêşxistinê navgîna kompîlasyona li gorî daxwazê ya `/_i18n/<comp_key>/<lang>.js` û şandina SSE ya guhertina pelên `.nt` bi hundir ve dihewîne

### boot û runtimeMapBuild

Ji `@webc.site/rsbuild/boot.js` tên wergirtin:

- `runtimeMapBuild()`：`@webc.site/i18n` û rêya rastîn a derxistina CSS-ê ya hundirîn analîz dike, bi awayekî hevdem `alias`-a Rsbuild û `dl_map`-a ji bo avakirina `dl` vedigere
- `i18nBootCode(opts)`: `langConf`-a hevpar û koda rêberiya guhertina pêşxistinê ya `/_i18n_watch` çêdike

### stylCheck û stylCompile

Ji `@webc.site/rsbuild/stylCheck.js` werbigirin:

- `stylCheck(code, file_path)`: Kontrol dike ka di hemû pelên ku bi `/_.styl` bi dawî dibin de rêzikên `@import` hene an na; dema ku referanseke di navbera pêkhateyan de tê dîtin, xeletiya avakirî derdixe û daxwaza importê di pelên `_.js` de nîşan dide
- `stylCompile(code, file_path, compress = false)`: Pêşî `stylCheck` pêk tîne, paşê bi [Stylus](https://stylus-lang.com/) wê veguherîne rêzikeke CSS ya saf
