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

Cruthaíonn `rsbuildConf(opts)` réad comhchóirithe iomlán Rsbuild:

- Roghanna coiteanna: `cwd`, `entry`, `out_dir` (réamhshocraithe go `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Roghanna aschuir agus leathanach: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

Eascraíonn `pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, bealach srutha teagmhas `I18N_WATCH_PATH` (`'/_i18n_watch'`) agus na feidhmeanna cúnta `compDirFind` agus `devLangLoad` ón bpointe iontrála réamhshocraithe:

- Rithtear `stylCheck` sular a aonad a aonad `.styl` a aonad
- Nuair a dhéantar modúl `.js` ina bhfuil `$i18n` á thiontú, aimsítear an chomhad `i18n/<from_lang>/_.nt` is gaire in aghaidh an bhealaigh suas (agus gearrtar go huathoibríoch ag teorainn an chomhaid `demo/` chun cosc a chur ar chomhaid démo eintiris an chomhpháirt féin a úsáid go mícheart thar theorainneacha)
- Sa mhód táirge, déantar eintiris an phríomhphaca a chompaillíocht trí `manifest` go `i18nReg`; déantar eintiris an phaca démo a chompaillíocht trí `demo_manifest` go `i18nComp`. Tá comhéadan compaillidh de réir riachtanais `/_i18n/<comp_key>/<lang>.js` agus seoltaí SSE chun comhaid `.nt` a rianú ionsuite sa fhreastalaí forbartha

### boot agus runtimeMapBuild

Iolraithe ó `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：Déanann sé parsáil ar fíorshuíomhanna `@webc.site/i18n` agus an inséadadóra CSS ionsuite, agus a thabhairtear ar ais go comhuaineach `alias` Rsbuild agus `dl_map` le haghaidh tógáil `dl`
- `i18nBootCode(opts)`: Gineann sé `langConf` comhroinnte agus cód túsaithe rianaithe forbartha `/_i18n_watch`

### stylCheck agus stylCompile

Iompórtáiltear ó `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Seiceáil an bhfuil riail `@import` i ngach comhad a críochnaíonn le `/_.styl`; nuair a aimsítear tagairt tras-chomhpháirte, aistear earráid struchtúrtha agus a gheibh sé comhairle a iompórtáil i `_.js`
- `stylCompile(code, file_path, compress = false)`: Rithtear `stylCheck` ar dtús, ansin a aonad é le [Stylus](https://stylus-lang.com/) go n-éilimh CSS glan
