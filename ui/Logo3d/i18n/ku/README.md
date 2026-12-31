# Nîşana Sê-alî ya Rûpela Sereke ya Malperê

Destûrê dide rîzaqê hêlîsa rûyê, beşxeta qeraxê, dîqandina rengê vedû yê qatdarî yê seramîk, derxistina xêzkera sê-alî, dîqandina rengê vedû yê rûyê sereke, û dûv re têketina qeraxî, rawestana guherbar û dubarekirina bi klik a nîşana sê-alî. Bi [Stage3d](../../../Stage3d/i18n/zh/README.md) di navbera wêneyê statîk û qanevê de derbas bûn, li ser [wgpu](../../../wgpu/i18n/zh/README.md) nivîsandina WebGPU tê mezkirî, dema amûr tune be an bandorên dinamîk werin kêmkirin, SVG ya navxweyî tê nîşandan.

Qutî divê `Stage3d` û `Logo3d` bi hev re daxwaz bike û canvas wekî elementê zarokê yekem be; firehiya qutiyê bi şêweyê were diyarkirin. SVG-ya paşve bi JS `import` tê xistin [Stage3d](../../../Stage3d/i18n/zh/README.md) û tenê dema livîn kêm be, WebGPU neyê kar an xeletî derbas bibe, tê saz kirin.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Bijartî: bikişandina hevgirtî ya nîşana sê-alî
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`：`host` konteynera bi canvasê ye, `companion` jî beşa hevbirayî ya bijartî ye (mînak [Nîşana Sê-alî ya Xeta](../../../Word3d/i18n/zh/README.md)).
- Dema bi heman demê logoyê werin xistin, sernavê sereke û ravekirinê bi hev dest bi nivîsê dikin û xeta bingeha vala bi nivîsê re dirêj dibe. Paşxan li cihê xwe xetên xêz belav dike, paşê spacer-ê navîn ê kurtir û skeleta jorîn a vala, bê xeta xêz, ê bilindtir hûr dibe, paşê bi berawirdî şilav tê vebûrîn û dîseri dikeve ser paşxanê. Bi lêtina îkoyekê ji nû ve tê lêxwîn. Dema giştî ya nivîsê di `TITLE_DRAW` di [plana dema livînê](../../js/timing.js) de tê guhertin, leza têketina îkoyê nayê guhertin.
- Fonksiyona derxistinê ya hîdatîd `unmount()` vedigerîne; piştî dawî demarê radike, nîşanderan ji hev vediqetîne û çavkaniyên GPU-ya serbest dike.
