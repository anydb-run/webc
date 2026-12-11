# Stilar til tællebadges og statuspiller

Minimalistisk pillbadge i ren stil (`.Badge`) med standard monospaceret talvisning samt indbyggede semantiske varianter for standard, primær, succes og advarsel.

## Brugseksempler

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Beskrivelse af stilklasser

- `.Badge`: Grundlæggende grå, afrundet tællepille med `tabular-nums` monospaceret talvisning
- `.Badge.Main`: Primærblå, let gennemsigtig statusetiket
- `.Badge.Ok`: Grøn, let gennemsigtig positiv etiket
- `.Badge.Err`: Rød, let gennemsigtig advarselsetiket
