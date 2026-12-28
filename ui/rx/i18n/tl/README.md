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

- Ang `hook(replay = false)` ay nagbabalik ng `[on, emit]`. Kapag paulit-ulit na nirehistro ang parehong callback, isang beses lang itong ire-rehistro. Pag naka-on ang `replay`, agad na matatanggap ng mga bagong subscriber ang mga parameter ng huling pag-trigger
- `val(init)`：Gumagawa ng responsive na value at nagbabalik ng `[get, set, sub]`，kapag hindi nagbago ang value，awtomatikong nilalaktawan ang notification gamit ang `Object.is`
- `calc(dep_li, fn)`：Gumagawa ng derived value batay sa listahan ng mga dependency signal，nagbabalik ng `[get, unmount, sub]`
- `bind(src, fn)`：Agad na isinasagawa ang callback nang isang beses at nag-su-subscribe sa mga pagbabago，nagbabalik ng function para kanselahin ang subscription

## Pagrehistro at pagkansela ng mga opsyonal na callback

Ang `setter(apply)` ay lumilikha ng isang registration function para sa isang opsyon o isang grupo ng mga callback na sabay-sabay na papalitan, halimbawa, `let onError` at `const setOnError = setter((fn) => (onError = fn))`. Ang pagtawag sa `setOnError(fn)` ay nagbabalik ng cancellation function para sa pagkakarehistrong ito. Kapag paulit-ulit na itinakda ang parehong function, hindi mabubura ang lumang cancellation function dahil sa bagong rehistro. Nililinis ng `setOnError(null)` ang callback. Sa multi-parameter registration, tinatanggap ng `apply` ang lahat ng parameter ayon sa orihinal na pagkakasunod-sunod, at sa pagkansela, buong grupo ang nililinis.

## Mga opsyon para sa isang beses na pagtawag

`optionsNew(define, defaults)` lumilikha ng mga hiwalay na opsyon para sa bawat pagtawag. `define(update)` ay nagbabalik ng isang pangkat ng mga setter method na may pangalan, at ang `update` ay ina-update ang kasalukuyang instance at inibalik nito. Para sa paggamit, tingnan ang [Pag-render ng Markdown](https://webc.site/zh/ui/markdown).

## Pag-broadcast sa pagitan ng mga tab

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

Gumagamit ang `bc(name)` ng native na `BroadcastChannel` ng browser. Ipinapadala ng `post(data)` ang mensahe sa ibang instance sa parehong origin at pangalan ng channel. Hindi tinatanggap ng instance na ito ang mga mensaheng ipinadala nito mismo. Nagbabalik ang `on(fn)` ng unregister function, at isinasara ng `close()` ang channel.
