# Konteynera nirxên responsîv a hêsan û aboneyên ji wê derketî

Konteynera sînyalên responsîv a bi fonksiyonên saf û bêyî kêmasiyên derveyî; konteynera rewşê, hesabkirina ji nirxên din û girêdana bandorên alî pêşkêş dike.

## Mînakên bikaranînê

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Navgînên derxistinê

- `hook(replay = false)`：`Set`-ê li ser avakirina busa aboneya moduler `[on, emit]` ava dike; dema `replay` tê çalak kirin, aboneyên paşê yekser parametreyên cara dawî yên ku hatine tetmînkirin werdigirin
- `val(init)`: Nirxekî responsîv diafirîne û `[get, set, sub]` vedigere; dema nirx neguherî, bi `Object.is` agahdarkirin bixweber tê derbas kirin
- `calc(dep_li, fn)`: Li gorî lîsteya sînyalên girêdayî nirxekî hesabkirî derdixe; `[get, unmount, sub]` vedigere
- `bind(src, fn)`: Yek carê bixweber fonksiyona paşvevedanê pêk tîne û ji guherînên wê abone dibe; fonksiyona betalkirina aboneyê vedigere
