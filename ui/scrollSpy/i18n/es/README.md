# Seguimiento y resaltado de anclas al desplazarse

Un monitor de desplazamiento ligero y puramente en JS que calcula en tiempo real el índice del título actualmente visible dentro de la ventana o de un contenedor desplazable, activando el resaltado automático del índice lateral; también incluye la herramienta de escaneo automático de títulos `spyScan`.

## Ejemplos de uso

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parámetros y exportaciones

- Exportación por defecto `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: escucha los eventos de desplazamiento de `scroll_view` y, cuando cambia el índice del elemento coincidente, llama a `onActive(idx, el)`, devolviendo la función de limpieza `unmount()`
- Exportación con nombre `spyScan(container, sel = 'h2[id], h3[id]')`: escanea los elementos de título con `id` dentro del contenedor y devuelve `[[id, text, level, el], ...]`
