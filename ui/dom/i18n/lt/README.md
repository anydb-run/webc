# Minimali natyvinio Web DOM primityvių biblioteka

Natūralių naršyklės DOM operacijų, įvykių surišimo ir idempotentinio valymo įrankių rinkinys be trečiųjų šalių priklausomybių, pakeičiantis rankiniu būdu rašomus šabloninius kodo fragmentus ir suderinamas su DOM testavimu be galvos.

## Naudojimo pavyzdys

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Patvirtinti')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Eksportuojami metodai

- Mazgo kūrimas: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (automatiškai nustato `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Mazgo duomenų skaitymas ir rašymas: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Medžio operacijos: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Įvykiai ir valymas: `$on(el, evt, fn, opt)` (palaiko `tap -> click` atitikimą ir pasyvų slinkties stebėjimą), `$hub(target, evt, fn)` (pasitelkdamas `WeakMap + Set` bendrina vieną natūvinį klausytoją pagal tikslo įvykį ir automatiškai atšaukia jį pasiekus nulį), `$esc(fn)`, `un = $un(un_li, onDone)`
