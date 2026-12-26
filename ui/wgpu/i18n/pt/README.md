# Primitivas leves de runtime WebGPU

Primitivas de runtime WebGPU leves para ativos 3D WebC. Módulos JS puros, sem estilos nem demonstrações, com suporte a importação direta por arquivo e otimização tree-shaking. O diretório é organizado em três camadas por responsabilidade: runtime core na camada raiz, `geo/` para geometria e caminhos, `draft/` para desenho técnico, paletas de cores e fragmentos de shader.

## Runtime core (camada raiz)

- `_.js`: exporta `mount(host, init)` (gerencia adaptador, dispositivo, perda de dispositivo, keep-alive assíncrono, rede de segurança `onLeave` e desmontagem idempotente) e `observe(host, onState)` (escuta unificada de visibilidade da viewport, página oculta, escala e movimento reduzido)
- `scope.js`: fábrica de escopos de recursos LIFO, retorna `[own, slot, dispose, guard]`, trata de forma unificada o rollback de falha em inicialização assíncrona, a substituição e liberação de slot de recurso mutável e a destruição imediata de novos recursos após desmontagem
- `loop.js`: exporta o loop de acionamento e as constantes `READY`, `SKIP`, `STOP`, `NEXT`, gerencia de forma unificada `requestAnimationFrame`, despertar de temporizador em repouso, pausa por movimento reduzido (desativável explicitamente via `pause_reduced`) e alternância de estado de prontidão
- `point.js`: exporta `pointHost`, `pointDoc`, `ndcOf` e `pointNdc`, reutiliza eventos globais de ponteiro com base em `dom/point.js`, consolida em uma única leitura de layout por quadro e trata de forma unificada a perda de foco, a saída e o reset por mudança de viewport
- `gpu.js`: exporta `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (destruição automática da textura em caso de falha de upload), `canvasRelease` (zera o canvas 2D temporário para incentivar a recuperação pontual de memória pelo WebKit), `pixelScale`, `dirtySync`, `canvasSize` e `contextInit`
- `pipeline.js`: exporta `ADDITIVE`, `solidPipeline` (pipeline de profundidade com multisampling), `flatPipeline` (pipeline plano de amostragem única sem buffer) e `quadPipeline` (pipeline de partículas/faixa de triângulos em tela cheia com amostragem única)
- `solid.js`: encapsula um canal de renderização com multiamostragem para malha de índice único (unificada em um único `GPUBuffer`) e bloco de uniform único, garante internamente rollback de inicialização e liberação idempotente via `scope.js`, retorna `[draw, stop, drop]`
- `target.js`: gerencia anexos reutilizáveis de cor/profundidade com multiamostragem, libera e reconstrói automaticamente ao entrar na fase planar ou ao mudar de dimensão, rollback automático dos anexos já alocados em caso de falha de alocação
- Escuta combinada de offscreen de nó e descarga de página `onDetach`, `onLeave` — ver `detach.js` em [dom](../../../dom/i18n/zh/README.md)

## Geometria e caminhos (`geo/`)

- `geo/strip.js`: monta faixas triangulares com triângulos degenerados, contornando o problema em que o Safari descarta a chamada de renderização inteira ao encontrar um índice de reinício `0xffff`
- `geo/svgPath.js`: exporta `strokePath`, `tracePath`, `contourSpans` e `extrudeRibs`, para reutilização de traços de contorno e linhas de extrusão em sobreposição de malha 3D
- `geo/pen.js`: exporta projeção de caminho de ordem de traço em hexadecimal 16×16 e cálculo de intervalos de sobreposição entre traços adjacentes `writingSpan(from, to)`

## Desenho técnico e fragmentos de shader (`draft/`)

- `draft/_.js`: exporta de forma unificada a duração de desenho técnico compartilhada `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, curvas de extrusão compartilhadas (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), ondulação de menisco (`MENISCUS`), hachura subpixel (`HATCH`), sombreamento de espaçador fino (`SPACER`), traço (`PEN`), segmentos de análise (`SEGMENT`), eixos coordenados em cruz (`AXES`), grade de engenharia (`GRID`), preenchimento de menisco (`LIQUID_FILL`), sombra de contato (`CONTACT_SHADOW`) e fusão de rebaixo estreito (`SEAM_FADE`)
- `draft/stack.js`: exporta a função pura de empilhamento `stackPress`, que calcula `[lower, upper, cap, impact]` — espaçamento líquido e impacto de contato amortecido — em ordem de topo para baixo, para reutilização em emblemas 3D e empilhamento de texto
- `draft/letter.js`: unifica offsets de parâmetros para logotipo e texto 3D (`YAW` até `PALETTE`), `paramsMake()`, `wordTheme()` e `themeApply()`, além de constantes de onda, foco e escalonamento
- `draft/enamel.js`: exporta fragmentos WGSL compartilhados de sombreamento de face, linhas de seção e elevação, para reutilização em [logotipo 3D](../../../Word3d/i18n/zh/README.md) e [texto 3D](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: exporta fragmentos de shader compartilhados `ROTATE` e `BAND`
- Consulte progresso de animação, constantes de radianos e funções de acompanhamento em [ease](../../../ease/i18n/zh/README.md), importando de `../ease/_.js` conforme necessário
