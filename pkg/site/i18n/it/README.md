# Interfaccia per la costruzione del sito

Costruisci documenti Markdown e demo di componenti in un sito statico multilingua o in un'applicazione offline. Il sito online offre pagine prerenderizzate, componenti interattivi caricati on-demand, un indice della documentazione leggibile dai modelli e una sitemap compressa.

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
- `setUiDir(dir)` specifica la directory dei componenti; il valore predefinito è `ui`.
- `setFromLang(lang)` specifica la lingua di origine; se omesso, utilizza `from` o `zh` presenti nella configurazione.
- `setMode(mode)` seleziona `page`, `app` o `s3`; il default è `page`.
- `setOut(dir)` imposta la directory di output root per `page` e `app`. Durante la build la scrittura avviene in una directory temporanea al livello superiore; solo quando pagine, risorse e pacchetti di componenti sono tutti completi viene sostituito `<out>/<mode>`. Le directory di risorse indipendenti vengono commutate insieme; in caso di fallimento si esegue un rollback. La modalità S3 non crea né pulisce la directory di output.
- `setCacheDir(dir)` specifica la directory radice della cache; il default è `.cache/webc-site`.
- `setImportmap(enable = true)` controlla l'utilizzo della mappatura di importazione presente nella configurazione; il default è abilitata.
- `setExtensionless(enable)` controlla l'omissione dei suffissi delle risorse statiche; se omesso, utilizza il valore della configurazione. Per `s3` è omesso per default.
- `setTran(enable)` controlla se richiamare il callback di traduzione prima della build. La modalità S3 salta la traduzione per impostazione predefinita; le altre modalità leggono `tran` dalla configurazione.
- `setWriteHistory(enable = true)` controlla se scrivere la cronologia delle pagine. La modalità S3 legge sempre la cronologia in sola lettura.

### Risorse statiche

