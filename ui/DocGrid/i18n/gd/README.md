# Cruth-chluichidh rèiteachaidh do sgrìobhainnean freagairteach agus duilleagan

Siostam grìd freagairteach stoidhleach a-mhàin, a' ath-chleachdadh shoidhnichean rèiteachaidh `Lg` gus iomall rèiteachaidh le leud as motha `.PageW`, sgrìobhainn trì-earrannach (`.DocGrid`), agus rèiteachadh taisbeanaidh dà-earrannach (`.Col2`) a shònrachadh.

## Eisimpleir chleachdaidh

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Mìneachadh air clasaidhean stoidhle

- `.PageW`：ath-chleachd `--w-max`（`1360px` mar roghainn àbhaisteach）agus `--pad-x`, agus cum e co-thaobhachadh piksel air an taobh chlì is deas ri `.Nav`（chan eil feum air lànachadh le iomall àicheil tuilleadh airson susbaint mar an taobh-bhàr）
- `.DocGrid`: Trì earrannan a' lìonadh `.PageW` gu lèir (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); air sgrìn chumhang, thèid an `.Toc` air an taobh dheas a phasgadh gu fèin-obrachail agus a thionndadh gu aon earrann
- `.DocGrid.NoSide`: Cruth dà-cholbh nuair nach eil seòladh air an taobh chlì
- `.DocGrid.NoToc`: Nuair nach eil clàr-innse air an taobh dheas, leigidh e às an earrann dheas agus leigidh e leis an raon-phrìomh-shusbaint leud a tha air fhàgail a chleachdadh (comasach air a chur còmhla ri `.WideSide` agus `.NoSide`)
- `.DocGrid.WideSide`: A' leudachadh na h-earrann chlì (`--w-side-wide`, freagarrach airson clàr-innse cairtean loidhne-ama); fo `860px` thèid a phasgadh gu aon earrann
- `.Col2`: Cùis dà-cholbh le colbhan co-ionann leud (cleachd còmhla ri fo-cholbhan `.Col`), fo `900px` thèid a chruinneachadh gu aon cholbh
