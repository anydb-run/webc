# Zoznam s prioritou a ponukou akcií

Zobrazuje položky od najvyššej po najnižšiu prioritu; položky s rovnakou prioritou zostávajú v pôvodnom poradí. Vhodné na umiestnenie aktuálneho účtu alebo hlavných kontaktných údajov do prvého riadka. Pôvodný zoznam sa nezmení.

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
    init(name, ['Vybrať'])
  }
)
```

`render(item, { row, tools, menu, un_li })` sa vykoná raz pre každú položku. Hlavný obsah priraďte do `row`, avatar alebo ďalšie tlačidlá do `tools`. Ak je oblasť nástrojov prázdna, automaticky sa vynechá.

`menu([[pick, iconClass?], ...])` používa [DropMenu](https://webc.site/zh/ui/DropMenu); po výbere sa zavolá `pick(trigger)`. Vrátená funkcia `init(title, label_li)` môže na mieste aktualizovať text. Ďalšie odpočúvače a funkcie na vyčistenie podkomponentov pridajte do `un_li`; pri opustení stránky zavolajte `unmount()`.

## Parametre a exporty

`ManageList(dom, item_li, priority, render)` vracia funkciu na odmontovanie.

- `dom` je koreňový kontajner, `item_li` je pôvodné pole s údajmi, `priority(item)` vracia číselnú prioritu. Položky sa stabilne zoradia od najvyššej po najnižšiu prioritu; pôvodné pole sa nezmení.
- `render(item, context)` vytvára obsah pre každú položku. `context` obsahuje `row`, `tools`, `menu` a `un_li`. `row` je uzol hlavného riadka, `tools` je uzol oblasti nástrojov a `un_li` zhromažďuje odpočúvače a funkcie na vyčistenie podkomponentov.
- `menu(action_li)` vytvára ponuku akcií. Každá položka v `action_li` má tvar `[pick, iconClass?]` a vracia inicializačnú funkciu DropMenu `init(title, label_li)`.
