# Barra de progreso de actualización superior que aparece con retardo (compatible con idempotencia de instancia única y conteo concurrente)

Muestra una barra de progreso de carga que aparece con retardo en la parte superior de la ventana de visualización. El retardo predeterminado es de 200 milisegundos para evitar parpadeos en solicitudes rápidas; múltiples llamadas concurrentes se fusionan automáticamente en una única barra de progreso.

## Puntos clave de integración

Una tarea asíncrona individual puede pasarse directamente a `barRun(fn)`, y tanto la finalización de la ejecución como la captura de un error detendrán el cronómetro. Al integrar manualmente, cada llamada a `barStart()` debe guardar su propio `done`. Por ejemplo, pasar `() => barStart()` a `setOnStart` de [rutas](https://webc.site/zh/ui/router), y la ruta lo invocará al final de la navegación actual.

## Ejemplos de uso

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parámetros y exportaciones

- `barStart(delay_ms = 200, host = null)`: inicia un contador de carga y devuelve una función `done()` idempotente para finalizarlo. Las llamadas repetidas a `done()` son seguras.
- `barRun(fn, delay_ms = 200, host = null)`: envuelve una tarea asíncrona para iniciar y detener automáticamente la barra de progreso, devolviendo el resultado de la tarea.
- `barDone(host)`: finaliza y elimina forzosamente la barra de progreso en el host especificado.
- `delay_ms`: retardo en milisegundos antes de que aparezca la barra. Un valor de `0` indica que se muestre inmediatamente.
- `host`: nodo del contenedor donde se ancla la barra. El valor predeterminado es `document.body`.
- La exportación por defecto es equivalente a `barStart`.
