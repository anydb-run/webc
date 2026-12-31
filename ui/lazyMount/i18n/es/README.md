# Montaje asíncrono de módulos y cargador de reintentos

Al cargar, muestra inmediatamente [Load](../Load/); si falla, muestra un botón de reintentar. Una vez desinstalado, los resultados tardíos se ignoran.

## Puntos clave de integración

Los parámetros obligatorios son el host y `loader(signal)`. El cargador devuelve un módulo, cuya función por defecto recibe el host y puede devolver una función de desinstalación. Tras una carga exitosa o al mostrar el botón de reintentar, se ejecuta la función opcional `onReady()`. `errTextGet()` proporciona el texto del reintentar. Después de llamar a la función de desinstalación, los módulos que lleguen tarde ya no se montarán.

## Ejemplo de uso

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Error al cargar. Haz clic para reintentar'
)
```

## Parámetros y valor de retorno

- `host`: nodo contenedor de montaje
- `loader`: función de carga de módulos que devuelve una Promise `() => import(...)`, que debe exportar por defecto `(dom) => unmount`
- `onReady`: callback opcional al completar (se dispara tras el montaje exitoso o la renderización del botón de reintentar)
- `errTextGet`: función opcional para obtener el texto de error `() => string`
- Devuelve la función de limpieza `unmount()`, que cancela las cargas pendientes y desmonta las subvistas ya montadas

## Cargar módulos y datos simultáneamente

`lazyView(host, load, render, failed?, onReady?, target?)` muestra un estado de espera en un contenedor dedicado. Cada intento pasa un nuevo `AbortSignal` a `load`. Al completarse con éxito, se llama a `render(result)`, que puede devolver una función de limpieza. Si necesitas un botón de reintentar personalizado, pasa `failed(button, host)`. `target` especifica el nodo que se marcará como ocupado.

Llama a `lazyDialog(card, load, render, failed?)` dentro del callback de renderizado de [Box](../Box/); el modal recibirá el foco inmediatamente y se marcará con `aria-busy`. Pasa la función de limpieza devuelta al modal para cancelar la solicitud al cerrarlo.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

## Montar bajo demanda en contenido existente

`lazyCached(host, un_li, [load, peek], render)` se usa en combinación con [preload](../preload/). Si ya existe caché, se renderiza de forma síncrona; en la primera carga, se muestra el progreso en un nodo temporal. Tras un fallo de carga, al hacer clic para reintentar se vuelve a invocar la función de carga. Coloca la función de limpieza de la subvista en el mismo `un_li` para liberarla al abandonar la página. Si no se necesita leer la caché de forma síncrona, puede usarse directamente `lazySlot(host, un_li, load, render)`.

## Carga paralela

`lazyGroup(host, un_li, load_li, render)` llama simultáneamente a cada función de carga, compartiendo un único indicador de carga. Una vez que todos los resultados están listos, `render` recibe el array de resultados en el orden original. Si todas las funciones de carga devuelven sus valores de forma síncrona, se realiza el renderizado directamente. Si algún elemento falla, se puede reintentar todo el grupo; combinado con [loadCached](../preload/), permite reutilizar los resultados que ya se hayan obtenido con éxito. Tras la desinstalación, se ignoran los resultados que lleguen tarde.

`lazyCached` y `lazySlot` tienen como valor predeterminado `true` para su último parámetro opcional `progress`. Para contenido adicional que no afecte a la operación principal, se puede pasar `false` para omitir el indicador de carga; en caso de fallo, aun así se mostrará el botón de reintentar.
