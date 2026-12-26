# Logo 3D në faqen kryesore zylore

Mbështet rrjedhjen e konturit në plan, seksionin diagonal, injektimin lëngor të ngjyrës në ndërshtresat qeramike, thithjen e kornizës me tela 3D, injektimin lëngor të ngjyrës në faqen kryesore, si dhe hyrjen me prerje diagonale, lëvizjen me kthim në mbytje dhe riprodhimin me klikim të logon 3D. Përshkallëz midis imazhit statik dhe kanvasit nëpërmjet [Stage3d](../../../Stage3d/i18n/zh/README.md), me [wgpu](../../../wgpu/i18n/zh/README.md) që drejton renderizimin WebGPU; kur pajisja nuk është e disponueshme ose kur efektet e lëvizjes së reduktuar janë aktivizuar, shfaqet SVG e integruar.

Engrani duhet të deklarojë njëkohësisht `Stage3d` dhe `Logo3d`, me kanvasin si fëmijën e parë, dhe gjerësia e engranit përcaktohet përmes stileve. SVG rezervë kalohet te [Stage3d](../../../Stage3d/i18n/zh/README.md) përmes `import`-i të JS, dhe ngarkohet vetëm kur lëvizja është e zvogëluar, WebGPU nuk është e disponueshme ose ndodh një gabim.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Opsionale: drejton sinxhronisht emërtimin 3D
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` është kontenieri me canvas, `companion` është komponenti shoqërues i opsionuar (p.sh. [emërimi 3D](../../../Word3d/i18n/zh/README.md)).
- Nëse logotipi kalohet sinkronikisht, titulli kryesor dhe përshkrimi fillojnë të shkrihen njëkohësisht, vija bazë e zbrazët zgjatet me shkrimin. Shtresa bazë vendos vija diagonale në vendin e saj, më pas ngriten shtresa mesme më e ulët dhe skeleti i sipërm më i lartë i zbrazët pa diagonale, pastaj mbushen me lëng me kohëzvarritje dhe kthehen te shtresa bazë. Klikimi i ikonës e ripërsërit. Koha totale e tekstit rregullohet në `TITLE_DRAW` të [Tabelës kohore të animimit](../../js/timing.js), pa ndryshuar shpejtësinë e hyrjes së ikonës.
- Kthen funksionin e shkëmbimit idempotent `unmount()`; pas thirrjes, ndalon ciklin, çlidh treguesin dhe liron burimet e GPU-s.
