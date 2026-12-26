# Komponenta tlačidla ikony na kopírovanie jedným kliknutím (s bublinovou nápovedou a automatickým resetovaním)

Po najazdení kurzora sa zobrazí „Kopírovať". Po úspešnom zápise do schránky sa zobrazí „Skopírované", ak však prehliadač zápis odmietne, zobrazí sa „Kopírovanie zlyhalo". Upozornenie sa po dvoch sekundách automaticky vráti do pôvodného stavu.

## Kľúčové body integrácie

Do funkcie `Copy(dom, textGet)` odovzdajte funkciu na získanie textu. Napríklad na kopírovanie obsahu vstupného poľa použite `Copy(dom, () => input.value)`, pričom aktuálna hodnota sa prečíta až pri kliknutí. Pri zmene textu nie je potrebné komponent znova namontovať. Po opustení stránky zavolajte vrátenú funkciu na odmontovanie.

## Príklad použitia

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Vysvetlenie parametrov

- `dom`: Cieľový uzol, na ktorý sa komponent pripojí
- `textGet()`：funkcia, ktorá pri každom kliknutí načíta text určený na kopírovanie a musí vrátiť reťazec
- Návratová hodnota: čistiaca funkcia `unmount()`, ktorá zničí udalosti, časovač a odber jazykových aktualizácií
