# Navegación polo índice do artigo

Compoñente de esquema flotante á dereita baseado na combinación de `Menu` e `scrollSpy`, que permite escanear automaticamente os títulos con `id` desde o contedor do artigo, resaltalos en sincronía co desprazamento e hidratar directamente o índice estático de SSG.

## Puntos clave de integración

Primeiro monta o contido principal e despois pasa o resultado de `spyScan(article)` ao índice. Ao cambiar de artigo, chama a `init(title, src)`; o compoñente substituirá o antigo escoitador de desprazamento. Se usas un contedor de desprazamento personalizado, pásalle o mesmo contedor ao índice. Ao desmontar, chama a `unmount()`.

## Exemplo de uso

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Renderizado con escaneo automático en CSR
const [init, unmount] = Toc(aside)
init('Índice', spyScan(article_el))

// Hidratación estática en SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parámetros e exportacións

- `Toc(dom, scroll_view = window, offset = 110)` devolve `[init, unmount]`.
- `init(title, src)` actualiza de forma síncrona o título e o índice. `src` é un array `[[id, label, level, el?], ...]`, coa mesma estrutura que a saída de `spyScan`.
- Exportación nomeada `tocHydrate(root, scroll_view = window, offset = 110)`: toma o control dos nodos `.Menu.Toc` renderizados estaticamente e vincula o resaltado co desprazamento; devolve a función de desmontaxe
