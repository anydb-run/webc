# Stilar for teljemerke og statuspiller

Ein minimalistisk pillmerke i reint stilformat (`.Badge`), med standard monospesifiserte siffer, og innebygde semantiske variantar for standard, hovudfarge, suksess og åtvaring.

## Bruksempel

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Føringar for stilklassar

- `.Badge`: Grå, avrunda standardpill for teljing, med monospesifiserte siffer via `tabular-nums`
- `.Badge.Main`: Hovudblå, lett transparent statusmerke
- `.Badge.Ok`: Grønt, lett transparent positivt merke
- `.Badge.Err`: Raudt, lett transparent åtvaringsmerke
