# Dewisgwr Islaw Brodorol Ysgafn

Gofal islaw ysgafn sy'n darostwng `select` brodorol tryloyw dros label â gwead gwydr niwtral, gan gydbwyso profiad pop-i-fwrdd brodorol ar gyfridiau bwrdd a dyfeisiau symudol.

## Enghraifft o Ddefnydd

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Paramedrau a Gwerthoedd Dychwelyd

- `dom`: nod cynhwysiant i'w osod
- `opt_li`: rhestr o dewisiadau, yn cefnogi ffaes llongddargod neu ffaes dau ddimensiwn `[value, label]`
- `val`: y gwerth a ddewiswyd yn ddiofyn
- `onChange(val)`: galw ôl-ymadd pan fydd y dewis yn newid
- Dychwelir `[setVal, getVal, unmount]`: ffwythiannau i osod gwerth, cael gwerth, a chlirio dad-osod
