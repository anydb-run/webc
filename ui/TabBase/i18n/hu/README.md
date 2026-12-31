# Testreszabható megjelenésű fül navigáció

A [Tab](https://webc.site/zh/ui/Tab) és a [TabLine](https://webc.site/zh/ui/TabLine) ugyanazon a kiválasztási állapoton és billentyűzetes műveleteken osztozik. Amennyiben csak a fül navigációra van szükség, közvetlenül használható.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Nap'], ['week', 'Hét']],
  'day',
  (value, keyboard) => show(value)
)
```

- Az egyes elemek sorban az érték, a címke és az opcionális `render(button, label)` függvény. A renderelési visszajelzés tisztítási függvényt is visszaadhat.
- A bal- és jobb nyílbillentyűkkel ciklikusan válthat, a `Home` és `End` billentyűvel pedig az első és az utolsó elemet válthatja ki. A fül gomb `.TabBtn` osztályt használ, kiválasztáskor `.A` osztályt kap.
- A `setVal(value, false)` váltáskor nem aktiválja a negyedik paramétert, az `onChange(value, keyboard)` függvényt. Az ötödik paraméter, az `onSelect(value, index, previous)` a külső nézet szinkronizálására szolgál; az inicializáláskor és a néma váltáskor is végrehajtódik. Az első hívásnál a korábbi elem indexe -1.
- A `setLabels(labels)` segítségével helyben frissíthetők a címkék, a leszereléshez pedig az `unmount()` függvényt kell meghívni.

## Paraméterek és exportok

- A `TabBase(dom, item_li, active_val, onChange, onSelect)` egy `{ nav, setVal, setLabels, unmount }` objektumot ad vissza. Az `item_li` minden eleme `[value, label = '', render?]` alakú, a `render(button, label)` függvény tisztítási függvényt is visszaadhat. Ha `active_val` nem létezik, az első elem kerül kiválasztásra.
- Az `onChange(value, keyboard)` a felhasználói váltáskor aktiválódik; a `keyboard` azt jelzi, hogy billentyűzeten keresztül történt a váltás. Az `onSelect(value, index, previous)` az inicializáláskor, a felhasználói váltáskor és a néma váltás után aktiválódik; az inicializáláskor a korábbi elem indexe -1.
- A `setVal(value, notify = true, keyboard = false)` frissíti a kiválasztott értéket; ha a `notify` hamis, az `onChange` nem kerül meghívásra. A `setLabels(label_li)` index alapján frissíti a címkék szövegét, a meg nem adott elemek változatlanul maradnak.
