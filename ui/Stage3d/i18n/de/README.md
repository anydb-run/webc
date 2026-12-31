# 3D-Canvas und statisches Fallback-Bild

Standardmäßig wird WebGPU direkt gestartet, ohne einen Platzhalter zu rendern oder ein Timeout einzurichten. Nur bei reduzierten Bewegungseffekten, wenn WebGPU nicht verfügbar ist, bei Initialisierungs- oder Zeichenfehlern sowie bei Geräteverlust wird per JS ein `<img class="StageFallback">` dynamisch eingehängt und nach Wiederherstellung des ersten Frames automatisch entfernt.

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`: Die per JS-`import` eingebundene statische Fallback-SVG-URL. Das CSS verwendet weder mehr `::before` noch `--stage-image`.

- `poseMake()`: Erzeugt den Animationszustand dieser Instanz.
- `render(device, canvas, pose)`: Liefert asynchron `[draw, stop, drop]` zurück. Kann ein Bild nicht übermittelt werden, gibt `draw(force, rect)` `false` zurück; `drop()` kann während der Stillstandsphase temporäre Rendering-Attachments freigeben.
- `animate(host, pose, frame, hide, connect)`: Bindet den Steuerkreislauf und die Eingabe und gibt eine Bereinigungsfunktion zurück. Gibt `frame(force, rect, idle)` einen falschen Wert zurück, liefert der aktuelle Frame `SKIP`; inaktive Frames liefern `STOP`. `hide?.()` dient zum synchronen Zurücksetzen beim Verlassen des Sichtfensters, beim Ausblenden einer Seite oder bei reduzierten Bewegungseffekten.
- `companion`: optionale Begleit-Leinwand (z. B. [dreidimensionales Wortlogo](../../../Word3d/i18n/zh/README.md)), die `(device, host, pose)` empfängt und `[sync, release, reset, connect, rest]` zurückgibt (die letzten beiden optional). Ein Fehler der Begleit-Leinwand beeinträchtigt den weiteren Betrieb der Haupt-Leinwand nicht.
- Ist beim ersten Mounten die Reduktion von Bewegungseffekten aktiviert, fordert die Komponente kein Gerät an; die Initialisierung erfolgt erst nach Wiederherstellung der Bewegungseffekte. Bei Geräteunverfügbarkeit, fehlgeschlagener Initialisierung, Rendering-Ausnahme oder Geräteverlust bleibt das statische Bild erhalten; es wird nicht automatisch erneut versucht.
- Gibt eine idempotente Demontagefunktion `unmount()` zurück; auch eine Demontage während der asynchronen Initialisierung startet den Kreislauf nicht erneut.

## Szenen nach Bedarf laden

Der Startseiten-View importiert `lazyStage` aus `Stage3d/lazy.js`. Die Importe für Renderer, Meshes und Shader in das Szenenmodul verschieben. Der Default-Export nimmt einen Container entgegen und gibt eine Unmount-Funktion zurück. Der View lädt statische Layout-Stile vorab ein.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Wenn der Browser WebGPU nicht bereitstellt oder der Benutzer den reduzierten Bewegungseffekt aktiviert hat, wird nur das Fallback-Bild angezeigt. Nach der Wiederherstellung der dynamischen Effekte wird die Szene geladen. Bei einem fehlgeschlagenen Import bleibt das Fallback-Bild erhalten; ein nach dem Unmount abgeschlossener Import startet keine Animation.
