# Tridimensia emblemo de la ĉefpaĝo de la oficiala retejo

Subtenas tri-dimensian logon kun plata konturostreko, diagona tranĉaŭto, ceramika multajra likva kromado, tri-dimensia drata kadra etendo, kaj ĉefa faŝa likva kromado, sekve diagona enflugo, resprunga ŝvebo kaj relokado per klako. Per [Stage3d](../../../Stage3d/i18n/zh/README.md) ŝaltable inter statika bildo kaj kanvo, tra [wgpu](../../../wgpu/i18n/zh/README.md) movata WebGPU-randado; kiam la aparato nehaveblas aŭ reduktitaj movantaj efikoj estas aktivigitaj, montras enkonstruitan SVG-n.

La ujo devas samtempe deklari `Stage3d` kaj `Logo3d`, kaj uzi la kanvason kiel la unuan infan elementon; la larĝeco de la ujo estas indikata per stilo. La rezerva SVG estas alportata per JS `import` al [Stage3d](../../../Stage3d/i18n/zh/README.md), kaj estas montata nur kiam la dinamika efiko estas malplifortigita, WebGPU ne disponeblas, aŭ eraro okazas.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Elektige: sinkrone piloti la tridimensian tipmarkon
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` estas kontejnero kun kanvaso; `companion` estas elektige akompana komponento (ekz. [tridimensia tipmarko](../../../Word3d/i18n/zh/README.md)).
- Kiam la logotipo estas samtempe transdonata, la ĉefa titolo kaj la enkonduko komencas skribi samtempe, kaj la hola bazlinio etendiĝas laŭ la skribo. La skizo metas diagonajn liniojn en sia originala pozicio, poste la pli malalta meza interspaco kaj la pli alta hola supra skeleto sen diagonaj linioj leviĝas, sekve la likvo enfluas per ne samtempaj etapoj kaj revenas al la skizo. Klaku la ikonon por denove ludi. La totala daŭro de la teksto estas agordata en la `TITLE_DRAW` de [Animacia Tempotabelo](../../js/timing.js), kaj ne ŝanĝas la alflug-rapidecon de la ikono.
- Ritornas idempotentan malinstalan funkcion `unmount()`; post voko, ĝi ĉesigas la ciklon, maligas la punktorigojn kaj liberigas la GPU-riecojn.
