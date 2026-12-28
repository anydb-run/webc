# Nuru ya herufu ya pima-tatu inayolingana na amini

Inashiriki kifaa cha WebGPU, ingizo la ndexi na mzunguko wa fremu na ikoni kuu. Neno na maelezo huaora mstari kwa mstari kwa pamoja, kwanza kupanga mistari ya mbawa kwenye mchoro wa 2D; mchoro unabaki mahali pake, sehemu ya kati na fremu ya 3D iliyo juu zaidi huzamishwa kwa fremu tufe, kisha kuvalizwa polepole kwa mpangilio. Vitu vinaporudi mahali pake, mchoro hutowa. Unapoweka ndexi au kubofya mstari wowote, mistari miwili mahali pamoja inatetemeka, na ikoni inachunguka.

```pug
.HeroRow
  .Stage3d.Logo3d.HeroMark(aria-hidden="true")
    canvas
  .H1
    h1.Stage3d.Word3d
      canvas(aria-hidden="true")
      span WebC
    .Brief= t.brief
```

```js
import word_svg from '../../ui/Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../ui/Logo3d/js/const.js'

const unmount = Logo3d(mark, Word3d(track, word_svg, WORD_THEME))
```

Kwenye hifadhi ya mzazi, weka `--hero-aspect` (uwiano wa upana na urefu wa dirisha) tu. Chanzo cha SVG cha neno huingizwa kwenye JS kupitia `?raw`, rangi na uzito wa mstari huzinduliwa kupitia kigezo cha `theme`, na `--hero-word` haitumiki tena. Mpangilio wa kichwa na maelezo unapatikana [Hero](../../../Hero/i18n/zh/README.md).

- Mahitaji ya herufi ya SVG: hurufi zote zikiunganishwa kushoto hadi kulia kwenye njia moja, sehemu ya ndani ya herufi inafuata karibu mshambulizi wa nje, tumia mahali halisi `M/L/H/V/Q/Z` tu na ufungwe, eneo la kimwendo halizigongani. Tumia ubadiliko wa rangi tatu kutoka juu hadi chini 0%, 55%, 100%; matumizi ya kwanza ya `<use>` weka `y` ili kuteleza unavu na rangi ya ukuta wa pembe, matumizi ya pili yachore uso wa herufi, rangi zote ziwe katika heksadesimali ya herufi sita.
- Kidato cha usawazishaji `track(out, pose)`: huandika mabadiliko ya nafasi yaliyobainishwa katika [vigezo vya herufi](../../../wgpu/draft/letter.js), hurudi maendeleo ya [muhtasari wa 3D](../../../Text3d/i18n/zh/README.md) (0 hadi 1).
- [Maendeleo ya Uundaji](../../js/form.js) kwa kawaida huita `form(out, t)`, ambapo `t` ni maendeleo ya jumla kutoka 0 hadi 1. Unapohitaji kufuata kuunganisha au kuvunja ikoni, ita [funti za usanifu](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` na `assembly(out, time, paper, written = 1)`. `assembly` inarudisha `FORM`, ambayo inaweza kupelekwa moja kwa moja kwenye maelezo ya kifupi ili kuendeleza uandishi kwa wakati mmoja; `written` huweka wakati ambapo uandishi unakamilika.
- `HATCH` inayodhibiti maendeleo ya mistari ya mwinuko ya msingi, `GAP` na `SPACER` zinadhibiti umbali kati ya visukuzi vya kiwango cha kati na kuingiza, `FRAME` inadhibiti unene wa muundo uliotoka na mistari ya mwinuko ya kiwango cha juu, `FILL` inadhibiti kiwango cha kundi kuu, `LAYER` inadhibiti umbali kati ya uso wa herufi na msingi. `CLEARANCE` katika [vigezo vya mchoro](../../js/projection.js) huongeza tu urefu wa kutulia wa kichwa kuu, kipimo ni urefu wa herufi.
- `SWEEP` hushughulikia msambazo wa mshuko. `PULL`, `DUST` na `CLOCK` hushughulikia nguvu na chembe kwenye upu uko karibu na ishara, zikizunguka hadi sifuri wakati wa utulivu.
- Neno na maelezo ya 3D hufanya uanzisho kwa pamoja; baada ya vigezo kustahimili, kutuma huringika; unapofuta athari za kina, kuondoka dirishani au kifaa kutoweka, herufi zilizofichwa na maelezo kamili hurejeshwa.
