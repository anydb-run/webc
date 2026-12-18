# Folyékonyüveg-egységes gombrendszer

A `Lg` dizájntokenek alapján egységes méretű szabványos gombokat, főműveleti gombokat, figyelmeztető gombokat, kör alakú eszközgombokat és soron belüli ikongombokat biztosít.

## Használati példák

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Stílusosztályok ismertetője

- `.Btn`: szabványos üvegkapszula-gomb, amely a `.Main` (főkék), az `.Err` (figyelmeztető piros) és a `.Pill` (kerekített folyékonyüveg-tabletta) módosítókat támogatja
- `.BtnC`: `44x44px` méretű kör alakú lebegő eszközgomb, amely a `.Sm` (`28x28px` méretű kompakt kis kör gomb) módosítót támogatja, beépített `.Ico` ikonhellyel
- `.BtnP`：A `.BtnC`-vel azonos üvegkapszula-alapú szöveges pillgomb-készlet (`44px` magas, adaptív szélesség), az `.A` az aktuális elemet jelöli (bemélyített árnyék)
- `.BtnIco`: `32x32px` méretű soron belüli ikongomb (automatikus összenyomódás-megakadályozással)
