# Processo di sviluppo dei componenti

Architettura a quattro livelli per il riutilizzo dei componenti e ciclo di sviluppo chiuso.

## 1. Stratificazione e riutilizzo del codice condiviso

- Livello delle primitive della piattaforma [pkg/](../../../pkg/): contiene le primitive del compilatore, del runtime e gli strumenti di build; non vi si scrivono temi visivi né logiche di business
- Livello degli strumenti puramente JS (`ui/<name>/`, con naming in camelCase, ad es. [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): contiene comportamenti e logiche di utilità puramente JS riutilizzabili tra componenti; non include `_.styl` né `demo/`, può essere utilizzato come modulo di primo livello in `webc add` o importato come singolo file via CDN; nel sito di esempio viene categorizzato per funzione in «Script puri», «Richieste e routing» o altre categorie
- Livello dei componenti di stile di base (classe `style`, con naming in PascalCase): ad es. [Lg](../../../ui/Lg/) (token di design e materiali vetrosi), [Bg](../../../ui/Bg/) (sfondo a tela continua), [Btn](../../../ui/Btn/) (sistema unificato di pulsanti), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` non esporta alcuna funzione JS, si limita all'importazione con effetto collaterale del proprio `_.styl` e dei componenti di stile di base
- Livello dei componenti interattivi e di contenuto (classe `ui`, con naming in PascalCase): riutilizza i componenti di stile di base e i moduli di utilità puramente JS, esporta interfacce di montaggio basate su funzioni pure che restituiscono handle di smontaggio o insiemi di controllo (in una tupla con più handle, `unmount` va posizionato per ultimo; per 4 o più elementi si restituisce un oggetto nominato)
- Livello di assemblaggio del sito di esempio [site/](../../../site/): conserva la configurazione delle pagine [site.nt](../../../site/site.nt), lo scheletro Pug e gli script di ingresso; tutte le interazioni generiche, le primitive e la composizione vengono spostate in `ui/` o `pkg/`
- Layout condiviso per le demo [ui/_demo/](../../../ui/_demo/): le directory con prefisso `_` sono utilizzate dai `demo/` dei componenti per condividere funzioni di generazione dei dati di esempio e stili di layout comuni (ad es. `.DemoRow`, `.DemoCol`, `.DemoMsg`); il flusso di compilazione e distribuzione ignora automaticamente le directory con prefisso underscore

## 2. Scaffold e pianificazione della struttura delle directory

- Prima di creare un nuovo componente, consultare i componenti già presenti in [ui/](../../../ui/) e la [Guida rapida ai componenti](../../../skill/ls.md); le funzionalità di base riutilizzabili vanno per priorità riutilizzate o estese.
- Lo scaffold aggiorna automaticamente i [Raggruppamenti dei componenti](../../../site/compGroup.js). Gli strumenti in camelCase vengono inseriti in `cat_js`, i componenti in PascalCase in `cat_ui`; è inoltre possibile specificare un raggruppamento esistente tramite `--cat`. Eseguire `bun new motionCurve` nella root del repository per creare un componente script puro in camelCase. Lo scaffold genera solo `_.js` e `i18n/zh/README.md`. Sostituire le funzioni di esempio e verificare separatamente l'importazione indipendente e l'uso da parte del chiamante effettivo. Si possono prendere come riferimento [ease](../../../ui/ease/) e [textSegment](../../../ui/textSegment/).
- I componenti con stili e demo utilizzano il naming in PascalCase; eseguire il comando seguente per generare la struttura completa delle directory.

```sh
bun new Alert
```

- Convenzioni sulla struttura delle directory:
  - `ui/<Comp>/_.js`: punto di ingresso principale del componente
  - `ui/<Comp>/_.styl`: stili del componente
  - `ui/<Comp>/demo/`: punto di ingresso per l'anteprima indipendente e voci di demo in `demo/i18n/zh/_.nt` (ignorati automaticamente da `dl`/`pub` e `add`)
  - `ui/<Comp>/i18n/zh/_.nt`: voci in cinese del componente (contenere solo il testo effettivamente utilizzato dal componente stesso)
  - `ui/<Comp>/i18n/zh/README.md`: documentazione in cinese del componente
  - `ui/<Comp>/svg/`: icone SVG utilizzate internamente dal componente (da creare solo se necessario)

## 3. Scrittura della logica del componente (`ui/<Comp>/_.js`)

- Prima dello sviluppo, leggere le [Linee guida per il codice JS](../../../skill/js.md) (funzioni pure senza `class`, funzioni freccia, dichiarazioni `const` raggruppate, variabili di lista con suffisso `_li`, commenti in inglese).
- Nodi, query e pulizia: importare le primitive uniformemente da [dom](../../../ui/dom/) (`../dom/_.js`):
  - Contenitori e tag: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operazioni e query: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Eventi e smontaggio: `$on`, `$esc`, `$root`, `$un` (aggrega più funzioni di smontaggio garantendo una pulizia idempotente), `$unPush` (raccoglie solo gli handle di smontaggio opzionali di tipo funzione)
- È vietato chiamare direttamente `document.createElement`; per pulire o sostituire i nodi figli di una lista dinamica, utilizzare `$rm` o `$clear` senza fare affidamento su `.textContent = ''`, al fine di garantire un comportamento coerente sia nel browser che negli ambienti di test headless.
- I componenti non devono effettuare direttamente richieste di business. Le interfacce obbligatorie vanno passate per posizione a `init(load, submit)`; i callback per la stessa funzionalità opzionale vanno passati una sola volta per posizione a `setXxx(a, b, c)`, registrando e disregistrando l'intero gruppo. Le demo forniscono dati locali, mentre i siti reali iniettano autonomamente i callback per le richieste. Per un esempio completo, consultare la [Guida allo sviluppo dei componenti](../../../skill/webc.md).
- I componenti che accettano liste o etichette esterne devono supportare un loader `(lang) => ...` oppure fornire handle di aggiornamento in-place come `init(title, item_li)`; lo stato indipendente viene aggiornato tramite `setActive`, assicurando che il cambio di lingua produca aggiornamenti sincroni senza refresh e preservando lo stato di interazione dell'utente (cfr. [Specifiche di i18n e documentazione](./i18n.md)).
- Le dipendenze tra componenti vengono importate direttamente tramite percorsi relativi (ad es. `import '../Btn/_.js'` o `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../../pkg/cli/src/cmd/dl.js) e `webc add` risolvono automaticamente le dipendenze transitive.

