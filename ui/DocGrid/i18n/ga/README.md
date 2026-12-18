# Scafa leagain fhreagracha do dhoiciméid agus comhghleas leathanach

Córas gréasáin fhreagartha stíleanna amháin, a athúsáideann teicnící leagain `Lg` chun caidéal comhghleasa leithead uasta `.PageW`, doiciméid trí cholún (`.DocGrid`) agus rialacha leagain léirithe dhá cholún (`.Col2`) a sholáthar.

## Samplaí úsáide

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Míniú ar na ranganna stíle

- `.PageW`：athúsáid `--w-max` (gnáthluach `1360px`) agus `--pad-x`, agus coinneáil comhchuibheas píksil ar chlé agus ar dheis le `.Nav` (ní gá cúiteamh margaidh dhiúltach a dhéanamh a thuilleadh do ghnéithe ar nós an ghné thaobh)
- `.DocGrid`: Sáraíonn trí cholún `.PageW` go hiomlán (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); ar scáileáin chumhra, filltear an `.Toc` ar dheis go huathoibríoch agus cuirtear i gcolún aonair é
- `.DocGrid.NoSide`: Leagan dhá-cholún nuair nach bhfuil nascleanúint ar chlé ann
- `.DocGrid.NoToc`: Nuair nach bhfuil clár ábhair ar dheis, saorann an colún deas, agus ligtear don phríomhlimistéar ábhair an leithead atá fágtha a úsáid (comhoiriúnach le `.WideSide` agus `.NoSide`)
- `.DocGrid.WideSide`: Leathnaíonn an colún ar chlé (`--w-side-wide`, oiriúnach do chláir ábhair chártaí ama); faoi bhun `860px`, filltear ina cholún aonair
- `.Col2`: Coimeádán dhá-cholún ar leathanaigh chomhionanna (úsáidte in éineacht le colúin fho-`.Col`); faoi bhun `900px` filltear é ina aon cholún amháin
