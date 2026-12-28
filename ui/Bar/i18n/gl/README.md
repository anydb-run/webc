# Barra de progreso de actualización superior que aparece con atraso (admite idempotencia de instancia única e contaxe concorrente)

Amosa na parte superior da vista unha barra de progreso de carga que aparece con atraso; por defecto, o atraso é de 200 milisegundos para evitar o parpadeo en solicitudes rápidas, e múltiples chamadas concurrentes combínanse automaticamente na mesma barra de progreso.

## Puntos clave da integración

Unha única tarefa asíncrona pode pasarse directamente a `barRun(fn)`; cando remate ou lance un erro, detense o temporizador. Ao integrar manualmente, cada chamada a `barStart()` debe gardar o seu propio `done`. Por exemplo, se se pasa `() => barStart()` a `setOnStart` do [enrutador](https://webc.site/zh/ui/router), o enrutador chamarao cando remate a navegación actual.

## Exemplos de uso

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parámetros e exportacións

- `barStart(delay_ms = 200, host = null)`: inicia unha conta de carga e devolve a función idempotente `done()` para finaliza-la; as chamadas repetidas a `done()` son seguras
- `barRun(fn, delay_ms = 200, host = null)`: envuelve unha tarefa asíncrona, activa e desactiva automaticamente a barra de progreso e devolve o resultado da tarefa
- `barDone(host)`: forza a finalización e elimina a barra de progreso do anfitrión especificado
- `delay_ms`: atraso en milisegundos antes de que apareza a barra; `0` indica aparición inmediata
- `host`: nodo do contenedor no que se engancha a barra; por defecto, `document.body`
- O exportado por defecto é equivalente a `barStart`
