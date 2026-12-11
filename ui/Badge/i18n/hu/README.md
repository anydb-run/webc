# Számlálójelvények és állapotjelző-kapszulák stílusa

Csak stílusú, minimál kapszula-jelvény (`.Badge`), alapértelmezés szerint monospace számformázással; beépített standard, elsődleges, sikeres és figyelmeztető jelentésű változatokkal.

## Használati példák

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Stílusosztályok leírása

- `.Badge`: Alap szürke, lekerekített sarkú számláló-kapszula, `tabular-nums` (monospace számok) bekapcsolva
- `.Badge.Main`: Elsődleges kék, félig átlátszó állapotjelvény
- `.Badge.Ok`: Zöld, félig átlátszó pozitív jelvény
- `.Badge.Err`: Piros, félig átlátszó figyelmeztető jelvény
