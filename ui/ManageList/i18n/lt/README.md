# Prioriteto ir veiksmų meniu turintis sąrašas

Elementai rodomi nuo didesniojo prioritetu iki mažesniojo, o vienodo prioritetu elementai išlaiko pradinę tvarką. Tinka, kai dabartinę paskyrą arba pagrindinį kontaktinį duomenį reikia pateikti pirmoje eilutėje. Pradinis sąrašas nėra keičiamas.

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
    init(name, ['Pasirinkti'])
  }
)
```

`render(item, { row, tools, menu, un_li })` vykdomas kiekvienam elementui. Pagrindinį turinį pridėkite prie `row`, o avatarą arba papildomus mygtukus – prie `tools`. Jei įrankių sritis tuščia, ji automatiškai praleidžiama.

`menu([[pick, iconClass?], ...])` naudoja [DropMenu](https://webc.site/zh/ui/DropMenu); pasirinkus iškviečiamas `pick(trigger)`. Grąžinamas `init(title, label_li)` leidžia vietoje atnaujinti tekstą. Papildomus stebėtojus ir subkomponentų valymo funkcijas pridėkite prie `un_li`; išėjus iš puslapio iškvieskite `unmount()`.

## Parametrai ir eksportai

`ManageList(dom, item_li, priority, render)` grąžina išmontavimo funkciją.

- `dom` yra tvirtinimo konteineris, `item_li` – pradinis duomenų masyvas, o `priority(item)` grąžina skaitinį prioritetą. Elementai stabiliai surūšiuojami nuo didesniojo prioritetu iki mažesniojo, tačiau pradinis masyvas nėra keičiamas.
- `render(item, context)` sukuria kiekvieno elemento turinį. `context` apima `row`, `tools`, `menu` ir `un_li`. `row` yra pagrindinės eilutės mazgas, `tools` – įrankių srities mazgas, o `un_li` renka stebėtojus ir subkomponentų valymo funkcijas.
- `menu(action_li)` sukuria veiksmų meniu. Kiekvienas `action_li` elementas turi formatą `[pick, iconClass?]`, o funkcija grąžina DropMenu inicializavimo funkciją `init(title, label_li)`.
