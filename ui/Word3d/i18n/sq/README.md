# Fjalori 3D i sinkronizuar me ikonën

Ndahet me ikonën kryesore pajisjen WebGPU, hyrjen e treguesit dhe ciklin e kornizave. Logotipi dhe përshkrimi vizatohen sinkronisht, tërheqje-për-tërheqje: fillimisht mbi skicën 2D të poshtme ndizen linjat diagonale; skica mbetet në vend, ndërsa rrësha mesme dhe korniza e sipërme me lartësi të shtuar ngriten si skelet i boshtë, pastaj mbushen ngadalë me lëng, me zhvendosje kohore. Kur objektet trezërvarese kthehen në vendin e tyre, skica zbehet. Kalimi me tregues ose prekuarja e ndonjë rreshti bën që dy rreshtat të valëzojnë bashkë në pikat përputhëse, ndërsa ikona rrotullohet përkatësisht.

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

Tek kontejneri prind përcakto vetëm `--hero-aspect` (raporti i gjerësisë me lartësinë e dritares). Kodi burimor SVG i logotipit importohet në JS përmes `?raw`, ngjyrat dhe gjerësia e vijave përcillen përmes parametrin `theme`, nuk përdoret më `--hero-word`. Për formatimin e titullit dhe përshkrimit, shiko [Hero](../../../Hero/i18n/zh/README.md).

- Kërkesa për shkronjat SVG: të gjitha shkronjat bashkohen nga e majta në të djathtë në të njëjtën rrugë, hapësirat e brendshme ndjekin ngusht konturin e jashtëm, përdoren vetëm koordinatet absolutë `M/L/H/V/Q/Z` me mbyllje, gamet horizontale nuk mbivendosen. Përdoret gradient vertikal me tre ngjyra në 0%, 55%, 100%; në përdorimin e parë `<use>`, `y` përcakton trashinë e shtypur dhe ngjyrën e faqes anësore, i dyti e renderon faqen e shkronjës, ngjyrat përdoren gjithmonë me gjashtë shifra gjashtëmbëdhjetëshe.
- Funkcia e sinkronizimit `track(out, pose)`: shkruan ofsetat të përcaktuara nga [Parametrat e shenjave](../../../wgpu/draft/letter.js) dhe kthen progresin e [Përmbledhjes hapërrapërore](../../../Text3d/i18n/zh/README.md) (nga 0 në 1).
- [Progresi i formimit](../../js/form.js) thërrellet në mënyrë të paracaktuar si `form(out, t)`, ku `t` është progresi total nga 0 në 1. Kur kërkohet ndjekja e montimit ose demontimit të ikonave, thirrni [Funkcionet e montimit](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` dhe `assembly(out, time, paper, face, written = 1)`. `assembly` kthen `FORM`, i cili kalohet drejtpërdrejt te përmbledhja për sinkronizim të shkrimit, ndërsa `written` cakton momentin e përfundimit të shkrimit.
- `HATCH` kontrollon progresin e vijave të pjerrëta të bazës, `GAP` dhe `SPACER` kontrollojnë hapësirën e shimeve të shtresës mesme dhe injektimin e lëngut, `FRAME` kontrollon trashësinë e skeletit të zbrazët të shtresës së sipërme pa vijat e pjerrëta, `FILL` kontrollon sipërfaqen kryesore të lëngut, `LAYER` kontrollon distancën mes sipërfaqes së shenjave dhe bazës. Në [Parametrat e projekcionit](../../js/projection.js), `CLEARANCE` shton vetëm lartësinë e ngrenjes së titullit kryesor, e matur me lartësinë e shenjave.
- `SWEEP` kontrollon përhapjen e thyerjeve të fales. `PULL`, `DUST` dhe `CLOCK` kontrollojnë forcat dhe grimcat në anën e afërt me ikonën; në gjendje qetësie, rikthehen në zero.
- Logotipi dhe përshkrimi 3D mbështesin inicializim paralel; pas stabilizimit të parametrave ndalet dërgimi; kur efektet dinamiko çaktivizohen, kur lëshohet dritarja e shikimit ose kur humbet pajisja, rikthehen glijfet e fshehur dhe përshkrimi i plotë.
