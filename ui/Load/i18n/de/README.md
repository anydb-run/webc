# Reine CSS-Ladeanimation

Eine leichte, rein stilbasierte ringförmige Ladeanimationskomponente auf Basis der Design-Tokens von `Lg`. Standardmäßig verwendet sie eine dezente, neutrale Graustufenfärbung (überschreibbar über `--c-load`), passt sich automatisch an Einstellungen für reduzierte Animation an und exportiert keinerlei JS zur Laufzeit.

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
- `.LoadBox`: Zentrierter Platzhaltercontainer (standardmäßige Mindesthöhe `120px`), häufig als Platzhalter vor dem Einbinden asynchroner Inhalte verwendet
