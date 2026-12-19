# Lista con prioridade e menú de operacións

Amósase por prioridade, de maior a menor; dentro da mesma prioridade mantense a orde orixinal. É axeitado colocar a conta actual ou a principal forma de contacto na primeira liña. A lista orixinal non se modifica.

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

`render(item, { row, tools, menu, un_li })` execútase unha vez para cada elemento de datos. Engádese o contido principal a `row` e o retrato ou botóns adicionais a `tools`. Se a zona de ferramentas está baleira, omítese automaticamente.

`menu([[pick, iconClass?], ...])` utiliza [DropMenu](https://webc.site/zh/ui/DropMenu) e, ao seleccionarse un elemento, chama a `pick(trigger)`. A función `init(title, label_li)` devolta permite actualizar o texto no mesmo lugar. Engádense os escoitadores adicionais e as funcións de limpeza dos subcompoñentes a `un_li`; ao saír da páxina, chámase a `unmount()`.

## Parámetros e exportacións

`ManageList(dom, item_li, priority, render)` devolve unha función de desmontaxe.

- `dom` é o contedor de montaxe, `item_li` é o array de datos orixinal e `priority(item)` devolve unha prioridade numérica. Os elementos ordénanse de maneira estable de maior a menor, e o array orixinal non se modifica.
- `render(item, context)` crea o contido para cada elemento de datos; `context` inclúe `row`, `tools`, `menu` e `un_li`. `row` é o nodo da liña principal, `tools` é o nodo da zona de ferramentas e `un_li` recolle os escoitadores e as funcións de limpeza dos subcompoñentes.
- `menu(action_li)` crea un menú de operacións. Cada elemento de `action_li` é un par `[pick, iconClass?]` e a función devolta é a función de inicialización de DropMenu, `init(title, label_li)`.
