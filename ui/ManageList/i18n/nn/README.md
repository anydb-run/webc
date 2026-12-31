# Liste med prioritet og handlingsmeny

Viser elementa i fallande prioritet, og element med same prioritet held den opphavlege rekkjefølgja. Passar for å plassere den gjeldande kontoen eller hovudkontakten på første rad. Den opphavlege lista blir ikkje endra.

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
    init(name, ['Vel'])
  }
)
```

`render(item, { row, tools, menu, un_li })` blir køyrt éin gong for kvar datapost. Fest hovudinnhaldet til `row` og profilbilete eller ekstra knappar til `tools`. Når verktøyområdet er tomt, blir det automatisk utelatt.

`menu([[pick, iconClass?], ...])` nyttar [DropMenu](https://webc.site/zh/ui/DropMenu), og etter val blir `pick(trigger)` kalla. `init(title, label_li)` som blir returnert, kan oppdatere teksten på staden. Legg ekstra lyttarar og oppryddingsfunksjonar for underkomponentar til `un_li`; når sida forlètast, blir `unmount()` kalla.

## Parametrar og eksport

`ManageList(dom, item_li, priority, render)` returnerer ein oppryddingsfunksjon.

- `dom` er monteringsbeholderen, `item_li` er den opphavlege dataarrayen, `priority(item)` returnerer ein numerisk prioritet, elementa blir stabilt sorterte i fallande prioritet, og den opphavlege arrayen blir ikkje endra.
- `render(item, context)` opprettar innhald for kvar datapost. `context` inneheld `row`, `tools`, `menu` og `un_li`. `row` er hovudradnoden, `tools` er verktøynoden, og `un_li` samlar lyttarar og oppryddingsfunksjonar for underkomponentar.
- `menu(action_li)` opprettar ein handlingsmeny. Kvar element i `action_li` er `[pick, iconClass?]`, og funksjonen returnerer initieringsfunksjonen `init(title, label_li)` for DropMenu.
