# Maktaba ndogo sana ya asili ya DOM ya Wavuti

Seti ya zana za asili za kivinjari za uendeshaji wa DOM, ufungaji wa matukio na usafishaji unaoweza kurudiwa bila kutegemea vyombo vya upande wa tatu, inayobadilisha msimbo wa kiolezo ulioandikwa kwa mkono na inaendana na majaribio ya DOM yasiyo na kichwa.

## Mfano wa matumizi

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Thibitisha')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Vianzio vinavyotolewa

- Uundaji wa nodi: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (huweka `type="button"` kiotomatiki), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Usomaji na uandishi wa nodi: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Uendeshaji wa muundo wa mti: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Matukio na usafishaji: `$on(el, evt, fn, opt)` (inaunga mkono uchoraji ramani wa `tap -> click` na usikilizaji wa kusogeza unaotumika), `$hub(target, evt, fn)` (kwa msingi wa `WeakMap + Set` hushirikisha msikilizaji mmoja wa asili kwa tukio lengwa na hujifungua kiotomatiki wakati idadi inapofikia sifuri), `$esc(fn)`, `un = $un(un_li, onDone)`
