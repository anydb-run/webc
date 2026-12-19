# Beira likidoaren beherako hautagailua

Funtzio puruetan oinarritutako beira lauso flotatzailearen beherako hautagailu kontrola; denboran zehar aukeren testua dinamikoki eguneratzeko, klaviadurako norabide-teklekin aldatzeko eta kanpoko klik bidez ixteko aukera ematen du.

## Sarbide-puntuak

Elementu bakoitza `[value, label, meta?]` formatuan adierazten da. Erabiltzaileak hautatzen duenean, `onChange(value)` aktibatzen da. Programak `setVal(value)` deitzen duenean, isilean eguneratzen du lehenetsiz. Jakinarazpen sinkronizatua behar bada, `setVal(value, true)` bidali behar da. `init(opt_li, val?)` funtzioak aukerak eta balio hautatua sinkronizatzen ditu; balioa baztertzen bada, balio baliagarria mantentzen da, eta bestela, lehen elementua hautatzen da. Desmuntatzeko, `unmount()` deitu behar da.

## Erabilera-adibidea

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametroak eta itzulketak

- `dom`: muntatzeko nodo nagusia
- `opt_li`：aukeren tuplen zerrenda `[[balioa, etiketa, meta?], ...]`；`meta` eskuinean arinago erakusten den testu osagarria da, adibidez artikuluen kopurua, zenbaki monoespaziokoekin
- `val`: leheniz hautatutako balioa
- Aukera-nodoek `data-val`（balioa）、`.OptTxt`（testua）eta aukeran `.OptMeta`（testu osagarria）dituzte, klonatu ondoren DOMaren arabera berriro hidratazea errazteko
- `onChange(val)`: aukera aldatzean deituko den itzulerakoa
- `Select(dom, onChange?)` funtzioak `{ init, setVal, getVal, unmount }` itzultzen du. `getVal()` funtzioak uneko balioa irakurtzen du, eta `init` funtzioak ez du `onChange` aktibatzen.
