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

`rsbuildConf(opts = {})` objekteke konfigurasyonê ya Rsbuild ya tevahî diafirîne:

- `cwd`: peldanka bingeh a projeyê ye, bi xweber `process.cwd()` e.
- `entry`: objekteke têketinê ya Rsbuild e, mînak `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: peldanka derketinê ye, li gorî `cwd` ye, bi xweber `'dist'` e.
- `html_template`: rêya şablona rûpelê ye, tenê dema ku plugîna HTML nehatibe qedexekirin bandor dike.
- `asset_prefix`: pêşgirê navnîşana çavkaniyan e; dema ku were paşguhkirin, nirxa xweber a Rsbuild tê bikaranîn.
- `clean_dist`: diyar dike ka berî avakirinê peldanka derketinê were paqijkirin an na; bi xweber di moda hilberînê de çalak e.
- `flat_hash`: dema ku wekî `true` were danîn, çavkanî li peldanka bingeh a derketinê belav dike; heşeya naverokê ya 12-karakterî û paşgirên ku bi `flat_ext_li` hatin diyarkirin bi kar tîne. Pêşdîtina nîşandanê û avakirina malperê vê modê bi kar tînin.
- `single_bundle`: dema ku wekî `true` were danîn, blokkên kodê yên asînkron qedexe dike, şêwazan dike nav kodê û wêne û çavkaniyên din vediguherîne Data URL, da ku pakêteke yekane ya offline were çêkirin.
- `imports`: nexşeya girêdayîbûnên derve ye; mifte navê modulê an pêşgireke bi `/` ya dawî ye, importên lihevhatî wekî importên derve yên ESM-ê yên xwerû tên parastin.
- `flat_ext_li`: di moda `flat_hash` de lîsteya paşgirên `[js, css, font, svg, png]` e; bi xweber `['.js', '.css', '.woff2', '.svg', '.png']` e.
- `from_lang`: zimanê çavkanî ye, bi xweber `zh` e.
- `is_prod`: diyar dike ka moda hilberînê were çalakkirin an na; bi xweber `false` e. Piştî çalakkirinê `mode: 'production'` tê danîn û ji plugînan re tê şandin.
- `manifest` û `demo_manifest`: lîsteyên pakêtên zimanî yên moda hilberînê ne, ji bo afirandina `i18nReg` û `i18nDemo` tên bikaranîn.
- `define`: tabloya guherandina sabîtan di dema berhevkirinê de ye.
- `disable_html`: dema ku wekî `true` were danîn, plugîna HTML qedexe dike.
- `emit_manifest`: dema ku wekî `true` were danîn, pelê lîsteya Rsbuild diafirîne.
- `onI18n`: callback-a nûvekirina ferhengê `onI18n(comp_key)` ye; dema ku were paşguhkirin, nûvekirin bi rêya SSE tê weşandin.
- `extra_plugins`: lîsteya plugînên Rsbuild e ku piştî plugînên WebC tê zêdekirin.
- `extra_alias`: aliasên rêyan in ku piştî aliasên dema pêkanînê tê zêdekirin û dikarin nexşandina hundirîn biguherînin.

Konfigurasyon her tim jîngeha `web` bi kar tîne; dema guhdarîkirinê peldankên `.git`, `node_modules` û `i18n` di her astê de paşguh dike.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` ji rêya têketina xweber tê exportkirin; hemû qad dikarin bên paşguhkirin. `cwd` bi xweber `process.cwd()` e, `from_lang` bi xweber `zh` e, `is_prod` bi xweber `false` e û lîste bi xweber objektên vala ne.

Pêşgirê daxwazên pêşdebirinê `DEV_I18N_PREFIX` û rêya herikîna bûyeran `I18N_WATCH_PATH` ji `@webc.site/rsbuild/const.js` tên exportkirin, bi rêzê `/_i18n/` û `/_i18n_watch` in. Kiryarên plugînê ev in:

