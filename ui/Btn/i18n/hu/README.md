# Folyékonyüveg-egységes gombrendszer

A `Lg` dizájntokenek alapján egységes méretű szabványos gombokat, főműveleti gombokat, figyelmeztető gombokat, kör alakú eszközgombokat és soron belüli ikongombokat biztosít.

## Beépítési fontos pontok

A komponens belépési pontjában importálja a `./ui/Btn/_.js` fájlt. A gomb eseményeit a hívó fél köti meg. Az igénylés indításakor állítsa be a `button.disabled = true` értéket, a befejezés után pedig az üzleti státusznak megfelelően állítsa vissza. Amíg a visszaigazoló kód visszaszámlálása fut, a gombot letiltva kell tartani. Az ikonos gombokhoz olvasható címkét kell biztosítani.

## Használati példák

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Stílusosztályok ismertetője

- `.Btn`: szabványos üvegkapszula-gomb, amely a `.Main` (főkék), az `.Err` (figyelmeztető piros) és a `.Pill` (kerekített folyékonyüveg-tabletta) módosítókat támogatja
- A `.Btn.Add` a szöveg előtt egy, a szöveg színéhez igazodó pluszjelet jelenít meg, amely egérrel való áthelyezéskor és lenyomáskor is látható marad. A `.Main` és a `.LgBtn` komponenssel kombinálható.
- `.Btn.Multiline`: a hosszú szöveg automatikusan sort tördel, a gomb a tartalomhoz igazodva magasabb lesz; keskeny képernyőn egymás mellett elhelyezett műveletekhez ajánlott.
- `.BtnC`: `44x44px` méretű kör alakú lebegő eszközgomb, amely a `.Sm` (`28x28px` méretű kompakt kis kör gomb) módosítót támogatja, beépített `.Ico` ikonhellyel
- `.BtnP`：A `.BtnC`-vel azonos üvegkapszula-alapú szöveges pillgomb-készlet (`44px` magas, adaptív szélesség), az `.A` az aktuális elemet jelöli (bemélyített árnyék)
- `.BtnIco`: `32x32px` méretű soron belüli ikongomb (automatikus összenyomódás-megakadályozással)
