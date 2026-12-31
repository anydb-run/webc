# Navegación de línea de tiempo con tarjetas de fecha agrupadas por año

Lista de tarjetas de fechas agrupadas por año, orientada a la lista de artículos de blog y al registro de versiones. En escritorio, se muestra como barra lateral fija; en pantallas estrechas (`<= 860px`), se degrada a una lista normal de ancho de página. Admite renderizado CSR e hidratación estática SSG.

## Puntos clave de integración

La línea de tiempo utiliza una lista de grupos como fuente de datos. Tras recibir `onPick(href, name)`, la aplicación gestiona el salto. `init(title, group_li)` actualiza de forma sincronizada el título, los grupos de años y el recuento total. `setActive(indexOrHref)` actualiza por separado el elemento activo. Las páginas estáticas solo necesitan llamar a `timelineHydrate(root)` para que se encargue del filtrado por etiquetas.

## Ejemplo de uso

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Lanzamiento del motor', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Hidratación progresiva del DOM estático (filtro desplegable de etiquetas al montar)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parámetros y exportaciones

- `Timeline(dom, onPick = null, extraRender = null)` devuelve `[init, setActive, unmount]`.
- `init(title, group_li)` actualiza el título, los grupos y el recuento. Cada grupo tiene el formato `[Año, Lista de artículos]`, y cada artículo, `[Título, Fecha, Enlace, Estado de selección, Fecha ISO]`. El enlace es una cadena vacía por defecto, la selección es `false` por defecto y, si se omite la fecha ISO, se utiliza el texto de la fecha visible.
- `setActive(indexOrHref)` actualiza el elemento activo mediante un índice (empezando desde cero) o una dirección de enlace. Si se pasa `onPick(href, name)`, al hacer clic en una tarjeta se bloquea el salto nativo y se invoca la función de devolución de llamada; una vez finalizada esta, la aplicación decide si navegar o no.
- `extraRender(act)` recibe el nodo del área de operaciones durante el primer montaje, permite añadir botones o componentes y devuelve una función de limpieza.
- Exportación por nombre `timelineHydrate(root)`: hidrata el menú desplegable `.TagFilter` generado directamente por SSR en `ui/TagFilter`, oculta las tarjetas que no coinciden y los años vacíos según el `data-tag` de cada tarjeta, y devuelve una función de desmontaje.
