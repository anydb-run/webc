# Vedelaklaasi rippvalija

Puhtfunktsioonidest kohandatud mattedklaasi hõljuv rippvalija, mis toetab valikute teksti dünaamilist uuendamist käivitusaega jooksvalt, klaviatuuri suunanuppudega vahetamist ning välise klõpsuga sulgemist.

## Ühendamise põhipunktid

Esitage üksikkuju kujul `[value, label, meta?]`. Pärast kasutaja valikut käivitub `onChange(value)`. Kutsu programmis `setVal(value)` värskendab vaikimisi vaikides; kui vajadus sünkroonse teavituse järele, edastage `setVal(value, true)`. `init(opt_li, val?)` värskendab sünkroonselt valikuid ja valitud väärtust; kui väärtus jäetakse välja, säilitatakse endiselt kehtiv valik, vastasel juhul valitakse esimene üksus. Desinstallimisel kutsuge välja `unmount()`.

## Kasutusnäide

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parameetrid ja tagastusväärtused

- `dom`: kinnitamiseks kasutatav emasõlm
- `opt_li`: valikute tuplite loend `[[value, label, meta?], ...]`, kus `meta` on paremal pool hõredalt esitatud lisateave, nt peatükkide arv, monolaiuse numbritega
- `val`: vaikimisi valitud väärtus
- Valikusõlmedel on atribuut `data-val` (väärtus), klass `.OptTxt` (tekst) ja valikuline klass `.OptMeta` (lisateave), mis hõlbustab kloonimise järel DOM-i põhjal hüdratamist
- `onChange(val)`: valiku muutumise käitleja
- `Select(dom, onChange?)` tagastab `{ init, setVal, getVal, unmount }`. `getVal()` loeb praeguse väärtuse; `init` ei käivita `onChange`-i.
