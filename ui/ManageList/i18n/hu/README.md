# Elsőbbségi sorrendet és műveleti menüt tartalmazó lista

Az elemek csökkenő elsőbbségi sorrendben jelennek meg; az azonos elsőbbségű elemek eredeti sorrendjét megőrzi. Ideális arra, hogy az aktuális fiókot vagy a fő elérhetőséget az első sorba helyezze. Az eredeti lista nem módosul.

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
    init(name, ['Választás'])
  }
)
```

A `render(item, { row, tools, menu, un_li })` függvényt minden adatelemre egyszer hívja meg. A fő tartalmat a `row`-hoz, az avatarokat vagy további gombokat pedig a `tools`-hoz kell rögzíteni. Ha az eszköztartomány üres, automatikusan elmarad.

A `menu([[pick, iconClass?], ...])` a [DropMenu](https://webc.site/zh/ui/DropMenu) komponenset használja; a kiválasztás után a `pick(trigger)` függvényt hívja meg. Az `init(title, label_li)` által visszaadott érték helyben frissítheti a szöveget. A további figyelőket és az alkomponensek eltávolítási függvényeit az `un_li`-hez kell hozzáadni; az oldal elhagyásakor meghívják az `unmount()` függvényt.

## Paraméterek és exportok

A `ManageList(dom, item_li, priority, render)` függvény eltávolítási függvényt ad vissza.

- A `dom` a csatolási tartály, az `item_li` az eredeti adattömb, a `priority(item)` pedig számértéket ad vissza; az elemek csökkenő sorrendben, stabilan rendeződnek, az eredeti tömb pedig nem módosul.
- A `render(item, context)` függvény minden adatelemhez létrehozza a tartalmat; a `context` a `row`-t, a `tools`-t, a `menu`-t és az `un_li`-t tartalmazza. A `row` a fő sormező, a `tools` az eszköztartomány, az `un_li` pedig összegyűjti a figyelőket és az alkomponensek eltávolítási függvényeit.
- A `menu(action_li)` műveleti menüt hoz létre; az `action_li` minden eleme `[pick, iconClass?]` formátumú, a függvény pedig a DropMenu `init(title, label_li)` inicializáló függvényét adja vissza.
