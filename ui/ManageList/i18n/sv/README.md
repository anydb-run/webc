# En lista med prioritering och åtgärdsmeny

Visas i fallande prioriteringsordning, och objekt med samma prioritet behåller sin ursprungliga ordning. Lämpligt för att placera det aktuella kontot eller huvudkontaktuppgifterna på första raden. Den ursprungliga listan ändras inte.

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
    init(name, ['Välj'])
  }
)
```

`render(item, { row, tools, menu, un_li })` anropas en gång för varje post. Placera huvudinnehållet i `row` och avataren eller extra knappar i `tools`. Om verktygsområdet är tomt utelämnas det automatiskt.

`menu([[pick, iconClass?], ...])` använder [DropMenu](https://webc.site/zh/ui/DropMenu) och anropar `pick(trigger)` efter val. Det returnerade `init(title, label_li)` kan uppdatera texten på plats. Lägg till extra lyssnare och rensningsfunktioner för underkomponenter i `un_li`; anropas `unmount()` när sidan lämnas.

## Parametrar och export

`ManageList(dom, item_li, priority, render)` returnerar en avmonteringsfunktion.

- `dom` är monteringsbehållaren, `item_li` är den ursprungliga dataarrayen, och `priority(item)` returnerar ett numeriskt prioriteringsvärde. Sorteringen är stabil och sker i fallande ordning; den ursprungliga arrayen ändras inte.
- `render(item, context)` skapar innehållet för varje post. `context` innehåller `row`, `tools`, `menu` och `un_li`. `row` är huvudradens nod, `tools` är verktygsområdets nod, och `un_li` samlar lyssnare och rensningsfunktioner för underkomponenter.
- `menu(action_li)` skapar en åtgärdsmeny. Varje element i `action_li` är `[pick, iconClass?]`, och funktionen returnerar DropMenus initialiseringsfunktion `init(title, label_li)`.
