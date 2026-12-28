# webc

Sistema di componenti Web funzionali, minimali e senza framework, con pipeline di build integrata.

Ogni componente è ospitato in una directory autonoma contenente sorgenti, stili, voci multilingua e punto di ingresso per l'anteprima; in fase di build è possibile generare artefatti ESM nativi con zero dipendenze npm, scaricabili e modificabili direttamente o importabili tramite URL online con `import`.

Basato su [oxc-parser](https://www.npmjs.com/package/oxc-parser), riscrive le chiamate `$i18n` in fase di compilazione: in sviluppo recupera i termini per chiave, in produzione per indice di array, e al cambio di lingua aggiorna in loco il testo dell'interfaccia senza ricaricare la pagina

In fase di sviluppo le voci vengono caricate on-demand per componente con supporto all'hot reload; i pacchetti di pubblicazione autonoma e le demo dei componenti caricano rispettivamente i pacchetti linguistici corrispondenti in modo lazy per componente; il testo principale del sito viene unito per lingua in file con hash del contenuto, con opzione di caricamento su object storage o scrittura in una directory locale.

## Guida di sviluppo

- [Flusso di sviluppo dei componenti](./dev.md): architettura a quattro livelli di riutilizzo, creazione scaffold, scrittura della logica e processo di validazione
- [Stili e specifiche di design seamless](./styl.md): sistema base `Lg`/`Bg`/`Btn`, prevenzione dei conflitti di class name e specifica liquid glass
- [Guida alla scrittura e al debug delle demo](./demo.md): anteprima senza backend, multilingua on-demand, hot reload e check-list di validazione browser
- [Multilingua in fase di compilazione e specifiche documentali](./i18n.md): formato delle voci, macro `$i18n`, aggiornamento reattivo da sorgenti dati dinamiche e traduzione

## Installazione

Installazione globale dell'utility a riga di comando (richiede la preinstallazione di [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Durante lo sviluppo su questo repository, dopo l'installazione delle dipendenze è possibile eseguire rapidamente tramite script:

```sh
bun i
bun dev
bun test
```

## Utilizzo

Creazione di un componente, avvio dell'anteprima del sito di showcase, build in due fasi del pacchetto componente autonomo e download nel progetto consumatore:

```sh
# Crea lo scaffold di un nuovo componente
webc new Alert

# Avvia l'anteprima del sito di showcase completo (accedi via browser a http://127.0.0.1:3000)
webc dev

# Avvia il debug isolato di un singolo componente (accedi via browser a http://127.0.0.1:3000)
webc dev Copy

# Costruisce e anteprima localmente un sito statico autonomo (HTML + Islands + lazy-load dei pacchetti linguistici delle demo)
webc site --preview

# Fase 1: build di componenti scaricabili, leggibili e con zero dipendenze npm in dist/dl
webc dl

# Fase 2: da dist/dl, build del pacchetto a doppio livello (riferimento URL online e pubblicazione npm) in dist/pub
webc pub

# Scarica i componenti e le loro dipendenze da CDN o da directory locale in ext/webc, senza npm (non modifica package.json)
webc add Copy Toast
```

È possibile importare anche direttamente nel browser o nel codice front-end, tramite URL online, i prodotti della seconda fase di build (i componenti di sola stilizzazione vengono importati solo per i loro effetti collaterali):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Struttura dei pacchetti

- [@webc.site/3d](../../pkg/3d/): compressore di shader WGSL, loader Rspack e strumento di validazione e benchmark WebGPU, cfr. [documentazione degli strumenti 3D](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): utility a riga di comando, integra scaffold, debug, traduzione, build in due fasi, download zero npm e packaging del sito statico
- [@webc.site/compile](../../pkg/compile/): compilatore AST per `$i18n`, scanner delle dipendenze importate e validatore di compilazione dei pacchetti linguistici `.nt`
- [@webc.site/pugc](../../pkg/pugc/): compilatore di template Pug, genera funzioni di rendering HTML lato server e moduli DOM incrementali lato browser
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin per [Rsbuild](https://rsbuild.dev/) che integra validazione Stylus, generatore di bootstrap condiviso e trasformazione di compilazione `$i18n`
- [@webc.site/site](../../pkg/site/): motore di pacchetti per siti statici e dimostrazioni basato su Pug e Markdown; per i dettagli consultare [interfaccia di build del sito](../../pkg/site/i18n/zh/README.md)

## Directory dei componenti

- `ui/<nome_modulo>/`: tutti i moduli di primo livello, autonomamente referenziabili e scaricabili, sono disposti in piano in [ui/](../../ui/):
  - Strumenti in JS puro (nominazione camelCase, ad es. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/), ecc.): di default contengono solo `_.js` e `i18n/<lingua>/README.md` (i moduli che richiedono interazione, come `dom`, possono includere anche `demo/`), senza `_.styl`
  - Componenti di base per lo stile (classe `style`, naming in PascalCase): includono solo `_.styl` e un file di ingresso `_.js` senza alcuna esportazione JS (importa i propri stili e i componenti di base dipesi), da richiamare direttamente tramite `import 'https://.../Load.js'`
  - Componenti per interazione e impaginazione (classe `ui`, naming in PascalCase): includono `_.js`, `_.styl`, `i18n/<lingua>/README.md` e `demo/`, ed esportano un'interfaccia di montaggio basata su funzioni pure
  - `i18n/<lingua>/_.nt`: voci chiave-valore in un singolo livello piano, con supporto a interpolazione di template [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: punto di ingresso autonomo per l'anteprima e voci dedicate `demo/i18n/<lingua>/_.nt`; durante la build dei pacchetti `dl`/`pub` e dei pacchetti linguistici del sito principale vengono isolate automaticamente e non incluse nella homepage
- `site/`: livello di assemblaggio del sito di showcase dei componenti, cfr. [site/](../../site/), basato su [site.nt](../../site/site.nt) e template Pug per la struttura del sito e le isole interattive

## Componenti integrati

### Stili di base

- [Badge](../../ui/Badge/): badge in liquid glass
- [Bg](../../ui/Bg/): sfondo di canvas in seta con luce soffusa, senza cuciture
- [Btn](../../ui/Btn/): sistema di bottoni unificato in liquid glass
- [DocGrid](../../ui/DocGrid/): stili di layout a griglia documentale a due e tre colonne
- [Hero](../../ui/Hero/): layout e stili adattivi per la hero section della home page
- [Lg](../../ui/Lg/): materiale base e design token in liquid glass
- [Load](../../ui/Load/): animazione di caricamento ad anello in puro CSS e contenitore segnaposto

### Componenti interattivi

- [Bar](../../ui/Bar/) barra di avanzamento di caricamento in alto, mostrata con ritardo
- [Back](../../ui/Back/): pulsante di ritorno circolare in vetro smerigliato
- [Box](../../ui/Box/): finestra modale (con supporto per overlay, pulsante di chiusura e chiusura con Esc)
- [BoxMd](../../ui/BoxMd/) visualizza documenti Markdown multilingua in una finestra modale
- [Auth](../../ui/Auth/) gestisce sessioni multi-account, con accesso su richiesta via email, telefono, login di terze parti, registrazione e reset della password
- [Captcha](../../ui/Captcha/) Integra il captcha Nebula Flight tramite callback, supportando embed, popup e demo offline
- [Captcha3d](../../ui/Captcha3d/) Disegna la sfera di cristallo e i motivi a particelle all'interno del captcha
- [Card](../../ui/Card/): card e liste in vetro smerigliato senza cuciture
- [CmdTab](../../ui/CmdTab/): contenitore di commutazione tra le schede di riga di comando e sorgente di installazione
- [Copy](../../ui/Copy/): componente di pulsante icona per la copia in un clic (con suggerimento a bolla e ripristino automatico)
- [Http404](../../ui/Http404/) fornisce una pagina 404 interattiva con link di ritorno
- [I18n](../../ui/I18n/): pulsante di commutazione multilingua e finestra modale di selezione con scorrimento virtuale
- [Input](../../ui/Input/): campo di input in vetro liquido con etichetta fluttuante (con supporto RTL e stato di errore)
- [InputCode](../../ui/InputCode/) invia il codice di verifica e gestisce il countdown di reinvio per account
- [InputPassword](../../ui/InputPassword/) campo per la password con commutazione tra visualizzazione e nascondimento
- [Menu](../../ui/Menu/): menu di navigazione a pannello laterale in vetro smerigliato
- [Nav](../../ui/Nav/): barra di navigazione trasparente a fluttuazione fissa in alto
- [NavMenu](../../ui/NavMenu/): barra di navigazione superiore reattiva e menu drawer per dispositivi mobili
- [LinkMenu](../../ui/LinkMenu/) Menu dei link esterni nella barra superiore, supporta icone delle piattaforme e accesso diretto a un singolo link
- [Pop](../../ui/Pop/): componente leggero di suggerimento a bolla fluttuante in stile vetro
- [Scroll](../../ui/Scroll/): contenitore leggero per barre di scorrimento sovrapposte virtuali
- [Search](../../ui/Search/): componente di ricerca del pannello di comando globale (con aggiornamento senza ricaricamento al cambio lingua)
- [DropMenu](../../ui/DropMenu/) espande le operazioni tramite un pulsante triangolare, con supporto per la navigazione da tastiera e i contenitori scorrevoli
- [DropChoice](../../ui/DropChoice/) menu a discesa monoscelta con freccia a sinistra per indicare l'opzione corrente
- [DropGrid](../../ui/DropGrid/) menu di icone con disposizione automatica, espandibile tramite un pulsante triangolare
- [DropBar](../../ui/DropBar/) raccoglie i pulsanti a icone che non rientrano nella larghezza di riga all'interno di un menu
- [Select](../../ui/Select/): selettore a discesa in vetro liquido (con aggiornamento dinamico delle opzioni)
- [Side](../../ui/Side/): pannello drawer in vetro smerigliato scorrevole da sinistra e destra
- [Tab](../../ui/Tab/): componente di commutazione schede (con angoli concavi senza cuciture, aggiornamento etichette e persistenza)
- [TagFilter](../../ui/TagFilter/) filtra le carte della timeline per tag
- [Timeline](../../ui/Timeline/): pannello laterale della timeline del blog raggruppata per anno e drawer per dispositivi mobili
- [Toast](../../ui/Toast/): barra di notifica messaggi sovrapposta leggera (con stato normale e stato di errore)
- [Toc](../../ui/Toc/): pannello fluttuante dell'indice dei contenuti con evidenziazione in seguito allo scorrimento del testo

### Impaginazione dei contenuti

- [Code](../../ui/Code/): contenitore per la visualizzazione del codice in tema chiaro con copia in un clic
- [H1](../../ui/H1/): intestazione del titolo centrata con gradiente metallico
- [Md](../../ui/Md/): componente leggero e sicuro per il rendering di Markdown (con pulsante di copia per i blocchi di codice in idratazione)
- [O](../../ui/O/): sottotitolo di sezione con anello circolare blu

### Asset 3D

- [Logo3d](../../ui/Logo3d/): logo 3D della home page del sito ufficiale, con effetto di ingresso in obliquo, rimbalzo al passaggio del mouse e riproduzione al click
- [Stage3d](../../ui/Stage3d/): contenitore per la commutazione tra canvas 3D e immagine di fallback statica
- [Text3d](../../ui/Text3d/): rendering di testo tridimensionale multilingue
- [TextReveal](../../ui/TextReveal/): animazioni di rivelazione carattere per carattere e parola per parola
- [Word3d](../../ui/Word3d/): logotipo tridimensionale sincronizzato con l'icona

### Utilità JS pure

- [$i18n](../../ui/$i18n/) carica i pacchetti linguistici, cambia lingua e si iscrive alle variazioni dei termini; per i dettagli consultare [runtime multilingua](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) riutilizza nodi, eventi e funzioni di smontaggio
- [ease](../../ui/ease/): progresso dell'animazione, interpolazione e funzioni di easing
- [key](../../ui/key/): rilevamento dello stato di input da tastiera e attivazione per accessibilità
- [lazyMount](../../ui/lazyMount/): montaggio pigro di demo o moduli ad alto costo nell'incrocio di viewport
- [link](../../ui/link/): intercettazione dei link della stessa origine e marcatura `_blank` per i link esterni
- [markdown](../../ui/markdown/): parser Markdown a machine a stati senza espressioni regolari e filtro di sicurezza
- [math](../../ui/math/): compilatore TeX verso MathML senza espressioni regolari, caricato on demand
- [net](../../ui/net/): configura il prefisso dell'API del sito, la funzione di trasferimento e il callback di errore HTTP
- [outTap](../../ui/outTap/): ascolto dei click esterni all'elemento
- [router](../../ui/router/) gestisce il routing client-side, il caricamento delle pagine e la commutazione delle viste
- [rx](../../ui/rx/): contenitore di valori reattivi minimale con sottoscrizioni derivate
- [scrollHide](../../ui/scrollHide/): nascosto allo scorrimento verso il basso, visibile allo scorrimento verso l'alto
- [scrollSpy](../../ui/scrollSpy/): monitoraggio dello scorrimento sulla posizione dei titoli del documento
- [store](../../ui/store/): lettura e scrittura persistente locale di coppie chiave-valore
- [textFit](../../ui/textFit/): misurazione su canvas off-screen e adattamento dinamico della dimensione del carattere
- [textSegment](../../ui/textSegment/): suddivisione del testo per parole e grafemi
- [wgpu](../../ui/wgpu/): primitive runtime WebGPU leggere e frammenti shader condivisi

## Test e verifica

Eseguendo `bun test` nella directory radice del repository si avvia l'intera suite di test, che copre:

- riscrittura in fase di compilazione di `$i18n`, scansione delle dipendenze, isolamento dei confini delle voci in `demo/` e validazione `.nt`
- runtime dei componenti headless, parser Markdown/MathML senza espressioni regolari e commutazione multilingua in tempo reale
- costruzione di distribuzione in due fasi (`dl` -> `pub` -> `add`), flusso CLI e costruzione di un sito dimostrativo statico autonomo

## Configurazione traduzione

Eseguendo `webc tran` o passando `--tran` nel comando di costruzione, le voci `.nt` e i documenti vengono tradotti tramite [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Esempio di [i18n.nt](../../i18n.nt) nella directory radice del repository:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: glob della directory da scansionare e tradurre
- `from`: codice della lingua di origine
- `to`: elenco dei codici delle lingue di destinazione; se omesso, la traduzione viene eseguita verso tutte le lingue di destinazione integrate nell'utility

Per la descrizione delle interfacce dei singoli sottopacchetti e l'elenco completo dei parametri da riga di comando, consultare la [documentazione CLI](../../pkg/cli/i18n/zh/README.md).
