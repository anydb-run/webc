# Drie-dimensionaal logo op de homepage van de officiële site

Ondersteunt een driedimensionaal logo met vlakke omtrekkering, diagonale doorsnede, vloeibare kleurinjectie in keramische lagen, 3D-draadramextrusie, vloeibare kleuring van het hoofdvlak, alsmede een diagonale vliegin, veerterughover en herhaling via klik. Via [Stage3d](../../../Stage3d/i18n/zh/README.md) kan worden gewisseld tussen een statische afbeelding en een canvas; de WebGPU-rendering wordt aangedreven door [wgpu](../../../wgpu/i18n/zh/README.md). Indien de apparatuur niet beschikbaar is of verminderde animatie is ingeschakeld, wordt de ingebouwde SVG weergegeven.

De container moet zowel `Stage3d` als `Logo3d` declareren, met de canvas als eerste kind-element; de breedte van de container wordt via styles bepaald. Het fallback-SVG wordt via JS `import` naar [Stage3d](../../../Stage3d/i18n/zh/README.md) geleverd en alleen gemounted wanneer geanimeerde effecten zijn verminderd, WebGPU niet beschikbaar is, of er een fout optreedt.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Optioneel: synchrone aandrijving van de 3D-lettering
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` is een container met een canvas, `companion` is een optionele bijbehorende component (bijv. [3D-lettering](../../../Word3d/i18n/zh/README.md)).
- Bij synchrone invoer van het logo starten de hoofdtitel en de beschrijving gelijktijdig, waarbij de holle basislijn zich met het schrijven uitstrekt. De onderliggende schets legt op de oorspronkelijke positie diagonale lijnen; vervolgens worden het lagere tussenliggende schotje en de hogere, diagonale-lijnvrije holle bovenschaal opgetild, waarna in gestaffelde volgorde vloeistof wordt ingespoten en teruggeplaatst op de onderliggende schets. Klik op het icoon om opnieuw af te spelen. De totale tekstduur wordt aangepast via `TITLE_DRAW` in de [animatietijdlijn](../../js/timing.js), zonder de invliegsnelheid van het icoon te wijzigen.
- Geeft een idempotente ontkoppelingsfunctie `unmount()` terug; na aanroepen wordt de lus gestopt, worden wijzers losgekoppeld en GPU-bronnen vrijgegeven.
