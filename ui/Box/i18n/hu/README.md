# Modális pop-up ablak (támogatja a fedőréteget, a bezáró gombot és az Esc billentyűvel történő bezárást)

Középre igazított, áttetsző, elmosódott hátterű modális ablak, amely testreszabható kártyatartalmat és bezárási vissza hívást támogat.

## Példa a használatra

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Súgóüzenet')
  $add(card, title)
  return () => {}
})
```

## Paraméterek magyarázata

- `render(card, boxClose)`：bekapcsolja a pop-up tartalmát, és visszaadhatja a tisztítási zárlatot
- A célkonténerhez való csatolás, alapértelmezés szerint a `$root()` használata
- `cls`: A `.Box` gyökércsomóhoz hozzáadott további osztálynév (például a `Wide` széles pop-up ablakhoz)
- Az ablak bezárása után futtató értesítési callback-függvény
- `closable`：Meghatározza, hogy a fedőréteg, a jobb felső sarokban található gomb és az `Esc` billentyű segítségével bezárható-e; alapértelmezés szerint `true`
