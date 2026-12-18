# Stíll talningamerkja og stöðupilla

Hreint stílt glert litla pillumerki (`.Badge`) sem deilar gleryfirborði (`--bg-ctl`), hársárþykktum ramma og mjúkum skugga með `.BtnC`/`.BtnP`, sjálfgefin töluleg uppsetning með jafnbreiu leturgerð, innbyggðar skilmerkilegar útgáfur fyrir venjulegt, aðallit, velgengd og viðvörun.

## Dæmi um notkun

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Skýring á stílflokkum

- `.Badge`: Grundglert talpillumerki (`20px` á hæð), virkar `tabular-nums` jafnbreiu tölur
- `.Badge.Main`: Merki með aðallita úmlínun og texta
- `.Badge.Ok`: Merki með grænni úmlínun og texta
- `.Badge.Err`: Merki með rauðri úmlínun og texta
