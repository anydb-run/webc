# Componente ligero de burbujas de aviso flotantes con efecto de vidrio

El globo de texto puede colocarse arriba, abajo, a la izquierda o a la derecha del elemento que lo activa. Se muestra al pasar el ratón por encima o al enfocarlo con el teclado, y se oculta al hacer clic y alejar el cursor. Si es necesario mantener el globo visible o interactuar con su contenido, llame a `setOpen(true)`; una vez finalizada la interacción, llame a `setOpen(false)` para desactivar el estado fijo.

## Puntos clave de integración

Se necesitan dos funciones de renderizado: una para crear el área de activación y otra para el contenido del globo. Ambas pueden devolver una función de limpieza. Para el control manual, use `setOpen(true, cls)` para abrirlo y aplicar los estilos de estado, `setOpen(false)` para cerrarlo y `unmount()` para liberar ambas áreas.

## Ejemplo de uso

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parámetros y valores de retorno

- `dom`: nodo host de montaje
- `triggerRender(trig)`: monta el contenido del área de activación y puede devolver una función de limpieza
- `popRender(tip)`: monta el contenido de la burbuja y puede devolver una función de limpieza
- `pos`: dirección de aparición. Admite `'top'`, `'bottom'`, `'left'` y `'right'`, con `'top'` como valor predeterminado. Al usar `'start'` o `'end'`, el globo cambiará automáticamente de lado según la dirección de escritura de la página.
- `cls`: nombre de clase adicional que se añade al nodo raíz
- Devuelve `[setOpen, unmount]`: `setOpen(open, extra_cls)` se usa para la apertura y el cierre controlados y para añadir clases de estado (como `'Done'`); `unmount()` se usa para desmontar y limpiar
