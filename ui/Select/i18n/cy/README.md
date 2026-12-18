# Dewiswr islawglud gwydr hylifol

Rheol dewis islawglud hofran gwydr wlyb wedi'i addasu gan ffwythiant pur, sy'n cefnogi diweddaru testun dewisiadau'n ddeinamig ar adeg rhedeg, newid drwy allweddi cyfeiriad y bysellfwrdd a chau drwy glicio y tu allan.

## Enghraifft o Ddefnydd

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

## Paramedrau a Gwerthoedd Dychwelyd

- `dom`: nod cynhwysiant i'w osod
- `opt_li`：rhestr o dwblau opsiynau `[[value, label, meta?], ...]`, lle mae `meta` yn destun cymorth gwan ar y dde, fel nifer y pennodau, gyda digidau lled-un
- `val`: y gwerth a ddewiswyd yn ddiofyn
- Mae nodau opsiynau yn cario `data-val`（gwerth）、`.OptTxt`（testun）a `.OptMeta` ddewisol（testun cymorth），gan alluogi ad-hydradu yn ôl y DOM ar ôl clonio
- `onChange(val)`: galw ôl-ymadd pan fydd y dewis yn newid
- Dychwela `{ setVal, getVal, setOpts, unmount }`: osod gwerth, cael gwerth, adnewyddu dewisiadau'n ddeinamig a ffwythiant glanhau dadosod
