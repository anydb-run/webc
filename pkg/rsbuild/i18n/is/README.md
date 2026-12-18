# @webc.site/rsbuild

Fyrir webc: [Rsbuild](https://rsbuild.dev/) samsetningartillaga, stílskoðunartæki og sameiginlegur ræsingarkóðamyndari.

Annast samsetningu Stylus og eftirlit með stílreglum milli íhluta, umbreytingu `$i18n`-hugorða eftir íhluta-/sýningarmörkum, veitingu tungumálapakka að beiðni í þróun og SSE-flýtivirkjunar, og myndun keyrslutímavörpunar og ræsingarkóða.

## Notkun

Sýnin kemur úr [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Mynda stillingar með WebC Stylus- og $i18n-samsetningartillögum
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Staðfesta stílrætur eyra (gildur @import milli eyra í _.styl er bannþáttur)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Gagnagripir

### rsbuildConf

`rsbuildConf(opts = {})` býr til fullkomið Rsbuild-stillingarhlut:

- `cwd`: Rót verkefnis, sem standard `process.cwd()`.
- `entry`: Inngangshlutur Rsbuild, til dæmis `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: Úttaksmappa, miðað við `cwd`, sem standard `'dist'`.
- `html_template`: Slóð á síðusniðmát; gildir aðeins ef HTML-viðbót er ekki óvirkkuð.
- `asset_prefix`: Forskeyti fyrir auðlindaslóðir; ef sleppt er er standardgildi Rsbuild notað.
- `clean_dist`: Er úttaksmappan hreinsuð fyrir smíði? Sem standard virkt í framleiðslustillingu.
- `flat_hash`: Ef stillt á `true` eru auðlindir raðaðar beint í rót úttaksins með 12 stafa efnisháði og endingu samkvæmt `flat_ext_li`. Sýnishornsýning og vefsíðusmíði nota þetta hamur.
- `single_bundle`: Ef stillt á `true` eru ósamhliða kóðablokkur og innfelld stílar slökkt og myndir o.s.frv. umbreyttar í Data URL og eitt einangrað ónetpakk búið til.
- `imports`: Vörpun ytri háðra; lyklar eru modúlnefni eða forskeyti sem enda á `/`, og innflutningar sem passa
- `flat_ext_li`: Listi af skráarendum `[js, css, font, svg, png]` í `flat_hash`-stillingu, sjálfgefið `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: Upprunamál, sjálfgefið `zh`.
- `is_prod`: Hvort framleiðslustilling sé virkjuð, sjálfgefið `false`. Þegar virkjað er stillt `mode: 'production'` og sent viðbótinni.
- `manifest` og `demo_manifest`: Yfirlit yfir tungumálapakka í framleiðslustillingu, notað til að búa til `i18nReg` og `i18nDemo`.
- `define`: Töfla fasta gilda sem skipt er út á þýðingartíma.
- `disable_html`: Ef stillt á `true` er HTML-viðbótin slökuð af.
- `emit_manifest`: Þegar stillt á `true` er Rsbuild-lýsingaskrá myndað.
- `onI18n`: Afturkall við uppfærslu orðabókar `onI18n(comp_key)`; ef sleppt er, er uppfærslubreiðka send út með SSE.
- `extra_plugins`: Listi yfir Rsbuild-viðbætur sem bætt er við eftir WebC-viðbæturnar.
- `extra_alias`: Slóðarheiti sem bætt er við eftir keyrsluheiti og geta yfirskrifað innbyggða vörpun.

Stillingin notar fastlega `web`-umhverfið; við hlustun eru `.git`, `node_modules` og `i18n`-mappafanir á öllum stigum hunsaðar.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` er flutt út frá sjálfgefnu innganginum; allir reitir eru valfráls, `cwd` er sjálfgefið `process.cwd()`, `from_lang` sjálfgefið `zh`, `is_prod` sjálfgefið `false` og lýsingan sjálfgefið tómt hlut.

Þróunarbeiðslugögn `DEV_I18N_PREFIX` og atburðastraumslóðin `I18N_WATCH_PATH` eru fluttar út úr `@webc.site/rsbuild/const.js`, aðeins `/_i18n/` og `/_i18n_watch`. Hegðun viðbátarinnar:

- `stylCheck` er keyrt áður en `.styl`-skrár eru umbreyttar og síðan þýttar með `@1-/stylus`.
- `.pug`-sniðmát er þýtt í vafraDOM-uppfærslueining.
- `i18nFile` úr `@webc.site/compile` umbreytir einingum sem innleiða `$i18n`-hlutstæðu; hún leitar upp næstu `i18n/<from_lang>/_.nt` og sker sjálfkrafa af við mörk `demo/`-mappans til að koma í veg fyrir að sýnishornsskrár noti óvart hugtak úr sjálfri viðmótseiningunni.
- Í framleiðslu er hugtökum í aðalpakka þýtt með `manifest` yfir í `i18nReg`, en hugtökum í sýnishornspakka með `demo_manifest` yfir í `i18nDemo`.
- Þróunarservarinn veitir `/_i18n/<comp_key>/<lang>.js`-viðmót fyrir þýðingu að beiðni og SSE-útsendingu á `/_i18n_watch`. Þegar `.nt`-skrá breytist er `onI18n(comp_key)` kallað; ef sleppt er, er boð sent út til SSE-klukka.

### boot og runtimeMapBuild

Flutt frá `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: Greinir raunverulegar slóðir `@webc.site/rsbuild/css.js` og `@webc.site/pugc/rt.js` og skilar `{ alias, dl_map }`. `alias` er notað af Rsbuild til að greina keyrsluinnganga, en `dl_map` vörpar einingarnöfum yfir í `[niðurhalsnafn, algild slóð]`.
- `i18nBootCode(opts)`: Mynda tungumálaupphvöskunarstreng. `opts` styður eftirfarandi reiti:
  - `ui_root`: Mappa viðmótseininga, notaður til að finna `ui/$i18n/_.js`.
  - `lang_li`: Listi yfir tiltæk tungumál.
  - `from_lang`: Upprunatungumál, sjálfgefið tómur strengur.
  - `lang_expr`: Strengur með tjáningu sem er sendur inn sem upphafstungumál; ef sleppt er, er greint á keyrslu.
  - `lang_hash_li`：Listi yfir hashgildi tungumálapakka allra síðanna; þegar sendur inn er `setPacks(lang_base, lang_hash_li)` keyrt.
  - `lang_base`：Forskeyti tungumálapakka, sjálfgeðið `'/'`.
  - `dev_watch`：Þegar stillt er á `true` er `devWatch` innleyst úr `$i18n/dev.js` og streymi varmauppfærsluviðburða tengt.

### stylCheck og stylCompile

Þessa er komið í gegnum `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`：Athugar hvort öll skrá sem enda á `/_.styl` innihaldi `@import`-reglur; ef vísun milli íhluta kemur í ljós er strúktúruð villa `[10, message]` kastað og bent á að innleiða í `_.js`.
- `stylCompile(code, file_path)`：Keyrir fyrst `stylCheck`, þýðir síðan með `@1-/stylus` yfir í CSS-streng sem varðveitir upprunalega innfelldu uppbygginguna. Þróunarsýn, vefsmíði og dreifing íhluta eiga sameiginlegan inngang.

### Stílinnflutningur og streymi viðburða

- `css(txt, root = globalThis.document)`: Innfært úr `@webc.site/rsbuild/css.js`. Setur stíltexta inn í tiltekinn skjá eða Shadow Root, fjarlægir tvítekningar eftir geymslu, skilar innsettum `CSSStyleSheet` eða `<style>`-þætti, og skilar `null` við tvítekningu eða ógildum gögnum.
- `cssLoad(url, doc = globalThis.document)`: Setur tengil að stílsniðmót á `url` inn í skjáinn, fjarlægir tvítekningar eftir slóð, skilar `<link>`-þætti eða `null`.
- `sseHub()`: Innfært úr `@webc.site/rsbuild/sse.js`, skilar `{ serve, broadcast, close }`. `serve(req, res)` tekur yfir SSE-svörun, `broadcast(data = 'reload')` dreifar skilaboðum, og `close()` lýkur og eyðir öllum viðskiptavinum.
