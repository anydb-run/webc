# Arwydd 3D ar dudalen flaen y wefan swyddogol

Yn cefnogi logo 3D gyda strocâu contor plat, llinellau adran groes, mewinsenyddio lliw hylifol haen seramig, estyniad craff-linell 3D, mewinsenyddio lliw hylifol wyneb prif, ac yn dilyn hynny glithiad croes i mewn, hofran neidio a chlicio i ailddarlenu. Yn newid rhwng ddelwedd statig a chanvas drwy [Stage3d](../../../Stage3d/i18n/zh/README.md), gyda darlenu WebGPU wedi'i gyrru gan [wgpu](../../../wgpu/i18n/zh/README.md); mae SVG mewnol yn cael ei dangos pan nad yw'r ddyfais ar gael neu pan fydd effeithiau symudiad lleihau wedi'u galluogi.

Mae angen datgan `Stage3d` a `Logo3d` ar y cynnennell gyda'r lliwfrwdf fel plentyn cyntaf, gan bennu lled y cynnennell trwy arddel. Mae'r SVG wrth-sut yn cael ei gludo drwy `import` JS i [Stage3d](../../../Stage3d/i18n/zh/README.md), dim ond pan fydd effeithiau dinamig yn cael eu lleihau, pan fo WebGPU ar gael ddim neu mewn gwall.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Dethol: cyrru'r arwydd gair 3D yn gydamserol
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: mae `host` yn gynulliad â chanfas, ac mae `companion` yn gydran gyfynghorol ddethol (er enghraifft [arwydd gair 3D](../../../Word3d/i18n/zh/README.md)).
- Pan fo'r logo'n cael ei gludo yn gyfoeth, mae'r teitl prif a'r crynodeb yn dechrau ysgrifennu ar yr un pryd, gan ganiatáu i'r llinell gyfeiriad gollwng ehangu wrth ysgrifennu. Mae'r drafft sail yn gorffen llinellau diogel yn ei leoliad, yna codi'r gwisg ganol is ac esgefn gollwng uchaf heb linellau diogel, yna mowynnu hylif ar amseroedd amgylchynol ac yn dychwysu i'r drafft sail. Cliciwch yr icon i ail-chwarae. Gellir addasu cyfanswm amser y testun yn `TITLE_DRAW` yn [rhestr amserlenni animeiddio](../../js/timing.js), heb newid cyflymder hedyn yr icon.
- Dychwela ffwythiant dadgysylltu `unmount()`; ar ôl ei alw, stopir y cylch, dadgysylltir cyfeiriaduron ac mae adnoddau GPU yn cael eu rhyddhau.
