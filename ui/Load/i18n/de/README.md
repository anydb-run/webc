# Reine CSS-Ladeanimation

Durch einfaches Einbinden von `Load` wird die ringförmige Ladeanimation angezeigt. Wenn `Lg` bereits auf der Seite eingebunden ist, werden dessen Farbschema und der Glas-Hintergrund übernommen. Alternativ kann die Farbe des Rings mit `--c-load` festgelegt werden. Die Komponente passt sich automatisch den Systemeinstellungen an, die dynamische Effekte reduzieren, und wird ohne JS zur Laufzeit exportiert.

## Wichtige Punkte zur Integration

Platzieren Sie das `Load`-Element in dem Bereich, auf den gewartet wird. Zu Beginn der Anfrage setzen Sie `aria-busy` auf dem Container, nach Abschluss entfernen Sie den Indikator und stellen den ursprünglichen Zustand wieder her. Innerhalb von Schaltflächen verwenden Sie `Load Sm` und setzen zusätzlich das native `disabled`-Attribut; die aufrufende Komponente steuert, wann es wieder aktiviert wird.

## Anwendungsbeispiel

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Beschreibung der Stilklassen

- `.Load`: Standardmäßiger ringförmiger Ladeindikator mit `24x24px`
- `.Load.Sm`: Kompakter Indikator mit `16x16px` für Inline- oder Button-Größe
- `.Load.Big`: Auffälliger Ladeindikator mit `36x36px`
- `.LoadBox` zeigt die Ladeanimation mittig im Inhaltsbereich an. Die standardmäßige Mindesthöhe beträgt `120px`.
- `.LoadBox.LoadFloat` zeigt die Ladeanimation mittig im Viewport an. Dies eignet sich für Phasen, in denen der Code für ein Pop-up noch nicht heruntergeladen wurde und es auf der Seite noch keinen Container für das Pop-up gibt. Klicks werden dabei nicht blockiert.
