# Navegação pelo índice do artigo

Componente flutuante lateral de índice, baseado na combinação de `Menu` e `scrollSpy`. Suporta a varredura automática de títulos com `id` a partir do contêiner do artigo, a sincronização de destaque com a rolagem e a hidratação direta do índice estático em SSG.

## Pontos-chave de integração

Primeiro, monte o corpo do texto e, em seguida, passe o resultado de `spyScan(article)` para o índice. Ao trocar de artigo, chame `init(title, src)` para que o componente substitua o antigo listener de rolagem. Ao usar um contêiner de rolagem personalizado, passe o mesmo contêiner para o índice. Ao desmontar, chame `unmount()`.

## Exemplo de uso

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Varredura e renderização automáticas em CSR
const [init, unmount] = Toc(aside)
init('Índice', spyScan(article_el))

// Hidratação estática em SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parâmetros e exportações

- `Toc(dom, scroll_view = window, offset = 110)` retorna `[init, unmount]`.
- `init(title, src)` atualiza síncronamente o título e o índice. `src` é um array `[[id, label, level, el?], ...]`, consistente com a saída de `spyScan`.
- Exportação nomeada `tocHydrate(root, scroll_view = window, offset = 110)`: assume os nós `.Menu.Toc` renderizados estáticamente e vincula o destaque por rolagem, retornando a função de desmontagem
