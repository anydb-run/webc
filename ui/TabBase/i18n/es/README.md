# Navegación de pestañas con apariencia personalizable

[Tab](https://webc.site/zh/ui/Tab) y [TabLine](https://webc.site/zh/ui/TabLine) comparten este conjunto de estados de selección y operaciones de teclado. Si solo necesitas navegar por pestañas, puedes usarlo directamente.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Día'], ['week', 'Semana']],
  'day',
  (value, keyboard) => show(value)
)
```

- Cada elemento contiene, en orden, el valor, la etiqueta y, opcionalmente, `render(button, label)`. El callback de renderizado puede devolver una función de limpieza.
- Las teclas de dirección izquierda y derecha permiten cambiar de elemento de forma cíclica; `Home` y `End` seleccionan el primero y el último. Los botones de las pestañas usan `.TabBtn` y, cuando están seleccionados, se les añade `.A`.
- `setVal(value, false)` no activa el cuarto parámetro `onChange(value, keyboard)` al cambiar. El quinto parámetro `onSelect(value, index, previous)` sirve para sincronizar la vista externa y también se ejecuta durante la inicialización y los cambios silenciosos. En la primera llamada, el índice del elemento anterior es -1.
- Usa `setLabels(labels)` para actualizar las etiquetas in situ; al desmontar, llama a `unmount()`.

## Parámetros y exportaciones

- `TabBase(dom, item_li, active_val, onChange, onSelect)` devuelve `{ nav, setVal, setLabels, unmount }`. Cada elemento de `item_li` es `[value, label = '', render?]`, y `render(button, label)` puede devolver una función de limpieza. Si `active_val` no existe, se selecciona el primer elemento.
- `onChange(value, keyboard)` se activa cuando el usuario cambia de elemento; `keyboard` indica que el cambio se ha realizado mediante el teclado. `onSelect(value, index, previous)` se activa tras la inicialización, los cambios del usuario y los cambios silenciosos; durante la inicialización, el índice del elemento anterior es -1.
- `setVal(value, notify = true, keyboard = false)` actualiza el elemento seleccionado; si `notify` es falso, no se llama a `onChange`. `setLabels(label_li)` actualiza el texto de las etiquetas según el índice; los elementos no especificados conservan su valor original.
