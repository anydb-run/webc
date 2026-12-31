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

- `hook(replay = false)` `[on, emit]` vedigere. Dema yek callback dubare tê abonebûn, tenê carekê tê tomarkirin. Piştî ku `replay` tê çalak kirin, abonebûnên nû yekser parametreyên cara dawî ya aktîvkirinê werdigirin.
- `val(init)`: Nirxekî responsîv diafirîne û `[get, set, sub]` vedigere; dema nirx neguherî, bi `Object.is` agahdarkirin bixweber tê derbas kirin
- `calc(dep_li, fn)`: Li gorî lîsteya sînyalên girêdayî nirxekî hesabkirî derdixe; `[get, unmount, sub]` vedigere
- `bind(src, fn)`: Yek carê bixweber fonksiyona paşvevedanê pêk tîne û ji guherînên wê abone dibe; fonksiyona betalkirina aboneyê vedigere

## Tomarkirin û jêbirina callbackên vebijarkî

`setter(apply)` ji bo vebijarkekê an komeke callbackên ku bi hev tên guhertin, fonksiyoneke tomarkirinê diafirîne; wek mînak `let onError` û `const setOnError = setter((fn) => (onError = fn))`. Gazîkirina `setOnError(fn)` fonksiyona jêbirinê ya vê tomarkirinê vedigere. Dema heman fonksiyon dubare tê danîn, fonksiyona jêbirinê ya berê tomarkirina nû jî paşguh nake. `setOnError(null)` callbackê vala dike. Di tomarkirina pir-parametre de, `apply` hemû parametreyan bi rêza wan a orîjînal werdigire; di jêbirinê de hemû kom bi hev tê valakirin.

## Vebijarkên gazîkirina yekcarî

`optionsNew(define, defaults)` ji bo her bangdanekê vebijarkên serbixwe diafirîne. `define(update)` komek rêbazên mîhengkirinê yên navkirî vedigere, `update` nimûneya heyî nû dike û wê vedigere. Ji bo bikaranînê, binêre [Renderkirina Markdownê](https://webc.site/zh/ui/markdown).

## Belavkirina di navbera taban de

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` `BroadcastChannel`-a orîjînal a gerokê bi kar tîne. `post(data)` peyaman dişîne nimûneyên din ên heman orîjîn û heman navê kanalê. Ev nimûne peyamên ku xwe şandiye nêzîk nake. `on(fn)` fonksiyona veqetandinê vedigere; `close()` kanalê digire.
