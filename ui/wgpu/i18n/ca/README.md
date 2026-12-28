# Primitius de runtime lleugers de WebGPU

Primitives de temps d'execució WebGPU lleugers per a actius 3D de WebC. Mòduls JS purs, sense estil ni demos, amb importació directa per fitxer i optimització de tree-shaking. El directori es divideix en tres capes per responsabilitat: temps d'execució central a la capa arrel, `geo/` per a geometria i camins, i `draft/` per a dibuix, paletes de colors i fragments de shader.

## Temps d'execució central (capa arrel)

- `_.js`: exporta `mount(host, init)` (gestiona l'adaptador, el dispositiu, la pèrdua del dispositiu, la conservació asíncrona, la xarxa de seguretat `onLeave` i el desmuntament idempotent) i `observe(host, onState)` (escolta de manera unificada la visibilitat de la viewport, l'amagament de la pàgina, l'escalat i la reducció de l'efecte dinàmic)
- `scope.js`: exporta una fàbrica d'àmbits de recursos LIFO, retorna `[own, slot, dispose, guard]` i gestiona de manera unificada el retrocés en cas de fallada d'inicialització asíncrona, el substituiment i alliberament d'espais únics de recursos mutables i la destrucció immediata de nous recursos després del desmuntament
- `loop.js`: exporta el bucle de conducció i les constants `READY`, `SKIP`, `STOP`, `NEXT`, i gestiona de manera unificada `requestAnimationFrame`, el despertament del temporitzador de suspensió, la pausa per reducció d'efectes dinàmics (desactivable explícitament amb `pause_reduced`) i el canvi d'estat de disponibilitat
- `point.js`: exporta `pointHost`, `pointDoc`, `ndcOf` i `pointNdc`, es basa en `dom/point.js` per reutilitzar esdeveniments de punter globals, combina la lectura de disposició en una única lectura per fotograma i gestiona uniformement la pèrdua de focus, la sortida i la reinicialització per canvis de viewport
- `gpu.js`: exporta `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (en passar bytes, només allotja; en passar dades, les puja alhora), `frameMake` (comparteix l'uniform de vinculació 0 i un enviament únic), `attachMake`, `textureMake` (destrueix automàticament la textura si falla la pujada), `canvasRelease` (posa a zero el canvas 2D temporal per afavorir que WebKit el reculli a temps), `pixelScale`, `dirtySync`, `canvasSize` i `contextInit`
- `pipeline.js`: exporta `ADDITIVE`, `solidPipeline` (pipeline de profunditat amb mostreig múltiple), `flatPipeline` (pipeline planar d'una sola mostra sense buffer) i `quadPipeline` (pipeline de partícules / triangle strip a pantalla completa d'una sola mostra; per a sortida opaca, passa false per desactivar la barreja)
- `solid.js`: encapsula un canal de renderitzat multimostre amb malla d'índex únic (fusionada en un sol `GPUBuffer`) i un bloc de uniforms únic, assegura internament el retrocés d'inicialització i l'alliberament idempotent mitjançant `scope.js`, retorna `[draw, stop, drop]`
- `target.js`: els llenços purament 2D fan servir `flatTarget`, que no assigna cap adjunció de profunditat. Els llenços 3D gestionen adjuncions de color i profunditat reutilitzables; amb una sola mostra s'escriuen directament al llenç i només s'assigna l'adjunció de profunditat; en entrar a la fase planar o quan canvia la mida, s'alliberen i es reconstrueixen automàticament; si l'assignació falla, es reverteixen automàticament les adjuncions ja creades
- L'escucha combinada de desconnexió de node i descàrrega de pàgina `onDetach`, `onLeave`, vegeu `detach.js` a [dom](../../../dom/i18n/zh/README.md)

## Geometria i traçats (`geo/`)

- `geo/strip.js`: construeix bandes triangulars mitjançant triangles degenerats, per evitar el problema de Safari que descarta el dibuix sencer quan troba la reinici d'índex `0xffff`
- `geo/svgPath.js`: exporta `strokePath`, `tracePath`, `contourSpans` i `extrudeRibs`, perquè la capa de superposició de malla 3D reutilitzi el traçat de contorn i les línies d'extrusió
- `geo/pen.js`: exporta la projecció de traçat de pinzell en hexadecimal 16×16 i el càlcul dels intervals de solapament entre traçats adjacents `writingSpan(from, to)`

## Traçat i fragments de shader (`draft/`)

- `draft/_.js`：exporta de manera unificada la durada de dibuix compartida `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, les corbes d'extrusió compartides (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), l'ondulació de la superfície del líquid (`MENISCUS`), les línies diagonals subpíxel (`HATCH`), l'ombrejat de l'estrat prim (`SPACER`), el traçat (`PEN`), els segments d'anàlisi (`SEGMENT`), els eixos de coordenades en creu (`AXES`), la graella d'enginyeria (`GRID`), l'emplenat de la superfície del líquid (`LIQUID_FILL`), l'ombra de contacte (`CONTACT_SHADOW`) i la vora estreta d'ajustament (`SEAM_FADE`)
- `draft/stack.js`: exporta la funció de càlcul pur de solapament `stackPress`, que calcula per ordre de dalt a baix la distància neta i el xoc de contacte amortuït `[lower, upper, cap, impact]`, per a la reutilització en la compressió de logotips i text 3D
- `draft/letter.js`: unifica les desviacions de paràmetres per a logotips i text tridimensional (`YAW` fins a `PALETTE`), `paramsMake()`, `wordTheme()` i `themeApply()`, així com les constants d'ona, enfocament i desfasament
- `draft/enamel.js`: exporta els fragments WGSL compartits de coloració facial, línies de
- `draft/wgsl.js`: Exportar fragments de shader compartits `ROTATE` i `BAND`
- El progrés de l'animació, les constants de radians i les funcions de seguiment són a [ease](../../../ease/i18n/zh/README.md); importa'ls segons calgui des de `../ease/_.js`
