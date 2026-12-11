# Vedelaklaasi rippvalija

Puhtfunktsioonidest kohandatud mattedklaasi hõljuv rippvalija, mis toetab valikute teksti dünaamilist uuendamist käivitusaega jooksvalt, klaviatuuri suunanuppudega vahetamist ning välise klõpsuga sulgemist.

## Kasutusnäide

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parameetrid ja tagastusväärtused

- `dom`: kinnitamiseks kasutatav emasõlm
- `opt_li`: valikute loend, mis toetab stringide massiivi või `[value, label]` kahemõõtmelise massiivi
- `val`: vaikimisi valitud väärtus
- `onChange(val)`: valiku muutumise käitleja
- Tagastab `{ setVal, getVal, setOpts, unmount }`: väärtuse seadmise, väärtuse lugemise, valikute dünaamilise värskendamise ning maha paigutamise ja puhastamise funktsioonid
