# Siostam putanan aon-ghnèitheach de ghlainne leaghan

Stèidhichte air token dealbhaidh `Lg`, tha e a' toirt seachad putanan àbhaisteach, putanan prìomh ghnìomh, putanan rabhaidh, putanan inneil chruinn agus putanan ìomhaighean ann an loidhne aig a bheil sònrachaidhean aon-ghnèitheach.

## Prìomh phuingean ceangail

Thoir a-steach `./ui/Btn/_.js` aig beul a' cho-phàirt. Bidh an neach-gairm a' ceangal tachartasan a' phutain. Nuair a thèid iarrtas a chur, cuir `button.disabled = true`; às dèidh dha crìochnachadh, ath-stèidhich a rèir staid a' ghnìomhachais. Ma tha an cunntadh sìos airson a' chòd dearbhaidh fhathast a' dol, cum am putan neo-ghnìomhach. Feumaidh putanan le ìomhaighean leubail a ghabhas leughadh a thoirt seachad.

## Eisimpleir cleachdaidh

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Mìneachadh air clasaidhean stoidhle

- `.Btn`: putan àbhaisteach glainne-capsail, a' toirt taic do na modafaicearan `.Main` (gorm prìomhach), `.Err` (dearg rabhaidh) agus `.Pill` (pilli glainne leaghan le oirean cruinn)
- `.Btn.Add` a' sealltainn comharra plùsaid ro làimh an teacsa, le dath a' leantainn dath an teacsa; cumaidh e ri fhaicinn nuair a thèid an luchdadh no a phutadh. Faodar a chur còmhla ri `.Main` agus `.LgBtn`.
- `.Btn.Multiline`: bidh teacsa fada ag atharrachadh loidhne gu fèin-obrachail, agus meudaichidh àrdachd a' phutain a rèir an t-susbaint; freagarrach airson obrachaidhean taobh ri taobh air sgrìn chumhang.
- `.BtnC`: putan inneil snàmh cruinn `44x44px`, a' toirt taic do `.Sm` (putan beag teann cruinn `28x28px`), le àite-glèidhidh ìomhaigh `.Ico` air a thogail a-steach
- `.BtnP`：a’ roinn an aon bhunait ghlainne capsail ri `.BtnC` airson putanan teacsa ann an cumadh pill (`44px` àrd, le leud a’ gabhail ri a’ chùis), agus tha `.A` a’ comharrachadh an nì làithrich (le sàil a’ dol a-steach)
- `.BtnIco`: putan ìomhaigh ann an loidhne `32x32px` (dìon bho chumadh bhrùite gu fèin-obrachail)
