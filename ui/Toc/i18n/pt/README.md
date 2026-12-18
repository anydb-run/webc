# Navegação pelo índice do artigo

Componente flutuante lateral de índice, baseado na combinação de `Menu` e `scrollSpy`. Suporta a varredura automática de títulos com `id` a partir do contêiner do artigo, a sincronização de destaque com a rolagem e a hidratação direta do índice estático em SSG.

## Exemplo de uso

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Varredura e renderização automáticas em CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Sumário', spyScan(article_el))

// Hidratação estática em SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parâmetros e exportações

- Exportação padrão `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` é sempre um array `[[id, label, level, el?], ...]`, consistente com a saída de `spyScan`, retorna `[setSource, setTitle, unmount]`; ao precisar escanear a partir de um contêiner, chame primeiro `spyScan(container)`
- Exportação nomeada `tocHydrate(root, scroll_view = window, offset = 110)`: assume os nós `.Menu.Toc` renderizados estáticamente e vincula o destaque por rolagem, retornando a função de desmontagem
