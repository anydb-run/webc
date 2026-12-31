# Linee guida per lo stile e la progettazione senza interruzioni

Basarsi sui token di design [Lg](../../../ui/Lg/), sulla tela senza interruzioni [Bg](../../../ui/Bg/) e sul sistema di pulsanti [Btn](../../../ui/Btn/), mantenendo uno stile semplice e riutilizzabile, senza riscrivere manualmente gradienti e dimensioni.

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
- Per i menu a discesa, utilizzare il layer in vetro smerigliato personalizzato `.SelMenu` di [Select](../../../ui/Select/), evitando di far apparire il menu nativo del browser `<select>` con cornice scura che comprometterebbe l'estetica.
- Dettagli per dispositivi mobili e allineamento:
  - Nel popup di ricerca, il contenitore dell'elenco `.CardLi` e il campo di input superiore `.SearchHead` devono mantenere un allineamento perfetto dei bordi laterali
  - Nel popup di ricerca per dispositivi mobili, l'allineamento deve essere superiore per evitare la tastiera virtuale; la dimensione del carattere del campo di input non deve essere inferiore a `16px` per prevenire l'ingrandimento automatico su iOS
  - Le griglie a schermo stretto devono ridursi automaticamente a una singola colonna, garantendo che `scrollWidth <= innerWidth` della pagina

## 4. Requisiti di scrittura per Stylus, caratteri e risorse

- È vietato impostare `font-family` nei file `.styl` dei componenti generici e di `demo/`; il carattere online variabile per l'intero sito viene iniettato in modo unificato tramite il campo `css:` di [site.nt](../../../site/site.nt) (caricando di default i caratteri sans-serif `t` e monospaziato `c` del pacchetto `18s`). [Bg](../../../ui/Bg/) imposta in modo unificato, tramite `@layer base`, il carattere globale, l'ereditarietà del carattere per i controlli di modulo e la classe utilitaria monospaziata `.Mono` (per la visualizzazione o l'inserimento di testo monospaziato, aggiungere uniformemente la classe `Mono` o utilizzare `<code>`/`<pre>`).
- Scrivere proprietà CSS standard senza aggiungere manualmente il prefisso `-webkit-`; per le unità di lunghezza nei stili usare sempre `px` (vietati `rem`, `em`, `pt`, `cm` e altre unità, con esclusione delle percentuali `%` e dei vincoli viewport `dvh`/`vw`); le dimensioni in pixel andrebbero rese intere per quanto possibile; `bun i` installa automaticamente gli hook git `pre-commit`, che alla verifica dei commit controllano i file `.styl`/`.css` modificati e segnalano le unità non consentite.
- Stylus deve utilizzare solo indentazione di base e variabili; sono vietate funzioni personalizzate o mixin complessi.
- Le icone generiche di freccia a V, spunta e cerchio di cancellazione sono fornite da `Lg`, rispettivamente tramite `var(--ico-chevron)`, `var(--ico-check)` e `var(--ico-clear)`. Regolare direzione, dimensione e colore tramite CSS. La freccia punta di default verso destra; i pulsanti di retro e avanti devono adattarsi al layout da destra a sinistra.
- Le icone statiche si collocano in `ui/<Comp>/svg/`, quelle dedicate alle demo in `demo/svg/`. I file vengono referenziati dagli stili tramite `url('./svg/name.svg')`; le icone a colori usano `background-image`, quelle che seguono il colore del testo usano `mask-image` e `background-color currentColor`. JS interviene solo cambiando classi o parametri geometrici dinamici.

## 5. Compressione e distribuzione SVG

- In questo repository, `bun i` installa automaticamente gli hook `pre-commit`. Al commit, SVGO comprime solo gli SVG in staging, preservando gli ID degli elementi e i percorsi indipendenti. Se lo stesso file ha modifiche non stanziate, l'hook aggiorna solo l'area di staging. SVGO non viene eseguito durante sviluppo, build o runtime del browser.
- Referenziare i file SVG direttamente, senza codificare a mano in Base64 né aggiungere escape. I tool di build convertono i grafici in Data URL testuali inline, applicando escape ai caratteri come `#` nei colori e `%` nelle dimensioni, preservando `#id` dopo il nome del file.
- `webc dl` conserva i file SVG e i percorsi relativi. `webc pub` incorpora nei stili del componente i grafici usati esclusivamente da un singolo componente. Quando più componenti riferiscono allo stesso grafico, viene generato un file condiviso `svg/<hash>.js`, importato dai componenti interessati.
- I siti online incorporano inline di default gli SVG fino a 4 KiB; i grafici più grandi vengono emessi separatamente. I grafici inline ripetuti sono riusati tramite variabili CSS. Le app offline impacchettano i grafici in `app.js`.
