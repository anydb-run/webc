# Een lijst met prioriteit en actiemenu

Wordt weergegeven van hoog naar lage prioriteit; bij gelijke prioriteit blijft de oorspronkelijke volgorde behouden. Geschikt om het huidige account of de belangrijkste contactgegevens op de eerste regel te plaatsen. De oorspronkelijke lijst wordt niet gewijzigd.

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
    init(name, ['Kiezen'])
  }
)
```

`render(item, { row, tools, menu, un_li })` wordt één keer per item uitgevoerd. Koppel de hoofdinhoud aan `row` en de profielfoto of extra knoppen aan `tools`. Als het toolgebied leeg is, wordt het automatisch weggelaten.

`menu([[pick, iconClass?], ...])` maakt gebruik van [DropMenu](https://webc.site/zh/ui/DropMenu). Na selectie wordt `pick(trigger)` aangeroepen. De geretourneerde `init(title, label_li)` kan de tekst ter plekke bijwerken. Voeg extra event listeners en opruimfuncties voor subcomponenten toe aan `un_li`; bij het verlaten van de pagina wordt `unmount()` aangeroepen.

## Parameters en exports

`ManageList(dom, item_li, priority, render)` retourneert een ontkoppelingsfunctie.

- `dom` is de container waaraan de lijst wordt gekoppeld, `item_li` is de oorspronkelijke data-array, en `priority(item)` retourneert een numerieke prioriteit. De lijst wordt stabiel gesorteerd van hoog naar lage prioriteit; de oorspronkelijke array wordt niet gewijzigd.
- `render(item, context)` creëert de inhoud voor elk item. `context` bevat `row`, `tools`, `menu` en `un_li`. `row` is het knooppunt van de hoofdregel, `tools` is het knooppunt van het toolgebied, en `un_li` verzamelt event listeners en opruimfuncties voor subcomponenten.
- `menu(action_li)` creëert een actiemenu. Elk item in `action_li` is een `[pick, iconClass?]`. De functie retourneert de initialisatiefunctie `init(title, label_li)` voor DropMenu.
