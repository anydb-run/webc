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

- `hook(replay = false)` tagastab `[on, emit]`. Sama tagasiside korduval tellimisel registreeritakse see ainult üks kord. Kui `replay` on lubatud, saavad uued tellijad kohe viimati käivitatud parameetrid
- `val(init)`: loob reageeriva väärtuse ja tagastab `[get, set, sub]`; kui väärtus ei muutu, jätab see `Object.is` abil teavitamise automaatselt vahele
- `calc(dep_li, fn)`: arvutab sõltuvussignaalide loendi põhjal tuletatud väärtuse ja tagastab `[get, unmount, sub]`
- `bind(src, fn)`: täidab tagasisidefunktsiooni kohe ühe korra ja jälgib muutusi, tagastades tellimuse tühistamise funktsiooni

## Valikuliste tagasisidete registreerimine ja tühistamine

`setter(apply)` loob registreerimisfunktsiooni ühe valiku või korraga asendatavate tagasisidete rühma jaoks, näiteks `let onError` ja `const setOnError = setter((fn) => (onError = fn))`. Funktsiooni `setOnError(fn)` kutsumisel tagastatakse käesoleva registreerimise tühistamisfunktsioon. Sama funktsiooni korduval määramisel ei eemaldata vana tühistamisfunktsiooni ega uue registreerimise tulemusi. `setOnError(null)` tühjendab tagasiside. Mitme parameetriga registreerimisel võtab `apply` kõik parameetrid vastu algjärjekorras ning tühistamisel tühjendatakse kogu rühm.

## Ühekordse kutse valikud

`optionsNew(define, defaults)` loob iga väljakutse jaoks sõltumatud valikud. `define(update)` tagastab nimega seadistamismeetodeid, `update` uuendab praegust instantsi ja tagastab selle. Kasutuse kohta vaata [Markdowni renderdamist](https://webc.site/zh/ui/markdown).

## Sisu edastamine vahelehtede vahel

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` kasutab brauseri sisseehitatud `BroadcastChannel`-i. `post(data)` saadab sõnumeid teistele samast päritolust ja sama nimega kanalilt instantsidele. Käesolev instants ei võta vastu enda saadetud sõnumeid. `on(fn)` tagastab sidestamise tühistamise funktsiooni; `close()` sulgeb kanali.
