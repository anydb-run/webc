# Минималистік нативті Web DOM примитивтері кітапханасы

Үшінші тарапқа тәуелділігі нөл браузер нативті DOM операциялары, оқиғаларды байланыстыру және идемпотентті тазарту құралдары жиынтығы; қолмен жазылатын үлгілік кодты алмастырып, DOM-сыз тестілеумен үйлесімді.

## Қолдану мысалы

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Растау')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Экспортталатын интерфейстер

- Түйін жасау: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (автоматты түрде `type="button"` белгіленеді), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Түйіндерді оқу және жазу: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Ағаш операциялары: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Оқиғалар мен тазарту: `$on(el, evt, fn, opt)` (`tap -> click` сәйкестендіруі мен пассивті айналдыруды бақылауды қолдайды), `$hub(target, evt, fn)` (`WeakMap + Set` негізінде нысан бойынша оқиғалар үшін бір нативті тыңдауышты бөліседі және санақ нөлге түскенде автоматты түрде байланыстан шығады), `$esc(fn)`, `un = $un(un_li, onDone)`
