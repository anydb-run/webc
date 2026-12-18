# Beira matxurako karta eta zerrenda leunak

Beira itxurako karta gardenak/eragiketak eta sare moldagarriko zerrenda; gainean pasatzean, eskuinean gezi fin bat agertzen da, eta aktibazio-egoeraren nabarmentzea onartzen du.

## Erabilera-adibidea

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Osagai bat klik batez kopiatu', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametroak eta esportazioak

- Lehenetsiz esportatzen du `Card(dom, item_li, onPick)`: karta-sarea muntatzen du; elementu bakoitza `[name, brief, href?]` da, eta `[setList, setActive, unmount]` itzultzen du
- Esportazio izendatua: `cardOne(dom, name, brief, href, onTap)`: karta bakarra atxikitzen du, eta `unmount()` itzultzen du
