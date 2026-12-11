# @webc.site/rsbuild

WebC-rako [Rsbuild](https://rsbuild.dev/) konpilazio-plugina, estilo-egiaztatzailea eta abiarazte-kode publikoaren sortzailea.

Stylus konpilazioa eta osagaien arteko estilo-mugen egiaztapena muntatzeaz arduratzen da, osagai/demo mugen arabera `$i18n` makroak berridazteaz, garapen-aldian beharrezko hizkuntza-paketeak eta SSE bidezko berraktualizazio azkarreko interfazea eskaintzeaz, eta exekuzio-denborako bide-mapak eta abiarazte-kodea sortzeaz.

## Erabilera

Adibidea [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js)-tik:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus eta $i18n konpilazio-plugina dituen konfigurazioa sortu
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Osagaien estilo arauak egiaztatu (_.styl fitxategietan osagai arteko @import debekatuta)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Interfazea

### rsbuildConf

`rsbuildConf(opts)` funtzioak Rsbuild konfigurazio-objektu osoa sortzen du:

- Aukera orokorrak: `cwd`, `entry`, `out_dir` (lehenetsia `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Irteera eta orrialde-aukerak: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, `I18N_WATCH_PATH` gertaera-fluxuaren bidea (`'/_i18n_watch'`) eta `compDirFind`, `devLangLoad` laguntza-funtzioak sarrera lehenetsitik esportatzen dira:

- `.styl` bihurtzean, lehenik `stylCheck` exekutatu
- `$i18n` duten `.js` moduluak bihurtzean, gora bilatzen da `i18n/<from_lang>/_.nt` hurbilena (eta `demo/` direktorioaren muga zeharkatzean automatikoki mozten da, demo-fitxategiek osagaiaren beraren sarrerak muga zeharkatuz oker erabil ez ditzaten)
- Ekoizpen-moduan pakete nagusiko sarrerak `manifest` bidez konpilatzen dira `i18nReg` gisa, eta demo-paketeetakoak `demo_manifest` bidez `i18nComp` gisa; garapen-zerbitzariak berez dakar `/_i18n/<comp_key>/<lang>.js` beharrezko konpilazio-interfazea eta `.nt` fitxategien monitorizazioaren SSE bidezko bidalketa.

### boot eta runtimeMapBuild

`@webc.site/rsbuild/boot.js` fitxategitik inportatu:

- `runtimeMapBuild()`：`@webc.site/i18n` eta barneko CSS injektagailuaren benetako bideak deskonposatu, eta aldi berean itzuli Rsbuild-eko `alias` eta `dl` eraikuntzarako `dl_map`
- `i18nBootCode(opts)`: partekatutako `langConf` eta `/_i18n_watch` garapen-monitorizazioko abiarazte-kodea sortzen ditu

### stylCheck eta stylCompile

`@webc.site/rsbuild/stylCheck.js`-tik inportatuta:

- `stylCheck(code, file_path)`: `/_.styl`-en amaitzen diren fitxategi guztietan `@import` arauak agertzen diren begiratu; osagai arteko erreferentzia aurkitzean, egituratutako erroreaka sortu eta `_.js`-en inportatzeko gomendatu
- `stylCompile(code, file_path, compress = false)`: Lehenik `stylCheck` exekutatu, eta gero [Stylus](https://stylus-lang.com/) erabiliz CSS garbi gisa konpilatu
