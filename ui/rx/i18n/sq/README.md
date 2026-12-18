# Kontejner minimal dhe reagues vlerash me abonime të nxjerra

Kontejner sinjalesh reagues me funksione të pastra dhe pa varësi, që ofron kontejner gjendjeje, llogaritje të nxjerra dhe lidhje me efekte anësore.

## Shembull përdorimi

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Interfaçet e eksportuara

- `hook(replay = false)`：Krijon një magjistare abonesh modulare, bazuar në `Set`, me `[on, emit]`; kur `replay` aktivizohet, abonentët e mëvonshëm marrin menjëherë parametrat e aktivizimit të fundit
- `val(init)`: krijon një vlerë reaguese dhe kthen `[get, set, sub]`; kur vlera nuk ndryshon, njoftimet anashkalohen automatikisht përmes `Object.is`
- `calc(dep_li, fn)`: nxjerr një vlerë të llogaritur bazuar në listën e sinjaleve të varësisë dhe kthen `[get, unmount, sub]`
- `bind(src, fn)`: ekzekuton menjëherë një herë funksionin e kthimit dhe abonohet ndaj ndryshimeve; kthen funksionin për anulimin e abonimit
