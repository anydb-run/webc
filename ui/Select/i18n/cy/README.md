# Dewiswr islawglud gwydr hylifol

Rheol dewis islawglud hofran gwydr wlyb wedi'i addasu gan ffwythiant pur, sy'n cefnogi diweddaru testun dewisiadau'n ddeinamig ar adeg rhedeg, newid drwy allweddi cyfeiriad y bysellfwrdd a chau drwy glicio y tu allan.

## Pwyntiau allweddol cysylltu

Defnyddiwch `[value, label, meta?]` i gynrychioli eitem. Pan ddewisir gan y defnyddiwr, mae'n sbarduno `onChange(value)`. Mae galwad y rhaglennol o `setVal(value)` yn diweddaru'n dawel yn ddiofyn; pan fo angen hysbyiad cydamserol, pasiwch `setVal(value, true)`. Mae `init(opt_li, val?)` yn diweddaru'r opsiynau a'r gwerth a ddewiswyd yn gydamserol; os caiff y gwerth ei hepgor, rhedeg y dewis sy'n dal yn ddilys, fel arall dewiswch yr eitem gyntaf. Ar daddados, galwch `unmount()`.

## Enghraifft o Ddefnydd

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Paramedrau a Gwerthoedd Dychwelyd

- `dom`: nod cynhwysiant i'w osod
- `opt_li`：rhestr o dwblau opsiynau `[[value, label, meta?], ...]`, lle mae `meta` yn destun cymorth gwan ar y dde, fel nifer y pennodau, gyda digidau lled-un
- `val`: y gwerth a ddewiswyd yn ddiofyn
- Mae nodau opsiynau yn cario `data-val`（gwerth）、`.OptTxt`（testun）a `.OptMeta` ddewisol（testun cymorth），gan alluogi ad-hydradu yn ôl y DOM ar ôl clonio
- `onChange(val)`: galw ôl-ymadd pan fydd y dewis yn newid
- Mae `Select(dom, onChange?)` yn dychwelyd `{ init, setVal, getVal, unmount }`. Mae `getVal()` yn darllen y gwerth cyfredol; nid yw `init` yn sbarduno `onChange`.
