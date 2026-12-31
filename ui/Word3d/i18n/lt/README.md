# Su piktograma sinchronizuotas erdvinis logotipas

Naudotas pagrindinio ženklo WebGPU įrenginys, rodiklio įvestis ir kadro ciklas. Logotipas ir apibūdinimas sinchroniškai piešiami bruožas po bruožo; pirma 2D fone išdėstomos įstrižos linijos, fonas lieka vietoje, o vidurinis plotukas ir aukštesnis viršutinis 3D rėmas pakeliami tuščia karkasu, po to su laipsniavimu lėtai įpilama skysčio. Kai vientisa dalis vėl nukrenta į savo vietą, fonas išblunka. Užvedus pelės žymenį ant bet kurios eilutės arba ją palietus, abi eilutės toje pačioje vietoje kartu banguoja, o ženklas atitinkamai pasuka.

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

Tėvinėje konteineryje nustatoma tik `--hero-aspect` (kadro pločio ir aukščio santykis). Logotipo SVG šaltinio kodas per `?raw` importuojamas į JS, o spalvų schema ir linijos plotis perduodami per `theme` parametrą, `--hero-word` nebe naudojamas. Antraštės ir apibūdinimo išdėstymą – žr. [Hero](../../../Hero/i18n/zh/README.md).

- SVG glifų reikalavimai: visos raidės iš kairės į dešinę sujungiamos į vieną kelią, raidžių ertmės iškart po išoriniu kontūru, naudojamos tik absoliučios koordinatės `M/L/H/V/Q/Z` ir kelias uždaromas, horizontalūs intervalai nepersidengia. Naudojamas trijų spalvų vertikalus gradientas 0 %, 55 %, 100 %; pirmasis `<use>` su `y` nurodo išspaudimo storį ir šoninės sienelės spalvą, antrasis nupiešia raidžių paviršių, visos spalvos nurodomos šešių skaitmenų šešioliktainiu formatu.
- Sinchronizavimo funkcija `track(out, pose)`: įrašo [raidės parametrų](../../../wgpu/draft/letter.js) apibrėžtus poslinkius ir grąžina [erdvinės apžvalgos](../../../Text3d/i18n/zh/README.md) progresą (nuo 0 iki 1).
- [Formavimo progresas](../../js/form.js) pagal nutykimą kviečia `form(out, t)`, kur `t` – bendras progresas nuo 0 iki 1. Jei reikia sekti piktogramos surinkimą ar išmontavimą, kviečiamos [surinkimo funkcijos](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` ir `assembly(out, time, paper, written = 1)`. `assembly` grąžina `FORM`, kurią tiesiogiai perdavus aprašymui užtikrinamas sinchronizuotas rašymas, o `written` nurodo užbaigimo momentą.
- `HATCH` valdo juodraščio įstrižų linijų progresą, `GAP` ir `SPACER` valdo vidutinio sluoksnio tarpiklio atstumą ir skysčio pilašymą, `FRAME` valdo be įstrižų viršutinio sluoksnio tuščiavidurio šūklio storį, `FILL` valdo pagrindinio skysčio lygį, o `LAYER` valdo raidės paviršiaus ir juodraščio atstumą. [Projekcijos parametrų](../../js/projection.js) `CLEARANCE` tik didina pagrindinio pavadinimo pakabos aukštį; matavimo vienetas – raidės aukštis.
- `SWEEP` valdo lankstymo plitimą. `PULL`, `DUST` ir `CLOCK` valdo jėgas ir daleles piktogramos pusėje; ilsėdamasis atgaunamas į nulinę reikšmę.
- Logotipas ir erdvinis apibūdinimas palaiko lygiagrečią inicializaciją; parametrams pasiekus stabilumą nustoja pateikti atnaujinimus. Išjungus dinaminį efektą, išeinant iš matmenų lango arba praradus įrenginį, atstatomi paslėpti glifai ir pilnas apibūdinimas.
