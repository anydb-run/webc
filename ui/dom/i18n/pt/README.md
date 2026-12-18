# Biblioteca minimalista de primitivas nativas de DOM Web

Conjunto de ferramentas nativas do navegador para manipulação de DOM, vinculação de eventos e limpeza idempotente, sem dependências de terceiros, que substitui código boilerplate escrito manualmente e é compatível com testes de DOM headless.

## Exemplo de uso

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

- Criação de nós: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (define automaticamente `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Leitura e escrita de nós: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operações na árvore: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Eventos e limpeza: `$on(el, evt, fn, opt)` (suporta mapeamento de `tap -> click` e escuta passiva de rolagem), `$hub(target, evt, fn)` (com base em `WeakMap + Set`, compartilha um único listener nativo por alvo e evento e o desvincula automaticamente quando a contagem chega a zero), `$esc(fn)`, `un = $un(un_li, onDone)`
