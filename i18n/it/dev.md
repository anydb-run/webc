# Processo di sviluppo dei componenti

Architettura a quattro livelli per la riutilizzazione dei componenti e ciclo di sviluppo chiuso.

## 1. Stratificazione e riutilizzo del codice comune

- Livello di primitive della piattaforma [pkg/](../../pkg/): contiene le primitive del compilatore, del runtime e gli strumenti di build; non vi si scrivono temi visivi né logiche di business
- Livello degli strumenti in puro JS (`ui/<name>/`, in camelCase, ad esempio [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): contiene comportamenti in puro JS e logiche utility riutilizzabili tra componenti; non include file `_.styl` né directory `demo/`, può essere utilizzato come modulo di primo livello con `webc add` o tramite importazione singola da CDN. Nel sito di esempio viene classificato in base alla funzione sotto «Script puri» o «Richieste e routing»
- Livello dei componenti di stile di base (classe `style`, denominazione in PascalCase): ad esempio [Lg](../../ui/Lg/) (token di design e materiale vetroso), [Bg](../../ui/Bg/) (sfondo tela senza cuciture), [Btn](../../ui/Btn/) (sistema unificato di pulsanti), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` non ha alcuna esportazione JS, si limita a importare per effetti collaterali il proprio `_.styl` e i componenti di stile di base
- Strato di componenti interattivi e di contenuto (classe `ui`, con naming in PascalCase): riutilizza i componenti di stile di base e i moduli utility in puro JS; esporta un'interfaccia di montaggio basata su funzioni pure e restituisce un handle di smontaggio o un insieme di controlli (in caso di tupla con più handle, `unmount` va posizionato per ultimo; per 4 o più elementi, restituisce un oggetto nominato)
- Strato di assemblaggio del sito di dimostrazione [site/](../../site/): conserva la configurazione della pagina [site.nt](../../site/site.nt), lo scheletro Pug e gli script di ingresso; tutte le interazioni generiche, le primitive e la tipografia vengono spostate in `ui/` o `pkg/`
- Layout condiviso per le demo [ui/_demo/](../../ui/_demo/): le directory con prefisso `_` contengono funzioni per generare dati di esempio e stili di layout comuni riutilizzabili nelle `demo/` dei componenti (ad esempio `.DemoRow`, `.DemoCol`, `.DemoMsg`); durante la compilazione e la distribuzione, tali directory con prefisso underscore vengono automaticamente ignorate

## 2. Scaffold e pianificazione della directory

- Prima di creare un nuovo componente, consultare i componenti già presenti in [ui/](../../ui/) e l'[indice dei componenti](./README.md#componenti-integrati); le capacità di base riutilizzabili vanno prioritariamente riutilizzate o estese.
- Innanzitutto, registra il nome nel [Gruppo di componenti](../../site/compGroup.js). Nella directory radice del repository, esegui `bun new motionCurve` per creare un componente script puro in small camelCase. Lo scaffolding genera solo `_.js` e `i18n/zh/README.md`. Sostituisci la funzione di esempio, quindi verifica separatamente l'importazione indipendente e il chiamante effettivo. Per riferimento, consulta [ease](../../ui/ease/) e [textSegment](../../ui/textSegment/).
- I componenti con stili e demo utilizzano il naming in Upper CamelCase; esegui il comando seguente per generare la directory completa.

```sh
bun new Alert
```

- Convenzioni sulla struttura delle directory:
  - `ui/<Comp>/_.js`: punto di ingresso principale del componente
  - `ui/<Comp>/_.styl`: stili del componente
  - `ui/<Comp>/demo/`: punto di ingresso indipendente per l'anteprima e voci di dimostrazione in `demo/i18n/zh/_.nt` (`dl`/`pub` e `add` le ignorano automaticamente)
  - `ui/<Comp>/i18n/zh/_.nt`: voci in cinese del componente (contenere solo il testo effettivamente utilizzato dal componente stesso)
  - `ui/<Comp>/i18n/zh/README.md`: documentazione in cinese del componente
  - `ui/<Comp>/svg/`: icone SVG di uso interno del componente (creare solo se necessario)

## 3. Scrittura della logica del componente (`ui/<Comp>/_.js`)

- Prima dello sviluppo, leggere le [linee guida per il codice JS](../../skill/js.md) (funzioni pure senza `class`, funzioni freccia, unione delle dichiarazioni `const`, variabili di elenco che terminano con `_li`, commenti in inglese).
- Nodi, query e pulizia: le primitive vengono importate in modo unificato da [dom](../../ui/dom/) (`../dom/_.js`):
  - Contenitori e tag: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operazioni e query: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Eventi e smontaggio: `$on`, `$esc`, `$root`, `$un` (aggrega più funzioni di smontaggio e garantisce una pulizia idempotente), `$unPush` (raccoglie solo handle facoltativi di smontaggio di tipo funzione)
- È vietato chiamare direttamente `document.createElement`; per la pulizia o la sostituzione dei nodi figli di un elenco dinamico, utilizzare `$rm` o `$clear` senza fare affidamento su `.textContent = ''`, per garantire un comportamento coerente tra browser e ambienti di test headless.
- I componenti non possono inviare direttamente richieste di business. Le interfacce obbligatorie vengono passate per posizione a `init(load, submit)`; i callback della stessa funzionalità opzionale vengono passati per posizione in un'unica chiamata a `setXxx(a, b, c)`, con registrazione e disregistrazione a livello di gruppo. Le demo forniscono dati locali; i siti di produzione iniettano autonomamente i callback delle richieste. Per un esempio completo, vedere [Guida allo sviluppo dei componenti](../../skill/webc.md).
- I componenti che accettano elenchi o tag esterni devono supportare un caricatore `(lang) => ...` o fornire gestori di aggiornamento in loco come `init(title, item_li)`. Lo stato indipendente viene aggiornato tramite `setActive`, in modo da garantire che il cambio di lingua avvenga senza ricaricamento, mantenendo lo stato delle interazioni utente (per i dettagli, consultare le [Specifiche per la localizzazione e la documentazione](./i18n.md)).
- Le dipendenze tra componenti vanno importate direttamente tramite percorsi relativi (ad esempio `import '../Btn/_.js'` o `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) e `webc add` risolveranno automaticamente le dipendenze transitive.

