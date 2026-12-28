# Fülváltó komponens (zökkenőmentes süllyesztett sarkok és tartós megőrzés)

Többplatformos fülpanel-komponens, amely támogatja a puszta navigációs váltást, az egyéni fülrenderelést, valamint a tartalmú panelekkel rendelkező, zökkenőmentes belső sarkú fülnézetet.

Ha csak rövid alulvonalas fülpanelre van szükség, használja a [TabLine](https://webc.site/zh/ui/TabLine) komponenst. Mindkettő ugyanazt a kijelölt állapotot és billentyűzetes kezelést használja. A bal- és jobb nyílbillentyűkkel ciklizhet a fülök között, a `Home` és `End` billentyűkkel pedig az első, illetve utolsó fülre ugrálhat.

## Beépítési tudnivalók

Minden elemhez legalább értéket és címkét kell megadni. Egyéni tartalom esetén a `renderPanel(panel)` és a `labelRender(button)` függvényeket is át kell adni. A `setVal(value)` értékváltozáskor alapértelmezés szerint kiváltja az `onChange(value)` eseményt; ha csak a kezelőfelületet szeretné szinkronizálni, használja a `setVal(value, false)` hívást. Unmountkor hívja meg az `unmount()` függvényt.

## Használati példa

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Paraméterek és visszatérési érték

- `dom`: a komponens beillesztését fogadó gazdaelem
- `item_li`: A fülkonfigurációs tömb `[[val, label, renderPanel?, labelRender?], ...]`, ahol a `label` rögzített karakterlánc, a `labelRender(btn)` pedig egyéni tartalom beépítésére szolgál a gombon belül
- `active_val`: az alapértelmezés szerint kiválasztott elem értéke
- `onChange(val)`: a kiválasztott elem megváltozásakor meghívandó visszahívási függvény
- `store_key`: opcionális, a `localStorage`-ban történő perzisztens tároláshoz használt kulcsnév
- A hatodik paraméter, a `lazy` alapértelmezett értéke `false`. Ha `true`-ra állítjuk, minden panel `renderPanel` függvénye csak az első kijelölésnél fut le; ha elhagyja a panelt, majd visszatér hozzá, a korábban beírt tartalom megmarad. Aszinkron betöltés esetén a panel callbackje közvetlenül visszaadhatja a [lazyMount](../lazyMount/) tisztítási függvényét.
- A visszatérési érték: `[setVal, setLabels, unmount]` – az aktív váltás függvénye, a fül szövegének pozíció szerinti frissítésére szolgáló `setLabels([label, ...])` függvény, valamint a tisztítási függvény
