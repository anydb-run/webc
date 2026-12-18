# Minimalist native Web DOM primitives kitabxanası

Heç bir üçüncü tərəf asılılığı olmayan, brauzerin native DOM əməliyyatları, hadisə bağlanması və idempotent təmizləmə üçün alətlər dəstidir; əl ilə yazılan şablon kodun əvəzini tutur və headless DOM testləri ilə uyğundur.

## İstifadə nümunəsi

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Təsdiqlə')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## İxrac olunan interfeyslər

- Düğüm yaratma: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (avtomatik olaraq `type="button"` təyin edir), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Düğüm oxuma və yazma: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Ağac əməliyyatları: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Hadisələr və təmizləmə: `$on(el, evt, fn, opt)` (`tap -> click` uyğunlaşdırmasını və passiv sürüşdürmə dinləməsini dəstəkləyir), `$hub(target, evt, fn)` (`WeakMap + Set` əsasında hədəf hadisələri üzrə vahid native dinləyicini paylaşır və sıfırlananda avtomatik olaraq bağlanır), `$esc(fn)`, `un = $un(un_li, onDone)`
