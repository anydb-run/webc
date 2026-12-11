# Animation ya kupakia ya CSS pekee

Kipengele cha mzunguko wa kupakia kidogo kinachoundwa kwa mtindo pekee, kikitumia alama za usanifu za `Lg`. Kwa sifa chache hutumia rangi za kijivu zisizovutia sana (zinazoweza kubadilishwa kwa `--c-load`), ikizingatia mipangilio ya kupunguza mwendo, bila matokeo yoyote ya JS ya muda.

## Mifano ya matumizi

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Maelezo ya madarasa ya mtindo

- `.Load`: kiashiria cha upakiaji cha mduara cha `24x24px` kama chaguo-msingi
- `.Load.Sm`: kiashiria cha upakiaji cha `16x16px` kilichobana, cha ndani ya mstari au cha ukubwa wa kitufe
- `.Load.Big`: kiashiria cha upakiaji cha `36x36px` kinachoonekana wazi
- `.LoadBox`: kontena la nafasi lililowekwa katikati (urefu wa chini chaguo-msingi `120px`), hutumika mara nyingi kama nafasi kabla ya maudhui ya async kuwekwa
