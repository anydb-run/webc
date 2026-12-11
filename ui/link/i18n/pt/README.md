# Interceptação sem recarregar na página e abertura de links externos em nova aba

Ferramenta em JS puro para o navegador que classifica e intercepta cliques em links: links HTML do mesmo domínio são tratados sem recarregar via roteamento ou PJAX, e links externos são abertos automaticamente em nova aba (somente para a web).

## Exemplos de uso

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Interfaces exportadas

- `selfLink(a, e, skip_li)`: impede a navegação padrão de links HTML do mesmo domínio e retorna `[url, same_doc, hash]` (para links externos, adiciona automaticamente `target="_blank"` e `rel="noopener noreferrer"` e retorna `null`)
- `linkBind(root, onNav, skip_li)`: faz o proxy do evento `click` em um contêiner; a assinatura do callback é `(url, same_doc, hash, link)` e retorna uma função de desmontagem
- `DEFAULT_SKIP_LI`: lista de prefixos de recursos estáticos ignorados por padrão (`/static/`, `/ls/`, `/font/` etc.)
