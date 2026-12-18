# Ikono-botoiaren osagaia: bat-bateko kopiatzea (burbuila-ohar eta berreskuratze automatikoarekin)

Trinko den ikono-kopiatzeko kontrola; gainean pasatzean edo klik egitean, burbuila flotante bidez egoera adierazten du eta bi segundoren buruan automatikoki berreskuratzen da.

## Erabilera-adibidea

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parametroen azalpena

- `dom`: muntatzeko helmuga-nodoa
- `textGet()`：klik bakoitzean kopiatu beharreko testua irakurtzen duen funtzioa; kate bat itzuli behar du beti
- Itzulitako balioa: `unmount()` garbitze-funtzioa, gertaerak, timer-ak eta hizkuntza-harpidetza suntsitzeko
