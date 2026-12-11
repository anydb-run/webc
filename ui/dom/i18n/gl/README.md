# Biblioteca minimalista de primitivas nativas para o DOM web

Conxunto de ferramentas nativas do navegador para manipular o DOM, asociar eventos e realizar limpeza idempotente, sen dependencias de terceiros; substitúe o código repetitivo escrito a man e é compatible coas probas de DOM sen cabeza.

## Exemplos de uso

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Confirmar')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Interfaces exportadas

- Creación de nós: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (establece automaticamente `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Leitura e escritura de nós: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operacións na árbore: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Eventos e limpeza: `$on(el, evt, fn, opt)` (admite o mapeo `tap -> click` e a escoita pasiva de desprazamento), `$hub(target, evt, fn)` (comparte un único listener nativo por evento e obxectivo mediante `WeakMap + Set` e desvincúlao automaticamente cando chega a cero), `$esc(fn)`, `un = $un(un_li, onDone)`
