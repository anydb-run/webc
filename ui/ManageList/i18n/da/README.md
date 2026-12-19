# Liste med prioritet og handlingsmenu

Vises efter prioritet fra høj til lav. Elementer med samme prioritet bevarer deres oprindelige rækkefølge. Velegnet til at placere den aktuelle konto eller primære kontakt op i første linje. Den oprindelige liste ændres ikke.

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
    init(name, ['Vælg'])
  }
)
```

`render(item, { row, tools, menu, un_li })` udføres én gang for hvert dataelement. Bind hovedindholdet til `row`, og avatarer eller yderligere knapper til `tools`. Hvis værktøjsområdet er tomt, udelades det automatisk.

`menu([[pick, iconClass?], ...])` bruger [DropMenu](https://webc.site/zh/ui/DropMenu). Efter valg kaldes `pick(trigger)`. Den returnerede `init(title, label_li)` kan opdatere teksten på stedet. Føj yderligere lyttere og oprydningsfunktioner for underkomponenter til `un_li`; når siden forlades, kaldes `unmount()`.

## Parametre og eksport

`ManageList(dom, item_li, priority, render)` returnerer en afinstallationsfunktion.

- `dom` er monteringsbeholderen, `item_li` er den oprindelige dataarray, og `priority(item)` returnerer en numerisk prioritet. Sorteres stabilt fra høj til lav, og den oprindelige array ændres ikke.
- `render(item, context)` opretter indhold for hvert dataelement. `context` indeholder `row`, `tools`, `menu` og `un_li`. `row` er hovedrækkenoden, `tools` er værktøjsområdets node, og `un_li` samler lyttere og oprydningsfunktioner for underkomponenter.
- `menu(action_li)` opretter en handlingsmenu. Hvert element i `action_li` er `[pick, iconClass?]`, og funktionen returnerer DropMenus initialiseringsfunktion `init(title, label_li)`.
