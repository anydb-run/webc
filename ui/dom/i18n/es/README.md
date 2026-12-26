# Biblioteca minimalista de primitivas nativas para el DOM web

Conjunto de herramientas nativas del navegador, sin dependencias de terceros, para manipular el DOM, vincular eventos y realizar limpiezas idempotentes; sustituye el código repetitivo escrito a mano y es compatible con pruebas de DOM headless.

## Puntos clave de integración

Tras crear un nodo, usa `$on` para guardar la función de desvinculación de cada evento. Usa `$un(un_li, onDone)` para combinarlas en una función de desmontaje que, al ejecutarse, libera los eventos en orden inverso y luego invoca `onDone`. Al reemplazar una vista parcial, `$unClear(un_li)` solo vacía la lista actual y permite seguir recopilando después.

## Ejemplos de uso

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Aceptar')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Interfaces exportadas

- Creación de nodos: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (configura automáticamente `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Lectura y escritura de nodos: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operaciones de árbol: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Eventos y limpieza: `$on(el, evt, fn, opt)` (admite el mapeo `tap -> click` y la escucha pasiva de desplazamiento), `$hub(target, evt, fn)` (comparte un único listener nativo por destino y evento mediante `WeakMap + Set`, y se desvincula automáticamente al llegar a cero), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` devuelve una función de desmontaje que puede llamarse repetidamente. El primer desmontaje ejecuta primero las funciones de limpieza en orden inverso y luego elimina el nodo raíz.
- `$trimChildren(el, count)` conserva los primeros `count` elementos hijos y elimina los sobrantes del final. Tras actualizar la lista, se pueden reutilizar los nodos existentes.
- `$onEsc(el, close, enabled?)` al soltar Esc impide la propagación e invoca `close()`; se ignora durante la composición de caracteres en el editor de entrada. Al pasar una función de condición, solo procesa cuando `enabled()` es verdadero; en otros casos deja que el contenedor externo continúe respondiendo. Devuelve la función de desvinculación.
- Importa `resizeBind` de forma predeterminada desde `dom/resize.js`. `resizeBind(resize, ...el_li)` usa el mismo `ResizeObserver` para observar múltiples nodos y devuelve la función para desconectar la observación.
- Importación nombrada de `watchLayout` desde `dom/resize.js`. `watchLayout(onChange, ...el_li)` escucha simultáneamente los cambios de tamaño de los elementos y el evento de finalización de carga de `document.fonts`, y devuelve una función de limpieza idempotente.
- Importación nombrada de `onDetach` y `onLeave` desde `dom/detach.js`. `onDetach(el, onRemove)` invoca la callback una sola vez cuando un nodo montado se desliga del documento, a través de un `MutationObserver` compartido con carga diferida; `onLeave(el, onRemove)` unifica el desmontaje de nodos y el evento `pagehide` en páginas no BFCache, garantizando que se dispare una sola vez.

## Desplazamiento, espera y cierre por capas

- Se importa por defecto `pointOn` desde `dom/point.js`. `pointOn(document, fn)` se suscribe a los movimientos del puntero en toda la página. Si se pasa un elemento en lugar de `document`, solo se reciben los movimientos sobre dicho elemento y sus descendientes. Toda la página comparte una única fuente de entrada. Cuando el entorno admite eventos de puntero nativos, solo se registra un oyente; en los demás entornos, una capa compartida normaliza la entrada de ratón y táctil. El callback lee las mismas coordenadas, el número de puntero, el tipo y el elemento destino. La función que devuelve la llamada cancela la suscripción; cuando el último suscriptor se retira, se elimina el oyente.
- `$lang(el)` lee la etiqueta de idioma del propio elemento o de su ancestro más cercano. Si no se ha declarado o la etiqueta está vacía, devuelve `undefined`, adecuado para pasar a un tokenizador.
- `$pointX(rect, event, width = 1)` y `$pointY(rect, event, height = 1)` utilizan directamente el rectángulo ya medido y devuelven por separado la coordenada horizontal o vertical, sin volver a leer el diseño.
- `$point(el, event, width = 1, height = 1)` convierte la posición del puntero en `[x, y]` dentro del elemento. Por defecto devuelve la posición relativa; al pasar el ancho y alto de la imagen original, se obtienen coordenadas de imagen. Se conservan los decimales y los valores fuera de rango para facilitar cálculos continuos durante un arrastre.
- `$motionReduce()` devuelve el objeto de consulta de medios correspondiente a la preferencia del sistema «Reducir efectos visuales». Lee `.matches` para obtener la configuración actual y escucha `change` para responder a los cambios. Si el entorno no tiene `matchMedia`, devuelve `undefined`.
- `$reveal(view, item, block = 'nearest')` desplaza únicamente el contenedor vertical especificado para que la opción actual entre en el área visible. Al pasar `'center'`, centra la opción. Adecuado para menús, resultados de búsqueda y listas desplegables.
- `$busy(el, active)` establece o elimina `aria-busy`. `$loadBox(host, target?)` añade la animación de espera [Load](https://webc.site/zh/ui/Load) dentro del host y devuelve el nodo marcador. Por defecto, marca el nodo marcador como ocupado; al pasar `target`, marca ese contenedor. Al terminar la carga, elimina el nodo marcador y usa `$busy(target, false)` para limpiar el estado del contenedor externo.
- `$loadWait(task, signal)` muestra una animación flotante de `Load` mientras se espera el módulo emergente y devuelve el resultado de la tarea original. Antes de usarlo, importa `../Load/_.js`. Elimina la animación al terminar la tarea o al recibir una señal de cancelación. La importación dinámica se completa igualmente; antes de montar, comprueba `signal.aborted`.
- Importa `layerBind` de forma predeterminada desde `dom/layer.js`. Al abrir una superposición, invoca `layerBind(mask, close)`; al cerrarla o desmontarla, ejecuta la función de limpieza devuelta. [Box](https://webc.site/zh/ui/Box) y [Side](https://webc.site/zh/ui/Side) comparten el orden de cierre; Esc solo gestiona la superposición abierta más recientemente. Omitir `close` bloquea esa capa para evitar cerrar por error una capa inferior.
