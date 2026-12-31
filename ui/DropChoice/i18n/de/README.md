# Pfeil-Dropdown für die Einzelauswahl

Führen Sie `webc add DropChoice` aus. Geeignet, um neben einer festen Überschrift einen Modus zu wechseln. Das aktuelle Element wird mit blauer Schrift und einem SVG-Pfeil links angezeigt; beim erneuten Öffnen liegt der Fokus auf dem aktuellen Element.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Anmeldung per Handy', ['Anmeldung mit Passwort', 'Anmeldung per SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` nimmt die Callbacks für die Optionen in Reihenfolge entgegen. Der Standardstil des auslösenden Buttons ist `BtnIco`.
- `init(title, label_li, index?)` legt den Screenreader-Namen, die Beschriftung der Optionen und den bei 0 beginnenden Index des ausgewählten Elements fest. Beim ersten Aufruf wird standardmäßig die erste Option ausgewählt. Bei einem Sprachenwechsel kann der Index weggelassen werden, um die Auswahl beizubehalten.
- Nach der Auswahl wird das Menü geschlossen und der jeweilige Callback aufgerufen. Die Pfeiltasten nach oben und unten verschieben den Fokus, Esc bricht ab. `unmount()` entfernt Button, Panel und Listener.
- Für einmalige Aktionen verwenden Sie [DropMenu](https://webc.site/zh/ui/DropMenu), für ein Icon-Raster [DropGrid](https://webc.site/zh/ui/DropGrid).
