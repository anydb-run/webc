# Minimālistiska natīvā Web DOM primitīvu bibliotēka

Natīvu pārlūkprogrammas DOM darbību, notikumu piesaistes un idempotentas tīrīšanas rīku kopums bez trešo pušu atkarībām, kas aizstāj manuāli rakstītu šablonkodu un ir saderīgs ar headless DOM testēšanu.

## Lietošanas piemērs

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Apstiprināt')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Eksportējamā saskarne

- Mezglu izveide: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (automātiski iestata `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Mezglu lasīšana un rakstīšana: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Darbības ar koka struktūru: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Notikumi un tīrīšana: `$on(el, evt, fn, opt)` (atbalsta `tap -> click` kartēšanu un pasīvo ritināšanas klausīšanos), `$hub(target, evt, fn)` (izmantojot `WeakMap + Set`, katrai mērķa un notikuma kombinācijai kopīgo vienu natīvo klausītāju un automātiski atceļ piesaisti, kad skaits samazinās līdz nullei), `$esc(fn)`, `un = $un(un_li, onDone)`
