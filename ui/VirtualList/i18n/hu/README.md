# VirtualList virtuális lista

`Scroll` komponenssel együtt hosszú listákat renderel a látható tartomány alapján, támogatja a sortörést és az egyenlő magasságú rácssorokat. A bemutató tízezer rekordot tartalmaz.

`VirtualList(view, list, estimate, render, grid = false)` a következőket adja vissza: `{ init, reveal, unmount }`.

- `view` esetén adja át a `scrollView(inner)` értéket, `list` pedig az opciókat tartalmazó elem, amely általában maga `inner`.
- `estimate` az egyes sorok becsült magassága pixelben, a rácsszintközök nélkül. Több oszlopos rács esetén adja át a `grid = true` értéket.
- `render(start, end)` szinkronban frissíti a közvetlen gyermekelemeket; a tartomány a kezdőértéket magában foglalja, a végértéket viszont nem. Kattintáskor a helyi sorszámhoz hozzá kell adni a `start` értékét.
- `init(count)` az adatok módosulása után visszaállítja a pozíciókat. Legfeljebb 32 elem esetén mindet közvetlenül rendereli.
- `reveal(index, block)` az adott elemhez pozicionál; alapértelmezés szerint csak a szükséges távolságot görgeti el, de a `'center'` értékkel középre is állítható.
- `unmount()` lemondja az eseményfigyelést, és visszaállítja a helyettesítő stílusokat; a lista gyermekelemeinek kezelését a hívó fél végzi.
