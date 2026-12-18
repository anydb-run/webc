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

`rsbuildConf(opts = {})` gjeneron objektin e plotë të konfigurimit të Rsbuild:

- `cwd`: direktoria rrënjë e projektit, me vlerë parazgjedhëse `process.cwd()`.
- `entry`: objekti hyrës i Rsbuild, për shembull `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: direktoria e daljes, relativisht me `cwd`, me vlerë parazgjedhëse `'dist'`.
- `html_template`: rruga e shabllonit të faqes, vlen vetëm kur shtojca HTML nuk është çaktivizuar.
- `asset_prefix`: parashtesa e adresës së burimeve; nëse mungon, përdoret vlera parazgjedhëse e Rsbuild.
- `clean_dist`: nëse direktoria e daljes duhet pastruar para ndërtimit; aktivizohet parazgjedhësisht në modalitetin e prodhimit.
- `flat_hash`: kur caktohet `true`, burimet shpërndahen në direktorinë rrënjë të daljes, duke përdorur një hashe përmbajtjeje 12-shifror dhe mbaresën e përcaktuar nga `flat_ext_li`. Ky modalitet përdoret për parashikimin demonstrues dhe ndërtimin e faqes.
- `single_bundle`: kur caktohet `true`, çaktivizon blloqet asinkrone dhe stilet e integruara, si dhe i shndërron imazhet dhe burime të tjera në Data URL, duke gjeneruar një paketë të vetme jashtë rrjetit.
- `imports`: hartëzimi i varësive të jashtme; çelësat janë emrat e moduleve ose parashtesa me `/` në fund. Importet përkatëse ruhen si importe të jashtme ESM origjinale.
- `flat_ext_li`: lista e mbaresave `[js, css, font, svg, png]` në modalitetin `flat_hash`, me vlerë parazgjedhëse `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: gjuha burimore, me vlerë parazgjedhëse `zh`.
- `is_prod`: nëse aktivizohet modaliteti i prodhimit, me vlerë parazgjedhëse `false`. Pas aktivizimit, caktohet `mode: 'production'` dhe i përcillet shtojcave.
- `manifest` dhe `demo_manifest`: lista e paketave gjuhësore në modalitetin e prodhimit, e përdorur për të gjeneruar `i18nReg` dhe `i18nDemo`.
- `define`: tabela e zëvendësimit të konstanteve gjatë kompilimit.
- `disable_html`: kur caktohet `true`, çaktivizon shtojcën HTML.
- `emit_manifest`: kur caktohet `true`, gjeneron skedarin e manifestit të Rsbuild.
- `onI18n`: funksioni kthyes për përditësimin e fjalorit `onI18n(comp_key)`; nëse mungon, përditësimi transmetohet përmes SSE.
- `extra_plugins`: lista e shtojcave të Rsbuild që i shtohen shtojcave të WebC.
- `extra_alias`: aliaset e rrugëve që i shtohen aliasëve të kohës së ekzekutimit dhe mund të mbivendosin hartëzimet e integruara.

