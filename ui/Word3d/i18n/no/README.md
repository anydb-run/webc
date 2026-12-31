# Tre-dimensjonalt ordmerke i synk med ikonet

Deles WebGPU-enhet, pekerinndata og rammesyvklus med hovedikonet. Merket og beskrivelsen tegnes synkront strek for strek – først med diagonale streker på et todimensjonalt utkast; utkastet holdes på plass, mens mellomliggende pakning og den høyere tredimensjonale rammen over løftes som hule skjeletter, før en stegvis, langsom væskefylling følger. Når elementene faller tilbake på plass, fades utkastet ut. Ved peke eller lett trykk på en rad beveger to rader på samme posisjon seg sammen opp og ned, og ikonet vris seg i takt.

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

Sett kun `--hero-aspect` (viewbox-bredde-høyde-forhold) på foreldrekontaineren. Merkets SVG-kildekode importeres i JS via `?raw`, fargeskjema og strelinde angis via `theme`-parameteren, og `--hero-word` brukes ikke lenger. Se [Hero](../../../Hero/i18n/zh/README.md) for tittel- og beskrivelsesoppsett.

- SVG-glyfkrav: alle bokstaver fra venstre til høyre slås sammen i én sti, glyfåpninger følger tett den ytre konturen, kun absolute koordinater `M/L/H/V/Q/Z` brukes og stien lukkes, horisontale områder overlapper ikke. Bruk trefarget vertikal gradient ved 0 %, 55 % og 100 %; første `<use>` angir kompresjonstykkelse og sideveggfarge med `y`, andre tegner glyfflaten, alle farger i seks-sifret heksadesimal.
- Synkroniseringsfunksjon `track(out, pose)`: skriver inn forskyvningen definert i [skriftparametrer](../../../wgpu/draft/letter.js) og returnerer fremdriften for [3D-introduksjonen](../../../Text3d/i18n/zh/README.md) (fra 0 til 1).
- [Fremskritt i formgiving](../../js/form.js) kaller som standard `form(out, t)`, der `t` er den totale fremskrittet fra 0 til 1. Når du skal følge monteringen eller demonteringen av ikonet, kaller du [monteringsfunksjonene](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` og `assembly(out, time, paper, written = 1)`. `assembly` returnerer `FORM`, som kan sendes direkte til introen for å synkronisere skriving. `written` angir tidspunktet for fullført skriving.
- `HATCH` styrer fremdriften for diagonale streker på underlaget, `GAP` og `SPACER` styrer avstanden mellom distansele i mellomlaget og væskepåfyll, `FRAME` styrer tykkelsen på det hule rammevervet i det øverste laget uten diagonale streker, `FILL` styrer hovedvækenivået, og `LAYER` styrer avstanden mellom skriftflaten og underlaget. `CLEARANCE` i [projeksjonsparametrene](../../js/projection.js) øker kun svevehoejden for hovedtittelen, målt i bokstavehøyder.
- `SWEEP` styrer utbredelsen av foldene. `PULL`, `DUST` og `CLOCK` styrer krefter og partikkler på den siden av ikonet, og nullstilles ved hvile.
- Merket og den tredimensjonale beskrivelsen støtter parallellinisialisering, og innsending stoppes når parameterne er stabile; når dynamiske effekter er avslått, visningsområdet forlates, eller enheten går tapt, gjenopprettes de skjulte glyfene og den fullstendige beskrivelsen.
