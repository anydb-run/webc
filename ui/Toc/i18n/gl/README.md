# Navegación polo índice do artigo

Compoñente de esquema flotante á dereita baseado na combinación de `Menu` e `scrollSpy`, que permite escanear automaticamente os títulos con `id` desde o contedor do artigo, resaltalos en sincronía co desprazamento e hidratar directamente o índice estático de SSG.

## Exemplo de uso

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Renderizado con escaneo automático en CSR
const [setSource, setTitle, unmount] = Toc(aside, 'índice', spyScan(article_el))

// Hidratación estática en SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parámetros e exportacións

- Exportación por defecto `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` é un array fixo `[[id, label, level, el?], ...]`, co mesmo formato que a saída de `spyScan`, e devolve `[setSource, setTitle, unmount]`; se cómpre escanear desde un contedor, hai que chamar antes a `spyScan(container)`
- Exportación nomeada `tocHydrate(root, scroll_view = window, offset = 110)`: toma o control dos nodos `.Menu.Toc` renderizados estaticamente e vincula o resaltado co desprazamento; devolve a función de desmontaxe
