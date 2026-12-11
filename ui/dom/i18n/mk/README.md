# Минималистичка библиотека со нативни веб DOM-примитиви

Сет алатки за нативни DOM-операции во прелистувач, поврзување настани и идемпотентно чистење, без зависности од трети страни; го заменува рачно пишаниот шаблонски код и е компатибилен со headless DOM-тестирање.

## Пример за употреба

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Потврди')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Извезени интерфејси

- Креирање јазли: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (автоматски поставува `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Читање и запишување јазли: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Операции врз дрвото: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Настани и чистење: `$on(el, evt, fn, opt)` (поддржува мапирање `tap -> click` и пасивно следење на скролувањето), `$hub(target, evt, fn)` (врз основа на `WeakMap + Set`, споделува еден нативен слушател за секој настан на целта и автоматски го одврзува кога бројот ќе падне на нула), `$esc(fn)`, `un = $un(un_li, onDone)`
