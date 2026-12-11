# Inneal aotrom de bharra-sgrolachaidh fìor air a chur os cionn

Falach am barra-sgrolachaidh tùsail agus dèan sliotachan-snàmh tarraingeach air an dà aiseil, còmhnard is inghearach.

## Eisimpleir cleachdaidh

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Paramadairean agus luachan tilleadh

- `dom`：nòd-àrd-ùidh taobh a-muigh le àirde no leud stèidhichte
- `axis`: stiùireadh sgrolaidh, `‘v’` (inghearach) no `‘h’` (còmhnard)
- `cls`: ainm clasa stoidhle a chur ris
- `[inner, sync, unmount]` a tilleadh: coimeasg-inntrachd, gnìomh ath-rèiteachaidh meud agus gnìomh sgrios
