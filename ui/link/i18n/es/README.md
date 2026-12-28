# Intercepción sin recarga en el sitio y apertura de enlaces externos en una nueva ventana

Herramienta en JS puro para el navegador que clasifica enlaces e intercepta clics. Los enlaces HTML del mismo origen se delegan al enrutador; los externos se abren automáticamente en una nueva ventana (solo para el entorno web).

## Puntos clave de integración

Si el contenedor contiene varios enlaces dinámicos, solo se debe vincular una vez `linkBind(root, onNav)`. `onNav` recibe la URL de destino, un indicador de si es la misma página, el ancla y el enlace original. Las páginas ya gestionadas por [el enrutador](https://webc.site/zh/ui/router) no requieren una nueva vinculación. Al desmontar el contenedor, ejecute la función de desvinculación devuelta.

## Ejemplos de uso

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Interfaces de exportación

- `selfLink(a, e, skip_li?, local?)`: para enlaces HTML del mismo origen, impide el salto predeterminado y devuelve `[url, same_doc, hash]` (los enlaces externos reciben automáticamente `target="_blank"` y `rel="noopener noreferrer"` y devuelven `null`)
- `linkBind(root, onNav, skip_li?, local?)`: gestiona el evento `click` en el contenedor; la firma de la función de devolución de llamada es `(url, same_doc, hash, link)` y devuelve una función de desmontaje
- `DEFAULT_SKIP_LI`: Lista de prefijos de recursos estáticos que se omiten por defecto (`/static/`, `/ls/`, `/font/`, etc.)
- `local` es `false` por defecto. Al previsualizar archivos locales, pase `true` para interceptar enlaces a la ruta raíz y anclas del mismo protocolo.
