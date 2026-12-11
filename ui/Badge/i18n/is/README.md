# Stíll talningamerkja og stöðupilla

Hrein stíll, lágmarksspillumerki (`.Badge`), með sjálfgefinni jafnbreidd töluletri og innbyggðum venjulegum, aðal-, velgengnis- og viðvörunarútgáfum.

## Dæmi um notkun

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Skýring á stílflokkum

- `.Badge`: Grátt grunnmerki með aflönguðum hornum fyrir talningu, með `tabular-nums` fyrir jafnbreiddar tölur
- `.Badge.Main`: Ljósblátt, gegnsætt stöðumerki
- `.Badge.Ok`: Grænt, gegnsætt jákvætt merki
- `.Badge.Err`: Rauðt, gegnsætt viðvörunarmerki
