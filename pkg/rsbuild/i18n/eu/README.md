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

`rsbuildConf(opts = {})` Rsbuild konfigurazio-objektu oso bat sortzen du:

- `cwd`: proiektuaren erro-direktorioa; lehenetsiz, `process.cwd()`.
- `entry`: Rsbuild-en sarrera-objektua; adibidez, `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: irteera-direktorioa, `cwd`-rekiko erlatiboa; lehenetsiz, `'dist'`.
- `html_template`: orrialdearen txantiloiaren bidea; HTML plugina desgaituta ez dagoenean soilik dabil.
- `asset_prefix`: baliabideen helbidearen aurrizkia; utzita geratuz gero, Rsbuild-en balio lehenetsia erabiltzen da.
- `clean_dist`: irteera-direktorioa eraikuntza aurretik garbitu behar den ala ez; lehenetsiz, aktibatuta dago ekoizpen-moduan.
- `flat_hash`: `true` balioa jarri ondoren, baliabideak irteeraren erro-direktorioan banatzen dira, 12 digituko eduki-hash bat eta `flat_ext_li`-k zehaztutako atzizkia erabiliz. Aurrebista erakustaldietan eta webguneen eraikuntzan erabiltzen da modu hau.
- `single_bundle`: `true` balioa jarri ondoren, kode-bloke asinkronoak eta estilo inline-ak desgaitzen dira, eta irudiak bezalako baliabideak Data URL bihurtzen dira, pakete bakarra sortuz offline erabilerarako.
- `imports`: kanpoko mendekotasunen mapaketa; giltzak moduluen izenak edo amaieran `/` duten aurrizkiak dira, eta bat datozen inportazioak ESM kanpoko inportazio natibo gisa gordetzen dira.
- `flat_ext_li`: `flat_hash` moduan erabiltzen den `[js, css, font, svg, png]` atzizkien zerrenda; lehenetsita, `['.js', '.css', '.woff2', '.svg', '.png']` da.
- `from_lang`: iturburu-hizkuntza; lehenetsita, `zh`.
- `is_prod`: ekoizpen-modua aktibatu edo ez; lehenetsita, `false`. Aktibatzean, `mode: 'production'` ezartzen da eta plug-in-ari pasa zaio.
- `manifest` eta `demo_manifest`: ekoizpen-moduko hizkuntza-paketeen zerrenda; `i18nReg` eta `i18nDemo` sortzeko erabiltzen dira.
- `define`: konpilazio-denborako konstanteen ordezkapen-taula.
- `disable_html`: `true` balioa jarri ondoren, HTML plugina desgaitzen da.
- `emit_manifest`: `true` balioa jarri ondoren, Rsbuild manifestu-fitxategia sortzen da.
- `onI18n`: hiztegia eguneratzeko itzulera-ekarpena `onI18n(comp_key)`; utzi gero, SSE zabalkunde bidez freskatzen da.
- `extra_plugins`: WebC plugineen ondoren gehitzen diren Rsbuild pluginen zerrenda.
- `extra_alias`: exekuzio-denborako aliasen ondoren gehitzen diren, barneko mapak gainoratzeko gaiak diren bide-aliasak.

Konfigurazioak beti `web` ingurunea erabiltzen du; entzutean `.git`, `node_modules` eta edozein mailatako `i18n` direktorioak baztertzen ditu.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` sartze-puntu lehenetsitik esportatzen da; atal guztiak utzi daitezke. `cwd`-ren balio lehenetsia `process.cwd()` da, `from_lang`-ena `zh`, `is_prod`-ena `false`, eta manifestuena objektu hutsa.

Garapen-eskaeren aurrizkia `DEV_I18N_PREFIX` eta gertaera-fluxuaren bidea `I18N_WATCH_PATH` `@webc.site/rsbuild/const.js` fitxategitik esportatzen dira, hurrenez hurren `/_i18n/` eta `/_i18n_watch` balioak dituztelarik. Plugineko portaerak hauek dira:

