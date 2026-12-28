# Llista amb prioritat i menú d'operacions

Es mostra per ordre de prioritat, de més alta a més baixa; les prioritats iguals conserven l'ordre original. És adequat per col·locar el compte actual o les dades de contacte principals a la primera fila. La llista original no es modifica.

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
    init(name, ['Selecciona'])
  }
)
```

`render(item, { row, tools, menu, un_li })` s'executa una vegada per cada element. Penja el contingut principal a `row` i l'avatar o botons addicionals a `tools`. Si l'àrea d'eines està buida, s'omet automàticament.

`menu([[pick, iconClass?], ...])` utilitza [DropMenu](https://webc.site/zh/ui/DropMenu) i, després de seleccionar, crida `pick(trigger)`. El valor retornat per `init(title, label_li)` pot actualitzar el text al mateix lloc. Afegeix els escoltes addicionals i les funcions de neteja dels subcomponents a `un_li`; en sortir de la pàgina, crida `unmount()`.

## Paràmetres i exportació

`ManageList(dom, item_li, priority, render)` retorna una funció de desmuntatge.

- `dom` és el contenidor de muntatge, `item_li` és l'array de dades original i `priority(item)` retorna una prioritat numèrica. L'ordenació estable es fa de més alta a més baixa, i l'array original no es modifica.
- `render(item, context)` crea el contingut per a cada element. `context` conté `row`, `tools`, `menu` i `un_li`. `row` és el node de la fila principal, `tools` és el node de l'àrea d'eines i `un_li` recull els escoltes i les funcions de neteja dels subcomponents.
- `menu(action_li)` crea un menú d'operacions. Cada element d'`action_li` és `[pick, iconClass?]` i retorna la funció d'inicialització de DropMenu `init(title, label_li)`.
