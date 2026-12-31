# Comhartha 3D ar phríomhpháigh an láithreáin oifigiúil

Tacaítear le líniú cnámh phlána, gearrthrána trasghearrtha, léaslú dathaithe leachtach i sraitheanna ceirceácha, iarradh sreinge 3D, léaslú dathaithe leachtach ar an gcnap príomha, in amla le sileáil trasghearrtha isteach, éirghe frithsheasúcháin, agus athchluaiseacht ar bhrú ar chruth 3D. Le [Stage3d](../../../Stage3d/i18n/zh/README.md) déantar aistriú idir íomhá staidí agus cásán; tá bunús ar [wgpu](../../../wgpu/i18n/zh/README.md) ag an reabhrú WebGPU, agus taispeántar SVG indheach nuair nach bhfuil gléas ar fáil nó nuair a bhíonn éifeachtaí dinimici laghdaithe.

Ní mór don ghlac gine `Stage3d` agus `Logo3d` ag an am céanna, an chánon mar chéad in-éileamh, agus leithid an ghlac shonraithe trí stíl. Seachadhtar an SVG taobhair trí `import` JS i [Stage3d](../../../Stage3d/i18n/zh/README.md), agus ní chuirtear í ar an suíomh ach amháin nuair a bhíonn tionchar dinimiciúlag laghdaithe, nuair a bhíonn WebGPU ar fáil nach bhfuil ann, nó nuair a tharla earráid.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Roghnach: tiomáint an chomhartha litreacha tríthréitheach go comhsynchrónach
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`：is `host` cothán le cainbhás, agus `companion` comhpháirt ailt roghnach（m.sh. [comhartha litreacha tríthréitheach](../../../Word3d/i18n/zh/README.md)）。
- Nuair a sheachadtar an chomhartha-fhocal go comhcheangailte, togasar an tiotal príomha agus an tsuiméir ag an am céanna, agus síneann an líne bhunúsach fholán le scríobhacht. Leagann an dréacht línte coilíneacha ar a suíomh féin, ansin ardófar an pailéad meán-iarcheann níos luaide agus an fráma uachtarach folán níos airde gan línte coilíneacha, ansin cuirtear leacht le moill agus titear ar an dréacht arís. Brúigh an deilbín chun athchluaiseacht. Rialaítear fad iomlán an téacs i `TITLE_DRAW` sa [cláir ama anaimhiúna](../../js/timing.js), gan luas sreabhadh an deilbhín a athrú.
- Filleann an fheidhm `unmount()` idiompaiteach; nuair a ghlaoitear uirthi, stoppítear an luath, dí-chomhartaítear an pointéir agus scaoilaítear acmhainní GPU.
