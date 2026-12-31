# 3D na logo sa homepage ng opisyal na website

Suportado ang patag na pagkulay ng outline, diagonal na seksyon, keramikong layered na pagpupula ng kulay, paghikayat ng 3D wireframe, pagpupula ng kulay sa pangunahing ibabaw, at ang 3D na logo na may kasunod na diagonal na paglaan, pagpatalbog sa hover, at pag-click upang i-replay. Sa tulong ng [Stage3d](../../../Stage3d/i18n/zh/README.md), malilipat ang static image at canvas; ang WebGPU rendering ay nilalakbo sa [wgpu](../../../wgpu/i18n/zh/README.md), at ang built-in SVG ang ipapakita kapag hindi available ang device o aktibo ang reduced motion effect.

Ang container ay kailangang mag-declare nang sabay ng `Stage3d` at `Logo3d`, na may canvas bilang unang child element; ang width ng container ay tinutukoy gamit ang style. Ang fallback SVG ay ipinapasa sa pamamagitan ng JS `import` sa [Stage3d](../../../Stage3d/i18n/zh/README.md), at ma-mount lamang ito kapag may reduced motion effect, hindi available ang WebGPU, o may error.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Opsyonal: sabay na paganahin ang 3D na wordmark
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: ang `host` ay container na may canvas, at ang `companion` ay opsyonal na kasamang component (halimbawa, ang [3D na wordmark](../../../Word3d/i18n/zh/README.md)).
- Kapag sabay na ipinasok ang logo, ang main title at intro ay nagsisimulang isulat nang sabay, at ang hollow baseline ay lalong lumalawak habang isinusulat. Ang draft ay naglalagay ng diagonal lines sa orihinal na posisyon, pagkatapos ay naitataas ang mas mababang middle pad at ang mas mataas na hollow upper skeleton na walang diagonal lines, at ginagawang staggered ang pag-inject ng liquid bago bumalik sa draft. I-click ang icon para mag-replay. Ang kabuuang tagal ng teksto ay naa-adjust sa `TITLE_DRAW` sa [animation timeline](../../js/timing.js), at hindi binabago ang bilis ng pagpasok ng icon.
- Nagbabalik ng idempotent na unmount function na `unmount()`; pagkatapos tawagin, hihinto ang loop, i-uunbind ang pointer, at palalayain ang mga GPU resource.
