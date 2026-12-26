# 3D-logotyp på startsidan

Stöd för konturslagning av plana konturer, sneda profilsnitt, keramisk lagerad flytande färginjictering, utdragning av 3D-trådmodell, flytande färginjictering på huvudyta samt 3D-logo med snedställt flytinlopp, studsande hover och klickreplay. Växla mellan statisk bild och canvas via [Stage3d](../../../Stage3d/i18n/zh/README.md). WebGPU-rendering drivet av [wgpu](../../../wgpu/i18n/zh/README.md). Visa inbyggd SVG när enheten inte är tillgänglig eller när reducerade rörelseffekter är aktiverade.

Behållaren måste deklarera både `Stage3d` och `Logo3d` samtidigt, med canvaselementet som första underelement, och behållarens bredd anges via stilar. Reserverad SVG skickas in via JS `import` till [Stage3d](../../../Stage3d/i18n/zh/README.md) och monteras endast när reducerad animation är aktiverad, WebGPU är otillgänglig eller ett fel uppstår.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Valfritt: synkron drivning av 3D-wordmark
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` är en behållare med canvas, `companion` är en valfri kompletterande komponent (t.ex. [3D-wordmark](../../../Word3d/i18n/zh/README.md)).
- När logotypen skickas in synkront börjar huvudrubriken och beskrivningen ritas samtidigt, och den tomma baslinjen förlängs under skrivningen. Underlaget får diagonalstreck på plats, sedan lyfts den lägre mellanlagerplattan och den högre, diagonalstreckfria tomma övre stommen, varefter vätska injiceras med tidsförskjutning och allt sjunker tillbaka till underlaget. Klicka på ikonen för att spela om. Textens totala varaktighet justeras i `TITLE_DRAW` i [animationsschemat](../../js/timing.js), utan att ändra ikonens flyginhastighet.
- Returnerar en idempotent unmount-funktion `unmount()`. Vid anrop stoppas loopen, pekarna kopplas loss och GPU-resurserna frigörs.
