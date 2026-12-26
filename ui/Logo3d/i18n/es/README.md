# Logotipo tridimensional de la portada del sitio oficial

Admite trazado de contornos planos, cortes diagonales, inyección de color líquido en capas de cerámica, extrusión de alambre 3D e inyección de color líquido en la cara principal, así como logotipos 3D con entrada voladora en corte diagonal, suspensión con rebote y reproducción al hacer clic. Mediante [Stage3d](../../../Stage3d/i18n/zh/README.md) se alterna entre la imagen estática y el lienzo; la renderización WebGPU se gestiona mediante [wgpu](../../../wgpu/i18n/zh/README.md), y se muestra el SVG integrado cuando el dispositivo no está disponible o están habilitados los efectos de movimiento reducido.

El contenedor debe declarar simultáneamente `Stage3d` y `Logo3d`, con el lienzo como primer elemento hijo; el ancho del contenedor se especifica mediante estilos. El SVG de respaldo se pasa a [Stage3d](../../../Stage3d/i18n/zh/README.md) mediante `import` de JS y solo se monta cuando se activa el modo de movimiento reducido, WebGPU no está disponible o se produce un error.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Opcional: conducir de forma sincronizada el logotipo tridimensional
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` es el contenedor con lienzo y `companion` es un componente asociado opcional (p. ej. [Logotipo tridimensional](../../../Word3d/i18n/zh/README.md)).
- Al pasar el logotipo de forma síncrona, el título principal y la descripción empiezan a escribirse a la vez y la línea base hueca se extiende conforme avanza la traza. El borrador se cubre in situ con líneas diagonales; a continuación se levanta el espaciador intermedio de menor altura y el armazón superior hueco, más alto y sin líneas diagonales, y se inyecta el líquido con desfase antes de volver al borrador. Hacer clic en el icono para reproducir de nuevo. La duración total del texto se ajusta en `TITLE_DRAW` de la [tabla de tiempos de animación](../../js/timing.js), sin alterar la velocidad de entrada del icono.
- Devuelve la función de desmontaje idempotente `unmount()`; al invocarla, se detiene el bucle, se desvinculan los punteros y se liberan los recursos de GPU.
