# Progreso at Easing ng Animasyon

Ikomputa ang mga glyph, posisyon, at opasidad sa iisang timeline. I-import lamang ang mga function ayon sa pangangailangan; hindi kailangan ng canvas o graphic device.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` pinipigilan ang halaga sa pagitan ng 0 at 1. Kapag tinawag ang `smooth(x)` sa mga halaga sa loob ng sakirap na saklaw, mas mabagal ang pagbabago sa magkabilang dulo.
- `progress(x, start, end)` bumabalik ng linear progress na naka-limit sa 0 hanggang 1. Ang `ramp` ay may kaparehong mga parameter, bumabalik ng smooth progress. Palitain ang start at end upang ibalik ang playback. Kapag pantay ang magkabilang halaga, ang progress ay agad na nagiging 1 mula 0 sa sandaling iyon.
- `press(x, start, end, power = 2.2)` nagbabalik ng exponent na pang-acceleration na progreso ng pagpiga. Mabagal ang pagsisimula sa unang yugto, bilis ng pag-arrive sa huling yugto. Mas malaki ang `power`, mas matulis ang impact bago ang pagkakalapit.
- `settle(t, damping = 18, freq = 34)` nagbabalik ng damped na sinusoidal impact pulse pagkatapos ng contact. Kung `t <= 0`, 0 ang baba, angkop upang i-superimpose ang micro-sink o rebound ng pag-arrive.
- `mix(a, b, u)` nagagawa ng interpolation ayon sa ratio. Kapag lumampas ang ratio sa saklaw na 0 hanggang 1, pinapalawak ito sa orihinal na direksyon.
- `follow(from, to, rate, dt, eps = 0)` exponential na lumalapit sa target ayon sa nakalipas na segundo `dt`. Mas malaki ang positibong `rate`, mas mabilis ang pag-follow. Kapag may positibong `eps` na ipinasok, kapag mas maliit ang natitirang distansya kaysa sa halagang iyon, direkta nang ibabalik ang target para madali ang pagstop ng refresh.
- `TURN` ay tumutukoy sa radian ng isang buong siklo.

Hindi niniingatan ng mga function ang playback state, hindi nila nagco-create ng timer, at hindi kailangan ng unload.
