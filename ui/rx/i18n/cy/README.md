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

- `hook(replay = false)` yn dychwelyd `[on, emit]`. Pan gaiff yr un ôl-galw ei thedynnu eto, dim ond unwaith y caiff ei gofnodi. Ar ôl galluogi `replay`, bydd tanysgrifwyr newydd yn derbyn paramedrau'r tro diwethaf y cafodd ei ysgogi ar unwaith
- `val(init)`：Creu gwerth ymatebol a dychwelyd `[get, set, sub]`; os oes dim newid yn y gwerth, sgorio hysbysiadau'n awtomatig drwy `Object.is`
- `calc(dep_li, fn)`：Cyfrifo gwerth deilliadol yn seiliedig ar restr signalau dibynnol, a dychwelyd `[get, unmount, sub]`
- `bind(src, fn)`：Gweithredu'r callback unwaith ar unwaith a chlymu i newidiadau, a dychwelyd swyddogaeth canslo clym

## Cofnodi a dadgofnodi ôl-galwadau dewisol

`setter(apply)` yn creu ffwythiant cofnodi ar gyfer dewis neu grŵp o ôl-galwadau sy'n cael eu disodli gyda'i gilydd, er enghraifft `let onError` a `const setOnError = setter((fn) => (onError = fn))`. Pan gaiff `setOnError(fn)` ei alw, mae'n dychwelyd ffwythiant dadgofnodi'r cofnodiad hwn. Pan gaiff yr un ffwythiant ei osod eto, ni chaiff y ffwythiant dadgofnodi blaenorol ei ddileu y cofnodiad newydd. Mae `setOnError(null)` yn clirio'r ôl-galw. Wrth gofnodi lluosog baramedr, mae `apply` yn derbyn pob baramedr yn y drefn wreiddiol, ac wrth ddadgofnodi caiff y grŵp cyfan ei chlirio.

## Dewisiadau ar gyfer galw unwaith

Mae `optionsNew(define, defaults)` yn creu opsiynau annibynnol ar gyfer pob galw. Mae `define(update)` yn dychwelyd set o fethodi gosod enwedig, ac mae `update` yn diweddaru'r enghraifft gyfredol ac yn ei dychwelyd. Gweld [Renderio Markdown](https://webc.site/zh/ui/markdown) am ddefnydd.

## Darlledu ar draws tabiau

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` yn defnyddio `BroadcastChannel` gwreiddiol y porwr. Mae `post(data)` yn anfon neges at enghreifftiau eraill ar y sianel o'r un enw a'r un tarddiad. Nid yw'r enghraifft hon yn derbyn negesau a anfonwyd ganddi hi. Mae `on(fn)` yn dychwelyd ffwythiant dadgysylltu, ac mae `close()` yn cau'r sianel.
