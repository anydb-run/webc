# @webc.site/rsbuild

Plugin di compilazione, controllore di stili e generatore di boot comune per [Rsbuild](https://rsbuild.dev/), rivolto a WebC.

Gestisce la compilazione Stylus e il controllo dei vincoli di stile inter-componenti, la riscrittura della macro `$i18n` secondo i confini componente/demo, la fornitura di pacchetti linguistici on-demand in fase di sviluppo e di un'interfaccia SSE per hot-refresh, nonché la generazione della mappatura dei percorsi di runtime e del codice di boot.

## Utilizzo

Esempio tratto da [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Genera una configurazione con plugin di compilazione WebC Stylus e $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Validazione delle regole di stile dei componenti (@import tra componenti in _.styl non consentito)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Interfaccia

### rsbuildConf

`rsbuildConf(opts)` genera un oggetto di configurazione Rsbuild completo:

- Opzioni generali: `cwd`, `entry`, `out_dir` (predefinito `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Opzioni di output e pagina: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, il percorso del flusso di eventi `I18N_WATCH_PATH` (`'/_i18n_watch'`) e le funzioni ausiliarie `compDirFind`, `devLangLoad` sono esportati dall'entry point predefinito:

- Esegue `stylCheck` prima della trasformazione dei file `.styl`
- Quando si convertono moduli `.js` contenenti `$i18n`, individua risalendo il file `.nt` più vicino in `i18n/<from_lang>/_` (con troncamento automatico al confine della directory `demo/`, per impedire che i file demo utilizzino erroneamente le voci del componente stesso)
- In modalità produzione, le voci del pacchetto principale vengono compilate in `i18nReg` tramite `manifest`, quelle del pacchetto demo in `i18nComp` tramite `demo_manifest`; il server di sviluppo integra un'interfaccia di compilazione on-demand in `/_i18n/<comp_key>/<lang>.js` e push SSE per il monitoraggio dei file `.nt`

### boot e runtimeMapBuild

Importato da `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: risolve i percorsi effettivi di `@webc.site/i18n` e dell'iniettore CSS integrato, restituendo in modo sincrono gli `alias` di Rsbuild e il `dl_map` per la compilazione con `dl`
- `i18nBootCode(opts)`: genera il codice di boot condiviso per `langConf` e il monitoraggio in sviluppo di `/_i18n_watch`

### stylCheck e stylCompile

Import da `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: verifica che nei file con suffisso `/_.styl` non compaiano regole `@import`; in caso di riferimento tra componenti, solleva un errore strutturato e suggerisce di importare in `_.js`
- `stylCompile(code, file_path, compress = false)`: esegue prima `stylCheck`, poi compila con [Stylus](https://stylus-lang.com/) in stringa CSS pura
