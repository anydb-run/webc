# Coinníleoir luach freagrúil simplí agus fógraíochtaí díorthaithe

Coinníleoir comharthaí freagrúla glanfheidhme gan aon spleáchas, a sholáthraíonn coinníleoir stádais, ríomhanna díorthaithe agus nascadh éifeachtaí taobh.

## Samplaí úsáide

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Comhéadain easpórtáilte

- `hook(replay = false)`：cruthaíonn bus fógraíochta modúlach bunaithe ar `Set` `[on, emit]`; nuair a chuirtear `replay` ar siúl, gheobhaidh fógróirí níos déanaí na paraiméadair ón bpreabadh is déanaí láithreach
- `val(init)`: Cruthaíonn luach freagrúil agus tabhairtear ar ais `[get, set, sub]`; nuair nach n-athraíonn an luach, seachnaítear fógraí go huathoibríoch trí `Object.is`
- `calc(dep_li, fn)`: Ríomhann luach díorthaithe bunaithe ar liosta comharthaí spleáchais, agus tabhairtear ar ais `[get, unmount, sub]`
- `bind(src, fn)`: Riteann an cúlbhriseadh uair amháin láithreach agus foscróitear athruithe; tabhairtear ar ais an fheidhm chun an fógraíocht a chur deireadh léi
