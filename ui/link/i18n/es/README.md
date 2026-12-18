# Intercepción sin recarga en el sitio y apertura de enlaces externos en una nueva ventana

Herramienta puramente en JS para el navegador que clasifica enlaces e intercepta clics. Los enlaces HTML del mismo origen son gestionados por el enrutamiento o PJAX para una navegación sin recarga, y los enlaces externos se abren automáticamente en una nueva ventana (solo aplica en el entorno web).

## Ejemplos de uso

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Interfaces de exportación

- `selfLink(a, e, skip_li)`: Evita la navegación predeterminada para enlaces HTML del mismo origen y devuelve `[url, same_doc, hash]` (para enlaces externos, añade automáticamente `target="_blank"` y `rel="noopener noreferrer"` y devuelve `null`)
- `linkBind(root, onNav, skip_li)`: Intercepta eventos `click` en un contenedor; la firma de la función de devolución de llamada es `(url, same_doc, hash, link)` y devuelve una función para desinstalar el interceptor
- `DEFAULT_SKIP_LI`: Lista de prefijos de recursos estáticos que se omiten por defecto (`/static/`, `/ls/`, `/font/`, etc.)
