# Llyfrgell fân-fyw DOM gwreiddiol ar gyfer y we

Set o offer gwreiddiol y porwr ar gyfer gweithredu DOM, rhwymo digwyddiadau a glanhau idempotent heb unrhyw ddibyniaethau trydydd parti, yn disodli cod sampl ysgrifennedig â llaw ac yn gydnaws â phrofiadau DOM di-anglodd.

## Enghraifft o ddefnydd

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Cadarnhau')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Rhyngwynebau allforio

- Soni creu nod: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (yn gosod `type="button"` yn awtomatig), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Darllen a ysgrifennu nodau: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Gweithrediadau coed: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Digwyddiadau a glanhau: `$on(el, evt, fn, opt)` (yn cefnogi mapio `tap -> click` a gwrando ar sgrolio pasif), `$hub(target, evt, fn)` (yn seiliedig ar `WeakMap + Set` i rannu un gwrthrych gwreiddiol ar gyfer digwyddiadau'r un targed ac yn datgysylltu'n awtomatig pan fydd y cyfrif yn sero), `$esc(fn)`, `un = $un(un_li, onDone)`
