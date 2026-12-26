# @webc.site/rsbuild

Plugin de compilare [Rsbuild](https://rsbuild.dev/), verificator de stiluri și generator de bootstrapping public, orientat către webc.

Răspunde de montarea compilării Stylus și verificarea constrângerilor de stiluri între componente, rescrierea macro-urilor `$i18n` conform granițelor componente/demonstrație, furnizarea pachetelor lingvistice la cerere în timpul dezvoltării și a interfeței SSE pentru reîncărcare rapidă, precum și generarea mapării căilor de rulare și a codului de bootstrapping.

## Utilizare

Exemple din [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generează configurația cu pluginuri de compilare WebC Stylus și `$i18n`
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Validează regulile de stil ale componentelor (interzice @import între componente în _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Interfață

### rsbuildConf

`rsbuildConf(opts = {})` generează un obiect de configurare complet pentru Rsbuild:

- `cwd`: directorul rădăcină al proiectului, implicit `process.cwd()`.
- `entry`: obiectul de intrare Rsbuild, de exemplu `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: directorul de ieșire, relativ la `cwd`, implicit `'dist'`.
- `html_template`: calea șablonului de pagină, valabilă doar dacă pluginul HTML nu este dezactivat.
- `asset_prefix`: prefixul pentru adresele resurselor; dacă este omis, se utilizează valoarea implicită a Rsbuild.
- `clean_dist`: indică dacă directorul de ieșire este curățat înainte de build, implicit activat în modul de producție.
- `flat_hash`: când este setat la `true`, resursele sunt distribuite direct în rădăcina directorului de ieșire, folosind un hash de conținut de 12 caractere și sufixul specificat prin `flat_ext_li`. Acest mod este utilizat pentru previzualizarea demonstrației și build-ul site-ului.
- `single_bundle`: când este setat la `true`, dezactivează blocurile de cod asincrone și stilurile inline și convertește imaginile și alte resurse în Data URL, generând un singur pachet offline.
- `imports`: maparea dependențelor externe; cheile sunt numele modulelor sau prefixe care se termină cu `/`, iar importurile corespunzătoare sunt păstrate ca importuri externe ESM native.
- `flat_ext_li`: lista de sufixe `[js, css, font, svg, png]` în modul `flat_hash`, implicit `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: limba sursă, implicit `zh`.
- `is_prod`: indică dacă modul de producție este activat, implicit `false`. La activare se setează `mode: 'production'` și se transmite pluginurilor.
- `manifest` și `demo_manifest`: lista pachetelor lingvistice în modul de producție, utilizată pentru a genera `i18nReg` și `i18nDemo`.
- `define`: tabelul de înlocuire a constantelor la compilare.
- `disable_html`: când este setat la `true`, dezactivează pluginul HTML.
- `emit_manifest`: când este setat la `true`, generează fișierul de manifest Rsbuild.
- `onI18n`: funcția de apelare la actualizarea dicționarului `onI18n(comp_key)`; dacă este omisă, actualizarea se face prin difuzare SSE.
- `extra_plugins`: lista de pluginuri Rsbuild adăugate după pluginul WebC.
- `extra_alias`: aliasuri de cale adăugate după aliasurile de runtime, care pot suprascrie mapările încorporate.

Configurația utilizează în mod fix mediul `web`; la monitorizare se ignoră `.git`, `node_modules` și orice nivel de director `i18n`.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` este exportat de la intrarea implicită; toate câmpurile pot fi omise, `cwd` având valoarea implicită `process.cwd()`, `from_lang` valoarea implicită `zh`, `is_prod` valoarea implicită `false`, iar manifestele obiecte goale.

Prefixul cererilor de dezvoltare `DEV_I18N_PREFIX` și calea fluxului de evenimente `I18N_WATCH_PATH` sunt exportate din `@webc.site/rsbuild/const.js`, având valorile `/_i18n/` și, respectiv, `/_i18n_watch`. Comportamentul pluginului include:

- Înainte de a converti `.styl` se execută `stylCheck`, apoi se compilează prin `@1-/stylus`.
- Compilează șabloanele `.pug` în module de actualizare DOM pentru browser.
- Prin `i18nFile` din `@webc.site/compile` se convertesc modulele care importă macro-ul `$i18n`, se localizează cel mai apropiat fișier `i18n/<from_lang>/_.nt` și se face trunchiere automată la limita directorului `demo/`, pentru a preveni utilizarea greșită a termenilor din componenta principală în fișierele de demonstrație.
- În modul de producție, termenii din pachetul principal sunt compilați din `manifest` în `i18nReg`, iar cei din pachetul de demonstrație sunt compilați din `demo_manifest` în `i18nDemo`.
- Serverul de dezvoltare oferă interfața de compilare la cerere `/_i18n/<comp_key>/<lang>.js` și transmisia SSE `/_i18n_watch`. La detectarea modificărilor fișierelor `.nt` se apelează `onI18n(comp_key)`; dacă este omisă, se transmite o notificare clienților SSE.

### boot și runtimeMapBuild

Importat din `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: analizează căile reale ale `@webc.site/rsbuild/css.js` și `@webc.site/pugc/rt.js` și returnează `{ alias, dl_map }`. `alias` este utilizat de Rsbuild pentru a rezolva importurile de runtime, iar `dl_map` mapează numele modulelor la `[nume fișier descărcat, cale absolută]`.
- `i18nBootCode(opts)`: generează un șir de cod de inițializare lingvistică. `opts` acceptă următoarele câmpuri:
  - `ui_root`: directorul componentelor, utilizat pentru a localiza `ui/$i18n/_.js`.
  - `lang_li`: lista de limbi disponibile.
  - `from_lang`: limba sursă, implicit un șir gol.
  - `lang_expr`: șirul expresiei transmise ca limbă inițială; dacă este omis, aceasta este detectată de runtime.
  - `lang_hash_li`: lista de hash-uri ale pachetelor lingvistice pentru întregul site; dacă este transmisă, se generează `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: prefixul pachetelor lingvistice, implicit `'/'`.
  - `dev_watch`: când este setat la `true`, importă `devWatch` din `$i18n/dev.js` și se conectează la fluxul de evenimente de actualizare în cald.

### stylCheck și stylCompile

Importat din `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: verifică dacă toate fișierele care se termină cu `/_.styl` conțin reguli `@import`; la detectarea unei referințe între componente, aruncă o eroare structurată `[10, message]` și sugerează importul în `_.js`.
- `stylCompile(code, file_path)`: execută mai întâi `stylCheck`, apoi compilează prin `@1-/stylus` într-un șir CSS care păstrează imbricarea nativă. Acest punct de intrare este utilizat în comun pentru previzualizarea în dezvoltare, build-ul site-ului și distribuirea componentelor.

### Injectarea stilurilor și fluxul de evenimente

- `css(txt, root = globalThis.document)`: Importat din `@webc.site/rsbuild/css.js`. Injectează textul de stil în documentul specificat sau în Shadow Root, elimină duplicatele pe baza containerului și returnează elementul `CSSStyleSheet` sau `<style>` injectat; în caz de duplicat sau valoare invalidă, returnează `null`.
- `cssLoad(url, doc = globalThis.document)`: Injectează în document un link către foaia de stil de la `url`, elimină duplicatele pe baza adresei și returnează elementul `<link>` sau `null`.
- `sseHub()`: Importat din `@webc.site/rsbuild/sse.js`, returnează `{ serve, broadcast, close }`. `serve(req, res)` preia răspunsul SSE, `broadcast(data = 'reload')` transmite un mesaj tuturor clienților, iar `close()` încheie și golește toate conexiunile de client.
