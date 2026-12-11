# Zenbaketa-insignien eta egoera-pilulen estiloak

Estilo hutseko pilula-insignia minimalista (`.Badge`), lehenetsiz zifren zabalera-berdineko diseinua; barnean bariante semantiko arruntak, nagusiak, arrakastatsuak eta abisukoak ditu.

## Erabilera-adibideak

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Estilo-klaseen azalpena

- `.Badge`: oinarrizko gris koloreko ertz biribileko zenbaketa-pilula; `tabular-nums` aktibatzen du zifren zabalera berdina
- `.Badge.Main`: nagusi-urdin ardenako egoera-etiketa
- `.Badge.Ok`: berde ardenako etiketa positiboa
- `.Badge.Err`: gorri ardenako abisu-etiketa
