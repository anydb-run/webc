# Dewiswr islawglud gwydr hylifol

Rheol dewis islawglud hofran gwydr wlyb wedi'i addasu gan ffwythiant pur, sy'n cefnogi diweddaru testun dewisiadau'n ddeinamig ar adeg rhedeg, newid drwy allweddi cyfeiriad y bysellfwrdd a chau drwy glicio y tu allan.

## Enghraifft o Ddefnydd

```js
const { setVal, getVal, setOpts, unmount } = Select(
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
- Dychwela `{ setVal, getVal, setOpts, unmount }`: osod gwerth, cael gwerth, adnewyddu dewisiadau'n ddeinamig a ffwythiant glanhau dadosod
