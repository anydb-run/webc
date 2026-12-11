# Stiler for tellingsmerker og statuspiller

Minimalistisk, stilrent merkepille (`.Badge`) med monospace-tall som standard og innebygde semantiske varianter for standard, primær, vellykket og advarsel.

## Bruksempel

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Forklaring av stilklasser

- `.Badge`: Grå, avrundet tellingspille i grunnutførelse, med monospace-tall via `tabular-nums`
- `.Badge.Main`: Lysblå, halvtransparent statusetikett
- `.Badge.Ok`: Grønn, halvtransparent positiv etikett
- `.Badge.Err`: Rød, halvtransparent advarselsetikett
