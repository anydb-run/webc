# Muundo wa msingi wa mpangilio unaolingana na nyaraka na ukurasa wenye kurejea

Mfumo wa gridi unaojibu kwa mtindo pekee, unaojaribu tena alama za mpangilio za `Lg` ili kutoa fremu ya nje ya upana wa juu kabisa ya `.PageW` iliyo sawa, pamoja na kanuni za mpangilio za nyaraka zenye ngazi tatu (`.DocGrid`) na maonyesho ya ngazi mbili (`.Col2`).

## Mfano wa Matumizi

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Maelezo ya Madarasa ya Mitindo

- `.PageW`: inatumia tena `--w-max` (chaguo-msingi `1360px`) na `--pad-x`, na inahakikisha ulinganifu wa pikseli kushoto na kulia na `.Nav` (maudhui kama safu ya pembeni hayahitaji tena fidia ya margin hasi)
- `.DocGrid`: Ngazi tatu hujaza `.PageW` kabisa (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); kwenye skrini ndogo, `.Toc` ya kulia hujificha kiotomatiki na kujikusanya kuwa ngazi moja
- `.DocGrid.NoSide`: Muundo wa safu mbili wakati usafirishaji wa upande wa kushoto hautapatikani
- `.DocGrid.NoToc`: Bila orodha ya maudhui ya kulia, safu ya kulia hupatikana tena, na kuruhusu eneo kuu la maandishi kutumia upana uliosalia (inaweza kuunganishwa na `.WideSide` na `.NoSide`)
- `.DocGrid.WideSide`: Hupanua safu ya kushoto (`--w-side-wide`, inayofaa kwa orodha ya kadi za mstari wa wakati); chini ya `860px` hujikusanya kuwa ngazi moja
- `.Col2`: Kikoa cha safu mbili zenye upana sawa (kitumike pamoja na safu ndogo za `.Col`), chini ya `900px` hujikunja kuwa safu moja
