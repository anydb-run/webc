# Lista s prioritetom i izbornikom radnji

Prikazuje stavke od najvišeg prema najnižem prioritetu, a stavke s istim prioritetom zadržavaju izvorni redoslijed. Prikladno za postavljanje trenutačnog računa ili glavnog kontaktnog podatka na prvu stavku. Izvorna lista neće se izmijeniti.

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
    init(name, ['Odabir'])
  }
)
```

`render(item, { row, tools, menu, un_li })` izvršava se jednom za svaku stavku podataka. Glavni sadržaj dodajte u `row`, a avatar ili dodatne tipke u `tools`. Ako je područje alata prazno, automatski se izostavlja.

`menu([[pick, iconClass?], ...])` koristi [DropMenu](https://webc.site/zh/ui/DropMenu), a nakon odabira poziva `pick(trigger)`. Vraćena funkcija `init(title, label_li)` omogućuje ažuriranje teksta na mjestu. Dodatne pretplatnike i funkcije za čišćenje podkomponenti dodajte u `un_li`; pri napuštanju stranice pozovite `unmount()`.

## Parametri i izvozi

`ManageList(dom, item_li, priority, render)` vraća funkciju za deinstalaciju.

- `dom` je kontejner za pričvršćivanje, `item_li` je izvorni niz podataka, a `priority(item)` vraća numerički prioritet. Stavke se stabilno sortiraju od najvišeg prema najnižem prioritetu, a izvorni niz neće se izmijeniti.
- `render(item, context)` stvara sadržaj za svaku stavku podataka, a `context` sadržava `row`, `tools`, `menu` i `un_li`. `row` je čvor glavne stavke, `tools` je čvor područja alata, a `un_li` prikuplja pretplatnike i funkcije za čišćenje podkomponenti.
- `menu(action_li)` stvara izbornik radnji. Svaka stavka u `action_li` ima oblik `[pick, iconClass?]`, a funkcija vraća funkciju za inicijalizaciju DropMenua `init(title, label_li)`.
