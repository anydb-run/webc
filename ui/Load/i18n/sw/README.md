# Animation ya kupakia ya CSS pekee

Kuingiza `Load` pekee kunatosha kuonyesha uhuishaji wa kupakia wa pete. Ukurasa ambao tayari umeingiza `Lg` utatumia rangi na mandhari ya kioo yake; pia unaweza kutumia `--c-load` kuweka rangi ya pete. Kijenzi hiki hujipangia kiotomatiki kwa mipangilio ya mfumo inayopunguza athari zinazotikisika, na hakuna uendeshaji wa JS.

## Mambo muhimu ya kuunganisha

Weka nodi ya `Load` katika eneo linalosubiri; unapoanza ombi, weka `aria-busy` kwenye kioo, na baada ya kukamilika, ondoa kiashiria na urudishe hali hiyo. Ndani ya kitufe tumia `Load Sm` huku ukiweka `disabled` ya asili; upande unaoitisha ndio utaoamua wakati wa kuifungua tena.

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
- `.LoadBox` huonyesha uhuishaji wa kupakia katikati ya eneo la maudhui, na urefu wake wa chini wa kawaida ni `120px`.
- `.LoadBox.LoadFloat` huonyesha uhuishaji wa kupakia katikati ya dirisha la mtazamo; inafaa wakati msimbo wa pop-up bado haujakwishapakuliwa na hakuna kioo cha pop-up kilichopo kwenye ukurasa. Haizuia mibofyo.
