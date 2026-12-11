# Puhtalt CSS-il põhinev laadimisanimatsioon

`Lg` kujundustokenitel põhinev kerge, üksnes stiilidega ringikujuline laadimisanimatsiooni komponent, mis kasutab vaikimisi tagasihoidlikke neutraalseid halltoone (saab üle kirjutada `--c-load`-iga), kohandub automaatselt vähendatud liikumise sätetega ega sisalda ühtegi JS-i käitusaja eksporti.

## Kasutusnäide

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Stiiliklasside kirjeldus

- `.Load`: vaikimisi `24x24px` ringikujuline laadimisindikaator
- `.Load.Sm`: kompaktne `16x16px` reasisene või nupu suurusega indikaator
- `.Load.Big`: silmatorkav `36x36px` laadimisindikaator
- `.LoadBox`: tsentreeritud kohahoidjakonteiner (vaikimisi minimaalse kõrgusega `120px`), mida kasutatakse sageli ajutise kohahoidjana enne asünkroonse sisu lisamist
