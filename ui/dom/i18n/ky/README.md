# Минималисттик нативдүү Web DOM примитивдери китепканасы

Үчүнчү тарап көз карандылыктарын талап кылбаган браузердин нативдүү DOM операциялары, окуяларды байланыштыруу жана идиентемпенттик тазалоо куралдарынын жыйындысы; кол менен жазылган шаблондук кодду алмаштырып, DOMсуз тестирлөөлөр менен шайкеш келет.

## Колдонуу мисалы

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Ырастоо')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Экспорттолгон интерфейстер

- Түйүндөрдү түзүү: `$new(tag, cls)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（автоматтык түрдө `type="button"` коёт）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- Түйүндөрдү окуу жана жазуу: `$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$find(root, cls)`、`$style(el, obj)`
- Дарак түзүмүн башкаруу: `$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(parent, child)`、`$clear(el)`、`$root()`
- Окуялар жана тазалоо: `$on(el, evt, fn, opt)`（`tap -> click` шайкештигин жана скролду пассивдүү көзөмөлдөөнү колдойт）、`$hub(target, evt, fn)`（`WeakMap + Set` негизинде максат боюнча окуялар үчүн бир гана нативдүү угуп алуучуну бөлүшөт жана санагы нөлгө түшкөндө автоматтык түрдө байланышты алып салат）、`$esc(fn)`、`un = $un(un_li, onDone)`
