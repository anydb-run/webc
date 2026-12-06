# Jatorrizko beherako hautatzaile arina

Jatorrizko `select` garden baten gainean beira-efektuko etiketa neutro bat gainjartzen duen beherako kontrol arina; mahaigainean eta gailu mugikorrean jatorrizko puxika-esperientzia ematen du.

## Erabilera-adibidea

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametroak eta itzulketak

- `dom`: muntatzeko nodo nagusia
- `opt_li`: aukeren zerrenda; kateen arraya edo `[value, label]` bi dimentsioko arraya onartzen du
- `val`: leheniz hautatutako balioa
- `onChange(val)`: aukera aldatzean deituko den itzulerakoa
- `[setVal, getVal, unmount]` itzultzen du: balioa ezartzeko, balioa lortzeko eta deskargatzeko garbiketa-funtzioak
