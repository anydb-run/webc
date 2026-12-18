# Containgeadh luachan freagairteach sònraichte agus fo-sgrìobhadhean às a dh'aindeoin

Containgeadh comharran freagairteach le gnìomhan glan gun eisimeileachdan, a' toirt seachad containgeadh staid, àireamhachadh às a dh'aindeoin agus ceangal buaidhean taobhach.

## Eisimpleir cleachdaidh

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Eadar-aghaidhean a-mach

- `hook(replay = false)`：cruthaich bus fo-sgrìobhaidh modhail stèidhichte air `Set` `[on, emit]`; nuair a thèid `replay` a chur air, gheibh fo-sgrìobhadairean às dèidh sin paramadairean an truiceir mu dheireadh sa bhad
- `val(init)`: Cruthaich luach freagairteach agus till `[get, set, sub]`; nuair nach atharraich an luach, thathar a' leigeil seachad fiosan gu fèin-ghluasadach tro `Object.is`
- `calc(dep_li, fn)`: Àireamh luach às a dh'aindeoin stèidhichte air liosta chomharran eisimeileachd, agus till `[get, unmount, sub]`
- `bind(src, fn)`: Ruit an cùl-gairm aon uair sa bhad agus fo-sgrìobh ri atharrachaidhean, agus till gnìomh airson an fo-sgrìobhadh a chur dheth
