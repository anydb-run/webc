# Kerge loomupärane rippvaliku valija

Loomupärane kerge rippvaliku komponent läbipaistva `select`-elemendi ja neutraalse klaasiefektiga sildiga, mis tagab nii laua- kui ka mobiilseadmetes loomupärase hüpikmenüü kogemuse.

## Kasutusnäide

```js
const [setVal, getVal, unmount] = Select(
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
- Tagastab `[setVal, getVal, unmount]`: väärtuse seadmise, väärtuse hankimise ja desinstallimise puhastamise funktsioonid
