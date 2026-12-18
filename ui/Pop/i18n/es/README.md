# Componente ligero de burbujas de aviso flotantes con efecto de vidrio

Monta burbujas de aviso flotantes en las cuatro direcciones (arriba, abajo, izquierda y derecha) alrededor del elemento de activación; se muestran de forma suave al pasar el cursor, al enfocar o mediante activación controlada.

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
- `pos`: dirección de aparición; admite `'top'`, `'bottom'`, `'left'` y `'right'`; el valor predeterminado es `'top'`
- `cls`: nombre de clase adicional que se añade al nodo raíz
- Devuelve `[setOpen, unmount]`: `setOpen(open, extra_cls)` se usa para la apertura y el cierre controlados y para añadir clases de estado (como `'Done'`); `unmount()` se usa para desmontar y limpiar
