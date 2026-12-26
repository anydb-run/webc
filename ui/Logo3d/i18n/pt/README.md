# Logotipo tridimensional da página inicial do site oficial

Suporta contorno plano com traçado, corte em diagonais, coloração líquida em camadas cerâmicas, extrusão de malha 3D, coloração líquida na face principal, bem como um logotipo 3D com entrada em corte diagonal, quique ao pairar e reprodução por clique. Alterne entre a imagem estática e o canvas por meio do [Stage3d](../../../Stage3d/i18n/zh/README.md); a renderização WebGPU é conduzida pelo [wgpu](../../../wgpu/i18n/zh/README.md), exibindo o SVG embutido quando o dispositivo não está disponível ou quando o efeito de movimento reduzido está ativado.

O container deve declarar `Stage3d` e `Logo3d` simultaneamente, com o canvas como primeiro elemento filho e a largura do container especificada por estilo. O SVG de fallback é passado via `import` JS para [Stage3d](../../../Stage3d/i18n/zh/README.md), sendo montado apenas em caso de animações reduzidas, WebGPU indisponível ou erro.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Opcional: acionar o logotipo tridimensional de forma sincronizada
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` é o contêiner com canvas; `companion` é um componente acompanhante opcional (por exemplo, [Logotipo tridimensional](../../../Word3d/i18n/zh/README.md)).
- Ao inserir o wordmark de forma sincronizada, título principal e descrição começam a ser traçados simultaneamente, e a baseline vazia se estende com a escrita. O rascunho é hachurado no local; em seguida, o espaçador de camada intermediária (mais baixo) e a estrutura vazia superior sem hachuras (mais alta) são elevados, com injeção de líquido desfasada e retorno ao rascunho. Clique no ícone para reproduzir. A duração total do texto é ajustada em `TITLE_DRAW` na [tabela de animação](../../js/timing.js), sem alterar a velocidade de entrada do ícone.
- Retorna a função de desmontagem idempotente `unmount()`; ao ser chamada, interrompe o loop, desvincula os ponteiros e libera os recursos de GPU.
