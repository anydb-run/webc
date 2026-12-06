# @webc.site/cli

Tool da riga di comando `webc`, responsabile della generazione dello scaffold dei componenti, del debug con hot-reload, della build in due fasi di componenti Web autonomi, del download e installazione di componenti zero-npm, della compilazione di traduzioni multilingue e del packaging in produzione per Web e Lynx.

Ogni sotto-comando è esportato anche come modulo per percorso, richiamabile in modo programmatico da script Node o Bun.

## Installazione

Installare il tool di riga di comando globale (richiede la preinstallazione di [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Utilizzo

Creare e visualizzare in anteprima un singolo componente o un intero sito dimostrativo:

```sh
# Generare componente, stili, voci e template di anteprima in ui/Alert
webc new Alert

# Avviare il server di sviluppo del sito dimostrativo dell'intero librario
webc dev

# Avviare il server di debug per un singolo componente, con servizio bundle Lynx e container desktop
webc dev Copy --lynx --desktop
```

Costruire in due fasi componenti autonomi senza dipendenze npm e scaricarli nella directory di destinazione:

```sh
# Prima fase: compilare ui/ in componenti scaricabili con percorsi relativi, leggibili e senza dipendenze npm (dist/dl)
webc dl

# Seconda fase: generare da dist/dl prodotti minificati e importabili via URL online per la pubblicazione su CDN/npm (dist/pub)
webc pub

# Scaricare Copy e i suoi componenti dipendenza dal CDN npm predefinito in src/ui (senza modificare package.json)
webc add Copy

# Scaricare solo le lingue specifiche necessarie e personalizzare origine o directory di output
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Tradurre e compilare l'intero sito o un'applicazione dual-target:

```sh
# Validare la sintassi .nt ed eseguire la traduzione incrementale tramite @i18n.site/sdk
webc tran

# Compilare solo i bundle di lingue dual-target in dist/i18n
webc i18n --target all

# Compilare i bundle di lingue e costruire gli artefatti di produzione per Web e Lynx
webc build --target all

# Costruire un sito dimostrativo autonomo (con export sincrono del pacchetto componenti online in /c/), con opzione per avviare un servizio di anteprima locale
webc site --preview
```

## Parametri di riga di comando

### `new <name>`

Generare uno scaffold di componente puramente funzionale nella directory specificata.

- `<name>`: parametro posizionale obbligatorio, nome del componente
- `--ui-dir`: directory radice della libreria di componenti, predefinito `ui`
- `--from`: codice della lingua di origine, predefinito `zh`

### `dev [comp]`

Avviare il server di sviluppo per un singolo componente o per l'intero sito dimostrativo.

- `[comp]`: nome componente facoltativo, se omesso avvia il servizio dimostrativo dell'intero sito
- `--ui-dir`: directory radice della libreria di componenti, predefinito `ui`
- `--from`: codice della lingua di origine, predefinito `zh`
- `--port`: porta di debug Web, predefinita `3000` (il servizio Lynx usa `port + 1`)
- `--host`: indirizzo host di ascolto, predefinito `127.0.0.1`
- `--lynx`: avviare simultaneamente il server di sviluppo compilazione Lynx e il canale di auto-refresh `/_webc_reload`, predefinito `false`
- `--desktop`: abilitare il debug Lynx e avviare l'host di debug desktop `desktop/lynxtron`, predefinito `false`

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
- `--from`: origine dei componenti, supporta nome pacchetto npm, directory locale o indirizzo HTTP remoto, predefinito `@webc.site/ui`
- `-o, --out`: directory di destinazione per la scrittura, predefinita `src/ui`
- `--lang`: elenco di codici lingua da scaricare (la lingua di origine di fallback è sempre conservata; se omesso, scarica tutte le lingue disponibili)
- `--force`: sovrascrivere in modo forzato in presenza di file modificati localmente, predefinito `false`

### `site`

Costruire un sito dimostrativo di componenti statico pubblicabile, con output della lista componenti JSON e della documentazione Markdown per ogni lingua, e montaggio del pacchetto di pubblicazione autonomo in `/c/` (incluso `/c/dl/`).

- `--ui-dir`: directory radice della libreria di componenti, predefinito `ui`
- `--site-dir`: directory del codice sorgente del sito dimostrativo, predefinita `site`
- `--from`: codice della lingua di origine, predefinito `zh`
- `--out`: directory di output, predefinita `dist/site`
- `--suffix`: suffisso del nome file per i bundle di lingue con hash di contenuto, predefinito `.js`
- `--s3`: caricare i bundle di lingue di produzione sull'object storage tramite [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), predefinito `false`
- `--tran`: eseguire la traduzione incrementale `tran` prima della build, predefinito `false`
- `--preview`: avviare un servizio di anteprima HTTP locale (con fallback SPA) dopo la build, predefinito `false`
- `--port`: porta di anteprima locale, predefinita `4173`
- `--host`: indirizzo host per l'anteprima locale, predefinito `127.0.0.1`

### `i18n`

Scandire tutte le voci dei componenti nella directory, compilando e generando bundle di lingue modularizzati per componente in modalità dev o aggregati per hash di contenuto in modalità prod.

- `--dir`: array di directory da scansionare, predefinito `['ui']`
- `--from`: codice della lingua di origine di fallback, predefinito `zh`
- `--target`: target di compilazione, supporta `web`, `lynx` o `all`, predefinito `web`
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
- `--retry`: numero di tentativi di ritraduzione automatica in caso di fallimento di alcuni file, predefinito `1`

### `build`

Eseguire la compilazione dei bundle di lingue di produzione, la sostituzione AST di `$i18n` e la build dual-target con Rsbuild.

- `--entry`: percorso del file di ingresso; se omesso, cerca automaticamente `demo/_.js` o `_.js` nel primo componente
- `--dir`: array di directory per la scansione delle voci, predefinito `['ui']`
- `--from`: codice della lingua di origine, predefinito `zh`
- `--target`: target di build, supporta `web`, `lynx` o `all`, predefinito `web`
- `--suffix`: suffisso dei bundle di lingue di produzione, predefinito `.js`
- `--out`: directory radice di output, predefinita `dist`
- `--s3`: caricare i bundle di lingue sull'object storage e iniettare l'URL online nella configurazione di ingresso, predefinito `false`
- `--tran`: eseguire automaticamente `tran` prima della build, predefinito `false`
- `--desktop`: build sincrono degli artefatti Lynx e copia di `main.lynx.bundle` in `desktop/lynxtron`, predefinito `false`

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

Con `--s3` abilitato, i bundle di lingue vengono caricati sull'object storage per hash di contenuto tramite [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up); `--suffix` determina se scrivere un oggetto con estensione o senza suffisso.
