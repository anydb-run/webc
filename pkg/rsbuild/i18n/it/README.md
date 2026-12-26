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

`rsbuildConf(opts = {})` genera un oggetto di configurazione Rsbuild completo:

- `cwd`: directory radice del progetto, di default `process.cwd()`.
- `entry`: oggetto di ingresso di Rsbuild, ad esempio `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: directory di output, relativa a `cwd`, di default `'dist'`.
- `html_template`: percorso del template della pagina, valido solo se il plugin HTML non è disabilitato.
- `asset_prefix`: prefisso per gli indirizzi delle risorse; se omesso, viene utilizzato il valore predefinito di Rsbuild.
- `clean_dist`: indica se svuotare la directory di output prima della build; di default è abilitato in modalità produzione.
- `flat_hash`: se impostato su `true`, distribuisce le risorse in modo piatto nella radice di output, utilizzando un hash di contenuto a 12 cifre e il suffisso specificato da `flat_ext_li`. Questa modalità è usata per l'anteprima dimostrativa e la build del sito.
- `single_bundle`: se impostato su `true`, disabilita i blocchi di codice asincroni e gli stili inline, e converte immagini e altre risorse in Data URL, generando un unico pacchetto offline.
- `imports`: mappatura delle dipendenze esterne; le chiavi sono nomi di moduli o prefissi terminanti con `/`. Gli import corrispondenti vengono mantenuti come import esterni ESM nativi.
- `flat_ext_li`: elenco di suffissi `[js, css, font, svg, png]` in modalità `flat_hash`; di default `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: lingua di origine, di default `zh`.
- `is_prod`: indica se abilitare la modalità produzione; di default `false`. Se abilitata, imposta `mode: 'production'` e la trasmette ai plugin.
- `manifest` e `demo_manifest`: elenco dei pacchetti linguistici in modalità produzione, utilizzato per generare `i18nReg` e `i18nDemo`.
- `define`: tabella per la sostituzione di costanti in fase di compilazione.
- `disable_html`: se impostato su `true`, disabilita il plugin HTML.
- `emit_manifest`: se impostato su `true`, genera il file manifest di Rsbuild.
- `onI18n`: callback per l'aggiornamento del dizionario `onI18n(comp_key)`; se omessa, l'aggiornamento viene diffuso tramite SSE.
- `extra_plugins`: elenco di plugin Rsbuild da aggiungere dopo i plugin di WebC.
- `extra_alias`: alias di percorso da aggiungere dopo gli alias di runtime, in grado di sovrascrivere le mappature integrate.

La configurazione utilizza sempre l'ambiente `web`; durante il monitoraggio vengono ignorate le directory `.git`, `node_modules` e `i18n` a qualsiasi livello.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` esporta l'ingresso predefinito; tutti i campi sono opzionali. `cwd` di default è `process.cwd()`, `from_lang` di default è `zh`, `is_prod` di default è `false` e i manifest sono di default oggetti vuoti.

Il prefisso per le richieste in sviluppo `DEV_I18N_PREFIX` e il percorso del flusso di eventi `I18N_WATCH_PATH` sono esportati da `@webc.site/rsbuild/const.js` e corrispondono rispettivamente a `/_i18n/` e `/_i18n_watch`. Il comportamento del plugin include:

- Prima di convertire i file `.styl`, esegue `stylCheck` e poi li compila tramite `@1-/stylus`.
- Compila i template `.pug` in moduli per l'aggiornamento del DOM lato browser.
- Tramite `i18nFile` di `@webc.site/compile`, converte i moduli che importano la macro `$i18n`, individua il file `i18n/<from_lang>/_.nt` più vicino risalendo lungo la gerarchia e interrompe automaticamente il processo al confine della directory `demo/`, per evitare che i file dimostrativi utilizzino erroneamente termini appartenenti al componente stesso.
- In modalità produzione, i termini del pacchetto principale vengono compilati da `manifest` in `i18nReg`, mentre quelli del pacchetto dimostrativo vengono compilati da `demo_manifest` in `i18nDemo`.
- Il server di sviluppo fornisce l'endpoint di compilazione on-demand `/_i18n/<comp_key>/<lang>.js` e il push SSE tramite `/_i18n_watch`. Al rilevamento di modifiche ai file `.nt`, chiama `onI18n(comp_key)`; se omessa, diffonde l'evento ai client SSE.

### boot e runtimeMapBuild

Importato da `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: analizza i percorsi effettivi di `@webc.site/rsbuild/css.js` e `@webc.site/pugc/rt.js` e restituisce `{ alias, dl_map }`. `alias` serve a Rsbuild per risolvere gli import di runtime, mentre `dl_map` mappa i nomi dei moduli a `[nome_file_da_download, percorso_assoluto]`.
- `i18nBootCode(opts)`: genera una stringa di codice di avvio per la localizzazione. `opts` supporta i seguenti campi:
  - `ui_root`: directory dei componenti, utilizzata per individuare `ui/$i18n/_.js`.
  - `lang_li`: elenco delle lingue disponibili.
  - `from_lang`: lingua di origine, di default una stringa vuota.
  - `lang_expr`: stringa di espressione da passare come lingua iniziale; se omessa, viene rilevata automaticamente dal runtime.
  - `lang_hash_li`: elenco di hash dei pacchetti linguistici per l'intero sito; se fornito, genera `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: prefisso dei pacchetti linguistici, di default `'/'`.
  - `dev_watch`: se impostato su `true`, importa `devWatch` da `$i18n/dev.js` e lo collega al flusso di eventi di aggiornamento a caldo.

### stylCheck e stylCompile

Import da `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: controlla se tutti i file terminanti con `/_.styl` contengono regole `@import`. Se rileva un riferimento tra componenti diversi, restituisce un errore strutturato `[10, message]` e suggerisce di effettuare l'import nel file `_.js`.
- `stylCompile(code, file_path)`: esegue prima `stylCheck` e poi compila il codice in una stringa CSS che preserva la nidificazione nativa tramite `@1-/stylus`. Questo punto di ingresso è condiviso per l'anteprima in sviluppo, la build del sito e la distribuzione dei componenti.

### Iniezione di stili e flusso di eventi

- `css(txt, root = globalThis.document)`：Importato da `@webc.site/rsbuild/css.js`. Inietta il testo degli stili nel documento specificato o in uno Shadow Root, deduplicando per contenitore; restituisce il `CSSStyleSheet` o l'elemento `<style>` iniettato, oppure `null` in caso di duplicato o dato non valido.
- `cssLoad(url, doc = globalThis.document)`：Inietta nel documento un link a un foglio di stile puntato a `url`, deduplicando per indirizzo; restituisce l'elemento `<link>` o `null`.
- `sseHub()`：Importato da `@webc.site/rsbuild/sse.js`, restituisce `{ serve, broadcast, close }`. `serve(req, res)` gestisce la risposta SSE, `broadcast(data = 'reload')` diffonde un messaggio, `close()` termina e svuota tutti i client.
