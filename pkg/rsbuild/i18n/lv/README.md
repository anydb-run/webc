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

`rsbuildConf(opts = {})` ģenerē pilnīgu Rsbuild konfigurācijas objektu:

- `cwd`: projekta saknes direktorija, noklusējuma vērtība ir `process.cwd()`.
- `entry`: Rsbuild sākumpunkta objekts, piemēram, `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: izvades direktorija, relatīva pret `cwd`, noklusējuma vērtība ir `'dist'`.
- `html_template`: lapas veidnes ceļš; darbojas tikai tad, ja HTML spraudnis nav atspējots.
- `asset_prefix`: resursu adreses prefikss; ja nav norādīts, tiek izmantota Rsbuild noklusējuma vērtība.
- `clean_dist`: norāda, vai pirms uzbūvēšanas notīrīt izvades direktoriju; noklusējuma kārtībā ieslēgts ražošanas režīmā.
- `flat_hash`: ja iestatīts uz `true`, resursi tiek izvietoti izvades direktorijas saknē, izmantojot 12 zīmju satura hašu un `flat_ext_li` norādīto paplašinājumu. Šo režīmu izmanto demonstrācijas priekšskatīšanai un vietnes uzbūvēšanai.
- `single_bundle`: ja iestatīts uz `true`, tiek atspējoti asinhronie koda bloki un iekšējais stils, bet attēli un citi resursi tiek pārveidoti par Data URL, tādējādi izveidojot vienu bezsaistes pakotni.
- `imports`: ārējo atkarību kartējums; atslēgas ir moduļu nosaukumi vai prefiksi ar `/` beigās. Atbilstošie importi tiek saglabāti kā natīvie ESM ārējie importi.
- `flat_ext_li`: `flat_hash` režīma paplašinājumu saraksts `[js, css, font, svg, png]`, noklusējuma vērtība ir `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: avota valoda, noklusējuma vērtība ir `zh`.
- `is_prod`: norāda, vai ieslēgt ražošanas režīmu, noklusējuma vērtība ir `false`. Ieslēgšanas gadījumā tiek iestatīts `mode: 'production'` un nodots spraudnim.
- `manifest` un `demo_manifest`: ražošanas režīma valodu pakotņu saraksti, kas tiek izmantoti `i18nReg` un `i18nDemo` ģenerēšanai.
- `define`: kompilācijas laika konstantu aizstāšanas tabula.
- `disable_html`: ja iestatīts uz `true`, tiek atspējots HTML spraudnis.
- `emit_manifest`: ja iestatīts uz `true`, tiek ģenerēts Rsbuild manifestu fails.
- `onI18n`: vārdnīcas atjaunināšanas atgriezeniskā funkcija `onI18n(comp_key)`; ja nav norādīta, atjaunināšana tiek izplatīta, izmantojot SSE.
- `extra_plugins`: Rsbuild spraudņu saraksts, kas tiek pievienots pēc WebC spraudņiem.
- `extra_alias`: ceļu aliasu saraksts, kas tiek pievienots pēc izpildlaika aliasiem un var pārrakstīt iekšējos kartējumus.

