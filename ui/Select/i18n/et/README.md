# Vedelaklaasi rippvalija

Puhtfunktsioonidest kohandatud mattedklaasi hõljuv rippvalija, mis toetab valikute teksti dünaamilist uuendamist käivitusaega jooksvalt, klaviatuuri suunanuppudega vahetamist ning välise klõpsuga sulgemist.

## Kasutusnäide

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

## Parameetrid ja tagastusväärtused

- `dom`: kinnitamiseks kasutatav emasõlm
- `opt_li`: valikute tuplite loend `[[value, label, meta?], ...]`, kus `meta` on paremal pool hõredalt esitatud lisateave, nt peatükkide arv, monolaiuse numbritega
- `val`: vaikimisi valitud väärtus
- Valikusõlmedel on atribuut `data-val` (väärtus), klass `.OptTxt` (tekst) ja valikuline klass `.OptMeta` (lisateave), mis hõlbustab kloonimise järel DOM-i põhjal hüdratamist
- `onChange(val)`: valiku muutumise käitleja
- Tagastab `{ setVal, getVal, setOpts, unmount }`: väärtuse seadmise, väärtuse lugemise, valikute dünaamilise värskendamise ning maha paigutamise ja puhastamise funktsioonid
