# Listë me përparësi dhe meniu veprimesh

Shfaq sipas përparësisë, nga më e larta te më e ulëta; për përparësi të njëjta ruhet rendi fillestar. Është e përshtatshme për të vendosur llogarinë aktuale ose kontaktin kryesor në rreshtin e parë. Lista origjinale nuk ndryshon.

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
    init(name, ['Zgjidh'])
  }
)
```

`render(item, { row, tools, menu, un_li })` ekzekutohet një herë për secilën hyrje. Pjesa kryesore lidhet me `row`, ndërsa fotoja e profilit ose butonat shtesë me `tools`. Kur zona e veglave është bosh, ajo hiqet automatikisht.

`menu([[pick, iconClass?], ...])` përdor [DropMenu](https://webc.site/zh/ui/DropMenu); pas zgjedhjes thirret `pick(trigger)`. Vlera e kthyer nga `init(title, label_li)` mund të përditësojë drejtpërdrejt tekstin në vend. Shtoni dëgjuesit shtesë dhe funksionet e pastrimit për nënpërbërësit në `un_li`; kur largoheni nga faqja, thirrni `unmount()`.

## Parametrat dhe eksportet

`ManageList(dom, item_li, priority, render)` kthen një funksion çmontimi.

- `dom` është ena e montimit, `item_li` është vija fillestare e të dhënave, ndërsa `priority(item)` kthen një numër përparësie. Elementet renditen në mënyrë të qëndrueshme nga përparësia më e larta te më e ulëta, pa ndryshuar vija origjinale.
- `render(item, context)` krijon përmbajtjen për secilën hyrje; `context` përmban `row`, `tools`, `menu` dhe `un_li`. `row` është nyja e rreshtit kryesor, `tools` është nyja e zonës së veglave, ndërsa `un_li` mbledh dëgjuesit dhe funksionet e pastrimit për nënpërbërësit.
- `menu(action_li)` krijon një meniu veprimesh; çdo element i `action_li` është `[pick, iconClass?]`. Kthen funksionin e inicializimit `init(title, label_li)` të DropMenu-së.
