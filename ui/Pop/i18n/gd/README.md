# Co-phàirt slocan fiosrachaidh aotrom le stail glainneach

Crochaidh e slocan fiosrachaidh aotrom ann an ceithir stiùiridhean (os cionn, fon, air an taobh chlì, air an taobh dheas) mu thimcheall an t-ìon-fhreagairt, agus nochdaidh iad gu rèidh nuair a chuirear fo chur-seachad, fòcas no gnìomhachadh fo smachd.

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
- `pos`: an taobh anns a nochdas an slocan; gabhaidh e ri `'top'`, `'bottom'`, `'left'`, `'right'`; 's e `'top'` an luach àbhaisteach
- `cls`: ainm-clas a bharrachd airson a chur ris a' nòd-rìoghail
- Tilleas e `[setOpen, unmount]`: cleachdar `setOpen(open, extra_cls)` airson an slocan a chur air no dheth fo smachd agus clas staid a bharrachd (leithid `'Done'`) a chur ris; cleachdar `unmount()` airson a dhì-chrochadh agus glanadh
