# Tredimensjonalt logo på hovudsida

Støttar flate konturslåring, diagonalsnitt, keramisk mellomlag med væskefarging, 3D-trådverksuttrekk, hovudflatevæskefarging, samt den etterfølgjande 3D-logoen med skrå fly-inn, hovering med fjørling og klikkgjenomspilling. Veksle mellom statisk bilete og canvas via [Stage3d](../../../Stage3d/i18n/zh/README.md), basert på [wgpu](../../../wgpu/i18n/zh/README.md) for WebGPU-rendering; når enheten er uutilgjengeleg eller reduserte bevegelseseffektar er slått på, blir innebygd SVG vist.

Konteinen må deklarere både `Stage3d` og `Logo3d`, med kanvasen som første underelement. Breidda på konteinen settest gjennom stilar. SVG-reserven vert sendt inn via JS `import` i [Stage3d](../../../Stage3d/i18n/zh/README.md), og vert berre montert ved redusert animasjon, når WebGPU ikkje er tilgjengeleg, eller ved feil.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Valfrårt: Synkronisert driv av tredimensionalt skriftmerke
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` er behaldaren med lerret, `companion` er ein valfri medkomponent (til dømes [tredimensjonalt skriftmerke](../../../Word3d/i18n/zh/README.md)).
- Når skriftmerket vert sendt inn synkront, startar hovudtittelen og skildringa å skrivast samstundes, og den tomme referanselinja forlengast i takt med streken. Underlaget fyllast med skråstrekar på staden, deretter hevar den lågare skiva i mellomsjiktet og den høgare, tomme skjelettet utan skråstrekar i øvste lag, før væske vert injectert med tidsforskyvning og faller tilbake på underlaget. Klikk på ikonet for å spele på nytt. Total varigheit for teksten justerast i `TITLE_DRAW` i [animasjonsplanen](../../js/timing.js), utan å endre farten på ikonets innflygting.
- Gjev att ein idempotent avinstalleringsfunksjon `unmount()`. Når han vert kalla, stoppar løkka, peikaren vert frakobla og GPU-ressursar vert frigjevne.
