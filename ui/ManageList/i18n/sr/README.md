# Lista sa prioritetom i menijem radnji

Prikazuje stavke od najvišeg ka najnižem prioritetu, a stavke istog prioriteta zadržavaju prvobitni redosled. Pogodno za postavljanje trenutnog naloga ili glavnog kontaktnog podataka u prvu stavku. Prvobitna lista se ne menja.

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
    init(name, ['Izaberi'])
  }
)
```

`render(item, { row, tools, menu, un_li })` izvršava se jednom za svaku stavku. Glavni sadržaj se veže za `row`, a avatar ili dodatna dugmad za `tools`. Kada je oblast alata prazna, automatski se izostavlja.

`menu([[pick, iconClass?], ...])` koristi [DropMenu](https://webc.site/zh/ui/DropMenu), a nakon izbora poziva se `pick(trigger)`. Vraćena funkcija `init(title, label_li)` omogućava ažuriranje teksta na licu mesta. Dodatne slušače i funkcije za čišćenje podkomponenti dodajte u `un_li`; pri napuštanju stranice pozovite `unmount()`.

## Parametri i izvozi

`ManageList(dom, item_li, priority, render)` vraća funkciju za ukidanje.

- `dom` je kontejner za montiranje, `item_li` je prvobitni niz podataka, a `priority(item)` vraća numerički prioritet. Stavke se stabilno sortiraju od najvišeg ka najnižem prioritetu, pri čemu se prvobitni niz ne menja.
- `render(item, context)` stvara sadržaj za svaku stavku, a `context` sadrži `row`, `tools`, `menu` i `un_li`. `row` je čvor glavne stavke, `tools` je čvor oblasti alata, a `un_li` prikuplja slušače i funkcije za čišćenje podkomponenti.
- `menu(action_li)` stvara meni radnji. Svaka stavka u `action_li` ima oblik `[pick, iconClass?]`, a funkcija vraća inicijalizacionu funkciju DropMenu-a `init(title, label_li)`.
