# Balio-kontainer minimalista erreaktibo eta deribaturiko harpidetzak

Mendetasunik gabeko funtzio hutsen seinale-kontainer erreaktiboa; egoera-kontainerrak, kalkulu deribatuekin eta alde-efektuen loturak eskaintzen ditu.

## Erabilera-adibidea

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Esportaturiko interfazeak

- `hook(replay = false)`：sortu `Set` batean oinarritutako harpidetza-bus modular bat `[on, emit]`；`replay` aktibatzen denean, ondorengo harpidedunek berehala jasoko dute azken aldiz aktibatutako parametroa
- `val(init)`: balio erreaktiboa sortzen du eta `[get, set, sub]` itzultzen du; balioa aldatzen ez denean, `Object.is` bidez jakinarazpena automatikoki saltatzen du
- `calc(dep_li, fn)`: menpe dauden seinaleen zerrendan oinarrituz balio deribatua kalkulatzen du, eta `[get, unmount, sub]` itzultzen du
- `bind(src, fn)`: deialdia berehala behin exekutatzen du eta aldaketen harpidetza egiten du; harpidetza bertan behera uzteko funtzioa itzultzen du
