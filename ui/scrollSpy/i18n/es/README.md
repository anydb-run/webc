# Seguimiento y resaltado de anclas al desplazarse

Un monitor de desplazamiento ligero y puramente en JS que calcula en tiempo real el índice del título actualmente visible dentro de la ventana o de un contenedor desplazable, activando el resaltado automático del índice lateral; también incluye la herramienta de escaneo automático de títulos `spyScan`.

## Puntos clave de la integración

Se pasan los nodos de título ordenados según el orden de lectura y `onActive(index, el)`. Al vincular, se sincroniza de inmediato el elemento actual; en adelante, la devolución de llamada solo se dispara cuando el elemento activo cambia. Tras reconstruir el cuerpo del texto, se eliminan primero los escuchadores anteriores y se vuelve a vincular con la nueva lista de títulos.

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

- Por defecto, se exporta `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` es un array fijo de elementos, escucha el evento de desplazamiento de `scroll_view` y, cuando cambia el índice del elemento coincidente, llama a `onActive(idx, el)`. Devuelve la función de limpieza `unmount()`.
- Exportación con nombre `spyScan(container, sel = 'h2[id], h3[id]')`: escanea los elementos de título con `id` dentro del contenedor y devuelve `[[id, text, level, el], ...]`
