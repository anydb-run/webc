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

`rsbuildConf(opts = {})` nagbibigay ng kumpletong Rsbuild configuration object:

- `cwd`: root directory ng proyekto, default ay `process.cwd()`.
- `entry`: entry object ng Rsbuild, halimbawa `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: output directory, relative sa `cwd`, default ay `'dist'`.
- `html_template`: path ng page template, epektibo lamang kapag hindi naka-disable ang HTML plugin.
- `asset_prefix`: prefix ng address ng resource; kapag tinanggal, gagamitin ang default value ng Rsbuild.
- `clean_dist`: kung lilinisin ang output directory bago ang build, default na naka-enable sa production mode.
- `flat_hash`: kapag itinakda sa `true`, ilalagay nang patag ang mga resource sa root ng output, gamit ang 12-character content hash at ang suffix na tinukoy ng `flat_ext_li`. Ginagamit ang mode na ito para sa demo preview at site build.
- `single_bundle`: kapag itinakda sa `true`, i-disable ang asynchronous code blocks at inline styles, at i-convert ang mga larawan at iba pang resource sa Data URL para makabuo ng iisang offline package.
- `imports`: mapping para sa mga external dependency; ang key ay pangalan ng module o prefix na may `/` sa dulo. Ang mga tumutugmang import ay pananatilihing native ESM external import.
- `flat_ext_li`: listahan ng suffix na `[js, css, font, svg, png]` sa ilalim ng `flat_hash` mode, default ay `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: source language, default ay `zh`.
- `is_prod`: kung i-e-enable ang production mode, default ay `false`. Kapag na-enable, itatakda ang `mode: 'production'` at ipapasa sa mga plugin.
- `manifest` at `demo_manifest`: listahan ng language pack sa production mode, ginagamit para buuin ang `i18nReg` at `i18nDemo`.
- `define`: table para sa pagpapalit ng mga constant sa panahon ng compilation.
- `disable_html`: kapag itinakda sa `true`, i-disable ang HTML plugin.
- `emit_manifest`: kapag itinakda sa `true`, bubuo ng Rsbuild manifest file.
- `onI18n`: callback kapag na-update ang dictionary, `onI18n(comp_key)`. Kapag tinanggal, magre-refresh sa pamamagitan ng SSE broadcast.
- `extra_plugins`: listahan ng mga Rsbuild plugin na idadagdag pagkatapos ng WebC plugin.
- `extra_alias`: mga path alias na idadagdag pagkatapos ng runtime alias at maaaring mag-overwrite sa built-in mapping.

Ang configuration ay palaging gumagamit ng `web` environment; habang nagli-listen, babalewalain ang `.git`, `node_modules`, at anumang `i18n` directory sa anumang level.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` ay nag-e-export mula sa default entry. Maaaring kalimtahan ang lahat ng field; ang `cwd` ay default na `process.cwd()`, ang `from_lang` ay default na `zh`, ang `is_prod` ay default na `false`, at ang manifest ay default na empty object.

Ang development request prefix na `DEV_I18N_PREFIX` at event stream path na `I18N_WATCH_PATH` ay ini-export mula sa `@webc.site/rsbuild/const.js`, at ang mga value ay `/_i18n/` at `/_i18n_watch` ayon sa pagkakasunod-sunod. Kasama sa gawi ng plugin ang:

- Bago i-convert ang `.styl`, isasagawa ang `stylCheck`, pagkatapos ay iko-compile gamit ang `@1-/stylus`.
- Iko-compile ang `.pug` template para maging browser-side DOM update module.
- Gamit ang `i18nFile` ng `@webc.site/compile`, iko-convert ang mga module na nag-i-import ng `$i18n` macro. Hahanapin ang pinakamalapit na `i18n/<from_lang>/_.nt` pataas, at awtomatikong puputulin sa hangganan ng `demo/` directory para maiwasan ang maling paggamit ng mga term ng component mula sa demo file.
- Sa production mode, ang mga term sa main bundle ay dadaan sa `manifest` para i-compile bilang `i18nReg`, habang ang mga term sa demo package ay dadaan sa `demo_manifest` para i-compile bilang `i18nDemo`.
- Ang development server ay nagbibigay ng `/_i18n/<comp_key>/<lang>.js` on-demand compilation interface at `/_i18n_watch` SSE push. Kapag may pagbabago sa `.nt` file, tatawagin ang `onI18n(comp_key)`; kapag tinanggal, magbo-broadcast sa mga SSE client.

### boot at runtimeMapBuild

I-import mula sa `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: binibigyang-kahulugan ang aktwal na path ng `@webc.site/rsbuild/css.js` at `@webc.site/pugc/rt.js`, at nagbabalik ng `{ alias, dl_map }`. Ang `alias` ay ginagamit ng Rsbuild para i-resolve ang runtime import, habang ang `dl_map` ay nagmamapa ng pangalan ng module sa `[downloaded filename, absolute path]`.
- `i18nBootCode(opts)`: bumubuo ng string para sa language boot code. Sinusuportahan ng `opts` ang mga sumusunod na field:
  - `ui_root`: directory ng component, ginagamit para mahanap ang `ui/$i18n/_.js`.
  - `lang_li`: listahan ng mga available na wika.
  - `from_lang`: source language, default ay empty string.
  - `lang_expr`: string ng expression na ipapasa bilang paunang wika; kapag tinanggal, aalamin ito ng runtime.
  - `lang_hash_li`: listahan ng hash para sa language pack ng buong site. Kapag ipinasa, bubuo ng `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: prefix ng language pack, default ay `'/'`.
  - `dev_watch`: kapag itinakda sa `true`, i-import ang `devWatch` mula sa `$i18n/dev.js` at ikonekta sa hot update event stream.

### stylCheck at stylCompile

I-import mula sa `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: sinusuri kung mayroong `@import` rule sa lahat ng file na nagtatapos sa `/_.styl`. Kapag may natuklasang cross-component reference, maglalabas ng structured error na `[10, message]` at magpapahiwatig na i-import ito sa `_.js`.
- `stylCompile(code, file_path)`: una'y isasagawa ang `stylCheck`, pagkatapos ay iko-compile gamit ang `@1-/stylus` para maging CSS string na pinapanatili ang native nesting. Iisang entry point ito para sa development preview, site build, at component distribution.

### Pag-inject ng style at event stream

- `css(txt, root = globalThis.document)`：Inuimport mula sa `@webc.site/rsbuild/css.js`. Iniinikto ang style text sa tinukoy na dokumento o Shadow Root, dedup batay sa container, ibinabalik ang na-inject na `CSSStyleSheet` o `<style>` element; kung duplicate o walang bisa, ibinabalik ang `null`.
- `cssLoad(url, doc = globalThis.document)`：Iinikto sa dokumento ang stylesheet link na tumuturo sa `url`, dedup batay sa address, ibinabalik ang `<link>` element o `null`.
- `sseHub()`：Inuimport mula sa `@webc.site/rsbuild/sse.js`, ibinabalik ang `{ serve, broadcast, close }`. Tinatanggap ng `serve(req, res)` ang SSE response, ipinapadala ng `broadcast(data = 'reload')` ang mensahe, at pinupuputol at nililinisan ng `close()` ang lahat ng client.
