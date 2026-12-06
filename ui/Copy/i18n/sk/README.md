# Komponenta tlačidla ikony na kopírovanie jedným kliknutím (s bublinovou nápovedou a automatickým resetovaním)

Kompaktný ovládací prvok na kopírovanie ikony, ktorý po prejdení myšou alebo kliknutí zobrazí stav prostredníctvom plávajúcej bublinovej nápovedy a po dvoch sekundách sa automaticky resetuje.

## Príklad použitia

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Vysvetlenie parametrov

- `dom`: Cieľový uzol, na ktorý sa komponent pripojí
- `textGet`: reťazec na kopírovanie alebo funkcia na načítanie textu `() => string`
- Návratová hodnota: čistiaca funkcia `unmount()`, ktorá zničí udalosti, časovač a odber jazykových aktualizácií
