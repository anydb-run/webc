# Dreidimensionale Wortmarke, synchronisiert mit dem Icon

Teilt WebGPU-Gerät, Zeigereingabe und Frame-Loop mit dem Haupticon. Wortmarke und Kurzbeschreibung werden synchron Strich für Strich gezeichnet: Zuerst werden auf dem 2D-Entwurf Schräglinien aufgetragen; der Entwurf verbleibt an Ort und Stelle, während die mittlere Distanzplatte und der darüberliegende, größere 3D-Rahmen als Hohlskelette angehoben werden. Anschließend erfolgt eine zeitversetzte, langsame Flüssigkeitszufuhr. Kehren die Körper in ihre Ausgangsposition zurück, blendet der Entwurf aus. Beim Hover oder Tippen auf eine beliebige Zeile oszillieren beide Zeilen an der jeweiligen Position gemeinsam, und das Icon kippt entsprechend.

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

Am Eltern-Container wird ausschließlich `--hero-aspect` (Seitenverhältnis des Viewports) gesetzt. Der SVG-Quellcode der Wortmarke wird über `?raw` in JS importiert; Farbschema und Linienstärke werden über den `theme`-Parameter übergeben. `--hero-word` wird nicht mehr verwendet. Die Typografie von Titel und Kurzbeschreibung ist unter [Hero](../../../Hero/i18n/zh/README.md) zu finden.

- Anforderungen an SVG-Glyphen: Alle Buchstaben von links nach rechts in denselben Pfad zusammenführen, die Gegenformen direkt nach der Außenkontur, ausschließlich absolute Koordinaten `M/L/H/V/Q/Z` verwenden und schließen, horizontale Bereiche dürfen sich nicht überlappen. Vertikaler Verlauf mit drei Farben bei 0 %, 55 %, 100 %; das erste `<use>` legt mit `y` Extrusionstiefe und Seitenwandfarbe fest, das zweite zeichnet die Vorderseite; alle Farben als sechsstellige Hexadezimalwerte.
- Synchronisationsfunktion `track(out, pose)`: Schreibt die in [Schriftzeichenparametern](../../../wgpu/draft/letter.js) definierten Versätze und gibt den Fortschritt der [3D-Übersicht](../../../Text3d/i18n/zh/README.md) (0 bis 1) zurück.
- [Fortschrittsanzeige der Formgebung](../../js/form.js) ruft standardmäßig `form(out, t)` auf, wobei `t` den Gesamtfortschritt von 0 bis 1 darstellt. Wenn die Ikonen montiert oder demontiert werden sollen, rufen Sie die [Montagefunktionen](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` und `assembly(out, time, paper, written = 1)` auf. `assembly` gibt `FORM` zurück, das direkt an die Kurzbeschreibung übergeben werden kann, um das Schreiben zu synchronisieren; `written` legt den Zeitpunkt fest, zu dem das Schreiben abgeschlossen ist.
- `HATCH` steuert den Schraffurfortschritt der Grundzeichnung, `GAP` und `SPACER` steuern den Abstand der Distanzstücke in der mittleren Schicht sowie die Füllung, `FRAME` steuert die Dicke des hohlen Rahmens der oberen, nicht schraffierten Schicht, `FILL` steuert den Hauptfüllstand und `LAYER` den Abstand zwischen Schriftfläche und Grundzeichnung. `CLEARANCE` in den [Projektionsparametern](../../js/projection.js) erhöht nur die Schwebenhöhe der Hauptüberschrift, gemessen in Schrifthöhen.
- `SWEEP` steuert die Ausbreitung der Faltflächen. `PULL`, `DUST` und `CLOCK` steuern die Kräfte und Partikel auf der Icon-Seite und kehren in ruhendem Zustand auf Null zurück.
- Wortmarke und 3D-Kurzbeschreibung unterstützen eine parallele Initialisierung; nach Stabilisierung der Parameter wird das Einsenden gestoppt. Beim Deaktivieren der dynamischen Effekte, Verlassen des Viewports oder Verlust des Geräts werden die verborgene Glyph und die vollständige Kurzbeschreibung wiederhergestellt.
