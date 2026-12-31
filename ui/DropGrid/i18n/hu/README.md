# Automatikusan elrendezett ikonmenü

Futtassa a `webc add DropGrid` parancsot. A kör alakú háromszögű gombra kattintva nyílik meg az ikonpanel, amely eszköztárakhoz és bejelentkezési pop-upokhoz egyaránt alkalmas. A panel a konténer szélessége, a képernyő rendelkezésre álló területe és a leghosszabb címke alapján választja ki a sorok és oszlopok számát; az utolsó sor középre van igazítva. Ha függőleges irányban nincs elegendő hely, a panel görgethető.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('További műveletek', ['Másolás', 'Megosztás'])
```

- A `DropGrid(dom, item_li, cls?)` a `dom` szélessége alapján rendezi el az ikonokat. A `cls` a kiváltó gombra alkalmazott stílus, alapértelmezés szerint `BtnC`.
- Minden elem `[visszahívás, ikonosztály]` formátumú; az ikonokat a `.CopyIcon > .Ico` segítségével állíthatja be. Az `init(title, label_li)` szinkronizálja a gomb olvasható nevének és a menüpontok szövegének frissítését; a már megnyitott panelt újra méretezi.
- A nyílbillentyűkkel soron belül vagy oldalirányban lehet mozogni, az Enter végrehajtja a választást, az Esc pedig bezárja a menüt és visszaadja a fókuszt a gombnak. Az összetevő a [DropMenu](https://webc.site/zh/ui/DropMenu) elhelyezési és bezárási logikáját használja. Az eltávolítás előtt hívja meg az `unmount()` függvényt.
- Ha kívülről közvetlenül is meg kell jeleníteni néhány gombot, használja a [DropBar](https://webc.site/zh/ui/DropBar) összetevőt.
