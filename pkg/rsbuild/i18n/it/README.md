# @webc.site/rsbuild

Insieme di plugin e middleware per server di sviluppo per la build unificata Web e [Lynx](https://lynxjs.org/) con [Rsbuild](https://rsbuild.dev/).

Responsabile del montaggio della compilazione Stylus e dei controlli dei vincoli di stile tra componenti, della riscrittura in tempo reale della macro `$i18n`, della fornitura di un'interfaccia per le richieste di pacchetti linguistici in fase di sviluppo con hot refresh dei file modificati, nonché dell'interfaccia di indice delle risorse per il sito di showcase dei componenti.

## Utilizzo

Esempio tratto da [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Genera la configurazione Rsbuild Web con middleware per lo sviluppo del sito di showcase
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Genera la configurazione Rsbuild Lynx con canale SSE per il reload
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Validazione delle regole di stile dei componenti (@import tra componenti in _.styl non consentito)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Interfaccia

### rsbuildConf

`await rsbuildConf(opts)` genera un oggetto di configurazione Rsbuild completo:

- Opzioni comuni: `cwd`, `target` (`'web'` o `'lynx'`), `entry`, `out_dir` (default `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Opzioni specifiche Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Quando `target: 'lynx'` è selezionato, carica [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), reindirizza automaticamente `@webc.site/web`, `clip.js` e `scroll.js` alle rispettive implementazioni in [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) e configura la strategia di chunk splitting `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` e il percorso di flusso eventi permanente `I18N_WATCH_PATH` (`'/_i18n_watch'`) sono esportati dall'entry point predefinito:

- Esegue `stylCheck` prima della trasformazione dei file `.styl`
- Durante la trasformazione dei moduli `.js` contenenti `$i18n`, localizza risalendo l'albero dei directory il file `i18n/<from_lang>/_.nt` del componente e chiama `i18nTransform`
- Il server di sviluppo include un'interfaccia di compilazione on-demand `/_i18n/<comp_key>/<lang>.js` e la spinta SSE di monitoraggio dei file `.nt`

### stylCheck e stylCompile

Import da `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: verifica che nei file con suffisso `/_.styl` non compaiano regole `@import`; in caso di riferimento tra componenti, solleva un errore strutturato e suggerisce di importare in `_.js`
- `stylCompile(code, file_path, compress = false)`: esegue prima `stylCheck`, poi compila con [Stylus](https://stylus-lang.com/) in stringa CSS pura

### pluginLynxReload e lanIpFind

Import da `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: registra l'endpoint SSE `RELOAD_PATH` (`'/_webc_reload'`); dopo ogni compilazione incrementale di Lynx senza errori, spinge `data: reload` al client host
- `lanIpFind()`: restituisce il primo indirizzo IPv4 di rete locale non loopback della macchina, utile per lo scan QR o l'inserimento dell'indirizzo di debug da dispositivi mobili

### Strumenti e plugin per il sito di showcase

Import da `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: in modalità di sviluppo del sito di showcase, intercetta `/ls/<lang>.json` e `/doc/<Comp>/<lang>.md` restituendo dinamicamente l'elenco dei componenti e la documentazione
- Esportazioni ausiliarie: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
