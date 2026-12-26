# Meud cruth-clàr teacsa co-ghluasadach

Le tomhas canbhas neo-sgrìn agus sgaradh loidhne le plannadh dynamaigeach, thèid an meud cruth-clàr as co-ionnaiche a tha a' freagairt ri leud an t-seancha a dh'obraicheadh a-mach gu fèin-ghluasadach, gun aon sruthadh a-rìs DOM.

## Puingean ceangail

Tha `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)` na easport àbhaisteach. Thillear `[sync, stop]`. Nuair a chithear `prop`, sgrìobhaidh e gu caochladaire CSS sònraichte (m.e. `'--hero-size'`); ma thèid a dhì-chur, sgrìobhaidh e gu dìreach dha `fontSize`.

Tha a' chompàirt a' dèanamh àireamhachadh aon uair sa bhad nuair a thèid a ceangal, agus tha i a' cur an abhailt ri `watchLayout` bho `dom/resize.js` gus `ResizeObserver`, `document.fonts.ready` agus `loadingdone` a choimhead aig an aon àm; chuirear `sync()` an sàs gus ùrachadh a dhèanamh às deidh an t-seanlaidh no an cànan a thionndadh. Nuair a bhios am bunait falamh no leud an soithig `0`, thèid an ùrachadh a leigeil seachad. Nuair a chuirear `stop()` an sàs, thèid a' coimhead a bhriseadh agus na stoidhlichean seachd no caochladairean a chaidh a sgrìobhadh a ghlanadh.

Chan eil `ui/textFit/fit.js` (bheinn algo pur) an urra ri DOM; faodar a thogail gu sònraichte agus a chleachdadh a-rithist ann an deuchainnean no lèir a' thogail.

## Eiseimpleachd chleachdaidh

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Gluaisidh e gu làimh às deidh an teacsa atharrachadh
sync()
// Glanadh nuair a thèid a thoirt air falbh
stop()
```

## Paramaidean agus luachan a thillear

- `el`: an eileamaid teacsa a dh'fheumas meud cruth-clàr co-ghluasadach
- `min_size = 16`: meud cruth-clàr as lugha (px)
- `max_size = 26`: meud cruth-clàr as motha (px)
- `prop = ''`: ainm a' chaochladaire CSS targaid; ma tha e falamh, sgrìobhaidh e gu `el.style.fontSize`
- `max_lines = 4`: an àireamh as motha de loidhnichean a thathar a' ceadachadh
- Thillear `[sync, stop]`: gnìomh ath-chothlamadh làimhe agus gnìomh glanaidh idempotent
