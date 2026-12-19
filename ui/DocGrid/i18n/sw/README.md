# Muundo wa msingi wa mpangilio unaolingana na nyaraka na ukurasa wenye kurejea

Mfumo wa gridi unaojibu kwa mtindo pekee, unaojaribu tena alama za mpangilio za `Lg` ili kutoa fremu ya nje ya upana wa juu kabisa ya `.PageW` iliyo sawa, pamoja na kanuni za mpangilio za nyaraka zenye ngazi tatu (`.DocGrid`) na maonyesho ya ngazi mbili (`.Col2`).

## Mambo muhimu ya muunganisho

Ingiza mtindo kwenye eneo la kuingilia ukurasa, kisha weka nodi zilizopo kwa mpangilio: safu ya kushoto, maandishi ya kati, orodha. Iwapo hakuna orodha, ongeza `NoToc` kwenye chombo; iwapo hakuna safu ya pembeni, ongeza `NoSide`. Badilisho la breakpoints hudalishwa na CSS; ukurasa haibidi kusajili msikilizaji wa ukubwa wa dirisha.

## Mfano wa Matumizi

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Maelezo ya Madarasa ya Mitindo

- `.PageW`: inatumia tena `--w-max` (chaguo-msingi `1360px`) na `--pad-x`, na inahakikisha ulinganifu wa pikseli kushoto na kulia na `.Nav` (maudhui kama safu ya pembeni hayahitaji tena fidia ya margin hasi)
- `.DocGrid` hufanya maandishi ya kati yachukue upana uliosalia kati ya safu mbili za pembeni. Upana wa juu kabisa wa safu ya pembeni ni `236px`, na upana wa juu kabisa wa orodha ni `216px`; kila moja huwekewa kikomo cha ndani ya `34%` na `24%` ya upana wa chombo, mtawalia. Iwapo upana wa viewport haupitii `1100px`, `.Toc` ya kulia hufichwa; iwapo haupitii `760px`, mpangilio hupunguzwa kuwa safu moja.
- `.DocGrid.NoSide`: Muundo wa safu mbili wakati usafirishaji wa upande wa kushoto hautapatikani
- `.DocGrid.NoToc`: Bila orodha ya maudhui ya kulia, safu ya kulia hupatikana tena, na kuruhusu eneo kuu la maandishi kutumia upana uliosalia (inaweza kuunganishwa na `.WideSide` na `.NoSide`)
- `.DocGrid.WideSide` huongeza upana wa juu kabisa wa safu ya pembeni hadi `252px`, jambo linalofaa kwa kadi za mstari wa wakati. Iwapo upana wa viewport haupitii `1180px`, orodha hufichwa; iwapo haupitii `860px`, mpangilio hupunguzwa kuwa safu moja.
- `.Col2` hutumia Flex kufanya safu mbili za ndani za `.Col` ziwe na upana sawa. Iwapo upana wa viewport haupitii `900px`, safu hizo mbili hupangwa moja juu ya nyingine.
