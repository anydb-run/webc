# Telbadge- en statuspillestyle

Puur gestileerde glas mikro-pil-embleem (`.Badge`) wat die glasoppervlak (`--bg-ctl`), hare-dun rand en sagte skaduwees met `.BtnC`/`.BtnP` deel; standaard monospesiale syferopstelling; ingeboude gewone, hoofkleur-, sukses- en waarskuwingssemantiese variasies.

## Gebruiksvoorbeelde

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Verduideliking van stylklasse

- `.Badge`: basiese glas-tel-pil (`20px` hoog), met `tabular-nums` monospesiale syfers
- `.Badge.Main`: hoofkleur-omlynde tekstetiket
- `.Badge.Ok`: groen-omlynde tekstetiket
- `.Badge.Err`: rooi-omlynde tekstetiket
