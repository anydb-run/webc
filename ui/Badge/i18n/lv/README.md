# Skaitītāja nozīmīšu un stāvokļa kapsulu stili

Minimālistiskas, tikai stila veidotas kapsulu nozīmītes (`.Badge`), pēc noklusējuma ar vienāda platuma cipariem; iekļauti standarta, galvenās krāsas, veiksmes un brīdinājuma semantiskie varianti.

## Lietošanas piemēri

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Stilu klašu apraksts

- `.Badge`：pamata pelēka noapaļota skaitītāja kapsula ar iespējotiem vienāda platuma cipariem `tabular-nums`
- `.Badge.Main`：galvenās zilās krāsas caurredzams stāvokļa marķieris
- `.Badge.Ok`：zaļš caurredzams pozitīvais marķieris
- `.Badge.Err`：sarkans caurredzams brīdinājuma marķieris
