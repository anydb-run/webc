# Lehentasuna eta eragiketa-menua dituen zerrenda

Lehentasun handienetik txikienara erakusten da; lehentasun bera dutenek jatorrizko ordena mantentzen dute. Egokia da uneko kontua edo harremanetarako bide nagusia lehen lerroan jartzeko. Jatorrizko zerrenda ez da aldatzen.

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
    init(name, ['Aukeratu'])
  }
)
```

`render(item, { row, tools, menu, un_li })` funtzioa datu bakoitzerako behin exekutatzen da. Eduki nagusia `row`-ri lotu, eta argazkia edo botoi gehigarriak `tools`-ri. Tresna-eremua hutsik badago, automatikoki baztertzen da.

`menu([[pick, iconClass?], ...])` funtzioak [DropMenu](https://webc.site/zh/ui/DropMenu) erabiltzen du; aukeratu ondoren, `pick(trigger)` deitzen du. Itzultzen duen `init(title, label_li)` funtzioak testua bere tokian eguneratu dezake. Gehitu entzule gehigarriak eta azpielementuen garbiketa-funtzioak `un_li`-ra; orria utzita, deitu `unmount()`-i.

## Parametroak eta esportazioak

`ManageList(dom, item_li, priority, render)` funtzioak deskargatzeko funtzio bat itzultzen du.

- `dom` muntatzeko edukiontzia da, `item_li` jatorrizko datu-arraya, eta `priority(item)` zenbaki bat itzultzen du; lehentasunaren arabera, ordena egonkorrean sailkatzen da handienetik txikienera, eta jatorrizko arraya ez da aldatzen.
- `render(item, context)` funtzioak datu bakoitzerako edukia sortzen du; `context`-ek `row`, `tools`, `menu` eta `un_li` barne hartzen ditu. `row` lerro nagusiaren nodoa da, `tools` tresna-eremuko nodoa, eta `un_li`-k entzuleak eta azpielementuen garbiketa-funtzioak biltzen ditu.
- `menu(action_li)` funtzioak eragiketa-menu bat sortzen du; `action_li`-ko elementu bakoitza `[pick, iconClass?]` da, eta DropMenu-ren hasieratzeko `init(title, label_li)` funtzioa itzultzen du.
