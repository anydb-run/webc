# @webc.site/rsbuild

Paket i përbashkët shtojcave dhe middleware-un të serverit të zhvillimit me [Rsbuild](https://rsbuild.dev/) për ndërtimet në dy anët Web dhe [Lynx](https://lynxjs.org/).

Përgjegjës për montimin e kompjilimit të Stylus dhe kontrollin e kufizimeve të stilit ndërmjet komponentëve, rishkrimin në kohë reale të makrove `$i18n`, ofrimin e ndërfaqes për kërkesat e pakove gjuhësore gjatë zhvillimit dhe rifreskimin e nxehtë të ndryshimeve të skedarëve, si edhe ndërfaqen e indeksit të burimeve të faqes së shfaqjes së komponentëve.

## Përdorimi

Shembulli vjen nga [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Gjeneroni konfigurimin e Web Rsbuild me middleware-un e zhvillimit të faqes së shfaqjes
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Gjeneroni konfigurimin e Lynx Rsbuild me kanal rimbushjeje SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Verifikoni rregullat e stilit të komponentëve (ndalohet @import ndërmjet komponentëve në _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Ndërfaqet

### rsbuildConf

`await rsbuildConf(opts)` gjeneron objektin e plotë të konfigurimit të Rsbuild:

- Opsione të përgjithshme: `cwd`, `target` (`'web'` ose `'lynx'`), `entry`, `out_dir` (parazgjedhur `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Opsione specifike për Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Kur zgjidhet `target: 'lynx'`, ngarkohet [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), `@webc.site/web`, `clip.js` dhe `scroll.js` ridrejtohen automatikisht drejt zbatimeve përkatëse të [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) dhe konfigurohet strategjia e ndarjes `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` dhe rruga e rrjedhës së ngjarjeve të qëndrueshme `I18N_WATCH_PATH` (`'/_i18n_watch'`) eksportohen nga hyrja parazgjedhur:

- Përpara konvertimit të `.styl`, ekzekutohet `stylCheck`
- Kur konvertohen module `.js` që përmbajnë `$i18n`, gjendet duke u ngjitur lart skedari `i18n/<from_lang>/_.nt` i komponentit dhe thirret `i18nTransform`
- Serveri i zhvillimit integron ndërfaqen e kompjilimit sipas kërkesës `/_i18n/<comp_key>/<lang>.js` dhe dërgesat SSE për ndjekjen e ndryshimeve të skedarëve `.nt`

### stylCheck dhe stylCompile

Importohet nga `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Kontrollon nëse skedarët që përfundojnë me `/_.styl` përmbajnë rregulla `@import`; kur zbulohet referencë ndërmjet komponentëve, nxjerr një gabim të strukturuar dhe sugjeron importimin në `_.js`
- `stylCompile(code, file_path, compress = false)`: Fillimisht ekzekuton `stylCheck`, pastaj përdor [Stylus](https://stylus-lang.com/) për ta kompjiluar në një varg CSS të pastër

### pluginLynxReload dhe lanIpFind

Importohet nga `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: Regjistron përfundin e SSE-s `RELOAD_PATH` (`'/_webc_reload'`); pas çdo kompjilimi incremental pa gabime të Lynx, dërgon `data: reload` te klienti mikpritës
- `lanIpFind()`: Kthen adresën e parë IPv4 jo-loopback të rrjetit lokal, për skanimin me kod QR ose futjen e adresës së debugimit nga pajisjet celulare

### Mjetet dhe shtojcat e faqes së shfaqjes

Importohet nga `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: Në modalitetin e zhvillimit të faqes së shfaqjes, ndalon kërkesat për `/ls/<lang>.json` dhe `/doc/<Comp>/<lang>.md` dhe kthen dinamikisht listën e komponentëve dhe dokumentacionin
- Eksportime ndihmëse: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