- `setCdnOut(dir)` imposta la directory di output delle risorse per la build locale.
- `setCdnPrefix(prefix)` imposta il prefisso per gli indirizzi delle risorse, aggiungendo una barra finale se necessario.
- `setSuffix(suffix)` specifica un suffisso unificato; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` e `setBinSuffix` sovrascrivono separatamente i rispettivi tipi di risorsa.
- `setEmit(emit)` personalizza la scrittura delle risorse statiche. Il callback riceve `(buf, kind, ext, hash)` e restituisce la chiave della risorsa. Le chiavi Markdown devono conservare il suffisso `.md`.
- `setS3Hooks(false)` fa sì che il publisher esterno prenda in carico i due gruppi di oggetti, saltando i callback di pubblicazione nella configurazione.
- `setConcurrency(n = 16)` limita il livello di concorrenza dei callback di scrittura delle risorse personalizzate. Le scritture integrate in memoria e su disco vengono eseguite direttamente.

### Anteprima e callback

- `setPreview(enable)` avvia un servizio di anteprima locale al termine della costruzione.
- `setHost(host)` e `setPort(port)` specificano l'indirizzo e la porta di ascolto per l'anteprima; se omessi, utilizzano `preview.host` e `preview.port` presenti nella configurazione.
- `setTranslate(translate)` registra una funzione di traduzione. Se la traduzione è abilitata, `translate(conf)` viene chiamata prima della costruzione.
- `setPublish(publish)` registra la funzione di pubblicazione dei componenti. Viene chiamata solo quando `page` ha abilitato la vista componenti e sono presenti componenti ufficiali: `publish(conf, comp_li, version, dict_map)`. Scrivere nella `conf.out_dir` di questa task. `dict_map` fornisce i dizionari risolti per directory dei componenti.

## Pubblicazione esterna

Importa `release` da `@webc.site/site`. Usa `const [url, compile] = release(cwd)` per leggere l'indirizzo del sito; dopo aver abbinato il dominio delle risorse, chiama `await compile(cdn_prefix, progress)`. Il parametro facoltativo `progress` riceve il nome della fase e la quantità.

I due passaggi condividono la stessa lettura di `site.nt`. Il builder restituisce `[assets, pages, lang_li]`; è la parte chiamante a occuparsi dell'upload, saltando il callback di pubblicazione del sito.

## Risultati della costruzione

Routing, demo e dizionari condividono lo stesso ambito di pubblicazione. Il sito di presentazione scansiona i componenti ufficiali e l'entry point del sito; il sito di business raccoglie i componenti solo seguendo i riferimenti del sito. I riferimenti diretti o indiretti a bozze producono un errore che riporta la catena di dipendenze. Il rendering server-side e la distribuzione dei componenti riutilizzano lo stesso set di dizionari. La build di produzione fornisce direttamente al packer il codice sorgente dell'entry point e legge script e stili dal grafo di dipendenze dell'entry point. Solo il dev server e `webc gen` scrivono in `site/.gen`.

`page` e `s3` condividono il flusso di generazione di icone, file statici e script dei thread di servizio. I file statici vengono verificati insieme agli stili nella configurazione; i symlink che puntano a risorse in bozza interrompono la build. La build su disco copia direttamente i file statici ordinari, e le icone generate vengono scritte solo nella directory di output. Il pacchetto di componenti di `page` consuma direttamente la lista di download e i file in memoria. I siti di business ordinari non generano directory di componenti né entry point per le demo. `app` serializza i dati delle pagine per lingua e, al termine del packing, scrive i dati come parametri nello script offline, evitando che il packer analizzi i dati di tutte le pagine del sito.

`await job.build()` restituisce un riepilogo della costruzione corrente:

- `mode`: modalità di costruzione corrente.
- `page` e `app` restituiscono `out_dir` e `cdn_out_dir`.
- La modalità S3 restituisce `s3: [assets, pages]`. I due array corrispondono rispettivamente al dominio risorse indipendente e al sito principale e vengono salvati in base alla chiave dell'oggetto come `[Buffer, tipo MIME, checksum completo?]`. Lo scrittore di risorse integrato fornisce il checksum completo per il riutilizzo da parte del publisher; per le pagine e i risultati di scrittura personalizzati, il checksum viene calcolato dal publisher. La chiave della home page è `index.html`; le chiavi delle home page per lingua e dei documenti hanno la forma `zh`, `zh/doc/dev`, con tipo `text/html; charset=utf-8`.
- `comp_li`: elenco dei nomi dei componenti inclusi nella costruzione.
- `lang_li`: Elenco delle lingue di questo sito, ordinato secondo la sequenza del menu delle lingue.
- `route_li`: elenco dei percorsi di output delle pagine, senza il prefisso linguistico.
- `lang_hash_li`: elenco degli hash delle risorse `[i18n_hash, data_hash]` per ciascuna lingua.
- `cdn_prefix` è il prefisso dell'URL delle risorse condiviso tra script, dati, dizionari e font.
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

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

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
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` è l'indirizzo radice del sito; `name` e `author` sono utilizzati per le metainformazioni delle pagine.
- `from` specifica la lingua di origine. Il costruttore rileva le pagine nella directory corrispondente a tale lingua, legge lo stato di pubblicazione e registra l'ora di modifica del testo originale.
- `lang.default` specifica la lingua utilizzata quando il visitatore non ha una lingua corrispondente; il valore predefinito è `en` e deve essere presente nell'elenco delle lingue del sito. Quando si accede a una pagina senza prefisso di lingua, si confronta prima con la preferenza salvata, poi con la lingua del browser e infine si ricorre a `lang.default`.
- `lang.order` specifica le lingue da posizionare in cima seguendo l'ordine dell'elenco. Nell'esempio precedente, inglese e cinese semplificato vengono messi in alto; la stessa lingua può essere indicata solo una volta e le lingue non abilitate vengono saltate.
- Le restanti lingue seguono la sequenza integrata, mentre le lingue personalizzate vengono collocate in fondo in base al codice. Omettendo `lang.order`, tutte le lingue seguono la sequenza integrata. Il build genera direttamente `LANG_LI` già ordinato; l'ordinamento non modifica `lang.default`.
- `out` specifica la directory radice di output.
- `li` Configura i collegamenti esterni della barra superiore in ordine di scrittura. I nomi delle chiavi iniziano con una lettera minuscola e possono contenere lettere minuscole, numeri, trattini e trattini bassi, corrispondendo ai nomi delle classi delle icone di [LinkMenu](https://webc.site/zh/ui/LinkMenu). Il valore deve essere un indirizzo HTTP o HTTPS completo. Se lasciato vuoto, l'elemento viene nascosto; se è presente un solo elemento, il collegamento si apre direttamente.
- I template, i dizionari, i punti di ingresso e la cronologia si trovano rispettivamente in `pug/`, `i18n/`, `entry/` e `history.csv` all'interno della directory del sito.
- `doc_comp` specifica i componenti utilizzati per i documenti Markdown; il default è `Code`, `H1`, `Md`, `O`.
- `css` è un elenco di fogli di stile globali, ignorato in modalità `app`.
- `math.font` è il foglio di stile dei caratteri caricato dalle pagine con formule; `md` controlla i collegamenti ai documenti, l'indice, l'indirizzo di base per le immagini e il comportamento in nuova finestra dei link esterni.
- `favicon` controlla il file sorgente dell'icona del sito, il colore di sfondo, lo spazio bianco, il nome e i colori del tema; la modalità `app` non genera icone.
- `preview.host` e `preview.port` sono i valori predefiniti del servizio di anteprima.
- Per impostazione predefinita, la pagina 404 viene renderizzata mediante i file integrati `pug/404.pug` e `view/http404.js`. È possibile sovrascriverli con `site/pug/404.pug` o `site/view/http404.js` a livello locale, oppure disattivare la pagina 404 impostando `not_found: false` in `site.nt`.

### Configurazione dei target e pubblicazione

Le sezioni `page`, `app` e `s3` coprono le configurazioni delle rispettive modalità. Il `publish.js` nella directory del sito esporta di default l'oggetto `{ page, app, s3 }`, che viene fuso nella configurazione di destinazione corrispondente.

- `prefix` imposta il prefisso dell'indirizzo delle risorse statiche; per `page` il valore predefinito è `/a/`, mentre `s3` deve essere impostato su un indirizzo con origine diversa da quella del sito.
- `cdn_out` imposta la directory delle risorse locali, utilizzata solo per l'output locale. `suffix` imposta il suffisso delle risorse. Il Markdown conserva sempre `.md`.
- `extensionless` controlla se omettere il suffisso delle risorse.
- `importmap` imposta la mappatura delle dipendenze esterne. Nomi e indirizzi devono terminare entrambi con `/`, oppure nessuno dei due deve terminare con `/`. La modalità `app` deve precomponente tutte le dipendenze e non può mantenere la mappa di importazione.
- In `publish.js` configurare `s3.publish(assets, pages)`. Il builder raccoglie l'elenco completo in memoria e attende il completamento del callback di pubblicazione. Entrambi i gruppi di oggetti usano il percorso come chiave e `[Buffer, tipo MIME]` come valore. In assenza di un callback configurato, viene eseguita solo la build.
- S3 genera e comprime l'HTML per lingua. I link multilingua vengono scritti nella sitemap.
- L'elemento grafico della prima schermata è mantenuto in [wait.svg](../../src/svg/wait.svg). In fase di build viene inlinata un'unica copia dello SVG: `.W:before` e `.W:after` condividono lo stesso URL `data:`, senza necessità di richieste aggiuntive per le immagini. Due anelli ruotano a velocità diverse, conferendo al bordo interno un senso di flusso. Modificare l'elemento grafico altera tutto l'HTML che lo utilizza.
- Il punto di ingresso fisso `/B.js` registra prima le import map, poi carica in parallelo gli stili e gli script dei moduli. Una volta completate tutte le richieste, rimuove la classe `W` da `body`. Se il sistema è impostato per ridurre le animazioni, l'elemento grafico resta fermo; se gli script sono disabilitati, viene visualizzato direttamente il contenuto statico.
- Al momento del rilascio, imposta `Content-Type` in base al tipo di oggetto. Carica prima le risorse basate su hash. Durante la prima integrazione, scrivi prima `B.js`, poi le pagine normali e la home page. Nei rilasci successivi, dopo la home page, passa a `B.js`. Per `/B.js`, imposta `Cache-Control: no-store` e fai in modo che il CDN e i thread di lavoro del servizio saltino la cache.
- `webc site s3 --preview` serve direttamente da memoria pagine e risorse statiche, saltando i callback di pubblicazione. Per tutti gli indirizzi tranne il percorso radice, gli URL con slash finale reindirizzano con 301 alla versione senza slash, preservando i parametri di query.

### Navigazione e routing

Per i reindirizzamenti interni, la barra laterale richiesta viene determinata in base al routing; il contenuto principale e la barra laterale vengono letti in parallelo. Per lo stesso indirizzo, le richieste in corso per la barra laterale e la ricerca vengono condivise e interrotte solo quando l'ultimo componente lettore si è disconnesso. Le applicazioni offline leggono direttamente i dati incorporati.

Sia `nav` che `route` utilizzano il percorso di output `out` come chiave; le voci in `nav` appaiono nella barra superiore nell'ordine in cui sono scritte, e la corrispondenza evidenziata prende il prefisso statico di `out` (ad esempio, `doc/{path}` corrisponde a `doc` e `doc/*`). Le voci `nav` con segnaposto devono specificare esplicitamente `href` (ad esempio `href: doc`).

I campi supportati per ogni voce sono i seguenti:

- `i18n`: utilizzato solo da `nav`, corrisponde alla chiave di traduzione; il valore predefinito è `out`.
- `href`: utilizzato solo da `nav`, indica il percorso di output di destinazione per il link di navigazione; il valore predefinito è `out`.
- `src`: template del file di origine, supporta `{lang}`, `{name}` e `{path}`. Se omesso, viene considerato una pagina virtuale con solo l'output.
- `view`: nome della vista di rendering, predefinito `doc`.
- `ignore`: elenco di nomi di file o percorsi relativi da ignorare.
- `rss`: se impostato su `true`, aggiunge l'RSS predefinito; è possibile indicare anche il nome del canale.
- `back`: destinazione di ritorno, include `out`, la chiave di traduzione `i18n` e `mode` (`all` o `mob`).
- `href_base`, `dir_base`, `img_base`: sovrascrivono l'indirizzo di base per i link ai documenti, l'indice e le immagini.
- `ext_blank`: sovrascrive l'impostazione sull'apertura dei link esterni in una nuova finestra.

Per il routing dei documenti si utilizzano uniformemente `doc/{path}` e `href: doc`:

- `README.md` viene unito al routing della directory (un `README.md` nella root genera l'output `doc`, mentre un `<dir>/README.md` genera `doc/<dir>`).
- Se il sito definisce un routing `doc/*` che include `{lang}`, è obbligatorio dichiarare in `<doc_root>/index.nt` un ordine non vuoto per la barra laterale (sono supportate liste piatte o mappe annidate; nelle voci si può omettere il suffisso `.md`). Se manca o è vuoto, la build viene interrotta.
- Se in `index.nt` si omette `README`, la pagina iniziale dei documenti `doc` rimane comunque fissa in prima posizione; le pagine non elencate vengono aggiunte in coda in ordine alfabetico per percorso.
- Se un `name.md` in una sottodirectory, dopo aver rimosso il frontmatter, contiene solo un'intestazione di primo livello (`# Titolo`), viene utilizzato come etichetta di gruppo per quella directory senza generare una pagina separata; in assenza di traduzione si ricade sul titolo nella lingua di origine. Un `name.md` con contenuto testuale viene invece trattato come una pagina normale.

Le pagine vengono ordinate stabilmente in base al percorso di output; per lo stesso output viene conservato solo il primo elemento di origine corrispondente.

- Al momento della pubblicazione, `publish: false` nell'intestazione del sorgente esclude le corrispondenti route, componenti, dizionari e indici multilingua. Se un componente pubblico o la sua demo fa riferimento, direttamente o indirettamente, a una bozza, la build elenca la catena di dipendenze e si arresta.
- Se le traduzioni di una pagina già pubblicata sono assenti, vuote o contrassegnate come bozza, la build aggrega gli errori e conserva la directory di pubblicazione originale. Anche l'assenza di parole nel dizionario blocca la pubblicazione.
- Modalità di sviluppo (`webc dev`): le pagine e i componenti contrassegnati con `publish: false` vengono comunque visualizzati con descrizione, corpo e demo, con l'etichetta «Non pubblicato» su card e titolo, ma non vengono inclusi in `llms.txt`, `sitemap.xml` e RSS. Le traduzioni mancanti non impediscono la visualizzazione delle lingue esistenti; l'accesso a percorsi di lingua non tradotti per documenti o blog restituisce 404.

## Indice multilingua

In `site.nt`, impostare `url` con l'indirizzo completo del sito ufficiale, ad esempio `https://webc.site`. `page` e `s3` pubblicano entrambi l'indice delle lingue e la mappa del sito nel sito principale. Il server di sviluppo utilizza i percorsi di `page`. L'applicazione offline produce solo `index.html` e `app.js`.

- `/llms.txt` elenca i punti di ingresso dell'indice per lingua, con la lingua di accesso predefinita in prima posizione.
- `/zh/llms.txt` elenca titoli, introduzioni e indirizzi Markdown, raggruppati per documenti, blog e componenti. Per le altre lingue, `zh` viene sostituito con il relativo codice linguistico.
- `/sitemap.xml` è l'indice generale da inviare ai motori di ricerca. Per ogni lingua si parte da file come `/zh/sitemap.xml.gz`; quando si superano i 50 000 URL o i 50 MiB dopo la decompressione, vengono generati frammenti aggiuntivi come `sitemap-2.xml.gz`. Durante la distribuzione, i file gzip vengono forniti così come sono, per evitare una nuova compressione.
- Ogni voce del sito mappa contiene esclusivamente l'URL canonico della pagina web, elenca le traduzioni disponibili e riporta l'attributo `x-default` che punta a `lang.default`. Se il testo originale ha una cronologia di modifiche, il campo `lastmod` viene compilato. Poiché le traduzioni non dispongono di un record di modifica autonomo, il campo viene omesso.

### Corpo del Markdown

Solo le pagine con file sorgente esportano il corpo. La build rimuove i metadati dell'intestazione; i file del repository e le immagini riutilizzano l'indirizzo di base di `md`.

- `page` fornisce direttamente file come `/zh/index.md`, `/zh/doc/dev.md`, ecc. I corpi possono essere interconnessi tramite questi percorsi.
- La modalità S3 colloca il contenuto nella collezione di risorse, con chiave `<hash>.md` e tipo `text/markdown; charset=utf-8`. Il builder determina prima l'indirizzo del contenuto, poi genera le pagine e l'indice che fanno riferimento a tale indirizzo.
- In modalità `s3`, i collegamenti incrociati tra documenti nel corpo puntano alla pagina web nella lingua corrispondente, evitando che i nomi file di due documenti dipendano reciprocamente. La pagina web fornisce l'indirizzo Markdown della versione corrente.

Il task di caricamento dei moduli è condiviso tra la schermata iniziale e le navigazioni successive, in base al numero della vista. Al cambio di articolo si riusa il codice della vista già caricato; contenuto della pagina e stato di montaggio restano gestiti dalla pagina corrente. Dopo un errore di caricamento, la successiva navigazione richiederà nuovamente il modulo.

Le pagine web puntano all'indice linguistico tramite `rel="describedby"` e al corpo del testo tramite `rel="alternate" type="text/markdown"`. Quando si cambia pagina o lingua, l'indirizzo canonico, i collegamenti reciproci tra lingue, il riassunto per la condivisione e i dati strutturati vengono aggiornati in modo sincrono. La pagina 404 è contrassegnata come `noindex`.

Per il formato, fare riferimento alla [proposta llms.txt](https://llmstxt.org/), al [protocollo delle sitemap](https://www.sitemaps.org/protocol.html) e alle [linee guida di Google per le pagine web multilingua](https://developers.google.com/search/docs/specialty/international/localized-versions).

## File pubblici

La directory `public/` nella radice del progetto corrisponde al percorso radice del sito. In sviluppo i file sono forniti da Rsbuild; `page` li copia nella directory di output, mentre la modalità S3 li carica nel set di oggetti del sito principale. Le applicazioni offline non includono questi file.

- L'icona del sito viene letta da `logo.svg` nella directory del sito. La build locale copia il file sorgente come `public/favicon.svg`. La modalità S3 genera in memoria un oggetto omonimo. Entrambe le modalità generano `favicon.ico`, PNG e il manifest dell'applicazione. Il browser legge l'icona della scheda da `/favicon.ico`.
- Durante la scansione del routing, il server di sviluppo legge solo il testo sorgente; le traduzioni nella lingua corrispondente vengono lette solo all'accesso a una pagina, a una directory o a un indice. Sia le traduzioni che i risultati delle traduzioni mancanti vengono cacheati fino alla scansione successiva. Prima della pubblicazione, le traduzioni di tutte le pagine vengono comunque verificate.
- Il server di sviluppo raggruppa i salvataggi effettuati in breve tempo nelle directory del sito, dei componenti e delle estensioni in una singola scansione. La scansione viene eseguita in sequenza e, in caso di successo, viene commutata la rotta. In caso di errore di configurazione, la pagina esistente viene mantenuta; dopo la correzione, è sufficiente salvare di nuovo per riprovare.
- Il server di sviluppo monitora il file sorgente dell'icona. Dopo il salvataggio l'icona viene rigenerata automaticamente e la pagina viene notificata di ricaricarsi. Se l'SVG non è temporaneamente analizzabile, viene mantenuta la versione precedente dell'icona e l'aggiornamento riprende dopo la correzione.
- Il manifest dell'applicazione fornisce icone trasparenti e icone ritagliabili rispettivamente a 192 e 512 pixel. Le icone ritagliabili e le icone touch di Apple usano `favicon.bg` come colore di sfondo. `favicon.pad` indica lo spazio bianco su un lato di una tela di 64 unità, predefinito 12. Le icone ritagliabili devono avere almeno 14 unità di margine, garantendo che i quattro angoli del motivo quadrato rientrino nell'[area di sicurezza circolare](https://www.w3.org/TR/appmanifest/#icon-masks).
- Versionare il file sorgente dell'icona, la configurazione del sito e i file pubblici mantenuti manualmente. Le icone e il manifest dell'applicazione generati automaticamente in `public/` non devono essere versionati; i nomi dei file sono indicati nel `.gitignore` nella radice del progetto.
- Al primo avvio viene creato il file `robots.txt` mancante; in seguito le modifiche manuali vengono conservate. In caso di cambio di dominio, aggiornare di conseguenza l'indirizzo della sitemap al suo interno.
- I file di verifica del dominio possono essere inseriti in `public/`. La sitemap e l'RSS vengono generati in base al routing e non richiedono manutenzione manuale.

## Esportazioni ausiliarie

Quando si importa per percorso vengono esposte anche le seguenti interfacce ausiliarie di build:

- `confLoad(options)` in `@webc.site/site/conf.js`: i parametri includono `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`; restituisce la configurazione del sito normalizzata.
- `@webc.site/site/dev.js` esporta per default la funzione di avvio del server di sviluppo, i cui parametri includono `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port`, `host`.
- In `@webc.site/site/route.js`, la funzione `routeScan(conf)` restituisce `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Per le pagine con file sorgente, il contenuto principale viene letto tramite `page.source.text(lang)`. I punti in cui in precedenza veniva chiamato `text.get(lang)` devono ora chiamare questa funzione; per verificare la presenza di una traduzione, il confronto va effettuato con `undefined`.
- Lo [strumento da riga di comando](https://www.npmjs.com/package/@webc.site/cli) è già configurato con le callback di traduzione e pubblicazione dei componenti.
