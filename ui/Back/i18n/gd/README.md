# Putan-ais cruinn glàis meatailte

Putan-ais cruinn glàis meatailte a tha a' freagairt ri sònrachaidhean nan putanan-innealan coitcheann, le taic do leum cheanglaichean agus do ghnìomh-buann roghnach airson briogadh.

## Prìomh phuingean ceangail

Nuair a thèid an ceangal a dhèanamh, chan fheumar ach `Back(dom, href)` a chur seachad. Nuair a thèid a cheangal ris an ruitheam, cuir `onTap(event)` seachad cuideachd; cuiridh am pàirt-bhuidheann casg air an t-slighe àbhaisteach aig a' cheangal agus bidh an call-aire a' dearbhadh càit an tèid. Airson putan a-mhàin, cleachd seòladh falamh. Nuair a thèid am pàirt seòlaidh a toirt air falbh, glaodh an gnìomh-sguabadh a chaidh a dhìon.

## Eisimpleir cleachdaidh

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Paramadairean agus luachan tilleadh

- `dom`: am nod-ùrlair airson an cur a-steach
- `href`: seòladh a' cheangail leum, gu h-àbhaisteach `'/'`; nuair a thèid sreath fhalamh a thoirt seachad, thèid a thaisbeanadh mar phutan briogaidh
- `onTap(e)`: gnìomh-buann roghnach airson briogadh
- Luach tilleadh: `unmount()` gnìomh glanaidh, a bheir air falbh am nod agus a leigeas às foillseachaidhean thachartasan is cànan
