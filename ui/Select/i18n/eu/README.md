# Beira likidoaren beherako hautagailua

Funtzio puruetan oinarritutako beira lauso flotatzailearen beherako hautagailu kontrola; denboran zehar aukeren testua dinamikoki eguneratzeko, klaviadurako norabide-teklekin aldatzeko eta kanpoko klik bidez ixteko aukera ematen du.

## Erabilera-adibidea

```js
const { setVal, getVal, setOpts, unmount } = Select(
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
- `{ setVal, getVal, setOpts, unmount }` itzultzen du: balioa ezartzeko, balioa lortzeko, aukerak dinamikoki freskatzeko eta deskargatu-garbitzeko funtzioak
