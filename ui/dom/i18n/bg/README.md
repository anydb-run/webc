# Минималистична библиотека за нативни Web DOM примитиви

Набор от инструменти за нативна DOM операция в браузъра, свързване на събития и идемпотентно почистване, без зависимости от трети страни. Заменя ръкописен шаблонен код и е съвместим с тестване на безглав DOM.

## Пример за употреба

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Потвърди')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Експортирани интерфейси

- Създаване на възли: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (автоматично задава `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Четене и запис на възли: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Операции с дървото: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Събития и почистване: `$on(el, evt, fn, opt)` (поддържа съответствие `tap -> click` и неактивно прослушване на превъртания), `$hub(target, evt, fn)` (на база `WeakMap + Set` споделя единичен нативен слушател за събития по целеви обект и автоматично го отменя при нулиране), `$esc(fn)`, `un = $un(un_li, onDone)`
