# Lista con prioridad y menú de acciones

Se muestra en orden de prioridad, de mayor a menor. Para prioridades iguales se conserva el orden original. Es ideal para colocar la cuenta actual o el contacto principal en la primera fila. La lista original no se modifica.

```js
const unmount = ManageList(
  dom,
  [['Mira', 2], ['Kai', 1]],
  ([, state]) => state,
  ([name], { row, menu }) => {
    const label = $span(),
      init = menu([[() => select(name)]])
    $txt(label, name)
    $add(row, label)
    init(name, ['Seleccionar'])
  }
)
```

`render(item, { row, tools, menu, un_li })` se ejecuta una vez por cada elemento de datos. El contenido principal se monta en `row` y el avatar o botones adicionales en `tools`. Si el área de herramientas está vacía, se omite automáticamente.

`menu([[pick, iconClass?], ...])` utiliza [DropMenu](https://webc.site/zh/ui/DropMenu); tras la selección se llama a `pick(trigger)`. La función `init(title, label_li)` devuelta permite actualizar el texto en el mismo lugar. Añade los listeners adicionales y las funciones de limpieza de subcomponentes a `un_li`; al salir de la página, llama a `unmount()`.

## Parámetros y exportaciones

`ManageList(dom, item_li, priority, render)` devuelve una función de desmontaje.

- `dom` es el contenedor de montaje, `item_li` es el array de datos original y `priority(item)` devuelve una prioridad numérica. Los elementos se ordenan de forma estable, de mayor a menor; el array original no se modifica.
- `render(item, context)` crea el contenido para cada elemento de datos. `context` incluye `row`, `tools`, `menu` y `un_li`. `row` es el nodo de la fila principal, `tools` es el nodo del área de herramientas y `un_li` recopila los listeners y las funciones de limpieza de subcomponentes.
- `menu(action_li)` crea un menú de acciones. Cada elemento de `action_li` es un par `[pick, iconClass?]` y devuelve la función de inicialización `init(title, label_li)` de DropMenu.
