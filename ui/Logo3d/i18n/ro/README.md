# Logo tridimensional de pe pagina principală a site-ului

Supportă contur în plan, secțiune oblică, injecție lichidă de culoare în interstrat ceramic, extruziune a scheletului 3D, injecție lichidă de culoare pe fața principală, precum și siglă 3D cu intrare oblică, hover cu revenire elastică și redare la clic. Comută între imaginea statică și pânză prin [Stage3d](../../../Stage3d/i18n/zh/README.md), randare WebGPU prin [wgpu](../../../wgpu/i18n/zh/README.md); când dispozitivul nu este disponibil sau efectele dinamice sunt reduse, se afișează SVG-ul încorporat.

Continerul trebuie să declare simultan `Stage3d` și `Logo3d`, cu canvas-ul ca prim element fiu, iar lățimea containerului se specifică prin stil. SVG-ul de rezervă este transmis prin `import` JS în [Stage3d](../../../Stage3d/i18n/zh/README.md) și se montează doar când mișcarea redusă este activată, WebGPU nu este disponibil sau apare o eroare.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Opțional: animare sincronă a logotipului tridimensional
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` este containerul cu canvas, `companion` este un component companion opțional (de exemplu [logotip tridimensional](../../../Word3d/i18n/zh/README.md)).
- Când wordmark-ul este transmis sincron, titlul principal și subtitlul încep scrierea simultan, iar linia de bază goală se prelungеște pe măsură ce se scrie. Substratul trasează diagonele pe loc, apoi se ridică garnitura intermediară mai scurtă și scheletul superior, mai înalt, goal și fără diagone, urmate de injectarea lichidului în mod escalonat și așezarea înapoi pe substrat. Clic pe pictogramă pentru a repeta. Durata totală a textului se ajustează în `TITLE_DRAW` din [planul temporal de animație](../../js/timing.js), fără a modifica viteza de intrare a pictogramei.
- Returnă o funcție de dezinstalare idempotentă `unmount()`; apelarea acesteia oprește bucla, dezleagă pointerii și eliberează resursele GPU.
