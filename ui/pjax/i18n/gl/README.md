# Redirecemento suave de páxinas SSG sen recarga e ciclo de vida das illas

Motor PJAX de mellora progresiva baseado en `ui/link` e Fetch + DOMParser (só para o lado Web): obtén automaticamente o HTML de destino do mesmo orixe, sincroniza os estilos do cabeceiro e os scripts de módulos segundo sexan necesarios, desmonta a illa da páxina antiga e monta a illa da nova páxina.

## Exemplos de uso

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Exportación de interfaces e constantes de configuración

- `pjaxInit(conf_li)`: recibe a configuración no formato `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) e devolve `[go, unmount]`
- `pjaxHook(key, mountFn)`: rexistra de forma idempotente, a través de múltiples puntos de entrada de Bundle, a función de devolución de chamada para montar a illa da páxina `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: activa programaticamente un redirecemento interno sen recarga
