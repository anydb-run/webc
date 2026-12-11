# Redirección suave y ciclo de vida de islas en páginas SSG sin recarga

Motor PJAX de mejora progresiva basado en `ui/link` y Fetch + DOMParser (solo para el lado web): obtiene automáticamente el HTML del destino del mismo origen, sincroniza los estilos del encabezado y los scripts de módulos según sea necesario, desmonta la isla de la página antigua y monta la isla de la nueva página.

## Ejemplos de uso

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Exportación de interfaces y constantes de configuración

- `pjaxInit(conf_li)`: recibe configuraciones en formato `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) y devuelve `[go, unmount]`
- `pjaxHook(key, mountFn)`: registra de forma idempotente, a través de múltiples puntos de entrada del Bundle, un callback de montaje de isla de página `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: activa programáticamente una redirección interna sin recarga
