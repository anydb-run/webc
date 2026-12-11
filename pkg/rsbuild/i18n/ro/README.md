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

`rsbuildConf(opts)` generează un obiect complet de configurare Rsbuild:

- Opțiuni generale: `cwd`, `entry`, `out_dir` (implicit `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Opțiuni de ieșire și pagină: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, calea fluxului de evenimente `I18N_WATCH_PATH` (`'/_i18n_watch'`) și funcțiile auxiliare `compDirFind`, `devLangLoad` sunt exportate din punctul de intrare implicit:

- Se execută `stylCheck` înainte de transformarea `.styl`
- La transformarea modulelor `.js` care conțin `$i18n`, se localizează cel mai apropiat fișier `i18n/<from_lang>/_.nt` în sus (trunchiat automat la granița directorului `demo/`, pentru a preveni utilizarea greșită a termenilor din componenta propriu-zisă în fișierele de demonstrație)
- În modul de producție, termenii pachetului principal sunt compilați prin `manifest` în `i18nReg`, iar cei ai pachetului de demonstrație prin `demo_manifest` în `i18nComp`; serverul de dezvoltare include interfața de compilare la cerere `/_i18n/<comp_key>/<lang>.js` și notificări SSE pentru monitorizarea fișierelor `.nt`

### boot și runtimeMapBuild

Importat din `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: rezolvă căile reale ale `@webc.site/i18n` și ale injectoarelor CSS încorporate, returnând simultan `alias`-ul Rsbuild și `dl_map` pentru construcția `dl`
- `i18nBootCode(opts)`: generează codul de bootstrapping partajat pentru `langConf` și monitorizarea în dezvoltare a `/_i18n_watch`

### stylCheck și stylCompile

Importat din `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: verifică dacă în toate fișierele care se termină cu `/_.styl` există reguli `@import`; la detectarea referințelor între componente, aruncă o eroare structurată și indică importul în `_.js`
- `stylCompile(code, file_path, compress = false)`: execută întâi `stylCheck`, apoi compilează cu [Stylus](https://stylus-lang.com/) într-un șir de caractere CSS pur