Konfigurācijā pastāvīgi tiek izmantota `web` vide; klausīšanās laikā tiek ignorēti direktoriji `.git`, `node_modules` un jebkura līmeņa `i18n`.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` eksportē no noklusējuma sākumpunkta; visus laukus var izlaist. `cwd` noklusējums ir `process.cwd()`, `from_lang` — `zh`, `is_prod` — `false`, manifesti — tukšs objekts.

Attīstības pieprasījumu prefikss `DEV_I18N_PREFIX` un notikumu straumes ceļš `I18N_WATCH_PATH` tiek eksportēti no `@webc.site/rsbuild/const.js` un ir attiecīgi `/_i18n/` un `/_i18n_watch`. Spraudņa darbība ietver:

- Pirms `.styl` failu pārveidošanas tiek izpildīts `stylCheck`, pēc tam tie tiek kompilēti ar `@1-/stylus`.
- `.pug` veidnes tiek kompilētas par pārlūkprogrammas puses DOM atjaunināšanas moduļiem.
- Ar `@webc.site/compile` funkciju `i18nFile` tiek pārveidoti moduļi, kas importē makro `$i18n`. Tiek atrasts tuvākais `i18n/<from_lang>/_.nt` fails, un pārveidošana tiek automātiski pārtraukta pie `demo/` direktorijas robežas, lai demonstrācijas faili nevarētu nepareizi izmantot komponenta pamatā esošos terminus.
- Ražošanas režīmā galvenās pakotnes termini tiek kompilēti no `manifest` par `i18nReg`, bet demonstrācijas pakotnes termini tiek kompilēti no `demo_manifest` par `i18nDemo`.
- Attīstības serveris nodrošina nepieciešamības pēc kompilācijas saskarni `/_i18n/<comp_key>/<lang>.js` un SSE paziņojumu kanālu `/_i18n_watch`. Pēc `.nt` failu izmaiņu pamanīšanas tiek izsaukts `onI18n(comp_key)`; ja nav norādīts, paziņojums tiek izplatīts SSE klientiem.

### boot un runtimeMapBuild

Importē no `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: analizē `@webc.site/rsbuild/css.js` un `@webc.site/pugc/rt.js` reālos ceļus un atgriež `{ alias, dl_map }`. `alias` tiek izmantots, lai Rsbuild varētu analizēt izpildlaika importus, bet `dl_map` kartē moduļu nosaukumus uz `[lejamā faila nosaukums, absolūtais ceļš]`.
- `i18nBootCode(opts)`: ģenerē valodas ievadkoda virkni. `opts` atbalvo šādus laukus:
  - `ui_root`: komponentu direktorija, kas tiek izmantota, lai atrastu `ui/$i18n/_.js`.
  - `lang_li`: pieejamo valodu saraksts.
  - `from_lang`: avota valoda, noklusējuma vērtība ir tukša virkne.
  - `lang_expr`: izteiksmes virkne, kas tiek nodota kā sākotnējā valoda; ja nav norādīta, valoda tiek noteikta izpildlaikā.
  - `lang_hash_li`: visas vietnes valodu pakotņu hašu saraksts; ja tiek nodots, tiek ģenerēts `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: valodu pakotņu prefikss, noklusējuma vērtība ir `'/'`.
  - `dev_watch`: ja iestatīts uz `true`, no `$i18n/dev.js` tiek importēts `devWatch` un izveidots savienojums ar karstās atjaunināšanas notikumu straumi.

### stylCheck un stylCompile

Importējiet no `@webc.site/rsbuild/stylCheck.js`：

- `stylCheck(code, file_path)`: pārbauda, vai visos failos, kuru nosaukums beidzas ar `/_.styl`, nav `@import` noteikumu. Ja tiek konstatēta atsauce uz citu komponentu, tiek izraisīts strukturēts kļūdas objekts `[10, message]` ar norādi importēt to failā `_.js`.
- `stylCompile(code, file_path)`: vispirms izpilda `stylCheck`, pēc tam kompilē ar `@1-/stylus` par CSS virkni, kas saglabā natīvo iekšējo ierakstu struktūru. Šo sākumpunktu koplieto attīstības priekšskatīšanā, vietnes uzbūvēšanā un komponentu izplatīšanā.

### Stila ieviešana un notikumu straumes

- `css(txt, root = globalThis.document)`: importēts no `@webc.site/rsbuild/css.js`. Ievieto stilu tekstu norādītajā dokumentā vai Shadow Root, noņemot dublikātus pēc konteinera; atgriež ievietoto `CSSStyleSheet` vai `<style>` elementu, bet dublētā vai nederīgā gadījumā — `null`.
- `cssLoad(url, doc = globalThis.document)`: ievieto dokumentā stilu lapas saiti, kas norāda uz `url`, noņemot dublikātus pēc adreses; atgriež `<link>` elementu vai `null`.
- `sseHub()`: importēts no `@webc.site/rsbuild/sse.js`, atgriež `{ serve, broadcast, close }`. `serve(req, res)` pārņem SSE atbildi, `broadcast(data = 'reload')` raida ziņu visiem klientiem, `close()` pabeidz sesiju un iztīra visus klientus.
