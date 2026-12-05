# webc

Sistema di componenti funzionali senza framework e catena di strumenti di build che copre Web e Lynx.

Ogni componente è custodito in una directory indipendente con codice sorgente, stili, voci multilingua e punto di accesso anteprima; la fase di build supporta l'output di artefatti ESM nativi con zero dipendenze npm, scaricabili e modificabili direttamente o importabili tramite URL online.

Basato su [oxc-parser](https://www.npmjs.com/package/oxc-parser), in fase di compilazione riscrive le chiamate `$i18n` in accesso al pacchetto di localizzazione per indice posizionale, aggiornando il testo dell'interfaccia in loco al cambio lingua senza ricaricare la pagina.

In fase di sviluppo le voci vengono caricate on demand per componente con supporto all'hot update; i pacchetti di rilascio indipendenti caricano la lingua corrispondente on demand per componente; la build dell'intero sito unisce per lingua in file con hash di contenuto, con upload facoltativo su object storage o scrittura in una directory locale.

## Installazione

Installare globalmente lo strumento da riga di comando (è necessario installare prima [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Utilizzo

Creare un componente, avviare l'anteprima del sito showcase, build in due fasi del pacchetto di componenti indipendente e scaricarlo nel progetto di destinazione:

```sh
# Creare lo scaffold di un nuovo componente
webc new Alert

# Avviare l'anteprima del sito showcase con tutti i componenti
webc dev

# Avviare il debug isolato di un singolo componente (facoltativamente abilitare il flusso di debug Lynx)
webc dev Copy --lynx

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

## Struttura dei pacchetti

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): strumento da riga di comando, integra scaffolding, debug, traduzione, build in due fasi, download con zero npm e flusso di packaging dell'intero sito
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): compilatore AST per `$i18n`, scanner delle dipendenze di importazione e validatore di compilazione dei pacchetti `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): gestione dello stato multilingua, bus globale inter-istanza, broadcasting inter-scheda e loader di runtime per entrambe le estremità
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): plugin di [Rsbuild](https://rsbuild.dev/) e middleware del sito showcase per configurazioni di build unificate tra Web e [Lynx](https://lynxjs.org/)
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): primitive per manipolazione nativa dei nodi nel browser, iniezione di stili, binding degli eventi, clipboard e scrollbar virtuali
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): primitive di nodi allineate su entrambe le estremità basate su Lynx Element PAPI e bridge dual-thread tra main e background
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): contenitore reattivo di valori basato su funzioni pure minimale e primitive di derivazione e sottoscrizione

## Directory dei componenti

Ogni componente si trova in `ui/<nome-componente>/` ed è autosufficiente con tutte le risorse di runtime e documentazione:

- `_.js`: punto di ingresso principale del componente, esporta la funzione di mount `(dom, ...args) => unmount`
- `_.styl`: stili [Stylus](https://stylus-lang.com/), scritti nell'ambito della classe radice del componente, senza `@import` tra componenti
- `i18n/<lingua>/_.nt`: voci chiave-valore piatte a singolo livello, con supporto all'interpolazione di template [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<lingua>/README.md`: documentazione del componente, il titolo della prima riga viene usato per il riassunto dell'indice del sito showcase
- `demo/`: punto di ingresso anteprima indipendente, ignorato automaticamente durante la build del pacchetto di download standalone

## Componenti integrati

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): card di contenitore con etichetta e descrizione su più righe
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): pulsante di copia con un clic, con indicatore di stato e reset automatico
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): selettore lingua a tendina
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): contenitore con barra di scorrimento fluttuante personalizzata su piattaforme multiple
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): pannello a schede con cambio di stato
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): notifica leggera in cima, con chiusura automatica, sostituzione in coda ed uscita tramite tasto Esc

## Configurazione della traduzione

Al lancio di `webc tran` o al passaggio di `--tran` nel comando di build, le voci `.nt` e la documentazione vengono tradotte tramite [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Esempio di `i18n.nt` nella directory radice del repository:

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

Per la documentazione delle API di ciascun sotto-pacchetto e l'elenco completo dei parametri da riga di comando, fare riferimento alla documentazione di [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
