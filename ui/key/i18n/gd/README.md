# Sgrùdadh staid ionntraidh clàr-bhriogha agus trigeadh ruigsinneachd

Tha e a' toirt seachad co-dhùnadh air eileamaidean ionntroide in-atharrachaidh agus ceangal gnìomhachaidh Enter / Space air an clàr-bhriogha, airson putanan gnàthaichte agus iuchraichean goirid coitcheann.

## Prìomh phuingean ceangail

Nuair a bhios tu a' ceangal gnìomhachdachadh clàr-imeachdainn do chontrolaichean gnàthaichte, cleachd `onKeyTap(el, fn)` gus iuchraichean Enter agus Spàs a cheangal, agus nuair a bhios tu a' toirt air falbh, ruith an gnìomh dì-cheangail a thilleas e. Tha gnìomhachdachadh clàr-imeachdainn aig putanan tùsail mar-thà. Airson iuchraichean goirid duilleig, faodaidh tu `isEditable(event.target)` a chleachdadh an toiseach gus ionadan teacsa a chur às.

## Eisimpleir cleachdaidh

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Eadar-aghaidhean às-mhalairt

- `isEditable(el)`：Co-dhùnaidh a bheil an nód na `INPUT`, `TEXTAREA`, `SELECT` no raon in-atharrachaidh
- `onKeyTap(el, fn)`：Ceanglaicheas e trigeadh iuchraichean `Enter` agus `Space` ri nód nach e putan tùsail a th' ann, agus tilleas e gnìomh airson an ceangal a bhriseadh

## Liostaichean, grìdichean agus tabaichean

- `verticalStep(event)` tilleas `-1` nuair a bhros iuchair suas, agus `1` nuair a bhros iuchair sìos.
- `horizontalStep(event, root?)` làimhsicheas iuchraichean clì is deise a rèir stiùir an leughaidh. Mar bhun-roghainn, cleachdaidh e stiùir an sgrìobhainn; nuair a thèid coimeas a chur, dearbhaich e a rèir fìor stiùir rèiteachaidh a' choimeis.
- Tha an dà ghnìomh dìreach a' cur bacadh air giùlan bunaiteach nan iuchraichean san stiùir chomhfhreagarrach. Airson iuchraichean eile, iuchraichean rè sgrìobhadh le modh-inntrigidh, agus tachartasan a chaidh a làimhseachadh mar-thà, tilleas iad `0`.
- `cycleIndex(index, delta, size)` cruinnicheas timcheall air ceannan an liosta a rèir ceum `1` no `-1`. Nuair nach eil roghainn ann, tòisichidh e bhon chiad eileamaid no bhon fhear mu dheireadh; airson liosta fhalamh, tilleas e `-1`.
