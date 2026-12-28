# Ľahký kontajner pre virtuálne prekrývajúce posuvníky

Skryje natívne posuvníky a vykreslí plávajúce ťahacie posuvné jazdce v oboch osiach.

## Kľúčové body integrácie

Najprv hostiteľovi zabezpečte rolovanú výšku alebo šírku a potom zaveste detský obsah k vrátenému `inner`. Po asynchrónom vložení alebo odobratí obsahu, resp. prejdení zo skrytého do viditeľného stavu, vyvolajte `sync()` na aktualizáciu posuvníka. Pri odpojení najprv odstraňte detský obsah a potom vyvolajte `unmount()`.

## Príklad použitia

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametre a návratové hodnoty

- `dom`: vonkajší hostiteľský uzol s pevnou výškou alebo šírkou
- `axis`: smer posúvania, `'v'`（vertikálne）alebo `'h'`（horizontálne）
- `cls` je názov dodatočnej triedy štýlu. Zvislé zoznamy s premenlivou výškou, napríklad rozbaľovacie polia, možno spracovať pomocou `Scroll(container, 'v', 'Fit')`, pričom `max-height` sa nastaví na koreňovom uzle komponentu posúvania `.Scroll.V.Fit`. Keď je obsahu málo, výška sa zmenší podľa jeho rozsahu; po prekročení horného limitu sa automaticky vyhradí miesto pre posúvaciu lištu.
- Vracia `[inner, sync, unmount]`: kontejner obsahu, funkcia na prepočet rozmerov a funkcia na zničenie
- Ak potrebujete monitorovať posúvanie, určovať polohu alebo obnovovať stav, použite menovane exportovanú funkciu `scrollView(inner)` na získanie skutočného uzla posúvania.
