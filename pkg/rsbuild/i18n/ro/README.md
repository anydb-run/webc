# @webc.site/rsbuild

Set de pluginuri [Rsbuild](https://rsbuild.dev/) și middleware de server de dezvoltare pentru construcția duală Web și [Lynx](https://lynxjs.org/).

Asigură montarea compilării Stylus și a verificării constrângerilor de stil între componente, rescrierea în timp real a macro-ului `$i18n`, interfața de solicitare a pachetelor de limbi în faza de dezvoltare cu reîmprospătare caldă la modificarea fișierelor, precum și interfața de indexare a resurselor pentru site-ul de prezentare a componentelor.

## Utilizare

Exemple din [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generează configurația Web Rsbuild cu middleware de dezvoltare pentru site-ul de prezentare
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Generează configurația Lynx Rsbuild cu canal de reîncărcare SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Validează regulile de stil ale componentelor (interzice @import între componente în _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Interfață

### rsbuildConf

`await rsbuildConf(opts)` generează obiectul complet de configurare Rsbuild:

- Opțiuni generale: `cwd`, `target` (`'web'` sau `'lynx'`), `entry`, `out_dir` (implicit `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Opțiuni specifice Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- La selectarea `target: 'lynx'`, se încarcă [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), se redirectionează automat `@webc.site/web`, `clip.js` și `scroll.js` către implementările corespunzătoare din [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) și se configurează strategia de împărțire `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` și calea fluxului de evenimente persistent `I18N_WATCH_PATH` (`'/_i18n_watch'`) sunt exportate din punctul de intrare implicit:

- Se execută `stylCheck` înainte de transformarea `.styl`
- La transformarea modulelor `.js` care conțin `$i18n`, se localizează în sus fișierul `i18n/<from_lang>/_.nt` al componentei și se apelează `i18nTransform`
- Serverul de dezvoltare include interfața de compilare la cerere `/_i18n/<comp_key>/<lang>.js` și push SSE pentru monitorizarea fișierelor `.nt`

### stylCheck și stylCompile

Importat din `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: verifică dacă în toate fișierele care se termină cu `/_.styl` există reguli `@import`; la detectarea referințelor între componente, aruncă o eroare structurată și indică importul în `_.js`
- `stylCompile(code, file_path, compress = false)`: execută întâi `stylCheck`, apoi compilează cu [Stylus](https://stylus-lang.com/) într-un șir de caractere CSS pur

### pluginLynxReload și lanIpFind

Importat din `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: înregistrează punctul final SSE `RELOAD_PATH` (`'/_webc_reload'`); la fiecare compilare incrementală Lynx fără erori, trimite `data: reload` către clientul gazdă
- `lanIpFind()`: returnează prima adresă IPv4 de rețea locală non-loopback de pe mașină, pentru scanarea codului QR sau introducerea adresei de depanare pe dispozitivele mobile

### Utilitare și pluginuri pentru site-ul de prezentare

Importat din `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: în modul de dezvoltare al site-ului de prezentare, interceptează `/ls/<lang>.json` și `/doc/<Comp>/<lang>.md` pentru a returna dinamic lista de componente și documentația
- Exporturi auxiliare: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
