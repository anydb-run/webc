# Stoidhlichean airson badgan cunntais agus pillan staid

Badhag mhiocrò-phill glainneach stoidhleach (`.Badge`), a' roinn uachdar glainne (`--bg-ctl`), oir fionnarach agus sàile bog le `.BtnC`/`.BtnP`, le clò àireamhan cothromach mar bhun-stèidh, agus dreachan semantach àbhaisteach, prìomh-dhath, soirbheachais agus rabhaidh a-staigh.

## Eisimpleir cleachdaidh

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Mìneachadh air clasaidhean stoidhle

- `.Badge`: badhag glainneach bhunaiteach airson cunntas (àirde `20px`), a' cur an gnìomh `tabular-nums` airson àireamhan cothromach
- `.Badge.Main`: leubail teacsa le oir anns a' phrìomh dhath
- `.Badge.Ok`: leubail teacsa le oir uaine
- `.Badge.Err`: leubail teacsa le oir dhearg
