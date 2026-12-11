# Минималистичная библиотека нативных примитивов Web DOM

Набор инструментов для нативных операций с DOM браузера, привязки событий и идемпотентной очистки без сторонних зависимостей, заменяющий рукописный шаблонный код и совместимый с тестированием в headless DOM.

## Пример использования

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'ОК')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Экспортируемый интерфейс

- Создание узлов: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (автоматически устанавливает `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Чтение и запись узлов: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Древовидные операции: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- События и очистка: `$on(el, evt, fn, opt)` (поддерживает сопоставление `tap -> click` и пассивное прослушивание прокрутки), `$hub(target, evt, fn)` (на основе `WeakMap + Set` разделяет единый нативный обработчик по событию цели и автоматически отвязывает его при обнулении), `$esc(fn)`, `un = $un(un_li, onDone)`
