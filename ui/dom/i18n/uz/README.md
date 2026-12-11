# Minimalistik native Web DOM primitivlari kutubxonasi

Uchinchi tomon bogʻliqliklarisiz brauzerning native DOM operatsiyalari, hodisalarni bogʻlash va idempotent tozalash vositalari toʻplami boʻlib, qoʻlda yozilgan shablon kodlarini almashtiradi va boshsiz DOM testlariga mos keladi.

## Foydalanish misoli

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Tasdiqlash')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Eksport interfeysi

- Tugun yaratish: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (`type="button"` avtomatik oʻrnatiladi), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Tugunni oʻqish va yozish: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Daraxt operatsiyalari: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Hodisalar va tozalash: `$on(el, evt, fn, opt)` (`tap -> click` xaritalash va passiv scroll tinglashni qoʻllab-quvvatlaydi), `$hub(target, evt, fn)` (`WeakMap + Set` asosida maqsad hodisasi boʻyicha yagona native tinglovchini umumiy ishlatadi va nolga tushganda avtomatik ravishda bogʻlanishdan chiqaradi), `$esc(fn)`, `un = $un(un_li, onDone)`
