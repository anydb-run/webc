# Primitivas ligeras de tiempo de ejecución de WebGPU

Primitivas de tiempo de ejecución de WebGPU ligeras para assets 3D de WebC. Módulos JS puros, sin estilos ni demos, con soporte para importación directa por archivo y tree-shaking. El directorio se organiza en tres capas por responsabilidad: el núcleo de tiempo de ejecución en la raíz, `geo/` para geometría y trazados, y `draft/` para dibujos, paletas de color y fragmentos de shaders.

## Núcleo del tiempo de ejecución (capa raíz)

- `_.js`: exporta `mount(host, init)` (gestiona adaptador, dispositivo, pérdida de dispositivo, mantenimiento asíncrono, red de seguridad `onLeave` y desmontaje idempotente) y `observe(host, onState)` (escucha de forma unificada visibilidad del viewport, ocultación de página, escala y reducción de animaciones)
- `scope.js`: exporta una fábrica de alcances de recursos LIFO que devuelve `[own, slot, dispose, guard]`, gestionando de forma unificada el rollback ante fallos de inicialización asíncrona, la sustitución y liberación de ranuras de recurso único mutable y la destrucción inmediata de nuevos recursos tras el desmontaje
- `loop.js`: exporta el bucle de control y las constantes `READY`, `SKIP`, `STOP`, `NEXT`, gestionando de forma unificada `requestAnimationFrame`, el reanudación del temporizador en suspensión, la pausa por reducción de animaciones (desactivable explícitamente mediante `pause_reduced`) y el cambio de estado de listo
- `point.js`: exporta `pointHost`, `pointDoc`, `ndcOf` y `pointNdc`, reutilizando eventos globales de puntero basados en `dom/point.js`, combinándolos en una única lectura de diseño por cuadro y gestionando de forma unificada la pérdida de foco, la salida y el restablecimiento ante cambios de viewport
- `gpu.js`: exporta `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (al pasar un tamaño en bytes solo reserva; al pasar datos también sube), `frameMake` (comparte el uniform con enlace 0 y envía una sola vez), `attachMake`, `textureMake` (si la subida falla, destruye la textura automáticamente), `canvasRelease` (pone a cero el lienzo temporal 2D para que WebKit lo recicle antes), `pixelScale`, `dirtySync`, `canvasSize` y `contextInit`
- `pipeline.js`: exporta `ADDITIVE`, `solidPipeline` (pipeline de profundidad con multie muestreo), `flatPipeline` (pipeline plano de un solo muestreo sin búfer) y `quadPipeline` (pipeline de partículas o tiras de triángulos a pantalla completa de un solo muestreo; para salida opaca se pasa false y se desactiva la mezcla)
- `solid.js`: encapsula un canal de renderizado de muestreo múltiple con una malla de índice único (fusionada en un solo `GPUBuffer`) y un bloque de uniformes único, garantizando internamente mediante `scope.js` el rollback de inicialización y la liberación idempotente; devuelve `[draw, stop, drop]`
- `target.js`: el lienzo 2D puro usa `flatTarget` y no reserva ningún anexo de profundidad. El lienzo 3D gestiona anexos de color y profundidad reutilizables; con un solo muestreo escribe directamente en el lienzo y solo reserva el anexo de profundidad; al entrar en la fase plana o cambiar el tamaño, libera y reconstruye automáticamente; si la reserva falla, revierte los anexos ya creados
- Escucha combinada de nodo fuera de pantalla y descarga de página mediante `onDetach` y `onLeave`; ver `detach.js` en [dom](../../../dom/i18n/zh/README.md)

## Geometría y trazados (`geo/`)

- `geo/strip.js`: ensambla bandas triangulares mediante triángulos degenerados, evitando el problema de Safari en el que al reiniciar el índice en `0xffff` se descarta el trazado completo
- `geo/svgPath.js`: exporta `strokePath`, `tracePath`, `contourSpans` y `extrudeRibs` para que la capa superpuesta de malla 3D reutilice el trazado de contornos y las líneas de extrusión
- `geo/pen.js`: exporta la proyección de rutas de pincel en hexadecimal 16×16 y el cálculo de intervalos de solapamiento entre trazos adyacentes `writingSpan(from, to)`

## Dibujo y fragmentos de shaders (`draft/`)

- `draft/_.js`: Exporta de forma unificada la duración compartida de renderizado `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset` y `draftTrack`; las curvas de extrusión compartidas (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), las ondulaciones del menisco (`MENISCUS`), las líneas diagonales subpixel (`HATCH`), el sombreado de espaciadores finos (`SPACER`), el trazado (`PEN`), los segmentos de análisis (`SEGMENT`), los ejes de coordenadas en cruz (`AXES`), la cuadrícula de ingeniería (`GRID`), el relleno del nivel del líquido (`LIQUID_FILL`), las sombras de contacto (`CONTACT_SHADOW`) y el desvanecimiento del borde ajustado (`SEAM_FADE`)
- `draft/stack.js`: exporta la función pura de superposición `stackPress`, que resuelve en orden de arriba hacia abajo `[lower, upper, cap, impact]` distancias netas y el impacto amortiguado de contacto, para su reutilización en la superposición de insignias y textos 3D
- `draft/letter.js`: unifica los desplazamientos paramétricos de logotipos y textos 3D (de `YAW` a `PALETTE`), `paramsMake()`, `wordTheme()` y `themeApply()`, así como las constantes de onda, enfoque y desfase
- `draft/enamel.js`: exporta los fragmentos WGSL compartidos de sombreado de esmalte, línea de sección y elevación, para su reutilización en [insignias 3D](../../../Word3d/i18n/zh/README.md) y [textos 3D](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: exporta los fragmentos de shader compartidos `ROTATE` y `BAND`
- El progreso de animación, las constantes de radianes y las funciones de interpolación, ver [ease](../../../ease/i18n/zh/README.md); importar desde `../ease/_.js` según sea necesario
