# Cruth-chluichidh rèiteachaidh do sgrìobhainnean freagairteach agus duilleagan

Siostam grìd freagairteach stoidhleach a-mhàin, a' ath-chleachdadh shoidhnichean rèiteachaidh `Lg` gus iomall rèiteachaidh le leud as motha `.PageW`, sgrìobhainn trì-earrannach (`.DocGrid`), agus rèiteachadh taisbeanaidh dà-earrannach (`.Col2`) a shònrachadh.

## Prìomh phuingean ceangail

Cuir a-steach stail aig beul na duilleige, agus cuir na nòdan a th’ ann mar-thà a-steach ann an òrdugh: bàr-taobh chlì, teacsa phrìomh, clàr-innse. Mura h-eil clàr-innse ann, cuir `NoToc` ris a’ chonaltraidh; mura h-eil bàr-taobh ann, cuir `NoSide` ris. Tha CSS a’ làimhseachadh gluasad eadar puingean-briste, chan fheum an duilleag an èisteachd air meud na h-uinneige a chlàradh.

## Eisimpleir chleachdaidh

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Mìneachadh air clasaidhean stoidhle

- `.PageW`：ath-chleachd `--w-max`（`1360px` mar roghainn àbhaisteach）agus `--pad-x`, agus cum e co-thaobhachadh piksel air an taobh chlì is deas ri `.Nav`（chan eil feum air lànachadh le iomall àicheil tuilleadh airson susbaint mar an taobh-bhàr）
- Leigidh `.DocGrid` le teacsa phrìomh an leud a tha air fhàgail eadar an dà bhàr-taobh a ghabhail. ’S e `236px` an leud as motha aig a’ bhàr-taobh, agus ’s e `216px` an leud as motha aig a’ chlàr-innse; tha gach fear dhiubh cuingichte gu `34%` agus `24%` de leud a’ chonaltraidh fa leth. Nuair nach eil leud na h-uinneige nas motha na `1100px`, thèid `.Toc` air an taobh dheas a fhalach; nuair nach eil e nas motha na `760px`, cruinnichidh e gu aon choloine.
- `.DocGrid.NoSide`: Cruth dà-cholbh nuair nach eil seòladh air an taobh chlì
- `.DocGrid.NoToc`: Nuair nach eil clàr-innse air an taobh dheas, leigidh e às an earrann dheas agus leigidh e leis an raon-phrìomh-shusbaint leud a tha air fhàgail a chleachdadh (comasach air a chur còmhla ri `.WideSide` agus `.NoSide`)
- Thogaidh `.DocGrid.WideSide` an leud as motha aig a’ bhàr-taobh suas gu `252px`, rud a tha freagarrach do chairtean loidhne-ama. Nuair nach eil leud na h-uinneige nas motha na `1180px`, thèid a’ chlàr-innse a fhalach; nuair nach eil e nas motha na `860px`, cruinnichidh e gu aon choloine.
- Bidh `.Col2` a’ cleachd Flex gus an dà fho-choloine `.Col` a dhèanamh co-leudach. Nuair nach eil leud na h-uinneige nas motha na `900px`, rèitichidh iad gu h-inghearach.
