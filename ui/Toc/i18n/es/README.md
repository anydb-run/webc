# Navegación por el índice del artículo

Componente flotante lateral para el índice, basado en la combinación de `Menu` y `scrollSpy`. Permite escanear automáticamente los encabezados con `id` dentro del contenedor del artículo, sincronizar el resaltado al desplazarse y realizar la hidratación directa del índice estático en SSG.

## Ejemplo de uso

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Renderizado y escaneo automático en CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Índice', spyScan(article_el))

// Hidratación estática en SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parámetros y exportaciones

- La exportación por defecto `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` es un array fijo de formato `[[id, label, level, el?], ...]`, que coincide con la salida de `spyScan`, y devuelve `[setSource, setTitle, unmount]`; si se necesita escanear desde un contenedor, primero hay que llamar a `spyScan(container)`
- Exportación nombrada `tocHydrate(root, scroll_view = window, offset = 110)`: se encarga de los nodos `.Menu.Toc` renderizados estáticamente y los vincula al resaltado por desplazamiento; devuelve la función de desmontaje.
