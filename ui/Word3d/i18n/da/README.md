# 3D-ordmærke synkroniseret med ikonet

Deler WebGPU-enhed, pegerinput og ramskift med det primære ikon. Wordmark og kortbeskrivelse tegnes synkroniseret stroke for stroke; først lægges diagonale hatcher på 2D-udkastet. Udkastet forbliver på plads, mens midterlagets spændingsstykke og den højere, tredimensionelle ramme løftes som hule skeletter, hvorefter væske langsomt fyldes med forskudte tidspunkter. Når de fysiske elementer falder tilbage på plads, falmer udkastet. Ved hover eller let tryk på en vilkårlig linje bevæger de to linjer sig i takt på samme position, og ikonet roterer tilsvarende.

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

På forældrekontaineren sættes kun `--hero-aspect` (sideforhold i visningsrammen). Wordmarks SVG-kilde importeres i JS via `?raw`, mens farveskema og linjebredde overgives via `theme`-parameteren; `--hero-word` bruges ikke længere. Layout for titel og kortbeskrivelse: [Hero](../../../Hero/i18n/zh/README.md).

- SVG-glyfkrav: Alle bogstaver indgår venstre mod højre i en fælles sti, de indre huller følger tæt på ydrekonturen, kun absolutte koordinater `M/L/H/V/Q/Z` bruges og stien lukkes, de horisontale områder overlapper ikke. Brug en tre-tons lodret gradient på 0%, 55%, 100%; den første `<use>` angiver ekstruderet tykkelse og sidevæggenes farve via `y`, den anden tegner glyffladen; farver
- Synchroniseringsfunktion `track(out, pose)`: skriver de i [skrifttegnparametre](../../../wgpu/draft/letter.js) definerede forskydninger og returnerer fremskridtet for [3D-beskrivelsen](../../../Text3d/i18n/zh/README.md) (0 til 1).
- [Formningsfremskridt](../../js/form.js) kalder som standard `form(out, t)`, hvor `t` er den samlede fremskridt fra 0 til 1. Når ikonet skal monteres eller demonteres, skal [monteringsfunktionen](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` samt `assembly(out, time, paper, written = 1)` kaldes. `assembly` returnerer `FORM`, som kan overføres direkte til introduktionen for synkroniseret skrivning; `written` angiver tidspunktet for færdig skrivning.
- `HATCH` styrer fremskridtet for underlagsdiagonalerne, `GAP` og `SPACER` styrer mellemrumsafstanden og injektionen i mellemlaget, `FRAME` styrer tykkelsen på den tomme ramme i øverste lag uden diagonaler, `FILL` styrer det primære væskeniveau og `LAYER` styrer afstanden mellem skriftfladen og underlaget. `CLEARANCE` i [projektionsparametre](../../js/projection.js) øger kun svævehøjden for hovedtitlen, målt i skrifthøjde.
- `SWEEP` styrer udbredelsen af foldninger. `PULL`, `DUST` og `CLOCK` styrer kræfter og partikler på ikonsiden og nulles ved hvile.
- Wordmark og den tredimensionelle kortbeskrivelse understøtter parallel initialisering; indsendelser stoppes, når parametrene er stabile. Ved deaktivering af dynamiske effekter, forladelse af visningsfeltet eller tab af enhed gendemmes de skjulte gliffer og den fulde kortbeskrivelse.