- Berî veguhertina `.styl`, `stylCheck` tê pêkanîn, paşê bi rêya `@1-/stylus` tê berhevkirin.
- Şablonên `.pug` wekî modulên nûvekirina DOM-ê yên aliyê gerokê tên berhevkirin.
- Bi rêya `i18nFile` ya `@webc.site/compile`, modulên ku makroya `$i18n` import dikin tên veguhertin; nêzîktirîn `i18n/<from_lang>/_.nt` ber bi jor ve tê dîtin û lêger li sînorê peldanka `demo/` bi xweber tê qutkirin, da ku pelên nîşandanê bi xeletî têgehên pêkhateya bingehîn ji derveyî sînorê xwe bi kar neynin.
- Di moda hilberînê de, têgehên pakêta sereke bi rêya `manifest` wekî `i18nReg` tên berhevkirin, têgehên pakêta nîşandanê jî bi rêya `demo_manifest` wekî `i18nDemo` tên berhevkirin.
- Servera pêşdebirinê navgîniya berhevkirina li gorî daxwazê ya `/_i18n/<comp_key>/<lang>.js` û şandina SSE ya `/_i18n_watch` pêşkêş dike. Piştî ku guhertinên pelên `.nt` werin dîtin, `onI18n(comp_key)` tê bangkirin; dema ku were paşguhkirin, peyam ji xerîdarên SSE re tê weşandin.

### boot û runtimeMapBuild

Ji `@webc.site/rsbuild/boot.js` tên wergirtin:

- `runtimeMapBuild()`: rêyên rastîn ên `@webc.site/rsbuild/css.js` û `@webc.site/pugc/rt.js` çareser dike û `{ alias, dl_map }` vedigerîne. `alias` ji aliyê Rsbuild ve ji bo çareserkirina importên dema pêkanînê tê bikaranîn; `dl_map` navên modulê bi `[navê pelê daxistinê, rêya mutleq]` re nexşîne.
- `i18nBootCode(opts)`: rêzek kodê ya destpêkirina ziman diafirîne. `opts` qadên jêrîn piştgirî dike:
  - `ui_root`: peldanka pêkhateyan e, ji bo dîtina `ui/$i18n/_.js` tê bikaranîn.
  - `lang_li`: lîsteya zimanên berdest e.
  - `from_lang`: zimanê çavkanî ye, bi xweber rêzeke vala ye.
  - `lang_expr`: rêzeka îfadeyê ye ku wekî zimanê destpêkê tê şandin; dema ku were paşguhkirin, dema pêkanînê ziman tespît dike.
  - `lang_hash_li`: lîsteya heşeyên pakêtên zimanî yên tevahiya malperê ye; dema ku were şandin, `setPacks(lang_base, lang_hash_li)` diafirîne.
  - `lang_base`: pêşgirê pakêtên zimanî ye, bi xweber `'/'` e.
  - `dev_watch`: dema ku wekî `true` were danîn, `devWatch` ji `$i18n/dev.js` tê importkirin û bi herikîna bûyerên nûvekirina germ ve tê girêdan.

### stylCheck û stylCompile

Ji `@webc.site/rsbuild/stylCheck.js` werbigirin:

- `stylCheck(code, file_path)`: hemû pelên ku bi `/_.styl` diqedin kontrol dike ka qaîdeyên `@import` tê de hene an na; dema ku referanseke di navbera pêkhateyan de were dîtin, xeletiya avakirî `[10, message]` avêje û pêşniyar dike ku di `_.js` de were importkirin.
- `stylCompile(code, file_path)`: pêşî `stylCheck` pêk tîne, paşê bi rêya `@1-/stylus` wê vediguherîne rêzeka CSS-ê ku navlêdana xwerû diparêze. Pêşdîtina pêşdebirinê, avakirina malperê û belavkirina pêkhateyan hemû vê xala têketinê bi hev re bi kar tînin.

### Têxe kirina şêwazan û herikîna bûyeran

- Ji `@webc.site/rsbuild/css.js` tê importkirin. Nivîsa şêwazan di belgeya diyarkirî an Shadow Root de vedixumîne, li gorî konteynerê dubareyan paqij dike, `CSSStyleSheet` an `<style>`-a ku hatiye xistin vedigerîne; heke dubare an nebaş be, `null` vedigerîne.
- Di belgeyê de girêdana tabloya şêwazan a ku ber bi `url` ve diçe vedixumîne, li gorî navnîşê dubareyan paqij dike, `<link>` an `null` vedigerîne.
- `sseHub()`: Ji `@webc.site/rsbuild/sse.js` tê importkirin û `{ serve, broadcast, close }` vedigerîne. `serve(req, res)` bersiva SSE distîne, `broadcast(data = 'reload')` peyam belav dike, û `close()` hemû xerîdar bi dawî dike û vala dike.
