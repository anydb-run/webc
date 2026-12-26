# Progresi i animacionit dhe amortizimi

Llogarit glijfët, pozicionin dhe transparencën në të njëjtin bosht kohor. Mjafton t'i importoni funksionet sipas nevojes, pa kanvas ose pajisje grafike.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` kufizon vlerën numerike nga 0 në 1. Thirrja e `smooth(x)` për vlerat në këtë interval, lejon që ndryshimet të ngadalësohen në të dyja skajet.
- `progress(x, start, end)` kthen progres linear të kufizuar nga 0 në 1. `ramp` ka parametra të njëjtë, por kthen progres të butë. I ndërroni vlerat e fillimit dhe fundit për ta riprodhuar në anashtas. Kur të dyja të jenë të barabarta, progresi kalon direkt nga 0 në 1 në atë çast.
- `press(x, start, end, power = 2.2)` kthen përparimin e shtypjes me nxitim fuqie, faza fillestare fillon butë, faza përfundimtare nxiton deri në vendosje. Sa më e madhe `power`, aq më i prerë lëvizja para vendosjes së goditjes.
- `settle(t, damping = 18, freq = 34)` kthen impuls sinusoid të amortizuar pas momentit të kontaktit. Kur `t <= 0`, kthen 0; i përshtatshëm për mbivendosje të zbrisjeje të lehtë ose rikthimi.
- `mix(a, b, u)` bën interpolim proporcional. Kur raporti të dalë jashtë intervalit 0 deri në 1, ai vazhdon të zgjatet në të njëjtin drejtim.
- `follow(from, to, rate, dt, eps = 0)` afrohet eksponencialisht te hobi sipas numrit të sekondave të kaluara `dt`. Sa më e madhe të jetë `rate` pozitive, aq më shpejt ndjek hobi. Kur të kalohet një `eps` pozitive, nëse distanca e mbetur është më e vogël se kjo vlerë, kthen hobi direkt, duke lehtësuar ndaljen e rifreskimit.
- `TURN` përfaqëson radianet e një rrotullimi të plotë.

Funksionet nuk ruajnë gjendjen e riprodhimit, nuk krijojnë kronometra dhe nuk duhen të zbarkohen.
