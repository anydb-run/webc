# Navegación por pestañas cuxa aparencia se pode personalizar

[Tab](https://webc.site/zh/ui/Tab) e [TabLine](https://webc.site/zh/ui/TabLine) comparten estes estados de selección e estas operacións de teclado. Se só se precisa a navegación por pestañas, pódense usar directamente.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Día'], ['week', 'Semana']],
  'day',
  (value, keyboard) => show(value)
)
```

- Cada elemento conséguese por orde: valor, etiqueta e, opcionalmente, `render(button, label)`. A función de renderizado pode devolver unha función de limpeza.
- As frechas esquerda e dereita permiten alternar ciclicamente, mentres que `Home` e `End` seleccionan a primeira e a última. Os botóns de pestana usan `.TabBtn` e, ao estar seleccionados, engádese-lles `.A`.
- `setVal(value, false)` non provoca o cuarto parámetro `onChange(value, keyboard)` ao cambiar. O quinto parámetro `onSelect(value, index, previous)` úsase para sincronizar a vista externa e tamén se executa durante a inicialización e os cambios silenciosos. Na primeira chamada, o índice do elemento anterior é -1.
- Use `setLabels(labels)` para actualizar as etiquetas no mesmo lugar e chame a `unmount()` ao desmontar.

## Parámetros e exportacións

- `TabBase(dom, item_li, active_val, onChange, onSelect)` devolve `{ nav, setVal, setLabels, unmount }`. Cada elemento de `item_li` é `[value, label = '', render?]`, e `render(button, label)` pode devolver unha función de limpeza. Se `active_val` non existe, selecciónase o primeiro elemento.
- `onChange(value, keyboard)` actívase cando o usuario cambia de opción; `keyboard` indica que o cambio se fixo mediante o teclado. `onSelect(value, index, previous)` actívase despois da inicialización, dos cambios do usuario e dos cambios silenciosos; na inicialización, o índice do elemento anterior é -1.
- `setVal(value, notify = true, keyboard = false)` actualiza o valor seleccionado; se `notify` é falso, non se chama a `onChange`. `setLabels(label_li)` actualiza o texto das etiquetas segundo o índice, e os elementos non proporcionados mantéñense sen cambios.
