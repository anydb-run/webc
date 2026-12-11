# Navegación polo índice do artigo

Compoñente de esquema flotante á dereita baseado na combinación de `Menu` e `scrollSpy`, que permite escanear automaticamente os títulos con `id` desde o contedor do artigo, resaltalos en sincronía co desprazamento e hidratar directamente o índice estático de SSG.

## Exemplo de uso

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// Renderizado con escaneo automático en CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Índice', article_el)

// Hidratación estática en SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parámetros e exportacións

- Exportación por defecto `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` admite un elemento contedor ou `[[label, id, level], ...]`, e devolve `[setSource, setTitle, unmount]`
- Exportación nomeada `tocHydrate(root, scroll_view = window, offset = 110)`: toma o control dos nodos `.Menu.Toc` renderizados estaticamente e vincula o resaltado co desprazamento; devolve a función de desmontaxe
