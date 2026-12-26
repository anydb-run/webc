# Treutig logotypi synkroniserad med ikonen

Använder samma WebGPU-enhet, pekarpunktsinput och bildrättningsloop som huvudikonen. Logotyp och beskrivning ritas stegvis i synk; först lägs diagonala hatchlinjer på det tvådimensionella utkastet. Utkastet förblir på plats, medan mellanskiktets utfyllning och det högre övre 3D-ramverket lyfts upp som en tom ram, varefter vätska injiceras långsamt med förskjutna tider. När det fasta objektet återvänder till sin ursprungsposition bleks utkastet ut. Vid hovring eller lätt tryck på en rad rör sig motsvarande positioner på båda raderna i takt, och ikonen vrids.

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

Ställ endast in `--hero-aspect` (aspekthöjd) på den överordnade containern. Logotypens SVG-källkod importeras i JS via `?raw`, färgschema och linjebredd skickas in via `theme`-parametern, och `--hero-word` används inte längre. Typografi för rubrik och beskrivning: se [Hero](../../../Hero/i18n/zh/README.md).

- Krav på SVG-typsnitt: alla bokstäver slås ihop från vänster till höger i en enda bana, innerhålarna ligger tätt utanför yttre konturen, endast absoluta koordinater `M/L/H/V/Q/Z` används och banan stängs, horisontella områden får inte överlappa. Använd en trevågd vertikal gradient på 0 %, 55 % och 100 %; första `<use>`-anropet anger `y` för kompressionstjocklek och sidoväggsfärg, andra gången ritas bokstavens främsta yta, alla färger anges i sexsiffrig hexadecimal kod.
- Synkroniseringsfunktion `track(out, pose)`: skriver de förskjutningar som definieras av [glyphparametrarna](../../../wgpu/draft/letter.js), och returnerar förloppet för [3D-introduktionen](../../../Text3d/i18n/zh/README.md) (från 0 till 1).
- [Utformningsförloppet](../../js/form.js) anropar som standard `form(out, t)`, där `t` är det totala förloppet från 0 till 1. Vid behov att följa en ikonmontering eller demontering anropas [monteringsfunktionerna](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` och `assembly(out, time, paper, face, written = 1)`. `assembly` returnerar `FORM`, som skickas direkt till introduktionen för att synkronisera skrivningen. `written` anger tidpunkten för avslutad skriving.
- `HATCH` styr diagonalstreckens förlopp i underlaget, `GAP` och `SPACER` styr avståndet mellan skiktlådor i mellanlagret samt vätskefyllning, `FRAME` styr tjockleken på det yttre, tomma ramverket utan diagonalstrecker, `FILL` styr huvudvätskenivån, `LAYER` styr avståndet mellan teckenytan och underlaget. Bland [projectionsparametrarna](../../js/projection.js) ökar `CLEARANCE` endast svävningen på huvudrubriken; enheten är teckenhöjd.
- `SWEEP` styr veckans spridning. `PULL`, `DUST` och `CLOCK` styr kraften och partiklarna på den sidan närmast ikonen, och sätts till noll vid stillstånd.
- Logotyp och 3D-beskrivning stödjer parallel initialisering, och inmatning avstannar när parametrarna stabiliserats. Vid inaktivering av dynamiska effekter, avlägsnande ur viewport eller enhetsförlust återställs de dolda glyferna och den fullständiga beskrivningen.
