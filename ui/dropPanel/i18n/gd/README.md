# Leudaich am pasgan leumach faisg air a' phutain trigear agus stiùir an t-àm airson a dhùnadh

Airson ath-chleachdadh le Select, SelectSearch, DropMenu agus InputDate. Còmhla ri stoidhle LgPanel de Lg, tha e a' co-chothromachadh oir, oiseanan cruinn, cùl-ghnàth agus sàileadh. Bidh am pasgan leumach a' cleachdadh an cèid as àirde a' bhrobhsair gus nach gearradh coimeasgair-sgrola e. Tha an neach-gairm os cionn an t-susbaint, a' bhàireachd, tachartasan an trigear agus an fhòcas às dèidh dha fosgladh.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- Tha `root` a' gabhail a-steach am putain trigear `trigger` agus am pasgan leumach `menu`. Faodar an ceathramh paramadair a chleachdadh gus an eileamaid suidheachaidh a shònrachadh; mar roghainn àbhaisteach, cleachdar am putain.
- Faodaidh am paramadair còigeamh `fit(menu, width, height)` meud a' chlàr-lìn a atharrachadh a rèir leud na loidhne taobh a-muigh agus an àirde a tha rim faighinn, le prìomhachas air a shealltainn os cionn.
- Tha `isOpen()` a' sgrùdadh an staid. Tha `aria-expanded` an eileamaid trigear a' sealltainn an staid fhosgailte; faodar `:popover-open` a chleachdadh airson stoidhle a' phasgain leumach a thaghadh. Tha `position()` a' suidheachadh an t-susbaint a-rithist às dèidh dha atharrachadh.
- Tha `close()` a' dùnadh am pasgan; tha `dismiss()` a' tilleadh an fhòcas chun a' phutain aig an aon àm. Tha brùthadh a' bhùtairn Esc co-ionann ri `dismiss()`. Thèid am pasgan a dhùnadh nuair a bhruisear taobh a-muigh, nuair a ghluaiseas an fòcas a-mach, nuair a thèid an t-àite a-muigh a sgroladh, no nuair a thèir meud na h-uinneig a atharrachadh.
- Tha `unmount()` a' dùnadh am pasgan agus a' glanadh nan fèilligearan; 's e an neach-gairm a bheir a' nòd air falbh.
