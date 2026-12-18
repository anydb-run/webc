# Interfaccia per la costruzione del sito

Costruisce la configurazione del sito, i documenti Markdown, le demo dei componenti e le risorse pubbliche in un sito statico distribuibile, generando inoltre isole interattive on-demand, pacchetti linguistici, sitemap e icone. Supporta le tre modalità `page`, `app` e `s3`.

Importa `init` da `@webc.site/site` e passagli la directory radice del progetto. Ogni chiamata a `init(cwd)` crea un task indipendente. Dopo aver chiamato `setXxx` secondo necessità, esegui `await job.build()`. Per default legge `site/site.nt` e la modalità di costruzione è `page`. Tutti i metodi di impostazione restituiscono il task corrente, consentendo chiamate a catena.

## Utilizzo

Esempio tratto da [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Costruisce l'output delle pagine statiche, senza eseguire traduzioni né scrittura della cronologia
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Metodi del task

### Input e modalità di costruzione

- `init(cwd = process.cwd())` crea un task di costruzione indipendente.
- `setConf(path)` specifica il file di configurazione del sito; se omesso, legge `site/site.nt`.
- `setSiteDir(dir)` specifica la directory del sito; il default è `site`.
- `setUiDir(dir)` specifica la directory dei componenti; se omesso, utilizza `ui_dir` o `ui` presenti nella configurazione.
- `setFromLang(lang)` specifica la lingua di origine; se omesso, utilizza `from` o `zh` presenti nella configurazione.
- `setMode(mode)` seleziona `page`, `app` o `s3`; il default è `page`.
- `setOut(dir)` specifica la directory radice di output; se omesso, utilizza `out` presente nella configurazione. L'output effettivo si trova in `<out>/<mode>`; per `s3` è inoltre presente una sottodirectory `www`. La costruzione pulisce la directory di output della modalità corrente.
- `setCacheDir(dir)` specifica la directory radice della cache; il default è `.cache/webc-site`.
- `setExt(ext)` imposta l'estensione per i routing delle pagine; il default è una stringa vuota. La modalità `app` non aggiunge mai estensioni.
- `setImportmap(enable = true)` controlla l'utilizzo della mappatura di importazione presente nella configurazione; il default è abilitata.
- `setExtensionless(enable)` controlla l'omissione dei suffissi delle risorse statiche; se omesso, utilizza il valore della configurazione. Per `s3` è omesso per default.
- `setTran(enable)` controlla se chiamare la callback di traduzione prima della costruzione; se omesso, utilizza `tran` presente nella configurazione.
- `setWriteHistory(enable = true)` controlla se scrivere la cronologia delle pagine; disabilitandola, viene letta solo la cronologia esistente.

### Risorse statiche

- `setCdnOut(dir)` imposta la directory di output delle risorse.
- `setCdnPrefix(prefix)` imposta il prefisso per gli indirizzi delle risorse, aggiungendo una barra finale se necessario.
- `setSuffix(suffix)` specifica un suffisso unificato; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` e `setBinSuffix` sovrascrivono separatamente i rispettivi tipi di risorsa.
- `setEmit(emit)` personalizza la scrittura delle risorse. `emit(buf, kind, ext, hash)` riceve il contenuto della risorsa, il codice del tipo, il suffisso e l'hash del contenuto, e restituisce la chiave della risorsa. Se omesso, le risorse vengono scritte nella directory dedicata; in modalità `s3` viene inoltre chiamata `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` imposta il numero di scritture concorrenti per le risorse.

### Anteprima e callback

- `setPreview(enable)` avvia un servizio di anteprima locale al termine della costruzione.
- `setHost(host)` e `setPort(port)` specificano l'indirizzo e la porta di ascolto per l'anteprima; se omessi, utilizzano `preview.host` e `preview.port` presenti nella configurazione.
- `setTranslate(translate)` registra una funzione di traduzione. Se la traduzione è abilitata, `translate(conf)` viene chiamata prima della costruzione.
- `setPublish(publish)` registra una funzione di pubblicazione dei componenti. In modalità `page` viene chiamata `publish(conf, cacheDir, version)`.

## Risultati della costruzione

`await job.build()` restituisce un riepilogo della costruzione corrente:

- `mode`: modalità di costruzione corrente.
- `out_dir` e `cdn_out_dir`: percorsi assoluti della directory radice del sito e della directory delle risorse statiche.
- `comp_li`: elenco dei nomi dei componenti inclusi nella costruzione.
- `lang_li`: elenco delle lingue costruite.
- `route_li`: elenco dei percorsi di output delle pagine, senza il prefisso linguistico.
- `lang_hash_li`: elenco degli hash delle risorse `[i18n_hash, data_hash]` per ciascuna lingua.
- `pfx_li`: prefissi per le quattro categorie di risorse `[asset, data, i18n, font]`.
- `font_math_key`: indirizzo del font matematico utilizzato per le pagine con formule; stringa vuota se non sono presenti formule.
- `emit_cnt` e `dedup_cnt`: numero di risorse scritte e di risorse uniche dopo la deduplicazione.
- `page_count`: numero di pagine canoniche, escluse le copie linguistiche e le pagine di reindirizzamento.
- `any_math`: indica se sono presenti pagine che richiedono il caricamento di un font matematico.
- `favicon_generated`: indica se l'icona del sito è stata rigenerata in questa costruzione.
- Se l'anteprima è abilitata, restituisce inoltre `url` e `server`; utilizza `server.stop()` per arrestare il servizio.

## Configurazione del sito

La configurazione predefinita proviene da `site/site.nt`. Campi di base:

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` è l'indirizzo radice del sito; `name` e `author` sono utilizzati per le metainformazioni delle pagine.
- `from`, `out`, `ui_dir` ed `ext` forniscono valori predefiniti per la costruzione, sovrascrivibili tramite i metodi del task.
- `pug`, `view`, `i18n`, `entry`, `history` e `public` indicano posizioni relative alla directory del sito o alla radice del progetto.
- `doc_comp` specifica i componenti utilizzati per i documenti Markdown; il default è `Code`, `H1`, `Md`, `O`.
- `css` è un elenco di fogli di stile globali, ignorato in modalità `app`.
- `math.font` è il foglio di stile dei caratteri caricato dalle pagine con formule; `md` controlla i collegamenti ai documenti, l'indice, l'indirizzo di base per le immagini e il comportamento in nuova finestra dei link esterni.
- `favicon` controlla il file sorgente dell'icona del sito, il colore di sfondo, lo spazio bianco, il nome e i colori del tema; la modalità `app` non genera icone.
- `preview.host` e `preview.port` sono i valori predefiniti del servizio di anteprima.
- `not_found.view` specifica la vista della pagina 404; se omesso, viene verificata l'esistenza di `pug/404.pug`.

### Configurazione dei target e pubblicazione

Le sezioni `page`, `app` e `s3` sovrascrivono rispettivamente la configurazione della modalità corrispondente; il modulo JS indicato da `publish` esporta di default l'oggetto `{ page, app, s3 }`, che viene unito alla configurazione del target corrispondente.

- `prefix` imposta il prefisso dell'indirizzo delle risorse statiche; per `page` il valore predefinito è `/a/`, mentre `s3` deve essere impostato su un indirizzo con origine diversa da quella del sito.
- `cdn_out` imposta la directory di output delle risorse statiche, `suffix` imposta il suffisso delle risorse e `ext` imposta l'estensione dei percorsi delle pagine.
- `extensionless` controlla se omettere il suffisso delle risorse.
- `importmap` imposta la mappatura delle dipendenze esterne. Nomi e indirizzi devono terminare entrambi con `/`, oppure nessuno dei due deve terminare con `/`. La modalità `app` deve precomponente tutte le dipendenze e non può mantenere la mappa di importazione.
- `s3.upload` riceve la chiave della risorsa, il contenuto e il tipo MIME per caricare le risorse statiche. Se omesso, viene scritto solo nella directory locale.

### Navigazione e routing

`nav` definisce le voci di navigazione; ogni voce contiene `key`, `href` e l'opzione `match`. `key` corrisponde alla chiave di traduzione, `href` è il percorso di output della pagina di destinazione e `match` serve a determinare se la voce corrente è evidenziata.

`route` definisce l'origine e l'output delle pagine; i campi di ogni voce sono i seguenti:

- `src`: modello del file di origine, supporta `{lang}`, `{name}` e `{path}`. Se omesso, la pagina viene considerata come dotata solo di output.
- `out`: modello del percorso di output, può utilizzare gli stessi segnaposto di `src`.
- `view`: nome della vista di rendering, predefinito `doc`.
- `ignore`: elenco di nomi di file o percorsi relativi da ignorare.
- `rss`: se impostato su `true`, aggiunge l'RSS predefinito; è possibile indicare anche il nome del canale.
- `back`: destinazione di ritorno, contenente `out`, la chiave di traduzione `label` e `mode` (`all` o `mob`).
- `href_base`, `dir_base`, `img_base`: sovrascrivono l'indirizzo di base per i link ai documenti, l'indice e le immagini.
- `ext_blank`: sovrascrive l'impostazione sull'apertura dei link esterni in una nuova finestra.

Le pagine Markdown con `publish: false` nel Frontmatter vengono saltate. Le pagine sono ordinate in modo stabile per percorso di output; per lo stesso output viene mantenuta solo la prima origine corrispondente.

## File pubblici

La directory `public/` nella radice del progetto corrisponde alla radice del sito. In sviluppo i file sono forniti direttamente da Rsbuild; durante la build di `page` e `s3` vengono copiati nella radice del sito. La modalità `app` offline non include questi file.

- L'icona del sito viene letta di default da `site/logo.svg`; è possibile specificare con `favicon.src` un percorso relativo al file di configurazione del sito. In fase di build il file sorgente viene copiato così com'è in `public/favicon.svg` e vengono generati `favicon.ico`, PNG e il manifest dell'applicazione. Il browser legge l'icona della scheda da `/favicon.ico`.
- Il server di sviluppo monitora il file sorgente dell'icona. Dopo il salvataggio l'icona viene rigenerata automaticamente e la pagina viene notificata di ricaricarsi. Se l'SVG non è temporaneamente analizzabile, viene mantenuta la versione precedente dell'icona e l'aggiornamento riprende dopo la correzione.
- Il manifest dell'applicazione fornisce icone trasparenti e icone ritagliabili rispettivamente a 192 e 512 pixel. Le icone ritagliabili e le icone touch di Apple usano `favicon.bg` come colore di sfondo. `favicon.pad` indica lo spazio bianco su un lato di una tela di 64 unità, predefinito 12. Le icone ritagliabili devono avere almeno 14 unità di margine, garantendo che i quattro angoli del motivo quadrato rientrino nell'[area di sicurezza circolare](https://www.w3.org/TR/appmanifest/#icon-masks).
- Versionare il file sorgente dell'icona, la configurazione del sito e i file pubblici mantenuti manualmente. Le icone e il manifest dell'applicazione generati automaticamente in `public/` non devono essere versionati; i nomi dei file sono indicati nel `.gitignore` nella radice del progetto.
- Al primo avvio viene creato il file `robots.txt` mancante; in seguito le modifiche manuali vengono conservate. In caso di cambio di dominio, aggiornare di conseguenza l'indirizzo della sitemap al suo interno.
- I file di verifica del dominio possono essere inseriti in `public/`. La sitemap e l'RSS vengono generati in base al routing e non richiedono manutenzione manuale.

## Esportazioni ausiliarie

Quando si importa per percorso vengono esposte anche le seguenti interfacce ausiliarie di build:

- `confLoad(options)` di `@webc.site/site/conf.js`: i parametri includono `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`; restituisce la configurazione del sito normalizzata.
- `@webc.site/site/dev.js` esporta di default la funzione di avvio del server di sviluppo; i parametri includono `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port`, `host`.
- `routeScan(conf)` di `@webc.site/site/route.js`: restituisce `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` di `@webc.site/site/public.js` copia i file pubblici e costruisce il Service Worker; `faviconWatch(conf, cache_dir, reload)` monitora il file sorgente dell'icona.
- `historyRead(csv_path)` di `@webc.site/site/history.js` legge la cronologia delle pagine; `historySync(csv_path, item_li, cwd, now_iso?)` unisce e scrive la cronologia.
- Lo [strumento da riga di comando](https://www.npmjs.com/package/@webc.site/cli) è già configurato con le callback di traduzione e pubblicazione dei componenti.
