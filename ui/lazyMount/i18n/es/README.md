# Montaje asíncrono de módulos y cargador de reintentos

Herramienta asíncrona de sandboxing en JS puro para montar entornos; durante el montaje, muestra automáticamente la animación de carga [Load](../Load/) en CSS puro, gestiona la cancelación de condiciones de carrera en `import()` dinámicos, captura errores y renderiza un botón de reintentar al hacer clic; al desmontar, libera automáticamente el ciclo de vida de los submódulos.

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
