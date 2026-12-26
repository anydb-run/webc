# @webc.site/cli

Strumento a riga di comando `webc`, responsabile della generazione dello scaffolding per i componenti, del debug con hot reload, della build in due fasi di Web component indipendenti, della sincronizzazione dei componenti tramite Git e collegamenti simbolici a percorso relativo, della compilazione delle traduzioni multilingue e della build di siti statici di presentazione.

Ogni sotto-comando è esportato anche come modulo per percorso, richiamabile in modo programmatico da script Node o Bun.

## Installazione

Installare il tool di riga di comando globale (richiede la preinstallazione di [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Utilizzo

Creare e visualizzare in anteprima un singolo componente o un intero sito dimostrativo:

```sh
# Genera scaffold del componente, stili, voci e modello di dimostrazione in ui/Alert
webc new Alert

# Avviare il server di sviluppo del sito dimostrativo dell'intero librario
webc dev

# Avvia il server di debug per un singolo componente
webc dev Copy
```

Build in due fasi di componenti indipendenti, oppure sincronizzazione dei componenti collegati simbolicamente dal repository `webc` nella directory genitore.

```sh
# Prima fase: compilare ui/ in componenti scaricabili con percorsi relativi, leggibili e senza dipendenze npm (dist/dl)
webc dl

# Seconda fase: generare da dist/dl prodotti minificati e importabili via URL online per la pubblicazione su CDN/npm (dist/pub)
webc pub

# Clona o aggiorna ../webc nella directory genitore, esegue la scansione dei riferimenti del progetto e collega simbolicamente i componenti e le relative dipendenze transitive in ext/webc
webc add

# Collega simbolicamente in modo esplicito i componenti specificati, oppure salta git pull per riutilizzare il repository locale
webc add Copy --no-pull
```

Traduci e costruisci il sito di dimostrazione o il pacchetto linguistico:

```sh
# Validare la sintassi .nt ed eseguire la traduzione incrementale tramite @i18n.site/sdk
webc tran

# Compila solo i pacchetti linguistici in dist/i18n
webc i18n

# Costruisci un sito di dimostrazione autonomo (esportando simultaneamente il pacchetto di componenti online in /c/ e i pacchetti linguistici per la dimostrazione con caricamento differito per componente); è possibile avviare l'anteprima locale
webc site --preview
```

## Parametri di riga di comando

### `new <name>`

La prima lettera determina il tipo di scaffold. Le directory esistenti non verranno sovrascritte.

- `webc new motionCurve` utilizza la notazione camelCase, generando l'entry point dello script puro `_.js` e il file `i18n/<from>/README.md` in attesa di pubblicazione.
- `webc new Alert` utilizza la notazione PascalCase, generando l'entry point del componente, gli stili, la documentazione, la voce del glossario del componente e una demo autonoma.

- `<name>`: parametro posizionale obbligatorio, nome del componente
- `--ui-dir`: directory radice della libreria di componenti, predefinito `ui`
- `--from`: codice della lingua di origine, predefinito `zh`
- `--cat`：nome della categoria da scrivere in `site/compGroup.js` (camelCase minuscolo, per impostazione predefinita `cat_js`)

### `check`

Esecuzione unificata del controllo delle unità di stile, del guard delle specifiche statiche del repository, della verifica del collegamento simbolico di `ext/webc` (se presente, verifica in base alla directory padre `../webc/ui`) e di `knip`. In caso di errore, termina con stato non nullo.

### `dev [comp]`

Avvia il debug isolato di un singolo componente o il server di sviluppo del sito di dimostrazione.

- `[comp]`: nome componente facoltativo, se omesso avvia il servizio dimostrativo dell'intero sito
- `--ui-dir`: directory radice della libreria di componenti, predefinito `ui`
- `--site-dir`: directory del codice sorgente del sito dimostrativo, predefinita `site`
- `--conf, -c`: percorso del file di configurazione del sito; di default legge `<site-dir>/site.nt`
- `--from`: codice della lingua di origine, predefinito `zh`
- `--port`: porta di debug Web, di default `3000`
- `--host`: indirizzo host di ascolto, predefinito `127.0.0.1`

### `dl`

Build della prima fase: compilare la directory dei componenti in una directory ESM autonoma, leggibile e senza dipendenze npm (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, runtime condiviso `_/` e `manifest.json`).

- `--ui-dir`: directory radice della libreria di componenti, predefinito `ui`
- `--from`: codice della lingua di origine, predefinito `zh`
- `--out`: directory di output, predefinita `dist/dl`
- `--tran`: eseguire la traduzione incrementale `tran` prima della build, predefinito `false`

### `pub`

Build della seconda fase: leggere solo la directory di output `dl`, generando un pacchetto di pubblicazione a due livelli con la directory radice contenente il file minificato `<Comp>.js` (CSS inline, SVG deduplicati in `svg/<hash>.js`, directory di lingua per singolo componente `i18n/<Comp>/<lang>.js`) e la sottodirectory `dl/`.

- `--dl`: directory dei risultati della build della prima fase, predefinita `dist/dl`
- `--out`: directory di output del pacchetto di pubblicazione, predefinita `dist/pub`
- `--name`: nome del pacchetto generato in `package.json`, predefinito `@webc.site/ui`
- `--ver`: specificare la versione del pacchetto; se omesso, legge il `package.json` della directory di lavoro corrente o usa `0.1.0` come fallback

### `add [comp..]`

Nella directory genitore del progetto host, clona automaticamente o esegue un pull in fast-forward del repository `webc` (valore predefinito `../webc`); dopo aver eseguito la scansione del codice sorgente del progetto e delle viste integrate abilitate in `site.nt`, collega simbolicamente i componenti necessari e le relative dipendenze transitive in `ext/webc` tramite percorsi relativi. Se nel workspace sono presenti modifiche non commit o la connessione è offline, viene mantenuta la copia locale e la sincronizzazione dei collegamenti simbolici prosegue.

- `[comp..]`: argomento posizionale facoltativo; se omesso, viene eseguita automaticamente la scansione dei riferimenti del progetto; se specificato, vengono creati i collegamenti simbolici per i componenti indicati e le relative dipendenze transitive
- `--ext, --out`: directory di destinazione dei componenti esterni, valore predefinito `ext/webc`
- `--from`: specifica direttamente una directory `ui` locale, salta `git clone` e `git pull`
- `--repo`: indirizzo del repository Git utilizzato per la clonazione di `webc`, valore predefinito `https://atomgit.com/anydb/webc.git`
- `--site-dir`: directory di configurazione e ingresso del sito per la scansione delle viste integrate abilitate, valore predefinito `site`
- `--pull` / `--no-pull`: esegue o meno `git pull` quando il repository `webc` è già presente nella directory genitore, valore predefinito `true`
- `--list`: elenca i componenti collegati simbolicamente e il loro stato
- `--check`: verifica la presenza di collegamenti simbolici non risolti, errati o in conflitto; in caso di anomalie esce con stato non nullo
- `--prune`: rimuove i collegamenti simbolici non più riferiti dal codice sorgente del progetto o dalle dipendenze transitive

I componenti a localizzazione multilingue dipendono da `$i18n/_.js` tramite importazione relativa. `webc dl` compila l'entry del componente, i moduli JS ausiliari riferiti dall'entry e la macro `$i18n` in `default.js`. `webc add` collega automaticamente tale modulo e le relative dipendenze transitive; per collegarlo in modo indipendente, usare `webc add '$i18n'`; dopo la pubblicazione sul CDN corrisponde a `$i18n.js`.

### `site [mode]`

Seleziona la modalità di build con `webc site app`, `webc site page` o `webc site s3`. In assenza di specifica, viene costruita la modalità `page`. All'interno del repository è possibile usare `bun site` al posto di `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` è adatto alle WebView mobili. L'ingresso usa percorsi in formato `#/zh/doc/dev`. Dati di pagina, demo, voci e dipendenze del codice vengono inclusi in un unico file JS. Gli stili sono incorporati nel pacchetto e si utilizzano i font di sistema. Le interfacce di business restano fornite dall'applicazione.
- `page` distribuisce l'intera cartella `page/` nella radice del sito. Il server deve mappare `/zh/doc/dev` a `/zh/doc/dev.html`. I collegamenti interni al sito caricano i JSON secondo necessità. Conservare le pagine 404, il feed RSS, la sitemap, le icone e il pacchetto di componenti `/c/`.
- `s3` viene costruito solo in memoria. Il dominio delle risorse fornisce le risorse hash e il contenuto di `<hash>.md`, mentre il sito principale fornisce le pagine web, l'indice e la sitemap. Il dominio delle risorse deve consentire al sito principale di effettuare letture cross-origin. La home page utilizza `index.html`, mentre le altre pagine usano direttamente chiavi di oggetto come `zh`, `zh/doc/dev`. I vecchi collegamenti `/zh/` reindirizzano con 301 a `/zh`, mantenendo i parametri di query.

Entrambe le modalità online pubblicano [llms.txt](https://llmstxt.org/) e `sitemap.xml` nella directory radice del sito. Il modello seleziona la lingua da `/llms.txt`, poi cerca il corrispondente corpo Markdown in `/zh/llms.txt`. I motori di ricerca devono solo inviare `/sitemap.xml`, che elenca i frammenti gzip per ciascuna lingua. L'URL del corpo di `page` ha la forma `/zh/doc/dev.md`, mentre l'URL del corpo di `s3` è composto da `s3.prefix` e dal nome del file. Assicurarsi che il corpo sia accessibile pubblicamente.

Scrivere le impostazioni di pubblicazione in `site/site.nt`, dove `url` viene utilizzato per generare gli indirizzi canonici e i collegamenti assoluti nell'indice.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` specifica la directory radice di output per `page` e `app`. `from` specifica la lingua sorgente utilizzata durante la scansione delle pagine e la traduzione.
- `lang.default` è la lingua utilizzata quando la lingua del visitatore non corrisponde; predefinita `en`, deve essere una lingua supportata dal sito; `lang.order` specifica l'ordine di priorità del menu delle lingue.
- Se le traduzioni di una pagina già pubblicata mancano, sono vuote o contrassegnate come bozza, durante la compilazione viene elencata una sola volta l'intera lista delle voci mancanti, mantenendo la directory di pubblicazione precedente.
- `page.prefix` specifica il percorso delle risorse, predefinito `/a/`. Se modificato in `/static/`, le risorse verranno scritte anche in `page/static/`.
- `s3.prefix` indica il dominio e il percorso delle risorse dedicate. Sostituisci il dominio di esempio prima della pubblicazione. Impostando `s3.extensionless` su `false`, si conservano le estensioni originali dei file.
- `page` può impostare `cdn_out` per specificare una directory di output separata per le risorse. La directory di output viene risolta rispetto alla directory di lavoro e viene cancellata durante la build; si prega di utilizzare una directory dedicata.
- Impostare `tran: true` a livello radice consente di eseguire la traduzione incrementale prima della build locale. La modalità S3 legge solo le traduzioni esistenti.

`publish.js` e `site.nt` si trovano nella stessa directory e vengono caricati durante la build. Nell'esempio seguente, Page impacchetta le dipendenze e S3 carica la versione specificata di `lang` da jsDelivr. Se anche Page utilizza la stessa mappatura, aggiungi `page: { importmap }` all'oggetto esportato.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Le chiavi di `importmap` possono corrispondere esattamente a un modulo oppure usare un prefisso di pacchetto terminante con `/` per corrispondere a sottopercorsi. Anche i valori delle mappature per prefisso devono terminare con `/`. In assenza di mappatura, le dipendenze locali vengono incluse nel bundle. App include sempre le dipendenze nel bundle.
- In `publish.js` configura `s3.publish(assets, pages)`. Il builder raccoglie l'elenco completo in memoria, in attesa del completamento della callback di pubblicazione. Entrambi i gruppi di oggetti usano i percorsi come chiave e `[Buffer, tipo MIME]` come valore. Se non è configurata una callback, viene eseguito solo il build.
- S3 genera e comprime l'HTML per lingua. Le pagine caricano stili, import map e script di business tramite il fisso `/B.js`. I link multilingua vengono scritti nella sitemap.
- Alla pubblicazione, impostare `Content-Type` in base al tipo di oggetto. Caricare prima le risorse con hash. Alla prima integrazione, scrivere prima `B.js`, poi le pagine standard e la homepage. Nelle pubblicazioni successive, sostituire `B.js` dopo la homepage. Impostare `Cache-Control: no-store` per `/B.js` e fare in modo che CDN e service worker ignorino la cache.
- `webc site s3 --preview` fornisce pagine e risorse statiche direttamente dalla memoria, saltando la callback di pubblicazione. Tranne che per il percorso radice, gli indirizzi con barra finale vengono reindirizzati con 301 all'indirizzo senza barra finale, conservando i parametri di query.
- Il nome delle risorse deriva dall'hash del contenuto finale. Il builder elabora prima i file referenziati, poi riscrive i riferimenti e calcola l'hash dei file di livello superiore. Se la suddivisione in chunk genera un ciclo, la build fallisce e viene riportata la catena di riferimenti.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` o `-c` specifica il file di configurazione del sito; di default viene letto `site/site.nt`.
- `--preview` avvia un servizio di anteprima dopo la build; l'indirizzo di ascolto è determinato da `preview.host` e `preview.port`.

### `i18n`

Scandire tutte le voci dei componenti nella directory, compilando e generando bundle di lingue modularizzati per componente in modalità dev o aggregati per hash di contenuto in modalità prod.

- `--dir`: array di directory da scansionare, predefinito `['ui']`
- `--from`: codice della lingua di origine di fallback, predefinito `zh`
- `--mode`: modalità di compilazione, supporta `prod` e `dev`, predefinito `prod`
- `--suffix`: suffisso del nome file per i pacchetti di produzione; se impostato su stringa vuota, output con nome hash nudo, predefinito `.js`
- `--out`: directory di output locale, predefinita `dist/i18n`
- `--s3`: caricare i bundle di lingue di produzione sull'object storage e scrivere il link restituito in `lang_map`, predefinito `false`
- `--tran`: chiamare `tran` per tradurre le voci prima della compilazione, predefinito `false`
- `--include-demo`: includere o meno le voci nella directory `demo`, predefinito `false`

### `tran`

Prima validare la sintassi `.nt` di singolo livello e le variabili di interpolazione con [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), poi chiamare [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) per tradurre voci e documenti.

- `--dir`: array di directory da tradurre; se vuoto e `i18n.nt` esiste, esegue secondo le regole del file di configurazione
- `-c, --conf`: specificare il percorso del file di configurazione del task
- `--from`: codice della lingua di origine, predefinito `zh`
- `-t, --to`: specificare l'array di codici lingua di destinazione, supporta separazione per virgola o ripetizione del parametro
- `--api-conf`: percorso del file di configurazione per l'interfaccia del modello (di default legge `I18N_API_CONF` o la directory di configurazione di sistema `i18n.site/api.nt`)
- `-j, --jobs`: limite globale di concorrenza per la traduzione
- `--theirs`: in presenza di marcatori di conflitto Git, dare priorità al lato merge, predefinito `false`
- `--purge`: cancellare la cache delle traduzioni nella directory di destinazione ed uscire, senza chiamare l'interfaccia di traduzione, predefinito `false`
- `--check`: eseguire la validazione strutturale `.nt` prima della traduzione, saltabile con `--no-check`, predefinito `true`
- `--plain`: output forzato del progresso della traduzione riga per riga; di default la barra di progresso si aggiorna automaticamente nel terminale, predefinito `false`
- `--quiet`: disattivare l'output del progresso di traduzione in tempo reale, predefinito `false`
- `--retry`: Numero di cicli di re-traduzione automatica in caso di fallimento di alcuni file, predefinito `3`

## Interfaccia di programmazione

I moduli dei sottocomandi si trovano in `@webc.site/cli/cmd/`. Le funzioni esportate di default accettano un oggetto di opzioni o parametri in posizione; i nomi dei parametri sono la forma snake case delle corrispondenti opzioni da riga di comando.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` genera la directory del componente e restituisce il relativo percorso assoluto.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`. Per impostazione predefinita, `comp` è vuoto, `port` è `3000` e `host` è `127.0.0.1`. Restituisce `{ web, url }`; la modalità sito intero include anche `conf` normalizzato.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, per impostazione predefinita l'output è `dist/dl`, restituisce `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, per impostazione predefinita legge da `dist/dl` e scrive in `dist/pub`, il nome del pacchetto è `@webc.site/ui`, restituisce `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, clona o esegue il pull del repository `webc` nella directory genitore e collega simbolicamente i componenti e le dipendenze transitive tramite percorsi relativi, restituisce `{ created, skipped, repo, action }`; esporta inoltre `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` e le costanti di stato `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, per impostazione predefinita scansiona `['ui']`, modalità `prod`, output `dist/i18n`, restituisce `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Se `clear` è true restituisce `{ cleared }`, altrimenti restituisce i risultati della traduzione dell'SDK. `on_progress(ev)` riceve eventi di avanzamento; i campi dell'evento includono `kind`, `done`, `total`, `hit`, `fail`, `out` e `msg`. Il modulo esporta inoltre `progressRender(plain, out)`, che restituisce la callback per il rendering dell'avanzamento.
- `cmd/site.js`: `site(cwd)` restituisce un task di build del sito con le callback per la traduzione e la pubblicazione dei componenti già configurate; è possibile continuare a impostare opzioni in catena e infine chiamare `build()`.

I valori predefiniti delle opzioni sono centralizzati in `@webc.site/cli/const.js`, tra cui `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` e `DEFAULT_RETRY`.

## File di configurazione

### Configurazione task di traduzione `i18n.nt`

Esecuzione di `webc tran` senza `--dir` specificato: viene cercato `i18n.nt` nella directory di lavoro:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: percorso o modello wildcard della directory `i18n` da scansionare
- `from`: codice della lingua di origine
- `to`: elenco dei codici lingua di destinazione; se omesso, traduce in tutte le lingue supportate

La configurazione dell'interfaccia del modello `api.nt`, il glossario `i18n.term.nt` e il meccanismo di cache delle traduzioni sono gestiti centralmente da [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Variabili di ambiente per il caricamento su object storage

Quando si esegue `webc i18n --s3`, i pacchetti linguistici vengono caricati in base all'hash del contenuto tramite [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up); l'opzione `--suffix` determina se scrivere oggetti con estensione o senza.
