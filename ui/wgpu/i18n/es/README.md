# Primitivas ligeras de tiempo de ejecución de WebGPU

Primitivas de tiempo de ejecución de WebGPU ligeras para assets 3D de WebC. Módulos JS puros, sin estilos ni demos, con soporte para importación directa por archivo y tree-shaking. El directorio se organiza en tres capas por responsabilidad: el núcleo de tiempo de ejecución en la raíz, `geo/` para geometría y trazados, y `draft/` para dibujos, paletas de color y fragmentos de shaders.

## Núcleo del tiempo de ejecución (capa raíz)

- `_.js`: exporta `mount(host, init)` (gestiona adaptador, dispositivo, pérdida de dispositivo, mantenimiento asíncrono, red de seguridad `onLeave` y desmontaje idempotente) y `observe(host, onState)` (escucha de forma unificada visibilidad del viewport, ocultación de página, escala y reducción de animaciones)
- `scope.js`: exporta una fábrica de alcances de recursos LIFO que devuelve `[own, slot, dispose, guard]`, gestionando de forma unificada el rollback ante fallos de inicialización asíncrona, la sustitución y liberación de ranuras de recurso único mutable y la destrucción inmediata de nuevos recursos tras el desmontaje
- `loop.js`: exporta el bucle de control y las constantes `READY`, `SKIP`, `STOP`, `NEXT`, gestionando de forma unificada `requestAnimationFrame`, el reanudación del temporizador en suspensión, la pausa por reducción de animaciones (desactivable explícitamente mediante `pause_reduced`) y el cambio de estado de listo
- `point.js`: exporta `pointHost`, `pointDoc`, `ndcOf` y `pointNdc`, reutilizando eventos globales de puntero basados en `dom/point.js`, combinándolos en una única lectura de diseño por cuadro y gestionando de forma unificada la pérdida de foco, la salida y el restablecimiento ante cambios de viewport
- `gpu.js`: exporta `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (destrucción automática de la textura ante fallo de carga), `canvasRelease` (anula el lienzo 2D temporal para provocar la recolección oportuna en WebKit), `pixelScale`, `dirtySync`, `canvasSize` y `contextInit`
- `pipeline.js`: exporta `ADDITIVE`, `solidPipeline` (pipeline de profundidad con multie muestreo), `flatPipeline` (pipeline plano sin búfer con muestreo único) y `quadPipeline` (pipeline de partículas o banda de triángulos a pantalla completa con muestreo único)
- `solid.js`: encapsula un canal de renderizado de muestreo múltiple con una malla de índice único (fusionada en un solo `GPUBuffer`) y un bloque de uniformes único, garantizando internamente mediante `scope.js` el rollback de inicialización y la liberación idempotente; devuelve `[draw, stop, drop]`
- `target.js`: gestiona adjuntos reutilizables de color/profundidad con muestreo múltiple, liberándolos y reconstruyéndolos automáticamente al entrar en la fase plana o ante cambios de tamaño, y ejecutando rollback automático de adjuntos ya creados ante fallo de asignación
- Escucha combinada de nodo fuera de pantalla y descarga de página mediante `onDetach` y `onLeave`; ver `detach.js` en [dom](../../../dom/i18n/zh/README.md)

## Geometría y trazados (`geo/`)

- `geo/strip.js`: ensambla bandas triangulares mediante triángulos degenerados, evitando el problema de Safari en el que al reiniciar el índice en `0xffff` se descarta el trazado completo
- `geo/svgPath.js`: exporta `strokePath`, `tracePath`, `contourSpans` y `extrudeRibs` para que la capa superpuesta de malla 3D reutilice el trazado de contornos y las líneas de extrusión
- `geo/pen.js`: exporta la proyección de rutas de pincel en hexadecimal 16×16 y el cálculo de intervalos de solapamiento entre trazos adyacentes `writingSpan(from, to)`

## Dibujo y fragmentos de shaders (`draft/`)

- `draft/_.js`: exporta de forma unificada la duración compartida de dibujo `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, la curva de extrusión compartida (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), las ondulaciones de menisco (`MENISCUS`), el tramado subpixel (`HATCH`), el sombreado de separación delgada (`SPACER`), el trazado de contorno (`PEN`), el segmento de análisis (`SEGMENT`), los ejes en cruz (`AXES`), la retícula técnica (`GRID`), el relleno de menisco (`LIQUID_FILL`), la sombra de contacto (`CONTACT_SHADOW`) y el atenuado de junta estrecha (`SEAM_FADE`)
- `draft/stack.js`: exporta la función pura de superposición `stackPress`, que resuelve en orden de arriba hacia abajo `[lower, upper, cap, impact]` distancias netas y el impacto amortiguado de contacto, para su reutilización en la superposición de insignias y textos 3D
- `draft/letter.js`: unifica los desplazamientos paramétricos de logotipos y textos 3D (de `YAW` a `PALETTE`), `paramsMake()`, `wordTheme()` y `themeApply()`, así como las constantes de onda, enfoque y desfase
- `draft/enamel.js`: exporta los fragmentos WGSL compartidos de sombreado de esmalte, línea de sección y elevación, para su reutilización en [insignias 3D](../../../Word3d/i18n/zh/README.md) y [textos 3D](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: exporta los fragmentos de shader compartidos `ROTATE` y `BAND`
- El progreso de animación, las constantes de radianes y las funciones de interpolación, ver [ease](../../../ease/i18n/zh/README.md); importar desde `../ease/_.js` según sea necesario