## 4. Scrittura degli stili e delle icone (`ui/<Comp>/_.styl`)

- Seguire le [linee guida su stili e design senza interruzioni](./styl.md), riutilizzando prioritariamente i token variabili di `Lg` e i nomi di classe di `Btn`/`Badge`; è vietato l'`@import` tra componenti diversi.

## 5. Scrittura delle dimostrazioni indipendenti e della documentazione

- Per le convenzioni sulle dimostrazioni, consultare la [guida alla dimostrazione e al debug](./demo.md); per quelle su voci e README, consultare le [linee guida su multilingua e documentazione](./i18n.md).

## 6. Test e approvazione visiva

1. Nel file [ui.component.test.js](../../test/ui.component.test.js) integrare i test unitari dei nuovi componenti; in caso di aggiunta o rimozione nella directory `ui/` o di modifiche alle dipendenze tra componenti, aggiornare di conseguenza [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) e [cli.test.js](../../test/cli.test.js).
2. Esegui `bun test` per verificare il comportamento dei componenti, la build in due fasi (`dl` -> `pub`), l'installazione delle dipendenze con `add` e la build del sito di showcase.
3. Esegui `bun dev <Comp>` e `bun dev`, apri `http://127.0.0.1:3000` nel browser e controlla la visualizzazione desktop (`1280x800`) e mobile (`390x844`).

## 7. Revisione e traduzione multilingue

- Verifica il codice duplicato e i conflitti di nomi di classe confrontando con le [norme di codifica JS](../../skill/js.md) e le [linee guida di stile e design seamless](./styl.md).
- Dopo aver confermato che la documentazione e le voci in cinese sono definitive, esegui `bun run tran` per generare sincronamente le versioni nelle altre lingue.
