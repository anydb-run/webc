# WebC · Framework di componenti web

Sistema minimalista di componenti web funzionali senza framework e toolchain per siti statici multilingua.

Ogni modulo è custodito in una directory indipendente che contiene codice sorgente, stili, voci multilingua e ingresso di anteprima; può essere costruito in un artefatto ESM nativo con zero dipendenze npm, modificabile tramite download diretto o importabile tramite URL online.

Il compilatore utilizza [Yuku](https://www.npmjs.com/package/yuku) per identificare e riscrivere le chiamate `$i18n`. In fase di sviluppo, i termini vengono recuperati tramite il nome della chiave; in fase di rilascio, tramite l'indice. Al cambio di lingua, il testo dell'interfaccia viene aggiornato in loco.

## Avvio rapido

Installare lo strumento da riga di comando globale (richiede la preinstallazione di [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Inizializzazione del sito, creazione di componenti, anteprima locale, importazione on-demand di componenti pubblici e build del sito statico:

```sh
# Inizializza un nuovo sito nella directory dello spazio di lavoro (clona/aggiorna in parallelo webc e skill e crea automaticamente i symlink)
webc init my-site

# Crea lo scaffold di un nuovo componente
webc new Alert

# Avvia il sito dimostrativo o l'anteprima di un singolo componente (accesso via http://127.0.0.1:3000)
webc dev
webc dev Copy

# Scarica i componenti pubblici e le loro dipendenze in ext/webc (senza modificare package.json)
webc add Copy Toast

# Build in due fasi dei pacchetti componenti indipendenti (dist/dl per il download del sorgente, dist/pub per l'import online e il pacchetto npm)
webc dl
webc pub

# Compila e visualizza in anteprima il sito statico
webc site --preview
```

È inoltre possibile importare direttamente gli artefatti della seconda fase di build nel browser o nel codice frontend (i componenti puramente di stile vengono importati solo per gli effetti collaterali):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Durante lo sviluppo nel repository sorgente WebC:

```sh
bun i
bun dev
bun test
```

## Navigazione della documentazione

Avvio rapido:

- [Creare e sviluppare il sito](./start/init.md): installazione degli strumenti, inizializzazione del sito, responsabilità delle directory e comandi di sviluppo locale
- [Configurazione del sito e organizzazione della documentazione](./start/site.md): routing di `site.nt`, gruppi di `index.nt` e `name.md` e sovrascrittura dei template
- [Riutilizzo dei componenti e gestione dei link simbolici](./start/add.md): riutilizzo di componenti pubblici e dipendenze transitive tramite link simbolici con `webc add`

Sviluppo di componenti:

- [Flusso di sviluppo dei componenti](./guide/dev.md): architettura di riutilizzo a quattro livelli, creazione con scaffolding, scrittura della logica e procedura di accettazione
- [Stili e specifica del design seamless](./guide/styl.md): sistema di base `Lg`/`Bg`/`Btn`, prevenzione dei conflitti di nome classe e specifica del vetro liquido
- [Guida alla stesura e al debug delle dimostrazioni](./guide/demo.md): anteprima senza backend, multilinguismo on-demand, hot reload e checklist di accettazione nel browser
- [Multilinguismo in fase di compilazione e specifica della documentazione](./guide/i18n.md): formato delle voci, macro `$i18n`, aggiornamento delle origini dati dinamiche e traduzione automatica con `webc tran`
- [Pagina dei componenti](../../ui/): sfogliatura di tutti i moduli pubblicati e dimostrazioni interattive in tempo reale

Build e collaborazione:

- [Distribuzione in due fasi e import online dei componenti](./ship/pack.md): `webc dl`, `webc pub`, import via URL online e compilazione indipendente delle voci
- [Build e deploy del sito statico](./ship/deploy.md): tre modalità `page`, `s3`, `app`, generazione dell'indice e gate pre-comm
- [Collaborazione con l'IA e specifica Skill](./ship/skill.md): integrazione automatica di `webc.skill`, elenco delle specifiche e ciclo di collaborazione

## Struttura dei pacchetti e delle directory

- [@webc.site/3d](../../pkg/3d/): compressore di shader WGSL, loader Rspack e strumenti di validazione WebGPU; dettagli in [documentazione strumenti 3D](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): scaffolding, debug, traduzione, distribuzione in due fasi, download di componenti e CLI per la creazione di siti; dettagli in [documentazione CLI](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): compilatore AST per `$i18n`, scanner di dipendenze e validatore di pacchetti lingua `.nt`
- [@webc.site/pugc](../../pkg/pugc/): compilatore di template isomorfo Pug, genera HTML lato server e moduli DOM incrementali lato client
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin [Rsbuild](https://rsbuild.dev/) con validazione Stylus, generatore bootstrap e trasformazione di compilazione `$i18n`
- [@webc.site/site](../../pkg/site/): motore di siti statici e pacchetti multilingua basato su Pug e Markdown; dettagli in [interfaccia di build del sito](../../pkg/site/i18n/zh/README.md)

Responsabilità delle directory:

- `ui/<nome-modulo>/`: tutti i moduli di primo livello, indipendentemente referenziabili e scaricabili, suddivisi in strumenti JS puri (naming in camelCase), stili di base (naming in PascalCase, ingresso a puro effetto collaterale) e componenti interattivi/tipografici/3D (PascalCase, con `demo/` e `i18n/<lingua>/`). Elenco completo in [Pagina dei componenti](../../ui/).
- `site/`: livello di assemblaggio del sito dimostrativo; scheletro e isole interattive dell'intero sito basati su [site.nt](../../site/site.nt) e template Pug.

## Specifica Skill per l'intelligenza artificiale

Il repository condiviso delle specifiche `webc.skill` raccoglie regole ottimizzate per gli agenti di programmazione. L'esecuzione di `webc init my-site` o di `bun i` su un sito a valle (che attiva `webc hook install`) clona o aggiorna in parallelo le directory genitore `../webc` e `../skill` e crea automaticamente link simbolici relativi. Per l'elenco completo delle specifiche e il flusso di collaborazione, consultare [Collaborazione AI e specifiche Skill](./ship/skill.md). Prima di iniziare lo sviluppo, eseguire [`./misc/compList.js`](../../misc/compList.js) nella directory root di WebC per visualizzare i componenti esistenti.

## Test e verifica

Eseguite `bun test` e `bun run check` nella directory radice del repository: la copertura include la riscrittura di `$i18n` in fase di compilazione, l'isolamento dei confini di dipendenza, il runtime dei componenti headless, i parser Markdown/MathML, la build di distribuzione in due fasi e la build del sito statico. Per l'uso della traduzione e del deploy, dettagli in [Multilinguismo in fase di compilazione e specifica della documentazione](./guide/i18n.md), [Build e deploy del sito statico](./ship/deploy.md) e [documentazione CLI](../../pkg/cli/i18n/zh/README.md).
