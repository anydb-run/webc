# Alama ya Pima Tatu ya Ukurasa wa Nyumbani wa Tovuti Rasmi

Inaunga mchoro wa mzunguko wa mlengo, sehemu ya mstari wa mbawa, kuponya rangi ya tabaka la seramiki, kupataa mtandao wa 3D, kuponya rangi ya uso mkuu, pamoja na alama ya 3D ya kuingia kwa mbawa, kusimama baada ya kutandika na kucheza tena baada ya kubofya. Inabadilisha kati ya picha tuli na kanvasi kupitia [Stage3d](../../../Stage3d/i18n/zh/README.md), inendeshwa na [wgpu](../../../wgpu/i18n/zh/README.md) kwa kutumia WebGPU kwa utunzaji, inaonyesha SVG iliyo ndani wakati kifaa hakipatikani au athari za mvutano zimepunguzwa.

Kontena inahitaji kutangaza `Stage3d` na `Logo3d` kwa wakati mmoja, na canvas iwe kama kipengele cha kwanza cha mtoto, upana wa kontena ukibainishwa kupitia mtindo. SVG mbadala hupelekwa kupitia JS `import` kwenye [Stage3d](../../../Stage3d/i18n/zh/README.md), na huwekwa tu wakati madoido ya mwendo yamepunguzwa, WebGPU haipatikani, au kuna hitilafu.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Hiari: kuendesha wordmark ya 3D kwa usawa
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` ni kikao chenye canvas, `companion` ni vidhibiti ya hiari ya mshiriki (kwa mfano [wordmark ya 3D](../../../Word3d/i18n/zh/README.md)).
- Wakati alama ya maandishi inapoulizwa kwa kufanana, kichwa kuu na maelezo mfupi vinaanza kuandikwa kwa pamoja, mstari wa msingi wa tupu huongezeka uwekundu kwa kufuatana na uandikaji. Mchoro wa msingi hutengeneza mistari ya mteremko mahali pake, kisha hutanda gamba la kati salama na mzunguko wa juu wa tupu usioutilikana ulio juu zaidi, kisha hupiga kiwingu kikubwa kwa mzunguko tofauti na kurudi kwenye mchoro wa msingi. Bofya ikoni ili kucheza tena. Muda kamili wa maandishi hupimwa kwenye `TITLE_DRAW` katika [jadwali la animesheni](../../js/timing.js), kasi ya kuingia kwa ikoni hakuathiri.
- Inarudisha kazi ya kuondoya yenye usawa `unmount()`, baada ya kuitwa inasimamisha mzunguko, inatenga maelekezi na kutolea rasilimali za GPU.
