# Stoidhlichean airson badgan cunntais agus pillan staid

Badhag mhiocrò-phill glainneach stoidhleach (`.Badge`), a' roinn uachdar glainne (`--bg-ctl`), oir fionnarach agus sàile bog le `.BtnC`/`.BtnP`, le clò àireamhan cothromach mar bhun-stèidh, agus dreachan semantach àbhaisteach, prìomh-dhath, soirbheachais agus rabhaidh a-staigh.

## Prìomh phuingean ceangail

An dèidh na stoidhle a thogail, is leòr `Badge` a chur ris a' nòd cunntais. Nuair a bhios tu ag ùrachadh an àireimh, atharraich an teacsa gu dìreach; nuair a bhios tu ag atharrachadh an staid, cuir clas mar `Ok`, `Err` msaa an àite an fhear roimhe, gun fheum air toiseachadh no fo-sgrìobhadh. Ma chleachdas tu dathan gus staid a nochdadh, cum an teacsa ri fhaicinn cuideachd.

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
