# 'n Lys met prioriteite en 'n bedieningskieslys

Items word in dalende prioriteitsvolgorde gewys; items met dieselfde prioriteit behou hul oorspronklike volgorde. Dit is geskik om die huidige rekening of hoofkontakbesonderhede in die eerste reël te plaas. Die oorspronklike lys word nie gewysig nie.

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
    init(name, ['Kies'])
  }
)
```

`render(item, { row, tools, menu, un_li })` word een keer vir elke data-item uitgevoer. Koppel die hoofinhoud aan `row`, en die profielfoto of bykomende knoppies aan `tools`. Die werktuiggedeelte word outomaties weggelaat wanneer dit leeg is.

`menu([[pick, iconClass?], ...])` gebruik [DropMenu](https://webc.site/zh/ui/DropMenu) en roep `pick(trigger)` aan nadat 'n item gekies is. Die teruggegee `init(title, label_li)` kan die teks ter plekke opdateer. Voeg bykomende lysteuners en skoonmaakfunksies vir subkomponente by `un_li`; wanneer die bladsy verlaat word, word `unmount()` aangeroep.

## Parameters en uitvoere

`ManageList(dom, item_li, priority, render)` gee 'n dekonstruksiefunksie terug.

- `dom` is die monteringskontainer, `item_li` is die oorspronklike data-reeks, en `priority(item)` gee 'n numeriese prioriteit terug. Items word stabiel in dalende volgorde gesorteer, en die oorspronklike reeks word nie gewysig nie.
- `render(item, context)` skep inhoud vir elke data-item; `context` bevat `row`, `tools`, `menu` en `un_li`. `row` is die hoofreëlknooppunt, `tools` is die werktuiggedeelteknooppunt, en `un_li` versamel lysteuners en skoonmaakfunksies vir subkomponente.
- `menu(action_li)` skep 'n bedieningskieslys. Elke item in `action_li` is `[pick, iconClass?]`, en die funksie gee die DropMenu-inisialiseringsfunksie `init(title, label_li)` terug.
