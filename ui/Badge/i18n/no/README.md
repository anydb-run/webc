# Stiler for tellingsmerker og statuspiller

Et minimalistisk glasspillmerke (`.Badge`) som deler glassflaten (`--bg-ctl`), hårtynt kant og myk skygge med `.BtnC`/`.BtnP`, med monospasert tallformatering som standard og innebygde semantiske varianter for normal, primær, suksess og advarsel.

## Bruksempel

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Forklaring av stilklasser

- `.Badge`: Grunnleggende glass tellpill (`20px` høy), med `tabular-nums` monospasert tallformatering aktivert
- `.Badge.Main`: Tekstmerke med primærfarget kontur
- `.Badge.Ok`: Tekstmerke med grønn kontur
- `.Badge.Err`: Tekstmerke med rød kontur
