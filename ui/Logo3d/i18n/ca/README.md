# Logotip tridimensional de la pàgina d'inici del web oficial

El logotip tridimensional admet el traçat del contorn pla, la secció obliqua, l'ompliment líquid de capes ceràmiques, l'extrusió de la malla 3D i l'ompliment líquid de la cara principal, així com l'entrada amb tall oblic, el rebot en suspensió i la reproducció en fer clic que hi segueixen. Mitjançant [Stage3d](../../../Stage3d/i18n/zh/README.md) es commuta entre la imatge estàtica i el llenç; el renderització de WebGPU es gestiona mitjançant [wgpu](../../../wgpu/i18n/zh/README.md), i quan el dispositiu no està disponible o s'activa la reducció de moviments, es mostra un SVG integrat.

El contenidor ha de declarar simultàniament `Stage3d` i `Logo3d`, amb el llenç com a primer element fill, i l'amplada del contenidor s'especifica mitjançant estils. El SVG de reserva es passa a [Stage3d](../../../Stage3d/i18n/zh/README.md) mitjançant un `import` de JS, i només s'instal·la quan el moviment està reduït, WebGPU no està disponible o es produeix un error.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Opcional: impulsa la marca verbal tridimensional de manera síncrona
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`:`host` és el contenidor amb llenç, i `companion` és un component acompanyant opcional (per exemple, [marca verbal tridimensional](../../../Word3d/i18n/zh/README.md)).
- Quan el logotip es passa de manera síncrona, el títol principal i la descripció comencen a escriure's alhora, i la línia de base buida s'allarga a mesura que avança l'escriptura. La capa base omple les diagonals al seu lloc; a continuació, s'eleven les làmines intermèdies, més baixes, i l'estructura superior buida, més alta, sense diagonals, després s'injecta el líquid de manera escalonada i es retorna sobre la capa base. Fes clic a la icona per tornar a reproduir-la. La durada total del text s'ajusta a `TITLE_DRAW` de la [taula de temps de l'animació](../../js/timing.js), sense canviar la velocitat d'entrada de la icona.
- Retorna una funció de desmuntament idempotent `unmount()`; en cridar-la, s'atura el cicle, es desacobla el punter i es lliberen els recursos de GPU.
