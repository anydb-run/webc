# 3D Wordmark na Nakasinkron sa Icon

Nakabahagi ito sa pangunahing icon ng WebGPU device, pointer input, at frame loop. Sabay na iginuguhit nang paisa-isang stroke ang wordmark at intro, na unang naglalagay ng mga diagonal na linya sa 2D na draft; nananatili ang draft sa puwesto nito, itinataas ang middle-layer spacer at ang mas mataas na upper-layer 3D frame bilang hollow skeleton, pagkatapos ay dahan-dahang ipinapasok ang likido nang staggered. Kapag bumalik na sa puwesto ang solid, nagfa-fade out ang draft. Kapag nag-hover o nag-tap sa alinmang linya, sabay na tumataas-bumababa ang parehong posisyon ng dalawang linya, at bahagyang lumilihis ang icon kasabay nito.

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

Sa parent container, itakda lamang ang `--hero-aspect` (aspect ratio ng view frame). Ang SVG source code ng wordmark ay ini-import sa JS sa pamamagitan ng `?raw`; ang color scheme at line width ay ipinapasa sa `theme` parameter, at hindi na ginagamit ang `--hero-word`. Para sa layout ng title at intro, tingnan ang [Hero](../../../Hero/i18n/zh/README.md).

- Mga kinakailangan ng SVG glyph: ang lahat ng letra ay isinasama sa isang path mula kaliwa patungo kanan, ang counter ay malapit na sumusunod sa outer contour, gamitin lamang ang absolute coordinates `M/L/H/V/Q/Z` at pagsasara, ang horizontal range ay hindi magkakapagtaluktok. Gumamit ng three-color vertical gradient sa 0%, 55%, 100%; sa unang `<use>`, itukoy ang extrusion thickness at side wall color gamit ang `y`, ang pangalawa ay ginagamit para sa letter face, at lahat ng kulay ay six-digit hexadecimal.
- Pang-synchronize na function `track(out, pose)`: isusulat ang offset na tinutukoy ng [parameter ng tatak ng letra](../../../wgpu/draft/letter.js), ibinabalik ang progreso ng [3D na oryentasyon](../../../Text3d/i18n/zh/README.md) (0 hanggang 1).
- Ang [progreso ng pagbubuo](../../js/form.js) ay sa default tinatawag ang `form(out, t)`, kung saan ang `t` ay kabuuang progreso mula 0 hanggang 1. Kapag kailanganing sundin ang pagsasama o paghihiwalay ng icon, tinatawag ang [function sa pagsasama](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` at `assembly(out, time, paper, face, written = 1)`. Ang `assembly` ay ibinabalik ang `FORM`, na direct na pasihin sa oryentasyon para sa synchronized na pagsulat; ang `written` ay tumutukoy sa oras ng pagtapos ng pagsulat.
- Ang `HATCH` ay tumutukoy sa progreso ng mga diagonal na guhit sa draft; ang `GAP` at `SPACER` ay tumutukoy sa spacing ng spacer sa gitnang layer at ang pagsasaklaw ng likido; ang `FRAME` ay tumutukoy sa kapal ng hollow na frame ng upper layer na walang diagonal; ang `FILL` ay tumutukoy sa pangunahing likido surface; at ang `LAYER` ay tumutukoy sa distansya ng letra at draft. Ang `CLEARANCE` sa [parameter ng projection](../../js/projection.js) ay nagdadagdag lamang ng floating height ng pangunahing title, yunit nito ay height ng letra.
- `SWEEP` ay nagsasarado sa fold propagation. Ang `PULL`, `DUST`, at `CLOCK` ay nagsasarado sa force at particle sa gilid na malapit sa icon; kapag naka-rest, zero ang mga ito.
- Sumusuporta ang wordmark at 3D na intro sa parallel initialization; kapag stable na ang mga parameter, ititigil na ang pag-submit; kapag pinatay ang dynamic effects, umalis sa viewport, o nawala ang device, ibabalik ang nakatagong glyph at ang kumpletong intro.
