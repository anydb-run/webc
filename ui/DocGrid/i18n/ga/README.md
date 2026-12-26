# Scafa leagain fhreagracha do dhoiciméid agus comhghleas leathanach

Córas gréasáin fhreagartha stíleanna amháin, a athúsáideann teicnící leagain `Lg` chun caidéal comhghleasa leithead uasta `.PageW`, doiciméid trí cholún (`.DocGrid`) agus rialacha leagain léirithe dhá cholún (`.Col2`) a sholáthar.

## Príomhphointí nascachta

Ar phointe iontrála an leathanaigh, allmhairigh na stíleanna agus cuir na nóid atá ann cheana isteach i seicheamh an barra cois clé, na príomhábhair agus an chinnfhocail. Mura bhfuil cinnfhocal ann, cuir `NoToc` leis an gcomhthéacs; mura bhfuil barra cois ann, cuir `NoSide` leis. Láimhsíonn CSS na hathruithe idir pointí briste, agus ní gá don leathanach clárú éisteachta méideanna na fuinneoge.

## Samplaí úsáide

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Míniú ar na ranganna stíle

- `.PageW`：athúsáid `--w-max` (gnáthluach `1360px`) agus `--pad-x`, agus coinneáil comhchuibheas píksil ar chlé agus ar dheis le `.Nav` (ní gá cúiteamh margaidh dhiúltach a dhéanamh a thuilleadh do ghnéithe ar nós an ghné thaobh)
- Cuireann `.DocGrid` an príomhábhar i bhfeidhm ar an fairsinge atá fágtha idir an dá bharra cois. Is é `236px` an fairsinge uasta don bharra cois agus `216px` don chinnfhocal, agus sriantaítear iad faoi seach le `34%` agus `24%` de fairsinge an chomhthéacs. Nuair nach sáraíonn fairsinge an fhuinneoga `1100px`, cuirtear an `.Toc` ar dheis i bhfolach; nuair nach sáraíonn sí `760px`, athraíonn sí go colún amháin.
- `.DocGrid.NoSide`: Leagan dhá-cholún nuair nach bhfuil nascleanúint ar chlé ann
- `.DocGrid.NoToc`: Nuair nach bhfuil clár ábhair ar dheis, saorann an colún deas, agus ligtear don phríomhlimistéar ábhair an leithead atá fágtha a úsáid (comhoiriúnach le `.WideSide` agus `.NoSide`)
- Cuireann `.DocGrid.WideSide` an fairsinge uasta don bharra cois suas go `252px`, rud atá oiriúnach do chairteacha líne ama. Nuair nach sáraíonn fairsinge an fhuinneoga `1180px`, cuirtear an cinnfhocal i bhfolach; nuair nach sáraíonn sí `860px`, athraíonn sí go colún amháin.
- Baineann `.Col2` úsáid as Flex chun dhá cholún fho-`.Col` a dhéanamh comhfairsing. Nuair nach sáraíonn fairsinge an fhuinneoga `900px`, cuirtear an dá cholún ar a chéile go ingearach.
