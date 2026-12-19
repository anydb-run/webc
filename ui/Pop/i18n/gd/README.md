# Co-phàirt slocan fiosrachaidh aotrom le stail glainneach

Faodar am bogha-facail a chur os cionn, fon, air chlì no air deas an eileamaid a thogas e. Nochdaidh e nuair a chuirear an luchag thairis no nuair a bhios fòcas a' chlàir-luchair air, agus falbhaidh e nuair a chlàicheadh le luchag agus a thèid i air falbh. Nuair a dh'fheumas am bogha-facail a bhith ri fhaicinn no nuair a bhios e ag eadar-obrachadh leis an susbaint, gairm `setOpen(true)`; às dèidh sin, gairm `setOpen(false)` gus an stèidheachadh a chur às.

## Puingean a' cheangail

Tha feum air dà ghnìomh seallaidh, gus am raon-togail agus susbaint a' bhogha-facail a chruthachadh fa leth. Faodaidh an dà ghnìomh gnìomh glanaidh a thoirt air ais. Nuair a thathar ga smachdachadh le làimh, gairm `setOpen(true, cls)` gus a thogail agus stoidhle staid a chur ris, `setOpen(false)` gus a dhùnadh, agus `unmount()` gus an dà raon a leigeil às.

## Eisimpleir cleachdaidh

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Paramadairean agus luachan tilleadh

- `dom`: nòd-àrd-ùrlair airson a chrochadh
- `triggerRender(trig)`: crochidh e susbaint an raoin-ghluasaid agus faodaidh e gnìomh glanaidh a thilleadh
- `popRender(tip)`: crochidh e susbaint an t-slocain agus faodaidh e gnìomh glanaidh a thilleadh
- `pos`: an taobh anns an nochd am bogha-facail; tha `'top'`、`'bottom'`、`'left'`、`'right'` rim faotainn, le `'top'` mar roghainn àbhaisteach. Nuair a chleachdar `'start'` no `'end'`, atharraichidh am bogha-facail a thaobh gu fèin-obrachail a rèir stiùir sgrìobhaidh na duilleige.
- `cls`: ainm-clas a bharrachd airson a chur ris a' nòd-rìoghail
- Tilleas e `[setOpen, unmount]`: cleachdar `setOpen(open, extra_cls)` airson an slocan a chur air no dheth fo smachd agus clas staid a bharrachd (leithid `'Done'`) a chur ris; cleachdar `unmount()` airson a dhì-chrochadh agus glanadh
