# Minimalist Native Web DOM Primitive Library

A zero-dependency toolkit of browser-native DOM manipulation, event binding, and idempotent cleanup that replaces hand-written boilerplate and works with headless DOM testing.

## Usage Example

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Confirm')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Exported APIs

- Node creation: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (automatically sets `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Node read/write: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Tree operations: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Events and cleanup: `$on(el, evt, fn, opt)` (supports `tap -> click` mapping and passive scroll listening), `$hub(target, evt, fn)` (shares a single native listener per target event via `WeakMap + Set` and automatically unbinds when the count reaches zero), `$esc(fn)`, `un = $un(un_li, onDone)`
