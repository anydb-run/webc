# @webc.site/rx

’n Ligte reaktiewe primitiefbibliotheek vir funksionele komponente, gebaseer op die teruggee van arrays eerder as klasinstansies.

Verskaf die veranderlike-toestandhouer `val`, die afgeleide waarde met verskeie bronne `calc` en die kanteffekkoppeling `bind`; die hele pakket is slegs 30 reëls lank en het geen eksterne afhanklikhede nie.

## Gebruik

Demo afkomstig van [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Skep responsiewe waardes [leesfunksie, skryffunksie, intekenfunksie] en afgeleide berekeningswaardes
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Werk die brontoestand by, wat afgeleide herberekeninge en bindingsoproepe outomaties aktiveer.
countSet(3)

// Skakel afgeleide luisteraars en newe-effekte af
unBind()
stopCalc()
```

## Koppelvlak

### val

`val(init)` skep ’n toestandhouer en gee die drieledige tuple `[get, set, sub]` terug:

- `get()`：Lees die huidige statuswaarde
- `set(next)`：Deur `Object.is` te gebruik om duplikate te verwyder; wanneer die waarde verander, word almal wat ingeteken is ingelig en die nuwe waarde word terugbesorg
- `sub(fn)`：Registreer die veranderings-terugroepfunksie `fn(cur)` en gee die ontsubskripsiefunksie `() => boolean` terug

### calc

`calc(dep_li, fn)` ontleen ’n skryfbeskermde reaktiewe waarde uit die afhanklikheidsbronarray en gee die drietal `[get, stop, sub]` terug:

- `dep_li`: Lys van afhanklikheidstoestande, waar elke item ’n responsiewe bron in die formaat `[get, ..., sub]` is
- `fn(...values)`：'n suiwer funksie wat die huidige waardes van elke afhanklikheid ontvang en afgeleide resultate bereken
- `stop()`：Kanselleer in een enkele operasie alle intekeninge op alle stroomopwaartse afhanklikhede; kan aangeroep word wanneer die komponent onttrek word

### bind

`bind(src, fn)` roep `fn(src[0]())` onmiddellik een keer met die huidige waarde aan en inteken daarna in vir daaropvolgende veranderings.

Gee die ontskryf-funksie terug, direk gekombineer met die komponent se `unmount()`-opruiingsproses.
