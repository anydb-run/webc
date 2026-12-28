# Leichtgewichtige WebGPU-Laufzeitprimitive

Leichtgewichtige WebGPU-Runtime-Primitiven für WebC-3D-Assets. Reine JS-Module, ohne Stile und ohne Demos, mit direktem Dateiimport und Tree-Shaking-Optimierung. Das Verzeichnis ist nach Verantwortlichkeiten in drei Ebenen unterteilt: Root-Ebene mit der Kern-Runtime, `geo/` für Geometrie und Pfade, `draft/` für Darstellung, Farbpaletten und Shader-Snippets.

## Kern-Runtime (Root-Ebene)

- `_.js`: Exportiert `mount(host, init)` (verwaltet Adapter, Geräte, Geräteverlust, asynchrone Keep-Alive, `onLeave`-Safety-Net und idempotenten Unmount) sowie `observe(host, onState)` (einheitliche Überwachung von Viewport-Sichtbarkeit, Seiten-Versteckung, Skalierung und reduzierte Animationseffekte)
- `scope.js`: Exportiert eine LIFO-Ressourcen-Scope-Fabrik, die `[own, slot, dispose, guard]` zurückgibt und asynchrone Initialisierungsfehler-Rollbacks, das Ersetzen und Freigeben variabler Einzelressourcen-Slots sowie die sofortige Zerstörung neuer Ressourcen nach Unmount einheitlich behandelt
- `loop.js`: Exportiert den Steuerungsloop sowie die Konstanten `READY`, `SKIP`, `STOP`, `NEXT` und verwaltet einheitlich `requestAnimationFrame`, Weckung von Ruhezustands-Timern, Pausierung bei reduzierten Animationseffekten (kann über `pause_reduced` explizit deaktiviert werden) und die Umschaltung des Bereitstatus
- `point.js`: Exportiert `pointHost`, `pointDoc`, `ndcOf` und `pointNdc`, basiert auf `dom/point.js` zur Wiederverwendung globaler Pointer-Events, führt pro Frame auf ein einzelnes Layout-Reading zusammen und behandelt Fokusverlust, Verlassen und Viewport-Änderungs-Reset einheitlich
- `gpu.js`: Exportiert `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (bei Byteangabe nur Allokation, bei Daten zugleich Upload), `frameMake` (geteilte Uniforms an Binding 0 und einmalige Einreichung), `attachMake`, `textureMake` (bei fehlgeschlagenem Upload wird die Textur automatisch verworfen), `canvasRelease` (setzt den temporären 2D-Canvas auf Null, damit WebKit den Speicher zeitnah freigibt), `pixelScale`, `dirtySync`, `canvasSize` und `contextInit`
- `pipeline.js`: Exportiert `ADDITIVE`, `solidPipeline` (Depth-Pipeline mit Multi-Sampling), `flatPipeline` (flache Single-Sampling-Pipeline ohne Buffer) und `quadPipeline` (Single-Sampling-Pipeline für Partikel/Vollbild-Dreiecksbänder; bei nicht-transparenter Ausgabe `false` übergeben, um Mischen zu deaktivieren)
- `solid.js`: Kapselt Single-Index-Grids (zusammengefasst in einem einzelnen `GPUBuffer`) und Multiple-Sampling-Render-Paths mit einem einzelnen Uniform-Block, gewährleistet intern über `scope.js` Initialisierungs-Rollback und idempotente Freigabe, gibt `[draw, stop, drop]` zurück
- `target.js`: Für reine 2D-Canvas wird `flatTarget` verwendet, ohne eine Depth-Attachment zu allozieren. 3D-Canvas verwaltet wiederverwendbare Color- und Depth-Attachments; bei Single-Sampling wird direkt in den Canvas geschrieben und nur die Depth-Attachment allokiert. Beim Übergang zur Flachphase oder bei Größenänderung werden diese automatisch freigegeben und neu erstellt. Bei Allokationsfehlern werden bereits erstellte Attachments automatisch zurückgerollt.
- Kombinierter Listener für Node-Offscreen und Seiten-Unmount `onDetach`, `onLeave`, siehe `detach.js` in [dom](../../../dom/i18n/zh/README.md)

## Geometrie und Pfade (`geo/`)

- `geo/strip.js`: Fügt Dreiecksbänder über entartete Dreiecke zusammen, um das Problem zu umgehen, dass Safari bei einem `0xffff`-Restart-Index die gesamte Zeichnung verwirft
- `geo/svgPath.js`: Exportiert `strokePath`, `tracePath`, `contourSpans` und `extrudeRibs` zur Wiederverwendung von Kontur-Outline und Extrusionsverbindungen in der 3D-Frame-Overlay-Schicht
- `geo/pen.js`: Exportiert die Projektion der hexagonalen Schreibreihenfolge-Pfade in 16×16 sowie die Berechnung von Überlappungsbereichen benachbarter Striche `writingSpan(from, to)`

## Darstellung und Shader-Snippets (`draft/`)

- `draft/_.js`: exportiert einheitlich die gemeinsamen Zeichenzeiten `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, die gemeinsamen Extrusionskurven (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), Meniskuswellen (`MENISCUS`), Subpixel-Schrägstriche (`HATCH`), Dünnschicht-Spacer-Färbung (`SPACER`), Konturen (`PEN`), Analyse-Liniensegmente (`SEGMENT`), Kreuzkoordinatenachsen (`AXES`), technische Gitter (`GRID`), Flüssigkeitsfüllungen (`LIQUID_FILL`), Kontakt-Schatten (`CONTACT_SHADOW`) und anliegende schmale Kanten (`SEAM_FADE`)
- `draft/stack.js`: Exportiert die reine Berechnungs-Funktion `stackPress`, die in oberer-unterer Reihenfolge `[lower, upper, cap, impact]` als Nettoabstand und gedämpfter Kontaktstoß berechnet, zur Wiederverwendung in 3D-Emblemen und Text-Extrusion
- `draft/letter.js`: Vereinheitlicht Parameterabweichungen für Wortmarken und 3D-Text (`YAW` bis `PALETTE`), `paramsMake()`, `wordTheme()` und `themeApply()` sowie Wellen-, Fokus- und Phasenverschiebungs-Konstanten
- `draft/enamel.js`: Exportiert geteilte WGSL-Snippets für Buchstabenflächen-Färbung, Schnittlinien und Erhöhung, zur Wiederverwendung in [3D-Wortmarken](../../../Word3d/i18n/zh/README.md) und [3D-Text](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: Exportiert geteilte Shader-Snippets `ROTATE` und `BAND`
- Animationsfortschritt, Bogenkonstanten und Verfolgungsfunktionen siehe [ease](../../../ease/i18n/zh/README.md), bedarfsgemäß aus `../ease/_.js` importiert.
