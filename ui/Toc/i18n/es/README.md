# Navegación por el índice del artículo

Componente flotante lateral para el índice, basado en la combinación de `Menu` y `scrollSpy`. Permite escanear automáticamente los encabezados con `id` dentro del contenedor del artículo, sincronizar el resaltado al desplazarse y realizar la hidratación directa del índice estático en SSG.

## Puntos clave de integración

Primero, monta el cuerpo del texto y luego pasa el resultado de `spyScan(article)` al directorio. Al cambiar de artículo, llama a `init(title, src)`; el componente reemplazará el antiguo controlador de desplazamiento. Si usas un contenedor de desplazamiento personalizado, pásale el mismo contenedor al directorio. Al desmontar, llama a `unmount()`.

## Ejemplo de uso

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Renderizado y escaneo automático en CSR
const [init, unmount] = Toc(aside)
init('Directorio', spyScan(article_el))

// Hidratación estática en SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parámetros y exportaciones

- `Toc(dom, scroll_view = window, offset = 110)` devuelve `[init, unmount]`.
- `init(title, src)` actualiza de forma síncrona el título y el directorio. `src` es un arreglo `[[id, label, level, el?], ...]` con el mismo formato que la salida de `spyScan`.
- Exportación nombrada `tocHydrate(root, scroll_view = window, offset = 110)`: se encarga de los nodos `.Menu.Toc` renderizados estáticamente y los vincula al resaltado por desplazamiento; devuelve la función de desmontaje.
