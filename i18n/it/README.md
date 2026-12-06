# webc

Sistema di componenti funzionali senza framework e catena di strumenti di build che copre Web e Lynx.

Ogni componente è custodito in una directory indipendente con codice sorgente, stili, voci multilingua e punto di accesso anteprima; la fase di build supporta l'output di artefatti ESM nativi con zero dipendenze npm, scaricabili e modificabili direttamente o importabili tramite URL online.

Basato su [oxc-parser](https://www.npmjs.com/package/oxc-parser), in fase di compilazione riscrive le chiamate `$i18n` in accesso al pacchetto di localizzazione per indice posizionale, aggiornando il testo dell'interfaccia in loco al cambio lingua senza ricaricare la pagina.

In fase di sviluppo le voci vengono caricate on demand per componente con supporto all'hot update; i pacchetti di rilascio indipendenti caricano la lingua corrispondente on demand per componente; la build dell'intero sito unisce per lingua in file con hash di contenuto, con upload facoltativo su object storage o scrittura in una directory locale.

## Guida di sviluppo

- [Flusso di sviluppo dei componenti](./dev.md): architettura di riutilizzo a quattro livelli, creazione con scaffolding, stesura della logica e processo di accettazione
- [Norme di stile e progettazione senza cuciture](./styl.md): sistema base `Lg`/`Bg`/`Btn`, prevenzione dei conflitti di nomi classe e norma del vetro liquido
- [Guida alla stesura e al debug delle demo](./demo.md): anteprima senza backend, hot update e checklist di accettazione nel browser
- [Norme multilingua e documentazione a livello di compilazione](./i18n.md): formato delle voci, macro `$i18n`, aggiornamento reattivo delle sorgenti dati dinamiche e traduzione
- [Guida al debug cross-platform Lynx](./lynx.md): mapping delle primitive dual-platform, elaborazione automatica di compatibilità CSS, hot reload SSE e anteprima su desktop/dispositivo reale

## Installazione

Installare globalmente lo strumento da riga di comando (è necessario installare prima [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Durante lo sviluppo in questo repository, dopo aver installato le dipendenze è possibile eseguire in rapida tramite script:

```sh
bun i
bun dev
bun test
```

## Utilizzo

Creare un componente, avviare l'anteprima del sito showcase, build in due fasi del pacchetto di componenti indipendente e scaricarlo nel progetto di destinazione:

```sh
# Creare lo scaffold di un nuovo componente
webc new Alert

# Avvia l'anteprima del sito di presentazione di tutti i componenti (accessibile dal browser a http://127.0.0.1:3000)
webc dev

# Avvia il debug isolato di un singolo componente (accessibile dal browser a http://127.0.0.1:3000)
webc dev Copy

# Avvia il flusso di build e debug in tempo reale per Web + Lynx
webc dev Copy --lynx

# Avvia simultaneamente la finestra desktop Lynxtron e attiva l'hot reload
webc dev Copy --desktop

# Compila e anteprima localmente il sito di presentazione statico indipendente
webc site --preview

# Prima fase: build di componenti scaricabili, leggibili e con zero dipendenze npm in dist/dl
webc dl

# Seconda fase: da dist/dl build di un pacchetto a doppio livello con import via URL online e pubblicazione npm in dist/pub
webc pub

# Scaricare i componenti e le relative dipendenze da CDN o directory locale con zero npm in src/ui (senza modificare package.json)
webc add Copy Toast -o src/ui

# Build delle risorse di produzione dell'intero sito e dei pacchetti di localizzazione con hash di contenuto
webc build --target all
```

È possibile importare direttamente i prodotti della seconda fase tramite URL online nel browser o nel codice frontend:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Anteprima e debug Lynx

Dopo l'esecuzione di `webc dev <nome_componente> --lynx`, il terminale avvia contemporaneamente il servizio di sviluppo Web e il servizio bundle Lynx:

- `http://127.0.0.1:3000` è la pagina di anteprima Web del componente, apribile direttamente nel browser per confrontare stili e interazioni.
- `http://127.0.0.1:3001/main.lynx.bundle` è l'artefatto binario dedicato al motore di rendering nativo Lynx; un browser standard ne scaricherà direttamente il file: è necessario che venga caricato e antepprimato dal container Lynx:
  - Lynxtron desktop (supporta il canale SSE `/_webc_reload` per l'aggiornamento automatico; l'entry point dell'host si trova in [main.js](../../desktop/lynxtron/main.js)):
    - Al primo utilizzo, installare le dipendenze dell'host desktop: `cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - Successivamente eseguire direttamente `webc dev Copy --desktop` (o nella repository eseguire `bun dev Copy --desktop`) per aprire automaticamente la finestra desktop
    - Se il servizio `--lynx` è già in esecuzione, è possibile avviare manualmente e connettersi: `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - Lynx Explorer su smartphone o emulatore: aprire l'indirizzo di rete locale `http://<IP_rete_locale>:3001/main.lynx.bundle` stampato insieme dal terminale (il dispositivo reale non può utilizzare `127.0.0.1`), oppure generare un codice QR dell'indirizzo di rete locale per la preview via scan.
- Quando si compila per il target `lynx`, la toolchain carica dinamicamente gli adapter in base al target, espande automaticamente il nome abbreviato `inset` in posizionamento a quattro lati ed elimina gli attributi `-webkit-*` non supportati da Lynx, gli attributi di progressivo enhancement Web e i selettori `:focus-within` / `::-webkit-*`, garantendo un pacchetto zero-avvisi; dettagli in [Guida al debug cross-platform Lynx](./lynx.md).

## Struttura dei pacchetti

- [@webc.site/cli](../../pkg/cli/): strumento a riga di comando, integra scaffolding, debug, traduzione, build in due fasi, download zero npm e processo di packaging del sito completo
- [@webc.site/compile](../../pkg/compile/): compilatore AST di `$i18n`, scanner delle dipendenze importate e validatore di compilazione dei pacchetti linguistici `.nt`
- [@webc.site/i18n](../../pkg/i18n/): gestione dello stato multilingua, bus globale interistanza, broadcast inter-scheda e caricatore runtime dual-platform
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin [Rsbuild](https://rsbuild.dev/) che unifica le configurazioni di build per Web e [Lynx](https://lynxjs.org/), caricamento dinamico di adapter per target, processore di compatibilità CSS per Lynx e middleware del sito di presentazione
- [@webc.site/web](../../pkg/web/): primitive di nodo browser basate su `classList`, `<button>` nativo, `AbortController` e listener passivi, clipboard e barra di scorrimento virtuale
- [@webc.site/lynx](../../pkg/lynx/): primitive di nodo allineate dual-platform basate su Lynx Element PAPI (incluso il mapping delle classi di stato dual-platform) e bridge a doppio thread principale/background

## Directory dei componenti

- `ui/<nome_modulo>/`: tutti i moduli di primo livello, referenziabili e scaricabili in modo indipendente, sono disposti in piano in [ui/](../../ui/):
  - Strumenti JS puri (naming camelCase, ad esempio [key](../../ui/key/), [outTap](../../ui/outTap/), [route](../../ui/route/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [store](../../ui/store/)): contengono solo `_.js` e `i18n/<lingua>/README.md`, senza `_.styl` e `demo/`; il metodo di installazione e la documentazione sono visibili direttamente nel sito di presentazione
  - Stili di base (`Lg`, `Bg`, `Btn`): `_.js` importa solo il proprio `_.styl` e gli stili di base di cui dipende, senza dipendere da `@webc.site/web`
  - Componenti interattivi e tipografici (naming PascalCase): includono `_.js`, `_.styl`, `i18n/<lingua>/README.md` e `demo/`, ed esportano un'interfaccia di montaggio pura `(dom, ...args) => unmount`
  - `i18n/<lingua>/_.nt`: voci chiave-valore piatte a singolo livello, con supporto all'interpolazione di template [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: punto di ingresso indipendente per l'anteprima, ignorato automaticamente nella compilazione dei pacchetti di download indipendenti; i moduli JS puri non offrono demo
- `site/`: layer di composizione del sito di presentazione dei componenti, cfr. [site/](../../site/), conserva solo il routing, il fetch dei dati `/ls` e `/doc` e lo scheletro delle pagine; interazioni e stato generici sono tutti riutilizzati da `ui/`

## Componenti integrati

### Stili di base

- [Bg](../../ui/Bg/): sfondo di tela in seta senza cuciture con luce diffusa
- [Btn](../../ui/Btn/): sistema di pulsanti unificato in vetro liquido
- [Lg](../../ui/Lg/): materiale base in vetro liquido e design token

### Componenti interattivi

- [Back](../../ui/Back/): pulsante di ritorno circolare in vetro satinato
- [Box](../../ui/Box/): finestra modale (supporta overlay, pulsante di chiusura e chiusura con Esc)
- [Card](../../ui/Card/): card e liste in vetro satinato senza cuciture
- [Copy](../../ui/Copy/): componente a pulsante icona per copia in un clic (con tooltip a bolla e reset automatico)
- [I18n](../../ui/I18n/): pulsante di cambio lingua e popup di selezione con scroll virtuale
- [Nav](../../ui/Nav/): barra di navigazione trasparente, flottante e sticky
- [Pop](../../ui/Pop/): componente leggero di tooltip a bolla fluttuante in stile vetro
- [Scroll](../../ui/Scroll/): container leggero di scrollbar virtuale sovrapposta dual-platform
- [Search](../../ui/Search/): componente di ricerca del pannello comandi globale (supporta aggiornamento senza refresh al cambio lingua)
- [Select](../../ui/Select/): selettore a discesa in vetro liquido (supporta aggiornamento dinamico delle opzioni)
- [Tab](../../ui/Tab/): componente di switching delle schede (supporta angoli concavi senza cuciture e persistenza)
- [Toast](../../ui/Toast/): barra di notifica a messaggio leggero impilabile (supporta stato normale e di errore)

### Formattazione dei contenuti

- [Code](../../ui/Code/): container di visualizzazione codice in tema chiaro con copia in un clic
- [H1](../../ui/H1/): intestazione H1 centrata con gradiente metallico
- [Md](../../ui/Md/): componente di rendering Markdown leggero e sicuro
- [O](../../ui/O/): sottotitolo di sezione con anello blu circolare

### Strumenti JS puri

- [key](../../ui/key/): rilevamento dello stato di input da tastiera e trigger di accessibilità
- [outTap](../../ui/outTap/): ascolto dei clic fuori dall'elemento
- [route](../../ui/route/): routing single-page leggero basato su History API
- [rx](../../ui/rx/): container reattivo minimale dei valori e sottoscrizioni derivate
- [scrollHide](../../ui/scrollHide/): nascondi allo scroll verso il basso, mostra verso l'alto
- [store](../../ui/store/): lettura/scrittura persistente locale di coppie chiave-valore

## Test e verifica

Esecuzione di `bun test` nella root della repository avvia l'intera suite di test, che copre:

- Riscrittura a livello di compilazione di `$i18n`, scansione delle dipendenze e validazione di `.nt`
- Runtime headless dei componenti duali Web e Lynx (incluso il cambio lingua interthread e la persistenza delle classi di stato)
- Gate di packaging zero-avvisi del `main.lynx.bundle` Lynx per tutti i componenti `ui/`
- Build distributiva in due fasi (`dl` -> `pub` -> `add`), flusso CLI e build del sito di presentazione statico indipendente

## Configurazione della traduzione

Al lancio di `webc tran` o al passaggio di `--tran` nel comando di build, le voci `.nt` e la documentazione vengono tradotte tramite [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Esempio di [i18n.nt](../../i18n.nt) nella root della repository:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: jolly per le directory da scansionare e tradurre
- `from`: codice della lingua sorgente
- `to`: elenco dei codici lingua di destinazione; se omesso, la traduzione avviene verso tutte le lingue di destinazione integrate nello strumento

Per le descrizioni delle interfacce di ciascun sottopacchetto e l'elenco completo dei parametri della riga di comando, cfr. [Documentazione CLI](../../pkg/cli/i18n/zh/README.md).
