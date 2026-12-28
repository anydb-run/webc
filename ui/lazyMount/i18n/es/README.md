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
