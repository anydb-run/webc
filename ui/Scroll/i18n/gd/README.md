# Inneal aotrom de bharra-sgrolachaidh fìor air a chur os cionn

Falach am barra-sgrolachaidh tùsail agus dèan sliotachan-snàmh tarraingeach air an dà aiseil, còmhnard is inghearach.

## Prìomh phuingean ceangail

An toiseach, thoir don an-tasgaidh àirde no leud a ghabhas sgroladh, agus an uair sin ceangail an t-susbaint fho-chomharrach ris an `inner` a thàinig air ais. Às dèidh susbaint a chur a-steach no a sguabadh às gu asioncronach, no às dèidh susbaint a ghluasad bho fhalach gu follaiseach, gairm `sync()` gus an sgrol-bhàr ùrachadh. An nuair a thèid a dhì-chur, glan an t-susbaint fho-chomharrach an toiseach, agus an uair sin gairm `unmount()`.

## Eisimpleir cleachdaidh

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Paramadairean agus luachan tilleadh

- `dom`：nòd-àrd-ùidh taobh a-muigh le àirde no leud stèidhichte
- `axis`: stiùireadh sgrolaidh, `‘v’` (inghearach) no `‘h’` (còmhnard)
- `cls` ’s e ainm clas stoidhle a bharrachd a th’ ann. Airson liostaichean inghearach le àirde neo-shocraichte, leithid bogsa-tùis msaa, faodar `Scroll(container, 'v', 'Fit')` a chleachdadh, agus `max-height` a shuidheachadh air bun-nod an cho-phàirt sgrolaidh `.Scroll.V.Fit`. Nuair nach eil mòran susbaint ann, crìonaidh an àirde a rèir na susbainte; nuair a thèid a dhol thairis air a’ chuingealachadh, thèid àite a ghlèidheadh airson an sgrol-bhàr gu fèin-obrachail.
- `[inner, sync, unmount]` a tilleadh: coimeasg-inntrachd, gnìomh ath-rèiteachaidh meud agus gnìomh sgrios
- Ma tha feum agad air èisteachd ri sgroladh, suidheachadh no ath-shuidheachadh, cleachd an às-mhalairt ainmichte `scrollView(inner)` gus an nod sgrolaidh fìor fhaighinn.
