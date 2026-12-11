# @webc.site/rsbuild

Shtojcë kompilimi, kontrollues stili dhe gjenerator udhëzues publik për [Rsbuild](https://rsbuild.dev/), të orientuara për webc.

Përgjegjëse për montimin e kompilimit Stylus dhe kontrollin e kufizimeve të stilit ndërmjet komponentëve, ripërvetësimin e makrove `$i18n` sipas kufijve komponent/demonstrim, sigurimin e pakove gjuhësore sipas kërkesës gjatë zhvillimit dhe ndërfaqes SSE për rifreskimin e nxehtë, si dhe gjenerimin e hartës së rrugëve në kohë ekzekutimi dhe kodit udhëzues.

## Përdorimi

Shembulli vjen nga [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Gjeneroni konfigurimin me shtojcët e kompilimit WebC Stylus dhe $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Verifikoni rregullat e stilit të komponentëve (ndalohet @import ndërmjet komponentëve në _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Ndërfaqet

### rsbuildConf

`rsbuildConf(opts)` gjeneron objektin e plotë të konfigurimit të Rsbuild:

- Opsione të përgjithshme: `cwd`, `entry`, `out_dir` (parëzgjelur `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Opsione për daljen dhe faqen: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` dhe rruga e rrjedhës së ngjarjeve `I18N_WATCH_PATH` (`'/_i18n_watch'`), si edhe funksionet ndihmëse `compDirFind`, `devLangLoad` eksportohen nga hyrja e parëzgjegur:

- Përpara konvertimit të `.styl`, ekzekutohet `stylCheck`
- Gjatë konvertimit të moduleve `.js` që përmbajnë `$i18n`, lokalizon lart skedarin më të afërt `i18n/<from_lang>/_.nt` (dhe ndërpritet automatikisht në kufirin e drejtorisë `demo/`, për të parandaluar përdorimin e gabuar të termave të komponentit nga skedarët e demonstrimit)
- Në modalitetin e prodhimit, termat e paketës kryesore përpunohen përmes `manifest` duke u kompiluar si `i18nReg`, ndërsa termat e paketës së demonstrimit përmes `demo_manifest` duke u kompiluar si `i18nComp`; serveri i zhvillimit përfshin ndërfaqen e kompilimit sipas kërkesës `/_i18n/<comp_key>/<lang>.js` dhe dërgesat SSE për monitorimin e skedarëve `.nt`

### boot dhe runtimeMapBuild

Importoni nga `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：përcakton rrugët reale të `@webc.site/i18n` dhe injektorit të integruar CSS, duke kthyer njëkohësisht `alias`-in e Rsbuild-it dhe `dl_map` për ndërtimin me `dl`
- `i18nBootCode(opts)`: Gjeneron `langConf`-in e përbashkët dhe kodin udhëzues për monitorimin e zhvillimit në `/_i18n_watch`

### stylCheck dhe stylCompile

Importohet nga `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Kontrollon nëse skedarët që përfundojnë me `/_.styl` përmbajnë rregulla `@import`; kur zbulohet referencë ndërmjet komponentëve, nxjerr një gabim të strukturuar dhe sugjeron importimin në `_.js`
- `stylCompile(code, file_path, compress = false)`: Fillimisht ekzekuton `stylCheck`, pastaj përdor [Stylus](https://stylus-lang.com/) për ta kompjiluar në një varg CSS të pastër
