# Minimalistang Responsive na Container ng Value at Deribadong Subscription

Zero-dependency na pure-function na responsive na signal container，nagbibigay ng state container、derived computation、at side-effect binding。

## Halimbawa ng Paggamit

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Mga Inilabas na Interface

- `hook(replay = false)`：Gumagawa ng modular na subscription bus na nakabase sa `Set` na may `[on, emit]`; kapag naka-enable ang `replay`, agad na matatanggap ng mga susunod na subscriber ang mga parameter mula sa huling pag-trigger
- `val(init)`：Gumagawa ng responsive na value at nagbabalik ng `[get, set, sub]`，kapag hindi nagbago ang value，awtomatikong nilalaktawan ang notification gamit ang `Object.is`
- `calc(dep_li, fn)`：Gumagawa ng derived value batay sa listahan ng mga dependency signal，nagbabalik ng `[get, unmount, sub]`
- `bind(src, fn)`：Agad na isinasagawa ang callback nang isang beses at nag-su-subscribe sa mga pagbabago，nagbabalik ng function para kanselahin ang subscription
