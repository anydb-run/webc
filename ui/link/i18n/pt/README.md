# Interceptação sem recarregar na página e abertura de links externos em nova aba

Ferramenta em JS puro para classificação de links e interceptação de cliques no lado do navegador. Links HTML do mesmo domínio são delegados ao roteador, e links externos são configurados automaticamente para abrir em nova janela (apenas para a web).

## Pontos-chave de integração

Quando houver vários links dinâmicos dentro do contêiner, vincule `linkBind(root, onNav)` apenas uma vez. `onNav` recebe o endereço de destino, se é a mesma página, a âncora e o link original. Páginas já gerenciadas pelo [roteador](https://webc.site/zh/ui/router) não precisam de vinculação repetida. Ao desmontar o contêiner, execute a função de desvinculação retornada.

## Exemplos de uso

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Interfaces exportadas

- `selfLink(a, e, skip_li?, local?)`: para links HTML do mesmo domínio, impede a navegação padrão e retorna `[url, same_doc, hash]` (para links externos, adiciona automaticamente `target="_blank"` e `rel="noopener noreferrer"` e retorna `null`)
- `linkBind(root, onNav, skip_li?, local?)`: intercepta o evento `click` no contêiner. A assinatura do callback é `(url, same_doc, hash, link)`, e retorna a função de desmontagem
- `DEFAULT_SKIP_LI`: lista de prefixos de recursos estáticos ignorados por padrão (`/static/`, `/ls/`, `/font/` etc.)
- `local` assume `false` por padrão. Ao visualizar arquivos locais, passe `true` para interceptar links de caminho raiz e âncoras do mesmo protocolo.
