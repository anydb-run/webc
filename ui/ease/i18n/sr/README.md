# Напредак анимације и ублажавање

У истом временском оквиру израчунавају се глифови, положаји и непрозирност. Функције се увозе по потреби, без плоче или графичког уређаја.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` ограничава вредност на опсег од 0 до 1. Позивом `smooth(x)` на вредност из тог опсема, промена се успорава на обема крајевима.
- `progress(x, start, end)` враћа линеарни напредак ограничен на опсег од 0 до 1. `ramp` има исте параметре и враћа глатки напредак. Разменом почетне и крајње вредности постиже се реверза. Када су једнаке, напредак у том тренутку прелази директно из 0 у 1.
- `press(x, start, end, power = 2.2)` vraća napredak pritiska ubrzan stepenim zakonim, s blagim pokretanjem u početnom delu i ubrzanim slegavanjem na kraju. Što je `power` veći, to je udarac pre slegavanja odlučniji.
- `settle(t, damping = 18, freq = 34)` vraća prigušen sinusoidalni udarni impuls nakon trenutka dodira. Za `t <= 0` vraća 0, pogodno za preklapanje mikro-potapanja ili odskoka pri slegavanju.
- `mix(a, b, u)` интерполира пропорционално. Када пропорција излази ван опсега од 0 до 1, екстраполира у истом смеру.
- `follow(from, to, rate, dt, eps = 0)` експоненцијално приближава циљ у односу на протекле секунде `dt`. Што је позитиван `rate` већи, праћење је брже. Уносом позитивног `eps`, када преостало растојање падне испод те вредности, враћа се циљ директно, што олакшава заустављање освежавања.
- `TURN` представља радијане пуне кружнице.

Функције не чувају стање репродукције, не креирају тајмере и не захтевају уклањање.
