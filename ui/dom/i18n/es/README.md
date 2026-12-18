# Biblioteca minimalista de primitivas nativas para el DOM web

Conjunto de herramientas nativas del navegador, sin dependencias de terceros, para manipular el DOM, vincular eventos y realizar limpiezas idempotentes; sustituye el código repetitivo escrito a mano y es compatible con pruebas de DOM headless.

## Ejemplos de uso

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Aceptar')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Interfaces exportadas

- Creación de nodos: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (establece automáticamente `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Lectura y escritura de nodos: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operaciones en el árbol: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Eventos y limpieza: `$on(el, evt, fn, opt)` (admite el mapeo `tap -> click` y la escucha pasiva de desplazamiento), `$hub(target, evt, fn)` (comparte un único listener nativo por destino y evento mediante `WeakMap + Set`, y se desvincula automáticamente al llegar a cero), `$esc(fn)`, `un = $un(un_li, onDone)`
