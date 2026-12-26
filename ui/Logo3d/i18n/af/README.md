# 3D-logo op die amptelike webwerf-voorblad

Ondersteun vlakke omtrekontlyn, skuinse deursnee, keramiese meerlaagse vloeistofkleuring, driedimensionele draadraam-uitrekking, hoofvlak-vloeistofkleuring, asook die daaropvolgende skuinse in-vlieg, terugstuitering op hover en kliek-herhaal vir die driedimensionele logo. Wissel tussen statiese beelde en die canvas met [Stage3d](../../../Stage3d/i18n/zh/README.md), aangedryf deur [wgpu](../../../wgpu/i18n/zh/README.md) vir WebGPU-weergawe; as die toerusting nie beskikbaar is nie of verminderde bewegingseffekte geaktiveer is, word die ingeboude SVG vertoon.

Die houer moet `Stage3d` en `Logo3d` gelyktyd verklaar met die houtsnee as eerste kind-element, en die houerbreedte word via styllesse gespesifiseer. Die terugval-SVG word via JS-`import` na [Stage3d](../../../Stage3d/i18n/zh/README.md) oorgedra en slegs gemonteer wanneer dinamiese effekte verminder word, WebGPU onbeskikbaar is of 'n fout optree.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Fakultatief: stereomerk sinchronies gedrewe
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`：`host` is 'n houer met 'n skuifbord, `companion` is 'n fakultatiewe bykomende komponent (bv. [stereomerk](../../../Word3d/i18n/zh/README.md)).
- Wanneer die letterteken gelyktyd oorgedra word, begin die hooftekst en die beskrywing gelyktyd skryf, en die hol basislyn verleng saam met die skryf. Die onderliggende skets lê skuinslyne in die oorspronklike posisie neer, en verhef dan die korter middelvlak-vetpak en die hoër, skuinsloose hol boonste skelet, gevolg deur gestaferde vloeistofinspuiting en terugkeer na die onderliggende skets. Kliek die ikoon om te herspeel. Die totale skryfduur word in `TITLE_DRAW` van die [animasietydtafel](../../js/timing.js) verstel en verander nie die ikoon-vliegingspoed nie.
- Gee 'n idempotente onkoppel-funksie `unmount()` terug; na aanroep word die lus gestop, die wyser ontbind en GPU-bronne vrygestel.
