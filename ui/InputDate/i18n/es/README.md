# Se puede introducir manualmente o seleccionar la fecha, el mes y el año desde el calendario

Seleccione la precisión según sea necesario. Use `InputDate` para la fecha de partida, `InputMonth` para el mes de facturación e `InputYear` para el año de graduación. Los meses y los años no completan días o meses inexistentes.

```js
const departure = InputDate(form)
departure.init('Fecha de partida')
```

## Introducción y selección

- Introduzca `20280229`, `2028/2/29` o `2028-2-29`. Tras pulsar Intro o salir del campo de entrada, se mostrará uniformemente como `2028-02-29`. Las fechas no válidas se conservan tal cual y se muestra un aviso; pulse Esc para restaurar el último valor válido.
- Haga clic en el calendario de la derecha o pulse ↓ dentro del campo de entrada para desplegarlo. Haga clic en el año o el mes de la parte superior para saltar a la selección deseada, y use los botones izquierdo y derecho para cambiar de página. Cada semana comienza el lunes.
- Muévase por las celdas de fecha con las teclas de dirección; use Page Up y Page Down para cambiar de página, y Intro o Espacio para seleccionar. Pulse Esc para ocultar el calendario; durante la navegación no se modifica el valor ya seleccionado.
- En la parte inferior se puede borrar el valor o seleccionar la fecha actual, el mes actual o el año actual según la fecha local del dispositivo.

## Precisión y valores de retorno

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Mes de facturación')
bill.setVal('2026-06')
graduation.init('Año de graduación')
graduation.setVal('2024')
```

- El mismo módulo exporta por defecto `InputDate` y, mediante exportaciones nombradas, `InputMonth` e `InputYear`. Las tres entradas aceptan un contenedor de montaje y, opcionalmente, `onChange(value)`.
- Los valores son, respectivamente, `YYYY-MM-DD`, `YYYY-MM` y `YYYY`, con un rango de años de 0001 a 9999. Cuando se borra, el valor es `''`. La notificación solo se produce cuando cambia un valor válido enviado por el usuario.
- `init(label)` actualiza la etiqueta flotante. Puede volver a llamarse al cambiar de idioma, conservando la posición de entrada, selección y navegación.
- `setVal(text, notify = false)` escribe y formatea el valor. Devuelve `true` si se completa correctamente y `false` si no es válido, manteniendo el valor original. Si se pasa `true`, se notifica cuando el valor cambia.
- `getVal()` devuelve el último valor válido enviado. `input` es el campo de entrada nativo y permite establecer `name`, `required` y `disabled`. Para leer el texto original no enviado, use `input.value`.
- `unmount()` oculta el calendario y elimina los nodos y los escuchadores.
