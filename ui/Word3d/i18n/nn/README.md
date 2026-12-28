# Tredimensjonalt skriftmerke synkronisert med ikonet

Delar WebGPU-enhet, peikarinngang og rammesløyfe med hovudikonet. Skrivmerket og kortomslaget vert teikna synkront, strek for strek: først vert diagonale linjer lagt på det todimensjonale underlaget; underlaget ligg på plass, medan mellomlaget og det høgare tredimensjonale rammevernet på øvste lag løftast opp som eit tomt skjelett, deretter vert det fylt langsame med væske i forskotne fasar. Når solidene fell tilbake på opphavleg plass, fade underlaget ut. Sveip over eller lett på kva som helst linje — same posisjon i begge linjene svingar saman, og ikonet roterer i takt.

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

Set berre `--hero-aspect` (vidde–høgd-forhold i visingsfeltet) på foreldrekontaineren. Skrivmerkets SVG-kjeldekode vert importert i JS via `?raw`; fargar og strekbreidde vert overvia `theme`-parameteren, og `--hero-word` er ikkje lenger i bruk. Setjing av overskrift og kortomslag: sjå [Hero](../../../Hero/i18n/zh/README.md).

- Krav til SVG-glyfer: Alle bokstavar samlast frå venstre til høgre i éin og same bane, konterane følgjer tett på ytre kontur, berre absolutte koordinatar `M/L/H/V/Q/Z` med lukne, horisontale områda utan overlap. Bruk vertikal gradient i tre fargar (0 %, 55 %, 100 %); første `<use>` bruker `y` for utstrykkingstjukkelse og sideveggfarge, andre teiknar fronten, alle fargar i seks-sifra heksadesimalt.
- Synkronfunksjonen `track(out, pose)`: skriv inn forskyvinga som er definert i [bokstavparametrane](../../../wgpu/draft/letter.js), og returnerer framdrifta for [den tredimensjonale introduksjonen](../../../Text3d/i18n/zh/README.md) (0 til 1).
- [Fasongsfremskritt](../../js/form.js) kallar opp som standard `form(out, t)`, der `t` er det totale fremskriddet frå 0 til 1. Når ein skal følgje med montering eller demontering av ikon, kallar ein opp [monteringsfunksjonane](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` og `assembly(out, time, paper, written = 1)`. `assembly` returnerer `FORM`, som kan rett overleverast til innleiinga for å synkronisere skrivinga. `written` angir tidspunktet då skrivinga er ferdig.
- `HATCH` styrer framdrifta for skrålinjene i grunnlaget, `GAP` og `SPACER` styrer avstanden og væskefyllinga for mellomlegga i mellomlaget, `FRAME` styrer tjukkleiken på den holle ramma i det øvste laget utan skrålinjer, `FILL` styrer hovudvæskenivået, og `LAYER` styrer avstanden mellom bokstavflata og grunnlaget. `CLEARANCE` i [projeksjonsparametrane](../../js/projection.js) aukar berre svevehøgda til hovudtittelen, målt i bokstavhøgd.
- `SWEEP` styrer spreiinga av faldar. `PULL`, `DUST` og `CLOCK` styrer krefter og partiklar på sida nær ikonet; dei går mot null når alt er i ro.
- Skrivmerket og det tredimensjonale kortomslaget støttar parallell initiering; etter at parameterane har stabilisert, stansar ein innsendinga. Slår ein av dynamiske effektar, forlar visingsfeltet eller mister ein enheten, fell systemet tilbake til dei skjulte glyphane og det fullstendige kortomslaget.
