# Cynhwysydd gwerthoedd ymatebol syml iawn a chlymu deilliadol

Cynhwysydd signalau ymatebol swyddogaethau pur heb ddibyniaethau, sy'n darparu cynhwysydd cyflwr, cyfrifiadau deilliadol a chlymu effeithiau ochr.

## Enghreifftiau defnydd

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Rhyngwynebau allforio

- `hook(replay = false)`：creu bws tanysgrifio modiwlaidd `[on, emit]` yn seiliedig ar `Set`；pan fydd `replay` yn cael ei alluogi, bydd tanysgrifwyr dilynol yn derbyn ar unwaith y paramedrau a ysgogwyd ddiwethaf
- `val(init)`：Creu gwerth ymatebol a dychwelyd `[get, set, sub]`; os oes dim newid yn y gwerth, sgorio hysbysiadau'n awtomatig drwy `Object.is`
- `calc(dep_li, fn)`：Cyfrifo gwerth deilliadol yn seiliedig ar restr signalau dibynnol, a dychwelyd `[get, unmount, sub]`
- `bind(src, fn)`：Gweithredu'r callback unwaith ar unwaith a chlymu i newidiadau, a dychwelyd swyddogaeth canslo clym
