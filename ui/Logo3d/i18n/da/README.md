# Tredimensionelt logo på hovedsiden

Understøtter flad konturudtegning, diagonalt snit, keramisk lagdelt væskeindfarging, 3D-tråmfjernet forlængelse, hovedfladevæskeindfarging samt herefter diagonalt indflyvende skråklip, fjedrende hover og klik-omspilning af 3D-logoet. Skift mellem statisk billede og canvas via [Stage3d](../../../Stage3d/i18n/zh/README.md); WebGPU-rendering driveres af [wgpu](../../../wgpu/i18n/zh/README.md), og den indbyggede SVG vises, hvis enheden er utilgængelig eller reducerede animationseffekter er aktiveret.

Beholderen skal samtidig deklarere `Stage3d` og `Logo3d`, og lærredet skal være det første underelement; beholderens bredde angives via style. Reserve-SVG'en sendes ind via JS `import` til [Stage3d](../../../Stage3d/i18n/zh/README.md) og monteres kun ved reduceret bevægelse, når WebGPU ikke er tilgængelig, eller ved fejl.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Valgfrit: Synkronstyr 3D-ordmærke
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` er en container med canvas, og `companion` er et valgfrit ledsagskomponent (fx [3D-ordmærke](../../../Word3d/i18n/zh/README.md)).
- Når ordmærket overføres synkront, begynder hovedtitlen og introduktionen samtidig, og den hule basislinje forlænges efterhånden som der skrives. Bundlaget lægger skrålinjer på plads, derefter løftes den lavere mellemlagsafstand og den højere, skrålinjefrie, hule øverste skelet, hvorefter væske fyldes i forskudte trin, og det falder tilbage til bundlaget. Klik på ikonet for at afspille igen. Den samlede tekstvarighed justeres i `TITLE_DRAW` i [animationstidsplanen](../../js/timing.js) uden at ændre ikonets indflyvningshastighed.
- Returnerer en idempotent afmontagefunktion `unmount()`, som ved kald stopper loopet, frakobler pegeren og frigiver GPU-ressourcer.
