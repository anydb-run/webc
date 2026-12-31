# Marc gair tridimensiwn sy'n cydwedio â'r eicon

Mae'n rhannu ddyfais WebGPU, mewnforiad pwyntydd a dolen ffraem â'r prif eicon. Mae'r gair-ymrwys a'r crynodeb yn sychu llinellau trwydded yn gydamserol, gan osod llinellau croes ar gampfaen ddwyddimensiynol yn gyntaf; mae'r campfaen yn aros ar ei phos, ac mae'r gellwedd ganolig a'r ffram sbaerol uchaf yn cael eu hwyro'n glawr gan esgyn efelych, ac yna mae hylif yn cael ei hwyluo'n araf ar amseroedd amgylchynol. Pan fydd y gwrthrych yn ddroi at ei phos, mae'r campfaen yn diflannu. Ar hofran neu daro ar unrhyw linell, mae'r ddwy linell yn goddi a chodi gyda'i gilydd ar y man cyfannol, ac mae'r eicon yn plygu'n ôl.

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

Ar y cwningen rhiant, gosodwch `--hero-aspect` (cymhareb eangradd y ffiniad) dim ond. Mae ynnad SVG y gair-ymrwys yn cael ei fewnosod mewn JS drwy `?raw`, ac mae lliwiau a lled llinell yn cael eu hechdor drwy'r paramedr `theme`; ni chynhelir defnyddio `--hero-word` mwyach. Gweld [Hero](../../../Hero/i18n/zh/README.md) am ddeilio'r teitl a'r crynodeb.

- Gofynion gliff SVG: cyfunir pob llythyr o chwith i dde i un llwybr; dilynhir y cymharwr yn agos gan y contor allanol; defnyddir cyfesnrinnau absoliwtig `M/L/H/V/Q/Z` yn unig a chauer, heb orymdesteud llorweddol. Defnyddir graddiant fertigol tri lliw ar 0%, 55%, 100%; yn yr `<use>` cyntaf, defnyddir `y` i bennu trwch gwasg a lliw'r wal ochr, yn yr ail drawiad llunir wyneb y glif, gyda phob lliw mewn dechdegol chwe digid.
- Swyddogaeth gydynrydd `track(out, pose)`: ysgrifennu'r cyrchfyddau a ddiffinnir gan [paramedrau glif](../../../wgpu/draft/letter.js), ac yn dychwelyd cynnydd [darganfod 3D](../../../Text3d/i18n/zh/README.md) (0 i 1).
- [Syrfferydd ffurfio](../../js/form.js) Galwyd `form(out, t)` yn ddiofyn, lle mae `t` yn cynrychioli syrfferydd cyfanswm o 0 i 1. Pan fo angen dilyn icon wrth ei chodi neu ei ddatgodi, galwch [ffwythiannau cyllid](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` a `assembly(out, time, paper, written = 1)`. Dychwels `assembly` gwrthydd `FORM`; mae pasio hynny yn uniongyrchol at y cyflwyniad yn syncio ysgrifennu, ac mae `written` yn dynodi amser gorffen ysgrifennu.
- Mae `HATCH` yn rheoli cynnydd linellau gron ar y drafft sylfaenol, mae `GAP` a `SPACER` yn rheoli bwlch a'r ychwan yn y haen ganol, mae `FRAME` yn rheoli trwch y ffrâm gwag ar y haen uwch heb linellau gron, mae `FILL` yn rheoli prif lefel y llenwad, ac mae `LAYER` yn rheoli pellter rhwng wyneb y glif a'r drafft sylfaenol. Nid yw `CLEARANCE` ym [paramedrau taith](../../js/projection.js) ond yn cynyddu uchder fflosiog y teitl prif; yr uned yw uchder glif.
- `SWEEP` yn rheoli gwasgariad foldio. `PULL`, `DUST` a `CLOCK` yn rheoli grymoedd a gronynnau ar y ochr agos at yr icon; pan yn orwedd, mynnu'n sero.
- Mae'r gair-ymrwys a'r crynodeb sbaerol yn cefnogi dechrau cyfoes; ar ôl i'r paramedrau seibio, oewch y cyflwyniad; pan fydd effeithiau dyn yn cael eu diffodd, pan fydd gadael y ffiniad, neu pan fydd colli'r ddyfais