Konfigurimi përdor gjithmonë mjedisin `web`; gjatë monitorimit, anashkalohen direktoriet `.git`, `node_modules` dhe `i18n` në çdo nivel.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` eksportohet nga hyrja parazgjedhëse; të gjitha fushat mund të mungojnë. `cwd` ka vlerë parazgjedhëse `process.cwd()`, `from_lang` ka vlerë parazgjedhëse `zh`, `is_prod` ka vlerë parazgjedhëse `false`, ndërsa listat kanë vlerë parazgjedhëse objekt të zbrazët.

Parashtesa e kërkesave të zhvillimit `DEV_I18N_PREFIX` dhe rruga e rrjedhës së ngjarjeve `I18N_WATCH_PATH` eksportohen nga `@webc.site/rsbuild/const.js` dhe janë përkatësisht `/_i18n/` dhe `/_i18n_watch`. Sjellja e shtojcës përfshin:

- Përpara konvertimit të skedarëve `.styl`, ekzekutohet `stylCheck` dhe më pas ata kompilohen me `@1-/stylus`.
- Shabllonet `.pug` kompilohen në module për përditësimin e DOM-it në shfletues.
- Përmes `i18nFile` të `@webc.site/compile`, konvertohen modulet që importojnë makron `$i18n`. Gjatë kësaj procesi lokalizohet skedari më i afërt `i18n/<from_lang>/_.nt` dhe, në kufirin e direktorisë `demo/`, importi ndërpritet automatikisht për të parandaluar përdorimin e gabuar të termave të komponentit bazë nga skedarët demonstrues.
- Në modalitetin e prodhimit, termat e paketës kryesore përpunohen sipas `manifest` për të gjeneruar `i18nReg`, ndërsa termat e paketës demonstruese përpunohen sipas `demo_manifest` për të gjeneruar `i18nDemo`.
- Sërveri i zhvillimit ofron ndërfaqen e kompilimit sipas kërkesës `/_i18n/<comp_key>/<lang>.js` dhe transmetimin SSE përmes `/_i18n_watch`. Pas ndryshimit të skedarëve `.nt`, thirret `onI18n(comp_key)`; nëse mungon, përditësimi transmetohet ndaj klientëve SSE.

### boot dhe runtimeMapBuild

Importoni nga `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: analizon rrugët reale të `@webc.site/rsbuild/css.js` dhe `@webc.site/pugc/rt.js` dhe kthen `{ alias, dl_map }`. `alias` përdoret nga Rsbuild për të analizuar importet e kohës së ekzekutimit, ndërsa `dl_map` hartëzon emrat e moduleve në `[emri i skedarit për shkarkim, rruga absolute]`.
- `i18nBootCode(opts)`: gjeneron vargun e kodit udhëzues gjuhësor. `opts` mbështet fushat e mëposhtme:
  - `ui_root`: direktoria e komponentëve, e përdorur për të lokalizuar `ui/$i18n/_.js`.
  - `lang_li`: lista e gjuhëve të disponueshme.
  - `from_lang`: gjuha burimore, me vlerë parazgjedhëse varg të zbrazët.
  - `lang_expr`: varg shprehjeje që përcillet si gjuha fillestare; nëse mungon, gjuha zbulohet gjatë kohës së ekzekutimit.
  - `lang_hash_li`: lista e hasheve të paketave gjuhësore të gjithë faqes; kur përcillet, gjeneron `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: parashtesa e paketave gjuhësore, me vlerë parazgjedhëse `'/'`.
  - `dev_watch`: kur caktohet `true`, importon `devWatch` nga `$i18n/dev.js` dhe e lidh me rrjedhën e ngjarjeve të përditësimit të nxehtë.

### stylCheck dhe stylCompile

Importohet nga `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: kontrollon nëse skedarët që përfundojnë me `/_.styl` përmbajnë rregulla `@import`. Kur zbulon referenca ndërmjet komponentëve, hedh një gabim të strukturuar `[10, message]` dhe sugjeron importimin në `_.js`.
- `stylCompile(code, file_path)`: ekzekuton fillimisht `stylCheck` dhe më pas i kompilon skedarët me `@1-/stylus` në vargje CSS që ruajnë ngulitjen origjinale. Ky hyrës përdoret nga parashikimi i zhvillimit, ndërtimi i faqes dhe shpërndarja e komponentëve.

### Injektimi i stileve dhe rrjedha e ngjarjeve

- `css(txt, root = globalThis.document)`：Importohet nga `@webc.site/rsbuild/css.js`. Injekton tekstin e stileve në dokumentin e caktuar ose në Shadow Root, heq duplikimet sipas kontejnerit, kthen `CSSStyleSheet`-in ose elementin `<style>` të injektuar; kur është i përsëritur ose i pavlefshëm, kthen `null`.
- `cssLoad(url, doc = globalThis.document)`：Injekton në dokument një lidhje tabela stilesh që tregon `url`-in, heq duplikimet sipas adresës, kthen elementin `<link>` ose `null`.
- `sseHub()`：Importohet nga `@webc.site/rsbuild/sse.js` dhe kthen `{ serve, broadcast, close }`. `serve(req, res)` merr përsipër përgjigjen SSE, `broadcast(data = 'reload')` transmeton mesazhin, ndërsa `close()` e mbyll dhe zbraz të gjithë klientët.
