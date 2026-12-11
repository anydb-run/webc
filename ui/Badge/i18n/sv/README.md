# Stilar för räknebrickor och statuspiller

Enbart stil, minimalistisk pillerbricka (`.Badge`), standardmonospacerad sifferlayout, med inbyggda semantiska varianter för normal, primär, framgång och varning.

## Användningsexempel

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Beskrivning av stilklasser

- `.Badge`: Grundläggande grå, rundad räknepillerbricka som aktiverar monospacerade siffror via `tabular-nums`
- `.Badge.Main`: Ljusblått, genomskinligt statusmärke
- `.Badge.Ok`: Ljusgrönt, genomskinligt positivt märke
- `.Badge.Err`: Lysrött, genomskinligt varningsmärke
