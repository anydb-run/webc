# Liste med prioritering og handlingsmeny

Vises i synkende prioritetsrekkefølge; elementer med samme prioritet beholder sin opprinnelige rekkefølge. Egner seg til å plassere den aktive kontoen eller hovedkontakten øverst. Den opprinnelige listen endres ikke.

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
    init(name, ['Velg'])
  }
)
```

`render(item, { row, tools, menu, un_li })` kjøres én gang per datapost. Fest hovedinnholdet til `row`, og avatarer eller ekstra knapper til `tools`. Verktøyområdet utelates automatisk om det er tomt.

`menu([[pick, iconClass?], ...])` bruker [DropMenu](https://webc.site/zh/ui/DropMenu). Når et valg er foretatt, kalles `pick(trigger)`. Den returnerte `init(title, label_li)` kan oppdatere teksten på plass. Legg ekstra lyttere og oppryddingsfunksjoner for underkomponenter i `un_li`; kall `unmount()` ved å forlate siden.

## Parametere og eksport

`ManageList(dom, item_li, priority, render)` returnerer en avmonteringsfunksjon.

- `dom` er monteringsbeholderen, `item_li` er den opprinnelige dataarrayen. `priority(item)` returnerer en numerisk prioritet. Elementene sorteres stabilt fra høy til lav prioritet, og den opprinnelige arrayen endres ikke.
- `render(item, context)` oppretter innhold for hver datapost. `context` inneholder `row`, `tools`, `menu` og `un_li`. `row` er node for hovedlinjen, `tools` er node for verktøyområdet, og `un_li` samler opp lyttere og oppryddingsfunksjoner for underkomponenter.
- `menu(action_li)` oppretter en handlingsmeny. Hvert element i `action_li` er `[pick, iconClass?]`, og den returnerte DropMenu-initialiseringsfunksjonen er `init(title, label_li)`.
