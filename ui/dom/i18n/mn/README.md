# Минималист натив вэб DOM примитивийн сан

Гуравдагч талын хамааралгүй, браузерын натив DOM-ыг ажиллуулах, үйл явдал холбох, иделент чөлөөлөх хэрэгслийн багц бөгөөд гараар бичдэг загвар кодыг орлохын зэрэгцээ толгойгүй DOM тесттэй нийцнэ.

## Хэрэглээний жишээ

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Баталгаажуулах')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Гаргах интерфейсүүд

- Сүүл үүсгэх: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (автоматаар `type="button"` тохируулна), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Сүүл унших-бичих: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Модон бүтэцтэй ажиллах: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Үйл явдал ба чөлөөлөх: `$on(el, evt, fn, opt)` (`tap -> click` тохируулга болон саармаг гүйлгээний хяналтыг дэмжинэ), `$hub(target, evt, fn)` (`WeakMap + Set` дээр суурилсан, зорилгын үйл явдал бүрээр нэг натив хяналт хуваалцаж, тоо тэг болоход автоматаар тайлагдана), `$esc(fn)`, `un = $un(un_li, onDone)`
