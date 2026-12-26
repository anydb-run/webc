# @webc.site/rsbuild

Pláigín compaillidh, seiceálaí stíle agus gineadóir túsaithe coiteann do [Rsbuild](https://rsbuild.dev/) atá dírithe ar webc.

Tá sé freagrach as compaillíocht Stylus agus seiceáil srianta stíle idirchomhpháirt a nascadh, macrón `$i18n` a athscríobh de réir theorainneacha comhpháirte/démo, pacaí teanga de réir riachtanais agus comhéadan athnuaite teo SSE a sholáthar le linn forbartha, agus mapáil bealaí rith-ama agus cód túsaithe a ghiniúint.

## Úsáid

Taispeántas ó [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Socrú a ghiniúint le pláigíní compaillidh WebC Stylus agus $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Seiceáil rialacha stíle an chomhpháirte (ní cheadaítear @import tras-chomhpháirte i lón_.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Eangúir

### rsbuildConf

`rsbuildConf(opts = {})` cruthaíonn réad comhchóirithe iomlán Rsbuild:

- `cwd`: bunaisc an tionscadail, `process.cwd()` mar rogha réamhshocraithe.
- `entry`: réad iontrála Rsbuild, mar shampla `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: an t-aisc aschuir, i gcomparáid le `cwd`, `'dist'` mar rogha réamhshocraithe.
- `html_template`: bealach teimpléid na leathanáin, a bheidh i bhfeidhm ach amháin mura ndíbrítear an plágun HTML.
- `asset_prefix`: réimír seoltaí acmhainní; má fhágtar ar lár í, úsáidtear réamhshocrú Rsbuild.
- `clean_dist`: an gcaithfear an t-aisc aschuir a ghlanadh roimh an tógáil; tá sé cumraithe go réamhshocraithe i mód táirgeachta.
- `flat_hash`: má shocraítear ar `true` é, leagtar na hacmhainní go díreach i bhfearas bun an aschuir, agus úsáidtear hashrán 12 shonra agus an fhoirmiúil a shonraítear le `flat_ext_li`. Úsáidtear an mód seo le haghaidh réamhamhairc léirithe agus tógáil shuíomhanna.
- `single_bundle`: má shocraítear ar `true` é, múchtar bloic chód asiontacha agus stíleanna comhtháite, agus tiontaítear íomhánna agus acmhainní eile go Data URL chun pacáiste aonair as líne a chruthú.
- `imports`: mapáil spleáchais sheachtracha; is ainm modúil nó réimír a chríochnaíonn le `/` é an eochair, agus coinnítear iontrálacha comhoiriúnacha mar iontrálacha seachtracha ESM dúchasacha.
- `flat_ext_li`: liosta foirmiúlacha `[js, css, font, svg, png]` i mód `flat_hash`, `['.js', '.css', '.woff2', '.svg', '.png']` mar rogha réamhshocraithe.
- `from_lang`: an teanga foinse, `zh` mar rogha réamhshocraithe.
- `is_prod`: an bhfuil mód táirgeachta cumraithe; `false` mar rogha réamhshocraithe. Nuair a chuirtear i bhfeidhm é, socraítear `mode: 'production'` agus seoltar é chuig na plágun.
- `manifest` agus `demo_manifest`: liostaí pacáistí teanga i mód táirgeachta, a úsáidtear chun `i18nReg` agus `i18nDemo` a chruthú.
- `define`: tábla athsholáthaithe tairisigh tréimhse comhchlárúcháin.
- `disable_html`: má shocraítear ar `true` é, múchtar an plágun HTML.
- `emit_manifest`: má shocraítear ar `true` é, cruthaítear comhad liosta Rsbuild.
- `onI18n`: feidhm ar ais nuashonraithe an fhoclóra, `onI18n(comp_key)`; má fhágtar ar lár í, déantar nuashonrú trí shruthú SSE.
- `extra_plugins`: liosta plágun Rsbuild a chuirtear leis tar éis an phláin WebC.
- `extra_alias`: ainmneacha bealaigh a chuirtear leis tar éis na n-ainmneacha bealaigh reatha agus a fhéadann mapáil ionsuite a sárú.

Úsáidtear an timpeallacht `web` go buan sa chomhchóiriú; agus é ag faire, déantar na cnaipí `.git`, `node_modules` agus aon chnap `i18n` ag aon leibhéal a neamhaird.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` eascraíonn as an iontráil réamhshocraithe; féadfar gach réimse a fhágáil ar lár. Is é `process.cwd()` an réamhshocrú do `cwd`, `zh` do `from_lang`, `false` do `is_prod`, agus réamhshocrú folamh do na liostaí.

Asbhaintear an réimír forbartha `DEV_I18N_PREFIX` agus bealach an tsrúide teagmhas `I18N_WATCH_PATH` ó `@webc.site/rsbuild/const.js`, is iad `/_i18n/` agus `/_i18n_watch` faoi seach. Seo a leanas iompar an phláin:

- Sula ndéantar `.styl` a thiontú, cuirtear `stylCheck` i bhfeidhm agus ansin déantar é a chomhchlárú le `@1-/stylus`.
- Comhchláraítear teimpléid `.pug` ina mhodúil nuashonraithe DOM don bhrabhsálaí.
- Trí `i18nFile` ó `@webc.site/compile`, tiontaítear modúil a thugann an mhacra `$i18n` isteach; aimsítear an comhad `i18n/<from_lang>/_.nt` is gaire suas agus gearrtar go huathoibríoch ag teorainn an chnaipí `demo/` chun cosc a chur ar chomhaid léirithe téarmaí a úsáid go mícheart thar theorainneacha an chomhpháirte.
- I mód táirgeachta, comhchláraítear téarmaí an phríomhphacáiste trí `manifest` chun `i18nReg` a chruthú, agus téarmaí an phacáiste léirithe trí `demo_manifest` chun `i18nDemo` a chruthú.
- Soláthraíonn an freastalaí forbartha an t-idirghabháil chomhchlárúcháin de réir riachtanais `/_i18n/<comp_key>/<lang>.js` agus an sruth SSE `/_i18n_watch`. Tar éis athrú ar chomhad `.nt` a bhrath, glactar teagmháil le `onI18n(comp_key)`; má fhágtar ar lár í, seoltar brathadh chuig cliant SSE.

### boot agus runtimeMapBuild

Iolraithe ó `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: pharsáil bealaigh fhíor `@webc.site/rsbuild/css.js` agus `@webc.site/pugc/rt.js`, agus a thabhairt ar ais mar `{ alias, dl_map }`. Úsáidtear `alias` chun iontrálacha reatha a pharsáil ag Rsbuild, agus mapálann `dl_map` ainmneacha modúl go `[ainm comhaid íoslódála, bealach iomlán]`.
- `i18nBootCode(opts)`: cruthaíonn sé sreang chód tosaigh teanga. Tacaíonn `opts` leis na réimsí seo a leanas:
  - `ui_root`: cnap na gcomhpháirteanna, a úsáidtear chun `ui/$i18n/_.js` a aimsiú.
  - `lang_li`: liosta na dteangacha atá ar fáil.
  - `from_lang`: an teanga foinse, string folamh mar rogha réamhshocraithe.
  - `lang_expr`: string slonn a thugtar mar theanga thosaigh; má fhágtar ar lár í, déanann an réimse reatha í a bhrath.
  - `lang_hash_li`: liosta hashrán pacáistí teanga don láithreán ar fad; má thugtar isteach í, cruthaítear `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: réimír na bpacáistí teanga, `'/'` mar rogha réamhshocraithe.
  - `dev_watch`: má shocraítear ar `true` é, tugtar `devWatch` isteach ó `$i18n/dev.js` agus nascann sé le sruth teagmhas nuashonraithe te.

### stylCheck agus stylCompile

Iompórtáiltear ó `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: seiceálann sé an bhfuil rialacha `@import` i ngach comhad a chríochnaíonn le `/_.styl`; má aimsítear tagairt thar gcomhpháirt, scaoiltear earráid struchtúrtha `[10, message]` agus tugtar le fios go gcaithfear é a thabhairt isteach i `_.js`.
- `stylCompile(code, file_path)`: cuirtear `stylCheck` i bhfeidhm ar dtús, agus ansin déantar é a chomhchlárú le `@1-/stylus` chun string CSS a choinníonn an nestáil dúchasach. Úsáidtear an pointe iontrála seo go comhroinnte le haghaidh réamhamhairc forbartha, tógáil shuíomhanna agus dáileadh comhpháirteanna.

### Instealladh stíle agus sruth teagmhas

- `css(txt, root = globalThis.document)`：Iompar ó `@webc.site/rsbuild/css.js`. Cuirtear téacs stíle isteach sa doiciméad nó sa Shadow Root a shonraítear, déanta de réir an choimeádáin é a dhí-athdhéanamh, agus tabharfar an `CSSStyleSheet` nó an `<style>` a cuireadh isteach ar ais; má tá sé dúblach nó neamhbhailí, tabharfar `null` ar ais.
- `cssLoad(url, doc = globalThis.document)`：Cuirtear nasc clár stíle ag pointiú chuig `url` isteach sa doiciméad, déanta de réir an seolta é a dhí-athdhéanamh, agus tabharfar an `<link>` nó `null` ar ais.
- `sseHub()`：Iompar ó `@webc.site/rsbuild/sse.js`, agus tabharfar `{ serve, broadcast, close }` ar ais. Glacann `serve(req, res)` faoi fhreagraí SSE, scaipeann `broadcast(data = 'reload')` teachtaireacht, agus cuireann `close()` deireadh leis agus glanann sé na cliant go léir.
