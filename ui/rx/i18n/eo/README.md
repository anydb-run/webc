# Minimalisma respondebla valorujo kaj derivita abono

Sendependa, pura-funkcia respondebla signalujo, kiu provizas statan ujon, derivitajn kalkulojn kaj ligadon de flankefektoj.

## Ekzemploj de uzo

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Eksportitaj interfacoj

- `hook(replay = false)` rendas `[on, emit]`. La saman kromvokon redone aboni registras ĝin nur unufoje. Post ŝaltado de `replay`, novaj abonantoj tuj ricevas la parametrojn de la lasta aktivigo
- `val(init)`：Kreas respondeblan valoron kaj returnas `[get, set, sub]`; se la valoro ne ŝanĝiĝas, ĝi aŭtomate preterlasas sciigojn per `Object.is`
- `calc(dep_li, fn)`：Derivas kalkulitan valoron laŭ listo de dependaj signaloj kaj returnas `[get, unmount, sub]`
- `bind(src, fn)`：Tuj plenumas la revenofunkcion unufoje kaj abonas ŝanĝojn; returnas funkcion por nuligi la abonon

## Registriĝo kaj malregistriĝo de opcionaj kromvokoj

`setter(apply)` kreas registriĝan funkcion por unu opcio aŭ grupo de kromvokoj, kiujn oni anstataŭas kune, ekzemple `let onError` kaj `const setOnError = setter((fn) => (onError = fn))`. Vokado de `setOnError(fn)` rendas la malregistriĝan funkcion por ĉi-tiu registriĝo. Redone agordante la saman funkcion, la malnova malregistriĝa funkcio ne forigas la novan registriĝon. `setOnError(null)` malplenigas la kromvokon. Ĉe plurparametra registriĝo, `apply` ricevas ĉiujn parametrojn en la originala ordo, kaj ĉe malregistriĝo la tuta grupo estas forigata.

## Opcioj por unufoja vokado

`optionsNew(define, defaults)` kreas sendependajn opciojn por ĉiu voko. `define(update)` redonas aron de nomitaj agordaj metodoj; `update` ĝisdatigas la nunan ekzemplon kaj redonas ĝin. Vidu [Markdown-Rendado](https://webc.site/zh/ui/markdown) por ekzemploj.

## Trarabeta dissendado

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` uzas la denaskan `BroadcastChannel` de la retumilo. `post(data)` sendas mesaĝon al aliaj ekzemplaroj de la sama kanalo de sama origeno kaj nomo. Ĉi-tiu ekzemplaro ne ricevas mesaĝojn, kiujn ĝi mem sendis. `on(fn)` rendas funkcion por malkonekti, kaj `close()` fermas la kanalon.
