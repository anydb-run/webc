# @webc.site/web

Biblioteca de primitivas minimalistas para manipulación nativa del DOM del navegador, sin sobrecarga de DOM virtual ni análisis de plantillas en tiempo de ejecución.

Todas las interfaces pueden ser mapeadas automáticamente a primitivas de nodo equivalentes de [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) mediante [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) en el modo de construcción de [Lynx](https://lynxjs.org/).

## Uso

La demostración proviene de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $btn, $div, $on, $style, $toggle, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Monta una barra de estado con acción de copiar al hacer clic y devuelve la función de desmontaje
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $btn('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $toggle(root, 'Done', true)
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    $rm(dom, root)
  }
}

export default mount
```

## Interfaces

### Creación de nodos

Las siguientes funciones crean los elementos de etiqueta correspondientes y establecen `className` cuando se pasa un `cls` no vacío:

- `$new(tag, cls)`: Crea un elemento con cualquier nombre de etiqueta
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Crea nodos semánticos de uso común
- `$btn(cls)`: crea un nodo de botón nativo con `type="button"` (con soporte integrado para teclado Enter/Espacio, foco y accesibilidad)
- `$scroll(cls)`: Crea un elemento contenedor con desplazamiento
- `$root()`: Devuelve `document.body`

### Operaciones con nodos

- `$txt(el, text)`: Establece `textContent`; si se pasa `null` o `undefined`, lo vacía a una cadena vacía
- `$cls(el, cls)`: Sobrescribe el `className` del elemento
- `$toggle(el, cls, on)`: añade o elimina una única clase según corresponda mediante `classList.toggle`, sin sobrescribir las demás clases (devuelve un valor booleano)
- `$attr(el, key, val)`: Escribe un valor de atributo; si `val` es `true`, escribe un atributo vacío; si es `false`, `null` o `undefined`, elimina el atributo
- `$style(el, style_obj)`: Admite cadenas de estilo en línea u objetos de estilo que se fusionan directamente
- `$add(parent, ...child_li)`: Añade en lote hijos al final
- `$ins(parent, child, ref)`: Inserta un hijo antes del nodo `ref` (si se omite `ref`, se añade al final)
- `$rm(parent, child)`: elimina el nodo de forma idempotente llamando primero a `child.remove()`; si no es compatible, recurre a `parent.removeChild`

### Escucha de eventos

- `$on(el, evt, fn, opt)`: vincula un escuchador de eventos y devuelve una función para desvincularlo; mapea automáticamente `tap` a `click` y activa por defecto `{ passive: true }` para `scroll`/`wheel`/`touchstart`/`touchmove`
- `$esc(fn)`: Escucha la tecla `Escape` en `keyup` dentro de `document.body`; si el foco actual está dentro de un `INPUT` o `TEXTAREA`, primero se ejecuta el desenfoque; de lo contrario, se llama a `fn()` y se devuelve la función para desvincularlo

### css y cssLoad

Importar desde `@webc.site/web/css.js` para que los componentes empaquetados de forma independiente o importados mediante URL en línea monten automáticamente los estilos y eviten duplicados:

- `css(txt, root = document)`: Elimina duplicados en `root` según el contenido de texto; prioriza la inyección mediante `CSSStyleSheet` y `adoptedStyleSheets`, y si no es compatible, recurre a escribir en un nodo `<style>`
- `cssLoad(url, doc = document)`: Elimina duplicados según la URL normalizada y añade un `<link rel="stylesheet">` a `document.head`

### clipWrite

Importar desde `@webc.site/web/clip.js` para llamar a `navigator.clipboard.writeText(text)` del navegador y escribir texto.

### scrollBind

Importar desde `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Vincula una barra de desplazamiento virtual `bar` y un control deslizante `si` al pasar el cursor sobre `view` e `inner`; sincroniza automáticamente las dimensiones mediante `ResizeObserver` y microtareas, y devuelve una tupla de control `[sync, unmount]`.
