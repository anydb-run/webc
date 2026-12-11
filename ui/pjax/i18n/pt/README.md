# Redirecionamento suave de página SSG sem recarregar e ciclo de vida de ilhas

Motor PJAX de aprimoramento progressivo baseado em `ui/link` e Fetch + DOMParser (apenas para Web): busca automaticamente o HTML de destino do mesmo domínio, sincroniza estilos de cabeçalho e scripts de módulos sob demanda, desmonta a ilha da página antiga e monta a ilha da nova página.

## Exemplos de uso

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Exportação de interfaces e constantes de configuração

- `pjaxInit(conf_li)`: recebe configurações no formato `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) e retorna `[go, unmount]`
- `pjaxHook(key, mountFn)`: registra de forma idempotente, entre múltiplos Bundles de entrada, o callback de montagem da ilha de página `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: aciona programaticamente um redirecionamento interno sem recarregar a página
