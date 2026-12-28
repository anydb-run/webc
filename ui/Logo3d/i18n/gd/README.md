# Logo trì-thaobhach dachaigh làrach oifigeil

Tha e a' cur taic ris an sgrùbadh earrainn fhalamh, gearraidhean tarsainn sgrìobhte, teip leabhair porcealanach le dath lughda, sgaoileadh crìoch-fhaid 3D, dath lughda air an aghaidh phrìomh, agus comharra 3D le saileachadh snàthaithe, bannachadh fosglaidh is ath-chluich le cliog. Tro [Stage3d](../../../Stage3d/i18n/zh/README.md), thèid troimhe air eadar ìomhaigh staitigeach is cànas; stèidhichte air [wgpu](../../../wgpu/i18n/zh/README.md) airson renderadh WebGPU, nuair nach eil an inneal ri fhaotainn no nuair a tha buaidhean gluasaid laghte gnìomhach, chithear SVG togte.

Feumaidh an gomoig `Stage3d` is `Logo3d` a chomharrachadh aig an aon àm, an canvas mar a' chiad fho-eilimint, le leud a' ghomoig air a shuidheachadh tro stàilearan. Thairgsear an SVG cùlaig seach JS `import` do [Stage3d](../../../Stage3d/i18n/zh/README.md), agus cha cheangalaar e ach nuair a thèid gluasad lughdaichte a taghadh, nach eil WebGPU ri fhaighinn, no nuair a thachras mearachd.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Roghainneil: co-òrdanaich an teacsa trì-thaobhach
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`：`host` 's e còmhdach le canabhas a th' ann, agus `companion` 's e co-phàirt roghainneil a th' ann (mar eisimpleir, [teacsa trì-thaobhach](../../../Word3d/i18n/zh/README.md)).
- Nuair a thèid an siombal-facal a phas aig an aon àm, tòisicheas a' phrìomh-thiotal is an cur-ris a' tarraing aig an aon àm, is nì an loidhne-bhun fhalamh a' fàs fhad 's a tharraingeas e. Còmhla ris an dàn-eanch, lìonaidh e sreathan trasna air a dh'àite, an uair sin togaidh e an sliotachd mheadhanach nas ìsle is an craigneach guarail fhalamh nas àirde gun shreath trasna, agus an uair sin lìonadh leughaidh neo-chionnd, is tilleadh air an dàn-eanch. Briog air a' chomharra airson ath-rinneadh. Atharraichidhear a' mhòineachd iomlan a' teacsa ann an `TITLE_DRAW` ann an [clàr-ùine nan gluasadan](../../js/timing.js), gun atharrachadh air luaths a' chomharra a' sireadh a-steach.
- Thillidh e gnìomh dì-stàlaidh idempotent `unmount()`; às dèidh a ghairm, cuiridh e stad air a' chuairt, dì-cheangailidh e na comharran agus saoraidh e goireasan GPU.
