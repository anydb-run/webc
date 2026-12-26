# 3D-Logo auf der Startseite der offiziellen Website

Unterstützt werden Konturumrandung, Schrägschraffierung, flüssige Einfärbung von Keramik-Sandwich-Strukturen, Extrusion von 3D-Drahtgittern, flüssige Einfärbung von Hauptflächen sowie das 3D-Logo mit anschließendem schrägem Einfliegen, Rückfederung beim Hover und Klick-Neuabspielen. Über [Stage3d](../../../Stage3d/i18n/zh/README.md) wird zwischen statischem Bild und Canvas umgeschaltet; WebGPU-Rendering wird über [wgpu](../../../wgpu/i18n/zh/README.md) getrieben; wenn das Gerät nicht verfügbar ist oder reduzierte Animationen aktiviert sind, wird ein eingebettetes SVG angezeigt.

Der Container muss sowohl `Stage3d` als auch `Logo3d` deklarieren, wobei die Canvas als erstes Kinderelement auftritt; die Containerbreite wird über Stile festgelegt. Das Fallback-SVG wird per JS-`import` an [Stage3d](../../../Stage3d/i18n/zh/README.md) übergeben und nur bei reduzierten Animationseffekten, nicht verfügbarem WebGPU oder Fehlern eingebunden.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Optional: 3D-Wortlogo synchron antreiben
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` ist der Container mit Canvas, `companion` ist eine optionale Begleitkomponente (z. B. [3D-Wortlogo](../../../Word3d/i18n/zh/README.md)).
- Bei synchroner Übergabe des Wortzeichens beginnen Haupttitel und Kurzbeschreibung zugleich; die hohle Grundlinie verlängert sich mit dem Schreiben. Das Grundraster wird an Ort und Stelle mit Diagonalen belegt, anschließend werden die niedrigere mittlere Unterlegebene und die höhere, ohne Diagonalen versehene hohle Oberkonstruktion angehoben, dann erfolgt eine zeitversetzte Flüssigkeitszufuhr und das Ganze fällt auf das Grundraster zurück. Ein Klick auf das Icon löst eine Wiederholung aus. Die Gesamtdauer des Texts wird über `TITLE_DRAW` in der [Animationszeitleiste](../../js/timing.js) angepasst, ohne die Einschwebegeschwindigkeit des Icons zu verändern.
- Gibt eine idempotente Unmount-Funktion `unmount()` zurück. Nach dem Aufruf wird die Schleife gestoppt, die Pointer-Listener gelöst und die GPU-Ressourcen freigegeben.
