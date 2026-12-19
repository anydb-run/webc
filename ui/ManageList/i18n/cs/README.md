# Seznam s prioritami a nabídkou akcí

Položky se zobrazují od nejvyšší po nejnižší prioritu; položky se stejnou prioritou si zachovávají původní pořadí. Vhodné pro umístění aktuálního účtu nebo hlavního kontaktního údaje do prvního řádku. Původní seznam se nemění.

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
    init(name, ['Výběr'])
  }
)
```

`render(item, { row, tools, menu, un_li })` se provede jednou pro každou položku. Hlavní obsah přidejte do `row`, avatar nebo další tlačítka do `tools`. Pokud je oblast nástrojů prázdná, automaticky se vynechá.

`menu([[pick, iconClass?], ...])` používá [DropMenu](https://webc.site/zh/ui/DropMenu); po výběru se zavolá `pick(trigger)`. Vracená inicializační funkce `init(title, label_li)` umožňuje přímo aktualizovat text. Další posluchače a funkce pro vyčištění podkomponent přidejte do `un_li`; při opuštění stránky zavolejte `unmount()`.

## Parametry a exporty

`ManageList(dom, item_li, priority, render)` vrací funkci pro odmontování.

- `dom` je kontejner pro připojení, `item_li` je původní pole dat a `priority(item)` vrací číselnou prioritu. Položky se stabilně seřadí od nejvyšší po nejnižší prioritu, přičemž původní pole se nemění.
- `render(item, context)` vytváří obsah pro každou položku; `context` obsahuje `row`, `tools`, `menu` a `un_li`. `row` je uzel hlavního řádku, `tools` je uzel oblasti nástrojů a `un_li` shromažďuje posluchače a funkce pro vyčištění podkomponent.
- `menu(action_li)` vytváří nabídku akcí; každá položka v `action_li` má tvar `[pick, iconClass?]`. Vrací inicializační funkci DropMenu `init(title, label_li)`.
