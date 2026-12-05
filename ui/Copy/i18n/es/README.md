# Componente de botón para copiar con un solo clic (con indicación de estado de éxito y reinicio automático)

Control de copia multiplataforma que se ejecuta en Web y Lynx mediante el mismo conjunto de primitivas funcionales.

## Ejemplo de uso

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Descripción de parámetros

- `dom`: nodo de destino al que se adjunta el componente
- `textGet`: función `() => string` que se ejecuta al hacer clic para copiar y obtener el texto a copiar
- Valor de retorno: función de limpieza `unmount()` que elimina los eventos y la suscripción al idioma
