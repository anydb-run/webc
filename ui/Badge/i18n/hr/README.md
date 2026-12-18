# Stilske značke za brojanje i pilule za status

Čisto staklena mikro pilula-badž (`.Badge`), dijeli staklenu površinu (`--bg-ctl`), tanke rubove i blage sjene s `.BtnC`/`.BtnP`; zadano koristi monospaciranu numeričku tipografiju, ugrađene su standardne, glavne, uspješne i upozoravajuće semantičke varijante.

## Primjeri upotrebe

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Objašnjenja stilskih klasa

- `.Badge`: osnovna staklena brojačka pilula (visine `20px`), uključene monospacirane brojke (`tabular-nums`)
- `.Badge.Main`: tekstna oznaka s obrubom u glavnoj boji
- `.Badge.Ok`: tekstna oznaka s zelenim obrubom
- `.Badge.Err`: tekstna oznaka s crvenim obrubom
