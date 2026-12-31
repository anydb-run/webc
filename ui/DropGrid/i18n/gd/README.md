# Menù de shnàithean a chuirear an òrdugh gu fèin-obrachail

Rach `webc add DropGrid`. Leudaichidh a' phutan triantanach cruinn pannal de shnàithean, freagarrach airson bàraichean-innealan agus uinneagan-pop-up logaidh-a-steach. Taghaidh am pannal àireamh nan sreathan is nan colbhan a rèir leud a' chonnairich, an fhànas a tha air fhàgail san t-sùil-fhàinne agus leud an leubail as fhaide; tha an sreath mu dheireadh meadhanach. Ma tha an àirde ro ghoirid, faodar a scrollachadh.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Barrachd gnìomhan', ['Dèan leth-bhreac', 'Co-roinn'])
```

- `DropGrid(dom, item_li, cls?)` cleachdas leud `dom` gus na snàithean a chur an òrdugh. Is e stoidhle a' phutain a bhrosnaicheas am pannal a th' ann an `cls`; `BtnC` 's e an roghainn àbhaisteach.
- Tha gach nì na `[fòn-cùlaibh, ainm-stoidhle an t-snàithe]`; rèitich an snàthadh le `.CopyIcon > .Ico`. Bidh `init(title, label_li)` a' ùrachadh ainm na leughadair-sgrìn aig a' phutann agus teacsa nan roghainnean aig an aon àm; thèid pannal air fhosgladh a thomhas a-rithist.
- Gluais eadar sreathan no chlì is deas le putanan-srutha; brùth Enter gus gnìomh a dhèanamh, agus Esc gus am pannal a dhùnadh agus an cuimseachadh a thoirt air ais don phutann. Cleachdas am co-phàirt loighic suidheachaidh is dùnaidh [DropMenu](https://webc.site/zh/ui/DropMenu). Call `unmount()` mus tèid a thoirt air falbh.
- Ma tha feum agad air cuid de phutanan a shealltainn gu dìreach taobh a-muigh, cleachd [DropBar](https://webc.site/zh/ui/DropBar).
