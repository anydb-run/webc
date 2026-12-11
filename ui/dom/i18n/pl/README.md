# Minimalistyczna natywna biblioteka prymitywów Web DOM

Zestaw narzędzi do natywnej obsługi DOM, wiązania zdarzeń i idempotentnego czyszczenia w przeglądarce, bez zależności od stron trzecich; zastępuje ręcznie pisany kod szablonowy i jest kompatybilny z testami DOM w trybie bezgłowym.

## Przykład użycia

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Potwierdź')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Eksportowane interfejsy

- Tworzenie węzłów: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (automatycznie ustawia `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Odczyt i zapis węzłów: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operacje na drzewie: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Zdarzenia i czyszczenie: `$on(el, evt, fn, opt)` (obsługuje mapowanie `tap -> click` oraz pasywny nasłuch przewijania), `$hub(target, evt, fn)` (na podstawie `WeakMap + Set` współdzieli pojedynczy natywny nasłuch dla zdarzenia celu i automatycznie go odowiązuje, gdy licznik spadnie do zera), `$esc(fn)`, `un = $un(un_li, onDone)`