## 4. Scrittura di stili e icone (`ui/<Comp>/_.styl`)

- Seguire le [Specifiche di stili e design senza cuciture](./styl.md), privilegiando il riutilizzo dei token delle variabili `Lg` e dei nomi di classe `Btn`/`Badge`; è vietato l'uso di `@import` tra componenti.

## 5. Scrittura di demo e documentazione indipendenti

- Le specifiche per le demo si trovano in [Guida a demo e debug](./demo.md); quelle per le voci di traduzione e il README sono in [Specifiche di i18n e documentazione](./i18n.md).

## 6. Test e validazione visiva

1. Aggiungere i test unitari per i nuovi componenti in [ui.component.test.js](../../../test/ui.component.test.js); in caso di aggiunta o rimozione nella directory `ui/` o di modifiche alle dipendenze tra componenti, aggiornare contemporaneamente [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) e [cli.test.js](../../../test/cli.test.js).
2. Eseguire `bun test` per verificare il comportamento dei componenti, la build in due fasi (`dl` -> `pub`), l'installazione delle dipendenze tramite `add` e la build del sito di anteprima.
3. Eseguire `bun dev <Comp>` e `bun dev`, aprire `http://127.0.0.1:3000` nel browser e verificare la visualizzazione su desktop (`1280x800`) e mobile (`390x844`).

## 7. Revisione e traduzione multilingue

- Verificare la presenza di codice duplicato e conflitti di nomi di classe confrontando con le [Specifiche del codice JS](../../../skill/js.md) e le [Specifiche di stili e design senza cuciture](./styl.md).
- Dopo aver approvato la versione definitiva della documentazione e delle voci di traduzione in cinese, eseguire `bun run tran` per generare in sincronia le versioni nelle altre lingue.
