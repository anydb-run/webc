# Tredimensjonalt logo på nettstedets forsiden

Støtter flatekontur med streg, skråhatchering, keramisk mellomlag med flytende fylling, 3D-tråmodell-strukking, flytende fylling på hovedflaten, samt 3D-logo med skrå innflyvning, fjæring ved hovering og klikkgjenspel. Bytt mellom statisk bilde og lerret via [Stage3d](../../../Stage3d/i18n/zh/README.md). WebGPU-rendering drives av [wgpu](../../../wgpu/i18n/zh/README.md). Ved manglende enhetsstøtte eller aktivert redusert bevegelse vises innebygd SVG.

Kontenen må deklarere både `Stage3d` og `Logo3d`, med canvas som første barn-element; containerbredden spesifiseres via stiler. Fallback-SVG importeres via JS `import` til [Stage3d](../../../Stage3d/i18n/zh/README.md) og monteres kun ved redusert animasjon, når WebGPU er utilgjengelig, eller ved feil.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Valgfritt: synkron kontroll av 3D-ordlogo
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` er en container med lerret, `companion` er en valgfri ledsagende komponent (f.eks. [3D-ordlogo](../../../Word3d/i18n/zh/README.md)).
- Når logotypen sendes synkront, starter både hovedtittel og beskrivelse å tegnes samtidig, og den hule baseline forlenges i takt med skrivingen. Underlaget fyller med diagonale linjer på plass, deretter løftes den lavere mellomplaten og den høyere hule overstrukturen uten diagonale linjer, før fylle injiseres med forskyvet timing og elementene senkes tilbake til underlaget. Klikk på ikonet for å spille av på nytt. Den totale tekstvarighetjusteres i `TITLE_DRAW` i [animasjonstidslinjen](../../js/timing.js), uten å endre ikonets innflytthastighet.
- Returnerer en idempotent unmount-funksjon `unmount()`. Etter kall stoppes animasjonssyklene, pekere frigis og GPU-ressurser frigis.
