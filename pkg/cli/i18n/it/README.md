# @webc.site/cli

Strumento da riga di comando `webc`, responsabile della generazione di scaffold per componenti, del debug con hot update, della costruzione di componenti Web autonomi in due passaggi, del download e dell'installazione di componenti senza dipendenze npm, della compilazione per traduzioni multilingua e della creazione di siti statici di dimostrazione.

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

Esegui `webc add api` per installare le configurazioni predefinite per le richieste del sito, i codici di verifica e i popup di accesso. Ogni modulo coinvolto nell'inizializzazione conserva il proprio `default.js`; le modifiche locali vengono mantenute al riinstallare. L'uso di `--force` sovrascrive le modifiche locali. Per i dettagli, consulta [Inizializzazione dell'intero sito](https://webc.site/zh/ui/api).

Costruisci in due passaggi un componente autonomo e scaricalo nella directory di destinazione.

```sh
# Prima fase: compilare ui/ in componenti scaricabili con percorsi relativi, leggibili e senza dipendenze npm (dist/dl)
webc dl

# Seconda fase: generare da dist/dl prodotti minificati e importabili via URL online per la pubblicazione su CDN/npm (dist/pub)
webc pub

# Scaricare Copy e i suoi componenti dipendenza dal CDN npm predefinito in src/ui (senza modificare package.json)
webc add Copy

# Scaricare solo le lingue specifiche necessarie e personalizzare origine o directory di output
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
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

Genera lo scaffold per un componente puramente funzionale nella directory del componente specificata, creando inoltre `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` e `demo/i18n/<from>/_.nt`.

- `<name>`: parametro posizionale obbligatorio, nome del componente
- `--ui-dir`: directory radice della libreria di componenti, predefinito `ui`
- `--from`: codice della lingua di origine, predefinito `zh`

### `dev [comp]`

Avvia il debug isolato di un singolo componente o il server di sviluppo del sito di dimostrazione.

- `[comp]`: nome componente facoltativo, se omesso avvia il servizio dimostrativo dell'intero sito
- `--ui-dir`: directory radice della libreria di componenti, predefinito `ui`
- `--site-dir`: directory del codice sorgente del sito dimostrativo, predefinita `site`
- `--conf, -c`: percorso del file di configurazione del sito; di default legge `<site-dir>/site.nt`
- `--from`: codice della lingua di origine, predefinito `zh`
- `--ext`: sovrascrive l'estensione dei percorsi di routing del sito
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

### `add <comp..>`

Scaricare dalla directory di output `dl` della prima fase i componenti zero-npm e le dipendenze trasitive nella directory di destinazione, senza modificare il `package.json` dell'host, mantenendo un `cache.csv` nella directory di output per proteggere i file modificati manualmente (in caso di modifiche locali si salta di default, senza sovrascrivere).

- `<comp..>`: parametro posizionale obbligatorio, supporta nome componente (`Copy`), nome qualificato del pacchetto (`@scope/pkg@ver/Comp`) o URL online
- `--from, --src`: origine del componente; supporta nomi di pacchetti npm, directory locali o indirizzi HTTP remoti; di default `@webc.site/ui`
- `-o, --out`: directory di destinazione per la scrittura, predefinita `src/ui`
- `--lang`: elenco di codici lingua da scaricare (la lingua di origine di fallback è sempre conservata; se omesso, scarica tutte le lingue disponibili)
- `--force`: sovrascrivere in modo forzato in presenza di file modificati localmente, predefinito `false`

I componenti multilingua dipendono da `$i18n/_.js` tramite importazione relativa. `webc dl` compila l'entry point del componente, i moduli JS di supporto referenziati dall'entry point e le macro `$i18n` in `default.js`. `webc add` installa automaticamente il modulo; per l'installazione separata si usa `webc add '$i18n'`, una volta pubblicato su CDN corrisponde a `$i18n.js`.

### `site [mode]`

Seleziona la modalità di build con `webc site app`, `webc site page` o `webc site s3`. In assenza di specifica, viene costruita la modalità `page`. All'interno del repository è possibile usare `bun site` al posto di `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` è adatto alle WebView mobili. L'ingresso usa percorsi in formato `#/zh/doc/dev`. Dati di pagina, demo, voci e dipendenze del codice vengono inclusi in un unico file JS. Gli stili sono incorporati nel pacchetto e si utilizzano i font di sistema. Le interfacce di business restano fornite dall'applicazione.
- `page` distribuisce l'intera directory `page/` nella radice del sito. Per ogni percorso viene generato di default un `index.html` nella rispettiva directory; accedendo a `/zh/doc/dev` si legge il documento pre-renderizzato. Le transizioni interne caricano JSON on-demand. Vengono preservati i file 404, RSS, la sitemap, le icone e il pacchetto di componenti `/c/`.
- `s3` carica prima gli oggetti in `assets/` su un dominio di risorse dedicato, con Content-Type come indicato in `mime.json`, poi pubblica `www/`. Il dominio di risorse deve consentire la lettura cross-origin dal sito principale e l'ambito dei cookie del sito principale deve escludere il dominio di risorse. I file HTML e SEO rimangono sul sito principale.

Scrivi le impostazioni di pubblicazione in `site/site.nt`; per cambiare modalità, trasmetti solo il nome della modalità.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` è la directory di output radice condivisa dalle tre modalità. `ui_dir` specifica la directory della libreria di componenti, `from` indica la lingua sorgente.
- `page.prefix` specifica il percorso delle risorse, predefinito `/a/`. Se modificato in `/static/`, le risorse verranno scritte anche in `page/static/`.
- `s3.prefix` indica il dominio e il percorso delle risorse dedicate. Sostituisci il dominio di esempio prima della pubblicazione. Impostando `s3.extensionless` su `false`, si conservano le estensioni originali dei file.
- Entrambe le modalità web consentono di impostare `ext: .html` per conservare l'estensione delle pagine, oppure `cdn_out` per specificare una directory di output separata per le risorse. La directory di output viene risolta rispetto alla directory di lavoro e viene svuotata durante la build: si consiglia di usare una directory dedicata.
- Impostando `tran: true` a livello superiore, si esegue una traduzione incrementale prima della build; di default è disattivata.

`publish` punta a un file di configurazione JS nella stessa directory di `site.nt`, caricato al momento della build. L'esempio seguente fa includere le dipendenze in Page e fa caricare a S3 una versione specifica di `icode` da jsDelivr. Se anche Page usa la stessa mappatura, aggiungi `page: { importmap }` all'oggetto di esportazione.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Le chiavi di `importmap` possono corrispondere esattamente a un modulo oppure usare un prefisso di pacchetto terminante con `/` per corrispondere a sottopercorsi. Anche i valori delle mappature per prefisso devono terminare con `/`. In assenza di mappatura, le dipendenze locali vengono incluse nel bundle. App include sempre le dipendenze nel bundle.
- Di default i file vengono solo salvati su disco. Per caricarli durante la build, aggiungi alla configurazione JS sotto `s3` il metodo `async upload(key, buf, mime)`. Scrivi `buf` immodificato nell'oggetto corrispondente a `prefix + key` e imposta Content-Type su `mime`. Il builder attende il completamento del caricamento; in caso di errore va lanciata un'eccezione. Il valore restituito non partecipa alla denominazione.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`, per impostazione predefinita `comp` è vuoto, `port` è `3000`, `host` è `127.0.0.1`. Restituisce `{ web, url }`; in modalità sito completo include anche `conf` normalizzato.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, per impostazione predefinita l'output è `dist/dl`, restituisce `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, per impostazione predefinita legge da `dist/dl` e scrive in `dist/pub`, il nome del pacchetto è `@webc.site/ui`, restituisce `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`, per impostazione predefinita l'origine è `@webc.site/ui` e l'output è `src/ui`. `fetchFn` consente di sostituire le richieste di rete, `cdn_li` specifica l'elenco degli host CDN. Restituisce `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, per impostazione predefinita scansiona `['ui']`, modalità `prod`, output `dist/i18n`, restituisce `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Se `clear` è true restituisce `{ cleared }`, altrimenti restituisce i risultati della traduzione dell'SDK. `on_progress(ev)` riceve eventi di avanzamento; i campi dell'evento includono `kind`, `done`, `total`, `hit`, `fail`, `out` e `msg`. Il modulo esporta inoltre `progressRender(plain, out)`, che restituisce la callback per il rendering dell'avanzamento.
- `cmd/site.js`: `site(cwd)` restituisce un task di build del sito con le callback per la traduzione e la pubblicazione dei componenti già configurate; è possibile continuare a impostare opzioni in catena e infine chiamare `build()`.

I valori predefiniti delle opzioni sono concentrati in `@webc.site/cli/const.js`, tra cui `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` e `DEFAULT_RETRY`.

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
