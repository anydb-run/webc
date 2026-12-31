# Driedimensionele woordmerkie gesinkroniseer met die ikoon

Deel die WebGPU-toestel, wyser-invoer en raamsiklus met die hoofikoon. Die woormerk en die opsomming word geluidelik lyn vir lyn geteken: eers word diagonale lyne op die tweedimensionele ontwerp uitgelê; die ontwerp bly op sy plek, terwyl die middelste dop en die hoër boonste driedimensionele raam as 'n hol raamwerk opgelig word, waarna 'n vertraagde, gestaafde vulling plaasvind. Wanneer die voorwerpe weer op hul oorspronklike posisies terugval, verdoof die ontwerp. Wanneer oor enige lyn beweeg of daarop getik word, beweeg die ooreenkommende posisies in beide lyne saam, en die ikoon kantel saam.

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

Stel slegs `--hero-aspect` (breedte-terhoogteverhouding van die sigraam) op die ouerhouer op. Die woormerk-SVG-bron word deur `?raw` in JS ingegee; kleure en lyndiktes word via die `theme`-parameter oorgedra, en `--hero-word` word nie meer gebruik nie. Sien [Hero](../../../Hero/i18n/zh/README.md) vir die titel- en opsommingopstelling.

- SVG-glyfvereistes: alle letters word van links na regs in dieselfde pad saamgevoeg, letterholtes volg direk op die buitenste kontoer, gebruik slegs absolute koördinate `M/L/H/V/Q/Z` en sluit die pad, en die horisontale strekke oorvleuel nie. Gebruik 'n vertikale drie-kleur-gradiënt met 0%, 55% en 100%; die eerste `<use>` gebruik `y` om die uitstootdikte en sywandkleur te spesifiseer, die tweede teken die letteroppervlak, en alle kleure gebruik ses-syfer-heksadesimaal.
- Sinsink-funksie `track(out, pose)`: skryf die verplasing wat deur die [letterparameter](../../../wgpu/draft/letter.js) gedefinieer word, en retourneer die vordering van die [3D-opsomming](../../../Text3d/i18n/zh/README.md) (0 tot 1).
- [Vormingsvordering](../../js/form.js) roep by verstek `form(out, t)` aan, waar `t` die totale vordering van 0 tot 1 is. Wanneer dit die montering of demontage van die ikoon moet volg, roep die [monteerfunksies](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` en `assembly(out, time, paper, written = 1)` aan. `assembly` gee `FORM` terug; gee dit direk aan die oorsig deur om sinchronies te skryf, en `written` spesifiseer die tydstip waarop die skryfwerk voltooi is.
- `HATCH` beheer die skuinslynvordering van die baslaag, `GAP` en `SPACER` beheer die tusselaafskotafstand en vulling, `FRAME` beheer die hol skeletdikte van die skuinslynlose boonste laag, `FILL` beheer die hoofvloeistofvlak, en `LAYER` beheer die afstand tussen die lettervlak en die baslaag. `CLEARANCE` in die [projeksieparameter](../../js/projection.js) verhoog slegs die skweefhoogte van die hoofopskrif, met letterhoogte as eenheid.
- `SWEEP` beheer die voortplanting van vouvlakke. `PULL`, `DUST` en `CLOCK` beheer die kragte en deeltjies aan die kant naby die ikoon, en val na nul wanneer dit stilstaan.
- Die woormerk en die driedimensionele opsomming ondersteun parallelle inicialisering; nadat die parameters gestabiliseer het, word inskikking gestaak. Wanneer dinamiese effekte afgeskakel word, buite die sigraam beweeg word of die toestel verlore gaan, word die verbergde glikewe en die volledige opsomming herstel.