- `.styl` fitxategiak bihurtu aurretik `stylCheck` exekutatzen da, eta ondoren `@1-/stylus` bidez konpilatzen dira.
- `.pug` txantiloiak nabigatzaileko DOM eguneratzeko modulu bihurtzen dira.
- `@webc.site/compile`-ko `i18nFile` bidez, `$i18n` makroa inportatzen duten moduluak bihurtzen dira; gorantz bilatzen da `i18n/<from_lang>/_.nt` hurbilena, eta `demo/` direktorioaren mugan automatikoki moztu egiten da, demo-fitxategiek osagaiaren testu propioak desegoki erabiltzea saihesteko.
- Ekoizpen moduan, pakete nagusiko testuak `manifest` bidez konpilatuta `i18nReg` bihurtzen dira; demo-paketeak, berriz, `demo_manifest` bidez konpilatuta `i18nDemo` bihurtzen dira.
- Garapen-zerbitzariak `/_i18n/<comp_key>/<lang>.js` beharren arabera konpilatzeko interfizea eta `/_i18n_watch` SSE bidalkuntza eskaintzen ditu. `.nt` fitxategien aldaketak entzuten direnean, `onI18n(comp_key)` deitzen da; utzi gero, SSE bezeroei zabaltzen zaie.

### boot eta runtimeMapBuild

`@webc.site/rsbuild/boot.js` fitxategitik inportatu:

- `runtimeMapBuild()`: `@webc.site/rsbuild/css.js` eta `@webc.site/pugc/rt.js` fitxategien benetako bideak analizatzen ditu, eta `{ alias, dl_map }` itzultzen du. `alias` Rsbuild-ek exekuzio-denborako inportazioak analizatzeko erabiltzen du; `dl_map`-ek modulu-izenak `[deskargatzeko fitxategi-izena, bide absolutua]` pareetara mapatzen ditu.
- `i18nBootCode(opts)`: hizkuntza-orientazio kode-katea sortzen du. `opts`-ek honako atal hauek onartzen ditu:
  - `ui_root`: osagaien direktorioa, `ui/$i18n/_.js` kokatzeko erabiltzen dena.
  - `lang_li`: erabilgarri dauden hizkuntzen zerrenda.
  - `from_lang`: iturburu-hizkuntza; balio lehenetsia kate hutsa da.
  - `lang_expr`: hasierako hizkuntza gisa pasatzen den adierazpen-katea; utzi gero, exekuzio-denborak hautematen du.
  - `lang_hash_li`: webgune osoko hizkuntza-paketeen hash-zerrenda; pasatzen bada, `setPacks(lang_base, lang_hash_li)` sortzen da.
  - `lang_base`: hizkuntza-paketeen aurrizkia; balio lehenetsia `'/'` da.
  - `dev_watch`: `true` balioan, `$i18n/dev.js`-tik `devWatch` inportatzen da eta eguneratze beroaren gertaera-fluxuari konektatzen zaio.

### stylCheck eta stylCompile

`@webc.site/rsbuild/stylCheck.js`-tik inportatuta:

- `stylCheck(code, file_path)`: `/_.styl` amaierako fitxategi guztietan `@import` araurik dagoen egiaztatzen du; osagaien arteko erreferentziarik aurkitzean, `[10, message]` egiturako errorea jaurten du eta `_.js`-n inportatzera bultzatzen du.
- `stylCompile(code, file_path)`: lehenik `stylCheck` ex

### Estiloen injekzioa eta gertaeren fluxua

- `css(txt, root = globalThis.document)`: `@webc.site/rsbuild/css.js`-tik inportatua. Estilo-testua adierazitako dokumentuan edo Shadow Root batean txertatzen du, edukiontziaren arabera bikoizketak kenduz; txertatutako `CSSStyleSheet` edo `<style>` elementua itzultzen du, eta bikoitza edo baliogabea bada `null` itzultzen du.
- `cssLoad(url, doc = globalThis.document)`: `url`-ra bideratutako estilo-orriaren esteka dokumentuan txertatzen du, helbidearen arabera bikoizketak kenduz; `<link>` elementua edo `null` itzultzen du.
- `sseHub()`: `@webc.site/rsbuild/sse.js`-tik inportatua, eta `{ serve, broadcast, close }` itzultzen du. `serve(req, res)`-ek SSE erantzuna bere gain hartzen du, `broadcast(data = 'reload')`-ek mezuak zabaltzen ditu, eta `close()`-ek dena amaitzen eta bezero guztiak garbitzen ditu.
