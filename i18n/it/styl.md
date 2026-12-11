# Linee guida per lo stile e la progettazione senza interruzioni

Basarsi sui token di design [Lg](../../ui/Lg/), sulla tela senza interruzioni [Bg](../../ui/Bg/) e sul sistema di pulsanti [Btn](../../ui/Btn/), mantenendo uno stile semplice e riutilizzabile, senza riscrivere manualmente gradienti e dimensioni.

## 1. Riutilizzare i componenti di stile di base e i token di variabili

- Per i parametri di colore, gradiente e layout riutilizzati in più punti, dare priorità alle variabili principali definite in modo conciso in `:root` tramite `Lg` (con valori predefiniti di fallback per garantire l'anteprima indipendente di un singolo componente); i valori visivi locali usati da un solo componente vanno scritti direttamente nel file `_.styl` del componente:
  - Gerarchia dei colori: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Enfasi e feedback: `var(--c-main, #0071e3)`、`var(--c-ok, #0a7c50)`、`var(--c-err, #dc2626)`
  - Superfici e intestazioni: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Ritmo del layout: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Lo stile dei pulsanti deve essere unificato tramite `import '../Btn/_.js'` in JS e riutilizzando i nomi delle classi; è vietato sovrascrivere le dimensioni e lo sfondo dei pulsanti nei componenti applicativi o in `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: pulsanti standard, primari e di allerta
  - `.BtnC`: pulsanti a comparsa circolari di `44x44px` (condivisi da `Back`, `I18nBtn` e `SearchBtn`)
  - `.BtnIco`: pulsanti con icona inline di `32x32px` (con `flex-shrink: 0` automatico per evitare compressione e interruzioni di riga)
- Per lo sfondo di debug delle pagine o dei singoli componenti, utilizzare in modo unificato la tela fluida e soffusa tramite `import '../Bg/_.js'` in JS, senza copiare e incollare sfondi a gradiente.

## 2. Scopo e prevenzione dei conflitti tra nomi di classe

- Tutti gli stili devono essere scritti all'interno della classe radice del componente stesso (ad esempio `.Card`, `.Tab`, `.Box`).
- Le classi degli elementi interni a un componente non devono assolutamente avere lo stesso nome delle classi radice di altri componenti, per evitare interferenze stilistiche durante il montaggio combinato:
  - Il contenitore del contenuto del popup `Box` utilizza `.BoxCard`, per non sovrapporsi a `.Card` del componente `Card`
  - La barra delle schede `Tab` utilizza `.TabNav`, per non sovrapporsi a `.Nav` del componente `Nav` (evitando di ereditare `pointer-events: none`)
  - Le voci di esempio di `Scroll` utilizzano `.Item`, per non sovrapporsi a `.Card`
- È vietato utilizzare `@import` tra componenti in `_.styl` o `demo/_.styl`; gli stili dipendenti devono essere importati automaticamente tramite `import '../Other/_.js'` in JS.

## 3. Dettagli del design vetro liquido senza interruzioni

- Eliminare la nidificazione di grandi riquadri bianchi: il contenuto deve essere disposto direttamente sulla tela fluida `Bg`, evitando pannelli spessi con sfondo bianco e barre superiori bianche a tutta larghezza.
- Per i menu a discesa, utilizzare il layer in vetro smerigliato personalizzato `.SelMenu` di [Select](../../ui/Select/), evitando di far apparire il menu nativo del browser `<select>` con cornice scura che comprometterebbe l'estetica.
- Dettagli per dispositivi mobili e allineamento:
  - Nel popup di ricerca, il contenitore dell'elenco `.CardLi` e il campo di input superiore `.SearchHead` devono mantenere un allineamento perfetto dei bordi laterali
  - Nel popup di ricerca per dispositivi mobili, l'allineamento deve essere superiore per evitare la tastiera virtuale; la dimensione del carattere del campo di input non deve essere inferiore a `16px` per prevenire l'ingrandimento automatico su iOS
  - Le griglie a schermo stretto devono ridursi automaticamente a una singola colonna, garantendo che `scrollWidth <= innerWidth` della pagina

## 4. Requisiti di scrittura per Stylus, caratteri e risorse

- È vietato impostare `font-family` nei file `.styl` dei componenti generici e di `demo/`; il carattere online variabile per l'intero sito viene iniettato in modo unificato tramite il campo `css:` di [site.nt](../../site/site.nt) (caricando di default i caratteri sans-serif `t` e monospaziato `c` del pacchetto `18s`). [Bg](../../ui/Bg/) imposta in modo unificato, tramite `@layer base`, il carattere globale, l'ereditarietà del carattere per i controlli di modulo e la classe utilitaria monospaziata `.Mono` (per la visualizzazione o l'inserimento di testo monospaziato, aggiungere uniformemente la classe `Mono` o utilizzare `<code>`/`<pre>`).
- Scrivere proprietà CSS standard, senza inserire manualmente prefissi `-webkit-`; le dimensioni in pixel devono preferibilmente essere valori interi `px`.
- Stylus deve utilizzare solo indentazione di base e variabili; sono vietate funzioni personalizzate o mixin complessi.
- Le icone dei componenti vanno collocate in `ui/<Comp>/svg/` e richiamate in `_.styl` tramite il percorso relativo `./svg/xxx.svg`; `webc dl` e `webc pub` le scansioneranno automaticamente, le inlineizzeranno o le estrarranno eliminando le duplicazioni.
