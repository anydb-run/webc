# Stilske značke za brojanje i pilule za status

Čisti stilske minimalne pilulaste značke (`.Badge`), s predviđenim postavljanjem tabularnih brojkama, s ugrađenim sémantičkim varijantama za uobičajeno, glavnu boju, uspjeh i upozorenje.

## Primjeri upotrebe

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Objašnjenja stilskih klasa

- `` `.Badge`: osnovna siva pilula zaoblenih kutova za brojanje, s omogućenim `tabular-nums` tabularnim brojkama``
- `` `.Badge.Main`: glavna plava poluprozirna značka za status``
- `` `.Badge.Ok`: zelena poluprozirna pozitivna značka``
- `` `.Badge.Err`: crvena poluprozirna značka za upozorenje``
