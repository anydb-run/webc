# Logotipo tridimensional da portada do sitio web

Admite un logotipo tridimensional cun trazado do contorno plano, sección diagonal, inxección líquida de cor en capas de cerámica, estiramento da malla 3D, inxección líquida de cor na cara principal, e, a continuación, a entrada con corte en diagonal, o rebote ao pasar o rato e a reprodución ao facer clic. Permite alternar entre a imaxe estática e a lousa mediante [Stage3d](../../../Stage3d/i18n/zh/README.md), a renderización WebGPU baseada en [wgpu](../../../wgpu/i18n/zh/README.md); cando o dispositivo non está dispoñible ou se activan os efectos de movemento reducidos, móstrase o SVG integrado.

O contedor debe declarar simultaneamente `Stage3d` e `Logo3d` e ter o loutro como primeiro elemento fillo, especificando a anchura do contedor mediante estilos. O SVG de reserva inxérase en [Stage3d](../../../Stage3d/i18n/zh/README.md) mediante `import` de JS, e só se monta cando se reduzan os efectos dinámicos, cando WebGPU non estea dispoñible ou produza un erro.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Opcional: conducir de forma síncrona o logotipo tridimensional
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` é o contedor con canva, `companion` é un compoñente de acompañamento opcional (por exemplo, [logotipo tridimensional](../../../Word3d/i18n/zh/README.md)).
- Cando se inxere simultaneamente a marca tipográfica, o título principal e a sinopse comezan a escribirse ao mesmo tempo, e a liña base oca esténdese conforme se escribe. O borrador estende liñas diagonais no seu lugar, e despois levántanse o pad intermediario máis baixo e o esqueleto superior, máis alto, oco e sen diagonais; a continuación réchese de líquido con escalón temporal e vólvese a poñer sobre o borrador. Facendo clic no icono, reprodúcese a animación. A duración total do texto axústase en `TITLE_DRAW` da [cromada de animación](../../js/timing.js), sen alterar a velocidade de entrada do icono.
- Devolve unha función de descarga idempotente `unmount()`; ao invocala, detén o ciclo, desliga os ponteiros e libera os recursos da GPU.
