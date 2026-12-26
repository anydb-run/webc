# Primitive leggere per runtime WebGPU

Primitivi runtime WebGPU leggeri per asset WebC 3D. Moduli JS puri, senza stili né demo, con importazione diretta per file e tree-shaking. L'albero è suddiviso in tre livelli per responsabilità: runtime core di livello radice, `geo/` geometrie e percorsi, `draft/` disegno, tavolozza e frammenti shader.

## Runtime core (livello radice)

- `_.js`: esporta `mount(host, init)` (gestione adattatore, dispositivo, perdita dispositivo, keep-alive asincrono, safety net `onLeave` e unmount idempotente) e `observe(host, onState)` (osservazione unificata di visibilità viewport, pagina nascosta, zoom e riduzione effetti animati)
- `scope.js`: esporta factory scope risorse LIFO, restituisce `[own, slot, dispose, guard]`, gestione unificata di rollback al fallimento inizializzazione asincrona, sostituzione e rilascio slot risorsa singola mutabile e distruzione immediata nuove risorse dopo unmount
- `loop.js`: esporta ciclo di guida e costanti `READY`, `SKIP`, `STOP`, `NEXT`, gestione unificata di `requestAnimationFrame`, risveglio timer di ibernazione, pausa riduzione effetti animati (disattivabile esplicitamente tramite `pause_reduced`) e commutazione stato di readiness
- `point.js`: esporta `pointHost`, `pointDoc`, `ndcOf` e `pointNdc`, basato su `dom/point.js` riutilizza eventi puntatore globali, ogni frame aggregati in una singola lettura layout con gestione unificata di defocus, leave e reset su variazione viewport
- `gpu.js`: esporta `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (distruzione automatica texture su fallimento upload), `canvasRelease` (azzeramento canvas 2D temporaneo per favorire il recupero tempestivo di WebKit), `pixelScale`, `dirtySync`, `canvasSize` e `contextInit`
- `pipeline.js`: esporta `ADDITIVE`, `solidPipeline` (pipeline di profondità multisamplo), `flatPipeline` (pipeline piana a singolo campione senza buffer) e `quadPipeline` (pipeline a strisce triangolari per particelle/fullscreen a singolo campione)
- `solid.js`: incapsula canale di rendering multisample con mesh a indice singolo (fusa in un singolo `GPUBuffer`) e blocco uniform unico, internamente garantisce rollback di inizializzazione e rilascio idempotente tramite `scope.js`, restituisce `[draw, stop, drop]`
- `target.js`: gestisce allegati multisample colore/profondità riutilizzabili, con rilascio e ricostruzione automatici all'ingresso nella fase piana o al cambiamento dimensioni, rollback automatico allegati già creati su fallimento allocazione
- Monitoraggio combinato nodo off-screen e unmount pagina `onDetach`, `onLeave` vedi `detach.js` in [dom](../../../dom/i18n/zh/README.md)

## Geometrie e percorsi (`geo/`)

- `geo/strip.js`: assembla triangola strip tramite triangoli degeneri, evitando che Safari, incontrando un indice di riavvio `0xffff`, scarti l'intera operazione di disegno
- `geo/svgPath.js`: esporta `strokePath`, `tracePath`, `contourSpans` e `extrudeRibs`, per il riutilizzo dello stroke dei contorni e delle linee di estrusione nell'overlay wireframe 3D
- `geo/pen.js`: esporta proiezione percorso scrittura esadecimale 16×16 e calcolo intervallo sovrapposizione tratti adiacenti `writingSpan(from, to)`

## Disegno e frammenti shader (`draft/`)

- `draft/_.js`: esporta in modo unificato durate di disegno condivise `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, curva di estrusione condivisa (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), onde superficie liquida (`MENISCUS`), linee oblique subpixel (`HATCH`), ombreggiatura sottile strato intermedio (`SPACER`), stroke (`PEN`), segmenti di analisi (`SEGMENT`), assi di coordinate a croce (`AXES`), griglia tecnica (`GRID`), riempimento superficie liquida (`LIQUID_FILL`), ombra di contatto (`CONTACT_SHADOW`) e bordo stretto di raccordo (`SEAM_FADE`)
- `draft/stack.js`: esporta funzione di calcolo puro sovrapposizione `stackPress`, calcola in sequenza dall'alto verso il basso spazi netti `[lower, upper, cap, impact]` e impatto di contatto smorzato, per il riutilizzo nella sovrapposizione di badge e testi 3D
- `draft/letter.js`: unifica offset parametrici (da `YAW` a `PALETTE`) per wordmark e testi 3D, `paramsMake()`, `wordTheme()` e `themeApply()`, oltre a costanti per onda, focus e sfasamento
- `draft/enamel.js`: esporta frammenti WGSL condivisi per ombreggiatura superficie glifo, linea di sezione e innalzamento, per il riutilizzo in [wordmark 3D](../../../Word3d/i18n/zh/README.md) e [testi 3D](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: esporta frammenti shader condivisi `ROTATE` e `BAND`
- Per il progresso dell'animazione, le costanti in radianti e le funzioni di inseguimento, vedere [ease](../../../ease/i18n/zh/README.md); importazione on demand da `../ease/_.js`
