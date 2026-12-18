# @webc.site/rsbuild

Kompila kromprogramo, stila kontrolilo kaj komuna startkodgenerilo por [Rsbuild](https://rsbuild.dev/) orientita al webc.

Respondecas pri aligado de Stylus-kompilado kaj kontrolado de stilaj limigoj inter komponantoj, transformado de la makro `$i18n` laŭ la limoj de komponanto/prezento, provado de lingvopakaĵoj laŭdeziro kaj SSE-varmaj refreŝigoj dum disvolvado, kaj generado de vojkartado kaj startkodo por rula tempo.

## Uzado

Ekzemplo el [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generi agordon kun WebC Stylus- kaj `$i18n`-kromprogramoj
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Kontrolu la komponentajn stilarolegojn (interkompona @import en _.styl estas malpermesita)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Interface

### rsbuildConf

`rsbuildConf(opts = {})` generas kompletan konfiguran objekton de Rsbuild:

- `cwd`: la radika katalogo de la projekto, defaŭlte `process.cwd()`.
- `entry`: la enira objekto de Rsbuild, ekzemple `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: la eliga katalogo relative al `cwd`, defaŭlte `'dist'`.
- `html_template`: la vojo de la paĝa ŝablono, efika nur se la HTML-kromprogramo ne estas malŝaltita.
- `asset_prefix`: la antaŭmetaĵo de la adresoj de rimedoj; se ĝi estas preterlasita, estas uzata la defaŭlta valoro de Rsbuild.
- `clean_dist`: ĉu purigi la eligan katalogon antaŭ la konstruado; defaŭlte ĉi tio estas ŝaltita en produktada reĝimo.
- `flat_hash`: kiam ĝi estas metita al `true`, la rimedoj estas dismetitaj rekte en la radikon de la eliga katalogo, uzante 12-ciferecan enhav-haŝon kaj la sufikson specifitan per `flat_ext_li`. Ĉi tiu reĝimo estas uzata por antaŭrigardado de demonstrado kaj konstruado de retejoj.
- `single_bundle`: kiam ĝi estas metita al `true`, asincronaj kodblokoj kaj enliniaj stiloj estas malŝaltitaj, kaj bildoj kaj aliaj rimedoj estas konvertitaj al Data URL-oj por generi unu solan eksterretan pakaĵon.
- `imports`: mapado de eksteraj dependaĵoj; la ŝlosiloj estas modulnomoj aŭ antaŭmetaĵoj finiĝantaj per `/`, kaj kongruaj importoj estas konservataj kiel nativaj eksteraj importoj de ESM.
- `flat_ext_li`: en la reĝimo `flat_hash`, listo de sufiksoj `[js, css, font, svg, png]`; defaŭlte `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: la fonta lingvo, defaŭlte `zh`.
- `is_prod`: ĉu ŝalti produktadan reĝimon; defaŭlte `false`. Post ŝalto, estas metita `mode: 'production'` kaj tio estas transdonita al kromprogramoj.
- `manifest` kaj `demo_manifest`: listoj de lingvaj pakaĵoj en produktada reĝimo, uzataj por generi `i18nReg` kaj `i18nDemo`.
- `define`: tabelo por anstataŭigo de konstantoj dum kompilado.
- `disable_html`: kiam ĝi estas metita al `true`, la HTML-kromprogramo estas malŝaltita.
- `emit_manifest`: kiam ĝi estas metita al `true`, estas generita la manifestdosiero de Rsbuild.
- `onI18n`: revenkurento por ĝisdatigo de vortaro `onI18n(comp_key)`; se ĝi estas preterlasita, ĝisdatigoj estas disvastigitaj per SSE.
- `extra_plugins`: listo de Rsbuild-kromprogramoj aldonitaj post la kromprogramoj de WebC.
- `extra_alias`: vojaj aliaĵoj aldonitaj post la rultempaj aliaĵoj, kiuj povas supermeti la enkonstruitajn mapojn.

La konfiguro ĉiam uzas la medion `web`; dum aŭskultado, ĝi ignoras `.git`, `node_modules` kaj `i18n`-katalogojn en ajna nivelo.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` estas eksportita el la defaŭlta enira punkto; ĉiuj kampoj povas esti preterlasitaj, `cwd` defaŭlte estas `process.cwd()`, `from_lang` defaŭlte `zh`, `is_prod` defaŭlte `false`, kaj la manifestoj defaŭlte estas malplenaj objektoj.

La antaŭmetaĵo de evoluaj petoj `DEV_I18N_PREFIX` kaj la vojo de la eventofluo `I18N_WATCH_PATH` estas eksportitaj el `@webc.site/rsbuild/const.js` kaj estas respektive `/_i18n/` kaj `/_i18n_watch`. La agado de la kromprogramo inkluzivas:

- Antaŭ ol konverti `.styl`, estas plenumita `stylCheck`, kaj poste la dosiero estas kompilita per `@1-/stylus`.
- Ŝablonoj `.pug` estas kompilitaj al moduloj por ĝisdatigo de la DOM en la retumilo.
- Per `i18nFile` de `@webc.site/compile`, moduloj importantaj la makron `$i18n` estas konvertitaj; la plej proksima `i18n/<from_lang>/_.nt` estas lokalizita supren, kaj la serĉado estas aŭtomate interrompita ĉe la limo de la katalogo `demo/`, por malhelpi, ke demonstraj dosieroj erare uzu terminojn de la komponanto mem trans la limojn.
- En produktada reĝimo, la terminoj de la ĉefa pakaĵo estas kompilitaj laŭ `manifest` al `i18nReg`, dum tiuj de la demonstra pakaĵo estas kompilitaj laŭ `demo_manifest` al `i18nDemo`.
- La evoluiga servilo provizas la interfacon por kompilado laŭpete `/_i18n/<comp_key>/<lang>.js` kaj la SSE-elsendon `/_i18n_watch`. Post kiam ŝanĝo en `.nt`-dosiero estas detektita, `onI18n(comp_key)` estas vokita; se ĝi estas preterlasita, mesaĝo estas disvastigita al SSE-klientoj.

### boot kaj runtimeMapBuild

Importi el `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: analizas la realajn vojojn de `@webc.site/rsbuild/css.js` kaj `@webc.site/pugc/rt.js` kaj returnas `{ alias, dl_map }`. `alias` estas uzata de Rsbuild por analizi rultempajn importojn, kaj `dl_map` mapas modulnomojn al `[elŝutebla dosiernomo, absoluta vojo]`.
- `i18nBootCode(opts)`: generas ĉenon de lingva startkodo. `opts` subtenas la jenajn kampojn:
  - `ui_root`: la katalogo de komponantoj, uzata por lokalizi `ui/$i18n/_.js`.
  - `lang_li`: listo de disponeblaj lingvoj.
  - `from_lang`: la fonta lingvo, defaŭlte malplena ĉeno.
  - `lang_expr`: ĉeno de esprimo transdonata kiel la komenca lingvo; se ĝi estas preterlasita, la rultempo detektas ĝin.
  - `lang_hash_li`: listo de haŝoj de lingvaj pakaĵoj por la tuta retejo; se ĝi estas transdonita, estas generita `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: la antaŭmetaĵo de lingvaj pakaĵoj, defaŭlte `'/'`.
  - `dev_watch`: kiam ĝi estas metita al `true`, `devWatch` estas importita el `$i18n/dev.js` kaj konektita al la eventofluo de varma ĝisdatigo.

### stylCheck kaj stylCompile

Enportita el `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: kontrolas ĉiujn dosierojn finiĝantajn per `/_.styl` pri ĉeesto de reguloj `@import`; se estas trovita referenco trans komponantoj, estas ĵetita struktura eraro `[10, message]` kaj estas proponate importi ĝin en `_.js`.
- `stylCompile(code, file_path)`: unue plenumas `stylCheck`, kaj poste kompilas per `@1-/stylus` al CSS-ĉeno konservanta la originan nestadon. Ĉi tiu enira punkto estas komuna por evoluiga antaŭrigardado, reteja konstruado kaj distribuado de komponantoj.

### Stila enigo kaj eventofluo

- `css(txt, root = globalThis.document)`：Importita el `@webc.site/rsbuild/css.js`. Enĵetas la stilan tekston en la specifitan dokumenton aŭ Shadow Root, forigas duplikatojn laŭ la ujo, kaj returnas la enĵetitan `CSSStyleSheet`- aŭ `<style>`-elementon; returnas `null`, se duplikata aŭ nevalida.
- `cssLoad(url, doc = globalThis.document)`：Enĵetas en la dokumenton ligilon al stiltabelo indikanta `url`, forigas duplikatojn laŭ la adreso, kaj returnas `<link>`-elementon aŭ `null`.
- `sseHub()`：Importita el `@webc.site/rsbuild/sse.js`, returnas `{ serve, broadcast, close }`. `serve(req, res)` transprenas la SSE-respondon, `broadcast(data = 'reload')` dissendas mesaĝon, kaj `close()` finas kaj malplenigas ĉiujn klientojn.
