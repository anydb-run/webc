# @webc.site/rsbuild

Webc orientēts [Rsbuild](https://rsbuild.dev/) kompilācijas spraudnis, stila pārbaudītājs un kopīgas ielādes koda ģenerators.

Atbild par Stylus kompilācijas un starpkomponentu stila ierobežojumu pārbaudes pieslēgšanu, `$i18n` makro pārveidošanu atbilstoši komponentu un demonstrācijas robežām, valodu pakotņu pieprasījuma pēc nodrošināšanu izstrādes laikā un SSE karstās pārjaunināšanas saskarni, kā arī par laika izpildes ceļu kartējuma un ielādes koda ģenerēšanu.

## Lietošana

Demonstrācija no [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js)：

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Ģenerē konfigurāciju ar WebC Stylus un $i18n kompilācijas spraudni
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Pārbauda komponentu stilu noteikumus (aizliegts @import starp komponentiem failā _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Saskarnes

### rsbuildConf

`rsbuildConf(opts)` ģenerē pilnīgu Rsbuild konfigurācijas objektu:

- Vispārējās opcijas: `cwd`, `entry`, `out_dir` (noklusējuma vērtība — `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Izvades un lapas opcijas: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` un notikumu plūsmas ceļš `I18N_WATCH_PATH` (`'/_i18n_watch'`), kā arī palīgfunkcijas `compDirFind` un `devLangLoad` tiek eksportētas no noklusējuma ieejas punkta:

- Pirms `.styl` konvertēšanas tiek izpildīta `stylCheck`
- Konvertējot `.js` moduļus, kas satur `$i18n`, tiek meklēta tuvākā augstāk esošā `i18n/<from_lang>/_.nt` (un meklēšana tiek automātiski pārtraukta pie `demo/` direktorijas robežas, lai demonstrācijas faili nejauši neizmantotu paša komponenta terminus ārpus savas robežas)
- Ražošanas režīmā galvenās pakotnes termini tiek kompilēti, izmantojot `manifest`, un pārvērsti par `i18nReg`; demonstrācijas pakotnes termini tiek kompilēti, izmantojot `demo_manifest`, un pārvērsti par `i18nComp`. Izstrādes serverī ir iebūvēta `/_i18n/<comp_key>/<lang>.js` kompilācijas saskarne pēc pieprasījuma un `.nt` failu novērošana ar SSE paziņojumiem

### boot un runtimeMapBuild

Importē no `@webc.site/rsbuild/boot.js`:

- runtimeMapBuild(): analizē @webc.site/i18n un iekšējā CSS injektora faktisko ceļu, sinhroni atgriežot Rsbuild alias un dl_map, kas nepieciešams dl uzbūvei
- `i18nBootCode(opts)`: ģenerē kopīgo `langConf` un izstrādes novērošanas ielādes kodu `/_i18n_watch`

### stylCheck un stylCompile

Importējiet no `@webc.site/rsbuild/stylCheck.js`：

- `stylCheck(code, file_path)`: pārbauda, vai visos failos, kuru nosaukums beidzas ar `/_.styl`, nav `@import` noteikumu; konstatējot starpkomponentu saiti, izraisa strukturētu kļūdu ar norādi importēt failā `_.js`
- `stylCompile(code, file_path, compress = false)`: vispirms izpilda `stylCheck`, pēc tam ar [Stylus](https://stylus-lang.com/) kompilē tīru CSS virkni
