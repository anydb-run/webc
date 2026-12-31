# Triaxiana vortmarko sinkronigita kun la ikono

Kun la ĉefa ikono dividatas la WebGPU-aparato, la montrila enigo kaj la kadraciklo. La vortmarko kaj la priskribo sinkrone trahas strekon post streko: unue kovras la du-dimensian skizon per diagonaj linioj; la skizo restas en sia pozicio, dum la meza kuseneto kaj la pli alta supra spaca kadro leviĝas kiel malplenaj skeletoj, poste, en malsamigitaj momentoj, malrapide enfluiĝas likvo. Kiam la korpo revenas en lokon, la skizo elmalaperas. Surŝovante aŭ fajfe tuŝante ajnan vicon, ambaŭ vicoj en la sama pozicio onduĝas kune, kaj la ikono kliniĝas.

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

En la gepatra konteinero nur oni definas `--hero-aspect` (la larĝo-al-alto-proporcio de la vidkadraro). La SVG-fontkodo de la vortmarko importatas en JS tra `?raw`; la kolorpaletro kaj linilarĝo eniras per la `theme`-parametro. `--hero-word` ne plu uzatas. Por la maletiko de la titolo kaj priskribo, vidu [Hero](../../../Hero/i18n/zh/README.md).

- Postuloj por SVG-literformoj: ĉiuj literoj, de maldekstro dekstren, kunfandas en unu sama vojo; la glotaĵoj laŭas la eksterkonturon; nur absolutaj koordinatoj `M/L/H/V/Q/Z` estas uzataj kaj la vojo estas fermata; la horizontaj intervaloj ne superamas unu la alian. Uzu tricoloran vertikalan gradienton je 0%, 55% kaj 100%; la unua `<use>` specifas per `y` la preman dikon kaj la flankmurkoloron, la dua desegnas la literfacetojn; ĉiuj koloroj estas ses-ciferaj heksadecaj.
- Sinkroniga funkcio `track(out, pose)`: enskribas la de [literaj paramatroj](../../../wgpu/draft/letter.js) difinitan deklinon kaj revenigas la progreson de [spaca rezonsumo](../../../Text3d/i18n/zh/README.md) (de 0 ĝis 1).
- [Formadprogreso](../../js/form.js) defaŭte vokas `form(out, t)`, kie `t` estas la tuta progreso de 0 al 1. Kiam necesas sekvadi la muntadon aŭ demuntadon de la ikono, voku la [muntifunkcion](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` kaj `assembly(out, time, paper, written = 1)`. `assembly` revenas `FORM`; pasigante ĝin rekte al la enkonduko oni sinkronigas la skribadon. `written` indikas la momenton de skribkompliro.
- `HATCH` kontrolas la progreson de la oblikvaj linioj de la suba skizo, `GAP` kaj `SPACER` kontrolas la interspacon kaj la likvaĵo-enĵeton de la mezaj tenilskamoj, `FRAME` kontrolas la dikon de la sen-oblika maldena skelemo de la supra skamo, `FILL` kontrolas la ĉefan likvaĵosurfacon, `LAYER` kontrolas la diston inter la literfacio kaj la suba skizo. La `CLEARANCE` en la [projekciaj paramatroj](../../js/projection.js) nur plialtigas la ŝvovan altecon de la ĉefa titolo; la unuo estas literalto.
- `SWEEP` kontrolas la propagadon de la faldaj flankoj. `PULL`, `DUST` kaj `CLOCK` kontrolas la fortojn kaj la granulon sur la flanko proksima al la ikono; ili nuligas sin kiam stasjon.
- La vortmarko kaj la spaca priskribo subtenas paralelan iniciadon; post stabileco de la paramatroj, la sendado ĉesas. Kiam oni malŝaltas la dinamajn efikojn, forlasas la vidkadraron, aŭ perdas la aparaton, oni restauras la kaŝitajn glifojn kaj la plenan priskribon.
