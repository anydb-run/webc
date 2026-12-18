# Beira likidoaren beherako hautagailua

Funtzio puruetan oinarritutako beira lauso flotatzailearen beherako hautagailu kontrola; denboran zehar aukeren testua dinamikoki eguneratzeko, klaviadurako norabide-teklekin aldatzeko eta kanpoko klik bidez ixteko aukera ematen du.

## Erabilera-adibidea

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Parametroak eta itzulketak

- `dom`: muntatzeko nodo nagusia
- `opt_li`：aukeren tuplen zerrenda `[[balioa, etiketa, meta?], ...]`；`meta` eskuinean arinago erakusten den testu osagarria da, adibidez artikuluen kopurua, zenbaki monoespaziokoekin
- `val`: leheniz hautatutako balioa
- Aukera-nodoek `data-val`（balioa）、`.OptTxt`（testua）eta aukeran `.OptMeta`（testu osagarria）dituzte, klonatu ondoren DOMaren arabera berriro hidratazea errazteko
- `onChange(val)`: aukera aldatzean deituko den itzulerakoa
- `{ setVal, getVal, setOpts, unmount }` itzultzen du: balioa ezartzeko, balioa lortzeko, aukerak dinamikoki freskatzeko eta deskargatu-garbitzeko funtzioak
