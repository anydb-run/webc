# Minimalistlik reageeriv väärtusekonteiner ja tuletatud jälgimine

Sõltuvusteta puhtate funktsioonide põhine reageeriv signaalikonteiner, mis pakub olekukonteinerit, tuletatud arvutusi ja kõrvalmõjude sidumist.

## Kasutusnäide

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Eksporditavad liidesed

- `hook(replay = false)`：Loo `Set`-põhine modulaarne tellimussõlm `[on, emit]`; kui `replay` on lubatud, saavad hilisemad tellijad kohe viimati käivitatud parameetrid
- `val(init)`: loob reageeriva väärtuse ja tagastab `[get, set, sub]`; kui väärtus ei muutu, jätab see `Object.is` abil teavitamise automaatselt vahele
- `calc(dep_li, fn)`: arvutab sõltuvussignaalide loendi põhjal tuletatud väärtuse ja tagastab `[get, unmount, sub]`
- `bind(src, fn)`: täidab tagasisidefunktsiooni kohe ühe korra ja jälgib muutusi, tagastades tellimuse tühistamise funktsiooni
