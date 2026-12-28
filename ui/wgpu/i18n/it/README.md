# Primitive leggere per runtime WebGPU

Primitivi runtime WebGPU leggeri per asset WebC 3D. Moduli JS puri, senza stili né demo, con importazione diretta per file e tree-shaking. L'albero è suddiviso in tre livelli per responsabilità: runtime core di livello radice, `geo/` geometrie e percorsi, `draft/` disegno, tavolozza e frammenti shader.

## Runtime core (livello radice)

- `_.js`: esporta `mount(host, init)` (gestione adattatore, dispositivo, perdita dispositivo, keep-alive asincrono, safety net `onLeave` e unmount idempotente) e `observe(host, onState)` (osservazione unificata di visibilità viewport, pagina nascosta, zoom e riduzione effetti animati)
- `scope.js`: esporta factory scope risorse LIFO, restituisce `[own, slot, dispose, guard]`, gestione unificata di rollback al fallimento inizializzazione asincrona, sostituzione e rilascio slot risorsa singola mutabile e distruzione immediata nuove risorse dopo unmount
- `loop.js`: esporta ciclo di guida e costanti `READY`, `SKIP`, `STOP`, `NEXT`, gestione unificata di `requestAnimationFrame`, risveglio timer di ibernazione, pausa riduzione effetti animati (disattivabile esplicitamente tramite `pause_reduced`) e commutazione stato di readiness
- `point.js`: esporta `pointHost`, `pointDoc`, `ndcOf` e `pointNdc`, basato su `dom/point.js` riutilizza eventi puntatore globali, ogni frame aggregati in una singola lettura layout con gestione unificata di defocus, leave e reset su variazione viewport
- `gpu.js`: esporta `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (con byte assegna solo, con dati carica anche), `frameMake` (uniform su binding 0 condiviso e singolo invio), `attachMake`, `textureMake` (in caso di errore di upload distruzione automatica della texture), `canvasRelease` (azzeramento della canvas 2D temporanea per favorire il rilascio tempestivo da parte di WebKit), `pixelScale`, `dirtySync`, `canvasSize` e `contextInit`
- `pipeline.js`: esporta `ADDITIVE`, `solidPipeline` (pipeline di profondità a multisampling), `flatPipeline` (pipeline piana monocampionatura senza buffer) e `quadPipeline` (pipeline a monocampionatura per particelle/striscia triangolare a schermo intero, per output opaco passare false per disattivare la mescolatura)
- `solid.js`: incapsula canale di rendering multisample con mesh a indice singolo (fusa in un singolo `GPUBuffer`) e blocco uniform unico, internamente garantisce rollback di inizializzazione e rilascio idempotente tramite `scope.js`, restituisce `[draw, stop, drop]`
- `target.js`: per canvas 2D puro usare `flatTarget`, senza assegnare attacco di profondità. Per canvas 3D gestire attacchi colore e profondità riutilizzabili, con monocampionatura scrivere direttamente sulla canvas, assegnando solo l'attacco di profondità, in fase piana o al cambio dimensioni rilasciare e ricreare automaticamente, in caso di fallimento assegnazione rollback automatico degli attacchi già creati
- Monitoraggio combinato nodo off-screen e unmount pagina `onDetach`, `onLeave` vedi `detach.js` in [dom](../../../dom/i18n/zh/README.md)

## Geometrie e percorsi (`geo/`)

- `geo/strip.js`: assembla triangola strip tramite triangoli degeneri, evitando che Safari, incontrando un indice di riavvio `0xffff`, scarti l'intera operazione di disegno
- `geo/svgPath.js`: esporta `strokePath`, `tracePath`, `contourSpans` e `extrudeRibs`, per il riutilizzo dello stroke dei contorni e delle linee di estrusione nell'overlay wireframe 3D
- `geo/pen.js`: esporta proiezione percorso scrittura esadecimale 16×16 e calcolo intervallo sovrapposizione tratti adiacenti `writingSpan(from, to)`

## Disegno e frammenti shader (`draft/`)

- `draft/_.js`: esporta in modo unificato la durata di disegno condivisa `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, le curve di estrusione condivise (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), le onde della superficie liquida (`MENISCUS`), le linee diagonali subpixel (`HATCH`), la colorazione dello strato sottile (`SPACER`), il tracciato (`PEN`), i segmenti di analisi (`SEGMENT`), gli assi coordinati a croce (`AXES`), la griglia tecnica (`GRID`), il riempimento della superficie liquida (`LIQUID_FILL`), l'ombra di contatto (`CONTACT_SHADOW`) e l'attenuazione stretta di raccordo (`SEAM_FADE`)
- `draft/stack.js`: esporta funzione di calcolo puro sovrapposizione `stackPress`, calcola in sequenza dall'alto verso il basso spazi netti `[lower, upper, cap, impact]` e impatto di contatto smorzato, per il riutilizzo nella sovrapposizione di badge e testi 3D
- `draft/letter.js`: unifica offset parametrici (da `YAW` a `PALETTE`) per wordmark e testi 3D, `paramsMake()`, `wordTheme()` e `themeApply()`, oltre a costanti per onda, focus e sfasamento
- `draft/enamel.js`: esporta frammenti WGSL condivisi per ombreggiatura superficie glifo, linea di sezione e innalzamento, per il riutilizzo in [wordmark 3D](../../../Word3d/i18n/zh/README.md) e [testi 3D](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: esporta frammenti shader condivisi `ROTATE` e `BAND`
- Per il progresso dell'animazione, le costanti in radianti e le funzioni di inseguimento, vedere [ease](../../../ease/i18n/zh/README.md); importazione on demand da `../ease/_.js`
