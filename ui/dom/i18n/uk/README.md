# Мінімалістична нативна бібліотека примітивів Web DOM

Набір інструментів для нативної роботи з DOM у браузері, прив’язки подій та ідемпотентного очищення без сторонніх залежностей; замінює ручний шаблонний код і сумісний із тестуванням безголового DOM.

## Приклад використання

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Підтвердити')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Експортовані інтерфейси

- Створення вузлів: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (автоматично встановлює `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Читання та запис вузлів: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Операції з деревом: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Події та очищення: `$on(el, evt, fn, opt)` (підтримує зіставлення `tap -> click` і пасивне прослуховування прокручування), `$hub(target, evt, fn)` (на основі `WeakMap + Set` використовує спільний єдиний нативний слухач для події кожної цілі та автоматично відв’язує його, коли кількість слухачів стає нульовою), `$esc(fn)`, `un = $un(un_li, onDone)`
