# Stoidhlichean airson badgan cunntais agus pillan staid

Comharra piola gluais leth-fhillte stoidh glan (`.Badge`), a' cur an sàs cùl-raon pastel, strac tana is solas beag air mullach; le còmhdhail àireamhan tabular `11px` mar sheasamh àbhaisteach, còig eadar-dhealachaidhean semantach a-staigh: àbhaisteach, prìomh dath, soirbheachas, rabhadh, is mearachd.

## Prìomh phuingean ceangail

An dèidh na stoidhle a thogail, is leòr `Badge` a chur ris a' nòd cunntais. Nuair a bhios tu ag ùrachadh an àireimh, atharraich an teacsa gu dìreach; nuair a bhios tu ag atharrachadh an staid, cuir clas mar `Ok`, `Err` msaa an àite an fhear roimhe, gun fheum air toiseachadh no fo-sgrìobhadh. Ma chleachdas tu dathan gus staid a nochdadh, cum an teacsa ri fhaicinn cuideachd.

## Eisimpleir cleachdaidh

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Mìneachadh air clasaidhean stoidhle

- `.Badge`: piola cunntais gluais bonaidh (`20px` àirde, `11px` meud clò), le `tabular-nums` àireamhan tabular cinnichte
- `.Badge.Main`: label le cùl-raon pastel prìomh dhath is strac
- `.Badge.Ok`: label le cùl-raon pastel uaine is strac
- `.Badge.Warn`: label le cùl
- `.Badge.Err`：cùl-fhùisean dearg golc is puca le crìoch
