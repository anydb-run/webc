# Pódense introducir manualmente ou seleccionar do calendario a data, o mes e o ano

Seleccione a precisión que necesite. Use `InputDate` para a data de saída, `InputMonth` para o mes da factura e `InputYear` para o ano de graduación. Os meses e os anos non completan días nin meses inexistentes.

```js
const departure = InputDate(form)
departure.init('Data de saída')
```

## Introdución e selección

- Introduza `20280229`, `2028/2/29` ou `2028-2-29`; ao premer Intro ou saír do campo de entrada, amosarase uniformemente como `2028-02-29`. Se a data non é válida, mantense o valor orixinal e móstrase un aviso; prema Esc para restaurar o último valor válido.
- Prema o calendario da dereita ou ↓ dentro do campo de entrada para despregalo. Pode premer o ano ou o mes da parte superior para saltar directamente a eles, e os botóns esquerdo e dereito permiten cambiar de páxina. Cada semana comeza o luns.
- Desprácese polas casillas de data coas teclas de dirección, cambie de páxina con Page Up e Page Down, e seleccione unha data con Intro ou Espazo. Prema Esc para pechar; durante a navegación non se modifica o valor xa seleccionado.
- Na parte inferior pode limpar o valor ou seleccionar a data actual, o mes actual ou o ano actual segundo a data local do dispositivo.

## Precisión e valores de retorno

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Mes da factura')
bill.setVal('2026-06')
graduation.init('Ano de graduación')
graduation.setVal('2024')
```

- Por defecto, o mesmo módulo exporta `InputDate` e, mediante exportación nomeada, `InputMonth` e `InputYear`. As tres entradas aceptan un contenedor de montaxe e, opcionalmente, `onChange(value)`.
- Os valores son, por orde, `YYYY-MM-DD`, `YYYY-MM` e `YYYY`, cun intervalo de anos de 0001 a 9999. Cando se limpian, o valor é `''`. Só se notifica cando cambia un valor válido enviado polo usuario.
- `init(label)` actualiza a etiqueta flotante. Pódese volver chamar ao cambiar de idioma, conservando a posición de introdución, selección e navegación.
- `setVal(text, notify = false)` escribe e formatea o valor. Devolve `true` se o fai correctamente e `false` se o valor non é válido, mantendo o valor orixinal. Se se pasa `true`, notifícase cando cambia o valor.
- `getVal()` devolve o último valor válido enviado. `input` é o campo de entrada nativo e permite establecer `name`, `required` e `disabled`. Para ler o texto orixinal non enviado, use `input.value`.
- `unmount()` pecha o calendario e elimina os nós e os escoitadores.
