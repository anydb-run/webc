# Primitivas lixeiras de tempo de execución de WebGPU

Primitivas de tempo de execución de WebGPU lixeiras para activos 3D de WebC. Módulos JS puros, sen estilos nin demostracións, con soporte para importación directa por ficheiro e optimización de tree-shaking. O directorio divídese en tres capas segundo a función: tempo de execución central da capa raíz, `geo/` xeometría e trazados, `draft/` debuxo, paletas de cor e fragmentos de shaders.

## Tempo de execución central (capa raíz)

- `_.js`: exporta `mount(host, init)` (xestiona adaptadores, dispositivos, perda de dispositivo, mantemento asíncrono, rede de seguridade `onLeave` e descarga idempotente) e `observe(host, onState)` (escuta unificada de visibilidade do viewport, ocultación da páxina, escala e efectos dinámicos reducidos)
- `scope.js`: exporta unha fábrica de escopos de recursos LIFO, devolve `[own, slot, dispose, guard]` e xestiona unificadamente o retroceso de erros de inicialización asíncrona, a liberación por substitución de slots de recurso único mutables e a destrución inmediata de novos recursos tras a descarga
- `loop.js`: exporta o bucle de control e as constantes `READY`, `SKIP`, `STOP`, `NEXT`, xestionando unificadamente `requestAnimationFrame`, o despierto de temporizadores en repouso, a pausa por efectos dinámicos reducidos (pechable explícitamente mediante `pause_reduced`) e o cambio de estado de listo
- `point.js`: exporta `pointHost`, `pointDoc`, `ndcOf` e `pointNdc`, baséase en `dom/point.js` para reutilizar eventos de ponteiro globais, combina nunha única lectura de disposición por fotograma e xestiona unificadamente a perda de foco, a saída e a reinicialización por cambios no viewport
- `gpu.js`: exporta `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (destrución automática da textura en caso de fallo de carga), `canvasRelease` (pón a cero o canvas 2D temporáneo para favorecer a recollida oportuna de WebKit), `pixelScale`, `dirtySync`, `canvasSize` e `contextInit`
- `pipeline.js`: Exporta `ADDITIVE`, `solidPipeline` (liña de tubos de profundidade con mestura múltipla), `flatPipeline` (liña de tubos plana de monomostra sen buffer) e `quadPipeline` (liña de tubos de monomostra de partículas/plano completo de tiras de triángulos)
- `solid.js`: encapsula un canal de renderización con mestura múltiple de malla de índice único (combinada nun só `GPUBuffer`) e bloque de uniformes único, garante internamente mediante `scope.js` o retroceso de inicialización e a liberación idempotente, devolve `[draw, stop, drop]`
- `target.js`: xestiona adxuntos de cor/profundidade con mestura múltiple reutilizables, libera e reconstrúe automaticamente ao entrar na fase plana ou ao cambiar a dimensión, e retrocede automaticamente os adxuntos xa creados en caso de fallo de asignación
- Escuta combinada de desanexación de nodo e descarga de páxina `onDetach`, `onLeave` ver o `detach.js` de [dom](../../../dom/i18n/zh/README.md)

## Xeometría e trazados (`geo/`)

- `geo/strip.js`: conecta tiras de triángulos mediante triángulos degenerados para evitar o problema de Safari que, ao encontrarse co reinicio de índice `0xffff`, descarta a trazada completa
- `geo/svgPath.js`: exporta `strokePath`, `tracePath`, `contourSpans` e `extrudeRibs`, para reutilización de trazado de contornos e liñas de extrusión nas capas superpostas de estrutura tridimensional
- `geo/pen.js`: exporta a proxección de trazado hexadecimal de orde de trazo 16×16 e o cálculo de intervalos de solapamento entre trazos adxacentes `writingSpan(from, to)`

## Debuxo e fragmentos de shaders (`draft/`)

- `draft/_.js`: exporta unificadamente a duración compartida de debuxo `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, a curva de extrusión compartida (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), as ondas de superficie líquida (`MENISCUS`), as diagonais subpíxel (`HATCH`), o sombreo de capas finas (`SPACER`), o trazado (`PEN`), os segmentos analíticos (`SEGMENT`), os eixes de coordenadas en cruz (`AXES`), a grella técnica (`GRID`), o recheo de superficie líquida (`LIQUID_FILL`), a sombra de contacto (`CONTACT_SHADOW`) e o remate fino de xunta (`SEAM_FADE`)
- `draft/stack.js`: exporta a función puramente computacional de superposición `stackPress`, que calcula en orde de arriba cara a abaixo o espazo neto `[lower, upper, cap, impact]` e o impacto de contacto amortecido, para reutilización na presión de emblemas e texto tridimensionais
- `draft/letter.js`: unifica os desplazamentos de parámetros de logotipos e texto tridimensional (`YAW` ata `PALETTE`), `paramsMake()`, `wordTheme()` e `themeApply()`, así como as constantes de onda, foco e desfasamento
- `draft/enamel.js`: exporta fragmentos WGSL compartidos de sombreo de superficie, liñas de sección e elevación, para reutilización en [logotipo tridimensional](../../../Word3d/i18n/zh/README.md) e [texto tridimensional](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: exporta os fragmentos de shader compartidos `ROTATE` e `BAND`
- O progreso de animación, as constantes en rads e as funcións de seguimento están en [ease](../../../ease/i18n/zh/README.md); impórtanse de `../ease/_.js` segundo as necesidades
