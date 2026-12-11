# Slog številčnih značk in statusnih kapsul

Minimalistična kapsulna značka zgolj s slogom（`.Badge`），privzeta enakoširinska postavitev številk, vgrajene standardne, glavne, uspešne ter opozorilne semantične različice。

## Primer uporabe

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Opis slogovnih razredov

- `.Badge`：osnovna siva zaobljena kapsula za štetje, omogoča enakoširinske številke prek `tabular-nums`
- `.Badge.Main`：statusna oznaka v glavni modri barvi, rahlo prosojna
- `.Badge.Ok`：pozitivna oznaka v zeleni barvi, rahlo prosojna
- `.Badge.Err`：opozorilna oznaka v rdeči barvi, rahlo prosojna
