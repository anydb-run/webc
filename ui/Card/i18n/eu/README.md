# Beira matxurako karta eta zerrenda leunak

Beira itxurako karta gardenak/eragiketak eta sare moldagarriko zerrenda; gainean pasatzean, eskuinean gezi fin bat agertzen da, eta aktibazio-egoeraren nabarmentzea onartzen du.

## Erabilera-adibidea

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Osagai bat klik batez kopiatu', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametroak eta esportazioak

- Esportazio lehenetsia: `Card(dom, item_li, onPick)`: kartaren sarea atxikitzen du; elementu bakoitza `[name, brief, href?]` da, eta `[setList, unmount, setActive]` itzultzen du
- Esportazio izendatua: `cardOne(dom, name, brief, href, onTap)`: karta bakarra atxikitzen du, eta `unmount()` itzultzen du
