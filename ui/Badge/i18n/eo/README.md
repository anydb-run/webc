# Stiloj de nombraj emblemoj kaj stataj pilloj

Minimalisma stila pillo-emblemo （`.Badge`），defaŭlte kun egallarĝa cifera tiparo, kun integritaj variantoj por normala, ĉefa, sukcesa kaj averta semantiko.

## Ekzemploj de uzo

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Priskribo de stilklasoj

- `.Badge`: baza griza rondangula nombrilo, uzanta `tabular-nums` por egallarĝaj ciferoj
- `.Badge.Main`: ĉefa helblua duonvidebla statetikedo
- `.Badge.Ok`: verda duonvidebla pozitiva etikedo
- `.Badge.Err`: ruĝa duonvidebla averta etikedo
