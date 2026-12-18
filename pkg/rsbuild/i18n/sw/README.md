# @webc.site/rsbuild

Kiungio cha ukombozi, kizungushaji cha mitindo na kizalishaji cha mwongozo wa pamoja cha [Rsbuild](https://rsbuild.dev/) kilicholenga webc.

Huwajibika kwa kuunganisha ukombozi wa Stylus na ukaguzi wa vizuizi vya mitindo kati ya vipande, kubadilisha makro ya `$i18n` kulingana na mipaka ya kipande/onyesho, kutoa vifurushi vya lugha kadiri inavyohitajika wakati wa maendeleo pamoja na kiolesura cha SSE cha kusasisha kwa joto, na kuzalisha ramani ya njia za wakati wa uendeshaji pamoja na msimbo wa mwongozo.

## Matumizi

Onyesho linatokana na [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Zalisha usanidi wenyo vichaguzi vya ukombozi vya Stylus vya WebC na `$i18n`
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Thibitisha kanuni za mitindo ya vipengele (kuzuia @import kati ya vipengele katika _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Vigezo

### rsbuildConf

`rsbuildConf(opts = {})` huzalisha kitu kamili cha usanifu wa Rsbuild:

- `cwd`: folda kuu ya mradi, chaguo-msingi ni `process.cwd()`.
- `entry`: kitu cha kuingia cha Rsbuild, kwa mfano `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: folda ya toleo, kwa kulinganisha na `cwd`, chaguo-msingi ni `'dist'`.
- `html_template`: njia ya kiolezo cha ukurasa, hufanya kazi tu ikiwa kiungo cha HTML hakijazimwa.
- `asset_prefix`: kiambishi cha awali cha anwani za rasilimali; ikiwa hakijawekwa, thamani chaguo-msingi ya Rsbuild hutumiwa.
- `clean_dist`: iwapo folda ya toleo itaondolewa kabla ya ujenzi, chaguo-msingi
- `flat_hash`: Ikiwa imewekwa `true`, rasilimali zitasambuliwa moja kwa moja kwenye direktori kuu ya toleo, kwa kutumia hashi ya maudhui yenye tarakimu 12 na kiendelezo kilichobainishwa na `flat_ext_li`. Onyesho la jaribio na ujenzi wa tovuti hutumia mtindo huu.
- `single_bundle`: Ikiwa imewekwa `true`, vipande vya msimbo vya asinkroni na mitindo iliyojumuishwa huzimwa, na rasilimali kama picha hubadilishwe kuwa Data URL, na kuzalisha kifurushi kimoja kinachofanya kazi nje ya mtandao.
- `imports`: Uchoraji wa viambajengo vya nje; ufunguo ni jina la moduli au kiambishi chenye `/` mwishoni, na maingizo yanayolingana hubaki kuwa maingizo ya nje ya asili ya ESM.
- `flat_ext_li`: Orodha ya mimali ya `[js, css, font, svg, png]` katika hali ya `flat_hash`, chaguo-msingi `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: Lugha ya chanzo, chaguo-msingi `zh`.
- `is_prod`: Ingawa hali ya uzalishaji inawezeshwa, chaguo-msingi `false`. Iliwawezeshwa, inaweka `mode: 'production'` na kumpeleka kwa plugini.
- `manifest` na `demo_manifest`: Orodha ya paketi za lugha za hali ya uzalishaji, inayotumika kutengeneza `i18nReg` na `i18nDemo`.
- `define`: Jedwali la kubadilisha vizungulizi kipindi cha kugusa.
- `disable_html`: Iliwawekwa `true`, inazima plugini ya HTML.
- `emit_manifest`: Iliwawekwa `true`, inatengeneza faili ya orodha ya Rsbuild.
- `onI18n`: Kiambishi cha kubadilisha msitua `onI18n(comp_key)`, ikikosekana inaboresha kupitia utawanyaji wa SSE.
- `extra_plugins`: Orodha ya plugini za Rsbuild zinazongezeweka baada ya plugini za WebC.
- `extra_alias`: Aaliasi za njia zinazongezeweka baada ya aaliasi za wakati wa uendeshaji, zinazoweza kubadilisha ramani iliyo na awali.

Muundo unatumia mazingira ya `web` kila wakati, inapofanya ufuatiliali huchepusha `.git`, `node_modules` na directory za `i18n` katika ngazi yoyote.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` inatolewa kutoka kwenye mlango mkuu, sehemu zote zinaweza kuchepushwa, `cwd` chaguo-msingi `process.cwd()`, `from_lang` chaguo-msingi `zh`, `is_prod` chaguo-msingi `false`, orodha chaguo-msingi kitu tupu.

Afiksi ya ombi la kugusa `DEV_I18N_PREFIX` na njia ya mtiririko wa matukio `I18N_WATCH_PATH` huzitolewa kutoka `@webc.site/rsbuild/const.js`, kama `/_i18n/` na `/_i18n_watch` mlinganifu. Mwingiliano wa plugini unajumuisha:

- Kabla ya kubadilisha `.styl`, `stylCheck` hufanywa, kisha kugusa kupitia `@1-/stylus`.
- Kusindikiza templat za `.pug` kuwa moduli za kubadilisha DOM upande wa kivinjari.
- Kutumia `i18nFile` ya `@webc.site/compile` kubadilisha moduli zinazolinganisha `$i18n` macro, kutafuta `i18n/<from_lang>/_.nt` inayokuwa karibu zaidi kuelekea juu, na kukatwa kiotomatiki mpakani wa directory ya `demo/`, kuzuia faili za demo kutumia kimu maneno ya kitu mwenyewe.
- Katika hali ya uzalishaji, maneno ya paketi kuu yanaenda kupitia `manifest` kugusa kuwa `i18nReg`, paketi ya demo inenda kupitia `demo_manifest` kugusa kuwa `i18nDemo`.
- Seva ya kugusa inatoa interfisi ya kugusa inayoitwa `/_i18n/<comp_key>/<lang>.js` na ushauri wa SSE `/_i18n_watch`. Baada ya kugundua mabadiliko ya faili za `.nt`, inaita `onI18n(comp_key)`, ikikosekana inatawanyisha kwa wateja wa SSE.

### boot na runtimeMapBuild

Kuingiza kutoka `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: Inatafuta njia halisi za `@webc.site/rsbuild/css.js` na `@webc.site/pugc/rt.js`, inarudi `{ alias, dl_map }`. `alias` inatumika kwa Rsbuild kutafsiri maingizo ya wakati wa uendeshaji, `dl_map` inawekeza jina la moduli kwa `[jina la faili ya kupakua, njia ya kudhihirishia]`.
- `i18nBootCode(opts)`: Inatengeneza mstari wa kodi ya kuanzisha lugha. `opts` inaruhusu sehemu zifuatazo:
  - `ui_root`: Directory ya kitu, inayotumika kutafuta `ui/$i18n/_.js`.
  - `lang_li`: Orodha ya lugha zinazopatikana.
  - `from_lang`: Lugha ya chanzo, chaguo-msingi mstari mtupu.
  - `lang_expr`: Mstari wa maelezo unaotumwa kama lugha ya mwanzo, ukikosekana hufahamiwa wakati wa uendeshaji.
  - `lang_hash_li`: Orodha ya hashi ya paketi za lugha za tovuti nzima, ikiwa imetumwa inatengeneza `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: Mbele ya paketi ya lugha, chaguo-msingi `'/'`.
  - `dev_watch`: Iliwawekwa `true`, inalinganisha `devWatch` kutoka `$i18n/dev.js` na kuunganisha na mtiririko wa matukio ya kuboresha haraka.

### stylCheck na stylCompile

Iingize kutoka `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Inachunguza faili zote zinazosimaliza kwa `/_.styl` ikiwa zina `@import` kanuni, ikiwa inagundua maingilio ya kati ya vitu inataja `[10, message]` hitilafu ya muundo na kushauri kuunganisha katika `_.js`.
- `stylCompile(code, file_path)`: Kwanza inafanya `stylCheck`, kisha inagusa kupitia `@1-/stylus` kuwa mstari wa CSS unaohifadhi mzunguko asilia. Maoni ya kugusa, jenga tovuti na usambazaji wa vitu hutumia mlango huu pamoja.

### Usafirishaji wa mtindo na mtiririko wa matukio

- `css(txt, root = globalThis.document)`: Inaingizwa kutoka `@webc.site/rsbuild/css.js`. Huingiza maandishi ya mtindo kwenye hati iliyobainishwa au Shadow Root, hupunguza marudio kwa mujibu ya chombo, inarudisha `CSSStyleSheet` au elementi ya `<style>` zilizongezwa; inarudisha `null` ikiwa ni ya marudio au isiyo halali.
- `cssLoad(url, doc = globalThis.document)`: Huingiza kiungio cha hoja ya mtindo kinachoelekea `url` kwenye hati, hupunguza marudio kwa mujibu wa anwani, inarudisha elementi ya `<link>` au `null`.
- `sseHub()`: Inaingizwa kutoka `@webc.site/rsbuild/sse.js`, inarudisha `{ serve, broadcast, close }`. `serve(req, res)` huchukua udhibiti wa jibu la SSE, `broadcast(data = 'reload')` hutuma ujumbe kwa wote, na `close()` huhitimisha na kufuta wateja wote.
